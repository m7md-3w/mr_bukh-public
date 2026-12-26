<script setup lang="ts">
import { computed } from 'vue'
import {
  siFacebook,
  siInstagram,
  siSnapchat,
  siTelegram,
  siTiktok,
  siWhatsapp,
  siX,
  siYoutube,
} from 'simple-icons'
import AppIcon from './AppIcon.vue'

// `platform` values accepted in data/socials.csv
const icons: Record<string, { path: string }> = {
  instagram: siInstagram,
  tiktok: siTiktok,
  snapchat: siSnapchat,
  x: siX,
  twitter: siX,
  facebook: siFacebook,
  youtube: siYoutube,
  telegram: siTelegram,
  whatsapp: siWhatsapp,
}

const props = defineProps<{ platform: string }>()
const icon = computed(() => icons[props.platform.toLowerCase()])
</script>

<template>
  <svg v-if="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path :d="icon.path" />
  </svg>
  <AppIcon v-else name="link" />
</template>
