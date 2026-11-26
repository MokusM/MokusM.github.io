<script setup>
import { onMounted, onBeforeUnmount, watch, watchEffect } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroScene from './components/HeroScene.vue'
import SiteHero from './components/SiteHero.vue'
import CasesSection from './components/CasesSection.vue'
import ContactSection from './components/ContactSection.vue'
import CasePage from './components/CasePage.vue'
import { ui, reducedMotion } from './state.js'
import { route } from './lib/case-route.js'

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
    <HeroScene
      :reduced="reduced"
      :data-tone="reduced ? 'light' : null"
      :data-clear="reduced ? '' : null"
    />
    <section v-if="reduced" class="static-hero" data-tone="dark">
      <SiteHero :with-nav="false" live />
    </section>
    <CasesSection />
    <ContactSection />
  </main>
  <CasePage />
</template>

<style scoped>
.static-hero {
  height: 100vh;
  height: 100svh;
}
</style>
