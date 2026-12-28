<script setup lang="ts">
import { ref } from 'vue';
import { useHead } from '#imports';
import PageHeader from '@/components/PageHeader.vue';
import TechWatermarkField from '@/components/TechWatermarkField.vue';

useHead({
  title: 'Contact - Chiranjeeb Gogoi'
});

const form = ref({
  name: '',
  email: '',
  topic: '',
  message: ''
});

const isSubmitting = ref(false);
const isSubmitted = ref(false);
const errorMessage = ref('');

const submitForm = async (event: Event) => {
  isSubmitting.value = true;
  errorMessage.value = '';

  try {
    const formElement = event.target as HTMLFormElement;
    const formData = new FormData(formElement);
    const body = new URLSearchParams();

    formData.forEach((value, key) => {
      if (typeof value === 'string') {
        body.append(key, value);
      }
    });

    const response = await fetch(formElement.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString()
    });

    if (!response.ok) {
      throw new Error(`Form submission failed with status ${response.status}`);
    }

    isSubmitted.value = true;
    form.value = {
      name: '',
      email: '',
      topic: '',
      message: ''
    };
  } catch (error) {
    errorMessage.value = 'There was an error submitting your message. Please try again.';
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <div>
    <PageHeader
      title="Get In Touch"
      eyebrow="Team-up request"
      action-word="HELLO!"
      description="I am always interested in hearing about new projects, difficult technical puzzles, collaborations, and opportunities. Send a message and start the next episode."
      :watermarks="['chat', 'api', 'cloud']"
    />

    <section class="section relative overflow-hidden bg-paper transition-colors duration-300">
      <div class="pointer-events-none absolute inset-0 aurora-bg opacity-75"></div>
      <TechWatermarkField :icons="['chat', 'api', 'mobile', 'cloud', 'git']" />
      <span class="pointer-events-none absolute right-[10%] top-16 animate-sparkle font-display text-4xl text-anime-cyan">✦</span>
      <div class="container relative">
        <div class="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <aside class="space-y-8" v-scroll-reveal>
            <div class="anime-card p-6 md:p-7">
              <span class="anime-kicker">Contact information</span>
              <h2 class="mt-5 text-3xl">Hero coordinates</h2>

              <div class="mt-7 space-y-6">
                <div class="flex items-start gap-4">
                  <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-gradient-to-br from-anime-pink to-anime-violet text-white shadow-anime-sm">
                    <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <h3 class="text-xl">Email</h3>
                    <a href="mailto:chiranjeeb.gogoi@gmail.com" class="mt-1 block break-all text-sm font-bold text-muted underline decoration-anime-pink decoration-2 underline-offset-4 hover:text-ink">
                      chiranjeeb.gogoi@gmail.com
                    </a>
                  </div>
                </div>

                <div class="flex items-start gap-4">
                  <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-gradient-to-br from-anime-amber to-anime-rose text-[#241a3f] shadow-anime-sm">
                    <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-xl">Phone</h3>
                    <p class="mt-1 text-sm font-bold text-muted">8761951580</p>
                  </div>
                </div>

                <div class="flex items-start gap-4">
                  <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-gradient-to-br from-anime-cyan to-anime-indigo text-white shadow-anime-sm">
                    <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-xl">Location</h3>
                    <p class="mt-1 text-sm font-bold text-muted">New Delhi, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="speech-bubble p-6">
              <span class="font-hand text-3xl font-bold text-anime-pink">connect with me</span>
              <div class="mt-5 flex gap-4">
                <a
                  href="https://github.com/Chiran-git"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink bg-panel text-ink shadow-anime-sm transition-all hover:-translate-y-1 hover:bg-anime-amber hover:text-[#241a3f] hover:shadow-anime-glow"
                  aria-label="GitHub profile"
                >
                  <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/chiranjeeb-gogoi-97b533a8"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink bg-panel text-ink shadow-anime-sm transition-all hover:-translate-y-1 hover:bg-anime-amber hover:text-[#241a3f] hover:shadow-anime-glow"
                  aria-label="LinkedIn profile"
                >
                  <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>
            </div>
          </aside>

          <div class="anime-card p-6 md:p-8" v-scroll-reveal="140">
            <div v-if="isSubmitted" class="rounded-3xl border-[3px] border-ink bg-gradient-to-br from-anime-amber to-anime-emerald p-6 text-[#241a3f] shadow-anime-sm">
              <div class="flex flex-col items-start gap-5 sm:flex-row">
                <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-white">
                  <svg class="h-8 w-8 text-anime-emerald" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h2 class="text-2xl sm:text-3xl">Message sent successfully!</h2>
                  <p class="mt-3 text-sm font-bold leading-relaxed">
                    Thank you for reaching out. I will get back to you as soon as possible.
                  </p>
                  <button type="button" class="btn btn-primary mt-6" @click="isSubmitted = false">
                    Send another message
                  </button>
                </div>
              </div>
            </div>

            <form
              v-else
              name="contact"
              method="POST"
              action="/contact-success.html"
              data-netlify="true"
              netlify-honeypot="bot-field"
              class="space-y-6"
              @submit.prevent="submitForm"
            >
              <input type="hidden" name="form-name" value="contact" />
              <input type="hidden" name="subject" value="Portfolio contact from %{formName} (%{submissionId})" />
              <p class="netlify-honeypot" aria-hidden="true">
                <label>
                  Don’t fill this out if you’re human:
                  <input name="bot-field" type="text" tabindex="-1" autocomplete="off" />
                </label>
              </p>
              <div class="flex flex-col items-start justify-between gap-4 border-b-[3px] border-ink pb-6 sm:flex-row sm:items-center">
                <div>
                  <span class="anime-kicker">Message scene</span>
                  <h2 class="mt-4 text-3xl md:text-4xl">Write the next scene</h2>
                </div>
                <span class="anime-burst hidden -rotate-6 text-4xl sm:block">SEND!</span>
              </div>

              <div v-if="errorMessage" class="rounded-2xl border-2 border-ink bg-anime-pink p-4 text-sm font-bold text-white shadow-anime-sm">
                {{ errorMessage }}
              </div>

              <div class="grid gap-6 sm:grid-cols-2">
                <div>
                  <label for="name" class="anime-label">Name</label>
                  <input
                    id="name"
                    v-model="form.name"
                    name="name"
                    type="text"
                    required
                    class="anime-input"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label for="email" class="anime-label">Email</label>
                  <input
                    id="email"
                    v-model="form.email"
                    name="email"
                    type="email"
                    required
                    class="anime-input"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label for="subject" class="anime-label">Subject</label>
                <input
                  id="subject"
                  v-model="form.topic"
                  name="topic"
                  type="text"
                  required
                  class="anime-input"
                  placeholder="What should we build?"
                />
              </div>

              <div>
                <label for="message" class="anime-label">Message</label>
                <textarea
                  id="message"
                  v-model="form.message"
                  name="message"
                  rows="6"
                  required
                  class="anime-input resize-y"
                  placeholder="Tell me about the project, puzzle, or opportunity..."
                ></textarea>
              </div>

              <button
                type="submit"
                class="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
                :disabled="isSubmitting"
              >
                <svg v-if="isSubmitting" class="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {{ isSubmitting ? 'Sending...' : 'Send message' }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
