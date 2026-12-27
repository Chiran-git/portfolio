<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';

const progress = ref(0);

const updateProgress = () => {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  progress.value = scrollableHeight > 0 ? Math.min(window.scrollY / scrollableHeight, 1) : 0;
};

onMounted(() => {
  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateProgress);
  window.removeEventListener('resize', updateProgress);
});
</script>

<template>
  <div class="pointer-events-none fixed inset-x-0 top-0 z-[80] h-1.5 bg-transparent" aria-hidden="true">
    <div
      class="h-full origin-left bg-gradient-to-r from-anime-pink via-anime-amber to-anime-cyan shadow-[0_0_18px_rgb(var(--color-glow)/0.45)] transition-transform duration-150 ease-out"
      :style="{ transform: `scaleX(${progress})` }"
    ></div>
  </div>
</template>
