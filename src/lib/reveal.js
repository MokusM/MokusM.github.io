// v-reveal: the element comes in once, when it scrolls into view — set like film titles
// coming up. The directive only marks the element (data-rv, then data-rv-in: attributes,
// because Vue rewrites `class` whenever a class binding changes); what moves and
// how is in base.css: children with `rv-rise` (a line rising from under its own edge),
// `rv-up` (fading up), `rv-wipe` (drawn from the left), each delayed by its `--i`.
// The calm version gets no marks at all, so everything is simply there.
import { reducedMotion } from '../state.js'

let io = null

function onSeen(entries) {
  for (const e of entries) {
    if (!e.isIntersecting) continue
    e.target.dataset.rvIn = ''
    io.unobserve(e.target)
  }
}

export const vReveal = {
  mounted(el) {
    if (reducedMotion || typeof IntersectionObserver === 'undefined') return
    el.dataset.rv = ''
    // a little above the bottom edge (and above the fixed bottom bar), so the move is seen
    io ||= new IntersectionObserver(onSeen, { rootMargin: '0px 0px -14% 0px', threshold: 0.05 })
    io.observe(el)
  },
  unmounted(el) {
    io?.unobserve(el)
  },
}
