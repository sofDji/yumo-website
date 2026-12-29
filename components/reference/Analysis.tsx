'use client';

import { Fragment, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { ANALYZER_COPY, SENTENCES } from '@/lib/reference/analyzer-copy';
import { TRANSLATOR_COPY } from '@/lib/reference/translator-copy';

// A sentence already analyzed, laid out like a result in Yumo on the web: every word
// between its reading and its meaning, and the open word explained below. All three
// sentences and every note are in the HTML, so search engines read what a visitor taps through.

export function Analysis({ locale }: { locale: Locale }) {
  const copy = ANALYZER_COPY[locale];
  const pos = TRANSLATOR_COPY[locale].ui.pos;
  const [sentence, setSentence] = useState(0);
  const [open, setOpen] = useState(SENTENCES.map((s) => s.open));

  return (
    <div>
      <div role="group" aria-label={copy.examples} className="flex flex-wrap gap-2">
        {SENTENCES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={i === sentence}
            onClick={() => setSentence(i)}
            className={`cursor-pointer rounded-full border px-4 py-2.5 text-[14px] transition-colors ${
              i === sentence ? 'border-accent text-ink' : 'border-line text-muted hover:text-ink'
            }`}
          >
            {copy.sentences[s.id].where}
          </button>
        ))}
      </div>

      {SENTENCES.map((s, i) => {
        const c = copy.sentences[s.id];
        const at = open[i];
        return (
          <div key={s.id} hidden={i !== sentence} className="mt-7">
            <p className="text-[22px] font-medium leading-snug text-ink">{c.translation}</p>
            <p lang="ja" className="font-jp mt-1 text-[14px] text-muted">
              {s.kana}
            </p>

            <div className="mt-5 flex flex-wrap items-start gap-x-3 gap-y-5 md:gap-x-5">
              {s.words.map((word, j) => {
                const on = j === at;
                const small = word.pos === 'particle';
                return (
                  <button
                    key={j}
                    type="button"
                    aria-pressed={on}
                    aria-controls={`${s.id}-${j}`}
                    onClick={() => setOpen(open.map((o, k) => (k === i ? j : o)))}
                    className="group cursor-pointer text-center"
                  >
                    <span className={`block text-[13px] ${on ? 'text-accent' : 'text-muted'}`}>{word.romaji}</span>
                    <span
                      lang="ja"
                      className={`font-jp mt-1 block whitespace-nowrap border-b-2 pb-1.5 text-[28px] font-bold leading-tight transition-colors md:text-[36px] ${
                        on
                          ? 'border-accent text-accent'
                          : `group-hover:border-accent/60 ${small ? 'border-line text-muted' : 'border-dotted border-muted text-ink'}`
                      }`}
                    >
                      {word.ja}
                    </span>
                    <span
                      className={`mt-2 block text-[14px] ${
                        on ? 'font-semibold text-accent' : small ? 'text-muted' : 'font-medium text-ink'
                      }`}
                    >
                      {c.words[j][0]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 border-t border-line pt-5 md:min-h-[190px]">
              {s.words.map((word, j) => (
                <div key={j} id={`${s.id}-${j}`} hidden={j !== at}>
                  <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span lang="ja" className="font-jp text-[24px] font-bold text-ink">
                      {word.ja}
                    </span>
                    <span className="text-[14px] text-muted">{word.romaji}</span>
                    <span className="text-[17px] font-semibold text-ink">{c.words[j][0]}</span>
                    <span className="inline-block text-[14px] lowercase text-muted first-letter:uppercase">{pos[word.pos]}</span>
                  </p>
                  <p className="mt-3 max-w-prose text-[16px] leading-relaxed text-ink/90">{c.words[j][1]}</p>
                  {word.parts && c.parts && <Pieces parts={word.parts} meanings={c.parts} />}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** A verb form cut into its pieces, each with its reading and what it adds. */
export function Pieces({
  parts,
  meanings,
  big = false,
}: {
  parts: { ja: string; romaji: string }[];
  meanings: string[];
  big?: boolean;
}) {
  return (
    <div className="mt-5 flex flex-wrap items-start gap-x-3 gap-y-4">
      {parts.map((part, i) => (
        <Fragment key={part.ja}>
          {i > 0 && (
            <span aria-hidden="true" className={`text-muted ${big ? 'pt-2 text-[24px] leading-none' : 'pt-0.5'}`}>
              +
            </span>
          )}
          <span>
            <span lang="ja" className={`font-jp block font-bold text-ink ${big ? 'text-[32px] leading-tight' : 'text-[19px]'}`}>
              {part.ja}
            </span>
            <span className="block text-[13px] text-muted">{part.romaji}</span>
            <span className="block text-[14px] text-ink">{meanings[i]}</span>
          </span>
        </Fragment>
      ))}
    </div>
  );
}
