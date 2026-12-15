/*
 * 后台插件：把文档选区（文字、在编辑器 iframe 内的位置、当前文字格式；演示文稿另含幻灯片序号，表格为工作表与单元格地址）
 * 上报给 MaxAI 宿主页面，
 * 由宿主在选区上方显示「AI 编辑」与文字格式按钮；点击「AI 编辑」或右键菜单「AI 编辑」后，宿主弹出修改说明输入框；
 * 格式按钮的指令由宿主发回插件，在编辑器内对选区执行。
 * 宿主页面与插件同源（插件由 MaxAI 前端托管），消息只投递给同源的宿主窗口（编辑器 iframe 的父窗口）。
 * 运行在 OnlyOffice 编辑器内，需兼容 Chromium 83：只用 ES5/ES2017 以内语法。
 */
(function (window) {
  'use strict'

  var plugin = window.Asc.plugin
  var MESSAGE_SOURCE = 'maxai-onlyoffice-ai-edit'
  var EDITORS = ['word', 'cell', 'slide']
  // 浮动按钮显示期间重新测量选区的间隔：跟随编辑器滚动、缩放和窗口尺寸变化。
  var TRACK_INTERVAL = 500
  var trackTimer = 0
  var lastPayload = ''
  var measuring = false

  function hasText(text) {
    return typeof text === 'string' && text.replace(/[\s​﻿]/g, '') !== ''
  }

  /**
   * 宿主窗口：插件 iframe 挂在编辑器 iframe 内，编辑器 iframe 的父窗口才是 MaxAI 页面。
   * 不能用 window.top：MaxAI 被门户（如 /#/simple/iframe-maxai）嵌入时，顶层窗口是门户而不是 MaxAI。
   */
  function hostWindow() {
    var editor = window.parent
    return editor && editor !== window && editor.parent ? editor.parent : window.top
  }

  function postToHost(payload) {
    var message = { source: MESSAGE_SOURCE }
    Object.keys(payload).forEach(function (key) { message[key] = payload[key] })
    hostWindow().postMessage(message, window.location.origin)
  }

  function getSelectedText(callback) {
    plugin.executeMethod('GetSelectedText', [{
      Numbering: true,
      Math: false,
      TableCellSeparator: '\t',
      TableRowSeparator: '\n',
      ParaSeparator: '\n',
      TabSymbol: '\t',
    }], function (text) {
      callback(typeof text === 'string' ? text : '')
    })
  }

  /*
   * 文字编辑器：在编辑器上下文中计算选区边界（编辑器 iframe 视口内的 CSS 像素）。插件 API 未开放选区坐标，
   * 这里读取文字编辑器内部对象：GetSelectionBounds 给出首行/末行的毫米坐标，ConvertCoordsToCursorWR
   * 换算为编辑区像素，再加上编辑区在 iframe 内的偏移。只读查询，不产生撤销记录（已实测）。
   * 依赖 9.x 内部实现，升级 OnlyOffice 后需回归；演示文稿见 slide-commands.js，表格见 cell-commands.js。
   * 函数会被序列化后在编辑器内执行，不能引用外部变量。
   */
  function measureSelection() {
    try {
      var control = editor.WordControl
      var doc = control && control.m_oLogicDocument
      if (!doc || !doc.IsSelectionUse || !doc.IsSelectionUse() || doc.IsSelectionEmpty()) return ''
      var bounds = doc.GetSelectionBounds()
      if (!bounds || !bounds.Start || !bounds.End) return ''
      var drawing = control.m_oDrawingDocument
      var scale = AscCommon.g_dKoef_mm_to_pix
      var view = control.m_oMainView.AbsolutePosition
      var offsetX = control.X + view.L * scale
      var offsetY = control.Y + view.T * scale
      var start = bounds.Start
      var end = bounds.End
      var startTop = drawing.ConvertCoordsToCursorWR(start.X, start.Y, start.Page)
      var startRight = drawing.ConvertCoordsToCursorWR(start.X + start.W, start.Y, start.Page)
      var endTop = drawing.ConvertCoordsToCursorWR(end.X, end.Y, end.Page)
      var endBottom = drawing.ConvertCoordsToCursorWR(end.X + end.W, end.Y + end.H, end.Page)
      // 选区当前的文字格式，供浮动工具条显示按钮选中状态；读取失败时不影响位置上报。
      var format = null
      try {
        var range = Api.GetDocument().GetRangeBySelect()
        var textPr = range && range.GetTextPr()
        if (textPr) {
          format = {
            bold: textPr.GetBold() === true,
            italic: textPr.GetItalic() === true,
            underline: textPr.GetUnderline() === true,
            strikeout: textPr.GetStrikeout() === true,
            vertAlign: textPr.GetVertAlign() || 'baseline',
          }
        }
      } catch (formatError) {
        format = null
      }
      return JSON.stringify({
        top: startTop.Y + offsetY,
        bottom: endBottom.Y + offsetY,
        left: Math.min(startTop.X, endTop.X) + offsetX,
        right: Math.max(startRight.X, endBottom.X) + offsetX,
        viewTop: offsetY,
        format: format,
      })
    } catch (error) {
      return ''
    }
  }

  /**
   * 解析测量结果：rect 为位置，format 为当前文字格式，slide 为演示文稿中选区所在幻灯片序号（从 1 开始，其他编辑器为 0），
   * text 为演示文稿整框选中（只有光标或选中文本框）时文本框的全部文字；在缩略图选中整页时 slides 为选中页码，text 为这些页的文字；
   * 表格的 cell 为 { sheet, range }，text 为区域内容。
   */
  function parseMeasure(raw) {
    var empty = { rect: null, format: null, slide: 0, slides: null, cell: null, text: '' }
    if (typeof raw !== 'string' || !raw) return empty
    try {
      var data = JSON.parse(raw)
      var hasRect = typeof data.top === 'number' && typeof data.left === 'number'
      var slides = Array.isArray(data.slides) ? data.slides.filter(function (value) { return typeof value === 'number' && value > 0 }) : []
      return {
        slides: slides.length ? slides : null,
        rect: hasRect ? { top: data.top, bottom: data.bottom, left: data.left, right: data.right, viewTop: data.viewTop } : null,
        format: data.format || null,
        slide: typeof data.slide === 'number' && data.slide > 0 ? data.slide : 0,
        cell: typeof data.sheet === 'string' && typeof data.range === 'string' && data.range ? { sheet: data.sheet, range: data.range } : null,
        text: (data.whole || data.range) && typeof data.text === 'string' ? data.text : '',
      }
    } catch (error) {
      return empty
    }
  }

  /** 选区文字：表格区域与缩略图整页选区用测量得到的内容；否则优先选中的文字，演示文稿未选中文字时用文本框的全部文字。 */
  function pickText(selectedText, measured) {
    if (measured.slides || measured.cell) return measured.text
    return hasText(selectedText) ? selectedText : measured.text
  }

  function isSlideEditor() {
    return !!plugin.info && plugin.info.editorType === 'slide'
  }

  function isCellEditor() {
    return !!plugin.info && plugin.info.editorType === 'cell'
  }

  /** 文字编辑器只有选中文字时才有选区；演示文稿（光标或整框）与表格（任意单元格）需测量后才知道。 */
  function needsMeasure() {
    return isSlideEditor() || isCellEditor()
  }

  /** 读取选区位置：演示文稿与表格分别用 slide-commands.js、cell-commands.js 的命令，文字编辑器用 measureSelection。 */
  function measureCommand(callback) {
    var command = isSlideEditor() ? window.MaxaiSlideCommands.measure : isCellEditor() ? window.MaxaiCellCommands.measure : measureSelection
    plugin.callCommand(command, false, false, function (raw) {
      callback(parseMeasure(raw))
    })
  }

  function stopTracking() {
    clearTimeout(trackTimer)
    trackTimer = 0
  }

  function clearSelection() {
    stopTracking()
    if (lastPayload) postToHost({ type: 'selection-clear' })
    lastPayload = ''
  }

  /** 表格直接测量（单元格内容由测量命令读取），其他编辑器先取选中文字。 */
  function readSelectedText(callback) {
    if (isCellEditor()) callback('')
    else getSelectedText(callback)
  }

  /** 选区位置字段：整页、单元格区域或幻灯片序号，三者互斥。 */
  function withPlace(payload, measured) {
    if (measured.slides) payload.slides = measured.slides
    else if (measured.cell) {
      payload.sheet = measured.cell.sheet
      payload.range = measured.cell.range
    } else if (measured.slide) payload.slide = measured.slide
    return payload
  }

  /** 读取选区文字与位置并上报；无选区时清除。仅在内容或位置变化时发送，避免消息风暴。 */
  function measure() {
    if (measuring) return
    measuring = true
    readSelectedText(function (selectedText) {
      // 演示文稿没有选中文字时，仍可能是光标在文本框内或选中了整个文本框，需测量后才知道。
      if (!hasText(selectedText) && !needsMeasure()) {
        measuring = false
        clearSelection()
        return
      }
      measureCommand(function (measured) {
        measuring = false
        var text = pickText(selectedText, measured)
        if (!hasText(text)) {
          clearSelection()
          return
        }
        var rect = measured.rect
        // 整页与表格选区暂不支持格式按钮，不上报格式。
        var selection = withPlace({ type: 'selection', text: text, rect: rect, format: measured.slides || measured.cell ? null : measured.format }, measured)
        var payload = JSON.stringify(selection)
        if (payload !== lastPayload) {
          lastPayload = payload
          postToHost(selection)
        }
        stopTracking()
        if (rect) trackTimer = setTimeout(measure, TRACK_INTERVAL)
      })
    })
  }

  function registerContextMenu() {
    var button = new window.Asc.ButtonContextMenu()
    button.text = 'AI 编辑'
    button.editors = EDITORS
    button.addCheckers('Selection')
    button.attachOnClick(function () {
      readSelectedText(function (selectedText) {
        if (!hasText(selectedText) && !needsMeasure()) return
        measureCommand(function (measured) {
          var text = pickText(selectedText, measured)
          if (!hasText(text)) return
          postToHost(withPlace({ type: 'edit', text: text, rect: measured.rect }, measured))
        })
      })
    })
    // 创建按钮只登记到列表，需显式注册 onContextMenuShow 才会在右键时添加菜单项。
    window.Asc.Buttons.registerContextMenu()
  }

  /**
   * 在编辑器内取消选区。文字编辑器用官方 ApiDocument.RemoveSelection；演示编辑器没有对应的官方接口，
   * 调用内部 CPresentation.RemoveSelection（只清选区，不产生撤销记录，已实测）。表格编辑器保持原选区。
   * 函数会被序列化后在编辑器内执行。
   */
  function removeSelectionCommand() {
    try {
      if (typeof Api.GetPresentation === 'function') {
        var presentation = editor.WordControl.m_oLogicDocument
        if (presentation && presentation.RemoveSelection) presentation.RemoveSelection()
        return
      }
      var doc = Api.GetDocument()
      if (doc && doc.RemoveSelection) doc.RemoveSelection()
    } catch (error) {
      // 无可用接口时保持原选区。
    }
  }

  var FORMAT_ACTIONS = ['bold', 'italic', 'underline', 'strikeout', 'superscript', 'subscript', 'highlight', 'color', 'clear']
  var HIGHLIGHT_COLORS = ['yellow', 'green', 'cyan', 'magenta', 'red', 'blue', 'none']
  // 演示文稿的高亮按 RGB 设置，与文字编辑器的命名高亮色一致。
  var HIGHLIGHT_RGB = { yellow: [255, 255, 0], green: [0, 255, 0], cyan: [0, 255, 255], magenta: [255, 0, 255], red: [255, 0, 0], blue: [0, 0, 255] }

  /**
   * 对当前选区应用文字格式（文字编辑器的官方 ApiRange 接口，执行后保持原选区，一次操作对应一条撤销记录）。
   * 参数经 Asc.scope 传入；开关类格式按当前状态取反。函数会被序列化后在编辑器内执行，不能引用外部变量。
   */
  function formatSelectionCommand() {
    try {
      var range = Api.GetDocument().GetRangeBySelect()
      if (!range) return ''
      var action = Asc.scope.action
      var value = Asc.scope.value
      var textPr = range.GetTextPr()
      if (action === 'bold') range.SetBold(textPr.GetBold() !== true)
      else if (action === 'italic') range.SetItalic(textPr.GetItalic() !== true)
      else if (action === 'underline') range.SetUnderline(textPr.GetUnderline() !== true)
      else if (action === 'strikeout') range.SetStrikeout(textPr.GetStrikeout() !== true)
      else if (action === 'superscript') range.SetVertAlign(textPr.GetVertAlign() === 'superscript' ? 'baseline' : 'superscript')
      else if (action === 'subscript') range.SetVertAlign(textPr.GetVertAlign() === 'subscript' ? 'baseline' : 'subscript')
      else if (action === 'highlight') range.SetHighlight(value)
      else if (action === 'color') range.SetColor(value ? Api.HexColor(value) : Api.AutoColor())
      else if (action === 'clear') {
        // 没有官方的「清除格式」接口，逐项恢复工具条覆盖的字符格式。
        range.SetBold(false)
        range.SetItalic(false)
        range.SetUnderline(false)
        range.SetStrikeout(false)
        range.SetVertAlign('baseline')
        range.SetHighlight('none')
        range.SetColor(Api.AutoColor())
      }
      return 'ok'
    } catch (error) {
      return ''
    }
  }

  /** 校验宿主下发的格式指令：动作与颜色只接受白名单值，防止任意内容进入编辑器命令。 */
  function formatScope(data) {
    if (FORMAT_ACTIONS.indexOf(data.action) < 0) return null
    if (data.action === 'highlight') return HIGHLIGHT_COLORS.indexOf(data.value) < 0 ? null : { action: 'highlight', value: data.value }
    if (data.action === 'color') {
      if (data.value === '' || data.value === null) return { action: 'color', value: '' }
      return typeof data.value === 'string' && /^#[0-9a-f]{6}$/i.test(data.value) ? { action: 'color', value: data.value } : null
    }
    return { action: data.action, value: '' }
  }

  /** 演示文稿格式命令的参数：颜色换算为 [r, g, b]，null 表示无高亮或恢复默认颜色。 */
  function slideFormatScope(scope) {
    var rgb = null
    if (scope.action === 'highlight') rgb = HIGHLIGHT_RGB[scope.value] || null
    else if (scope.action === 'color' && scope.value) rgb = [1, 3, 5].map(function (index) { return parseInt(scope.value.slice(index, index + 2), 16) })
    return { action: scope.action, rgb: rgb }
  }

  function applyFormat(data) {
    var scope = formatScope(data)
    if (!scope) return
    var slide = isSlideEditor()
    window.Asc.scope = slide ? slideFormatScope(scope) : scope
    plugin.callCommand(slide ? window.MaxaiSlideCommands.format : formatSelectionCommand, false, true, function () {
      // 立即重新测量，浮动工具条随之更新按钮状态。
      lastPayload = ''
      stopTracking()
      measure()
    })
  }

  /** 宿主页面的指令：取消选区、应用文字格式。只接受同源（MaxAI 页面）消息。 */
  function onHostMessage(event) {
    var data = event.data
    if (event.origin !== window.location.origin || !data || data.source !== MESSAGE_SOURCE) return
    if (data.type === 'clear-selection') {
      clearSelection()
      plugin.callCommand(removeSelectionCommand, false, false)
    } else if (data.type === 'format') {
      applyFormat(data)
    }
  }

  var initialized = false
  function setup() {
    window.addEventListener('message', onHostMessage)
    registerContextMenu()
    // 单击正文（无选区）或键入时收起浮动按钮；拖选不会触发 onClick（移动超过 3px 不算单击）。
    // 演示文稿单击文本框（光标或选中整框）、表格单击单元格也要显示按钮，改为重新测量，由测量结果决定显示或收起。
    plugin.attachEditorEvent('onClick', function (isSelectionUse) {
      if (needsMeasure()) {
        stopTracking()
        measure()
      } else if (isSelectionUse === false) {
        clearSelection()
      }
    })
    plugin.attachEditorEvent('onKeyDown', clearSelection)
    postToHost({ type: 'ready', editorType: plugin.info && plugin.info.editorType })
  }

  /*
   * config.json 开启了 initOnSelectionChanged：编辑器在每次选区结束（含鼠标拖选、双击）时重新调用 init，
   * 以此作为选区变化信号；注册只做一次。
   */
  plugin.init = function () {
    var first = !initialized
    if (first) {
      initialized = true
      setup()
    }
    stopTracking()
    // 表格打开时总有活动单元格（A1），首次加载不弹按钮，等用户点选单元格后再显示。
    if (first && isCellEditor()) return
    measure()
  }

  plugin.button = function () {}
})(window)
