<script setup lang="ts">
import { useHead } from '#imports';
import PageHeader from '@/components/PageHeader.vue';

useHead({
  title: 'Experience - Chiranjeeb Gogoi'
});

const competencies = [
  {
    title: 'Full-stack Web Development',
    description: 'Expertise in Laravel, Vue.js, and MySQL to develop scalable applications.'
  },
  {
    title: 'Performance Optimization',
    description: 'Efficiently optimizing database queries and backend processing.'
  },
  {
    title: 'Agile Development',
    description: 'Proficient in working with Agile teams and managing project sprints.'
  },
  {
    title: 'Problem Solving',
    description: 'Strong analytical skills to troubleshoot and debug applications.'
  },
  {
    title: 'Version Control & CI/CD',
    description: 'Git, Jira, and automated deployment pipelines.'
  }
];

const experiences = [
  {
    company: 'Successive Digital',
    role: 'Specialist Engineer',
    period: 'Jan 2024 – Present',
    description: [
      'Working as a Vue.js and Laravel developer, building and optimizing web applications.',
      'Enhancing performance, ensuring code scalability, and improving system architecture.',
      'Collaborating with cross-functional teams to implement new features.'
    ],
    technologies: ['Vue.js', 'Laravel', 'MySQL']
  },
  {
    company: 'CAE Inc.',
    role: 'Senior Software Engineer',
    period: 'Jan 2023 – Dec 2023',
    description: [
      'Modified and added new features to an existing application using Laravel, MySQL, and AWS.',
      'Implemented Redis caching to improve application performance.',
      'Worked on cloud solutions for high availability and scalability.'
    ],
    technologies: ['Laravel', 'MySQL', 'AWS', 'Redis']
  },
  {
    company: 'ValueFirst',
    role: 'Senior Software Engineer',
    period: 'Feb 2021 – Dec 2022',
    description: [
      'Developed and maintained applications using Laravel, Redis, and MongoDB.',
      'Implemented Laravel Echo Server and Laravel Supervisor for real-time messaging.',
      'Optimized database queries and reduced API response times.'
    ],
    technologies: ['Laravel', 'Redis', 'MongoDB', 'Laravel Echo Server']
  },
  {
    company: 'Ranium Systems Pvt Ltd',
    role: 'Software Engineer',
    period: 'March 2019 – Nov 2020',
    description: [
      'Built web applications using Laravel and Vue.js.',
      'Customized Magento applications to enhance e-commerce functionality.',
      'Developed APIs and integrated third-party services.'
    ],
    technologies: ['Laravel', 'Vue.js', 'Magento', 'API Development']
  },
  {
    company: 'Ekodus Technologies Pvt Ltd',
    role: 'Software Developer, UI',
    period: 'Apr 2018 – Dec 2018',
    description: [
      'Developed UI components and customized WordPress themes/templates.',
      'Improved frontend performance and user experience.'
    ],
    technologies: ['WordPress', 'HTML', 'CSS', 'JavaScript']
  },
  {
    company: 'Shass Information and Quality Engineering Services',
    role: 'Software Developer',
    period: 'Jan 2017 – Jan 2018',
    description: [
      'Worked on in-house projects using Laravel and MySQL.',
      'Designed and developed user-friendly interfaces and backend systems.'
    ],
    technologies: ['Laravel', 'MySQL', 'Frontend Development']
  }
];
</script>

<template>
  <div>
    <PageHeader
      title="Experience"
      eyebrow="The journey so far"
      action-word="BATTLE!"
      description="With over 8 years of experience in software development, I have worked across domains, teams, and technologies. This is the professional arc so far."
    />

    <section class="section relative overflow-hidden bg-paper transition-colors duration-300">
      <div class="pointer-events-none absolute inset-0 aurora-bg opacity-75"></div>
      <div class="container relative">
        <div v-scroll-reveal class="speech-bubble mx-auto max-w-5xl p-6 md:p-8">
          <span class="anime-kicker">Professional summary</span>
          <p class="mt-6 text-base font-semibold leading-relaxed text-muted md:text-lg">
            A result-oriented Software Engineer with over 8 years of experience in application development,
            specializing in backend and frontend technologies such as Laravel, PHP, Vue.js, and MySQL.
            Adept at building scalable applications, optimizing performance, and implementing innovative
            solutions to enhance user experience.
          </p>
          <p class="mt-4 text-base font-semibold leading-relaxed text-muted md:text-lg">
            Proficient in Agile methodologies, Git version control, and cloud-based services like AWS.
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
