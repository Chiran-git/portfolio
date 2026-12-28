<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue';
import { useHead } from '#imports';
import PageHeader from '@/components/PageHeader.vue';
import TechSketch from '@/components/TechSketch.vue';
import TechWatermarkField from '@/components/TechWatermarkField.vue';
import type { TechIconName } from '@/types/tech-icons';

useHead({
  title: 'Projects - Chiranjeeb Gogoi'
});

interface ProjectLink {
  label: string;
  url: string;
}

interface Project {
  id: number;
  name: string;
  action: string;
  artClass: string;
  actionTextClass: string;
  watermark: TechIconName;
  description: string;
  technologies: string[];
  role: string;
  period?: string;
  features: string[];
  links?: ProjectLink[];
}

const projects: Project[] = [
  {
    id: 1,
    name: 'Agriculture Trial Management System',
    action: 'GROW!',
    artClass: 'bg-gradient-to-br from-anime-emerald to-anime-cyan',
    actionTextClass: 'text-white',
    watermark: 'react',
    description: 'Enterprise agriculture platform for managing field trials and crop experiments, used by distributed teams. Supports map-based management of blocks, plots, and fields.',
    technologies: ['React.js', 'TypeScript', 'PostgreSQL', 'Spring Boot', 'AWS Athena'],
    role: 'React Frontend Contributor',
    features: [
      'Developed interactive map-based UI for agricultural plot management',
      'Worked on large-scale data rendering and visualization',
      'Developed dynamic forms and dashboards for tracking trial information'
    ],
    links: [
      { label: 'Open project', url: 'https://rmp.live.agmatix.com' },
      { label: 'Watch demo', url: 'https://youtu.be/RugoEgbOmgU?si=amfYDLH3L4qpmq8d' }
    ]
  },
  {
    id: 2,
    name: 'RosterBuster',
    action: 'PARSE!',
    artClass: 'bg-gradient-to-br from-anime-amber to-anime-rose',
    actionTextClass: 'text-[#241a3f]',
    watermark: 'cloud',
    description: 'Aviation crew scheduling and roster-management product that parses airline rosters and presents duties in a user-friendly format, with calendar and duty-change notification features.',
    technologies: ['React', 'Laravel', 'MySQL', 'AWS S3', 'AWS CloudWatch'],
    role: 'Full Stack Developer, frontend-focused',
    features: [
      'Developed React-based UI modules for roster visualization and scheduling',
      'Worked on usability and mobile responsiveness',
      'Integrated backend APIs and AWS services'
    ],
    links: [
      { label: 'Open app listing', url: 'https://apps.apple.com/us/app/rosterbuster-crew-app/id1035558169' }
    ]
  },
  {
    id: 3,
    name: 'Surbo Chat',
    action: 'PING!',
    artClass: 'bg-gradient-to-br from-anime-pink to-anime-violet',
    actionTextClass: 'text-white',
    watermark: 'chat',
    description: 'Organizational chat application supporting communication among users within an organization, with chat-history archives and Google Calendar event integration.',
    technologies: ['Laravel', 'MySQL', 'Laravel Echo Server', 'Laravel Horizon', 'Redis', 'MongoDB', 'Vue.js'],
    role: 'Backend Developer',
    period: 'Apr 2021 – Dec 2022',
    features: [
      'Contributed to backend functionality and integrations supporting the chat platform',
      'Worked with real-time messaging infrastructure and data stores used by the application'
    ],
    links: [
      { label: 'Open project', url: 'https://chat.surbo.io' }
    ]
  }
];

const selectedProject = ref<Project | null>(null);
const dialogRef = ref<HTMLElement | null>(null);
const initialCloseButtonRef = ref<HTMLButtonElement | null>(null);
let previouslyFocusedElement: HTMLElement | null = null;

const focusableSelector = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const getFocusableElements = () => {
  if (!dialogRef.value) {
    return [];
  }

  return Array.from(dialogRef.value.querySelectorAll<HTMLElement>(focusableSelector));
};

const showProjectDetails = async (project: Project) => {
  previouslyFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  selectedProject.value = project;
  await nextTick();
  initialCloseButtonRef.value?.focus();
};

const closeProjectDetails = () => {
  selectedProject.value = null;
  nextTick(() => {
    previouslyFocusedElement?.focus();
  });
};

const handleDialogKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    closeProjectDetails();
    return;
  }

  if (event.key !== 'Tab' || !dialogRef.value) {
    return;
  }

  const focusableElements = getFocusableElements();
  if (focusableElements.length === 0) {
    event.preventDefault();
    return;
  }

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (!dialogRef.value.contains(document.activeElement)) {
    event.preventDefault();
    firstElement.focus();
  } else if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
};

watch(selectedProject, (project) => {
  if (project) {
    window.addEventListener('keydown', handleDialogKeydown);
  } else {
    window.removeEventListener('keydown', handleDialogKeydown);
  }
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleDialogKeydown);
});
</script>

<template>
  <div>
    <PageHeader
      title="Projects"
      eyebrow="Quest files"
      action-word="ACTION!"
      description="Enterprise agri-tech platforms, aviation roster systems, real-time communication products, and production problem solving. Open a quest file to inspect the mission details."
      :watermarks="['code', 'database', 'docker']"
    />

    <section class="section relative overflow-hidden bg-paper transition-colors duration-300">
      <div class="pointer-events-none absolute inset-0 aurora-bg opacity-70"></div>
      <TechWatermarkField :icons="['code', 'database', 'cloud', 'api', 'mobile']" />
      <div class="container relative">
        <div class="grid gap-9 md:grid-cols-2 xl:grid-cols-3">
          <article
            v-for="(project, index) in projects"
            :key="project.id"
            v-scroll-reveal="index * 100"
            class="anime-card anime-card-hover cursor-pointer overflow-hidden focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-anime-amber"
            role="button"
            tabindex="0"
            :aria-label="`View details for ${project.name}`"
            @click="showProjectDetails(project)"
            @keydown.enter.prevent="showProjectDetails(project)"
            @keydown.space.prevent="showProjectDetails(project)"
          >
            <div class="relative flex h-48 items-center justify-center overflow-hidden border-b-[3px] border-ink" :class="project.artClass">
              <div class="absolute inset-0 motionlines-bg opacity-30"></div>
              <TechSketch :name="project.watermark" class="pointer-events-none absolute -right-3 bottom-1 w-32 rotate-12 opacity-20" :class="project.actionTextClass" />
              <div class="absolute -left-10 top-5 h-24 w-24 rotate-45 rounded-3xl border-[3px] border-ink opacity-30"></div>
              <div class="absolute -bottom-12 -right-8 h-32 w-32 rounded-full border-[3px] border-ink opacity-30"></div>
              <span class="absolute left-4 top-4 rounded-full border-2 border-ink bg-panel px-3 py-1 font-display text-xs uppercase tracking-wide text-ink shadow-anime-sm">
                Quest 0{{ project.id }}
              </span>
              <span class="absolute bottom-4 right-5 animate-sparkle font-display text-3xl text-white/80">✦</span>
              <span class="anime-burst relative text-5xl" :class="project.actionTextClass">{{ project.action }}</span>
            </div>

            <div class="p-6">
              <h2 class="text-2xl">{{ project.name }}</h2>
              <p class="mt-3 min-h-20 text-sm font-semibold leading-relaxed text-muted">
                {{ project.description }}
              </p>

              <div class="mt-5 flex flex-wrap gap-2">
                <span v-for="tech in project.technologies.slice(0, 3)" :key="tech" class="anime-chip">
                  {{ tech }}
                </span>
                <span v-if="project.technologies.length > 3" class="anime-chip anime-chip-accent">
                  +{{ project.technologies.length - 3 }} more
                </span>
              </div>

              <div class="mt-6 flex flex-col gap-2 border-t-2 border-dashed border-ink pt-4">
                <span class="text-xs font-extrabold uppercase tracking-widest text-muted">{{ project.role }}</span>
                <span class="font-display text-sm uppercase tracking-wide text-anime-pink">Open quest →</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <div
      v-if="selectedProject"
      class="fixed inset-0 z-[90] flex items-center justify-center bg-[#080b24]/75 px-4 py-8 backdrop-blur-md"
      @click.self="closeProjectDetails"
    >
      <article
        ref="dialogRef"
        class="anime-card max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem]"
        role="dialog"
        aria-modal="true"
        tabindex="-1"
        :aria-labelledby="`project-${selectedProject.id}-title`"
      >
        <div class="relative flex min-h-40 items-center justify-center overflow-hidden border-b-[3px] border-ink px-6 py-10" :class="selectedProject.artClass">
          <div class="absolute inset-0 motionlines-bg opacity-30"></div>
          <TechSketch :name="selectedProject.watermark" class="pointer-events-none absolute -right-4 bottom-0 w-36 rotate-12 opacity-20" :class="selectedProject.actionTextClass" />
          <div class="relative text-center">
            <span class="anime-kicker">Quest file 0{{ selectedProject.id }}</span>
            <h2 :id="`project-${selectedProject.id}-title`" class="anime-title mt-4 text-3xl sm:text-4xl md:text-6xl">
              {{ selectedProject.name }}
            </h2>
          </div>
          <button
            ref="initialCloseButtonRef"
            type="button"
            class="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-panel text-ink shadow-anime-sm transition-transform hover:-rotate-6"
            aria-label="Close project details"
            @click="closeProjectDetails"
          >
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="p-6 md:p-8">
          <div class="speech-bubble speech-bubble-top p-5">
            <h3 class="text-2xl">Quest briefing</h3>
            <p class="mt-3 text-sm font-semibold leading-relaxed text-muted md:text-base">
              {{ selectedProject.description }}
            </p>
          </div>

          <div class="mt-10 grid gap-8 md:grid-cols-2">
            <section>
              <h3 class="text-2xl">Key techniques</h3>
              <ul class="mt-4 space-y-3">
                <li v-for="feature in selectedProject.features" :key="feature" class="flex items-start gap-3">
                  <span class="mt-1.5 h-3 w-3 shrink-0 rotate-45 rounded-sm border-2 border-ink bg-anime-pink"></span>
                  <span class="text-sm font-semibold leading-relaxed text-muted">{{ feature }}</span>
                </li>
              </ul>
            </section>

            <section>
              <h3 class="text-2xl">Technologies</h3>
              <div class="mt-4 flex flex-wrap gap-2">
                <span v-for="tech in selectedProject.technologies" :key="tech" class="anime-chip">
                  {{ tech }}
                </span>
              </div>

              <h3 class="mt-8 text-2xl">Role</h3>
              <p class="mt-3 font-hand text-3xl font-bold text-anime-pink">{{ selectedProject.role }}</p>
              <p v-if="selectedProject.period" class="mt-2 text-xs font-extrabold uppercase tracking-widest text-muted">
                {{ selectedProject.period }}
              </p>

              <div v-if="selectedProject.links?.length" class="mt-8">
                <h3 class="text-2xl">Mission links</h3>
                <div class="mt-4 flex flex-wrap gap-3">
                  <a
                    v-for="link in selectedProject.links"
                    :key="link.url"
                    :href="link.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn-outline px-4 py-2 text-xs"
                  >
                    {{ link.label }} ↗
                  </a>
                </div>
              </div>
            </section>
          </div>

          <div class="mt-10 flex justify-end border-t-2 border-dashed border-ink pt-6">
            <button type="button" class="btn btn-primary" @click="closeProjectDetails">
              Close quest
            </button>
          </div>
        </div>
      </article>
    </div>

    <section class="relative overflow-hidden border-t-[3px] border-ink bg-panel py-16 transition-colors duration-300 md:py-20">
      <div class="pointer-events-none absolute inset-0 starscape-bg opacity-20"></div>
      <TechWatermarkField :icons="['chat', 'mobile', 'cloud']" compact />
      <div class="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-anime-cyan/20 blur-3xl"></div>
      <div class="container relative text-center" v-scroll-reveal>
        <span class="anime-kicker tilt-sticker-reverse">Team-up request</span>
        <h2 class="anime-title mx-auto mt-5 max-w-3xl text-3xl sm:text-4xl md:text-6xl">Interested in working together?</h2>
        <p class="mx-auto mt-5 max-w-2xl text-base font-semibold leading-relaxed text-muted md:text-lg">
          I am always open to discussing new projects and opportunities. Feel free to reach out!
        </p>
        <NuxtLink to="/contact" class="btn btn-primary mt-9">
          Contact me
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
