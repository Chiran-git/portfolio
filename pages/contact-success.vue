<script setup lang="ts">
import { useHead } from '#imports';

useHead({
  title: 'Message Sent - Chiranjeeb Gogoi',
  meta: [{ name: 'robots', content: 'noindex' }]
});
</script>

<template>
  <section class="section relative overflow-hidden bg-paper transition-colors duration-300">
    <div class="pointer-events-none absolute inset-0 aurora-bg opacity-75"></div>
    <span class="pointer-events-none absolute right-[12%] top-20 animate-sparkle font-display text-4xl text-anime-cyan">✦</span>
    <div class="container relative">
      <div class="anime-card mx-auto max-w-3xl p-8 text-center md:p-10">
        <span class="anime-kicker">Message received</span>
        <div class="mx-auto mt-7 flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-ink bg-gradient-to-br from-anime-amber to-anime-emerald shadow-anime-sm">
          <svg class="h-9 w-9 text-[#241a3f]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 class="mt-6 text-4xl md:text-5xl">Message sent successfully!</h1>
        <p class="mx-auto mt-4 max-w-xl text-base font-bold leading-relaxed text-muted">
          Thank you for reaching out. I will get back to you as soon as possible.
        </p>
        <NuxtLink to="/contact" class="btn btn-primary mt-8 inline-flex">Back to contact</NuxtLink>
      </div>
    </div>
  </section>
</template>
