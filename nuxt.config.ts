const portfolioRoutes = ['', '/skills', '/experience', '/education', '/projects', '/contact'];

const legacyLocaleRedirects = Object.fromEntries(
  ['hi', 'as'].flatMap((locale) =>
    portfolioRoutes.flatMap((route) => {
      const to = route || '/';
      const localePath = `/${locale}${route}`;

      return [
        [localePath, { redirect: { to, statusCode: 301 as const } }],
        [`${localePath}/`, { redirect: { to, statusCode: 301 as const } }]
      ];
    })
  )
);

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en'
      },
      title: 'Chiranjeeb Gogoi - Full Stack Engineer',
      meta: [
        {
          name: 'description',
          content: 'Portfolio of Chiranjeeb Gogoi, a Full Stack Engineer with 9+ years of experience in React, TypeScript, Laravel, Spring Boot, and cloud platforms.'
        }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' }
      ],
      noscript: [
        `<style>
          .scroll-reveal {
            opacity: 1 !important;
            scale: 1 !important;
            translate: 0 0 !important;
          }

          .skill-bar-thumb {
            scale: 1 1 !important;
          }
        </style>`
      ]
    }
  },

  modules: ['@nuxtjs/color-mode'],

  css: ['~/assets/css/main.css'],

  routeRules: {
    ...legacyLocaleRedirects,
    '/contact': { prerender: true },
    '/contact-success': { prerender: true }
  },

  colorMode: {
    preference: 'light',
    fallback: 'light',
    classSuffix: '',
  },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
})
