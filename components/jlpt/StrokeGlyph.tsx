// A character as its strokes (KanjiVG's 109 by 109 square), up to one of them, the last
// one in lime when asked. Shared by the stroke by stroke row and the drawing square.
export function StrokeGlyph({
  strokes,
  upTo = strokes.length,
  mark = false,
  lastRef,
}: {
  strokes: string[];
  upTo?: number;
  mark?: boolean;
  lastRef?: React.Ref<SVGPathElement>;
}) {
  return (
    <svg viewBox="0 0 109 109" aria-hidden="true" className="block h-full w-full">
      <path d="M54.5 6V103M6 54.5H103" className="stroke-line" strokeDasharray="3 4" />
      <g fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        {strokes.slice(0, upTo).map((d, i) => {
          const last = i === upTo - 1;
          return <path key={i} ref={last ? lastRef : undefined} d={d} className={mark && last ? 'stroke-accent' : 'stroke-ink'} />;
        })}
      </g>
    </svg>
  );
}
