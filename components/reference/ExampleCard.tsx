'use client';

import { Fragment, useState } from 'react';
import type { ExampleCopy, TranslatorCopy } from '@/lib/reference/translator-copy';
import type { JaExample } from '@/lib/reference/translator-ja';

// One sentence, drawn like the app's breakdown sheet: tap a word in the
// sentence (or step with the arrows) and its card opens below, the way it does
// in the app. Every word's card is in the HTML, hidden until chosen, so search
// engines and screen readers get the whole breakdown either way.

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{children}</p>;
}

function Arrow({ dir, label, onClick, disabled }: { dir: 'prev' | 'next'; label: string; onClick: () => void; disabled: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink transition-colors hover:border-accent/50 disabled:opacity-30"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <path d={dir === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

export function ExampleCard({
  example,
  ui,
  c,
}: {
  example: JaExample;
  ui: TranslatorCopy['ui'];
  c: ExampleCopy;
}) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const n = example.tokens.length;
  const tail = example.ja.slice(example.tokens.map((t) => t.ja).join('').length);
  const id = `ex-${example.id}`;

  return (
    <article className="overflow-hidden rounded-3xl border border-line bg-surface shadow-lift">
      <div className="grid gap-8 p-6 md:grid-cols-[1.1fr_1fr] md:p-8">
        <div>
          {example.direction === 'to_ja' ? (
            <>
              <Label>{ui.youType}</Label>
              <p className="mt-2 text-[17px] text-ink">{c.input}</p>
            </>
          ) : (
            <>
              <Label>{ui.context}</Label>
              <p lang="ja" className="mt-2 font-jp text-[17px] text-ink">
                {example.context!.ja}
              </p>
              <p className="text-[13px] text-muted">
                {example.context!.romaji} · {c.context}
              </p>
              <div className="mt-5">
                <Label>{ui.youHear}</Label>
              </div>
            </>
          )}

          <p lang="ja" className="mt-4 flex flex-wrap items-end gap-x-1.5 font-jp text-[30px] font-bold leading-tight md:text-[34px]">
            {example.tokens.map((tok, i) => {
              const on = i === active;
              return (
                <button
                  key={tok.ja}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  aria-controls={`${id}-${i}`}
                  className={`cursor-pointer border-b-[3px] pb-1 transition-colors ${
                    on
                      ? 'border-accent text-accent'
                      : tok.kind === 'word'
                        ? 'border-ink/60 text-ink hover:border-accent/60'
                        : 'border-dotted border-muted/60 text-muted hover:border-accent/60'
                  }`}
                >
                  {tok.ja}
                </button>
              );
            })}
            {tail && <span className="pb-1 text-muted">{tail}</span>}
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-[12px] text-accent/80">
            <span aria-hidden="true">↑</span> {ui.tapHint}
          </p>
          <p lang="ja" className="mt-3 text-[14px] text-muted">
            {example.kana}
          </p>
          <p className="text-[14px] text-muted">{example.romaji}</p>
          {c.translation !== c.input && <p className="mt-3 text-[17px] font-medium text-ink">{c.translation}</p>}

        </div>

        {/* The word's card, like the app's breakdown sheet. */}
        <div className="flex flex-col rounded-2xl border border-line bg-ground/60 p-5 md:p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              {ui.breakdown} · {active + 1} / {n}
            </p>
            <div className="flex gap-2">
              <Arrow dir="prev" label={ui.prev} disabled={active === 0} onClick={() => setActive(active - 1)} />
              <Arrow dir="next" label={ui.next} disabled={active === n - 1} onClick={() => setActive(active + 1)} />
            </div>
          </div>

          {example.tokens.map((tok, i) => (
            <div key={tok.ja} id={`${id}-${i}`} hidden={i !== active} className="pop-in mt-5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span lang="ja" className="font-jp text-[40px] font-bold leading-none text-ink">
                  {tok.ja}
                </span>
                <span className="text-[14px] text-muted">{tok.romaji}</span>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <span className="rounded-md bg-line px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-muted">
                  ◆ {ui.pos[tok.pos]}
                </span>
                <span className="text-[19px] font-semibold text-ink">{c.meanings[i]}</span>
              </div>
              {tok.pieces && c.pieces && (
                <div className="mt-5">
                  <Label>{ui.parts}</Label>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    {tok.pieces.map((piece, j) => (
                      <Fragment key={piece}>
                        {j > 0 && <span className="text-muted">+</span>}
                        <span className="rounded-xl border border-line px-3 py-1.5 text-[14px]">
                          <span lang="ja" className="font-jp font-bold text-ink">
                            {piece}
                          </span>{' '}
                          <span className="text-muted">{c.pieces![j]}</span>
                        </span>
                      </Fragment>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* The words as dots, like the app's map under the sentence. */}
          <div className="mt-auto flex gap-1.5 pt-6" aria-hidden="true">
            {example.tokens.map((tok, i) => (
              <span
                key={tok.ja}
                className={`h-1 flex-1 rounded-full transition-colors ${i === active ? 'bg-accent' : 'bg-line'}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 border-t border-line px-6 py-5 md:grid-cols-2 md:px-8">
        <div>
          <Label>{ui.literal}</Label>
          <p className="mt-1 text-[15px] text-muted">{c.literal}</p>
        </div>
        {c.also && (
          <div>
            <Label>{ui.alsoMeans}</Label>
            <p className="mt-1 text-[15px] text-muted">{c.also.join(' · ')}</p>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={`${id}-insight`}
        className="flex w-full items-center justify-between gap-4 border-t border-accent/25 bg-accent/[0.06] px-6 py-4 text-left transition-colors hover:bg-accent/[0.1] md:px-8"
      >
        <span className="text-[14px] font-semibold text-accent">
          {ui.didYouKnow} <span className="text-ink">{c.insightTitle}</span>
        </span>
        <span
          aria-hidden="true"
          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-accent/40 text-accent transition-transform ${open ? 'rotate-45' : ''}`}
        >
          +
        </span>
      </button>
      <div id={`${id}-insight`} hidden={!open} className="pop-in bg-accent/[0.06] px-6 pb-6 md:px-8">
        <p className="text-[15px] leading-relaxed text-ink/90">{c.insight}</p>
      </div>
    </article>
  );
}
