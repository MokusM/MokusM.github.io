// Helpers for the pictures of a case, shared by both languages: the file is the same, only
// its alt text differs. Media live in public/cases/<slug>/.

export const DESKTOP = '16 / 10'
export const WIDE = '16 / 9'
export const PHONE = '390 / 844'

export function media(slug, name, alt, ratio = DESKTOP) {
  return { src: `cases/${slug}/${name}.webp`, alt, ratio }
}

// a row of three phone shots: mobile-1…3.webp
export function phones(slug, alts) {
  return { kind: 'media', items: alts.map((alt, i) => media(slug, `mobile-${i + 1}`, alt, PHONE)) }
}
