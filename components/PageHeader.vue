<script setup lang="ts">
import TechWatermarkField from '@/components/TechWatermarkField.vue';
import type { TechIconName } from '@/types/tech-icons';

interface Props {
  title: string;
  description?: string;
  eyebrow?: string;
  actionWord?: string;
  watermarks?: TechIconName[];
}

withDefaults(defineProps<Props>(), {
  description: '',
  eyebrow: 'Portfolio',
  actionWord: 'SPARK!',
  watermarks: () => []
});
</script>

<template>
  <section class="relative overflow-hidden border-b-[3px] border-ink bg-paper py-16 transition-colors duration-300 md:py-20">
    <div class="pointer-events-none absolute inset-x-0 top-0 h-2 rainbow-sweep-bg"></div>
    <div class="pointer-events-none absolute inset-0 starscape-bg opacity-30"></div>
    <div class="pointer-events-none absolute inset-0 motionlines-bg opacity-15"></div>
    <TechWatermarkField v-if="watermarks.length" :icons="watermarks" compact />
    <div class="pointer-events-none absolute -left-24 top-10 h-56 w-56 rounded-full bg-anime-pink/20 blur-3xl"></div>
    <div class="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-anime-cyan/20 blur-3xl"></div>
    <div class="pointer-events-none absolute right-10 top-8 hidden rotate-12 md:block">
      <span class="anime-burst animate-float text-6xl lg:text-7xl">{{ actionWord }}</span>
    </div>
    <span class="pointer-events-none absolute left-[8%] top-12 animate-sparkle font-display text-4xl text-anime-cyan">✦</span>
    <span class="pointer-events-none absolute bottom-10 right-[22%] animate-sparkle font-display text-3xl text-anime-pink">✧</span>

    <div class="container relative">
      <div v-scroll-reveal class="max-w-4xl">
        <span class="anime-kicker tilt-sticker">{{ eyebrow }}</span>
        <h1 class="anime-title mt-6 text-4xl sm:text-5xl md:text-7xl">{{ title }}</h1>
        <div class="gradient-divider mt-7"></div>
        <p v-if="description" class="mt-7 max-w-3xl text-base font-semibold leading-relaxed text-muted md:text-lg">
          {{ description }}
        </p>
      </div>
    </div>
  </section>
</template>
