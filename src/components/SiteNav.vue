<script setup>
// One nav for the fixed header and for every copy of the page on the screens,
// so at the end of the zoom they land on exactly the same pixels.
import LogoMark from './LogoMark.vue'
import RollText from './RollText.vue'
import { t } from '../content/ui.js'
import { OTHER } from '../content/lang.js'

defineProps({
  // the fixed header, the one that can be pointed at: its labels roll under the pointer.
  // The copies on the screens are plain text of the same width.
  interactive: { type: Boolean, default: false },
})

// The other language at the same place: the section or the case in the hash goes along.
function switchLanguage(e) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
  e.preventDefault()
  window.location.href = OTHER.path + window.location.hash
}
</script>

<template>
  <nav class="site-nav">
    <a class="site-nav__logo" href="#top" :aria-label="t.nav.home">
      <LogoMark class="site-nav__mark" />
      <span class="site-nav__word">MOISEIEV</span>
    </a>
    <ul class="site-nav__links">
      <li class="site-nav__section">
        <a href="#cases"><RollText :text="t.nav.cases" :split="interactive" /></a>
      </li>
      <li class="site-nav__section">
        <a href="#skills"><RollText :text="t.nav.skills" :split="interactive" /></a>
      </li>
      <li class="site-nav__section">
        <a href="#contact"><RollText :text="t.nav.contact" :split="interactive" /></a>
      </li>
      <li>
        <a
          class="site-nav__lang"
          :href="OTHER.path"
          :hreflang="OTHER.code"
          :lang="OTHER.code"
          :aria-label="OTHER.name"
          @click="switchLanguage"
        >
          <RollText :text="OTHER.label" :split="interactive" />
        </a>
      </li>
      <li>
        <a class="site-nav__cta line-link" href="#contact"><RollText :text="t.nav.write" :split="interactive" /></a>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
/* Set as film credits, in the middle of the top letterbox bar (--bar, base.css): the
   padding centres the logo line, max(13px, 0.95cqi) high, in the bar. */
.site-nav {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: calc((var(--bar) - 1.05 * max(13px, 0.95cqi)) / 2) max(16px, 4cqi) 0;
  font: 400 max(11px, 0.78cqi) / 1 var(--credits);
  letter-spacing: 0.3em;
  text-transform: uppercase;
}

a {
  text-decoration: none;
}

.site-nav__logo {
  display: flex;
  align-items: center;
  gap: 0.45em;
  font: 400 max(13px, 0.95cqi) / 1 var(--credits);
}

.site-nav__mark {
  width: auto;
  height: 1.05em;
}

/* wordmark in capitals, tracked wide like a film title */
.site-nav__word {
  letter-spacing: 0.4em;
}

.site-nav__links {
  display: flex;
  gap: 2.6cqi;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* the other language: a quieter credit than the sections */
.site-nav__lang {
  position: relative;
  opacity: 0.7;
  transition: opacity 0.3s ease;
}

/* two letters are a small target for a finger: an invisible box around them makes it at
   least 32 × 32 px (WCAG 2.5.8 asks for 24), within the gaps to the neighbours */
.site-nav__lang::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: max(100%, 32px);
  height: max(100%, 32px);
  transform: translate(-50%, -50%);
}

.site-nav__lang:hover,
.site-nav__lang:focus-visible {
  opacity: 1;
}

/* the underline is a background line (.line-link, base.css), redrawn under the pointer;
   the extra pixel keeps the box as tall as it was with a border */
.site-nav__cta {
  padding-bottom: calc(0.35em + 1px);
}

/* on the phone: the language and the call to write */
@container (max-width: 720px) {
  .site-nav__links {
    gap: 6cqi;
  }

  .site-nav__section {
    display: none;
  }
}

/* a phone on its side is wide enough for the sections, but so short that the laptop's
   lock-screen clock sits right under them; there it keeps the phone's two links too.
   A media query, not the container: the copies on the screens must match the header. */
@media (orientation: landscape) and (max-height: 500px) {
  .site-nav__section {
    display: none;
  }
}
</style>
