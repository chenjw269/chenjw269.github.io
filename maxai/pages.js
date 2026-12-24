// Boot the deployed MaxAI bundle only after choosing and verifying the transport.
(() => {
  'use strict'
  const { entry, key } = document.currentScript.dataset
  const config = window.__MAXAI_CONFIG__
  const raw = window.fetch.bind(window)
  const site = 'chenjw269/chenjw269.github.io'
  const branch = 'maxai-route'
  const local = 'http://127.0.0.1:25186/maxai-backend'
  // No unwrapped API request, token or WS handshake should reach a recycled tunnel address.
  const virtual = 'https://maxai-knowledge.invalid/maxai-backend'
  const tunnelUrl = /^https:\/\/[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.app)?\.lhr\.(?:life|rocks)$/
  const API_CACHE = 'maxai-api-v1'
  const API_CACHE_TTL = 120000
  const ROUTE_CACHE_KEY = 'maxai-pages-route-v1'
  const encoder = new TextEncoder()
  const decode = new TextDecoder()
  const bytes = value => Uint8Array.from(atob(value), ch => ch.charCodeAt(0))
  const random = length => crypto.getRandomValues(new Uint8Array(length))
  const text = value => encoder.encode(value)
  const join = (...blocks) => {
    const out = new Uint8Array(blocks.reduce((n, b) => n + b.byteLength, 0))
    let i = 0
    for (const block of blocks) {
      out.set(new Uint8Array(block.buffer || block, block.byteOffset || 0, block.byteLength), i)
      i += block.byteLength
    }
    return out
  }

  function mode() {
    const value = new URLSearchParams(location.search).get('backend')
    const explicit = value === 'public' || value === 'local'
    try {
      if (explicit) sessionStorage.setItem('maxai-pages-backend', value)
      return sessionStorage.getItem('maxai-pages-backend') || 'public'
    } catch {
      return explicit ? value : 'public'
    }
  }

  async function send(url, body, timeout, signal) {
    const controller = new AbortController()
    const cancel = () => controller.abort()
    if (signal?.aborted) cancel()
    signal?.addEventListener('abort', cancel, { once: true })
    const timer = setTimeout(cancel, timeout)
    try {
      const response = await raw(url, {
        method: body === undefined ? 'GET' : 'POST',
        body, redirect: 'error', cache: 'no-store', credentials: 'omit',
        referrerPolicy: 'no-referrer', signal: controller.signal
      })
      if (!response.ok) throw Error('gateway unavailable')
      const packet = await response.arrayBuffer()
      if (url.endsWith('/request')) return packet
      if (packet.byteLength > 8192) throw Error('unexpected discovery response')
      return JSON.parse(decode.decode(packet))
    } finally {
      clearTimeout(timer)
      signal?.removeEventListener('abort', cancel)
    }
  }

  let pin, current, pending
  async function verify(payload, signature) {
    if (typeof signature !== 'string' || signature.length !== 88 ||
        !await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, pin, bytes(signature), text(payload))) {
      throw Error('invalid gateway signature')
    }
  }

  async function connect(source) {
    const result = await send(source, undefined, 7500)
    const record = result.encoding === 'base64' ? JSON.parse(atob(result.content)) : result
    const url = record.url
    if (typeof url !== 'string' || !tunnelUrl.test(url)) {
      throw Error('invalid tunnel address')
    }
    await verify('maxai-route-v1\n' + url, record.signature)
    const nonce = Array.from(random(24), x => x.toString(16).padStart(2, '0')).join('')
    const hello = await send(url + '/hello', nonce, 8500)
    await verify(['maxai-hello-v1', url, nonce, hello.spki].join('\n'), hello.signature)
    const transport = await crypto.subtle.importKey('spki', bytes(hello.spki),
      { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt'])
    return { url, transport, checked: Date.now(), spki: hello.spki }
  }

  function rememberRoute(route) {
    try {
      localStorage.setItem(ROUTE_CACHE_KEY, JSON.stringify({ url: route.url, spki: route.spki, checked: route.checked }))
    } catch {}
  }

  async function restoreRoute() {
    try {
      const saved = JSON.parse(localStorage.getItem(ROUTE_CACHE_KEY) || 'null')
      if (!saved || typeof saved.url !== 'string' || !tunnelUrl.test(saved.url) ||
          typeof saved.spki !== 'string' || !Number.isFinite(saved.checked) ||
          Date.now() - saved.checked > 180000) return null
      const transport = await crypto.subtle.importKey('spki', bytes(saved.spki),
        { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt'])
      return { url: saved.url, transport, checked: saved.checked, spki: saved.spki }
    } catch {
      return null
    }
  }

  function discover(failed) {
    if (current && current !== failed && Date.now() - current.checked < 180000) return Promise.resolve(current)
    if (pending) return pending
    const rawBase = 'https://raw.githubusercontent.com/' + site + '/'
    const first = rawBase + branch + '/route.json?t=' + Date.now()
    const next = 'https://api.github.com/repos/' + site + '/contents/route.json?ref=' + branch + '&t=' + Date.now()
    const fallback = rawBase + 'refs/heads/' + branch + '/route.json?t=' + Date.now()
    const sources = failed ? [next, fallback, first] : [first, next, fallback]
    // Resolve only after a signed challenge. Stale GitHub caches must not win the race.
    let done = false
    pending = Promise.any(sources.map(async (url, i) => {
      if (i) await new Promise(resolve => setTimeout(resolve, i * 1100))
      if (done) throw Error('already resolved')
      return connect(url)
    })).then(result => {
      current = result
      rememberRoute(result)
    }).finally(() => {
      done = true
      pending = null
    })
    return pending
  }

  async function exchange(route, request, payload) {
    const keys = random(64)
    const nonce = random(12)
    const wrap = await crypto.subtle.encrypt('RSA-OAEP', route.transport, keys)
    const aes = (key, usage) => crypto.subtle.importKey('raw', key, 'AES-GCM', false, [usage])
    const ciphertext = await crypto.subtle.encrypt({
      name: 'AES-GCM', iv: nonce, additionalData: text('maxai-in-v1')
    }, await aes(keys.slice(0, 32), 'encrypt'), payload)
    const large = request.url.includes('/original') || request.headers.get('Content-Type')?.startsWith('multipart/')
    const packet = await send(route.url + '/request', join(wrap, nonce, ciphertext),
      large ? 610000 : 30000, request.signal)
    const body = new Uint8Array(await crypto.subtle.decrypt({
      name: 'AES-GCM', iv: packet.slice(0, 12), additionalData: text('maxai-out-v1')
    }, await aes(keys.slice(32), 'decrypt'), packet.slice(12)))
    const i = body.indexOf(10)
    if (i < 0 || i > 32768) throw Error('unexpected response')
    const meta = JSON.parse(decode.decode(body.subarray(0, i)))
    return new Response(meta.status === 204 || meta.status === 205 ? null : body.subarray(i + 1), meta)
  }

  const memoryCache = new Map()
  const cacheInflight = new Map()

  function isReadOnlyPost(path) {
    return path === '/teamclaw/visit?moduleId=maxai' || path === '/teamclaw/conversations/unread-stats'
  }

  function mayCache(path, method) {
    if (method !== 'GET' && !(method === 'POST' && isReadOnlyPost(path))) return false
    if (path === '/getInfo' || path === '/maxai/navigation' || path === '/system/access/features' ||
        path === '/teamclaw/visit?moduleId=maxai') return true
    if (path === '/teamclaw/conversations/running' || path === '/teamclaw/conversations/unread-stats' ||
        path.startsWith('/teamclaw/conversations?')) return true
    if (path === '/teamclaw/weknora/knowledge/status' || path === '/teamclaw/weknora/knowledge/bases') return true
    return path.startsWith('/knowledge-management/shared/') &&
      !/\/(?:original|file|download)(?:[/?]|$)/.test(path)
  }

  async function snapshotResponse(response) {
    return { status: response.status, statusText: response.statusText, headers: [...response.headers],
      body: await response.arrayBuffer() }
  }

  function responseFromSnapshot(snapshot, at) {
    const headers = new Headers(snapshot.headers)
    if (at) headers.set('x-maxai-cache-at', String(at))
    return new Response(snapshot.body.slice(0), { status: snapshot.status, statusText: snapshot.statusText, headers })
  }

  async function readStoredCache(key) {
    if (typeof caches === 'undefined') return null
    try {
      const cache = await caches.open(API_CACHE)
      const hit = await cache.match(key)
      if (!hit) return null
      const at = Number(hit.headers.get('x-maxai-cache-at') || 0)
      if (!at || Date.now() - at > API_CACHE_TTL) {
        await cache.delete(key).catch(() => {})
        return null
      }
      return { at, snapshot: { status: hit.status, statusText: hit.statusText,
        headers: [...hit.headers], body: await hit.arrayBuffer() } }
    } catch {
      return null
    }
  }

  async function storeCache(key, snapshot, at) {
    if (typeof caches === 'undefined') return
    try {
      const cache = await caches.open(API_CACHE)
      await cache.put(key, responseFromSnapshot(snapshot, at))
    } catch {}
  }

  function clearApiCache() {
    memoryCache.clear()
    if (typeof caches === 'undefined') return
    try {
      caches.open(API_CACHE).then(cache => cache.keys().then(keys =>
        Promise.all(keys.map(key => cache.delete(key))))).catch(() => {})
    } catch {}
  }

  async function sharedFetch(input, options) {
    const href = new URL(input instanceof Request ? input.url : input, location.href).href
    if (!href.startsWith(virtual + '/')) return raw(input, options)
    const req = new Request(input, options)
    const headers = {}
    for (const name of ['Authorization', 'Content-Type', 'Accept', 'Range']) {
      if (req.headers.has(name)) headers[name] = req.headers.get(name)
    }
    const data = await req.arrayBuffer()
    const path = href.slice(virtual.length).split('#')[0]
    const method = req.method
    const cacheable = mayCache(path, method) && !req.headers.has('Range')
    let cacheKey = null
    if (cacheable) {
      const digest = await crypto.subtle.digest('SHA-256', text(headers.Authorization || ''))
      const auth = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('')
      cacheKey = location.origin + '/__maxai_api_cache_v1__/' + auth + '/' + method + '/' + encodeURIComponent(path)
      const known = memoryCache.get(cacheKey)
      if (known) {
        if (Date.now() - known.at <= API_CACHE_TTL) return responseFromSnapshot(known.snapshot)
        memoryCache.delete(cacheKey)
      }
      const waiting = cacheInflight.get(cacheKey)
      if (waiting) return responseFromSnapshot(await waiting)
    }
    const meta = { path, method, headers, at: Math.floor(Date.now() / 1000) }
    const payload = join(text(JSON.stringify(meta) + '\n'), data)
    const run = async () => {
      const route = await discover()
      try {
        return await exchange(route, req, payload)
      } catch (error) {
        if (req.signal.aborted) throw error
        // The gateway might already have processed a login or mutation. Never replay one.
        if (req.method !== 'GET') {
          if (current === route) current = null
          throw error
        }
        return exchange(await discover(route), req, payload)
      }
    }
    if (!cacheable) {
      const response = await run()
      if (method !== 'GET' && !isReadOnlyPost(path) && response.ok) {
        clearApiCache()
        if (path === '/login') {
          response.clone().json().then(result => {
            if (result && typeof result.token === 'string' && result.token) warm(result.token, warmPath())
          }).catch(() => {})
        }
      }
      return response
    }
    const task = (async () => {
      const stored = await readStoredCache(cacheKey)
      if (stored) {
        memoryCache.set(cacheKey, stored)
        return stored.snapshot
      }
      const response = await run()
      const snapshot = await snapshotResponse(response)
      if (response.ok && (response.headers.get('content-type') || '').includes('application/json')) {
        const at = Date.now()
        memoryCache.set(cacheKey, { at, snapshot })
        void storeCache(cacheKey, snapshot, at)
      }
      return snapshot
    })()
    cacheInflight.set(cacheKey, task)
    try {
      return responseFromSnapshot(await task)
    } finally {
      cacheInflight.delete(cacheKey)
    }
  }

  function adminToken() {
    try {
      const entry = document.cookie.split('; ').find(value => value.startsWith('Admin-Token='))
      return entry ? decodeURIComponent(entry.slice('Admin-Token='.length)) : ''
    } catch {
      return ''
    }
  }

  function warmPath() {
    try {
      const redirect = new URLSearchParams(location.search).get('redirect')
      if (redirect) {
        const target = new URL(redirect, location.origin)
        if (target.origin === location.origin && target.pathname.startsWith('/maxai/')) return target.pathname
      }
    } catch {}
    return location.pathname
  }

  const warmedPaths = new Set()
  function warm(token, pathname = warmPath()) {
    if (!token) return
    const signature = token + '\n' + pathname
    if (warmedPaths.has(signature)) return
    warmedPaths.add(signature)
    const headers = { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }
    const get = path => window.fetch(virtual + path, { headers, credentials: 'include' }).catch(() => {})
    const post = path => window.fetch(virtual + path, { method: 'POST', headers, credentials: 'include' }).catch(() => {})
    const jobs = [
      get('/getInfo'), get('/maxai/navigation'), get('/system/access/features'),
      get('/teamclaw/weknora/knowledge/status'), get('/teamclaw/weknora/knowledge/bases'),
      get('/teamclaw/conversations?page=1&page_size=5'), get('/teamclaw/conversations/running'),
      post('/teamclaw/visit?moduleId=maxai'), post('/teamclaw/conversations/unread-stats')
    ]
    const match = /^\/maxai\/knowledge-upload\/([A-Za-z0-9-]+)(?:\/|$)/.exec(pathname)
    if (match) {
      const base = match[1]
      jobs.push(get(`/knowledge-management/shared/${base}/documents/settings`))
      jobs.push(get(`/knowledge-management/shared/${base}/documents?page=1&page_size=24&keyword=&sort=created_desc`))
    }
    return Promise.all(jobs)
  }

  function startWarming() {
    const check = () => {
      const token = adminToken()
      if (token) warm(token)
    }
    check()
    setInterval(check, 500)
  }

  async function boot() {
    if (!config || !entry) throw Error('missing deployment')
    if (mode() === 'local') {
      config.apiBase = local
    } else {
      pin = await crypto.subtle.importKey('spki', bytes(key), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify'])
      current = await restoreRoute()
      if (!current) await discover()
      config.apiBase = virtual
      window.fetch = sharedFetch
      startWarming()
    }
    window.__MAXAI_CONFIG_LOAD_STATE__ = 'loaded'
    await import(entry)
  }

  boot().catch(() => {
    window.__MAXAI_CONFIG_LOAD_STATE__ = 'failed'
    const panel = document.querySelector('.maxai-startup-content') || document.getElementById('root')
    const message = document.createElement('p')
    message.setAttribute('role', 'alert')
    message.textContent = '暂时无法打开企数宝，请检查网络和服务状态后重试。'
    const action = document.createElement('button')
    action.textContent = '重新连接'
    action.onclick = () => location.reload()
    action.style.cssText = 'border:0;border-radius:8px;background:#2059cc;color:white;padding:10px 20px;cursor:pointer'
    panel.replaceChildren(message, action)
  })
})()
