import { fill } from '../i18n';
import type { Locale } from '../i18n/locales';

// The six "X to Japanese" pages: one per language the Translator takes as input.
// Each one is for someone who has a sentence in their own language and wants
// it in Japanese. The sentences are the same in every locale (they are in the
// source language); the explanations, headings and FAQ are written per locale.
//
// Placeholders: {language} the source language, named in the page's locale;
// {free} the free translations a week (filled by the page).

export const SOURCE_SLUGS = [
  'english-to-japanese',
  'french-to-japanese',
  'german-to-japanese',
  'spanish-to-japanese',
  'korean-to-japanese',
  'vietnamese-to-japanese',
] as const;

export type SourceSlug = (typeof SOURCE_SLUGS)[number];

export interface SourceExample {
  /** What the reader types, in the source language. */
  source: string;
  ja: string;
  romaji: string;
}

/** The sentences, shared by every locale. Three per page. */
export const SOURCE_EXAMPLES: Record<SourceSlug, SourceExample[]> = {
  'english-to-japanese': [
    { source: 'I’m hungry.', ja: 'お腹が空きました。', romaji: 'Onaka ga sukimashita.' },
    { source: 'Where is the station?', ja: '駅はどこですか？', romaji: 'Eki wa doko desu ka?' },
    { source: 'Nice to meet you.', ja: 'はじめまして。', romaji: 'Hajimemashite.' },
  ],
  'french-to-japanese': [
    { source: 'Je ne comprends pas.', ja: '分かりません。', romaji: 'Wakarimasen.' },
    { source: 'Combien ça coûte ?', ja: 'いくらですか？', romaji: 'Ikura desu ka?' },
    { source: 'Je voudrais un café, s’il vous plaît.', ja: 'コーヒーをください。', romaji: 'Kōhī o kudasai.' },
  ],
  'german-to-japanese': [
    { source: 'Ich wohne in Berlin.', ja: 'ベルリンに住んでいます。', romaji: 'Berurin ni sunde imasu.' },
    { source: 'Das schmeckt sehr gut.', ja: 'とてもおいしいです。', romaji: 'Totemo oishii desu.' },
    { source: 'Entschuldigung, wo ist der Bahnhof?', ja: 'すみません、駅はどこですか？', romaji: 'Sumimasen, eki wa doko desu ka?' },
  ],
  'spanish-to-japanese': [
    { source: 'Me gusta el té verde.', ja: '私は緑茶が好きです。', romaji: 'Watashi wa ryokucha ga suki desu.' },
    { source: 'Hablo un poco de japonés.', ja: '日本語を少し話します。', romaji: 'Nihongo o sukoshi hanashimasu.' },
    { source: 'Mañana vamos al cine.', ja: '明日、映画に行きます。', romaji: 'Ashita, eiga ni ikimasu.' },
  ],
  'korean-to-japanese': [
    { source: '저는 학생입니다.', ja: '私は学生です。', romaji: 'Watashi wa gakusei desu.' },
    { source: '오늘은 날씨가 좋아요.', ja: '今日は天気がいいです。', romaji: 'Kyō wa tenki ga ii desu.' },
    { source: '도서관은 어디에 있어요?', ja: '図書館はどこにありますか？', romaji: 'Toshokan wa doko ni arimasu ka?' },
  ],
  'vietnamese-to-japanese': [
    { source: 'Tôi thích ăn sushi.', ja: '私はすしが好きです。', romaji: 'Watashi wa sushi ga suki desu.' },
    { source: 'Bạn có khỏe không?', ja: 'お元気ですか？', romaji: 'Ogenki desu ka?' },
    { source: 'Tôi muốn đặt bàn cho hai người.', ja: '二人分の席を予約したいです。', romaji: 'Futaribun no seki o yoyaku shitai desu.' },
  ],
};

interface PairCopy {
  /** One line per example, in the order of SOURCE_EXAMPLES. */
  notes: string[];
  toneNote: string;
}

interface LocaleCopy {
  /** The source language's name, in this locale. */
  languages: Record<SourceSlug, string>;
  title: string;
  description: string;
  h1: string;
  lede: string;
  examplesTitle: string;
  toneTitle: string;
  linksTitle: string;
  linkLabel: string;
  translatorLink: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  pairs: Record<SourceSlug, PairCopy>;
}

const EN: LocaleCopy = {
  languages: {
    'english-to-japanese': 'English',
    'french-to-japanese': 'French',
    'german-to-japanese': 'German',
    'spanish-to-japanese': 'Spanish',
    'korean-to-japanese': 'Korean',
    'vietnamese-to-japanese': 'Vietnamese',
  },
  title: '{language} to Japanese Translator: Every Word Explained',
  description:
    'Translate {language} into Japanese and see every word explained, with kanji, kana and romaji. Casual, polite or formal. Free, online or on iPhone.',
  h1: '{language} to Japanese translator',
  lede: 'Write a sentence in {language} and get natural Japanese with kanji, kana and romaji, and the reason behind every word.',
  examplesTitle: '{language} sentences, in Japanese',
  toneTitle: 'Casual or polite',
  linksTitle: 'Translate from your language',
  linkLabel: '{language} to Japanese',
  translatorLink: 'The Yumo Translator, every language',
  faqTitle: 'Questions about {language} to Japanese',
  faq: [
    { q: 'Is the {language} to Japanese translator free?', a: 'Yes. {free} translations a week are free.' },
    {
      q: 'Does it explain each word?',
      a: 'Yes. Every word gets its meaning, its type and its role in the sentence, and a verb is split into its pieces.',
    },
    { q: 'Do I get kanji and romaji?', a: 'Yes. Each result comes with kanji, kana and romaji, so you can read it aloud.' },
    {
      q: 'Can I choose casual or polite Japanese?',
      a: 'Yes. The same sentence comes in casual, polite and formal Japanese, so you can pick the one that fits who you are talking to.',
    },
  ],
  pairs: {
    'english-to-japanese': {
      notes: [
        '空く (suku, to become empty) takes が. The polite past ends in ました.',
        'どこ asks where. です and か make the question polite.',
        'Said the first time you meet someone. It has no word-for-word match in English.',
      ],
      toneNote:
        'The same sentence changes with the person you talk to. “I’m hungry” is お腹すいた (onaka suita) with a friend, and お腹が空きました。 with a stranger or a teacher. The Translator gives you both.',
    },
    'french-to-japanese': {
      notes: [
        'The polite negative of 分かる (wakaru, to understand).',
        'いくら means how much. です and か keep it polite.',
        'The everyday way to ask for something: 〜をください (o kudasai, please give me).',
      ],
      toneNote:
        'Tone changes the same request. “I don’t understand” is 分からない (wakaranai) with a friend, and 分かりません。 with a stranger or a teacher. The Translator gives you both.',
    },
    'german-to-japanese': {
      notes: [
        '住む (sumu, to live) takes に for the place. いる makes it ongoing, so it means “I live”.',
        'とても means very. おいしい means tasty.',
        'すみません means both sorry and excuse me, to get someone’s attention.',
      ],
      toneNote:
        'Tone changes the same sentence. “I live” is 住んでる (sunderu) with a friend, and 住んでいます。 with a stranger or a teacher. The Translator gives you both.',
    },
    'spanish-to-japanese': {
      notes: [
        '好き (suki, to like) takes が, not を. Japanese says “as for me, green tea is what I like”.',
        '話す (hanasu, to speak) takes を for the language.',
        'Japanese has no future tense. 明日 (tomorrow) says when, and 行きます is enough.',
      ],
      toneNote:
        'Tone changes the same sentence. “I like green tea” is 緑茶が好き (ryokucha ga suki) with a friend, and 緑茶が好きです。 with a stranger or a teacher. The Translator gives you both.',
    },
    'korean-to-japanese': {
      notes: [
        'は marks the topic, here 私 (I). です ends the sentence politely, like 입니다.',
        'いい (ii, good) is the word for good here, and です keeps it polite.',
        'ある (aru) is used for places and things. に marks the place where something is.',
      ],
      toneNote:
        'Tone changes the same sentence. “The weather is nice today” is 天気いいね (tenki ii ne) with a friend, and 天気がいいです。 with a stranger or a teacher. The Translator gives you both.',
    },
    'vietnamese-to-japanese': {
      notes: [
        '好き (suki, to like) takes が, not を. Vietnamese “thích” and Japanese 好き work the same way here.',
        'A set greeting, the way people ask how you are. You will hear it all the time.',
        'したい (shitai) says you want to do something. 二人分 means for two people.',
      ],
      toneNote:
        'Tone changes the same request. “I want to book a table” is 予約したい (yoyaku shitai) with a friend, and 予約したいです。 with a waiter or a teacher. The Translator gives you both.',
    },
  },
};

const FR: LocaleCopy = {
  languages: {
    'english-to-japanese': 'anglais',
    'french-to-japanese': 'français',
    'german-to-japanese': 'allemand',
    'spanish-to-japanese': 'espagnol',
    'korean-to-japanese': 'coréen',
    'vietnamese-to-japanese': 'vietnamien',
  },
  title: 'Traducteur {language} vers japonais : chaque mot expliqué',
  description:
    'Traduis du {language} vers le japonais et vois chaque mot expliqué, avec kanji, kana et romaji. Familier, poli ou soutenu. Gratuit, en ligne ou sur iPhone.',
  h1: 'Traducteur {language} vers japonais',
  lede: 'Écris une phrase en {language} et obtiens du japonais naturel avec kanji, kana et romaji, et la raison de chaque mot.',
  examplesTitle: 'Des phrases en {language}, en japonais',
  toneTitle: 'Familier ou poli',
  linksTitle: 'Traduis depuis ta langue',
  linkLabel: 'Traducteur {language} vers japonais',
  translatorLink: 'Le traducteur Yumo, toutes les langues',
  faqTitle: 'Questions sur le traducteur {language} vers japonais',
  faq: [
    { q: 'Le traducteur {language} vers japonais est-il gratuit ?', a: 'Oui. {free} traductions par semaine sont gratuites.' },
    {
      q: 'Explique-t-il chaque mot ?',
      a: 'Oui. Chaque mot a son sens, son type et son rôle dans la phrase, et un verbe est découpé en ses morceaux.',
    },
    { q: 'Ai-je les kanji et le romaji ?', a: 'Oui. Chaque résultat vient avec kanji, kana et romaji, pour le lire à voix haute.' },
    {
      q: 'Puis-je choisir le japonais familier ou poli ?',
      a: 'Oui. La même phrase existe en japonais familier, poli et soutenu, pour choisir celui qui convient à la personne à qui tu parles.',
    },
  ],
  pairs: {
    'english-to-japanese': {
      notes: [
        '空く (suku, devenir vide) prend が. Le passé poli finit en ました.',
        'どこ demande où. です et か rendent la question polie.',
        'Se dit la première fois qu’on rencontre quelqu’un. Pas d’équivalent mot à mot.',
      ],
      toneNote:
        'Le même message change selon la personne à qui l’on parle. « J’ai faim » se dit お腹すいた (onaka suita) avec un ami, et お腹が空きました。 avec un inconnu ou un professeur. Le traducteur te donne les deux.',
    },
    'french-to-japanese': {
      notes: [
        'La forme négative polie de 分かる (wakaru, comprendre).',
        'いくら veut dire combien. です et か gardent la forme polie.',
        'La façon courante de demander quelque chose : 〜をください (o kudasai, donnez-moi).',
      ],
      toneNote:
        'Le ton change la même demande. « Je ne comprends pas » se dit 分からない (wakaranai) avec un ami, et 分かりません。 avec un inconnu ou un professeur. Le traducteur te donne les deux.',
    },
    'german-to-japanese': {
      notes: [
        '住む (sumu, habiter) prend に pour le lieu. いる rend l’action en cours : « j’habite ».',
        'とても veut dire très. おいしい veut dire savoureux.',
        'すみません veut dire à la fois désolé et excusez-moi, pour attirer l’attention.',
      ],
      toneNote:
        'Le ton change la même phrase. « J’habite » se dit 住んでる (sunderu) avec un ami, et 住んでいます。 avec un inconnu ou un professeur. Le traducteur te donne les deux.',
    },
    'spanish-to-japanese': {
      notes: [
        '好き (suki, aimer) prend が, pas を. Le japonais dit : pour moi, ce que j’aime, c’est le thé vert.',
        '話す (hanasu, parler) prend を pour la langue.',
        'Le japonais n’a pas de futur. 明日 (demain) dit quand, et 行きます suffit.',
      ],
      toneNote:
        'Le ton change la même phrase. « J’aime le thé vert » se dit 緑茶が好き (ryokucha ga suki) avec un ami, et 緑茶が好きです。 avec un inconnu ou un professeur. Le traducteur te donne les deux.',
    },
    'korean-to-japanese': {
      notes: [
        'は marque le sujet, ici 私 (je). です finit la phrase poliment, comme 입니다.',
        'いい (ii, bon) est le mot pour bon ici, et です garde la politesse.',
        'ある (aru) se dit pour les lieux et les choses. に marque l’endroit où se trouve quelque chose.',
      ],
      toneNote:
        'Le ton change la même phrase. « Il fait beau aujourd’hui » se dit 天気いいね (tenki ii ne) avec un ami, et 天気がいいです。 avec un inconnu ou un professeur. Le traducteur te donne les deux.',
    },
    'vietnamese-to-japanese': {
      notes: [
        'Comme l’espagnol : 好き prend が, pas を.',
        'Une formule de salutation courante, la façon de demander comment on va.',
        'したい (shitai) dit qu’on veut faire quelque chose. 二人分 veut dire pour deux personnes.',
      ],
      toneNote:
        'Le ton change la même demande. « Je voudrais réserver une table » se dit 予約したい (yoyaku shitai) avec un ami, et 予約したいです。 avec un serveur ou un professeur. Le traducteur te donne les deux.',
    },
  },
};

const DE: LocaleCopy = {
  languages: {
    'english-to-japanese': 'Englisch',
    'french-to-japanese': 'Französisch',
    'german-to-japanese': 'Deutsch',
    'spanish-to-japanese': 'Spanisch',
    'korean-to-japanese': 'Koreanisch',
    'vietnamese-to-japanese': 'Vietnamesisch',
  },
  title: '{language}-Japanisch-Übersetzer: jedes Wort erklärt',
  description:
    'Übersetze aus dem {language} ins Japanische, mit jedem Wort erklärt, Kanji, Kana und Romaji. Locker, höflich oder förmlich. Kostenlos, online oder iPhone.',
  h1: '{language}-Japanisch-Übersetzer',
  lede: 'Schreib einen Satz auf {language} und bekomm natürliches Japanisch mit Kanji, Kana und Romaji, und den Grund für jedes Wort.',
  examplesTitle: 'Sätze auf {language}, auf Japanisch',
  toneTitle: 'Locker oder höflich',
  linksTitle: 'Aus deiner Sprache übersetzen',
  linkLabel: '{language}-Japanisch-Übersetzer',
  translatorLink: 'Der Yumo-Übersetzer, alle Sprachen',
  faqTitle: 'Fragen zum {language}-Japanisch-Übersetzer',
  faq: [
    { q: 'Ist der {language}-Japanisch-Übersetzer kostenlos?', a: 'Ja. {free} Übersetzungen pro Woche sind kostenlos.' },
    {
      q: 'Erklärt er jedes Wort?',
      a: 'Ja. Jedes Wort bekommt seine Bedeutung, seine Wortart und seine Rolle im Satz, und ein Verb wird in seine Teile zerlegt.',
    },
    { q: 'Bekomme ich Kanji und Romaji?', a: 'Ja. Jedes Ergebnis kommt mit Kanji, Kana und Romaji, damit du es laut lesen kannst.' },
    {
      q: 'Kann ich lockeres oder höfliches Japanisch wählen?',
      a: 'Ja. Derselbe Satz kommt locker, höflich und förmlich, damit du den passenden für dein Gegenüber wählst.',
    },
  ],
  pairs: {
    'english-to-japanese': {
      notes: [
        '空く (suku, leer werden) nimmt が. Die höfliche Vergangenheit endet auf ました.',
        'どこ fragt wo. です und か machen die Frage höflich.',
        'Sagt man beim ersten Treffen. Im Deutschen gibt es keine wörtliche Entsprechung.',
      ],
      toneNote:
        'Derselbe Satz ändert sich je nach Gegenüber. „Ich habe Hunger“ ist お腹すいた (onaka suita) unter Freunden und お腹が空きました。 gegenüber Fremden oder Lehrern. Der Übersetzer zeigt dir beides.',
    },
    'french-to-japanese': {
      notes: [
        'Die höfliche Verneinung von 分かる (wakaru, verstehen).',
        'いくら heißt wie viel. です und か halten es höflich.',
        'Die übliche Art, um etwas zu bitten: 〜をください (o kudasai, bitte geben Sie mir).',
      ],
      toneNote:
        'Der Ton ändert dieselbe Bitte. „Ich verstehe nicht“ ist 分からない (wakaranai) unter Freunden und 分かりません。 gegenüber Fremden oder Lehrern. Der Übersetzer zeigt dir beides.',
    },
    'german-to-japanese': {
      notes: [
        '住む (sumu, wohnen) nimmt に für den Ort. いる macht es zu einer andauernden Handlung: „ich wohne“.',
        'とても heißt sehr. おいしい heißt lecker.',
        'すみません heißt sowohl Entschuldigung als auch Entschuldigen Sie, um Aufmerksamkeit zu bekommen.',
      ],
      toneNote:
        'Der Ton ändert denselben Satz. „Ich wohne“ ist 住んでる (sunderu) unter Freunden und 住んでいます。 gegenüber Fremden oder Lehrern. Der Übersetzer zeigt dir beides.',
    },
    'spanish-to-japanese': {
      notes: [
        '好き (suki, mögen) nimmt が, nicht を. Sinngemäß: was mir gefällt, ist grüner Tee.',
        '話す (hanasu, sprechen) nimmt を für die Sprache.',
        'Japanisch hat kein Futur. 明日 (morgen) sagt, wann, und 行きます reicht.',
      ],
      toneNote:
        'Der Ton ändert denselben Satz. „Ich mag grünen Tee“ ist 緑茶が好き (ryokucha ga suki) unter Freunden und 緑茶が好きです。 gegenüber Fremden oder Lehrern. Der Übersetzer zeigt dir beides.',
    },
    'korean-to-japanese': {
      notes: [
        'は markiert das Thema, hier 私 (ich). です beendet den Satz höflich, wie 입니다.',
        'いい (ii, gut) ist hier das Wort für gut, und です hält es höflich.',
        'ある (aru) steht für Orte und Dinge. に markiert den Ort, an dem etwas ist.',
      ],
      toneNote:
        'Der Ton ändert denselben Satz. „Das Wetter ist heute schön“ ist 天気いいね (tenki ii ne) unter Freunden und 天気がいいです。 gegenüber Fremden oder Lehrern. Der Übersetzer zeigt dir beides.',
    },
    'vietnamese-to-japanese': {
      notes: [
        'Wie bei Spanisch: 好き nimmt が, nicht を.',
        'Eine feste Grußformel, so fragt man, wie es einem geht.',
        'したい (shitai) sagt, dass man etwas tun möchte. 二人分 heißt für zwei Personen.',
      ],
      toneNote:
        'Der Ton ändert dieselbe Bitte. „Ich möchte einen Tisch reservieren“ ist 予約したい (yoyaku shitai) unter Freunden und 予約したいです。 gegenüber einem Kellner oder Lehrer. Der Übersetzer zeigt dir beides.',
    },
  },
};

const ES: LocaleCopy = {
  languages: {
    'english-to-japanese': 'inglés',
    'french-to-japanese': 'francés',
    'german-to-japanese': 'alemán',
    'spanish-to-japanese': 'español',
    'korean-to-japanese': 'coreano',
    'vietnamese-to-japanese': 'vietnamita',
  },
  title: 'Traductor de {language} a japonés: cada palabra explicada',
  description:
    'Traduce del {language} al japonés y mira cada palabra explicada, con kanji, kana y romaji. Informal, cortés o formal. Gratis, en línea o en iPhone.',
  h1: 'Traductor de {language} a japonés',
  lede: 'Escribe una frase en {language} y obtén japonés natural con kanji, kana y romaji, y la razón de cada palabra.',
  examplesTitle: 'Frases en {language}, en japonés',
  toneTitle: 'Informal o cortés',
  linksTitle: 'Traduce desde tu idioma',
  linkLabel: 'Traductor de {language} a japonés',
  translatorLink: 'El traductor de Yumo, todos los idiomas',
  faqTitle: 'Preguntas sobre el traductor de {language} a japonés',
  faq: [
    { q: '¿El traductor de {language} a japonés es gratis?', a: 'Sí. {free} traducciones a la semana son gratis.' },
    {
      q: '¿Explica cada palabra?',
      a: 'Sí. Cada palabra tiene su significado, su tipo y su papel en la frase, y un verbo se divide en sus partes.',
    },
    { q: '¿Tengo kanji y romaji?', a: 'Sí. Cada resultado viene con kanji, kana y romaji, para leerlo en voz alta.' },
    {
      q: '¿Puedo elegir japonés informal o cortés?',
      a: 'Sí. La misma frase sale en japonés informal, cortés y formal, para elegir el que corresponde a quien te escucha.',
    },
  ],
  pairs: {
    'english-to-japanese': {
      notes: [
        '空く (suku, quedarse vacío) lleva が. El pasado cortés termina en ました.',
        'どこ pregunta dónde. です y か hacen la pregunta cortés.',
        'Se dice la primera vez que conoces a alguien. No tiene equivalente palabra por palabra.',
      ],
      toneNote:
        'La misma frase cambia según con quién hablas. «Tengo hambre» es お腹すいた (onaka suita) con un amigo, y お腹が空きました。 con un desconocido o un profesor. El traductor te da las dos.',
    },
    'french-to-japanese': {
      notes: [
        'La forma cortés negativa de 分かる (wakaru, entender).',
        'いくら significa cuánto. です y か mantienen la cortesía.',
        'La forma habitual de pedir algo: 〜をください (o kudasai, por favor, deme).',
      ],
      toneNote:
        'El tono cambia la misma petición. «No entiendo» es 分からない (wakaranai) con un amigo, y 分かりません。 con un desconocido o un profesor. El traductor te da las dos.',
    },
    'german-to-japanese': {
      notes: [
        '住む (sumu, vivir) lleva に para el lugar. いる lo convierte en acción en curso: «vivo».',
        'とても significa muy. おいしい significa rico, sabroso.',
        'すみません significa a la vez perdón y disculpe, para llamar la atención.',
      ],
      toneNote:
        'El tono cambia la misma frase. «Vivo» es 住んでる (sunderu) con un amigo, y 住んでいます。 con un desconocido o un profesor. El traductor te da las dos.',
    },
    'spanish-to-japanese': {
      notes: [
        '好き (suki, gustar) lleva が, no を. El japonés dice: en cuanto a mí, lo que me gusta es el té verde.',
        '話す (hanasu, hablar) lleva を para el idioma.',
        'El japonés no tiene futuro. 明日 (mañana) dice cuándo, y 行きます basta.',
      ],
      toneNote:
        'El tono cambia la misma frase. «Me gusta el té verde» es 緑茶が好き (ryokucha ga suki) con un amigo, y 緑茶が好きです。 con un desconocido o un profesor. El traductor te da las dos.',
    },
    'korean-to-japanese': {
      notes: [
        'は marca el tema, aquí 私 (yo). です cierra la frase con cortesía, como 입니다.',
        'いい (ii, bueno) es la palabra para bueno aquí, y です mantiene la cortesía.',
        'ある (aru) se usa para lugares y cosas. に marca el lugar donde está algo.',
      ],
      toneNote:
        'El tono cambia la misma frase. «Hace buen tiempo hoy» es 天気いいね (tenki ii ne) con un amigo, y 天気がいいです。 con un desconocido o un profesor. El traductor te da las dos.',
    },
    'vietnamese-to-japanese': {
      notes: [
        'Como en español: 好き lleva が, no を.',
        'Un saludo fijo: así se pregunta cómo estás.',
        'したい (shitai) dice que quieres hacer algo. 二人分 significa para dos personas.',
      ],
      toneNote:
        'El tono cambia la misma petición. «Quiero reservar una mesa» es 予約したい (yoyaku shitai) con un amigo, y 予約したいです。 con un camarero o un profesor. El traductor te da las dos.',
    },
  },
};

const KO: LocaleCopy = {
  languages: {
    'english-to-japanese': '영어',
    'french-to-japanese': '프랑스어',
    'german-to-japanese': '독일어',
    'spanish-to-japanese': '스페인어',
    'korean-to-japanese': '한국어',
    'vietnamese-to-japanese': '베트남어',
  },
  title: '{language}-일본어 번역기: 단어 하나하나 설명',
  description:
    '{language} 문장을 일본어로 옮기고 단어마다 설명을 보세요. 한자, 가나, 로마자와 함께, 반말·존댓말·격식체로 보여 줘요. 무료, 웹과 iPhone에서.',
  h1: '{language}-일본어 번역기',
  lede: '{language}로 문장을 쓰면 한자, 가나, 로마자가 함께 있는 자연스러운 일본어를 받을 수 있어요. 단어마다 이유도 설명해요.',
  examplesTitle: '{language} 문장, 일본어로',
  toneTitle: '반말인지 존댓말인지',
  linksTitle: '내 언어에서 번역하기',
  linkLabel: '{language}-일본어 번역기',
  translatorLink: 'Yumo 번역기, 모든 언어',
  faqTitle: '{language}-일본어 번역기에 대한 질문',
  faq: [
    { q: '{language}-일본어 번역기는 무료인가요?', a: '네. 일주일에 {free}번 번역은 무료예요.' },
    {
      q: '단어마다 설명해 주나요?',
      a: '네. 단어마다 뜻, 품사, 문장에서의 역할을 알려 주고, 동사는 조각으로 나눠 보여 줘요.',
    },
    { q: '한자와 로마자도 나오나요?', a: '네. 결과마다 한자, 가나, 로마자가 함께 나와서 소리 내어 읽을 수 있어요.' },
    {
      q: '반말과 존댓말 중에서 고를 수 있나요?',
      a: '네. 같은 문장을 반말, 존댓말, 격식체로 보여 줘서 상대에 맞는 것을 고를 수 있어요.',
    },
  ],
  pairs: {
    'english-to-japanese': {
      notes: [
        '空く (suku, 비다)는 が를 써요. 공손한 과거는 ました로 끝나요.',
        'どこ는 어디를 묻는 말이에요. です와 か가 질문을 공손하게 만들어요.',
        '처음 만났을 때 하는 인사예요. 단어 그대로 옮길 수 있는 말이 아니에요.',
      ],
      toneNote:
        '같은 말도 상대에 따라 달라져요. “배고파”는 친구에게 お腹すいた (onaka suita), 처음 보는 사람이나 선생님에게는 お腹が空きました。예요. 번역기가 둘 다 보여 줘요.',
    },
    'french-to-japanese': {
      notes: [
        '分かる (wakaru, 알다)의 공손한 부정형이에요.',
        'いくら는 얼마를 뜻해요. です와 か가 공손함을 유지해요.',
        '무언가를 부탁하는 흔한 표현: 〜をください (o kudasai, 주세요).',
      ],
      toneNote:
        '같은 부탁도 말투가 달라져요. “이해 못 했어”는 친구에게 分からない (wakaranai), 처음 보는 사람이나 선생님에게는 分かりません。예요. 번역기가 둘 다 보여 줘요.',
    },
    'german-to-japanese': {
      notes: [
        '住む (sumu, 살다)는 장소에 に를 써요. いる가 붙으면 지금 살고 있다는 뜻이 돼요.',
        'とても는 아주, 매우. おいしい는 맛있다는 뜻이에요.',
        'すみません은 미안하다는 뜻과 저기요 하고 부르는 뜻 둘 다 있어요.',
      ],
      toneNote:
        '같은 문장도 말투가 달라져요. “살고 있어”는 친구에게 住んでる (sunderu), 처음 보는 사람이나 선생님에게는 住んでいます。예요. 번역기가 둘 다 보여 줘요.',
    },
    'spanish-to-japanese': {
      notes: [
        '好き (suki, 좋아하다)는 を가 아니라 が를 써요. 일본어는 “나로 말하자면 녹차가 좋아요”처럼 말해요.',
        '話す (hanasu, 말하다)는 언어 앞에 を를 써요.',
        '일본어에는 미래 시제가 없어요. 明日 (내일)가 언제인지 말해 주고, 行きます면 충분해요.',
      ],
      toneNote:
        '같은 문장도 말투가 달라져요. “녹차 좋아해”는 친구에게 緑茶が好き (ryokucha ga suki), 처음 보는 사람이나 선생님에게는 緑茶が好きです。예요. 번역기가 둘 다 보여 줘요.',
    },
    'korean-to-japanese': {
      notes: [
        'は는 주제를 표시해요. 여기서는 私(나)예요. です가 입니다처럼 문장을 공손하게 끝내요.',
        'いい (ii, 좋다)가 여기서 좋다는 말이고, です가 공손함을 유지해요.',
        'ある (aru)는 장소나 사물이 있다는 말에 써요. に는 무언가가 있는 장소를 표시해요.',
      ],
      toneNote:
        '같은 문장도 말투가 달라져요. “오늘 날씨 좋네”는 친구에게 天気いいね (tenki ii ne), 처음 보는 사람이나 선생님에게는 天気がいいです。예요. 번역기가 둘 다 보여 줘요.',
    },
    'vietnamese-to-japanese': {
      notes: [
        '스페인어처럼: 好き는 を가 아니라 が를 써요.',
        '고정된 인사말이에요. 안부를 물을 때 쓰는 말이에요.',
        'したい (shitai)는 무언가를 하고 싶다는 뜻이에요. 二人分는 두 사람분이라는 뜻이에요.',
      ],
      toneNote:
        '같은 부탁도 말투가 달라져요. “자리 예약하고 싶어요”는 친구에게 予約したい (yoyaku shitai), 종업원이나 선생님에게는 予約したいです。예요. 번역기가 둘 다 보여 줘요.',
    },
  },
};

const VI: LocaleCopy = {
  languages: {
    'english-to-japanese': 'tiếng Anh',
    'french-to-japanese': 'tiếng Pháp',
    'german-to-japanese': 'tiếng Đức',
    'spanish-to-japanese': 'tiếng Tây Ban Nha',
    'korean-to-japanese': 'tiếng Hàn',
    'vietnamese-to-japanese': 'tiếng Việt',
  },
  title: 'Dịch {language} sang tiếng Nhật: giải thích từng từ',
  description:
    'Dịch {language} sang tiếng Nhật và xem giải thích từng từ, kèm kanji, kana và romaji. Thân mật, lịch sự hay trang trọng. Miễn phí, trên web hoặc iPhone.',
  h1: 'Dịch {language} sang tiếng Nhật',
  lede: 'Viết một câu bằng {language} và nhận tiếng Nhật tự nhiên, kèm kanji, kana và romaji, cùng lý do của từng từ.',
  examplesTitle: 'Câu {language}, bằng tiếng Nhật',
  toneTitle: 'Thân mật hay lịch sự',
  linksTitle: 'Dịch từ ngôn ngữ của bạn',
  linkLabel: 'Dịch {language} sang tiếng Nhật',
  translatorLink: 'Trình dịch Yumo, mọi ngôn ngữ',
  faqTitle: 'Câu hỏi về trình dịch {language} sang tiếng Nhật',
  faq: [
    { q: 'Trình dịch {language} sang tiếng Nhật có miễn phí không?', a: 'Có. {free} bản dịch mỗi tuần là miễn phí.' },
    { q: 'Có giải thích từng từ không?', a: 'Có. Mỗi từ có nghĩa, loại từ và vai trò trong câu, và động từ được tách thành các phần.' },
    { q: 'Có kanji và romaji không?', a: 'Có. Mỗi kết quả đều có kanji, kana và romaji, để bạn đọc to được.' },
    {
      q: 'Tôi có thể chọn tiếng Nhật thân mật hay lịch sự không?',
      a: 'Có. Cùng một câu có cả dạng thân mật, lịch sự và trang trọng, để bạn chọn dạng phù hợp với người đối diện.',
    },
  ],
  pairs: {
    'english-to-japanese': {
      notes: [
        '空く (suku, trở nên trống) đi với が. Thì quá khứ lịch sự kết thúc bằng ました.',
        'どこ hỏi ở đâu. です và か làm câu hỏi lịch sự.',
        'Nói khi lần đầu gặp ai đó. Không có từ tương ứng nguyên văn.',
      ],
      toneNote:
        'Cùng một câu thay đổi theo người bạn nói chuyện. “Tôi đói” là お腹すいた (onaka suita) với bạn bè, và お腹が空きました。 với người lạ hoặc thầy cô. Trình dịch cho bạn cả hai.',
    },
    'french-to-japanese': {
      notes: [
        'Dạng phủ định lịch sự của 分かる (wakaru, hiểu).',
        'いくら nghĩa là bao nhiêu. です và か giữ sự lịch sự.',
        'Cách thông thường để xin gì đó: 〜をください (o kudasai, làm ơn cho tôi).',
      ],
      toneNote:
        'Giọng điệu thay đổi cùng một yêu cầu. “Tôi không hiểu” là 分からない (wakaranai) với bạn bè, và 分かりません。 với người lạ hoặc thầy cô. Trình dịch cho bạn cả hai.',
    },
    'german-to-japanese': {
      notes: [
        '住む (sumu, sống) đi với に cho nơi chốn. いる biến nó thành hành động đang diễn ra: “tôi đang sống”.',
        'とても nghĩa là rất. おいしい nghĩa là ngon.',
        'すみません vừa nghĩa là xin lỗi vừa nghĩa là xin lỗi cho hỏi, để gọi ai đó.',
      ],
      toneNote:
        'Giọng điệu thay đổi cùng một câu. “Tôi sống” là 住んでる (sunderu) với bạn bè, và 住んでいます。 với người lạ hoặc thầy cô. Trình dịch cho bạn cả hai.',
    },
    'spanish-to-japanese': {
      notes: [
        '好き (suki, thích) đi với が, không phải を. Tiếng Nhật nói: về phần tôi, thứ tôi thích là trà xanh.',
        '話す (hanasu, nói) đi với を cho ngôn ngữ.',
        'Tiếng Nhật không có thì tương lai. 明日 (ngày mai) cho biết khi nào, và 行きます là đủ.',
      ],
      toneNote:
        'Giọng điệu thay đổi cùng một câu. “Tôi thích trà xanh” là 緑茶が好き (ryokucha ga suki) với bạn bè, và 緑茶が好きです。 với người lạ hoặc thầy cô. Trình dịch cho bạn cả hai.',
    },
    'korean-to-japanese': {
      notes: [
        'は đánh dấu chủ đề, ở đây là 私 (tôi). です kết thúc câu một cách lịch sự, giống 입니다.',
        'いい (ii, tốt) là từ chỉ tốt ở đây, và です giữ sự lịch sự.',
        'ある (aru) dùng cho nơi chốn và đồ vật. に đánh dấu nơi có cái gì đó.',
      ],
      toneNote:
        'Giọng điệu thay đổi cùng một câu. “Hôm nay trời đẹp” là 天気いいね (tenki ii ne) với bạn bè, và 天気がいいです。 với người lạ hoặc thầy cô. Trình dịch cho bạn cả hai.',
    },
    'vietnamese-to-japanese': {
      notes: [
        'Như tiếng Tây Ban Nha: 好き đi với が, không phải を.',
        'Một câu chào cố định, kiểu hỏi thăm sức khỏe.',
        'したい (shitai) nghĩa là muốn làm gì đó. 二人分 nghĩa là cho hai người.',
      ],
      toneNote:
        'Giọng điệu thay đổi cùng một yêu cầu. “Tôi muốn đặt bàn” là 予約したい (yoyaku shitai) với bạn bè, và 予約したいです。 với nhân viên phục vụ hoặc thầy cô. Trình dịch cho bạn cả hai.',
    },
  },
};

export const SOURCE_COPY: Record<Locale, LocaleCopy> = { en: EN, fr: FR, de: DE, es: ES, ko: KO, vi: VI };

/** One page's text, in one locale, with the placeholders filled. */
export function sourcePair(locale: Locale, slug: SourceSlug) {
  const c = SOURCE_COPY[locale];
  const language = c.languages[slug];
  const v = { language };
  const pair = c.pairs[slug];
  return {
    language,
    title: fill(c.title, v),
    description: fill(c.description, v),
    h1: fill(c.h1, v),
    lede: fill(c.lede, v),
    examplesTitle: fill(c.examplesTitle, v),
    faqTitle: fill(c.faqTitle, v),
    toneTitle: c.toneTitle,
    examples: SOURCE_EXAMPLES[slug].map((ex, i) => ({ ...ex, note: pair.notes[i] })),
    toneNote: pair.toneNote,
    /** {free} is still in the answers: the page fills it. */
    faq: c.faq.map((item) => ({ q: fill(item.q, v), a: item.a })),
  };
}

/** The links to the other "X to Japanese" pages, in this locale. */
export function sourceLinks(locale: Locale, current?: SourceSlug) {
  const c = SOURCE_COPY[locale];
  return {
    title: c.linksTitle,
    translator: c.translatorLink,
    pages: SOURCE_SLUGS.filter((slug) => slug !== current).map((slug) => ({
      slug,
      label: fill(c.linkLabel, { language: c.languages[slug] }),
    })),
  };
}
