/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './apps/**/*.{ts,tsx}',
    './packages/**/*.{ts,tsx}',
    // NativeWind automatically scans JSX via babel plugin
  ],

  darkMode: 'class',

  theme: {
    extend: {
      colors: {
        /* ===============================
           Backgrounds
           =============================== */
        canvas: {
          start: 'rgb(var(--color-bg-canvas-start) / <alpha-value>)',
          end: 'rgb(var(--color-bg-canvas-end) / <alpha-value>)',
        },
        surface: 'rgb(var(--color-bg-surface) / <alpha-value>)',

        /* FIXED: Glass supports Tailwind opacity modifiers */
        glass: 'rgb(var(--color-bg-glass) / <alpha-value>)',

        /* ===============================
           Text
           =============================== */
        text: {
          primary: 'rgb(var(--color-text-primary) / <alpha-value>)',
          secondary: 'rgb(var(--color-text-secondary) / <alpha-value>)',
        },

        /* ===============================
           Actions
           =============================== */
        action: {
          primary: 'rgb(var(--color-action-primary) / <alpha-value>)',
          secondary: 'rgb(var(--color-action-secondary) / <alpha-value>)',
        },

        /* ===============================
           Icons
           =============================== */
        icon: {
          default: 'rgb(var(--color-icon-default) / <alpha-value>)',
        },

        /* ===============================
           Categories
           =============================== */
        category: {
          education: 'rgb(var(--color-category-education) / <alpha-value>)',
          social: 'rgb(var(--color-category-social) / <alpha-value>)',
          environment: 'rgb(var(--color-category-environment) / <alpha-value>)',
          medical: 'rgb(var(--color-category-medical) / <alpha-value>)',
        },
      },

      /* ===============================
         Shadows
         NOTE:
         - iOS/Web: full color support
         - Android: elevation fallback only
         =============================== */
      boxShadow: {
        ambient:
          '0 8px 24px rgb(var(--color-shadow-ambient) / var(--shadow-ambient-opacity))',
        glow:
          '0 0 32px rgb(var(--color-shadow-glow) / var(--shadow-glow-opacity))',
      },

      borderRadius: {
        glass: '1.25rem',
      },
    },
  },

  plugins: [],
};

