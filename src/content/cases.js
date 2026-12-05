// Cases shown on the page (CasesSection) and opened at #/cases/<slug> (CasePage).
// Media live in public/cases/<slug>/.
//
// A case is two halves. Here, shared by both languages:
//   slug       — part of the link, latin letters and dashes: #/cases/plus
//   genre      — the kind of work, a key from content/genres.js: promo, shop, spa, canvas,
//                email, support; «Жанри» counts the cases of each
//   stack      — list of technologies, shown as plain text
//   url        — live site, optional ('' hides the link)
//   code       — the repository, optional
//   before     — the original of a remaster, optional
//   cover      — media for the list and the top of the case page; `thumb` — a small copy
//                for the strip at the bottom of the first screen; `focus` — which part
//                of it that wide strip shows (CSS background-position), `zoom` — how
//                much closer than "the cover fills the strip" (1.5 = a detail)
//   placeholder — true for a case still to be written: the first screen shows "скоро"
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
import * as uk from './uk/cases.js'
import * as en from './en/cases.js'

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
    cover: { src: 'cases/portfolio/cover.webp', ratio: DESKTOP, thumb: 'cases/portfolio/thumb.webp', focus: '55% 42%' },
  },
  // A promo concept of Ukrainian cuisine, its own repo (D:\claude\ukrainian-food). Shots
  // from the live site: scripts/capture-site.mjs, and the entrance stages timed from the
  // end of the preloader. The facts are from the project's README.
  {
    slug: 'ukrainian-food',
    title: 'Застілля',
    summary:
      'Промо української кухні: шість страв на круглому столі, який можна крутити, і сторінка, що перефарбовується під кожну страву. Далі — історія шести країв із вишитою мапою.',
    type: 'Промо-сторінка',
    genre: 'promo',
    client: '',
    year: '2026',
    role: 'Ідея, кадри, код',
    stack: ['Vue 3', 'GSAP ScrollTrigger', 'VueUse', 'Canvas', 'SVG', 'SCSS'],
    url: 'https://mokusm.github.io/ukrainian-food/',
    code: 'https://github.com/MokusM/ukrainian-food',
    cover: {
      ...media('ukrainian-food', 'cover', 'Перший екран: великий напис «Борщ», миска борщу на вишитій скатертині, довкола пампушки, часник і буряк'),
      thumb: 'cases/ukrainian-food/thumb.webp',
      focus: '50% 36%',
    },
    blocks: [
      {
        kind: 'text',
        title: 'Задача',
        text: 'Концепт без замовника: промо української кухні, де сторінка сама поводиться як застілля. Перший екран — круглий стіл із шістьма стравами, який можна крутити, далі коротка історія: з якого краю кожна страва і в якому порядку їх подають.',
      },
      {
        kind: 'media',
        items: [
          {
            ...media('ukrainian-food', 'hero-pancakes', 'Перший екран на дерунах: тло стало бурштиновим, напис темним, довкола картопля, цибуля й шкварки'),
            caption: 'Та сама сцена, інша страва',
          },
        ],
      },
      {
        kind: 'text',
        title: 'Як це влаштовано',
        text: 'Фото страв, стола й інгредієнтів — кадри Higgsfield, а все, що рухається, зроблено кодом. Стіл — одне фото згори: нахил і обертання дають CSS і GSAP.',
        list: [
          'Тарілки — окремі вирізані фото. Їхні місця рахуються тією ж перспективою, що й нахил стола в CSS, тож вони стоять точно на скатертині, а дальні менші й темніші',
          'Стіл тягнуть мишею чи пальцем з інерцією, крутять стрілками й клавішами, а кожні 6 с він сам повертається до наступної страви',
          'Зміна страви перефарбовує всю сторінку: тло, текст, частинки й нитки вишивки',
          'Інгредієнти — чотири шари зі зсувом за курсором. Старі відлітають, нові прилітають з-за краю екрана, спершу великі й розмиті, ніби пролітають біля камери',
          'Мак, сіль і крихти — частинки на canvas: вони злітаються до страви, але не сідають на передню тарілку',
          'Стрічка внизу — SVG, вишитий хрестиками. На кожну страву вона перешивається нитками її кольору',
        ],
      },
      {
        kind: 'media',
        items: [
          media('ukrainian-food', 'story-dumplings', 'Розділ «Вареники»: Черкащина, тарілка вареників з вишнями, історія страви й як її подають'),
          media('ukrainian-food', 'story-pancakes', 'Розділ «Деруни»: бурштинове тло, темний текст, тарілка дерунів зі сметаною, великий факт про Коростень'),
        ],
      },
      {
        kind: 'text',
        title: 'Сторінка-історія',
        text: 'Під першим екраном — шість розділів, по одному на страву та її край. Коли розділ доходить до середини екрана, сторінка плавно перефарбовується, а стіл нагорі, поза екраном, повертається до тієї ж страви: вгорі чекає та страва, про яку ви щойно читали.',
        list: [
          '«Мапа застілля» вишита з меж областей OpenStreetMap: кожна страва ниткою свого кольору на своєму краї, кутя — по всій мапі. Мапа вишивається рядок за рядком, наведення підсвічує край, клік веде до розділу',
          'Назва розділу займає всю ширину: її довжину міряє canvas, щойно завантажиться шрифт',
          'Розділи чергуються дзеркально, а три інгредієнти кожної страви пропливають повз тарілку під прокрутку',
        ],
      },
      {
        kind: 'media',
        items: [media('ukrainian-food', 'map', 'Мапа застілля: Україна, вишита хрестиками; Полтавщина, Черкащина, Житомирщина, Галичина й Закарпаття — нитками своїх страв, поруч легенда')],
      },
      {
        kind: 'text',
        title: 'Перше завантаження',
        text: 'Заставка — зірка зі 113 хрестиків: вона вишивається від центру в міру того, як вантажаться стіл, страви, інгредієнти й шрифти. Потім мотив наїжджає й зникає, а перший екран збирається за 2,5 с: стіл піднімається й докручується до страви, тарілки по черзі сідають на скатертину, назва виростає з рядка, інгредієнти злітаються. Перше малювання сцени забирає в браузера близько секунди, і раніше воно припадало якраз на обертання стола, тож поява смикалась. Тепер сцена малюється ще під заставкою, поки готовий мотив ледь «дихає».',
      },
      {
        kind: 'media',
        items: [
          media('ukrainian-food', 'entrance-1', 'Заставка: зірка з хрестиків довишита, під нею назва «Застілля»'),
          media('ukrainian-food', 'entrance-2', 'Поява: на кольоровій плямі піднімається стіл із борщем'),
          media('ukrainian-food', 'entrance-3', 'Поява: тарілки сідають на скатертину, напис «Борщ» виростає з рядка'),
        ],
      },
      {
        kind: 'text',
        title: 'Цифри',
        text: 'На 2560 сторінка — той самий макет 1440, лише більший, а не розтягнутий з дрібним текстом. Розмиття й тіні стоять на нерухомих картинках, а рухаються їхні обгортки, тож браузер малює фільтр один раз; розмиті частинки беруться із заготовленого спрайта. Медіана кадру на 2560 × 1440 з вбудованою відеокартою: перший екран 117 → 17 мс, прокрутка розділів до 133 → 17 мс. Перший екран важить ≈ 1,75 МБ на комп’ютері й ≈ 1 МБ на телефоні. Для тих, хто вимкнув анімації, — без польотів, перешивання й руху частинок, а стіл сам не крутиться, поки цього не ввімкнути.',
      },
      phones('ukrainian-food', ['Телефон: перший екран з борщем', 'Телефон: розділ «Вареники»', 'Телефон: вишита мапа зі стравами на своїх краях']),
    ],
  },
  // A released slot, rebuilt from scratch from its Figma file and the animator's Spine
  // files (D:\claude\remasters\crypto-chain). Stills from the dev build, a win with
  // ?seed=11 (scripts/capture-site.mjs --eval with a Space key press).
  {
    slug: 'crypto-chain',
    genre: 'canvas',
    stack: ['TypeScript', 'Vue 3', 'PixiJS 8', 'Spine', 'GSAP', 'Web Audio'],
    url: 'https://mokusm.github.io/crypto-chain/',
    code: 'https://github.com/MokusM/crypto-chain',
    cover: { src: 'cases/crypto-chain/cover.webp', ratio: DESKTOP, thumb: 'cases/crypto-chain/thumb.webp', focus: '50% 40%' },
  },
  // A remaster of my 2021 crypto exchange interface (D:\claude\remasters\exchange). The
  // design is the original one; the calculator, steps, languages and the light theme work.
  {
    slug: 'plus',
    genre: 'spa',
    stack: ['Nuxt 4', 'Vue 3', 'GSAP', 'VueUse', 'SCSS'],
    url: 'https://mokusm.github.io/plus-exchange/',
    code: 'https://github.com/MokusM/plus-exchange',
    before: 'https://mokusm.github.io/originals/plus/',
    cover: { src: 'cases/plus/cover.webp', ratio: DESKTOP, thumb: 'cases/plus/thumb.webp', focus: '50% 56%', zoom: 1.4 },
  },
  // A remaster of my 2021 jQuery landing page (D:\claude\remasters\cement): the same
  // design, new code. Shots from the remaster's case/ folder, numbers from its README.
  {
    slug: 'm3-opt',
    genre: 'promo',
    stack: ['Nuxt 4', 'Vue 3', 'GSAP ScrollTrigger', 'Lenis', 'Swiper'],
    url: 'https://mokusm.github.io/m3opt/',
    code: 'https://github.com/MokusM/m3opt',
    before: 'https://mokusm.github.io/originals/m3opt/',
    cover: { src: 'cases/m3-opt/cover.webp', ratio: DESKTOP, thumb: 'cases/m3-opt/thumb.webp', focus: '50% 17%' },
  },
  // A remaster of my 2022 test task «Сундуки» (D:\claude\remasters\chest): new stack,
  // new art from Higgsfield, new animation. Shots and the video from its case/ folder.
  {
    slug: 'chest',
    genre: 'canvas',
    stack: ['PixiJS 8', 'Nuxt 4', 'Vue 3', 'GSAP'],
    url: 'https://mokusm.github.io/gnome-treasury/',
    code: 'https://github.com/MokusM/gnome-treasury',
    before: 'https://chest-chi.vercel.app/',
    cover: { src: 'cases/chest/cover.webp', ratio: WIDE, thumb: 'cases/chest/thumb.webp', focus: '35% 45%' },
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

const TEXT = { uk, en }[LANG]

export const CASES = CASE_FACTS.map((facts) => {
  const { coverAlt, ...text } = TEXT.CASES[facts.slug]
  return { ...facts, ...text, cover: { ...facts.cover, alt: coverAlt } }
})

// Earlier work, one line under the list: year, name, a link to the original page.
// Their remasters (webinar, peat, coffee) get links here once they are deployed.
export const ARCHIVE_FACTS = [
  { key: 'ecotorf', year: '2020', url: 'https://mokusm.github.io/originals/ecotorf/' },
  { key: 'gads', year: '2020', url: 'https://mokusm.github.io/originals/gads/' },
  { key: 'coffe', year: '2017', url: 'https://mokusm.github.io/originals/coffe/' },
]

export const ARCHIVE = ARCHIVE_FACTS.map(({ key, ...a }) => ({ ...a, title: TEXT.ARCHIVE[key] }))

export const caseNumber = (i) => String(i + 1).padStart(2, '0')
export const findCase = (slug) => CASES.findIndex((c) => c.slug === slug)
