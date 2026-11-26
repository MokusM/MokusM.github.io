// The film's running timecode, 24 frames a second. One clock for every place that
// shows it; the still copies of the page (on the laptop, the phone, in Figma) stand
// at STILL_TIMECODE, and the clock starts from there.
import { ref } from 'vue'

const FPS = 24
const START = 41 * FPS + 12 // 00:00:41:12

const pad = (n) => String(n).padStart(2, '0')

function format(frame) {
  const s = Math.floor(frame / FPS)
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(frame % FPS)}`
}

export const STILL_TIMECODE = format(START)
export const timecode = ref(STILL_TIMECODE)

let users = 0
let raf = 0

export function startTimecode() {
  if (users++) return
  const start = performance.now() - START * (1000 / FPS)
  let last = -1
  const tick = (now) => {
    const frame = Math.floor(((now - start) / 1000) * FPS)
    if (frame !== last) {
      last = frame
      timecode.value = format(frame)
    }
    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
}

export function stopTimecode() {
  if (users === 0 || --users) return
  cancelAnimationFrame(raf)
}
