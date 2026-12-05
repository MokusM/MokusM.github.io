<script setup>
// The case index, a scene of the film (content/scenes.js): one row per case, quick to scan — number, name,
// a line about it, then the kind of page and the stack. On wide screens half of the
// section is a sticky preview, a camera viewfinder showing the case under the pointer,
// or, without a pointer (touch, keyboard, plain scrolling), the row in the middle of the
// screen. On narrow screens each row carries its own cover. A row opens the case page
// (CasePage, #/cases/<slug>).
//
// Motion: the heading and each row come in as they scroll into view (lib/reveal.js), and
// the preview changes cases like film moving through a projector gate (advance below).
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import CaseMedia from './CaseMedia.vue'
import { CASES, ARCHIVE, caseNumber } from '../content/cases.js'
import { SCENES, sceneLabel } from '../content/scenes.js'
import { caseHref, openCase } from '../lib/case-route.js'
import { vReveal } from '../lib/reveal.js'
import { reducedMotion } from '../state.js'
import { t } from '../content/ui.js'

const active = ref(0)
const hovering = ref(false)
const rows = [] // row elements by case index
const frames = [] // the covers in the preview, by case index
const stage = ref(null)

function hover(i) {
  hovering.value = true
  active.value = i
}

// The line over the preview, like a slate: what the row beside it does not say — client,
// year, role. The name is already in the row and on the cover itself.
const slate = (c, i) => [c.client, c.year, c.role].filter(Boolean).join(' · ') || `${t.cases.case} ${caseNumber(i)}`

function open(e, slug, i) {
  // new tab / window: let the browser follow the link, the case opens there
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
  e.preventDefault()
  openCase(slug, coverRect(i))
}

// The cover the visitor is looking at as the case opens — in the preview on wide screens
// (when it shows this case), in the row itself on narrow ones — so the case page can
// grow out of it. Nothing if that cover is not on screen: the page then slides in.
function coverRect(i) {
  const wide = Boolean(stage.value?.offsetParent)
  const el = wide ? (i === active.value ? frames[i] : null) : rows[i]?.querySelector('.row__media')
  if (!el) return null
  const r = el.getBoundingClientRect()
  if (!r.width || r.bottom < 0 || r.top > window.innerHeight) return null
  return { left: r.left, top: r.top, width: r.width, height: r.height }
}

// The preview is a projector gate. The next case is the next frame of the film: the old
// cover leaves upwards and the new one follows it in from below (the other way round
// going back up the list), comes into focus, and the corners of the viewfinder give a
// little, as when a camera finds its subject.
function advance(to, from) {
  const next = frames[to]
  const prev = frames[from]
  if (!next) return
  const dir = to > from ? 1 : -1
  gsap.killTweensOf(frames)
  frames.forEach((el, i) => {
    if (i !== to && i !== from) gsap.set(el, { autoAlpha: 0 })
  })
  if (prev) {
    gsap.to(prev, {
      yPercent: -103 * dir,
      duration: 0.8,
      ease: 'expo.out',
      onComplete: () => gsap.set(prev, { autoAlpha: 0 }),
    })
  }
  gsap.fromTo(next, { yPercent: 103 * dir, autoAlpha: 1 }, { yPercent: 0, duration: 0.8, ease: 'expo.out' })

  const picture = next.querySelector('.media__el')
  if (picture) {
    gsap.killTweensOf(picture)
    gsap.fromTo(
      picture,
      { filter: 'blur(10px)', scale: 1.07 },
      { filter: 'blur(0px)', scale: 1, duration: 1.1, ease: 'power3.out', clearProps: 'filter,transform' },
    )
  }
  gsap.fromTo(stage.value, { '--push': 1 }, { '--push': 0, duration: 1, ease: 'elastic.out(1, 0.5)', overwrite: true })
}

// the calm version swaps the covers at once (.is-on below)
watch(active, (to, from) => {
  if (!reducedMotion) advance(to, from)
})

let io = null
onMounted(() => {
  if (!reducedMotion) frames.forEach((el, i) => gsap.set(el, { autoAlpha: i === active.value ? 1 : 0 }))
  // a thin band across the middle of the screen: the row crossing it is the active one
  io = new IntersectionObserver(
    (entries) => {
      if (hovering.value) return
      for (const e of entries) if (e.isIntersecting) active.value = rows.indexOf(e.target)
    },
    { rootMargin: '-48% 0px -48% 0px' },
  )
  rows.forEach((el) => io.observe(el))
})
onBeforeUnmount(() => {
  io?.disconnect()
  gsap.killTweensOf([...frames, stage.value])
})
</script>

<template>
  <section id="cases" class="cases" data-tone="dark" :data-scene="SCENES.cases">
    <header v-reveal class="cases__head">
      <p class="cases__eyebrow rv-wipe">{{ sceneLabel(SCENES.cases, t.cases.scene) }}</p>
      <h2 class="cases__title">
        <span class="rv-rise" style="--i: 1"><span>{{ t.cases.title }}</span></span>
      </h2>
      <p class="cases__intro rv-up" style="--i: 4" v-html="t.cases.intro" />
    </header>

    <div class="cases__body">
      <ol class="cases__list" :class="{ 'is-hovering': hovering }" @mouseleave="hovering = false">
        <li
          v-for="(c, i) in CASES"
          :key="c.slug"
          :ref="(el) => el && (rows[i] = el)"
          v-reveal
          class="row"
          :class="{ 'is-active': i === active }"
        >
          <a
            class="row__link"
            :href="caseHref(c.slug)"
            @mouseenter="hover(i)"
            @focus="active = i"
            @click="open($event, c.slug, i)"
          >
            <CaseMedia class="row__media rv-up" :media="c.cover" />
            <span class="row__label rv-up" style="--i: 1">
              <span class="row__n">{{ t.cases.case }} {{ caseNumber(i) }}</span>
              <span class="row__type">{{ c.type }}</span>
            </span>
            <span class="row__main">
              <span class="row__title">
                <span class="rv-rise" style="--i: 1"><span>{{ c.title }}</span></span>
              </span>
              <span class="row__summary rv-up" style="--i: 3">{{ c.summary }}</span>
            </span>
            <span class="row__stack rv-up" style="--i: 4">{{ c.stack.join(' / ') }}</span>
            <span class="row__go" aria-hidden="true">→</span>
          </a>
        </li>
      </ol>

      <!-- earlier work: one line, like the small print at the end of the credits -->
      <p v-reveal class="cases__archive rv-up">
        <span class="cases__archive-label">{{ t.cases.archive }}</span>
        <template v-for="(a, i) in ARCHIVE" :key="a.url">
          <a class="cases__archive-link line-link" :href="a.url" target="_blank" rel="noopener">{{ a.title }}, {{ a.year }}</a><span
            v-if="i < ARCHIVE.length - 1"
            class="cases__archive-sep"
            aria-hidden="true"
          > · </span>
        </template>
      </p>

      <div class="cases__preview" aria-hidden="true">
        <div v-reveal class="preview">
          <p class="preview__slate">
            <Transition name="slate" mode="out-in">
              <span :key="active">{{ slate(CASES[active], active) }}</span>
            </Transition>
          </p>
          <div ref="stage" class="preview__stage" :style="{ aspectRatio: CASES[active].cover.ratio || '16 / 10' }">
            <div class="preview__gate">
              <CaseMedia
                v-for="(c, i) in CASES"
                :key="c.slug"
                :ref="(el) => el && (frames[i] = el.$el)"
                class="preview__item"
                :class="{ 'is-on': i === active }"
                :media="c.cover"
              />
            </div>
            <i v-for="k in ['tl', 'tr', 'br', 'bl']" :key="k" class="preview__corner" :class="`preview__corner--${k}`" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* the film's air on a plain section: grain and a faint pool of lamp light from the upper
   right, where the projector beam of the title card comes from */
.cases {
  padding: clamp(80px, 12vw, 180px) max(16px, 4vw) clamp(72px, 9vw, 140px);
  background:
    var(--grain),
    radial-gradient(ellipse 60% 44% at 82% 8%, rgba(217, 164, 94, 0.075), rgba(217, 164, 94, 0) 70%),
    var(--paper);
}

/* tracked credits: the scene number, the row labels, the slate over the preview */
.cases__eyebrow,
.row__label,
.row__stack,
.preview__slate {
  font: 400 11px / 1.5 var(--credits);
  letter-spacing: 0.28em;
  text-transform: uppercase;
}

.cases__eyebrow {
  width: fit-content;
  margin: 0;
  color: var(--accent);
  font-size: 12px;
  line-height: 1;
}

/* Upright Light, like the case names below. The italic is the narrator's voice (the
   prologue, the scene lines, the cutaways, the title of the film); set on everything, it
   stopped being an accent, and a list in cursive Cyrillic is slow to scan. */
.cases__title {
  margin: 0.3em 0 0;
  font: 300 clamp(44px, 6vw, 96px) / 1 var(--serif-display);
  letter-spacing: -0.02em;
}

.cases__intro {
  max-width: 34em;
  margin: 1.2em 0 0;
  font: 300 18px / 1.55 var(--serif-text);
  opacity: 0.78;
}

/* the list and the preview share the width half and half */
.cases__body {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  column-gap: 1.5vw;
  margin-top: clamp(48px, 6vw, 96px);
}

.cases__list {
  grid-column: 1 / 7;
  margin: 0;
  padding: 0;
  list-style: none;
  border-bottom: 1px solid color-mix(in srgb, var(--ink) 20%, transparent);
}

.row {
  transition: opacity 0.35s ease;
}

/* under the list, in the list's half: small, like the last lines of the credits */
.cases__archive {
  grid-column: 1 / 7;
  grid-row: 2;
  margin: 28px 0 0;
  font: 400 15px / 1.7 var(--serif-text);
  opacity: 0.74;
}

.cases__archive-label {
  margin-right: 1.4em;
  font: 400 11px / 1.5 var(--credits);
  letter-spacing: 0.28em;
  text-transform: uppercase;
  opacity: 0.8;
}

.cases__archive-link {
  padding-bottom: 2px;
  text-decoration: none;
}

/* the hairline over a row is drawn from the left as the row comes in */
.row::before {
  content: '';
  display: block;
  height: 1px;
  background: color-mix(in srgb, var(--ink) 20%, transparent);
  transform-origin: 0 50%;
}

.row[data-rv]:not([data-rv-in])::before {
  transform: scaleX(0);
}

.row[data-rv-in]::before {
  transition: transform 1.4s var(--ease-film);
}

/* while the pointer is on the list, the other rows step back */
.is-hovering .row:not(.is-active) {
  opacity: 0.4;
}

/* number and kind of page | name, line, stack | arrow */
.row__link {
  display: grid;
  grid-template-columns: 7.5em 1fr 1.4em;
  align-items: baseline;
  column-gap: 1.2vw;
  padding: clamp(24px, 2.4vw, 38px) 0;
  text-decoration: none;
}

.row__link:focus-visible {
  outline: 1px solid var(--accent);
  outline-offset: 4px;
}

.row__media {
  display: none;
}

/* the left column, as in film credits: the number, and under it the kind of page */
.row__label {
  display: flex;
  flex-direction: column;
  gap: 0.9em;
}

.row__n {
  opacity: 0.6;
}

.row__main {
  display: flex;
  flex-direction: column;
  gap: 0.55em;
  min-width: 0;
}

.row__title {
  font: 300 clamp(34px, 3.6vw, 60px) / 1 var(--serif-display);
  letter-spacing: -0.02em;
  /* the display serif has old-style figures: "M3" read as "Mз" */
  font-variant-numeric: lining-nums;
  transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1);
}

/* small text on black: a regular weight, the light one is too thin at this size */
.row__summary {
  max-width: 30em;
  font: 400 15px / 1.5 var(--serif-text);
  opacity: 0.74;
}

/* the stack: a line of its own under the description; a long one breaks evenly, not
   leaving its last word alone */
.row__stack {
  grid-column: 2;
  margin-top: 20px;
  opacity: 0.6;
  text-wrap: balance;
}

.row__go {
  grid-column: 3;
  grid-row: 1;
  justify-self: end;
  color: var(--accent);
  font: 400 22px / 1 var(--serif-text);
  opacity: 0;
  transform: translateX(-8px);
  transition: opacity 0.3s ease, transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1);
}

/* The name steps aside only under the pointer or the keyboard focus. The row that is
   active just because it is in the middle of the screen keeps its left edge, in line
   with the description under it. */
.is-hovering .row.is-active .row__title,
.row__link:focus-visible .row__title {
  transform: translateX(0.35em);
}

.row.is-active .row__go {
  opacity: 1;
  transform: none;
}

/* under the pointer the arrow runs out to the right and comes back in from the left */
.row__link:hover .row__go {
  animation: go-loop 0.7s var(--ease-film);
}

@keyframes go-loop {
  45% {
    opacity: 0;
    transform: translateX(120%);
  }
  46% {
    opacity: 0;
    transform: translateX(-120%);
  }
}

/* ── the preview: a viewfinder, sticky, vertically centred on the screen ── */

.cases__preview {
  grid-column: 7 / 13;
  grid-row: 1;
  padding-left: 2.5vw;
}

/* the cover is about 43.6vw wide and 16 : 10, so half of the block is 13.6vw + 16px */
.preview {
  position: sticky;
  top: calc(50vh - 13.6vw - 16px);
}

/* the slate over the frame: one line, the next one rolls in from below */
.preview__slate {
  height: 1.5em;
  margin: 0 0 14px;
  overflow: hidden;
  opacity: 0.75;
  white-space: nowrap;
}

.preview__slate span {
  display: block;
}

.slate-enter-active,
.slate-leave-active {
  transition: transform 0.3s var(--ease-film);
}

.slate-enter-from {
  transform: translateY(100%);
}

.slate-leave-to {
  transform: translateY(-100%);
}

.preview__stage {
  position: relative;
  /* 1 while the viewfinder gives on a new case, back to 0 (advance in the script) */
  --push: 0;
}

/* the gate the film runs through: it opens from a slit when the preview comes in */
.preview__gate {
  position: absolute;
  inset: 0;
  overflow: hidden;
  clip-path: inset(0);
}

.preview__item {
  position: absolute;
  inset: 0;
  height: 100%;
  opacity: 0;
  visibility: hidden;
}

.preview__item.is-on {
  opacity: 1;
  visibility: visible;
}

/* corner brackets of the viewfinder, 10px outside the frame */
.preview__corner {
  position: absolute;
  width: 18px;
  height: 18px;
  border: 0 solid var(--ink);
  transform: translate(calc(var(--push) * var(--sx) * 9px), calc(var(--push) * var(--sy) * 9px));
}

.preview__corner--tl {
  --sx: -1;
  --sy: -1;
  left: -10px;
  top: -10px;
  border-width: 1.5px 0 0 1.5px;
}

.preview__corner--tr {
  --sx: 1;
  --sy: -1;
  right: -10px;
  top: -10px;
  border-width: 1.5px 1.5px 0 0;
}

.preview__corner--br {
  --sx: 1;
  --sy: 1;
  right: -10px;
  bottom: -10px;
  border-width: 0 1.5px 1.5px 0;
}

.preview__corner--bl {
  --sx: -1;
  --sy: 1;
  left: -10px;
  bottom: -10px;
  border-width: 0 0 1.5px 1.5px;
}

/* before the preview has come in: the gate is a slit, the corners and the slate are out */
.preview[data-rv]:not([data-rv-in]) .preview__gate {
  clip-path: inset(50% 0);
}

.preview[data-rv]:not([data-rv-in]) .preview__corner,
.preview[data-rv]:not([data-rv-in]) .preview__slate {
  opacity: 0;
}

/* the moves are on the way in only: the states above are set at once */
.preview[data-rv-in] .preview__gate {
  transition: clip-path 1.3s var(--ease-film) 0.15s;
}

.preview[data-rv-in] .preview__slate {
  transition: opacity 0.8s ease 0.3s;
}

.preview[data-rv-in] .preview__corner {
  transition: opacity 0.8s ease 0.5s;
}

/* narrow screens: no preview, each row carries its cover; under it the number with the
   kind of page, the name, the line and the stack, all from the left edge */
@media (max-width: 959px) {
  .cases__body {
    display: block;
  }

  .cases__preview {
    display: none;
  }

  .is-hovering .row:not(.is-active) {
    opacity: 1;
  }

  .row__link {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 14px;
    padding: 28px 0 32px;
  }

  .row__media {
    display: block;
    margin-bottom: 6px;
  }

  .row__label {
    flex-direction: row;
    gap: 1.4em;
  }

  .row__stack {
    margin-top: 4px;
    letter-spacing: 0.2em;
  }

  .row__go {
    display: none;
  }

  .is-hovering .row.is-active .row__title,
  .row__link:focus-visible .row__title {
    transform: none;
  }
}
</style>
