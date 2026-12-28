<script setup lang="ts">
import type { TechIconName } from '@/types/tech-icons';

interface Props {
  name: TechIconName;
}

defineProps<Props>();
</script>

<template>
  <svg
    viewBox="0 0 120 120"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <g v-if="name === 'react'">
      <circle cx="60" cy="60" r="6" fill="currentColor" opacity="0.16" stroke-width="3" />
      <ellipse cx="60" cy="60" rx="46" ry="17" stroke-width="4" />
      <ellipse cx="60" cy="60" rx="46" ry="17" stroke-width="4" transform="rotate(60 60 60)" />
      <ellipse cx="60" cy="60" rx="46" ry="17" stroke-width="4" transform="rotate(-60 60 60)" />
      <ellipse cx="61" cy="61" rx="42" ry="15" stroke-width="1.4" opacity="0.55" transform="rotate(60 60 60)" />
      <path d="M18 48c7-2 13-2 20 0M82 82c8 2 14 2 21-1M15 72c6 2 11 2 17 0" stroke-width="1.5" opacity="0.6" />
    </g>

    <g v-else-if="name === 'typescript'">
      <path d="M24 20h72l6 6v69l-6 6H24l-6-6V26z" stroke-width="4" />
      <path d="M27 25h68l3 3" stroke-width="1.4" opacity="0.55" />
      <path d="M30 45h28M44 45v40" stroke-width="5" />
      <path d="M64 86c6 5 20 4 22-4 2-7-5-10-12-13-7-3-13-6-12-12 1-7 10-9 17-5" stroke-width="4.5" />
      <path d="M28 96l66-66M35 98l58-58" stroke-width="1.2" opacity="0.35" />
    </g>

    <g v-else-if="name === 'javascript'">
      <path d="M22 22h76v76H22z" stroke-width="4" />
      <path d="M27 27h66v66" stroke-width="1.4" opacity="0.5" />
      <path d="M53 45v30c0 10-5 16-15 16-6 0-11-2-15-6" stroke-width="5" />
      <path d="M66 86c6 5 20 4 22-4 2-7-5-10-12-13-7-3-13-6-12-12 1-7 10-9 17-5" stroke-width="4.5" />
      <path d="M27 93l66-66M34 96l58-58" stroke-width="1.2" opacity="0.35" />
    </g>

    <g v-else-if="name === 'vue'">
      <path d="M17 27h20l23 43 23-43h20L60 96z" stroke-width="4" />
      <path d="M35 27h12l13 25 13-25h12L60 76z" stroke-width="3.5" opacity="0.78" />
      <path d="M22 31h15M83 31h15M60 88V96" stroke-width="1.5" opacity="0.55" />
      <path d="M23 101l18-18M97 101L79 83" stroke-width="1.3" opacity="0.45" />
    </g>

    <g v-else-if="name === 'laravel'">
      <path d="M34 22v68h61" stroke-width="7" />
      <path d="M34 22h20M34 90h19M74 90h22" stroke-width="4" />
      <path d="M23 99h76" stroke-width="3" />
      <path d="M44 32l41 41M52 29l39 39M29 35l32 32" stroke-width="1.3" opacity="0.45" />
      <path d="M24 20c-4 22-4 53 1 78M97 91c-9 3-20 4-32 3" stroke-width="1.4" opacity="0.55" />
    </g>

    <g v-else-if="name === 'spring'">
      <path d="M35 84C24 52 48 23 92 25c-1 45-30 68-57 59z" stroke-width="4" />
      <path d="M35 84c16-22 31-38 53-53" stroke-width="4" />
      <path d="M50 65c-2-9-2-17 1-25M64 54c7 1 14 0 21-3M43 76c-6-1-11-4-15-9" stroke-width="2" opacity="0.75" />
      <path d="M78 30c3 15-1 30-10 43M87 35c-1 12-5 24-13 34" stroke-width="1.3" opacity="0.45" />
    </g>

    <g v-else-if="name === 'node'">
      <path d="M60 15l39 22v46l-39 22-39-22V37z" stroke-width="4" />
      <path d="M60 23l32 18v38l-32 18-32-18V41z" stroke-width="1.5" opacity="0.5" />
      <path d="M45 82V55c0-7 5-12 12-12h5c10 0 17 8 17 18v21" stroke-width="5" />
      <path d="M60 15v14M99 37l-12 7M21 37l12 7" stroke-width="1.4" opacity="0.55" />
    </g>

    <g v-else-if="name === 'database'">
      <ellipse cx="60" cy="28" rx="33" ry="13" stroke-width="4" />
      <path d="M27 28v56c0 8 15 15 33 15s33-7 33-15V28" stroke-width="4" />
      <path d="M27 48c0 8 15 14 33 14s33-6 33-14M27 67c0 8 15 14 33 14s33-6 33-14" stroke-width="3" />
      <path d="M35 34c8 4 17 6 26 6M36 88c7 3 15 4 24 4" stroke-width="1.4" opacity="0.55" />
    </g>

    <g v-else-if="name === 'cloud'">
      <path d="M32 88h50c14 0 24-9 24-21 0-11-8-20-19-22C83 31 72 23 58 23 41 23 28 35 27 51c-10 2-17 10-17 20 0 9 8 17 22 17z" stroke-width="4" />
      <path d="M60 78V56M49 66l11-11 11 11" stroke-width="4" />
      <path d="M31 51c4-11 13-18 26-19M83 45c7 2 12 8 13 15" stroke-width="1.5" opacity="0.55" />
      <path d="M26 96h68M35 103h50" stroke-width="1.4" opacity="0.45" />
    </g>

    <g v-else-if="name === 'docker'">
      <path d="M20 82h80c-5 11-18 18-37 18-17 0-32-6-43-18z" stroke-width="4" />
      <path d="M35 53h12v12H35zM50 53h12v12H50zM65 53h12v12H65zM50 38h12v12H50zM65 38h12v12H65z" stroke-width="3" />
      <path d="M80 61c6-2 12-2 18 2-3 4-8 6-14 6" stroke-width="3" />
      <path d="M29 87c8 5 19 8 34 8M40 58h5M55 58h5M70 58h5" stroke-width="1.4" opacity="0.55" />
    </g>

    <g v-else-if="name === 'git'">
      <circle cx="34" cy="30" r="9" stroke-width="4" />
      <circle cx="34" cy="90" r="9" stroke-width="4" />
      <circle cx="83" cy="60" r="9" stroke-width="4" />
      <path d="M34 39v42M41 33c20 4 29 12 36 20" stroke-width="4" />
      <path d="M29 30h10M29 90h10M78 60h10" stroke-width="1.4" opacity="0.55" />
      <path d="M48 42l9 8M55 38l10 8" stroke-width="1.4" opacity="0.5" />
    </g>

    <g v-else-if="name === 'code'">
      <path d="M43 32L19 60l24 28M77 32l24 28-24 28" stroke-width="6" />
      <path d="M67 22L53 98" stroke-width="5" />
      <path d="M28 60h12M80 60h12M57 29l5 63" stroke-width="1.5" opacity="0.5" />
    </g>

    <g v-else-if="name === 'api'">
      <circle cx="60" cy="60" r="11" stroke-width="4" />
      <circle cx="28" cy="32" r="9" stroke-width="4" />
      <circle cx="92" cy="32" r="9" stroke-width="4" />
      <circle cx="28" cy="90" r="9" stroke-width="4" />
      <circle cx="92" cy="90" r="9" stroke-width="4" />
      <path d="M35 38l16 14M85 38L69 52M35 84l16-14M85 84L69 70" stroke-width="3" />
      <path d="M60 49V35M60 85V71M49 60H35M85 60H71" stroke-width="1.4" opacity="0.55" />
    </g>

    <g v-else-if="name === 'performance'">
      <path d="M24 84c0-24 15-43 36-43s36 19 36 43" stroke-width="4" />
      <path d="M29 84h62" stroke-width="4" />
      <path d="M60 82l17-27" stroke-width="5" />
      <path d="M59 25L48 52h11l-6 27 19-35H61l6-19z" stroke-width="3" />
      <path d="M35 70l-8-4M85 70l8-4M60 41V30" stroke-width="1.5" opacity="0.55" />
    </g>

    <g v-else-if="name === 'testing'">
      <path d="M47 21h26M53 21v24L29 88c-3 6 1 12 8 12h46c7 0 11-6 8-12L67 45V21" stroke-width="4" />
      <path d="M39 69h42" stroke-width="3" />
      <path d="M47 83l5 5 10-12M76 83l4 4 8-10" stroke-width="3" />
      <circle cx="51" cy="61" r="3" stroke-width="2" />
      <circle cx="68" cy="58" r="2.5" stroke-width="2" />
    </g>

    <g v-else-if="name === 'mobile'">
      <rect x="39" y="17" width="43" height="86" rx="9" stroke-width="4" />
      <path d="M52 25h17M60 94h1" stroke-width="4" />
      <path d="M31 39l-10-8 10-8M89 39l10-8-10-8" stroke-width="3" opacity="0.75" />
      <path d="M48 45h25M48 55h25M48 65h15" stroke-width="1.6" opacity="0.55" />
    </g>

    <g v-else-if="name === 'book'">
      <path d="M19 30c13-6 26-6 40 1v62c-14-7-27-7-40-1z" stroke-width="4" />
      <path d="M101 30c-13-6-26-6-40 1v62c14-7 27-7 40-1z" stroke-width="4" />
      <path d="M59 31v62" stroke-width="3" />
      <path d="M29 43c7-2 13-2 20 1M29 55c7-2 13-2 20 1M71 43c7-2 13-2 20 1M71 55c7-2 13-2 20 1" stroke-width="1.6" opacity="0.6" />
    </g>

    <g v-else>
      <path d="M22 29h76v50H67L49 99V79H22z" stroke-width="4" />
      <path d="M38 49h44M38 61h28" stroke-width="3" />
      <path d="M30 36c18-3 38-3 59 0M50 83l10-4" stroke-width="1.5" opacity="0.55" />
      <circle cx="88" cy="63" r="2.5" fill="currentColor" opacity="0.35" />
    </g>
  </svg>
</template>
