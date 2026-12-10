// The kana chart the Kana section draws. Mirrors the app's src/lib/kana.ts:
// written once in hiragana, with katakana as the same chart shifted by code
// point, so the two scripts on the page cannot disagree.
import { numberFormat, type Locale } from './i18n/locales';

export interface KanaCell {
  kana: string;
  romaji: string;
}

// 'あ:a' pairs, '-' for the empty slots that keep the a-i-u-e-o columns aligned.
function row(spec: string): (KanaCell | null)[] {
  return spec.split(' ').map((pair) => {
    if (pair === '-') return null;
    const [kana, romaji] = pair.split(':');
    return { kana, romaji };
  });
}

export const BASIC_ROWS: (KanaCell | null)[][] = [
  row('あ:a い:i う:u え:e お:o'),
  row('か:ka き:ki く:ku け:ke こ:ko'),
  row('さ:sa し:shi す:su せ:se そ:so'),
  row('た:ta ち:chi つ:tsu て:te と:to'),
  row('な:na に:ni ぬ:nu ね:ne の:no'),
  row('は:ha ひ:hi ふ:fu へ:he ほ:ho'),
  row('ま:ma み:mi む:mu め:me も:mo'),
  row('や:ya - ゆ:yu - よ:yo'),
  row('ら:ra り:ri る:ru れ:re ろ:ro'),
  row('わ:wa - - - を:wo'),
  row('ん:n - - - -'),
];

// The app's three sections. Only the basic chart is drawn; the other two are
// quoted in the copy.
export const KANA_COUNTS = { basic: 46, dakuten: 25, combo: 33 } as const;

export function kanaCounts(locale: Locale): Record<keyof typeof KANA_COUNTS, string> {
  const nf = numberFormat(locale);
  return {
    basic: nf.format(KANA_COUNTS.basic),
    dakuten: nf.format(KANA_COUNTS.dakuten),
    combo: nf.format(KANA_COUNTS.combo),
  };
}

export function toKatakana(text: string): string {
  let out = '';
  for (const ch of text) {
    const c = ch.codePointAt(0)!;
    out += c >= 0x3041 && c <= 0x3096 ? String.fromCodePoint(c + 0x60) : ch;
  }
  return out;
}

// The other two sections of the app's chart, drawn in full on the /hiragana
// and /katakana reference pages. Same romaji as the app: ぢ and づ read ji and
// zu, as they are pronounced.
export const DAKUTEN_ROWS: (KanaCell | null)[][] = [
  row('が:ga ぎ:gi ぐ:gu げ:ge ご:go'),
  row('ざ:za じ:ji ず:zu ぜ:ze ぞ:zo'),
  row('だ:da ぢ:ji づ:zu で:de ど:do'),
  row('ば:ba び:bi ぶ:bu べ:be ぼ:bo'),
  row('ぱ:pa ぴ:pi ぷ:pu ぺ:pe ぽ:po'),
];

export const COMBO_ROWS: (KanaCell | null)[][] = [
  row('きゃ:kya きゅ:kyu きょ:kyo'),
  row('しゃ:sha しゅ:shu しょ:sho'),
  row('ちゃ:cha ちゅ:chu ちょ:cho'),
  row('にゃ:nya にゅ:nyu にょ:nyo'),
  row('ひゃ:hya ひゅ:hyu ひょ:hyo'),
  row('みゃ:mya みゅ:myu みょ:myo'),
  row('りゃ:rya りゅ:ryu りょ:ryo'),
  row('ぎゃ:gya ぎゅ:gyu ぎょ:gyo'),
  row('じゃ:ja じゅ:ju じょ:jo'),
  row('びゃ:bya びゅ:byu びょ:byo'),
  row('ぴゃ:pya ぴゅ:pyu ぴょ:pyo'),
];
