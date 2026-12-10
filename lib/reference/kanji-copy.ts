// Copy for the /jlpt/n5-kanji reference page, in every locale. {n} is the
// number of kanji on the page.
import type { Locale } from '../i18n/locales';
import type { KanjiGroup } from '../jlpt/n5-kanji';

interface Qa {
  q: string;
  a: string;
}

export interface KanjiCopy {
  eyebrow: string;
  title: string;
  description: string;
  h1: string;
  intro: string[];
  groups: Record<KanjiGroup, string>;
  cols: { on: string; kun: string; strokes: string; example: string };
  faqTitle: string;
  faq: Qa[];
  vocab: string;
  app: { title: string; body: string; cta: string };
  credit: string;
}

export const KANJI_COPY: Record<Locale, KanjiCopy> = {
  en: {
    eyebrow: 'Reference',
    title: 'JLPT N5 kanji list: all {n} kanji with readings',
    description:
      'The JLPT N5 kanji list: all {n} kanji with their on and kun readings, meanings, stroke counts and an example word for each. Free, nothing to download.',
    h1: 'JLPT N5 kanji list',
    intro: [
      'The JLPT N5 kanji are the **{n} kanji** a beginner meets first: numbers, days of the week, people, directions and everyday verbs. Each one below has its readings, its meaning, its stroke count and an N5 word that uses it.',
      'Most kanji have two kinds of reading. The **on reading** (音読み), in katakana, comes from Chinese and is used mostly in compound words. The **kun reading** (訓読み), in hiragana, is the native Japanese one, often used when the kanji stands alone.',
    ],
    groups: {
      numbers: 'Numbers and money',
      time: 'Time and days',
      people: 'People',
      places: 'Places and directions',
      actions: 'Everyday actions',
      describing: 'Describing things',
    },
    cols: { on: 'On', kun: 'Kun', strokes: '{n} strokes', example: 'Example' },
    faqTitle: 'Questions about the N5 kanji',
    faq: [
      {
        q: 'How many kanji are in JLPT N5?',
        a: 'About 80. The JLPT has not published an official kanji list since 2010, so study lists differ slightly; this page uses the common list of {n} kanji.',
      },
      {
        q: 'What is the difference between on and kun readings?',
        a: 'On readings come from Chinese and are mostly used in compounds, like ニチ in 日本 (nihon). Kun readings are native Japanese and often used for the kanji on its own, like ひ in 日 (hi, day).',
      },
      {
        q: 'Do I need to know how to write the N5 kanji?',
        a: 'The JLPT only tests reading, not handwriting. Writing them still helps you remember them, and stroke order makes them easier to recognise.',
      },
      {
        q: 'Should I learn kanji before vocabulary?',
        a: 'Learn them together. A kanji is easier to remember through a word you use, such as 日本 for 日 or 学生 for 学.',
      },
    ],
    vocab: 'The full JLPT N5 vocabulary list',
    app: {
      title: 'Learn them on your Lock Screen',
      body: 'Yumo puts a new N5 word on your iPhone Lock Screen every few hours, with its kanji, reading and meaning. The N5 level is free.',
      cta: 'See Yumo',
    },
    credit: 'Kanji readings and meanings derive from KANJIDIC2 (EDRDG), used under CC BY-SA 4.0.',
  },
  fr: {
    eyebrow: 'Référence',
    title: 'Liste des kanji du JLPT N5 : les {n} kanji et lectures',
    description:
      'La liste des kanji du JLPT N5 : les {n} kanji avec leurs lectures on et kun, leur sens, leur nombre de traits et un mot d’exemple. Gratuit, rien à télécharger.',
    h1: 'Liste des kanji du JLPT N5',
    intro: [
      'Les kanji du JLPT N5 sont les **{n} kanji** qu’un débutant rencontre en premier : les nombres, les jours de la semaine, les personnes, les directions et les verbes du quotidien. Chacun a ici ses lectures, son sens, son nombre de traits et un mot N5 qui l’utilise.',
      'La plupart des kanji ont deux sortes de lectures. La **lecture on** (音読み), en katakana, vient du chinois et sert surtout dans les mots composés. La **lecture kun** (訓読み), en hiragana, est la lecture japonaise, souvent utilisée quand le kanji est seul.',
    ],
    groups: {
      numbers: 'Nombres et argent',
      time: 'Le temps et les jours',
      people: 'Les personnes',
      places: 'Lieux et directions',
      actions: 'Actions du quotidien',
      describing: 'Pour décrire',
    },
    cols: { on: 'On', kun: 'Kun', strokes: '{n} traits', example: 'Exemple' },
    faqTitle: 'Questions sur les kanji du N5',
    faq: [
      {
        q: 'Combien de kanji compte le JLPT N5 ?',
        a: 'Environ 80. Le JLPT ne publie plus de liste officielle de kanji depuis 2010, donc les listes varient un peu ; cette page reprend la liste courante de {n} kanji.',
      },
      {
        q: 'Quelle différence entre lecture on et lecture kun ?',
        a: 'Les lectures on viennent du chinois et servent surtout dans les composés, comme ニチ dans 日本 (nihon). Les lectures kun sont japonaises et souvent utilisées pour le kanji seul, comme ひ dans 日 (hi, jour).',
      },
      {
        q: 'Faut-il savoir écrire les kanji du N5 ?',
        a: 'Le JLPT ne teste que la lecture, pas l’écriture. Les écrire aide quand même à les retenir, et l’ordre des traits les rend plus faciles à reconnaître.',
      },
      {
        q: 'Faut-il apprendre les kanji avant le vocabulaire ?',
        a: 'Apprenez-les ensemble. Un kanji se retient mieux à travers un mot qu’on utilise, comme 日本 pour 日 ou 学生 pour 学.',
      },
    ],
    vocab: 'La liste complète du vocabulaire JLPT N5',
    app: {
      title: 'Apprenez-les sur votre écran verrouillé',
      body: 'Yumo affiche un nouveau mot N5 sur l’écran verrouillé de votre iPhone toutes les quelques heures, avec son kanji, sa lecture et son sens. Le niveau N5 est gratuit.',
      cta: 'Découvrir Yumo',
    },
    credit: 'Les lectures et les sens des kanji proviennent de KANJIDIC2 (EDRDG), utilisé sous licence CC BY-SA 4.0.',
  },
  de: {
    eyebrow: 'Nachschlagen',
    title: 'JLPT-N5-Kanji-Liste: alle {n} Kanji mit Lesungen',
    description:
      'Die JLPT-N5-Kanji-Liste: alle {n} Kanji mit On- und Kun-Lesungen, Bedeutungen, Strichzahl und einem Beispielwort. Kostenlos, ohne Download.',
    h1: 'JLPT-N5-Kanji-Liste',
    intro: [
      'Die JLPT-N5-Kanji sind die **{n} Kanji**, denen Anfänger zuerst begegnen: Zahlen, Wochentage, Personen, Himmelsrichtungen und Alltagsverben. Jedes hat hier seine Lesungen, seine Bedeutung, seine Strichzahl und ein N5-Wort, in dem es vorkommt.',
      'Die meisten Kanji haben zwei Arten von Lesungen. Die **On-Lesung** (音読み), in Katakana, stammt aus dem Chinesischen und steht meist in zusammengesetzten Wörtern. Die **Kun-Lesung** (訓読み), in Hiragana, ist die japanische Lesung, oft für das Kanji allein.',
    ],
    groups: {
      numbers: 'Zahlen und Geld',
      time: 'Zeit und Tage',
      people: 'Menschen',
      places: 'Orte und Richtungen',
      actions: 'Alltägliche Handlungen',
      describing: 'Beschreiben',
    },
    cols: { on: 'On', kun: 'Kun', strokes: '{n} Striche', example: 'Beispiel' },
    faqTitle: 'Fragen zu den N5-Kanji',
    faq: [
      {
        q: 'Wie viele Kanji gehören zu JLPT N5?',
        a: 'Etwa 80. Der JLPT veröffentlicht seit 2010 keine offizielle Kanji-Liste mehr, daher weichen Lernlisten leicht ab; diese Seite nutzt die gängige Liste mit {n} Kanji.',
      },
      {
        q: 'Was ist der Unterschied zwischen On- und Kun-Lesung?',
        a: 'On-Lesungen stammen aus dem Chinesischen und stehen meist in Komposita, wie ニチ in 日本 (nihon). Kun-Lesungen sind japanisch und gelten oft für das Kanji allein, wie ひ in 日 (hi, Tag).',
      },
      {
        q: 'Muss ich die N5-Kanji schreiben können?',
        a: 'Der JLPT prüft nur das Lesen, nicht das Schreiben. Schreiben hilft trotzdem beim Merken, und die Strichfolge macht sie leichter erkennbar.',
      },
      {
        q: 'Soll ich Kanji vor Vokabeln lernen?',
        a: 'Lerne beides zusammen. Ein Kanji merkt man sich besser über ein Wort, das man benutzt, etwa 日本 für 日 oder 学生 für 学.',
      },
    ],
    vocab: 'Die vollständige JLPT-N5-Vokabelliste',
    app: {
      title: 'Lerne sie auf deinem Sperrbildschirm',
      body: 'Yumo zeigt alle paar Stunden ein neues N5-Wort auf dem Sperrbildschirm deines iPhones, mit Kanji, Lesung und Bedeutung. Die Stufe N5 ist kostenlos.',
      cta: 'Yumo ansehen',
    },
    credit: 'Lesungen und Bedeutungen der Kanji stammen aus KANJIDIC2 (EDRDG), verwendet unter CC BY-SA 4.0.',
  },
  es: {
    eyebrow: 'Referencia',
    title: 'Lista de kanji del JLPT N5: los {n} kanji y lecturas',
    description:
      'La lista de kanji del JLPT N5: los {n} kanji con sus lecturas on y kun, significados, número de trazos y una palabra de ejemplo. Gratis, sin descargas.',
    h1: 'Lista de kanji del JLPT N5',
    intro: [
      'Los kanji del JLPT N5 son los **{n} kanji** que un principiante encuentra primero: números, días de la semana, personas, direcciones y verbos cotidianos. Cada uno tiene aquí sus lecturas, su significado, su número de trazos y una palabra N5 que lo usa.',
      'La mayoría de los kanji tienen dos tipos de lectura. La **lectura on** (音読み), en katakana, viene del chino y se usa sobre todo en palabras compuestas. La **lectura kun** (訓読み), en hiragana, es la japonesa, a menudo usada cuando el kanji va solo.',
    ],
    groups: {
      numbers: 'Números y dinero',
      time: 'El tiempo y los días',
      people: 'Personas',
      places: 'Lugares y direcciones',
      actions: 'Acciones cotidianas',
      describing: 'Para describir',
    },
    cols: { on: 'On', kun: 'Kun', strokes: '{n} trazos', example: 'Ejemplo' },
    faqTitle: 'Preguntas sobre los kanji del N5',
    faq: [
      {
        q: '¿Cuántos kanji tiene el JLPT N5?',
        a: 'Unos 80. El JLPT no publica una lista oficial de kanji desde 2010, así que las listas varían un poco; esta página usa la lista habitual de {n} kanji.',
      },
      {
        q: '¿Qué diferencia hay entre lectura on y kun?',
        a: 'Las lecturas on vienen del chino y se usan sobre todo en compuestos, como ニチ en 日本 (nihon). Las lecturas kun son japonesas y suelen usarse para el kanji solo, como ひ en 日 (hi, día).',
      },
      {
        q: '¿Tengo que saber escribir los kanji del N5?',
        a: 'El JLPT solo evalúa la lectura, no la escritura. Aun así, escribirlos ayuda a recordarlos, y el orden de trazos los hace más fáciles de reconocer.',
      },
      {
        q: '¿Aprendo los kanji antes que el vocabulario?',
        a: 'Apréndelos juntos. Un kanji se recuerda mejor a través de una palabra que usas, como 日本 para 日 o 学生 para 学.',
      },
    ],
    vocab: 'La lista completa de vocabulario JLPT N5',
    app: {
      title: 'Apréndelos en tu pantalla de bloqueo',
      body: 'Yumo pone una palabra N5 nueva en la pantalla de bloqueo de tu iPhone cada pocas horas, con su kanji, su lectura y su significado. El nivel N5 es gratis.',
      cta: 'Ver Yumo',
    },
    credit: 'Las lecturas y los significados de los kanji proceden de KANJIDIC2 (EDRDG), usado bajo CC BY-SA 4.0.',
  },
  ko: {
    eyebrow: '자료',
    title: 'JLPT N5 한자 목록: {n}자 전부와 읽는 법',
    description:
      'JLPT N5 한자 목록: {n}자 전부를 음독·훈독, 뜻, 획수, 예시 단어와 함께 정리했어요. 무료이고 다운로드할 필요 없어요.',
    h1: 'JLPT N5 한자 목록',
    intro: [
      'JLPT N5 한자는 초보자가 가장 먼저 만나는 **{n}자**예요. 숫자, 요일, 사람, 방향, 일상 동사 등이에요. 아래에 한자마다 읽는 법, 뜻, 획수, 그 한자가 들어간 N5 단어를 정리했어요.',
      '대부분의 한자에는 두 가지 읽는 법이 있어요. **음독**(音読み)은 가타카나로 적고, 중국에서 온 읽기로 주로 한자어에 써요. **훈독**(訓読み)은 히라가나로 적고, 일본 고유의 읽기로 한자가 혼자 쓰일 때 자주 써요.',
    ],
    groups: {
      numbers: '숫자와 돈',
      time: '시간과 요일',
      people: '사람',
      places: '장소와 방향',
      actions: '일상 동작',
      describing: '묘사하기',
    },
    cols: { on: '음독', kun: '훈독', strokes: '{n}획', example: '예시' },
    faqTitle: 'N5 한자 자주 묻는 질문',
    faq: [
      {
        q: 'JLPT N5 한자는 몇 자인가요?',
        a: '약 80자예요. JLPT는 2010년 이후 공식 한자 목록을 발표하지 않아서 목록마다 조금씩 달라요. 이 페이지는 널리 쓰이는 {n}자 목록을 따라요.',
      },
      {
        q: '음독과 훈독은 무엇이 다른가요?',
        a: '음독은 중국에서 온 읽기로 주로 한자어에 써요. 日本(nihon)의 ニチ처럼요. 훈독은 일본 고유의 읽기로 한자가 혼자 쓰일 때 자주 써요. 日(hi, 날)의 ひ처럼요.',
      },
      {
        q: 'N5 한자를 쓸 줄 알아야 하나요?',
        a: 'JLPT는 읽기만 평가하고 쓰기는 평가하지 않아요. 그래도 직접 쓰면 기억에 잘 남고, 획순을 알면 알아보기도 쉬워져요.',
      },
      {
        q: '한자를 단어보다 먼저 배워야 하나요?',
        a: '함께 배우세요. 日는 日本, 学는 学生처럼 자주 쓰는 단어를 통해 외우면 더 잘 기억돼요.',
      },
    ],
    vocab: 'JLPT N5 전체 단어 목록',
    app: {
      title: '잠금 화면에서 익혀 보세요',
      body: 'Yumo는 몇 시간마다 iPhone 잠금 화면에 새로운 N5 단어를 한자, 읽기, 뜻과 함께 띄워 줘요. N5 레벨은 무료예요.',
      cta: 'Yumo 보기',
    },
    credit: '한자의 읽기와 뜻은 KANJIDIC2(EDRDG)를 바탕으로 하며 CC BY-SA 4.0에 따라 사용해요.',
  },
  vi: {
    eyebrow: 'Tài liệu',
    title: 'Danh sách kanji JLPT N5: đủ {n} chữ kèm cách đọc',
    description:
      'Danh sách kanji JLPT N5: đủ {n} chữ với âm on và âm kun, nghĩa, số nét và một từ ví dụ cho mỗi chữ. Miễn phí, không cần tải gì.',
    h1: 'Danh sách kanji JLPT N5',
    intro: [
      'Kanji JLPT N5 là **{n} chữ** người mới học gặp đầu tiên: số đếm, các ngày trong tuần, con người, phương hướng và động từ hằng ngày. Mỗi chữ dưới đây có cách đọc, nghĩa, số nét và một từ N5 dùng chữ đó.',
      'Phần lớn kanji có hai kiểu đọc. **Âm on** (音読み), viết bằng katakana, có gốc từ tiếng Hán và chủ yếu dùng trong từ ghép. **Âm kun** (訓読み), viết bằng hiragana, là cách đọc thuần Nhật, thường dùng khi kanji đứng một mình.',
    ],
    groups: {
      numbers: 'Số đếm và tiền',
      time: 'Thời gian và ngày',
      people: 'Con người',
      places: 'Nơi chốn và phương hướng',
      actions: 'Hành động hằng ngày',
      describing: 'Miêu tả',
    },
    cols: { on: 'On', kun: 'Kun', strokes: '{n} nét', example: 'Ví dụ' },
    faqTitle: 'Câu hỏi về kanji N5',
    faq: [
      {
        q: 'JLPT N5 có bao nhiêu kanji?',
        a: 'Khoảng 80 chữ. Từ năm 2010 JLPT không còn công bố danh sách kanji chính thức nên các danh sách hơi khác nhau; trang này dùng danh sách phổ biến gồm {n} chữ.',
      },
      {
        q: 'Âm on và âm kun khác nhau thế nào?',
        a: 'Âm on có gốc Hán, chủ yếu dùng trong từ ghép, như ニチ trong 日本 (nihon). Âm kun là cách đọc thuần Nhật, thường dùng khi kanji đứng một mình, như ひ trong 日 (hi, ngày).',
      },
      {
        q: 'Có cần biết viết kanji N5 không?',
        a: 'JLPT chỉ kiểm tra đọc, không kiểm tra viết. Dù vậy, viết tay giúp nhớ lâu hơn, và thứ tự nét giúp nhận ra chữ dễ hơn.',
      },
      {
        q: 'Nên học kanji trước từ vựng không?',
        a: 'Hãy học cùng lúc. Một chữ kanji dễ nhớ hơn qua một từ bạn dùng, như 日本 cho 日 hay 学生 cho 学.',
      },
    ],
    vocab: 'Danh sách đầy đủ từ vựng JLPT N5',
    app: {
      title: 'Học trên màn hình khóa',
      body: 'Yumo đưa một từ N5 mới lên màn hình khóa iPhone sau mỗi vài giờ, kèm kanji, cách đọc và nghĩa. Cấp N5 miễn phí.',
      cta: 'Xem Yumo',
    },
    credit: 'Cách đọc và nghĩa của kanji lấy từ KANJIDIC2 (EDRDG), sử dụng theo giấy phép CC BY-SA 4.0.',
  },
};
