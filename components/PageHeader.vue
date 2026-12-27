<script setup lang="ts">
interface Props {
  title: string;
  description?: string;
  eyebrow?: string;
  actionWord?: string;
}

withDefaults(defineProps<Props>(), {
  description: '',
  eyebrow: 'Portfolio archive',
  actionWord: 'ZOOM!'
});
</script>

<template>
  <section class="relative overflow-hidden border-b-[3px] border-ink bg-paper py-16 transition-colors duration-300 md:py-20">
    <div class="pointer-events-none absolute inset-0 halftone-bg opacity-35"></div>
    <div class="pointer-events-none absolute inset-0 speedlines-bg opacity-20"></div>
    <div class="pointer-events-none absolute -right-8 top-8 hidden rotate-12 md:block">
      <span class="action-word text-7xl lg:text-8xl">{{ actionWord }}</span>
    </div>

    <div class="container relative">
      <div class="max-w-4xl">
        <span class="manga-kicker rotate-sticker">{{ eyebrow }}</span>
        <h1 class="manga-title mt-6 text-6xl md:text-8xl">{{ title }}</h1>
        <div class="ink-divider mt-7"></div>
        <p v-if="description" class="mt-7 max-w-3xl text-base font-semibold leading-relaxed text-muted md:text-lg">
          {{ description }}
        </p>
      </div>
    </div>
  </section>
</template>
