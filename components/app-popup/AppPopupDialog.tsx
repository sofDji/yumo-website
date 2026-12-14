'use client';

import { useEffect, useState } from 'react';

const SEEN_KEY = 'yumo-app-popup-seen';
/** Waits a few seconds, so the page is read before the invitation slides in. */
const DELAY_MS = 6000;

interface Copy {
  title: string;
  body: string;
  cta: string;
  qr: string;
  close: string;
}

/**
 * A card that slides in at the bottom right of a computer's screen (with a QR
 * code to scan with an iPhone), or along the bottom of an iPhone (the link).
 * It does not cover the page: the page stays usable behind it. It shows once
 * per session, after a short delay; the close button or Escape keep it shut
 * for the rest of the session. Android gets nothing: there is no app there yet.
 */
export function AppPopupDialog({ url, qr, t }: { url: string; qr: string; t: Copy }) {
  const [device, setDevice] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const d = document.documentElement.dataset.device ?? 'desktop';
    if (d === 'android') return;
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      /* private mode: show it anyway */
    }
    setDevice(d);
    const timer = window.setTimeout(() => setOpen(true), DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // close only reads sessionStorage and setOpen, both stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function close() {
    setOpen(false);
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* ignore */
    }
  }

  if (!open || device === null) return null;
  const desktop = device === 'desktop';

  return (
    <div
      role="dialog"
      aria-labelledby="app-popup-title"
      className="app-popup-in fixed inset-x-3 bottom-3 z-[70] overflow-hidden rounded-[22px] border border-white/10 p-5 text-ink shadow-lift md:inset-x-auto md:bottom-5 md:right-5 md:w-[340px] md:p-[18px]"
    >
      <div className="app-popup-bg absolute inset-0" aria-hidden />
      <button
        type="button"
        onClick={close}
        aria-label={t.close}
        className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-black/40 text-white/80 transition-colors hover:text-white"
      >
        <svg viewBox="0 0 24 24" aria-hidden className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <div className="relative">
        <h2 id="app-popup-title" className="pr-8 text-[18px] font-semibold leading-tight tracking-tight md:text-[19px]">
          {t.title}
        </h2>
        <p className="mt-1.5 text-[14px] leading-relaxed text-white/85">{t.body}</p>

        {desktop && (
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/40 p-2.5">
            <div
              className="h-[64px] w-[64px] shrink-0 overflow-hidden rounded-md [&_svg]:h-full [&_svg]:w-full"
              dangerouslySetInnerHTML={{ __html: qr }}
            />
            <p className="text-[12.5px] leading-snug text-white/80">{t.qr}</p>
          </div>
        )}

        <a
          href={url}
          target="_blank"
          rel="noopener"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-[14.5px] font-semibold text-[#15160F] transition-opacity hover:opacity-90"
        >
          {t.cta} →
        </a>
      </div>
    </div>
  );
}
