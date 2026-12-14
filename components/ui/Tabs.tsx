'use client';

import { useId, useState, type ReactNode } from 'react';

/**
 * Tabs whose panels are all in the HTML: the ones not shown are `hidden`, so
 * search engines and readers without JavaScript still get every word.
 */
export function Tabs({ label, tabs }: { label: string; tabs: { id: string; label: string; panel: ReactNode }[] }) {
  const [active, setActive] = useState(tabs[0].id);
  const base = useId();

  const move = (from: number, step: number) => {
    const next = tabs[(from + step + tabs.length) % tabs.length];
    setActive(next.id);
    document.getElementById(`${base}-tab-${next.id}`)?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        className="grid w-full auto-cols-fr grid-flow-col gap-1 rounded-[22px] border border-line bg-[#0c0c0c] p-1 sm:inline-flex sm:w-auto sm:rounded-full"
      >
        {tabs.map((tab, i) => {
          const on = tab.id === active;
          return (
            <button
              key={tab.id}
              id={`${base}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={`${base}-panel-${tab.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') move(i, 1);
                if (e.key === 'ArrowLeft') move(i, -1);
              }}
              className={`rounded-[18px] px-2 py-2.5 text-[13px] leading-tight transition-colors duration-200 sm:whitespace-nowrap sm:rounded-full sm:px-4 sm:text-[14px] ${
                on ? 'bg-accent font-semibold text-[#15160F]' : 'font-medium text-muted hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          id={`${base}-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`${base}-tab-${tab.id}`}
          hidden={tab.id !== active}
          className="mt-10"
        >
          {tab.panel}
        </div>
      ))}
    </div>
  );
}
