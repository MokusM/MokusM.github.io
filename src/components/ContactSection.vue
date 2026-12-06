<script setup>
// About, experience, skills, the crew and contacts: the last scene, the closing credits. The
// texts and facts live in content/profile.js.
// Before the contact card the desk comes back once more: K1, the clean sheet.
// The lines of "about" and "skills" roll through the frame as the page scrolls, like the
// credits at the end of a film (lib/credits.js), and the figures count up as they arrive;
// the contact card and the signature come in once, when they scroll into view
// (lib/reveal.js).
import { reactive } from 'vue'
import gsap from 'gsap'
import LogoMark from './LogoMark.vue'
import SceneCut from './SceneCut.vue'
import RollText from './RollText.vue'
import { vReveal } from '../lib/reveal.js'
import { vCredit } from '../lib/credits.js'
import { reducedMotion } from '../state.js'
import { tie } from '../lib/typo.js'
import { NAME, ROLE, ABOUT, FACTS, EXPERIENCE, SKILLS, CREW, CREW_NOTE, EMAIL, PHONE, LINKS } from '../content/profile.js'
import { CASES, findCase } from '../content/cases.js'
import { caseHref, openCase } from '../lib/case-route.js'
import { SCENES, sceneLabel } from '../content/scenes.js'
import { t } from '../content/ui.js'

// the case about this site, linked from the crew under its own title
const MAKING_OF = 'portfolio'
const makingOfTitle = CASES[findCase(MAKING_OF)].title
function openMaking(e) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
  e.preventDefault()
  openCase(MAKING_OF)
}

// What each fact shows right now. A figure that will count up waits at its start, so it
// does not jump back to it in view when the count begins; the calm version, which never
// counts, shows the value itself.
const shown = reactive(
  FACTS.map((f) => (f.count && !reducedMotion ? f.count.from + (f.count.suffix ?? '') : f.value)),
)

// fired once by v-reveal on the list of facts; the calm version never fires it
function countUp() {
  FACTS.forEach((f, i) => {
    if (!f.count) return
    const { from, to, suffix = '' } = f.count
    const n = { v: from }
    shown[i] = from + suffix
    gsap.to(n, {
      v: to,
      duration: 1.8,
      delay: 0.2 + i * 0.15,
      ease: 'power2.out',
      onUpdate: () => {
        shown[i] = Math.round(n.v) + suffix
      },
    })
  })
}
</script>

<template>
  <!-- the closing credits sit on the page colour, so the header reads them as a paper
       section ("dark" tone: ink text on the page colour) -->
  <section class="contact" data-tone="dark" :data-scene="SCENES.credits">
    <p v-reveal class="contact__scene rv-up">{{ sceneLabel(SCENES.credits, t.credits.scene) }}</p>

    <!-- the credits proper: every line rolls through the frame on its own (v-credit) -->
    <div id="about" class="contact__block contact__about">
      <h2 v-credit class="contact__eyebrow">{{ t.credits.about }}</h2>
      <p v-credit class="contact__lead">{{ tie(ABOUT) }}</p>
      <ul v-reveal="0.6" class="contact__facts" @reveal="countUp">
        <li v-for="(f, i) in FACTS" :key="f.label" v-credit>
          <b>{{ shown[i] }}</b>
          <span>{{ f.label }}</span>
        </li>
      </ul>
    </div>

    <div id="experience" class="contact__block">
      <h2 v-credit class="contact__eyebrow">{{ t.credits.experience }}</h2>
      <ul class="contact__jobs">
        <li v-for="j in EXPERIENCE" :key="j.years" v-credit>
          <span class="contact__job-years">{{ j.years }} · {{ j.place }}</span>
          <strong class="contact__job-title">{{ j.role }}</strong>
          <span class="contact__job-text">{{ tie(j.text) }}</span>
        </li>
      </ul>
    </div>

    <div id="skills" class="contact__block">
      <h2 v-credit class="contact__eyebrow">{{ t.credits.skills }}</h2>
      <ul class="contact__skills">
        <li v-for="s in SKILLS" :key="s" v-credit>{{ s }}</li>
      </ul>
    </div>

    <!-- who made the site, as a film names its crew: this is where the AI tools are named -->
    <div id="crew" class="contact__block">
      <h2 v-credit class="contact__eyebrow">{{ t.credits.crew }}</h2>
      <ul class="contact__crew">
        <li v-for="c in CREW" :key="c.role" v-credit>
          <span class="contact__crew-role">{{ c.role }}</span>
          <span class="contact__crew-name">
            {{ c.name }}<small v-if="c.note">{{ tie(c.note) }}</small>
          </span>
        </li>
      </ul>
      <p v-credit class="contact__note">{{ tie(CREW_NOTE) }}</p>
      <!-- the case about the site itself (content/cases.js) -->
      <p v-credit class="contact__more">
        <a class="line-link" :href="caseHref(MAKING_OF)" @click="openMaking">
          <RollText :text="makingOfTitle" />
        </a>
      </p>
    </div>

    <!-- the film ends where it began: the same desk, a clean sheet again -->
    <SceneCut
      class="contact__cut"
      frame="k1"
      focus="40% 76%"
      :zoom="1.75"
      :zoom-tall="1.2"
      side="right"
      :label="t.credits.cutLabel"
      :line="t.credits.cutLine"
    />

    <div id="contact" v-reveal class="contact__block">
      <p class="contact__eyebrow rv-up">{{ t.credits.contact }}</p>
      <h2 class="contact__title">
        <span class="rv-rise" style="--i: 1"><span>{{ t.credits.title }}</span></span>
      </h2>
      <a class="contact__mail line-link rv-up" style="--i: 5" :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>
      <!-- an entry without `href` is a placeholder (profile.js): dimmed, not a link -->
      <p class="contact__phone rv-up" style="--i: 6">
        <a v-if="PHONE.href" :href="PHONE.href">{{ PHONE.text }}</a>
        <span v-else class="contact__stub" :title="t.credits.noPhone">{{ PHONE.text }}</span>
      </p>
      <ul class="contact__links rv-up" style="--i: 7">
        <li v-for="l in LINKS" :key="l.label">
          <a v-if="l.href" :href="l.href" target="_blank" rel="noopener"><RollText :text="l.label" /></a>
          <span v-else class="contact__stub" :title="t.credits.noLink">{{ l.label }}</span>
        </li>
      </ul>
    </div>

    <footer v-reveal class="contact__sign rv-up">
      <div class="contact__brand">
        <LogoMark class="contact__logo" />
        <span class="contact__word">MOISEIEV</span>
      </div>
      <!-- two parts, so a narrow screen sets them as two centred lines, not a broken one -->
      <p class="contact__credit">
        <span>{{ NAME }}</span><span class="contact__dot" aria-hidden="true"> · </span
        ><span>{{ ROLE }}</span>
      </p>
    </footer>
  </section>
</template>

<style scoped>
.contact {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: clamp(48px, 5vw, 80px) clamp(32px, 4vw, 72px);
  padding: clamp(80px, 10vw, 160px) max(16px, 4vw) clamp(48px, 6vw, 88px);
  background: var(--ink);
  color: var(--paper);
}

/* the headings of the credits (h2) are set as the lines around them */
.contact :is(p, h2) {
  margin: 0;
}

.contact__eyebrow {
  font: 500 12px / 1 var(--mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  opacity: 0.6;
}

.contact__lead {
  margin-top: 24px !important;
  max-width: 30em;
  font: 400 17px / 1.6 var(--serif-text);
  opacity: 0.85;
}

.contact__facts {
  display: grid;
  gap: 18px;
  margin: 32px 0 0;
  padding: 0;
  list-style: none;
}

.contact__facts li {
  display: flex;
  align-items: baseline;
  gap: 14px;
  padding-top: 14px;
  border-top: 1px solid color-mix(in srgb, var(--paper) 16%, transparent);
}

.contact__facts b {
  min-width: 4.2em;
  font: 500 clamp(30px, 2.6vw, 40px) / 1 var(--serif-display);
}

.contact__facts span {
  font: 500 12px / 1.4 var(--mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.65;
}

.contact__skills,
.contact__links {
  margin: 24px 0 0;
  padding: 0;
  list-style: none;
}

.contact__skills {
  font: 500 clamp(26px, 2.4vw, 38px) / 1.3 var(--serif-display);
}

.contact__title {
  margin-top: 0.4em !important;
  font: 500 clamp(40px, 4.4vw, 72px) / 1 var(--serif-display);
}

/* the underline is a background line (.line-link, base.css), redrawn under the pointer */
.contact__mail {
  display: inline-block;
  margin-top: 28px;
  padding-bottom: 5px;
  font: 400 clamp(17px, 1.3vw, 20px) / 1.3 var(--serif-text);
  text-decoration: none;
}

.contact__links {
  display: flex;
  gap: 28px;
  font: 500 12px / 1 var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.contact__links a {
  text-decoration: none;
  opacity: 0.75;
}

.contact__links a:hover,
.contact__mail:hover {
  opacity: 1;
}

.contact__sign {
  grid-column: 1 / -1;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-top: clamp(40px, 5vw, 72px);
  border-top: 1px solid color-mix(in srgb, var(--paper) 16%, transparent);
}

.contact__brand {
  display: flex;
  align-items: flex-end;
  gap: clamp(14px, 1.4vw, 22px);
}

.contact__logo {
  width: auto;
  height: clamp(56px, 6vw, 96px);
}

.contact__word {
  font: 600 clamp(28px, 3.4vw, 54px) / 0.8 var(--serif-display);
  letter-spacing: 0.14em;
}

.contact__sign p {
  font: 500 12px / 1 var(--mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  opacity: 0.55;
}

/* ───────── «Кіно»: the closing credits (these rules override the ones above) ─────────
   Dark page, one centred column: the role on the left, the name on the right, as
   film credits are set; the contact is the last, biggest card; the logo closes it. */

.contact {
  display: block;
  /* the bottom padding leaves room for the fixed bottom bar (SceneBar; --bar in base.css,
     vw standing in for cqi), so the signature is not hidden under it */
  padding: clamp(88px, 10vw, 160px) max(16px, 4vw) calc(clamp(48px, 6vw, 88px) + max(52px, 4.6vw));
  /* the film's air, as on the cases: grain and a faint pool of lamp light */
  background:
    var(--grain),
    radial-gradient(ellipse 58% 34% at 14% 22%, rgba(217, 164, 94, 0.06), rgba(217, 164, 94, 0) 70%),
    var(--paper);
  color: var(--ink);
}

/* the scene number over the credits, as over every scene */
.contact__scene {
  margin-bottom: clamp(56px, 7vw, 112px) !important;
  color: var(--accent);
  font: 400 12px / 1 var(--credits);
  letter-spacing: 0.32em;
  text-align: center;
  text-transform: uppercase;
}

/* the last still runs the full width of the window, past the section's padding */
.contact__cut {
  margin: 0 calc(-1 * max(16px, 4vw)) clamp(64px, 7vw, 112px);
}

.contact__block {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: clamp(24px, 3vw, 48px);
  align-items: baseline;
  max-width: 920px;
  margin: 0 auto clamp(72px, 8vw, 120px);
}

.contact__block > * {
  grid-column: 2;
}

.contact__eyebrow {
  grid-column: 1;
  grid-row: 1 / span 4;
  align-self: start;
  padding-top: 0.5em;
  color: var(--accent);
  font: 400 12px / 1.4 var(--credits);
  letter-spacing: 0.32em;
  text-align: right;
  opacity: 1;
}

.contact__lead {
  margin-top: 0 !important;
  font-weight: 300;
  /* its own opacity, for the rolling line below */
  --o: 0.85;
}

/* A line of the credits as it rolls through the frame (lib/credits.js writes --credit and
   --credit-y): it fades in out of the bottom bar, travels a little more than the page,
   and fades out towards the top one. Comes after the rules above on purpose: it takes
   over their `opacity`, keeping it as --o. */
[data-credit] {
  opacity: calc(var(--credit, 1) * var(--o, 1));
  transform: translate3d(0, var(--credit-y, 0px), 0);
}

/* figures of one width, so a number that counts up does not push its label about */
.contact__facts b {
  font-variant-numeric: lining-nums tabular-nums;
}

.contact__facts li {
  border-top-color: color-mix(in srgb, var(--ink) 14%, transparent);
}

/* upright Light: the italic is kept for the narrator's lines (see CasesSection) */
.contact__facts b,
.contact__skills,
.contact__title {
  font-weight: 300;
}

.contact__facts span,
.contact__links,
.contact__sign p {
  font-family: var(--credits);
  font-weight: 400;
  letter-spacing: 0.26em;
}

.contact__skills {
  margin-top: 0;
}

/* the jobs: the years and the company as a credit, the role as a name, a line of what */
.contact__jobs,
.contact__crew {
  display: grid;
  gap: 22px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.contact__jobs li,
.contact__crew li {
  padding-top: 16px;
  border-top: 1px solid color-mix(in srgb, var(--ink) 14%, transparent);
}

.contact__job-years,
.contact__crew-role {
  display: block;
  font: 400 12px / 1.4 var(--credits);
  letter-spacing: 0.26em;
  text-transform: uppercase;
  opacity: 0.65;
}

.contact__job-title,
.contact__crew-name {
  display: block;
  font: 300 clamp(22px, 2vw, 30px) / 1.2 var(--serif-display);
  font-variant-numeric: lining-nums;
}

.contact__job-title {
  margin-top: 10px;
}

.contact__job-text {
  display: block;
  max-width: 30em;
  margin-top: 8px;
  font: 300 16px / 1.55 var(--serif-text);
  opacity: 0.8;
}

/* the crew: the role on the left, the name on the right, as film credits are set */
.contact__crew {
  gap: 16px;
}

.contact__crew li {
  display: grid;
  grid-template-columns: 11em 1fr;
  column-gap: 20px;
  align-items: baseline;
  padding-top: 14px;
}

.contact__crew-name small {
  display: block;
  margin-top: 6px;
  font: 300 15px / 1.4 var(--serif-text);
  opacity: 0.7;
}

/* two classes: `.contact p { margin: 0 }` outranks one */
.contact__block .contact__note {
  max-width: 30em;
  margin-top: 28px;
  font: 300 16px / 1.6 var(--serif-text);
  --o: 0.8;
}

/* the link to the case about the site: an underlined credit, as the buttons of the title card */
.contact__block .contact__more {
  margin-top: 24px;
  font: 400 12px / 1 var(--credits);
  letter-spacing: 0.26em;
  text-transform: uppercase;
}

.contact__more a {
  display: inline-block;
  padding-bottom: 7px;
  text-decoration: none;
}

/* the contact: centred, the biggest card */
#contact {
  display: block;
  text-align: center;
}

#contact .contact__eyebrow {
  padding: 0;
  text-align: center;
}

.contact__title {
  margin-top: 0.3em !important;
  font-size: clamp(48px, 6.4vw, 112px);
  letter-spacing: -0.02em;
}

.contact__mail {
  font-weight: 300;
}

/* the phone: a credit under the mail (two classes, as for the note above) */
#contact .contact__phone {
  margin-top: 16px;
  font: 400 12px / 1.4 var(--credits);
  font-variant-numeric: lining-nums;
  letter-spacing: 0.26em;
}

.contact__phone a {
  text-decoration: none;
  opacity: 0.75;
}

.contact__phone a:hover {
  opacity: 1;
}

/* a placeholder, until the real number or link is added (profile.js) */
.contact__stub {
  opacity: 0.4;
  cursor: default;
}

.contact__links {
  flex-wrap: wrap;
  justify-content: center;
  row-gap: 16px;
}

.contact__sign {
  flex-direction: column;
  align-items: center;
  gap: 20px;
  border-top-color: color-mix(in srgb, var(--ink) 14%, transparent);
}

.contact__brand {
  align-items: center;
}

.contact__word {
  font: 400 clamp(20px, 2.2vw, 32px) / 1 var(--credits);
  letter-spacing: 0.5em;
}

.contact__logo {
  height: clamp(36px, 3.6vw, 56px);
}

@media (max-width: 640px) {
  .contact__block {
    grid-template-columns: 1fr;
  }

  .contact__block > *,
  .contact__eyebrow {
    grid-column: 1;
    grid-row: auto;
  }

  /* only the label changes sides; the contact card stays centred (#contact) */
  .contact__eyebrow {
    text-align: left;
  }

  /* `.contact p { margin: 0 }` outranks a single class, hence the longer selector */
  .contact__block:not(#contact) .contact__eyebrow {
    margin-bottom: 18px;
  }

  /* the crew: the role over the name */
  .contact__crew li {
    grid-template-columns: 1fr;
    row-gap: 8px;
  }

  /* the signature: the name over the role */
  .contact__sign .contact__credit {
    line-height: 1.7;
    text-align: center;
  }

  .contact__credit span {
    display: block;
    white-space: nowrap;
  }

  .contact__credit .contact__dot {
    display: none;
  }
}
</style>
