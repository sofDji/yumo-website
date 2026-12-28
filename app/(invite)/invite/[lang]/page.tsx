import { ContinueOnWeb } from '@/components/invite/ContinueOnWeb';
import { InviteCode } from '@/components/invite/InviteCode';
import { Logo } from '@/components/ui/Logo';
import type { Locale } from '@/lib/i18n';
import { INVITE_COPY } from '@/lib/invite';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/site';

// An invitation written in Japanese, read word by word the way the app shows it.
export default async function InvitePage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Locale;
  const t = INVITE_COPY[lang];
  const [before, after] = t.gift.split('{credits}');
  return (
    <main className="mx-auto flex min-h-svh max-w-[430px] flex-col px-6 pb-8 pt-7">
      <Logo height={24} priority />
      <div className="flex flex-1 flex-col justify-center py-9">
        <p className="text-base text-muted">{t.from}</p>
        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-6">
          <Word ja="一緒に" romaji="issho ni" meaning={t.words.together} />
          <Word ja="日本語" romaji="nihongo" meaning={t.words.japanese} />
          <Word ja="を" romaji="o" meaning={t.words.object} quiet />
          <Word ja="勉強しませんか？" romaji="benkyou shimasen ka?" meaning={t.words.study} />
        </div>
        <h1 className="mt-10 text-[26px] font-light leading-8 text-[#C9C9C4]">
          {before}
          <span className="whitespace-nowrap font-extrabold text-accent">{t.credits}</span>
          {after}
        </h1>
      </div>
      {PLAY_STORE_URL === '' ? (
        <Download href={APP_STORE_URL} label={t.download} />
      ) : (
        <>
          <span className="on-ios on-desktop"><Download href={APP_STORE_URL} label={t.download} /></span>
          <span className="on-android"><Download href={PLAY_STORE_URL} label={t.download} /></span>
        </>
      )}
      <ContinueOnWeb lang={lang} label={t.web} />
      <InviteCode label={t.codeLabel} copy={t.copy} copied={t.copied} />
      <p className="mt-3.5 text-center text-[13px] leading-5 text-muted">{PLAY_STORE_URL === '' ? t.note : t.noteBoth}</p>
    </main>
  );
}

function Download({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="flex min-h-[54px] items-center justify-center rounded-full bg-accent px-6 text-[17px] font-bold text-ground">
      {label}
    </a>
  );
}

function Word({ ja, romaji, meaning, quiet }: { ja: string; romaji: string; meaning: string; quiet?: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-[13px] leading-[18px] text-muted">{romaji}</span>
      <span lang="ja" className="whitespace-nowrap font-jp text-[34px] font-bold leading-[50px]">{ja}</span>
      <span aria-hidden className={`w-full border-t-2 ${quiet ? 'border-[#4A4A4E]' : 'border-accent'}`} />
      <span className={`mt-[7px] whitespace-nowrap text-[15px] leading-5 ${quiet ? 'text-muted' : 'font-bold'}`}>{meaning}</span>
    </div>
  );
}
