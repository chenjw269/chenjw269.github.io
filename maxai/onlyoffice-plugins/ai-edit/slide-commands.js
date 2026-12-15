/*
 * 演示文稿编辑器的选区命令：测量选区（文字选区或整个文本框）与对选区应用文字格式。
 * 这些函数会被 callCommand 序列化后在编辑器内执行，不能引用外部变量，参数经 Asc.scope 传入。
 * 演示文稿的 Builder API 没有「按选区取范围」的接口，这里读取编辑器内部对象（9.4 实测），升级 OnlyOffice 后需回归：
 * - 位置：GetSelectionBounds / 选中对象 bounds（毫米）经 ConvertCoordsToCursorWR 换算为编辑区像素；
 * - 格式：AddToParagraph(ParaTextPr) 与工具栏按钮同一路径，但跳过其异步加锁检查（在 callCommand 中不生效），
 *   撤销记录由 callCommand 统一生成，一次操作对应一条。
 * 运行在 OnlyOffice 编辑器内，需兼容 Chromium 83：只用 ES5 语法。
 */
(function (window) {
  'use strict'

  /**
   * 测量演示文稿当前选区，返回 JSON：{ slide, slides?, text?, whole?, top/bottom/left/right/viewTop?, format? }。
   * 选中文字时位置为文字范围；只有光标或选中整个文本框时 whole 为 true，text 为所选文本框的全部文字，
   * 位置为文本框外框；在左侧缩略图选中整页时另带 slides（选中页码，升序），text 为这些页的全部文字，位置为第一张缩略图。
   * slide 为当前幻灯片序号（从 1 开始），备注区等无法定位时只返回 slide。
   */
  function measureSlideSelection() {
    try {
      var control = editor.WordControl
      var doc = control.m_oLogicDocument
      var result = { slide: Api.GetPresentation().GetCurSlideIndex() + 1 }
      var selection = Api.GetSelection()
      // 焦点在左侧缩略图：以选中的整页为选区，文字为各页全部文本框的文字，位置锚定在第一张选中的缩略图。
      if (selection.GetType() === 'slides') {
        var picked = selection.GetSlides().slice().sort(function (a, b) { return a.GetSlideIndex() - b.GetSlideIndex() })
        if (!picked.length) return ''
        var many = picked.length > 1
        var sections = []
        result.slides = picked.map(function (slide) {
          var number = slide.GetSlideIndex() + 1
          var parts = []
          slide.GetAllShapes().forEach(function (shape) {
            var shapeContent = shape.GetDocContent()
            var text = shapeContent ? shapeContent.GetText({ ParaSeparator: '\n', TabSymbol: '\t', NewLineSeparator: '\n' }) : ''
            text = typeof text === 'string' ? text.replace(/^\n+|\n+$/g, '') : ''
            if (text.replace(/\s/g, '')) parts.push(text)
          })
          // 多页时每页前标明页码，便于模型对应；空白页也保留标题行，说明选了这一页。
          if (many) sections.push('【幻灯片 ' + number + '】' + (parts.length ? '\n' + parts.join('\n') : ''))
          else sections.push(parts.join('\n') || '（本页没有文字）')
          return number
        })
        result.slide = result.slides[0]
        result.text = sections.join('\n\n')
        result.whole = true
        var thumbnails = control.Thumbnails
        var position = thumbnails && thumbnails.GetThumbnailPagePosition(result.slides[0] - 1)
        var container = control.m_oThumbnailsContainer && control.m_oThumbnailsContainer.AbsolutePosition
        if (position && container && (!thumbnails.isThumbnailsShown || thumbnails.isThumbnailsShown())) {
          var mm = AscCommon.g_dKoef_mm_to_pix
          var thumbX = control.X + container.L * mm
          var thumbY = control.Y + container.T * mm
          result.top = thumbY + position.Y
          result.bottom = thumbY + position.Y + position.H
          result.left = thumbX + position.X
          result.right = thumbX + position.X + position.W
          result.viewTop = thumbY
        }
        return JSON.stringify(result)
      }
      if (doc.IsFocusOnNotes && doc.IsFocusOnNotes()) return JSON.stringify(result)
      var controller = doc.GetCurrentController()
      if (!controller) return JSON.stringify(result)
      var drawing = control.m_oDrawingDocument
      var scale = AscCommon.g_dKoef_mm_to_pix
      var view = control.m_oMainView.AbsolutePosition
      var offsetX = control.X + view.L * scale
      var offsetY = control.Y + view.T * scale
      var page = doc.CurPage
      var content = controller.getTargetDocContent()
      var textSelected = !!content && content.IsSelectionUse() && !content.IsSelectionEmpty()
      var box = null
      if (textSelected) {
        var bounds = doc.GetSelectionBounds()
        var transform = doc.GetTextTransformMatrix()
        if (bounds && bounds.Start && bounds.End && transform) {
          var start = bounds.Start
          var end = bounds.End
          var toView = function (x, y) { return drawing.ConvertCoordsToCursorWR(x, y, page, transform) }
          var first = toView(start.X, start.Y)
          var last = toView(end.X, end.Y + end.H)
          // 跨行选区的左右边界取文本框内容区。
          var singleLine = Math.abs(start.Y - end.Y) < 0.01
          var lineLeft = singleLine ? first : toView(content.X, start.Y)
          var lineRight = singleLine ? last : toView(content.XLimit, start.Y)
          box = { top: first.Y, bottom: last.Y, left: Math.min(lineLeft.X, lineRight.X), right: Math.max(lineLeft.X, lineRight.X) }
        }
      } else {
        var texts = []
        selection.GetShapes().forEach(function (shape) {
          var shapeContent = shape.GetDocContent()
          var text = shapeContent ? shapeContent.GetText({ ParaSeparator: '\n', TabSymbol: '\t', NewLineSeparator: '\n' }) : ''
          text = typeof text === 'string' ? text.replace(/^\n+|\n+$/g, '') : ''
          if (text.replace(/\s/g, '')) texts.push(text)
        })
        if (!texts.length) return JSON.stringify(result)
        result.text = texts.join('\n')
        result.whole = true
        ;(controller.selectedObjects || []).forEach(function (object) {
          var rect = object.bounds
          if (!rect) return
          var topLeft = drawing.ConvertCoordsToCursorWR(rect.l, rect.t, page)
          var bottomRight = drawing.ConvertCoordsToCursorWR(rect.r, rect.b, page)
          box = box
            ? { top: Math.min(box.top, topLeft.Y), bottom: Math.max(box.bottom, bottomRight.Y), left: Math.min(box.left, topLeft.X), right: Math.max(box.right, bottomRight.X) }
            : { top: topLeft.Y, bottom: bottomRight.Y, left: topLeft.X, right: bottomRight.X }
        })
      }
      // 只有光标时按整个文本框读取格式（与格式命令的作用范围一致）。
      var applyToAll = !!content && !textSelected
      if (applyToAll) content.SetApplyToAll(true)
      var textPr = doc.GetCalculatedTextPr()
      if (applyToAll) content.SetApplyToAll(false)
      result.format = {
        bold: textPr.Bold === true,
        italic: textPr.Italic === true,
        underline: textPr.Underline === true,
        strikeout: textPr.Strikeout === true,
        vertAlign: textPr.VertAlign === AscCommon.vertalign_SuperScript ? 'superscript' : textPr.VertAlign === AscCommon.vertalign_SubScript ? 'subscript' : 'baseline',
      }
      if (box) {
        result.top = box.top + offsetY
        result.bottom = box.bottom + offsetY
        result.left = box.left + offsetX
        result.right = box.right + offsetX
        result.viewTop = offsetY
      }
      return JSON.stringify(result)
    } catch (error) {
      return ''
    }
  }

  /**
   * 对演示文稿选区应用文字格式：选中文字时作用于选区；只有光标或选中整个文本框时作用于文本框全部文字（保持原选区）。
   * Asc.scope：{ action, rgb }，rgb 为 [r, g, b] 或 null（highlight 表示无高亮，color 表示恢复默认颜色）。
   */
  function formatSlideSelectionCommand() {
    try {
      var doc = editor.WordControl.m_oLogicDocument
      var controller = doc.GetCurrentController()
      if (!controller) return ''
      var content = controller.getTargetDocContent()
      var applyToAll = !!content && (!content.IsSelectionUse() || content.IsSelectionEmpty())
      if (applyToAll) content.SetApplyToAll(true)
      var textPr = doc.GetCalculatedTextPr()
      var action = Asc.scope.action
      var rgb = Asc.scope.rgb
      var baseline = AscCommon.vertalign_Baseline
      var props = null
      if (action === 'bold') props = { Bold: textPr.Bold !== true }
      else if (action === 'italic') props = { Italic: textPr.Italic !== true }
      else if (action === 'underline') props = { Underline: textPr.Underline !== true }
      else if (action === 'strikeout') props = { Strikeout: textPr.Strikeout !== true }
      else if (action === 'superscript') props = { VertAlign: textPr.VertAlign === AscCommon.vertalign_SuperScript ? baseline : AscCommon.vertalign_SuperScript }
      else if (action === 'subscript') props = { VertAlign: textPr.VertAlign === AscCommon.vertalign_SubScript ? baseline : AscCommon.vertalign_SubScript }
      else if (action === 'highlight') props = { HighlightColor: rgb ? AscFormat.CreateUniColorRGB(rgb[0], rgb[1], rgb[2]) : null }
      else if (action === 'color') props = { Unifill: rgb ? AscFormat.CreateUnfilFromRGB(rgb[0], rgb[1], rgb[2]) : null }
      // 内置的 ClearParagraphFormatting 会产生两条撤销记录且清掉字号等，这里与文字编辑器一致，只恢复工具条覆盖的格式。
      else if (action === 'clear') props = { Bold: false, Italic: false, Underline: false, Strikeout: false, VertAlign: baseline, HighlightColor: null, Unifill: null }
      if (props) doc.AddToParagraph(new AscCommonWord.ParaTextPr(props))
      if (applyToAll) content.SetApplyToAll(false)
      return props ? 'ok' : ''
    } catch (error) {
      return ''
    }
  }

  window.MaxaiSlideCommands = {
    measure: measureSlideSelection,
    format: formatSlideSelectionCommand,
  }
})(window)
