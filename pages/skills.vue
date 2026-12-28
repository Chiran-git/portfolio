<script setup lang="ts">
import { useHead } from '#imports';
import PageHeader from '@/components/PageHeader.vue';
import TechWatermarkField from '@/components/TechWatermarkField.vue';
import type { TechIconName } from '@/types/tech-icons';

useHead({
  title: 'Skills - Chiranjeeb Gogoi'
});

interface Skill {
  name: string;
  level: number;
}

interface CoreSkillSection {
  title: string;
  shortTitle: string;
  action: string;
  accentClass: string;
  description: string;
  features: string[];
  skills: Skill[];
  watermarks: TechIconName[];
}

const coreSkillSections: CoreSkillSection[] = [
  {
    title: 'Frontend Development',
    shortTitle: 'Frontend',
    action: 'SPARK!',
    accentClass: 'bg-gradient-to-br from-anime-cyan to-anime-indigo',
    description: 'My primary focus is frontend engineering with React, TypeScript, and JavaScript. I also contribute to Vue.js and Quasar projects, building reusable components, managing application state, and optimizing responsive interfaces.',
    features: [
      'React component architecture',
      'TypeScript application development',
      'State management with Redux and Pinia',
      'Responsive, mobile-first UI development',
      'Large-dataset rendering',
      'REST API integration'
    ],
    skills: [
      { name: 'React.js', level: 92 },
      { name: 'TypeScript', level: 88 },
      { name: 'JavaScript', level: 92 },
      { name: 'Redux', level: 82 },
      { name: 'Vue.js', level: 78 },
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 88 }
    ],
    watermarks: ['react', 'typescript', 'javascript', 'vue']
  },
  {
    title: 'Backend & APIs',
    shortTitle: 'Backend',
    action: 'SERVER!',
    accentClass: 'bg-gradient-to-br from-anime-pink to-anime-violet',
    description: 'My backend experience includes Laravel and Spring Boot, with working knowledge of Node.js and Express.js. I integrate REST APIs and work across SQL and NoSQL databases, caching, and application services.',
    features: [
      'REST API development and integration',
      'SQL and NoSQL data access',
      'Redis caching strategies',
      'Authentication and authorization',
      'Backend-for-frontend collaboration',
      'Performance-aware API design'
    ],
    skills: [
      { name: 'Laravel', level: 85 },
      { name: 'PHP', level: 82 },
      { name: 'Spring Boot', level: 70 },
      { name: 'Node.js', level: 68 },
      { name: 'Express.js', level: 66 },
      { name: 'MySQL', level: 84 },
      { name: 'PostgreSQL', level: 76 },
      { name: 'MongoDB', level: 74 },
      { name: 'Redis', level: 72 }
    ],
    watermarks: ['laravel', 'spring', 'node', 'database']
  }
];

const supportGroups = [
  {
    title: 'Cloud & DevOps',
    action: 'GEAR!',
    accentClass: 'bg-gradient-to-br from-anime-amber to-anime-rose',
    skills: [
      { name: 'AWS S3', level: 80 },
      { name: 'AWS CloudWatch', level: 75 },
      { name: 'Docker', level: 70 },
      { name: 'GitHub Actions', level: 75 },
      { name: 'CI/CD', level: 78 }
    ]
  },
  {
    title: 'Performance & Quality',
    action: 'SHIP!',
    accentClass: 'bg-gradient-to-br from-anime-emerald to-anime-cyan',
    skills: [
      { name: 'Lazy loading', level: 85 },
      { name: 'Code splitting', level: 82 },
      { name: 'Core Web Vitals', level: 84 },
      { name: 'Jest', level: 78 },
      { name: 'Playwright', level: 72 }
    ]
  },
  {
    title: 'Build & Collaboration',
    action: 'EXTRA!',
    accentClass: 'bg-gradient-to-br from-anime-violet to-anime-pink',
    skills: [
      { name: 'Git', level: 92 },
      { name: 'Webpack', level: 82 },
      { name: 'npm', level: 90 },
      { name: 'GitHub Copilot', level: 80 },
      { name: 'Claude', level: 78 }
    ]
  }
];
</script>

<template>
  <div>
    <PageHeader
      title="Skills"
      eyebrow="Ability scan"
      action-word="LEVEL UP!"
      description="Over 9 years of experience across frontend engineering, backend APIs, cloud platforms, performance optimization, and delivery workflows. Here is the full technical arsenal."
      :watermarks="['react', 'database', 'cloud']"
    />

    <section
      v-for="(section, sectionIndex) in coreSkillSections"
      :key="section.title"
      class="section relative overflow-hidden transition-colors duration-300"
      :class="sectionIndex % 2 === 0 ? 'bg-paper' : 'border-y-[3px] border-ink bg-panel'"
    >
      <div class="pointer-events-none absolute inset-0 starscape-bg opacity-15"></div>
      <TechWatermarkField :icons="section.watermarks" />
      <div class="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full blur-3xl" :class="sectionIndex % 2 === 0 ? 'bg-anime-pink/20' : 'bg-anime-cyan/20'"></div>
      <div class="container relative grid items-center gap-10 lg:grid-cols-2">
        <div v-scroll-reveal :class="sectionIndex % 2 === 0 ? '' : 'lg:order-2'">
          <div class="anime-card p-6 md:p-8">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span class="anime-kicker">{{ section.shortTitle }}</span>
                <h2 class="mt-4 text-3xl md:text-4xl">{{ section.title }}</h2>
              </div>
              <span class="anime-burst -rotate-6 text-4xl md:text-5xl">{{ section.action }}</span>
            </div>

            <div class="mt-8 space-y-6">
              <div v-for="skill in section.skills" :key="skill.name" class="space-y-2">
                <div class="flex items-end justify-between gap-4">
                  <span class="text-sm font-extrabold uppercase tracking-wide text-ink">{{ skill.name }}</span>
                  <span class="font-display text-xl leading-none text-anime-pink">{{ skill.level }}%</span>
                </div>
                <div class="skill-bar-track">
                  <div class="skill-bar-thumb" :style="{ width: skill.level + '%' }"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-scroll-reveal="140" :class="sectionIndex % 2 === 0 ? '' : 'lg:order-1'">
          <div class="speech-bubble p-6 md:p-8">
            <div class="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl border-[3px] border-ink shadow-anime-sm" :class="section.accentClass">
              <span class="font-display text-2xl text-white">✦</span>
            </div>
            <span class="font-hand text-3xl font-bold text-anime-pink">technique notes</span>
            <h3 class="mt-3 text-3xl">{{ section.title }}</h3>
            <p class="mt-4 text-sm font-semibold leading-relaxed text-muted md:text-base">
              {{ section.description }}
            </p>
            <ul class="mt-6 grid gap-3 sm:grid-cols-2">
              <li v-for="feature in section.features" :key="feature" class="flex items-start gap-3">
                <span class="mt-1 h-3 w-3 shrink-0 rotate-45 rounded-sm border-2 border-ink bg-anime-cyan"></span>
                <span class="text-sm font-bold leading-relaxed text-ink">{{ feature }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section relative overflow-hidden bg-paper transition-colors duration-300">
      <div class="pointer-events-none absolute inset-0 aurora-bg opacity-80"></div>
      <TechWatermarkField :icons="['cloud', 'docker', 'git', 'testing', 'performance']" />
      <div class="container relative">
        <div v-scroll-reveal class="mx-auto max-w-3xl text-center">
          <span class="anime-kicker tilt-sticker">Support abilities</span>
          <h2 class="anime-title mt-5 text-3xl sm:text-4xl md:text-6xl">Support Loadout</h2>
          <div class="gradient-divider mx-auto mt-6"></div>
        </div>

        <div class="mt-12 grid gap-8 lg:grid-cols-3">
          <article
            v-for="(group, index) in supportGroups"
            :key="group.title"
            v-scroll-reveal="index * 100"
            class="anime-card anime-card-hover overflow-hidden"
            :class="index % 2 === 0 ? 'lg:[rotate:-1deg]' : 'lg:[rotate:1deg]'"
          >
            <div class="relative border-b-[3px] border-ink px-6 py-5 text-white" :class="group.accentClass">
              <div class="absolute inset-0 motionlines-bg opacity-20"></div>
              <div class="relative flex items-center justify-between gap-3">
                <h3 class="text-2xl text-white">{{ group.title }}</h3>
                <span class="font-display text-lg uppercase text-anime-amber">{{ group.action }}</span>
              </div>
            </div>
            <div class="space-y-6 p-6">
              <div v-for="skill in group.skills" :key="skill.name" class="space-y-2">
                <div class="flex items-center justify-between gap-4">
                  <span class="text-sm font-extrabold uppercase tracking-wide text-ink">{{ skill.name }}</span>
                  <span class="font-display text-lg leading-none text-anime-pink">{{ skill.level }}%</span>
                </div>
                <div class="skill-bar-track">
                  <div class="skill-bar-thumb" :style="{ width: skill.level + '%' }"></div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="relative overflow-hidden border-t-[3px] border-ink bg-gradient-to-br from-anime-amber via-anime-rose to-anime-pink py-16 text-[#241a3f]">
      <div class="pointer-events-none absolute inset-0 starscape-bg opacity-20"></div>
      <TechWatermarkField :icons="['code', 'api', 'cloud']" compact />
      <div class="container relative text-center" v-scroll-reveal>
        <span class="anime-kicker border-[#241a3f] shadow-none">Combo move</span>
        <h2 class="mx-auto mt-5 max-w-3xl font-display text-4xl uppercase leading-none tracking-normal md:text-6xl">
          Interested in my work?
        </h2>
        <p class="mx-auto mt-5 max-w-2xl text-base font-bold leading-relaxed md:text-lg">
          Check out my experience and projects to see how these skills perform in real-world adventures.
        </p>
        <div class="mt-9 flex flex-wrap justify-center gap-4">
          <NuxtLink to="/experience" class="btn btn-primary">
            Experience
          </NuxtLink>
          <NuxtLink to="/projects" class="btn border-[#241a3f] bg-panel text-ink">
            Projects
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
