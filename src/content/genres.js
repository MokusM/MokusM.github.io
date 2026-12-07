// What I do, by kind of work: scene 05, «Жанри» (GenresSection). The order is here; the
// texts are in uk/genres.js and en/genres.js under the same key.
//
//   key — the same word as `genre` of a case (content/cases.js): a genre that has cases
//         shows how many and links to the list
import { genres as TEXT } from './text.js'

export const GENRE_KEYS = ['promo', 'spa', 'canvas']

export const GENRES = GENRE_KEYS.map((key) => ({ key, ...TEXT.GENRES[key] }))
