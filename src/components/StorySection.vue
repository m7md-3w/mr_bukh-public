<script setup lang="ts">
import logo from '../assets/brand/mister-bukhari-logo.png'
import { photo } from '../lib/data'
import { t } from '../lib/prefs'
import PhotoSlot from './PhotoSlot.vue'
import SectionHeading from './SectionHeading.vue'
</script>

<template>
  <section id="story" class="section border-y border-line bg-sunken/60" aria-labelledby="story-title">
    <div class="container-page">
      <div class="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div v-reveal class="relative mx-auto w-full max-w-md lg:max-w-none">
          <div class="absolute inset-0 -translate-x-4 translate-y-4 -rotate-2 rounded-[2.5rem] bg-brand rtl:translate-x-4 rtl:rotate-2" aria-hidden="true" />
          <PhotoSlot
            :src="photo('story')"
            :alt="t.storyPhoto"
            icon="users"
            class="aspect-[5/4] rounded-[2.5rem] border-4 border-surface shadow-lift"
          />
          <div class="absolute -bottom-7 end-4 w-[62%] rounded-2xl bg-[#fff7ea] p-3 shadow-lift ring-1 ring-black/5 sm:end-8">
            <img :src="logo" :alt="`${t.brandFirst} ${t.brandSecond}`" width="1600" height="399" loading="lazy" class="h-auto w-full" />
          </div>
        </div>

        <div>
          <SectionHeading id="story-title" :eyebrow="t.storyEyebrow" :title="t.storyTitle" />
          <div v-reveal="100" class="mt-6 space-y-4 text-lg text-muted">
            <p v-for="(paragraph, i) in t.storyParagraphs" :key="i" :class="{ 'text-ink': i === 0 }">
              {{ paragraph }}
            </p>
          </div>
        </div>
      </div>

      <ul class="mt-20 grid gap-5 sm:grid-cols-3">
        <li
          v-for="(value, i) in t.values"
          :key="i"
          v-reveal="i * 90"
          class="rounded-3xl border border-line bg-surface p-6 shadow-card"
        >
          <span class="font-display text-4xl text-accent-ink" dir="ltr" aria-hidden="true">0{{ i + 1 }}</span>
          <h3 class="mt-3 text-xl text-ink rtl:text-2xl">{{ value.title }}</h3>
          <p class="mt-1.5 text-muted">{{ value.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
