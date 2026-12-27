<script setup lang="ts">
import { computed, ref } from 'vue';
import { Moon, Sun } from 'lucide-vue-next';
import { useColorMode, useRoute } from '#imports';
import portraitImage from '~/assets/images/portrait-anime.webp';

const route = useRoute();
const colorMode = useColorMode();
const isMenuOpen = ref(false);

const isDark = computed(() => colorMode.value === 'dark');

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Skills', to: '/skills' },
  { label: 'Experience', to: '/experience' },
  { label: 'Education', to: '/education' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

const isActive = (path: string) => {
  if (path === '/') {
    return route.path === '/';
  }

  return route.path.startsWith(path);
};

const toggleTheme = () => {
  colorMode.preference = isDark.value ? 'light' : 'dark';
};

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
  isMenuOpen.value = false;
};
</script>

<template>
  <nav class="sticky top-0 z-50 border-b-[3px] border-ink bg-paper/95 backdrop-blur-xl transition-colors duration-300">
    <div class="pointer-events-none absolute inset-0 starscape-bg opacity-20"></div>
    <div class="container relative">
      <div class="flex h-20 items-center justify-between gap-2 sm:gap-4">
        <NuxtLink to="/" class="group flex min-w-0 items-center gap-2 sm:gap-3" @click="closeMenu">
          <span class="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-[3px] border-ink bg-panel shadow-anime-sm transition-transform duration-200 group-hover:-rotate-6 sm:h-12 sm:w-12">
            <img :src="portraitImage" alt="Chiranjeeb Gogoi" class="h-full w-full object-cover anime-photo" />
          </span>
          <span class="min-w-0">
            <span class="block font-display text-lg uppercase leading-none tracking-normal text-ink sm:text-xl">Chiranjeeb</span>
            <span class="mt-1 block text-[10px] font-extrabold uppercase tracking-[0.28em] text-muted">Anime &amp; Code</span>
          </span>
        </NuxtLink>

        <div class="hidden items-center gap-2 lg:flex">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="rounded-full border-2 px-3 py-2 font-display text-[11px] uppercase tracking-wide transition-all duration-150"
            :class="isActive(item.to)
              ? '-rotate-1 border-ink bg-anime-amber text-[#241a3f] shadow-anime-sm'
              : 'border-transparent text-muted hover:-translate-y-0.5 hover:border-ink hover:bg-panel hover:text-ink hover:shadow-anime-sm'"
          >
            {{ item.label }}
          </NuxtLink>
        </div>

        <div class="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            class="flex h-10 w-[4.5rem] items-center rounded-full border-2 border-ink bg-panel p-1 shadow-anime-sm transition-all duration-150 hover:-translate-y-0.5"
            :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
            @click="toggleTheme"
          >
            <span
              class="flex h-7 w-7 items-center justify-center rounded-full border-2 border-ink bg-anime-amber text-[#241a3f] transition-transform duration-200"
              :class="isDark ? 'translate-x-8' : 'translate-x-0'"
            >
              <Sun v-if="isDark" class="h-4 w-4" />
              <Moon v-else class="h-4 w-4" />
            </span>
          </button>
        </div>

        <div class="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            class="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-ink bg-panel text-ink shadow-anime-sm"
            :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
            @click="toggleTheme"
          >
            <Sun v-if="isDark" class="h-5 w-5" />
            <Moon v-else class="h-5 w-5" />
          </button>
          <button
            type="button"
            class="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-ink bg-anime-pink text-white shadow-anime-sm"
            :aria-expanded="isMenuOpen"
            aria-label="Toggle navigation menu"
            @click="toggleMenu"
          >
            <svg v-if="!isMenuOpen" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div v-if="isMenuOpen" class="relative max-h-[calc(100vh-5rem)] overflow-y-auto overscroll-contain border-t-[3px] border-ink bg-panel lg:hidden">
      <div class="container grid gap-3 py-5">
        <NuxtLink
          v-for="(item, index) in navItems"
          :key="item.to"
          :to="item.to"
          class="rounded-2xl border-2 px-4 py-3 font-display text-lg uppercase tracking-wide transition-all duration-150"
          :class="[
            index % 2 === 0 ? '-rotate-1' : 'rotate-1',
            isActive(item.to)
              ? 'border-ink bg-anime-amber text-[#241a3f] shadow-anime-sm'
              : 'border-ink bg-paper text-ink shadow-anime-sm hover:bg-anime-amber hover:text-[#241a3f]'
          ]"
          @click="closeMenu"
        >
          {{ item.label }}
        </NuxtLink>
      </div>
    </div>
  </nav>
</template>
