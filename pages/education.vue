<script setup lang="ts">
import { useHead } from '#imports';
import PageHeader from '@/components/PageHeader.vue';

useHead({
  title: 'Education - Chiranjeeb Gogoi'
});

const educations = [
  {
    degree: 'Masters of Computer Application',
    institution: 'Gauhati University',
    duration: '2012 – 2015',
    description: 'Advanced studies in computer application with focus on software development, database management, and system analysis.'
  },
  {
    degree: 'Bachelor of Computer Application',
    institution: 'Sikkim Manipal University',
    duration: '2008 – 2011',
    description: 'Fundamental education in computer science covering programming, data structures, and system design.'
  },
  {
    degree: 'Higher Secondary (Science)',
    institution: 'Swadeshi Academy Junior College',
    duration: '2005 – 2007',
    description: 'Science stream with focus on Physics, Chemistry, and Mathematics.'
  },
  {
    degree: 'All India Senior Secondary Examination',
    institution: 'Guwahati Public School',
    duration: '1994 – 2004',
    description: 'Primary and secondary education with strong foundation in science and mathematics.'
  }
];
</script>

<template>
  <div>
    <PageHeader
      title="Education"
      eyebrow="Academic arc"
      action-word="STUDY!"
      description="A strong educational foundation combined with practical experience shaped the technical expertise behind every project."
    />

    <section class="section bg-paper transition-colors duration-300">
      <div class="container">
        <div class="mx-auto max-w-3xl text-center">
          <span class="manga-kicker rotate-sticker-reverse">Training montage</span>
          <h2 class="manga-title mt-5 text-5xl md:text-7xl">Academic Background</h2>
          <div class="ink-divider mx-auto mt-6"></div>
        </div>

        <div class="relative mx-auto mt-14 max-w-5xl">
          <div class="absolute bottom-0 left-5 top-0 w-1 bg-ink md:left-1/2 md:-translate-x-1/2"></div>

          <div class="space-y-12">
            <article
              v-for="(edu, index) in educations"
              :key="edu.degree"
              class="relative pl-16 md:w-1/2"
              :class="index % 2 === 0 ? 'md:pl-0 md:pr-14' : 'md:ml-auto md:pl-14'"
            >
              <div
                class="chapter-tag absolute left-0 top-0"
                :class="index % 2 === 0 ? 'md:left-auto md:-right-6' : 'md:-left-6'"
              >
                {{ index + 1 }}
              </div>

              <div class="manga-panel manga-panel-hover p-6" :class="index % 2 === 0 ? 'md:-rotate-1' : 'md:rotate-1'">
                <span class="manga-chip manga-chip-accent">{{ edu.duration }}</span>
                <h3 class="mt-5 text-3xl leading-tight">{{ edu.degree }}</h3>
                <p class="mt-2 font-hand text-3xl font-bold text-manga-red">{{ edu.institution }}</p>
                <p class="mt-4 text-sm font-semibold leading-relaxed text-muted">{{ edu.description }}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="relative overflow-hidden border-y-[3px] border-ink bg-panel py-16 transition-colors duration-300 md:py-20">
      <div class="pointer-events-none absolute inset-0 halftone-bg opacity-20"></div>
      <div class="container relative">
        <div class="speech-bubble mx-auto max-w-4xl p-6 text-center md:p-8">
          <span class="manga-kicker">Ongoing training</span>
          <h2 class="manga-title mt-5 text-4xl md:text-6xl">Learning never really stops</h2>
          <p class="mx-auto mt-5 max-w-2xl text-base font-semibold leading-relaxed text-muted md:text-lg">
            Formal education built the foundation; years of production work, architectural discussions,
            mentoring, and hands-on problem solving keep the skill set evolving.
          </p>
          <p class="mt-4 font-hand text-3xl font-bold text-manga-red">always leveling up!</p>
        </div>
      </div>
    </section>

    <section class="bg-paper py-16 transition-colors duration-300 md:py-20">
      <div class="container text-center">
        <span class="manga-kicker rotate-sticker">Next chapter</span>
        <h2 class="manga-title mx-auto mt-5 max-w-3xl text-5xl md:text-7xl">Want to see my work?</h2>
        <p class="mx-auto mt-5 max-w-2xl text-base font-semibold leading-relaxed text-muted md:text-lg">
          Check out the projects I have worked on throughout my career.
        </p>
        <NuxtLink to="/projects" class="btn btn-primary mt-9">
          Open project files
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
