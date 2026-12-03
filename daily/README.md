# Daily 事项工作台 · 技术栈学习指南

Daily 把同一份事项数据呈现在两个界面里。事项编辑保存状态、摘要和最新进展。工作总览用优先级、看板和甘特图帮助决定下一步。[打开 Daily](https://chenjw269.github.io/daily/)

## 技术栈与源码入口

- **HTML** 负责两个页面区域、导航、表单和确认弹窗。先看 `index.html` 里 `item-form` 的必填字段，以及 `filters` 的筛选控件。[MDN 网页表单](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Forms)
- **CSS Grid、Flexbox、媒体查询** 负责看板列、双栏编辑器和移动端布局。看 `styles.css` 里的 `.board`、`.editor-layout` 和 `.gantt-grid`。[MDN CSS 网格布局](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Guides/Grid_layout)
- **原生 JavaScript ES Modules** 把数据规则与页面交互拆开。`model.js` 负责校验、导入、排序和日期计算，`app.js` 负责读取表单、响应点击和渲染界面。浏览器直接加载模块，项目无需安装依赖或构建。[MDN JavaScript 模块](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- **Web Storage 与 File API** 保存和迁移数据。`localStorage` 随浏览器资料和网站来源保存。Markdown 和 JSON 在浏览器里读取，JSON 也可以从浏览器导出。跨设备可用 JSON 备份迁移。[MDN localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) · [MDN File API](https://developer.mozilla.org/en-US/docs/Web/API/File_API)
- **GitHub Pages** 从现有个人站点仓库发布 `daily/` 目录。HTML、CSS 和 JavaScript 使用相对路径，因此应用能在子路径运行。[GitHub Pages 发布源配置](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 顺着代码走一遍

1. **保存一个事项。** 在 `app.js` 找 `submitEditor()`。它读取表单，把字段和旧版本交给 `model.js` 的 `saveTask()`，再调用 `changeTasks()` 写入浏览器。更改进展或状态会新增一条历史。刷新页面后，`initializeStorage()` 会重新载入保存结果。
2. **查看优先级怎么算。** 在 `model.js` 找 `nextActions()` 和 `urgency()`。截止时间、重要程度、状态分别算分，求和后按分值从高到低排列。逾期是 100 分加逾期天数（最多再加 14 分），今天 90 分、明天 75 分、三天内 55 分、七天内 35 分、十四天内 18 分。高、中、低重要程度分别加 24、12、0 分，待推进加 10 分，循环加 6 分。同分优先展示截止日期更近的事项。
3. **跟一遍筛选与甘特图。** 在 `app.js` 找 `renderPlanning()`。它先筛选，再把结果交给看板或甘特图。`visibleSchedule()` 用日期差计算条形的位置和长度，并裁剪到当前周期；只有一个日期时显示单日标记。用浏览器开发者工具查看 `.gantt-bar` 的 `--offset` 和 `--length`，就能看到计算结果怎样映射到页面。

排序示例。今天截止、中等重要的待推进事项得 `90 + 12 + 10 = 112` 分。明天截止、高重要的循环事项得 `75 + 24 + 6 = 105` 分。等待中的事项在跟进日已到或截止日期距今不超过三天时，会出现在「等待跟进」。已结束的事项保留在「结束」列。

## 本地运行与练习

在包含 `index.html` 的 `daily` 目录运行以下命令，再打开本地预览。[本地预览](http://127.0.0.1:8765/)

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

- **练日期计算。** 给演示事项填写开始日和截止日，切到甘特图，观察跨周期的条形如何裁剪。
- **练排序规则。** 把 `IMPORTANCE.high.points` 从 `24` 改成 `40`，刷新，对照同一批事项的排名变化。
- **练数据流。** 用「数据」导出备份，查看 `version`、`tasks` 和 `history`，再在另一个浏览器资料中导入。要从现有 `items.md` 开始，可以直接选择该文件。「完成」映射为「结束」，无标记的编号项默认为「待推进」。导入是合并操作，Markdown 同标题和 JSON 同 ID 的事项会跳过。
