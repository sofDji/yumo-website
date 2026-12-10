// Every level's word list as the site shows it: N5 complete, N4 to N1 as the
// preview build-jlpt.mjs samples. Totals for the previews come from the same
// WORD_COUNTS the home page quotes, so a level's size reads the same everywhere.

import { WORD_COUNTS, type Level } from '../tokens';
import { N1_PREVIEW } from './n1';
import { N2_PREVIEW } from './n2';
import { N3_PREVIEW } from './n3';
import { N4_PREVIEW } from './n4';
import { N5_WORDS } from './n5';
import type { JlptWord } from './types';

export interface LevelList {
  level: Level;
  words: JlptWord[];
  /** Words in the level, of which `words` may be a sample. */
  total: number;
  complete: boolean;
}

export const LEVEL_LISTS: Record<Level, LevelList> = {
  n5: { level: 'n5', words: N5_WORDS, total: N5_WORDS.length, complete: true },
  n4: { level: 'n4', words: N4_PREVIEW, total: WORD_COUNTS.n4, complete: false },
  n3: { level: 'n3', words: N3_PREVIEW, total: WORD_COUNTS.n3, complete: false },
  n2: { level: 'n2', words: N2_PREVIEW, total: WORD_COUNTS.n2, complete: false },
  n1: { level: 'n1', words: N1_PREVIEW, total: WORD_COUNTS.n1, complete: false },
};

/** Where each level's list lives. N5 has a page per locale; the rest are English. */
export function levelPath(level: Level): string {
  return `/jlpt/${level}`;
}
