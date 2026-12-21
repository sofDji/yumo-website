import Image from 'next/image';
import Link from 'next/link';
import { localePath, type Locale } from '@/lib/i18n';
import { WEB_APP_URL } from '@/lib/site';
import { SaasCta } from './SaasCta';

// The SaaS translator, shown on the phrases page: a real sentence cut into
// words, each card with reading, meaning and role, then the same sentence in
// three tones. Screenshot is the web app in the page language.

type Word = { jp: string; reading: string; meaning: string; role: string };
type Copy = {
  eyebrow: string; title: string; lede: string; sentenceMeaning: string;
  words: Word[]; whyTitle: string; why: string;
  exampleLabel: string; example: string; exampleMeaning: string;
  tonesTitle: string; tones: [string, string][]; freeNote: string;
  cta: string; more: string; alt: string; caption: string;
};

const JP = ['一緒に', '映画', 'を', '見ません', 'か'];
const READINGS = ['issho ni', 'eiga', 'o', 'mimasen', 'ka'];

const COPY: Record<Locale, Copy> = {
  en: {
    eyebrow: 'Yumo on the web · app.yumo.lol',
    title: 'Do not just translate a phrase. Understand every word in it',
    lede: 'The Yumo translator cuts any Japanese sentence into words and explains each one in detail: meaning, word type, role in the sentence and verb pieces, with an example for the word you are looking at. That is how a phrase stops being a block to memorise and becomes Japanese you can rebuild yourself.',
    sentenceMeaning: 'Will you watch a movie with me?',
    words: [
      { jp: JP[0], reading: READINGS[0], meaning: 'together', role: 'adverb, says with whom' },
      { jp: JP[1], reading: READINGS[1], meaning: 'movie', role: 'noun, the thing watched' },
      { jp: JP[2], reading: READINGS[2], meaning: 'object marker', role: 'particle, marks what the verb acts on' },
      { jp: JP[3], reading: READINGS[3], meaning: 'will not watch?', role: 'verb, polite negative form used as an invitation' },
      { jp: JP[4], reading: READINGS[4], meaning: 'question', role: 'particle, turns the sentence into a question' },
    ],
    whyTitle: 'Why the sentence is built this way',
    why: 'Japanese puts the verb at the end, so the invitation lands last. を marks 映画 as the object, and 見ませんか, literally “will you not watch?”, is the polite way to invite someone. Yumo shows the literal version next to the natural one, so you see both the structure and the real meaning.',
    exampleLabel: 'Example generated for 一緒に',
    example: '一緒に映画を見ます。',
    exampleMeaning: 'We watch a movie together.',
    tonesTitle: 'The same phrase in 3 tones',
    tones: [['Casual', '一緒に映画見ない？'], ['Polite', '一緒に映画を見ませんか？'], ['Formal', 'ご一緒に映画をご覧になりませんか？']],
    freeNote: '3 free translations a week, in both directions, by text or voice. Pro+ removes the limit.',
    cta: 'Try the translator on app.yumo.lol',
    more: 'See everything the translator does',
    alt: 'The Yumo web translator breaking a Japanese sentence down word by word with meanings and an example',
    caption: 'Yumo on the web: every word explained, with an example.',
  },
  fr: {
    eyebrow: 'Yumo sur le web · app.yumo.lol',
    title: 'Ne traduis pas seulement une phrase. Comprends chaque mot dedans',
    lede: 'Le traducteur Yumo découpe n’importe quelle phrase japonaise en mots et explique chacun en détail : signification, type de mot, rôle dans la phrase et morceaux du verbe, avec un exemple pour le mot que tu regardes. La phrase arrête d’être un bloc à mémoriser et devient du japonais que tu peux reconstruire toi-même.',
    sentenceMeaning: 'Tu veux regarder un film avec moi ?',
    words: [
      { jp: JP[0], reading: READINGS[0], meaning: 'ensemble', role: 'adverbe, dit avec qui' },
      { jp: JP[1], reading: READINGS[1], meaning: 'film', role: 'nom, la chose regardée' },
      { jp: JP[2], reading: READINGS[2], meaning: 'marqueur d’objet', role: 'particule, marque ce que le verbe concerne' },
      { jp: JP[3], reading: READINGS[3], meaning: 'ne regarderas-tu pas ?', role: 'verbe, forme polie négative qui sert d’invitation' },
      { jp: JP[4], reading: READINGS[4], meaning: 'question', role: 'particule, transforme la phrase en question' },
    ],
    whyTitle: 'Pourquoi la phrase est composée comme ça',
    why: 'Le japonais met le verbe à la fin, l’invitation arrive donc en dernier. を marque 映画 comme complément d’objet, et 見ませんか, littéralement « ne regarderas-tu pas ? », est la façon polie d’inviter quelqu’un. Yumo montre la version littérale à côté de la version naturelle, tu vois la structure et le vrai sens.',
    exampleLabel: 'Exemple généré pour 一緒に',
    example: '一緒に映画を見ます。',
    exampleMeaning: 'On regarde un film ensemble.',
    tonesTitle: 'La même phrase en 3 tons',
    tones: [['Familier', '一緒に映画見ない？'], ['Poli', '一緒に映画を見ませんか？'], ['Formel', 'ご一緒に映画をご覧になりませんか？']],
    freeNote: '3 traductions gratuites par semaine, dans les deux sens, en texte ou à la voix. Pro+ enlève la limite.',
    cta: 'Essayer le traducteur sur app.yumo.lol',
    more: 'Voir tout ce que fait le traducteur',
    alt: 'Le traducteur web Yumo qui découpe une phrase japonaise mot à mot avec significations et exemple',
    caption: 'Yumo sur le web : chaque mot expliqué, avec un exemple.',
  },
  de: {
    eyebrow: 'Yumo im Web · app.yumo.lol',
    title: 'Übersetze einen Satz nicht nur. Verstehe jedes Wort darin',
    lede: 'Der Yumo-Übersetzer zerlegt jeden japanischen Satz in Wörter und erklärt jedes im Detail: Bedeutung, Wortart, Rolle im Satz und Verbteile, mit einem Beispiel für das Wort, das du gerade ansiehst. So ist ein Satz kein Block mehr zum Auswendiglernen, sondern Japanisch, das du selbst neu bauen kannst.',
    sentenceMeaning: 'Willst du mit mir einen Film schauen?',
    words: [
      { jp: JP[0], reading: READINGS[0], meaning: 'zusammen', role: 'Adverb, sagt mit wem' },
      { jp: JP[1], reading: READINGS[1], meaning: 'Film', role: 'Nomen, das Angesehene' },
      { jp: JP[2], reading: READINGS[2], meaning: 'Objektmarker', role: 'Partikel, markiert das Objekt des Verbs' },
      { jp: JP[3], reading: READINGS[3], meaning: 'schaust du nicht?', role: 'Verb, höfliche Verneinung als Einladung' },
      { jp: JP[4], reading: READINGS[4], meaning: 'Frage', role: 'Partikel, macht den Satz zur Frage' },
    ],
    whyTitle: 'Warum der Satz so gebaut ist',
    why: 'Japanisch stellt das Verb ans Ende, die Einladung kommt also zuletzt. を markiert 映画 als Objekt, und 見ませんか, wörtlich „schaust du nicht?“, ist die höfliche Art einzuladen. Yumo zeigt die wörtliche Version neben der natürlichen, du siehst Struktur und echten Sinn.',
    exampleLabel: 'Beispiel für 一緒に',
    example: '一緒に映画を見ます。',
    exampleMeaning: 'Wir schauen zusammen einen Film.',
    tonesTitle: 'Derselbe Satz in 3 Tonlagen',
    tones: [['Locker', '一緒に映画見ない？'], ['Höflich', '一緒に映画を見ませんか？'], ['Formell', 'ご一緒に映画をご覧になりませんか？']],
    freeNote: '3 kostenlose Übersetzungen pro Woche, in beide Richtungen, per Text oder Stimme. Pro+ hebt die Grenze auf.',
    cta: 'Übersetzer auf app.yumo.lol testen',
    more: 'Alles sehen, was der Übersetzer kann',
    alt: 'Der Yumo-Webübersetzer zerlegt einen japanischen Satz Wort für Wort mit Bedeutungen und Beispiel',
    caption: 'Yumo im Web: jedes Wort erklärt, mit Beispiel.',
  },
  es: {
    eyebrow: 'Yumo en la web · app.yumo.lol',
    title: 'No traduzcas solo una frase. Entiende cada palabra dentro de ella',
    lede: 'El traductor de Yumo corta cualquier frase japonesa en palabras y explica cada una en detalle: significado, tipo de palabra, papel en la frase y piezas del verbo, con un ejemplo para la palabra que estás mirando. La frase deja de ser un bloque para memorizar y se convierte en japonés que puedes reconstruir tú.',
    sentenceMeaning: '¿Quieres ver una película conmigo?',
    words: [
      { jp: JP[0], reading: READINGS[0], meaning: 'juntos', role: 'adverbio, dice con quién' },
      { jp: JP[1], reading: READINGS[1], meaning: 'película', role: 'sustantivo, lo que se ve' },
      { jp: JP[2], reading: READINGS[2], meaning: 'marcador de objeto', role: 'partícula, marca el objeto del verbo' },
      { jp: JP[3], reading: READINGS[3], meaning: '¿no verás?', role: 'verbo, forma cortés negativa que invita' },
      { jp: JP[4], reading: READINGS[4], meaning: 'pregunta', role: 'partícula, convierte la frase en pregunta' },
    ],
    whyTitle: 'Por qué la frase está construida así',
    why: 'El japonés pone el verbo al final, así que la invitación llega lo último. を marca 映画 como objeto, y 見ませんか, literalmente «¿no verás?», es la forma cortés de invitar a alguien. Yumo muestra la versión literal junto a la natural, ves la estructura y el sentido real.',
    exampleLabel: 'Ejemplo generado para 一緒に',
    example: '一緒に映画を見ます。',
    exampleMeaning: 'Vemos una película juntos.',
    tonesTitle: 'La misma frase en 3 tonos',
    tones: [['Informal', '一緒に映画見ない？'], ['Cortés', '一緒に映画を見ませんか？'], ['Formal', 'ご一緒に映画をご覧になりませんか？']],
    freeNote: '3 traducciones gratis por semana, en ambos sentidos, por texto o voz. Pro+ quita el límite.',
    cta: 'Probar el traductor en app.yumo.lol',
    more: 'Ver todo lo que hace el traductor',
    alt: 'El traductor web de Yumo descompone una frase japonesa palabra por palabra con significados y un ejemplo',
    caption: 'Yumo en la web: cada palabra explicada, con un ejemplo.',
  },
  ko: {
    eyebrow: '웹에서 쓰는 Yumo · app.yumo.lol',
    title: '문장만 번역하지 마세요. 그 안의 모든 단어를 이해하세요',
    lede: 'Yumo 번역기는 일본어 문장을 단어로 쪼개서 하나하나 자세히 설명해요. 뜻, 품사, 문장 속 역할, 동사의 조각까지 보여 주고, 보고 있는 단어의 예문도 만들어 줘요. 문장이 외워야 할 덩어리가 아니라, 직접 다시 만들 수 있는 일본어가 돼요.',
    sentenceMeaning: '나랑 같이 영화 볼래요?',
    words: [
      { jp: JP[0], reading: READINGS[0], meaning: '함께', role: '부사, 누구와 함께하는지 알려 줘요' },
      { jp: JP[1], reading: READINGS[1], meaning: '영화', role: '명사, 보는 대상이에요' },
      { jp: JP[2], reading: READINGS[2], meaning: '목적어 표시', role: '조사, 동사가 작용하는 대상을 표시해요' },
      { jp: JP[3], reading: READINGS[3], meaning: '보지 않을래요?', role: '동사, 권유로 쓰는 정중한 부정형이에요' },
      { jp: JP[4], reading: READINGS[4], meaning: '질문', role: '조사, 문장을 질문으로 만들어요' },
    ],
    whyTitle: '문장이 왜 이렇게 구성됐을까요?',
    why: '일본어는 동사가 맨 뒤에 와서 권유가 마지막에 도착해요. を는 映画가 목적어라고 표시하고, 見ませんか는 글자 그대로 “보지 않겠어요?”인데 정중하게 권유하는 방식이에요. Yumo는 직역과 자연스러운 번역을 나란히 보여 줘서 구조와 진짜 뜻을 함께 볼 수 있어요.',
    exampleLabel: '一緒に로 만든 예문',
    example: '一緒に映画を見ます。',
    exampleMeaning: '같이 영화를 봐요.',
    tonesTitle: '같은 문장, 3가지 말투',
    tones: [['친근하게', '一緒に映画見ない？'], ['정중하게', '一緒に映画を見ませんか？'], ['격식 있게', 'ご一緒に映画をご覧になりませんか？']],
    freeNote: '주 3회 무료 번역, 양방향 모두, 텍스트와 음성으로 돼요. Pro+는 제한이 없어요.',
    cta: 'app.yumo.lol에서 번역기 써 보기',
    more: '번역기가 하는 일 전부 보기',
    alt: '일본어 문장을 단어별로 쪼개 뜻과 예문을 보여 주는 Yumo 웹 번역기',
    caption: '웹 Yumo: 모든 단어를 예문과 함께 설명해요.',
  },
  vi: {
    eyebrow: 'Yumo trên web · app.yumo.lol',
    title: 'Đừng chỉ dịch một câu. Hãy hiểu từng từ trong câu',
    lede: 'Trình dịch Yumo cắt mọi câu tiếng Nhật thành từng từ và giải thích chi tiết từng từ: nghĩa, loại từ, vai trò trong câu và các mảnh của động từ, kèm ví dụ cho từ bạn đang xem. Câu nói không còn là một khối phải học thuộc, mà thành tiếng Nhật bạn tự dựng lại được.',
    sentenceMeaning: 'Bạn xem phim cùng mình nhé?',
    words: [
      { jp: JP[0], reading: READINGS[0], meaning: 'cùng nhau', role: 'trạng từ, cho biết cùng với ai' },
      { jp: JP[1], reading: READINGS[1], meaning: 'phim', role: 'danh từ, thứ được xem' },
      { jp: JP[2], reading: READINGS[2], meaning: 'dấu tân ngữ', role: 'trợ từ, đánh dấu đối tượng của động từ' },
      { jp: JP[3], reading: READINGS[3], meaning: 'không xem sao?', role: 'động từ, dạng phủ định lịch sự để mời' },
      { jp: JP[4], reading: READINGS[4], meaning: 'câu hỏi', role: 'trợ từ, biến câu thành câu hỏi' },
    ],
    whyTitle: 'Vì sao câu được cấu tạo như vậy',
    why: 'Tiếng Nhật đặt động từ ở cuối, nên lời mời đến sau cùng. を đánh dấu 映画 là tân ngữ, và 見ませんか, dịch sát là “bạn không xem sao?”, là cách mời lịch sự. Yumo hiện bản dịch sát nghĩa cạnh bản dịch tự nhiên, bạn thấy cả cấu trúc lẫn nghĩa thật.',
    exampleLabel: 'Ví dụ tạo cho 一緒に',
    example: '一緒に映画を見ます。',
    exampleMeaning: 'Chúng mình cùng xem một bộ phim.',
    tonesTitle: 'Cùng một câu, 3 sắc thái',
    tones: [['Thân mật', '一緒に映画見ない？'], ['Lịch sự', '一緒に映画を見ませんか？'], ['Trang trọng', 'ご一緒に映画をご覧になりませんか？']],
    freeNote: '3 lượt dịch miễn phí mỗi tuần, cả hai chiều, bằng chữ hoặc giọng nói. Pro+ bỏ giới hạn.',
    cta: 'Thử trình dịch tại app.yumo.lol',
    more: 'Xem trình dịch làm được những gì',
    alt: 'Trình dịch web Yumo tách một câu tiếng Nhật từng từ với nghĩa và ví dụ',
    caption: 'Yumo trên web: từng từ được giải thích kèm ví dụ.',
  },
};

const TONE_ROMAJI = ['issho ni eiga minai?', 'issho ni eiga o mimasen ka?', 'go-issho ni eiga o goran ni narimasen ka?'];

export function PhrasesSaas({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <section className="mt-16 rounded-2xl border border-accent/40 bg-surface p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{c.eyebrow}</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">{c.title}</h2>
      <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-muted">{c.lede}</p>

      <figure className="mt-8">
        <div className="relative aspect-[8/5] overflow-hidden rounded-2xl border border-line bg-black">
          <Image
            src={`/translator/web-${locale}.webp`}
            alt={c.alt}
            fill
            sizes="(max-width: 768px) 100vw, 832px"
            className="object-cover object-top"
          />
        </div>
        <figcaption className="mt-2 text-sm text-muted">{c.caption}</figcaption>
      </figure>

      <p lang="ja" className="font-jp mt-8 text-2xl font-semibold text-ink sm:text-3xl">
        一緒に映画を見ませんか？
      </p>
      <p className="mt-1 text-sm text-accent">issho ni eiga o mimasen ka?</p>
      <p className="mt-1 text-[15px] text-muted">{c.sentenceMeaning}</p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {c.words.map((w) => (
          <div key={w.jp} className="rounded-2xl border border-line bg-black/30 px-4 py-4">
            <p lang="ja" className="font-jp text-2xl font-semibold text-ink">{w.jp}</p>
            <p className="mt-1 text-sm text-accent">{w.reading}</p>
            <p className="mt-2 text-sm font-medium text-ink">{w.meaning}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">{w.role}</p>
          </div>
        ))}
      </div>

      <SaasCta locale={locale} />

      <h3 className="mt-8 text-lg font-semibold text-ink">{c.whyTitle}</h3>
      <p className="mt-2 max-w-prose text-[15px] leading-relaxed text-muted">{c.why}</p>

      <div className="mt-6 rounded-2xl border border-line bg-black/30 px-5 py-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{c.exampleLabel}</p>
        <p lang="ja" className="font-jp mt-2 text-xl font-semibold text-ink">{c.example}</p>
        <p className="mt-1 text-sm text-accent">issho ni eiga o mimasu.</p>
        <p className="mt-1 text-sm text-muted">{c.exampleMeaning}</p>
      </div>

      <h3 className="mt-8 text-lg font-semibold text-ink">{c.tonesTitle}</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {c.tones.map(([label, sentence], ti) => (
          <div key={label} className="rounded-2xl border border-line bg-black/30 px-4 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{label}</p>
            <p lang="ja" className="font-jp mt-2 text-[15px] font-medium leading-relaxed text-ink">{sentence}</p>
            <p className="mt-1 text-sm text-accent">{TONE_ROMAJI[ti]}</p>
            <p className="mt-1 text-sm text-muted">{c.sentenceMeaning}</p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted">{c.freeNote}</p>
      <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <Link
          href={WEB_APP_URL}
          className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
        >
          {c.cta}
        </Link>
        <Link
          href={localePath(locale, 'japanese-translator')}
          className="text-sm font-medium text-accent underline-offset-4 hover:underline"
        >
          {c.more}
        </Link>
      </div>
    </section>
  );
}
