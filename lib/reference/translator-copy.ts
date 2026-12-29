// Copy for the /japanese-translator page, in every locale. The Japanese itself
// is in translator-ja.ts; here is everything around it.
//
// The labels in `ui` are the app's own (src/i18n/*.ts, translator.*), so the
// page reads like the screens people will see after installing.
//
// Placeholders: {free} free translations a week, {plus} Pro+ a month and
// {credits} the smallest credit pack (both localised on the page).
import type { Locale } from '../i18n/locales';
import type { ExampleId, Pos, Tone } from './translator-ja';

interface Qa {
  q: string;
  a: string;
}

export interface ExampleCopy {
  /** to_ja: what the reader typed. */
  input?: string;
  /** from_ja: the scene, said in the reader's language. */
  context?: string;
  translation: string;
  literal: string;
  also?: string[];
  /** One per token, in the order of translator-ja.ts. */
  meanings: string[];
  /** One per piece of the token that has pieces. */
  pieces?: string[];
  insightTitle: string;
  insight: string;
}

export interface TranslatorCopy {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  ui: {
    pos: Record<Pos, string>;
    literal: string;
    alsoMeans: string;
    parts: string;
    breakdown: string;
    tone: Record<Tone, string>;
    toneLabel: string;
    prev: string;
    next: string;
    tapHint: string;
    fixIt: string;
    again: string;
    whenToUse: string;
    fixed: string;
    youWrote: string;
    youType: string;
    youHear: string;
    context: string;
    didYouKnow: string;
  };
  examplesTitle: string;
  examplesLede: string;
  examples: Record<ExampleId, ExampleCopy>;
  toneTitle: string;
  toneLede: string;
  toneSentence: string;
  toneWhen: Record<Tone, string>;
  toneInsight: string;
  thanksTitle: string;
  fixTitle: string;
  fixLede: string;
  fixTranslation: string;
  fixWhy: string;
  featuresTitle: string;
  features: { h: string; p: string }[];
  pricingTitle: string;
  pricing: string[];
  faqTitle: string;
  faq: Qa[];
}

export const TRANSLATOR_COPY: Record<Locale, TranslatorCopy> = {
  en: {
    title: 'Free Japanese Translator: Every Word Explained',
    description:
      'Free Japanese translator: get natural Japanese with kanji, kana and romaji, and every word explained. Casual, polite or formal, online or on iPhone.',
    eyebrow: 'Yumo Translator',
    h1: 'A Japanese translator that explains every word',
    intro: [
      'The **Yumo Translator** turns a sentence in your language into natural Japanese, with kanji, kana and romaji, then shows you how it is built: **every word, what it means and why it is there**. It also translates Japanese into your language, and gives you the same sentence casual, polite or formal.',
      'Use it online, in your browser, or in the Yumo app for iPhone. {free} translations a week are free.',
    ],
    ui: {
      pos: { noun: 'NOUN', verb: 'VERB', adjective: 'ADJECTIVE', adverb: 'ADVERB', particle: 'PARTICLE', auxiliary: 'ENDING' },
      literal: 'LITERALLY',
      alsoMeans: 'COULD ALSO MEAN',
      parts: 'PARTS',
      breakdown: 'BREAKDOWN',
      tone: { casual: 'Casual', polite: 'Polite', formal: 'Formal' },
      toneLabel: 'TONE',
      prev: 'Previous word',
      next: 'Next word',
      tapHint: 'Tap a word',
      fixIt: 'Fix it',
      again: 'Show again',
      whenToUse: 'WHEN TO USE IT',
      fixed: 'Fixed',
      youWrote: 'YOU WROTE',
      youType: 'YOU TYPE',
      youHear: 'YOU HEAR',
      context: 'BEFORE THAT',
      didYouKnow: 'Did you know?',
    },
    examplesTitle: 'Four sentences, four things nobody told you',
    examplesLede:
      'A translation gives you the words. The breakdown shows what they are doing. These are real kinds of sentences the Translator explains, word by word.',
    examples: {
      hungry: {
        input: 'I’m hungry.',
        translation: 'I’m hungry.',
        literal: 'The stomach has become empty.',
        meanings: ['stomach, belly', 'marks the subject', 'has become empty'],
        pieces: ['be empty', 'past'],
        insightTitle: 'Hunger is in the past tense',
        insight:
          'Japanese says 空いた, “has emptied”: a change that already happened, so the hunger is now. And there is no word for “I”. Whose stomach it is goes without saying.',
      },
      movie: {
        input: 'Do you want to watch a movie with me?',
        translation: 'Will you watch a movie with me?',
        literal: 'Together, a movie, won’t (you) watch?',
        meanings: ['together', 'movie', 'marks what you watch', 'won’t watch', 'makes it a question'],
        pieces: ['watch', 'not, polite'],
        insightTitle: 'You invite with a “no”',
        insight:
          'Japanese invites with a negative question: “won’t you watch?”. Asking 見たいですか, “do you want to watch?”, sounds like a question about their wishes, not an invitation.',
      },
      daijobu: {
        context: 'At the till: do you need a bag?',
        translation: 'No, thank you.',
        literal: '(It) is all right.',
        also: ['I’m fine.', 'It’s OK.'],
        meanings: ['all right, fine', 'polite “is”'],
        insightTitle: '“It’s fine” can mean no',
        insight:
          '大丈夫です is how people turn something down politely: a bag at the till, a refill, a seat. Word for word it is “it’s fine”, which is easy to hear as a yes.',
      },
      chotto: {
        context: 'A friend asks: how about Saturday?',
        translation: 'Saturday doesn’t really work for me.',
        literal: 'As for Saturday, a little…',
        meanings: ['Saturday', 'marks the topic: as for', 'a little'],
        insightTitle: 'The no is never said',
        insight:
          'The sentence stops halfway, and that is the answer. Japanese often leaves a refusal unsaid: ちょっと… with a pause is a polite way to say no.',
      },
    },
    toneTitle: 'Casual, polite or formal',
    toneLede:
      'Japanese changes with who you are talking to. Every translation comes in three tones, with a line on when to use each.',
    toneSentence: 'Will you watch a movie with me?',
    toneWhen: {
      casual: 'Close friends, family, people younger than you.',
      polite: 'Friends, classmates, coworkers, new people. The safe everyday choice.',
      formal: 'Customers, a teacher, someone far above you at work, a formal invitation.',
    },
    toneInsight:
      'In formal Japanese the verb itself changes: 見る (to watch) becomes ご覧になる, a different word that raises the person you are talking to.',
    thanksTitle: '“Thank you”, three ways',
    fixTitle: 'It fixes your Japanese too',
    fixLede:
      'Write in Japanese and the Translator puts it into your language. If something is off, it shows what it fixed and why.',
    fixTranslation: 'I forgot my homework.',
    fixWhy: '忘れる (wasureru, to forget) takes を (o) for the thing you forgot, not が (ga).',
    featuresTitle: 'What it does',
    features: [
      { h: 'Both ways', p: 'From English, French, German, Spanish, Korean or Vietnamese into Japanese, and from Japanese back.' },
      { h: 'Type it or say it', p: 'Write a sentence, paste one, or say it out loud.' },
      { h: 'Word by word', p: 'Tap any word for its meaning, its type and its role. A verb is split into its pieces.' },
      { h: 'Literally, and what else', p: 'See the sentence word for word, and the other things it could mean.' },
      { h: 'Three tones', p: 'Casual, polite and formal, with when to use each.' },
      { h: 'Examples, then Try it', p: 'Example sentences at your JLPT level for any word, then write your own and get one thing to fix.' },
    ],
    pricingTitle: 'What it costs',
    pricing: [
      '**{free} translations a week are free**, reset every Monday.',
      '**Pro+**, {plus} a month, makes them unlimited. Cancel any time.',
      'Or buy credit packs that never expire, from {credits}.',
    ],
    faqTitle: 'Questions about the Translator',
    faq: [
      {
        q: 'Is the Yumo Translator free?',
        a: 'Yes, {free} translations a week are free, and they reset every Monday. Pro+ ({plus} a month) makes translations unlimited, or you can buy credit packs that never expire.',
      },
      {
        q: 'How is it different from a regular translator?',
        a: 'It gives you the translation and then explains it: each word with its meaning, its type and its role, a word-for-word version, other possible meanings, and the sentence in casual, polite and formal Japanese.',
      },
      {
        q: 'Can it translate Japanese into English?',
        a: 'Yes. It works both ways, between Japanese and English, French, German, Spanish, Korean or Vietnamese. When you write Japanese, it also fixes mistakes and tells you why.',
      },
      {
        q: 'Does it show romaji and furigana?',
        a: 'Every Japanese sentence comes with its kana reading and its romaji, and every word in the breakdown has its own reading.',
      },
      {
        q: 'Does it need an account or a connection?',
        a: 'It needs an internet connection. On the web, your first sentence needs no account; after that, a free sign-in with Apple or Google gives you 3 translations a week. In the iPhone app, the dictionary and the widgets work offline with no account.',
      },
      {
        q: 'Can I use it on a computer or an Android phone?',
        a: 'Yes, in your browser, at app.yumo.lol, with nothing to install. On iPhone it is in the Yumo app. The Android app is not on Google Play yet.',
      },
    ],
  },
  fr: {
    title: 'Traducteur japonais gratuit : chaque mot expliqué',
    description:
      'Traduisez en japonais et comprenez la phrase : chaque mot expliqué, en familier, poli ou soutenu, avec kanji, kana et romaji. En ligne ou sur iPhone.',
    eyebrow: 'Le Traducteur Yumo',
    h1: 'Un traducteur japonais qui explique chaque mot',
    intro: [
      'Le **Traducteur Yumo** transforme une phrase de votre langue en japonais naturel, avec kanji, kana et romaji, puis vous montre comment elle est construite : **chaque mot, ce qu’il veut dire et pourquoi il est là**. Il traduit aussi le japonais vers votre langue, et donne la même phrase en familier, poli ou soutenu.',
      'Utilisez-le en ligne, dans votre navigateur, ou dans l’app Yumo pour iPhone. {free} traductions par semaine sont gratuites.',
    ],
    ui: {
      pos: { noun: 'NOM', verb: 'VERBE', adjective: 'ADJECTIF', adverb: 'ADVERBE', particle: 'PARTICULE', auxiliary: 'TERMINAISON' },
      literal: 'MOT À MOT',
      alsoMeans: 'PEUT AUSSI VOULOIR DIRE',
      parts: 'ÉLÉMENTS',
      breakdown: 'DÉCOMPOSITION',
      tone: { casual: 'Familier', polite: 'Poli', formal: 'Soutenu' },
      toneLabel: 'TON',
      prev: 'Mot précédent',
      next: 'Mot suivant',
      tapHint: 'Touchez un mot',
      fixIt: 'Corriger',
      again: 'Revoir',
      whenToUse: 'QUAND L’UTILISER',
      fixed: 'Corrigé',
      youWrote: 'VOUS AVEZ ÉCRIT',
      youType: 'VOUS ÉCRIVEZ',
      youHear: 'VOUS ENTENDEZ',
      context: 'JUSTE AVANT',
      didYouKnow: 'Le saviez-vous ?',
    },
    examplesTitle: 'Quatre phrases, quatre choses que personne ne vous a dites',
    examplesLede:
      'Une traduction vous donne les mots. La décomposition montre ce qu’ils font. Voici le genre de phrases que le Traducteur explique, mot par mot.',
    examples: {
      hungry: {
        input: 'J’ai faim.',
        translation: 'J’ai faim.',
        literal: 'Le ventre s’est vidé.',
        meanings: ['ventre', 'marque le sujet', 's’est vidé'],
        pieces: ['être vide', 'passé'],
        insightTitle: 'La faim se dit au passé',
        insight:
          'Le japonais dit 空いた, « s’est vidé » : un changement déjà arrivé, donc la faim, c’est maintenant. Et il n’y a aucun mot pour « je ». À qui est le ventre, ça va sans dire.',
      },
      movie: {
        input: 'Tu veux voir un film avec moi ?',
        translation: 'On regarde un film ensemble ?',
        literal: 'Ensemble, un film, (tu) ne regardes pas ?',
        meanings: ['ensemble', 'film', 'marque ce qu’on regarde', 'ne regarde pas', 'en fait une question'],
        pieces: ['regarder', 'négation, poli'],
        insightTitle: 'On invite avec un « non »',
        insight:
          'Le japonais invite par une question négative : « tu ne regarderais pas ? ». Demander 見たいですか, « tu veux regarder ? », sonne comme une question sur ses envies, pas comme une invitation.',
      },
      daijobu: {
        context: 'À la caisse : vous voulez un sac ?',
        translation: 'Non merci.',
        literal: '(C’)est bon.',
        also: ['Ça va.', 'Pas de souci.'],
        meanings: ['bien, ça va', '« est », poli'],
        insightTitle: '« Ça va » peut vouloir dire non',
        insight:
          '大丈夫です, c’est comme ça qu’on refuse poliment : un sac à la caisse, un verre de plus, une place. Mot à mot, c’est « ça va », qu’on entend facilement comme un oui.',
      },
      chotto: {
        context: 'Un ami demande : et samedi ?',
        translation: 'Samedi, ça ne m’arrange pas trop.',
        literal: 'Samedi, c’est un peu…',
        meanings: ['samedi', 'marque le thème : quant à', 'un peu'],
        insightTitle: 'Le non n’est jamais dit',
        insight:
          'La phrase s’arrête au milieu, et c’est ça, la réponse. Le japonais laisse souvent le refus sous-entendu : ちょっと… avec un silence, c’est une façon polie de dire non.',
      },
    },
    toneTitle: 'Familier, poli ou soutenu',
    toneLede:
      'Le japonais change selon la personne à qui on parle. Chaque traduction existe en trois tons, avec une ligne pour savoir quand utiliser chacun.',
    toneSentence: 'On regarde un film ensemble ?',
    toneWhen: {
      casual: 'Amis proches, famille, personnes plus jeunes que vous.',
      polite: 'Amis, camarades, collègues, nouvelles rencontres. Le choix sûr au quotidien.',
      formal: 'Clients, un professeur, quelqu’un très haut placé au travail, une invitation officielle.',
    },
    toneInsight:
      'En japonais soutenu, c’est le verbe lui-même qui change : 見る (regarder) devient ご覧になる, un autre mot qui élève la personne à qui l’on parle.',
    thanksTitle: '« Merci », de trois façons',
    fixTitle: 'Il corrige aussi votre japonais',
    fixLede:
      'Écrivez en japonais et le Traducteur le met dans votre langue. Si quelque chose cloche, il montre ce qu’il a corrigé et pourquoi.',
    fixTranslation: 'J’ai oublié mes devoirs.',
    fixWhy: '忘れる (wasureru, oublier) prend を (o) pour la chose oubliée, pas が (ga).',
    featuresTitle: 'Ce qu’il fait',
    features: [
      { h: 'Dans les deux sens', p: 'Du français, de l’anglais, de l’allemand, de l’espagnol, du coréen ou du vietnamien vers le japonais, et retour.' },
      { h: 'À l’écrit ou à voix haute', p: 'Écrivez une phrase, collez-la ou dites-la.' },
      { h: 'Mot par mot', p: 'Touchez un mot pour voir son sens, sa nature et son rôle. Un verbe est découpé en morceaux.' },
      { h: 'Mot à mot, et autres sens', p: 'La phrase traduite mot à mot, et les autres sens qu’elle peut avoir.' },
      { h: 'Trois tons', p: 'Familier, poli et soutenu, avec quand utiliser chacun.' },
      { h: 'Exemples, puis Essayer', p: 'Des phrases d’exemple à votre niveau JLPT pour chaque mot, puis écrivez la vôtre et recevez une chose à corriger.' },
    ],
    pricingTitle: 'Combien ça coûte',
    pricing: [
      '**{free} traductions par semaine gratuites**, remises à zéro chaque lundi.',
      '**Pro+**, {plus} par mois, les rend illimitées. Résiliable à tout moment.',
      'Ou des packs de crédits qui n’expirent jamais, à partir de {credits}.',
    ],
    faqTitle: 'Questions sur le Traducteur',
    faq: [
      {
        q: 'Le Traducteur Yumo est-il gratuit ?',
        a: 'Oui, {free} traductions par semaine sont gratuites, remises à zéro chaque lundi. Pro+ ({plus} par mois) les rend illimitées, ou vous pouvez acheter des packs de crédits qui n’expirent jamais.',
      },
      {
        q: 'Qu’est-ce qui le distingue d’un traducteur classique ?',
        a: 'Il donne la traduction, puis l’explique : chaque mot avec son sens, sa nature et son rôle, une version mot à mot, les autres sens possibles, et la phrase en japonais familier, poli et soutenu.',
      },
      {
        q: 'Peut-il traduire du japonais vers le français ?',
        a: 'Oui. Il marche dans les deux sens, entre le japonais et le français, l’anglais, l’allemand, l’espagnol, le coréen ou le vietnamien. Quand vous écrivez en japonais, il corrige aussi les fautes et explique pourquoi.',
      },
      {
        q: 'Affiche-t-il le romaji et les furigana ?',
        a: 'Chaque phrase japonaise vient avec sa lecture en kana et son romaji, et chaque mot de la décomposition a sa propre lecture.',
      },
      {
        q: 'Faut-il un compte ou une connexion ?',
        a: 'Il faut une connexion internet. Sur le web, votre première phrase se traduit sans compte ; ensuite, une connexion gratuite avec Apple ou Google vous donne 3 traductions par semaine. Dans l’app iPhone, le dictionnaire et les widgets marchent hors ligne et sans compte.',
      },
      {
        q: 'Puis-je l’utiliser sur un ordinateur ou un téléphone Android ?',
        a: 'Oui, dans votre navigateur, sur app.yumo.lol, sans rien installer. Sur iPhone, il est dans l’app Yumo. L’app Android n’est pas encore sur Google Play.',
      },
    ],
  },
  de: {
    title: 'Kostenloser Japanisch-Übersetzer: jedes Wort erklärt',
    description:
      'Übersetze ins Japanische und versteh den Satz: jedes Wort erklärt, locker, höflich oder förmlich, mit Kanji, Kana und Romaji. Online oder auf dem iPhone.',
    eyebrow: 'Der Yumo-Übersetzer',
    h1: 'Ein Japanisch-Übersetzer, der jedes Wort erklärt',
    intro: [
      'Der **Yumo-Übersetzer** macht aus einem Satz in deiner Sprache natürliches Japanisch, mit Kanji, Kana und Romaji, und zeigt dir dann, wie er gebaut ist: **jedes Wort, was es bedeutet und warum es dasteht**. Er übersetzt auch Japanisch in deine Sprache und zeigt denselben Satz locker, höflich oder förmlich.',
      'Du nutzt ihn online im Browser oder in der Yumo-App fürs iPhone. {free} Übersetzungen pro Woche sind kostenlos.',
    ],
    ui: {
      pos: { noun: 'NOMEN', verb: 'VERB', adjective: 'ADJEKTIV', adverb: 'ADVERB', particle: 'PARTIKEL', auxiliary: 'ENDUNG' },
      literal: 'WÖRTLICH',
      alsoMeans: 'KANN AUCH HEISSEN',
      parts: 'BESTANDTEILE',
      breakdown: 'AUFSCHLÜSSELUNG',
      tone: { casual: 'Locker', polite: 'Höflich', formal: 'Förmlich' },
      toneLabel: 'TON',
      prev: 'Vorheriges Wort',
      next: 'Nächstes Wort',
      tapHint: 'Tippe auf ein Wort',
      fixIt: 'Korrigieren',
      again: 'Nochmal',
      whenToUse: 'WANN MAN ES NUTZT',
      fixed: 'Korrigiert',
      youWrote: 'DU HAST GESCHRIEBEN',
      youType: 'DU SCHREIBST',
      youHear: 'DU HÖRST',
      context: 'DAVOR',
      didYouKnow: 'Schon gewusst?',
    },
    examplesTitle: 'Vier Sätze, vier Dinge, die dir keiner gesagt hat',
    examplesLede:
      'Eine Übersetzung gibt dir die Wörter. Die Aufschlüsselung zeigt, was sie tun. Solche Sätze erklärt der Übersetzer, Wort für Wort.',
    examples: {
      hungry: {
        input: 'Ich habe Hunger.',
        translation: 'Ich habe Hunger.',
        literal: 'Der Bauch ist leer geworden.',
        meanings: ['Bauch, Magen', 'markiert das Subjekt', 'ist leer geworden'],
        pieces: ['leer sein', 'Vergangenheit'],
        insightTitle: 'Hunger steht in der Vergangenheit',
        insight:
          'Japanisch sagt 空いた, „ist leer geworden“: eine Veränderung, die schon passiert ist, also ist der Hunger jetzt da. Und es gibt kein Wort für „ich“. Wessen Bauch es ist, versteht sich von selbst.',
      },
      movie: {
        input: 'Willst du mit mir einen Film schauen?',
        translation: 'Schauen wir zusammen einen Film?',
        literal: 'Zusammen, einen Film, schaust (du) nicht?',
        meanings: ['zusammen', 'Film', 'markiert, was man schaut', 'schaut nicht', 'macht es zur Frage'],
        pieces: ['schauen', 'nicht, höflich'],
        insightTitle: 'Man lädt mit einem „nicht“ ein',
        insight:
          'Japanisch lädt mit einer verneinten Frage ein: „Schaust du nicht?“. Wer 見たいですか fragt, „willst du schauen?“, fragt nach Wünschen, nicht nach einer Verabredung.',
      },
      daijobu: {
        context: 'An der Kasse: Brauchen Sie eine Tüte?',
        translation: 'Nein, danke.',
        literal: '(Das) ist in Ordnung.',
        also: ['Mir geht’s gut.', 'Schon okay.'],
        meanings: ['in Ordnung, gut', 'höfliches „ist“'],
        insightTitle: '„Passt schon“ kann Nein heißen',
        insight:
          'Mit 大丈夫です lehnt man höflich ab: eine Tüte an der Kasse, ein Nachschenken, einen Platz. Wörtlich heißt es „ist in Ordnung“, und das hört man leicht als Ja.',
      },
      chotto: {
        context: 'Eine Freundin fragt: Wie wäre Samstag?',
        translation: 'Samstag passt mir nicht so gut.',
        literal: 'Was Samstag angeht, ein bisschen…',
        meanings: ['Samstag', 'markiert das Thema: was … angeht', 'ein bisschen'],
        insightTitle: 'Das Nein wird nie ausgesprochen',
        insight:
          'Der Satz bricht in der Mitte ab, und genau das ist die Antwort. Auf Japanisch bleibt eine Absage oft unausgesprochen: ちょっと… mit einer Pause ist eine höfliche Art, Nein zu sagen.',
      },
    },
    toneTitle: 'Locker, höflich oder förmlich',
    toneLede:
      'Japanisch ändert sich je nachdem, mit wem du sprichst. Jede Übersetzung gibt es in drei Tönen, mit einem Satz dazu, wann man welchen nutzt.',
    toneSentence: 'Schauen wir zusammen einen Film?',
    toneWhen: {
      casual: 'Enge Freunde, Familie, Jüngere.',
      polite: 'Freunde, Mitschüler, Kollegen, neue Bekannte. Die sichere Wahl im Alltag.',
      formal: 'Kunden, eine Lehrerin, jemand weit über dir in der Firma, eine offizielle Einladung.',
    },
    toneInsight:
      'Im förmlichen Japanisch ändert sich das Verb selbst: 見る (schauen) wird zu ご覧になる, einem anderen Wort, das dein Gegenüber höherstellt.',
    thanksTitle: '„Danke“ auf drei Arten',
    fixTitle: 'Er korrigiert auch dein Japanisch',
    fixLede:
      'Schreib auf Japanisch, und der Übersetzer überträgt es in deine Sprache. Stimmt etwas nicht, zeigt er, was er korrigiert hat und warum.',
    fixTranslation: 'Ich habe meine Hausaufgaben vergessen.',
    fixWhy: '忘れる (wasureru, vergessen) nimmt を (o) für das, was man vergessen hat, nicht が (ga).',
    featuresTitle: 'Was er kann',
    features: [
      { h: 'In beide Richtungen', p: 'Aus dem Deutschen, Englischen, Französischen, Spanischen, Koreanischen oder Vietnamesischen ins Japanische, und zurück.' },
      { h: 'Tippen oder sprechen', p: 'Schreib einen Satz, füg ihn ein oder sprich ihn laut.' },
      { h: 'Wort für Wort', p: 'Tippe auf ein Wort für Bedeutung, Wortart und Rolle. Ein Verb wird in seine Teile zerlegt.' },
      { h: 'Wörtlich, und was noch', p: 'Der Satz Wort für Wort, und was er sonst noch heißen kann.' },
      { h: 'Drei Töne', p: 'Locker, höflich und förmlich, mit wann man welchen nutzt.' },
      { h: 'Beispiele, dann Ausprobieren', p: 'Beispielsätze auf deiner JLPT-Stufe für jedes Wort, dann schreibst du deinen eigenen und bekommst einen Punkt zum Verbessern.' },
    ],
    pricingTitle: 'Was er kostet',
    pricing: [
      '**{free} Übersetzungen pro Woche sind kostenlos**, jeden Montag neu.',
      '**Pro+**, {plus} im Monat, macht sie unbegrenzt. Jederzeit kündbar.',
      'Oder Guthabenpakete, die nie verfallen, ab {credits}.',
    ],
    faqTitle: 'Fragen zum Übersetzer',
    faq: [
      {
        q: 'Ist der Yumo-Übersetzer kostenlos?',
        a: 'Ja, {free} Übersetzungen pro Woche sind kostenlos, jeden Montag neu. Pro+ ({plus} im Monat) macht sie unbegrenzt, oder du kaufst Guthabenpakete, die nie verfallen.',
      },
      {
        q: 'Was unterscheidet ihn von einem normalen Übersetzer?',
        a: 'Er gibt dir die Übersetzung und erklärt sie dann: jedes Wort mit Bedeutung, Wortart und Rolle, eine wörtliche Fassung, weitere mögliche Bedeutungen und den Satz in lockerem, höflichem und förmlichem Japanisch.',
      },
      {
        q: 'Kann er Japanisch ins Deutsche übersetzen?',
        a: 'Ja. Er übersetzt in beide Richtungen, zwischen Japanisch und Deutsch, Englisch, Französisch, Spanisch, Koreanisch oder Vietnamesisch. Schreibst du Japanisch, korrigiert er auch Fehler und sagt dir, warum.',
      },
      {
        q: 'Zeigt er Romaji und Furigana?',
        a: 'Jeder japanische Satz kommt mit Kana-Lesung und Romaji, und jedes Wort in der Aufschlüsselung hat seine eigene Lesung.',
      },
      {
        q: 'Braucht er ein Konto oder Internet?',
        a: 'Er braucht eine Internetverbindung. Im Web wird dein erster Satz ohne Konto übersetzt; danach bekommst du mit einer kostenlosen Anmeldung über Apple oder Google 3 Übersetzungen pro Woche. In der iPhone-App funktionieren Wörterbuch und Widgets offline und ohne Konto.',
      },
      {
        q: 'Kann ich ihn am Computer oder auf einem Android-Handy nutzen?',
        a: 'Ja, im Browser unter app.yumo.lol, ohne Installation. Auf dem iPhone steckt er in der Yumo-App. Die Android-App ist noch nicht bei Google Play.',
      },
    ],
  },
  es: {
    title: 'Traductor de japonés gratis: cada palabra explicada',
    description:
      'Traduce al japonés y mira cómo se construye la frase: cada palabra explicada, en tono informal, cortés o formal, con kanji, kana y romaji. Online o en iPhone.',
    eyebrow: 'El Traductor de Yumo',
    h1: 'Un traductor de japonés que explica cada palabra',
    intro: [
      'El **Traductor de Yumo** convierte una frase de tu idioma en japonés natural, con kanji, kana y romaji, y luego te enseña cómo está construida: **cada palabra, qué significa y por qué está ahí**. También traduce del japonés a tu idioma, y te da la misma frase en tono informal, cortés o formal.',
      'Úsalo online, en tu navegador, o en la app Yumo para iPhone. {free} traducciones a la semana son gratis.',
    ],
    ui: {
      pos: { noun: 'SUSTANTIVO', verb: 'VERBO', adjective: 'ADJETIVO', adverb: 'ADVERBIO', particle: 'PARTÍCULA', auxiliary: 'TERMINACIÓN' },
      literal: 'LITERAL',
      alsoMeans: 'TAMBIÉN PUEDE SIGNIFICAR',
      parts: 'PARTES',
      breakdown: 'DESGLOSE',
      tone: { casual: 'Informal', polite: 'Cortés', formal: 'Formal' },
      toneLabel: 'TONO',
      prev: 'Palabra anterior',
      next: 'Palabra siguiente',
      tapHint: 'Toca una palabra',
      fixIt: 'Corregir',
      again: 'Ver otra vez',
      whenToUse: 'CUÁNDO USARLO',
      fixed: 'Corregido',
      youWrote: 'ESCRIBISTE',
      youType: 'ESCRIBES',
      youHear: 'OYES',
      context: 'JUSTO ANTES',
      didYouKnow: '¿Lo sabías?',
    },
    examplesTitle: 'Cuatro frases, cuatro cosas que nadie te contó',
    examplesLede:
      'Una traducción te da las palabras. El desglose muestra lo que hacen. Este es el tipo de frases que el Traductor explica, palabra por palabra.',
    examples: {
      hungry: {
        input: 'Tengo hambre.',
        translation: 'Tengo hambre.',
        literal: 'El estómago se ha vaciado.',
        meanings: ['estómago, barriga', 'marca el sujeto', 'se ha vaciado'],
        pieces: ['estar vacío', 'pasado'],
        insightTitle: 'El hambre va en pasado',
        insight:
          'El japonés dice 空いた, «se ha vaciado»: un cambio que ya ocurrió, así que el hambre es ahora. Y no hay ninguna palabra para «yo». De quién es el estómago se sobreentiende.',
      },
      movie: {
        input: '¿Quieres ver una película conmigo?',
        translation: '¿Vemos una película juntos?',
        literal: 'Juntos, una película, ¿no (la) ves?',
        meanings: ['juntos', 'película', 'marca lo que se ve', 'no ve', 'lo convierte en pregunta'],
        pieces: ['ver', 'no, cortés'],
        insightTitle: 'Se invita con un «no»',
        insight:
          'El japonés invita con una pregunta negativa: «¿no la verías?». Preguntar 見たいですか, «¿quieres verla?», suena a pregunta sobre sus deseos, no a invitación.',
      },
      daijobu: {
        context: 'En la caja: ¿necesita bolsa?',
        translation: 'No, gracias.',
        literal: '(Está) bien.',
        also: ['Estoy bien.', 'No pasa nada.'],
        meanings: ['bien, sin problema', '«es», cortés'],
        insightTitle: '«Está bien» puede ser un no',
        insight:
          'Con 大丈夫です se rechaza algo con cortesía: una bolsa en la caja, otra bebida, un asiento. Palabra por palabra es «está bien», y es fácil oírlo como un sí.',
      },
      chotto: {
        context: 'Una amiga pregunta: ¿qué tal el sábado?',
        translation: 'El sábado no me viene muy bien.',
        literal: 'En cuanto al sábado, un poco…',
        meanings: ['sábado', 'marca el tema: en cuanto a', 'un poco'],
        insightTitle: 'El no nunca se dice',
        insight:
          'La frase se queda a medias, y esa es la respuesta. En japonés el rechazo suele quedar sin decir: ちょっと… con una pausa es una forma cortés de decir que no.',
      },
    },
    toneTitle: 'Informal, cortés o formal',
    toneLede:
      'El japonés cambia según con quién hablas. Cada traducción llega en tres tonos, con una línea sobre cuándo usar cada uno.',
    toneSentence: '¿Vemos una película juntos?',
    toneWhen: {
      casual: 'Amigos cercanos, familia, gente más joven que tú.',
      polite: 'Amigos, compañeros de clase o de trabajo, gente nueva. La opción segura del día a día.',
      formal: 'Clientes, un profesor, alguien muy por encima de ti en el trabajo, una invitación formal.',
    },
    toneInsight:
      'En japonés formal cambia el propio verbo: 見る (ver) se convierte en ご覧になる, otra palabra que eleva a la persona con la que hablas.',
    thanksTitle: '«Gracias», de tres maneras',
    fixTitle: 'También corrige tu japonés',
    fixLede:
      'Escribe en japonés y el Traductor lo pasa a tu idioma. Si algo no está bien, te muestra qué corrigió y por qué.',
    fixTranslation: 'Olvidé los deberes.',
    fixWhy: '忘れる (wasureru, olvidar) lleva を (o) para lo que olvidaste, no が (ga).',
    featuresTitle: 'Lo que hace',
    features: [
      { h: 'En los dos sentidos', p: 'Del español, inglés, francés, alemán, coreano o vietnamita al japonés, y de vuelta.' },
      { h: 'Escríbelo o dilo', p: 'Escribe una frase, pégala o dila en voz alta.' },
      { h: 'Palabra por palabra', p: 'Toca una palabra para ver su significado, su tipo y su función. Un verbo se divide en sus partes.' },
      { h: 'Literal, y qué más', p: 'La frase palabra por palabra, y lo que también podría significar.' },
      { h: 'Tres tonos', p: 'Informal, cortés y formal, con cuándo usar cada uno.' },
      { h: 'Ejemplos, y luego Pruébalo', p: 'Frases de ejemplo a tu nivel JLPT para cada palabra; luego escribe la tuya y recibe una cosa que corregir.' },
    ],
    pricingTitle: 'Lo que cuesta',
    pricing: [
      '**{free} traducciones a la semana son gratis**, se renuevan cada lunes.',
      '**Pro+**, {plus} al mes, las hace ilimitadas. Cancela cuando quieras.',
      'O compra paquetes de créditos que nunca caducan, desde {credits}.',
    ],
    faqTitle: 'Preguntas sobre el Traductor',
    faq: [
      {
        q: '¿El Traductor de Yumo es gratis?',
        a: 'Sí, {free} traducciones a la semana son gratis y se renuevan cada lunes. Pro+ ({plus} al mes) las hace ilimitadas, o puedes comprar paquetes de créditos que nunca caducan.',
      },
      {
        q: '¿En qué se diferencia de un traductor normal?',
        a: 'Te da la traducción y luego la explica: cada palabra con su significado, su tipo y su función, una versión literal, otros significados posibles y la frase en japonés informal, cortés y formal.',
      },
      {
        q: '¿Puede traducir del japonés al español?',
        a: 'Sí. Funciona en los dos sentidos, entre el japonés y el español, inglés, francés, alemán, coreano o vietnamita. Cuando escribes en japonés, también corrige los errores y te dice por qué.',
      },
      {
        q: '¿Muestra romaji y furigana?',
        a: 'Cada frase en japonés viene con su lectura en kana y su romaji, y cada palabra del desglose tiene su propia lectura.',
      },
      {
        q: '¿Necesita cuenta o conexión?',
        a: 'Necesita conexión a internet. En la web, tu primera frase se traduce sin cuenta; después, al iniciar sesión gratis con Apple o Google tienes 3 traducciones a la semana. En la app para iPhone, el diccionario y los widgets funcionan sin conexión y sin cuenta.',
      },
      {
        q: '¿Puedo usarlo en un ordenador o en un teléfono Android?',
        a: 'Sí, en tu navegador, en app.yumo.lol, sin instalar nada. En iPhone está en la app Yumo. La app para Android aún no está en Google Play.',
      },
    ],
  },
  ko: {
    title: '무료 일본어 번역기: 단어 하나하나 설명',
    description:
      '일본어로 번역하고 문장이 어떻게 만들어졌는지 보세요. 단어마다 설명하고, 반말·존댓말·격식체로, 한자·가나·로마자와 함께 보여 줘요. 웹과 iPhone에서.',
    eyebrow: 'Yumo 번역기',
    h1: '단어 하나하나 설명해 주는 일본어 번역기',
    intro: [
      '**Yumo 번역기**는 내 언어로 쓴 문장을 자연스러운 일본어로 바꾸고 한자, 가나, 로마자를 함께 보여 줘요. 그리고 문장이 어떻게 만들어졌는지 알려 줘요. **단어마다 무슨 뜻인지, 왜 거기 있는지**까지요. 일본어를 내 언어로 번역할 수도 있고, 같은 문장을 반말, 존댓말, 격식체로 보여 줘요.',
      '웹 브라우저나 iPhone용 Yumo 앱에서 쓸 수 있어요. 매주 {free}회 번역은 무료예요.',
    ],
    ui: {
      pos: { noun: '명사', verb: '동사', adjective: '형용사', adverb: '부사', particle: '조사', auxiliary: '어미' },
      literal: '직역',
      alsoMeans: '이런 뜻도 돼요',
      parts: '구성',
      breakdown: '문장 분석',
      tone: { casual: '반말', polite: '존댓말', formal: '격식체' },
      toneLabel: '말투',
      prev: '이전 단어',
      next: '다음 단어',
      tapHint: '단어를 탭해 보세요',
      fixIt: '고치기',
      again: '다시 보기',
      whenToUse: '언제 쓰나요',
      fixed: '고침',
      youWrote: '내가 쓴 것',
      youType: '내가 쓴 문장',
      youHear: '들은 말',
      context: '그 전에',
      didYouKnow: '알고 있었나요?',
    },
    examplesTitle: '문장 네 개, 아무도 안 알려 준 네 가지',
    examplesLede:
      '번역은 단어를 알려 주고, 문장 분석은 그 단어가 무슨 일을 하는지 보여 줘요. 번역기가 단어 하나하나 설명해 주는 문장은 이런 거예요.',
    examples: {
      hungry: {
        input: '배고파요.',
        translation: '배고파요.',
        literal: '배가 비었다.',
        meanings: ['배', '주어를 나타내요', '비었다'],
        pieces: ['비다', '과거'],
        insightTitle: '배고픔은 과거형으로 말해요',
        insight:
          '일본어는 空いた, 즉 ‘비었다’라고 말해요. 이미 일어난 변화라서 지금 배가 고프다는 뜻이 돼요. 그리고 ‘나’라는 말이 없어요. 누구 배인지는 말하지 않아도 알거든요.',
      },
      movie: {
        input: '나랑 영화 볼래요?',
        translation: '같이 영화 보지 않을래요?',
        literal: '같이, 영화를, 안 봐요?',
        meanings: ['같이', '영화', '보는 대상을 나타내요', '안 봐요', '질문으로 만들어요'],
        pieces: ['보다', '부정, 공손'],
        insightTitle: '‘안’으로 초대해요',
        insight:
          '일본어는 부정 질문으로 초대해요. ‘안 볼래요?’처럼요. 見たいですか, 즉 ‘보고 싶어요?’라고 물으면 초대라기보다 상대의 바람을 묻는 말처럼 들려요.',
      },
      daijobu: {
        context: '계산대에서: 봉투 필요하세요?',
        translation: '괜찮아요, 필요 없어요.',
        literal: '괜찮습니다.',
        also: ['저는 괜찮아요.', '문제없어요.'],
        meanings: ['괜찮다, 문제없다', '공손한 ‘이다’'],
        insightTitle: '‘괜찮아요’가 거절일 때',
        insight:
          '大丈夫です는 정중하게 거절할 때 써요. 계산대의 봉투, 음료 리필, 자리 양보까지요. 직역하면 ‘괜찮아요’라서 좋다는 뜻으로 오해하기 쉬워요.',
      },
      chotto: {
        context: '친구가 물어요: 토요일 어때?',
        translation: '토요일은 좀 힘들 것 같아.',
        literal: '토요일은 좀…',
        meanings: ['토요일', '주제를 나타내요: ~은/는', '조금, 좀'],
        insightTitle: '거절은 끝까지 말하지 않아요',
        insight:
          '문장이 중간에 끊기는데, 그게 바로 대답이에요. 일본어는 거절을 끝까지 말하지 않는 경우가 많아요. ちょっと… 하고 말을 흐리면 정중한 거절이에요.',
      },
    },
    toneTitle: '반말, 존댓말, 격식체',
    toneLede:
      '일본어는 누구에게 말하느냐에 따라 달라져요. 번역마다 세 가지 말투와 언제 쓰는지가 함께 나와요.',
    toneSentence: '같이 영화 보지 않을래요?',
    toneWhen: {
      casual: '친한 친구, 가족, 나보다 어린 사람.',
      polite: '친구, 학교 친구, 동료, 처음 만난 사람. 일상에서 무난한 선택.',
      formal: '손님, 선생님, 회사에서 한참 윗사람, 공식적인 초대.',
    },
    toneInsight:
      '격식체에서는 동사 자체가 바뀌어요. 見る(보다)가 ご覧になる라는 다른 단어가 되는데, 상대를 높이는 말이에요.',
    thanksTitle: '‘고마워요’를 세 가지로',
    fixTitle: '내 일본어도 고쳐 줘요',
    fixLede:
      '일본어로 쓰면 번역기가 내 언어로 옮겨 줘요. 틀린 데가 있으면 무엇을 왜 고쳤는지 보여 줘요.',
    fixTranslation: '숙제를 깜빡했어요.',
    fixWhy: '忘れる(wasureru, 잊다)는 잊은 대상에 が(ga)가 아니라 を(o)를 써요.',
    featuresTitle: '이런 걸 해요',
    features: [
      { h: '양방향 번역', p: '한국어, 영어, 프랑스어, 독일어, 스페인어, 베트남어에서 일본어로, 그리고 다시 거꾸로.' },
      { h: '입력하거나 말하거나', p: '문장을 쓰거나 붙여 넣거나 소리 내어 말하세요.' },
      { h: '단어 하나하나', p: '단어를 탭하면 뜻, 품사, 문장 속 역할이 나와요. 동사는 조각으로 나눠 보여 줘요.' },
      { h: '직역과 다른 뜻', p: '문장을 단어 그대로 옮긴 직역과, 이런 뜻도 된다는 다른 해석까지.' },
      { h: '세 가지 말투', p: '반말, 존댓말, 격식체와 언제 쓰는지.' },
      { h: '예문, 그리고 써 보기', p: '단어마다 내 JLPT 레벨에 맞는 예문을 보고, 직접 써 보면 고칠 점 하나를 알려 줘요.' },
    ],
    pricingTitle: '가격',
    pricing: [
      '**매주 {free}회 번역은 무료**이고, 월요일마다 초기화돼요.',
      '**Pro+**는 월 {plus}이고 번역이 무제한이에요. 언제든 해지할 수 있어요.',
      '아니면 만료되지 않는 크레딧 팩을 {credits}부터 살 수 있어요.',
    ],
    faqTitle: '번역기 자주 묻는 질문',
    faq: [
      {
        q: 'Yumo 번역기는 무료인가요?',
        a: '네, 매주 {free}회 번역은 무료이고 월요일마다 초기화돼요. Pro+(월 {plus})는 번역이 무제한이고, 만료되지 않는 크레딧 팩을 살 수도 있어요.',
      },
      {
        q: '일반 번역기와 무엇이 다른가요?',
        a: '번역을 보여 준 다음 설명해 줘요. 단어마다 뜻, 품사, 역할을 알려 주고, 직역, 다른 가능한 뜻, 그리고 반말·존댓말·격식체 문장까지 보여 줘요.',
      },
      {
        q: '일본어를 한국어로 번역할 수 있나요?',
        a: '네. 일본어와 한국어, 영어, 프랑스어, 독일어, 스페인어, 베트남어 사이를 양방향으로 번역해요. 일본어로 쓰면 틀린 부분을 고치고 이유도 알려 줘요.',
      },
      {
        q: '로마자와 후리가나도 보여 주나요?',
        a: '모든 일본어 문장에 가나 읽기와 로마자가 함께 나오고, 문장 분석의 단어마다 읽는 법이 따로 있어요.',
      },
      {
        q: '계정이나 인터넷이 필요한가요?',
        a: '인터넷 연결이 필요해요. 웹에서는 첫 문장을 계정 없이 번역할 수 있고, 그다음부터는 Apple 또는 Google로 무료 로그인하면 매주 3회 번역할 수 있어요. iPhone 앱의 사전과 위젯은 오프라인에서 계정 없이 작동해요.',
      },
      {
        q: '컴퓨터나 Android 휴대폰에서도 쓸 수 있나요?',
        a: '네, 설치 없이 브라우저에서 app.yumo.lol로 쓸 수 있어요. iPhone에서는 Yumo 앱에 들어 있어요. Android 앱은 아직 Google Play에 없어요.',
      },
    ],
  },
  vi: {
    title: 'Dịch tiếng Nhật miễn phí: giải thích từng từ',
    description:
      'Dịch sang tiếng Nhật và hiểu cả câu: giải thích từng từ, sắc thái thân mật, lịch sự hay trang trọng, kèm kanji, kana và romaji. Trên web và iPhone.',
    eyebrow: 'Trình dịch Yumo',
    h1: 'Trình dịch tiếng Nhật giải thích từng từ',
    intro: [
      '**Trình dịch Yumo** chuyển một câu trong ngôn ngữ của bạn thành tiếng Nhật tự nhiên, kèm kanji, kana và romaji, rồi cho bạn thấy câu được ghép thế nào: **từng từ, nghĩa là gì và vì sao nó ở đó**. Nó cũng dịch tiếng Nhật sang ngôn ngữ của bạn, và đưa ra cùng một câu ở sắc thái thân mật, lịch sự hay trang trọng.',
      'Dùng trực tuyến ngay trong trình duyệt, hoặc trong app Yumo cho iPhone. Mỗi tuần có {free} lượt dịch miễn phí.',
    ],
    ui: {
      pos: { noun: 'DANH TỪ', verb: 'ĐỘNG TỪ', adjective: 'TÍNH TỪ', adverb: 'TRẠNG TỪ', particle: 'TRỢ TỪ', auxiliary: 'ĐUÔI TỪ' },
      literal: 'DỊCH SÁT TỪNG CHỮ',
      alsoMeans: 'CŨNG CÓ THỂ HIỂU LÀ',
      parts: 'THÀNH PHẦN',
      breakdown: 'PHÂN TÍCH',
      tone: { casual: 'Thân mật', polite: 'Lịch sự', formal: 'Trang trọng' },
      toneLabel: 'SẮC THÁI',
      prev: 'Từ trước',
      next: 'Từ tiếp theo',
      tapHint: 'Chạm vào một từ',
      fixIt: 'Sửa',
      again: 'Xem lại',
      whenToUse: 'KHI NÀO DÙNG',
      fixed: 'Đã sửa',
      youWrote: 'BẠN ĐÃ VIẾT',
      youType: 'BẠN VIẾT',
      youHear: 'BẠN NGHE',
      context: 'TRƯỚC ĐÓ',
      didYouKnow: 'Bạn có biết?',
    },
    examplesTitle: 'Bốn câu, bốn điều chưa ai nói với bạn',
    examplesLede:
      'Bản dịch cho bạn các từ. Phần phân tích cho thấy chúng đang làm gì. Đây là kiểu câu mà Trình dịch giải thích, từng từ một.',
    examples: {
      hungry: {
        input: 'Tôi đói.',
        translation: 'Tôi đói.',
        literal: 'Bụng đã trống rồi.',
        meanings: ['bụng', 'đánh dấu chủ ngữ', 'đã trống'],
        pieces: ['trống, rỗng', 'quá khứ'],
        insightTitle: 'Đói được nói ở thì quá khứ',
        insight:
          'Tiếng Nhật nói 空いた, “đã trống”: một thay đổi đã xảy ra, nên cái đói là ở hiện tại. Và không có từ nào cho “tôi”. Bụng của ai thì ai cũng hiểu.',
      },
      movie: {
        input: 'Bạn có muốn xem phim với mình không?',
        translation: 'Mình cùng xem phim nhé?',
        literal: 'Cùng nhau, phim, (bạn) không xem à?',
        meanings: ['cùng nhau', 'phim', 'đánh dấu thứ được xem', 'không xem', 'biến thành câu hỏi'],
        pieces: ['xem', 'phủ định, lịch sự'],
        insightTitle: 'Rủ rê bằng một chữ “không”',
        insight:
          'Tiếng Nhật rủ bằng câu hỏi phủ định: “không xem à?”. Hỏi 見たいですか, “bạn muốn xem không?”, nghe như hỏi về mong muốn của người ta chứ không phải lời mời.',
      },
      daijobu: {
        context: 'Ở quầy thu ngân: anh chị có cần túi không?',
        translation: 'Không cần đâu, cảm ơn.',
        literal: '(Thế là) ổn rồi.',
        also: ['Tôi ổn.', 'Không sao.'],
        meanings: ['ổn, không sao', '“là”, lịch sự'],
        insightTitle: '“Ổn mà” có thể là không',
        insight:
          '大丈夫です là cách từ chối lịch sự: túi ở quầy thu ngân, thêm đồ uống, một chỗ ngồi. Dịch sát từng chữ là “ổn rồi”, nên rất dễ nghe nhầm thành đồng ý.',
      },
      chotto: {
        context: 'Bạn hỏi: thứ Bảy thì sao?',
        translation: 'Thứ Bảy thì mình hơi bận.',
        literal: 'Thứ Bảy thì hơi…',
        meanings: ['thứ Bảy', 'đánh dấu chủ đề: còn về', 'một chút, hơi'],
        insightTitle: 'Lời từ chối không bao giờ nói hết',
        insight:
          'Câu dừng giữa chừng, và đó chính là câu trả lời. Tiếng Nhật thường để lời từ chối không nói ra: ちょっと… kèm một khoảng lặng là cách từ chối lịch sự.',
      },
    },
    toneTitle: 'Thân mật, lịch sự hay trang trọng',
    toneLede:
      'Tiếng Nhật thay đổi tùy người bạn nói chuyện. Mỗi bản dịch có ba sắc thái, kèm một dòng về khi nào dùng.',
    toneSentence: 'Mình cùng xem phim nhé?',
    toneWhen: {
      casual: 'Bạn thân, gia đình, người nhỏ tuổi hơn bạn.',
      polite: 'Bạn bè, bạn học, đồng nghiệp, người mới quen. Lựa chọn an toàn hằng ngày.',
      formal: 'Khách hàng, thầy cô, cấp trên rất cao ở công ty, lời mời trang trọng.',
    },
    toneInsight:
      'Trong tiếng Nhật trang trọng, chính động từ thay đổi: 見る (xem) thành ご覧になる, một từ khác để tôn người đối diện lên.',
    thanksTitle: '“Cảm ơn” theo ba cách',
    fixTitle: 'Nó cũng sửa tiếng Nhật của bạn',
    fixLede:
      'Viết bằng tiếng Nhật và Trình dịch chuyển sang ngôn ngữ của bạn. Nếu có chỗ sai, nó cho thấy đã sửa gì và vì sao.',
    fixTranslation: 'Tôi quên bài tập về nhà rồi.',
    fixWhy: '忘れる (wasureru, quên) dùng を (o) cho thứ bị quên, không phải が (ga).',
    featuresTitle: 'Nó làm được gì',
    features: [
      { h: 'Hai chiều', p: 'Từ tiếng Việt, Anh, Pháp, Đức, Tây Ban Nha hoặc Hàn sang tiếng Nhật, và ngược lại.' },
      { h: 'Gõ hoặc nói', p: 'Viết một câu, dán vào, hoặc nói thành tiếng.' },
      { h: 'Từng từ một', p: 'Chạm vào một từ để xem nghĩa, từ loại và vai trò. Động từ được tách thành từng phần.' },
      { h: 'Dịch sát và nghĩa khác', p: 'Câu được dịch sát từng chữ, và những nghĩa khác nó có thể mang.' },
      { h: 'Ba sắc thái', p: 'Thân mật, lịch sự và trang trọng, kèm khi nào dùng.' },
      { h: 'Ví dụ, rồi Thử viết', p: 'Câu ví dụ theo cấp JLPT của bạn cho từng từ, rồi tự viết câu của mình và nhận một điểm cần sửa.' },
    ],
    pricingTitle: 'Giá',
    pricing: [
      '**Mỗi tuần {free} lượt dịch miễn phí**, làm mới vào thứ Hai.',
      '**Pro+**, {plus} mỗi tháng, dịch không giới hạn. Hủy bất cứ lúc nào.',
      'Hoặc mua gói tín dụng không bao giờ hết hạn, từ {credits}.',
    ],
    faqTitle: 'Câu hỏi về Trình dịch',
    faq: [
      {
        q: 'Trình dịch Yumo có miễn phí không?',
        a: 'Có, mỗi tuần có {free} lượt dịch miễn phí, làm mới vào thứ Hai. Pro+ ({plus} mỗi tháng) cho dịch không giới hạn, hoặc bạn có thể mua gói tín dụng không bao giờ hết hạn.',
      },
      {
        q: 'Nó khác gì một trình dịch thông thường?',
        a: 'Nó đưa bản dịch rồi giải thích: từng từ với nghĩa, từ loại và vai trò, bản dịch sát từng chữ, các nghĩa khác có thể có, và câu ở sắc thái thân mật, lịch sự, trang trọng.',
      },
      {
        q: 'Nó có dịch tiếng Nhật sang tiếng Việt được không?',
        a: 'Được. Nó dịch hai chiều giữa tiếng Nhật và tiếng Việt, Anh, Pháp, Đức, Tây Ban Nha hoặc Hàn. Khi bạn viết tiếng Nhật, nó còn sửa lỗi và giải thích vì sao.',
      },
      {
        q: 'Có hiện romaji và furigana không?',
        a: 'Mỗi câu tiếng Nhật đều có cách đọc bằng kana và romaji, và mỗi từ trong phần phân tích có cách đọc riêng.',
      },
      {
        q: 'Có cần tài khoản hay mạng không?',
        a: 'Cần kết nối mạng. Trên web, câu đầu tiên được dịch không cần tài khoản; sau đó, đăng nhập miễn phí bằng Apple hoặc Google để có 3 lượt dịch mỗi tuần. Trong ứng dụng iPhone, từ điển và tiện ích dùng được ngoại tuyến, không cần tài khoản.',
      },
      {
        q: 'Có dùng được trên máy tính hay điện thoại Android không?',
        a: 'Có, ngay trong trình duyệt tại app.yumo.lol, không cần cài đặt. Trên iPhone, Trình dịch có trong app Yumo. App Android chưa có trên Google Play.',
      },
    ],
  },
};
