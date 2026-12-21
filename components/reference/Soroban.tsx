// One rod of a soroban, inside someone else's <svg>. The bead above the bar is
// worth five and counts when it touches the bar; the four below are worth one
// each and count when they are pushed up to it.
export function Rod({ digit, x, y, h, on, off }: { digit: number; x: number; y: number; h: number; on: string; off: string }) {
  const u = h / 284;
  const bead = (cy: number, active: boolean, key: string) => (
    <path key={key} d={`M${x - 29 * u} ${cy}l${17 * u} ${-16 * u}h${24 * u}l${17 * u} ${16 * u}l${-17 * u} ${16 * u}h${-24 * u}Z`} fill={active ? on : off} />
  );
  const five = digit >= 5;
  const ones = digit % 5;
  return (
    <g>
      <rect x={x - 2.5 * u} y={y} width={5 * u} height={h} fill="#8A6A4E" />
      {bead(y + (five ? 63 : 19) * u, five, 'five')}
      {[0, 1, 2, 3].map((i) => bead(y + (i < ones ? 111 + i * 34 : 164 + i * 34) * u, i < ones, `one${i}`))}
    </g>
  );
}
