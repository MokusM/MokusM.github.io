<script setup>
// The bottom letterbox bar of the whole page, fixed to the window: the running timecode
// and the scene counter. Over the desk photo it is clear, like the header; from the
// title card on it has the page colour, so the page scrolls between two bars, as a film
// between its letterbox. The scene sets what it shows while it plays (HeroScene), the
// section in the middle of the screen sets it afterwards (App.vue).
// The timecode runs only while the bar is seen: not while it steps aside for the zoom,
// and not under an open case.
import { ref, onMounted, onBeforeUnmount, watchEffect } from 'vue'
import CreditsBar from './CreditsBar.vue'
import { ui, reducedMotion } from '../state.js'
import { route } from '../lib/case-route.js'
import { runTimecode } from '../lib/timecode.js'

const bar = ref(null)
let clock = null
let stopWatch = null

onMounted(() => {
  if (reducedMotion) return
  clock = runTimecode(bar.value.tc)
  stopWatch = watchEffect(() => clock(ui.barOpacity > 0 && !route.slug))
})
onBeforeUnmount(() => {
  stopWatch?.()
  clock?.(false)
})
</script>

<template>
  <div
    class="scene-bar"
    :class="{ 'is-solid': ui.barSolid }"
    :style="{ opacity: ui.barOpacity, visibility: ui.barOpacity > 0 ? 'visible' : 'hidden' }"
  >
    <CreditsBar ref="bar" :scene="ui.scene" :cue="ui.sceneCue" />
  </div>
</template>

<style scoped>
.scene-bar {
  position: fixed;
  inset: auto 0 0;
  z-index: 40;
  /* the bar inside is laid out in cqi, as in the copies of the first screen */
  container-type: inline-size;
  color: var(--on-photo);
  pointer-events: none;
  transition: background-color 0.4s ease;
}

.scene-bar.is-solid {
  background-color: var(--paper);
  color: var(--ink);
}
</style>
