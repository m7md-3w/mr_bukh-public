<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import icon from '../assets/brand/mister-bukhari-icon.png'
import { isAr, t, theme, toggleLang, toggleTheme } from '../lib/prefs'
import { activeSection, sections } from '../lib/sections'
import AppIcon from './AppIcon.vue'

const open = ref(false)
const opener = ref<HTMLButtonElement>()
const closer = ref<HTMLButtonElement>()

watch(open, async (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : ''
  await nextTick()
  ;(isOpen ? closer : opener).value?.focus()
})

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') open.value = false
}
// Close the drawer if the window grows to the desktop layout.
const desktop = matchMedia('(min-width: 768px)')
const onDesktop = () => {
  if (desktop.matches) open.value = false
}
onMounted(() => {
  window.addEventListener('keydown', onKey)
  desktop.addEventListener('change', onDesktop)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  desktop.removeEventListener('change', onDesktop)
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
    <div class="container-page flex h-[4.5rem] items-center justify-between gap-3">
      <a href="#home" class="flex min-w-0 items-center gap-2.5" :aria-label="`${t.brandFirst} ${t.brandSecond}`">
        <img :src="icon" alt="" width="44" height="44" class="h-11 w-11 shrink-0 rounded-full bg-[#fff7ea] ring-2 ring-line" />
        <span class="truncate py-2 font-display text-xl leading-normal sm:text-2xl">
          <span class="text-brand-ink dark:text-ink">{{ t.brandFirst }}</span>
          {{ ' ' }}
          <span class="text-accent-ink">{{ t.brandSecond }}</span>
        </span>
      </a>

      <nav class="hidden md:block" :aria-label="t.footerExplore">
        <ul class="flex items-center gap-1">
          <li v-for="s in sections" :key="s.id">
            <a
              :href="`#${s.id}`"
              :aria-current="activeSection === s.id ? 'location' : undefined"
              class="rounded-full px-4 py-2.5 font-semibold transition-colors duration-200"
              :class="
                activeSection === s.id
                  ? 'bg-brand text-on-brand'
                  : 'text-muted hover:bg-sunken hover:text-ink'
              "
            >
              {{ t[s.label] }}
            </a>
          </li>
        </ul>
      </nav>

      <div class="flex shrink-0 items-center gap-2">
        <button
          type="button"
          class="icon-btn px-3.5"
          :lang="isAr ? 'en' : 'ar'"
          :aria-label="t.switchLangLabel"
          @click="toggleLang"
        >
          {{ t.switchLang }}
        </button>
        <button
          type="button"
          class="icon-btn"
          :aria-label="theme === 'dark' ? t.toLight : t.toDark"
          @click="toggleTheme"
        >
          <AppIcon :name="theme === 'dark' ? 'sun' : 'moon'" class="h-5 w-5" />
        </button>
        <button
          ref="opener"
          type="button"
          class="icon-btn md:hidden"
          :aria-label="t.openMenu"
          aria-controls="mobile-drawer"
          :aria-expanded="open"
          @click="open = true"
        >
          <AppIcon name="menu" class="h-5 w-5" />
        </button>
      </div>
    </div>
  </header>

  <!-- Mobile drawer -->
  <Transition name="drawer">
    <div v-if="open" id="mobile-drawer" class="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" :aria-label="t.footerExplore">
      <div class="drawer-scrim absolute inset-0 bg-black/55" @click="open = false" />
      <div class="drawer-panel absolute inset-y-0 end-0 flex w-[min(20rem,86vw)] flex-col border-s border-line bg-bg shadow-lift">
        <div class="flex h-[4.5rem] items-center justify-between border-b border-line px-5">
          <span class="font-display text-xl text-ink">{{ t.footerExplore }}</span>
          <button ref="closer" type="button" class="icon-btn" :aria-label="t.closeMenu" @click="open = false">
            <AppIcon name="close" class="h-5 w-5" />
          </button>
        </div>
        <nav class="flex-1 overflow-y-auto p-4">
          <ul class="space-y-1.5">
            <li v-for="s in sections" :key="s.id">
              <a
                :href="`#${s.id}`"
                :aria-current="activeSection === s.id ? 'location' : undefined"
                class="flex min-h-12 items-center rounded-2xl px-4 text-lg font-semibold transition-colors"
                :class="activeSection === s.id ? 'bg-brand text-on-brand' : 'text-ink hover:bg-sunken'"
                @click="open = false"
              >
                {{ t[s.label] }}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.25s ease;
}
.drawer-enter-active .drawer-panel,
.drawer-leave-active .drawer-panel {
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
.drawer-enter-from .drawer-panel,
.drawer-leave-to .drawer-panel {
  transform: translateX(100%);
}
[dir='rtl'] .drawer-enter-from .drawer-panel,
[dir='rtl'] .drawer-leave-to .drawer-panel {
  transform: translateX(-100%);
}
</style>
