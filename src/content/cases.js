// Cases shown on the page (CasesSection) and opened at #/cases/<slug> (CasePage).
// Media live in public/cases/<slug>/.
//
// A case:
//   slug       — part of the link, latin letters and dashes: #/cases/plus
//   title      — project name
//   summary    — one line: what it is and why it is interesting
//   type       — kind of page: промо-сторінка, лендинг, спецпроєкт…
//   genre      — the kind of work, a key from content/genres.js: promo, shop, spa, canvas,
//                email, support; «Жанри» counts the cases of each
//   client, year, role — '' hides the field
//   stack      — list of technologies, shown as plain text
//   url        — live site, optional ('' hides the link)
//   code       — the repository, optional
//   before     — the original of a remaster, optional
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
// seconds goes first. The facts are from the README of each project; the texts are
// drafts — check them.

const DESKTOP = '16 / 10'
const WIDE = '16 / 9'
const PHONE = '390 / 844'

function media(slug, name, alt, ratio = DESKTOP) {
  return { src: `cases/${slug}/${name}.webp`, alt, ratio }
}

function phones(slug, alts) {
  return { kind: 'media', items: alts.map((alt, i) => media(slug, `mobile-${i + 1}`, alt, PHONE)) }
}

export const CASES = [
  // The site itself, as a case: how it is made and where the AI tools were used. The
  // screens are taken from the running site (scripts/capture-site.mjs with ?p=…), the
  // pair of desk frames from frames/test. The facts are from docs/storyboard.md.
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
    url: 'https://mokusm.github.io/',
    code: 'https://github.com/MokusM/MokusM.github.io',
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
        items: [media('portfolio', 'sketch', 'Сцена 01: ескіз сторінки на аркуші, ноутбук на екрані блокування, телефон вимкнений')],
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
          { ...media('portfolio', 'rejected', 'Відкинутий кадр: рівний ракурс згори, чистий стіл, усе на своїх місцях', WIDE), caption: 'Відкинуто: як стокове фото' },
          { ...media('portfolio', 'chosen', 'Обраний кадр: косий ракурс, подряпаний стіл, графітовий пил', WIDE), caption: 'Обрано: косий ракурс, фактура' },
        ],
      },
      {
        kind: 'media',
        items: [media('portfolio', 'zoom', 'Наїзд: екран ноутбука з титульною карткою майже заповнив вікно')],
      },
      phones('portfolio', ['Телефон: ескіз на аркуші', 'Телефон: Figma на ноутбуці', 'Телефон: жива сторінка в руці']),
    ],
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
    title: 'Crypto Chain',
    summary:
      'Слот 5 × 3, зібраний наново з макета Figma й анімацій Spine: барабани, фріспіни, Big Win, дві компоновки під орієнтацію екрана і звук, синтезований у коді.',
    type: 'Гра на canvas',
    genre: 'canvas',
    client: '',
    year: '2026',
    role: 'Збірка з макета й Spine, ігрова логіка, звук',
    stack: ['TypeScript', 'Vue 3', 'PixiJS 8', 'Spine', 'GSAP', 'Web Audio'],
    url: 'https://mokusm.github.io/crypto-chain/',
    code: 'https://github.com/MokusM/crypto-chain',
    cover: {
      ...media('crypto-chain', 'cover', 'Слот Crypto Chain: неонова кімната, барабани 5 × 3 з монетами, биком і ведмедем, панель ставки внизу'),
      thumb: 'cases/crypto-chain/thumb.webp',
      focus: '50% 40%',
    },
    blocks: [
      {
        kind: 'text',
        title: 'Задача',
        text: 'Гра вже вийшла. Я зібрав її наново з нуля з того, що дають студії: макет Figma на дві компоновки і 12 анімацій Spine від аніматора. Мета — щоб на будь-якому екрані гра виглядала й рухалась так, як задумали дизайнер і аніматор, а під картинкою була справжня, перевірена математика.',
      },
      {
        kind: 'media',
        items: [media('crypto-chain', 'win', 'Виграш: дикі символи на трьох барабанах, решта поля притухла, табло рахує 85 967 FUN')],
      },
      {
        kind: 'text',
        title: 'Що було складним',
        text: 'Найбільше часу пішло не на картинку, а на те, щоб вона збігалась з макетом і анімаціями до пікселя.',
        list: [
          'Аніматор експортував файли у Spine 4.1, рантайм — 4.2. Усі 12 анімацій звірено кадр за кадром: розбіжність до 0,00001 px',
          'Дві компоновки з макета, 1932 × 940 і 780 × 1416. Поворот телефона перемикає їх на ходу, навіть посеред бонусу, і кожна вантажить лише свої картинки',
          'Математика окремо від графіки. Генератор із зерном повторює ту саму серію, а симуляція 3 млн спінів дає RTP 98,2 %, виграш раз на 1,9 спіна, фріспіни раз на 47',
          'Панель, модалки й діалог купівлі бонусу зняті з макета й звірені накладанням',
          'Звук без жодного файлу: розгін барабанів, стук зупинки кожного, фанфари Big Win — Web Audio',
          'Для тих, хто вимкнув анімації, спін коротший, без розмиття й відскоку',
        ],
      },
      phones('crypto-chain', ['Телефон: вертикальна компоновка зі своєю панеллю', 'Телефон: scatter на п’ятому барабані', 'Телефон: виграш з дикими символами']),
    ],
  },
  // A remaster of my 2021 crypto exchange interface (D:\claude\remasters\exchange). The
  // design is the original one; the calculator, steps, languages and the light theme work.
  {
    slug: 'plus',
    title: 'PLUS',
    summary:
      'Інтерфейс обміну криптовалют: калькулятор рахує в обидва боки, кроки заявки пам’ятають введене, три мови й світла тема. Сторінки втричі легші за оригінал.',
    type: 'Інтерфейс',
    genre: 'spa',
    client: '',
    year: '2021 · ремастер 2026',
    role: 'Верстка, логіка інтерфейсу',
    stack: ['Nuxt 4', 'Vue 3', 'GSAP', 'VueUse', 'SCSS'],
    url: 'https://mokusm.github.io/plus-exchange/',
    code: 'https://github.com/MokusM/plus-exchange',
    before: 'https://mokusm.github.io/originals/plus/',
    cover: {
      ...media('plus', 'cover', 'Головна PLUS: великий напис «Обмін валюти» і калькулятор BTC → ETH з жовтою кнопкою «Обмін»'),
      thumb: 'cases/plus/thumb.webp',
      focus: '50% 56%',
      zoom: 1.4,
    },
    blocks: [
      {
        kind: 'text',
        title: 'Задача',
        text: 'Мій інтерфейс 2021 року на jQuery був лише картинкою: суми не рахувались, у селекті стояли вісім однакових «BTC», перемикачі мови й теми нічого не робили. Дизайн лишився той самий, а все, що мало працювати, тепер працює.',
      },
      {
        kind: 'media',
        items: [media('plus', 'step-2', 'Крок 2: адреса депозиту з QR-кодом, кнопка «Копіювати», номер заявки й список кроків праворуч')],
      },
      {
        kind: 'text',
        title: 'Що зроблено',
        text: 'Чотири HTML-копії з однаковими шапкою й підвалом стали компонентами, тексти — константами по мовах.',
        list: [
          'Калькулятор рахує наживо в обидва боки, «поміняти місцями» міняє валюти, курс видно в деталях заявки',
          'Свій селект замість bootstrap-select: відкривається вгору, якщо внизу мало місця, працює зі стрілок, Enter і Esc',
          'Введене живе між кроками в localStorage: перехід назад і перезавантаження нічого не губить',
          'Українська, англійська й польська. Світлої теми в макеті не було: кольори переведено на CSS-змінні, тема вмикається ще до першого кадру, тож сторінка не блимає',
          'QR генерується з адреси, «Копіювати» працює через Clipboard API',
        ],
      },
      {
        kind: 'media',
        items: [
          media('plus', 'step-1', 'Крок 1: суми, адреса гаманця, ідентифікатор і прапорці'),
          media('plus', 'faq', 'Вкладки «Без лімітів», «Фіксований відсоток», «Анонімно» з таймером-кільцем'),
        ],
      },
      {
        kind: 'text',
        title: 'Цифри',
        text: 'Сторінка втричі легша: 1026 → 362 КБ. Головне — шрифти: іконковий шрифт на 201 монету (759 КБ заради двох іконок) замінено вісьмома SVG, Montserrat обрізано до потрібних знаків. На телефоні Lighthouse: швидкодія 76 → 85, доступність 76 → 95, LCP 6,2 → 3,4 с.',
      },
      phones('plus', ['Телефон: калькулятор', 'Телефон: крок 1', 'Телефон: крок 2 з QR']),
    ],
  },
  // A remaster of my 2021 jQuery landing page (D:\claude\remasters\cement): the same
  // design, new code. Shots from the remaster's case/ folder, numbers from its README.
  {
    slug: 'm3-opt',
    title: 'M3 Opt',
    summary:
      'Ремастер мого лендингу 2021 року: дизайн той самий, код новий. Сторінка схудла з 7,9 до 2,2 МБ, Lighthouse на телефоні виріс з 24 до 67.',
    type: 'Лендинг',
    genre: 'promo',
    client: '',
    year: '2021 · ремастер 2026',
    role: 'Верстка, анімації',
    stack: ['Nuxt 4', 'Vue 3', 'GSAP ScrollTrigger', 'Lenis', 'Swiper'],
    url: 'https://mokusm.github.io/m3opt/',
    code: 'https://github.com/MokusM/m3opt',
    before: 'https://mokusm.github.io/originals/m3opt/',
    cover: { ...media('m3-opt', 'cover', 'Перший екран: об’ємний логотип M3 OPT і кельма з цементом'), thumb: 'cases/m3-opt/thumb.webp', focus: '50% 17%' },
    blocks: [
      {
        kind: 'text',
        title: 'Задача',
        text: 'Лендинг постачальника цементу 2021 року стояв на jQuery, Locomotive Scroll і п’яти плагінах і на телефоні вантажився пів хвилини. Дизайн не міняю: той самий макет, ті самі анімації — але сторінка має бути легкою, доступною й зібраною з компонентів.',
      },
      {
        kind: 'media',
        items: [media('m3-opt', 'screen', 'Карта України з портами відвантаження й складами')],
      },
      {
        kind: 'text',
        title: 'Що було складним',
        list: [
          'Карта. Назви областей в оригінальному SVG були намальовані контурами літер. Тепер це текст українською, а 63 маркери портів і складів — кнопки з підказками, що працюють і з клавіатури',
          'Анімації з тими самими тривалостями й затримками, але на GSAP ScrollTrigger через matchMedia. Плавна прокрутка — Lenis замість Locomotive, який працював лише на Windows',
          'Nuxt підтягував і WebP, і запасні PNG ще до показу сторінки: 45 зайвих запитів і 4,8 МБ. Prefetch картинок вимкнено, для телефона — окремий легший набір',
          'Доступність: справжні кнопки замість посилань-заглушок, видимий фокус, масштабування пальцями. Для тих, хто вимкнув анімації, — без прелоадера й руху',
        ],
      },
      {
        kind: 'text',
        title: 'Цифри',
        text: 'Передано 7,9 → 2,2 МБ на комп’ютері й 8,0 → 1,2 МБ на телефоні. Lighthouse на телефоні: швидкодія 24 → 67, доступність 56 → 96. LCP 30,7 → 6,5 с, зсув макета 0,567 → 0,007. Швидкодію на телефоні досі стримують прелоадер і важкі фотофони з оригінального дизайну.',
      },
      phones('m3-opt', ['Телефон: перший екран', 'Телефон: марки цементу', 'Телефон: кроки замовлення']),
    ],
  },
  // A remaster of my 2022 test task «Сундуки» (D:\claude\remasters\chest): new stack,
  // new art from Higgsfield, new animation. Shots and the video from its case/ folder.
  {
    slug: 'chest',
    title: 'Скарбниця гнома',
    summary:
      'Міні-гра на PixiJS: гном-скарбник дає ключі, сундук тремтить, світиться крізь шпарини й вибухає монетами. Одна сцена WebGL зі світлом факела.',
    type: 'Гра на canvas',
    genre: 'canvas',
    client: '',
    year: '2022 · ремастер 2026',
    role: 'Анімації, ігрова логіка',
    stack: ['PixiJS 8', 'Nuxt 4', 'Vue 3', 'GSAP'],
    url: 'https://mokusm.github.io/gnome-treasury/',
    code: 'https://github.com/MokusM/gnome-treasury',
    before: 'https://chest-chi.vercel.app/',
    cover: { ...media('chest', 'cover', 'Сундук відкрився: монети розлітаються по полю 3 × 3, гном з ключем-ціпком праворуч', WIDE), thumb: 'cases/chest/thumb.webp', focus: '35% 45%' },
    blocks: [
      {
        kind: 'text',
        title: 'Задача',
        text: 'Тестове завдання 2022 року: відкрити сундук на полі 3 × 3. В оригіналі відкриття — п’ять кадрів PNG по 200 мс, а виграш — кожна друга спроба. Тут кожне відкриття має бути маленькою сценою, а гра — чесною й без грошової теми.',
      },
      {
        kind: 'media',
        items: [
          {
            src: 'cases/chest/opening.mp4',
            kind: 'video',
            poster: 'cases/chest/opening-poster.webp',
            alt: 'Відкриття сундука: тремтіння, світло крізь шви, кришка злітає, монети й іскри, гном радіє',
            ratio: WIDE,
          },
        ],
      },
      {
        kind: 'text',
        title: 'Що зроблено',
        list: [
          'Одна сцена WebGL: стіну освітлює шейдер з мерехтливим факелом і теплою підсвіткою від відкритого сундука',
          'Відкриття за 2,9 с: тремтіння наростає, світиться замкова щілина, потім шов, крізь шпарини б’ють промені, кришка злітає. Програш — свій сценарій: холодна щілина, пил і троль у сундуку',
          'Гном розрізаний на шари: дихає, кліпає, нахиляє ціпок до вибраного сундука, радіє виграшу й зітхає на програш',
          'Нагороди за таблицею шансів, прогрес зберігається, ключі відновлюються щодня',
          'Поле 1920 × 1080 масштабується під будь-яке вікно цілим, як у грі',
        ],
      },
      {
        kind: 'media',
        items: [
          media('chest', 'win', 'Картка нагороди після відкриття', WIDE),
          media('chest', 'empty', 'Порожній сундук: холодне світло й уламок ключа', WIDE),
        ],
      },
    ],
  },
  // The browser game from github.com/MokusM/arcade-shooter. Stills and the fight video
  // are taken from the live game with a bot playing it (desktop 1600 × 900, phone
  // 390 × 844), so every frame is a real moment of play.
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
    code: 'https://github.com/MokusM/arcade-shooter',
    cover: {
      ...media('arcade-shooter', 'cover', 'Рівень 2: влучання в боса, іскри й трасер, корабель ухиляється від червоної кулі', WIDE),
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
            ratio: WIDE,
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
          media('arcade-shooter', 'screen', 'Рівень 1: астероїд розлітається на уламки, у кадрі ще шість', WIDE),
          { ...media('arcade-shooter', 'xray', 'Режим «рентген»: кола зіткнень навколо боса й рамка навколо корабля, панель з FPS і кількістю частинок', WIDE), caption: 'Рентген: зони зіткнень' },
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
          media('arcade-shooter', 'title', 'Стартовий екран: назва, правила й керування', WIDE),
          media('arcade-shooter', 'win', 'Екран перемоги: рівень, час і постріли, що лишилися', WIDE),
        ],
      },
      phones('arcade-shooter', ['Телефон: стартовий екран', 'Телефон: вибух астероїда', 'Телефон: влучання в боса']),
    ],
  },
]

// Earlier work, one line under the list: year, name, a link to the original page.
// Their remasters (webinar, peat, coffee) get links here once they are deployed.
export const ARCHIVE = [
  { year: '2020', title: 'Еко Торф', url: 'https://mokusm.github.io/originals/ecotorf/' },
  { year: '2020', title: 'Вебінар Google Ads', url: 'https://mokusm.github.io/originals/gads/' },
  { year: '2017', title: 'Coffee maker', url: 'https://mokusm.github.io/originals/coffe/' },
]

export const caseNumber = (i) => String(i + 1).padStart(2, '0')
export const findCase = (slug) => CASES.findIndex((c) => c.slug === slug)
