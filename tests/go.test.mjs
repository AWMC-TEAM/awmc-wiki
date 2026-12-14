import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const source = await readFile(new URL('../edge-functions/go.js', import.meta.url), 'utf8')
const { resolveTarget, onRequestGet } = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`)

const W = 'https://wiki.awmc.team/go'

test('路径参数跳到论坛', () => {
  assert.deepEqual(resolveTarget(`${W}?to=/awmc/`), { ok: true, location: 'https://bbs.wmc.pub/awmc/' })
  assert.equal(resolveTarget(`${W}?u=%2Fthreads%2F12%2F`).location, 'https://bbs.wmc.pub/threads/12/')
})

test('无参数去论坛首页', () => {
  assert.equal(resolveTarget(W).location, 'https://bbs.wmc.pub/')
})

test('其余参数带过去，目标自带参数优先', () => {
  assert.equal(resolveTarget(`${W}?to=/awmc/&utm=qr`).location, 'https://bbs.wmc.pub/awmc/?utm=qr')
  assert.equal(resolveTarget(`${W}?to=${encodeURIComponent('/a/?utm=x')}&utm=qr`).location, 'https://bbs.wmc.pub/a/?utm=x')
})

test('完整地址只认白名单主机，并升级 https', () => {
  assert.equal(resolveTarget(`${W}?to=${encodeURIComponent('http://awmc.cc/x')}`).location, 'https://awmc.cc/x')
  for (const bad of ['https://evil.com/', 'https://bbs.wmc.pub.evil.com/', '//evil.com/x', '/\\evil.com',
    'javascript:alert(1)', 'https://user@bbs.wmc.pub/', 'https://bbs.wmc.pub:8443/', 'not a url']) {
    assert.equal(resolveTarget(`${W}?to=${encodeURIComponent(bad)}`).ok, false, bad)
  }
})

test('响应：302 与 400 提示页', async () => {
  const ok = onRequestGet({ request: new Request(`${W}?to=/awmc/`) })
  assert.equal(ok.status, 302)
  assert.equal(ok.headers.get('Location'), 'https://bbs.wmc.pub/awmc/')
  assert.equal(ok.headers.get('Cache-Control'), 'no-store')
  const bad = onRequestGet({ request: new Request(`${W}?to=https://evil.com/<b>`) })
  assert.equal(bad.status, 400)
  const html = await bad.text()
  assert.match(html, /只能跳转到 AWMC 论坛/)
  assert.doesNotMatch(html, /evil/)
})
