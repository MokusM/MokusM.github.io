// Both languages of the site say the same things. Every file in src/content/uk has its pair
// in src/content/en with the same keys, the same number of items and the same pictures
// (or their English copies in an en/ folder next to them, media.js), every picture is in
// public/, and nothing in English is left in Cyrillic. Every case, archive entry and genre
// listed in the shared files has its text in both. Runs before every build (package.json),
// so a case cannot go live in one language only; on its own: npm run check.
import { existsSync } from 'node:fs'
import { CASE_FACTS, ARCHIVE_FACTS } from '../src/content/cases.js'
import { GENRE_KEYS } from '../src/content/genres.js'
import * as ukCases from '../src/content/uk/cases.js'
import * as enCases from '../src/content/en/cases.js'
import * as ukProfile from '../src/content/uk/profile.js'
import * as enProfile from '../src/content/en/profile.js'
import * as ukGenres from '../src/content/uk/genres.js'
import * as enGenres from '../src/content/en/genres.js'
import ukUi from '../src/content/uk/ui.js'
import enUi from '../src/content/en/ui.js'

const PAIRS = [
  ['cases.js', ukCases, enCases],
  ['profile.js', ukProfile, enProfile],
  ['genres.js', ukGenres, enGenres],
  ['ui.js', ukUi, enUi],
]

// the same in both languages: the file, the frame, the figure
const SAME = new Set(['src', 'poster', 'ratio', 'kind', 'value'])
const CYRILLIC = /[А-Яа-яІіЇїЄєҐґ]/
// a file inside public/; an English copy has the same name in an en/ folder next to it
const FILES = new Set(['src', 'poster', 'thumb'])
const englishCopy = (path) => path.replace(/[^/]+$/, 'en/$&')
const files = new Set()

const problems = []
let strings = 0

function compare(uk, en, path, key) {
  const kind = (v) => (Array.isArray(v) ? 'array' : v === null ? 'null' : typeof v)
  if (kind(uk) !== kind(en)) {
    problems.push(`${path}: ${kind(uk)} in Ukrainian, ${kind(en)} in English`)
    return
  }
  if (Array.isArray(uk)) {
    if (uk.length !== en.length) problems.push(`${path}: ${uk.length} items in Ukrainian, ${en.length} in English`)
    uk.slice(0, en.length).forEach((v, i) => compare(v, en[i], `${path}[${i}]`, key))
  } else if (kind(uk) === 'object') {
    const ukKeys = Object.keys(uk)
    const enKeys = Object.keys(en)
    for (const k of ukKeys) if (!enKeys.includes(k)) problems.push(`${path}.${k}: missing in English`)
    for (const k of enKeys) if (!ukKeys.includes(k)) problems.push(`${path}.${k}: in English only`)
    for (const k of ukKeys) if (enKeys.includes(k)) compare(uk[k], en[k], `${path}.${k}`, k)
  } else if (typeof uk === 'string') {
    strings++
    if (FILES.has(key)) for (const file of [uk, en]) if (file) files.add(file)
    if (SAME.has(key)) {
      const copy = FILES.has(key) && en === englishCopy(uk)
      if (uk !== en && !copy) problems.push(`${path}: must be the same in both languages («${uk}» / «${en}»)`)
    } else if (!uk !== !en) {
      problems.push(`${path}: empty in ${uk ? 'English' : 'Ukrainian'} only`)
    } else if (CYRILLIC.test(en)) {
      problems.push(`${path}: Cyrillic in English: «${en}»`)
    }
  } else if (typeof uk === 'function') {
    // a label made from a number (t.sceneOf, t.genres.count): try a few
    for (const n of [1, 3, 7]) {
      const out = String(en(n, 7))
      if (CYRILLIC.test(out)) problems.push(`${path}(${n}): Cyrillic in English: «${out}»`)
    }
  } else if (uk !== en) {
    problems.push(`${path}: ${uk} in Ukrainian, ${en} in English`)
  }
}

for (const [file, uk, en] of PAIRS) compare(uk, en, file)

function listed(what, keys, text) {
  for (const k of keys) if (!(k in text)) problems.push(`${what} «${k}»: no text in uk/ (and en/)`)
  for (const k of Object.keys(text)) if (!keys.includes(k)) problems.push(`${what} «${k}»: has a text but is not listed in the shared file`)
}

for (const { cover } of CASE_FACTS) {
  for (const file of [cover.src, cover.thumb].flatMap((f) => (f && typeof f === 'object' ? Object.values(f) : [f]))) {
    if (file) files.add(file)
  }
}
for (const file of files) {
  if (!existsSync(new URL(`../public/${file}`, import.meta.url))) problems.push(`${file}: no such file in public/`)
}

listed('case', CASE_FACTS.map((c) => c.slug), ukCases.CASES)
listed('archive entry', ARCHIVE_FACTS.map((a) => a.key), ukCases.ARCHIVE)
listed('genre', GENRE_KEYS, ukGenres.GENRES)

if (problems.length) {
  console.error(`The Ukrainian and English texts do not match (src/content/uk, src/content/en):\n`)
  for (const p of problems) console.error(`  ${p}`)
  console.error(`\n${problems.length} problem(s).`)
  process.exit(1)
}
console.log(`Languages: uk and en match — ${strings} texts, ${CASE_FACTS.length} cases.`)
