// v-credit: a line of the closing credits. As the page scrolls the line rolls through
// the frame like credits at the end of a film: it comes up out of the bottom bar
// fading in, runs a little faster than the page, and fades out towards the top bar.
// The directive only writes two custom properties on the line, --credit (0…1, how much
// of it shows) and --credit-y (its extra travel); the look is in CSS ([data-credit]).
// The calm version leaves the lines alone.
import { reducedMotion } from '../state.js'

const ROLL = 46 // px a line travels more than the page while it crosses the frame
const FADE_IN = 0.3 // share of the frame, from the bottom, over which a line comes in
const FADE_OUT = 0.2 // and from the top, over which it goes

const lines = new Set()
let frame = 0

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const smooth = (x) => {
  const t = clamp(x, 0, 1)
  return t * t * (3 - 2 * t)
}

function update() {
  frame = 0
  const vh = window.innerHeight
  // the frame between the two letterbox bars
  const top = vh * 0.1
  const bottom = vh * 0.92
  for (const el of lines) {
    const r = el.getBoundingClientRect()
    if (!r.height) continue
    // where the line would be without its own travel: 0 at the top bar, 1 at the bottom
    const centre = r.top + r.height / 2 - (el._creditY || 0)
    const t = (centre - top) / (bottom - top)
    const y = (clamp(t, -0.3, 1.3) - 0.5) * ROLL
    el._creditY = y
    el.style.setProperty('--credit', Math.min(smooth(t / FADE_OUT), smooth((1 - t) / FADE_IN)).toFixed(3))
    el.style.setProperty('--credit-y', `${y.toFixed(1)}px`)
  }
}

function request() {
  if (!frame) frame = requestAnimationFrame(update)
}

export const vCredit = {
  mounted(el) {
    if (reducedMotion) return
    if (!lines.size) {
      window.addEventListener('scroll', request, { passive: true })
      window.addEventListener('resize', request)
    }
    lines.add(el)
    el.dataset.credit = ''
    request()
  },
  unmounted(el) {
    if (!lines.delete(el) || lines.size) return
    window.removeEventListener('scroll', request)
    window.removeEventListener('resize', request)
    cancelAnimationFrame(frame)
    frame = 0
  },
}
