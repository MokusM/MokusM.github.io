// What the cases say, in English, by slug: the pair of uk/cases.js, key for key. Simple
// English on purpose: the same words can go into a reply to a client.
// Draft translation of 06.12.2026 — the facts are the Ukrainian ones; check them.
import { media, phones, DESKTOP, WIDE } from '../media.js'

export const CASES = {
  portfolio: {
    title: 'How this portfolio was shot',
    summary:
      'A site shot like a film: a photorealistic desk with a real page running on its screens, and a camera zoom that takes you inside the site.',
    type: 'Promo page',
    client: '',
    year: '2026',
    role: 'Idea, storyboard, code',
    coverAlt: 'Desk: a sketch on a sheet of paper, the live page on a laptop and on a phone in a hand',
    blocks: [
      {
        kind: 'text',
        title: 'The task',
        text: 'A portfolio that is a case study in itself. Instead of saying “I can do complex animation”, it shows the path of a page from a pencil sketch to a phone in a hand, made with the same techniques I use for clients.',
      },
      { kind: 'media', items: [media('portfolio/en', 'sketch', 'Scene 01: a sketch of the page on a sheet, the laptop on its lock screen, the phone off')] },
      {
        kind: 'text',
        title: 'How it works',
        text: 'The whole scene is one still photo of a desk, and the camera move is math. There is no full-screen video here, so the text on the screens stays real text, sharp on any display.',
        list: [
          'A real page on the screens. The laptop and the phone in the photo run the same component as the site, pinned to the four corners of the glass with matrix3d',
          'The zoom changes the perspective, not the scale. The corners of the screen travel to the corners of the window, and at the end the screen matches the window pixel for pixel, so the switch to the real page is invisible',
          'A shader draws the sketch. A script compares two frames that differ only in the pencil and records, for every pixel of a stroke, when it should appear',
          'The hand with the phone is 30 frames on canvas, scrubbed by scroll. The site moves on the phone screen along corners tracked in every frame',
          'The light of the screen on the keyboard is made in CSS and depends on what is on the screen right now',
          'On a phone the camera frames one object at a time and zooms into the phone in the hand. People who turn animations off get a calm version',
        ],
      },
      {
        kind: 'media',
        items: [
          media('portfolio/en', 'figma', 'Scene 02: the same first screen in Figma on the laptop'),
          media('portfolio/en', 'code', 'Scene 03: a component is typed in the editor, a Figma window in the corner'),
        ],
      },
      {
        kind: 'text',
        title: 'Imagery and AI',
        text: 'The desk was shot without a camera: these are Higgsfield images made from my storyboard. AI here is the film crew, not the director.',
        list: [
          'Every next frame is an edit of the previous one. Outside the changed area the frames match pixel for pixel, and this was checked with numbers, not by eye',
          'The first model gave a polished stock photo: a straight angle, a clean desk. Its frames were rejected in favor of a model that keeps texture and mess',
          'Everything that could be done in code was done in code: drawing the sketch, the content of the screens, their light. The final cut has five generated frames and one five-second video',
          'Claude Code was my assistant in the code. I decided what to keep and what to throw away',
        ],
      },
      {
        kind: 'media',
        items: [
          { ...media('portfolio', 'rejected', 'Rejected frame: a straight angle from above, a clean desk, everything in its place', WIDE), caption: 'Rejected: looks like a stock photo' },
          { ...media('portfolio', 'chosen', 'Chosen frame: an oblique angle, a scratched desk, graphite dust', WIDE), caption: 'Chosen: oblique angle, texture' },
        ],
      },
      { kind: 'media', items: [media('portfolio/en', 'zoom', 'Zoom: the laptop screen with the title card almost fills the window')] },
      phones('portfolio/en', ['Phone: a sketch on the sheet', 'Phone: Figma on the laptop', 'Phone: the live page in a hand']),
    ],
  },
  'ukrainian-food': {
    title: 'Zastillia',
    summary:
      'A promo page for Ukrainian food: six dishes on a round table you can spin, and a page that recolors itself for each dish. Below it, the story of six regions with an embroidered map.',
    type: 'Promo page',
    client: '',
    year: '2026',
    role: 'Concept, imagery, code',
    coverAlt: 'First screen: “Borshch” in huge letters, a bowl of borscht on an embroidered tablecloth, with pampushky buns, garlic and beetroot around it',
    blocks: [
      {
        kind: 'text',
        title: 'The task',
        text: 'A concept with no client: a promo page for Ukrainian food where the page itself behaves like a festive table, a zastillia. The first screen is a round table with six dishes that you can spin; below it comes a short story: which region each dish is from and in what order they are served.',
      },
      {
        kind: 'media',
        items: [
          {
            src: 'cases/ukrainian-food/en/table.mp4',
            kind: 'video',
            poster: 'cases/ukrainian-food/en/table-poster.webp',
            alt: 'The first screen: the table turns from varenyky to deruny and holubtsi, and the background, the title and the ingredients change with each dish; then the table is spun with the mouse to kutia',
            ratio: DESKTOP,
            caption: 'Same scene, another dish',
          },
        ],
      },
      {
        kind: 'text',
        title: 'How it works',
        text: 'The photos of the dishes, the table and the ingredients are Higgsfield images; everything that moves is code. The table is a single photo from above: its tilt and rotation come from CSS and GSAP.',
        list: [
          'The plates are separate cut-out photos. Their positions are calculated with the same perspective as the table’s CSS tilt, so they sit exactly on the tablecloth, and the far ones are smaller and darker',
          'The table is dragged with a mouse or a finger, with inertia, turned with the on-screen arrows or the keyboard, and every 6 s it turns to the next dish on its own',
          'Changing the dish recolors the whole page: the background, the text, the particles and the embroidery threads',
          'The ingredients are four layers that shift with the cursor. The old ones fly away and the new ones fly in from beyond the edge of the screen, large and blurred at first, as if passing close to the camera',
          'Poppy seeds, salt and crumbs are particles on a canvas: they gather around the dish but never settle on the front plate',
          'The ribbon at the bottom is an SVG embroidered in cross-stitch. For each dish it is re-stitched in threads of that dish’s color',
        ],
      },
      {
        kind: 'media',
        items: [
          media('ukrainian-food', 'story-dumplings', 'The “Varenyky” section: Cherkasy region, a plate of varenyky with cherries, the story of the dish and how it is served'),
          media('ukrainian-food', 'story-pancakes', 'The “Deruny” section: amber background, dark text, a plate of deruny with sour cream, a big fact about Korosten'),
        ],
      },
      {
        kind: 'text',
        title: 'The story',
        text: 'Below the first screen there are six sections, one for each dish and its region. When a section reaches the middle of the screen, the page smoothly recolors, and the table up top, off screen, turns to the same dish: the dish you have just read about is waiting at the top.',
        list: [
          'The “Feast map” is embroidered from the region borders of OpenStreetMap: each dish in a thread of its own color on its own region, kutia all over the map. The map stitches itself row by row, hovering highlights a region, a click leads to its section',
          'A section’s title takes the full width: a canvas measures its length as soon as the font loads',
          'The sections alternate as mirror images, and the three ingredients of each dish float past the plate as you scroll',
        ],
      },
      {
        kind: 'media',
        items: [media('ukrainian-food', 'map', 'The feast map: Ukraine embroidered in cross-stitch; the Poltava, Cherkasy, Zhytomyr, Halychyna and Zakarpattia regions in the threads of their dishes, a legend beside it')],
      },
      {
        kind: 'text',
        title: 'First load',
        text: 'The preloader is a star of 113 cross-stitches: it is embroidered from the center outwards as the table, the dishes, the ingredients and the fonts load. Then the motif zooms in and fades, and the first screen assembles in 2.5 s: the table rises and turns to the dish, the plates land on the tablecloth one by one, the title grows out of a line, the ingredients fly in. The first render of the scene takes the browser about a second, and it used to fall right on the table’s rotation, so the entrance stuttered. Now the scene is rendered while still under the preloader, while the finished motif barely “breathes”.',
      },
      {
        kind: 'media',
        items: [
          media('ukrainian-food', 'entrance-1', 'Preloader: the cross-stitch star is complete, the name “Zastillia” below it'),
          media('ukrainian-food', 'entrance-2', 'Entrance: the table with borscht rises on a colored spot'),
          media('ukrainian-food', 'entrance-3', 'Entrance: the plates land on the tablecloth, “Borscht” grows out of a line'),
        ],
      },
      {
        kind: 'text',
        title: 'Numbers',
        text: 'At 2560 the page is the same 1440 layout, only bigger, not stretched with tiny text. Blur and shadows sit on still images while their wrappers move, so the browser draws the filter once; the blurred particles come from a prepared sprite. Median frame time at 2560 × 1440 on integrated graphics: first screen 117 → 17 ms, scrolling the sections up to 133 → 17 ms. The first screen weighs ≈ 1.75 MB on a computer and ≈ 1.5–1.75 MB on a phone. For those who turned animations off: no flights, re-stitching or particle motion, and the table does not spin on its own until you switch it on.',
      },
      phones('ukrainian-food', ['Phone: the first screen with borscht', 'Phone: the “Varenyky” section', 'Phone: the embroidered map with the dishes on their regions']),
    ],
  },
  'midnight-wheel': {
    title: 'Midnight Wheel',
    summary:
      'A Halloween promo page with a wheel of fortune: a night fair, a host who breathes and swings his lantern, a PixiJS wheel with real game states and headings styled like the logo.',
    type: 'Promo page',
    client: '',
    year: '2026',
    role: 'Concept, art direction, markup and animation',
    coverAlt: 'The first screen of Midnight Wheel: a night fair under a full moon, the "Midnight Wheel" lettering, a wheel with twelve sectors and a skeleton host with a lantern',
    blocks: [
      {
        kind: 'text',
        title: 'The task',
        text: 'A concept of a Halloween promo: a purchase gives spins, and the wheel gives out points, spins, cashback and a super prize. The promo and the prizes are made up. The goal: a page that looks like an illustrated poster, not a set of cards, and a wheel that behaves like a real game, with spins, a pause, a limit and a history.',
      },
      {
        kind: 'media',
        items: [
          {
            src: 'cases/midnight-wheel/en/spin.mp4',
            kind: 'video',
            poster: 'cases/midnight-wheel/en/spin-poster.webp',
            alt: 'The first screen with the host and the wheel, a scroll to the wheel section, a press on "Spin": the disc turns several times, the pointer ticks on the pegs, the winning sector flashes and a window opens with double points',
            ratio: DESKTOP,
          },
        ],
      },
      {
        kind: 'text',
        title: 'How it works',
        text: 'The first screen and the wheel are two PixiJS scenes; the rest of the page is plain Vue markup.',
        list: [
          'The host is one picture on a vertex mesh: his chest breathes, his hand invites, the lantern swings, the coat tails sway. No frame-by-frame animation',
          'The disc with twelve sectors is drawn in code and turns under a still frame from the illustration, so the sector labels stay sharp on any screen',
          'A spin takes 6.5 s and slows down smoothly. The pointer ticks on every peg, the winning sector flashes, and the wheel stays still until the prize window is closed',
          'The game has states: spins left, a pause between spins with a timer, no spins left, a limit of five a day, and a spin history. The "Demo states" buttons switch between them, so you can see everything in a minute',
          'A scene that is off screen stops and does not load the processor',
          'The page speaks two languages: Ukrainian and English, with a switch in the corner of the first screen; the wheel labels and the spin history are translated too',
        ],
      },
      {
        kind: 'media',
        items: [
          media('midnight-wheel/en', 'tiers', 'The "Bigger purchase — more spins" section: three tickets for 1, 3 and 5 spins, the promo rules below them'),
          media('midnight-wheel/en', 'prizes', 'The prizes section: the "New smartphone" super sector, sector counters and tabs for points, spins and bonuses'),
        ],
      },
      {
        kind: 'text',
        title: 'Headings and layout',
        text: 'The headings repeat the logo: a bone-coloured face with a gradient, a gold rim, a plum shadow and a flourish under the line. They are live text, not pictures: the Old Standard TT font with full Cyrillic, and the rim and the shadow are pseudo-element layers with a stroke. The layout depends on the window proportions, not only on its width: it turns vertical when the screen is no wider than 3:2, and the steps and tiers also follow the section width with container queries. The page was checked at 14 sizes, from 360 × 740 to 3440 × 1440. For people who turn animations off the scenes stay still and a spin shows the result at once. The illustrations were generated in Higgsfield for this concept.',
      },
      phones('midnight-wheel/en', ['Phone: the first screen, the wheel and the host under the heading', 'Phone: the wheel section with counters and the "Spin" button', 'Phone: the window with the super prize']),
    ],
  },
  'crypto-chain': {
    title: 'Crypto Chain',
    summary:
      'A 5 × 3 slot demo built from a Figma design and Spine animations: reels, free spins, Big Win, two layouts for the screen orientation and sound made in code.',
    type: 'Canvas game',
    client: '',
    year: '2026',
    role: 'Build from the design and Spine, game logic, sound',
    coverAlt: 'Crypto Chain slot: a neon room, 5 × 3 reels with coins, a bull and a bear, the bet panel at the bottom',
    blocks: [
      {
        kind: 'text',
        title: 'The task',
        text: 'A demo of a slot that I built from a Figma design with two layouts and 12 Spine animations by the animator. It uses FUN play money — no real money. The goal: on any screen the game looks and moves the way the designer and the animator meant, with real, tested math under the picture.',
      },
      {
        kind: 'media',
        items: [
          {
            src: 'cases/crypto-chain/big-win.mp4',
            kind: 'video',
            poster: 'cases/crypto-chain/big-win-poster.webp',
            alt: 'A spin: the reels speed up and stop one by one, wild symbols on three reels, the rest of the field dims, the counter adds up the win, then a Big Win of 1,055,000 FUN',
            ratio: DESKTOP,
          },
        ],
      },
      {
        kind: 'text',
        title: 'What was hard',
        text: 'Most of the time went not into the picture but into making it match the design and the animations to the pixel.',
        list: [
          'The animator exported the files in Spine 4.1, the runtime is 4.2. All 12 animations were run frame by frame in both runtime versions — the motion matches',
          'Two layouts from the design, 1932 × 940 and 780 × 1416. Turning the phone switches them on the fly, even in the middle of a bonus, and each layout loads only its own images',
          'The math is separate from the graphics. A seeded generator repeats the same series, and a full enumeration of every reel position gives an exact RTP of 98.1% (generous on purpose for a demo), a win every 1.9 spins and free spins every 47; tests check the math',
          'The panel, the modals and the bonus buy dialog are taken from the design and checked by overlaying',
          'Sound without a single file: the reels spinning up, the knock of each one stopping, the Big Win fanfare — all Web Audio',
          'For people who turn animations off the spin is shorter, without blur and bounce',
        ],
      },
      phones('crypto-chain', ['Phone: the vertical layout with its own panel', 'Phone: a scatter on the second reel', 'Phone: a win with wild symbols']),
    ],
  },
  clm: {
    title: 'CLM presentations for iPad',
    summary:
      'Two demos for medical reps: data slides that come alive at a touch, and a game where products are dragged by finger into care zones. The first one builds into Veeva CLM packages.',
    type: 'CLM presentations',
    client: '',
    year: '2026',
    role: 'Layout, animation, Veeva build',
    coverAlt: 'A Loremex slide with a red koi carp and bars of how common anxiety disorders are, and over it a Laboris slide: the patient Emma and products in the cleansing and care zones, both checked',
    blocks: [
      {
        kind: 'text',
        title: 'The task',
        text: 'A CLM presentation is a site that a medical rep flips through on an iPad while visiting a doctor: by finger, often offline, inside a CRM such as Veeva. I built presentations like these for three years, but the real ones belong to the clients. So here are two demos with made-up brands for the two most common kinds: information slides with charts, and an interactive case the doctor solves. The layouts follow real iPad presentations; the texts and all the images are new, and the images were generated in Higgsfield.',
      },
      {
        kind: 'media',
        items: [
          {
            src: 'cases/clm/loremex.mp4',
            kind: 'video',
            poster: 'cases/clm/loremex-poster.webp',
            alt: 'Loremex: choosing a patient profile; on the statistics slide a carp swims in, the percentages count up and the bars grow; a window with the types of anxiety disorders opens and closes; then the slide with the organs, where the digestive tract card unfolds into a list of symptoms',
            ratio: '4 / 3',
            caption: 'Loremex: data slides',
          },
        ],
      },
      {
        kind: 'text',
        title: 'Loremex: data slides',
        text: 'Nine slides about a made-up drug: statistics, symptoms, a scheme, criteria, a study, dosing. Each slide comes in with its own animation, because numbers and charts are what the doctor looks at longest.',
        list: [
          'The stage is 2048 × 1536, the size of the layout. It scales to the screen as a whole, so sizes in the code match the layout in pixels',
          'A slide comes in with a GSAP timeline in gsap.context: on leaving it is reverted, and the slide builds itself again every time',
          'Percentages count up, bars grow, the study chart switches between two states, and windows with charts and codes open from wave-shaped tabs',
          'A side menu with the contents, references, the study design and short product information. ?slide=N opens a slide directly; swipes and arrow keys flip through',
          'The font and every image are in the build, so the presentation works offline. JS is 81 kB gzipped',
          'For people who turn animations off, slides show their final state at once',
        ],
      },
      {
        kind: 'media',
        items: [
          media('clm', 'study', 'The study slide: an “anxiety / body symptoms” switch and glass bars “before” and “after” for ten symptoms', '4 / 3'),
          media('clm', 'dosage', 'The dosing slide: a 3D Loremex 50 mg pack in CSS over water lilies, and six effects of the drug', '4 / 3'),
        ],
      },
      {
        kind: 'text',
        title: 'Veeva CLM packages',
        text: 'One command turns the same build into content for Veeva CRM.',
        list: [
          'Each slide is a key message of its own: a zip with index.html and a 200 × 150 thumbnail at its root',
          'The script, styles, font and images sit in one shared resource; slides load them from ./shared/',
          'The menu, arrows, contents and choice buttons move between slides with veeva:gotoSlide, and swiping is left to Veeva',
          'A classic script instead of an ES module: a package opens even straight from the file system',
        ],
      },
      {
        kind: 'media',
        items: [
          {
            src: 'cases/clm/laboris.mp4',
            kind: 'video',
            poster: 'cases/clm/laboris-poster.webp',
            alt: 'Laboris: the slide of the patient Emma builds itself, her request moves up into the header and the zones slide up; a care cream is dropped into the cleansing zone, which turns red, says why, and the cream goes back to the shelf; two right products land in their zones, check marks and a “Next patient” button appear, then the next patient',
            ratio: WIDE,
            caption: 'Laboris: a case solved by touch',
          },
        ],
      },
      {
        kind: 'text',
        title: 'Laboris: a case solved by touch',
        text: 'Ten patients, each with their own complaints and request. The doctor drags products from the shelf into the cleansing and care zones, and the presentation answers at once whether it is the right choice.',
        list: [
          'Dragging is GSAP Draggable inside a scaled 1920 × 1080 stage, by finger and by mouse',
          'The zone under a product lights up. A right product flies into its place and a copy stays on the shelf; with a wrong one the zone turns red, shakes and says why it does not fit, and the product goes back to the shelf',
          'When every zone is full, the zone headers get check marks and the “Next patient” button lights up',
          'On the first slide the request starts in the patient card; a touch moves it into the header with GSAP Flip, and the zones slide in',
          'The menu has the patients with the solved ones marked, “show answer”, “start again” and full screen. JS is 85 kB gzipped',
          'For people who turn animations off: no flights, shakes or slide intros',
        ],
      },
      {
        kind: 'media',
        items: [
          media('clm', 'answer', 'The answer for Olivia: two products to choose from in the cleansing zone, joined by “or”, and two products together in the care zone', WIDE),
          media('clm', 'menu', 'The menu: ten patients with their ages and complaints, and the “Show answer”, “Start again” and “Full screen” buttons', WIDE),
        ],
      },
    ],
  },
  plus: {
    title: 'PLUS',
    summary:
      'A crypto exchange interface: the calculator works both ways, the order steps remember what you typed, three languages and a light theme. The pages are three times lighter than the original.',
    type: 'Interface',
    client: '',
    year: '2021 · remaster 2026',
    role: 'HTML/CSS, interface logic',
    coverAlt: 'PLUS home page: a large “Currency exchange” heading and a BTC → ETH calculator with a yellow “Exchange” button',
    blocks: [
      {
        kind: 'text',
        title: 'The task',
        text: 'My 2021 jQuery interface was just a mockup: nothing was calculated, the dropdown had eight identical “BTC” items, and the language and theme switches did nothing. The design stayed the same, and everything that should work now works.',
      },
      { kind: 'media', items: [media('plus/en', 'step-2', 'Step 2: a deposit address with a QR code, a “Copy” button, the order number and the list of steps on the right')] },
      {
        kind: 'text',
        title: 'What I did',
        text: 'Four HTML copies with the same header and footer became components, and the texts became constants for each language.',
        list: [
          'The calculator calculates live in both directions, “swap” switches the currencies, the rate is shown in the order details',
          'A custom select instead of bootstrap-select: it opens upward when there is little room below and works with arrows, Enter and Esc',
          'What you typed is kept between the steps in localStorage: going back or reloading loses nothing',
          'Ukrainian, English and Polish. The design had no light theme: the colors moved to CSS variables, and the theme turns on before the first frame, so there is no flash of the wrong theme',
          'The QR code is made from the address, “Copy” works through the Clipboard API',
        ],
      },
      {
        kind: 'media',
        items: [
          media('plus/en', 'step-1', 'Step 1: amounts, wallet address, ID and checkboxes'),
          media('plus/en', 'faq', 'Tabs “No limits”, “Fixed fee”, “Anonymous” with a ring timer'),
        ],
      },
      {
        kind: 'text',
        title: 'Numbers',
        text: 'The page is three times lighter: 1026 → 362 KB. The main thing was the fonts: an icon font with 201 coins (759 KB, though the original used only two of its icons) was replaced with eight SVGs, one per currency, and Montserrat was cut down to the characters in use. Lighthouse on a phone: performance 76 → 85, accessibility 76 → 95, LCP 6.2 → 3.4 s.',
      },
      phones('plus/en', ['Phone: the calculator', 'Phone: step 1', 'Phone: step 2 with the QR code']),
    ],
  },
  'm3-opt': {
    title: 'M3 Opt',
    summary:
      'A remaster of my 2021 landing page: the same design, new code. The page went from 7.9 to 2.2 MB, Lighthouse accessibility from 56 to 96, and the layout no longer jumps while loading.',
    type: 'Landing page',
    client: '',
    year: '2021 · remaster 2026',
    role: 'HTML/CSS, animation',
    coverAlt: 'First screen: a 3D M3 OPT logo and a trowel with cement',
    blocks: [
      {
        kind: 'text',
        title: 'The task',
        text: 'A 2021 landing page for a cement supplier ran on jQuery, Locomotive Scroll and five plugins and took half a minute to load on a phone. The design stays: the same layout, the same animations — but the page has to be light, accessible and built from components.',
      },
      { kind: 'media', items: [media('m3-opt', 'screen', 'A map of Ukraine with shipping ports and warehouses')] },
      {
        kind: 'text',
        title: 'What was hard',
        list: [
          'The map. The region names in the original SVG were drawn as letter outlines. Now they are text in Ukrainian, and the 63 port and warehouse markers are buttons with tooltips that also work from the keyboard',
          'The animations keep the same durations and delays, but run on GSAP ScrollTrigger with matchMedia. Smooth scrolling is Lenis instead of Locomotive, which the original only switched on for Windows',
          'Nuxt loaded both the WebP images and the fallback PNGs before the page showed: 45 extra requests and 4.8 MB. Image prefetch is off, and phones get their own lighter set',
          'Accessibility: popups open with real buttons, visible focus, pinch zoom. For people who turn animations off — no intro animation, no smooth scrolling and no preloader counter',
        ],
      },
      {
        kind: 'text',
        title: 'Numbers',
        text: 'Transferred 7.9 → 2.2 MB on a computer and 8.0 → 1.2 MB on a phone. Lighthouse on a phone: performance 24 → 67, accessibility 56 → 96. LCP 30.7 → 6.5 s, layout shift 0.567 → 0.007. On a phone performance is still held back by the preloader and the heavy photo backgrounds of the original design.',
      },
      phones('m3-opt', ['Phone: first screen', 'Phone: cement grades', 'Phone: order steps']),
    ],
  },
  chest: {
    title: 'The Gnome’s Treasury',
    summary:
      'A PixiJS mini game: a treasure-keeper gnome gives you keys, a chest shakes, glows through the cracks and bursts with coins. One WebGL scene lit by a torch.',
    type: 'Canvas game',
    client: '',
    year: '2022 · remaster 2026',
    role: 'Animation, game logic',
    coverAlt: 'The chest is open: coins fly over the 3 × 3 field, the gnome with a key staff on the right',
    blocks: [
      {
        kind: 'text',
        title: 'The task',
        text: 'A 2022 test task: open a chest on a 3 × 3 field. In the original the opening was five PNG frames at 200 ms each, and every other try was a win. Here every opening has to be a small scene, and the game has to be fair and without a money theme.',
      },
      {
        kind: 'media',
        items: [
          {
            src: 'cases/chest/en/opening.mp4',
            kind: 'video',
            poster: 'cases/chest/en/opening-poster.webp',
            alt: 'A chest opens: it shakes, light comes through the seams, the lid flies off, coins and sparks, the gnome is happy',
            ratio: WIDE,
          },
        ],
      },
      {
        kind: 'text',
        title: 'What I did',
        list: [
          'One WebGL scene: a shader lights the wall with a flickering torch and a warm glow from the open chest',
          'A 2.7-second opening: the shaking builds up, the keyhole glows, then the seam, rays break through the cracks, the lid flies off. A loss has its own scene: a cold glow in the seam, dust and a troll in the chest',
          'The gnome is cut into layers: he breathes, blinks, tilts his staff toward the chosen chest, celebrates a win and sighs at a loss',
          'Rewards come from a table of chances, progress is saved, keys come back every day',
          'The 1920 × 1080 field scales to any window as a whole, as in a game',
        ],
      },
      {
        kind: 'media',
        items: [
          media('chest/en', 'win', 'The reward card after an opening', WIDE),
          media('chest/en', 'empty', 'An empty chest: cold light and a piece of a key', WIDE),
        ],
      },
    ],
  },
  'arcade-shooter': {
    title: 'Arcade Shooter',
    summary:
      'A PixiJS browser shooter: an asteroid field, a boss, particle explosions and sound made in code. You can play it with a keyboard and on a phone.',
    type: 'Canvas game',
    client: '',
    year: '2026',
    role: 'Game logic, graphics, animation, sound',
    coverAlt: 'Level 2: a hit on the boss, sparks and a tracer, the ship dodges a red bullet',
    blocks: [
      {
        kind: 'text',
        title: 'The task',
        text: 'A small arcade game that shows work with canvas. The rules are simple on purpose: two levels — a field of eight asteroids and a boss that takes four hits, with 60 seconds and 10 shots for each. So everything rests on the feel: how it shoots, how it explodes and how it reads on a small screen.',
      },
      {
        kind: 'media',
        items: [
          {
            src: 'cases/arcade-shooter/fight.mp4',
            kind: 'video',
            poster: 'cases/arcade-shooter/fight-poster.webp',
            alt: 'Boss fight: the boss shoots and moves, the ship hits it, the boss smokes and explodes in a chain',
            ratio: WIDE,
          },
        ],
      },
      {
        kind: 'text',
        title: 'What I did',
        text: 'The scene is styled after the miniature models of old sci-fi films: dark space, hard side light, film grain. The heavy parts — particles, light and sound — are made in code.',
        list: [
          'Particle explosions: sparks, debris, dust and a shock wave. A hit makes the boss flash and shake, the camera shakes, and a damaged boss smokes',
          'Glowing tracers with trails; the boss’s red “eye” swells while it gets ready to shoot',
          'Sound without a single audio file: shots, explosions, hits on metal and a low hum are made with Web Audio',
          'The field scales to any window, and on a vertical phone it rebuilds into portrait with touch buttons',
          'Pause, also automatic when the tab is hidden, so the time does not run out behind your back',
          'Every change was tested by playing from the start to the win and to every loss, on a computer and on a phone; ?debug mode shows the game state',
        ],
      },
      {
        kind: 'media',
        items: [
          media('arcade-shooter', 'screen', 'Level 1: an asteroid breaks into debris, six more in the frame', WIDE),
          { ...media('arcade-shooter', 'xray', 'X-ray mode: collision circles around the boss and a box around the ship, a panel with FPS and the particle count', WIDE), caption: 'X-ray: hitboxes' },
        ],
      },
      {
        kind: 'text',
        title: 'X-ray',
        text: 'The X key shows how the game sees itself: the circles and boxes that really count the hits, the frame rate, the number of particles and when the boss will shoot next. So you can see that under the picture there is real logic, not decoration.',
      },
      {
        kind: 'media',
        items: [
          media('arcade-shooter', 'title', 'Start screen: the title, the rules and the controls', WIDE),
          media('arcade-shooter', 'win', 'Win screen: the level, the time and the shots left', WIDE),
        ],
      },
      phones('arcade-shooter', ['Phone: start screen', 'Phone: an asteroid explodes', 'Phone: a hit on the boss']),
    ],
  },
}

export const ARCHIVE = {
  coffe: 'Coffee maker',
}
