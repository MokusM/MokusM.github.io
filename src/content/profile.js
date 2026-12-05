// Who I am: the facts, the jobs, the skills, the film's crew and the contacts, for the
// closing credits (ContactSection). The resume pages /cv/ and /en/cv/ are plain HTML in
// resume/ and keep their own copy of these facts: change both. The texts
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

// The resume in the page's language, printed from resume/index.html and resume/en.html
// (npm run resume).
const RESUME_FILE = { uk: 'mykola-moiseiev-cv.pdf', en: 'mykola-moiseiev-cv-en.pdf' }[LANG]
export const RESUME_PDF = `${import.meta.env.BASE_URL}${RESUME_FILE}`

export const LINKS = [
  { key: 'github', href: 'https://github.com/MokusM' },
  { key: 'linkedin', href: 'https://www.linkedin.com/in/koljamoiseiev/' },
  { key: 'telegram', href: 'https://t.me/k_moiseiev' },
  { key: 'resume', href: RESUME_PDF },
].map(({ key, href }) => ({ label: TEXT.LINK_LABELS[key], href }))
