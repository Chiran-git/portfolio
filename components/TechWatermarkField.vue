<script setup lang="ts">
import { computed } from 'vue';
import TechSketch from '@/components/TechSketch.vue';
import type { TechIconName } from '@/types/tech-icons';

interface Props {
  icons: TechIconName[];
  compact?: boolean;
  tone?: 'ink' | 'light';
}

const props = withDefaults(defineProps<Props>(), {
  compact: false,
  tone: 'ink'
});

const placements = [
  'left-[2%] top-8 w-24 rotate-[-12deg] sm:w-28 md:w-40',
  'right-[4%] top-20 w-28 rotate-[8deg] sm:w-36 md:w-52',
  'left-[38%] bottom-8 hidden w-32 rotate-[4deg] sm:block md:w-48',
  'right-[28%] top-[42%] hidden w-24 rotate-[-6deg] lg:block xl:w-36',
  'left-[8%] bottom-[18%] hidden w-28 rotate-[14deg] md:block lg:w-36'
];

const visibleIcons = computed(() => (props.compact ? props.icons.slice(0, 3) : props.icons));
</script>

<template>
  <div
    aria-hidden="true"
    class="tech-watermark-field pointer-events-none absolute inset-0 z-0 overflow-hidden"
    :class="tone === 'light' ? 'text-white opacity-[0.13] dark:opacity-[0.18]' : 'text-ink opacity-[0.085] dark:opacity-[0.15]'"
  >
    <TechSketch
      v-for="(icon, index) in visibleIcons"
      :key="`${icon}-${index}`"
      :name="icon"
      class="absolute select-none"
      :class="placements[index % placements.length]"
    />
  </div>
</template>
