<script setup lang="ts">
import { branches } from '../lib/data'
import { lang, pick, t } from '../lib/prefs'
import { whatsappUrl } from '../lib/whatsapp'
import AppIcon from './AppIcon.vue'
import BrandIcon from './BrandIcon.vue'
import SectionHeading from './SectionHeading.vue'

const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`
</script>

<template>
  <section id="locations" class="section" aria-labelledby="locations-title">
    <div class="container-page">
      <SectionHeading id="locations-title" :eyebrow="t.locEyebrow" :title="t.locTitle" :text="t.locText" />

      <ul v-if="branches.length" class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <li v-for="(branch, i) in branches" :key="branch.id" v-reveal="Math.min(i, 5) * 70">
          <article class="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 shadow-card">
            <div class="flex items-center gap-4">
              <span class="flex h-[4.5rem] w-24 shrink-0 items-center justify-center rounded-2xl bg-[#fff7ea] p-1.5 ring-1 ring-line">
                <img :src="branch.logo" alt="" loading="lazy" class="max-h-full max-w-full object-contain" />
              </span>
              <div class="min-w-0">
                <p class="text-sm font-semibold text-brand-ink">{{ branch.brandName[lang] }}</p>
                <h3 class="text-xl leading-snug text-ink rtl:text-2xl">{{ pick(branch, 'name') }}</h3>
              </div>
            </div>

            <dl class="mt-6 space-y-3.5 border-t border-dashed border-line pt-5">
              <div v-if="pick(branch, 'address')" class="flex gap-3">
                <dt class="mt-1 text-brand-ink">
                  <AppIcon name="pin" class="h-5 w-5" />
                  <span class="sr-only">{{ t.address }}</span>
                </dt>
                <dd>{{ pick(branch, 'address') }}</dd>
              </div>
              <div v-if="pick(branch, 'hours')" class="flex gap-3">
                <dt class="mt-1 text-brand-ink">
                  <AppIcon name="clock" class="h-5 w-5" />
                  <span class="sr-only">{{ t.hours }}</span>
                </dt>
                <dd>{{ pick(branch, 'hours') }}</dd>
              </div>
              <div v-if="branch.phone" class="flex gap-3">
                <dt class="mt-1 text-brand-ink">
                  <AppIcon name="phone" class="h-5 w-5" />
                  <span class="sr-only">{{ t.phone }}</span>
                </dt>
                <dd dir="ltr">{{ branch.phone }}</dd>
              </div>
            </dl>

            <div class="mt-auto flex flex-wrap gap-2.5 pt-6">
              <a v-if="branch.mapUrl" :href="branch.mapUrl" target="_blank" rel="noopener noreferrer" class="btn btn-primary flex-1">
                {{ t.directions }}
                <AppIcon name="external" class="h-4 w-4 rtl:-scale-x-100" />
              </a>
              <a v-if="branch.phone" :href="telHref(branch.phone)" class="btn btn-ghost" :aria-label="`${t.call} ${pick(branch, 'name')}`">
                <AppIcon name="phone" class="h-4 w-4" />
                {{ t.call }}
              </a>
            </div>
          </article>
        </li>
      </ul>
      <p v-else class="mt-8 rounded-3xl border border-dashed border-line bg-surface p-8 text-muted">{{ t.locEmpty }}</p>

      <!-- Order call-to-action -->
      <div v-reveal class="relative mt-16 overflow-hidden rounded-[2.5rem] bg-brand px-6 py-10 text-on-brand sm:px-12 sm:py-14">
        <span class="absolute -end-16 -top-20 h-64 w-64 rounded-full bg-accent/90" aria-hidden="true" />
        <span class="absolute -bottom-24 end-24 h-48 w-48 rounded-full bg-black/15" aria-hidden="true" />
        <div class="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div class="max-w-xl">
            <h2 class="text-[clamp(2rem,4.5vw,3.25rem)] leading-tight rtl:leading-snug">{{ t.ctaTitle }}</h2>
            <p class="mt-2 text-lg text-on-brand/90">{{ t.ctaText }}</p>
          </div>
          <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="btn bg-[#fff7ea] text-[#2b1a12] shadow-lift hover:-translate-y-0.5">
            <BrandIcon platform="whatsapp" class="h-5 w-5 text-[#128c4a]" />
            {{ t.ctaButton }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
