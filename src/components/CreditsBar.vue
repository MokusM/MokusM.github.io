<script setup>
// The bottom letterbox bar: timecode, a line of credits, the scene counter. The same
// bar sits in every copy of the first screen (SiteHero) and, fixed to the bottom of the
// window, runs through the whole page (SceneBar), so at the end of the zoom the copy on
// the screen and the fixed one land on the same pixels. The copies stand at the still
// timecode; the fixed bar runs the clock in the element it is given (SceneBar).
import { ref } from 'vue'
import { SCENE_TOTAL } from '../content/scenes.js'
import { t } from '../content/ui.js'
import { STILL_TIMECODE } from '../lib/timecode.js'

defineProps({
  // 0 — the prologue, 1…total — the scene (content/scenes.js)
  scene: { type: Number, default: 4 },
  total: { type: Number, default: SCENE_TOTAL },
  // the middle of the bar asks to scroll (the prologue) instead of naming the film
  cue: { type: Boolean, default: false },
})

const tc = ref(null)
defineExpose({ tc })
</script>

<template>
  <div class="credits" aria-hidden="true">
    <span ref="tc" class="credits__tc">{{ STILL_TIMECODE }}</span>
    <span class="credits__mid">
      <span class="credits__name" :class="{ 'is-off': cue }">{{ t.film }}</span>
      <span class="credits__cue" :class="{ 'is-off': !cue }">
        <span>{{ t.scroll }}<span class="credits__cue-more">{{ t.scrollMore }}</span></span><i />
      </span>
    </span>
    <span class="credits__scene">
      <span class="credits__ticks">
        <i v-for="n in total" :key="n" :class="{ 'is-done': n < scene, 'is-now': n === scene }" />
      </span>
      <span class="credits__label">{{ scene ? t.sceneOf(scene, total) : t.prologue }}</span>
    </span>
  </div>
</template>

<style scoped>
/* cqi resolves against the first screen (SiteHero) or the fixed bar (SceneBar); --bar is
   set in base.css */
.credits {
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  height: var(--bar);
  padding: 0 max(16px, 4cqi);
  color: color-mix(in srgb, currentColor 70%, transparent);
  font: 400 max(11px, 0.74cqi) / 1 var(--credits);
  letter-spacing: 0.32em;
  text-transform: uppercase;
  white-space: nowrap;
}

.credits__tc {
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.2em;
}

/* the two lines of the middle share one cell and swap by fading */
.credits__mid {
  display: grid;
  justify-items: center;
}

.credits__name,
.credits__cue {
  grid-area: 1 / 1;
  transition: opacity 0.5s ease;
}

.is-off {
  opacity: 0;
}

/* the cue sits on the photo, over lit wood: full-strength light type, only its line amber */
.credits__cue {
  display: flex;
  align-items: center;
  gap: 1.2em;
  color: var(--on-photo);
}

/* what the scroll will show: said only where the bar is wide enough for it */
.credits__cue-more {
  display: none;
}

@container (min-width: 1100px) {
  .credits__cue-more {
    display: inline;
  }
}

/* a short line the light runs along, left to right, like a projector leader */
.credits__cue i {
  position: relative;
  width: 3.6em;
  height: 1px;
  overflow: hidden;
  color: var(--accent);
  background: color-mix(in srgb, currentColor 30%, transparent);
}

.credits__cue i::after {
  content: '';
  position: absolute;
  inset: 0;
  background: currentColor;
  transform: translateX(-101%);
  animation: credits-cue 2.2s cubic-bezier(0.6, 0, 0.3, 1) infinite;
}

@keyframes credits-cue {
  55%,
  100% {
    transform: translateX(101%);
  }
}

.credits__scene {
  display: flex;
  align-items: center;
  justify-self: end;
  gap: 1.4em;
}

/* the frames of the film, one per scene: the ones behind are lit, the current one is amber */
.credits__ticks {
  display: flex;
  gap: max(3px, 0.28cqi);
}

.credits__ticks i {
  width: max(8px, 0.8cqi);
  height: 1px;
  background: color-mix(in srgb, currentColor 32%, transparent);
  transition: background-color 0.4s ease;
}

.credits__ticks .is-done {
  background: currentColor;
}

.credits__ticks .is-now {
  background: var(--accent);
}

@container (max-width: 720px) {
  .credits {
    grid-template-columns: 1fr auto;
    font-size: 11px;
    letter-spacing: 0.26em;
  }

  .credits__mid {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .credits__cue i::after {
    animation: none;
  }
}
</style>
