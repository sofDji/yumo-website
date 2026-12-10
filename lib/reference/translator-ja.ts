// The Japanese on the /japanese-translator page: the same in every locale, so
// it lives apart from the copy. Each sentence is shown the way the app shows a
// translation: the sentence, its kana and romaji, then each word with its type.
// Words carry a solid underline in the app, grammar a dotted one.

export type Pos = 'noun' | 'verb' | 'adjective' | 'adverb' | 'particle' | 'auxiliary';
export type ExampleId = 'hungry' | 'movie' | 'daijobu' | 'chotto';
export type Tone = 'casual' | 'polite' | 'formal';

export interface JaLine {
  ja: string;
  kana: string;
  romaji: string;
}

export interface JaToken {
  ja: string;
  romaji: string;
  pos: Pos;
  kind: 'word' | 'grammar';
  /** A verb split into its pieces, e.g. 見 + ません. */
  pieces?: string[];
}

export interface JaExample extends JaLine {
  id: ExampleId;
  /** to_ja: the reader types in their language; from_ja: they hear Japanese. */
  direction: 'to_ja' | 'from_ja';
  tokens: JaToken[];
  /** What was said before, for the sentences that only make sense in a scene. */
  context?: { ja: string; romaji: string };
}

export const EXAMPLES: JaExample[] = [
  {
    id: 'hungry',
    direction: 'to_ja',
    ja: 'お腹が空いた。',
    kana: 'おなかがすいた。',
    romaji: 'Onaka ga suita.',
    tokens: [
      { ja: 'お腹', romaji: 'onaka', pos: 'noun', kind: 'word' },
      { ja: 'が', romaji: 'ga', pos: 'particle', kind: 'grammar' },
      { ja: '空いた', romaji: 'suita', pos: 'verb', kind: 'word', pieces: ['空い', 'た'] },
    ],
  },
  {
    id: 'movie',
    direction: 'to_ja',
    ja: '一緒に映画を見ませんか？',
    kana: 'いっしょにえいがをみませんか？',
    romaji: 'Issho ni eiga o mimasen ka?',
    tokens: [
      { ja: '一緒に', romaji: 'issho ni', pos: 'adverb', kind: 'word' },
      { ja: '映画', romaji: 'eiga', pos: 'noun', kind: 'word' },
      { ja: 'を', romaji: 'o', pos: 'particle', kind: 'grammar' },
      { ja: '見ません', romaji: 'mimasen', pos: 'verb', kind: 'word', pieces: ['見', 'ません'] },
      { ja: 'か', romaji: 'ka', pos: 'particle', kind: 'grammar' },
    ],
  },
  {
    id: 'daijobu',
    direction: 'from_ja',
    ja: '大丈夫です。',
    kana: 'だいじょうぶです。',
    romaji: 'Daijōbu desu.',
    context: { ja: '袋、いりますか？', romaji: 'Fukuro, irimasu ka?' },
    tokens: [
      { ja: '大丈夫', romaji: 'daijōbu', pos: 'adjective', kind: 'word' },
      { ja: 'です', romaji: 'desu', pos: 'auxiliary', kind: 'grammar' },
    ],
  },
  {
    id: 'chotto',
    direction: 'from_ja',
    ja: '土曜日はちょっと…',
    kana: 'どようびはちょっと…',
    romaji: 'Doyōbi wa chotto…',
    context: { ja: '土曜日はどう？', romaji: 'Doyōbi wa dō?' },
    tokens: [
      { ja: '土曜日', romaji: 'doyōbi', pos: 'noun', kind: 'word' },
      { ja: 'は', romaji: 'wa', pos: 'particle', kind: 'grammar' },
      { ja: 'ちょっと', romaji: 'chotto', pos: 'adverb', kind: 'word' },
    ],
  },
];

/** One invitation in three tones; `mark` is the part that changes. */
export const TONES: Record<Tone, JaLine & { mark: string }> = {
  casual: {
    ja: '一緒に映画見ない？',
    kana: 'いっしょにえいがみない？',
    romaji: 'Issho ni eiga minai?',
    mark: '見ない',
  },
  polite: {
    ja: '一緒に映画を見ませんか？',
    kana: 'いっしょにえいがをみませんか？',
    romaji: 'Issho ni eiga o mimasen ka?',
    mark: '見ません',
  },
  formal: {
    ja: 'ご一緒に映画をご覧になりませんか？',
    kana: 'ごいっしょにえいがをごらんになりませんか？',
    romaji: 'Go-issho ni eiga o goran ni narimasen ka?',
    mark: 'ご覧になりません',
  },
};

export const THANKS: Record<Tone, { ja: string; romaji: string }> = {
  casual: { ja: 'ありがとう', romaji: 'arigatō' },
  polite: { ja: 'ありがとうございます', romaji: 'arigatō gozaimasu' },
  formal: { ja: '誠にありがとうございます', romaji: 'makoto ni arigatō gozaimasu' },
};

/** Japanese the reader typed, and how the Translator fixed it. */
export const FIX = {
  typed: '宿題が忘れました。',
  fixed: '宿題を忘れました。',
  wrong: 'が',
  right: 'を',
  romaji: 'Shukudai o wasuremashita.',
};
