'use client';

import { useState } from 'react';
import { FIX } from '@/lib/reference/translator-ja';

// What the Translator does with Japanese that has a mistake in it: the
// sentence as typed, then, on Fix it, the wrong particle struck out and the
// right one in its place, with the rule.

export function FixDemo({
  youWrote,
  fixed,
  fixIt,
  again,
  translation,
  why,
}: {
  youWrote: string;
  fixed: string;
  fixIt: string;
  again: string;
  translation: string;
  why: string;
}) {
  const [done, setDone] = useState(false);
  const [typedBefore, typedAfter] = FIX.typed.split(FIX.wrong);
  const [fixedBefore, fixedAfter] = FIX.fixed.split(FIX.right);

  return (
    <div className="mt-10 max-w-xl rounded-3xl border border-line bg-surface p-6 shadow-lift md:p-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{youWrote}</p>
      <p lang="ja" className={`mt-2 font-jp transition-all ${done ? 'text-[20px] text-muted' : 'text-[28px] font-bold text-ink'}`}>
        {typedBefore}
        <span
          className={
            done ? 'text-red-400/80 line-through' : 'rounded bg-red-400/15 px-0.5 text-red-300 underline decoration-wavy decoration-red-400/70 underline-offset-4'
          }
        >
          {FIX.wrong}
        </span>
        {typedAfter}
      </p>

      <div hidden={!done} className="pop-in">
        <span className="mt-5 inline-block rounded-full border border-accent/40 px-2.5 py-0.5 text-[12px] font-medium text-accent">
          ✓ {fixed}
        </span>
        <p lang="ja" className="mt-3 font-jp text-[28px] font-bold text-ink">
          {fixedBefore}
          <span className="text-accent">{FIX.right}</span>
          {fixedAfter}
        </p>
        <p className="text-[14px] text-muted">{FIX.romaji}</p>
        <p className="mt-3 text-[17px] font-medium text-ink">{translation}</p>
        <p className="mt-5 border-t border-line pt-4 text-[15px] leading-relaxed text-muted">{why}</p>
      </div>

      <button
        type="button"
        onClick={() => setDone(!done)}
        className={`mt-6 rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors ${
          done ? 'border border-line text-muted hover:text-ink' : 'bg-accent text-ground hover:opacity-90'
        }`}
      >
        {done ? `↺ ${again}` : `✓ ${fixIt}`}
      </button>
    </div>
  );
}
