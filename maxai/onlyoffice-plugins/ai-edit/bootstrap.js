/*
 * 插件页面加载器：插件文件由 MaxAI 前端托管，而插件运行时 plugins.js 由 Document Server 提供。
 * 按 iframe 的 referrer（编辑器页面地址）推导 Document Server 根路径，兼容开发环境独立端口
 * 与生产环境同源代理（含 /9.4.0-xxx/ 版本前缀）两种部署。
 * 运行在 OnlyOffice 编辑器内，需兼容 Chromium 83：只用 ES2017 以内语法。
 */
(function (window, document) {
  'use strict'

  function documentServerBase() {
    var referrer = document.referrer || ''
    var marker = referrer.indexOf('/web-apps/')
    if (marker > 0) return referrer.slice(0, marker)
    try {
      return new URL(referrer).origin
    } catch (error) {
      return window.location.origin
    }
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement('script')
      script.src = src
      script.onload = function () { resolve() }
      script.onerror = function () { reject(new Error('无法加载插件脚本：' + src)) }
      document.head.appendChild(script)
    })
  }

  /** 依次加载 plugins.js 与页面脚本；plugins.js 依赖 window.onload 发起握手，加载晚于 load 事件时手动补发。 */
  window.maxaiLoadPlugin = function (scripts) {
    var base = documentServerBase()
    var chain = loadScript(base + '/sdkjs-plugins/v1/plugins.js')
    scripts.forEach(function (src) {
      chain = chain.then(function () { return loadScript(src) })
    })
    chain.then(function () {
      if (document.readyState === 'complete' && typeof window.onload === 'function') window.onload()
    }, function (error) {
      if (window.console) window.console.error('[maxai-ai-edit]', error)
    })
  }
})(window, document)
