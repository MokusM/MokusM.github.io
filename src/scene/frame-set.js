// Which set of the desk frames (public/frames/<set>/) a screen loads: the smallest that
// stays sharp at the closest camera position. HeroScene picks it, and so does a script in
// the head of the page (vite.config.js), which preloads K1 before the app has started:
// both call frameSet() with the same numbers, so they ask for the same file.
import { FRAME, LAPTOP } from './geometry.js'

const LAPTOP_TOP = Math.hypot(LAPTOP[1][0] - LAPTOP[0][0], LAPTOP[1][1] - LAPTOP[0][1])

// How wide (frame px) the closest shots are (SHOTS in HeroScene): a landscape screen leans
// in on the code, a portrait one frames the laptop, then the hand with the phone.
export const SHOT_W = { code: LAPTOP_TOP / 0.58, laptop: LAPTOP_TOP / 0.96, phone: 920 }

// frame px per viewport px at the closest shot: ≈ 2.2 landscape, ≈ 3.6 portrait
export const ZOOM = {
  wide: FRAME.w / SHOT_W.code,
  tall: FRAME.w / Math.min(SHOT_W.laptop, SHOT_W.phone),
}

// A phone gets a lighter set than its pixels ask for. Its density counts up to 2 (a third
// pixel per point is not seen at arm's length), and the frame may fall 1.7 times short at the
// closest shot: that shot is mostly the laptop's screen, which the live page covers, and the
// film grain over the photo hides the rest. So a 375–430 px phone takes 1920 instead of
// 2736, about 0.5 MB less; with Data Saver on, any screen counts as density 1 and takes the
// smallest set that passes. Self-contained (no outer names): vite.config.js writes its
// source into the page.
export function frameSet(w, h, dpr, saveData, zoom) {
  const phone = Math.min(w, h) < 600
  const density = saveData ? 1 : phone ? Math.min(dpr, 2) : dpr
  const slack = phone || saveData ? 1.7 : 1
  const need = (w * (w < h ? zoom.tall : zoom.wide) * density) / slack
  return need <= 960 ? 960 : need <= 1920 ? 1920 : 2736
}
