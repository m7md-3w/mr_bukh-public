<script setup lang="ts">
import icon from '../assets/brand/mister-bukhari-icon.png'
import { branches, menu, photo } from '../lib/data'
import { t } from '../lib/prefs'
import AppIcon from './AppIcon.vue'
import PhotoSlot from './PhotoSlot.vue'
</script>

<template>
  <section id="home" class="relative overflow-hidden" aria-labelledby="hero-title">
    <div class="dots pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
    <div
      class="pointer-events-none absolute -top-40 start-[-10rem] h-[32rem] w-[32rem] rounded-full blur-3xl"
      style="background: var(--glow)"
      aria-hidden="true"
    />

    <div class="container-page relative grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24 lg:pt-20">
      <div>
        <p
          v-reveal
          class="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-brand-ink shadow-card"
        >
          <AppIcon name="flame" class="h-4 w-4" />
          {{ t.heroEyebrow }}
        </p>

        <h1
          id="hero-title"
          v-reveal="80"
          class="mt-6 text-[clamp(2.6rem,7.2vw,5.25rem)] leading-[1.04] text-ink rtl:leading-[1.25]"
        >
          <span class="block">{{ t.heroTitleA }}</span>
          <span class="block text-brand-ink">{{ t.heroTitleB }}</span>
          <span class="mt-2 inline-block -rotate-1 rounded-2xl bg-accent px-4 pb-2 pt-1 text-on-accent rtl:pb-1 rtl:pt-2">
            {{ t.heroTitleC }}
          </span>
        </h1>

        <p v-reveal="160" class="mt-7 max-w-xl text-lg text-muted sm:text-xl">{{ t.heroText }}</p>

        <div v-reveal="240" class="mt-8 flex flex-wrap gap-3">
          <a href="#menu" class="btn btn-primary">
            {{ t.heroMenu }}
            <AppIcon name="arrow-down" class="h-4 w-4" />
          </a>
          <a href="#locations" class="btn btn-ghost">
            <AppIcon name="pin" class="h-4 w-4" />
            {{ t.heroBranches }}
          </a>
        </div>

        <dl v-reveal="320" class="mt-10 flex max-w-lg border-t border-line pt-6">
          <div class="flex-1 pe-4">
            <dd class="font-display text-3xl text-brand-ink">{{ branches.length }}</dd>
            <dt class="text-sm text-muted">{{ t.factBranches }}</dt>
          </div>
          <div class="flex-1 border-s border-line px-4">
            <dd class="font-display text-3xl text-brand-ink">{{ menu.length }}</dd>
            <dt class="text-sm text-muted">{{ t.factDishes }}</dt>
          </div>
          <div class="flex-1 border-s border-line ps-4">
            <dd class="flex h-9 items-center text-brand-ink"><AppIcon name="flame" class="h-7 w-7" /></dd>
            <dt class="text-sm text-muted">{{ t.factFresh }}</dt>
          </div>
        </dl>
      </div>

      <!-- Photo block -->
      <div v-reveal="200" class="relative mx-auto w-full max-w-md lg:max-w-none">
        <div class="absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-[2.5rem] bg-accent rtl:-translate-x-4 rtl:-rotate-3" aria-hidden="true" />
        <div class="absolute -top-5 start-8 h-16 w-16 rotate-12 rounded-2xl bg-brand" aria-hidden="true" />
        <PhotoSlot
          :src="photo('hero')"
          :alt="t.heroPhoto"
          icon="image"
          eager
          class="aspect-[4/5] rounded-[2.5rem] border-4 border-surface shadow-lift sm:aspect-[5/5] lg:aspect-[4/5]"
        />
        <div class="absolute -bottom-6 start-[-0.5rem] flex items-center gap-3 rounded-full border border-line bg-surface py-2 pe-5 ps-2 shadow-lift sm:start-[-1.5rem]">
          <img :src="icon" alt="" width="52" height="52" class="h-13 w-13 rounded-full bg-[#fff7ea]" />
          <span class="font-display text-lg leading-tight text-ink">{{ t.heroBadge }}</span>
        </div>
      </div>
    </div>

    <!-- Ticker -->
    <div class="relative overflow-hidden bg-brand py-3.5 text-on-brand" aria-hidden="true">
      <div class="ticker-track flex w-max">
        <ul v-for="copy in 2" :key="copy" class="flex shrink-0 items-center">
          <template v-for="round in 3" :key="round">
            <li v-for="word in t.ticker" :key="word" class="flex items-center gap-6 pe-6 font-display text-xl">
              {{ word }}
              <span class="h-2.5 w-2.5 rotate-45 bg-accent" />
            </li>
          </template>
        </ul>
      </div>
    </div>
  </section>
</template>
