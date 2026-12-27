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
  description: string;
  features: string[];
  skills: Skill[];
}

const coreSkillSections: CoreSkillSection[] = [
  {
    title: 'Backend Development',
    shortTitle: 'Backend',
    action: 'SERVER!',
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
    skills: [
      { name: 'PHP Unit Testing', level: 85 },
      { name: 'CI/CD Pipelines', level: 80 }
    ]
  },
  {
    title: 'Others',
    action: 'EXTRA!',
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
      eyebrow="Power level sheet"
      action-word="LEVEL UP!"
      description="Over 8 years of experience across backend systems, frontend interfaces, cloud platforms, and delivery workflows. Here is the full technical arsenal."
    />

    <section
      v-for="(section, sectionIndex) in coreSkillSections"
      :key="section.title"
      class="section transition-colors duration-300"
      :class="sectionIndex % 2 === 0 ? 'bg-paper' : 'border-y-[3px] border-ink bg-panel'"
    >
      <div class="container grid items-center gap-10 lg:grid-cols-2">
        <div :class="sectionIndex % 2 === 0 ? '' : 'lg:order-2'">
          <div class="manga-panel p-6 md:p-8">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span class="manga-kicker">{{ section.shortTitle }}</span>
                <h2 class="mt-4 text-5xl">{{ section.title }}</h2>
              </div>
              <span class="action-word -rotate-6 text-5xl md:text-6xl">{{ section.action }}</span>
            </div>

            <div class="mt-8 space-y-6">
              <div v-for="skill in section.skills" :key="skill.name" class="space-y-2">
                <div class="flex items-end justify-between gap-4">
                  <span class="text-sm font-extrabold uppercase tracking-wide text-ink">{{ skill.name }}</span>
                  <span class="font-display text-2xl leading-none text-manga-red">{{ skill.level }}%</span>
                </div>
                <div class="skill-bar-track">
                  <div class="skill-bar-thumb" :style="{ width: skill.level + '%' }"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div :class="sectionIndex % 2 === 0 ? '' : 'lg:order-1'">
          <div class="speech-bubble p-6 md:p-8">
            <span class="font-hand text-3xl font-bold text-manga-red">battle notes</span>
            <h3 class="mt-3 text-4xl">{{ section.title }}</h3>
            <p class="mt-4 text-sm font-semibold leading-relaxed text-muted md:text-base">
              {{ section.description }}
            </p>
            <ul class="mt-6 grid gap-3 sm:grid-cols-2">
              <li v-for="feature in section.features" :key="feature" class="flex items-start gap-3">
                <span class="mt-1 h-3 w-3 shrink-0 border-2 border-ink bg-manga-red"></span>
                <span class="text-sm font-bold leading-relaxed text-ink">{{ feature }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-paper transition-colors duration-300">
      <div class="container">
        <div class="mx-auto max-w-3xl text-center">
          <span class="manga-kicker rotate-sticker">Support techniques</span>
          <h2 class="manga-title mt-5 text-5xl md:text-7xl">Utility Belt</h2>
          <div class="ink-divider mx-auto mt-6"></div>
        </div>

        <div class="mt-12 grid gap-8 lg:grid-cols-3">
          <article
            v-for="(group, index) in supportGroups"
            :key="group.title"
            class="manga-panel manga-panel-hover overflow-hidden"
            :class="index % 2 === 0 ? 'lg:-rotate-1' : 'lg:rotate-1'"
          >
            <div class="relative border-b-[3px] border-ink bg-ink px-6 py-5 text-paper">
              <div class="absolute inset-0 halftone-bg opacity-10"></div>
              <div class="relative flex items-center justify-between gap-3">
                <h3 class="text-3xl text-paper">{{ group.title }}</h3>
                <span class="font-display text-2xl uppercase text-manga-yellow">{{ group.action }}</span>
              </div>
            </div>
            <div class="space-y-6 p-6">
              <div v-for="skill in group.skills" :key="skill.name" class="space-y-2">
                <div class="flex items-center justify-between gap-4">
                  <span class="text-sm font-extrabold uppercase tracking-wide text-ink">{{ skill.name }}</span>
                  <span class="font-display text-xl leading-none text-manga-red">{{ skill.level }}%</span>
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

    <section class="relative overflow-hidden border-t-[3px] border-ink bg-manga-yellow py-16 text-[#171717]">
      <div class="pointer-events-none absolute inset-0 halftone-bg opacity-20"></div>
      <div class="container relative text-center">
        <span class="manga-kicker border-[#171717] bg-[#171717] text-white shadow-none">Combo move</span>
        <h2 class="mx-auto mt-5 max-w-3xl font-display text-5xl uppercase leading-none tracking-wide md:text-7xl">
          Interested in my work?
        </h2>
        <p class="mx-auto mt-5 max-w-2xl text-base font-bold leading-relaxed md:text-lg">
          Check out my experience and projects to see how these skills perform in real-world battles.
        </p>
        <div class="mt-9 flex flex-wrap justify-center gap-4">
          <NuxtLink to="/experience" class="btn btn-primary">
            Experience
          </NuxtLink>
          <NuxtLink to="/projects" class="btn border-[#171717] bg-panel text-ink">
            Projects
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
