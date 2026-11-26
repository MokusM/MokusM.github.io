<script setup>
// The case index, scene 05 of the film: one row per case, quick to scan — number, name,
// a line about it, then the kind of page and the stack. On wide screens half of the
// section is a sticky preview, a camera viewfinder showing the case under the pointer,
// or, without a pointer (touch, keyboard, plain scrolling), the row in the middle of the
// screen. On narrow screens each row carries its own cover. A row opens the case page
// (CasePage, #/cases/<slug>).
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CaseMedia from './CaseMedia.vue'
import { CASES, caseNumber } from '../content/cases.js'
import { caseHref, openCase } from '../lib/case-route.js'

const active = ref(0)
const hovering = ref(false)
const rows = [] // row elements by case index

function hover(i) {
  hovering.value = true
  active.value = i
}

// The line over the preview, like a slate: what the row beside it does not say — client,
// year, role. The name is already in the row and on the cover itself.
const slate = (c, i) => [c.client, c.year, c.role].filter(Boolean).join(' · ') || `Кейс ${caseNumber(i)}`

function open(e, slug) {
  // new tab / window: let the browser follow the link, the case opens there
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
  e.preventDefault()
  openCase(slug)
}

let io = null
onMounted(() => {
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
onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <section id="cases" class="cases" data-tone="dark" data-scene="5">
    <header class="cases__head">
      <p class="cases__eyebrow">Сцена 05 — Кейси</p>
      <h2 class="cases__title">Що я вже зробив</h2>
      <p class="cases__intro">
        Понад 60 готових проєктів з&nbsp;2016 року. Тут — ті, якими пишаюся найбільше.
      </p>
    </header>

    <div class="cases__body">
      <ol class="cases__list" :class="{ 'is-hovering': hovering }" @mouseleave="hovering = false">
        <li
          v-for="(c, i) in CASES"
          :key="c.slug"
          :ref="(el) => el && (rows[i] = el)"
          class="row"
          :class="{ 'is-active': i === active }"
        >
          <a
            class="row__link"
            :href="caseHref(c.slug)"
            @mouseenter="hover(i)"
            @focus="active = i"
            @click="open($event, c.slug)"
          >
            <CaseMedia class="row__media" :media="c.cover" />
            <span class="row__label">
              <span class="row__n">Кейс {{ caseNumber(i) }}</span>
              <span class="row__type">{{ c.type }}</span>
            </span>
            <span class="row__main">
              <span class="row__title">{{ c.title }}</span>
              <span class="row__summary">{{ c.summary }}</span>
            </span>
            <span class="row__stack">{{ c.stack.join(' / ') }}</span>
            <span class="row__go" aria-hidden="true">→</span>
          </a>
        </li>
      </ol>

      <div class="cases__preview" aria-hidden="true">
        <div class="preview">
          <div class="preview__stage" :style="{ aspectRatio: CASES[active].cover.ratio || '16 / 10' }">
            <CaseMedia
              v-for="(c, i) in CASES"
              :key="c.slug"
              class="preview__item"
              :class="{ 'is-on': i === active }"
              :media="c.cover"
              frame
              :label="slate(c, i)"
            />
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

/* tracked credits: the scene number and the row labels */
.cases__eyebrow,
.row__label,
.row__stack {
  font: 400 11px / 1.5 var(--credits);
  letter-spacing: 0.28em;
  text-transform: uppercase;
}

.cases__eyebrow {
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
  border-top: 1px solid color-mix(in srgb, var(--ink) 20%, transparent);
  transition: opacity 0.35s ease;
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

/* sticky preview, vertically centred on the screen */
.cases__preview {
  grid-column: 7 / 13;
  padding-left: 2.5vw;
}

/* the cover is about 43.6vw wide and 16 : 10, so half of the block is 13.6vw + 16px */
.preview {
  position: sticky;
  top: calc(50vh - 13.6vw - 16px);
  padding-top: 31px; /* room for the frame label */
}

.preview__stage {
  position: relative;
}

.preview__item {
  position: absolute;
  inset: 0;
  height: 100%;
  opacity: 0;
  transform: scale(0.985);
  transition: opacity 0.45s ease, transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.preview__item.is-on {
  opacity: 1;
  transform: none;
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
