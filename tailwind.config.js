/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
  ],
  theme: {
    extend: {
      colors: {
        paper: 'rgb(var(--color-paper) / <alpha-value>)',
        panel: 'rgb(var(--color-panel) / <alpha-value>)',
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        manga: {
          red: '#e5383b',
          yellow: '#ffd23f',
          blue: '#3a86ff',
          green: '#2a9d8f',
        },
      },
      fontFamily: {
        body: ['Montserrat', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['Bangers', 'Impact', 'cursive'],
        hand: ['Caveat', 'cursive'],
      },
      boxShadow: {
        manga: '8px 8px 0 0 rgb(var(--color-ink))',
        'manga-sm': '4px 4px 0 0 rgb(var(--color-ink))',
        'manga-lg': '12px 12px 0 0 rgb(var(--color-ink))',
        'manga-red': '8px 8px 0 0 #e5383b',
      },
    },
  },
  plugins: [],
}
