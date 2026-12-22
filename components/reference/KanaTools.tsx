'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import type { KanaCell } from '@/lib/kana';

// What the kana charts do beyond being read: every character can be heard,
// the chart prints cleanly, and a short quiz checks what stuck. The characters
// stay plain text in the HTML, so search engines read the same chart.

type Ui = {
  listen: string;
  print: string;
  quizTitle: string;
  quizLede: string;
  placeholder: string;
  check: string;
  next: string;
  right: string;
  /** {romaji} */
  wrong: string;
  /** {right} {total} */
  score: string;
};

const UI: Record<Locale, Ui> = {
  en: {
    listen: 'Tap a character to hear it.',
    print: 'Print the chart',
    quizTitle: 'Quick quiz',
    quizLede: 'Type the romaji of the character shown. Ten in a row, from the basic chart.',
    placeholder: 'romaji',
    check: 'Check',
    next: 'Next',
    right: 'Right!',
    wrong: 'Not quite: it is {romaji}.',
    score: '{right} / {total} right',
  },
  fr: {
    listen: 'Touchez un caractère pour l’entendre.',
    print: 'Imprimer le tableau',
    quizTitle: 'Petit quiz',
    quizLede: 'Tapez le romaji du caractère affiché. Dix d’affilée, tirés du tableau de base.',
    placeholder: 'romaji',
    check: 'Vérifier',
    next: 'Suivant',
    right: 'Bravo !',
    wrong: 'Pas tout à fait : c’est {romaji}.',
    score: '{right} / {total} justes',
  },
  de: {
    listen: 'Tippe auf ein Zeichen, um es zu hören.',
    print: 'Tabelle drucken',
    quizTitle: 'Kurzes Quiz',
    quizLede: 'Gib das Romaji des angezeigten Zeichens ein. Zehn hintereinander, aus der Grundtabelle.',
    placeholder: 'Romaji',
    check: 'Prüfen',
    next: 'Weiter',
    right: 'Richtig!',
    wrong: 'Nicht ganz: Es ist {romaji}.',
    score: '{right} / {total} richtig',
  },
  es: {
    listen: 'Toca un carácter para escucharlo.',
    print: 'Imprimir la tabla',
    quizTitle: 'Mini prueba',
    quizLede: 'Escribe el romaji del carácter que aparece. Diez seguidos, de la tabla básica.',
    placeholder: 'romaji',
    check: 'Comprobar',
    next: 'Siguiente',
    right: '¡Correcto!',
    wrong: 'Casi: es {romaji}.',
    score: '{right} / {total} correctas',
  },
  ko: {
    listen: '글자를 누르면 발음을 들을 수 있어요.',
    print: '표 인쇄하기',
    quizTitle: '간단 퀴즈',
    quizLede: '보이는 글자의 로마자를 입력하세요. 기본 표에서 10문제 연속으로 나와요.',
    placeholder: '로마자',
    check: '확인',
    next: '다음',
    right: '정답!',
    wrong: '아쉬워요. 정답은 {romaji}예요.',
    score: '{total}문제 중 {right}개 정답',
  },
  vi: {
    listen: 'Chạm vào một chữ để nghe phát âm.',
    print: 'In bảng chữ',
    quizTitle: 'Kiểm tra nhanh',
    quizLede: 'Gõ romaji của chữ hiện ra. Mười chữ liên tiếp, lấy từ bảng cơ bản.',
    placeholder: 'romaji',
    check: 'Kiểm tra',
    next: 'Tiếp',
    right: 'Đúng rồi!',
    wrong: 'Chưa đúng: đó là {romaji}.',
    score: 'Đúng {right} / {total}',
  },
};

const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));

/** Reads a kana aloud with the device's Japanese voice, if it has one. */
function speak(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  utterance.rate = 0.8;
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-').startsWith('ja'));
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

function useCanSpeak() {
  const [can, setCan] = useState(false);
  useEffect(() => setCan('speechSynthesis' in window), []);
  return can;
}

/** One chart, each character a button that says it. */
export function KanaGrid({ rows, cols }: { rows: (KanaCell | null)[][]; cols: 3 | 5 }) {
  return (
    <div
      data-kana-chart
      className={`mt-6 grid gap-2 ${cols === 5 ? 'grid-cols-5 max-w-xl' : 'grid-cols-3 max-w-sm'}`}
    >
      {rows.flat().map((cell, i) =>
        cell ? (
          <button
            key={cell.kana}
            type="button"
            onClick={() => speak(cell.kana)}
            className="flex flex-col items-center rounded-xl border border-line bg-surface py-3 transition-colors hover:border-white/30"
          >
            <span lang="ja" className="font-jp text-[26px] leading-tight text-ink md:text-[30px]">
              {cell.kana}
            </span>
            <span className="mt-1 text-xs text-muted">{cell.romaji}</span>
          </button>
        ) : (
          <div key={`empty-${i}`} aria-hidden="true" />
        ),
      )}
    </div>
  );
}

/** The line above the charts: how to hear them, and a print button. */
export function KanaToolbar({ locale }: { locale: Locale }) {
  const t = UI[locale];
  const canSpeak = useCanSpeak();
  return (
    <div data-print-hide className="mt-12 flex flex-wrap items-center justify-between gap-4">
      <p className="text-[15px] text-muted">{canSpeak ? t.listen : ''}</p>
      <button
        type="button"
        onClick={() => window.print()}
        className="rounded-xl border border-line px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink"
      >
        {t.print}
      </button>
    </div>
  );
}

// Romaji people type for the same sound: the chart uses Hepburn, a learner
// may type Kunrei (si, ti, tu, hu) or the plain o for を.
const ALSO: Record<string, string[]> = {
  shi: ['si'],
  chi: ['ti'],
  tsu: ['tu'],
  fu: ['hu'],
  wo: ['o'],
  n: ['nn'],
};

const QUIZ_LENGTH = 10;

function pick(cells: KanaCell[], n: number): KanaCell[] {
  const pool = [...cells];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, n);
}

/** Ten characters from the basic chart: type the romaji, see if it is right. */
export function KanaQuiz({ locale, cells }: { locale: Locale; cells: KanaCell[] }) {
  const t = UI[locale];
  const canSpeak = useCanSpeak();
  // The first set is the chart's order, so the server and the first render
  // agree. Each new round after that is shuffled.
  const [round, setRound] = useState<KanaCell[]>(() => cells.slice(0, QUIZ_LENGTH));
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState<'right' | 'wrong' | null>(null);
  const [right, setRight] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const done = index >= round.length;
  const cell = round[Math.min(index, round.length - 1)];
  const accepted = useMemo(() => [cell.romaji, ...(ALSO[cell.romaji] ?? [])], [cell]);

  function check() {
    if (result) return next();
    const ok = accepted.includes(answer.trim().toLowerCase());
    setResult(ok ? 'right' : 'wrong');
    if (ok) setRight((r) => r + 1);
    if (canSpeak) speak(cell.kana);
  }

  function next() {
    setResult(null);
    setAnswer('');
    setIndex((i) => i + 1);
    input.current?.focus();
  }

  function restart() {
    setRound(pick(cells, QUIZ_LENGTH));
    setIndex(0);
    setRight(0);
    setResult(null);
    setAnswer('');
  }

  return (
    <section data-print-hide className="mt-16 rounded-2xl border border-line bg-surface p-8 shadow-soft">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">{t.quizTitle}</h2>
      <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-muted">{t.quizLede}</p>
      {done ? (
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <p className="text-lg font-semibold text-ink">{fill(t.score, { right, total: round.length })}</p>
          <button
            type="button"
            onClick={restart}
            className="rounded-xl bg-ink px-5 py-3 text-sm font-medium text-ground transition-opacity hover:opacity-90"
          >
            {t.next}
          </button>
        </div>
      ) : (
        <form
          className="mt-6 flex flex-wrap items-center gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            check();
          }}
        >
          <span lang="ja" className="font-jp w-20 text-center text-[48px] leading-none text-ink">
            {cell.kana}
          </span>
          <input
            ref={input}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder={t.placeholder}
            aria-label={t.placeholder}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            readOnly={result !== null}
            className="w-32 rounded-xl border border-line bg-transparent px-4 py-3 text-[17px] text-ink outline-none focus:border-white/30"
          />
          <button
            type="submit"
            className="rounded-xl bg-ink px-5 py-3 text-sm font-medium text-ground transition-opacity hover:opacity-90"
          >
            {result ? t.next : t.check}
          </button>
          <span className="text-sm text-muted" aria-live="polite">
            {result === 'right' ? t.right : result === 'wrong' ? fill(t.wrong, { romaji: cell.romaji }) : ''}
            {' '}
            {index + 1} / {round.length}
          </span>
        </form>
      )}
    </section>
  );
}
