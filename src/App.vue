<script setup>
import { onMounted, onBeforeUnmount, watch, watchEffect } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroScene from './components/HeroScene.vue'
import SiteHero from './components/SiteHero.vue'
import GenresSection from './components/GenresSection.vue'
import CasesSection from './components/CasesSection.vue'
import { SCENES } from './content/scenes.js'
import ContactSection from './components/ContactSection.vue'
import CasePage from './components/CasePage.vue'
import SceneCut from './components/SceneCut.vue'
import SceneBar from './components/SceneBar.vue'
import { ui, reducedMotion } from './state.js'
import { route } from './lib/case-route.js'
import { t } from './content/ui.js'

// Calm version: no pinning or zoom — a still of the desk, then the page.
const reduced = reducedMotion

// The header takes the tone of the section under it: data-tone="dark" means ink text
// on the page colour, "light" — the other way round. The scroll scene has no data-tone
// and sets the tone itself while it plays; its finished page (.scene__final) has one.
function syncTone() {
  const hit = document
    .elementsFromPoint(window.innerWidth / 2, 32)
    .map((el) => el.closest('[data-tone]'))
    .find(Boolean)
  if (hit) ui.headerTone = hit.dataset.tone
  // over the photo (data-clear) the header stays transparent
  ui.headerSolid = Boolean(hit) && !hit.hasAttribute('data-clear')

  // The bottom bar counts the scenes (SceneBar): the section in the middle of the screen
  // names its number in data-scene, and there the bar has the page colour. While the
  // scroll scene plays it has none there and runs the bar itself, counting its own
  // chapters (HeroScene); its finished page is scene 4.
  const mid = document
    .elementsFromPoint(window.innerWidth / 2, window.innerHeight / 2)
    .map((el) => el.closest('[data-scene]'))
    .find(Boolean)
  if (mid) {
    ui.scene = Number(mid.dataset.scene)
    ui.sceneCue = false
    ui.barSolid = true
    ui.barOpacity = 1
  }
}

// the page behind an open case does not scroll (base.css)
watchEffect(() => document.documentElement.classList.toggle('case-open', Boolean(route.slug)))

// Checked in the next frame, after GSAP has updated the scene for this scroll, and again
// whenever the scene's finished page appears or goes (ui.toneTick): the scene is
// scrubbed, so it can settle after the last scroll event.
let toneFrame = 0
function onScroll() {
  if (!toneFrame) toneFrame = requestAnimationFrame(() => {
    toneFrame = 0
    syncTone()
  })
}
watch(() => ui.toneTick, onScroll)

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  syncTone()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(toneFrame)
})
</script>

<template>
  <!-- an open case page is a dialog over the site: the site behind is inert -->
  <SiteHeader :inert="route.slug ? true : null" />
  <main id="top" :inert="route.slug ? true : null">
    <!-- the calm version has no prologue: its still is the hand with the phone, scene 4,
         like the page under it -->
    <HeroScene
      :reduced="reduced"
      :data-tone="reduced ? 'light' : null"
      :data-clear="reduced ? '' : null"
      :data-scene="reduced ? SCENES.live : null"
    />
    <section v-if="reduced" class="static-hero" data-tone="dark" :data-scene="SCENES.live">
      <SiteHero :with-nav="false" live />
    </section>
    <GenresSection />
    <CasesSection />
    <!-- a cutaway back to the desk: the sketch every case began with -->
    <SceneCut
      data-tone="dark"
      :data-scene="SCENES.cases"
      frame="k2"
      focus="40% 70%"
      :zoom="1.45"
      :zoom-tall="1.15"
      :label="t.cut.label"
      :line="t.cut.line"
    />
    <ContactSection />
  </main>
  <SceneBar />
  <CasePage />
</template>

<style scoped>
.static-hero {
  height: 100vh;
  height: 100svh;
}
</style>
