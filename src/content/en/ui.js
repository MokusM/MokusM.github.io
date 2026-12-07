// The labels of the page in English: the pair of uk/ui.js, key for key.
// A string with &nbsp; is shown as HTML (v-html): its ties are set by hand.
export default {
  nav: {
    home: 'MOISEIEV — back to top',
    cases: 'Work',
    skills: 'Skills',
    contact: 'Contact',
    write: 'Let’s talk',
  },

  scene: 'Scene',
  sceneOf: (n, total) => `Scene ${n} / ${total}`,
  prologue: 'Prologue',
  film: 'Portfolio · 2026',
  scroll: 'Scroll',
  scrollMore: ' — see how a sketch becomes a page',

  intro: {
    label: 'From a sketch to a live page',
    scene: 'MOISEIEV · Prologue',
    title: 'Front-end developer',
    text: 'Websites and interfaces with animation. Building them since&nbsp;2016.',
    skip: 'Skip the prologue',
    chapters: [
      { title: 'Sketch', text: 'First, a pencil and a blank sheet.' },
      { title: 'Design', text: 'The same screen in Figma, down to the pixel.' },
      { title: 'Code', text: 'The design becomes a Vue component.' },
      { title: 'Live', text: 'The page you are scrolling now.' },
    ],
  },

  hero: {
    scene: 'Scene 04 — the live page',
    title: 'Leave the hard parts<br />to <em>me</em>',
    lead:
      'Complex pages and animation are what I&nbsp;love most. A&nbsp;front-end developer since&nbsp;2016: ' +
      'landing pages, promo sites, online stores and interfaces with Vue&nbsp;3 and&nbsp;Nuxt.',
    cases: 'See my work',
    discuss: 'Discuss a project',
    take: 'Take 1',
    soon: 'Coming soon',
  },
  code: {
    title: ['Leave the hard parts<br />', 'to me'],
    lead: [
      'Complex pages and animation are what I love most.',
      'A front-end developer since 2016: landing pages, promo',
      'sites, online stores and interfaces with Vue 3 and Nuxt.',
    ],
  },

  screens: {
    password: 'Enter password',
    file: 'Portfolio',
    frame: 'First screen',
    share: 'Share',
    layers: 'Layers',
    fill: 'Fill',
    text: 'Text',
    explorer: 'Explorer',
    line: 'Ln',
    names: {
      bg: 'Background',
      grid: 'Grid · 12 columns',
      nav: 'Navigation',
      title: 'Heading · H1',
      body: 'Text and buttons',
      lead: 'Text',
      actions: 'Buttons',
      cases: 'Work · 3 cards',
    },
  },

  genres: {
    scene: 'Genres',
    title: 'What I do',
    intro: 'I love complex layouts and animation most, but I&nbsp;build every part a&nbsp;website is made of.',
    count: (n) => `${n} ${n === 1 ? 'project' : 'projects'}`,
  },

  cases: {
    scene: 'Work',
    title: 'What I have built',
    intro: 'Over 60 finished projects since&nbsp;2016. Here are the ones I&nbsp;am most proud of.',
    case: 'Project',
    archive: 'Early work',
  },

  cut: {
    label: 'Cutaway',
    line: 'Every one of these pages started the same way: with a pencil and a sheet of paper.',
  },

  casePage: {
    all: '← All work',
    next: 'Next →',
    client: 'Client',
    year: 'Year',
    role: 'Role',
    stack: 'Stack',
    site: 'Site',
    code: 'Code',
    original: 'Original',
    open: 'Open ↗',
    nextCase: 'Next project',
    play: 'Play',
    pause: 'Pause',
  },

  credits: {
    scene: 'Credits',
    about: 'About me',
    experience: 'Experience',
    skills: 'Skills',
    crew: 'Crew',
    cutLabel: 'To be continued',
    cutLine: 'The next blank page is yours.',
    contact: 'Contact',
    title: 'Let’s discuss your project',
    noPhone: 'Placeholder: no number yet',
    noLink: 'Placeholder: no link yet',
  },
}
