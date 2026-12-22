// MaxAI gateway v1. Only a fixed, authenticated subscription request is exposed here.
(() => {
  'use strict'
  const { key } = document.currentScript.dataset
  const path = '/workbench/free-tokens.md'
  const raw = window.fetch.bind(window)
  const site = 'chenjw269/chenjw269.github.io'
  const branch = 'maxai-route'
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

  async function exchange(route, signal, payload) {
    const keys = random(64)
    const nonce = random(12)
    const wrap = await crypto.subtle.encrypt('RSA-OAEP', route.transport, keys)
    const aes = (key, usage) => crypto.subtle.importKey('raw', key, 'AES-GCM', false, [usage])
    const ciphertext = await crypto.subtle.encrypt({
      name: 'AES-GCM', iv: nonce, additionalData: text('maxai-in-v1')
    }, await aes(keys.slice(0, 32), 'encrypt'), payload)
    const packet = await send(route.url + '/request', join(wrap, nonce, ciphertext), 20000, signal)
    const body = new Uint8Array(await crypto.subtle.decrypt({
      name: 'AES-GCM', iv: packet.slice(0, 12), additionalData: text('maxai-out-v1')
    }, await aes(keys.slice(32), 'decrypt'), packet.slice(12)))
    const i = body.indexOf(10)
    if (i < 0 || i > 32768) throw Error('unexpected response')
    const meta = JSON.parse(decode.decode(body.subarray(0, i)))
    return new Response(meta.status === 204 || meta.status === 205 ? null : body.subarray(i + 1), meta)
  }

  // Match the sign-in cookie used by /maxai/. Never store credentials in Workbench preferences.
  function session() {
    try {
      const entry = document.cookie.split(/;\s*/).find(item => item.startsWith('Admin-Token='))
      return entry ? decodeURIComponent(entry.slice('Admin-Token='.length)) : ''
    } catch {
      return ''
    }
  }

  let previous = '', generation = 0
  function state() {
    const token = session()
    if (previous !== token) {
      previous = token
      generation++
    }
    return { signedIn: !!token, generation }
  }
  async function read(signal) {
    const token = session()
    if (!token) return new Response(null, { status: 401 })
    if (!pin) pin = await crypto.subtle.importKey('spki', bytes(key),
      { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify'])
    const route = await discover()
    signal.throwIfAborted()
    const envelope = text(JSON.stringify({
      method: 'GET', path, headers: { Authorization: 'Bearer ' + token },
      at: Math.floor(Date.now() / 1000)
    }) + '\n')
    try {
      return await exchange(route, signal, envelope)
    } catch {
      signal.throwIfAborted()
      return exchange(await discover(route), signal, envelope)
    }
  }
  window.benchReader = Object.freeze({ state, read })
})()
