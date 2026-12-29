// Generates lib/jlpt/n5-pages.ts: what the N5 word and kanji pages show beyond the
// two lists (n5.ts, n5-kanji.ts), from the Yumo app's dataset. Run manually with
// `npm run build:n5-pages` after build:jlpt or build:kanji; the output is committed.
//
// Example sentences are Yumo Pro and never come here. The notes, the meaning and the
// drawing of an N5 word are free in the app too.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const ASSETS = resolve(here, '../../Yumo/assets');
const read = (f) => JSON.parse(readFileSync(resolve(ASSETS, f), 'utf8'));
const table = (f) => JSON.parse(readFileSync(resolve(here, '../lib/jlpt', f), 'utf8').match(/= (\[.*\]);\s*$/s)[1]);

// The words that get a page. A first batch of common ones: their notes are short, and a
// small site that puts out hundreds of short pages at once risks having them ignored.
// Add words here once Google shows these.
const WORDS =
  '会う 開ける 遊ぶ 洗う 歩く 言う 行く 入れる 歌う 起きる 教える 泳ぐ 買う 帰る 書く 貸す 借りる 聞く 来る 知る 住む 食べる 作る 使う 出る 飲む 入る 話す 待つ 見る 見せる 持つ 休む 読む 分かる 忘れる 寝る 働く 勉強 立つ ' +
  '青い 赤い 新しい 暑い 忙しい 美味しい 大きい 面白い 寒い 高い 楽しい 小さい 近い 長い 古い 難しい 安い 好き 元気 静か 大丈夫 ' +
  '朝 明日 雨 家 犬 今 色 海 駅 お金 音楽 学生 学校 風 家族 車 今日 昨日 先生 電車 電話 時計 友達 鳥 猫 花 春 夏 秋 冬 人 水 店 山 雪 夜 料理 本 魚 空 手 目 名前 国 私:わたし 母 父 子供 食べ物';

// A page's address is the kanji's plainest English meaning. Set here when the first
// meaning is not it, or belongs to another kanji.
const KANJI_SLUG = {
  円: 'yen', 金: 'gold', 午: 'noon', 前: 'in-front', 先: 'ahead', 中: 'inside', 校: 'school', 川: 'river', 天: 'sky',
  行: 'go', 話: 'talk', 言: 'say', 語: 'language', 大: 'big', 小: 'small', 分: 'minute', 女: 'woman', 後: 'behind', 間: 'interval', 出: 'exit',
};

const raw = read('word-data.json');
const app = (Array.isArray(raw) ? raw : Object.values(raw).find(Array.isArray)).filter((w) => w.level === 'n5');
const notes = { en: read('word-notes.json'), fr: read('word-notes.fr.json') };
const details = read('word-details.json');
const strokes = read('stroke-data.json').chars;
const N5 = table('n5.ts');
const KANJI = table('n5-kanji.ts');

const slugify = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const KANA = {
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko', が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so', ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to', だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no', は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo', ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo', や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro', わ: 'wa', を: 'o', ん: 'n', あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
};
/** Kana to the app's romaji (shokudou, gakkou). Anything else is kept: brackets, dashes. */
function romaji(text) {
  const s = text.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  let out = '';
  let double = false;
  for (const c of s) {
    if (c === 'っ') { double = true; continue; }
    const y = { ゃ: 'a', ゅ: 'u', ょ: 'o' }[c];
    if (y) { out = out.replace(/(sh|ch|j)i$/, `$1${y}`).replace(/([^aeiou])i$/, `$1y${y}`); continue; }
    let r = KANA[c] ?? c;
    if (double && /[a-z]/.test(r)) { r = (r.startsWith('ch') ? 't' : r[0]) + r; double = false; }
    out += r;
  }
  // A reading that ends on a small っ (いっ in 一回) has no letter of its own for it.
  return out;
}

const strokesOf = (c) => {
  if (!strokes[c]) throw new Error(`no strokes for ${c}`);
  return strokes[c].s;
};
const HAN = /[㐀-鿿]/;

const words = WORDS.split(' ').map((entry) => {
  // 私:わたし picks one reading when the list has the word twice.
  const [kanji, kana] = entry.split(':');
  const listed = N5.find((w) => w.kanji === kanji && (!kana || w.kana === kana));
  const full = listed && app.find((w) => w.kanji === kanji && w.kana === listed.kana);
  if (!full) throw new Error(`${kanji} is not on the N5 list`);
  const { p, seg = [] } = details[full.id];
  // Two words said alike (雨 and 飴, both ame) take their meaning in the address, whether
  // or not the other has a page yet: an address never changes afterwards.
  const alike = N5.filter((w) => w.romaji === listed.romaji).length > 1;
  // 行く is iku/yuku and 勉強 benkyou (suru): the first form is the one people type.
  const said = listed.romaji.split(/[/;(]/)[0].trim();
  const slug = slugify(alike ? `${said} ${listed.meaning.en.split(/[;,(]/)[0].replace(/^to /, '')}` : said);
  const chars = [...new Set(kanji)].map((c) => {
    const here = seg.find(([k]) => k === c)?.[2];
    return { c, sound: HAN.test(c) ? (here ? romaji(here) : null) : romaji(c) || null, strokes: strokesOf(c) };
  });
  const en = notes.en[full.id];
  const fr = notes.fr[full.id];
  if (!en || !fr) throw new Error(`no note for ${kanji}`);
  // A digit in an example is read aloud too; the app's note leaves it out of its romaji.
  const spoken = (note) => note.replaceAll('6時に起きる (ji ni okiru)', '6時に起きる (rokuji ni okiru)');
  return { slug, kanji, kana: listed.kana, pos: p[0].replace(/^(godan|ichidan|kuru|suru) /, ''), note: { en: spoken(en), fr: spoken(fr) }, chars };
});

// In the order of the list they come from, so "next word" goes down that list.
const at = (w) => N5.findIndex((x) => x.kanji === w.kanji && x.kana === w.kana);
words.sort((a, b) => at(a) - at(b));

const kanji = KANJI.map((k) => ({
  k: k.k,
  slug: KANJI_SLUG[k.k] ?? slugify(k.meaning.en.split(',')[0]),
  on: k.on.map(romaji),
  kun: k.kun.map(romaji),
  strokes: strokesOf(k.k),
}));

for (const list of [words, kanji]) {
  const seen = new Map();
  for (const x of list) {
    if (!x.slug || seen.has(x.slug)) throw new Error(`address "${x.slug}" for both ${seen.get(x.slug)} and ${x.kanji ?? x.k}`);
    seen.set(x.slug, x.kanji ?? x.k);
  }
}
// The romaji above must agree with the app's on every plain N5 word.
const off = N5.filter((w) => /^[ぁ-んァ-ヶ]+$/.test(w.kana) && romaji(w.kana) !== w.romaji);
if (off.length) console.warn(`romaji differs on ${off.length}:`, off.slice(0, 12).map((w) => `${w.kana} ${w.romaji}/${romaji(w.kana)}`).join(', '));

const body = `// GENERATED by scripts/build-n5-pages.mjs — do not edit by hand.
// Source: the Yumo app's word notes, word details and stroke data
// (${words.length} words, ${kanji.length} kanji).
//
// Strokes are KanjiVG (Ulrich Apel), CC BY-SA, credited in the footer.

export interface N5PageWord {
  slug: string;
  kanji: string;
  kana: string;
  pos: ${[...new Set(words.map((w) => `'${w.pos}'`))].join(' | ')};
  note: { en: string; fr: string };
  /** Each different character: its sound in this word, when it has one of its own. */
  chars: { c: string; sound: string | null; strokes: string[] }[];
}

export interface N5PageKanji {
  k: string;
  slug: string;
  /** Romaji of the readings, in the order of n5-kanji.ts. */
  on: string[];
  kun: string[];
  strokes: string[];
}

export const N5_PAGE_WORDS: N5PageWord[] = ${JSON.stringify(words)};

export const N5_PAGE_KANJI: N5PageKanji[] = ${JSON.stringify(kanji)};
`;
writeFileSync(resolve(here, '../lib/jlpt/n5-pages.ts'), body);
console.log(`lib/jlpt/n5-pages.ts  ${words.length} words, ${kanji.length} kanji, ${(Buffer.byteLength(body) / 1024).toFixed(0)} kB`);
