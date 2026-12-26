import { createApp } from 'vue'
import '@fontsource/alfa-slab-one/latin-400.css'
import '@fontsource/lalezar/arabic-400.css'
import '@fontsource/ibm-plex-sans-arabic/400.css'
import '@fontsource/ibm-plex-sans-arabic/500.css'
import '@fontsource/ibm-plex-sans-arabic/600.css'
import '@fontsource/ibm-plex-sans-arabic/700.css'
import './index.css'
import App from './App.vue'

// v-reveal: fades an element up the first time it scrolls into view.
// Optional value = delay in ms, e.g. v-reveal="120".
const revealer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('is-in')
      revealer.unobserve(entry.target)
    }
  },
  { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
)

createApp(App)
  .directive<HTMLElement, number | undefined>('reveal', {
    mounted(el, binding) {
      el.classList.add('reveal')
      if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`)
      revealer.observe(el)
    },
    unmounted(el) {
      revealer.unobserve(el)
    },
  })
  .mount('#app')
