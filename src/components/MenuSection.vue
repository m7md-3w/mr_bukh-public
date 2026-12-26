<script setup lang="ts">
import { computed, ref } from 'vue'
import { menu, photo, type MenuItem } from '../lib/data'
import { pick, t } from '../lib/prefs'
import { whatsappUrl } from '../lib/whatsapp'
import AppIcon from './AppIcon.vue'
import PhotoSlot from './PhotoSlot.vue'
import SectionHeading from './SectionHeading.vue'

const PREVIEW_SIZE = 6
const FAVOURITES = '__favourites__'

// One filter button per distinct category, in the order they first appear in menu.csv.
const categories = computed(() => {
  const seen = new Map<string, MenuItem>()
  for (const item of menu) if (!seen.has(item.categoryEn)) seen.set(item.categoryEn, item)
  return [...seen.entries()].map(([key, item]) => ({ key, item }))
})

const selected = ref(FAVOURITES)
const expanded = ref(false)

const favourites = computed(() => {
  const featured = menu.filter((m) => m.featured)
  return (featured.length ? featured : menu).slice(0, PREVIEW_SIZE)
})

const visible = computed(() => {
  if (selected.value !== FAVOURITES) return menu.filter((m) => m.categoryEn === selected.value)
  return expanded.value ? menu : favourites.value
})

const canExpand = computed(() => selected.value === FAVOURITES && menu.length > favourites.value.length)

function select(key: string) {
  selected.value = key
  expanded.value = false
}

// "40-48" -> "40 – 48"
const formatPrice = (price: string) => price.replace(/\s*[-–]\s*/g, ' – ')
</script>

<template>
  <section id="menu" class="section" aria-labelledby="menu-title">
    <div class="container-page">
      <SectionHeading id="menu-title" :eyebrow="t.menuEyebrow" :title="t.menuTitle" :text="t.menuText" />

      <template v-if="menu.length">
        <div v-reveal class="-mx-5 mt-8 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
          <ul class="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            <li>
              <button
                type="button"
                class="chip"
                :class="{ 'chip-on': selected === FAVOURITES }"
                :aria-pressed="selected === FAVOURITES"
                @click="select(FAVOURITES)"
              >
                <AppIcon name="flame" class="h-4 w-4" />
                {{ t.menuAll }}
              </button>
            </li>
            <li v-for="c in categories" :key="c.key">
              <button
                type="button"
                class="chip"
                :class="{ 'chip-on': selected === c.key }"
                :aria-pressed="selected === c.key"
                @click="select(c.key)"
              >
                {{ pick(c.item, 'category') }}
              </button>
            </li>
          </ul>
        </div>

        <ul class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="(item, i) in visible" :key="`${selected}-${item.id}`" v-reveal="Math.min(i, 5) * 60">
            <article class="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift">
              <div class="relative">
                <PhotoSlot :src="photo(`menu/${item.id}`)" :alt="pick(item, 'name')" class="aspect-[4/3]" />
                <span class="absolute start-3 top-3 rounded-full bg-surface/95 px-3 py-1 text-xs font-bold text-brand-ink shadow-card">
                  {{ pick(item, 'category') }}
                </span>
              </div>
              <div class="flex flex-1 flex-col p-5">
                <h3 class="text-xl leading-snug text-ink rtl:text-2xl rtl:leading-snug">{{ pick(item, 'name') }}</h3>
                <p v-if="pick(item, 'desc')" class="mt-2 text-[0.95rem] leading-relaxed text-muted">{{ pick(item, 'desc') }}</p>
                <div v-if="item.price" class="mt-auto pt-5">
                  <p class="flex items-center justify-between border-t border-dashed border-line pt-4">
                    <span class="text-sm font-semibold text-muted">{{ t.price }}</span>
                    <span class="inline-flex items-center gap-1.5 font-display text-2xl text-brand-ink">
                      <span dir="ltr">{{ formatPrice(item.price) }}</span>
                      <span class="sar" role="img" :aria-label="t.sar" />
                    </span>
                  </p>
                </div>
              </div>
            </article>
          </li>
        </ul>

        <div v-if="canExpand" class="mt-10 flex justify-center">
          <button type="button" class="btn btn-ghost" :aria-expanded="expanded" @click="expanded = !expanded">
            {{ expanded ? t.menuShowLess : t.menuShowAll }}
            <AppIcon name="chevron-down" class="h-4 w-4 transition-transform duration-300" :class="{ 'rotate-180': expanded }" />
          </button>
        </div>
      </template>

      <p v-else class="mt-8 rounded-3xl border border-dashed border-line bg-surface p-8 text-muted">
        {{ t.menuEmpty }}
        <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="font-semibold text-brand-ink underline">WhatsApp</a>
      </p>
    </div>
  </section>
</template>

<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  padding: 0.5rem 1.1rem;
  border-radius: 999px;
  border: 1.5px solid var(--line);
  background: var(--surface);
  color: var(--muted);
  font-weight: 600;
  white-space: nowrap;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;
}
@media (hover: hover) {
  .chip:hover {
    color: var(--ink);
    border-color: var(--brand-ink);
  }
}
.chip-on,
.chip-on:hover {
  background: var(--brand);
  border-color: var(--brand);
  color: var(--on-brand);
}
</style>
