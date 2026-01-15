export const EVENT_CATEGORIES = {
  MUSIC: 'music',
  SPORTS: 'sports',
  ART: 'art',
  TECH: 'tech',
} as const;

export type EventCategory =
  typeof EVENT_CATEGORIES[keyof typeof EVENT_CATEGORIES];

export const DEFAULT_CATEGORY_COLOR = '#E5E7EB';
export const DEFAULT_CATEGORY_LABEL = 'General';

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

/**
 * Dev-only validation
 */
function warnInvalidCategory(category: unknown) {
  if (!__DEV__) return;

  if (category == null) {
    console.warn(
      '[EventCard] category is undefined or null. Falling back to defaults.'
    );
    return;
  }

  if (!Object.values(EVENT_CATEGORIES).includes(category as EventCategory)) {
    console.warn(
      `[EventCard] Invalid category "${String(
        category
      )}". Expected one of: ${Object.values(EVENT_CATEGORIES).join(', ')}`
    );
  }
}

/**
 * Runtime-safe helpers (use these in UI components)
 */
export function getCategoryColor(category?: EventCategory): string {
  warnInvalidCategory(category);
  return CATEGORY_COLORS?.[category as EventCategory] ?? DEFAULT_CATEGORY_COLOR;
}

export function getCategoryLabel(category?: EventCategory): string {
  warnInvalidCategory(category);
  return CATEGORY_LABELS?.[category as EventCategory] ?? DEFAULT_CATEGORY_LABEL;
}

