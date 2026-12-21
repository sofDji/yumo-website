'use client';

import { useRef, useState, type ReactNode } from 'react';
import type { Locale } from '@/lib/i18n';

// Client-side filter for the anime / manga shelves. All cards are rendered
// on the server for SEO; this only toggles their visibility in the browser.
// No tracking, no network request, no library.

const COPY: Record<Locale, { label: string; placeholder: string; clear: string; results: string; none: string; noneHint: string }> = {
  en: { label: 'Search an anime or manga', placeholder: 'Search Naruto, Frieren, 鬼滅の刃…', clear: 'Clear search', results: 'titles', none: 'No title matches your search.', noneHint: 'Try another spelling, or clear the search to see the full shelf.' },
  fr: { label: 'Chercher un anime ou un manga', placeholder: 'Chercher Naruto, Frieren, 鬼滅の刃…', clear: 'Effacer la recherche', results: 'titres', none: 'Aucun titre ne correspond à ta recherche.', noneHint: 'Essaie une autre orthographe, ou efface la recherche pour voir toute l’étagère.' },
  de: { label: 'Anime oder Manga suchen', placeholder: 'Naruto, Frieren, 鬼滅の刃 suchen…', clear: 'Suche löschen', results: 'Titel', none: 'Kein Titel passt zu deiner Suche.', noneHint: 'Versuche eine andere Schreibweise oder lösche die Suche, um das ganze Regal zu sehen.' },
  es: { label: 'Buscar un anime o manga', placeholder: 'Buscar Naruto, Frieren, 鬼滅の刃…', clear: 'Borrar búsqueda', results: 'títulos', none: 'Ningún título coincide con tu búsqueda.', noneHint: 'Prueba otra ortografía o borra la búsqueda para ver todo el estante.' },
  ko: { label: '애니나 만화 검색', placeholder: '나루토, 프리렌, 鬼滅の刃 검색…', clear: '검색 지우기', results: '작품', none: '검색과 맞는 작품이 없어요.', noneHint: '다른 표기로 검색하거나, 검색을 지워 전체 서가를 보세요.' },
  vi: { label: 'Tìm anime hoặc manga', placeholder: 'Tìm Naruto, Frieren, 鬼滅の刃…', clear: 'Xoá tìm kiếm', results: 'tựa', none: 'Không có tựa nào khớp với tìm kiếm.', noneHint: 'Thử cách viết khác, hoặc xoá tìm kiếm để xem toàn bộ kệ.' },
};

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9぀-ヿ㐀-鿿가-힣]+/g, ' ')
    .trim();
}

export function AnimeSearch({ locale, children }: { locale: Locale; children: ReactNode }) {
  const copy = COPY[locale];
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [count, setCount] = useState<number | null>(null);

  function apply(raw: string) {
    setQuery(raw);
    const root = rootRef.current;
    if (!root) return;
    const needle = normalize(raw);
    const tokens = needle === '' ? [] : needle.split(' ');
    const matchedSlugs = new Set<string>();
    root.querySelectorAll<HTMLElement>('[data-work-search]').forEach((card) => {
      const haystack = normalize(card.dataset.workSearch ?? '');
      const compact = haystack.replace(/ /g, '');
      const show = tokens.every((token) => haystack.includes(token) || compact.includes(token));
      card.hidden = !show;
      if (show && card.dataset.workSlug) matchedSlugs.add(card.dataset.workSlug);
    });
    root.querySelectorAll<HTMLElement>('[data-work-section]').forEach((section) => {
      const anyVisible = section.querySelector('[data-work-search]:not([hidden])') !== null;
      section.hidden = !anyVisible;
    });
    setCount(tokens.length === 0 ? null : matchedSlugs.size);
  }

  function clear() {
    apply('');
    inputRef.current?.focus();
  }

  return (
    <div ref={rootRef}>
      <div className="sticky top-4 z-20 mt-10 rounded-2xl border border-line bg-surface/95 p-4 shadow-lg backdrop-blur">
        <label htmlFor="anime-search" className="text-sm font-semibold text-ink">
          {copy.label}
        </label>
        <div role="search" className="mt-2 flex items-center gap-2">
          <input
            ref={inputRef}
            id="anime-search"
            type="search"
            value={query}
            onChange={(event) => apply(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && query !== '') clear();
            }}
            placeholder={copy.placeholder}
            autoComplete="off"
            className="min-w-0 flex-1 rounded-xl border border-line bg-black/30 px-4 py-3 text-[15px] text-ink placeholder:text-muted hover:border-muted/50 focus:border-muted/60 focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-ink/20"
          />
          {query !== '' && (
            <button
              type="button"
              onClick={clear}
              className="shrink-0 rounded-xl border border-line px-3 py-3 text-sm font-semibold text-ink hover:border-muted/50 focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-ink/20"
            >
              {copy.clear}
            </button>
          )}
        </div>
        {count !== null && (
          <p aria-live="polite" className="mt-2 text-sm text-muted">
            {count} {copy.results}
          </p>
        )}
      </div>
      {count === 0 && (
        <div className="mt-8 rounded-2xl border border-line bg-surface p-6 text-center">
          <p className="font-semibold text-ink">{copy.none}</p>
          <p className="mt-2 text-sm text-muted">{copy.noneHint}</p>
          <button
            type="button"
            onClick={clear}
            className="mt-4 rounded-full bg-accent px-4 py-2 text-sm font-bold text-black focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-ink/30"
          >
            {copy.clear}
          </button>
        </div>
      )}
      {children}
    </div>
  );
}
