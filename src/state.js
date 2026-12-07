import { reactive } from 'vue'

// Shared UI state between the scroll scene and the fixed header.
export const ui = reactive({
  // 'light' — header over the dark photo, 'dark' — over the paper page
  headerTone: 'light',
  // hidden while zooming: the page on the screen brings its own nav into place
  headerOpacity: 1,
  // over the plain page sections the header gets their background, so text
  // scrolling under it does not collide with the nav; over the photo it stays clear
  headerSolid: false,
  // bumped by the scene when its finished page appears or goes, so the header re-reads
  // the section under it (App.vue): the scrubbed scene settles after the last scroll event
  toneTick: 0,
  // the bottom bar (SceneBar): which scene the counter shows (0 — the prologue), whether
  // its middle asks to scroll, and, like the header, its opacity and whether it has the
  // page colour or stays clear over the photo
  scene: 0,
  // on from the start: the page usually opens at the top, in the prologue, and the cue
  // should not fade in over the film's name there
  sceneCue: true,
  barOpacity: 1,
  barSolid: false,
})

// Calm version: the OS setting, or ?calm in the address bar to preview it.
export const reducedMotion =
  typeof window !== 'undefined' &&
  (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    new URLSearchParams(window.location.search).has('calm'))

// CSS follows the OS setting by itself (base.css); for ?calm it needs a mark on <html>
if (reducedMotion) document.documentElement.classList.add('calm')
