// The resume PDF, public/mykola-moiseiev-cv.pdf, printed from resume/index.html by headless
// Chrome. Run it again whenever the resume changes. The fonts come from Google Fonts, so it
// needs the network.
//
//   node scripts/build-resume.mjs

import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const SRC = fileURLToPath(new URL('../resume/index.html', import.meta.url))
const OUT = fileURLToPath(new URL('../public/mykola-moiseiev-cv.pdf', import.meta.url))
const profile = mkdtempSync(join(tmpdir(), 'resume-'))

const run = spawnSync(CHROME, [
  '--headless=new',
  `--user-data-dir=${profile}`,
  '--no-first-run',
  '--no-pdf-header-footer',
  '--virtual-time-budget=8000',
  `--print-to-pdf=${OUT}`,
  pathToFileURL(SRC).href,
])
rmSync(profile, { recursive: true, force: true })

if (run.status !== 0) {
  console.log(String(run.stderr))
  process.exit(1)
}
console.log(`${OUT} — ${Math.round(statSync(OUT).size / 1024)} KB`)
