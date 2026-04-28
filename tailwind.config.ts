import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Instrument Sans', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        oretto: {
          dark:    '#262524',
          cream:   '#EDECE9',
          sage:    '#778B6C',
          gray:    '#F2F2F2',
          ink:     '#111111',
          muted:   '#6B6B6B',
        }
      },
      letterSpacing: {
        widest2: '0.14em',
        oretto: '-1.41px',
      },
      lineHeight: {
        oretto: '35.3px',
      }
    }
  },
  plugins: []
} satisfies Config
