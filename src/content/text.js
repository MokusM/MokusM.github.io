// The texts of the page's language (lang.js), and only them: the Ukrainian page does not
// download the English texts, nor the other way round. Each language is a chunk of its
// own, preloaded by its HTML page (vite.config.js). The await at the top level means the
// files that read the texts (cases.js, profile.js, genres.js, ui.js) start with them in place.
import { LANG } from './lang.js'

const LOAD = {
  uk: () => import('./uk/index.js'),
  en: () => import('./en/index.js'),
}

export const { cases, profile, genres, ui } = await LOAD[LANG]()
