// The resume PDFs, printed by the shared headless Chrome (scripts/chrome.mjs) from the same
// HTML as the pages /cv/ and /en/cv/: resume/index.html → public/mykola-moiseiev-cv.pdf,
// resume/en.html → public/mykola-moiseiev-cv-en.pdf. Run it again whenever the resume
// changes. The fonts are the site's own, from public/fonts (resume/resume.css), so it works
// offline.
//
//   node scripts/build-resume.mjs [uk|en]      both when no language is given
//
// Needs Google Chrome and Node 22+ (built-in WebSocket); with nvm on this machine:
//   C:\Users\admin\AppData\Local\nvm\v24.13.1\node.exe scripts/build-resume.mjs

import { statSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { newTab } from './chrome.mjs'

const RESUMES = {
  uk: ['../resume/index.html', '../public/mykola-moiseiev-cv.pdf'],
  en: ['../resume/en.html', '../public/mykola-moiseiev-cv-en.pdf'],
}
const file = (path) => fileURLToPath(new URL(path, import.meta.url))

const langs = process.argv[2] ? [process.argv[2]] : Object.keys(RESUMES)
for (const lang of langs) {
  if (!RESUMES[lang]) {
    console.log(`Unknown language "${lang}": uk or en.`)
    process.exit(1)
  }
}
if (typeof WebSocket === 'undefined') {
  console.log('Needs Node 22 or newer (built-in WebSocket).')
  process.exit(1)
}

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
  for (const lang of langs) {
    const [src, out] = RESUMES[lang].map(file)
    const loaded = event('Page.loadEventFired')
    const nav = await send('Page.navigate', { url: pathToFileURL(src).href })
    if (nav.errorText) throw new Error(`${src}: ${nav.errorText}`)
    await loaded
    await send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true })
    // A4 and the margins from @page in resume.css, no header and footer, tagged like the
    // PDFs Chrome prints from the command line
    const { data } = await send('Page.printToPDF', { preferCSSPageSize: true, generateTaggedPDF: true })
    writeFileSync(out, Buffer.from(data, 'base64'))
    console.log(`${out} — ${Math.round(statSync(out).size / 1024)} KB`)
  }
} finally {
  ws.close()
  await tab.close()
}
