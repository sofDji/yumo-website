'use client';

import { useEffect, useState } from 'react';

const SEEN_KEY = 'yumo-app-popup-seen';
/** Waits a few seconds, so the page is read before the invitation appears. */
const DELAY_MS = 6000;

interface Copy {
  title: string;
  body: string;
  cta: string;
  qr: string;
  close: string;
}

/**
 * Shows the App Store invitation once per visit: after a short delay, on a
 * computer (with a QR code to scan with an iPhone) and on an iPhone (the link
 * itself). Closing it, by the button, the backdrop or Escape, keeps it shut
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
    <div className="fixed inset-0 z-[70] flex items-end justify-center md:items-center md:p-6">
      <button type="button" aria-label={t.close} onClick={close} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="app-popup-title"
        className="relative w-full rounded-t-3xl border border-line bg-surface p-7 shadow-lift md:max-w-md md:rounded-3xl md:p-8"
      >
        <button
          type="button"
          onClick={close}
          aria-label={t.close}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:text-ink"
        >
          <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <h2 id="app-popup-title" className="pr-10 text-[22px] font-semibold leading-tight tracking-tight">
          {t.title}
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{t.body}</p>

        {desktop && (
          <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-line bg-[#0c0c0c] p-5">
            <div className="h-[168px] w-[168px] overflow-hidden rounded-xl" dangerouslySetInnerHTML={{ __html: qr }} />
            <p className="text-[13px] text-muted">{t.qr}</p>
          </div>
        )}

        <a
          href={url}
          target="_blank"
          rel="noopener"
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-[15px] font-semibold text-[#15160F] transition-opacity hover:opacity-90"
        >
          {t.cta} →
        </a>
      </div>
    </div>
  );
}
