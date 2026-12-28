<script setup lang="ts">
import { useHead } from '#imports';
import PageHeader from '@/components/PageHeader.vue';
import TechWatermarkField from '@/components/TechWatermarkField.vue';

useHead({
  title: 'Experience - Chiranjeeb Gogoi'
});

const competencies = [
  {
    title: 'Frontend Engineering',
    description: 'React, TypeScript, and JavaScript, with working knowledge of Vue.js, Quasar, Redux, and Pinia.'
  },
  {
    title: 'Full-stack Development',
    description: 'Laravel and Spring Boot experience, plus working knowledge of Node.js and Express.js.'
  },
  {
    title: 'Performance Optimization',
    description: 'Lazy loading, code splitting, Core Web Vitals, responsive design, and large-dataset rendering.'
  },
  {
    title: 'Global Collaboration',
    description: 'Experience with distributed product and engineering teams across Israel, the Netherlands, the United States, and India.'
  },
  {
    title: 'Cloud & Delivery',
    description: 'AWS S3, CloudWatch, Docker, GitHub Actions, CI/CD, testing, and cross-browser compatibility.'
  }
];

const experiences = [
  {
    company: 'Successive Digital',
    location: 'Noida, Uttar Pradesh',
    role: 'Specialist Engineer',
    period: 'Jan 2024 – Present',
    description: [
      'Develop enterprise-scale web application interfaces using React/Vue and TypeScript, focused on reusable components and maintainable UI architecture.',
      'Collaborate with UX designers to deliver responsive, mobile-first interfaces.',
      'Integrate REST APIs and implement application state management.',
      'Contribute to application development involving Spring Boot, Express.js, MySQL, Redis, and MongoDB.'
    ],
    technologies: ['React', 'TypeScript', 'Vue.js', 'Spring Boot', 'Express.js', 'MySQL', 'Redis', 'MongoDB']
  },
  {
    company: 'CAE Inc.',
    location: 'Pune, Maharashtra',
    role: 'Senior Software Engineer',
    period: 'Jan 2023 – Dec 2023',
    description: [
      'Developed production-grade React applications and scalable UI modules using React and TypeScript for aviation professionals.',
      'Worked on application responsiveness and cross-device compatibility.',
      'Integrated APIs and collaborated with backend, DevOps, and QA teams.',
      'Worked in AWS environments using S3 and CloudWatch.'
    ],
    technologies: ['React', 'TypeScript', 'AWS S3', 'CloudWatch']
  },
  {
    company: 'ValueFirst',
    location: 'Gurugram, Haryana',
    role: 'Senior Software Engineer',
    period: 'Feb 2021 – Dec 2022',
    description: [
      'Built real-time, data-driven web applications using Vue.js for an enterprise communication platform.',
      'Developed UI capabilities for communication workflows and integrated APIs.',
      'Implemented real-time updates using frontend patterns aligned with the platform\'s messaging functionality.',
      'Contributed to improvements in system responsiveness and user experience.'
    ],
    technologies: ['Vue.js', 'Laravel', 'Redis', 'MongoDB', 'Laravel Echo Server']
  },
  {
    company: 'Ranium Systems Pvt Ltd',
    location: 'Nagpur, Maharashtra',
    role: 'Software Engineer',
    period: 'Mar 2019 – Nov 2020',
    description: [
      'Developed web applications using Vue.js and Laravel.',
      'Built dynamic UI components and integrated backend APIs.',
      'Contributed to application performance and usability improvements.'
    ],
    technologies: ['Vue.js', 'Laravel', 'API Development']
  },
  {
    company: 'Ekodus Technologies Pvt Ltd',
    location: 'Guwahati, Assam',
    role: 'Software Developer, UI',
    period: 'Apr 2018 – Dec 2018',
    description: [
      'Developed user interfaces and customized WordPress themes and templates.'
    ],
    technologies: ['WordPress', 'HTML', 'CSS', 'JavaScript']
  },
  {
    company: 'Shass Information and Quality Engineering Services',
    location: 'Guwahati, Assam',
    role: 'Software Developer',
    period: 'Jan 2017 – Jan 2018',
    description: [
      'Worked on in-house web application projects using Laravel and MySQL.'
    ],
    technologies: ['Laravel', 'MySQL']
  }
];
</script>

<template>
  <div>
    <PageHeader
      title="Experience"
      eyebrow="The journey so far"
      action-word="BATTLE!"
      description="With over 9 years of experience across aviation, agri-tech, and enterprise communication, I have worked with global teams and modern full-stack technologies. This is the professional arc so far."
      :watermarks="['spring', 'cloud', 'git']"
    />

    <section class="section relative overflow-hidden bg-paper transition-colors duration-300">
      <div class="pointer-events-none absolute inset-0 aurora-bg opacity-75"></div>
      <TechWatermarkField :icons="['react', 'vue', 'laravel', 'database', 'cloud']" />
      <div class="container relative">
        <div v-scroll-reveal class="speech-bubble mx-auto max-w-5xl p-6 md:p-8">
          <span class="anime-kicker">Professional summary</span>
          <p class="mt-6 text-base font-semibold leading-relaxed text-muted md:text-lg">
            Full Stack Engineer with 9+ years of web development experience building and supporting applications
            across aviation, agri-tech, and enterprise communication domains. Experienced in frontend engineering
            with React, TypeScript, and JavaScript, with additional working knowledge of Vue.js and Quasar.
          </p>
          <p class="mt-4 text-base font-semibold leading-relaxed text-muted md:text-lg">
            Backend experience includes Laravel and Spring Boot, alongside knowledge of Node.js and Express.js,
            REST API integration, SQL and NoSQL databases, performance optimization, and distributed team collaboration.
          </p>
        </div>

        <div class="mt-20">
          <div v-scroll-reveal class="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span class="anime-kicker tilt-sticker-reverse">Core competencies</span>
              <h2 class="anime-title mt-5 text-3xl sm:text-4xl md:text-6xl">Ability Set</h2>
            </div>
            <span class="anime-burst hidden -rotate-6 text-5xl lg:block">COMBO!</span>
          </div>

          <div class="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            <article
              v-for="(competency, index) in competencies"
              :key="competency.title"
              v-scroll-reveal="index * 80"
              class="anime-card anime-card-hover p-5"
              :class="index % 2 === 0 ? 'xl:[rotate:-1deg]' : 'xl:[rotate:1deg]'"
            >
              <div class="mb-5 h-2 rounded-full bg-gradient-to-r from-anime-pink via-anime-amber to-anime-cyan"></div>
              <span class="font-display text-3xl text-anime-pink">0{{ index + 1 }}</span>
              <h3 class="mt-4 text-xl leading-tight">{{ competency.title }}</h3>
              <p class="mt-3 text-sm font-semibold leading-relaxed text-muted">{{ competency.description }}</p>
            </article>
          </div>
        </div>

        <div class="mt-20">
          <div v-scroll-reveal>
            <span class="anime-kicker">Work experience</span>
            <h2 class="anime-title mt-5 text-3xl sm:text-4xl md:text-6xl">Adventure Log</h2>
          </div>

          <div class="relative mt-12 max-w-5xl">
            <div class="absolute bottom-0 left-6 top-0 hidden w-1.5 rounded-full bg-gradient-to-b from-anime-pink via-anime-violet to-anime-cyan sm:block"></div>

            <div class="space-y-10">
              <article
                v-for="(exp, index) in experiences"
                :key="exp.company + exp.period"
                v-scroll-reveal="Math.min(index * 70, 210)"
                class="relative sm:pl-20"
              >
                <div class="episode-badge mb-5 sm:absolute sm:left-0 sm:top-0 sm:mb-0">
                  {{ index + 1 }}
                </div>

                <div class="anime-card anime-card-hover p-6 md:p-7">
                  <div class="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 class="text-2xl md:text-3xl">{{ exp.role }}</h3>
                      <p class="mt-2 font-hand text-3xl font-bold text-anime-pink">@ {{ exp.company }}</p>
                      <p class="mt-1 text-xs font-extrabold uppercase tracking-widest text-muted">{{ exp.location }}</p>
                    </div>
                    <span class="anime-chip anime-chip-accent shrink-0">{{ exp.period }}</span>
                  </div>

                  <ul class="mt-6 space-y-3">
                    <li v-for="item in exp.description" :key="item" class="flex items-start gap-3">
                      <span class="mt-1.5 h-3 w-3 shrink-0 rotate-45 rounded-sm border-2 border-ink bg-anime-amber"></span>
                      <span class="text-sm font-semibold leading-relaxed text-muted">{{ item }}</span>
                    </li>
                  </ul>

                  <div class="mt-6 flex flex-wrap gap-2">
                    <span v-for="tech in exp.technologies" :key="tech" class="anime-chip">
                      {{ tech }}
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="relative overflow-hidden border-t-[3px] border-ink bg-panel py-16 transition-colors duration-300 md:py-20">
      <div class="pointer-events-none absolute inset-0 motionlines-bg opacity-10"></div>
      <TechWatermarkField :icons="['chat', 'code', 'git']" compact />
      <div class="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-anime-violet/20 blur-3xl"></div>
      <div class="container relative text-center" v-scroll-reveal>
        <span class="anime-kicker tilt-sticker">Flashback complete</span>
        <h2 class="anime-title mx-auto mt-5 max-w-3xl text-3xl sm:text-4xl md:text-6xl">Interested in my background?</h2>
        <p class="mx-auto mt-5 max-w-2xl text-base font-semibold leading-relaxed text-muted md:text-lg">
          Learn more about my education and the projects I have worked on throughout my career.
        </p>
        <div class="mt-9 flex flex-wrap justify-center gap-4">
          <NuxtLink to="/education" class="btn btn-primary">
            Education
          </NuxtLink>
          <NuxtLink to="/projects" class="btn btn-outline">
            Projects
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
