import type { ReactNode } from 'react';
import { numberFormat, type Locale } from '@/lib/i18n';
import { LEVEL_LISTS } from '@/lib/jlpt/levels';
import { ART_CAPTION, TRAIN } from '@/lib/reference/art-copy';
import type { LearnPageKey } from '@/lib/reference/learn-copy';
import { cumulativeWords, LEVELS, LEVEL_COLORS, LEVEL_LABELS, WORD_COUNTS } from '@/lib/tokens';
import { JpText } from './JpText';
import { Rod } from './Soroban';

// One drawing per discovery page: a Japanese object that carries the lesson of
// the page (a noren that says hello, a station sign, an abacus set to 25).
// Flat shapes in a small printed palette, drawn here in SVG. The rule: if a
// drawing would still make sense on another page, it does not belong.

const P = {
  paper: '#EFE9DA', ink: '#1B1C22', ai: '#27406B', deep: '#182A49', shu: '#D8492F',
  yolk: '#E8B04A', matcha: '#6F9160', pine: '#234A41', sky: '#9CC3CF', rose: '#E3A79B',
  wood: '#4A3026', cedar: '#B98555', white: '#FFFDF6',
};

type TextProps = { t: string; x: number; y: number; size: number; fill?: string; weight?: number; anchor?: 'start' | 'middle' | 'end' };

/** Horizontal Japanese. */
function H({ t, x, y, size, fill = P.ink, weight = 700, anchor = 'middle' }: TextProps) {
  return <text lang="ja" className="font-jp" x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor}>{t}</text>;
}

/** Vertical Japanese, one character under the other; x is the column's centre, y its top. */
function V({ t, x, y, size, fill = P.ink, weight = 700, step = 1.12 }: TextProps & { step?: number }) {
  return (
    <g lang="ja" className="font-jp" fontSize={size} fontWeight={weight} fill={fill} textAnchor="middle">
      {[...t].map((c, i) => {
        const cy = y + size * (0.88 + i * step);
        // 。 and 、 sit in the top right corner of their cell in vertical text.
        const mark = c === '。' || c === '、';
        return <text key={i} x={mark ? x + size * 0.6 : x} y={mark ? cy - size * 0.6 : cy}>{c}</text>;
      })}
    </g>
  );
}

/** Latin labels, in the site's own sans. */
function L({ t, x, y, size, fill = P.ink, weight = 600, anchor = 'middle' }: TextProps) {
  return <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor}>{t}</text>;
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

// ——— Phrases: the noren at a shop's door says hello ————————————————————————
function Noren() {
  return (
    <>
      <rect width="600" height="480" fill={P.yolk} />
      <rect y="368" width="600" height="112" fill={P.wood} />
      <rect y="352" width="600" height="18" fill={P.cedar} />
      {[120, 250, 380, 510].map((x) => (
        <g key={x}><rect x={x - 4} y="420" width="8" height="60" fill={P.ink} /><rect x={x - 32} y="408" width="64" height="14" rx="7" fill={P.shu} /></g>
      ))}
      {/* A bowl left on the counter. */}
      <path d="M416 318h84c0 22-16 34-30 34h-24c-14 0-30-12-30-34Z" fill={P.ai} /><rect x="410" y="312" width="96" height="8" rx="4" fill={P.paper} />
      <path d="M442 302q-7-7 0-14t0-13M472 302q-7-7 0-14t0-13" stroke={P.paper} strokeWidth="5" fill="none" />
      <path d="M110 306h40v46h-40Z" fill={P.pine} /><path d="M110 318h40v8h-40Z" fill={P.matcha} />
      <rect width="600" height="44" fill={P.wood} />
      <rect x="0" y="44" width="34" height="436" fill={P.wood} /><rect x="566" y="44" width="34" height="436" fill={P.wood} />
      <rect x="20" y="52" width="560" height="10" rx="5" fill={P.cedar} />
      {[...'こんにちは'].map((c, i) => (
        <g key={i} className="noren-panel" style={{ animationDelay: `${i * -0.7}s` }}>
          <path d={`M${50 + i * 100} 58h98v206q-49 9-98 0Z`} fill={P.ai} />
          <rect x={58 + i * 100} y="48" width="14" height="20" rx="3" fill={P.deep} /><rect x={126 + i * 100} y="48" width="14" height="20" rx="3" fill={P.deep} />
          <H t={c} x={99 + i * 100} y={188} size={74} fill={P.white} />
        </g>
      ))}
    </>
  );
}

// ——— Travel: a station name sign, and the ticket that got you there ————————
function Station() {
  return (
    <>
      <rect width="600" height="480" fill={P.sky} />
      <path d="M0 0h600v34H0z" fill={P.pine} /><path d="M0 34h600v8H0z" fill={P.ink} opacity=".25" />
      <rect x="112" y="34" width="10" height="40" fill={P.ink} /><rect x="478" y="34" width="10" height="40" fill={P.ink} />
      <rect x="50" y="72" width="500" height="204" rx="6" fill={P.white} />
      <H t="とうきょう" x={300} y={140} size={54} />
      <H t="東京" x={300} y={178} size={24} weight={500} />
      <rect x="50" y="194" width="500" height="28" fill={P.matcha} />
      <path d="M530 194l20 14-20 14Z" fill={P.white} />
      <rect x="286" y="194" width="28" height="28" fill={P.pine} />
      <L t="Tōkyō" x={300} y={256} size={24} />
      <H t="かんだ" x={72} y={248} size={17} weight={600} anchor="start" /><L t="Kanda" x={72} y={266} size={13} weight={500} anchor="start" />
      <H t="ゆうらくちょう" x={528} y={248} size={17} weight={600} anchor="end" /><L t="Yūrakuchō" x={528} y={266} size={13} weight={500} anchor="end" />
      {/* The train behind the platform edge. */}
      <rect y="318" width="600" height="104" fill={P.paper} /><rect y="384" width="600" height="14" fill={P.matcha} />
      {range(5).map((i) => <rect key={i} x={-34 + i * 138} y="334" width="92" height="40" rx="6" fill={P.ink} />)}
      <rect y="422" width="600" height="58" fill={P.ink} /><rect y="436" width="600" height="10" fill={P.yolk} />
      <g transform="rotate(-7 440 372)">
        <rect x="340" y="306" width="208" height="126" rx="5" fill={P.rose} />
        <g fill={P.white} opacity=".4">{range(6).map((i) => <rect key={i} x="340" y={314 + i * 20} width="208" height="5" />)}</g>
        <H t="東京から" x={358} y={344} size={22} anchor="start" />
        <H t="210円区間" x={358} y={382} size={29} anchor="start" />
        <H t="当日限り有効" x={358} y={414} size={14} weight={500} anchor="start" />
        <circle cx="548" cy="369" r="11" fill={P.paper} />
      </g>
    </>
  );
}

// ——— Beginners: a kana practice sheet ——————————————————————————————————————
function Practice() {
  const cell = 112;
  const rows = [...'あいう'];
  return (
    <>
      <rect width="600" height="480" fill={P.shu} />
      <rect x="54" y="40" width="478" height="400" fill={P.paper} />
      {rows.map((c, r) => range(4).map((k) => {
        const x = 84 + (3 - k) * (cell - 2); const y = 72 + r * cell;
        return (
          <g key={c + k}>
            <rect x={x} y={y} width={cell - 8} height={cell - 8} fill="none" stroke={P.shu} strokeWidth="2" />
            <path d={`M${x + 52} ${y}v104M${x} ${y + 52}h104`} stroke={P.shu} strokeWidth="1.5" strokeDasharray="5 5" opacity=".45" />
            {k < 3 && (
              <text lang="ja" className="font-jp" x={x + 52} y={y + 82} fontSize="82" fontWeight="600" textAnchor="middle"
                fill={k === 0 ? P.ink : k === 1 ? '#C9BFA9' : 'none'} stroke={k === 2 ? '#B9AE96' : 'none'} strokeWidth="1.5" strokeDasharray={k === 2 ? '4 4' : undefined}>{c}</text>
            )}
          </g>
        );
      }))}
      <g transform="translate(-104 6) rotate(38 250 372)">
        <rect x="236" y="380" width="30" height="190" fill={P.yolk} /><rect x="246" y="380" width="10" height="190" fill={P.cedar} />
        <path d="M236 380l15-42 15 42Z" fill={P.white} /><path d="M246 352l5-14 5 14Z" fill={P.ink} />
      </g>
    </>
  );
}

// ——— Learn Japanese: a character, a word, a sentence ————————————————————————
function Manuscript() {
  const s = 62; const x0 = 71; const y0 = 54;
  const col = (n: number) => x0 + (6 - n) * 66 + s / 2;
  // 、 and 。 sit in the top right corner of their square.
  const put = (t: string, n: number, fill = P.ink) => [...t].map((c, i) => {
    const mark = c === '、' || c === '。';
    return <H key={`${n}${i}`} t={c} x={col(n) + (mark ? 28 : 0)} y={y0 + i * s + (mark ? 22 : 47)} size={45} fill={fill} />;
  });
  return (
    <>
      <rect width="600" height="480" fill={P.matcha} />
      <rect x="40" y="24" width="520" height="432" fill={P.paper} />
      {range(7).map((n) => (
        <g key={n} fill="none" stroke={P.matcha} strokeWidth="1.5">
          {range(6).map((r) => <rect key={r} x={x0 + n * 66} y={y0 + r * s} width={s} height={s} />)}
        </g>
      ))}
      {put('み', 0, P.shu)}
      {put('水', 2, P.shu)}
      {put('毎朝、水を', 4)}
      {put('飲みます。', 5)}
      <circle cx="102" cy="395" r="27" fill="none" stroke={P.shu} strokeWidth="4" /><circle cx="102" cy="395" r="17" fill="none" stroke={P.shu} strokeWidth="3.5" />
    </>
  );
}

// ——— Grammar: the sentence as a train, particles as couplings ———————————————
function Train({ locale }: { locale: Locale }) {
  const t = TRAIN[locale];
  const cars = [
    { x: 24, w: 116, jp: '私', color: P.yolk, label: t[0] },
    { x: 196, w: 116, jp: '水', color: P.sky, label: t[2] },
    { x: 368, w: 208, jp: '飲みます', color: P.shu, label: t[4] },
  ];
  return (
    <>
      <rect width="600" height="480" fill={P.pine} />
      <circle cx="478" cy="96" r="46" fill={P.paper} />
      <path d="M0 236l92-70 74 52 96-86 118 92 84-48 136 74v90H0Z" fill="#1A3932" />
      <rect y="352" width="600" height="8" fill={P.cedar} />
      {range(16).map((i) => <rect key={i} x={i * 40 + 6} y="360" width="16" height="12" fill={P.wood} />)}
      {cars.map((c) => (
        <g key={c.jp}>
          <path d={c.w > 200 ? `M${c.x} 238q0-14 14-14h144q50 14 50 94v6H${c.x}Z` : `M${c.x} 238q0-14 14-14h${c.w - 28}q14 0 14 14v86H${c.x}Z`} fill={c.color} />
          <H t={c.jp} x={c.x + (c.w > 200 ? 92 : c.w / 2)} y={c.w > 200 ? 291 : 295} size={c.w > 200 ? 40 : 52} />
          {[c.x + 28, c.x + c.w - 28].map((x) => <g key={x}><circle cx={x} cy="334" r="17" fill={P.ink} /><circle cx={x} cy="334" r="6" fill={P.paper} /></g>)}
          <L t={c.label} x={c.x + c.w / 2} y={404} size={18} fill={P.paper} />
        </g>
      ))}
      {[{ x: 168, jp: 'は', label: t[1] }, { x: 340, jp: 'を', label: t[3] }].map((k) => (
        <g key={k.jp}>
          <rect x={k.x - 30} y="300" width="60" height="8" fill={P.ink} />
          <circle cx={k.x} cy="284" r="27" fill={P.paper} />
          <H t={k.jp} x={k.x} y={296} size={32} />
          <path d={`M${k.x} 312v104`} stroke={P.paper} strokeWidth="1.5" strokeDasharray="3 5" />
          <L t={k.label} x={k.x} y={436} size={16} weight={500} fill="#C6D6CC" />
        </g>
      ))}
    </>
  );
}

// ——— Numbers: 25 on an abacus ——————————————————————————————————————————————
function Soroban() {
  const digits = [0, 0, 0, 0, 2, 5, 0];
  return (
    <>
      <rect width="600" height="480" fill={P.ai} />
      <rect x="36" y="78" width="528" height="324" rx="10" fill={P.wood} /><rect x="56" y="98" width="488" height="284" fill={P.paper} />
      {digits.map((d, i) => <Rod key={i} digit={d} x={96 + i * 68} y={98} h={284} on={P.shu} off={P.cedar} />)}
      <rect x="56" y="178" width="488" height="14" fill={P.wood} />
      {[164, 368].map((x) => <circle key={x} cx={x} cy="185" r="3.5" fill={P.paper} />)}
      <H t="二十" x={368} y={56} size={30} fill={P.white} /><H t="五" x={436} y={56} size={30} fill={P.white} />
      <L t="2 × 10" x={368} y={436} size={18} fill={P.white} /><L t="5" x={436} y={436} size={18} fill={P.white} />
    </>
  );
}

// ——— Vocabulary: eight N5 words as picture cards ————————————————————————————
const PICTURES: { jp: string; bg: string; draw: ReactNode }[] = [
  { jp: '猫', bg: P.yolk, draw: <><path d="M-34 24v-52l20 16h28l20-16v52q0 14-34 14t-34-14Z" fill={P.ink} /><circle cx="-14" cy="8" r="5" fill={P.yolk} /><circle cx="14" cy="8" r="5" fill={P.yolk} /><path d="M-5 20h10l-5 6Z" fill={P.rose} /></> },
  { jp: '水', bg: P.sky, draw: <><path d="M-26-36h52l-7 74h-38Z" fill={P.white} /><path d="M-23.500-10h47l-4.300 44h-38.400Z" fill={P.ai} /><rect x="-10" y="-4" width="15" height="15" fill={P.sky} transform="rotate(14)" /></> },
  { jp: '学校', bg: P.rose, draw: <><path d="M-46-6h92v42h-92Z" fill={P.paper} /><path d="M-16-26l16-14 16 14v62h-32Z" fill={P.shu} /><circle cy="-14" r="8" fill={P.white} /><path d="M0-19v5h4" stroke={P.ink} strokeWidth="2" fill="none" /><rect x="-7" y="16" width="14" height="20" fill={P.ink} />{[-40, -28, 22, 34].map((x) => <rect key={x} x={x} y="6" width="7" height="12" fill={P.ai} />)}</> },
  { jp: '電車', bg: P.matcha, draw: <><rect x="-30" y="-38" width="60" height="66" rx="10" fill={P.paper} /><rect x="-22" y="-26" width="44" height="24" rx="3" fill={P.ink} /><rect x="-30" y="4" width="60" height="8" fill={P.shu} /><circle cx="-18" cy="20" r="4" fill={P.yolk} /><circle cx="18" cy="20" r="4" fill={P.yolk} /><path d="M-20 28l-10 12M20 28l10 12" stroke={P.ink} strokeWidth="5" /></> },
  { jp: '友達', bg: P.ai, draw: <><circle cx="-18" cy="-16" r="15" fill={P.rose} /><path d="M-44 38q0-34 26-34t26 34Z" fill={P.yolk} /><circle cx="18" cy="-10" r="15" fill={P.paper} /><path d="M-8 38q0-30 26-30t26 30Z" fill={P.shu} /></> },
  { jp: '明日', bg: P.shu, draw: <><circle cy="8" r="26" fill={P.yolk} /><path d="M0-34v11M-31-20l8 8M31-20l-8 8" stroke={P.yolk} strokeWidth="6" /><rect x="-60" y="10" width="120" height="29" fill={P.deep} /><path d="M-22 20h44M-12 29h24" stroke={P.yolk} strokeWidth="4" /></> },
  { jp: '美味しい', bg: P.pine, draw: <><path d="M-38 0h76q0 36-28 36h-20q-28 0-28-36Z" fill={P.shu} /><rect x="-42" y="-6" width="84" height="8" rx="4" fill={P.paper} /><path d="M-14-14q-8-8 0-15t0-13M10-14q-8-8 0-15t0-13" stroke={P.paper} strokeWidth="5" fill="none" /></> },
  { jp: '旅行', bg: P.cedar, draw: <><path d="M-14-18v-18h28v18" stroke={P.ink} strokeWidth="6" fill="none" /><rect x="-40" y="-20" width="80" height="54" rx="7" fill={P.ai} /><path d="M-22-20v54M22-20v54" stroke={P.yolk} strokeWidth="6" /></> },
];
function PictureCards() {
  return (
    <>
      <rect width="600" height="480" fill={P.paper} />
      {PICTURES.map((c, i) => {
        const x = 24 + (i % 4) * 140; const y = 24 + Math.floor(i / 4) * 222;
        return (
          <g key={c.jp}>
            <rect x={x} y={y} width="132" height="210" rx="8" fill={P.white} />
            <path d={`M${x} ${y + 8}q0-8 8-8h116q8 0 8 8v132H${x}Z`} fill={c.bg} />
            <g transform={`translate(${x + 66} ${y + 70})`}>{c.draw}</g>
            <H t={c.jp} x={x + 66} y={y + 187} size={c.jp.length > 2 ? 27 : 34} />
          </g>
        );
      })}
    </>
  );
}

// ——— JLPT vocabulary: menu strips on an izakaya wall ————————————————————————
const STRIP_WORDS = { n5: '猫', n4: '旅館', n3: '名刺', n2: '満点', n1: '個性' } as const;
/** The word on each strip, with its reading and meaning, for the list beside the text. */
export function stripWords(locale: Locale) {
  return LEVELS.map((level) => {
    const w = LEVEL_LISTS[level].words.find((x) => x.kanji === STRIP_WORDS[level]);
    if (!w) throw new Error(`${STRIP_WORDS[level]} is not in the ${level} list`);
    return { level, jp: w.kanji, reading: w.romaji, meaning: w.meaning[locale] };
  });
}
function MenuStrips({ locale }: { locale: Locale }) {
  const nf = numberFormat(locale);
  return (
    <>
      <rect width="600" height="480" fill={P.wood} />
      {range(5).map((i) => <rect key={i} y={94 + i * 96} width="600" height="3" fill={P.ink} opacity=".35" />)}
      <rect width="600" height="26" fill={P.cedar} />
      {LEVELS.map((level, i) => {
        const x = 34 + i * 108;
        return (
          <g key={level} transform={`rotate(${[-1, 0.8, -0.5, 1.2, -0.7][i]} ${x + 48} 50)`}>
            <rect x={x} y="50" width="96" height="376" fill={P.white} />
            <rect x={x} y="50" width="96" height="60" fill={LEVEL_COLORS[level]} />
            <circle cx={x + 48} cy="60" r="4" fill={P.ink} />
            <L t={LEVEL_LABELS[level]} x={x + 48} y={95} size={26} weight={700} />
            <V t={STRIP_WORDS[level]} x={x + 48} y={level === 'n5' ? 196 : 152} size={70} />
            <path d={`M${x + 14} 370h68`} stroke={P.ink} strokeWidth="1.5" />
            <L t={nf.format(WORD_COUNTS[level])} x={x + 48} y={404} size={23} weight={700} />
          </g>
        );
      })}
    </>
  );
}

// ——— JLPT preparation: Fuji, each flag at the height of the words known ——————
function Fuji({ locale }: { locale: Locale }) {
  const nf = numberFormat(locale);
  const totals = cumulativeWords();
  const top = 92; const base = 420; const max = totals[totals.length - 1];
  return (
    <>
      <rect width="600" height="480" fill={P.sky} />
      <g fill={P.white}><rect x="-20" y="130" width="150" height="14" rx="7" /><rect x="34" y="152" width="120" height="14" rx="7" /><rect x="10" y="262" width="90" height="12" rx="6" /></g>
      <path d="M-60 420Q130 330 222 92l16 8 18-10 20 10 22-8Q392 330 580 420Z" fill="#B0432E" />
      <path d="M222 92l16 8 18-10 20 10 22-8q18 46 40 86l-24-14-16 32-24-36-18 44-22-40-20 30-14-28-20 12q24-42 42-86Z" fill={P.white} />
      <path d="M0 420h600v60H0Z" fill={P.pine} />
      {range(13).map((i) => <path key={i} d={`M${i * 50 - 14} 432l19-44 19 44Z`} fill="#1A3932" />)}
      {LEVELS.map((level, i) => {
        const y = base - (totals[i] / max) * (base - top);
        const ly = [416, 362, 276, 205, 92][i];
        return (
          <g key={level}>
            <path d={`M260 ${y}H420L446 ${ly}`} stroke={P.ink} strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
            <path d={`M260 ${y}v-28l24 9-24 9`} stroke={P.ink} strokeWidth="3" fill={LEVEL_COLORS[level]} />
            <rect x="446" y={ly - 23} width="138" height="46" rx="6" fill={P.white} />
            <rect x="446" y={ly - 23} width="48" height="46" rx="6" fill={LEVEL_COLORS[level]} />
            <L t={LEVEL_LABELS[level]} x={470} y={ly + 7} size={19} weight={700} /><L t={nf.format(totals[i])} x={539} y={ly + 7} size={21} weight={700} />
          </g>
        );
      })}
    </>
  );
}

// ——— Flashcards: a tangochō, the ring of cards ——————————————————————————————
function CardRing() {
  const cards = [{ a: 38, c: P.sky }, { a: 27, c: P.yolk }, { a: 16, c: P.rose }, { a: 5, c: P.paper }];
  return (
    <>
      <rect width="600" height="480" fill={P.pine} />
      <g transform="translate(124 168)">
        {cards.map(({ a, c }) => (
          <g key={a} transform={`rotate(${a})`}>
            <rect x="-34" y="-92" width="424" height="184" rx="12" fill={P.ink} opacity=".22" transform="translate(4 7)" />
            <rect x="-34" y="-92" width="424" height="184" rx="12" fill={c} />
            <circle r="13" fill={P.pine} />
          </g>
        ))}
        <g transform="rotate(5)">
          <H t="旅行" x={204} y={26} size={104} /><H t="りょこう" x={204} y={68} size={24} weight={500} />
        </g>
        <circle cx="-44" cy="-4" r="44" fill="none" stroke="#C9CDD2" strokeWidth="9" />
      </g>
    </>
  );
}

// ——— Anime phrases: the bubble tells you the register ——————————————————————
function Bubbles() {
  const spikes = range(22).map((i) => { const a = (i / 22) * Math.PI * 2; const r = i % 2 ? 1 : 0.76; return `${(440 + Math.cos(a) * 122 * r).toFixed(1)},${(334 + Math.sin(a) * 116 * r).toFixed(1)}`; }).join(' ');
  return (
    <>
      <defs><pattern id="tone" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="5" cy="5" r="2.4" fill={P.ink} opacity=".3" /></pattern><clipPath id="burst"><path d="M272 208l308-22v274H312Z" /></clipPath></defs>
      <rect width="600" height="480" fill={P.white} />
      <path d="M20 20h560v150L20 210Z" fill="#8CCBA6" />
      <path d="M20 226l236-17 40 251H20Z" fill={P.yolk} /><path d="M20 226l236-17 40 251H20Z" fill="url(#tone)" />
      <path d="M272 208l308-22v274H312Z" fill={P.shu} />
      <g stroke={P.ink} strokeWidth="3" opacity=".5" clipPath="url(#burst)">{range(26).map((i) => { const a = (i / 26) * Math.PI * 2 + 0.1; return <path key={i} d={`M${440 + Math.cos(a) * 150} ${334 + Math.sin(a) * 128}L${440 + Math.cos(a) * 330} ${334 + Math.sin(a) * 300}`} />; })}</g>
      <path d="M0 0h600v480H0ZM20 20v190l560-40V20ZM20 226v234h276l-40-251ZM272 208l40 252h268V186Z" fill={P.white} fillRule="evenodd" />
      <g fill="none" stroke={P.ink} strokeWidth="5"><path d="M20 20h560v150L20 210Z" /><path d="M20 226l236-17 40 251H20Z" /><path d="M272 208l308-22v274H312Z" /></g>
      <path d="M132 141C36 96 134 38 306 38s214 32 214 62-96 62-214 62q-76 0-128-12-36 34-86 40 34-22 40-49Z" fill={P.white} stroke={P.ink} strokeWidth="4" strokeLinejoin="round" />
      <H t="大丈夫です。" x={306} y={119} size={48} />
      <g fill={P.white} stroke={P.ink} strokeWidth="4">{[[82, 296, 38], [140, 278, 44], [196, 302, 40], [206, 352, 38], [148, 380, 44], [88, 358, 42]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}</g>
      <ellipse cx="144" cy="328" rx="82" ry="60" fill={P.white} /><circle cx="206" cy="416" r="9" fill={P.white} stroke={P.ink} strokeWidth="3" /><circle cx="226" cy="438" r="5" fill={P.white} stroke={P.ink} strokeWidth="3" />
      <H t="マジで？" x={148} y={342} size={38} />
      <polygon points={spikes} fill={P.white} stroke={P.ink} strokeWidth="5" strokeLinejoin="round" />
      <H t="きさま！" x={449} y={348} size={38} weight={900} />
    </>
  );
}

// ——— Manga: a four panel page, in reading order —————————————————————————————
function MangaPage() {
  const badge = (n: number, x: number, y: number) => <g key={n}><circle cx={x} cy={y} r="17" fill={P.shu} /><L t={String(n)} x={x} y={y + 7} size={20} weight={700} fill={P.white} /></g>;
  return (
    <>
      <defs><pattern id="tone2" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="4" cy="4" r="1.7" fill={P.ink} opacity=".4" /></pattern></defs>
      <rect width="600" height="480" fill={P.rose} />
      <rect x="66" y="0" width="468" height="480" fill={P.white} />
      {/* 1. An empty bowl. */}
      <rect x="306" y="22" width="206" height="196" fill="url(#tone2)" /><path d="M306 172h206v46H306Z" fill={P.ink} />
      <path d="M326 140h82q0 34-26 34h-30q-26 0-26-34Z" fill={P.white} stroke={P.ink} strokeWidth="4" />
      <rect x="430" y="34" width="70" height="132" rx="34" fill={P.white} stroke={P.ink} strokeWidth="3" />
      <V t="お腹" x={472} y={46} size={22} /><V t="なか" x={490} y={71} size={10} weight={500} /><V t="すいた" x={446} y={62} size={22} />
      {/* 2. The cat hears something. */}
      <rect x="88" y="22" width="204" height="196" fill={P.ink} />
      <path d="M112 218V82l46 40h64l46-40v136Z" fill={P.white} />
      <g fill={P.ink}><ellipse cx="160" cy="166" rx="15" ry="19" /><ellipse cx="220" cy="166" rx="15" ry="19" /><path d="M182 192h16l-8 8Z" /></g>
      <circle cx="165" cy="159" r="5" fill={P.white} /><circle cx="225" cy="159" r="5" fill={P.white} />
      <path d="M182 34h16l-4 48h-8Z" fill={P.white} /><circle cx="190" cy="96" r="7" fill={P.white} />
      {/* 3. The run. */}
      <rect x="88" y="232" width="424" height="104" fill={P.white} />
      <g stroke={P.ink}>{range(17).map((i) => <path key={i} d={`M${88 + ((i * 67) % 90)} ${238 + i * 6}H${512 - ((i * 53) % 130)}`} strokeWidth={i % 3 === 0 ? 3 : 1.2} />)}</g>
      <g transform="skewX(-12)" className="font-jp" fontWeight="900" stroke={P.white} strokeWidth="10" paintOrder="stroke" fill={P.ink}>
        <text x="412" y="312" fontSize="72" textAnchor="middle">ド</text><text x="330" y="312" fontSize="72" textAnchor="middle">ド</text><text x="248" y="312" fontSize="72" textAnchor="middle">ド</text>
      </g>
      {/* 4. Fed. */}
      <rect x="88" y="350" width="424" height="108" fill="url(#tone2)" /><path d="M88 432h424v26H88Z" fill={P.ink} />
      <path d="M176 432q-14-52 22-58l-2-26 16 12h20l16-12-2 26q36 6 22 58Z" fill={P.white} stroke={P.ink} strokeWidth="4" /><path d="M264 426q40 4 38-34" stroke={P.ink} strokeWidth="13" fill="none" strokeLinecap="round" /><path d="M264 426q40 4 38-34" stroke={P.white} strokeWidth="6" fill="none" strokeLinecap="round" />
      <rect x="326" y="368" width="172" height="46" rx="23" fill={P.white} stroke={P.ink} strokeWidth="3" /><H t="ごちそうさま" x={412} y={398} size={23} />
      <g fill="none" stroke={P.ink} strokeWidth="5"><rect x="306" y="22" width="206" height="196" /><rect x="88" y="22" width="204" height="196" /><rect x="88" y="232" width="424" height="104" /><rect x="88" y="350" width="424" height="108" /></g>
      {badge(1, 512, 26)}{badge(2, 292, 26)}{badge(3, 512, 238)}{badge(4, 512, 356)}
    </>
  );
}

// ——— Anime: a set with Japanese subtitles on ————————————————————————————————
function Television() {
  return (
    <>
      <rect width="600" height="480" fill={P.ai} />
      <rect y="412" width="600" height="68" fill={P.cedar} />
      <path d="M300 62L226 8M300 62l84-50" stroke={P.paper} strokeWidth="5" />
      <rect x="110" y="404" width="40" height="22" fill={P.ink} /><rect x="450" y="404" width="40" height="22" fill={P.ink} />
      <rect x="44" y="56" width="512" height="352" rx="26" fill={P.shu} />
      <rect x="66" y="78" width="392" height="308" rx="20" fill={P.ink} />
      <clipPath id="screen"><rect x="78" y="90" width="368" height="284" rx="12" /></clipPath>
      <g clipPath="url(#screen)">
        <rect x="78" y="90" width="368" height="284" fill={P.yolk} />
        <circle cx="306" cy="232" r="64" fill={P.paper} />
        <path d="M78 246l70-28 64 24 90-34 144 44v122H78Z" fill="#B0432E" />
        <path d="M78 296q180-46 368-8v86H78Z" fill={P.deep} />
        <g stroke={P.deep} strokeWidth="6"><path d="M150 100v200M118 128h64M126 148h48" /></g>
        <g stroke={P.deep} strokeWidth="2" fill="none"><path d="M78 118q38 18 72 10 150 60 296 4M78 140q38 18 72 8 150 62 296 6" /></g>
        {/* Two friends on the riverbank, from behind. */}
        <g fill={P.ink}><circle cx="282" cy="248" r="13" /><path d="M262 300q0-36 20-36t20 36Z" /><circle cx="326" cy="252" r="12" /><path d="M308 300q0-33 18-33t18 33Z" /></g>
        <rect x="92" y="318" width="340" height="44" rx="4" fill={P.ink} />
        <text lang="ja" className="font-jp" x="262" y="350" fontSize="28" fontWeight="700" textAnchor="middle" fill={P.white}>今日は<tspan fill="#E9ECA5">楽しかった</tspan>ね。</text>
      </g>
      <circle cx="506" cy="126" r="24" fill={P.paper} /><path d="M506 126V106" stroke={P.ink} strokeWidth="5" />
      <circle cx="506" cy="194" r="24" fill={P.paper} /><path d="M506 194l15 13" stroke={P.ink} strokeWidth="5" />
      {range(7).map((i) => <rect key={i} x="482" y={250 + i * 17} width="48" height="7" rx="3.500" fill={P.ink} />)}
    </>
  );
}

// ——— Verbs: one stem, three branches ————————————————————————————————————————
function VerbTree() {
  const branches: { jp: string; romaji: string; y: number; fill: string }[] = [
    { jp: '飲んで', romaji: 'nonde', y: 96, fill: P.matcha },
    { jp: '飲まない', romaji: 'nomanai', y: 240, fill: P.shu },
    { jp: '飲んだ', romaji: 'nonda', y: 384, fill: P.ai },
  ];
  return (
    <>
      <rect width="600" height="480" fill={P.paper} />
      {branches.map((b) => (
        <path key={b.jp} d={`M210 240 C 300 240, 320 ${b.y}, 392 ${b.y}`} stroke={P.ink} strokeWidth="5" fill="none" />
      ))}
      <circle cx="150" cy="240" r="86" fill={P.yolk} stroke={P.ink} strokeWidth="5" />
      <H t="飲む" x={150} y={240} size={58} />
      <L t="nomu" x={150} y={282} size={24} />
      {branches.map((b) => (
        <g key={b.jp}>
          <rect x="392" y={b.y - 52} width="176" height="104" rx="18" fill={b.fill} />
          <H t={b.jp} x={480} y={b.y + 2} size={40} fill={P.white} />
          <L t={b.romaji} x={480} y={b.y + 36} size={22} fill={P.white} />
        </g>
      ))}
    </>
  );
}

export function PageArt({ locale, page }: { locale: Locale; page: LearnPageKey }) {
  const art: Record<LearnPageKey, ReactNode> = {
    'japanese-phrases': <Noren />,
    'japanese-for-travel': <Station />,
    'japanese-for-beginners': <Practice />,
    'learn-japanese': <Manuscript />,
    'japanese-grammar': <Train locale={locale} />,
    'japanese-verbs': <VerbTree />,
    'japanese-numbers': <Soroban />,
    'japanese-vocabulary': <PictureCards />,
    'jlpt-vocabulary': <MenuStrips locale={locale} />,
    'jlpt-preparation': <Fuji locale={locale} />,
    'japanese-flashcards': <CardRing />,
    'anime-japanese-phrases': <Bubbles />,
    'read-manga-in-japanese': <MangaPage />,
    'anime-to-learn-japanese': <Television />,
  };
  return (
    <figure>
      <svg viewBox="0 0 600 480" aria-hidden="true" className="block h-auto w-full rounded-2xl">{art[page]}</svg>
      <figcaption className="mt-3 max-w-prose text-sm leading-relaxed text-muted"><JpText text={ART_CAPTION[page][locale]} /></figcaption>
    </figure>
  );
}
