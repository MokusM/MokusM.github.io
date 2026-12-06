# Портфоліо Миколи Мойсеєва

Сайт: [mokusm.github.io](https://mokusm.github.io/) · English: [mokusm.github.io/en/](https://mokusm.github.io/en/)

Перший екран — пролог «від ескізу до телефону»: один кадр робочого столу, прокрутка веде етапи (ескіз → макет → код → телефон), а наприкінці камера наїжджає на екран, і живий HTML на ньому стає сторінкою, з якої продовжується сайт.

## Як це влаштовано

- **Кадри під прокрутку.** Сцена закріплена через GSAP ScrollTrigger; прогрес прокрутки вибирає кадр і пропорції переходів (`src/components/HeroScene.vue`, `src/components/VideoScrub.vue`). Кадри у WebP трьох розмірів (`public/frames/960`, `1920`, `2736`), браузер бере потрібний за шириною вікна.
- **Живий HTML на екрані у фото.** Екрани ноутбука й телефона — справжні Vue-компоненти (`src/components/screens`), накладені на чотири кути скла матрицею `matrix3d` (`src/lib/homography.js`, кути — у `src/scene/geometry.js`).
- **Кейси** відкриваються за адресою `#/cases/<slug>` (`src/lib/case-route.js`, `src/components/CasePage.vue`); тексти — у `src/content/uk` і `src/content/en`.
- **Дві мови.** Корінь — українська, `/en/` — англійська; `npm run check` перевіряє, що в обох мовах однакові ключі.
- **Спокійна версія** для `prefers-reduced-motion` (або `?calm`): статичний кадр замість прологу.

## Запуск

```sh
npm ci
npm run dev      # локальний сервер
npm run build    # перевірка мов і збірка в dist/
npm run resume   # PDF резюме з resume/*.html
npm run lint     # ESLint (eslint.config.js); стиль коду — Prettier, npm run format
npm run fonts    # шрифти з @fontsource у public/fonts
```

Публікація — GitHub Actions на кожен push у `main` (`.github/workflows`).

## Стек

Vue 3, Vite, GSAP + ScrollTrigger, звичайний CSS. Кадри сцени згенеровано в Higgsfield і доведено вручну.

---

## English

The portfolio of Mykola Moiseiev, front-end developer. The first screen is a scroll-driven prologue, "from sketch to phone": one desk shot, the scroll walks through the stages (sketch → design → code → phone), and at the end the camera pushes into the screen, where live HTML becomes the page the site continues from.

- Frames are scrubbed by scroll with GSAP ScrollTrigger (`src/components/HeroScene.vue`).
- The laptop and phone screens are real Vue components pinned to the four corners of the glass with a `matrix3d` homography (`src/lib/homography.js`).
- Case studies live at `#/cases/<slug>`; texts are in `src/content/uk` and `src/content/en`.
- `npm ci`, then `npm run dev` or `npm run build`. Deployed to GitHub Pages by Actions on push to `main`.
