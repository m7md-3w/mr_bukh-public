<script setup lang="ts">
defineProps<{ eyebrow: string; title: string; text?: string; id: string }>()
</script>

<template>
  <header v-reveal class="max-w-2xl">
    <p class="mb-3 inline-flex items-center gap-2 text-sm font-bold text-brand-ink">
      <span class="h-2.5 w-2.5 rotate-45 bg-accent" aria-hidden="true" />
      {{ eyebrow }}
    </p>
    <h2 :id="id" class="text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.15] text-ink rtl:leading-[1.35]">
      {{ title }}
    </h2>
    <p v-if="text" class="mt-4 text-lg text-muted">{{ text }}</p>
  </header>
</template>
