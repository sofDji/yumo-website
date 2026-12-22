import { describe, expect, it } from 'vitest';
import { n5Csv, n5CsvName } from '../jlpt/csv';
import { N5_WORDS } from '../jlpt/n5';

describe('N5 download', () => {
  it('has one row per word after the Anki header lines', () => {
    const lines = n5Csv('fr').trimEnd().split('\n');
    const rows = lines.filter((l) => !l.startsWith('#')).slice(1);
    expect(rows).toHaveLength(N5_WORDS.length);
    expect(lines[0]).toBe('#separator:Comma');
  });

  it('quotes meanings that contain commas', () => {
    expect(n5Csv('en')).toContain('ああ,ああ,aa,"Ah!, Oh!"');
  });

  it('names one file per language', () => {
    expect(n5CsvName('ko')).toBe('jlpt-n5-vocabulary-ko.csv');
  });
});
