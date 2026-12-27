<script setup lang="ts">
const loadingSpinner = ref<{ start: () => void; finish: () => void } | null>(null);

onMounted(() => {
  const router = useRouter();

  router.beforeResolve((to, from, next) => {
    loadingSpinner.value?.start();
    next();
  });

  router.afterEach(() => {
    loadingSpinner.value?.finish();
  });
});
</script>

<template>
  <div>
    <noscript>
      <style>
        .scroll-reveal {
          opacity: 1 !important;
          scale: 1 !important;
          translate: 0 0 !important;
        }

        .skill-bar-thumb {
          scale: 1 1 !important;
        }
      </style>
    </noscript>
    <LoadingSpinner ref="loadingSpinner" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
