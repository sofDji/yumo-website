// Every string the site renders, in the source language. The other locales
// are typed against this shape, so a key added here and forgotten there is a compile
// error rather than a silent fallback to English.
export const en = {
  nav: {
    home: 'Yumo home',
    links: [
      { href: '#how', label: 'How it works' },
      { href: '#features', label: 'Features' },
      { href: '#kana', label: 'Kana' },
      { href: '#levels', label: 'Levels' },
      { href: '#pricing', label: 'Pricing' },
    ],
    comingSoon: 'Coming soon',
    getIphone: 'Get it for iPhone',
    getAndroid: 'Get it on Android',
    getApp: 'Get the app',
    /** Accessible name for the language menu button. */
    language: 'Language',
  },
  cta: {
    comingSoon: 'Coming soon',
    freeOn: 'Free on the App Store and Google Play',
    // Under the one button there is while only one store lists Yumo, so no
    // visitor goes looking for a version that is not out yet.
    androidSoon: 'Free on the App Store. Android coming soon.',
    iphoneSoon: 'Free on Google Play. iPhone coming soon.',
    iphone: 'Download for iPhone',
    android: 'Get it on Android',
  },
  // The floating install card along the bottom edge. The listing's own name
  // comes from STORE_NAME in lib/site, because the stores show it in English
  // everywhere. "Get" is the stores' own word for a free download.
  appBanner: {
    label: 'Get the Yumo app',
    get: 'Get',
    dismiss: 'Dismiss',
  },
  hero: {
    /** Inside the H1, above the headline: names the product for the brand query. */
    brandLine: "Yumo · the Japanese word widget and translator",
    titleLead: 'Japanese, learned',
    titleAccent: 'without trying',
    lede: "A new Japanese word on your Lock Screen every few hours, with a real sentence to see it in. Practise it, write it, and remember it without trying.",
    ledeWithShare: "A new Japanese word on your Lock Screen every few hours, with a real sentence to see it in. Practise it, write it, and now share it.",
    onStore: "on the App Store",
    isNew: "New: share words as Stories",
    /** Replaces isNew while TRANSLATOR_LIVE; links to the Translator section. */
    isNewTranslator: "New: the Translator",
    ledeTranslator: "A new Japanese word on your Lock Screen every few hours, and now a translator that teaches you the sentence, not just the answer.",
    rated: "Rated {rating} out of 5",
  },
  how: {
    eyebrow: 'How it works',
    titleLead: 'Three steps, then',
    titleAccent: 'nothing',
    lede: 'Yumo is designed to be set up once and then forgotten. The learning happens on screens you already look at.',
    steps: [
      {
        n: '01',
        title: 'Add the widget',
        body: 'Long-press your Lock Screen or Home Screen and drop Yumo in. That is the entire setup.',
      },
      {
        n: '02',
        title: 'Pick your rhythm',
        body: 'A new word every 6, 12 or 24 hours on the free tier. Every 1, 2, 3 or 4 hours with Pro.',
      },
      {
        n: '03',
        title: 'Stop thinking about it',
        body: 'Words arrive while you check the time. Tap one to hear it, save it, or trace its strokes.',
      },
    ],
  },
  lockScreen: {
    eyebrow: 'Lock Screen',
    titleLead: 'Learned before you even',
    titleAccent: 'unlock',
    date: 'Monday, 2 November',
    sentence: { before: '', word: 'Monday', after: ' should be illegal.' },
    points: [
      {
        h: 'The screen you check most',
        p: 'You look at your Lock Screen dozens of times a day without deciding to. Yumo puts a word there, so the reading happens before you have thought about studying.',
      },
      {
        h: 'An example sentence, right there',
        p: 'With Yumo Pro, turn on a Live Activity and each new word brings an example sentence to your Lock Screen, in Japanese, romaji and your language, with the word highlighted. It needs an iPhone on iOS 17.2 or later and a connection.',
      },
      {
        h: 'Rectangular or inline',
        p: 'The rectangular accessory shows the kanji, its reading and its meaning. The inline one sits beside the time as a single line, for when you want it almost invisible.',
      },
      {
        h: 'iPhone only, and we say so',
        p: 'Lock Screen widgets are an iOS feature. Android phones do not have them, so on Android Yumo lives on the home screen instead.',
      },
    ],
  },
  homeScreen: {
    eyebrow: 'Home Screen',
    titleLead: 'And on the screen you',
    titleAccent: 'work',
    titleTail: 'from',
    points: [
      {
        h: 'Small or medium',
        p: 'Every widget carries its own level and rhythm, so you can run N5 on the Lock Screen and N3 on the Home Screen at the same time.',
      },
      {
        h: 'On Android',
        p: 'A resizable home-screen widget that follows the level and rhythm you set in the app. Android has no Lock Screen widgets, so Yumo does not pretend otherwise.',
      },
      {
        h: 'Always right, always offline',
        p: 'The word shown is a pure function of the time and your settings. No server decides it, so it is identical on every device and works in aeroplane mode.',
      },
    ],
  },
  // The Translator (app 1.4.1). Every claim here is from the app's
  // yumo-translatooooor branch and its 1.4.1 App Store listing.
  translator: {
    eyebrow: 'New · Translator',
    titleLead: 'Your pocket',
    titleAccent: 'interpreter',
    lede: 'Type or say a sentence in your language and get natural Japanese, with kanji, kana and romaji. Then see how it is built, word by word. It works the other way too, from Japanese into your language.',
    shots: [
      { alt: 'A sentence translated into Japanese, with its reading and romaji', caption: 'Your sentence, in natural Japanese' },
      { alt: 'One word of the sentence explained: its reading, its meaning and its role', caption: 'Every word: what it means and why it is there' },
      { alt: 'The same sentence in casual, polite and formal Japanese', caption: 'Casual, polite or formal' },
    ],
    cards: [
      { title: 'Word by word', body: 'Tap any word to see what it means and what it does in the sentence. A verb is split into its pieces.' },
      { title: 'Three tones', body: 'The same sentence casual, polite or formal, and when to use each one.' },
      { title: 'Examples, then Try it', body: 'Example sentences at your level for any word, then write your own and get one thing to fix.' },
    ],
    free: '{n} free translations every week',
    fine: 'Free sign-in with Apple or Google · needs an internet connection',
  },
  features: {
    eyebrow: 'Features',
    titleLead: 'Small app,',
    titleAccent: 'deep',
    titleTail: 'app',
    lede: 'Everything below works without an account, without a connection, and without sending anything anywhere.',
    items: [
      {
        id: 'strokes',
        title: 'Trace the strokes',
        body: 'Practise writing kanji and kana with guided stroke order from KanjiVG.',
      },
      {
        id: 'audio',
        title: 'Hear every word',
        body: 'Native pronunciation through your device&apos;s Japanese voice. No downloads, no streaming.',
      },
      {
        id: 'favourites',
        title: 'Save what matters',
        body: 'Keep the words you want to revisit; they stay on your device.',
      },
      {
        id: 'languages',
        title: 'Six meaning languages',
        body: 'English, French, German, Spanish, Korean and Vietnamese, all bundled in the app.',
      },
      {
        id: 'browse',
        title: 'Browse the dictionary',
        body: '8,000+ words with readings and meanings. N5 on the free tier, every level with Pro.',
      },
      {
        id: 'themes',
        title: 'Themes',
        body: 'Light, dark or system, plus widget colours, transparency and text colour with Pro.',
      },
      {
        id: 'notifications',
        title: 'Notifications, same rhythm',
        body: 'Optional word notifications on the widget schedule, scheduled locally.',
      },
      {
        id: 'offline',
        title: 'An offline dictionary',
        body: 'Every word ships inside the app, so learning needs no connection. Only the Translator goes online.',
      },
    ],
  },
  kana: {
    eyebrow: 'Kana',
    titleLead: 'Start where Japanese',
    titleAccent: 'starts',
    tabTitle: 'Practice',
    hiragana: 'Hiragana',
    katakana: 'Katakana',
    basic: 'Basic',
    points: [
      {
        h: 'Both scripts, every kana',
        p: 'Hiragana and katakana side by side: the {basic} basic characters, {dakuten} with dakuten and handakuten, and {combo} combinations, each with its romaji.',
      },
      {
        h: 'Tap one to write it',
        p: 'Every character opens stroke-order practice, from あ to ヲ. Combinations like きゃ are practised one character at a time.',
      },
      {
        h: 'Free for everyone',
        p: 'The kana charts, at the top of the Practice tab, are part of the free tier. No Pro, no account, and they work offline like the rest of Yumo.',
      },
    ],
  },
  levels: {
    eyebrow: 'Levels',
    titleLead: 'N5 to N1, or let it',
    titleAccent: 'climb',
    lede: 'All {total} words, graded by JLPT level. Yumo starts you on Auto at N5; with Yumo Pro it moves you up as the days pass, weaving earlier words back in for review. Or pick a level and stay there.',
    words: '{n} words',
    /** The invitation out to the N5 reference page. */
    reference: {
      title: 'See the whole N5 list',
      body: 'All {n} words at the level everyone starts at — free to read, no account, nothing to install.',
      cta: 'Browse N5 vocabulary',
    },
    blurbs: {
      n5: 'The first 719 words. Everything on the free tier.',
      n4: 'Everyday verbs and adjectives you will actually hear.',
      n3: 'The bridge level, and the largest jump in vocabulary.',
      n2: 'Newspaper and workplace Japanese.',
      n1: 'The long tail — 2,794 words most courses never reach.',
    },
  },
  browse: {
    eyebrow: 'Dictionary',
    titleLead: 'The whole dictionary,',
    titleAccent: 'searchable',
    tabTitle: 'Dictionary',
    searchPlaceholder: 'Search kanji, kana, romaji, meaning…',
    all: 'All',
    points: [
      {
        h: 'Search however you remember it',
        p: 'Search {total} words by kanji, kana, romaji or meaning. Every entry carries its reading, its romaji, its JLPT level and meanings in English, French, German, Spanish, Korean and Vietnamese.',
      },
      {
        h: 'N5 free, every level with Pro',
        p: 'On the free tier the Dictionary covers N5 — {n5} words. Yumo Pro opens every level above it.',
      },
      {
        h: 'Offline, like the rest of Yumo',
        p: 'It all ships inside the app, so search works with no connection at all.',
      },
    ],
  },
  pricing: {
    eyebrow: 'Pricing',
    titleLead: 'Free to start,',
    titleAccent: 'yours to keep',
    lede: 'Yumo Pro is still a single purchase, yours forever. Pro+ is the only subscription, and only for unlimited translations.',
    freeName: 'Free',
    proName: 'Yumo Pro',
    once: 'once',
    free: [
      'N5 vocabulary — {n5} words',
      'A new word every 6, 12 or 24 hours',
      'Lock Screen and Home Screen widgets',
      'Hiragana and katakana chart',
      'Pronunciation and stroke practice',
      'Favourites, notifications and themes',
      '{free} translations every week',
    ],
    pro: [
      'Every level, N5 to N1 — all {total} words',
      'A new word every 1, 2, 3 or 4 hours',
      'Example sentences on your Lock Screen (iPhone)',
      'The Auto journey, climbing N5 to N1',
      'Browse the full dictionary',
      'Widget colours, transparency and text colour',
    ],
    plus: {
      name: 'Pro+',
      tag: 'Translator',
      month: '/ month',
      monthly: 'monthly',
      yearly: 'yearly',
      orYearly: 'or {price} a year, two months free',
      cancel: 'Cancel anytime in your Apple account settings.',
      items: [
        'Unlimited translations, both ways (fair use)',
        'Every sentence broken down, word by word',
        'Tone, examples and Try it',
      ],
      creditsLead: 'Not ready to subscribe? Credit packs that never expire:',
      credits: '{n} credits',
      each: '{price} each',
    },
  },
  privacy: {
    eyebrow: 'Privacy',
    titleLead: 'It asks for',
    titleAccent: 'almost nothing',
    lede: 'No profile, no advertising. The words, the widget and practice work with no account; only the Translator needs one.',
    claims: [
      {
        title: 'An account only to translate',
        body: 'Sign in with Apple or Google for the Translator alone. Your free translations, history and purchases follow the account, and you can delete it at any time in Settings.',
      },
      {
        title: 'Your sentence, nothing else',
        body: 'Sentences are translated by Claude, the AI made by Anthropic. Yumo’s server sends it the sentence alone, nothing that identifies you.',
      },
      {
        title: 'No tracking',
        body: 'No usage analytics, no crash reporting, no advertising identifiers. Nothing follows you across apps.',
      },
      {
        title: 'An offline dictionary',
        body: 'Every word ships inside the app and works in aeroplane mode. Your saved words and progress stay on your phone.',
      },
    ],
    exceptionBefore:
      'What else leaves your phone: buying Yumo Pro, Pro+ or credits goes to Apple (or, on the web, to Stripe, which takes the card payment) and to RevenueCat, which validates it so you can restore it later; the optional News & updates notifications go through OneSignal, which receives your device’s push token; and Sentence on the Lock Screen (Yumo Pro) sends your language, time zone and word settings to Yumo’s server. All of it is described in full in the ',
    exceptionLink: 'privacy policy',
    exceptionAfter: '.',
  },
  faq: {
    eyebrow: 'Questions',
    title: 'Before you ask',
    // Fills {playSoon} in the Android answer until Google Play lists the app,
    // then lib/faq drops it.
    playSoon: 'Not yet: we are working on the Android version, and it is not on Google Play yet.',
    // Fills {platforms} in the first answer: Android joins it once Play lists the app.
    platforms: 'iPhone and Android',
    platformsSoon: 'iPhone and the web, with an Android version in the works',
    // Fills {web} in the Android answer once lib/site has WEB_APP_URL.
    webApp: 'In the meantime, on an Android phone you can use Yumo on the web at {url}: the Translator, the dictionary, the kana charts and practice.',
    items: [
      // First, and so open by default: the one sentence an answer engine can
      // lift whole to say what Yumo is. Without it the page never names the
      // product in a definition, and "Yumo" reads as a typo for similar names.
      {
        q: 'What is Yumo?',
        a: 'Yumo is a Japanese learning app for {platforms}. Its widget puts a new Japanese word on your Lock Screen or Home Screen every few hours, and its Translator turns any sentence into natural Japanese and explains it word by word. The N5 level and {free} translations a week are free; a one-time {price} Yumo Pro purchase unlocks all {total} words, N5 to N1, and Pro+ makes translations unlimited.',
      },
      {
        q: 'How does the Translator work?',
        a: 'Type or say a sentence in English, French, German, Spanish, Korean or Vietnamese, or in Japanese, and Yumo gives you the translation with kanji, kana and romaji. Then it breaks the sentence down word by word, shows it in three tones and gives you examples to practise with.',
      },
      {
        q: 'Do I need an account?',
        a: 'Only for the Translator: a free sign-in with Apple or Google, so your free translations and history follow you. The words, the widget, the kana and practice work with no account.',
      },
      {
        q: 'How many translations are free?',
        a: '{free} every week, reset on Monday. Pro+ makes them unlimited, or you can buy credit packs that never expire.',
      },
      {
        q: 'Does Yumo still work offline?',
        a: 'Yes. The dictionary, the widget, the kana and practice all work offline. The Translator and the Sentence on the Lock Screen need a connection.',
      },
      {
        q: 'Can I learn hiragana and katakana?',
        a: 'Yes. The kana charts at the top of the Practice tab show both scripts with their romaji — the basic characters, dakuten and handakuten, and combinations — and tapping any kana opens stroke-order practice. It is free, with no Yumo Pro purchase needed.',
      },
      {
        q: 'Why has the word not changed?',
        a: 'Yumo rotates on a fixed rhythm — every 6, 12 or 24 hours free, or every 1 to 4 hours with Pro. Between those points the word holds. That is intended: a word you see for a few hours is a word you remember.',
      },
      {
        q: 'Does it work on Android?',
        a: '{playSoon} {web} On Android, Yumo is a home-screen widget: Android phones have no Lock Screen widgets, so that part stays iPhone only.',
      },
      {
        q: 'Is Yumo Pro a subscription?',
        a: 'No. It is a single purchase tied to your App Store or Google Play account, restorable on any device you sign into. Pro+, for unlimited translations, is the only subscription, and you can cancel it at any time.',
      },
      {
        q: "Is Yumo free?",
        a: "Yes. The widget, the N5 words, the hiragana and katakana chart and {free} translations a week are free, with no account needed except for the Translator. You only pay if you want more.",
      },
      {
        q: "How much does Yumo Pro cost?",
        a: "Yumo Pro is a one-time {price} purchase that unlocks all {total} words from N5 to N1. Pro+, for unlimited translations, is a separate monthly or yearly subscription.",
      },
      {
        q: 'I hear nothing when I tap the speaker.',
        a: 'Yumo speaks through your device&apos;s built-in Japanese voice. If none is installed, add one in Accessibility settings — iPhone under Spoken Content, Android under Text-to-speech output.',
      },
      {
        q: 'How do I get a refund?',
        a: 'For a purchase made in the app, refunds are handled by Apple and Google, not by us: use reportaproblem.apple.com, or your Google Play order history. For a purchase made on the web (app.yumo.lol), email us with the email address on your receipt.',
      },
    ],
  },
  reviews: {
    titleLead: "People",
    titleAccent: "actually",
    titleEnd: "like it",
    translatedFrom: "Translated from {language}",
    languages: { en: "English", fr: "French", de: '', es: '', ko: '', vi: '' },
    prev: "Previous review",
    next: "Next review",
  },
  story: {
    eyebrow: "New · Story maker",
    titleLead: "Learned a word?",
    titleAccent: "Post it.",
    lede: "Turn any word into an Instagram Story. Pick a photo, frame it, choose the ratio and the colour.",
    caption: "learn Japanese with Yumo",
  },
  footer: {
    tagline: 'Japanese, without opening an app.',
    support: 'Support',
    jlpt: 'JLPT word lists',
    privacy: 'Privacy',
    terms: 'Terms',
    contact: 'Contact',
    /** Accessible name for each icon-only social link. */
    social: 'Yumo on {network}',
    /** Marker appended to links that leave the reader's language. */
    englishOnly: '',
    attribution:
      '© 2026 Yumo by SofDji. Stroke order diagrams © KanjiVG (Ulrich Apel), CC BY-SA 4.0. French, German and Spanish translations include data from JMdict/EDICT (EDRDG), used under CC BY-SA 4.0.',
  },
  meta: {
    title: "Yumo: Learn Japanese — translator & Lock Screen widget",
    description:
      "Yumo puts a new Japanese word on your Lock Screen every few hours, and its AI translator explains any sentence word by word. 8,000+ words, JLPT N5 to N1.",
    ogDescription:
      'A new Japanese word every few hours, and a translator that teaches you the sentence. 8,000+ words, JLPT N5 to N1.',
  },
};

export type Dictionary = typeof en;
