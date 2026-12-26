<script setup lang="ts">
import { t } from '../lib/prefs'
import AppIcon from './AppIcon.vue'

// Shows the photo when one exists, otherwise a styled placeholder of the same size.
// Give the wrapper its size/aspect ratio through `class`.
withDefaults(
  defineProps<{
    src?: string
    alt: string
    icon?: 'utensils' | 'image' | 'flame' | 'users'
    eager?: boolean
  }>(),
  { icon: 'utensils', eager: false },
)
</script>

<template>
  <div class="relative overflow-hidden bg-sunken">
    <img
      v-if="src"
      :src="src"
      :alt="alt"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      class="absolute inset-0 h-full w-full object-cover"
    />
    <div
      v-else
      role="img"
      :aria-label="`${alt} - ${t.photoSoon}`"
      class="dots absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center"
    >
      <span class="absolute -end-10 -top-10 h-36 w-36 rounded-full bg-accent/25" aria-hidden="true" />
      <span class="absolute -bottom-12 -start-8 h-32 w-32 rounded-full bg-brand/15" aria-hidden="true" />
      <span
        class="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-brand-ink/50 text-brand-ink"
      >
        <AppIcon :name="icon" class="h-6 w-6" />
      </span>
      <span class="relative text-sm font-semibold text-muted">{{ alt }}</span>
      <span class="relative -mt-2 text-xs text-muted">{{ t.photoSoon }}</span>
    </div>
  </div>
</template>
