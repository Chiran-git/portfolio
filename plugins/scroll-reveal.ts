import type { DirectiveBinding } from 'vue';

type ScrollRevealValue = number | { delay?: number } | undefined;

let observer: IntersectionObserver | null = null;

const getDelay = (value: ScrollRevealValue) => {
  if (typeof value === 'number') {
    return value;
  }

  return value?.delay ?? 0;
};

const getObserver = () => {
  if (!import.meta.client) {
    return null;
  }

  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add('is-revealed');
          observer?.unobserve(entry.target);
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -8% 0px'
      }
    );
  }

  return observer;
};

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('scroll-reveal', {
    getSSRProps(binding: DirectiveBinding<ScrollRevealValue>) {
      return {
        class: 'scroll-reveal',
        style: `--reveal-delay: ${getDelay(binding.value)}ms`,
        'data-allow-mismatch': 'class,style'
      };
    },
    mounted(el: HTMLElement, binding: DirectiveBinding<ScrollRevealValue>) {
      el.classList.add('scroll-reveal');
      el.style.setProperty('--reveal-delay', `${getDelay(binding.value)}ms`);
      getObserver()?.observe(el);
    },
    unmounted(el: HTMLElement) {
      getObserver()?.unobserve(el);
    }
  });
});
