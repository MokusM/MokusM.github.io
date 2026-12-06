// ESLint (flat config): the recommended rules for JavaScript and Vue 3, with the style rules
// left to Prettier (.prettierrc.json). Scripts in scripts/ and the configs run in Node, the
// app in the browser.
import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import prettier from 'eslint-config-prettier'
import globals from 'globals'

export default [
  { ignores: ['dist/', 'public/', 'frames/', 'node_modules/'] },
  js.configs.recommended,
  ...vue.configs['flat/recommended'],
  prettier,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
    },
    rules: {
      // the components are named by their files (HeroScene, SiteNav…), one word or not
      'vue/multi-word-component-names': 'off',
      // the texts carry their own markup (non-breaking spaces, <br>), written by hand
      'vue/no-v-html': 'off',
      // an empty catch on purpose: a missing optional thing (a video, a decode) is not an error
      'no-empty': ['error', { allowEmptyCatch: true }],
    },
  },
  {
    files: ['scripts/**/*.mjs', 'vite.config.js', 'eslint.config.js'],
    languageOptions: { globals: globals.node },
  },
]
