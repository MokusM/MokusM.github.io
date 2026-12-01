// Who I am: the facts, the jobs, the skills, the film's crew and the contacts. One file
// for the closing credits (ContactSection) and, later, for the short /cv/ page and the
// English version (docs/roadmap.md, stage 2). Plain spaces here: lib/typo.js ties the
// short words where the text is shown.

export const ABOUT =
  'Верстаю з 2016 року: лендинги й промо, інтернет-магазини, презентації для планшетів, адмін-панелі, листи. ' +
  'Найбільше люблю складні макети й анімації. У команді навчав верстальників і допомагав з технічними питаннями.'

// `count`: a figure that counts up to its value when the facts come into view
export const FACTS = [
  { value: '2016', label: 'у верстці', count: { from: 2000, to: 2016 } },
  { value: '60+', label: 'готових проєктів', count: { from: 0, to: 60, suffix: '+' } },
  { value: '2 місце', label: 'DevChallenge 11, Front-end, Pro' },
]

// From the resume, the newest first. `place` is the company; the current one is under NDA.
export const EXPERIENCE = [
  {
    years: '2023 — тепер',
    role: 'Frontend Developer',
    place: 'проєкт під NDA',
    text: 'Промо-сайти й лендинги на Vue 3: інтерактивні блоки, анімації, швидкість завантаження.',
  },
  {
    years: '2020 — 2023',
    role: 'Frontend Developer',
    place: 'InchKiev',
    text: 'SPA-презентації для планшетів на Vue: багато анімацій на GSAP, кілька мов інтерфейсу. Вів проєкти від макета до здачі.',
  },
  {
    years: '2016 — 2020',
    role: 'HTML-верстальник',
    place: 'SlicePlanet',
    text: 'Лендинги з анімацією, інтернет-магазини, сайти-візитки, адмін-панелі на Vue, листи. Правки WordPress, Bitrix і MODX.',
  },
]

export const SKILLS = [
  'Vue 3 · Nuxt',
  'GSAP · ScrollTrigger',
  'Pixi.js',
  'SCSS · анімації CSS і SVG',
  'Figma → код',
  'Claude Code · Higgsfield',
]

// Who made this site, set as a film's crew: the role, then the name.
export const CREW = [
  { role: 'Режисура й код', name: 'Микола Мойсеєв' },
  { role: 'Кадри', name: 'Higgsfield', note: 'за моєю розкадровкою' },
  { role: 'Асистент', name: 'Claude Code' },
  { role: 'Шрифти', name: 'Spectral · Jost' },
]

export const CREW_NOTE =
  'ШІ тут — знімальна група: кадри й чорнова робота. Рішення, смак і перевірка кожного кадру — мої.'

export const EMAIL = 'moiseievmukola@gmail.com'

// An entry without `href` is shown dimmed and is not a link.
export const PHONE = { text: '+38 063 152 22 67', href: 'tel:+380631522267' }

// public/mykola-moiseiev-cv.pdf, printed from resume/index.html (scripts/build-resume.mjs)
export const RESUME_PDF = `${import.meta.env.BASE_URL}mykola-moiseiev-cv.pdf`

export const LINKS = [
  { label: 'GitHub', href: 'https://github.com/MokusM' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/koljamoiseiev/' },
  { label: 'Telegram', href: 'https://t.me/k_moiseiev' },
  { label: 'Резюме · PDF', href: RESUME_PDF },
]
