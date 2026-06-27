import type { Config } from 'tailwindcss'

// A warm, calm palette — parchment + deep navy/ink with a gold accent.
// Meant to feel like a quiet study, not a productivity cockpit.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#1f2a44',
          soft: '#3a4663',
          muted: '#6b7280',
        },
        parchment: {
          DEFAULT: '#faf7f0',
          deep: '#f3ede0',
        },
        gold: {
          DEFAULT: '#b08947',
          soft: '#c9a96a',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(31, 42, 68, 0.08), 0 1px 2px rgba(31, 42, 68, 0.04)',
      },
    },
  },
  plugins: [],
} satisfies Config
