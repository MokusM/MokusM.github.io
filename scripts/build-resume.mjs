// The resume PDFs, printed by headless Chrome from the same HTML as the pages /cv/ and
// /en/cv/: resume/index.html → public/mykola-moiseiev-cv.pdf, resume/en.html →
// public/mykola-moiseiev-cv-en.pdf. Run it again whenever the resume changes. The fonts
// are the site's own, from public/fonts (resume/resume.css), so it works offline.
//
//   node scripts/build-resume.mjs [uk|en]      both when no language is given

import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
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
  const [src, out] = RESUMES[lang].map(file)
  const profile = mkdtempSync(join(tmpdir(), 'resume-'))
  const run = spawnSync(CHROME, [
    '--headless=new',
    `--user-data-dir=${profile}`,
    '--no-first-run',
    '--no-pdf-header-footer',
    '--virtual-time-budget=8000',
    `--print-to-pdf=${out}`,
    pathToFileURL(src).href,
  ])
  rmSync(profile, { recursive: true, force: true })

  if (run.status !== 0) {
    console.log(String(run.stderr))
    process.exit(1)
  }
  console.log(`${out} — ${Math.round(statSync(out).size / 1024)} KB`)
}
