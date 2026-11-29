<script setup>
// «Жанри», scene 05: what I do, by kind of work — the range under the title card's one
// line about animation. Set like a programme: six entries in two columns, each with its
// number, the genre, a line of what exactly, and where and when as a credit. A genre that
// has cases in the list below says how many and leads to them.
import { GENRES } from '../content/genres.js'
import { CASES } from '../content/cases.js'
import { SCENES, sceneLabel } from '../content/scenes.js'
import { vReveal } from '../lib/reveal.js'
import { tie } from '../lib/typo.js'

const number = (i) => String(i + 1).padStart(2, '0')

// 1 кейс, 2–4 кейси, 5+ кейсів (11–14 too)
function casesWord(n) {
  const d = n % 10
  const h = n % 100
  if (d === 1 && h !== 11) return 'кейс'
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return 'кейси'
  return 'кейсів'
}

const count = (key) => CASES.filter((c) => c.genre === key).length
</script>

<template>
  <section id="genres" class="genres" data-tone="dark" :data-scene="SCENES.genres">
    <header v-reveal class="genres__head">
      <p class="genres__eyebrow rv-wipe">{{ sceneLabel(SCENES.genres, 'Жанри') }}</p>
      <h2 class="genres__title">
        <span class="rv-rise" style="--i: 1"><span>Що я роблю</span></span>
      </h2>
      <p class="genres__intro rv-up" style="--i: 4">
        Найбільше люблю складні макети й&nbsp;анімацію, але&nbsp;верстаю все, з&nbsp;чого складається сайт.
      </p>
    </header>

    <ol class="genres__list">
      <li v-for="(g, i) in GENRES" :key="g.key" v-reveal class="genre" :style="{ '--col': i % 2 }">
        <span class="genre__n rv-up">{{ number(i) }}</span>
        <h3 class="genre__name">
          <span class="rv-rise" style="--i: 1"><span>{{ g.name }}</span></span>
        </h3>
        <p class="genre__text rv-up" style="--i: 3">{{ tie(g.text) }}</p>
        <p class="genre__meta rv-up" style="--i: 4">
          <span>{{ g.where }}</span>
          <a v-if="count(g.key)" class="genre__cases line-link" href="#cases">
            {{ count(g.key) }} {{ casesWord(count(g.key)) }} <i aria-hidden="true">↓</i>
          </a>
        </p>
      </li>
    </ol>
  </section>
</template>

<style scoped>
/* the film's air, as on the cases: grain and a faint pool of lamp light, here from the left */
.genres {
  padding: clamp(80px, 11vw, 168px) max(16px, 4vw) clamp(24px, 3vw, 48px);
  background:
    var(--grain),
    radial-gradient(ellipse 52% 40% at 12% 18%, rgba(217, 164, 94, 0.06), rgba(217, 164, 94, 0) 70%),
    var(--paper);
}

.genres p,
.genres h3 {
  margin: 0;
}

/* tracked credits: the scene number, the entry numbers, where and when */
.genres__eyebrow,
.genre__n,
.genre__meta {
  font: 400 11px / 1.5 var(--credits);
  letter-spacing: 0.28em;
  text-transform: uppercase;
}

.genres__eyebrow {
  width: fit-content;
  color: var(--accent);
  font-size: 12px;
  line-height: 1;
}

/* upright Light, as the title of the cases: the italic is the narrator's voice */
.genres__title {
  margin: 0.3em 0 0;
  font: 300 clamp(44px, 6vw, 96px) / 1 var(--serif-display);
  letter-spacing: -0.02em;
}

.genres .genres__intro {
  max-width: 34em;
  margin-top: 1.2em;
  font: 300 18px / 1.55 var(--serif-text);
  opacity: 0.78;
}

/* two columns of entries; the second starts a beat later */
.genres__list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: clamp(32px, 5vw, 96px);
  margin: clamp(48px, 6vw, 96px) 0 0;
  padding: 0;
  list-style: none;
}

/* number | genre, line, credit */
.genre {
  display: grid;
  grid-template-columns: 3.4em 1fr;
  align-content: start;
  padding: 0 0 clamp(28px, 3vw, 44px);
}

/* the hairline over an entry is drawn from the left as it comes in */
.genre::before {
  content: '';
  grid-column: 1 / -1;
  height: 1px;
  margin-bottom: clamp(20px, 2vw, 30px);
  background: color-mix(in srgb, var(--ink) 20%, transparent);
  transform-origin: 0 50%;
}

.genre[data-rv]:not([data-rv-in])::before {
  transform: scaleX(0);
}

.genre[data-rv-in]::before {
  transition: transform 1.4s var(--ease-film) calc(var(--col) * 140ms);
}

.genre__n {
  grid-area: 2 / 1 / span 3 / 2;
  padding-top: 0.9em;
  color: var(--accent);
}

.genre__name,
.genre__text,
.genre__meta {
  grid-column: 2;
}

.genre__name {
  font: 300 clamp(26px, 2.5vw, 40px) / 1.1 var(--serif-display);
  letter-spacing: -0.015em;
  text-wrap: balance;
}

/* small text on black: a regular weight, the light one is too thin at this size */
.genres .genre__text {
  max-width: 30em;
  margin-top: 12px;
  font: 400 15px / 1.5 var(--serif-text);
  opacity: 0.74;
}

.genres .genre__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 2.2em;
  margin-top: 18px;
}

.genre__meta > span {
  opacity: 0.6;
}

/* the genre has cases below: how many, underlined, the arrow dips under the pointer */
.genre__cases {
  padding-bottom: 5px;
  text-decoration: none;
}

.genre__cases i {
  display: inline-block;
  color: var(--accent);
  font-style: normal;
  transition: transform 0.45s cubic-bezier(0.3, 1.7, 0.5, 1);
}

.genre__cases:hover i,
.genre__cases:focus-visible i {
  transform: translateY(0.3em);
}

@media (max-width: 859px) {
  .genres__list {
    grid-template-columns: 1fr;
  }

  .genre[data-rv-in]::before {
    transition-delay: 0s;
  }
}
</style>
