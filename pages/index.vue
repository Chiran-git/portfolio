<script setup lang="ts">
import { useHead } from '#imports';
import heroRoadImage from '~/assets/images/hero-manga.webp';
import portraitImage from '~/assets/images/portrait-manga.webp';

useHead({
  title: 'Chiranjeeb Gogoi - Software Engineer'
});

const summaryPanels = [
  {
    title: 'Scalable systems',
    text: 'A result-oriented Software Engineer with over 8 years of experience in application development, specializing in backend and frontend technologies such as Laravel, PHP, Vue.js, and MySQL.'
  },
  {
    title: 'Cloud & collaboration',
    text: 'Proficient in Agile methodologies, Git version control, and cloud-based services like AWS, with a focus on performance and reliable delivery.'
  },
  {
    title: 'Craftsmanship',
    text: 'Dedicated to writing clean, maintainable, and testable code while mentoring developers and contributing to architectural decisions.'
  }
];

const skillPreviews = [
  {
    title: 'Backend',
    action: 'POWER!',
    items: ['Laravel', 'PHP', 'Spring Boot'],
    description: 'APIs, databases, caching, authentication, and application architecture.'
  },
  {
    title: 'Frontend',
    action: 'FLASH!',
    items: ['Vue.js', 'JavaScript', 'HTML/CSS'],
    description: 'Responsive interfaces, reusable components, and thoughtful user experiences.'
  },
  {
    title: 'Tools',
    action: 'BOOST!',
    items: ['Git', 'AWS', 'Jira'],
    description: 'Version control, cloud platforms, delivery pipelines, and Agile workflows.'
  }
];
</script>

<template>
  <div>
    <section class="relative overflow-hidden border-b-[3px] border-ink bg-paper py-14 transition-colors duration-300 md:py-20">
      <div class="pointer-events-none absolute inset-0 halftone-bg opacity-25"></div>
      <div class="pointer-events-none absolute inset-x-0 top-0 h-3 diagonal-ink-bg opacity-80"></div>

      <div class="container relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <span class="manga-kicker rotate-sticker">Chapter 01: Origin story</span>
          <h1 class="manga-title mt-7 text-6xl sm:text-7xl lg:text-8xl xl:text-9xl">
            Hello, I'm
            <span class="mt-2 block text-manga-red">Chiranjeeb Gogoi</span>
          </h1>
          <p class="mt-5 font-hand text-4xl font-bold text-ink md:text-5xl">
            Software Engineer, full-stack problem solver
          </p>

          <div class="speech-bubble mt-9 max-w-2xl p-6">
            <p class="text-base font-semibold leading-relaxed text-muted md:text-lg">
              A result-oriented Software Engineer with over 8 years of experience in application development,
              specializing in backend and frontend technologies.
            </p>
          </div>

          <div class="mt-11 flex flex-wrap gap-4">
            <NuxtLink to="/projects" class="btn btn-primary">
              See the missions
            </NuxtLink>
            <NuxtLink to="/contact" class="btn btn-secondary">
              Start a team-up
            </NuxtLink>
          </div>

          <div class="mt-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
            <div class="manga-panel-flat px-4 py-3 text-center shadow-manga-sm">
              <p class="font-display text-3xl text-manga-red">8+</p>
              <p class="text-xs font-extrabold uppercase tracking-widest text-muted">Years building</p>
            </div>
            <div class="manga-panel-flat px-4 py-3 text-center shadow-manga-sm">
              <p class="font-display text-3xl text-manga-red">Full</p>
              <p class="text-xs font-extrabold uppercase tracking-widest text-muted">Stack range</p>
            </div>
            <div class="manga-panel-flat px-4 py-3 text-center shadow-manga-sm">
              <p class="font-display text-3xl text-manga-red">AWS</p>
              <p class="text-xs font-extrabold uppercase tracking-widest text-muted">Cloud ready</p>
            </div>
          </div>
        </div>

        <div class="relative mx-auto w-full max-w-md lg:max-w-none">
          <div class="speedlines-bg absolute -left-5 top-8 h-full w-full border-[3px] border-ink opacity-70"></div>

          <div class="manga-panel manga-panel-hover relative overflow-hidden">
            <img
              :src="portraitImage"
              alt="Portrait of Chiranjeeb Gogoi"
              class="manga-photo h-[430px] w-full object-cover object-top sm:h-[520px]"
            />
            <div class="flex items-center justify-between border-t-[3px] border-ink bg-ink px-5 py-4 text-paper">
              <span class="font-display text-2xl uppercase tracking-wide">The protagonist</span>
              <span class="font-hand text-2xl font-bold">since 2017</span>
            </div>
          </div>

          <div class="rotate-sticker-reverse absolute -right-3 top-6 border-[3px] border-ink bg-manga-yellow px-4 py-2 font-display text-2xl uppercase tracking-wide text-[#171717] shadow-manga-sm sm:-right-6">
            8+ years!
          </div>
          <div class="absolute -left-5 bottom-24 hidden -rotate-12 sm:block">
            <span class="action-word text-6xl">BUILD!</span>
          </div>

          <figure class="absolute -bottom-9 -left-8 hidden w-44 rotate-[-7deg] border-[3px] border-ink bg-panel shadow-manga-sm md:block">
            <img :src="heroRoadImage" alt="Motorcycle journey through green hills" class="manga-photo h-28 w-full object-cover" />
            <figcaption class="border-t-2 border-ink px-3 py-2 text-center font-hand text-xl font-bold text-ink">
              off-duty arc
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="section bg-paper transition-colors duration-300">
      <div class="container">
        <div class="mx-auto max-w-3xl text-center">
          <span class="manga-kicker rotate-sticker-reverse">Character sheet</span>
          <h2 class="manga-title mt-5 text-5xl md:text-7xl">Professional Summary</h2>
          <div class="ink-divider mx-auto mt-6"></div>
        </div>

        <div class="mt-12 grid gap-8 md:grid-cols-3">
          <article
            v-for="(panel, index) in summaryPanels"
            :key="panel.title"
            class="manga-panel manga-panel-hover p-6"
            :class="index % 2 === 0 ? 'md:-rotate-1' : 'md:rotate-1'"
          >
            <div class="chapter-tag">{{ index + 1 }}</div>
            <h3 class="mt-5 text-3xl">{{ panel.title }}</h3>
            <p class="mt-4 text-sm font-semibold leading-relaxed text-muted">
              {{ panel.text }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="section relative overflow-hidden border-y-[3px] border-ink bg-panel transition-colors duration-300">
      <div class="pointer-events-none absolute inset-0 speedlines-bg opacity-10"></div>
      <div class="container relative">
        <div class="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span class="manga-kicker">Special moves</span>
            <h2 class="manga-title mt-5 text-5xl md:text-7xl">Skills Arsenal</h2>
          </div>
          <NuxtLink to="/skills" class="btn btn-outline">
            Open full power sheet
          </NuxtLink>
        </div>

        <div class="mt-12 grid gap-8 md:grid-cols-3">
          <article
            v-for="(group, index) in skillPreviews"
            :key="group.title"
            class="manga-panel manga-panel-hover overflow-hidden"
          >
            <div class="relative flex h-28 items-center justify-center overflow-hidden border-b-[3px] border-ink" :class="index === 1 ? 'bg-manga-yellow' : 'bg-manga-red'">
              <div class="absolute inset-0 speedlines-bg opacity-25"></div>
              <span class="action-word relative text-5xl" :class="index === 1 ? 'text-manga-red' : 'text-white'">{{ group.action }}</span>
            </div>
            <div class="p-6">
              <h3 class="text-4xl">{{ group.title }}</h3>
              <p class="mt-3 min-h-16 text-sm font-semibold leading-relaxed text-muted">
                {{ group.description }}
              </p>
              <div class="mt-5 flex flex-wrap gap-2">
                <span v-for="item in group.items" :key="item" class="manga-chip">
                  {{ item }}
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="relative overflow-hidden bg-manga-red py-16 text-white md:py-20">
      <div class="pointer-events-none absolute inset-0 speedlines-bg opacity-25"></div>
      <div class="container relative text-center">
        <span class="inline-block border-2 border-white bg-[#171717] px-3 py-1 font-display text-sm uppercase tracking-widest text-white shadow-[4px_4px_0_#ffd23f]">
          Next issue
        </span>
        <h2 class="mx-auto mt-6 max-w-4xl font-display text-5xl uppercase leading-none tracking-wide text-white md:text-7xl">
          Ready for the next chapter?
        </h2>
        <p class="mx-auto mt-5 max-w-2xl text-base font-semibold leading-relaxed text-white/90 md:text-lg">
          Interested in working together? Reach out for collaborations, difficult backend puzzles,
          Vue.js interfaces, or just a friendly hello.
        </p>
        <div class="mt-9 flex flex-wrap justify-center gap-4">
          <NuxtLink to="/contact" class="btn btn-secondary">
            Get in touch
          </NuxtLink>
          <NuxtLink to="/experience" class="btn border-white bg-transparent text-white shadow-[5px_5px_0_#171717]">
            Read the journey
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
