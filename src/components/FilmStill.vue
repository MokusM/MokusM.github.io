<script setup>
// A still from the desk scene, used outside it: one of the scene's own frames (K1, K2 —
// public/frames/<set>/), framed closer on a detail, with grain and a vignette. It drifts
// a little against the scroll, like a slow camera move; the calm version stays put.
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { reducedMotion } from '../state.js'

const props = defineProps({
  frame: { type: String, required: true }, // 'k1', 'k2'
  // the detail to frame, as a point of the photo: "x% y%"
  focus: { type: String, default: '50% 50%' },
  // how much closer than "the photo covers the box": wide boxes and tall ones (phones)
  zoom: { type: Number, default: 1.4 },
  zoomTall: { type: Number, default: 1.1 },
  // how far it drifts while it crosses the screen, in % of its height
  drift: { type: Number, default: 4 },
})

const base = import.meta.env.BASE_URL
const src = (set) => `${base}frames/${set}/${props.frame}.webp`

const PUSH = 0.08 // how much closer the camera gets while the still crosses the screen

const root = ref(null)
const shift = ref(0)
const grow = ref(1)
let io = null
let frame = 0
let seen = false

function update() {
  frame = 0
  if (!root.value) return
  const r = root.value.getBoundingClientRect()
  // −1 when the still enters from below, +1 when it leaves at the top
  const t = Math.max(
    -1,
    Math.min(1, (window.innerHeight / 2 - (r.top + r.height / 2)) / (window.innerHeight / 2 + r.height / 2)),
  )
  shift.value = t * props.drift
  // a slow push-in on the detail, scrubbed by the scroll like the rest of the film
  grow.value = 1 + (PUSH * (t + 1)) / 2
}

function onScroll() {
  if (seen && !frame) frame = requestAnimationFrame(update)
}

onMounted(() => {
  if (reducedMotion) return
  io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting
    onScroll()
  })
  io.observe(root.value)
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  io?.disconnect()
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <div ref="root" class="still" aria-hidden="true">
    <img
      class="still__img"
      :src="src(1920)"
      :srcset="`${src(960)} 960w, ${src(1920)} 1920w, ${src(2736)} 2736w`"
      :sizes="`(orientation: portrait) 260vw, ${Math.round(zoom * 100)}vw`"
      alt=""
      loading="lazy"
      decoding="async"
      :style="{
        objectPosition: focus,
        transformOrigin: focus,
        '--zoom': zoom,
        '--zoom-tall': zoomTall,
        '--shift': shift + '%',
        '--grow': grow,
      }"
    />
    <i class="still__shade" />
  </div>
</template>

<style scoped>
.still {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: var(--night);
}

/* a little taller than the box, so the drift never shows an edge */
.still__img {
  position: absolute;
  left: 0;
  top: -6%;
  width: 100%;
  height: 112%;
  object-fit: cover;
  transform: translate3d(0, var(--shift, 0%), 0) scale(calc(var(--zoom) * var(--grow, 1)));
  will-change: transform;
}

/* grain and a vignette that takes the edges down to the page colour */
.still__shade {
  position: absolute;
  inset: 0;
  background:
    var(--grain),
    radial-gradient(ellipse 85% 95% at 50% 45%, rgba(8, 7, 6, 0) 40%, rgba(8, 7, 6, 0.62) 100%);
}

@media (orientation: portrait) {
  .still__img {
    transform: translate3d(0, var(--shift, 0%), 0) scale(calc(var(--zoom-tall) * var(--grow, 1)));
  }
}
</style>
