import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { frameSet, ZOOM } from './src/scene/frame-set.js'

const BASE = '/'
const page = (path) => fileURLToPath(new URL(path, import.meta.url))

// The resume is plain HTML outside the app, the same files the PDFs are printed from
// (scripts/build-resume.mjs): served at /cv/ and /en/cv/ by the dev server and copied
// there by the build.
const RESUME = {
  'cv/index.html': './resume/index.html',
  'cv/resume.css': './resume/resume.css',
  'en/cv/index.html': './resume/en.html',
  'en/cv/resume.css': './resume/resume.css',
}
const TYPES = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8' }

const resumePages = () => ({
  name: 'resume-pages',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const path = req.url.split('?')[0].slice(1).replace(/\/$/, '/index.html')
      if (!RESUME[path]) return next()
      res.setHeader('Content-Type', TYPES[path.split('.').pop()])
      res.end(readFileSync(page(RESUME[path])))
    })
  },
  generateBundle() {
    for (const [fileName, source] of Object.entries(RESUME)) {
      this.emitFile({ type: 'asset', fileName, source: readFileSync(page(source)) })
    }
  },
})

// K1, the first screen's photo, is the largest thing on it, but the app asks for it only once
// it has started. A script in the head picks the same set of frames as HeroScene (the same
// function, scene/frame-set.js) and preloads K1 at high priority right away. It goes after
// the viewport line, before the stylesheets, so it does not wait for them.
const preloadK1 = () => ({
  name: 'preload-k1',
  transformIndexHtml(html) {
    const pick = String(frameSet).replace(/\n/g, '\n        ')
    const script = `<script>
      (() => {
        const pick = ${pick}
        const c = navigator.connection
        const set = pick(innerWidth, innerHeight, devicePixelRatio || 1, c && c.saveData, ${JSON.stringify(ZOOM)})
        const link = document.createElement('link')
        link.rel = 'preload'
        link.as = 'image'
        link.href = '${BASE}frames/' + set + '/k1.webp'
        link.setAttribute('fetchpriority', 'high')
        document.head.append(link)
      })()
    </script>`
    return html.replace(/(<meta name="viewport"[^>]*>)/, `$1\n    ${script}`)
  },
})

// Vite 4 on purpose: the last major that still runs on Node 16; the same config builds on
// newer Node too (GitHub Actions uses Node 22). Vite 7 and 8 need Node 20.19 or newer.
// Two pages of the same app: index.html is Ukrainian, en/index.html English; each sets its
// own <html lang>, which picks the texts (src/content/lang.js). The base is the site root,
// not './': the English page lives one folder down, and the pictures, frames and the PDF
// are addressed from the root on both pages.
export default defineConfig({
  plugins: [vue(), resumePages(), preloadK1()],
  base: BASE,
  server: { port: 5173, strictPort: true },
  build: {
    rollupOptions: {
      input: {
        main: page('./index.html'),
        en: page('./en/index.html'),
      },
    },
  },
})
