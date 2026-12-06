// The site's fonts, served from public/fonts instead of Google Fonts: Spectral, Jost and
// JetBrains Mono, Latin and Cyrillic, only the weights in use. Copied from the @fontsource
// packages (devDependencies); the @font-face rules are in src/styles/fonts.css (the site)
// and resume/resume.css (the resume, which also takes Spectral 400). Run it again after
// updating the packages.
//
//   node scripts/build-fonts.mjs

import { copyFileSync, mkdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const file = (path) => fileURLToPath(new URL(path, import.meta.url))
const SUBSETS = ['latin', 'cyrillic']
const FILES = [
  // Spectral: 200 and 300, upright and italic; 400 upright for the resume
  ...['200-normal', '200-italic', '300-normal', '300-italic', '400-normal'].map((w) => [
    '@fontsource/spectral',
    `spectral-SUBSET-${w}`,
  ]),
  // variable: one file for every weight
  ['@fontsource-variable/jost', 'jost-SUBSET-wght-normal'],
  ['@fontsource-variable/jetbrains-mono', 'jetbrains-mono-SUBSET-wght-normal'],
]

mkdirSync(file('../public/fonts'), { recursive: true })
let total = 0
for (const [pkg, name] of FILES) {
  for (const subset of SUBSETS) {
    const base = `${name.replace('SUBSET', subset)}.woff2`
    const out = file(`../public/fonts/${base}`)
    copyFileSync(file(`../node_modules/${pkg}/files/${base}`), out)
    total += statSync(out).size
    console.log(base)
  }
}
console.log(`${FILES.length * SUBSETS.length} files, ${Math.round(total / 1024)} KB`)
