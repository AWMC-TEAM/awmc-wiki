import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const source = await readFile(new URL('./ask.js', import.meta.url), 'utf8')
const moduleUrl = `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`

const SAMPLE_CORPUS = [
  '---\nurl: https://wiki.awmc.team/guide/bot/intro.md\n---\n# AWMC QueryBot 使用说明\n使用 `mai绑定` 绑定舞萌账号。\n\n## 查 B50\n发送 `b50` 查看 Best 50 成绩图。',
  '---\nurl: https://wiki.awmc.team/guide/bot/stock.md\n---\n# 炒 BREAK 股市\n用 BREAK 买卖 5 家公司的股票。\n\n## 杠杆与强平\n100x 杠杆强平线为 0.8%，手续费一半进入保险金。',
  '---\nurl: https://wiki.awmc.team/guide/bot/phigros.md\n---\n# Phigros 查分（phi）\n绑定 TapTap 账号后即可查 B30 成绩图与等效 rks。'
].join('\n\n')

function sseStream(events) {
  const encoder = new TextEncoder()
  return new ReadableStream({
    start(controller) {
      for (const ev of events) {
        controller.enqueue(encoder.encode(ev))
      }
      controller.close()
    }
  })
}

async function runRequest({
  question = '怎么绑定舞萌账号？',
  page = '/guide/bot/intro',
  history = [],
  corpus = SAMPLE_CORPUS,
  currentPageBody = null,
  upstreamStatus = 200,
  upstreamHeaders = { 'Content-Type': 'text/event-stream' },
  upstreamBody = null,
  upstreamError = null,
  missingTimeoutApi = false
} = {}) {
  const { onRequestPost, onRequestGet } = await import(`${moduleUrl}#${crypto.randomUUID()}`)
  const originalFetch = globalThis.fetch
  const originalTimeout = AbortSignal.timeout
  if (missingTimeoutApi) AbortSignal.timeout = undefined
  const calls = []

  globalThis.fetch = async (url, options) => {
    const href = String(url)
    if (!options?.body) {
      if (href.endsWith('/llms-full.txt')) {
        return corpus ? new Response(corpus) : new Response('', { status: 404 })
      }
      if (currentPageBody !== null) {
        return currentPageBody
          ? new Response(currentPageBody, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
          : new Response('', { status: 404 })
      }
      if (href.endsWith('/guide/bot/intro.md')) {
        return new Response('# AWMC QueryBot 使用说明\n使用 `mai绑定` 绑定舞萌账号。', {
          headers: { 'Content-Type': 'text/markdown; charset=utf-8' }
        })
      }
      return new Response('', { status: 404 })
    }

    const payload = JSON.parse(options.body)
    calls.push(payload)
    if (upstreamError) throw upstreamError

    if (upstreamBody !== null) {
      return new Response(upstreamBody, { status: upstreamStatus, headers: upstreamHeaders })
    }
    return new Response(
      sseStream([
        'data: {"choices":[{"delta":{"content":"使用 `mai绑定`。"}}]}\n\n',
        'data: [DONE]\n'
      ]),
      { status: upstreamStatus, headers: upstreamHeaders }
    )
  }

  try {
    const response = await onRequestPost({
      request: new Request('https://wiki.awmc.team/api/ask', {
        method: 'POST',
        body: JSON.stringify({ question, history, page })
      }),
      env: { AI_API_KEY: 'test-only' }
    })
    return { response, text: await response.text(), calls, onRequestGet }
  } finally {
    globalThis.fetch = originalFetch
    AbortSignal.timeout = originalTimeout
  }
}

test('answers valid wiki questions in a single streaming LLM call with site index and docs context', async () => {
  const { response, text, calls } = await runRequest({ question: '100x 杠杆强平线是多少？', page: '/guide/bot/stock' })
  assert.equal(response.status, 200)
  assert.match(response.headers.get('content-type'), /text\/plain/)
  assert.equal(text, '使用 `mai绑定`。')
  assert.equal(calls.length, 1)
  assert.equal(calls[0].stream, true)

  const systemMsg = calls[0].messages[0]
  const docsMsg = calls[0].messages[1]
  assert.equal(systemMsg.role, 'system')
  assert.match(systemMsg.content, /炒 BREAK 股市/)
  assert.match(systemMsg.content, /Phigros/)
  assert.match(docsMsg.content, /<site-index>/)
  assert.match(docsMsg.content, /炒 BREAK 股市/)
  assert.match(docsMsg.content, /0\.8%/)
})

test('strips <think> reasoning tags even when split across SSE chunks and ignores reasoning_content', async () => {
  const stream = sseStream([
    'data: {"choices":[{"delta":{"reasoning_content":"先查一下文档"}}]}\n\n',
    'data: {"choices":[{"delta":{"content":"<thi"}}]}\n\n',
    'data: {"choices":[{"delta":{"content":"nk>内部思考内容</th"}}]}\n\n',
    'data: {"choices":[{"delta":{"content":"ink>\\n\\n发送 `b50` 即可查询。"}}]}\n\n',
    'data: [DONE]\n'
  ])
  const { response, text } = await runRequest({ question: '怎么查 B50？', upstreamBody: stream })
  assert.equal(response.status, 200)
  assert.equal(text, '发送 `b50` 即可查询。')
})

test('upstream HTTP 401/503 returns 502 JSON error instead of masking failure as 200 text', async () => {
  for (const status of [401, 503]) {
    const { response, text, calls } = await runRequest({
      question: '怎么绑定舞萌账号？',
      upstreamStatus: status,
      upstreamHeaders: { 'Content-Type': 'application/json' },
      upstreamBody: JSON.stringify({ error: { message: 'Invalid API key' } })
    })
    assert.equal(response.status, 502)
    assert.match(response.headers.get('content-type'), /application\/json/)
    const data = JSON.parse(text)
    assert.equal(data.error, 'upstream_error')
    assert.equal(data.status, status)
    assert.equal(data.detail, 'Invalid API key')
    assert.equal(calls.length, 1)
  }
})

test('upstream 200 JSON error body is reported as 502 upstream_error', async () => {
  const { response, text } = await runRequest({
    upstreamStatus: 200,
    upstreamHeaders: { 'Content-Type': 'application/json' },
    upstreamBody: JSON.stringify({ error: { message: 'quota exceeded' } })
  })
  assert.equal(response.status, 502)
  const data = JSON.parse(text)
  assert.equal(data.error, 'upstream_error')
  assert.equal(data.detail, 'quota exceeded')
})

test('upstream 200 non-stream JSON completion still works and strips <think> blocks', async () => {
  const { response, text } = await runRequest({
    upstreamStatus: 200,
    upstreamHeaders: { 'Content-Type': 'application/json' },
    upstreamBody: JSON.stringify({
      choices: [{ message: { content: '<think>reasoning</think>\n使用 `mai绑定`。' } }]
    })
  })
  assert.equal(response.status, 200)
  assert.equal(text, '使用 `mai绑定`。')
})

test('upstream timeout returns 504 without relying on AbortSignal.timeout', async () => {
  const abortError = new Error('aborted')
  abortError.name = 'AbortError'
  const { response, text } = await runRequest({
    upstreamError: abortError,
    missingTimeoutApi: true
  })
  assert.equal(response.status, 504)
  assert.equal(JSON.parse(text).error, 'upstream_timeout')
})

test('missing documentation returns 503 docs_unavailable without calling upstream LLM', async () => {
  const { response, text, calls } = await runRequest({
    corpus: '',
    currentPageBody: ''
  })
  assert.equal(response.status, 503)
  assert.equal(JSON.parse(text).error, 'docs_unavailable')
  assert.equal(calls.length, 0)
})

test('long current pages still retrieve matching sections from the bottom of that page', async () => {
  const filler = '这里是前面的说明内容。'.repeat(1200) // > 10000 chars
  const longPage = `# AWMC BOT 指令帮助\n${filler}\n\n## 隐藏成就补扫\n发送 \`成就补扫\` 即可重新扫描历史成就记录。`
  const longCorpus = `---\nurl: https://wiki.awmc.team/guide/bot/advanced.md\n---\n${longPage}`

  const { response, calls } = await runRequest({
    question: '成就补扫指令怎么用？',
    page: '/guide/bot/advanced',
    corpus: longCorpus,
    currentPageBody: longPage
  })
  assert.equal(response.status, 200)
  assert.equal(calls.length, 1)
  const docsContent = calls[0].messages[1].content
  assert.match(docsContent, /excerpt="intro"/)
  assert.match(docsContent, /发送 `成就补扫` 即可重新扫描历史成就记录/)
})

test('rejects path traversal in page parameter safely', async () => {
  const { response, calls } = await runRequest({
    question: '怎么绑定？',
    page: '/../../etc/passwd'
  })
  assert.equal(response.status, 200)
  assert.doesNotMatch(calls[0].messages[1].content, /etc\/passwd/)
})
