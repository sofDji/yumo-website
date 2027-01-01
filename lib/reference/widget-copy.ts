// Copy for the /japanese-widget page, in every locale.
//
// Placeholders: {n5} N5 word count, {total} total words, {price} Yumo Pro's
// price (localised on the page), {free} free translations a week.
//
// The "at a glance" table and the comparison exist for answer engines as much
// as for people: short, checkable facts about the app in one place, and an
// honest comparison by kind of tool, naming no competitor.
import type { Locale } from '../i18n/locales';

interface Qa {
  q: string;
  a: string;
}

export interface WidgetCopy {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  stepsTitle: string;
  steps: { h: string; p: string }[];
  glanceTitle: string;
  glance: [string, string][];
  updated: string;
  compareTitle: string;
  compareLede: string;
  compareCols: [string, string, string];
  compare: [string, string, string, string][];
  faqTitle: string;
  faq: Qa[];
  more: { lead: string; kana: string; kanji: string; vocab: string };
}

export const WIDGET_COPY: Record<Locale, WidgetCopy> = {
  en: {
    title: 'Japanese Word Widget for your iPhone Lock Screen — Yumo',
    description:
      'A Japanese word of the day widget for the iPhone Lock Screen and Home Screen: kanji, reading and meaning, a new word every few hours, JLPT N5 to N1. Free.',
    eyebrow: 'iPhone widget',
    h1: 'A Japanese word widget for your Lock Screen',
    intro:
      'Yumo puts a new Japanese word on your iPhone Lock Screen and Home Screen every few hours: the kanji, how to read it and what it means. You read it each time you check your phone, without opening an app or deciding to study. {n5} JLPT N5 words are free, and all {total} words from N5 to N1 come with Yumo Pro.',
    stepsTitle: 'How to add the widget',
    steps: [
      {
        h: 'On the Lock Screen',
        p: 'Install Yumo, then touch and hold your Lock Screen, tap Customize, choose the Lock Screen and tap the widget area under the time. Pick Yumo: the rectangular widget shows kanji, reading and meaning, the inline one is a single line above the clock.',
      },
      {
        h: 'On the Home Screen',
        p: 'Touch and hold an empty spot on your Home Screen, tap Edit, then Add Widget, and search for Yumo. Choose the small or medium size.',
      },
      {
        h: 'Pick a level and a rhythm',
        p: 'Open the widget’s settings to choose the JLPT level and how often the word changes. That is the whole setup: after that, you learn from screens you already look at.',
      },
    ],
    glanceTitle: 'Yumo at a glance',
    glance: [
      ['What it is', 'A Japanese vocabulary app whose widget shows a new word on the Lock Screen or Home Screen every few hours'],
      ['Platforms', 'iPhone for the widget. Translator, dictionary and practice also on the web, on Android and computers. Android app in the works'],
      ['Price', 'Free to start. Yumo Pro: {price}, one-time purchase. Pro+: optional subscription for unlimited translations'],
      ['Words', '{total} words from JLPT N5 to N1; the {n5} N5 words are free'],
      ['Widgets', 'Lock Screen (rectangular and inline) and Home Screen (small and medium)'],
      ['How often the word changes', 'Every 6, 12 or 24 hours for free; every 1 to 4 hours with Yumo Pro'],
      ['Meanings in', 'English, French, German, Spanish, Korean and Vietnamese'],
      ['Offline', 'The dictionary and the widget work offline; the Translator needs a connection'],
      ['Translator', '{free} free translations a week, unlimited with Pro+'],
      ['Account', 'Not needed, except for the Translator (Sign in with Apple or Google)'],
    ],
    updated: 'Updated January 2027',
    compareTitle: 'A widget, a flashcard app or a course?',
    compareLede: 'They do different jobs, and many learners use more than one. Here is how a Lock Screen widget like Yumo differs.',
    compareCols: ['Lock Screen widget (Yumo)', 'Flashcard app', 'Course app'],
    compare: [
      ['Where you learn', 'On your Lock Screen, without opening an app', 'In review sessions inside the app', 'In lessons inside the app'],
      ['Effort each day', 'A glance each time you pick up your phone', 'A review session', 'A lesson'],
      ['If you skip a day', 'Nothing to catch up on', 'Reviews pile up', 'The course waits for you'],
      ['Best for', 'Building vocabulary in the background', 'Memorising a large list precisely', 'Grammar and a guided path'],
    ],
    faqTitle: 'Questions about the widget',
    faq: [
      {
        q: 'Is there a Japanese word of the day widget for iPhone?',
        a: 'Yes. Yumo puts a Japanese word on your iPhone Lock Screen or Home Screen, with its kanji, its reading and its meaning, and changes it on a rhythm you choose: every 6, 12 or 24 hours for free, or every 1 to 4 hours with Yumo Pro.',
      },
      {
        q: 'Is the Japanese widget free?',
        a: 'Yes. The widget, the {n5} JLPT N5 words and the hiragana and katakana chart are free. A one-time {price} Yumo Pro purchase unlocks all {total} words from N5 to N1 and a faster rhythm. There is no subscription for the words.',
      },
      {
        q: 'Can I choose my JLPT level?',
        a: 'Yes, with Yumo Pro, which opens N4 to N1. Each widget has its own level and rhythm, so you can run N5 on the Lock Screen and N3 on the Home Screen at the same time, or follow the Auto path from N5 to N1. The free version shows N5.',
      },
      {
        q: 'Does the widget need an internet connection?',
        a: 'No. Every word ships inside the app, and the word shown is worked out from the time and your settings on the phone, so the widget works in aeroplane mode. Only the example sentence on the Lock Screen and the Translator go online.',
      },
      {
        q: 'Is there a Japanese widget for Android?',
        a: 'Not from Yumo yet: the Android app, with a resizable Home Screen widget, is in the works and is not on Google Play. In the meantime, on a Samsung, a Pixel or any other Android phone, you can use Yumo in your browser at app.yumo.lol: the Translator, the dictionary, the kana charts and practice.',
      },
      {
        q: 'Which iPhones can use the widget?',
        a: 'Any iPhone on iOS 16.4 or later. The example sentence on the Lock Screen, a Yumo Pro option, needs iOS 17.2 or later.',
      },
      {
        q: 'Can the widget help me learn JLPT vocabulary?',
        a: 'Yes. Every word comes from the JLPT lists, N5 to N1, and the free version goes through the {n5} N5 words. The widget is good for meeting words again and again; to check that you remember them, use the practice in the app.',
      },
    ],
    more: {
      lead: 'Free references while you learn:',
      kana: 'Hiragana and katakana charts',
      kanji: 'JLPT N5 kanji',
      vocab: 'JLPT N5 word list',
    },
  },
  fr: {
    title: 'Widget de mots japonais pour l’écran verrouillé — Yumo',
    description:
      'Un widget « mot japonais du jour » pour l’écran verrouillé de l’iPhone : kanji, lecture et sens, un mot nouveau toutes les quelques heures, N5 à N1. Gratuit.',
    eyebrow: 'Widget iPhone',
    h1: 'Un widget de mots japonais pour votre écran verrouillé',
    intro:
      'Yumo affiche un nouveau mot japonais sur l’écran verrouillé et l’écran d’accueil de votre iPhone toutes les quelques heures : le kanji, sa lecture et son sens. Vous le lisez chaque fois que vous regardez votre téléphone, sans ouvrir d’app ni décider de réviser. Les {n5} mots du JLPT N5 sont gratuits, et les {total} mots du N5 au N1 viennent avec Yumo Pro.',
    stepsTitle: 'Comment ajouter le widget',
    steps: [
      {
        h: 'Sur l’écran verrouillé',
        p: 'Installez Yumo, puis maintenez le doigt sur l’écran verrouillé, touchez Personnaliser, choisissez l’écran verrouillé et touchez la zone des widgets sous l’heure. Choisissez Yumo : le widget rectangulaire montre kanji, lecture et sens, le widget en ligne tient sur une ligne au-dessus de l’heure.',
      },
      {
        h: 'Sur l’écran d’accueil',
        p: 'Maintenez le doigt sur un espace vide de l’écran d’accueil, touchez Modifier, puis Ajouter un widget, et cherchez Yumo. Choisissez la petite ou la moyenne taille.',
      },
      {
        h: 'Choisissez un niveau et un rythme',
        p: 'Ouvrez les réglages du widget pour choisir le niveau JLPT et la fréquence de changement du mot. C’est tout : ensuite, vous apprenez sur des écrans que vous regardez déjà.',
      },
    ],
    glanceTitle: 'Yumo en bref',
    glance: [
      ['Ce que c’est', 'Une app de vocabulaire japonais dont le widget affiche un nouveau mot sur l’écran verrouillé ou d’accueil toutes les quelques heures'],
      ['Plateformes', 'iPhone pour le widget. Traducteur, dictionnaire et entraînement aussi sur le web, sur Android et ordinateur. App Android en préparation'],
      ['Prix', 'Gratuit pour commencer. Yumo Pro : {price}, achat unique. Pro+ : abonnement facultatif pour des traductions illimitées'],
      ['Mots', '{total} mots du JLPT N5 au N1 ; les {n5} mots N5 sont gratuits'],
      ['Widgets', 'Écran verrouillé (rectangulaire et en ligne) et écran d’accueil (petit et moyen)'],
      ['Fréquence du mot', 'Toutes les 6, 12 ou 24 heures en gratuit ; toutes les 1 à 4 heures avec Yumo Pro'],
      ['Sens en', 'français, anglais, allemand, espagnol, coréen et vietnamien'],
      ['Hors ligne', 'Le dictionnaire et le widget marchent hors ligne ; le Traducteur a besoin d’une connexion'],
      ['Traducteur', '{free} traductions gratuites par semaine, illimitées avec Pro+'],
      ['Compte', 'Inutile, sauf pour le Traducteur (connexion avec Apple ou Google)'],
    ],
    updated: 'Mis à jour en janvier 2027',
    compareTitle: 'Widget, app de flashcards ou cours ?',
    compareLede: 'Ils n’ont pas le même rôle, et beaucoup d’apprenants en utilisent plusieurs. Voici ce qui distingue un widget d’écran verrouillé comme Yumo.',
    compareCols: ['Widget d’écran verrouillé (Yumo)', 'App de flashcards', 'App de cours'],
    compare: [
      ['Où vous apprenez', 'Sur l’écran verrouillé, sans ouvrir d’app', 'Dans des séances de révision', 'Dans des leçons'],
      ['Effort quotidien', 'Un coup d’œil à chaque fois que vous prenez votre téléphone', 'Une séance de révision', 'Une leçon'],
      ['Si vous sautez un jour', 'Rien à rattraper', 'Les révisions s’accumulent', 'Le cours vous attend'],
      ['Idéal pour', 'Enrichir son vocabulaire en arrière-plan', 'Mémoriser une longue liste avec précision', 'La grammaire et un parcours guidé'],
    ],
    faqTitle: 'Questions sur le widget',
    faq: [
      {
        q: 'Existe-t-il un widget « mot japonais du jour » pour iPhone ?',
        a: 'Oui. Yumo affiche un mot japonais sur l’écran verrouillé ou d’accueil de votre iPhone, avec son kanji, sa lecture et son sens, et le change au rythme que vous choisissez : toutes les 6, 12 ou 24 heures en gratuit, ou toutes les 1 à 4 heures avec Yumo Pro.',
      },
      {
        q: 'Le widget japonais est-il gratuit ?',
        a: 'Oui. Le widget, les {n5} mots du JLPT N5 et le tableau des hiragana et katakana sont gratuits. Un achat unique de Yumo Pro à {price} débloque les {total} mots du N5 au N1 et un rythme plus rapide. Il n’y a pas d’abonnement pour les mots.',
      },
      {
        q: 'Puis-je choisir mon niveau JLPT ?',
        a: 'Oui, avec Yumo Pro, qui ouvre le N4 au N1. Chaque widget a son niveau et son rythme : N5 sur l’écran verrouillé et N3 sur l’écran d’accueil en même temps, ou le parcours Auto du N5 au N1. La version gratuite affiche le N5.',
      },
      {
        q: 'Le widget a-t-il besoin d’internet ?',
        a: 'Non. Tous les mots sont dans l’app, et le mot affiché est calculé à partir de l’heure et de vos réglages sur le téléphone : le widget marche en mode avion. Seuls la phrase d’exemple sur l’écran verrouillé et le Traducteur passent par internet.',
      },
      {
        q: 'Existe-t-il un widget japonais pour Android ?',
        a: 'Pas encore chez Yumo : l’app Android, avec un widget d’écran d’accueil redimensionnable, est en préparation et n’est pas sur Google Play. En attendant, sur un Samsung, un Pixel ou tout autre téléphone Android, vous pouvez utiliser Yumo dans votre navigateur, sur app.yumo.lol : le Traducteur, le dictionnaire, les tableaux des kana et l’entraînement.',
      },
      {
        q: 'Quels iPhone peuvent utiliser le widget ?',
        a: 'Tous les iPhone sous iOS 16.4 ou plus récent. La phrase d’exemple sur l’écran verrouillé, une option de Yumo Pro, demande iOS 17.2 ou plus récent.',
      },
      {
        q: 'Le widget aide-t-il à apprendre le vocabulaire du JLPT ?',
        a: 'Oui. Chaque mot vient des listes du JLPT, du N5 au N1, et la version gratuite parcourt les {n5} mots du N5. Le widget sert à recroiser les mots souvent ; pour vérifier que vous les retenez, utilisez l’entraînement dans l’app.',
      },
    ],
    more: {
      lead: 'Des références gratuites pour apprendre :',
      kana: 'Tableaux des hiragana et katakana',
      kanji: 'Kanji du JLPT N5',
      vocab: 'Vocabulaire du JLPT N5',
    },
  },
  de: {
    title: 'Japanisch-Wort-Widget für den Sperrbildschirm — Yumo',
    description:
      'Ein Widget mit einem japanischen Wort des Tages für den iPhone-Sperrbildschirm: Kanji, Lesung und Bedeutung, alle paar Stunden neu, N5 bis N1. Kostenlos.',
    eyebrow: 'iPhone-Widget',
    h1: 'Ein Widget mit japanischen Wörtern für deinen Sperrbildschirm',
    intro:
      'Yumo zeigt alle paar Stunden ein neues japanisches Wort auf dem Sperr- und Home-Bildschirm deines iPhones: das Kanji, seine Lesung und seine Bedeutung. Du liest es bei jedem Blick aufs Handy, ohne eine App zu öffnen oder dich zum Lernen zu entscheiden. Die {n5} Wörter von JLPT N5 sind kostenlos, alle {total} Wörter von N5 bis N1 gibt es mit Yumo Pro.',
    stepsTitle: 'So fügst du das Widget hinzu',
    steps: [
      {
        h: 'Auf dem Sperrbildschirm',
        p: 'Installiere Yumo, halte den Sperrbildschirm gedrückt, tippe auf Anpassen, wähle den Sperrbildschirm und tippe auf den Widget-Bereich unter der Uhrzeit. Wähle Yumo: Das rechteckige Widget zeigt Kanji, Lesung und Bedeutung, das Inline-Widget steht als eine Zeile über der Uhr.',
      },
      {
        h: 'Auf dem Home-Bildschirm',
        p: 'Halte eine freie Stelle auf dem Home-Bildschirm gedrückt, tippe auf Bearbeiten, dann auf Widget hinzufügen, und suche nach Yumo. Wähle die kleine oder mittlere Größe.',
      },
      {
        h: 'Stufe und Rhythmus wählen',
        p: 'Öffne die Einstellungen des Widgets, um die JLPT-Stufe und den Wechselrhythmus zu wählen. Das ist alles: Danach lernst du auf Bildschirmen, auf die du ohnehin schaust.',
      },
    ],
    glanceTitle: 'Yumo auf einen Blick',
    glance: [
      ['Was es ist', 'Eine App für japanischen Wortschatz, deren Widget alle paar Stunden ein neues Wort auf Sperr- oder Home-Bildschirm zeigt'],
      ['Plattformen', 'iPhone für das Widget. Übersetzer, Wörterbuch und Übungen auch im Web, auf Android und am Computer. Android-App in Arbeit'],
      ['Preis', 'Kostenlos starten. Yumo Pro: {price}, einmaliger Kauf. Pro+: optionales Abo für unbegrenzte Übersetzungen'],
      ['Wörter', '{total} Wörter von JLPT N5 bis N1; die {n5} N5-Wörter sind kostenlos'],
      ['Widgets', 'Sperrbildschirm (rechteckig und inline) und Home-Bildschirm (klein und mittel)'],
      ['Wortwechsel', 'Alle 6, 12 oder 24 Stunden kostenlos; alle 1 bis 4 Stunden mit Yumo Pro'],
      ['Bedeutungen auf', 'Deutsch, Englisch, Französisch, Spanisch, Koreanisch und Vietnamesisch'],
      ['Offline', 'Wörterbuch und Widget funktionieren offline; der Übersetzer braucht eine Verbindung'],
      ['Übersetzer', '{free} kostenlose Übersetzungen pro Woche, unbegrenzt mit Pro+'],
      ['Konto', 'Nicht nötig, außer für den Übersetzer (Anmeldung mit Apple oder Google)'],
    ],
    updated: 'Aktualisiert im Januar 2027',
    compareTitle: 'Widget, Karteikarten-App oder Kurs?',
    compareLede: 'Sie erfüllen verschiedene Aufgaben, und viele Lernende nutzen mehr als eine. So unterscheidet sich ein Sperrbildschirm-Widget wie Yumo.',
    compareCols: ['Sperrbildschirm-Widget (Yumo)', 'Karteikarten-App', 'Kurs-App'],
    compare: [
      ['Wo du lernst', 'Auf dem Sperrbildschirm, ohne eine App zu öffnen', 'In Wiederholungsrunden in der App', 'In Lektionen in der App'],
      ['Aufwand pro Tag', 'Ein Blick bei jedem Griff zum Handy', 'Eine Wiederholungsrunde', 'Eine Lektion'],
      ['Wenn du einen Tag auslässt', 'Nichts nachzuholen', 'Wiederholungen stapeln sich', 'Der Kurs wartet auf dich'],
      ['Ideal für', 'Wortschatz nebenbei aufbauen', 'Eine lange Liste genau auswendig lernen', 'Grammatik und einen geführten Weg'],
    ],
    faqTitle: 'Fragen zum Widget',
    faq: [
      {
        q: 'Gibt es ein Widget mit einem japanischen Wort des Tages fürs iPhone?',
        a: 'Ja. Yumo zeigt ein japanisches Wort auf dem Sperr- oder Home-Bildschirm deines iPhones, mit Kanji, Lesung und Bedeutung, und wechselt es in deinem Rhythmus: alle 6, 12 oder 24 Stunden kostenlos oder alle 1 bis 4 Stunden mit Yumo Pro.',
      },
      {
        q: 'Ist das Japanisch-Widget kostenlos?',
        a: 'Ja. Das Widget, die {n5} Wörter von JLPT N5 und die Hiragana- und Katakana-Tabelle sind kostenlos. Ein einmaliger Kauf von Yumo Pro für {price} schaltet alle {total} Wörter von N5 bis N1 und einen schnelleren Rhythmus frei. Für die Wörter gibt es kein Abo.',
      },
      {
        q: 'Kann ich meine JLPT-Stufe wählen?',
        a: 'Ja, mit Yumo Pro, das N4 bis N1 freischaltet. Jedes Widget hat eigene Stufe und eigenen Rhythmus: N5 auf dem Sperrbildschirm und N3 auf dem Home-Bildschirm gleichzeitig, oder der Auto-Pfad von N5 bis N1. Die kostenlose Version zeigt N5.',
      },
      {
        q: 'Braucht das Widget eine Internetverbindung?',
        a: 'Nein. Alle Wörter sind in der App, und das angezeigte Wort wird aus Uhrzeit und Einstellungen auf dem Handy berechnet: Das Widget funktioniert im Flugmodus. Nur der Beispielsatz auf dem Sperrbildschirm und der Übersetzer gehen online.',
      },
      {
        q: 'Gibt es ein Japanisch-Widget für Android?',
        a: 'Von Yumo noch nicht: Die Android-App mit einem skalierbaren Widget für den Home-Bildschirm ist in Arbeit und noch nicht bei Google Play. Bis dahin kannst du Yumo auf einem Samsung, einem Pixel oder jedem anderen Android-Handy im Browser nutzen, unter app.yumo.lol: mit dem Übersetzer, dem Wörterbuch, den Kana-Tabellen und Übungen.',
      },
      {
        q: 'Auf welchen iPhones läuft das Widget?',
        a: 'Auf jedem iPhone mit iOS 16.4 oder neuer. Der Beispielsatz auf dem Sperrbildschirm, eine Option von Yumo Pro, braucht iOS 17.2 oder neuer.',
      },
      {
        q: 'Hilft das Widget beim Lernen von JLPT-Vokabeln?',
        a: 'Ja. Jedes Wort stammt aus den JLPT-Listen, von N5 bis N1, und die kostenlose Version geht die {n5} N5-Wörter durch. Mit dem Widget begegnen dir die Wörter immer wieder; ob du sie behalten hast, prüfst du mit den Übungen in der App.',
      },
    ],
    more: {
      lead: 'Kostenlose Nachschlagewerke zum Lernen:',
      kana: 'Hiragana- und Katakana-Tabellen',
      kanji: 'JLPT-N5-Kanji',
      vocab: 'JLPT-N5-Vokabeln',
    },
  },
  es: {
    title: 'Widget de japonés para la pantalla de bloqueo — Yumo',
    description:
      'Un widget de «palabra japonesa del día» para la pantalla de bloqueo del iPhone: kanji, lectura y significado, una palabra nueva cada pocas horas, N5-N1. Gratis.',
    eyebrow: 'Widget para iPhone',
    h1: 'Un widget de palabras japonesas para tu pantalla de bloqueo',
    intro:
      'Yumo pone una palabra japonesa nueva en la pantalla de bloqueo y de inicio de tu iPhone cada pocas horas: el kanji, cómo se lee y qué significa. La lees cada vez que miras el móvil, sin abrir una app ni decidir estudiar. Las {n5} palabras del JLPT N5 son gratis, y las {total} palabras del N5 al N1 vienen con Yumo Pro.',
    stepsTitle: 'Cómo añadir el widget',
    steps: [
      {
        h: 'En la pantalla de bloqueo',
        p: 'Instala Yumo, mantén pulsada la pantalla de bloqueo, toca Personalizar, elige la pantalla de bloqueo y toca la zona de widgets bajo la hora. Elige Yumo: el widget rectangular muestra kanji, lectura y significado, el widget en línea ocupa una línea sobre la hora.',
      },
      {
        h: 'En la pantalla de inicio',
        p: 'Mantén pulsado un espacio vacío de la pantalla de inicio, toca Editar, luego Añadir widget, y busca Yumo. Elige el tamaño pequeño o mediano.',
      },
      {
        h: 'Elige nivel y ritmo',
        p: 'Abre los ajustes del widget para elegir el nivel JLPT y cada cuánto cambia la palabra. Eso es todo: después aprendes en pantallas que ya miras.',
      },
    ],
    glanceTitle: 'Yumo de un vistazo',
    glance: [
      ['Qué es', 'Una app de vocabulario japonés cuyo widget muestra una palabra nueva en la pantalla de bloqueo o de inicio cada pocas horas'],
      ['Plataformas', 'iPhone para el widget. Traductor, diccionario y práctica también en la web, en Android y ordenador. App de Android en camino'],
      ['Precio', 'Gratis para empezar. Yumo Pro: {price}, compra única. Pro+: suscripción opcional para traducciones ilimitadas'],
      ['Palabras', '{total} palabras del JLPT N5 al N1; las {n5} palabras N5 son gratis'],
      ['Widgets', 'Pantalla de bloqueo (rectangular y en línea) y pantalla de inicio (pequeño y mediano)'],
      ['Cada cuánto cambia', 'Cada 6, 12 o 24 horas gratis; cada 1 a 4 horas con Yumo Pro'],
      ['Significados en', 'español, inglés, francés, alemán, coreano y vietnamita'],
      ['Sin conexión', 'El diccionario y el widget funcionan sin conexión; el Traductor necesita internet'],
      ['Traductor', '{free} traducciones gratis a la semana, ilimitadas con Pro+'],
      ['Cuenta', 'No hace falta, salvo para el Traductor (inicio de sesión con Apple o Google)'],
    ],
    updated: 'Actualizado en enero de 2027',
    compareTitle: '¿Widget, app de tarjetas o curso?',
    compareLede: 'Hacen cosas distintas, y muchos estudiantes usan más de una. Así se diferencia un widget de pantalla de bloqueo como Yumo.',
    compareCols: ['Widget de pantalla de bloqueo (Yumo)', 'App de tarjetas', 'App de cursos'],
    compare: [
      ['Dónde aprendes', 'En la pantalla de bloqueo, sin abrir una app', 'En sesiones de repaso dentro de la app', 'En lecciones dentro de la app'],
      ['Esfuerzo diario', 'Un vistazo cada vez que coges el móvil', 'Una sesión de repaso', 'Una lección'],
      ['Si te saltas un día', 'Nada que recuperar', 'Los repasos se acumulan', 'El curso te espera'],
      ['Ideal para', 'Ampliar vocabulario en segundo plano', 'Memorizar una lista larga con precisión', 'Gramática y un camino guiado'],
    ],
    faqTitle: 'Preguntas sobre el widget',
    faq: [
      {
        q: '¿Hay un widget de palabra japonesa del día para iPhone?',
        a: 'Sí. Yumo pone una palabra japonesa en la pantalla de bloqueo o de inicio de tu iPhone, con su kanji, su lectura y su significado, y la cambia al ritmo que elijas: cada 6, 12 o 24 horas gratis, o cada 1 a 4 horas con Yumo Pro.',
      },
      {
        q: '¿El widget de japonés es gratis?',
        a: 'Sí. El widget, las {n5} palabras del JLPT N5 y la tabla de hiragana y katakana son gratis. Una compra única de Yumo Pro por {price} desbloquea las {total} palabras del N5 al N1 y un ritmo más rápido. No hay suscripción para las palabras.',
      },
      {
        q: '¿Puedo elegir mi nivel JLPT?',
        a: 'Sí, con Yumo Pro, que abre del N4 al N1. Cada widget tiene su nivel y su ritmo: N5 en la pantalla de bloqueo y N3 en la de inicio a la vez, o el camino Auto del N5 al N1. La versión gratis muestra el N5.',
      },
      {
        q: '¿El widget necesita internet?',
        a: 'No. Todas las palabras están en la app, y la palabra mostrada se calcula a partir de la hora y tus ajustes en el móvil, así que el widget funciona en modo avión. Solo la frase de ejemplo en la pantalla de bloqueo y el Traductor usan internet.',
      },
      {
        q: '¿Hay un widget de japonés para Android?',
        a: 'De Yumo, todavía no: la app de Android, con un widget de pantalla de inicio redimensionable, está en camino y aún no está en Google Play. Mientras tanto, en un Samsung, un Pixel o cualquier otro móvil Android puedes usar Yumo en el navegador, en app.yumo.lol: el Traductor, el diccionario, las tablas de kana y la práctica.',
      },
      {
        q: '¿En qué iPhone funciona el widget?',
        a: 'En cualquier iPhone con iOS 16.4 o posterior. La frase de ejemplo en la pantalla de bloqueo, una opción de Yumo Pro, necesita iOS 17.2 o posterior.',
      },
      {
        q: '¿El widget ayuda a aprender vocabulario del JLPT?',
        a: 'Sí. Todas las palabras vienen de las listas del JLPT, del N5 al N1, y la versión gratuita recorre las {n5} palabras del N5. El widget sirve para ver las palabras una y otra vez; para comprobar que las recuerdas, usa la práctica de la app.',
      },
    ],
    more: {
      lead: 'Referencias gratis para aprender:',
      kana: 'Tablas de hiragana y katakana',
      kanji: 'Kanji del JLPT N5',
      vocab: 'Vocabulario del JLPT N5',
    },
  },
  ko: {
    title: '잠금 화면 일본어 단어 위젯 — Yumo',
    description:
      'iPhone 잠금 화면과 홈 화면용 ‘오늘의 일본어 단어’ 위젯: 한자, 읽기, 뜻을 몇 시간마다 새 단어로 보여 줘요. JLPT N5부터 N1까지, 무료로 시작해요.',
    eyebrow: 'iPhone 위젯',
    h1: '잠금 화면에 띄우는 일본어 단어 위젯',
    intro:
      'Yumo는 몇 시간마다 iPhone 잠금 화면과 홈 화면에 새로운 일본어 단어를 띄워 줘요. 한자, 읽는 법, 뜻까지요. 앱을 열거나 공부하겠다고 마음먹지 않아도 휴대폰을 볼 때마다 읽게 돼요. JLPT N5 단어 {n5}개는 무료이고, N5부터 N1까지 {total}개 단어는 Yumo Pro로 열려요.',
    stepsTitle: '위젯 추가하는 방법',
    steps: [
      {
        h: '잠금 화면에',
        p: 'Yumo를 설치한 뒤 잠금 화면을 길게 누르고 사용자화를 탭하고, 잠금 화면을 선택한 다음 시간 아래 위젯 영역을 탭하세요. Yumo를 고르면 돼요. 직사각형 위젯은 한자, 읽기, 뜻을 보여 주고, 인라인 위젯은 시계 위에 한 줄로 표시돼요.',
      },
      {
        h: '홈 화면에',
        p: '홈 화면의 빈 곳을 길게 누르고 편집, 위젯 추가를 차례로 탭한 다음 Yumo를 검색하세요. 소형 또는 중형 크기를 고르면 돼요.',
      },
      {
        h: '레벨과 주기 고르기',
        p: '위젯 설정을 열어 JLPT 레벨과 단어가 바뀌는 주기를 고르세요. 설정은 이게 전부예요. 그다음부터는 원래 보던 화면에서 배우게 돼요.',
      },
    ],
    glanceTitle: 'Yumo 한눈에 보기',
    glance: [
      ['어떤 앱인가요', '위젯이 몇 시간마다 잠금 화면이나 홈 화면에 새 단어를 띄워 주는 일본어 단어 앱'],
      ['플랫폼', '위젯은 iPhone. 번역기, 사전, 연습은 Android와 컴퓨터의 웹에서도 사용 가능. Android 앱 준비 중'],
      ['가격', '무료로 시작. Yumo Pro: {price}, 1회 구매. Pro+: 무제한 번역을 위한 선택형 구독'],
      ['단어', 'JLPT N5부터 N1까지 {total}개 단어, N5 단어 {n5}개는 무료'],
      ['위젯', '잠금 화면(직사각형, 인라인)과 홈 화면(소형, 중형)'],
      ['단어가 바뀌는 주기', '무료는 6, 12, 24시간마다, Yumo Pro는 1~4시간마다'],
      ['뜻 언어', '한국어, 영어, 프랑스어, 독일어, 스페인어, 베트남어'],
      ['오프라인', '사전과 위젯은 오프라인으로 작동하고, 번역기는 인터넷이 필요해요'],
      ['번역기', '매주 무료 번역 {free}회, Pro+는 무제한'],
      ['계정', '필요 없어요. 번역기만 Apple 또는 Google 로그인이 필요해요'],
    ],
    updated: '2027년 1월 업데이트',
    compareTitle: '위젯, 플래시카드 앱, 강좌 앱?',
    compareLede: '하는 일이 서로 달라서 여러 개를 함께 쓰는 학습자도 많아요. Yumo 같은 잠금 화면 위젯은 이렇게 달라요.',
    compareCols: ['잠금 화면 위젯 (Yumo)', '플래시카드 앱', '강좌 앱'],
    compare: [
      ['배우는 곳', '앱을 열지 않고 잠금 화면에서', '앱 안의 복습 세션에서', '앱 안의 수업에서'],
      ['하루 노력', '휴대폰을 들 때마다 한 번 보기', '복습 세션 한 번', '수업 한 번'],
      ['하루 건너뛰면', '따라잡을 게 없어요', '복습이 쌓여요', '강좌가 기다려 줘요'],
      ['이럴 때 좋아요', '배경에서 어휘 늘리기', '긴 목록을 정확히 외우기', '문법과 단계별 학습'],
    ],
    faqTitle: '위젯 자주 묻는 질문',
    faq: [
      {
        q: 'iPhone용 오늘의 일본어 단어 위젯이 있나요?',
        a: '네. Yumo는 iPhone 잠금 화면이나 홈 화면에 일본어 단어를 한자, 읽기, 뜻과 함께 띄우고, 정한 주기에 맞춰 바꿔 줘요. 무료는 6, 12, 24시간마다, Yumo Pro는 1~4시간마다예요.',
      },
      {
        q: '일본어 위젯은 무료인가요?',
        a: '네. 위젯, JLPT N5 단어 {n5}개, 히라가나·가타카나 표는 무료예요. {price}의 Yumo Pro를 한 번 구매하면 N5부터 N1까지 {total}개 단어와 더 빠른 주기가 열려요. 단어에는 구독이 없어요.',
      },
      {
        q: 'JLPT 레벨을 고를 수 있나요?',
        a: '네, N4부터 N1까지 여는 Yumo Pro로 가능해요. 위젯마다 레벨과 주기를 따로 정할 수 있어서 잠금 화면엔 N5, 홈 화면엔 N3를 동시에 띄우거나 N5부터 N1까지 자동 경로를 따라갈 수 있어요. 무료 버전은 N5를 보여 줘요.',
      },
      {
        q: '위젯에 인터넷 연결이 필요한가요?',
        a: '아니요. 모든 단어가 앱 안에 있고, 표시되는 단어는 휴대폰의 시간과 설정으로 정해져서 비행기 모드에서도 작동해요. 잠금 화면 예문과 번역기만 인터넷을 사용해요.',
      },
      {
        q: 'Android용 일본어 위젯이 있나요?',
        a: 'Yumo에는 아직 없어요. 크기 조절이 되는 홈 화면 위젯이 들어간 Android 앱을 준비 중이고, 아직 Google Play에는 없어요. 그동안 갤럭시, 픽셀 등 Android 휴대폰에서는 브라우저로 app.yumo.lol에서 Yumo를 쓸 수 있어요. 번역기, 사전, 가나표, 연습이 있어요.',
      },
      {
        q: '어떤 iPhone에서 위젯을 쓸 수 있나요?',
        a: 'iOS 16.4 이상의 모든 iPhone에서 쓸 수 있어요. Yumo Pro 기능인 잠금 화면 예문은 iOS 17.2 이상이 필요해요.',
      },
      {
        q: '위젯으로 JLPT 단어를 공부할 수 있나요?',
        a: '네. 모든 단어는 N5부터 N1까지의 JLPT 단어 목록에서 나오고, 무료 버전은 N5 단어 {n5}개를 보여 줘요. 위젯은 단어를 자주 다시 만나는 데 좋아요. 잘 외웠는지 확인하려면 앱의 연습을 이용하세요.',
      },
    ],
    more: {
      lead: '공부할 때 쓰는 무료 자료:',
      kana: '히라가나·가타카나표',
      kanji: 'JLPT N5 한자',
      vocab: 'JLPT N5 단어 목록',
    },
  },
  vi: {
    title: 'Tiện ích từ tiếng Nhật cho màn hình khóa — Yumo',
    description:
      'Tiện ích “từ tiếng Nhật mỗi ngày” cho màn hình khóa và màn hình chính iPhone: kanji, cách đọc và nghĩa, từ mới sau mỗi vài giờ, từ N5 đến N1. Bắt đầu miễn phí.',
    eyebrow: 'Tiện ích iPhone',
    h1: 'Tiện ích từ tiếng Nhật cho màn hình khóa',
    intro:
      'Yumo đưa một từ tiếng Nhật mới lên màn hình khóa và màn hình chính iPhone sau mỗi vài giờ: kanji, cách đọc và nghĩa. Bạn đọc nó mỗi lần cầm điện thoại, không cần mở app hay quyết định ngồi học. {n5} từ JLPT N5 miễn phí, và toàn bộ {total} từ từ N5 đến N1 có trong Yumo Pro.',
    stepsTitle: 'Cách thêm tiện ích',
    steps: [
      {
        h: 'Trên màn hình khóa',
        p: 'Cài Yumo, rồi chạm và giữ màn hình khóa, chạm Tùy chỉnh, chọn màn hình khóa và chạm vào vùng tiện ích dưới giờ. Chọn Yumo: tiện ích hình chữ nhật hiện kanji, cách đọc và nghĩa, tiện ích nội dòng là một dòng phía trên đồng hồ.',
      },
      {
        h: 'Trên màn hình chính',
        p: 'Chạm và giữ một chỗ trống trên màn hình chính, chạm Sửa, rồi Thêm tiện ích, và tìm Yumo. Chọn cỡ nhỏ hoặc vừa.',
      },
      {
        h: 'Chọn cấp độ và nhịp',
        p: 'Mở cài đặt của tiện ích để chọn cấp JLPT và tần suất đổi từ. Vậy là xong: sau đó bạn học trên chính những màn hình bạn vẫn nhìn.',
      },
    ],
    glanceTitle: 'Yumo tóm tắt',
    glance: [
      ['Là gì', 'App từ vựng tiếng Nhật có tiện ích hiện một từ mới trên màn hình khóa hoặc màn hình chính sau mỗi vài giờ'],
      ['Nền tảng', 'iPhone cho tiện ích. Trình dịch, từ điển và luyện tập cũng có trên web, dùng được trên Android và máy tính. App Android đang được phát triển'],
      ['Giá', 'Bắt đầu miễn phí. Yumo Pro: {price}, mua một lần. Pro+: gói đăng ký tùy chọn để dịch không giới hạn'],
      ['Từ vựng', '{total} từ từ JLPT N5 đến N1; {n5} từ N5 miễn phí'],
      ['Tiện ích', 'Màn hình khóa (chữ nhật và nội dòng) và màn hình chính (nhỏ và vừa)'],
      ['Tần suất đổi từ', 'Mỗi 6, 12 hoặc 24 giờ khi miễn phí; mỗi 1 đến 4 giờ với Yumo Pro'],
      ['Nghĩa bằng', 'tiếng Việt, Anh, Pháp, Đức, Tây Ban Nha và Hàn'],
      ['Ngoại tuyến', 'Từ điển và tiện ích dùng được ngoại tuyến; Trình dịch cần kết nối mạng'],
      ['Trình dịch', '{free} lượt dịch miễn phí mỗi tuần, không giới hạn với Pro+'],
      ['Tài khoản', 'Không cần, trừ Trình dịch (đăng nhập bằng Apple hoặc Google)'],
    ],
    updated: 'Cập nhật tháng 1 năm 2027',
    compareTitle: 'Tiện ích, app thẻ ghi nhớ hay khóa học?',
    compareLede: 'Chúng làm những việc khác nhau, và nhiều người học dùng nhiều hơn một. Đây là điểm khác của một tiện ích màn hình khóa như Yumo.',
    compareCols: ['Tiện ích màn hình khóa (Yumo)', 'App thẻ ghi nhớ', 'App khóa học'],
    compare: [
      ['Học ở đâu', 'Trên màn hình khóa, không cần mở app', 'Trong các buổi ôn tập trong app', 'Trong các bài học trong app'],
      ['Công sức mỗi ngày', 'Một cái liếc mỗi lần cầm điện thoại', 'Một buổi ôn tập', 'Một bài học'],
      ['Nếu bỏ một ngày', 'Không có gì phải bù', 'Bài ôn dồn lại', 'Khóa học chờ bạn'],
      ['Phù hợp để', 'Tích lũy từ vựng một cách thụ động', 'Ghi nhớ chính xác một danh sách dài', 'Ngữ pháp và lộ trình có hướng dẫn'],
    ],
    faqTitle: 'Câu hỏi về tiện ích',
    faq: [
      {
        q: 'Có tiện ích từ tiếng Nhật mỗi ngày cho iPhone không?',
        a: 'Có. Yumo đưa một từ tiếng Nhật lên màn hình khóa hoặc màn hình chính iPhone, kèm kanji, cách đọc và nghĩa, và đổi từ theo nhịp bạn chọn: mỗi 6, 12 hoặc 24 giờ khi miễn phí, hoặc mỗi 1 đến 4 giờ với Yumo Pro.',
      },
      {
        q: 'Tiện ích tiếng Nhật có miễn phí không?',
        a: 'Có. Tiện ích, {n5} từ JLPT N5 và bảng hiragana, katakana đều miễn phí. Mua Yumo Pro một lần với giá {price} để mở toàn bộ {total} từ từ N5 đến N1 và nhịp nhanh hơn. Không có gói đăng ký cho từ vựng.',
      },
      {
        q: 'Tôi có chọn được cấp JLPT không?',
        a: 'Có, với Yumo Pro, mở từ N4 đến N1. Mỗi tiện ích có cấp độ và nhịp riêng: N5 trên màn hình khóa và N3 trên màn hình chính cùng lúc, hoặc lộ trình Tự động từ N5 đến N1. Bản miễn phí hiện N5.',
      },
      {
        q: 'Tiện ích có cần kết nối mạng không?',
        a: 'Không. Mọi từ đều nằm trong app, và từ hiển thị được tính từ giờ và cài đặt trên điện thoại, nên tiện ích chạy được ở chế độ máy bay. Chỉ câu ví dụ trên màn hình khóa và Trình dịch cần mạng.',
      },
      {
        q: 'Có tiện ích tiếng Nhật cho Android không?',
        a: 'Yumo thì chưa: app Android, với tiện ích màn hình chính có thể đổi kích thước, đang được phát triển và chưa có trên Google Play. Trong lúc chờ, trên Samsung, Pixel hay điện thoại Android khác, bạn có thể dùng Yumo trong trình duyệt tại app.yumo.lol: có Trình dịch, từ điển, bảng kana và phần luyện tập.',
      },
      {
        q: 'iPhone nào dùng được tiện ích?',
        a: 'Mọi iPhone chạy iOS 16.4 trở lên. Câu ví dụ trên màn hình khóa, một tùy chọn của Yumo Pro, cần iOS 17.2 trở lên.',
      },
      {
        q: 'Tiện ích có giúp học từ vựng JLPT không?',
        a: 'Có. Mọi từ đều lấy từ danh sách JLPT, từ N5 đến N1, và bản miễn phí đi qua {n5} từ N5. Tiện ích giúp bạn gặp lại từ nhiều lần; để kiểm tra mình đã nhớ chưa, hãy dùng phần luyện tập trong app.',
      },
    ],
    more: {
      lead: 'Tài liệu miễn phí khi học:',
      kana: 'Bảng hiragana và katakana',
      kanji: 'Kanji JLPT N5',
      vocab: 'Từ vựng JLPT N5',
    },
  },
};
