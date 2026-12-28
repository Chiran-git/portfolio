<script setup lang="ts">
import { ref } from 'vue';

const loading = ref(false);

const start = () => {
  loading.value = true;
};

const finish = () => {
  loading.value = false;
};

defineExpose({ start, finish });
</script>

<template>
  <div v-if="loading" class="fixed inset-0 z-[100] flex items-center justify-center bg-paper/85 backdrop-blur-sm">
    <div class="anime-card flex items-center gap-4 px-6 py-4">
      <span class="relative flex h-10 w-10 items-center justify-center">
        <span class="absolute h-8 w-8 animate-spin rounded-full border-[3px] border-ink border-t-anime-cyan bg-anime-amber"></span>
        <span class="absolute h-4 w-4 rounded-full border-2 border-ink bg-anime-pink opacity-90"></span>
      </span>
      <span class="font-display text-xl uppercase tracking-wide text-ink">Loading episode...</span>
    </div>
  </div>
</template>
