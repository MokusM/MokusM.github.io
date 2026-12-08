// Cases shown on the page (CasesSection) and opened at #/cases/<slug> (CasePage).
// Media live in public/cases/<slug>/.
//
// A case is two halves. Here, shared by both languages:
//   slug       — part of the link, latin letters and dashes: #/cases/plus
//   genre      — the kind of work, a key from content/genres.js: promo, spa, canvas;
//                «Жанри» counts the cases of each
//   stack      — list of technologies, shown as plain text
//   url        — live site, optional ('' hides the link); { uk, en } for a site that opens
//                in the page's language by its link (?lang=en)
//   code       — the repository, optional
//   before     — the original of a remaster, optional
//   demos      — instead of url and code, for a case of several projects:
//                [{ name, url, code }], a link to each and to its repository
//   cover      — media for the list and the top of the case page; `thumb` — a small copy
//                for the strip at the bottom of the first screen; `focus` — which part
//                of it that wide strip shows (CSS background-position), `zoom` — how
//                much closer than "the cover fills the strip" (1.5 = a detail); src and thumb
//                are { uk, en } when the shot has the site's words in it (media.js)
// And what the case says — title, summary, type, client, year, role, the cover's alt
// text and the body — in uk/cases.js and en/cases.js, under the same slug. A new case
// gets all three; scripts/check-languages.mjs stops the build if one is missing.
//
// A media item: { src, kind: 'image' | 'video', poster, alt, ratio, hint, caption }
//   src    — path inside public/, e.g. 'cases/plus/cover.webp'; empty — a placeholder frame
//   kind   — 'video' plays muted in a loop while on screen (mp4/webm, ~6–10 s), poster is its still
//   ratio  — CSS aspect-ratio of the frame, e.g. '16 / 10'
//   hint   — what goes there; shown only on the placeholder frame
//   caption — a short label on the frame, for a picture that does not explain itself
//
// Screenshots of a live site: scripts/capture-site.mjs (desktop 1440 × 900 and phone
// 390 × 844 at chosen scroll positions), then WebP — cover/screen 1600 px wide,
// thumb 640, phone shots 780.
//
// Order (docs/roadmap.md, «Ревізія 30.11»): what a reader must see in the first 30
// seconds goes first.
import { LANG } from './lang.js'
import { DESKTOP, WIDE } from './media.js'
import { cases as TEXT } from './text.js'

// a cover with the site's words in it: the English page shows its copy from <slug>/en/
function inEnglish(slug, name) {
  return { uk: `cases/${slug}/${name}.webp`, en: `cases/${slug}/en/${name}.webp` }
}

export const CASE_FACTS = [
  // The site itself, as a case: how it is made and where the AI tools were used. The
  // screens are taken from the running site (scripts/capture-site.mjs with ?p=…), the
  // pair of desk frames from frames/test. The facts are from docs/storyboard.md.
  {
    slug: 'portfolio',
    genre: 'promo',
    stack: ['Vue 3', 'GSAP ScrollTrigger', 'WebGL', 'Higgsfield', 'Claude Code'],
    url: 'https://mokusm.github.io/',
    code: 'https://github.com/MokusM/MokusM.github.io',
    cover: { src: inEnglish('portfolio', 'cover'), ratio: DESKTOP, thumb: inEnglish('portfolio', 'thumb'), focus: '55% 42%' },
  },
  // A promo concept of Ukrainian cuisine, its own repo (D:\claude\ukrainian-food). Shots
  // from the live site: scripts/capture-site.mjs, and the entrance stages timed from the
  // end of the preloader. The video of the table (uk and ?lang=en) is a screencast of the
  // live site at 1280 × 800: two arrow presses and a drag, recorded with the page clock
  // slowed four times and sped back up, so it plays at 30 fps. The English cover is the
  // same first screen from ?lang=en, with "Borshch" in Latin letters. The facts are from
  // the project's README.
  {
    slug: 'ukrainian-food',
    genre: 'promo',
    stack: ['Vue 3', 'GSAP ScrollTrigger', 'VueUse', 'Canvas', 'SVG', 'SCSS'],
    url: { uk: 'https://mokusm.github.io/ukrainian-food/', en: 'https://mokusm.github.io/ukrainian-food/?lang=en' },
    code: 'https://github.com/MokusM/ukrainian-food',
    cover: { src: inEnglish('ukrainian-food', 'cover'), ratio: DESKTOP, thumb: inEnglish('ukrainian-food', 'thumb'), focus: '50% 36%' },
  },
  // A Halloween promo concept with a wheel of fortune, its own repo
  // (D:\claude\remasters\halloween-wheel); the promo and the prizes are made up, the art is
  // from Higgsfield. Stills from the site, each section scrolled to the top of the screen
  // (desktop 1440 × 900, phone 390 × 844); the last phone shot is a real spin that landed
  // on the super prize. Every shot and the video have an English copy in en/, taken from
  // ?lang=en. The video is a screencast at 1280 × 800: the first screen, a scroll to the
  // wheel and one spin, recorded with the page clock slowed four times. The facts are from
  // the project's README.
  {
    slug: 'midnight-wheel',
    genre: 'promo',
    stack: ['Nuxt 4', 'Vue 3', 'PixiJS 8', 'GSAP ScrollTrigger', 'VueUse', 'SCSS'],
    url: { uk: 'https://mokusm.github.io/halloween-wheel/', en: 'https://mokusm.github.io/halloween-wheel/?lang=en' },
    code: 'https://github.com/MokusM/halloween-wheel',
    cover: { src: inEnglish('midnight-wheel', 'cover'), ratio: DESKTOP, thumb: inEnglish('midnight-wheel', 'thumb'), focus: '45% 40%' },
  },
  // A slot demo built from its Figma file and the animator's Spine
  // files (D:\claude\remasters\crypto-chain). Stills from the live site: the cover and the first
  // phone shot are the idle screen, the other two are spins with ?seed=11 (the first one wins
  // with wilds, the second has a scatter on the second reel). The video is one spin with ?seed=81, a wild win and a
  // Big Win, a screencast of the production build at 1280 × 800 with the page clock slowed
  // three times.
  {
    slug: 'crypto-chain',
    genre: 'canvas',
    stack: ['TypeScript', 'Vue 3', 'PixiJS 8', 'Spine', 'GSAP', 'Web Audio'],
    url: 'https://mokusm.github.io/crypto-chain/',
    code: 'https://github.com/MokusM/crypto-chain',
    cover: { src: 'cases/crypto-chain/cover.webp', ratio: DESKTOP, thumb: 'cases/crypto-chain/thumb.webp', focus: '50% 40%' },
  },
  // Two CLM demos for iPad as one case: Loremex (D:\claude\clm-demo, information slides,
  // 2048 × 1536) and Laboris (D:\claude\clm-symptoms, a drag-and-drop patient game,
  // 1920 × 1080). Their screens are in English only, so both languages share every file.
  // Stills from headless Chrome at the stage size; the cover lays a Loremex slide and a
  // solved Laboris patient over the site's dark ground. The videos are screencasts with
  // the page clock (JS timers and CSS animations) slowed four times and sped back up to
  // 30 fps; the grey dot is where a finger touches. The facts are from both READMEs.
  {
    slug: 'clm',
    genre: 'spa',
    stack: ['Vue 3', 'Vite', 'GSAP Draggable + Flip', 'VueUse', 'SCSS', 'Veeva CLM'],
    demos: [
      { name: 'Loremex', url: 'https://mokusm.github.io/clm-demo/', code: 'https://github.com/MokusM/clm-demo' },
      { name: 'Laboris', url: 'https://mokusm.github.io/clm-symptoms/', code: 'https://github.com/MokusM/clm-symptoms' },
    ],
    cover: { src: 'cases/clm/cover.webp', ratio: DESKTOP, thumb: 'cases/clm/thumb.webp', focus: '45% 35%' },
  },
  // A remaster of my 2021 crypto exchange interface (D:\claude\remasters\exchange). The
  // design is the original one; the calculator, steps, languages and the light theme work.
  {
    slug: 'plus',
    genre: 'spa',
    stack: ['Nuxt 4', 'Vue 3', 'GSAP', 'VueUse', 'SCSS'],
    url: { uk: 'https://mokusm.github.io/plus-exchange/', en: 'https://mokusm.github.io/plus-exchange/?lang=en' },
    code: 'https://github.com/MokusM/plus-exchange',
    cover: { src: inEnglish('plus', 'cover'), ratio: DESKTOP, thumb: inEnglish('plus', 'thumb'), focus: '50% 56%', zoom: 1.4 },
  },
  // A remaster of my 2021 jQuery landing page (D:\claude\remasters\cement): the same
  // design, new code. Shots from the remaster's case/ folder, numbers from its README.
  {
    slug: 'm3-opt',
    genre: 'promo',
    stack: ['Nuxt 4', 'Vue 3', 'GSAP ScrollTrigger', 'Lenis', 'Swiper'],
    url: 'https://mokusm.github.io/m3opt/',
    code: 'https://github.com/MokusM/m3opt',
    cover: { src: 'cases/m3-opt/cover.webp', ratio: DESKTOP, thumb: 'cases/m3-opt/thumb.webp', focus: '50% 17%' },
  },
  // A remaster of my 2022 test task «Сундуки» (D:\claude\remasters\chest): new stack,
  // new art from Higgsfield, new animation. Shots and the video from its case/ folder.
  {
    slug: 'chest',
    genre: 'canvas',
    stack: ['PixiJS 8', 'Nuxt 4', 'Vue 3', 'GSAP'],
    url: { uk: 'https://mokusm.github.io/gnome-treasury/', en: 'https://mokusm.github.io/gnome-treasury/?lang=en' },
    code: 'https://github.com/MokusM/gnome-treasury',
    before: 'https://chest-chi.vercel.app/',
    cover: { src: inEnglish('chest', 'cover'), ratio: WIDE, thumb: inEnglish('chest', 'thumb'), focus: '35% 45%' },
  },
  // The browser game from github.com/MokusM/arcade-shooter. Stills and the fight video
  // are taken from the live game with a bot playing it (desktop 1600 × 900, phone
  // 390 × 844), so every frame is a real moment of play.
  {
    slug: 'arcade-shooter',
    genre: 'canvas',
    stack: ['PixiJS 8', 'JavaScript', 'Web Audio'],
    url: 'https://arcade-shooter-five.vercel.app',
    code: 'https://github.com/MokusM/arcade-shooter',
    cover: { src: 'cases/arcade-shooter/cover.webp', ratio: WIDE, thumb: 'cases/arcade-shooter/thumb.webp', focus: '60% 30%' },
  },
]

const inLanguage = (link) => (link && typeof link === 'object' ? link[LANG] : link)

export const CASES = CASE_FACTS.map((facts) => {
  const { coverAlt, ...text } = TEXT.CASES[facts.slug]
  const cover = { ...facts.cover, src: inLanguage(facts.cover.src), thumb: inLanguage(facts.cover.thumb), alt: coverAlt }
  return { ...facts, url: inLanguage(facts.url), ...text, cover }
})

// Earlier work, one line under the list: year, name, a link to the original page.
// Only originals with no Russian on them; the others come back as remasters.
export const ARCHIVE_FACTS = [
  { key: 'coffe', year: '2017', url: 'https://mokusm.github.io/originals/coffe/' },
]

export const ARCHIVE = ARCHIVE_FACTS.map(({ key, ...a }) => ({ ...a, title: TEXT.ARCHIVE[key] }))

export const caseNumber = (i) => String(i + 1).padStart(2, '0')
export const findCase = (slug) => CASES.findIndex((c) => c.slug === slug)
