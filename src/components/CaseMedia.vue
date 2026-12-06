<script setup>
// One picture or video of a case (src/content/cases.js). Without `src` it is a
// placeholder frame with a hint of what goes there. Videos play muted in a loop only
// while on screen, and a button in the corner pauses them (WCAG 2.2.2); the calm version
// does not start them on its own: the poster stays until the button is pressed.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { reducedMotion } from '../state.js'
import { t } from '../content/ui.js'

const props = defineProps({
  media: { type: Object, default: () => ({}) },
  eager: { type: Boolean, default: false },
})

const base = import.meta.env.BASE_URL
const src = computed(() => (props.media.src ? base + props.media.src : ''))
const poster = computed(() => (props.media.poster ? base + props.media.poster : undefined))
const isVideo = computed(() => props.media.kind === 'video')

const video = ref(null)
// the visitor's choice: paused stays paused when the video scrolls back into view
const paused = ref(reducedMotion)
let inView = false
let io = null

function sync() {
  const el = video.value
  if (!el) return
  if (inView && !paused.value) el.play().catch(() => {})
  else el.pause()
}

function toggle() {
  paused.value = !paused.value
  sync()
}

onMounted(() => {
  if (!video.value) return
  io = new IntersectionObserver(([e]) => {
    inView = e.isIntersecting
    sync()
  })
  io.observe(video.value)
})
onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <figure class="media" :class="{ 'media--empty': !src }" :style="{ aspectRatio: media.ratio || '16 / 10' }">
    <video
      v-if="src && isVideo"
      ref="video"
      class="media__el"
      :src="src"
      :poster="poster"
      muted
      loop
      playsinline
      preload="none"
      :aria-label="media.alt || null"
    />
    <button
      v-if="src && isVideo"
      type="button"
      class="media__play"
      @click="toggle"
    >
      <svg class="media__icon" viewBox="0 0 10 12" aria-hidden="true">
        <path v-if="paused" d="M1 0.5 9.5 6 1 11.5Z" />
        <path v-else d="M1 0.5h2.6v11H1zM6.4 0.5H9v11H6.4z" />
      </svg>
      {{ paused ? t.casePage.play : t.casePage.pause }}
    </button>
    <img
      v-else-if="src"
      class="media__el"
      :src="src"
      :alt="media.alt || ''"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
    />
    <span v-else class="media__hint">{{ media.hint }}</span>
    <!-- a label on the frame, where the picture alone does not say what it is -->
    <figcaption v-if="src && media.caption" class="media__cap">{{ media.caption }}</figcaption>
  </figure>
</template>

<style scoped>
.media {
  position: relative;
  width: 100%;
  margin: 0;
  background: color-mix(in srgb, var(--ink) 5%, transparent);
}

.media__el {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* placeholder: a hairline frame crossed corner to corner, as in a wireframe */
.media--empty {
  border: 1px solid color-mix(in srgb, var(--ink) 28%, transparent);
  background:
    linear-gradient(to top right, transparent calc(50% - 0.6px), color-mix(in srgb, var(--ink) 18%, transparent) 50%, transparent calc(50% + 0.6px)),
    color-mix(in srgb, var(--ink) 3%, transparent);
}

.media__hint {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 12px;
  font: 400 11px / 1.45 var(--credits);
  letter-spacing: 0.2em;
  text-transform: uppercase;
  opacity: 0.55;
}

/* pause and play: a credit on its own shade in the lower right corner, over the caption */
.media__play {
  position: absolute;
  right: 0;
  bottom: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 36px;
  padding: 0 14px;
  border: 0;
  background: rgba(8, 7, 6, 0.62);
  color: var(--on-photo);
  font: 400 11px / 1 var(--credits);
  letter-spacing: 0.24em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.3s;
}

.media__play:hover {
  background: rgba(8, 7, 6, 0.85);
}

.media__play:focus-visible {
  outline: 1px solid var(--accent);
  outline-offset: -4px;
}

.media__icon {
  width: 8px;
  height: 10px;
  fill: currentColor;
}

/* the label: a credit in the lower left corner, on its own shade so it reads on any picture */
.media__cap {
  position: absolute;
  inset: auto 0 0;
  padding: 36px 14px 12px;
  background: linear-gradient(rgba(8, 7, 6, 0), rgba(8, 7, 6, 0.78));
  color: var(--on-photo);
  font: 400 11px / 1.45 var(--credits);
  letter-spacing: 0.24em;
  text-transform: uppercase;
}
</style>
