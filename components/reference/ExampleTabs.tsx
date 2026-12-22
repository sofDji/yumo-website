'use client';

import { useState } from 'react';
import { ExampleCard } from './ExampleCard';
import type { ExampleCopy, TranslatorCopy } from '@/lib/reference/translator-copy';
import type { ExampleId, JaExample } from '@/lib/reference/translator-ja';

// The four example sentences as a row of chips, with one card open at a time.
// Stacked, the four cards made a column too tall to scan; this keeps the page
// short and still lets a reader go through all four.

export function ExampleTabs({
  examples,
  ui,
  copy,
}: {
  examples: JaExample[];
  ui: TranslatorCopy['ui'];
  copy: Record<ExampleId, ExampleCopy>;
}) {
  const [selected, setSelected] = useState(0);
  const example = examples[selected];

  return (
    <div>
      <div role="group" aria-label="Examples" className="flex flex-wrap gap-2">
        {examples.map((ex, i) => {
          const c = copy[ex.id];
          const on = i === selected;
          return (
            <button
              key={ex.id}
              type="button"
              aria-pressed={on}
              onClick={() => setSelected(i)}
              className={`rounded-full border px-4 py-2 text-left text-[13px] transition-colors ${
                on
                  ? 'border-accent bg-accent/[0.08] text-ink'
                  : 'border-line text-muted hover:border-accent/40 hover:text-ink'
              }`}
            >
              {c.input ?? c.translation}
            </button>
          );
        })}
      </div>
      <div className="mt-5">
        <ExampleCard key={example.id} example={example} ui={ui} c={copy[example.id]} />
      </div>
    </div>
  );
}
