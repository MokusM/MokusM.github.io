// Who I am, in English: the pair of uk/profile.js, key for key.
// Draft translation of 06.12.2026 — check it.

export const NAME = 'Mykola Moiseiev'
export const ROLE = 'front-end developer'

export const ABOUT =
  'I have been building websites since 2016: landing pages and promo sites, online stores, tablet presentations, admin panels, emails. ' +
  'I love complex layouts and animation most. On my team I mentored junior HTML/CSS developers and helped with technical questions.'

export const FACTS = [
  { value: '2016', label: 'the year I started', count: { from: 2000, to: 2016 } },
  { value: '60+', label: 'finished projects', count: { from: 0, to: 60, suffix: '+' } },
]

export const EXPERIENCE = [
  {
    years: '2023 – present',
    role: 'Front-End Developer',
    place: 'project under NDA',
    text: 'Promo sites and landing pages in Vue 3: interactive blocks, animation, loading speed.',
  },
  {
    years: '2020 – 2023',
    role: 'Front-End Developer',
    place: 'InchKiev',
    text: 'SPA presentations for tablets in Vue: a lot of GSAP animation, several interface languages. I led projects from design to delivery.',
  },
  {
    years: '2016 – 2020',
    role: 'HTML/CSS Developer',
    place: 'SlicePlanet',
    text: 'Landing pages with animation, online stores, brochure sites, admin panels in Vue, emails. Fixes in WordPress, Bitrix and MODX.',
  },
]

export const SKILLS = [
  'Vue 3 · Nuxt',
  'GSAP · ScrollTrigger',
  'Pixi.js',
  'SCSS · CSS and SVG animation',
  'Figma → code',
  'Claude Code · Higgsfield',
]

export const CREW = [
  { role: 'Direction and code', name: 'Mykola Moiseiev' },
  { role: 'Imagery', name: 'Higgsfield', note: 'from my storyboard' },
  { role: 'Assistant', name: 'Claude Code' },
  { role: 'Typefaces', name: 'Spectral · Jost' },
]

export const CREW_NOTE =
  'AI here is the film crew: the imagery and the rough work. The decisions, the taste and the final check on every frame are mine.'

export const LINK_LABELS = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
  telegram: 'Telegram',
  resume: 'CV · PDF',
}
