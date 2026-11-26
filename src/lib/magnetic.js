// v-magnetic: a button leans towards the pointer while it is over it, and springs back
// when the pointer leaves. Only with a mouse, and not in the calm version.
// v-magnetic="false" turns it off (the copies of the page on the screens).
import gsap from 'gsap'
import { reducedMotion } from '../state.js'

const PULL = { x: 0.28, y: 0.42 } // how far it follows, as a share of the distance

const canHover = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

export const vMagnetic = {
  mounted(el, { value = true }) {
    if (!value || reducedMotion || !canHover()) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      // the box as it would be at rest: without the offset it already has
      const cx = r.left + r.width / 2 - gsap.getProperty(el, 'x')
      const cy = r.top + r.height / 2 - gsap.getProperty(el, 'y')
      gsap.to(el, {
        x: (e.clientX - cx) * PULL.x,
        y: (e.clientY - cy) * PULL.y,
        duration: 0.45,
        ease: 'power3.out',
        overwrite: true,
      })
    }
    const leave = () => gsap.to(el, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.45)', overwrite: true })
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    el._magnetic = { move, leave }
  },
  unmounted(el) {
    if (!el._magnetic) return
    el.removeEventListener('pointermove', el._magnetic.move)
    el.removeEventListener('pointerleave', el._magnetic.leave)
    gsap.killTweensOf(el)
  },
}
