<script setup lang="ts">
import { useHead } from '#imports';
import TechWatermarkField from '@/components/TechWatermarkField.vue';
import heroRoadImage from '~/assets/images/hero-anime.webp';
import portraitImage from '~/assets/images/portrait-forest.webp';

useHead({
  title: 'Chiranjeeb Gogoi - Full Stack Engineer'
});

const heroStats = [
  { value: '9+', label: 'Years building' },
  { value: 'React', label: 'Frontend focus' },
  { value: 'AWS', label: 'Cloud ready' }
];

const summaryPanels = [
  {
    title: 'Frontend engineering',
    text: 'Full Stack Engineer with 9+ years of experience across aviation, agri-tech, and enterprise communication, specializing in React, TypeScript, and JavaScript.'
  },
  {
    title: 'Full-stack systems',
    text: 'Backend experience across Laravel and Spring Boot, with working knowledge of Node.js, Express.js, SQL and NoSQL databases, Redis caching, and REST API integration.'
  },
  {
    title: 'Performance & teams',
    text: 'Focused on responsive interfaces, lazy loading, code splitting, Core Web Vitals, large-dataset rendering, and collaboration with distributed global teams.'
  }
];

const skillPreviews = [
  {
    title: 'Frontend',
    action: 'FLASH!',
    artClass: 'bg-gradient-to-br from-anime-amber to-anime-rose',
    burstClass: 'text-[#241a3f]',
    items: ['React.js', 'TypeScript', 'JavaScript'],
    description: 'Reusable components, state management, responsive interfaces, and performance-focused user experiences.'
  },
  {
    title: 'Backend',
    action: 'SURGE!',
    artClass: 'bg-gradient-to-br from-anime-pink to-anime-violet',
    burstClass: 'text-white',
    items: ['Laravel', 'Spring Boot', 'Node.js'],
    description: 'REST APIs, SQL and NoSQL databases, caching, authentication, and application architecture.'
  },
  {
    title: 'Cloud & quality',
    action: 'BOOST!',
    artClass: 'bg-gradient-to-br from-anime-cyan to-anime-indigo',
    burstClass: 'text-white',
    items: ['AWS', 'Docker', 'Playwright'],
    description: 'Cloud services, CI/CD, testing, debugging, and reliable cross-browser delivery.'
  }
];
</script>

<template>
  <div>
    <section class="relative overflow-hidden border-b-[3px] border-ink bg-paper py-14 transition-colors duration-300 md:py-20">
      <div class="pointer-events-none absolute inset-0 starscape-bg opacity-25"></div>
      <div class="pointer-events-none absolute inset-0 aurora-bg"></div>
      <TechWatermarkField :icons="['react', 'typescript', 'cloud']" compact />
      <div class="pointer-events-none absolute inset-x-0 top-0 h-3 rainbow-sweep-bg opacity-90"></div>
      <span class="pointer-events-none absolute left-[6%] top-20 animate-sparkle font-display text-4xl text-anime-pink">✦</span>
      <span class="pointer-events-none absolute bottom-16 left-[42%] animate-sparkle font-display text-3xl text-anime-cyan">✧</span>
      <span class="pointer-events-none absolute right-[8%] top-28 hidden animate-float font-display text-5xl text-anime-violet/70 md:block">✦</span>

      <div class="container relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div v-scroll-reveal>
          <span class="anime-kicker tilt-sticker">Episode 01: Hero opening</span>
          <h1 class="anime-title mt-7 text-4xl sm:text-6xl lg:text-7xl xl:text-8xl">
            Hello, I'm
            <span class="mt-2 block text-anime-pink">Chiranjeeb Gogoi</span>
          </h1>
          <p class="mt-5 font-hand text-4xl font-bold text-ink md:text-5xl">
            Full Stack Engineer, building responsive web applications
          </p>

          <div class="speech-bubble mt-9 max-w-2xl p-6">
            <p class="text-base font-semibold leading-relaxed text-muted md:text-lg">
              Full Stack Engineer with 9+ years of experience building web applications across aviation,
              agri-tech, and enterprise communication domains.
            </p>
          </div>

          <div class="mt-11 flex flex-wrap gap-4">
            <NuxtLink to="/projects" class="btn btn-primary">
              See the quests
            </NuxtLink>
            <NuxtLink to="/contact" class="btn btn-secondary">
              Start a team-up
            </NuxtLink>
          </div>

          <div class="mt-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
            <div
              v-for="(stat, index) in heroStats"
              :key="stat.label"
              v-scroll-reveal="180 + index * 90"
              class="anime-card-flat px-4 py-3 text-center shadow-anime-sm"
            >
              <p class="font-display text-2xl text-anime-pink">{{ stat.value }}</p>
              <p class="mt-1 text-xs font-extrabold uppercase tracking-widest text-muted">{{ stat.label }}</p>
            </div>
          </div>
        </div>

        <div v-scroll-reveal="160" class="relative mx-auto w-full max-w-md lg:max-w-none">
          <div class="motionlines-bg absolute -left-5 top-8 h-full w-full rounded-[2rem] border-[3px] border-ink opacity-55"></div>
          <div class="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-anime-cyan/40 blur-2xl"></div>
          <div class="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-anime-pink/40 blur-2xl"></div>

          <div class="anime-card anime-card-hover relative z-10 overflow-hidden rounded-[2rem]">
            <img
              :src="portraitImage"
              alt="Chiranjeeb Gogoi standing among tall forest trees"
              class="anime-photo h-[430px] w-full object-cover object-bottom sm:h-[520px]"
            />
            <div class="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-anime-cyan/35 to-transparent"></div>
            <div class="flex items-center justify-between border-t-[3px] border-ink bg-[#171b4d] px-5 py-4 text-white">
              <span class="font-display text-base uppercase tracking-wide sm:text-lg">Main character</span>
              <span class="font-hand text-xl font-bold sm:text-2xl">since 2017</span>
            </div>
          </div>

          <div class="tilt-sticker-reverse absolute -right-3 top-6 z-20 rounded-full border-[3px] border-ink bg-anime-amber px-4 py-2 font-display text-lg uppercase tracking-wide text-[#241a3f] shadow-anime-sm sm:-right-6">
            9+ years!
          </div>
          <div class="absolute -left-16 top-24 z-20 hidden -rotate-12 sm:block">
            <span class="anime-burst animate-float text-5xl">BUILD!</span>
          </div>

          <figure class="absolute -bottom-9 -left-24 z-0 hidden w-44 rotate-[-7deg] overflow-hidden rounded-3xl border-[3px] border-ink bg-panel shadow-anime-sm md:block">
            <img :src="heroRoadImage" alt="Motorcycle journey through green hills" class="anime-photo h-28 w-full object-cover" />
            <figcaption class="border-t-2 border-ink px-3 py-2 text-center font-hand text-xl font-bold text-ink">
              off-duty arc
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="section relative overflow-hidden bg-paper transition-colors duration-300">
      <TechWatermarkField :icons="['code', 'api', 'performance']" compact />
      <div class="container relative">
        <div v-scroll-reveal class="mx-auto max-w-3xl text-center">
          <span class="anime-kicker tilt-sticker-reverse">Hero stats</span>
          <h2 class="anime-title mt-5 text-3xl sm:text-4xl md:text-6xl">Professional Summary</h2>
          <div class="gradient-divider mx-auto mt-6"></div>
        </div>

        <div class="mt-12 grid gap-8 md:grid-cols-3">
          <article
            v-for="(panel, index) in summaryPanels"
            :key="panel.title"
            v-scroll-reveal="index * 100"
            class="anime-card anime-card-hover p-6"
            :class="index % 2 === 0 ? 'md:[rotate:-1deg]' : 'md:[rotate:1deg]'"
          >
            <div class="episode-badge">{{ index + 1 }}</div>
            <h3 class="mt-5 text-2xl">{{ panel.title }}</h3>
            <p class="mt-4 text-sm font-semibold leading-relaxed text-muted">
              {{ panel.text }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="section relative overflow-hidden border-y-[3px] border-ink bg-panel transition-colors duration-300">
      <div class="pointer-events-none absolute inset-0 motionlines-bg opacity-10"></div>
      <TechWatermarkField :icons="['vue', 'laravel', 'docker']" compact />
      <div class="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-anime-cyan/20 blur-3xl"></div>
      <div class="container relative">
        <div v-scroll-reveal class="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span class="anime-kicker">Signature techniques</span>
            <h2 class="anime-title mt-5 text-3xl sm:text-4xl md:text-6xl">Skills Arsenal</h2>
          </div>
          <NuxtLink to="/skills" class="btn btn-outline">
            Open full ability sheet
          </NuxtLink>
        </div>

        <div class="mt-12 grid gap-8 md:grid-cols-3">
          <article
            v-for="(group, index) in skillPreviews"
            :key="group.title"
            v-scroll-reveal="index * 100"
            class="anime-card anime-card-hover overflow-hidden"
          >
            <div class="relative flex h-28 items-center justify-center overflow-hidden border-b-[3px] border-ink" :class="group.artClass">
              <div class="absolute inset-0 motionlines-bg opacity-25"></div>
              <span class="absolute left-4 top-4 animate-sparkle font-display text-2xl text-white/80">✦</span>
              <span class="anime-burst relative text-4xl" :class="group.burstClass">{{ group.action }}</span>
            </div>
            <div class="p-6">
              <h3 class="text-3xl">{{ group.title }}</h3>
              <p class="mt-3 min-h-16 text-sm font-semibold leading-relaxed text-muted">
                {{ group.description }}
              </p>
              <div class="mt-5 flex flex-wrap gap-2">
                <span v-for="item in group.items" :key="item" class="anime-chip">
                  {{ item }}
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="relative overflow-hidden border-t-[3px] border-ink bg-gradient-to-br from-anime-pink via-anime-violet to-anime-indigo py-16 text-white md:py-20">
      <div class="pointer-events-none absolute inset-0 motionlines-bg opacity-25"></div>
      <TechWatermarkField :icons="['chat', 'cloud', 'mobile']" tone="light" compact />
      <div class="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-white/15 blur-3xl"></div>
      <div class="container relative text-center" v-scroll-reveal>
        <span class="inline-block rounded-full border-2 border-white bg-[#171b4d] px-4 py-1.5 font-display text-xs uppercase tracking-widest text-white shadow-[4px_4px_0_#22d3ee]">
          Next episode
        </span>
        <h2 class="mx-auto mt-6 max-w-4xl font-display text-4xl uppercase leading-none tracking-normal text-white md:text-6xl">
          Ready for the next episode?
        </h2>
        <p class="mx-auto mt-5 max-w-2xl text-base font-semibold leading-relaxed text-white/90 md:text-lg">
          Interested in working together? Reach out for collaborations, difficult full-stack puzzles,
          high-performance frontend interfaces, or just a friendly hello.
        </p>
        <div class="mt-9 flex flex-wrap justify-center gap-4">
          <NuxtLink to="/contact" class="btn btn-secondary">
            Get in touch
          </NuxtLink>
          <NuxtLink to="/experience" class="btn border-white bg-transparent text-white shadow-[5px_5px_0_#171b4d]">
            Read the journey
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
