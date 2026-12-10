export type Level = 'n5' | 'n4' | 'n3' | 'n2' | 'n1';

export const LEVELS: Level[] = ['n5', 'n4', 'n3', 'n2', 'n1'];

// Verbatim from the app's src/theme/colors.ts — the site and the app must
// render the same product.
export const LEVEL_COLORS: Record<Level, string> = {
  n5: '#10B981',
  n4: '#14B8A6',
  n3: '#3B82F6',
  n2: '#8B5CF6',
  n1: '#F43F5E',
};

export const LEVEL_LABELS: Record<Level, string> = {
  n5: 'N5', n4: 'N4', n3: 'N3', n2: 'N2', n1: 'N1',
};

// Counted from assets/word-data.json on 2026-12-10 (the app's Extra words,
// a Pro bonus outside the JLPT levels, are not counted).
export const WORD_COUNTS: Record<Level, number> = {
  n5: 719, n4: 674, n3: 2148, n2: 1756, n1: 2794,
};

export const TOTAL_WORDS = 8091;

// What prose says about the size of the dictionary: "8,000+", the figure the
// App Store listing uses, so the two never disagree as the dataset grows.
export const TOTAL_WORDS_FLOOR = 8000;

/** "8,000+", "8 000+", "8.000+": the dictionary's size as prose quotes it. */
export function totalWordsLabel(nf: Intl.NumberFormat): string {
  return `${nf.format(TOTAL_WORDS_FLOOR)}+`;
}

// The dictionary assembling itself: the running total as each level unlocks,
// N5 first. The last entry is TOTAL_WORDS by construction rather than by being
// written down a second time and left to drift.
export function cumulativeWords(): number[] {
  let running = 0;
  return LEVELS.map((level) => (running += WORD_COUNTS[level]));
}

// The app's word card surface in each theme, verbatim from its
// src/theme/colors.ts (card, border, text, subtext). Dark is neutral true
// black since app 1.1 — the old warm brown no longer exists in the app.
export const APP_CARD = {
  light: { bg: '#FFFFFF', line: '#E8DFD0', ink: '#201C17', sub: '#6E6354' },
  dark: { bg: '#1C1C1E', line: '#2C2C2E', ink: '#F5F5F7', sub: '#98989F' },
} as const;
