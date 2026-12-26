import { computed, nextTick, ref, watch } from 'vue'
import { messages, type Lang } from './i18n'

export type Theme = 'light' | 'dark'

const store = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* private mode: the choice just won't be remembered */
  }
}

const root = document.documentElement

// index.html has already applied these before first paint; read them back.
export const lang = ref<Lang>(root.lang === 'en' ? 'En' : 'Ar')
export const theme = ref<Theme>(root.classList.contains('dark') ? 'dark' : 'light')

export const t = computed(() => messages[lang.value])
export const isAr = computed(() => lang.value === 'Ar')

/** Picks the Arabic or English version of a CSV field pair, e.g. pick(item, 'name'). */
export function pick<T extends object>(row: T, field: string): string {
  return String((row as Record<string, unknown>)[`${field}${lang.value}`] ?? '')
}

watch(
  lang,
  (value) => {
    store('app_lang', value)
    root.lang = value === 'Ar' ? 'ar' : 'en'
    root.dir = value === 'Ar' ? 'rtl' : 'ltr'
    document.title = messages[value].pageTitle
  },
  { immediate: true },
)

export function toggleLang() {
  lang.value = lang.value === 'Ar' ? 'En' : 'Ar'
}

let fadeTimer: number | undefined

function applyTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  store('app_theme', theme.value)
  root.classList.toggle('dark', theme.value === 'dark')
}

/**
 * Switches light/dark. The new theme opens as a circle growing out of the button
 * that was pressed, across the whole page (View Transitions API). Browsers without
 * that API get a plain colour fade instead.
 */
export function toggleTheme(event?: Event) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reduced) return applyTheme()

  if (!document.startViewTransition) {
    root.classList.add('theme-fade')
    clearTimeout(fadeTimer)
    fadeTimer = window.setTimeout(() => root.classList.remove('theme-fade'), 500)
    return applyTheme()
  }

  // Centre of the pressed button (works for keyboard presses too).
  const button = event?.currentTarget instanceof Element ? event.currentTarget : null
  const box = button?.getBoundingClientRect()
  const x = box ? box.left + box.width / 2 : innerWidth / 2
  const y = box ? box.top + box.height / 2 : 0
  // Far enough to reach the furthest corner of the screen.
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

  root.classList.add('theme-wipe')
  const transition = document.startViewTransition(async () => {
    applyTheme()
    await nextTick() // let the sun/moon icon update before the new page is captured
  })
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
    .catch(() => {})
  transition.finished.finally(() => root.classList.remove('theme-wipe'))
}
