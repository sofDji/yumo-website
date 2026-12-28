'use client';

import { useEffect, useState } from 'react';
import { inviteCode } from '@/lib/invite';

// The friend's code, read from the address: the page itself is the same file
// for everyone. Nothing shows when the address carries no code.
export function InviteCode({ label, copy, copied }: { label: string; copy: string; copied: string }) {
  const [code, setCode] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  useEffect(() => setCode(inviteCode(window.location.pathname)), []);
  useEffect(() => {
    if (!done) return;
    const timer = setTimeout(() => setDone(false), 2000);
    return () => clearTimeout(timer);
  }, [done]);
  if (!code) return null;
  return (
    <div className="mt-3 flex items-center justify-between gap-3 rounded-[22px] border border-line bg-surface px-4 py-3">
      <div>
        <p role="status" className="text-xs text-muted">{done ? copied : label}</p>
        <p className="mt-0.5 select-all font-mono text-[21px] tracking-[2.5px]">{code}</p>
      </div>
      <button
        type="button"
        aria-label={copy}
        onClick={() => void navigator.clipboard?.writeText(code).then(() => setDone(true), () => {})}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-ground"
      >
        <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={done ? '#E9ECA5' : 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {done ? (
            <path d="M5 12.500l4.500 4.500L19 7.500" />
          ) : (
            <>
              <rect x="9" y="9" width="11" height="11" rx="2.500" />
              <path d="M5 15V6a2 2 0 0 1 2-2h8" />
            </>
          )}
        </svg>
      </button>
    </div>
  );
}
