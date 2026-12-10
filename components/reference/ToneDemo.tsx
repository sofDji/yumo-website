'use client';

import { useState } from 'react';
import type { Tone } from '@/lib/reference/translator-ja';

// The app's Tone sheet, on the page: one sentence, three tones, and the line
// on when to use each. All three are in the HTML, so the page reads the same
// to a crawler as to someone who taps through them.

const ORDER: Tone[] = ['casual', 'polite', 'formal'];

export function ToneDemo({
  labels,
  label,
  whenToUse,
  translation,
  lines,
  when,
}: {
  labels: Record<Tone, string>;
  label: string;
  whenToUse: string;
  translation: string;
  lines: Record<Tone, { ja: string; kana: string; romaji: string; mark: string }>;
  when: Record<Tone, string>;
}) {
  const [tone, setTone] = useState<Tone>('polite');

  return (
    <div className="rounded-3xl border border-line bg-surface p-6 shadow-lift md:p-8">
      <p className="font-mono text-[11px] tracking-[0.14em] text-muted">{label}</p>
      <div role="tablist" aria-label={label} className="mt-4 grid grid-cols-3 gap-1 rounded-full border border-line bg-ground p-1">
        {ORDER.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tone === t}
            aria-controls={`tone-${t}`}
            onClick={() => setTone(t)}
            className={`rounded-full py-2 text-[14px] font-semibold transition-colors ${
              tone === t ? 'bg-line text-ink' : 'text-muted hover:text-ink'
            }`}
          >
            {labels[t]}
          </button>
        ))}
      </div>

      {ORDER.map((t) => {
        const line = lines[t];
        const [before, after] = line.ja.split(line.mark);
        return (
          <div key={t} id={`tone-${t}`} role="tabpanel" hidden={tone !== t} className="mt-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{labels[t]}</p>
            <p lang="ja" className="mt-2 font-jp text-[26px] font-bold leading-snug text-ink md:text-[30px]">
              {before}
              <span className="text-accent">{line.mark}</span>
              {after}
            </p>
            <p lang="ja" className="mt-2 text-[14px] text-muted">
              {line.kana}
            </p>
            <p className="text-[14px] text-muted">{line.romaji}</p>
            <p className="mt-3 text-[16px] text-ink">{translation}</p>
            <div className="mt-6 border-t border-line pt-5">
              <p className="font-mono text-[11px] tracking-[0.14em] text-muted">{whenToUse}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink">{when[t]}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
