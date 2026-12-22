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
    if (typeof url !== 'string' ||
        !/^https:\/\/[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.app)?\.lhr\.(?:life|rocks)$/.test(url)) {
      throw Error('invalid tunnel address')
    }
    await verify('maxai-route-v1\n' + url, record.signature)
    const nonce = Array.from(random(24), x => x.toString(16).padStart(2, '0')).join('')
    const hello = await send(url + '/hello', nonce, 8500)
    await verify(['maxai-hello-v1', url, nonce, hello.spki].join('\n'), hello.signature)
    const transport = await crypto.subtle.importKey('spki', bytes(hello.spki),
      { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt'])
    return { url, transport, checked: Date.now() }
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
    })).then(result => (current = result)).finally(() => {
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

  async function sharedFetch(input, options) {
    const href = new URL(input instanceof Request ? input.url : input, location.href).href
    if (!href.startsWith(virtual + '/')) return raw(input, options)
    const req = new Request(input, options)
    const headers = {}
    for (const name of ['Authorization', 'Content-Type', 'Accept', 'Range']) {
      if (req.headers.has(name)) headers[name] = req.headers.get(name)
    }
    const data = await req.arrayBuffer()
    const meta = { path: href.slice(virtual.length).split('#')[0], method: req.method,
      headers, at: Math.floor(Date.now() / 1000) }
    const payload = join(text(JSON.stringify(meta) + '\n'), data)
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

  async function boot() {
    if (!config || !entry) throw Error('missing deployment')
    if (mode() === 'local') {
      config.apiBase = local
    } else {
      pin = await crypto.subtle.importKey('spki', bytes(key), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify'])
      await discover()
      config.apiBase = virtual
      window.fetch = sharedFetch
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
