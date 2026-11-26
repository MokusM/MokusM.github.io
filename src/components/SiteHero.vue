<script setup>
// The inner first screen — the film's title card. The same component sits on the laptop,
// on the phone, inside the Figma frames and as the real page after the zoom, so all
// copies match. The site reads as a film (26.11): the desk scene is the prologue, this
// is the title, the cases are the next scenes, the contacts the closing credits.
import SiteNav from './SiteNav.vue'
import CreditsBar from './CreditsBar.vue'
import RollText from './RollText.vue'
import { vMagnetic } from '../lib/magnetic.js'
import { CASES, caseNumber } from '../content/cases.js'
import { caseHref, openCase } from '../lib/case-route.js'
import { STILL_TIMECODE } from '../lib/timecode.js'

defineProps({
  withNav: { type: Boolean, default: true },
  // 0..1 — red layout-grid tint, as Figma shows a selected grid
  gridTint: { type: Number, default: 0 },
  // the real first screen, not a copy on a screen: only here things move on their own,
  // and the bottom bar is the fixed one that runs through the page (SceneBar)
  live: { type: Boolean, default: false },
})

// the strip at the bottom: the first three cases
const HERO_CASES = CASES.slice(0, 3)
const base = import.meta.env.BASE_URL
const cap = (c, i) => (c.placeholder ? `Кейс ${caseNumber(i)} · ${c.type}` : `${caseNumber(i)} · ${c.title}`)

function open(e, slug) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
  e.preventDefault()
  openCase(slug)
}
</script>

<template>
  <section class="hero" :class="{ 'hero--live': live }" :style="{ '--tint': gridTint }">
    <!-- the frame of the film between the letterbox bars: a dark card and a projector beam
         from the upper right (Higgsfield, frames/test/cinema-side-beam-2k.png) -->
    <div class="hero__film" aria-hidden="true">
      <img
        :src="`${base}frames/cinema/beam-1920.webp`"
        :srcset="`${base}frames/cinema/beam-960.webp 960w, ${base}frames/cinema/beam-1920.webp 1920w, ${base}frames/cinema/beam-2560.webp 2560w`"
        sizes="100vw"
        alt=""
        decoding="async"
      />
      <i class="hero__grain" />
    </div>
    <div class="hero__grid" aria-hidden="true">
      <span v-for="i in 12" :key="i" />
    </div>
    <SiteNav class="hero__nav" :style="{ visibility: withNav ? 'visible' : 'hidden' }" />
    <div class="hero__main">
      <p class="hero__scene">Сцена 04 — жива сторінка</p>
      <h1 class="hero__title">Мені не байдуже,<br />як рухається <em>кнопка</em></h1>
      <div class="hero__body">
        <p class="hero__lead">
          І&nbsp;куди їде заголовок, і&nbsp;як світло лягає на&nbsp;фото. Я&nbsp;фронтенд-розробник: з&nbsp;2016 року
          верстаю лендинги, промо, магазини й&nbsp;інтерфейси на&nbsp;Vue&nbsp;3 і&nbsp;Nuxt, найохочіше
          з&nbsp;анімацією.
        </p>
        <div class="hero__actions">
          <!-- the title says how a button moves matters, so on the real page these two do:
               they lean towards the pointer, their letters roll, the line is redrawn -->
          <a v-magnetic="live" class="hero__btn hero__btn--solid line-link" href="#cases">
            <RollText text="Дивитися кейси" :split="live" />
          </a>
          <a v-magnetic="live" class="hero__btn line-link" href="#contact">
            <RollText text="Обговорити проєкт" :split="live" />
          </a>
        </div>
      </div>
    </div>
    <ul class="hero__cases" aria-label="Кейси">
      <li v-for="(c, i) in HERO_CASES" :key="c.slug" class="hero__case">
        <a class="hero__case-link" :href="caseHref(c.slug)" @click="open($event, c.slug)">
          <span class="hero__case-cap">{{ cap(c, i) }}</span>
          <!-- a case without a cover is not shot yet: a slate instead of a still -->
          <span v-if="!c.cover.src" class="hero__case-img hero__slate">
            <span class="hero__slate-row">
              <span>Сцена {{ String(5 + i).padStart(2, '0') }}</span><span>Дубль 1</span>
            </span>
            <span class="hero__slate-title">Зйомка скоро</span>
            <span class="hero__slate-row"><span>{{ c.stack.join(' · ') }}</span></span>
          </span>
          <span
            v-else
            class="hero__case-img"
            :style="{
              backgroundImage: `url(${base}${c.cover.thumb || c.cover.src})`,
              backgroundPosition: c.cover.focus || null,
              backgroundSize: c.cover.zoom ? `${c.cover.zoom * 100}% auto` : null,
            }"
          />
        </a>
      </li>
    </ul>
    <!-- on the real page the bar keeps its place in the layout, and the fixed bar of the
         whole page (SceneBar) is drawn exactly over it -->
    <CreditsBar :tc="STILL_TIMECODE" :scene="4" :style="live ? { visibility: 'hidden' } : null" />
  </section>
</template>

<style scoped>
/* Units: cqi = 1% of this hero's width, so every copy scales with its screen.
   Never use cqi on .hero itself — it would resolve against the parent.
   --bar (the letterbox bar) is set in base.css and resolves where it is used.
   The container is sized in both axes (every copy sits in a box with a set width and
   height), so the title block can also follow the height: --u below. */
.hero {
  container-type: size;
  position: relative;
  /* its own stacking context, so the film frame (z-index -1) stays above this background */
  isolation: isolate;
  display: grid;
  grid-template-rows: auto 1fr auto auto;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--paper);
  color: var(--ink);
}

.hero__grid,
.hero__main,
.hero__cases {
  --pad: max(16px, 4cqi);
  --gutter: 1.5cqi;
}

/* ── the frame of the film ── */

/* a dark card with a faint warm pool under the title, the bars a shade darker still;
   the beam comes in from the upper right and fades out before the title (a mask, so it
   never sits under the text). z-index -1 puts it under the page content (.hero isolates
   its own stacking context). The content itself stays unpositioned — measureBoxes
   (screen-layout.js) needs .hero as every element's offset parent, or the selection
   frames in the Figma windows slide off. */
.hero__film {
  position: absolute;
  z-index: -1;
  inset: var(--bar) 0;
  overflow: hidden;
  background: radial-gradient(ellipse 75% 85% at 28% 46%, #1c1813 0%, #12100d 55%, #0e0d0b 100%);
}

.hero__film img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 100% 40%;
  transform-origin: 90% 10%;
  -webkit-mask-image: linear-gradient(90deg, transparent 22%, #000 64%);
  mask-image: linear-gradient(90deg, transparent 22%, #000 64%);
}

/* film grain: fine noise */
.hero__grain {
  position: absolute;
  inset: -50%;
  z-index: 1;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  opacity: 0.09;
  mix-blend-mode: overlay;
  pointer-events: none;
}

/* on the real page: the beam drifts slowly, the grain flickers, the light breathes like
   a projector lamp */
.hero--live .hero__film img {
  animation: film-drift 28s ease-in-out infinite alternate;
}

.hero--live .hero__grain {
  animation: film-grain 0.5s steps(4) infinite;
}

.hero--live .hero__film::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 60% 70% at 28% 46%, rgba(255, 236, 205, 0.035), transparent 70%);
  animation: film-flicker 5s linear infinite;
}

@keyframes film-drift {
  from {
    transform: scale(1.02);
  }
  to {
    transform: scale(1.09) translate(-1.2%, 0.6%);
  }
}

@keyframes film-grain {
  25% {
    transform: translate(-3%, 2%);
  }
  50% {
    transform: translate(2%, -3%);
  }
  75% {
    transform: translate(-2%, -1%);
  }
}

@keyframes film-flicker {
  0%,
  100% {
    opacity: 1;
  }
  8% {
    opacity: 0.7;
  }
  12% {
    opacity: 1;
  }
  46% {
    opacity: 0.85;
  }
  50% {
    opacity: 1;
  }
  71% {
    opacity: 0.75;
  }
  73% {
    opacity: 0.95;
  }
}

/* the 12-column layout grid: invisible on the page, tinted red when the Figma chapter
   selects it (and measured there as a layer, so it keeps its size) */
.hero__grid {
  position: absolute;
  inset: 0 var(--pad);
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  column-gap: var(--gutter);
  pointer-events: none;
}

.hero__grid span {
  background: rgba(232, 64, 44, calc(0.1 * var(--tint, 0)));
  box-shadow: inset 1px 0 rgba(232, 64, 44, calc(0.35 * var(--tint, 0))),
    inset -1px 0 rgba(232, 64, 44, calc(0.35 * var(--tint, 0)));
}

/* ── the title ── */

/* The title block is set in --u. That is 1cqi, as everything else, while the block
   fits; on a short, wide window (wider than about 1.95 : 1) it follows the height left
   between the bars instead, so the block shrinks as a whole and the scene number does
   not slide under the top bar. The block is about 27.4 units tall; the nav row, the
   strip and the bottom bar take 18.3cqi, and 5.4cqi keeps it clear of the top bar. */
.hero__main {
  --u: max(0.6cqi, min(1cqi, (100cqh - 23.7cqi) / 27.4));
  align-self: center;
  max-width: 66cqi;
  padding: 0 var(--pad);
}

.hero__scene {
  margin: 0 0 calc(1.6 * var(--u));
  color: var(--accent);
  font: 400 max(11px, 0.76cqi) / 1 var(--credits);
  letter-spacing: 0.32em;
  text-transform: uppercase;
}

.hero__title {
  width: fit-content;
  margin: 0;
  font: italic 200 calc(6.1 * var(--u)) / 1.04 var(--serif-display);
  letter-spacing: -0.02em;
}

/* the emphasis in an italic title is upright */
.hero__title em {
  font-style: normal;
}

.hero__body {
  max-width: calc(34 * var(--u));
  margin-top: calc(2.6 * var(--u));
}

.hero__lead {
  margin: 0;
  font: 300 max(15px, calc(1.25 * var(--u))) / 1.6 var(--serif-text);
  opacity: 0.85;
}

.hero__actions {
  display: flex;
  gap: calc(2.8 * var(--u));
  margin-top: calc(2.2 * var(--u));
}

/* The buttons are underlined credits, the first one with a play mark. The underline is
   a background line (.line-link, base.css); the extra pixel of padding keeps the box as
   tall as it was with a border. Positioned only for the hit area below: the things
   Figma measures (.hero__actions and up) stay unpositioned. */
.hero__btn {
  position: relative;
  padding: 0 0 calc(0.7 * var(--u) + 1px);
  color: var(--ink);
  font: 400 max(11px, calc(0.84 * var(--u))) / 1 var(--credits);
  letter-spacing: 0.28em;
  text-transform: uppercase;
  text-decoration: none;
  white-space: nowrap;
}

/* a wider field around the button: it starts leaning before the pointer is on the text */
.hero__btn::after {
  content: '';
  position: absolute;
  inset: -18px -22px;
}

.hero__btn--solid::before {
  content: '▶';
  display: inline-block;
  margin-right: calc(1 * var(--u));
  color: var(--accent);
  font-size: 0.75em;
  transition: transform 0.5s cubic-bezier(0.3, 1.7, 0.5, 1);
}

/* the play mark jumps forward, with a little overshoot */
.hero__btn--solid:hover::before,
.hero__btn--solid:focus-visible::before {
  transform: translateX(0.45em) scale(1.25);
}

/* ── the cases: stills of the next scenes ── */

.hero__cases {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  column-gap: var(--gutter);
  height: 9.6cqi;
  margin: 0 0 1.4cqi;
  padding: 0 var(--pad);
  list-style: none;
}

.hero__case {
  display: flex;
  flex-direction: column;
}

.hero__case-link {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.7cqi;
  text-decoration: none;
}

.hero__case-cap {
  font: 400 max(11px, 0.72cqi) / 1 var(--credits);
  letter-spacing: 0.26em;
  text-transform: uppercase;
  opacity: 0.75;
}

/* The stills are one tone, a dim warm monochrome close to the lamp's amber, so the first
   screen is not a patchwork of the cases' own colours; a still comes to colour under the
   cursor. The strip is a wide band, about 3.6 : 1, so each cover says which part of it
   to show (`focus` in cases.js); cut at the top, it ended in the middle of a headline. */
.hero__case-img {
  flex: 1;
  border: 1px solid color-mix(in srgb, var(--ink) 26%, transparent);
  background-position: center 40%;
  background-size: cover;
  filter: grayscale(1) sepia(0.55) brightness(0.66) contrast(1.05);
  transition: filter 0.6s ease;
}

.hero__case-link:hover .hero__case-img,
.hero__case-link:focus-visible .hero__case-img {
  filter: none;
}

/* a slate: what will be shot here */
.hero__slate {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 0.9cqi 1.1cqi;
  background: rgba(7, 6, 5, 0.72);
  font: 400 max(10px, 0.66cqi) / 1 var(--credits);
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.hero__slate-row {
  display: flex;
  justify-content: space-between;
  opacity: 0.6;
}

.hero__slate-title {
  font: italic 200 max(18px, 1.9cqi) / 1 var(--serif-display);
  letter-spacing: 0;
  text-transform: none;
}

/* the bottom letterbox bar, timecode and credits: CreditsBar.vue */

/* ── narrow screens (the phone) ── */

@container (max-width: 720px) {
  /* the beam comes in above the title and fades out downwards */
  .hero__film img {
    -webkit-mask-image: linear-gradient(180deg, #000 12%, transparent 58%);
    mask-image: linear-gradient(180deg, #000 12%, transparent 58%);
    object-position: 88% 50%;
  }

  .hero__main {
    max-width: none;
  }

  .hero__scene {
    margin-bottom: 4cqi;
    font-size: 11px;
  }

  .hero__title {
    /* the title in two lines on phones from 320 px, even beside a 19 px scrollbar: the
       longer line is ≈ 8.45 em wide, so it fits while 8.45 × size ≤ width − 32 px of
       padding (at 11.4 «кнопка» dropped to a third line) */
    font-size: 10.5cqi;
  }

  .hero__body {
    max-width: none;
    margin-top: 6cqi;
  }

  /* small text on black: a regular weight, the light one is too thin at this size */
  .hero__lead {
    font-size: 15px;
    font-weight: 400;
  }

  /* one under the other: side by side each broke into two lines */
  .hero__actions {
    flex-direction: column;
    align-items: flex-start;
    gap: 5.5cqi;
    margin-top: 7cqi;
  }

  .hero__btn {
    padding: 0 0 8px;
    font-size: 11px;
  }

  /* two stills, tall enough to show most of each cover */
  .hero__cases {
    grid-template-columns: 1fr 1fr;
    height: 34cqi;
  }

  .hero__case:nth-child(3) {
    display: none;
  }

  .hero__case-cap {
    font-size: 11px;
    letter-spacing: 0.22em;
  }

  .hero__slate {
    padding: 10px;
    font-size: 10px;
  }

  .hero__slate-title {
    font-size: 18px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero--live .hero__film img,
  .hero--live .hero__grain,
  .hero--live .hero__film::before {
    animation: none;
  }
}
</style>
