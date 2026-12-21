// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
        display: ['"Manrope"', 'system-ui', 'sans-serif'],
        mono: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Use CSS variables for theming – values are defined in globals.css
        primaryCanvas: 'var(--color-primary-canvas)',
        cardSurface: 'var(--color-card-surface)',
        primarySurface: 'var(--color-primary-surface)',
        secondarySurface: 'var(--color-secondary-surface)',
        primaryAccent: 'var(--color-primary-accent)',
        secondaryAccent: 'var(--color-secondary-accent)',
        headingText: 'var(--color-heading-text)',
        bodyText: 'var(--color-body-text)',
        borderColor: 'var(--color-border)'
      },
      // Optional: map Tailwind border utilities to our border variable
      borderColor: {
        subtle: 'var(--color-border)'
      }
    }
  },
  plugins: []
}

export default config