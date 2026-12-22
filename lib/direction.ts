// Copied from yumo-web src/shared/direction.ts (itself the app's src/translator/direction.ts):
// the box on the translator page shows the pair the web app will use. Keep the copies in step.
// Which way a sentence goes, the same rule as the API's detectDirection
// (Yumo-api src/lang.ts): keep the two in step, the pair chip shows this one.
export type Direction = 'to_ja' | 'from_ja';

const JAPANESE = /[぀-ヿ一-鿿々]/;
const JAPANESE_ALL = /[぀-ヿ一-鿿々]/g;
const OTHER_WORD = /[\p{Script=Latin}\p{Script=Hangul}]+/gu;
const GLUED = /[぀-ヿ一-鿿々][\p{Script=Latin}\p{Script=Hangul}]|[\p{Script=Latin}\p{Script=Hangul}][぀-ヿ一-鿿々]/u;

// Japanese characters present means the sentence is Japanese, unless it is a
// sentence in the user's language around Japanese words that stand apart: "What
// does 大丈夫 mean?". A name glued to Japanese (Apple Watchを買いたい) stays
// Japanese; so does one word (これは pen です).
export function detectDirection(text: string): Direction {
  if (!JAPANESE.test(text)) return 'to_ja';
  if (GLUED.test(text)) return 'from_ja';
  const words = text.match(OTHER_WORD) ?? [];
  if (words.length < 2) return 'from_ja';
  const weight = [...words.join('')].reduce((w, ch) => w + (/\p{Script=Hangul}/u.test(ch) ? 2 : 1), 0);
  const japanese = (text.match(JAPANESE_ALL) ?? []).length;
  return weight > 1.5 * japanese ? 'to_ja' : 'from_ja';
}
