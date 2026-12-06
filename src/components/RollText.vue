<script setup>
// A label that rolls like film credits under the pointer: every letter moves up out of
// the line and the same letter follows it in from below, one after another. Put it
// inside a link or a button; the roll runs on their :hover and :focus-visible.
// `split: false` gives plain text of exactly the same width (kerning is off in both),
// for the copies of the page on the laptop and the phone, which nobody can point at.
import { computed } from 'vue'

const props = defineProps({
  text: { type: String, required: true },
  split: { type: Boolean, default: true },
})

const chars = computed(() => [...props.text])
</script>

<template>
  <span class="roll" :class="{ 'roll--split': split }">
    <template v-if="split">
      <span class="roll__sr">{{ text }}</span>
      <span aria-hidden="true">
        <span v-for="(c, i) in chars" :key="i" class="roll__c" :data-c="c" :style="{ '--i': i }">{{
          c === ' ' ? '\u00a0' : c
        }}</span>
      </span>
    </template>
    <template v-else>{{ text }}</template>
  </span>
</template>

<style scoped>
.roll {
  font-kerning: none;
  white-space: nowrap;
}

/* The window the letters roll through: the line itself and a little above and below.
   clip-path, not overflow, so the label keeps its baseline and its place in the layout. */
.roll--split {
  position: relative;
  display: inline-block;
  clip-path: inset(-0.4em -0.3em);
}

/* the text for screen readers; the letters are decoration */
.roll__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

/* each letter carries its double 1.8em below, out of the window */
.roll__c {
  position: relative;
  display: inline-block;
  transition: transform 0.6s cubic-bezier(0.3, 0.85, 0.2, 1);
  transition-delay: calc(var(--i) * 14ms);
}

.roll__c::after {
  content: attr(data-c);
  position: absolute;
  left: 0;
  top: 0;
  transform: translateY(1.8em);
}

a:hover .roll__c,
a:focus-visible .roll__c,
button:hover .roll__c,
button:focus-visible .roll__c {
  transform: translateY(-1.8em);
}
</style>
