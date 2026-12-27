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
    <LoadingSpinner ref="loadingSpinner" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
