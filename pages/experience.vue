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

    <section class="section bg-paper transition-colors duration-300">
      <div class="container">
        <div class="speech-bubble mx-auto max-w-5xl p-6 md:p-8">
          <span class="manga-kicker">Professional summary</span>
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
          <div class="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span class="manga-kicker rotate-sticker-reverse">Core competencies</span>
              <h2 class="manga-title mt-5 text-5xl md:text-7xl">Power Set</h2>
            </div>
            <span class="action-word hidden -rotate-6 text-6xl lg:block">COMBO!</span>
          </div>

          <div class="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            <article
              v-for="(competency, index) in competencies"
              :key="competency.title"
              class="manga-panel manga-panel-hover p-5"
              :class="index % 2 === 0 ? 'xl:-rotate-1' : 'xl:rotate-1'"
            >
              <span class="font-display text-4xl text-manga-red">0{{ index + 1 }}</span>
              <h3 class="mt-4 text-2xl leading-tight">{{ competency.title }}</h3>
              <p class="mt-3 text-sm font-semibold leading-relaxed text-muted">{{ competency.description }}</p>
            </article>
          </div>
        </div>

        <div class="mt-20">
          <span class="manga-kicker">Work experience</span>
          <h2 class="manga-title mt-5 text-5xl md:text-7xl">Mission Log</h2>

          <div class="relative mt-12 max-w-5xl">
            <div class="absolute bottom-0 left-6 top-0 hidden w-1 bg-ink sm:block"></div>

            <div class="space-y-10">
              <article v-for="(exp, index) in experiences" :key="exp.company + exp.period" class="relative sm:pl-20">
                <div class="chapter-tag mb-5 sm:absolute sm:left-0 sm:top-0 sm:mb-0">
                  {{ index + 1 }}
                </div>

                <div class="manga-panel manga-panel-hover p-6 md:p-7">
                  <div class="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 class="text-3xl md:text-4xl">{{ exp.role }}</h3>
                      <p class="mt-2 font-hand text-3xl font-bold text-manga-red">@ {{ exp.company }}</p>
                    </div>
                    <span class="manga-chip manga-chip-accent shrink-0">{{ exp.period }}</span>
                  </div>

                  <ul class="mt-6 space-y-3">
                    <li v-for="item in exp.description" :key="item" class="flex items-start gap-3">
                      <span class="mt-1.5 h-3 w-3 shrink-0 border-2 border-ink bg-manga-yellow"></span>
                      <span class="text-sm font-semibold leading-relaxed text-muted">{{ item }}</span>
                    </li>
                  </ul>

                  <div class="mt-6 flex flex-wrap gap-2">
                    <span v-for="tech in exp.technologies" :key="tech" class="manga-chip">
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
      <div class="pointer-events-none absolute inset-0 speedlines-bg opacity-10"></div>
      <div class="container relative text-center">
        <span class="manga-kicker rotate-sticker">Flashback complete</span>
        <h2 class="manga-title mx-auto mt-5 max-w-3xl text-5xl md:text-7xl">Interested in my background?</h2>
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
