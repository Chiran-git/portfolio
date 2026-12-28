<script setup lang="ts">
import { useHead } from '#imports';
import PageHeader from '@/components/PageHeader.vue';
import TechWatermarkField from '@/components/TechWatermarkField.vue';

useHead({
  title: 'Education - Chiranjeeb Gogoi'
});

const educations = [
  {
    degree: 'Masters of Computer Application',
    institution: 'Girijananda Chowdhury Institute of Management and Technology under University of Gauhati',
    duration: '2012 – 2015',
    result: '67.95%',
    description: 'Advanced studies in computer application with focus on software development, database management, and system analysis.'
  },
  {
    degree: 'Bachelor of Computer Application',
    institution: 'Sikkim Manipal University',
    duration: '2008 – 2011',
    result: '62.9%',
    description: 'Computer Applications education covering programming, data structures, and system design.'
  },
  {
    degree: 'Higher Secondary (Science)',
    institution: 'Swadeshi Academy Junior College',
    duration: '2005 – 2007',
    result: '52.3%',
    description: 'Science stream education.'
  },
  {
    degree: 'All India Secondary School Examination',
    institution: 'Guwahati Public School',
    duration: '1994 – 2004',
    result: '74.2%',
    description: 'Primary and secondary education with a strong academic foundation.'
  }
];
</script>

<template>
  <div>
    <PageHeader
      title="Education"
      eyebrow="Academic arc"
      action-word="TRAIN!"
      description="A strong educational foundation combined with practical experience shaped the technical expertise behind every project."
      :watermarks="['book', 'code', 'git']"
    />

    <section class="section relative overflow-hidden bg-paper transition-colors duration-300">
      <div class="pointer-events-none absolute inset-0 aurora-bg opacity-70"></div>
      <TechWatermarkField :icons="['book', 'code', 'database']" compact />
      <span class="pointer-events-none absolute right-[12%] top-16 animate-sparkle font-display text-4xl text-anime-cyan">✦</span>
      <div class="container relative">
        <div v-scroll-reveal class="mx-auto max-w-3xl text-center">
          <span class="anime-kicker tilt-sticker-reverse">Training montage</span>
          <h2 class="anime-title mt-5 text-3xl sm:text-4xl md:text-6xl">Academic Background</h2>
          <div class="gradient-divider mx-auto mt-6"></div>
        </div>

        <div class="relative mx-auto mt-14 max-w-5xl">
          <div class="absolute bottom-0 left-5 top-0 w-1.5 rounded-full bg-gradient-to-b from-anime-pink via-anime-amber to-anime-cyan md:left-1/2 md:-translate-x-1/2"></div>

          <div class="space-y-12">
            <article
              v-for="(edu, index) in educations"
              :key="edu.degree"
              v-scroll-reveal="index * 90"
              class="relative pl-16 md:w-1/2"
              :class="index % 2 === 0 ? 'md:pl-0 md:pr-14' : 'md:ml-auto md:pl-14'"
            >
              <div
                class="episode-badge absolute left-0 top-0"
                :class="index % 2 === 0 ? 'md:left-auto md:-right-6' : 'md:-left-6'"
              >
                {{ index + 1 }}
              </div>

              <div class="anime-card anime-card-hover p-6" :class="index % 2 === 0 ? 'md:[rotate:-1deg]' : 'md:[rotate:1deg]'">
                <div class="mb-5 h-2 rounded-full bg-gradient-to-r from-anime-pink via-anime-violet to-anime-cyan"></div>
                <span class="anime-chip anime-chip-accent">{{ edu.duration }}</span>
                <h3 class="mt-5 text-2xl leading-tight">{{ edu.degree }}</h3>
                <p class="mt-2 font-hand text-3xl font-bold text-anime-pink">{{ edu.institution }}</p>
                <p class="mt-3 text-xs font-extrabold uppercase tracking-widest text-muted">Score: {{ edu.result }}</p>
                <p class="mt-4 text-sm font-semibold leading-relaxed text-muted">{{ edu.description }}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="relative overflow-hidden border-y-[3px] border-ink bg-panel py-16 transition-colors duration-300 md:py-20">
      <div class="pointer-events-none absolute inset-0 starscape-bg opacity-20"></div>
      <TechWatermarkField :icons="['git', 'testing', 'performance']" compact />
      <div class="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-anime-pink/20 blur-3xl"></div>
      <div class="container relative">
        <div v-scroll-reveal class="speech-bubble mx-auto max-w-4xl p-6 text-center md:p-8">
          <span class="anime-kicker">Ongoing training</span>
          <h2 class="anime-title mt-5 text-3xl md:text-5xl">Learning never really stops</h2>
          <p class="mx-auto mt-5 max-w-2xl text-base font-semibold leading-relaxed text-muted md:text-lg">
            Formal education built the foundation; years of production work, architectural discussions,
            mentoring, and hands-on problem solving keep the skill set evolving.
          </p>
          <p class="mt-4 font-hand text-3xl font-bold text-anime-pink">always leveling up!</p>
        </div>
      </div>
    </section>

    <section class="relative overflow-hidden bg-paper py-16 transition-colors duration-300 md:py-20">
      <div class="pointer-events-none absolute inset-0 aurora-bg opacity-70"></div>
      <TechWatermarkField :icons="['code', 'mobile', 'cloud']" compact />
      <div class="container relative text-center" v-scroll-reveal>
        <span class="anime-kicker tilt-sticker">Next episode</span>
        <h2 class="anime-title mx-auto mt-5 max-w-3xl text-3xl sm:text-4xl md:text-6xl">Want to see my work?</h2>
        <p class="mx-auto mt-5 max-w-2xl text-base font-semibold leading-relaxed text-muted md:text-lg">
          Check out the projects I have worked on throughout my career.
        </p>
        <NuxtLink to="/projects" class="btn btn-primary mt-9">
          Open project quests
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
