// Who I am: the facts, the jobs, the skills, the film's crew and the contacts. One place
// for the closing credits (ContactSection) and, later, for the short /cv/ page. The texts
// are in uk/profile.js and en/profile.js (docs/roadmap.md, «Дві мови»); the contacts here
// are the same in both languages.
import { LANG } from './lang.js'
import * as uk from './uk/profile.js'
import * as en from './en/profile.js'

const TEXT = { uk, en }[LANG]

export const { NAME, ROLE, ABOUT, FACTS, EXPERIENCE, SKILLS, CREW, CREW_NOTE } = TEXT

export const EMAIL = 'moiseievmukola@gmail.com'

// An entry without `href` is shown dimmed and is not a link.
export const PHONE = { text: '+38 063 152 22 67', href: 'tel:+380631522267' }

// public/mykola-moiseiev-cv.pdf, printed from resume/index.html (scripts/build-resume.mjs).
// The resume is Ukrainian, so the English page leaves the link out until an English PDF
// is printed (docs/roadmap.md, «Дві мови»).
const RESUME_FILE = { uk: 'mykola-moiseiev-cv.pdf', en: null }[LANG]
export const RESUME_PDF = RESUME_FILE && `${import.meta.env.BASE_URL}${RESUME_FILE}`

export const LINKS = [
  { key: 'github', href: 'https://github.com/MokusM' },
  { key: 'linkedin', href: 'https://www.linkedin.com/in/koljamoiseiev/' },
  { key: 'telegram', href: 'https://t.me/k_moiseiev' },
  RESUME_PDF && { key: 'resume', href: RESUME_PDF },
]
  .filter(Boolean)
  .map(({ key, href }) => ({ label: TEXT.LINK_LABELS[key], href }))
