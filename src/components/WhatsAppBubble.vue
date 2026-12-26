<script setup lang="ts">
import { t } from '../lib/prefs'
import { whatsappUrl } from '../lib/whatsapp'
import BrandIcon from './BrandIcon.vue'
</script>

<template>
  <a
    :href="whatsappUrl"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="t.whatsappLabel"
    :title="t.whatsappLabel"
    class="bubble fixed bottom-5 end-5 z-40 flex h-15 w-15 items-center justify-center rounded-full bg-[#1fa855] text-white sm:bottom-7 sm:end-7"
  >
    <span class="ping absolute inset-0 rounded-full bg-[#1fa855]" aria-hidden="true" />
    <BrandIcon platform="whatsapp" class="relative h-8 w-8" />
  </a>
</template>

<style scoped>
.bubble {
  box-shadow:
    0 10px 24px -6px rgb(18 110 55 / 0.6),
    0 2px 6px rgb(0 0 0 / 0.2);
  transition: transform 0.2s ease, background-color 0.2s ease;
  /* keep clear of the home indicator on phones */
  margin-bottom: env(safe-area-inset-bottom);
}
.bubble:active {
  transform: scale(0.94);
}
@media (hover: hover) {
  .bubble:hover {
    transform: scale(1.08);
    background: #17964a;
  }
}
.ping {
  animation: wa-ping 2.6s ease-out infinite;
}
</style>
