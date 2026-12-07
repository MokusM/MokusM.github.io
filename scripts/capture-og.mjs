// The link preview cards, 1200 × 630: the title card of the first screen without the strip
// of cases, so it does not go stale when the cases change — public/og.jpg from the
// Ukrainian page, public/og-en.jpg from the English one. Run it again whenever the title
// or the subheading changes.
//
//   npm run dev                      (in another terminal; the card is shot from the dev page)
//   node scripts/capture-og.mjs [uk|en] [origin]      origin: http://localhost:5173
//
// ?p=1 is the dev-only freeze of the scene at its end, where the title card stands.
// Needs Google Chrome and Node 22+ (built-in WebSocket); with nvm on this machine:
//   C:\Users\admin\AppData\Local\nvm\v24.13.1\node.exe scripts/capture-og.mjs

import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { newTab } from './chrome.mjs'

const lang = process.argv[2] === 'en' ? 'en' : 'uk'
const origin = process.argv[3] || 'http://localhost:5173'
const url = `${origin}${{ uk: '/', en: '/en/' }[lang]}?p=1`
const OUT = fileURLToPath(new URL(`../public/${{ uk: 'og.jpg', en: 'og-en.jpg' }[lang]}`, import.meta.url))
if (typeof WebSocket === 'undefined') {
  console.log('Needs Node 22 or newer (built-in WebSocket).')
  process.exit(1)
}

// no strip of cases and no language switch; the hero's own bottom bar with the still
// timecode instead of the fixed one, whose timecode runs
const CSS = `
  .hero__cases { display: none !important; }
  .site-nav li:has(> .site-nav__lang) { display: none !important; }
  .scene-bar { visibility: hidden !important; }
  .hero--live > .credits { visibility: visible !important; }
  .scene__skip { display: none !important; }
`

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const tab = await newTab()
const ws = new WebSocket(tab.ws)
await new Promise((r) => ws.addEventListener('open', r, { once: true }))
let seq = 0
const pending = new Map()
const waiters = []
ws.addEventListener('message', (e) => {
  const msg = JSON.parse(e.data)
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id)
    pending.delete(msg.id)
    msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result)
  } else if (msg.method) {
    for (const w of waiters.splice(0)) w(msg)
  }
})
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++seq
    pending.set(id, { resolve, reject })
    ws.send(JSON.stringify({ id, method, params }))
  })
const event = (name, timeout = 30000) =>
  new Promise((resolve) => {
    const t = setTimeout(resolve, timeout)
    const check = (msg) => (msg.method === name ? (clearTimeout(t), resolve(msg)) : waiters.push(check))
    waiters.push(check)
  })

try {
  await send('Page.enable')
  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false })
  const loaded = event('Page.loadEventFired')
  const nav = await send('Page.navigate', { url })
  if (nav.errorText) throw new Error(`${url}: ${nav.errorText} — is the dev server running?`)
  await loaded
  await send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true })
  await sleep(2500) // the frames and the beam load, the scene settles at its end
  await send('Runtime.evaluate', {
    expression: `document.head.insertAdjacentHTML('beforeend', ${JSON.stringify(`<style>${CSS}</style>`)})`,
  })
  await sleep(500)
  const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 88 })
  writeFileSync(OUT, Buffer.from(data, 'base64'))
  console.log(OUT)
} finally {
  ws.close()
  await tab.close()
}
