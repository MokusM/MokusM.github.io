import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'

const page = (path) => fileURLToPath(new URL(path, import.meta.url))

// Vite 4 so the project runs on Node 16 as well as on Node 24.
// Two pages of the same app: index.html is Ukrainian, en/index.html English; each sets its
// own <html lang>, which picks the texts (src/content/lang.js). The base is the site root,
// not './': the English page lives one folder down, and the pictures, frames and the PDF
// are addressed from the root on both pages.
export default defineConfig({
  plugins: [vue()],
  base: '/',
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
