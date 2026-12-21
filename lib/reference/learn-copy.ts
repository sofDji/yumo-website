// Copy for the three discovery pages, in every locale: /learn-japanese,
// /japanese-vocabulary and /japanese-flashcards.
//
// Why these three: they are what someone who does not know Yumo yet types.
// The intent map behind them, by language, strongest first:
//   ko: 일본어 공부, 일본어 공부 앱, 일본어 단어, 일본어 단어장, JLPT 단어,
//       일본어 플래시카드, 일본어 독학
//   vi: học tiếng Nhật, app học tiếng Nhật, từ vựng tiếng Nhật,
//       từ vựng JLPT, flashcard tiếng Nhật, tự học tiếng Nhật
//   en: learn Japanese, Japanese learning app, Japanese vocabulary,
//       Japanese words, JLPT vocabulary, Japanese flashcards, how to learn Japanese
//   fr: apprendre le japonais, application pour apprendre le japonais,
//       vocabulaire japonais, mots japonais, vocabulaire JLPT, flashcards japonais
//   de: Japanisch lernen, App zum Japanisch lernen, japanische Vokabeln,
//       JLPT Vokabeln, Japanisch Karteikarten
//   es: aprender japonés, app para aprender japonés, vocabulario japonés,
//       vocabulario JLPT, tarjetas de japonés
// Korean and Vietnamese come first because that is where Yumo already has a
// name; the copy there is written natively, not translated word for word.
// The widget, translator, kana and N5 pages keep their own intents; these
// pages answer the broader question and link into them.
//
// Placeholders: {n5} N5 word count, {total} total words, {free} free
// translations a week, {price} Yumo Pro's price (localised on the page).
// The intro of each page is the AEO answer: 40 to 60 words that answer the
// query directly, so an answer engine can lift it whole.
import type { Locale } from '../i18n/locales';
import { GUIDE_COPY, type GuidePageKey } from './guide-copy';
import { TRENDS_COPY, type TrendsPageKey } from './trends-copy';
import { ANIME_COPY, type AnimePageKey } from './anime-copy';

export type LearnPageKey =
  | 'learn-japanese'
  | 'japanese-vocabulary'
  | 'japanese-flashcards'
  | GuidePageKey
  | TrendsPageKey
  | AnimePageKey;

interface Qa {
  q: string;
  a: string;
}

export interface LearnCopy {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  /** Short label used when other pages link here. */
  linkLabel: string;
  intro: string;
  sections: { h: string; p: string }[];
  faqTitle: string;
  faq: Qa[];
  app: { title: string; body: string; cta: string };
  webCta: string;
}

const DISCOVERY_COPY: Record<Locale, Record<'learn-japanese' | 'japanese-vocabulary' | 'japanese-flashcards', LearnCopy>> = {
  en: {
    'learn-japanese': {
      title: 'How to Learn Japanese: a Simple Method by Level',
      description:
        'How to learn Japanese without burning out: kana first, then vocabulary by JLPT level, a little every day. Yumo puts a new word on your Lock Screen every few hours.',
      eyebrow: 'Learn Japanese',
      h1: 'How to learn Japanese',
      linkLabel: 'How to learn Japanese',
      intro:
        'To learn Japanese, start with the hiragana and katakana alphabets, then build vocabulary level by level, from JLPT N5 to N1, a little every day rather than in rare long sessions. Yumo helps by putting a new Japanese word on your iPhone Lock Screen every few hours, so you revise each time you check your phone.',
      sections: [
        {
          h: 'Step 1: learn hiragana and katakana',
          p: 'Japanese uses two syllabaries before kanji: hiragana for native words and grammar, katakana for foreign words. Most learners can read both within a few weeks of short daily practice. Yumo includes free hiragana and katakana charts with stroke practice, and the same charts are free on this site.',
        },
        {
          h: 'Step 2: build vocabulary by JLPT level',
          p: 'The JLPT levels give you a ready-made order: N5 is the beginner core of about {n5} words, and each level up to N1 adds the words you actually meet at that stage. Learning in level order means every new word is one you are likely to see again soon, which is what makes it stick.',
        },
        {
          h: 'Step 3: revise a little, very often',
          p: 'Vocabulary is forgotten on a curve: a word seen once is mostly gone within days, a word seen briefly many times stays. That is why Yumo shows a new word on your Lock Screen and Home Screen every few hours instead of asking for a study session. The {n5} N5 words are free; Yumo Pro, a one-time purchase, opens all {total} words from N5 to N1.',
        },
        {
          h: 'Step 4: read real sentences early',
          p: 'Words alone do not teach word order or politeness. Yumo’s translator breaks any Japanese sentence down word by word and shows it in casual, polite and formal Japanese, with {free} free translations a week, so you can check sentences you meet in the wild and learn how the words you know actually combine.',
        },
      ],
      faqTitle: 'Questions about learning Japanese',
      faq: [
        {
          q: 'What is the best app to learn Japanese vocabulary?',
          a: 'It depends on how you study. If you will not sit down for daily lessons, a widget app like Yumo works in the background: a new JLPT word on your Lock Screen every few hours, {n5} N5 words free, meanings in English, French, German, Spanish, Korean and Vietnamese, and no subscription for the words.',
        },
        {
          q: 'How long does it take to learn Japanese?',
          a: 'Reading kana takes weeks. The JLPT N5 vocabulary, about {n5} words, is a realistic first goal over a few months of daily contact. Fluency is a matter of years, which is exactly why a method you keep every day beats an intense one you drop.',
        },
        {
          q: 'Should I learn kanji or vocabulary first?',
          a: 'Vocabulary first, with the kanji inside each word. Yumo shows every word with its kanji, its reading and its meaning together, so you learn the character in the word you will actually use, starting with the free N5 list.',
        },
        {
          q: 'Can I learn Japanese for free?',
          a: 'Yes. In Yumo the widget, the {n5} JLPT N5 words, the kana charts and {free} translations a week are free. Yumo Pro is a one-time {price} purchase that unlocks all {total} words from N5 to N1; it is not a subscription.',
        },
      ],
      app: {
        title: 'Start with the free N5 words',
        body: 'Install Yumo, add the widget, and your Lock Screen starts teaching you Japanese today. The {n5} N5 words and the kana charts are free.',
        cta: 'See Yumo',
      },
      webCta: 'Or use Yumo in your browser',
    },
    'japanese-vocabulary': {
      title: 'Japanese Vocabulary by JLPT Level, N5 to N1',
      description:
        'Japanese vocabulary organised by JLPT level: {n5} free N5 words and {total} words from N5 to N1, with kanji, readings and meanings in six languages.',
      eyebrow: 'Japanese vocabulary',
      h1: 'Japanese vocabulary, level by level',
      linkLabel: 'Japanese vocabulary by level',
      intro:
        'Japanese vocabulary is easiest to learn in JLPT order, from the {n5} beginner words of N5 up to the advanced words of N1. Yumo covers {total} words from N5 to N1, each with its kanji, reading and meaning, and shows them one at a time on your iPhone Lock Screen every few hours. The N5 words are free.',
      sections: [
        {
          h: 'Why learn words in JLPT order',
          p: 'The JLPT levels were built from the words Japanese actually uses at each stage, so N5 words are the ones you meet first in real text and conversation. Learning in that order means no effort wasted on rare words before the common ones are solid, and a clear next step whenever you finish a level.',
        },
        {
          h: 'What each word card shows',
          p: 'Every Yumo word comes with its kanji, how to read it and what it means, in English, French, German, Spanish, Korean or Vietnamese. You see the whole word the way it appears in real Japanese, not a romaji approximation, from the very first day.',
        },
        {
          h: 'How the words reach you',
          p: 'Instead of a list you have to open, Yumo puts the current word on your Lock Screen and Home Screen and changes it every few hours. You read it each time you pick up your phone, which is the repetition vocabulary needs, without a review session to schedule or skip.',
        },
      ],
      faqTitle: 'Questions about Japanese vocabulary',
      faq: [
        {
          q: 'How many Japanese words do I need to know?',
          a: 'About {n5} words cover JLPT N5, the beginner core. Everyday conversation starts feeling possible around N4 to N3, and Yumo’s full set of {total} words from N5 to N1 covers reading most non-specialist Japanese.',
        },
        {
          q: 'Where can I find a JLPT vocabulary list?',
          a: 'The full JLPT N5 word list, all {n5} words with readings and meanings, is free on this site, and the app carries the same words on your Lock Screen. Yumo Pro, a one-time purchase, adds N4 to N1.',
        },
        {
          q: 'Are the meanings available in my language?',
          a: 'Yes. Yumo gives word meanings in English, French, German, Spanish, Korean and Vietnamese, in the app and on the web at app.yumo.lol.',
        },
      ],
      app: {
        title: 'Put the next word on your Lock Screen',
        body: 'The {n5} N5 words are free in Yumo, with the widget, the kana charts and {free} translations a week. Pro opens all {total} words with one purchase.',
        cta: 'See Yumo',
      },
      webCta: 'Or browse the dictionary on the web',
    },
    'japanese-flashcards': {
      title: 'Japanese Flashcards, Without the Review Pile-Up',
      description:
        'Japanese flashcards work, until reviews pile up. Yumo is the alternative: a new JLPT word on your Lock Screen every few hours, {n5} N5 words free, no deck to maintain.',
      eyebrow: 'Japanese flashcards',
      h1: 'Japanese flashcards, and the widget alternative',
      linkLabel: 'Japanese flashcards',
      intro:
        'Japanese flashcards are effective because they repeat words before you forget them, but they depend on you opening the app for review sessions, and missed days pile up. Yumo takes the same repetition and moves it to your iPhone Lock Screen: a new JLPT word every few hours, {n5} N5 words free, nothing to catch up on.',
      sections: [
        {
          h: 'Why flashcards work, and where they break',
          p: 'Repetition spaced over time is the proven way to memorise vocabulary. The weak point is human, not scientific: sessions get skipped, the due pile grows, and opening the app starts to feel like a debt. Many learners quit with a deck half learned.',
        },
        {
          h: 'The same repetition, on your Lock Screen',
          p: 'Yumo shows one word at a time, kanji, reading and meaning, on the Lock Screen and Home Screen, and changes it every few hours. You meet each word many times in passing, which is the exposure flashcards try to schedule, without deciding to study and without a backlog when life gets busy.',
        },
        {
          h: 'Flashcards or widget: which fits you',
          p: 'Choose flashcards if you enjoy review sessions and want to memorise a precise list for an exam date. Choose the widget if you want vocabulary to grow in the background every day, in JLPT order from N5 to N1, with meanings in six languages and a translator that explains real sentences word by word.',
        },
      ],
      faqTitle: 'Questions about Japanese flashcards',
      faq: [
        {
          q: 'What is the best Japanese flashcard app?',
          a: 'The best one is the one you open every day. If review sessions keep slipping, try the widget approach instead: Yumo puts a new JLPT word on your Lock Screen every few hours, the {n5} N5 words are free, and there is no pile of due cards waiting for you.',
        },
        {
          q: 'Does Yumo replace flashcards for the JLPT?',
          a: 'Yumo covers {total} words from N5 to N1 in level order, which is the vocabulary the JLPT tests. It builds recognition through constant exposure rather than tested recall, so some learners pair it with flashcards before an exam and use the widget the rest of the year.',
        },
        {
          q: 'Is there a free way to try it?',
          a: 'Yes. The widget, the {n5} N5 words, the hiragana and katakana charts and {free} translations a week are free. Yumo Pro is a one-time {price} purchase for all {total} words, not a subscription.',
        },
      ],
      app: {
        title: 'Try the word on your Lock Screen',
        body: 'Install Yumo and add the widget: a new Japanese word every few hours, starting with the free N5 set. No deck, no due pile.',
        cta: 'See Yumo',
      },
      webCta: 'Or use Yumo in your browser',
    },
  },
  fr: {
    'learn-japanese': {
      title: 'Comment apprendre le japonais : une méthode simple par niveau',
      description:
        'Comment apprendre le japonais sans s’épuiser : les kana d’abord, puis le vocabulaire par niveau JLPT, un peu chaque jour. Yumo affiche un mot nouveau sur votre écran verrouillé.',
      eyebrow: 'Apprendre le japonais',
      h1: 'Comment apprendre le japonais',
      linkLabel: 'Comment apprendre le japonais',
      intro:
        'Pour apprendre le japonais, commencez par les alphabets hiragana et katakana, puis construisez votre vocabulaire niveau par niveau, du JLPT N5 au N1, un peu chaque jour plutôt qu’en longues sessions rares. Yumo vous aide en affichant un mot japonais nouveau sur l’écran verrouillé de votre iPhone toutes les quelques heures.',
      sections: [
        {
          h: 'Étape 1 : apprendre les hiragana et les katakana',
          p: 'Le japonais utilise deux syllabaires avant les kanji : les hiragana pour les mots japonais et la grammaire, les katakana pour les mots étrangers. La plupart des apprenants lisent les deux en quelques semaines de pratique quotidienne courte. Yumo inclut des tableaux hiragana et katakana gratuits avec l’ordre des traits, aussi disponibles gratuitement sur ce site.',
        },
        {
          h: 'Étape 2 : construire le vocabulaire par niveau JLPT',
          p: 'Les niveaux JLPT donnent un ordre tout prêt : le N5 est le socle débutant d’environ {n5} mots, et chaque niveau jusqu’au N1 ajoute les mots que vous rencontrez vraiment à cette étape. Apprendre dans cet ordre, c’est ne jamais gaspiller d’effort sur des mots rares avant que les mots courants soient solides.',
        },
        {
          h: 'Étape 3 : réviser un peu, très souvent',
          p: 'Le vocabulaire s’oublie vite : un mot vu une fois a presque disparu en quelques jours, un mot vu brièvement souvent reste. C’est pour cela que Yumo affiche un mot nouveau sur votre écran verrouillé et votre écran d’accueil toutes les quelques heures, au lieu de demander une session de révision. Les {n5} mots du N5 sont gratuits ; Yumo Pro, en achat unique, ouvre les {total} mots du N5 au N1.',
        },
        {
          h: 'Étape 4 : lire de vraies phrases tôt',
          p: 'Les mots seuls n’apprennent ni l’ordre des mots ni la politesse. Le traducteur Yumo décompose chaque phrase japonaise mot à mot et la montre en japonais familier, poli et formel, avec {free} traductions gratuites par semaine, pour vérifier les phrases que vous croisez et voir comment vos mots se combinent vraiment.',
        },
      ],
      faqTitle: 'Questions sur l’apprentissage du japonais',
      faq: [
        {
          q: 'Quelle est la meilleure application pour apprendre le vocabulaire japonais ?',
          a: 'Cela dépend de votre façon d’étudier. Si vous ne vous asseyez pas pour des leçons quotidiennes, une application widget comme Yumo travaille en arrière-plan : un mot JLPT nouveau sur l’écran verrouillé toutes les quelques heures, {n5} mots N5 gratuits, des sens en français, anglais, allemand, espagnol, coréen et vietnamien, et aucun abonnement pour les mots.',
        },
        {
          q: 'Combien de temps faut-il pour apprendre le japonais ?',
          a: 'Lire les kana prend quelques semaines. Le vocabulaire du JLPT N5, environ {n5} mots, est un premier objectif réaliste en quelques mois de contact quotidien. L’aisance est une affaire d’années, d’où l’intérêt d’une méthode tenue chaque jour plutôt qu’intense puis abandonnée.',
        },
        {
          q: 'Faut-il apprendre les kanji ou le vocabulaire d’abord ?',
          a: 'Le vocabulaire d’abord, avec le kanji dans chaque mot. Yumo montre chaque mot avec son kanji, sa lecture et son sens ensemble, pour apprendre le caractère dans le mot que vous utiliserez vraiment, en commençant par la liste N5 gratuite.',
        },
        {
          q: 'Peut-on apprendre le japonais gratuitement ?',
          a: 'Oui. Dans Yumo, le widget, les {n5} mots du JLPT N5, les tableaux de kana et {free} traductions par semaine sont gratuits. Yumo Pro est un achat unique de {price} qui débloque les {total} mots du N5 au N1 ; ce n’est pas un abonnement.',
        },
      ],
      app: {
        title: 'Commencez avec les mots N5 gratuits',
        body: 'Installez Yumo, ajoutez le widget, et votre écran verrouillé commence à vous apprendre le japonais dès aujourd’hui. Les {n5} mots N5 et les tableaux de kana sont gratuits.',
        cta: 'Voir Yumo',
      },
      webCta: 'Ou utilisez Yumo dans votre navigateur',
    },
    'japanese-vocabulary': {
      title: 'Vocabulaire japonais par niveau JLPT, du N5 au N1',
      description:
        'Le vocabulaire japonais organisé par niveau JLPT : {n5} mots N5 gratuits et {total} mots du N5 au N1, avec kanji, lectures et sens en six langues.',
      eyebrow: 'Vocabulaire japonais',
      h1: 'Le vocabulaire japonais, niveau par niveau',
      linkLabel: 'Vocabulaire japonais par niveau',
      intro:
        'Le vocabulaire japonais s’apprend le plus facilement dans l’ordre JLPT, des {n5} mots débutants du N5 jusqu’aux mots avancés du N1. Yumo couvre {total} mots du N5 au N1, chacun avec son kanji, sa lecture et son sens, affichés un par un sur l’écran verrouillé de votre iPhone toutes les quelques heures. Les mots N5 sont gratuits.',
      sections: [
        {
          h: 'Pourquoi apprendre les mots dans l’ordre JLPT',
          p: 'Les niveaux JLPT sont construits à partir des mots que le japonais utilise vraiment à chaque étape : les mots N5 sont ceux que vous rencontrez d’abord dans les textes et les conversations. Apprendre dans cet ordre évite de gaspiller son effort sur des mots rares, et donne toujours une prochaine étape claire.',
        },
        {
          h: 'Ce que montre chaque carte de mot',
          p: 'Chaque mot Yumo vient avec son kanji, sa lecture et son sens, en français, anglais, allemand, espagnol, coréen ou vietnamien. Vous voyez le mot entier tel qu’il apparaît dans le vrai japonais, pas une approximation en romaji, dès le premier jour.',
        },
        {
          h: 'Comment les mots viennent à vous',
          p: 'Au lieu d’une liste à ouvrir, Yumo place le mot du moment sur votre écran verrouillé et votre écran d’accueil et le change toutes les quelques heures. Vous le lisez chaque fois que vous prenez votre téléphone : c’est la répétition dont le vocabulaire a besoin, sans session à planifier ni à rattraper.',
        },
      ],
      faqTitle: 'Questions sur le vocabulaire japonais',
      faq: [
        {
          q: 'Combien de mots japonais faut-il connaître ?',
          a: 'Environ {n5} mots couvrent le JLPT N5, le socle débutant. La conversation quotidienne devient envisageable vers le N4 et le N3, et l’ensemble complet de Yumo, {total} mots du N5 au N1, couvre la lecture de la plupart des textes japonais non spécialisés.',
        },
        {
          q: 'Où trouver une liste de vocabulaire JLPT ?',
          a: 'La liste complète des mots du JLPT N5, les {n5} mots avec lectures et sens, est gratuite sur ce site, et l’application affiche les mêmes mots sur votre écran verrouillé. Yumo Pro, en achat unique, ajoute le N4 au N1.',
        },
        {
          q: 'Les sens sont-ils disponibles dans ma langue ?',
          a: 'Oui. Yumo donne le sens des mots en français, anglais, allemand, espagnol, coréen et vietnamien, dans l’application et sur le web à app.yumo.lol.',
        },
      ],
      app: {
        title: 'Mettez le prochain mot sur votre écran verrouillé',
        body: 'Les {n5} mots N5 sont gratuits dans Yumo, avec le widget, les tableaux de kana et {free} traductions par semaine. Pro ouvre les {total} mots en un seul achat.',
        cta: 'Voir Yumo',
      },
      webCta: 'Ou parcourez le dictionnaire sur le web',
    },
    'japanese-flashcards': {
      title: 'Flashcards japonais, sans la pile de révisions en retard',
      description:
        'Les flashcards japonais marchent, jusqu’à ce que les révisions s’accumulent. Yumo est l’alternative : un mot JLPT nouveau sur l’écran verrouillé toutes les quelques heures, {n5} mots N5 gratuits.',
      eyebrow: 'Flashcards japonais',
      h1: 'Les flashcards japonais, et l’alternative widget',
      linkLabel: 'Flashcards japonais',
      intro:
        'Les flashcards japonais sont efficaces parce qu’elles répètent les mots avant l’oubli, mais elles dépendent de sessions de révision dans l’application, et les jours manqués s’accumulent. Yumo prend la même répétition et la déplace sur l’écran verrouillé de votre iPhone : un mot JLPT nouveau toutes les quelques heures, {n5} mots N5 gratuits, rien à rattraper.',
      sections: [
        {
          h: 'Pourquoi les flashcards marchent, et où elles cassent',
          p: 'La répétition espacée dans le temps est la méthode prouvée pour mémoriser du vocabulaire. Le point faible est humain, pas scientifique : les sessions sautent, la pile à réviser grandit, et ouvrir l’application ressemble à une dette. Beaucoup abandonnent avec un paquet à moitié appris.',
        },
        {
          h: 'La même répétition, sur votre écran verrouillé',
          p: 'Yumo affiche un mot à la fois, kanji, lecture et sens, sur l’écran verrouillé et l’écran d’accueil, et le change toutes les quelques heures. Vous croisez chaque mot souvent, au passage : c’est l’exposition que les flashcards essaient de planifier, sans décider d’étudier et sans retard quand la vie s’accélère.',
        },
        {
          h: 'Flashcards ou widget : lequel vous convient',
          p: 'Choisissez les flashcards si vous aimez les sessions de révision et voulez mémoriser une liste précise pour une date d’examen. Choisissez le widget si vous voulez que le vocabulaire grandisse en arrière-plan chaque jour, dans l’ordre JLPT du N5 au N1, avec des sens en six langues et un traducteur qui explique les vraies phrases mot à mot.',
        },
      ],
      faqTitle: 'Questions sur les flashcards japonais',
      faq: [
        {
          q: 'Quelle est la meilleure application de flashcards japonais ?',
          a: 'La meilleure est celle que vous ouvrez chaque jour. Si les sessions de révision glissent sans cesse, essayez l’approche widget : Yumo met un mot JLPT nouveau sur votre écran verrouillé toutes les quelques heures, les {n5} mots N5 sont gratuits, et aucune pile de cartes en retard ne vous attend.',
        },
        {
          q: 'Yumo remplace-t-il les flashcards pour le JLPT ?',
          a: 'Yumo couvre {total} mots du N5 au N1 dans l’ordre des niveaux, soit le vocabulaire que le JLPT teste. Il construit la reconnaissance par exposition constante plutôt que par rappel testé : certains apprenants le combinent avec des flashcards avant un examen et gardent le widget le reste de l’année.',
        },
        {
          q: 'Peut-on essayer gratuitement ?',
          a: 'Oui. Le widget, les {n5} mots N5, les tableaux hiragana et katakana et {free} traductions par semaine sont gratuits. Yumo Pro est un achat unique de {price} pour les {total} mots, pas un abonnement.',
        },
      ],
      app: {
        title: 'Essayez le mot sur votre écran verrouillé',
        body: 'Installez Yumo et ajoutez le widget : un mot japonais nouveau toutes les quelques heures, en commençant par l’ensemble N5 gratuit. Pas de paquet, pas de pile en retard.',
        cta: 'Voir Yumo',
      },
      webCta: 'Ou utilisez Yumo dans votre navigateur',
    },
  },
  ko: {
    'learn-japanese': {
      title: '일본어 공부 방법: 레벨별로 차근차근',
      description:
        '일본어 독학, 지치지 않는 방법: 히라가나와 가타카나부터, JLPT 레벨별 단어까지 매일 조금씩. Yumo는 몇 시간마다 잠금 화면에 새 일본어 단어를 띄워 줘요.',
      eyebrow: '일본어 공부',
      h1: '일본어 공부, 어떻게 시작할까요?',
      linkLabel: '일본어 공부 방법',
      intro:
        '일본어 공부는 히라가나와 가타카나를 익히는 것부터 시작해서, JLPT N5부터 N1까지 레벨별로 단어를 쌓아 가는 게 가장 확실해요. 길게 몰아서 하기보다 매일 조금씩 보는 쪽이 오래 갑니다. Yumo는 몇 시간마다 iPhone 잠금 화면에 새 일본어 단어를 띄워서, 휴대폰을 볼 때마다 자연스럽게 복습하게 해 줘요.',
      sections: [
        {
          h: '1단계: 히라가나와 가타카나 익히기',
          p: '일본어는 한자보다 먼저 두 가지 가나가 있어요. 히라가나는 일본어 고유 단어와 문법에, 가타카나는 외래어에 쓰입니다. 매일 짧게 연습하면 몇 주 안에 둘 다 읽을 수 있어요. Yumo에는 획순 연습이 있는 히라가나·가타카나 표가 무료로 들어 있고, 이 사이트에서도 무료로 볼 수 있어요.',
        },
        {
          h: '2단계: JLPT 레벨 순서로 단어 쌓기',
          p: 'JLPT 레벨은 단어 공부 순서를 정해 줘요. N5는 약 {n5}개의 기초 단어이고, N1까지 올라갈수록 그 단계에서 실제로 만나는 단어가 더해집니다. 이 순서로 외우면 자주 쓰는 단어가 탄탄해지기 전에 드문 단어에 힘을 쓸 일이 없어요.',
        },
        {
          h: '3단계: 조금씩, 자주 보기',
          p: '단어는 금방 잊혀요. 한 번 본 단어는 며칠이면 거의 사라지지만, 짧게 자주 본 단어는 남아요. 그래서 Yumo는 공부 시간을 따로 내라고 하지 않고, 몇 시간마다 잠금 화면과 홈 화면에 새 단어를 띄웁니다. N5 단어 {n5}개는 무료이고, 한 번만 결제하는 Yumo Pro로 N5부터 N1까지 {total}개 단어를 모두 열 수 있어요.',
        },
        {
          h: '4단계: 진짜 문장을 일찍 읽기',
          p: '단어만으로는 어순이나 경어를 배울 수 없어요. Yumo 번역기는 일본어 문장을 단어별로 풀어서 설명하고, 반말·정중한 말·격식체 세 가지로 보여 줍니다. 일주일에 {free}번 무료로 번역할 수 있어서, 일상에서 만난 문장을 확인하며 단어가 실제로 어떻게 이어지는지 배울 수 있어요.',
        },
      ],
      faqTitle: '일본어 공부에 대해 자주 묻는 질문',
      faq: [
        {
          q: '일본어 단어 공부 앱, 뭐가 좋을까요?',
          a: '공부 방식에 따라 달라요. 매일 앉아서 공부하기 어렵다면 Yumo 같은 위젯 앱이 배경에서 일해 줘요. 몇 시간마다 잠금 화면에 새 JLPT 단어가 뜨고, N5 단어 {n5}개가 무료이며, 뜻은 한국어·영어·프랑스어·독일어·스페인어·베트남어로 볼 수 있고, 단어에는 구독이 없어요.',
        },
        {
          q: '일본어를 배우는 데 얼마나 걸릴까요?',
          a: '가나를 읽는 데는 몇 주면 돼요. 약 {n5}개의 JLPT N5 단어는 매일 접하면 몇 달 안에 닿을 수 있는 첫 목표예요. 유창해지는 건 몇 년 단위라서, 강하게 했다가 그만두는 방법보다 매일 이어지는 방법이 이겨요.',
        },
        {
          q: '한자부터 외울까요, 단어부터 외울까요?',
          a: '단어부터, 단어 속 한자와 함께 외우는 게 좋아요. Yumo는 모든 단어를 한자·읽는 법·뜻과 함께 보여 줘서, 실제로 쓸 단어 안에서 한자를 배우게 돼요. 무료 N5 목록부터 시작하면 됩니다.',
        },
        {
          q: '일본어를 무료로 공부할 수 있나요?',
          a: '네. Yumo에서는 위젯, JLPT N5 단어 {n5}개, 가나표, 일주일 {free}번 번역이 무료예요. Yumo Pro는 {price} 한 번 결제로 N5부터 N1까지 {total}개 단어를 여는 방식이고, 구독이 아니에요.',
        },
      ],
      app: {
        title: '무료 N5 단어부터 시작하세요',
        body: 'Yumo를 설치하고 위젯을 추가하면, 오늘부터 잠금 화면이 일본어를 가르쳐 줘요. N5 단어 {n5}개와 가나표는 무료예요.',
        cta: 'Yumo 보기',
      },
      webCta: '브라우저에서 Yumo 쓰기',
    },
    'japanese-vocabulary': {
      title: '일본어 단어, JLPT 레벨별로 N5부터 N1까지',
      description:
        'JLPT 레벨별로 정리한 일본어 단어장: 무료 N5 단어 {n5}개부터 N5~N1 {total}개까지, 한자·읽는 법·한국어 뜻과 함께.',
      eyebrow: '일본어 단어',
      h1: '일본어 단어, 레벨별로 외우기',
      linkLabel: '레벨별 일본어 단어',
      intro:
        '일본어 단어는 JLPT 순서로 외우는 게 가장 쉬워요. N5의 기초 단어 {n5}개부터 N1의 고급 단어까지요. Yumo는 N5부터 N1까지 {total}개 단어를 한자·읽는 법·뜻과 함께 담고, 몇 시간마다 iPhone 잠금 화면에 하나씩 띄워 줘요. N5 단어는 무료예요.',
      sections: [
        {
          h: '왜 JLPT 순서로 외워야 할까요?',
          p: 'JLPT 레벨은 각 단계에서 실제로 쓰이는 단어로 만들어졌어요. 그래서 N5 단어는 실제 글과 대화에서 가장 먼저 만나는 단어예요. 이 순서로 외우면 드문 단어에 힘을 낭비하지 않고, 레벨을 마칠 때마다 다음 단계가 분명해요.',
        },
        {
          h: '단어 카드에 뭐가 보일까요?',
          p: 'Yumo의 모든 단어는 한자, 읽는 법, 뜻이 함께 나와요. 뜻은 한국어·영어·프랑스어·독일어·스페인어·베트남어 중에서 고를 수 있어요. 로마자 근사치가 아니라, 첫날부터 실제 일본어에 나오는 모습 그대로 단어를 보게 돼요.',
        },
        {
          h: '단어가 어떻게 찾아올까요?',
          p: '열어서 봐야 하는 목록 대신, Yumo는 지금 외울 단어를 잠금 화면과 홈 화면에 올려 두고 몇 시간마다 바꿔요. 휴대폰을 들 때마다 읽게 되니, 단어 암기에 필요한 반복이 복습 시간을 따로 잡지 않아도 일어나요.',
        },
      ],
      faqTitle: '일본어 단어에 대해 자주 묻는 질문',
      faq: [
        {
          q: '일본어 단어는 몇 개나 알아야 할까요?',
          a: '약 {n5}개면 JLPT N5, 즉 기초를 덮어요. 일상 대화는 N4~N3쯤부터 가능해지기 시작하고, Yumo의 전체 {total}개 단어(N5~N1)는 전문 분야가 아닌 일본어 글 대부분을 읽는 데 닿아요.',
        },
        {
          q: 'JLPT 단어 목록은 어디서 볼 수 있나요?',
          a: 'JLPT N5 단어 전체 목록, {n5}개 단어의 읽는 법과 뜻이 이 사이트에 무료로 있어요. 앱에서는 같은 단어가 잠금 화면에 떠요. 한 번만 결제하는 Yumo Pro로 N4부터 N1까지 더할 수 있어요.',
        },
        {
          q: '뜻을 한국어로 볼 수 있나요?',
          a: '네. Yumo는 단어 뜻을 한국어·영어·프랑스어·독일어·스페인어·베트남어로 보여 줘요. 앱에서도, 웹 app.yumo.lol에서도요.',
        },
      ],
      app: {
        title: '다음 단어를 잠금 화면에 올리세요',
        body: 'Yumo에서 N5 단어 {n5}개는 무료예요. 위젯, 가나표, 일주일 {free}번 번역까지요. Pro는 한 번 결제로 {total}개 단어를 모두 열어요.',
        cta: 'Yumo 보기',
      },
      webCta: '웹에서 사전 둘러보기',
    },
    'japanese-flashcards': {
      title: '일본어 플래시카드, 복습이 밀리지 않는 방법',
      description:
        '일본어 플래시카드는 효과가 있지만 복습이 밀리기 쉬워요. Yumo는 대안이에요: 몇 시간마다 잠금 화면에 새 JLPT 단어, 무료 N5 단어 {n5}개, 외울 덱 관리 없이.',
      eyebrow: '일본어 플래시카드',
      h1: '일본어 플래시카드, 그리고 위젯이라는 대안',
      linkLabel: '일본어 플래시카드',
      intro:
        '일본어 플래시카드는 잊기 전에 단어를 반복시켜 줘서 효과가 좋아요. 다만 앱을 열어 복습하는 습관에 기대고, 빠진 날이 쌓이면 밀린 카드가 부담이 돼요. Yumo는 같은 반복을 iPhone 잠금 화면으로 옮겼어요. 몇 시간마다 새 JLPT 단어가 뜨고, N5 단어 {n5}개는 무료이며, 따라잡을 복습이 없어요.',
      sections: [
        {
          h: '플래시카드가 통하는 이유, 그리고 무너지는 지점',
          p: '시간을 두고 반복하는 건 단어 암기의 검증된 방법이에요. 약한 고리는 과학이 아니라 사람이에요. 복습을 건너뛰고, 밀린 카드가 늘고, 앱을 여는 일이 빚처럼 느껴져요. 많은 사람이 덱을 절반만 외우고 그만둬요.',
        },
        {
          h: '같은 반복을 잠금 화면에서',
          p: 'Yumo는 한 번에 단어 하나를 한자·읽는 법·뜻과 함께 잠금 화면과 홈 화면에 보여 주고, 몇 시간마다 바꿔요. 각 단어를 지나가며 자주 만나게 되는데, 이게 플래시카드가 일정으로 만들려는 노출이에요. 공부하겠다고 결심할 필요도, 바쁠 때 밀릴 복습도 없어요.',
        },
        {
          h: '플래시카드와 위젯, 뭐가 맞을까요?',
          p: '복습 시간을 즐기고 시험 날짜에 맞춰 정해진 목록을 외우고 싶다면 플래시카드가 맞아요. 매일 배경에서 단어가 쌓이길 원한다면 위젯이 맞아요. N5부터 N1까지 JLPT 순서로, 여섯 개 언어의 뜻과 진짜 문장을 단어별로 풀어 주는 번역기까지 함께요.',
        },
      ],
      faqTitle: '일본어 플래시카드에 대해 자주 묻는 질문',
      faq: [
        {
          q: '일본어 플래시카드 앱은 뭐가 제일 좋을까요?',
          a: '매일 여는 앱이 제일 좋아요. 복습이 자꾸 밀린다면 위젯 방식을 써 보세요. Yumo는 몇 시간마다 잠금 화면에 새 JLPT 단어를 띄우고, N5 단어 {n5}개가 무료이며, 밀린 카드 더미가 기다리지 않아요.',
        },
        {
          q: 'JLPT 준비에 Yumo가 플래시카드를 대신할 수 있나요?',
          a: 'Yumo는 N5부터 N1까지 {total}개 단어를 레벨 순서로 담아서, JLPT가 시험하는 단어를 덮어요. 테스트형 회상보다 꾸준한 노출로 익숙해지는 방식이라, 시험 전에는 플래시카드와 함께 쓰고 나머지 기간에는 위젯만 쓰는 학습자도 있어요.',
        },
        {
          q: '무료로 써 볼 수 있나요?',
          a: '네. 위젯, N5 단어 {n5}개, 히라가나·가타카나 표, 일주일 {free}번 번역이 무료예요. Yumo Pro는 {price} 한 번 결제로 {total}개 단어를 여는 방식이고 구독이 아니에요.',
        },
      ],
      app: {
        title: '잠금 화면의 단어를 써 보세요',
        body: 'Yumo를 설치하고 위젯을 추가하세요. 무료 N5 단어부터, 몇 시간마다 새 일본어 단어가 떠요. 덱도, 밀린 복습도 없이요.',
        cta: 'Yumo 보기',
      },
      webCta: '브라우저에서 Yumo 쓰기',
    },
  },
  vi: {
    'learn-japanese': {
      title: 'Cách học tiếng Nhật: lộ trình đơn giản theo cấp độ',
      description:
        'Cách tự học tiếng Nhật mà không nản: học kana trước, rồi từ vựng theo cấp độ JLPT, mỗi ngày một ít. Yumo đưa một từ mới lên màn hình khóa sau mỗi vài giờ.',
      eyebrow: 'Học tiếng Nhật',
      h1: 'Cách học tiếng Nhật',
      linkLabel: 'Cách học tiếng Nhật',
      intro:
        'Để học tiếng Nhật, hãy bắt đầu với bảng chữ hiragana và katakana, rồi xây vốn từ vựng theo từng cấp độ, từ JLPT N5 đến N1, mỗi ngày một ít thay vì học dồn hiếm hoi. Yumo hỗ trợ bằng cách đưa một từ tiếng Nhật mới lên màn hình khóa iPhone sau mỗi vài giờ, để bạn ôn mỗi lần cầm điện thoại.',
      sections: [
        {
          h: 'Bước 1: học hiragana và katakana',
          p: 'Tiếng Nhật dùng hai bảng chữ trước kanji: hiragana cho từ gốc Nhật và ngữ pháp, katakana cho từ ngoại lai. Hầu hết người học đọc được cả hai trong vài tuần luyện tập ngắn mỗi ngày. Yumo có bảng hiragana và katakana miễn phí kèm luyện nét viết, và hai bảng này cũng miễn phí ngay trên trang web này.',
        },
        {
          h: 'Bước 2: xây từ vựng theo cấp độ JLPT',
          p: 'Các cấp độ JLPT cho bạn sẵn một thứ tự: N5 là nền tảng cơ bản khoảng {n5} từ, và mỗi cấp độ lên tới N1 bổ sung đúng những từ bạn thực sự gặp ở giai đoạn đó. Học theo thứ tự này nghĩa là không tốn sức cho từ hiếm trước khi từ thông dụng đã vững.',
        },
        {
          h: 'Bước 3: ôn một ít, nhưng thật thường xuyên',
          p: 'Từ vựng bị quên rất nhanh: từ chỉ gặp một lần gần như biến mất sau vài ngày, còn từ gặp ngắn gọn nhiều lần thì ở lại. Vì vậy Yumo hiển thị một từ mới trên màn hình khóa và màn hình chính sau mỗi vài giờ, thay vì đòi bạn ngồi vào một buổi học. {n5} từ N5 là miễn phí; Yumo Pro, mua một lần, mở toàn bộ {total} từ từ N5 đến N1.',
        },
        {
          h: 'Bước 4: đọc câu thật từ sớm',
          p: 'Chỉ học từ thì không học được trật tự câu hay cách nói lịch sự. Trình dịch của Yumo tách từng câu tiếng Nhật theo từng từ và hiển thị ở ba mức thân mật, lịch sự và trang trọng, với {free} lượt dịch miễn phí mỗi tuần, để bạn kiểm tra những câu gặp ngoài đời và thấy các từ mình biết kết hợp với nhau ra sao.',
        },
      ],
      faqTitle: 'Câu hỏi về việc học tiếng Nhật',
      faq: [
        {
          q: 'App học từ vựng tiếng Nhật nào tốt?',
          a: 'Tùy cách bạn học. Nếu bạn khó ngồi học mỗi ngày, một app tiện ích như Yumo sẽ làm việc ở nền: một từ JLPT mới trên màn hình khóa sau mỗi vài giờ, {n5} từ N5 miễn phí, nghĩa bằng tiếng Việt, tiếng Anh, tiếng Pháp, tiếng Đức, tiếng Tây Ban Nha và tiếng Hàn, và phần từ vựng không có gói đăng ký.',
        },
        {
          q: 'Học tiếng Nhật mất bao lâu?',
          a: 'Đọc được kana chỉ mất vài tuần. Vốn từ JLPT N5, khoảng {n5} từ, là mục tiêu đầu tiên khả thi trong vài tháng tiếp xúc mỗi ngày. Thành thạo là chuyện nhiều năm, nên phương pháp duy trì được mỗi ngày thắng phương pháp học nặng rồi bỏ.',
        },
        {
          q: 'Nên học kanji trước hay từ vựng trước?',
          a: 'Từ vựng trước, kèm kanji nằm trong từng từ. Yumo hiển thị mỗi từ cùng kanji, cách đọc và nghĩa, để bạn học chữ ngay trong từ mình sẽ dùng thật, bắt đầu từ danh sách N5 miễn phí.',
        },
        {
          q: 'Có học tiếng Nhật miễn phí được không?',
          a: 'Được. Trong Yumo, tiện ích, {n5} từ JLPT N5, bảng kana và {free} lượt dịch mỗi tuần đều miễn phí. Yumo Pro là khoản mua một lần {price} mở toàn bộ {total} từ từ N5 đến N1; đó không phải gói đăng ký.',
        },
      ],
      app: {
        title: 'Bắt đầu với các từ N5 miễn phí',
        body: 'Cài Yumo, thêm tiện ích, và màn hình khóa của bạn bắt đầu dạy tiếng Nhật ngay hôm nay. {n5} từ N5 và bảng kana đều miễn phí.',
        cta: 'Xem Yumo',
      },
      webCta: 'Hoặc dùng Yumo trên trình duyệt',
    },
    'japanese-vocabulary': {
      title: 'Từ vựng tiếng Nhật theo cấp độ JLPT, từ N5 đến N1',
      description:
        'Từ vựng tiếng Nhật sắp xếp theo cấp độ JLPT: {n5} từ N5 miễn phí và {total} từ từ N5 đến N1, kèm kanji, cách đọc và nghĩa tiếng Việt.',
      eyebrow: 'Từ vựng tiếng Nhật',
      h1: 'Từ vựng tiếng Nhật, theo từng cấp độ',
      linkLabel: 'Từ vựng tiếng Nhật theo cấp độ',
      intro:
        'Từ vựng tiếng Nhật dễ học nhất theo thứ tự JLPT, từ {n5} từ cơ bản của N5 lên tới các từ nâng cao của N1. Yumo bao gồm {total} từ từ N5 đến N1, mỗi từ kèm kanji, cách đọc và nghĩa, hiển thị từng từ một trên màn hình khóa iPhone sau mỗi vài giờ. Các từ N5 là miễn phí.',
      sections: [
        {
          h: 'Vì sao học từ theo thứ tự JLPT',
          p: 'Các cấp độ JLPT được xây từ những từ tiếng Nhật thực sự dùng ở mỗi giai đoạn, nên từ N5 là những từ bạn gặp đầu tiên trong văn bản và hội thoại thật. Học theo thứ tự này tránh tốn sức cho từ hiếm, và luôn cho bạn bước tiếp theo rõ ràng khi xong một cấp độ.',
        },
        {
          h: 'Mỗi thẻ từ hiển thị những gì',
          p: 'Mỗi từ trong Yumo đi kèm kanji, cách đọc và nghĩa, bằng tiếng Việt, tiếng Anh, tiếng Pháp, tiếng Đức, tiếng Tây Ban Nha hoặc tiếng Hàn. Bạn thấy từ trọn vẹn như nó xuất hiện trong tiếng Nhật thật, không phải bản phiên âm romaji gần đúng, ngay từ ngày đầu.',
        },
        {
          h: 'Các từ đến với bạn như thế nào',
          p: 'Thay vì một danh sách phải mở ra, Yumo đặt từ hiện tại lên màn hình khóa và màn hình chính rồi đổi sau mỗi vài giờ. Bạn đọc nó mỗi lần cầm điện thoại: đó chính là sự lặp lại mà từ vựng cần, không cần lên lịch buổi ôn hay học bù.',
        },
      ],
      faqTitle: 'Câu hỏi về từ vựng tiếng Nhật',
      faq: [
        {
          q: 'Cần biết bao nhiêu từ tiếng Nhật?',
          a: 'Khoảng {n5} từ bao phủ JLPT N5, phần nền tảng cơ bản. Hội thoại hằng ngày bắt đầu khả thi quanh N4 đến N3, và toàn bộ {total} từ từ N5 đến N1 của Yumo đủ để đọc hầu hết văn bản tiếng Nhật không chuyên ngành.',
        },
        {
          q: 'Tìm danh sách từ vựng JLPT ở đâu?',
          a: 'Danh sách đầy đủ từ vựng JLPT N5, toàn bộ {n5} từ kèm cách đọc và nghĩa, miễn phí ngay trên trang web này, và ứng dụng hiển thị chính những từ đó trên màn hình khóa của bạn. Yumo Pro, mua một lần, bổ sung từ N4 đến N1.',
        },
        {
          q: 'Nghĩa có tiếng Việt không?',
          a: 'Có. Yumo cho nghĩa của từ bằng tiếng Việt, tiếng Anh, tiếng Pháp, tiếng Đức, tiếng Tây Ban Nha và tiếng Hàn, trong ứng dụng và trên web tại app.yumo.lol.',
        },
      ],
      app: {
        title: 'Đưa từ tiếp theo lên màn hình khóa',
        body: '{n5} từ N5 miễn phí trong Yumo, cùng tiện ích, bảng kana và {free} lượt dịch mỗi tuần. Pro mở toàn bộ {total} từ chỉ với một lần mua.',
        cta: 'Xem Yumo',
      },
      webCta: 'Hoặc tra từ điển trên web',
    },
    'japanese-flashcards': {
      title: 'Flashcard tiếng Nhật, không còn đống bài ôn tồn đọng',
      description:
        'Flashcard tiếng Nhật hiệu quả, cho tới khi bài ôn chất đống. Yumo là lựa chọn thay thế: một từ JLPT mới trên màn hình khóa sau mỗi vài giờ, {n5} từ N5 miễn phí, không phải quản lý bộ thẻ.',
      eyebrow: 'Flashcard tiếng Nhật',
      h1: 'Flashcard tiếng Nhật, và lựa chọn tiện ích',
      linkLabel: 'Flashcard tiếng Nhật',
      intro:
        'Flashcard tiếng Nhật hiệu quả vì nó lặp lại từ trước khi bạn quên, nhưng nó phụ thuộc vào việc bạn mở ứng dụng để ôn, và những ngày bỏ lỡ sẽ chất đống. Yumo giữ nguyên sự lặp lại đó và chuyển lên màn hình khóa iPhone: một từ JLPT mới sau mỗi vài giờ, {n5} từ N5 miễn phí, không có gì phải học bù.',
      sections: [
        {
          h: 'Vì sao flashcard hiệu quả, và nó gãy ở đâu',
          p: 'Lặp lại giãn cách theo thời gian là cách đã được chứng minh để ghi nhớ từ vựng. Điểm yếu nằm ở con người, không phải khoa học: buổi ôn bị bỏ qua, đống thẻ đến hạn lớn dần, và mở ứng dụng bắt đầu giống như trả nợ. Nhiều người bỏ cuộc khi bộ thẻ mới học được một nửa.',
        },
        {
          h: 'Cùng sự lặp lại đó, trên màn hình khóa',
          p: 'Yumo hiển thị từng từ một, kanji, cách đọc và nghĩa, trên màn hình khóa và màn hình chính, rồi đổi sau mỗi vài giờ. Bạn gặp mỗi từ nhiều lần khi lướt qua: đó chính là mức tiếp xúc mà flashcard cố lên lịch, mà không cần quyết tâm ngồi học và không tồn đọng khi cuộc sống bận rộn.',
        },
        {
          h: 'Flashcard hay tiện ích: cái nào hợp với bạn',
          p: 'Chọn flashcard nếu bạn thích các buổi ôn và muốn ghi nhớ một danh sách chính xác cho ngày thi. Chọn tiện ích nếu bạn muốn vốn từ lớn lên ở nền mỗi ngày, theo thứ tự JLPT từ N5 đến N1, với nghĩa bằng sáu thứ tiếng và trình dịch giải thích câu thật theo từng từ.',
        },
      ],
      faqTitle: 'Câu hỏi về flashcard tiếng Nhật',
      faq: [
        {
          q: 'App flashcard tiếng Nhật nào tốt nhất?',
          a: 'App tốt nhất là app bạn mở mỗi ngày. Nếu các buổi ôn cứ trượt hoài, hãy thử cách tiện ích: Yumo đưa một từ JLPT mới lên màn hình khóa sau mỗi vài giờ, {n5} từ N5 miễn phí, và không có đống thẻ đến hạn nào chờ bạn.',
        },
        {
          q: 'Yumo có thay flashcard cho kỳ thi JLPT được không?',
          a: 'Yumo bao gồm {total} từ từ N5 đến N1 theo thứ tự cấp độ, đúng phần từ vựng JLPT kiểm tra. Nó xây khả năng nhận diện qua tiếp xúc liên tục thay vì truy hồi có kiểm tra, nên một số người học kết hợp với flashcard trước kỳ thi và dùng tiện ích trong phần còn lại của năm.',
        },
        {
          q: 'Có dùng thử miễn phí được không?',
          a: 'Được. Tiện ích, {n5} từ N5, bảng hiragana và katakana cùng {free} lượt dịch mỗi tuần đều miễn phí. Yumo Pro là khoản mua một lần {price} cho toàn bộ {total} từ, không phải gói đăng ký.',
        },
      ],
      app: {
        title: 'Thử từ trên màn hình khóa',
        body: 'Cài Yumo và thêm tiện ích: một từ tiếng Nhật mới sau mỗi vài giờ, bắt đầu với bộ N5 miễn phí. Không bộ thẻ, không đống bài tồn đọng.',
        cta: 'Xem Yumo',
      },
      webCta: 'Hoặc dùng Yumo trên trình duyệt',
    },
  },
  de: {
    'learn-japanese': {
      title: 'Japanisch lernen: eine einfache Methode nach Level',
      description:
        'Japanisch lernen ohne auszubrennen: erst Kana, dann Vokabeln nach JLPT-Level, jeden Tag ein bisschen. Yumo zeigt alle paar Stunden ein neues Wort auf dem Sperrbildschirm.',
      eyebrow: 'Japanisch lernen',
      h1: 'Wie man Japanisch lernt',
      linkLabel: 'Japanisch lernen',
      intro:
        'Um Japanisch zu lernen, fängst du mit Hiragana und Katakana an und baust dann Vokabeln Level für Level auf, von JLPT N5 bis N1, jeden Tag ein bisschen statt selten lange. Yumo hilft, indem es alle paar Stunden ein neues japanisches Wort auf den Sperrbildschirm deines iPhones legt, sodass du bei jedem Blick aufs Handy wiederholst.',
      sections: [
        {
          h: 'Schritt 1: Hiragana und Katakana lernen',
          p: 'Japanisch nutzt vor den Kanji zwei Silbenschriften: Hiragana für japanische Wörter und Grammatik, Katakana für Fremdwörter. Die meisten lesen beide nach wenigen Wochen kurzer täglicher Übung. Yumo enthält kostenlose Hiragana- und Katakana-Tabellen mit Strichfolge, auch kostenlos auf dieser Website.',
        },
        {
          h: 'Schritt 2: Vokabeln nach JLPT-Level aufbauen',
          p: 'Die JLPT-Level geben eine fertige Reihenfolge: N5 ist der Anfänger-Kern von etwa {n5} Wörtern, und jedes Level bis N1 ergänzt die Wörter, die du auf dieser Stufe wirklich triffst. So verschwendest du keine Mühe auf seltene Wörter, bevor die häufigen sitzen.',
        },
        {
          h: 'Schritt 3: wenig, aber sehr oft wiederholen',
          p: 'Vokabeln werden schnell vergessen: Ein einmal gesehenes Wort ist nach Tagen fast weg, ein oft kurz gesehenes bleibt. Darum zeigt Yumo alle paar Stunden ein neues Wort auf Sperr- und Home-Bildschirm, statt eine Lerneinheit zu verlangen. Die {n5} N5-Wörter sind kostenlos; Yumo Pro öffnet mit einem einmaligen Kauf alle {total} Wörter von N5 bis N1.',
        },
        {
          h: 'Schritt 4: früh echte Sätze lesen',
          p: 'Wörter allein lehren weder Wortstellung noch Höflichkeit. Der Yumo-Übersetzer zerlegt jeden japanischen Satz Wort für Wort und zeigt ihn in vertrauter, höflicher und formeller Form, mit {free} kostenlosen Übersetzungen pro Woche.',
        },
      ],
      faqTitle: 'Fragen zum Japanischlernen',
      faq: [
        {
          q: 'Welche App ist die beste für japanische Vokabeln?',
          a: 'Das hängt davon ab, wie du lernst. Wenn du dich nicht täglich zum Lernen hinsetzt, arbeitet eine Widget-App wie Yumo im Hintergrund: alle paar Stunden ein neues JLPT-Wort auf dem Sperrbildschirm, {n5} N5-Wörter kostenlos, Bedeutungen auf Deutsch, Englisch, Französisch, Spanisch, Koreanisch und Vietnamesisch, und kein Abo für die Wörter.',
        },
        {
          q: 'Wie lange dauert es, Japanisch zu lernen?',
          a: 'Kana lesen lernt man in Wochen. Der JLPT-N5-Wortschatz von etwa {n5} Wörtern ist bei täglichem Kontakt ein realistisches erstes Ziel für wenige Monate. Flüssigkeit ist eine Sache von Jahren, darum gewinnt eine Methode, die du jeden Tag durchhältst.',
        },
        {
          q: 'Kanji oder Vokabeln zuerst?',
          a: 'Vokabeln zuerst, mit dem Kanji im Wort. Yumo zeigt jedes Wort mit Kanji, Lesung und Bedeutung zusammen, ab der kostenlosen N5-Liste.',
        },
        {
          q: 'Kann ich Japanisch kostenlos lernen?',
          a: 'Ja. In Yumo sind das Widget, die {n5} JLPT-N5-Wörter, die Kana-Tabellen und {free} Übersetzungen pro Woche kostenlos. Yumo Pro ist ein einmaliger Kauf für {price} und kein Abo.',
        },
      ],
      app: {
        title: 'Starte mit den kostenlosen N5-Wörtern',
        body: 'Installiere Yumo, füge das Widget hinzu, und dein Sperrbildschirm bringt dir ab heute Japanisch bei. Die {n5} N5-Wörter und die Kana-Tabellen sind kostenlos.',
        cta: 'Yumo ansehen',
      },
      webCta: 'Oder Yumo im Browser nutzen',
    },
    'japanese-vocabulary': {
      title: 'Japanische Vokabeln nach JLPT-Level, N5 bis N1',
      description:
        'Japanische Vokabeln nach JLPT-Level geordnet: {n5} kostenlose N5-Wörter und {total} Wörter von N5 bis N1, mit Kanji, Lesungen und Bedeutungen in sechs Sprachen.',
      eyebrow: 'Japanische Vokabeln',
      h1: 'Japanische Vokabeln, Level für Level',
      linkLabel: 'Japanische Vokabeln nach Level',
      intro:
        'Japanische Vokabeln lernt man am leichtesten in JLPT-Reihenfolge, von den {n5} Anfängerwörtern des N5 bis zu den fortgeschrittenen Wörtern des N1. Yumo umfasst {total} Wörter von N5 bis N1, jedes mit Kanji, Lesung und Bedeutung, und zeigt sie einzeln alle paar Stunden auf dem Sperrbildschirm deines iPhones. Die N5-Wörter sind kostenlos.',
      sections: [
        {
          h: 'Warum in JLPT-Reihenfolge lernen',
          p: 'Die JLPT-Level sind aus den Wörtern gebaut, die Japanisch auf jeder Stufe wirklich nutzt. N5-Wörter triffst du zuerst in echten Texten und Gesprächen, und nach jedem Level ist der nächste Schritt klar.',
        },
        {
          h: 'Was jede Wortkarte zeigt',
          p: 'Jedes Yumo-Wort kommt mit Kanji, Lesung und Bedeutung, auf Deutsch, Englisch, Französisch, Spanisch, Koreanisch oder Vietnamesisch. Du siehst das ganze Wort so, wie es im echten Japanisch aussieht, nicht als Romaji-Näherung.',
        },
        {
          h: 'Wie die Wörter zu dir kommen',
          p: 'Statt einer Liste, die du öffnen musst, legt Yumo das aktuelle Wort auf Sperr- und Home-Bildschirm und wechselt es alle paar Stunden. Du liest es bei jedem Griff zum Handy: die Wiederholung, die Vokabeln brauchen, ohne Einheit zu planen oder nachzuholen.',
        },
      ],
      faqTitle: 'Fragen zu japanischen Vokabeln',
      faq: [
        {
          q: 'Wie viele japanische Wörter muss ich kennen?',
          a: 'Etwa {n5} Wörter decken JLPT N5 ab, den Anfänger-Kern. Alltagsgespräche werden um N4 bis N3 möglich, und Yumos volle {total} Wörter von N5 bis N1 reichen für die meisten nicht spezialisierten Texte.',
        },
        {
          q: 'Wo finde ich eine JLPT-Vokabelliste?',
          a: 'Die komplette JLPT-N5-Wortliste mit allen {n5} Wörtern, Lesungen und Bedeutungen ist auf dieser Website kostenlos, und die App zeigt dieselben Wörter auf deinem Sperrbildschirm. Yumo Pro ergänzt mit einem einmaligen Kauf N4 bis N1.',
        },
        {
          q: 'Gibt es die Bedeutungen auf Deutsch?',
          a: 'Ja. Yumo gibt Wortbedeutungen auf Deutsch, Englisch, Französisch, Spanisch, Koreanisch und Vietnamesisch, in der App und im Web unter app.yumo.lol.',
        },
      ],
      app: {
        title: 'Leg das nächste Wort auf deinen Sperrbildschirm',
        body: 'Die {n5} N5-Wörter sind in Yumo kostenlos, mit Widget, Kana-Tabellen und {free} Übersetzungen pro Woche. Pro öffnet alle {total} Wörter mit einem Kauf.',
        cta: 'Yumo ansehen',
      },
      webCta: 'Oder das Wörterbuch im Web durchsuchen',
    },
    'japanese-flashcards': {
      title: 'Japanisch Karteikarten, ohne den Wiederholungs-Stau',
      description:
        'Japanisch Karteikarten wirken, bis sich Wiederholungen stauen. Yumo ist die Alternative: alle paar Stunden ein neues JLPT-Wort auf dem Sperrbildschirm, {n5} N5-Wörter kostenlos.',
      eyebrow: 'Japanisch Karteikarten',
      h1: 'Japanisch Karteikarten, und die Widget-Alternative',
      linkLabel: 'Japanisch Karteikarten',
      intro:
        'Japanisch Karteikarten wirken, weil sie Wörter vor dem Vergessen wiederholen, aber sie hängen davon ab, dass du die App für Wiederholungen öffnest, und verpasste Tage stauen sich. Yumo nimmt dieselbe Wiederholung und legt sie auf den Sperrbildschirm deines iPhones: alle paar Stunden ein neues JLPT-Wort, {n5} N5-Wörter kostenlos, nichts nachzuholen.',
      sections: [
        {
          h: 'Warum Karteikarten wirken, und wo sie brechen',
          p: 'Verteilte Wiederholung ist die bewährte Art, Vokabeln zu behalten. Die Schwachstelle ist menschlich: Einheiten fallen aus, der Stapel fälliger Karten wächst, und die App zu öffnen fühlt sich wie eine Schuld an. Viele hören mit halb gelerntem Stapel auf.',
        },
        {
          h: 'Dieselbe Wiederholung, auf dem Sperrbildschirm',
          p: 'Yumo zeigt ein Wort nach dem anderen, Kanji, Lesung und Bedeutung, auf Sperr- und Home-Bildschirm, und wechselt es alle paar Stunden. Du triffst jedes Wort oft im Vorbeigehen, ohne dich zum Lernen zu entscheiden und ohne Rückstand, wenn es stressig wird.',
        },
        {
          h: 'Karteikarten oder Widget: was passt zu dir',
          p: 'Nimm Karteikarten, wenn du Wiederholungseinheiten magst und eine genaue Liste für einen Prüfungstermin brauchst. Nimm das Widget, wenn Vokabeln jeden Tag im Hintergrund wachsen sollen, in JLPT-Reihenfolge von N5 bis N1, mit Bedeutungen in sechs Sprachen.',
        },
      ],
      faqTitle: 'Fragen zu Japanisch Karteikarten',
      faq: [
        {
          q: 'Welche Japanisch-Karteikarten-App ist die beste?',
          a: 'Die beste ist die, die du jeden Tag öffnest. Wenn Wiederholungen ständig rutschen, probiere den Widget-Weg: Yumo legt alle paar Stunden ein neues JLPT-Wort auf deinen Sperrbildschirm, die {n5} N5-Wörter sind kostenlos, und kein Stapel fälliger Karten wartet.',
        },
        {
          q: 'Ersetzt Yumo Karteikarten für den JLPT?',
          a: 'Yumo umfasst {total} Wörter von N5 bis N1 in Level-Reihenfolge, also den Wortschatz, den der JLPT prüft. Es baut Erkennen durch ständige Begegnung auf statt durch getestetes Abrufen, darum kombinieren manche es vor einer Prüfung mit Karteikarten.',
        },
        {
          q: 'Kann ich es kostenlos testen?',
          a: 'Ja. Widget, {n5} N5-Wörter, Hiragana- und Katakana-Tabellen und {free} Übersetzungen pro Woche sind kostenlos. Yumo Pro ist ein einmaliger Kauf für {price}, kein Abo.',
        },
      ],
      app: {
        title: 'Teste das Wort auf deinem Sperrbildschirm',
        body: 'Installiere Yumo und füge das Widget hinzu: alle paar Stunden ein neues japanisches Wort, beginnend mit dem kostenlosen N5-Satz. Kein Stapel, kein Rückstand.',
        cta: 'Yumo ansehen',
      },
      webCta: 'Oder Yumo im Browser nutzen',
    },
  },
  es: {
    'learn-japanese': {
      title: 'Cómo aprender japonés: un método simple por niveles',
      description:
        'Cómo aprender japonés sin quemarte: primero el kana, luego vocabulario por nivel JLPT, un poco cada día. Yumo pone una palabra nueva en tu pantalla de bloqueo cada pocas horas.',
      eyebrow: 'Aprender japonés',
      h1: 'Cómo aprender japonés',
      linkLabel: 'Cómo aprender japonés',
      intro:
        'Para aprender japonés, empieza con los alfabetos hiragana y katakana y luego construye vocabulario nivel a nivel, del JLPT N5 al N1, un poco cada día en vez de sesiones largas y raras. Yumo ayuda poniendo una palabra japonesa nueva en la pantalla de bloqueo de tu iPhone cada pocas horas, para repasar cada vez que miras el móvil.',
      sections: [
        {
          h: 'Paso 1: aprende hiragana y katakana',
          p: 'El japonés usa dos silabarios antes que los kanji: hiragana para palabras japonesas y gramática, katakana para palabras extranjeras. La mayoría lee ambos en pocas semanas de práctica diaria corta. Yumo incluye tablas gratuitas de hiragana y katakana con orden de trazos, también gratis en este sitio.',
        },
        {
          h: 'Paso 2: construye vocabulario por nivel JLPT',
          p: 'Los niveles JLPT dan un orden ya hecho: N5 es la base de principiante de unas {n5} palabras, y cada nivel hasta N1 añade las palabras que realmente encuentras en esa etapa. Así no gastas esfuerzo en palabras raras antes de dominar las comunes.',
        },
        {
          h: 'Paso 3: repasa poco, muy a menudo',
          p: 'El vocabulario se olvida rápido: una palabra vista una vez casi desaparece en días, una vista brevemente muchas veces se queda. Por eso Yumo muestra una palabra nueva en tu pantalla de bloqueo y de inicio cada pocas horas, en vez de pedir una sesión de estudio. Las {n5} palabras N5 son gratis; Yumo Pro, con una compra única, abre las {total} palabras de N5 a N1.',
        },
        {
          h: 'Paso 4: lee frases reales pronto',
          p: 'Las palabras solas no enseñan el orden ni la cortesía. El traductor de Yumo descompone cada frase japonesa palabra por palabra y la muestra en japonés informal, cortés y formal, con {free} traducciones gratuitas por semana.',
        },
      ],
      faqTitle: 'Preguntas sobre aprender japonés',
      faq: [
        {
          q: '¿Cuál es la mejor app para aprender vocabulario japonés?',
          a: 'Depende de cómo estudies. Si no te sientas a estudiar cada día, una app de widget como Yumo trabaja en segundo plano: una palabra JLPT nueva en tu pantalla de bloqueo cada pocas horas, {n5} palabras N5 gratis, significados en español, inglés, francés, alemán, coreano y vietnamita, y sin suscripción para las palabras.',
        },
        {
          q: '¿Cuánto se tarda en aprender japonés?',
          a: 'Leer kana lleva semanas. El vocabulario JLPT N5, unas {n5} palabras, es una primera meta realista en pocos meses de contacto diario. La fluidez es cosa de años, por eso gana un método que mantienes cada día.',
        },
        {
          q: '¿Kanji o vocabulario primero?',
          a: 'Vocabulario primero, con el kanji dentro de cada palabra. Yumo muestra cada palabra con su kanji, su lectura y su significado juntos, desde la lista N5 gratuita.',
        },
        {
          q: '¿Puedo aprender japonés gratis?',
          a: 'Sí. En Yumo el widget, las {n5} palabras JLPT N5, las tablas de kana y {free} traducciones por semana son gratis. Yumo Pro es una compra única de {price}, no una suscripción.',
        },
      ],
      app: {
        title: 'Empieza con las palabras N5 gratuitas',
        body: 'Instala Yumo, añade el widget, y tu pantalla de bloqueo empieza a enseñarte japonés hoy. Las {n5} palabras N5 y las tablas de kana son gratis.',
        cta: 'Ver Yumo',
      },
      webCta: 'O usa Yumo en tu navegador',
    },
    'japanese-vocabulary': {
      title: 'Vocabulario japonés por nivel JLPT, de N5 a N1',
      description:
        'Vocabulario japonés organizado por nivel JLPT: {n5} palabras N5 gratis y {total} palabras de N5 a N1, con kanji, lecturas y significados en seis idiomas.',
      eyebrow: 'Vocabulario japonés',
      h1: 'Vocabulario japonés, nivel a nivel',
      linkLabel: 'Vocabulario japonés por nivel',
      intro:
        'El vocabulario japonés se aprende más fácil en orden JLPT, desde las {n5} palabras de principiante de N5 hasta las avanzadas de N1. Yumo cubre {total} palabras de N5 a N1, cada una con su kanji, lectura y significado, y las muestra de una en una en la pantalla de bloqueo de tu iPhone cada pocas horas. Las palabras N5 son gratis.',
      sections: [
        {
          h: 'Por qué aprender en orden JLPT',
          p: 'Los niveles JLPT se construyeron con las palabras que el japonés realmente usa en cada etapa. Las palabras N5 son las que encuentras primero en textos y conversaciones reales, y al terminar un nivel el siguiente paso siempre está claro.',
        },
        {
          h: 'Qué muestra cada tarjeta de palabra',
          p: 'Cada palabra de Yumo viene con su kanji, cómo se lee y qué significa, en español, inglés, francés, alemán, coreano o vietnamita. Ves la palabra completa tal como aparece en japonés real, no una aproximación en romaji.',
        },
        {
          h: 'Cómo te llegan las palabras',
          p: 'En vez de una lista que abrir, Yumo pone la palabra actual en tu pantalla de bloqueo y de inicio y la cambia cada pocas horas. La lees cada vez que coges el móvil: la repetición que el vocabulario necesita, sin sesión que programar ni recuperar.',
        },
      ],
      faqTitle: 'Preguntas sobre vocabulario japonés',
      faq: [
        {
          q: '¿Cuántas palabras japonesas necesito saber?',
          a: 'Unas {n5} palabras cubren JLPT N5, la base de principiante. La conversación diaria empieza a ser posible hacia N4 y N3, y las {total} palabras completas de Yumo, de N5 a N1, cubren la lectura de la mayoría de textos no especializados.',
        },
        {
          q: '¿Dónde encuentro una lista de vocabulario JLPT?',
          a: 'La lista completa de palabras JLPT N5, las {n5} palabras con lecturas y significados, es gratis en este sitio, y la app muestra las mismas palabras en tu pantalla de bloqueo. Yumo Pro, con una compra única, añade de N4 a N1.',
        },
        {
          q: '¿Los significados están en español?',
          a: 'Sí. Yumo da significados en español, inglés, francés, alemán, coreano y vietnamita, en la app y en la web en app.yumo.lol.',
        },
      ],
      app: {
        title: 'Pon la próxima palabra en tu pantalla de bloqueo',
        body: 'Las {n5} palabras N5 son gratis en Yumo, con el widget, las tablas de kana y {free} traducciones por semana. Pro abre las {total} palabras con una compra.',
        cta: 'Ver Yumo',
      },
      webCta: 'O explora el diccionario en la web',
    },
    'japanese-flashcards': {
      title: 'Tarjetas de japonés, sin la pila de repasos atrasados',
      description:
        'Las tarjetas de japonés funcionan, hasta que los repasos se acumulan. Yumo es la alternativa: una palabra JLPT nueva en tu pantalla de bloqueo cada pocas horas, {n5} palabras N5 gratis.',
      eyebrow: 'Tarjetas de japonés',
      h1: 'Tarjetas de japonés, y la alternativa del widget',
      linkLabel: 'Tarjetas de japonés',
      intro:
        'Las tarjetas de japonés funcionan porque repiten las palabras antes de que las olvides, pero dependen de que abras la app para repasar, y los días perdidos se acumulan. Yumo toma esa misma repetición y la lleva a la pantalla de bloqueo de tu iPhone: una palabra JLPT nueva cada pocas horas, {n5} palabras N5 gratis, nada que recuperar.',
      sections: [
        {
          h: 'Por qué funcionan las tarjetas, y dónde se rompen',
          p: 'La repetición espaciada es la forma probada de memorizar vocabulario. El punto débil es humano: las sesiones se saltan, la pila de tarjetas vencidas crece, y abrir la app empieza a parecer una deuda. Mucha gente abandona con el mazo a medio aprender.',
        },
        {
          h: 'La misma repetición, en tu pantalla de bloqueo',
          p: 'Yumo muestra una palabra cada vez, kanji, lectura y significado, en la pantalla de bloqueo y de inicio, y la cambia cada pocas horas. Te cruzas con cada palabra a menudo, de pasada, sin decidir estudiar y sin atraso cuando la vida se complica.',
        },
        {
          h: 'Tarjetas o widget: qué te conviene',
          p: 'Elige tarjetas si te gustan las sesiones de repaso y quieres memorizar una lista precisa para una fecha de examen. Elige el widget si quieres que el vocabulario crezca en segundo plano cada día, en orden JLPT de N5 a N1, con significados en seis idiomas.',
        },
      ],
      faqTitle: 'Preguntas sobre tarjetas de japonés',
      faq: [
        {
          q: '¿Cuál es la mejor app de tarjetas de japonés?',
          a: 'La mejor es la que abres cada día. Si los repasos siempre se te escapan, prueba el enfoque widget: Yumo pone una palabra JLPT nueva en tu pantalla de bloqueo cada pocas horas, las {n5} palabras N5 son gratis, y no te espera ninguna pila de tarjetas vencidas.',
        },
        {
          q: '¿Yumo reemplaza las tarjetas para el JLPT?',
          a: 'Yumo cubre {total} palabras de N5 a N1 en orden de nivel, el vocabulario que examina el JLPT. Construye reconocimiento por exposición constante en vez de recuerdo evaluado, así que algunos lo combinan con tarjetas antes de un examen.',
        },
        {
          q: '¿Puedo probarlo gratis?',
          a: 'Sí. El widget, las {n5} palabras N5, las tablas de hiragana y katakana y {free} traducciones por semana son gratis. Yumo Pro es una compra única de {price}, no una suscripción.',
        },
      ],
      app: {
        title: 'Prueba la palabra en tu pantalla de bloqueo',
        body: 'Instala Yumo y añade el widget: una palabra japonesa nueva cada pocas horas, empezando con el conjunto N5 gratuito. Sin mazo, sin pila atrasada.',
        cta: 'Ver Yumo',
      },
      webCta: 'O usa Yumo en tu navegador',
    },
  },
};

/** Every discovery page, first lot and guide lot together. */
export const LEARN_COPY: Record<Locale, Record<LearnPageKey, LearnCopy>> = {
  en: { ...DISCOVERY_COPY.en, ...GUIDE_COPY.en, ...TRENDS_COPY.en, ...ANIME_COPY.en },
  fr: { ...DISCOVERY_COPY.fr, ...GUIDE_COPY.fr, ...TRENDS_COPY.fr, ...ANIME_COPY.fr },
  de: { ...DISCOVERY_COPY.de, ...GUIDE_COPY.de, ...TRENDS_COPY.de, ...ANIME_COPY.de },
  es: { ...DISCOVERY_COPY.es, ...GUIDE_COPY.es, ...TRENDS_COPY.es, ...ANIME_COPY.es },
  ko: { ...DISCOVERY_COPY.ko, ...GUIDE_COPY.ko, ...TRENDS_COPY.ko, ...ANIME_COPY.ko },
  vi: { ...DISCOVERY_COPY.vi, ...GUIDE_COPY.vi, ...TRENDS_COPY.vi, ...ANIME_COPY.vi },
};
