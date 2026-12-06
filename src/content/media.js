// Helpers for the pictures of a case, shared by both languages. Media live in
// public/cases/<slug>/; usually the file is the same and only its alt text differs. A shot
// of a site whose words are in the frame (its buttons, its headings) has an English copy
// under the same name in public/cases/<slug>/en/, and en/cases.js asks for the folder
// '<slug>/en': media('plus/en', 'step-2', …). scripts/check-languages.mjs allows only that
// difference and checks that every file is there.

export const DESKTOP = '16 / 10'
export const WIDE = '16 / 9'
export const PHONE = '390 / 844'

export function media(folder, name, alt, ratio = DESKTOP) {
  return { src: `cases/${folder}/${name}.webp`, alt, ratio }
}

// a row of three phone shots: mobile-1…3.webp
export function phones(folder, alts) {
  return { kind: 'media', items: alts.map((alt, i) => media(folder, `mobile-${i + 1}`, alt, PHONE)) }
}
