<script setup lang="ts">
import { useHead } from '#imports';
import PageHeader from '@/components/PageHeader.vue';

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
}

const coreSkillSections: CoreSkillSection[] = [
  {
    title: 'Backend Development',
    shortTitle: 'Backend',
    action: 'SERVER!',
    accentClass: 'bg-gradient-to-br from-anime-pink to-anime-violet',
    description: 'My core expertise lies in Laravel and PHP, where I have built numerous scalable applications. I have extensive experience with database systems including MySQL and MongoDB, along with performance optimization through Redis caching.',
    features: [
      'RESTful API development',
      'Database query optimization',
      'Caching strategies',
      'Authentication and authorization'
    ],
    skills: [
      { name: 'Laravel', level: 90 },
      { name: 'PHP', level: 95 },
      { name: 'MySQL', level: 85 },
      { name: 'MongoDB', level: 80 },
      { name: 'Redis', level: 75 },
      { name: 'Spring Boot', level: 50 },
      { name: 'Java', level: 50 }
    ]
  },
  {
    title: 'Frontend Development',
    shortTitle: 'Frontend',
    action: 'SPARK!',
    accentClass: 'bg-gradient-to-br from-anime-cyan to-anime-indigo',
    description: 'I specialize in Vue.js for building dynamic and responsive user interfaces. My experience ranges from creating custom components to managing complex application state and integrating with RESTful APIs.',
    features: [
      'Vue.js component development',
      'Responsive web design',
      'UI/UX implementation',
      'API integration'
    ],
    skills: [
      { name: 'Vue.js', level: 90 },
      { name: 'JavaScript', level: 88 },
      { name: 'HTML', level: 95 },
      { name: 'CSS', level: 85 }
    ]
  }
];

const supportGroups = [
  {
    title: 'Tools & Platforms',
    action: 'GEAR!',
    accentClass: 'bg-gradient-to-br from-anime-amber to-anime-rose',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'Jira', level: 85 },
      { name: 'AWS', level: 75 },
      { name: 'Laravel Echo Server', level: 80 },
      { name: 'Laravel Horizon', level: 80 }
    ]
  },
  {
    title: 'Testing & Deployment',
    action: 'SHIP!',
    accentClass: 'bg-gradient-to-br from-anime-emerald to-anime-cyan',
    skills: [
      { name: 'PHP Unit Testing', level: 85 },
      { name: 'CI/CD Pipelines', level: 80 }
    ]
  },
  {
    title: 'Others',
    action: 'EXTRA!',
    accentClass: 'bg-gradient-to-br from-anime-violet to-anime-pink',
    skills: [
      { name: 'Node.js', level: 80 }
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
      description="Over 8 years of experience across backend systems, frontend interfaces, cloud platforms, and delivery workflows. Here is the full technical arsenal."
    />

    <section
      v-for="(section, sectionIndex) in coreSkillSections"
      :key="section.title"
      class="section relative overflow-hidden transition-colors duration-300"
      :class="sectionIndex % 2 === 0 ? 'bg-paper' : 'border-y-[3px] border-ink bg-panel'"
    >
      <div class="pointer-events-none absolute inset-0 starscape-bg opacity-15"></div>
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
