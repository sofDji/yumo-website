import { Fragment } from 'react';

// Kana, kanji and full-width marks, with their long-vowel and repeat signs.
const JAPANESE = /([\u3001-\u30ff\u4e00-\u9fff～]+)/;

/**
 * Text that mixes Japanese into another language. The Japanese runs get their
 * own lang and font: without them the browser picks any CJK face it finds,
 * and a screen reader spells them with the page's voice.
 */
export function JpText({ text }: { text: string }) {
  return (
    <>
      {text.split(JAPANESE).map((part, i) =>
        i % 2 === 1 ? <span key={i} lang="ja" className="font-jp text-ink">{part}</span> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}
