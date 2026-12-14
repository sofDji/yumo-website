import type { Dictionary } from './en';

// Typed as Dictionary, so a key added to en.ts and forgotten here fails the
// build rather than silently rendering English inside a German page. Informal
// "du" throughout, as the app itself addresses its users.
export const de: Dictionary = {
  nav: {
    home: 'Yumo Startseite',
    links: [
      { href: '#how', label: 'So funktioniert’s' },
      { href: '#features', label: 'Funktionen' },
      { href: '#kana', label: 'Kana' },
      { href: '#levels', label: 'Stufen' },
      { href: '#pricing', label: 'Preis' },
    ],
    comingSoon: 'Bald verfügbar',
    getIphone: 'Für iPhone laden',
    getAndroid: 'Für Android laden',
    getApp: 'App holen',
    language: 'Sprache',
  },
  cta: {
    comingSoon: 'Bald verfügbar',
    freeOn: 'Kostenlos im App Store und bei Google Play',
    androidSoon: 'Kostenlos im App Store. Android folgt bald.',
    iphoneSoon: 'Kostenlos bei Google Play. iPhone folgt bald.',
    iphone: 'Für iPhone laden',
    android: 'Für Android laden',
  },
  appBanner: {
    label: 'Hol dir die Yumo-App',
    get: 'Laden',
    dismiss: 'Schließen',
  },
  hero: {
    /** Inside the H1, above the headline: names the product for the brand query. */
    brandLine: "Yumo · das japanische Wort-Widget und Übersetzer",
    titleLead: 'Japanisch lernen,',
    titleAccent: 'ganz nebenbei',
    lede: "Alle paar Stunden ein neues japanisches Wort auf deinem Sperrbildschirm, mit einem echten Satz dazu. Übe es, schreibe es und behalte es ganz ohne Mühe.",
    ledeWithShare: "Alle paar Stunden ein neues japanisches Wort auf deinem Sperrbildschirm, mit einem echten Satz dazu. Übe es, schreibe es und teile es jetzt auch.",
    onStore: "im App Store",
    isNew: "Neu: Wörter als Story teilen",
    isNewTranslator: "Neu: der Übersetzer",
    ledeTranslator: "Alle paar Stunden ein neues japanisches Wort auf deinem Sperrbildschirm, und jetzt ein Übersetzer, der dir den Satz beibringt, nicht nur die Antwort.",
    rated: "Mit {rating} von 5 bewertet",
  },
  how: {
    eyebrow: 'So funktioniert’s',
    titleLead: 'Drei Schritte, dann',
    titleAccent: 'nichts mehr',
    lede: 'Yumo richtest du einmal ein und vergisst es dann. Gelernt wird auf Bildschirmen, auf die du ohnehin schaust.',
    steps: [
      {
        n: '01',
        title: 'Widget hinzufügen',
        body: 'Drück lange auf deinen Sperr- oder Home-Bildschirm und setz Yumo dazu. Das ist die ganze Einrichtung.',
      },
      {
        n: '02',
        title: 'Wähl deinen Rhythmus',
        body: 'Ein neues Wort alle 6, 12 oder 24 Stunden in der Gratisversion. Alle 1, 2, 3 oder 4 Stunden mit Pro.',
      },
      {
        n: '03',
        title: 'Denk nicht mehr dran',
        body: 'Die Wörter kommen, während du auf die Uhr schaust. Tipp eins an, um es zu hören, zu speichern oder seine Striche nachzuzeichnen.',
      },
    ],
  },
  lockScreen: {
    eyebrow: 'Sperrbildschirm',
    titleLead: 'Gelernt, noch bevor du',
    titleAccent: 'entsperrst',
    date: 'Montag, 2. November',
    sentence: { before: 'Der ', word: 'Montag', after: ' gehört verboten.' },
    points: [
      {
        h: 'Der Bildschirm, den du am häufigsten siehst',
        p: 'Du schaust jeden Tag dutzende Male auf deinen Sperrbildschirm, ohne es dir vorzunehmen. Yumo legt dort ein Wort ab – so liest du es, bevor du überhaupt ans Lernen gedacht hast.',
      },
      {
        h: 'Ein Beispielsatz, genau dort',
        p: 'Mit Yumo Pro schaltest du eine Live-Aktivität ein: Jedes neue Wort bringt einen Beispielsatz auf deinen Sperrbildschirm, auf Japanisch, in Romaji und in deiner Sprache, das Wort hervorgehoben. Dafür brauchst du ein iPhone mit iOS 17.2 oder neuer und eine Internetverbindung.',
      },
      {
        h: 'Rechteckig oder einzeilig',
        p: 'Das rechteckige Widget zeigt das Kanji, seine Lesung und seine Bedeutung. Das einzeilige steht als schmale Zeile neben der Uhrzeit, wenn du es fast unsichtbar haben willst.',
      },
      {
        h: 'Nur auf dem iPhone, und wir sagen es offen',
        p: 'Sperrbildschirm-Widgets sind eine iOS-Funktion. Android-Handys haben keine, deshalb lebt Yumo auf Android stattdessen auf dem Home-Bildschirm.',
      },
    ],
  },
  homeScreen: {
    eyebrow: 'Home-Bildschirm',
    titleLead: 'Und auf dem Bildschirm, mit dem du',
    titleAccent: 'arbeitest',
    titleTail: '',
    points: [
      {
        h: 'Klein oder mittel',
        p: 'Jedes Widget hat seine eigene Stufe und seinen eigenen Rhythmus – so kannst du gleichzeitig N5 auf dem Sperrbildschirm und N3 auf dem Home-Bildschirm laufen lassen.',
      },
      {
        h: 'Auf Android',
        p: 'Ein skalierbares Widget für den Home-Bildschirm, das der Stufe und dem Rhythmus folgt, die du in der App einstellst. Android hat keine Sperrbildschirm-Widgets, und Yumo tut auch nicht so.',
      },
      {
        h: 'Immer richtig, immer offline',
        p: 'Welches Wort erscheint, ergibt sich allein aus der Uhrzeit und deinen Einstellungen. Kein Server entscheidet darüber, deshalb ist es auf jedem Gerät gleich und funktioniert im Flugmodus.',
      },
    ],
  },
  translator: {
    eyebrow: "Neu · Übersetzer",
    titleLead: "Dein Dolmetscher",
    titleAccent: "für die Tasche",
    lede: "Tippe oder sprich einen Satz in deiner Sprache und bekomm natürliches Japanisch, mit Kanji, Kana und Romaji. Dann sieh, wie er aufgebaut ist, Wort für Wort. Es geht auch andersherum, vom Japanischen in deine Sprache.",
    shots: [
      { alt: "Ein ins Japanische übersetzter Satz mit Lesung und Romaji", caption: "Dein Satz, in natürlichem Japanisch" },
      { alt: "Ein Wort des Satzes erklärt: Lesung, Bedeutung und Rolle", caption: "Jedes Wort: was es bedeutet und warum es dasteht" },
      { alt: "Derselbe Satz locker, höflich und förmlich", caption: "Locker, höflich oder förmlich" },
    ],
    cards: [
      { title: "Wort für Wort", body: "Tippe auf ein Wort und sieh, was es bedeutet und was es im Satz tut. Ein Verb wird in seine Teile zerlegt." },
      { title: "Drei Tonlagen", body: "Derselbe Satz locker, höflich oder förmlich, und wann du welchen nimmst." },
      { title: "Beispiele, dann Ausprobieren", body: "Beispielsätze auf deiner Stufe zu jedem Wort, dann schreib deinen eigenen und bekomm einen Punkt zum Verbessern." },
    ],
    free: "{n} kostenlose Übersetzungen pro Woche",
    fine: "Kostenlose Anmeldung mit Apple oder Google · braucht Internet",
  },
  features: {
    eyebrow: 'Funktionen',
    titleLead: 'Kleine App,',
    titleAccent: 'viel',
    titleTail: 'dahinter',
    lede: 'Alles hier funktioniert ohne Konto, ohne Verbindung und ohne irgendetwas irgendwohin zu senden.',
    items: [
      {
        id: 'strokes',
        title: 'Striche nachzeichnen',
        body: 'Übe, Kanji und Kana zu schreiben – mit geführter Strichfolge von KanjiVG.',
      },
      {
        id: 'audio',
        title: 'Jedes Wort hören',
        body: 'Japanische Aussprache über die eingebaute Stimme deines Geräts. Keine Downloads, kein Streaming.',
      },
      {
        id: 'favourites',
        title: 'Behalten, was zählt',
        body: 'Speichere die Wörter, die du wiedersehen willst; sie bleiben auf deinem Gerät.',
      },
      {
        id: 'languages',
        title: 'Sechs Bedeutungssprachen',
        body: 'Englisch, Französisch, Deutsch, Spanisch, Koreanisch und Vietnamesisch, alle in der App enthalten.',
      },
      {
        id: 'browse',
        title: 'Das Wörterbuch entdecken',
        body: 'Über 8.000 Wörter mit Lesungen und Bedeutungen. N5 in der Gratisversion, alle Stufen mit Pro.',
      },
      {
        id: 'themes',
        title: 'Designs',
        body: 'Hell, dunkel oder wie das System, dazu mit Pro Widget-Farben, Transparenz und Textfarbe.',
      },
      {
        id: 'notifications',
        title: 'Mitteilungen im selben Takt',
        body: 'Optionale Wort-Mitteilungen im Rhythmus des Widgets, lokal geplant.',
      },
      {
        id: 'offline',
        title: "Ein Offline-Wörterbuch",
        body: "Alle Wörter sind in der App, Lernen braucht keine Verbindung. Nur der Übersetzer geht online.",
      },
    ],
  },
  kana: {
    eyebrow: 'Kana',
    titleLead: 'Fang dort an, wo Japanisch',
    titleAccent: 'anfängt',
    tabTitle: 'Üben',
    hiragana: 'Hiragana',
    katakana: 'Katakana',
    basic: 'Grundzeichen',
    points: [
      {
        h: 'Beide Schriften, jedes Kana',
        p: 'Hiragana und Katakana nebeneinander: die {basic} Grundzeichen, {dakuten} mit Dakuten und Handakuten und {combo} Kombinationen, jeweils mit Romaji.',
      },
      {
        h: 'Tipp eins an, um es zu schreiben',
        p: 'Jedes Zeichen öffnet eine Übung zur Strichfolge, von あ bis ヲ. Kombinationen wie きゃ übst du Zeichen für Zeichen.',
      },
      {
        h: 'Für alle kostenlos',
        p: 'Die Kana-Tabellen oben im Tab „Üben“ gehören zur Gratisversion. Kein Pro, kein Konto, und sie funktionieren offline wie der Rest von Yumo.',
      },
    ],
  },
  levels: {
    eyebrow: 'Stufen',
    titleLead: 'N5 bis N1, oder lass es',
    titleAccent: 'aufsteigen',
    lede: 'Alle {total} Wörter, sortiert nach JLPT-Stufe. Yumo startet dich im Auto-Modus bei N5; mit Yumo Pro steigst du mit den Tagen auf, und frühere Wörter kommen zur Wiederholung zurück. Oder wähl eine Stufe und bleib dabei.',
    words: '{n} Wörter',
    // The reference page is English-only, so the marker rides on the button.
    reference: {
      title: 'Die ganze N5-Liste ansehen',
      body: 'Alle {n} Wörter der Stufe, mit der alle anfangen – frei lesbar, ohne Konto, ohne Installation.',
      cta: 'N5-Wortschatz ansehen',
    },
    blurbs: {
      n5: 'Die ersten 719 Wörter. Alles in der Gratisversion.',
      n4: 'Alltägliche Verben und Adjektive, die du wirklich hören wirst.',
      n3: 'Die Brückenstufe und der größte Sprung im Wortschatz.',
      n2: 'Japanisch aus Zeitung und Büro.',
      n1: 'Die Kür – 2.794 Wörter, die die meisten Kurse nie erreichen.',
    },
  },
  browse: {
    eyebrow: 'Wörterbuch',
    titleLead: 'Das ganze Wörterbuch,',
    titleAccent: 'durchsuchbar',
    tabTitle: 'Wörterbuch',
    searchPlaceholder: 'Suche Kanji, Kana, Romaji, Bedeutung…',
    all: 'Alle',
    points: [
      {
        h: 'Such so, wie du dich erinnerst',
        p: 'Durchsuche {total} Wörter nach Kanji, Kana, Romaji oder Bedeutung. Jeder Eintrag hat seine Lesung, sein Romaji, seine JLPT-Stufe und Bedeutungen auf Englisch, Französisch, Deutsch, Spanisch, Koreanisch und Vietnamesisch.',
      },
      {
        h: 'N5 gratis, alle Stufen mit Pro',
        p: 'In der Gratisversion umfasst das Wörterbuch die Stufe N5 – {n5} Wörter. Yumo Pro öffnet alle Stufen darüber.',
      },
      {
        h: 'Offline, wie der Rest von Yumo',
        p: 'Alles steckt in der App, die Suche funktioniert also ganz ohne Verbindung.',
      },
    ],
  },
  pricing: {
    eyebrow: 'Preis',
    titleLead: "Kostenlos starten,",
    titleAccent: "für immer behalten",
    lede: "Yumo Pro bleibt ein einmaliger Kauf, für immer deins. Pro+ ist das einzige Abo, und nur für unbegrenzte Übersetzungen.",
    freeName: 'Gratis',
    proName: 'Yumo Pro',
    once: 'einmalig',
    free: [
      'N5-Wortschatz – {n5} Wörter',
      'Ein neues Wort alle 6, 12 oder 24 Stunden',
      'Widgets für Sperr- und Home-Bildschirm',
      'Hiragana- und Katakana-Tabelle',
      'Aussprache und Strichfolge-Übung',
      'Favoriten, Mitteilungen und Designs',
      "{free} Übersetzungen pro Woche",
    ],
    pro: [
      'Alle Stufen, N5 bis N1 – alle {total} Wörter',
      'Ein neues Wort alle 1, 2, 3 oder 4 Stunden',
      'Beispielsätze auf dem Sperrbildschirm (iPhone)',
      'Der Auto-Weg, von N5 bis N1',
      'Das ganze Wörterbuch entdecken',
      'Widget-Farben, Transparenz und Textfarbe',
    ],
    plus: {
      name: "Pro+",
      tag: "Übersetzer",
      month: "/ Monat",
      monthly: "monatlich",
      yearly: "jährlich",
      orYearly: "oder {price} im Jahr, zwei Monate geschenkt",
      cancel: "Jederzeit kündbar in den Einstellungen deines Apple-Kontos.",
      items: [
        "Unbegrenzte Übersetzungen, in beide Richtungen (faire Nutzung)",
        "Jeder Satz zerlegt, Wort für Wort",
        "Tonlage, Beispiele und Ausprobieren",
      ],
      creditsLead: "Noch kein Abo? Credit-Pakete, die nie verfallen:",
      credits: "{n} Credits",
      each: "{price} pro Stück",
    },
  },
  privacy: {
    eyebrow: 'Datenschutz',
    titleLead: "Sie will",
    titleAccent: "fast nichts",
    lede: "Kein Profil, keine Werbung. Wörter, Widget und Üben funktionieren ohne Konto; nur der Übersetzer braucht eins.",
    claims: [
      {
        title: "Ein Konto nur zum Übersetzen",
        body: "Anmeldung mit Apple oder Google, nur für den Übersetzer. Deine Gratis-Übersetzungen, dein Verlauf und deine Käufe hängen am Konto, und du kannst es jederzeit in den Einstellungen löschen.",
      },
      {
        title: "Dein Satz, sonst nichts",
        body: "Sätze übersetzt Claude, die KI von Anthropic. Der Yumo-Server schickt ihr nur den Satz, nichts, was dich identifiziert.",
      },
      {
        title: "Kein Tracking",
        body: "Keine Nutzungsanalyse, keine Absturzberichte, keine Werbe-IDs. Nichts verfolgt dich über Apps hinweg.",
      },
      {
        title: "Ein Offline-Wörterbuch",
        body: "Alle Wörter sind in der App und funktionieren im Flugmodus. Gespeicherte Wörter und Fortschritt bleiben auf deinem Handy.",
      },
    ],
    exceptionBefore:
      "Was sonst dein Handy verlässt: Ein Kauf von Yumo Pro, Pro+ oder Credits geht an Apple (oder im Web an Stripe, das die Kartenzahlung abwickelt) und an RevenueCat, das ihn prüft, damit du ihn wiederherstellen kannst; die optionalen Neuigkeiten-Mitteilungen laufen über OneSignal, das das Push-Token deines Geräts erhält; und der Satz auf dem Sperrbildschirm (Yumo Pro) schickt Sprache, Zeitzone und Wort-Einstellungen an den Yumo-Server. Alles steht ausführlich in der ",
    exceptionLink: 'Datenschutzerklärung',
    exceptionAfter: ' (auf Englisch).',
  },
  faq: {
    eyebrow: 'Fragen',
    title: 'Bevor du fragst',
    playSoon: 'Noch nicht: Wir arbeiten an der Android-Version, bei Google Play gibt es sie noch nicht.',
    // Fills {platforms} in the first answer: Android joins it once Play lists the app.
    platforms: 'iPhone und Android',
    platformsSoon: 'iPhone und Web, eine Android-Version ist in Arbeit',
    // Fills {web} in the Android answer once lib/site has WEB_APP_URL.
    webApp: 'Bis dahin kannst du Yumo auf einem Android-Handy im Web nutzen, unter {url}: mit dem Übersetzer, dem Wörterbuch, den Kana-Tabellen und Übungen.',
    items: [
      {
        q: 'Was ist Yumo?',
        a: "Yumo ist eine App zum Japanischlernen für {platforms}. Ihr Widget zeigt dir alle paar Stunden ein neues japanisches Wort auf dem Sperr- oder Home-Bildschirm, und ihr Übersetzer macht aus jedem Satz natürliches Japanisch und erklärt ihn Wort für Wort. Die Stufe N5 und {free} Übersetzungen pro Woche sind kostenlos; ein einmaliger Kauf von Yumo Pro für {price} schaltet alle {total} Wörter frei, von N5 bis N1, und Pro+ macht die Übersetzungen unbegrenzt.",
      },
      {
        q: "Wie funktioniert der Übersetzer?",
        a: "Tippe oder sprich einen Satz auf Deutsch, Englisch, Französisch, Spanisch, Koreanisch oder Vietnamesisch, oder auf Japanisch, und Yumo gibt dir die Übersetzung mit Kanji, Kana und Romaji. Dann zerlegt es den Satz Wort für Wort, zeigt ihn in drei Tonlagen und gibt dir Beispiele zum Üben.",
      },
      {
        q: "Brauche ich ein Konto?",
        a: "Nur für den Übersetzer: eine kostenlose Anmeldung mit Apple oder Google, damit deine Gratis-Übersetzungen und dein Verlauf mitkommen. Wörter, Widget, Kana und Üben funktionieren ohne Konto.",
      },
      {
        q: "Wie viele Übersetzungen sind kostenlos?",
        a: "{free} pro Woche, zurückgesetzt am Montag. Mit Pro+ sind sie unbegrenzt, oder du kaufst Credit-Pakete, die nie verfallen.",
      },
      {
        q: "Funktioniert Yumo weiterhin offline?",
        a: "Ja. Wörterbuch, Widget, Kana und Üben funktionieren offline. Der Übersetzer und der Satz auf dem Sperrbildschirm brauchen eine Verbindung.",
      },
      {
        q: 'Kann ich Hiragana und Katakana lernen?',
        a: 'Ja. Die Kana-Tabellen oben im Tab „Üben“ zeigen beide Schriften mit Romaji – Grundzeichen, Dakuten und Handakuten sowie Kombinationen – und ein Tipp auf ein Kana öffnet die Strichfolge-Übung. Das ist kostenlos, ganz ohne Yumo Pro.',
      },
      {
        q: 'Warum hat sich das Wort nicht geändert?',
        a: 'Yumo wechselt in einem festen Rhythmus – alle 6, 12 oder 24 Stunden gratis, oder alle 1 bis 4 Stunden mit Pro. Dazwischen bleibt das Wort stehen. Das ist Absicht: Ein Wort, das du ein paar Stunden lang siehst, ist ein Wort, das du dir merkst.',
      },
      {
        q: 'Funktioniert es auf Android?',
        a: '{playSoon} {web} Auf Android ist Yumo ein Widget für den Home-Bildschirm: Android-Handys haben keine Sperrbildschirm-Widgets, dieser Teil bleibt also dem iPhone vorbehalten.',
      },
      {
        q: 'Ist Yumo Pro ein Abo?',
        a: "Nein. Es ist ein Einmalkauf, verknüpft mit deinem App-Store- oder Google-Play-Konto, und auf jedem Gerät wiederherstellbar, auf dem du angemeldet bist. Pro+, für unbegrenzte Übersetzungen, ist das einzige Abo und jederzeit kündbar.",
      },
      {
        q: "Ist Yumo kostenlos?",
        a: "Ja. Das Widget, die N5-Wörter, die Hiragana- und Katakana-Tabelle und {free} Übersetzungen pro Woche sind kostenlos, ohne Konto außer für den Übersetzer. Du zahlst nur, wenn du mehr willst.",
      },
      {
        q: "Was kostet Yumo Pro?",
        a: "Yumo Pro ist ein einmaliger Kauf für {price} und schaltet alle {total} Wörter von N5 bis N1 frei. Pro+ für unbegrenzte Übersetzungen ist ein eigenes Abo, monatlich oder jährlich.",
      },
      {
        q: 'Ich höre nichts, wenn ich auf den Lautsprecher tippe.',
        a: 'Yumo spricht über die eingebaute japanische Stimme deines Geräts. Ist keine installiert, füge eine in den Bedienungshilfen hinzu – auf dem iPhone unter „Gesprochene Inhalte“, auf Android unter „Sprachausgabe“.',
      },
      {
        q: 'Wie bekomme ich eine Erstattung?',
        a: 'Bei einem Kauf in der App laufen Erstattungen über Apple und Google, nicht über uns: Nutze reportaproblem.apple.com oder deinen Bestellverlauf bei Google Play. Bei einem Kauf im Web (app.yumo.lol) schreib uns mit der E-Mail-Adresse von deiner Quittung.',
      },
    ],
  },
  reviews: {
    titleLead: "Die Leute",
    titleAccent: "mögen es",
    titleEnd: "wirklich",
    translatedFrom: "Aus dem {language} übersetzt",
    languages: { en: "Englischen", fr: "Französischen", de: '', es: '', ko: '', vi: '' },
    prev: "Vorherige Bewertung",
    next: "Nächste Bewertung",
  },
  story: {
    eyebrow: "Neu · Story-Maker",
    titleLead: "Ein Wort gelernt?",
    titleAccent: "Poste es.",
    lede: "Mach aus jedem Wort eine Instagram-Story. Wähle ein Foto, setze den Ausschnitt, dann Format und Farbe.",
    caption: "lerne Japanisch mit Yumo",
  },
  footer: {
    tagline: 'Japanisch, ohne eine App zu öffnen.',
    support: 'Hilfe',
    jlpt: 'N5-Wortliste',
    privacy: 'Datenschutz',
    terms: 'Nutzungsbedingungen',
    contact: 'Kontakt',
    social: 'Yumo auf {network}',
    englishOnly: ' (EN)',
    attribution:
      '© 2026 Yumo von SofDji. Strichfolge-Diagramme © KanjiVG (Ulrich Apel), CC BY-SA 4.0. Die französischen, deutschen und spanischen Übersetzungen enthalten Daten aus JMdict/EDICT (EDRDG), verwendet unter CC BY-SA 4.0.',
  },
  meta: {
    title: "Yumo: Japanisch lernen — Übersetzer & Wort-Widget",
    description:
      "Yumo zeigt neue japanische Wörter auf dem Sperrbildschirm, und sein KI-Übersetzer erklärt jeden Satz Wort für Wort. Über 8.000 Wörter, N5 bis N1.",
    ogDescription:
      "Alle paar Stunden ein neues japanisches Wort, und ein Übersetzer, der dir den Satz beibringt. Über 8.000 Wörter, N5 bis N1.",
  },
};
