<script setup>
// A cutaway between two sections: a wide still from the desk scene (FilmStill) with a
// narrator's line over it, set like the scene captions of the first screen — an amber
// label and a thin italic line. The photo comes back after the first screen, so the page
// does not turn into plain text on black.
import FilmStill from './FilmStill.vue'
import { vReveal } from '../lib/reveal.js'

defineProps({
  frame: { type: String, required: true },
  focus: { type: String, default: '50% 50%' },
  zoom: { type: Number, default: 1.4 },
  zoomTall: { type: Number, default: 1.1 },
  label: { type: String, default: '' },
  line: { type: String, default: '' },
  // where the caption sits over the photo
  side: { type: String, default: 'left' }, // 'left' | 'right'
})
</script>

<template>
  <!-- Once a good third of the frame is in view it opens from a slit to the full scope
       frame, and then the caption comes up like a subtitle (the delays below). The
       mode is on data-side, not a class: v-reveal marks this element, and a bound
       class would be one more reason for Vue to rewrite its attributes. -->
  <div v-reveal="0.35" class="cut" :data-side="side">
    <!-- The slit is cut in this inner frame, never in .cut itself: the browser measures
         how much of the watched element is in view after its own clip-path, so a .cut
         clipped down to a slit would count as 1% visible and never open. -->
    <div class="cut__frame">
      <FilmStill :frame="frame" :focus="focus" :zoom="zoom" :zoom-tall="zoomTall" />
      <div class="cut__cap">
        <p v-if="label" class="cut__label rv-wipe" style="--i: 7">{{ label }}</p>
        <p class="cut__line">
          <span class="rv-rise" style="--i: 9"><span>{{ line }}</span></span>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* a scope frame, 2.39 : 1, the full width of the window */
.cut {
  position: relative;
  aspect-ratio: 2.39 / 1;
  min-height: 300px;
  overflow: hidden;
  color: var(--on-photo);
}

.cut__frame {
  position: absolute;
  inset: 0;
  clip-path: inset(0);
}

/* before it has come in: a slit across the middle, like a shutter about to open; the
   move is on the way in only, so the slit itself is set at once */
.cut[data-rv]:not([data-rv-in]) .cut__frame {
  clip-path: inset(49.6% 0);
}

.cut[data-rv-in] .cut__frame {
  transition: clip-path 1.6s var(--ease-film);
}

/* the caption sits in a lower corner, over a scrim of its own */
.cut__cap {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 18% max(16px, 4vw) clamp(24px, 3.4vw, 56px);
  background: linear-gradient(rgba(8, 7, 6, 0), rgba(8, 7, 6, 0.74) 78%);
}

.cut[data-side='right'] .cut__cap {
  text-align: right;
}

.cut__cap p {
  margin: 0;
}

.cut__label {
  width: fit-content;
  color: var(--accent);
  font: 400 12px / 1.3 var(--credits);
  letter-spacing: 0.32em;
  text-transform: uppercase;
}

.cut__line {
  max-width: 17em;
  margin-top: 0.5em !important;
  /* Light, not ExtraLight: over a photo the hairlines of the thinner cut break up */
  font: italic 300 clamp(24px, 2.7vw, 44px) / 1.18 var(--serif-display);
  letter-spacing: -0.01em;
  text-wrap: balance;
}

.cut[data-side='right'] .cut__line,
.cut[data-side='right'] .cut__label {
  margin-left: auto !important;
}

/* phones: a taller frame, or the photo would be a thin strip */
@media (orientation: portrait) {
  .cut {
    aspect-ratio: 4 / 5;
  }

  .cut__cap {
    padding-top: 40%;
  }
}
</style>
