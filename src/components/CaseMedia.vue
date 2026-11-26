<script setup>
// One picture or video of a case (src/content/cases.js). Without `src` it is a
// placeholder frame with a hint of what goes there. Videos play muted in a loop only
// while on screen.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  media: { type: Object, default: () => ({}) },
  eager: { type: Boolean, default: false },
})

const base = import.meta.env.BASE_URL
const src = computed(() => (props.media.src ? base + props.media.src : ''))
const poster = computed(() => (props.media.poster ? base + props.media.poster : undefined))
const isVideo = computed(() => props.media.kind === 'video')

const video = ref(null)
let io = null

onMounted(() => {
  if (!video.value) return
  io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) video.value.play().catch(() => {})
    else video.value.pause()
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
