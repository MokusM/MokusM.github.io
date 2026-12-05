<script setup>
// The laptop before Figma: a dim lock screen, so the screen in the prologue is not a dead
// black rectangle. Chapter 01 draws the sketch on paper first; then the password is typed
// (`typed`, 0..1) and the screen unlocks into Figma (LaptopScreen fades this layer out).
// Same evening as the phone: 21:40. The date is today's, the page is live.
import { computed } from 'vue'
import LogoMark from '../LogoMark.vue'
import { t } from '../../content/ui.js'

const props = defineProps({
  w: { type: Number, required: true },
  h: { type: Number, required: true },
  typed: { type: Number, default: 0 },
  out: { type: Number, default: 0 }, // the clock and the field leaving, 0..1
})

const away = computed(() => ({ opacity: 1 - props.out }))

const DOTS = 8
const dots = computed(() => Math.round(props.typed * DOTS))
const done = computed(() => dots.value === DOTS)

const date = new Intl.DateTimeFormat('uk-UA', { weekday: 'long', day: 'numeric', month: 'long' })
  .format(new Date())
  .replace(/^./, (c) => c.toUpperCase())
</script>

<template>
  <div class="lock" :style="{ width: w + 'px', height: h + 'px' }">
    <div class="lock__clock" :style="away">
      <p class="lock__date">{{ date }}</p>
      <p class="lock__time">21:40</p>
    </div>

    <div class="lock__user" :style="away">
      <LogoMark class="lock__mark" />
      <p class="lock__name">Moiseiev</p>
      <div class="lock__field" :class="{ 'is-done': done }">
        <span class="lock__dots">
          <i v-for="n in dots" :key="n" />
          <b v-if="!done" class="lock__caret" />
        </span>
        <span class="lock__go">→</span>
      </div>
      <p class="lock__hint">{{ t.screens.password }}</p>
    </div>
  </div>
</template>

<style scoped>
/* The wallpaper is the lock screen's blur of the evening: the lamp's amber up on the right,
   the window's blue hour down on the left, all of it low, so the screen stays dim and the
   titles beside it stay the brightest thing in the picture. Gradients, not a blurred
   image: a CSS blur would be redrawn on every step of the camera. */
.lock {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 7.5% 0 6.5%;
  background:
    radial-gradient(60% 75% at 82% 4%, rgba(217, 164, 94, 0.34), rgba(217, 164, 94, 0) 70%),
    radial-gradient(70% 80% at 6% 104%, rgba(74, 96, 140, 0.4), rgba(74, 96, 140, 0) 72%),
    radial-gradient(50% 60% at 48% 58%, rgba(120, 92, 70, 0.22), rgba(120, 92, 70, 0) 80%),
    linear-gradient(160deg, #17140f, #0c0b0a 55%, #0a0c10);
  color: var(--on-photo);
  text-align: center;
  user-select: none;
}

.lock p {
  margin: 0;
}

.lock__date {
  font: 400 23px / 1 var(--credits);
  letter-spacing: 0.04em;
  opacity: 0.78;
}

.lock__time {
  margin-top: 6px !important;
  font: italic 300 196px / 1 var(--serif-display);
  letter-spacing: -0.03em;
  opacity: 0.92;
}

.lock__user {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.lock__mark {
  width: 34px;
  color: var(--accent);
}

.lock__name {
  margin-top: 16px !important;
  font: 400 14px / 1 var(--credits);
  letter-spacing: 0.34em;
  text-transform: uppercase;
  opacity: 0.86;
}

/* the field in the site's own manner: a hairline to type on, no box */
.lock__field {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 250px;
  height: 36px;
  margin-top: 22px;
  border-bottom: 1px solid rgba(236, 231, 222, 0.42);
}

.lock__dots {
  display: flex;
  align-items: center;
  gap: 9px;
  padding-left: 4px;
}

.lock__dots i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--on-photo);
}

.lock__caret {
  width: 1.5px;
  height: 18px;
  background: var(--accent);
  animation: lock-caret 1.1s steps(1) infinite;
}

@keyframes lock-caret {
  50% {
    opacity: 0;
  }
}

.lock__go {
  font: 300 18px / 1 var(--credits);
  opacity: 0.5;
  transition:
    color 0.3s ease,
    opacity 0.3s ease;
}

.is-done .lock__go {
  color: var(--accent);
  opacity: 1;
}

.lock__hint {
  margin-top: 12px !important;
  font: 400 11px / 1 var(--credits);
  letter-spacing: 0.26em;
  text-transform: uppercase;
  opacity: 0.5;
}
</style>
