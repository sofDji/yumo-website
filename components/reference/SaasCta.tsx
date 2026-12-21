import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { WEB_APP_URL } from '@/lib/site';

// The call to action that belongs right under a word by word breakdown:
// the visitor just saw one sentence explained, so the next step is their
// own sentence in the SaaS translator. Benefit first, free quota stated.

const COPY: Record<Locale, { title: string; body: string; cta: string }> = {
  en: {
    title: 'Try it with your own sentence',
    body: 'Paste any Japanese sentence into the Yumo translator: word by word breakdown, an explanation for every word, and the same sentence in casual, polite and formal Japanese. 3 free translations a week.',
    cta: 'Break down my sentence on app.yumo.lol',
  },
  fr: {
    title: 'Essaie avec ta phrase',
    body: 'Colle n’importe quelle phrase japonaise dans le traducteur Yumo : découpage mot à mot, explication de chaque mot, et la même phrase en familier, poli et formel. 3 traductions gratuites par semaine.',
    cta: 'Découper ma phrase sur app.yumo.lol',
  },
  de: {
    title: 'Probier es mit deinem eigenen Satz',
    body: 'Füge einen beliebigen japanischen Satz in den Yumo-Übersetzer ein: Aufschlüsselung Wort für Wort, Erklärung zu jedem Wort und derselbe Satz locker, höflich und formell. 3 kostenlose Übersetzungen pro Woche.',
    cta: 'Meinen Satz auf app.yumo.lol aufschlüsseln',
  },
  es: {
    title: 'Pruébalo con tu frase',
    body: 'Pega cualquier frase japonesa en el traductor de Yumo: desglose palabra por palabra, explicación de cada palabra y la misma frase en informal, cortés y formal. 3 traducciones gratis por semana.',
    cta: 'Desglosar mi frase en app.yumo.lol',
  },
  ko: {
    title: '내 문장으로 직접 해 보세요',
    body: '일본어 문장을 Yumo 번역기에 붙여 넣으세요. 단어별 분석, 모든 단어의 설명, 같은 문장을 반말, 정중한 말, 격식체로 보여 줘요. 주 3회 무료 번역.',
    cta: 'app.yumo.lol에서 내 문장 분석하기',
  },
  vi: {
    title: 'Thử với câu của bạn',
    body: 'Dán bất kỳ câu tiếng Nhật nào vào trình dịch Yumo: phân tích từng từ, giải thích mọi từ, và cùng một câu ở sắc thái thân mật, lịch sự và trang trọng. 3 lượt dịch miễn phí mỗi tuần.',
    cta: 'Phân tích câu của tôi tại app.yumo.lol',
  },
};

export function SaasCta({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  if (WEB_APP_URL === '') return null;
  return (
    <div className="mt-8 rounded-2xl border border-accent/50 bg-accent/[0.07] p-6">
      <h3 className="text-lg font-semibold text-ink">{c.title}</h3>
      <p className="mt-2 max-w-prose text-[15px] leading-relaxed text-muted">{c.body}</p>
      <Link
        href={WEB_APP_URL}
        className="mt-5 inline-block rounded-full bg-accent px-5 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
      >
        {c.cta} →
      </Link>
    </div>
  );
}
