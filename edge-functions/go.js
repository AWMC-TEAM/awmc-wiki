// 二维码中转：EdgeOne Pages Edge Function，路由为 GET /go。
//
// 二维码印 wiki 的地址，扫码后在这里 302 到论坛，以后论坛地址或落地页变了只改这里，不用重印码。
//
//   /go?to=/awmc/                         → https://bbs.wmc.pub/awmc/
//   /go?to=/threads/123/&utm=qr           → https://bbs.wmc.pub/threads/123/?utm=qr（其余参数原样带过去）
//   /go?to=https://bbs.wmc.pub/awmc/      → 完整地址也行，但主机必须在白名单里
//   /go                                   → 论坛首页
//
// 只会跳到 ALLOWED_HOSTS 里的论坛域名（防止被拿去做开放重定向钓鱼）；不合法的参数显示提示页，不跳转。

const DEFAULT_ORIGIN = 'https://bbs.wmc.pub'
const ALLOWED_HOSTS = new Set(['bbs.wmc.pub', 'awmc.cc', 'www.awmc.cc'])
const TARGET_PARAMS = ['to', 'u', 'url']
const MAX_TARGET_CHARS = 2048

export function resolveTarget(requestUrl) {
  const url = new URL(requestUrl)
  let raw = ''
  for (const key of TARGET_PARAMS) {
    const v = url.searchParams.get(key)
    if (v != null && v.trim() !== '') {
      raw = v.trim()
      break
    }
  }
  if (raw.length > MAX_TARGET_CHARS) {
    return { ok: false, reason: '地址太长' }
  }

  let target
  if (!raw) {
    target = new URL(`${DEFAULT_ORIGIN}/`)
  } else if (raw.startsWith('/') && !raw.startsWith('//') && !raw.startsWith('/\\')) {
    target = new URL(raw, DEFAULT_ORIGIN)
  } else {
    try {
      target = new URL(raw)
    } catch {
      return { ok: false, reason: '地址格式不对' }
    }
  }

  if (target.protocol !== 'https:' && target.protocol !== 'http:') {
    return { ok: false, reason: '只支持网页地址' }
  }
  if (!ALLOWED_HOSTS.has(target.hostname.toLowerCase()) || target.username || target.password || target.port) {
    return { ok: false, reason: '只能跳转到 AWMC 论坛' }
  }
  target.protocol = 'https:'

  // 其余参数（如 utm、来源标记）原样带过去，目标地址里已有的同名参数优先
  for (const [k, v] of url.searchParams) {
    if (TARGET_PARAMS.includes(k) || target.searchParams.has(k)) continue
    target.searchParams.append(k, v)
  }
  return { ok: true, location: target.toString() }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
}

function errorPage(reason) {
  const body = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>链接无效 · AWMC</title>
<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,-apple-system,"PingFang SC",sans-serif;background:#f6f7fb;color:#2c2f45}main{max-width:340px;padding:28px;text-align:center}h1{font-size:20px;margin:0 0 8px}p{color:#6b6f85;margin:0 0 20px;line-height:1.6}a{display:inline-block;padding:10px 20px;border-radius:999px;background:#5b6cf0;color:#fff;text-decoration:none}</style></head>
<body><main><h1>这个链接用不了</h1><p>${escapeHtml(reason)}。可以直接去论坛看看。</p><a href="${DEFAULT_ORIGIN}/">打开 AWMC 论坛</a></main></body></html>`
  return new Response(body, {
    status: 400,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' }
  })
}

export function handle(request) {
  const result = resolveTarget(request.url)
  if (!result.ok) {
    return errorPage(result.reason)
  }
  // EdgeOne 不接受空 body 的响应（返回 545 Error return from script），带一个兜底跳转页
  const href = escapeHtml(result.location)
  const body = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${href}"><title>正在前往 AWMC 论坛</title></head><body><p>正在前往 <a href="${href}">AWMC 论坛</a>…</p></body></html>`
  return new Response(body, {
    status: 302,
    headers: {
      Location: result.location,
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
      'Referrer-Policy': 'no-referrer'
    }
  })
}

export function onRequestGet({ request }) {
  return handle(request)
}

export function onRequestHead({ request }) {
  return handle(request)
}
