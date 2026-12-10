import { describe, expect, it } from 'vitest';
import { APP_CARD, cumulativeWords, LEVELS, LEVEL_COLORS, TOTAL_WORDS, TOTAL_WORDS_FLOOR, WORD_COUNTS } from '../tokens';

describe('tokens', () => {
  it('lists levels from easiest to hardest', () => {
    expect(LEVELS).toEqual(['n5', 'n4', 'n3', 'n2', 'n1']);
  });

  it('matches the app palette exactly', () => {
    expect(LEVEL_COLORS).toEqual({
      n5: '#10B981',
      n4: '#14B8A6',
      n3: '#3B82F6',
      n2: '#8B5CF6',
      n1: '#F43F5E',
    });
  });

  it('carries the real dataset counts', () => {
    expect(WORD_COUNTS).toEqual({
      n5: 719, n4: 674, n3: 2148, n2: 1756, n1: 2794,
    });
  });

  it('totals to the full dataset', () => {
    const summed = LEVELS.reduce((n, l) => n + WORD_COUNTS[l], 0);
    expect(summed).toBe(TOTAL_WORDS);
    expect(TOTAL_WORDS).toBe(8091);
    expect(TOTAL_WORDS).toBeGreaterThanOrEqual(TOTAL_WORDS_FLOOR);
  });

  // The pricing strip counts up these steps as its level pills fill, so the
  // last one has to be the whole dictionary or the animation stops short of
  // the number the card claims.
  it('accumulates level by level up to that total', () => {
    const steps = cumulativeWords();
    expect(steps).toHaveLength(LEVELS.length);
    expect(steps[0]).toBe(WORD_COUNTS.n5);
    expect(steps[steps.length - 1]).toBe(TOTAL_WORDS);
    for (let i = 1; i < steps.length; i += 1) {
      expect(steps[i]).toBeGreaterThan(steps[i - 1]);
    }
  });
});

describe('app card colours', () => {
  it('match the app word card in both themes', () => {
    expect(APP_CARD).toEqual({
      light: { bg: '#FFFFFF', line: '#E8DFD0', ink: '#201C17', sub: '#6E6354' },
      // The app's dark mode is neutral true black since 1.1 — no warm brown.
      dark: { bg: '#1C1C1E', line: '#2C2C2E', ink: '#F5F5F7', sub: '#98989F' },
    });
  });
});
