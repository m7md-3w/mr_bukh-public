import { ref } from 'vue'
import type { messages } from './i18n'

type MessageKey = keyof (typeof messages)['En']

/** The page's sections, in scroll order. Nav bar, drawer and footer all read this list. */
export const sections: { id: string; label: MessageKey }[] = [
  { id: 'home', label: 'navHome' },
  { id: 'menu', label: 'navMenu' },
  { id: 'story', label: 'navStory' },
  { id: 'locations', label: 'navLocations' },
]

/** Id of the section currently on screen (kept up to date by App.vue). */
export const activeSection = ref('home')
