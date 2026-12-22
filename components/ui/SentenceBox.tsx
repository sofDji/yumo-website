'use client';

import { useId, useState, type KeyboardEvent } from 'react';
import { JAPANESE_NAME, LOCALE_NAME, type Locale } from '@/lib/i18n';
import { MAX_SENTENCE, webAppLink } from '@/lib/web-app';
import { WEB_COPY } from '@/lib/web-copy';

/**
 * Write a sentence here, read its translation in Yumo on the web. Nothing is
 * translated or sent from this page: the button opens the app with the
 * sentence, and an empty box opens the app's own Translator.
 *
 * `compact` is the hero's version: one line, so the cards below it show on the
 * first screen.
 */
export function SentenceBox({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const t = WEB_COPY[locale];
  const id = useId();
  const [text, setText] = useState('');

  const go = () => window.location.assign(webAppLink(locale, { text }));

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    // Same keys as the app: Enter translates, Shift+Enter breaks the line. While
    // a Korean or Japanese keyboard is composing, Enter only confirms the letters.
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;
    e.preventDefault();
    go();
  }

  if (compact) {
    return (
      <form
        data-store-cta
        onSubmit={(e) => {
          e.preventDefault();
          go();
        }}
        className="flex w-full items-center gap-2 rounded-[18px] border border-[#333] bg-[#181818] p-[7px] pl-4 text-left transition-colors duration-200 focus-within:border-white/40 md:pl-5"
      >
        <label htmlFor={id} className="sr-only">
          {t.boxLabel}
        </label>
        <input
          id={id}
          type="text"
          enterKeyHint="go"
          autoComplete="off"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={MAX_SENTENCE}
          placeholder={t.boxPlaceholder}
          className="sentence-line min-w-0 flex-1 text-ellipsis bg-transparent py-2 text-[16px] text-ink placeholder:text-[14px] placeholder:text-muted md:placeholder:text-[16px]"
        />
        <button
          type="submit"
          className="shrink-0 whitespace-nowrap rounded-xl bg-accent px-3.5 py-3 text-[14px] font-semibold text-[#15160F] transition-colors duration-200 hover:bg-white md:px-5"
        >
          {t.translate}
        </button>
      </form>
    );
  }

  return (
    <form
      data-store-cta
      onSubmit={(e) => {
        e.preventDefault();
        go();
      }}
      className="w-full rounded-2xl border border-white/15 bg-surface p-5 text-left shadow-lift transition-colors duration-200 focus-within:border-white/30"
    >
      <p className="inline-flex gap-2.5 rounded-full border border-line px-3 py-1.5 text-xs text-muted">
        <span className="font-semibold text-ink">{LOCALE_NAME[locale]}</span>
        <span aria-hidden>⇄</span>
        <span>{JAPANESE_NAME[locale]}</span>
      </p>
      <label htmlFor={id} className="sr-only">
        {t.boxLabel}
      </label>
      <textarea
        id={id}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKeyDown}
        maxLength={MAX_SENTENCE}
        rows={2}
        placeholder={t.boxPlaceholder}
        className="mt-3 block w-full resize-none bg-transparent px-1 py-1 text-[19px] leading-relaxed text-ink outline-none placeholder:text-muted/80 md:text-[21px]"
      />
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <span className="text-[13px] text-muted">{t.boxFree}</span>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[15px] font-semibold text-[#15160F] shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
        >
          {t.translate} <span aria-hidden>→</span>
        </button>
      </div>
    </form>
  );
}
