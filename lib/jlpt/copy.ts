// The words around the JLPT word lists: titles, introductions, FAQs.
//
// N5 is written in every site language, because the app carries each meaning
// in each language and N5 is the free tier. N4 to N1 and the /jlpt hub are in
// English only: those pages show a sample, and the rest of the level is what
// Yumo Pro sells.
//
// Strings carry {placeholders} filled by the page, and **bold** runs rendered
// by components/jlpt/Rich.tsx, so the copy stays plain data.

import type { Locale } from '../i18n/locales';
import type { Level } from '../tokens';

export type Faq = { q: string; a: string }[];

/** Labels around a word list, in the language of the page. */
export interface ListUi {
  eyebrow: string;
  /** Accessible name of the kana jump links. */
  jump: string;
  /** Count beside each kana row heading. {n} */
  words: string;
  /** {level} */
  faqTitle: string;
  /** Heading of the links to the other levels. */
  levels: string;
  /** Marker after a link that leads to an English page. */
  englishOnly: string;
  /** Attribution, split around its two links. */
  credit: { before: string; middle: string; after: string };
}

export const LIST_UI: Record<Locale, ListUi> = {
  en: {
    eyebrow: 'Reference',
    jump: 'Jump to kana row',
    words: '{n} words',
    faqTitle: 'Questions about {level} vocabulary',
    levels: 'JLPT word lists',
    englishOnly: '',
    credit: {
      before: 'Readings and meanings are derived from',
      middle:
        'by the Electronic Dictionary Research and Development Group, used under',
      after: '. This page is shared under the same licence.',
    },
  },
  fr: {
    eyebrow: 'Référence',
    jump: 'Aller à une ligne de kana',
    words: '{n} mots',
    faqTitle: 'Questions sur le vocabulaire {level}',
    levels: 'Listes de vocabulaire JLPT',
    englishOnly: ' (EN)',
    credit: {
      before: 'Lectures et sens anglais tirés de',
      middle:
        "par l'Electronic Dictionary Research and Development Group, sous licence",
      after: '. Traductions françaises par Yumo. Cette page est partagée sous la même licence.',
    },
  },
  de: {
    eyebrow: 'Nachschlagen',
    jump: 'Zur Kana-Reihe springen',
    words: '{n} Wörter',
    faqTitle: 'Fragen zum {level}-Wortschatz',
    levels: 'JLPT-Wortlisten',
    englishOnly: ' (EN)',
    credit: {
      before: 'Lesungen und englische Bedeutungen stammen aus',
      middle: 'der Electronic Dictionary Research and Development Group, unter der Lizenz',
      after: '. Deutsche Übersetzungen von Yumo. Diese Seite steht unter derselben Lizenz.',
    },
  },
  es: {
    eyebrow: 'Referencia',
    jump: 'Ir a una fila de kana',
    words: '{n} palabras',
    faqTitle: 'Preguntas sobre el vocabulario {level}',
    levels: 'Listas de vocabulario JLPT',
    englishOnly: ' (EN)',
    credit: {
      before: 'Lecturas y significados en inglés tomados de',
      middle: 'del Electronic Dictionary Research and Development Group, con licencia',
      after: '. Traducciones al español de Yumo. Esta página se comparte con la misma licencia.',
    },
  },
  ko: {
    eyebrow: '참고 자료',
    jump: '가나 행으로 이동',
    words: '{n}개',
    faqTitle: '{level} 단어에 대한 질문',
    levels: 'JLPT 단어 목록',
    englishOnly: ' (영어)',
    credit: {
      before: '읽기와 영어 뜻은',
      middle: '(Electronic Dictionary Research and Development Group)에서 가져왔으며, 라이선스는',
      after: '입니다. 한국어 번역은 Yumo가 했어요. 이 페이지도 같은 라이선스로 공유해요.',
    },
  },
  vi: {
    eyebrow: 'Tra cứu',
    jump: 'Đến hàng kana',
    words: '{n} từ',
    faqTitle: 'Câu hỏi về từ vựng {level}',
    levels: 'Danh sách từ vựng JLPT',
    englishOnly: ' (tiếng Anh)',
    credit: {
      before: 'Cách đọc và nghĩa tiếng Anh lấy từ',
      middle: 'của Electronic Dictionary Research and Development Group, theo giấy phép',
      after: '. Bản dịch tiếng Việt do Yumo thực hiện. Trang này được chia sẻ theo cùng giấy phép.',
    },
  },
};

export interface N5Copy {
  /** Under 60 characters once {n} is filled, so a search result shows it whole. */
  title: string;
  description: string;
  h1: string;
  intro: string[];
  faq: Faq;
  aside: { title: string; body: string; cta: string };
}

// Every N5 string may use {n}, the number of words on the page.
export const N5_COPY: Record<Locale, N5Copy> = {
  en: {
    title: 'JLPT N5 vocabulary list — all {n} words',
    description:
      'The complete JLPT N5 vocabulary list: {n} words with kanji, kana and English meanings, in dictionary order. Free, no sign-up, nothing to download.',
    h1: 'JLPT N5 vocabulary list',
    intro: [
      'Every word on this page is vocabulary you would be expected to know at **JLPT N5**, the entry level of the Japanese-Language Proficiency Test — {n} entries, each with its kanji, its reading in kana, and an English meaning. It is ordered the way a Japanese dictionary is ordered, by reading, so you can find a word from how it sounds rather than from how it is spelled in English.',
      'One thing worth knowing before you use any N5 list, including this one: **there is no official list to compare it against.** The examiners published vocabulary lists for the old four-level exam and stopped when the test was restructured in 2010. Every list since is a reconstruction. The figure usually quoted is around 800 words; treat that, and this page, as a well-informed approximation rather than a syllabus.',
    ],
    faq: [
      {
        q: 'How many words do you need for JLPT N5?',
        a: 'Around 800 is the figure usually quoted, and this list holds {n}. There is no exact number, because the examiners do not publish one — see below.',
      },
      {
        q: 'Is there an official JLPT N5 vocabulary list?',
        a: 'No. The organisers published word lists for the old four-level exam, but discontinued them when the test was revised in 2010, and have not published one since. Every list you will find, including this one, is reconstructed from past papers and dictionary data.',
      },
      {
        q: 'What order is this list in?',
        a: 'Gojūon — the order a Japanese dictionary uses, by reading rather than by English spelling. Loanwords written in katakana are filed under the same row as their hiragana reading, so アパート sits in あ.',
      },
      {
        q: 'Do I need to know the kanji as well as the reading?',
        a: 'N5 expects roughly 100 kanji, far fewer than the words listed here. Many N5 words are written in kana in practice, so the reading is the part to learn first; the kanji column is here for when you meet the word written out.',
      },
      {
        q: 'What is the difference between N5 and N4?',
        a: 'N5 is the entry level of the five. N4 roughly doubles the vocabulary expected and adds the kanji to go with it, so the jump is mostly one of volume rather than of difficulty in kind.',
      },
    ],
    aside: {
      title: 'Learning them is the harder half',
      body: 'A list is a reference, not a method — reading one through tends not to stick. Yumo puts one of these words on your Lock Screen every few hours, so you meet them in the gaps of a day rather than in a study session. All {n} N5 words are included free, offline, with no account.',
      cta: 'See how Yumo works',
    },
  },
  fr: {
    title: 'Vocabulaire JLPT N5 : la liste des {n} mots',
    description:
      "La liste complète du vocabulaire JLPT N5 : {n} mots avec kanji, kana et traduction française, dans l'ordre du dictionnaire. Gratuit, sans inscription.",
    h1: 'Liste de vocabulaire JLPT N5',
    intro: [
      "Chaque mot de cette page fait partie du vocabulaire attendu au **JLPT N5**, le premier niveau du test d'aptitude en japonais : {n} entrées, chacune avec ses kanji, sa lecture en kana et sa traduction en français. La liste suit l'ordre d'un dictionnaire japonais, par lecture, pour retrouver un mot à partir de sa prononciation.",
      "À savoir avant d'utiliser une liste N5, celle-ci comprise : **il n'existe pas de liste officielle.** Les organisateurs publiaient des listes pour l'ancien examen à quatre niveaux et ont arrêté lors de la réforme de 2010. Toutes les listes publiées depuis sont des reconstitutions. Le chiffre souvent cité est d'environ 800 mots ; prenez-le, comme cette page, pour une estimation sérieuse plutôt que pour un programme officiel.",
    ],
    faq: [
      {
        q: 'Combien de mots faut-il connaître pour le JLPT N5 ?',
        a: "On cite souvent environ 800 mots, et cette liste en compte {n}. Il n'y a pas de chiffre exact, car les organisateurs n'en publient pas.",
      },
      {
        q: 'Existe-t-il une liste officielle du vocabulaire N5 ?',
        a: "Non. Les organisateurs publiaient des listes pour l'ancien examen à quatre niveaux, mais les ont abandonnées à la réforme de 2010. Toutes les listes, celle-ci comprise, sont reconstituées à partir d'anciens sujets et de dictionnaires.",
      },
      {
        q: 'Dans quel ordre est cette liste ?',
        a: "Dans l'ordre gojūon, celui des dictionnaires japonais : par lecture, et non par ordre alphabétique français. Les mots empruntés écrits en katakana sont rangés avec leur lecture en hiragana : アパート se trouve dans あ.",
      },
      {
        q: 'Faut-il apprendre les kanji en plus de la lecture ?',
        a: "Le N5 demande environ 100 kanji, bien moins que le nombre de mots ici. Beaucoup de mots N5 s'écrivent en kana dans la pratique : apprenez d'abord la lecture, la colonne des kanji sert quand vous croisez le mot écrit.",
      },
      {
        q: 'Quelle différence entre le N5 et le N4 ?',
        a: "Le N5 est le premier des cinq niveaux. Le N4 double à peu près le vocabulaire attendu et ajoute les kanji qui vont avec : le saut tient surtout au volume, pas à un changement de nature.",
      },
    ],
    aside: {
      title: "Les retenir, c'est l'autre moitié",
      body: "Une liste est une référence, pas une méthode : la lire d'une traite ne laisse pas grand-chose. Yumo affiche un de ces mots sur votre écran verrouillé toutes les quelques heures, pour les croiser dans les creux de la journée plutôt qu'en séance de révision. Les {n} mots N5 sont inclus gratuitement, hors ligne, sans compte.",
      cta: 'Découvrir Yumo',
    },
  },
  de: {
    title: 'JLPT N5 Wortschatz: alle {n} Wörter als Liste',
    description:
      'Die vollständige JLPT-N5-Wortliste: {n} Wörter mit Kanji, Kana und deutscher Bedeutung, in Wörterbuchreihenfolge. Kostenlos, ohne Anmeldung.',
    h1: 'JLPT-N5-Wortschatzliste',
    intro: [
      'Jedes Wort auf dieser Seite gehört zum Wortschatz, den man für **JLPT N5** kennen sollte, die Einstiegsstufe des Japanese-Language Proficiency Test: {n} Einträge, jeweils mit Kanji, Lesung in Kana und deutscher Bedeutung. Die Liste ist geordnet wie ein japanisches Wörterbuch, nach der Lesung, damit du ein Wort über seinen Klang findest.',
      'Eines vorweg, für jede N5-Liste, auch diese: **Es gibt keine offizielle Liste.** Die Veranstalter haben Wortlisten für die alte vierstufige Prüfung veröffentlicht und damit bei der Reform 2010 aufgehört. Jede Liste seitdem ist eine Rekonstruktion. Meist ist von rund 800 Wörtern die Rede; nimm diese Zahl, und diese Seite, als gut begründete Schätzung, nicht als Lehrplan.',
    ],
    faq: [
      {
        q: 'Wie viele Wörter braucht man für JLPT N5?',
        a: 'Meist werden rund 800 genannt, diese Liste enthält {n}. Eine genaue Zahl gibt es nicht, weil die Veranstalter keine veröffentlichen.',
      },
      {
        q: 'Gibt es eine offizielle N5-Wortliste?',
        a: 'Nein. Für die alte vierstufige Prüfung gab es Wortlisten, mit der Reform 2010 wurden sie eingestellt. Jede Liste, auch diese, ist aus alten Prüfungen und Wörterbuchdaten rekonstruiert.',
      },
      {
        q: 'In welcher Reihenfolge steht die Liste?',
        a: 'In der Gojūon-Reihenfolge eines japanischen Wörterbuchs: nach der Lesung, nicht nach dem deutschen Alphabet. Lehnwörter in Katakana stehen bei ihrer Hiragana-Lesung, アパート also unter あ.',
      },
      {
        q: 'Muss ich auch die Kanji lernen?',
        a: 'N5 erwartet etwa 100 Kanji, viel weniger als die Wörter hier. Viele N5-Wörter schreibt man im Alltag in Kana, also lerne zuerst die Lesung; die Kanji-Spalte hilft, wenn dir das Wort ausgeschrieben begegnet.',
      },
      {
        q: 'Was ist der Unterschied zwischen N5 und N4?',
        a: 'N5 ist die erste der fünf Stufen. N4 verdoppelt den erwarteten Wortschatz ungefähr und bringt die passenden Kanji dazu, der Sprung ist also vor allem eine Frage der Menge.',
      },
    ],
    aside: {
      title: 'Behalten ist die schwierigere Hälfte',
      body: 'Eine Liste ist zum Nachschlagen da, nicht zum Lernen: einmal durchlesen bleibt selten hängen. Yumo zeigt dir alle paar Stunden eines dieser Wörter auf dem Sperrbildschirm, so begegnest du ihnen nebenbei statt in einer Lerneinheit. Alle {n} N5-Wörter sind kostenlos dabei, offline, ohne Konto.',
      cta: 'So funktioniert Yumo',
    },
  },
  es: {
    title: 'Vocabulario JLPT N5: lista de las {n} palabras',
    description:
      'La lista completa de vocabulario del JLPT N5: {n} palabras con kanji, kana y significado en español, en orden de diccionario. Gratis y sin registro.',
    h1: 'Lista de vocabulario JLPT N5',
    intro: [
      'Cada palabra de esta página forma parte del vocabulario que se espera en el **JLPT N5**, el nivel inicial del examen oficial de japonés: {n} entradas, cada una con su kanji, su lectura en kana y su significado en español. Está ordenada como un diccionario japonés, por lectura, para que encuentres una palabra por cómo suena.',
      'Algo que conviene saber antes de usar cualquier lista N5, esta incluida: **no existe una lista oficial.** Los organizadores publicaban listas para el antiguo examen de cuatro niveles y dejaron de hacerlo con la reforma de 2010. Todas las listas desde entonces son reconstrucciones. La cifra que suele citarse es de unas 800 palabras; tómala, igual que esta página, como una estimación fundada y no como un temario.',
    ],
    faq: [
      {
        q: '¿Cuántas palabras se necesitan para el JLPT N5?',
        a: 'Se suelen citar unas 800, y esta lista tiene {n}. No hay una cifra exacta, porque los organizadores no la publican.',
      },
      {
        q: '¿Hay una lista oficial de vocabulario N5?',
        a: 'No. Había listas para el antiguo examen de cuatro niveles, pero se abandonaron con la reforma de 2010. Todas las listas, también esta, se reconstruyen a partir de exámenes anteriores y datos de diccionario.',
      },
      {
        q: '¿En qué orden está la lista?',
        a: 'En orden gojūon, el de los diccionarios japoneses: por lectura, no por el alfabeto español. Las palabras en katakana van con su lectura en hiragana, así que アパート está en あ.',
      },
      {
        q: '¿Tengo que aprender también los kanji?',
        a: 'El N5 pide unos 100 kanji, muchos menos que las palabras de esta lista. Muchas palabras N5 se escriben en kana en la práctica, así que aprende primero la lectura; la columna de kanji sirve para cuando veas la palabra escrita.',
      },
      {
        q: '¿Qué diferencia hay entre N5 y N4?',
        a: 'El N5 es el primero de los cinco niveles. El N4 duplica más o menos el vocabulario y añade sus kanji, así que el salto es sobre todo de cantidad.',
      },
    ],
    aside: {
      title: 'Memorizarlas es la otra mitad',
      body: 'Una lista sirve para consultar, no para aprender: leerla de un tirón no deja mucho. Yumo pone una de estas palabras en tu pantalla de bloqueo cada pocas horas, para que te las cruces en los huecos del día y no en una sesión de estudio. Las {n} palabras N5 son gratis, sin conexión y sin cuenta.',
      cta: 'Ver cómo funciona Yumo',
    },
  },
  ko: {
    title: 'JLPT N5 단어 목록 — 전체 {n}개',
    description:
      'JLPT N5 단어 {n}개 전체 목록. 한자, 가나, 한국어 뜻을 일본어 사전 순서로 정리했어요. 무료, 가입 없이 바로 볼 수 있어요.',
    h1: 'JLPT N5 단어 목록',
    intro: [
      '이 페이지의 모든 단어는 일본어능력시험의 첫 단계인 **JLPT N5**에서 알아야 하는 어휘예요. 모두 {n}개이고, 단어마다 한자, 가나 읽기, 한국어 뜻이 있어요. 일본어 사전처럼 읽는 순서로 정리해서, 소리만 알아도 단어를 찾을 수 있어요.',
      'N5 목록을 쓰기 전에 알아 둘 점이 있어요. **공식 단어 목록은 없어요.** 주최 측은 예전 4단계 시험 때는 단어 목록을 공개했지만, 2010년 개편 이후로는 공개하지 않아요. 지금 볼 수 있는 목록은 모두 다시 만든 것이에요. 흔히 약 800단어라고 하는데, 이 숫자도 이 페이지도 정확한 출제 범위가 아니라 믿을 만한 추정으로 봐 주세요.',
    ],
    faq: [
      {
        q: 'JLPT N5에는 단어가 몇 개 필요한가요?',
        a: '보통 약 800개라고 하고, 이 목록에는 {n}개가 있어요. 주최 측이 숫자를 공개하지 않아서 정확한 개수는 없어요.',
      },
      {
        q: 'N5 공식 단어 목록이 있나요?',
        a: '없어요. 예전 4단계 시험에는 단어 목록이 있었지만 2010년 개편 때 없어졌어요. 이 목록을 포함해 모든 목록은 기출 문제와 사전 데이터로 다시 만든 거예요.',
      },
      {
        q: '목록은 어떤 순서인가요?',
        a: '일본어 사전이 쓰는 오십음도 순서예요. 가타카나로 쓰는 외래어도 히라가나 읽기에 맞춰 넣어서, アパート는 あ 행에 있어요.',
      },
      {
        q: '읽기뿐 아니라 한자도 외워야 하나요?',
        a: 'N5에서 필요한 한자는 약 100자로, 여기 있는 단어 수보다 훨씬 적어요. N5 단어는 실제로 가나로 쓰는 경우가 많으니 읽기부터 익히고, 한자 열은 단어를 한자로 만났을 때 참고하세요.',
      },
      {
        q: 'N5와 N4는 무엇이 다른가요?',
        a: 'N5는 다섯 단계 중 첫 단계예요. N4는 필요한 단어가 약 두 배로 늘고 한자도 그만큼 늘어나서, 난이도보다는 양의 차이가 커요.',
      },
    ],
    aside: {
      title: '외우는 게 진짜 어려운 절반이에요',
      body: '목록은 찾아보는 자료일 뿐 공부법은 아니에요. 처음부터 끝까지 읽기만 해서는 잘 남지 않죠. Yumo는 몇 시간마다 이 단어 중 하나를 잠금 화면에 띄워 줘서, 공부 시간을 따로 내지 않아도 하루 틈틈이 만나게 해요. N5 단어 {n}개는 모두 무료이고, 오프라인으로, 계정 없이 쓸 수 있어요.',
      cta: 'Yumo 알아보기',
    },
  },
  vi: {
    title: 'Từ vựng JLPT N5: danh sách đủ {n} từ',
    description:
      'Danh sách đầy đủ từ vựng JLPT N5: {n} từ kèm kanji, kana và nghĩa tiếng Việt, xếp theo thứ tự từ điển. Miễn phí, không cần đăng ký.',
    h1: 'Danh sách từ vựng JLPT N5',
    intro: [
      'Mọi từ trên trang này đều là từ vựng bạn cần biết ở **JLPT N5**, cấp độ đầu tiên của Kỳ thi Năng lực Nhật ngữ: {n} từ, mỗi từ có kanji, cách đọc bằng kana và nghĩa tiếng Việt. Danh sách xếp theo thứ tự của từ điển tiếng Nhật, tức là theo cách đọc, để bạn tìm được từ chỉ cần biết nó phát âm thế nào.',
      'Một điều nên biết trước khi dùng bất kỳ danh sách N5 nào, kể cả danh sách này: **không có danh sách chính thức.** Ban tổ chức từng công bố danh sách từ cho kỳ thi cũ bốn cấp độ, rồi ngừng khi kỳ thi được cải cách năm 2010. Mọi danh sách từ đó đến nay đều được dựng lại. Con số thường được nhắc là khoảng 800 từ; hãy xem con số ấy, và trang này, là một ước lượng đáng tin chứ không phải đề cương thi.',
    ],
    faq: [
      {
        q: 'Thi JLPT N5 cần biết bao nhiêu từ?',
        a: 'Con số thường được nhắc là khoảng 800 từ, danh sách này có {n} từ. Không có con số chính xác vì ban tổ chức không công bố.',
      },
      {
        q: 'Có danh sách từ vựng N5 chính thức không?',
        a: 'Không. Kỳ thi cũ bốn cấp độ từng có danh sách từ, nhưng đã bị bỏ khi cải cách năm 2010. Mọi danh sách, kể cả danh sách này, đều được dựng lại từ đề thi cũ và dữ liệu từ điển.',
      },
      {
        q: 'Danh sách được xếp theo thứ tự nào?',
        a: 'Theo thứ tự gojūon của từ điển tiếng Nhật, tức là theo cách đọc. Từ mượn viết bằng katakana được xếp theo cách đọc hiragana, nên アパート nằm ở hàng あ.',
      },
      {
        q: 'Có cần học cả kanji không?',
        a: 'N5 yêu cầu khoảng 100 kanji, ít hơn nhiều so với số từ ở đây. Nhiều từ N5 thực tế được viết bằng kana, nên hãy học cách đọc trước; cột kanji dùng khi bạn gặp từ đó viết bằng chữ Hán.',
      },
      {
        q: 'N5 và N4 khác nhau thế nào?',
        a: 'N5 là cấp đầu tiên trong năm cấp. N4 gần như gấp đôi lượng từ vựng và thêm kanji tương ứng, nên khác biệt chủ yếu nằm ở khối lượng.',
      },
    ],
    aside: {
      title: 'Nhớ được mới là phần khó',
      body: 'Danh sách là để tra cứu, không phải phương pháp học: đọc một lượt từ đầu đến cuối thường không đọng lại được bao nhiêu. Yumo đưa một trong những từ này lên màn hình khóa của bạn sau mỗi vài giờ, để bạn gặp chúng trong những khoảng trống của ngày thay vì trong giờ học. Toàn bộ {n} từ N5 đều miễn phí, dùng ngoại tuyến, không cần tài khoản.',
      cta: 'Xem Yumo hoạt động thế nào',
    },
  },
};

// ——— N4 to N1: English previews ————————————————————————————————————————————

export interface PreviewCopy {
  title: string;
  description: string;
  intro: string;
  faq: Faq;
}

// Placeholders: {total} words in the level, {shown} on the page, {price} of Pro.
// The cumulative figures are the ones usually quoted for the current exam; like
// the N5 figure, none of them is official.
const SHARED_FAQ_TAIL = (level: string): Faq => [
  {
    q: `Is there an official JLPT ${level} vocabulary list?`,
    a: 'No. The organisers stopped publishing word lists when the test was revised in 2010. Every list, including the one in Yumo, is reconstructed from past papers and dictionary data.',
  },
  {
    q: `Where is the complete ${level} list?`,
    a: `In the Yumo app. The N5 level is free; a one-time purchase of Yumo Pro for {price} unlocks every word from N4 to N1, all {total} ${level} words included, and shows them on your Lock Screen one at a time.`,
  },
];

export const PREVIEW_COPY: Record<Exclude<Level, 'n5'>, PreviewCopy> = {
  n4: {
    title: 'JLPT N4 vocabulary list: {total} words, free sample',
    description:
      '{shown} of the {total} JLPT N4 words with kanji, kana and English meanings, a dozen from every kana row. The complete N4 list is in the Yumo app.',
    intro:
      '**JLPT N4** is the second of the five levels, the one that finishes the basics. It is usually described as about 1,500 words and 300 kanji in total, N5 included, and Yumo’s N4 set adds {total} words on top of the N5 list. Below are {shown} of them, a dozen from each kana row, so you can see what the level looks like.',
    faq: [
      {
        q: 'How many words do you need for JLPT N4?',
        a: 'About 1,500 in total is the figure usually quoted, counting the N5 words. Yumo’s N4 set holds {total} words beyond N5.',
      },
      ...SHARED_FAQ_TAIL('N4'),
    ],
  },
  n3: {
    title: 'JLPT N3 vocabulary list: {total} words, free sample',
    description:
      '{shown} of the {total} JLPT N3 words with kanji, kana and English meanings, a dozen from every kana row. The complete N3 list is in the Yumo app.',
    intro:
      '**JLPT N3** is the middle level, the bridge from beginner to intermediate Japanese. It is usually described as about 3,750 words and 650 kanji in total, and it is where the vocabulary grows fastest: Yumo’s N3 set holds {total} words. Below are {shown} of them, a dozen from each kana row.',
    faq: [
      {
        q: 'How many words do you need for JLPT N3?',
        a: 'About 3,750 in total is the figure usually quoted, counting N5 and N4. Yumo’s N3 set holds {total} words beyond N4.',
      },
      ...SHARED_FAQ_TAIL('N3'),
    ],
  },
  n2: {
    title: 'JLPT N2 vocabulary list: {total} words, free sample',
    description:
      '{shown} of the {total} JLPT N2 words with kanji, kana and English meanings, a dozen from every kana row. The complete N2 list is in the Yumo app.',
    intro:
      '**JLPT N2** is upper-intermediate, the level many employers and universities in Japan ask for. It is usually described as about 6,000 words and 1,000 kanji in total; Yumo’s N2 set adds {total} words to the levels below it. Below are {shown} of them, a dozen from each kana row.',
    faq: [
      {
        q: 'How many words do you need for JLPT N2?',
        a: 'About 6,000 in total is the figure usually quoted, counting every level below. Yumo’s N2 set holds {total} words beyond N3.',
      },
      ...SHARED_FAQ_TAIL('N2'),
    ],
  },
  n1: {
    title: 'JLPT N1 vocabulary list: {total} words, free sample',
    description:
      '{shown} of the {total} JLPT N1 words with kanji, kana and English meanings, a dozen from every kana row. The complete N1 list is in the Yumo app.',
    intro:
      '**JLPT N1** is the highest level: newspapers, lectures and abstract writing. It is usually described as about 10,000 words and 2,000 kanji in total, and Yumo’s N1 set, its largest, holds {total} words. Below are {shown} of them, a dozen from each kana row.',
    faq: [
      {
        q: 'How many words do you need for JLPT N1?',
        a: 'About 10,000 in total is the figure usually quoted, counting every level below. Yumo’s N1 set holds {total} words beyond N2.',
      },
      ...SHARED_FAQ_TAIL('N1'),
    ],
  },
};

/** The box under a preview list. {shown} {total} {level} {price} */
export const PREVIEW_UI = {
  title: 'That was {shown} of {total} words',
  body: 'The complete {level} list is in Yumo. Yumo Pro unlocks every word from N4 to N1 for a one-time {price}, and puts them on your Lock Screen one at a time, offline, with no account.',
  store: 'Get Yumo on the App Store',
  how: 'See how Yumo works',
};

// ——— The /jlpt hub ——————————————————————————————————————————————————————————

/** One line per level on the hub, in the order of the exam. */
export const LEVEL_BLURB: Record<Level, string> = {
  n5: 'The entry level: greetings, numbers, everyday nouns and verbs. The complete list, free.',
  n4: 'Finishes the basics: everyday conversation and simple reading.',
  n3: 'The bridge to intermediate, and the level where vocabulary grows fastest.',
  n2: 'Upper-intermediate: the level many employers in Japan ask for.',
  n1: 'The top of the exam: newspapers, lectures and abstract writing.',
};

export const HUB_COPY = {
  title: 'JLPT vocabulary lists, N5 to N1',
  description:
    'JLPT vocabulary by level: the complete N5 list and samples of N4, N3, N2 and N1, with kanji, kana and English meanings. Free, no sign-up.',
  h1: 'JLPT vocabulary lists',
  intro:
    'The **Japanese-Language Proficiency Test** has five levels, from N5, the easiest, to N1. Each page below lists the vocabulary of one level, with its kanji, its reading in kana and an English meaning, in the order a Japanese dictionary uses. N5 is here in full; for N4 to N1 you will find a sample of every level, and the complete lists in the Yumo app.',
  full: 'Complete list',
  sample: 'Sample',
  open: 'Open the {level} list',
  faq: [
    {
      q: 'What are the JLPT levels?',
      a: 'Five levels, N5 to N1. N5 and N4 cover basic Japanese, N3 sits in the middle, and N2 and N1 test the Japanese used at work, at university and in the news. You choose the level you sit; there is no need to pass them in order.',
    },
    {
      q: 'How many words does each JLPT level need?',
      a: 'The figures usually quoted, counting every level below, are about 800 words for N5, 1,500 for N4, 3,750 for N3, 6,000 for N2 and 10,000 for N1. None of them is official.',
    },
    {
      q: 'Which level should I start with?',
      a: 'N5, unless you can already read hiragana and katakana and hold a simple conversation. Its {n5} words are the base every other level builds on.',
    },
    {
      q: 'When is the JLPT held?',
      a: 'Twice a year, on the first Sunday of July and the first Sunday of December, though some cities outside Japan hold only one of the two sessions.',
    },
  ] satisfies Faq,
};
