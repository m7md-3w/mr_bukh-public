import { computed } from 'vue'
import { site } from './data'
import { lang } from './prefs'

/** WhatsApp chat link with a pre-filled message in the visitor's language (data/site.csv). */
export const whatsappUrl = computed(() => {
  const number = (site.whatsapp ?? '').replace(/\D/g, '')
  const text = site[`whatsappMessage${lang.value}`] ?? ''
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`
})
