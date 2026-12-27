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
    <div class="manga-panel flex items-center gap-4 px-6 py-4">
      <span class="relative flex h-10 w-10 items-center justify-center">
        <span class="absolute h-8 w-8 animate-spin border-[3px] border-ink bg-manga-yellow"></span>
        <span class="absolute h-8 w-8 rotate-45 border-[3px] border-ink bg-manga-red opacity-80"></span>
      </span>
      <span class="font-display text-2xl uppercase tracking-wide text-ink">Turning page...</span>
    </div>
  </div>
</template>
