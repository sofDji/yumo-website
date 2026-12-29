// The /japanese-sentence-analyzer page: three sentences taken apart by hand, six
// particles, one verb in its pieces, and the texts around them. The Japanese lives
// once (SENTENCES, PARTICLES, VERB); each language only says what it means.
// The notes hold no Japanese: a word shown alone would need its reading and meaning.

import type { Locale } from '../i18n/locales';
import type { Pos } from './translator-ja';

export interface AnalyzedWord {
  ja: string;
  romaji: string;
  pos: Pos;
  /** A long verb form, cut where its meaning changes. */
  parts?: { ja: string; romaji: string }[];
}

export interface AnalyzedSentence {
  id: 'manga' | 'friends' | 'textbook';
  kana: string;
  /** The word open at first: the one that makes the sentence worth taking apart. */
  open: number;
  words: AnalyzedWord[];
}

export const SENTENCES: AnalyzedSentence[] = [
  {
    id: 'manga',
    kana: 'ねこがさかなをたべちゃった！',
    open: 4,
    words: [
      { ja: '猫', romaji: 'neko', pos: 'noun' },
      { ja: 'が', romaji: 'ga', pos: 'particle' },
      { ja: '魚', romaji: 'sakana', pos: 'noun' },
      { ja: 'を', romaji: 'o', pos: 'particle' },
      { ja: '食べちゃった', romaji: 'tabechatta', pos: 'verb', parts: [{ ja: '食べ', romaji: 'tabe' }, { ja: 'ちゃった', romaji: 'chatta' }] },
    ],
  },
  {
    id: 'friends',
    kana: 'もうかえらなきゃ。',
    open: 1,
    words: [
      { ja: 'もう', romaji: 'mou', pos: 'adverb' },
      { ja: '帰らなきゃ', romaji: 'kaeranakya', pos: 'verb', parts: [{ ja: '帰ら', romaji: 'kaera' }, { ja: 'なきゃ', romaji: 'nakya' }] },
    ],
  },
  {
    id: 'textbook',
    kana: 'ともだちにほんをもらった。',
    open: 1,
    words: [
      { ja: '友達', romaji: 'tomodachi', pos: 'noun' },
      { ja: 'に', romaji: 'ni', pos: 'particle' },
      { ja: '本', romaji: 'hon', pos: 'noun' },
      { ja: 'を', romaji: 'o', pos: 'particle' },
      { ja: 'もらった', romaji: 'moratta', pos: 'verb' },
    ],
  },
];

export const PARTICLES = [
  { ja: 'は', romaji: 'wa', example: '今日は暑い。', exampleRomaji: 'Kyou wa atsui.' },
  { ja: 'が', romaji: 'ga', example: '雨が降っている。', exampleRomaji: 'Ame ga futte iru.' },
  { ja: 'を', romaji: 'o', example: '水を飲む。', exampleRomaji: 'Mizu o nomu.' },
  { ja: 'に', romaji: 'ni', example: '東京に行く。', exampleRomaji: 'Toukyou ni iku.' },
  { ja: 'で', romaji: 'de', example: '駅で待つ。', exampleRomaji: 'Eki de matsu.' },
  { ja: 'の', romaji: 'no', example: '私の本', exampleRomaji: 'watashi no hon' },
];

export const VERB = {
  ja: '食べられなかった',
  romaji: 'taberarenakatta',
  parts: [
    { ja: '食べ', romaji: 'tabe' },
    { ja: 'られ', romaji: 'rare' },
    { ja: 'なかった', romaji: 'nakatta' },
  ],
};

interface SentenceCopy {
  /** Where one meets such a sentence: the button that opens it. */
  where: string;
  translation: string;
  /** One per word, in the order of SENTENCES: its meaning here, then what it does. */
  words: [meaning: string, note: string][];
  /** The meanings of the verb's pieces. */
  parts?: string[];
}

export interface AnalyzerCopy {
  title: string;
  description: string;
  h1: string;
  lede: string;
  linkLabel: string;
  placeholder: string;
  boxLabel: string;
  analyze: string;
  examples: string;
  sentences: Record<AnalyzedSentence['id'], SentenceCopy>;
  particlesTitle: string;
  particlesLede: string;
  /** One per particle: its role, then its example translated. */
  particles: [role: string, example: string][];
  verbTitle: string;
  verbLede: string;
  verbMeaning: string;
  verbParts: string[];
  againTitle: string;
  /** Someone who wants to write Japanese instead. */
  other: string;
  otherLink: string;
  faqTitle: string;
  /** {free}: translations a week. */
  faq: { q: string; a: string }[];
}

export const ANALYZER_COPY: Record<Locale, AnalyzerCopy> = {
  en: {
    title: 'Japanese Sentence Analyzer: Every Word Explained',
    description: 'Paste a Japanese sentence and see its translation, its reading in kana and romaji, and what every word, particle and verb ending does. First one free.',
    h1: 'Japanese Sentence Analyzer',
    lede: 'Paste a sentence in Japanese: you see its translation, its reading, and what every word does.',
    linkLabel: 'Japanese sentence analyzer',
    placeholder: 'Paste a Japanese sentence…',
    boxLabel: 'A Japanese sentence to analyze',
    analyze: 'Analyze',
    examples: 'Example sentences',
    sentences: {
      manga: {
        where: 'In a manga',
        translation: 'The cat ate the fish!',
        words: [
          ['cat', 'Japanese does not say “a” or “the”: the situation makes it clear.'],
          ['subject', 'Shows who does the action: the cat, and no one else.'],
          ['fish', 'The same word for the fish in the sea and the fish on your plate.'],
          ['object', 'Comes right after the thing the action is done to. It is written “wo” but read “o”.'],
          ['went and ate', 'The ending says it is done, and that it is a pity. A textbook would show you the longer form.'],
        ],
        parts: ['eat', 'done, oh no'],
      },
      friends: {
        where: 'Between friends',
        translation: 'I have to go home.',
        words: [
          ['already', 'Says the time has come: it is already time to leave.'],
          ['have to go home', 'A short form, very common in speech. No one is named: here, it is understood as “I”.'],
        ],
        parts: ['go home', 'have to'],
      },
      textbook: {
        where: 'In a textbook',
        translation: 'A friend gave me a book.',
        words: [
          ['friend', 'One friend, man or woman: the word does not change.'],
          ['from', 'It often means “to” or “at”. With “receive” it is the other way round: it shows who the book comes from.'],
          ['book', 'One book or several: the word stays the same.'],
          ['object', 'Comes right after the thing the action is done to. It is written “wo” but read “o”.'],
          ['received', 'Japanese says “I received a book from a friend”. English prefers “a friend gave me”.'],
        ],
      },
    },
    particlesTitle: 'The little words that hold a sentence together',
    particlesLede: 'A particle comes after a word and tells you its role. Knowing these six is enough to find your way in many sentences.',
    particles: [
      ['the topic, what you are talking about', 'It is hot today.'],
      ['the subject, who or what does it', 'It is raining.'],
      ['the object, what the action is done to', 'I drink water.'],
      ['where you are going, or at what time', 'I am going to Tokyo.'],
      ['where it happens, or with what', 'I wait at the station.'],
      ['whose it is, or what kind', 'my book'],
    ],
    verbTitle: 'Read a verb piece by piece',
    verbLede: 'This is where most people get lost: the dictionary says “eat”, and the sentence says something else. The analysis separates each piece.',
    verbMeaning: 'I could not eat',
    verbParts: ['eat', 'can', 'not, in the past'],
    againTitle: 'Your turn',
    other: 'Want to write in Japanese instead?',
    otherLink: 'Open the Translator',
    faqTitle: 'Questions',
    faq: [
      { q: 'Is it free?', a: 'Yes. Your first sentence needs no account. After that, a free sign-in with Apple or Google gives you {free} sentences a week, and they reset every Monday.' },
      { q: 'Can I paste a line from a manga, a game or a song?', a: 'Yes, if you have it as text. Yumo reads text, not images: type the line, or paste it. 300 characters at most, one or two sentences at a time.' },
      { q: 'What if my sentence has a mistake?', a: 'Yumo shows what it corrected and why, then explains the corrected sentence.' },
      { q: 'I cannot read kanji. Does it still work?', a: 'Yes. Every sentence and every word come with their reading in kana and in romaji.' },
      { q: 'How is this different from the Translator?', a: 'It is the same tool, used the other way round. Here you start from Japanese to understand it; with the Translator you start from English to say something in Japanese.' },
      { q: 'Can the analysis be wrong?', a: 'Yes, mostly with a sentence that is cut short or out of context. Paste the whole sentence for a better result.' },
    ],
  },
  fr: {
    title: 'Analyser une phrase japonaise : chaque mot expliqué',
    description: 'Colle une phrase japonaise et vois sa traduction, sa lecture en kana et romaji, et le rôle de chaque mot, particule et fin de verbe. Première phrase gratuite.',
    h1: 'Analyseur de phrases japonaises',
    lede: 'Colle une phrase en japonais : tu vois sa traduction, sa lecture, et ce que fait chaque mot.',
    linkLabel: 'Analyseur de phrases japonaises',
    placeholder: 'Colle une phrase japonaise…',
    boxLabel: 'Une phrase japonaise à analyser',
    analyze: 'Analyser',
    examples: 'Phrases d’exemple',
    sentences: {
      manga: {
        where: 'Dans un manga',
        translation: 'Le chat a mangé le poisson !',
        words: [
          ['chat', 'Le japonais ne dit pas « un » ou « le » : c’est la situation qui le montre.'],
          ['sujet', 'Montre qui fait l’action : c’est le chat, et pas quelqu’un d’autre.'],
          ['poisson', 'Le même mot pour le poisson dans la mer et dans l’assiette.'],
          ['objet', 'Se place juste après ce sur quoi porte l’action. Il s’écrit « wo » mais se lit « o ».'],
          ['a mangé, zut', 'La fin du verbe dit que c’est fait, et que c’est dommage. Dans un manuel, tu verrais la forme longue.'],
        ],
        parts: ['manger', 'c’est fait, zut'],
      },
      friends: {
        where: 'Entre amis',
        translation: 'Il faut que je rentre.',
        words: [
          ['déjà', 'Dit que l’heure est venue : c’est déjà le moment de partir.'],
          ['il faut rentrer', 'Forme courte, très courante à l’oral. Personne n’est nommé : ici, on comprend « je ».'],
        ],
        parts: ['rentrer', 'il faut'],
      },
      textbook: {
        where: 'Dans un manuel',
        translation: 'Un ami m’a donné un livre.',
        words: [
          ['ami', 'Un ami ou une amie : le mot ne change pas.'],
          ['de la part de', 'Souvent, il veut dire « à » ou « vers ». Avec « recevoir », c’est l’inverse : il montre de qui vient le livre.'],
          ['livre', 'Un livre ou plusieurs : le mot reste le même.'],
          ['objet', 'Se place juste après ce sur quoi porte l’action. Il s’écrit « wo » mais se lit « o ».'],
          ['ai reçu', 'Le japonais dit « j’ai reçu un livre d’un ami ». Le français préfère « un ami m’a donné ».'],
        ],
      },
    },
    particlesTitle: 'Les petits mots qui tiennent la phrase',
    particlesLede: 'Une particule se place après un mot et dit son rôle. En reconnaître six suffit pour s’y retrouver dans beaucoup de phrases.',
    particles: [
      ['le thème, ce dont on parle', 'Aujourd’hui, il fait chaud.'],
      ['le sujet, qui fait l’action', 'Il pleut.'],
      ['l’objet, ce sur quoi porte l’action', 'Je bois de l’eau.'],
      ['où l’on va, ou à quelle heure', 'Je vais à Tokyo.'],
      ['où cela se passe, ou avec quoi', 'J’attends à la gare.'],
      ['à qui, ou de quoi', 'mon livre'],
    ],
    verbTitle: 'Un verbe se lit par morceaux',
    verbLede: 'C’est souvent là qu’on se perd : le dictionnaire donne « manger », et la phrase dit autre chose. L’analyse sépare chaque morceau.',
    verbMeaning: 'je n’ai pas pu manger',
    verbParts: ['manger', 'pouvoir', 'ne pas, au passé'],
    againTitle: 'À ton tour',
    other: 'Tu veux plutôt écrire en japonais ?',
    otherLink: 'Ouvre le Traducteur',
    faqTitle: 'Questions',
    faq: [
      { q: 'Est-ce gratuit ?', a: 'Oui. La première phrase se fait sans compte. Ensuite, une connexion gratuite avec Apple ou Google donne {free} phrases par semaine, remises à zéro chaque lundi.' },
      { q: 'Puis-je coller un passage de manga, de jeu ou de chanson ?', a: 'Oui, si tu as le texte. Yumo lit du texte, pas des images : recopie la bulle, ou colle-la. 300 caractères au maximum, une ou deux phrases à la fois.' },
      { q: 'Et si ma phrase contient une faute ?', a: 'Yumo montre ce qu’il a corrigé et pourquoi, puis explique la phrase corrigée.' },
      { q: 'Je ne sais pas lire les kanji. Ça marche quand même ?', a: 'Oui. Chaque phrase et chaque mot sont donnés avec leur lecture en kana et en romaji.' },
      { q: 'Quelle différence avec le Traducteur ?', a: 'C’est le même outil, pris dans l’autre sens. Ici, tu pars du japonais pour le comprendre ; avec le Traducteur, tu pars du français pour dire quelque chose en japonais.' },
      { q: 'L’analyse peut-elle se tromper ?', a: 'Oui, surtout sur une phrase coupée ou sortie de son contexte. Colle la phrase entière pour un meilleur résultat.' },
    ],
  },
  de: {
    title: 'Japanische Sätze analysieren: jedes Wort erklärt',
    description: 'Füge einen japanischen Satz ein: Übersetzung, Lesung in Kana und Romaji und was jedes Wort, jede Partikel und jede Verbendung tut. Erster Satz kostenlos.',
    h1: 'Japanische Sätze analysieren',
    lede: 'Füge einen Satz auf Japanisch ein: Du siehst die Übersetzung, die Lesung und was jedes Wort tut.',
    linkLabel: 'Japanische Sätze analysieren',
    placeholder: 'Japanischen Satz einfügen…',
    boxLabel: 'Ein japanischer Satz zum Analysieren',
    analyze: 'Analysieren',
    examples: 'Beispielsätze',
    sentences: {
      manga: {
        where: 'Im Manga',
        translation: 'Die Katze hat den Fisch gefressen!',
        words: [
          ['Katze', 'Japanisch hat kein „ein“ oder „die“: Das ergibt sich aus der Situation.'],
          ['Subjekt', 'Zeigt, wer etwas tut: die Katze und niemand sonst.'],
          ['Fisch', 'Dasselbe Wort für den Fisch im Meer und den auf dem Teller.'],
          ['Objekt', 'Steht direkt nach dem, worauf sich die Handlung bezieht. Man schreibt „wo“, liest aber „o“.'],
          ['hat gefressen, oje', 'Die Endung sagt: Es ist passiert, und das ist schade. Im Lehrbuch stünde die längere Form.'],
        ],
        parts: ['essen, fressen', 'passiert, oje'],
      },
      friends: {
        where: 'Unter Freunden',
        translation: 'Ich muss nach Hause.',
        words: [
          ['schon', 'Sagt, dass es so weit ist: Es ist schon Zeit zu gehen.'],
          ['muss nach Hause', 'Eine Kurzform, die man beim Sprechen sehr oft hört. Niemand wird genannt: Hier ist „ich“ gemeint.'],
        ],
        parts: ['nach Hause gehen', 'müssen'],
      },
      textbook: {
        where: 'Im Lehrbuch',
        translation: 'Ein Freund hat mir ein Buch geschenkt.',
        words: [
          ['Freund', 'Ein Freund oder eine Freundin: Das Wort bleibt gleich.'],
          ['von', 'Oft heißt es „nach“ oder „zu“. Bei „bekommen“ ist es umgekehrt: Es zeigt, von wem das Buch kommt.'],
          ['Buch', 'Ein Buch oder mehrere: Das Wort bleibt gleich.'],
          ['Objekt', 'Steht direkt nach dem, worauf sich die Handlung bezieht. Man schreibt „wo“, liest aber „o“.'],
          ['habe bekommen', 'Japanisch sagt „ich habe von einem Freund ein Buch bekommen“. Im Deutschen klingt „hat mir geschenkt“ natürlicher.'],
        ],
      },
    },
    particlesTitle: 'Die kleinen Wörter, die den Satz zusammenhalten',
    particlesLede: 'Eine Partikel steht nach einem Wort und sagt, welche Rolle es hat. Mit diesen sechs findest du dich in vielen Sätzen zurecht.',
    particles: [
      ['das Thema, worüber man spricht', 'Heute ist es heiß.'],
      ['das Subjekt, wer oder was etwas tut', 'Es regnet.'],
      ['das Objekt, worauf sich die Handlung bezieht', 'Ich trinke Wasser.'],
      ['wohin man geht, oder um wie viel Uhr', 'Ich fahre nach Tokio.'],
      ['wo etwas passiert, oder womit', 'Ich warte am Bahnhof.'],
      ['wem etwas gehört, oder welcher Art es ist', 'mein Buch'],
    ],
    verbTitle: 'Ein Verb liest man Stück für Stück',
    verbLede: 'Hier verliert man oft den Faden: Im Wörterbuch steht „essen“, und im Satz steht etwas anderes. Die Analyse trennt jedes Stück.',
    verbMeaning: 'ich konnte nicht essen',
    verbParts: ['essen', 'können', 'nicht, Vergangenheit'],
    againTitle: 'Jetzt du',
    other: 'Möchtest du lieber auf Japanisch schreiben?',
    otherLink: 'Zum Übersetzer',
    faqTitle: 'Fragen',
    faq: [
      { q: 'Ist das kostenlos?', a: 'Ja. Der erste Satz geht ohne Konto. Danach bekommst du mit einer kostenlosen Anmeldung über Apple oder Google {free} Sätze pro Woche, jeden Montag neu.' },
      { q: 'Kann ich eine Stelle aus einem Manga, Spiel oder Lied einfügen?', a: 'Ja, wenn du sie als Text hast. Yumo liest Text, keine Bilder: Tippe die Stelle ab oder füge sie ein. Höchstens 300 Zeichen, ein oder zwei Sätze auf einmal.' },
      { q: 'Was ist, wenn mein Satz einen Fehler hat?', a: 'Yumo zeigt, was es korrigiert hat und warum, und erklärt dann den korrigierten Satz.' },
      { q: 'Ich kann keine Kanji lesen. Geht es trotzdem?', a: 'Ja. Jeder Satz und jedes Wort kommt mit der Lesung in Kana und Romaji.' },
      { q: 'Was ist der Unterschied zum Übersetzer?', a: 'Es ist dasselbe Werkzeug, nur andersherum. Hier gehst du vom Japanischen aus, um es zu verstehen; beim Übersetzer vom Deutschen, um etwas auf Japanisch zu sagen.' },
      { q: 'Kann die Analyse falsch sein?', a: 'Ja, vor allem bei einem abgeschnittenen Satz oder ohne Zusammenhang. Füge den ganzen Satz ein, dann wird das Ergebnis besser.' },
    ],
  },
  es: {
    title: 'Analizador de frases japonesas: cada palabra explicada',
    description: 'Pega una frase en japonés y mira su traducción, su lectura en kana y romaji y qué hace cada palabra, partícula y final de verbo. La primera es gratis.',
    h1: 'Analizador de frases japonesas',
    lede: 'Pega una frase en japonés: ves su traducción, su lectura y lo que hace cada palabra.',
    linkLabel: 'Analizador de frases japonesas',
    placeholder: 'Pega una frase en japonés…',
    boxLabel: 'Una frase en japonés para analizar',
    analyze: 'Analizar',
    examples: 'Frases de ejemplo',
    sentences: {
      manga: {
        where: 'En un manga',
        translation: '¡El gato se ha comido el pescado!',
        words: [
          ['gato', 'El japonés no dice «un» ni «el»: lo aclara la situación.'],
          ['sujeto', 'Muestra quién hace la acción: el gato, y nadie más.'],
          ['pescado', 'La misma palabra para el pez en el mar y el pescado en el plato.'],
          ['objeto', 'Va justo después de aquello que recibe la acción. Se escribe «wo», pero se lee «o».'],
          ['se ha comido, vaya', 'El final del verbo dice que ya está hecho y que es una pena. En un manual verías la forma larga.'],
        ],
        parts: ['comer', 'ya está, vaya'],
      },
      friends: {
        where: 'Entre amigos',
        translation: 'Tengo que irme a casa.',
        words: [
          ['ya', 'Dice que ha llegado la hora: ya es momento de irse.'],
          ['hay que volver', 'Una forma corta, muy común al hablar. No se nombra a nadie: aquí se entiende «yo».'],
        ],
        parts: ['volver a casa', 'hay que'],
      },
      textbook: {
        where: 'En un manual',
        translation: 'Un amigo me ha regalado un libro.',
        words: [
          ['amigo', 'Un amigo o una amiga: la palabra no cambia.'],
          ['de parte de', 'Muchas veces significa «a» o «hacia». Con «recibir» es al revés: muestra de quién viene el libro.'],
          ['libro', 'Un libro o varios: la palabra es la misma.'],
          ['objeto', 'Va justo después de aquello que recibe la acción. Se escribe «wo», pero se lee «o».'],
          ['he recibido', 'El japonés dice «he recibido un libro de un amigo». En español suena mejor «me ha regalado».'],
        ],
      },
    },
    particlesTitle: 'Las palabritas que sostienen la frase',
    particlesLede: 'Una partícula va detrás de una palabra y dice qué papel tiene. Con reconocer estas seis ya te orientas en muchas frases.',
    particles: [
      ['el tema, aquello de lo que se habla', 'Hoy hace calor.'],
      ['el sujeto, quién hace la acción', 'Está lloviendo.'],
      ['el objeto, lo que recibe la acción', 'Bebo agua.'],
      ['adónde vas, o a qué hora', 'Voy a Tokio.'],
      ['dónde ocurre, o con qué', 'Espero en la estación.'],
      ['de quién es, o de qué', 'mi libro'],
    ],
    verbTitle: 'Un verbo se lee por partes',
    verbLede: 'Aquí es donde solemos perdernos: el diccionario dice «comer» y la frase dice otra cosa. El análisis separa cada parte.',
    verbMeaning: 'no pude comer',
    verbParts: ['comer', 'poder', 'no, en pasado'],
    againTitle: 'Te toca',
    other: '¿Prefieres escribir en japonés?',
    otherLink: 'Abre el Traductor',
    faqTitle: 'Preguntas',
    faq: [
      { q: '¿Es gratis?', a: 'Sí. La primera frase no necesita cuenta. Después, al iniciar sesión gratis con Apple o Google tienes {free} frases a la semana, que se renuevan cada lunes.' },
      { q: '¿Puedo pegar una línea de un manga, un juego o una canción?', a: 'Sí, si la tienes como texto. Yumo lee texto, no imágenes: escribe la línea o pégala. 300 caracteres como máximo, una o dos frases a la vez.' },
      { q: '¿Y si mi frase tiene un error?', a: 'Yumo muestra qué ha corregido y por qué, y luego explica la frase corregida.' },
      { q: 'No sé leer kanji. ¿Funciona igual?', a: 'Sí. Cada frase y cada palabra vienen con su lectura en kana y en romaji.' },
      { q: '¿En qué se diferencia del Traductor?', a: 'Es la misma herramienta, en el otro sentido. Aquí partes del japonés para entenderlo; con el Traductor partes del español para decir algo en japonés.' },
      { q: '¿El análisis puede equivocarse?', a: 'Sí, sobre todo con una frase cortada o fuera de contexto. Pega la frase entera para obtener un mejor resultado.' },
    ],
  },
  ko: {
    title: '일본어 문장 분석기: 단어 하나하나 설명',
    description: '일본어 문장을 붙여 넣으면 번역, 가나와 로마자 읽기, 단어와 조사, 동사 어미가 하는 일을 알려 줘요. 첫 문장은 계정 없이 무료예요.',
    h1: '일본어 문장 분석기',
    lede: '일본어 문장을 붙여 넣으면 번역과 읽는 법, 단어 하나하나의 역할을 볼 수 있어요.',
    linkLabel: '일본어 문장 분석기',
    placeholder: '일본어 문장을 붙여 넣으세요…',
    boxLabel: '분석할 일본어 문장',
    analyze: '분석하기',
    examples: '예문',
    sentences: {
      manga: {
        where: '만화에서',
        translation: '고양이가 생선을 먹어 버렸어!',
        words: [
          ['고양이', '한 마리인지 여러 마리인지는 말하지 않아요. 상황을 보고 알아요.'],
          ['이/가', '누가 했는지 보여 줘요. 다른 누구도 아닌 고양이예요.'],
          ['생선', '바닷속 물고기도 접시 위의 생선도 같은 단어로 말해요.'],
          ['을/를', '동작의 대상 바로 뒤에 붙어요. ‘wo’로 적지만 ‘오’라고 읽어요.'],
          ['먹어 버렸다', '동사 끝부분이 이미 끝난 일이고 아쉽다는 뜻을 더해요. 교과서에는 더 긴 형태로 나와요.'],
        ],
        parts: ['먹다', '~해 버렸다'],
      },
      friends: {
        where: '친구 사이에서',
        translation: '이제 집에 가야 해.',
        words: [
          ['이제', '때가 되었다는 뜻이에요. 벌써 갈 시간이에요.'],
          ['돌아가야 해', '말할 때 아주 자주 쓰는 짧은 형태예요. 누구인지 말하지 않지만 여기서는 ‘나’예요.'],
        ],
        parts: ['돌아가다', '~해야 해'],
      },
      textbook: {
        where: '교과서에서',
        translation: '친구에게서 책을 받았다.',
        words: [
          ['친구', '남자든 여자든 같은 단어를 써요.'],
          ['에게서', '보통은 ‘~에’, ‘~에게’라는 뜻이에요. ‘받다’와 함께 쓰면 반대로 누구에게서 왔는지를 보여 줘요.'],
          ['책', '한 권이든 여러 권이든 단어는 같아요.'],
          ['을/를', '동작의 대상 바로 뒤에 붙어요. ‘wo’로 적지만 ‘오’라고 읽어요.'],
          ['받았다', '받은 사람은 말하지 않았어요. 여기서는 ‘나’라고 이해해요.'],
        ],
      },
    },
    particlesTitle: '문장을 이어 주는 작은 말',
    particlesLede: '조사는 단어 뒤에 붙어 그 역할을 알려 줘요. 이 여섯 개만 알아봐도 많은 문장의 짜임이 보여요.',
    particles: [
      ['은/는, 이야기의 주제', '오늘은 덥다.'],
      ['이/가, 동작을 하는 주어', '비가 오고 있다.'],
      ['을/를, 동작의 대상', '물을 마신다.'],
      ['~에, 가는 곳이나 시각', '도쿄에 간다.'],
      ['~에서, ~(으)로, 일이 일어나는 곳이나 수단', '역에서 기다린다.'],
      ['~의, 누구의 것인지, 무엇의 것인지', '나의 책'],
    ],
    verbTitle: '동사는 조각조각 읽어요',
    verbLede: '여기서 길을 잃기 쉬워요. 사전에는 ‘먹다’라고 나오는데 문장에서는 다른 뜻이 되거든요. 분석은 조각을 하나씩 나눠 보여 줘요.',
    verbMeaning: '먹을 수 없었다',
    verbParts: ['먹다', '~할 수 있다', '~지 않았다'],
    againTitle: '이제 직접 해 보세요',
    other: '일본어로 쓰고 싶으세요?',
    otherLink: '번역기 열기',
    faqTitle: '자주 묻는 질문',
    faq: [
      { q: '무료인가요?', a: '네. 첫 문장은 계정 없이 볼 수 있어요. 그다음부터는 Apple 또는 Google로 무료 로그인하면 매주 {free}문장을 쓸 수 있고, 월요일마다 초기화돼요.' },
      { q: '만화, 게임, 노래의 한 구절을 붙여 넣어도 되나요?', a: '네, 텍스트로 있다면 돼요. Yumo는 이미지가 아니라 텍스트를 읽어요. 직접 입력하거나 붙여 넣으세요. 최대 300자, 한 번에 한두 문장이 좋아요.' },
      { q: '문장에 틀린 부분이 있으면요?', a: '무엇을 왜 고쳤는지 보여 준 다음, 고친 문장을 설명해 줘요.' },
      { q: '한자를 못 읽어도 쓸 수 있나요?', a: '네. 모든 문장과 단어에 가나와 로마자 읽기가 함께 나와요.' },
      { q: '번역기와 무엇이 다른가요?', a: '같은 도구를 반대 방향으로 쓰는 거예요. 여기서는 일본어를 이해하려고 일본어에서 시작하고, 번역기에서는 일본어로 말하려고 한국어에서 시작해요.' },
      { q: '분석이 틀릴 수도 있나요?', a: '네. 특히 중간에 잘린 문장이나 앞뒤 상황을 알 수 없는 문장이 그래요. 문장 전체를 붙여 넣으면 결과가 더 좋아져요.' },
    ],
  },
  vi: {
    title: 'Phân tích câu tiếng Nhật: giải thích từng từ',
    description: 'Dán một câu tiếng Nhật để xem bản dịch, cách đọc bằng kana và romaji, và vai trò của từng từ, trợ từ, đuôi động từ. Câu đầu tiên miễn phí.',
    h1: 'Phân tích câu tiếng Nhật',
    lede: 'Dán một câu tiếng Nhật: bạn thấy bản dịch, cách đọc và vai trò của từng từ.',
    linkLabel: 'Phân tích câu tiếng Nhật',
    placeholder: 'Dán một câu tiếng Nhật…',
    boxLabel: 'Một câu tiếng Nhật cần phân tích',
    analyze: 'Phân tích',
    examples: 'Câu ví dụ',
    sentences: {
      manga: {
        where: 'Trong manga',
        translation: 'Con mèo ăn mất con cá rồi!',
        words: [
          ['mèo', 'Tiếng Nhật không cần từ như “con” ở đây: chỉ nói “mèo” là đủ.'],
          ['chủ ngữ', 'Cho biết ai làm hành động: chính là con mèo, không phải ai khác.'],
          ['cá', 'Cùng một từ cho con cá dưới biển và món cá trên đĩa.'],
          ['tân ngữ', 'Đứng ngay sau thứ chịu tác động của hành động. Viết là “wo” nhưng đọc là “o”.'],
          ['ăn mất rồi', 'Đuôi động từ cho biết việc đã xong và thật đáng tiếc. Trong sách giáo khoa, bạn sẽ gặp dạng dài hơn.'],
        ],
        parts: ['ăn', 'mất rồi'],
      },
      friends: {
        where: 'Giữa bạn bè',
        translation: 'Mình phải về rồi.',
        words: [
          ['đã đến lúc', 'Cho biết đã đến lúc: giờ phải đi rồi.'],
          ['phải về', 'Dạng ngắn, rất hay gặp khi nói. Không nhắc đến ai: ở đây hiểu là “mình”.'],
        ],
        parts: ['về nhà', 'phải'],
      },
      textbook: {
        where: 'Trong sách giáo khoa',
        translation: 'Một người bạn tặng tôi quyển sách.',
        words: [
          ['bạn', 'Bạn nam hay bạn nữ: từ này không đổi.'],
          ['từ', 'Thường có nghĩa là “đến” hoặc “vào”. Đi với “nhận” thì ngược lại: cho biết quyển sách đến từ ai.'],
          ['sách', 'Một quyển hay nhiều quyển: từ này vẫn vậy.'],
          ['tân ngữ', 'Đứng ngay sau thứ chịu tác động của hành động. Viết là “wo” nhưng đọc là “o”.'],
          ['đã nhận', 'Tiếng Nhật nói “tôi nhận quyển sách từ một người bạn”. Tiếng Việt nói “bạn tặng tôi” tự nhiên hơn.'],
        ],
      },
    },
    particlesTitle: 'Những từ nhỏ giữ cả câu lại với nhau',
    particlesLede: 'Trợ từ đứng sau một từ và cho biết vai trò của từ đó. Nhận ra sáu trợ từ này là bạn đã hiểu được cấu trúc của nhiều câu.',
    particles: [
      ['chủ đề, điều đang nói đến', 'Hôm nay trời nóng.'],
      ['chủ ngữ, ai hay cái gì làm hành động', 'Trời đang mưa.'],
      ['tân ngữ, thứ chịu tác động', 'Tôi uống nước.'],
      ['nơi đi đến, hoặc lúc mấy giờ', 'Tôi đi Tokyo.'],
      ['nơi việc diễn ra, hoặc bằng gì', 'Tôi đợi ở nhà ga.'],
      ['của ai, hoặc thuộc về cái gì', 'sách của tôi'],
    ],
    verbTitle: 'Đọc động từ theo từng phần',
    verbLede: 'Đây là chỗ dễ lạc nhất: từ điển ghi “ăn”, còn câu lại nói điều khác. Phần phân tích tách riêng từng phần.',
    verbMeaning: 'tôi đã không ăn được',
    verbParts: ['ăn', 'có thể', 'không, ở quá khứ'],
    againTitle: 'Đến lượt bạn',
    other: 'Bạn muốn viết bằng tiếng Nhật?',
    otherLink: 'Mở Trình dịch',
    faqTitle: 'Câu hỏi',
    faq: [
      { q: 'Có miễn phí không?', a: 'Có. Câu đầu tiên không cần tài khoản. Sau đó, đăng nhập miễn phí bằng Apple hoặc Google để có {free} câu mỗi tuần, làm mới vào thứ Hai.' },
      { q: 'Tôi có thể dán một đoạn trong manga, trò chơi hay bài hát không?', a: 'Được, nếu bạn có đoạn đó ở dạng chữ. Yumo đọc chữ, không đọc hình ảnh: hãy gõ lại hoặc dán vào. Tối đa 300 ký tự, mỗi lần một hoặc hai câu.' },
      { q: 'Nếu câu của tôi có lỗi thì sao?', a: 'Yumo cho thấy đã sửa gì và vì sao, rồi giải thích câu đã sửa.' },
      { q: 'Tôi không đọc được kanji. Có dùng được không?', a: 'Được. Mỗi câu và mỗi từ đều có cách đọc bằng kana và romaji.' },
      { q: 'Khác gì với Trình dịch?', a: 'Vẫn là một công cụ, dùng theo chiều ngược lại. Ở đây bạn đi từ tiếng Nhật để hiểu nó; với Trình dịch, bạn đi từ tiếng Việt để nói điều gì đó bằng tiếng Nhật.' },
      { q: 'Phần phân tích có thể sai không?', a: 'Có, nhất là với câu bị cắt ngang hoặc thiếu ngữ cảnh. Hãy dán cả câu để có kết quả tốt hơn.' },
    ],
  },
};
