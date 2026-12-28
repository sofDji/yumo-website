'use client';

import { useEffect, useState } from 'react';
import { inviteCode, webInviteUrl } from '@/lib/invite';
import type { Locale } from '@/lib/i18n';

// The same gift in the browser. The code is in the address of this page, so it
// joins the link once the page runs; without it the link still opens Yumo.
export function ContinueOnWeb({ lang, label }: { lang: Locale; label: string }) {
  const [code, setCode] = useState<string | null>(null);
  useEffect(() => setCode(inviteCode(window.location.pathname)), []);
  return (
    <a href={webInviteUrl(lang, code)} className="mt-3 flex min-h-[54px] items-center justify-center rounded-full border border-line px-6 text-[17px] font-bold">
      {label}
    </a>
  );
}
