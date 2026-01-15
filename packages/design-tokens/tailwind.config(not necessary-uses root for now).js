module.exports = {
  content: [
    './apps/mobile/**/*.{js,jsx,ts,tsx}',
    './packages/ui/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        'bg-canvas-start': 'rgb(var(--color-bg-canvas-start) / <alpha-value>)',
        'bg-canvas-end': 'rgb(var(--color-bg-canvas-end) / <alpha-value>)',
        'bg-surface': 'rgb(var(--color-bg-surface) / <alpha-value>)',
        'bg-glass': 'rgba(var(--color-bg-glass) / var(--color-bg-glass-opacity))',
        'text-primary': 'rgb(var(--color-text-primary) / <alpha-value>)',
        'text-secondary': 'rgb(var(--color-text-secondary) / <alpha-value>)',
        'action-primary': 'rgb(var(--color-action-primary) / <alpha-value>)',
        'action-secondary': 'rgb(var(--color-action-secondary) / <alpha-value>)',
        'icon-default': 'rgb(var(--color-icon-default) / <alpha-value>)',
        'category-education': 'rgb(var(--color-category-education) / <alpha-value>)',
        'category-social': 'rgb(var(--color-category-social) / <alpha-value>)',
        'category-environment': 'rgb(var(--color-category-environment) / <alpha-value>)',
        'category-medical': 'rgb(var(--color-category-medical) / <alpha-value>)',
      },
      fontFamily: {
        'outfit-bold': ['Outfit-Bold'],
        'outfit-semibold': ['Outfit-SemiBold'],
        'jakarta-semibold': ['PlusJakartaSans-SemiBold'],
        'jakarta': ['PlusJakartaSans-Regular'],
      },
      fontSize: {
        'hero': '28px',
        'section': '18px',
        'body': '14px',
        'button': '15px',
      },
      borderRadius: {
        'card': '24px',
        'header': '32px',
      },
    },
  },
  plugins: [],
};

