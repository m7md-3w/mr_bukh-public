<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import HeroSection from './components/HeroSection.vue'
import LocationsSection from './components/LocationsSection.vue'
import MenuSection from './components/MenuSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteNav from './components/SiteNav.vue'
import StorySection from './components/StorySection.vue'
import WhatsAppBubble from './components/WhatsAppBubble.vue'
import { t } from './lib/prefs'
import { activeSection, sections } from './lib/sections'

// Highlight the nav link of whichever section crosses the middle of the screen.
let spy: IntersectionObserver | undefined
onMounted(() => {
  spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) activeSection.value = entry.target.id
    },
    { rootMargin: '-45% 0px -55% 0px' },
  )
  for (const s of sections) {
    const el = document.getElementById(s.id)
    if (el) spy.observe(el)
  }
})
onBeforeUnmount(() => spy?.disconnect())
</script>

<template>
  <a
    href="#main"
    class="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:font-semibold focus:text-on-brand"
  >
    {{ t.skip }}
  </a>
  <SiteNav />
  <main id="main">
    <HeroSection />
    <MenuSection />
    <StorySection />
    <LocationsSection />
  </main>
  <SiteFooter />
  <WhatsAppBubble />
</template>
