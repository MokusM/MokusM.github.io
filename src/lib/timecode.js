// The film's running timecode, 24 frames a second. The still copies of the page (on the
// laptop, the phone, in Figma) stand at STILL_TIMECODE, and the clock starts from there.
const FPS = 24
const START = 41 * FPS + 12 // 00:00:41:12

const pad = (n) => String(n).padStart(2, '0')

function format(frame) {
  const s = Math.floor(frame / FPS)
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(frame % FPS)}`
}

export const STILL_TIMECODE = format(START)

// Runs the clock in `el`, writing its text directly: through Vue it would re-render the bar
// 24 times a second. Returns a switch: off, the clock stands; on again, it shows the time
// that has run meanwhile, as if it never stopped. A hidden tab stops it by itself (no frames).
export function runTimecode(el) {
  const start = performance.now() - START * (1000 / FPS)
  let last = -1
  let raf = 0
  const tick = (now) => {
    const frame = Math.floor(((now - start) / 1000) * FPS)
    if (frame !== last) {
      last = frame
      el.textContent = format(frame)
    }
    raf = requestAnimationFrame(tick)
  }
  return (on) => {
    if (on && !raf) raf = requestAnimationFrame(tick)
    else if (!on && raf) {
      cancelAnimationFrame(raf)
      raf = 0
    }
  }
}
