// The Open Graph cards of the Translator: a real sentence, taken apart word by word.
// Renders public/og-translator-<lang>.png, used by the translator pages here and by
// app.yumo.lol (Yumo-SaaS, src/lib/publicPreview.ts).
//
//   node scripts/build-og-translator.mjs
//
// The sentence and its glosses are the app's own example ('movie' in its samples.ts).
// As in build-og.mjs, everything stays inside the centred square chat apps crop to.
import { chromium } from 'playwright';
import { mkdirSync, readFileSync } from 'node:fs';
import sharp from 'sharp';

const W = 1200;
const H = 630;
const LOGO = `data:image/png;base64,${readFileSync('public/logo-mark.png').toString('base64')}`;
const WORDS = [['明日', 'ashita'], ['映画', 'eiga'], ['を', 'o'], ['見ませんか', 'mimasen ka']];

const CARDS = {
  en: { lead: 'Every Japanese word,', accent: 'explained', other: 'Shall we see a movie tomorrow?', words: ['tomorrow', 'movie', 'object', 'shall we see?'] },
  fr: { lead: 'Chaque mot japonais,', accent: 'expliqué', other: 'On va voir un film demain ?', words: ['demain', 'film', 'objet', 'on va voir ?'] },
  de: { lead: 'Jedes japanische Wort,', accent: 'erklärt', other: 'Wollen wir morgen einen Film sehen?', words: ['morgen', 'Film', 'Objekt', 'wollen wir sehen?'] },
  es: { lead: 'Cada palabra japonesa,', accent: 'explicada', other: '¿Vemos una película mañana?', words: ['mañana', 'película', 'objeto', '¿vemos?'] },
  ko: { lead: '일본어 문장,', accent: '단어마다 설명', other: '내일 영화 볼래요?', words: ['내일', '영화', '을/를', '볼까요?'] },
  vi: { lead: 'Từng từ tiếng Nhật,', accent: 'được giải thích', other: 'Ngày mai đi xem phim không?', words: ['ngày mai', 'phim', 'tân ngữ', 'xem nhé?'] },
};

const html = (lang, c) => `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Instrument+Serif:ital@1&family=Be+Vietnam+Pro:wght@400;500;600&family=Lora:ital@1&family=Noto+Sans+JP:wght@500&display=block" rel="stylesheet">
<style>
  *{margin:0;padding:0;box-sizing:border-box}
  body{width:${W}px;height:${H}px;background:#050505;color:#F5F5F2;display:flex;align-items:center;justify-content:center;overflow:hidden;
       font-family:${lang === 'vi' ? "'Be Vietnam Pro'" : "'Geist'"},'Malgun Gothic',system-ui,sans-serif}
  .safe{width:${H}px;padding:0 20px;text-align:center;word-break:keep-all}
  img{display:block;height:58px;margin:0 auto 20px}
  h1{font-size:52px;font-weight:600;line-height:1.08;letter-spacing:-.03em}
  h1 em{display:block;font-family:${lang === 'vi' ? "'Lora'" : "'Instrument Serif'"},'Malgun Gothic',serif;font-style:${lang === 'ko' ? 'normal' : 'italic'};font-weight:400;font-size:1.16em;letter-spacing:-.01em;color:#E9ECA5}
  .words{display:flex;justify-content:center;gap:16px;margin:36px 0 26px}
  .w{border-top:2px solid #E9ECA5;padding-top:12px;white-space:nowrap}
  .w.q{border-color:#4A4A46}
  .w b{display:block;font-family:'Noto Sans JP';font-weight:500;font-size:46px;line-height:1.2}
  .w i{display:block;font-style:normal;font-size:20px;color:#A3A39D;margin-top:6px}
  .w span{display:block;font-size:20px;font-weight:500;margin-top:2px}
  .w.q b,.w.q span{color:#A3A39D}
  p{font-size:25px;color:#D5D5D0}
</style></head><body><div class="safe">
  <img src="${LOGO}" alt=""><h1><span>${c.lead}</span><em><span>${c.accent}</span></em></h1>
  <div class="words">${WORDS.map(([ja, romaji], n) => `<div class="w${n === 2 ? ' q' : ''}"><b lang="ja">${ja}</b><i>${romaji}</i><span>${c.words[n]}</span></div>`).join('')}</div>
  <p><span>${c.other}</span></p>
</div></body></html>`;

mkdirSync('shots-out', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
for (const [lang, card] of Object.entries(CARDS)) {
  await page.setContent(html(lang, card), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const { left, right, lines } = await page.evaluate(() => {
    const boxes = [...document.querySelectorAll('h1 span, .w, p span')].map((e) => e.getBoundingClientRect());
    const lines = [...document.querySelectorAll('h1 span, p span')].some((e) => e.getClientRects().length > 1);
    return { left: Math.min(...boxes.map((b) => b.left)), right: Math.max(...boxes.map((b) => b.right)), lines };
  });
  if (left < (W - H) / 2 || right > (W + H) / 2 || lines) throw new Error(`${lang}: the copy leaves the safe square or wraps (${left}-${right})`);
  const shot = await page.screenshot();
  await sharp(shot).resize(W, H).png({ compressionLevel: 9, palette: true, colours: 256 }).toFile(`public/og-translator-${lang}.png`);
  console.log(lang, Math.round(right - left), 'px wide');
}
await browser.close();
