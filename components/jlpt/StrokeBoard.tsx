'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { StrokeGlyph } from './StrokeGlyph';

// The word in one big square, a character at a time, drawn stroke after stroke on demand.
// Whole at first: the page reads the same before its script, or without it.

type Character = { c: string; sound: string | null; strokes: string[]; count: string; label: string };

const GAP_MS = 130;
/** A long stroke takes longer than a dot, within reason. */
const strokeMs = (length: number) => Math.min(700, Math.max(220, length * 7));

export function StrokeBoard({ chars, show }: { chars: Character[]; show: string }) {
  const [at, setAt] = useState(0);
  // The stroke being drawn, counted from 1; null when the character is whole.
  const [drawing, setDrawing] = useState<number | null>(null);
  const last = useRef<SVGPathElement>(null);
  const { strokes, sound, count, label } = chars[at];

  useLayoutEffect(() => {
    if (drawing === null) return;
    const path = last.current;
    const length = path?.getTotalLength() ?? 0;
    const ms = strokeMs(length);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const drawn = still
      ? undefined
      : path?.animate(
          [
            { strokeDasharray: `${length} ${length + 10}`, strokeDashoffset: length },
            { strokeDasharray: `${length} ${length + 10}`, strokeDashoffset: 0 },
          ],
          { duration: ms, easing: 'ease-in-out' },
        );
    const id = setTimeout(() => setDrawing(drawing < strokes.length ? drawing + 1 : null), ms + GAP_MS);
    return () => {
      clearTimeout(id);
      drawn?.cancel();
    };
  }, [drawing, strokes.length]);

  return (
    <div>
      <div role="img" aria-label={label} className="aspect-square w-full rounded-2xl border border-line bg-surface p-6">
        <StrokeGlyph key={at} strokes={strokes} upTo={drawing ?? strokes.length} mark={drawing !== null} lastRef={last} />
      </div>
      <div className="mt-3 flex items-start gap-3">
        {chars.length > 1 && (
          <div className="flex min-w-0 flex-wrap gap-2">
            {chars.map((x, i) => (
              <button
                key={x.c}
                type="button"
                lang="ja"
                aria-pressed={i === at}
                onClick={() => {
                  setAt(i);
                  setDrawing(null);
                }}
                className={`font-jp h-11 w-11 cursor-pointer rounded-full border text-[18px] transition-colors ${
                  i === at ? 'border-accent text-accent' : 'border-line text-muted hover:text-ink'
                }`}
              >
                {x.c}
              </button>
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={() => setDrawing(1)}
          className="ml-auto h-11 shrink-0 cursor-pointer rounded-full border border-line px-4 text-[14px] text-ink transition-colors hover:border-ink"
        >
          {show}
        </button>
      </div>
      <p className="mt-3 text-[14px] text-muted">{sound ? `${sound} · ${count}` : count}</p>
    </div>
  );
}
