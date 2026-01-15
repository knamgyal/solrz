export const glassTokens = {
  light: {
    background: 'rgba(255, 255, 255, 0.4)',
    border: 'rgba(255, 255, 255, 0.6)',
    tint: 'light' as const,
    intensity: 40,
  },

  dark: {
    background: 'rgba(17, 24, 39, 0.5)', // Gray-900 w/ opacity
    border: 'rgba(255, 255, 255, 0.1)',
    tint: 'dark' as const,
    intensity: 60,
  },
} as const;

