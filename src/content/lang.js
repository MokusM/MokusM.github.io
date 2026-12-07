// The language of the page. Each HTML entry sets its own <html lang>: index.html is
// Ukrainian, en/index.html English (docs/roadmap.md, «Дві мови»). Everything a visitor
// reads lives in content/uk and content/en, key for key; text.js loads only the page's
// language, and the files next to this one add what both share (links, pictures, stack).
// Outside a browser (scripts/check-languages.mjs) it is Ukrainian.
export const LANG = typeof document !== 'undefined' && document.documentElement.lang === 'en' ? 'en' : 'uk'

const ROOT = '/'

// The switch in the nav leads to the other language. Its label is in that language, so
// it is kept here and not in the texts of this one. The name starts with the label, so
// voice control finds the link by what is written on it.
export const OTHER = {
  uk: { code: 'en', label: 'EN', name: 'EN, English version', path: `${ROOT}en/` },
  en: { code: 'uk', label: 'UA', name: 'UA, Українська версія', path: ROOT },
}[LANG]
