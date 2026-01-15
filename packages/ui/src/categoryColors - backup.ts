export const EVENT_CATEGORIES = {
  MUSIC: 'music',
  SPORTS: 'sports',
  ART: 'art',
  TECH: 'tech',
} as const;

export type EventCategory =
  typeof EVENT_CATEGORIES[keyof typeof EVENT_CATEGORIES];

export const CATEGORY_COLORS: Record<EventCategory, string> = {
  music: '#FF6B6B',
  sports: '#4ECDC4',
  art: '#6C5CE7',
  tech: '#0984E3',
};

export const CATEGORY_LABELS: Record<EventCategory, string> = {
  music: 'Music',
  sports: 'Sports',
  art: 'Art',
  tech: 'Tech',
};

