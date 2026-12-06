// The labels of the page: nav, scene titles, buttons, the screens in the photo. The English
// pair is en/ui.js, key for key (scripts/check-languages.mjs compares them).
// A string with &nbsp; is shown as HTML (v-html): its ties are set by hand.
export default {
  nav: {
    home: 'MOISEIEV — на початок',
    cases: 'Кейси',
    skills: 'Навички',
    contact: 'Контакти',
    write: 'Написати',
  },

  // the film's frame: «Сцена 05 — Жанри», the bottom bar
  scene: 'Сцена',
  sceneOf: (n, total) => `Сцена ${n} / ${total}`,
  prologue: 'Пролог',
  film: 'Портфоліо · 2026',
  scroll: 'Гортайте',
  scrollMore: ' — покажу, як ескіз стає сторінкою',

  // the scroll scene over the photo (HeroScene)
  intro: {
    label: 'Від ескізу до живої сторінки',
    scene: 'MOISEIEV · Пролог',
    title: 'Фронтенд-розробник',
    text: 'Сайти й&nbsp;інтерфейси з&nbsp;анімацією. У&nbsp;верстці з&nbsp;2016&nbsp;року.',
    skip: 'Пропустити пролог',
    chapters: [
      { title: 'Ескіз', text: 'Спершу олівець і чистий аркуш.' },
      { title: 'Макет', text: 'Той самий екран у Figma, до пікселя.' },
      // U+2060: no line break after the hyphen
      { title: 'Код', text: 'Макет стає Vue-⁠компонентом.' },
      { title: 'Живе', text: 'Сторінка, яку ви зараз гортаєте.' },
    ],
  },

  // the title card (SiteHero) and the code the editor types for it (hero-code.js): the
  // same words, the code split into its own lines
  hero: {
    scene: 'Сцена 04 — жива сторінка',
    title: 'Найскладніше<br />беру на <em>себе</em>',
    lead:
      'Складні сторінки й&nbsp;анімації&nbsp;— те, що я&nbsp;люблю найбільше. Я&nbsp;фронтенд-розробник: ' +
      'з&nbsp;2016 року верстаю лендинги, промо, магазини й&nbsp;інтерфейси на&nbsp;Vue&nbsp;3 і&nbsp;Nuxt.',
    cases: 'Дивитися кейси',
    discuss: 'Обговорити проєкт',
    take: 'Дубль 1',
    soon: 'Зйомка скоро',
  },
  code: {
    title: ['Найскладніше<br />', 'беру на себе'],
    lead: [
      'Складні сторінки й анімації — те, що я люблю найбільше.',
      'Я фронтенд-розробник: з 2016 року верстаю лендинги,',
      'промо, магазини й інтерфейси на Vue 3 і Nuxt.',
    ],
  },

  // the laptop in the photo: lock screen, Figma, the code editor
  screens: {
    password: 'Введіть пароль',
    file: 'Портфоліо',
    frame: 'Перший екран',
    share: 'Поділитися',
    layers: 'Шари',
    fill: 'Заповнення',
    text: 'Текст',
    explorer: 'Провідник',
    line: 'Рядок',
    // the layers of the first screen in Figma (screen-layout.js)
    names: {
      bg: 'Фон',
      grid: 'Сітка · 12 колонок',
      nav: 'Навігація',
      title: 'Заголовок · H1',
      body: 'Текст і кнопки',
      lead: 'Текст',
      actions: 'Кнопки',
      cases: 'Кейси · 3 картки',
    },
  },

  genres: {
    scene: 'Жанри',
    title: 'Що я роблю',
    intro: 'Найбільше люблю складні макети й&nbsp;анімацію, але&nbsp;верстаю все, з&nbsp;чого складається сайт.',
    // 1 кейс, 2–4 кейси, 5+ кейсів (11–14 too)
    count(n) {
      const d = n % 10
      const h = n % 100
      if (d === 1 && h !== 11) return `${n} кейс`
      if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return `${n} кейси`
      return `${n} кейсів`
    },
  },

  cases: {
    scene: 'Кейси',
    title: 'Що я вже зробив',
    intro: 'Понад 60 готових проєктів з&nbsp;2016 року. Тут — ті, якими пишаюся найбільше.',
    case: 'Кейс',
    archive: 'Ранні роботи',
  },

  // the cutaway to the desk after the cases
  cut: {
    label: 'Перебивка',
    line: 'Кожна з цих сторінок починалася так само: з олівця й аркуша.',
  },

  casePage: {
    all: '← Усі кейси',
    next: 'Наступний →',
    client: 'Клієнт',
    year: 'Рік',
    role: 'Роль',
    stack: 'Стек',
    site: 'Сайт',
    code: 'Код',
    original: 'Оригінал',
    open: 'Відкрити ↗',
    nextCase: 'Наступний кейс',
    // the button on a case's video (CaseMedia)
    play: 'Відтворити',
    pause: 'Пауза',
  },

  // the closing credits (ContactSection)
  credits: {
    scene: 'Титри',
    about: 'Про мене',
    experience: 'Досвід',
    skills: 'Навички',
    crew: 'Знімальна група',
    cutLabel: 'Далі буде',
    cutLine: 'Наступний чистий аркуш — ваш.',
    contact: 'Контакти',
    title: 'Обговорімо ваш проєкт',
    noPhone: 'Заглушка: номер ще не додано',
    noLink: 'Заглушка: посилання ще не додано',
  },
}
