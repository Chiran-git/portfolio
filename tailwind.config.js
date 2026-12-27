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
        anime: {
          pink: '#ff4f9a',
          rose: '#fb7185',
          cyan: '#22d3ee',
          sky: '#38bdf8',
          violet: '#8b5cf6',
          indigo: '#4f46e5',
          amber: '#fbbf24',
          emerald: '#34d399',
        },
      },
      fontFamily: {
        body: ['"M PLUS Rounded 1c"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['Bungee', 'Impact', 'cursive'],
        hand: ['Caveat', 'cursive'],
      },
      boxShadow: {
        anime: '8px 8px 0 0 rgb(var(--color-shadow) / 0.72)',
        'anime-sm': '4px 4px 0 0 rgb(var(--color-shadow) / 0.72)',
        'anime-lg': '14px 14px 0 0 rgb(var(--color-shadow) / 0.58)',
        'anime-glow': '0 0 32px rgb(var(--color-glow) / 0.34)',
      },
    },
  },
  plugins: [],
}
