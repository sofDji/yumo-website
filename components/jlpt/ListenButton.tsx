'use client';

import { speak, useCanSpeak } from '@/components/reference/speech';

/** Says a word with the device's Japanese voice. Not there at all on a browser without one. */
export function ListenButton({ kana, label }: { kana: string; label: string }) {
  const can = useCanSpeak();
  if (!can) return null;
  return (
    <button
      type="button"
      onClick={() => speak(kana)}
      className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-4 text-[14px] text-ink transition-colors hover:border-ink"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 10v4h4l5 4V6L8 10z" />
        <path d="M16 9a4 4 0 0 1 0 6" />
      </svg>
      {label}
    </button>
  );
}
