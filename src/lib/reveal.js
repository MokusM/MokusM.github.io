// v-reveal: the element comes in once, when it scrolls into view — set like film titles
// coming up. The directive only marks the element (data-rv, then data-rv-in: attributes,
// because Vue rewrites `class` whenever a class binding changes); what moves and
// how is in base.css: children with `rv-rise` (a line rising from under its own edge),
// `rv-up` (fading up), `rv-wipe` (drawn from the left), each delayed by its `--i`.
// The calm version gets no marks at all, so everything is simply there.
// Never hide the marked element itself with clip-path: the observer measures it after
// its own clip, so it would never count as in view. Clip a child.
//
// v-reveal="0.4" waits until that share of the element is in view (default: its first
// 5%) — for a large thing whose own opening should be seen, like a cutaway still. Keep
// it well under 1 for anything that may be taller than the window.
// When the element comes in it also fires a `reveal` event, for a part that has to be
// started from script (@reveal="…").
import { reducedMotion } from '../state.js'

const observers = new Map() // one per threshold

function onSeen(entries, io) {
  for (const e of entries) {
    if (!e.isIntersecting) continue
    e.target.dataset.rvIn = ''
    io.unobserve(e.target)
    e.target.dispatchEvent(new CustomEvent('reveal'))
  }
}

function observerFor(threshold) {
  if (!observers.has(threshold)) {
    // a little above the bottom edge (and above the fixed bottom bar), so the move is seen
    observers.set(threshold, new IntersectionObserver(onSeen, { rootMargin: '0px 0px -14% 0px', threshold }))
  }
  return observers.get(threshold)
}

export const vReveal = {
  mounted(el, { value }) {
    if (reducedMotion || typeof IntersectionObserver === 'undefined') return
    el.dataset.rv = ''
    el._reveal = observerFor(typeof value === 'number' ? value : 0.05)
    el._reveal.observe(el)
  },
  unmounted(el) {
    el._reveal?.unobserve(el)
  },
}
