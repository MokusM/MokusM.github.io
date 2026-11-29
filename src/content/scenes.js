// The film's scenes, in order. Scenes 1–4 play inside the prologue (HeroScene, CHAPTERS);
// the rest are sections of the page. The bottom bar counts them (CreditsBar), and each
// section names its own number in data-scene (App.vue reads it). A new section gets its
// number here, so the counter and the labels never drift apart.
export const SCENES = {
  sketch: 1,
  design: 2,
  code: 3,
  live: 4,
  genres: 5,
  cases: 6,
  credits: 7,
}

export const SCENE_TOTAL = 7

const pad = (n) => String(n).padStart(2, '0')

// «Сцена 05 — Жанри»
export const sceneLabel = (n, title) => `Сцена ${pad(n)} — ${title}`
