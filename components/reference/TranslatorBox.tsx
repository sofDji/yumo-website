'use client';

import { useId, useState, type KeyboardEvent } from 'react';
import type { Locale } from '@/lib/i18n';
import { detectDirection, type Direction } from '@/lib/direction';
import { MAX_SENTENCE, webAppLink } from '@/lib/web-app';
import { WEB_COPY } from '@/lib/web-copy';

// The translator page's tool: the same input card as the Translator in Yumo
// on the web (yumo-web, Composer.tsx, home variant), so the page someone lands
// on from a search is the tool itself. Translate opens the web app with the
// sentence and the pair: the first sentence is translated straight away, without
// an account; the next ones ask for a free Apple or Google sign-in first. Nothing is translated or sent from this page.

const UI: Record<Locale, { swap: string; paste: string; placeholder: string; hint: string; signIn: string }> = {
  en: {
    swap: 'Swap languages',
    paste: 'Paste',
    placeholder: 'Type or paste a sentence…',
    hint: 'Enter to translate · Shift+Enter for a new line',
    signIn: 'Then 3 a week with a free Apple or Google sign-in.',
  },
  fr: {
    swap: 'Inverser les langues',
    paste: 'Coller',
    placeholder: 'Tape ou colle une phrase…',
    hint: 'Entrée pour traduire · Maj+Entrée pour aller à la ligne',
    signIn: 'Ensuite, 3 par semaine avec une connexion gratuite Apple ou Google.',
  },
  de: {
    swap: 'Sprachen tauschen',
    paste: 'Einfügen',
    placeholder: 'Satz eingeben oder einfügen…',
    hint: 'Enter zum Übersetzen · Umschalt+Enter für eine neue Zeile',
    signIn: 'Danach 3 pro Woche mit kostenloser Anmeldung über Apple oder Google.',
  },
  es: {
    swap: 'Cambiar idiomas',
    paste: 'Pegar',
    placeholder: 'Escribe o pega una frase…',
    hint: 'Intro para traducir · Mayús+Intro para una nueva línea',
    signIn: 'Después, 3 a la semana iniciando sesión gratis con Apple o Google.',
  },
  ko: {
    swap: '언어 바꾸기',
    paste: '붙여넣기',
    placeholder: '문장을 입력하거나 붙여 넣으세요…',
    hint: 'Enter로 번역 · Shift+Enter로 줄바꿈',
    signIn: '그다음부터는 Apple 또는 Google로 무료 로그인하면 매주 3문장.',
  },
  vi: {
    swap: 'Đổi ngôn ngữ',
    paste: 'Dán',
    placeholder: 'Nhập hoặc dán một câu…',
    hint: 'Enter để dịch · Shift+Enter để xuống dòng',
    signIn: 'Sau đó, 3 câu mỗi tuần khi đăng nhập miễn phí bằng Apple hoặc Google.',
  },
};

/** On the sentence analyzer: the same card for Japanese only, so there is no pair to choose. */
export interface AnalyzeLabels {
  label: string;
  placeholder: string;
  button: string;
}

export function TranslatorBox({ locale, analyze }: { locale: Locale; analyze?: AnalyzeLabels }) {
  const ui = UI[locale];
  const web = WEB_COPY[locale];
  const id = useId();
  const [text, setText] = useState('');
  // The swap button overrides the detected direction until the text is cleared, as in the app.
  const [override, setOverride] = useState<Direction | null>(null);
  const direction = override ?? detectDirection(text);
  const trimmed = text.trim();

  const source = locale.toUpperCase();
  const left = direction === 'to_ja' ? source : 'JP';
  const right = direction === 'to_ja' ? 'JP' : source;

  const change = (value: string) => {
    setText(value.slice(0, MAX_SENTENCE));
    if (!value) setOverride(null);
  };

  const send = () => {
    if (!trimmed) return;
    window.location.assign(webAppLink(locale, { text: trimmed, ...(override && { direction: override }) }));
  };

  const paste = async () => {
    try {
      change(text + (await navigator.clipboard.readText()));
    } catch {
      // Clipboard refused: the keyboard still pastes.
    }
  };

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter translates, Shift+Enter breaks the line. While a Korean or Japanese
    // keyboard is composing, Enter only confirms the letters.
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing || e.keyCode === 229) return;
    e.preventDefault();
    send();
  }

  const count = (
    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#8A8A90]">
      {text.length} / {MAX_SENTENCE}
    </span>
  );

  return (
    <div className="flex flex-col gap-3">
      <form
        data-store-cta
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className="flex flex-col gap-[10px] rounded-[28px] border border-white/[0.08] bg-[#141416] px-5 pb-4 pt-5 text-left transition-[border-color,box-shadow] duration-300 focus-within:border-white/[0.09] focus-within:shadow-[0_0_0_4px_rgba(255,255,255,0.035),0_24px_70px_rgba(0,0,0,0.55)]"
      >
        {!analyze && (
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-black p-1">
            <span className="flex h-[30px] items-center rounded-full bg-[#2A2A2D] px-3 font-mono text-[12px] tracking-[0.08em] text-white">
              {left}
            </span>
            <button
              type="button"
              aria-label={ui.swap}
              onClick={() => setOverride(direction === 'to_ja' ? 'from_ja' : 'to_ja')}
              className="flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-full text-[#8E8E93] transition-colors hover:text-white"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 7h13l-4-4" />
                <path d="M17 17H4l4 4" />
              </svg>
            </button>
            <span className="flex h-[30px] items-center px-3 font-mono text-[12px] tracking-[0.08em] text-[#C7C7CC]">
              {right}
            </span>
          </div>
          {count}
        </div>
        )}

        <label htmlFor={id} className="sr-only">
          {analyze?.label ?? web.boxLabel}
        </label>
        <textarea
          id={id}
          rows={analyze ? 1 : 4}
          value={text}
          maxLength={MAX_SENTENCE}
          placeholder={analyze?.placeholder ?? ui.placeholder}
          onChange={(e) => change(e.target.value)}
          onKeyDown={onKeyDown}
          className={`w-full resize-none border-0 bg-transparent px-[2px] py-[6px] text-[20px] leading-[1.4] text-white outline-none placeholder:text-[#8A8A90] md:text-[22px] ${
            analyze ? '[field-sizing:content] max-h-[200px] min-h-[52px]' : 'h-[106px] md:h-auto'
          }`}
        />

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={ui.paste}
            onClick={paste}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/[0.09] bg-[#2A2A2D] text-[#C7C7CC] transition-colors hover:text-white"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="6" y="4" width="12" height="17" rx="2" />
              <path d="M9 4V3h6v1" />
            </svg>
          </button>
          {analyze && count}
          <span className="ml-auto hidden text-[12px] text-[#8A8A90] md:inline">{analyze ? null : ui.hint}</span>
          <button
            type="submit"
            disabled={!trimmed}
            className="ml-auto inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#E9ECA5] px-5 text-[15px] font-semibold text-[#15160F] disabled:cursor-default disabled:opacity-40 md:ml-0"
          >
            {analyze?.button ?? web.translate}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </form>
      <p className="px-1 text-[13px] leading-relaxed text-muted">
        {web.boxFree}. {ui.signIn}
      </p>
    </div>
  );
}
