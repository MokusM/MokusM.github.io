// Cases shown on the page (CasesSection) and opened at #/cases/<slug> (CasePage).
// Media live in public/cases/<slug>/.
//
// A case:
//   slug       — part of the link, latin letters and dashes: #/cases/eco-torf
//   title      — project name
//   summary    — one line: what it is and why it is interesting
//   type       — kind of page: промо-сторінка, лендинг, спецпроєкт…
//   genre      — the kind of work, a key from content/genres.js: promo, shop, spa, canvas,
//                email, support; «Жанри» counts the cases of each
//   client, year, role — '' hides the field
//   stack      — list of technologies, shown as plain text
//   url        — live site, optional ('' hides the link)
//   cover      — media for the list and the top of the case page; `thumb` — a small copy
//                for the strip at the bottom of the first screen; `focus` — which part
//                of it that wide strip shows (CSS background-position), `zoom` — how
//                much closer than "the cover fills the strip" (1.5 = a detail)
//   blocks     — the case page body, in order:
//                { kind: 'text', title, text, list? }   text paragraph(s); list — bullet points
//                { kind: 'media', items: [media, …] }   one item — full width, two or three — in a row
//   placeholder — true for a case still to be written: the first screen shows "скоро"
//
// A media item: { src, kind: 'image' | 'video', poster, alt, ratio, hint, caption }
//   src    — path inside public/, e.g. 'cases/eco-torf/cover.webp'; empty — a placeholder frame
//   kind   — 'video' plays muted in a loop while on screen (mp4/webm, ~6–10 s), poster is its still
//   ratio  — CSS aspect-ratio of the frame, e.g. '16 / 10'
//   hint   — what goes there; shown only on the placeholder frame
//   caption — a short label on the frame, for a picture that does not explain itself
//
// Screenshots of a live site: scripts/capture-site.mjs (desktop 1440 × 900 and phone
// 390 × 844 at chosen scroll positions), then WebP — cover/screen 1600 px wide,
// thumb 640, phone shots 780.

// The three below are older jQuery landing pages, to be rebuilt on the current stack
// later. The texts are drafts from what the pages show — check them. Years: Эко Торф and
// M3 Opt from the copyright in their footers; the webinar has none, 2020 is an estimate
// (same toolkit and SCSS layout as Эко Торф).

const DESKTOP = '16 / 10'
const PHONE = '390 / 844'

function media(slug, name, alt, ratio = DESKTOP) {
  return { src: `cases/${slug}/${name}.webp`, alt, ratio }
}

function phones(slug, alts) {
  return { kind: 'media', items: alts.map((alt, i) => media(slug, `mobile-${i + 1}`, alt, PHONE)) }
}

export const CASES = [
  {
    slug: 'eco-torf',
    title: 'Эко Торф',
    summary:
      'Лендинг постачальника паливних брикетів з торфу: порівняння з газом, дровами й вугіллям, фасовки з цінами, відгуки й питання.',
    type: 'Лендинг',
    genre: 'promo',
    client: '',
    year: '2020',
    role: 'Верстка з макета, анімації',
    stack: ['HTML', 'SCSS', 'jQuery', 'AOS', 'Slick'],
    url: 'https://mokusm.github.io/pr/ecotorf/',
    cover: { ...media('eco-torf', 'cover', 'Перший екран: брикети з торфу, вантажівка'), thumb: 'cases/eco-torf/thumb.webp', focus: '50% 58%' },
    blocks: [
      {
        kind: 'text',
        title: 'Задача',
        text: 'Односторінковий сайт для продажу торф’яних брикетів по Україні: пояснити, чим брикети вигідні, показати фасовки з цінами й зібрати заявки.',
      },
      {
        kind: 'media',
        items: [media('eco-torf', 'screen', 'Інфографіка: одна тонна брикетів замінює 500 м³ газу, 7 м³ дров або 700 кг вугілля')],
      },
      {
        kind: 'text',
        title: 'Що зроблено',
        text: 'Верстка з макета на темному тлі з яскравими акцентами, блоки з’являються під час прокрутки.',
        list: [
          'Інфографіка «одна тонна брикетів замінює» з круговими показниками для газу, дров і вугілля',
          'Каталог фасовок з перемиканням (мішок, термопак, біг-бег, навал) і характеристиками',
          'Слайдери товарів і відгуків, розгортні питання, форми з маскою телефону й перевіркою',
          'Адаптив під телефон',
        ],
      },
      phones('eco-torf', ['Телефон: перший екран', 'Телефон: інфографіка', 'Телефон: фасовки']),
    ],
  },
  {
    slug: 'm3-opt',
    title: 'M3 Opt',
    summary:
      'Лендинг продажу цементу оптом і в роздріб: ціни, карта портів відвантаження, марки цементу й плавна прокрутка з паралаксом.',
    type: 'Лендинг',
    genre: 'promo',
    client: '',
    year: '2021',
    role: 'Верстка з макета, анімації',
    stack: ['HTML', 'SCSS', 'jQuery', 'Locomotive Scroll', 'Slick'],
    url: 'https://mokusm.github.io/pr/m3opt/',
    cover: { ...media('m3-opt', 'cover', 'Перший екран: об’ємний логотип M3 OPT і кельма з цементом'), thumb: 'cases/m3-opt/thumb.webp', focus: '50% 17%' },
    blocks: [
      {
        kind: 'text',
        title: 'Задача',
        text: 'Сайт постачальника цементу: показати умови для опту й роздробу, звідки йде відвантаження й які марки є, і привести до заявки.',
      },
      {
        kind: 'media',
        items: [media('m3-opt', 'screen', 'Блоки «Оптові продажі» й «Роздріб» з цінами')],
      },
      {
        kind: 'text',
        title: 'Що зроблено',
        text: 'Верстка з макета з плавною прокруткою й паралаксом на Locomotive Scroll.',
        list: [
          'Перший екран з об’ємним логотипом, шари якого рухаються з різною швидкістю',
          'Карта України з портами відвантаження й складами',
          'Слайдер марок цементу, відгуки, форми зворотного дзвінка',
          'Прелоадер і власна смуга прокрутки',
          'Адаптив під телефон',
        ],
      },
      phones('m3-opt', ['Телефон: перший екран', 'Телефон: опт і роздріб', 'Телефон: марки цементу']),
    ],
  },
  {
    slug: 'google-ads-webinar',
    title: 'Вебінар Google Ads',
    summary:
      'Лендинг платного вебінару з реклами в КМС Google Ads: автор, програма, кейси з цифрами, відгуки й запис з лічильником місць.',
    type: 'Лендинг вебінару',
    genre: 'promo',
    client: '',
    year: '2020',
    role: 'Верстка з макета, анімації',
    stack: ['HTML', 'SCSS', 'jQuery', 'GSAP', 'AOS', 'Slick'],
    url: 'https://mokusm.github.io/pr/gads/',
    cover: {
      ...media('google-ads-webinar', 'cover', 'Перший екран: «Вебінар по КМС Google Ads» і фото автора'),
      thumb: 'cases/google-ads-webinar/thumb.webp',
      focus: '0% 68%',
      zoom: 1.5,
    },
    blocks: [
      {
        kind: 'text',
        title: 'Задача',
        text: 'Сторінка для продажу місць на вебінар: познайомити з автором, показати програму, кейси й відгуки і привести до запису.',
      },
      {
        kind: 'media',
        items: [media('google-ads-webinar', 'screen', 'Блок «Привіт!» з каскадом контурних заголовків')],
      },
      {
        kind: 'text',
        title: 'Що зроблено',
        text: 'Верстка з макета з анімаціями на GSAP і появою блоків під час прокрутки.',
        list: [
          'Великі контурні заголовки, що повторюються каскадом, і біжучий рядок',
          'Слайдери кейсів з цифрами й відгуків',
          'Лічильник вільних місць і форма запису',
          'Адаптив під телефон',
        ],
      },
      phones('google-ads-webinar', ['Телефон: перший екран', 'Телефон: про автора', 'Телефон: що ви отримаєте']),
    ],
  },
  // The site itself, as a case: how it is made and where the AI tools were used. The
  // screens are taken from the running site (scripts/capture-site.mjs with ?p=…), the
  // pair of desk frames from frames/test. The facts are from docs/storyboard.md; the
  // text is a draft — check it. No `url` until the site is live.
  {
    slug: 'portfolio',
    title: 'Як знято це портфоліо',
    summary:
      'Сайт, знятий як фільм: фотореалістичний стіл, на екранах якого працює справжня сторінка, і наїзд камери, після якого ви вже всередині сайту.',
    type: 'Промо-сторінка',
    genre: 'promo',
    client: '',
    year: '2026',
    role: 'Ідея, розкадровка, код',
    stack: ['Vue 3', 'GSAP ScrollTrigger', 'WebGL', 'Higgsfield', 'Claude Code'],
    url: '',
    cover: {
      ...media('portfolio', 'cover', 'Стіл: ескіз на аркуші, жива сторінка на ноутбуці й на телефоні в руці'),
      thumb: 'cases/portfolio/thumb.webp',
      focus: '55% 42%',
    },
    blocks: [
      {
        kind: 'text',
        title: 'Задача',
        text: 'Портфоліо, яке саме є кейсом. Замість слів «вмію складні анімації» — шлях сторінки від олівцевого ескізу до телефона в руці, показаний тими самими прийомами, які я роблю для замовників.',
      },
      {
        kind: 'media',
        items: [media('portfolio', 'sketch', 'Сцена 01: ескіз сторінки малюється на аркуші, ноутбук і телефон ще вимкнені')],
      },
      {
        kind: 'text',
        title: 'Як це влаштовано',
        text: 'Уся сцена — одне нерухоме фото столу, а рух камери — математика. Відео на весь екран тут немає, тож текст на екранах лишається справжнім текстом і чітким на будь-якому екрані.',
        list: [
          'Справжня сторінка на екранах. На ноутбуці й телефоні у фото працює той самий компонент, що й на сайті, прив’язаний до чотирьох кутів скла через matrix3d',
          'Наїзд — зміна перспективи, а не масштаб. Кути екрана їдуть у кути вікна, і наприкінці екран збігається з вікном піксель у піксель: підміни на справжню сторінку не видно',
          'Ескіз малює шейдер. Скрипт порівнює два кадри, які відрізняються лише олівцем, і для кожного пікселя штриха записує, коли йому з’явитися',
          'Рука з телефоном — 30 кадрів на canvas під прокрутку. Сайт їде на екрані телефона за кутами, відстеженими в кожному кадрі',
          'Світло екрана на клавіатурі зроблено в CSS і залежить від того, що зараз на екрані',
          'На телефоні камера кадрує по одному предмету й наїжджає в телефон у руці. Для тих, хто вимкнув анімації, є спокійна версія',
        ],
      },
      {
        kind: 'media',
        items: [
          media('portfolio', 'figma', 'Сцена 02: той самий перший екран у Figma на ноутбуці'),
          media('portfolio', 'code', 'Сцена 03: у редакторі друкується компонент, у кутку вікно Figma'),
        ],
      },
      {
        kind: 'text',
        title: 'Кадри й ШІ',
        text: 'Стіл знято без фотоапарата: це кадри Higgsfield за моєю розкадровкою. ШІ тут — знімальна група, а не режисер.',
        list: [
          'Кожен наступний кадр — правка попереднього. Поза зміненою ділянкою кадри збігаються піксель у піксель, і це перевірено числом, а не на око',
          'Перша модель давала вилизане стокове фото: рівний ракурс, чистий стіл. Її кадри відкинуто, взято модель, яка лишає фактуру й недбалість',
          'Усе, що можна зробити кодом, зроблено кодом: малювання ескізу, вміст екранів, світло від них. Згенерованих кадрів у фіналі п’ять, відео одне, на п’ять секунд',
          'У коді асистентом був Claude Code. Що лишити, а що викинути, вирішував я',
        ],
      },
      {
        kind: 'media',
        items: [
          { ...media('portfolio', 'rejected', 'Відкинутий кадр: рівний ракурс згори, чистий стіл, усе на своїх місцях', '16 / 9'), caption: 'Відкинуто: як стокове фото' },
          { ...media('portfolio', 'chosen', 'Обраний кадр: косий ракурс, подряпаний стіл, графітовий пил', '16 / 9'), caption: 'Обрано: косий ракурс, фактура' },
        ],
      },
      {
        kind: 'media',
        items: [media('portfolio', 'zoom', 'Наїзд: екран ноутбука з титульною карткою майже заповнив вікно')],
      },
      phones('portfolio', ['Телефон: ескіз на аркуші', 'Телефон: Figma на ноутбуці', 'Телефон: жива сторінка в руці']),
    ],
  },
  // The browser game from github.com/MokusM/arcade-shooter. Stills and the fight video
  // are taken from the live game with a bot playing it (desktop 1600 × 900, phone
  // 390 × 844), so every frame is a real moment of play. The text is a draft — check it.
  {
    slug: 'arcade-shooter',
    title: 'Arcade Shooter',
    summary:
      'Браузерний шутер на PixiJS: поле астероїдів, бос, вибухи з частинок і звук, зібраний у коді. Грається з клавіатури й на телефоні.',
    type: 'Гра на canvas',
    genre: 'canvas',
    client: '',
    year: '2026',
    role: 'Ігрова логіка, графіка, анімації, звук',
    stack: ['PixiJS 8', 'JavaScript', 'Web Audio'],
    url: 'https://arcade-shooter-five.vercel.app',
    cover: {
      ...media('arcade-shooter', 'cover', 'Рівень 2: влучання в боса, іскри й трасер, корабель ухиляється від червоної кулі', '16 / 9'),
      thumb: 'cases/arcade-shooter/thumb.webp',
      focus: '60% 30%',
    },
    blocks: [
      {
        kind: 'text',
        title: 'Задача',
        text: 'Невелика аркада, на якій видно роботу з canvas. Правила навмисно прості: два рівні — поле з восьми астероїдів і бос на чотири влучання, по 60 секунд і 10 пострілів на кожен. Тому все тримається на відчутті: як стріляє, як вибухає і як читається на маленькому екрані.',
      },
      {
        kind: 'media',
        items: [
          {
            src: 'cases/arcade-shooter/fight.mp4',
            kind: 'video',
            poster: 'cases/arcade-shooter/fight-poster.webp',
            alt: 'Бій з босом: бос стріляє й рухається, корабель влучає, бос димить і вибухає ланцюжком',
            ratio: '16 / 9',
          },
        ],
      },
      {
        kind: 'text',
        title: 'Що зроблено',
        text: 'Сцена в стилі макетів зі старої фантастики: темний космос, жорстке бокове світло, зерно плівки. Важке — частинки, світло й звук — зроблено кодом.',
        list: [
          'Вибухи з частинок: іскри, уламки, пил і ударна хвиля. Від влучання бос спалахує й тремтить, камера струшується, а підбитий бос димить',
          'Трасери зі світінням і слідом; червоне «око» боса набухає, поки готується постріл',
          'Звук без жодного аудіофайлу: постріли, вибухи, удари по металу й низький гул синтезовано через Web Audio',
          'Поле масштабується під будь-яке вікно, а на вертикальному телефоні перебудовується в портретне з сенсорними кнопками',
          'Пауза, зокрема сама, коли вкладку сховано, щоб час не спливав за спиною',
          'Гра проходиться ботом від старту до перемоги й кожної з поразок на комп’ютері й телефоні: так перевірено кожну зміну',
        ],
      },
      {
        kind: 'media',
        items: [
          media('arcade-shooter', 'screen', 'Рівень 1: астероїд розлітається на уламки, у кадрі ще шість', '16 / 9'),
          { ...media('arcade-shooter', 'xray', 'Режим «рентген»: кола зіткнень навколо боса й рамка навколо корабля, панель з FPS і кількістю частинок', '16 / 9'), caption: 'Рентген: зони зіткнень' },
        ],
      },
      {
        kind: 'text',
        title: 'Рентген',
        text: 'Клавіша X показує, як гра бачить себе: кола й рамки, якими справді рахуються влучання, частоту кадрів, кількість частинок і коли бос вистрелить наступного разу. Так видно, що під картинкою — справжня логіка, а не декорація.',
      },
      {
        kind: 'media',
        items: [
          media('arcade-shooter', 'title', 'Стартовий екран: назва, правила й керування', '16 / 9'),
          media('arcade-shooter', 'win', 'Екран перемоги: рівень, час і постріли, що лишилися', '16 / 9'),
        ],
      },
      phones('arcade-shooter', ['Телефон: стартовий екран', 'Телефон: вибух астероїда', 'Телефон: влучання в боса']),
    ],
  },
]

export const caseNumber = (i) => String(i + 1).padStart(2, '0')
export const findCase = (slug) => CASES.findIndex((c) => c.slug === slug)
