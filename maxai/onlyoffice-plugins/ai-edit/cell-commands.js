/*
 * 表格编辑器的选区命令：测量当前单元格区域（工作表名、地址、内容与位置）。
 * 函数会被 callCommand 序列化后在编辑器内执行，不能引用外部变量。
 * 内容用官方 Builder API（ApiWorksheet.GetSelection / ApiRange.GetText）读取；位置没有官方接口，
 * 读取编辑器内部的 WorksheetView.getCellCoord（相对表格画布的 CSS 像素，已处理冻结窗格与高分屏，9.4 实测），
 * 再加上画布在编辑器 iframe 内的偏移。升级 OnlyOffice 后需回归。
 * 运行在 OnlyOffice 编辑器内，需兼容 Chromium 83：只用 ES5 语法。
 */
(function (window) {
  'use strict'

  /**
   * 测量表格当前选区，返回 JSON：{ sheet, range, text, top/bottom/left/right/viewTop? }；
   * 正在单元格内输入时返回 { editing: true }，选中图表、图形等对象时返回空串。
   * - 多个区域（Ctrl 多选）时取最后选中的区域；整行、整列的地址记为 8:8、C:C，内容裁剪到有数据的范围；
   *   正好选中一个合并单元格时按单个单元格处理；
   * - 单个单元格的 text 为显示文字（空单元格为「（空单元格）」）；
   * - 多个单元格的 text 为制表符分隔的表格，首行为列号、每行以行号开头，超出上限的行截去并注明。
   */
  function measureCellSelection() {
    try {
      var MAX_CELLS = 2000
      var EMPTY = '（空单元格）'
      var EMPTY_RANGE = '（选区内没有内容）'
      var sheet = Api.GetActiveSheet()
      // 命令在沙箱中执行，没有全局 editor，经工作表模型取到表格 API 与工作簿视图。
      var book = sheet.worksheet.workbook.oApi.wb
      if (!book) return ''
      if (book.getCellEditMode && book.getCellEditMode()) return JSON.stringify({ editing: true })
      var view = book.getWorksheet()
      if (!view || (view.getSelectionShape && view.getSelectionShape())) return ''
      var box = sheet.GetSelection().range.bbox
      var used = sheet.GetUsedRange().range.bbox
      var r1 = box.r1
      var c1 = box.c1
      var r2 = Math.max(r1, Math.min(box.r2, used.r2))
      var c2 = Math.max(c1, Math.min(box.c2, used.c2))
      var columnName = function (col) {
        var name = ''
        for (var n = col + 1; n > 0; n = Math.floor((n - 1) / 26)) name = String.fromCharCode(65 + ((n - 1) % 26)) + name
        return name
      }
      var cellText = function (row, col) {
        var value = sheet.GetRangeByNumber(row, col).GetText()
        return typeof value === 'string' ? value : value === null || value === undefined ? '' : String(value)
      }
      // 正好选中一个合并单元格时按单个单元格处理，地址取左上角（与表格名称框一致）。
      var merged = view.model.getMergedByCell(r1, c1)
      var single = (r1 === r2 && c1 === c2) || (!!merged && merged.r1 === r1 && merged.c1 === c1 && merged.r2 === box.r2 && merged.c2 === box.c2)
      // 整行（列号铺满）记为 8:8、3:5，整列（行号铺满）记为 C:C、C:E，全选记为 1:最后一行；内容仍按有数据的范围读取。
      var wholeRows = box.c1 === 0 && box.c2 >= 16383
      var wholeCols = box.r1 === 0 && box.r2 >= 1048575
      var address = wholeRows
        ? (box.r1 + 1) + ':' + (box.r2 + 1)
        : wholeCols
          ? columnName(box.c1) + ':' + columnName(box.c2)
          : columnName(c1) + (r1 + 1) + (single ? '' : ':' + columnName(c2) + (r2 + 1))
      var text
      if (single) {
        text = cellText(r1, c1)
        if (!text.replace(/\s/g, '')) text = EMPTY
      } else {
        var cols = c2 - c1 + 1
        var lastRow = Math.min(r2, r1 + Math.max(1, Math.floor(MAX_CELLS / cols)) - 1)
        var header = ['行']
        for (var c = c1; c <= c2; c++) header.push(columnName(c))
        var lines = [header.join('\t')]
        var filled = false
        for (var r = r1; r <= lastRow; r++) {
          var line = [String(r + 1)]
          for (var k = c1; k <= c2; k++) {
            var value = cellText(r, k).replace(/[\t\r\n]+/g, ' ')
            if (value.replace(/\s/g, '')) filled = true
            line.push(value)
          }
          lines.push(line.join('\t'))
        }
        if (lastRow < r2) lines.push('……（共 ' + (r2 - r1 + 1) + ' 行，仅列出前 ' + (lastRow - r1 + 1) + ' 行）')
        text = filled ? lines.join('\n') : EMPTY_RANGE
      }
      var result = { sheet: sheet.GetName(), range: address, text: text }
      // 位置：区域左上与右下单元格的画布坐标，左右裁剪到单元格区（不压住行号列）。
      // book.element 为表格画布容器，getBoundingClientRect 即其在编辑器 iframe 视口内的位置。
      var canvas = book.element
      var frame = canvas && canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : null
      var first = view.getCellCoord(c1, r1)
      var last = view.getCellCoord(c2, r2)
      var get = function (rect, name) { return typeof rect['asc_get' + name] === 'function' ? rect['asc_get' + name]() : rect['_' + name.toLowerCase()] }
      if (frame && first && last) {
        var cellsLeft = view.cellsLeft || 0
        var cellsTop = view.cellsTop || 0
        result.top = frame.top + get(first, 'Y')
        result.bottom = frame.top + get(last, 'Y') + get(last, 'Height')
        result.left = frame.left + Math.max(cellsLeft, get(first, 'X'))
        result.right = frame.left + Math.min(frame.width, Math.max(cellsLeft, get(last, 'X') + get(last, 'Width')))
        result.viewTop = frame.top + cellsTop
      }
      return JSON.stringify(result)
    } catch (error) {
      return ''
    }
  }

  window.MaxaiCellCommands = {
    measure: measureCellSelection,
  }
})(window)
