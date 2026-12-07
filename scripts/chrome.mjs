// The one headless Chrome the scripts here share (and the other scripts on this machine:
// D:\claude\tools\chrome.mjs starts the same one). Each new Chrome with a fresh profile
// checks the Windows password with an empty one and leaves a failed sign-in; enough of them
// lock the account. So Chrome is started once, with a fixed profile, and keeps running;
// a script only opens a tab in a clean context of its own and closes it.
//
//   const tab = await newTab()
//   const ws = new WebSocket(tab.ws)       // CDP of that tab
//   …
//   ws.close(); await tab.close()
//
// To close the browser itself: node D:/claude/tools/chrome.mjs stop

import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PROFILE = 'C:/Users/admin/AppData/Local/claude-chrome-profile'
const PORT = 9444
const HTTP = `http://127.0.0.1:${PORT}`

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function version() {
  try {
    return await fetch(`${HTTP}/json/version`).then((r) => r.json())
  } catch {
    return null
  }
}

async function browser() {
  let v = await version()
  if (v) return v
  mkdirSync(PROFILE, { recursive: true })
  spawn(
    CHROME,
    [
      '--headless=new',
      `--remote-debugging-port=${PORT}`,
      `--user-data-dir=${PROFILE}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-sync',
      '--disable-extensions',
      '--disable-component-update',
      '--disable-background-timer-throttling',
      '--disable-backgrounding-occluded-windows',
      '--disable-renderer-backgrounding',
      '--hide-scrollbars',
      '--mute-audio',
      '--autoplay-policy=no-user-gesture-required',
      'about:blank',
    ],
    { detached: true, stdio: 'ignore', windowsHide: true },
  ).unref()
  for (let i = 0; i < 100 && !v; i++) {
    await sleep(200)
    v = await version()
  }
  if (!v) throw new Error(`Chrome did not start on port ${PORT}`)
  return v
}

export async function newTab() {
  const v = await browser()
  const ws = new WebSocket(v.webSocketDebuggerUrl)
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true })
    ws.addEventListener('error', () => reject(new Error('cannot connect to Chrome')), { once: true })
  })
  let seq = 0
  const pending = new Map()
  ws.addEventListener('message', (e) => {
    const msg = JSON.parse(e.data)
    if (!pending.has(msg.id)) return
    const { resolve, reject } = pending.get(msg.id)
    pending.delete(msg.id)
    msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result)
  })
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++seq
      pending.set(id, { resolve, reject })
      ws.send(JSON.stringify({ id, method, params }))
    })
  // the context goes away with this connection too, if the script dies before close()
  const { browserContextId } = await send('Target.createBrowserContext', { disposeOnDetach: true })
  const { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId, newWindow: true })
  return {
    ws: `ws://127.0.0.1:${PORT}/devtools/page/${targetId}`,
    async close() {
      try {
        await send('Target.disposeBrowserContext', { browserContextId })
      } catch {}
      ws.close()
    },
  }
}
