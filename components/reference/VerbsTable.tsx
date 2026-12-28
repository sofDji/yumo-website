'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { localePath, type Locale } from '@/lib/i18n';
import { VERBS, VERB_EXAMPLES, VERB_UI, type Verb, type VerbGroup } from '@/lib/reference/verbs-copy';
import { SaasCta } from './SaasCta';

// The searchable verb table and the example sentences of /japanese-verbs.
// All 50 verbs and every breakdown are rendered on the server for SEO; the
// search and group filter only hide rows in the browser. No tracking, no
// network request, no library. Every Japanese form carries its romaji
// directly underneath, and the dictionary form its meaning too.

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

function Form({ jp, romaji }: { jp: string; romaji: string }) {
  return (
    <span className="block">
      <span lang="ja" className="font-jp block text-[19px] font-semibold leading-snug text-ink">{jp}</span>
      <span className="block text-sm text-accent">{romaji}</span>
    </span>
  );
}

export function VerbsTable({ locale }: { locale: Locale }) {
  const ui = VERB_UI[locale];
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<VerbGroup | 0>(0);

  const visible = useMemo(() => {
    const needle = normalize(query);
    return VERBS.filter((verb: Verb) => {
      if (group !== 0 && verb.group !== group) return false;
      if (needle === '') return true;
      const haystack = normalize(
        [verb.jp, verb.romaji, verb.te, verb.teRomaji, verb.nai, verb.naiRomaji, verb.ta, verb.taRomaji, verb.meaning[locale]].join(' '),
      );
      return haystack.includes(needle);
    });
  }, [query, group, locale]);

  const filters: { value: VerbGroup | 0; label: string }[] = [
    { value: 0, label: ui.all },
    { value: 1, label: ui.groups[0] },
    { value: 2, label: ui.groups[1] },
    { value: 3, label: ui.groups[2] },
  ];

  return (
    <>
      <section className="mt-14 border-t border-line pt-12 lg:mt-20 lg:pt-16">
        <h2 className="text-[26px] font-semibold leading-tight tracking-tight text-ink md:text-[30px]">{ui.tableTitle}</h2>
        <p className="mt-4 max-w-prose text-[16px] leading-relaxed text-muted">{ui.tableIntro}</p>

        <div className="mt-8 flex flex-col gap-4">
          <label className="block">
            <span className="sr-only">{ui.searchLabel}</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={ui.searchPlaceholder}
              className="w-full max-w-md rounded-full border border-line bg-surface px-5 py-3 text-[15px] text-ink placeholder:text-muted focus:border-accent/60 focus:outline-none"
            />
          </label>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={ui.group}>
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                aria-pressed={group === filter.value}
                onClick={() => setGroup(filter.value)}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  group === filter.value
                    ? 'border-accent bg-accent font-semibold text-black'
                    : 'border-line text-muted hover:border-accent/40 hover:text-ink'
                }`}
              >
                {filter.label}
              </button>
            ))}
            <span className="ml-2 text-sm text-muted" aria-live="polite">
              {visible.length} {ui.results}
            </span>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line text-sm text-muted">
                <th scope="col" className="py-3 pr-4 font-medium">{ui.verb}</th>
                <th scope="col" className="py-3 pr-4 font-medium">{ui.group}</th>
                <th scope="col" className="py-3 pr-4 font-medium">{ui.teForm}</th>
                <th scope="col" className="py-3 pr-4 font-medium">{ui.negative}</th>
                <th scope="col" className="py-3 font-medium">{ui.past}</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((verb) => (
                <tr key={verb.jp} className="border-b border-line align-top">
                  <th scope="row" className="py-4 pr-4 font-normal">
                    <Form jp={verb.jp} romaji={verb.romaji} />
                    <span className="mt-1 block text-[15px] text-ink">{verb.meaning[locale]}</span>
                  </th>
                  <td className="py-4 pr-4">
                    <span className="inline-block rounded-full border border-line px-3 py-1 text-sm text-muted">
                      {ui.group} {verb.group}
                    </span>
                  </td>
                  <td className="py-4 pr-4"><Form jp={verb.te} romaji={verb.teRomaji} /></td>
                  <td className="py-4 pr-4"><Form jp={verb.nai} romaji={verb.naiRomaji} /></td>
                  <td className="py-4"><Form jp={verb.ta} romaji={verb.taRomaji} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          {visible.length === 0 && <p className="py-8 text-[15px] text-muted">{ui.none}</p>}
        </div>
      </section>

      <section className="mt-14 border-t border-line pt-12 lg:mt-20 lg:pt-16">
        <h2 className="text-[26px] font-semibold leading-tight tracking-tight text-ink md:text-[30px]">{ui.examplesTitle}</h2>
        <p className="mt-4 max-w-prose text-[16px] leading-relaxed text-muted">{ui.examplesIntro}</p>
        {VERB_EXAMPLES.map((example) => (
          <div key={example.jp} className="mt-10">
            <p lang="ja" className="font-jp text-[26px] font-semibold leading-snug text-ink sm:text-[32px]">{example.jp}</p>
            <p className="mt-1 text-sm text-accent">{example.romaji}</p>
            <p className="mt-1 text-[15px] text-ink">{example.translation[locale]}</p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-5">
              {example.words.map((word, i) => (
                <li key={`${word.jp}-${i}`}>
                  <span lang="ja" className={`font-jp block text-[24px] font-semibold leading-tight ${i === example.words.length - 1 ? 'text-accent' : 'text-ink'}`}>
                    {word.jp}
                  </span>
                  <span className="mt-1 block text-sm text-accent">{word.romaji}</span>
                  <span className="block text-sm text-muted">{word.gloss[locale]}</span>
                </li>
              ))}
            </ul>
            <SaasCta locale={locale} />
          </div>
        ))}
      </section>

      <nav aria-label={ui.nextTitle} className="mt-14 border-t border-line pt-12 lg:mt-20">
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">{ui.nextTitle}</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {ui.next.map((link) => (
            <li key={link.path}>
              <Link
                href={localePath(locale, link.path)}
                className="block rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-accent/40 hover:text-ink"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
