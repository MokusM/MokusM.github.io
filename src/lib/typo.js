// Ties short words to the next one with a no-break space, so a line never ends on «з»,
// «й», «на» or a bare number — in English on «a», «to» or «I». It does for texts from the
// content files what the hand-written &nbsp; do in the labels (content/*/ui.js).
const NBSP = ' '
// a word of one or two letters after a space, a bracket or an opening quote
const SHORT = /(^|[\s(«])([A-Za-zА-Яа-яІіЇїЄєҐґ]{1,2}) (?=\S)/g
// a number and the word it counts («60 проєктів», «60 projects»), a name and its version («Vue 3»)
const NUMBER = /(\d) (?=[A-Za-zА-Яа-яІіЇїЄєҐґ])/g
const VERSION = /([A-Za-z]) (?=\d)/g
const DASH = / (?=[—–])/g

export function tie(text) {
  return (
    text
      // twice: of two short words in a row one pass ties only the first
      .replace(SHORT, `$1$2${NBSP}`)
      .replace(SHORT, `$1$2${NBSP}`)
      .replace(NUMBER, `$1${NBSP}`)
      .replace(VERSION, `$1${NBSP}`)
      .replace(DASH, NBSP)
  )
}
