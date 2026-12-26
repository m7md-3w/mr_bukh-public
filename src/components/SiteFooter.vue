<script setup lang="ts">
import logo from '../assets/brand/mister-bukhari-logo.png'
import { socials } from '../lib/data'
import { t } from '../lib/prefs'
import { sections } from '../lib/sections'
import AppIcon from './AppIcon.vue'
import BrandIcon from './BrandIcon.vue'

const year = new Date().getFullYear()
</script>

<template>
  <!-- The footer stays dark in both themes. -->
  <footer class="border-t border-line bg-[#1c120d] text-[#f7ecdd]">
    <div class="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <a href="#home" class="inline-block rounded-2xl bg-[#fff7ea] p-3" :aria-label="`${t.brandFirst} ${t.brandSecond}`">
          <img :src="logo" alt="" width="1600" height="399" loading="lazy" class="h-auto w-56" />
        </a>
        <p class="mt-5 max-w-xs text-[#d6c2ae]">{{ t.footerTagline }}</p>
      </div>

      <nav :aria-label="t.footerExplore">
        <h2 class="text-lg text-[#ff9a3d]">{{ t.footerExplore }}</h2>
        <ul class="mt-3">
          <li v-for="s in sections" :key="s.id">
            <a :href="`#${s.id}`" class="footer-link inline-flex min-h-11 items-center font-medium text-[#f7ecdd]">
              {{ t[s.label] }}
            </a>
          </li>
        </ul>
      </nav>

      <div v-if="socials.length">
        <h2 class="text-lg text-[#ff9a3d]">{{ t.footerFollow }}</h2>
        <ul class="mt-4 flex flex-wrap gap-3">
          <li v-for="social in socials" :key="social.platform + social.url">
            <a
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="social.label"
              :title="social.label"
              class="social flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#f7ecdd]"
            >
              <BrandIcon :platform="social.platform" class="h-5 w-5" />
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="container-page flex flex-col items-center justify-between gap-3 py-5 text-sm text-[#d6c2ae] sm:flex-row">
        <p>
          <span dir="ltr">© {{ year }}</span> {{ t.brandFirst }} {{ t.brandSecond }}. {{ t.rights }}
        </p>
        <a href="#home" class="footer-link inline-flex min-h-11 items-center gap-1.5 font-medium text-[#f7ecdd]">
          {{ t.backToTop }}
          <AppIcon name="arrow-up" class="h-4 w-4" />
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-link,
.social {
  transition:
    color 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease;
}
@media (hover: hover) {
  .footer-link:hover {
    color: #ff9a3d;
  }
  .social:hover {
    background: #fc7f03;
    border-color: #fc7f03;
    color: #1d120c;
    transform: translateY(-2px);
  }
}
</style>
