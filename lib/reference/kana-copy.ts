// Copy for the /hiragana and /katakana reference pages, in every locale.
//
// Facts here are general facts about the Japanese writing system, or claims
// the home page already makes about the app's kana charts (top of Practice) (both scripts with
// romaji, stroke order practice, free). **bold** runs render through <Rich>.
import type { Locale } from '../i18n/locales';

export type Script = 'hiragana' | 'katakana';

interface Qa {
  q: string;
  a: string;
}

export interface KanaCopy {
  eyebrow: string;
  title: Record<Script, string>;
  description: Record<Script, string>;
  h1: Record<Script, string>;
  intro: Record<Script, string[]>;
  basic: Record<Script, string>;
  dakuten: { h: string; p: string };
  combo: { h: string; p: string };
  tipsTitle: string;
  tips: Record<Script, string[]>;
  faqTitle: string;
  faq: Record<Script, Qa[]>;
  /** Link to the other script's chart. */
  other: Record<Script, string>;
  app: { title: string; body: string; cta: string };
}

export const KANA_COPY: Record<Locale, KanaCopy> = {
  en: {
    eyebrow: 'Reference',
    title: {
      hiragana: 'Hiragana chart: all 46 characters with romaji',
      katakana: 'Katakana chart: all 46 characters with romaji',
    },
    description: {
      hiragana:
        'The complete hiragana chart: the 46 basic characters, 25 with dakuten and 33 combinations, each with its romaji. Free, with tips to learn it fast.',
      katakana:
        'The complete katakana chart: the 46 basic characters, 25 with dakuten and 33 combinations, each with its romaji. Free, with tips to learn it fast.',
    },
    h1: { hiragana: 'Hiragana chart', katakana: 'Katakana chart' },
    intro: {
      hiragana: [
        '**Hiragana** is the first Japanese alphabet you learn: **46 basic characters**, each one a syllable such as か (ka) or し (shi). It writes Japanese words that have no kanji, the endings of verbs and adjectives, and particles like は and を.',
        'Below is the full chart with romaji: the basic characters, the 25 voiced ones with dakuten (゛) and handakuten (゜), and the 33 combinations with a small ゃ, ゅ or ょ.',
      ],
      katakana: [
        '**Katakana** is the second Japanese alphabet: **46 basic characters** with the same sounds as hiragana, written in straighter, more angular strokes. It is used for words borrowed from other languages, such as コーヒー (kōhī, coffee), for foreign names, and for emphasis.',
        'Below is the full chart with romaji: the basic characters, the 25 voiced ones with dakuten (゛) and handakuten (゜), and the 33 combinations with a small ャ, ュ or ョ.',
      ],
    },
    basic: { hiragana: 'The 46 basic hiragana', katakana: 'The 46 basic katakana' },
    dakuten: {
      h: 'Dakuten and handakuten: 25 voiced sounds',
      p: 'Two small marks change the sound of a character: ゛ (dakuten) makes k into g, s into z, t into d and h into b; ゜ (handakuten) makes h into p.',
    },
    combo: {
      h: 'Combinations: 33 sounds with a small ya, yu or yo',
      p: 'A character ending in i followed by a small ya, yu or yo is read as one syllable: き + ゃ is kya, not ki-ya.',
    },
    tipsTitle: 'How to learn it',
    tips: {
      hiragana: [
        'Learn one row a day, out loud, in the order of the chart: あいうえお, then かきくけこ.',
        'Write each character by hand. Stroke order matters: it is how Japanese handwriting stays readable.',
        'Read real words as soon as you know a few rows. ねこ (neko, cat) and いぬ (inu, dog) use only the first five.',
        'Leave romaji behind early. It helps on day one and slows you down by week two.',
      ],
      katakana: [
        'Learn it after hiragana: the sounds are the same, so you only learn new shapes.',
        'Watch the look-alikes: シ (shi) and ツ (tsu), ソ (so) and ン (n) differ by the direction of their strokes.',
        'Practise with words you already know: menus and brand names are full of katakana, like ピザ (piza) or テレビ (terebi).',
        'A long dash ー makes the vowel before it long: コーヒー is kōhī.',
      ],
    },
    faqTitle: 'Questions',
    faq: {
      hiragana: [
        {
          q: 'How many hiragana are there?',
          a: '46 basic hiragana. With the 25 voiced characters (dakuten and handakuten) and the 33 combinations with a small ゃ, ゅ or ょ, the full chart has 104 sounds.',
        },
        {
          q: 'Should I learn hiragana or katakana first?',
          a: 'Hiragana. Japanese children learn it first, most beginner textbooks are written in it, and katakana is easier once you know the sounds.',
        },
        {
          q: 'How long does it take to learn hiragana?',
          a: 'Many learners can read the 46 basic characters after one or two weeks of daily practice. Reading them quickly takes longer and comes from reading real words.',
        },
        {
          q: 'What is the difference between hiragana and katakana?',
          a: 'They have the same sounds. Hiragana writes native Japanese words and grammar; katakana writes words borrowed from other languages, foreign names and emphasis.',
        },
      ],
      katakana: [
        {
          q: 'How many katakana are there?',
          a: '46 basic katakana, the same sounds as hiragana. With the 25 voiced characters and the 33 combinations, the full chart has 104 sounds, plus extra combinations like ファ (fa) for foreign words.',
        },
        {
          q: 'What is katakana used for?',
          a: 'Words borrowed from other languages (テレビ, terebi, television), foreign names and places, animal and plant names in science, sound effects, and emphasis, a bit like italics.',
        },
        {
          q: 'Is katakana harder than hiragana?',
          a: 'The sounds are the same, so it is usually faster to learn. The difficulty is a few look-alike pairs, such as シ (shi) and ツ (tsu).',
        },
        {
          q: 'What does the long dash ー mean in katakana?',
          a: 'It lengthens the vowel before it. コーヒー is read kōhī, with two long vowels.',
        },
      ],
    },
    other: { hiragana: 'Katakana chart', katakana: 'Hiragana chart' },
    app: {
      title: 'Practise it in Yumo',
      body: 'At the top of the Practice tab, Yumo has both charts with romaji. Tap a character to practise its stroke order with your finger. It is free, with no purchase needed.',
      cta: 'See Yumo',
    },
  },
  fr: {
    eyebrow: 'Référence',
    title: {
      hiragana: 'Tableau des hiragana : les 46 caractères avec romaji',
      katakana: 'Tableau des katakana : les 46 caractères avec romaji',
    },
    description: {
      hiragana:
        'Le tableau complet des hiragana : 46 caractères de base, 25 avec dakuten et 33 combinaisons, avec le romaji. Gratuit, avec des conseils pour l’apprendre vite.',
      katakana:
        'Le tableau complet des katakana : 46 caractères de base, 25 avec dakuten et 33 combinaisons, avec le romaji. Gratuit, avec des conseils pour l’apprendre vite.',
    },
    h1: { hiragana: 'Tableau des hiragana', katakana: 'Tableau des katakana' },
    intro: {
      hiragana: [
        'Les **hiragana** sont le premier alphabet japonais qu’on apprend : **46 caractères de base**, chacun une syllabe comme か (ka) ou し (shi). Ils écrivent les mots japonais sans kanji, les terminaisons des verbes et des adjectifs, et les particules comme は et を.',
        'Voici le tableau complet avec le romaji : les caractères de base, les 25 sons voisés avec dakuten (゛) et handakuten (゜), et les 33 combinaisons avec un petit ゃ, ゅ ou ょ.',
      ],
      katakana: [
        'Les **katakana** sont le deuxième alphabet japonais : **46 caractères de base** avec les mêmes sons que les hiragana, tracés de façon plus droite et anguleuse. Ils servent aux mots empruntés à d’autres langues, comme コーヒー (kōhī, café), aux noms étrangers et à l’emphase.',
        'Voici le tableau complet avec le romaji : les caractères de base, les 25 sons voisés avec dakuten (゛) et handakuten (゜), et les 33 combinaisons avec un petit ャ, ュ ou ョ.',
      ],
    },
    basic: { hiragana: 'Les 46 hiragana de base', katakana: 'Les 46 katakana de base' },
    dakuten: {
      h: 'Dakuten et handakuten : 25 sons voisés',
      p: 'Deux petits signes changent le son d’un caractère : ゛ (dakuten) transforme k en g, s en z, t en d et h en b ; ゜ (handakuten) transforme h en p.',
    },
    combo: {
      h: 'Combinaisons : 33 sons avec un petit ya, yu ou yo',
      p: 'Un caractère en i suivi d’un petit ya, yu ou yo se lit en une seule syllabe : き + ゃ se lit kya, pas ki-ya.',
    },
    tipsTitle: 'Comment les apprendre',
    tips: {
      hiragana: [
        'Apprenez une ligne par jour, à voix haute, dans l’ordre du tableau : あいうえお, puis かきくけこ.',
        'Écrivez chaque caractère à la main. L’ordre des traits compte : c’est ce qui rend l’écriture japonaise lisible.',
        'Lisez de vrais mots dès que vous connaissez quelques lignes. ねこ (neko, chat) et いぬ (inu, chien) n’utilisent que les premières.',
        'Lâchez le romaji tôt. Il aide le premier jour et ralentit dès la deuxième semaine.',
      ],
      katakana: [
        'Apprenez-les après les hiragana : les sons sont les mêmes, seules les formes changent.',
        'Attention aux sosies : シ (shi) et ツ (tsu), ソ (so) et ン (n) ne diffèrent que par le sens de leurs traits.',
        'Entraînez-vous avec des mots que vous connaissez déjà : menus et marques regorgent de katakana, comme ピザ (piza) ou テレビ (terebi).',
        'Un tiret long ー allonge la voyelle qui précède : コーヒー se lit kōhī.',
      ],
    },
    faqTitle: 'Questions',
    faq: {
      hiragana: [
        {
          q: 'Combien y a-t-il de hiragana ?',
          a: '46 hiragana de base. Avec les 25 caractères voisés (dakuten et handakuten) et les 33 combinaisons avec un petit ゃ, ゅ ou ょ, le tableau complet compte 104 sons.',
        },
        {
          q: 'Faut-il apprendre les hiragana ou les katakana en premier ?',
          a: 'Les hiragana. Les enfants japonais les apprennent en premier, la plupart des manuels pour débutants sont écrits avec, et les katakana sont plus faciles une fois les sons connus.',
        },
        {
          q: 'Combien de temps faut-il pour apprendre les hiragana ?',
          a: 'Beaucoup d’apprenants lisent les 46 caractères de base après une ou deux semaines de pratique quotidienne. Les lire vite prend plus de temps et vient en lisant de vrais mots.',
        },
        {
          q: 'Quelle est la différence entre hiragana et katakana ?',
          a: 'Ils ont les mêmes sons. Les hiragana écrivent les mots japonais et la grammaire ; les katakana écrivent les mots empruntés, les noms étrangers et l’emphase.',
        },
      ],
      katakana: [
        {
          q: 'Combien y a-t-il de katakana ?',
          a: '46 katakana de base, avec les mêmes sons que les hiragana. Avec les 25 caractères voisés et les 33 combinaisons, le tableau complet compte 104 sons, plus des combinaisons comme ファ (fa) pour les mots étrangers.',
        },
        {
          q: 'À quoi servent les katakana ?',
          a: 'Aux mots empruntés à d’autres langues (テレビ, terebi, télévision), aux noms et lieux étrangers, aux noms d’animaux et de plantes en science, aux onomatopées et à l’emphase, un peu comme l’italique.',
        },
        {
          q: 'Les katakana sont-ils plus difficiles que les hiragana ?',
          a: 'Les sons sont les mêmes, donc ils s’apprennent en général plus vite. La difficulté, ce sont quelques sosies, comme シ (shi) et ツ (tsu).',
        },
        {
          q: 'Que signifie le tiret long ー en katakana ?',
          a: 'Il allonge la voyelle qui précède. コーヒー se lit kōhī, avec deux voyelles longues.',
        },
      ],
    },
    other: { hiragana: 'Tableau des katakana', katakana: 'Tableau des hiragana' },
    app: {
      title: 'Entraînez-vous dans Yumo',
      body: 'En haut de l’onglet Pratique, Yumo contient les deux tableaux avec le romaji. Touchez un caractère pour vous entraîner à son ordre des traits avec le doigt. C’est gratuit, sans achat.',
      cta: 'Découvrir Yumo',
    },
  },
  de: {
    eyebrow: 'Nachschlagen',
    title: {
      hiragana: 'Hiragana-Tabelle: alle 46 Zeichen mit Romaji',
      katakana: 'Katakana-Tabelle: alle 46 Zeichen mit Romaji',
    },
    description: {
      hiragana:
        'Die vollständige Hiragana-Tabelle: die 46 Grundzeichen, 25 mit Dakuten und 33 Kombinationen, jeweils mit Romaji. Kostenlos, mit Tipps zum schnellen Lernen.',
      katakana:
        'Die vollständige Katakana-Tabelle: die 46 Grundzeichen, 25 mit Dakuten und 33 Kombinationen, jeweils mit Romaji. Kostenlos, mit Tipps zum schnellen Lernen.',
    },
    h1: { hiragana: 'Hiragana-Tabelle', katakana: 'Katakana-Tabelle' },
    intro: {
      hiragana: [
        '**Hiragana** ist die erste japanische Silbenschrift, die man lernt: **46 Grundzeichen**, jedes eine Silbe wie か (ka) oder し (shi). Damit schreibt man japanische Wörter ohne Kanji, die Endungen von Verben und Adjektiven und Partikeln wie は und を.',
        'Unten steht die vollständige Tabelle mit Romaji: die Grundzeichen, die 25 stimmhaften Zeichen mit Dakuten (゛) und Handakuten (゜) und die 33 Kombinationen mit kleinem ゃ, ゅ oder ょ.',
      ],
      katakana: [
        '**Katakana** ist die zweite japanische Silbenschrift: **46 Grundzeichen** mit denselben Lauten wie Hiragana, aber geradliniger und kantiger geschrieben. Sie wird für Lehnwörter wie コーヒー (kōhī, Kaffee), für ausländische Namen und zur Betonung verwendet.',
        'Unten steht die vollständige Tabelle mit Romaji: die Grundzeichen, die 25 stimmhaften Zeichen mit Dakuten (゛) und Handakuten (゜) und die 33 Kombinationen mit kleinem ャ, ュ oder ョ.',
      ],
    },
    basic: { hiragana: 'Die 46 Hiragana-Grundzeichen', katakana: 'Die 46 Katakana-Grundzeichen' },
    dakuten: {
      h: 'Dakuten und Handakuten: 25 stimmhafte Laute',
      p: 'Zwei kleine Zeichen verändern den Laut: ゛ (Dakuten) macht aus k ein g, aus s ein z, aus t ein d und aus h ein b; ゜ (Handakuten) macht aus h ein p.',
    },
    combo: {
      h: 'Kombinationen: 33 Laute mit kleinem ya, yu oder yo',
      p: 'Ein Zeichen auf i mit nachfolgendem kleinem ya, yu oder yo wird als eine Silbe gelesen: き + ゃ ist kya, nicht ki-ya.',
    },
    tipsTitle: 'So lernst du sie',
    tips: {
      hiragana: [
        'Lerne eine Reihe pro Tag, laut, in der Reihenfolge der Tabelle: あいうえお, dann かきくけこ.',
        'Schreibe jedes Zeichen mit der Hand. Die Strichfolge zählt: Sie hält japanische Handschrift lesbar.',
        'Lies echte Wörter, sobald du ein paar Reihen kannst. ねこ (neko, Katze) und いぬ (inu, Hund) brauchen nur die ersten.',
        'Lass Romaji früh hinter dir. Am ersten Tag hilft es, ab der zweiten Woche bremst es.',
      ],
      katakana: [
        'Lerne sie nach Hiragana: Die Laute sind dieselben, nur die Formen sind neu.',
        'Achte auf Doppelgänger: シ (shi) und ツ (tsu), ソ (so) und ン (n) unterscheiden sich nur in der Strichrichtung.',
        'Übe mit Wörtern, die du schon kennst: Speisekarten und Markennamen sind voller Katakana, etwa ピザ (piza) oder テレビ (terebi).',
        'Ein langer Strich ー dehnt den Vokal davor: コーヒー spricht man kōhī.',
      ],
    },
    faqTitle: 'Fragen',
    faq: {
      hiragana: [
        {
          q: 'Wie viele Hiragana gibt es?',
          a: '46 Grundzeichen. Mit den 25 stimmhaften Zeichen (Dakuten und Handakuten) und den 33 Kombinationen mit kleinem ゃ, ゅ oder ょ hat die vollständige Tabelle 104 Laute.',
        },
        {
          q: 'Soll ich zuerst Hiragana oder Katakana lernen?',
          a: 'Hiragana. Japanische Kinder lernen sie zuerst, die meisten Lehrbücher für Anfänger sind darin geschrieben, und Katakana fällt leichter, wenn man die Laute schon kennt.',
        },
        {
          q: 'Wie lange dauert es, Hiragana zu lernen?',
          a: 'Viele Lernende können die 46 Grundzeichen nach ein bis zwei Wochen täglichen Übens lesen. Flüssig lesen dauert länger und kommt durch echte Wörter.',
        },
        {
          q: 'Was ist der Unterschied zwischen Hiragana und Katakana?',
          a: 'Sie haben dieselben Laute. Hiragana schreibt japanische Wörter und Grammatik, Katakana schreibt Lehnwörter, ausländische Namen und Betonungen.',
        },
      ],
      katakana: [
        {
          q: 'Wie viele Katakana gibt es?',
          a: '46 Grundzeichen mit denselben Lauten wie Hiragana. Mit den 25 stimmhaften Zeichen und den 33 Kombinationen hat die vollständige Tabelle 104 Laute, dazu Kombinationen wie ファ (fa) für Fremdwörter.',
        },
        {
          q: 'Wofür verwendet man Katakana?',
          a: 'Für Lehnwörter (テレビ, terebi, Fernseher), ausländische Namen und Orte, Tier- und Pflanzennamen in der Wissenschaft, Lautmalereien und zur Betonung, ähnlich wie Kursivschrift.',
        },
        {
          q: 'Ist Katakana schwerer als Hiragana?',
          a: 'Die Laute sind dieselben, deshalb lernt man sie meist schneller. Schwierig sind einige Doppelgänger wie シ (shi) und ツ (tsu).',
        },
        {
          q: 'Was bedeutet der lange Strich ー bei Katakana?',
          a: 'Er dehnt den Vokal davor. コーヒー spricht man kōhī, mit zwei langen Vokalen.',
        },
      ],
    },
    other: { hiragana: 'Katakana-Tabelle', katakana: 'Hiragana-Tabelle' },
    app: {
      title: 'Übe sie in Yumo',
      body: 'Oben im Tab „Üben“ hat Yumo beide Tabellen mit Romaji. Tippe auf ein Zeichen, um seine Strichfolge mit dem Finger zu üben. Kostenlos, ohne Kauf.',
      cta: 'Yumo ansehen',
    },
  },
  es: {
    eyebrow: 'Referencia',
    title: {
      hiragana: 'Tabla de hiragana: los 46 caracteres con romaji',
      katakana: 'Tabla de katakana: los 46 caracteres con romaji',
    },
    description: {
      hiragana:
        'La tabla completa de hiragana: los 46 caracteres básicos, 25 con dakuten y 33 combinaciones, con su romaji. Gratis, con consejos para aprenderla rápido.',
      katakana:
        'La tabla completa de katakana: los 46 caracteres básicos, 25 con dakuten y 33 combinaciones, con su romaji. Gratis, con consejos para aprenderla rápido.',
    },
    h1: { hiragana: 'Tabla de hiragana', katakana: 'Tabla de katakana' },
    intro: {
      hiragana: [
        'El **hiragana** es el primer silabario japonés que se aprende: **46 caracteres básicos**, cada uno una sílaba como か (ka) o し (shi). Escribe las palabras japonesas sin kanji, las terminaciones de verbos y adjetivos, y partículas como は y を.',
        'Abajo tienes la tabla completa con romaji: los caracteres básicos, los 25 sonoros con dakuten (゛) y handakuten (゜), y las 33 combinaciones con una ゃ, ゅ o ょ pequeña.',
      ],
      katakana: [
        'El **katakana** es el segundo silabario japonés: **46 caracteres básicos** con los mismos sonidos que el hiragana, con trazos más rectos y angulosos. Se usa para palabras tomadas de otros idiomas, como コーヒー (kōhī, café), para nombres extranjeros y para dar énfasis.',
        'Abajo tienes la tabla completa con romaji: los caracteres básicos, los 25 sonoros con dakuten (゛) y handakuten (゜), y las 33 combinaciones con una ャ, ュ o ョ pequeña.',
      ],
    },
    basic: { hiragana: 'Los 46 hiragana básicos', katakana: 'Los 46 katakana básicos' },
    dakuten: {
      h: 'Dakuten y handakuten: 25 sonidos sonoros',
      p: 'Dos marcas pequeñas cambian el sonido: ゛ (dakuten) convierte k en g, s en z, t en d y h en b; ゜ (handakuten) convierte h en p.',
    },
    combo: {
      h: 'Combinaciones: 33 sonidos con ya, yu o yo pequeña',
      p: 'Un carácter en i seguido de una ya, yu o yo pequeña se lee como una sola sílaba: き + ゃ es kya, no ki-ya.',
    },
    tipsTitle: 'Cómo aprenderlo',
    tips: {
      hiragana: [
        'Aprende una fila al día, en voz alta, en el orden de la tabla: あいうえお, luego かきくけこ.',
        'Escribe cada carácter a mano. El orden de los trazos importa: es lo que hace legible la escritura japonesa.',
        'Lee palabras reales en cuanto sepas unas filas. ねこ (neko, gato) e いぬ (inu, perro) solo usan las primeras.',
        'Deja el romaji pronto. Ayuda el primer día y frena a partir de la segunda semana.',
      ],
      katakana: [
        'Apréndelo después del hiragana: los sonidos son los mismos, solo cambian las formas.',
        'Cuidado con los parecidos: シ (shi) y ツ (tsu), ソ (so) y ン (n) solo cambian en la dirección de los trazos.',
        'Practica con palabras que ya conoces: menús y marcas están llenos de katakana, como ピザ (piza) o テレビ (terebi).',
        'Una raya larga ー alarga la vocal anterior: コーヒー se lee kōhī.',
      ],
    },
    faqTitle: 'Preguntas',
    faq: {
      hiragana: [
        {
          q: '¿Cuántos hiragana hay?',
          a: '46 hiragana básicos. Con los 25 caracteres sonoros (dakuten y handakuten) y las 33 combinaciones con una ゃ, ゅ o ょ pequeña, la tabla completa tiene 104 sonidos.',
        },
        {
          q: '¿Aprendo primero hiragana o katakana?',
          a: 'Hiragana. Los niños japoneses lo aprenden primero, casi todos los libros para principiantes lo usan, y el katakana es más fácil cuando ya conoces los sonidos.',
        },
        {
          q: '¿Cuánto se tarda en aprender hiragana?',
          a: 'Muchos estudiantes leen los 46 caracteres básicos tras una o dos semanas de práctica diaria. Leerlos con soltura lleva más tiempo y llega leyendo palabras reales.',
        },
        {
          q: '¿Qué diferencia hay entre hiragana y katakana?',
          a: 'Tienen los mismos sonidos. El hiragana escribe palabras japonesas y gramática; el katakana escribe préstamos de otros idiomas, nombres extranjeros y énfasis.',
        },
      ],
      katakana: [
        {
          q: '¿Cuántos katakana hay?',
          a: '46 katakana básicos, con los mismos sonidos que el hiragana. Con los 25 sonoros y las 33 combinaciones, la tabla completa tiene 104 sonidos, más combinaciones como ファ (fa) para palabras extranjeras.',
        },
        {
          q: '¿Para qué se usa el katakana?',
          a: 'Para préstamos de otros idiomas (テレビ, terebi, televisión), nombres y lugares extranjeros, nombres científicos de animales y plantas, onomatopeyas y énfasis, un poco como la cursiva.',
        },
        {
          q: '¿Es el katakana más difícil que el hiragana?',
          a: 'Los sonidos son los mismos, así que suele aprenderse más rápido. Lo difícil son algunos pares parecidos, como シ (shi) y ツ (tsu).',
        },
        {
          q: '¿Qué significa la raya larga ー en katakana?',
          a: 'Alarga la vocal anterior. コーヒー se lee kōhī, con dos vocales largas.',
        },
      ],
    },
    other: { hiragana: 'Tabla de katakana', katakana: 'Tabla de hiragana' },
    app: {
      title: 'Practícalo en Yumo',
      body: 'Arriba de la pestaña Práctica, Yumo tiene las dos tablas con romaji. Toca un carácter para practicar su orden de trazos con el dedo. Es gratis, sin compra.',
      cta: 'Ver Yumo',
    },
  },
  ko: {
    eyebrow: '자료',
    title: {
      hiragana: '히라가나표: 46자 전부와 로마자',
      katakana: '가타카나표: 46자 전부와 로마자',
    },
    description: {
      hiragana:
        '히라가나 전체 표: 기본 46자, 탁음·반탁음 25자, 요음 33자를 로마자와 함께 정리했어요. 무료이고, 빨리 외우는 팁도 있어요.',
      katakana:
        '가타카나 전체 표: 기본 46자, 탁음·반탁음 25자, 요음 33자를 로마자와 함께 정리했어요. 무료이고, 빨리 외우는 팁도 있어요.',
    },
    h1: { hiragana: '히라가나표', katakana: '가타카나표' },
    intro: {
      hiragana: [
        '**히라가나**는 일본어를 배울 때 가장 먼저 익히는 문자예요. **기본 46자**가 있고, 한 글자가 か(ka)나 し(shi) 같은 한 음절이에요. 한자가 없는 일본어 단어, 동사와 형용사의 어미, は와 を 같은 조사를 쓸 때 사용해요.',
        '아래에 로마자가 붙은 전체 표가 있어요. 기본 글자, 탁점(゛)과 반탁점(゜)이 붙은 25자, 작은 ゃ・ゅ・ょ가 붙은 요음 33자예요.',
      ],
      katakana: [
        '**가타카나**는 일본어의 두 번째 문자예요. 히라가나와 소리가 같은 **기본 46자**를 더 곧고 각진 획으로 써요. コーヒー(kōhī, 커피) 같은 외래어, 외국 이름, 강조할 때 사용해요.',
        '아래에 로마자가 붙은 전체 표가 있어요. 기본 글자, 탁점(゛)과 반탁점(゜)이 붙은 25자, 작은 ャ・ュ・ョ가 붙은 요음 33자예요.',
      ],
    },
    basic: { hiragana: '히라가나 기본 46자', katakana: '가타카나 기본 46자' },
    dakuten: {
      h: '탁음과 반탁음: 25개의 소리',
      p: '작은 기호 두 개가 소리를 바꿔요. ゛(탁점)은 k를 g로, s를 z로, t를 d로, h를 b로 바꾸고, ゜(반탁점)은 h를 p로 바꿔요.',
    },
    combo: {
      h: '요음: 작은 ya・yu・yo가 붙은 33개의 소리',
      p: 'i로 끝나는 글자 뒤에 작은 ya・yu・yo가 오면 한 음절로 읽어요. き + ゃ는 ki-ya가 아니라 kya예요.',
    },
    tipsTitle: '외우는 방법',
    tips: {
      hiragana: [
        '하루에 한 줄씩, 소리 내어 표의 순서대로 외우세요. あいうえお 다음은 かきくけこ예요.',
        '글자를 손으로 직접 써 보세요. 획순이 중요해요. 일본어 손글씨를 읽기 쉽게 만드는 규칙이거든요.',
        '몇 줄만 알아도 실제 단어를 읽어 보세요. ねこ(neko, 고양이)와 いぬ(inu, 개)는 앞쪽 글자만 써요.',
        '로마자에서 빨리 벗어나세요. 첫날엔 도움이 되지만 2주째부터는 오히려 느려져요.',
      ],
      katakana: [
        '히라가나 다음에 배우세요. 소리가 같아서 모양만 새로 익히면 돼요.',
        '닮은 글자를 조심하세요. シ(shi)와 ツ(tsu), ソ(so)와 ン(n)은 획의 방향만 달라요.',
        '이미 아는 단어로 연습하세요. 메뉴와 상표에 가타카나가 가득해요. ピザ(piza), テレビ(terebi)처럼요.',
        '긴 줄 ー는 앞의 모음을 길게 늘여요. コーヒー는 kōhī로 읽어요.',
      ],
    },
    faqTitle: '자주 묻는 질문',
    faq: {
      hiragana: [
        {
          q: '히라가나는 몇 자인가요?',
          a: '기본 46자예요. 탁음·반탁음 25자와 작은 ゃ・ゅ・ょ가 붙은 요음 33자를 더하면 전체 표는 104개의 소리예요.',
        },
        {
          q: '히라가나와 가타카나 중 무엇을 먼저 배워야 하나요?',
          a: '히라가나예요. 일본 아이들도 먼저 배우고, 초급 교재 대부분이 히라가나로 쓰여 있고, 소리를 알고 나면 가타카나가 쉬워져요.',
        },
        {
          q: '히라가나를 외우는 데 얼마나 걸리나요?',
          a: '많은 학습자가 매일 연습하면 1~2주 만에 기본 46자를 읽어요. 빨리 읽으려면 더 오래 걸리고, 실제 단어를 읽으면서 늘어요.',
        },
        {
          q: '히라가나와 가타카나는 무엇이 다른가요?',
          a: '소리는 같아요. 히라가나는 일본어 단어와 문법을, 가타카나는 외래어, 외국 이름, 강조를 쓸 때 사용해요.',
        },
      ],
      katakana: [
        {
          q: '가타카나는 몇 자인가요?',
          a: '히라가나와 소리가 같은 기본 46자예요. 탁음 25자와 요음 33자를 더하면 전체 표는 104개의 소리이고, 외래어용 ファ(fa) 같은 조합도 있어요.',
        },
        {
          q: '가타카나는 어디에 쓰나요?',
          a: '외래어(テレビ, terebi, 텔레비전), 외국 이름과 지명, 학술적인 동식물 이름, 의성어, 그리고 강조할 때 써요. 이탤릭체와 비슷한 역할이에요.',
        },
        {
          q: '가타카나가 히라가나보다 어렵나요?',
          a: '소리가 같아서 보통 더 빨리 외워요. 어려운 건 シ(shi)와 ツ(tsu) 같은 닮은 글자 몇 쌍이에요.',
        },
        {
          q: '가타카나의 긴 줄 ー는 무슨 뜻인가요?',
          a: '앞의 모음을 길게 늘여요. コーヒー는 긴 모음 두 개로 kōhī라고 읽어요.',
        },
      ],
    },
    other: { hiragana: '가타카나표', katakana: '히라가나표' },
    app: {
      title: 'Yumo에서 연습해 보세요',
      body: 'Yumo의 연습 탭 맨 위에 두 표가 로마자와 함께 있어요. 글자를 탭하면 손가락으로 획순을 연습할 수 있어요. 구매 없이 무료예요.',
      cta: 'Yumo 보기',
    },
  },
  vi: {
    eyebrow: 'Tài liệu',
    title: {
      hiragana: 'Bảng chữ Hiragana: đủ 46 chữ kèm romaji',
      katakana: 'Bảng chữ Katakana: đủ 46 chữ kèm romaji',
    },
    description: {
      hiragana:
        'Bảng Hiragana đầy đủ: 46 chữ cơ bản, 25 chữ có dakuten và 33 âm ghép, mỗi chữ kèm romaji. Miễn phí, có mẹo để học nhanh.',
      katakana:
        'Bảng Katakana đầy đủ: 46 chữ cơ bản, 25 chữ có dakuten và 33 âm ghép, mỗi chữ kèm romaji. Miễn phí, có mẹo để học nhanh.',
    },
    h1: { hiragana: 'Bảng chữ Hiragana', katakana: 'Bảng chữ Katakana' },
    intro: {
      hiragana: [
        '**Hiragana** là bảng chữ tiếng Nhật đầu tiên bạn học: **46 chữ cơ bản**, mỗi chữ là một âm tiết như か (ka) hay し (shi). Nó dùng để viết những từ tiếng Nhật không có kanji, đuôi của động từ và tính từ, và các trợ từ như は và を.',
        'Dưới đây là bảng đầy đủ kèm romaji: các chữ cơ bản, 25 âm đục với dakuten (゛) và handakuten (゜), và 33 âm ghép với ゃ, ゅ hoặc ょ nhỏ.',
      ],
      katakana: [
        '**Katakana** là bảng chữ tiếng Nhật thứ hai: **46 chữ cơ bản** có cùng âm với Hiragana, nhưng nét thẳng và góc cạnh hơn. Nó dùng cho từ mượn từ tiếng nước ngoài như コーヒー (kōhī, cà phê), tên nước ngoài và để nhấn mạnh.',
        'Dưới đây là bảng đầy đủ kèm romaji: các chữ cơ bản, 25 âm đục với dakuten (゛) và handakuten (゜), và 33 âm ghép với ャ, ュ hoặc ョ nhỏ.',
      ],
    },
    basic: { hiragana: '46 chữ Hiragana cơ bản', katakana: '46 chữ Katakana cơ bản' },
    dakuten: {
      h: 'Dakuten và handakuten: 25 âm đục',
      p: 'Hai dấu nhỏ làm đổi âm của chữ: ゛ (dakuten) đổi k thành g, s thành z, t thành d và h thành b; ゜ (handakuten) đổi h thành p.',
    },
    combo: {
      h: 'Âm ghép: 33 âm với ya, yu, yo nhỏ',
      p: 'Một chữ kết thúc bằng i đi kèm ya, yu hoặc yo nhỏ được đọc thành một âm tiết: き + ゃ là kya, không phải ki-ya.',
    },
    tipsTitle: 'Cách học',
    tips: {
      hiragana: [
        'Mỗi ngày học một hàng, đọc to, theo thứ tự trong bảng: あいうえお, rồi かきくけこ.',
        'Viết tay từng chữ. Thứ tự nét rất quan trọng: nhờ nó chữ viết tay tiếng Nhật mới dễ đọc.',
        'Đọc từ thật ngay khi biết vài hàng. ねこ (neko, con mèo) và いぬ (inu, con chó) chỉ dùng những hàng đầu.',
        'Bỏ romaji sớm. Nó giúp ích ngày đầu nhưng làm bạn chậm lại từ tuần thứ hai.',
      ],
      katakana: [
        'Học sau Hiragana: âm giống nhau, bạn chỉ cần học hình chữ mới.',
        'Cẩn thận với chữ giống nhau: シ (shi) và ツ (tsu), ソ (so) và ン (n) chỉ khác hướng nét.',
        'Luyện với những từ bạn đã biết: thực đơn và tên thương hiệu đầy Katakana, như ピザ (piza) hay テレビ (terebi).',
        'Gạch dài ー kéo dài nguyên âm đứng trước: コーヒー đọc là kōhī.',
      ],
    },
    faqTitle: 'Câu hỏi',
    faq: {
      hiragana: [
        {
          q: 'Có bao nhiêu chữ Hiragana?',
          a: '46 chữ cơ bản. Thêm 25 âm đục (dakuten và handakuten) và 33 âm ghép với ゃ, ゅ, ょ nhỏ, bảng đầy đủ có 104 âm.',
        },
        {
          q: 'Nên học Hiragana hay Katakana trước?',
          a: 'Hiragana. Trẻ em Nhật học nó trước, phần lớn giáo trình sơ cấp viết bằng Hiragana, và Katakana dễ hơn khi bạn đã biết các âm.',
        },
        {
          q: 'Học Hiragana mất bao lâu?',
          a: 'Nhiều người học đọc được 46 chữ cơ bản sau một đến hai tuần luyện tập mỗi ngày. Đọc nhanh thì cần lâu hơn và đến từ việc đọc từ thật.',
        },
        {
          q: 'Hiragana và Katakana khác nhau thế nào?',
          a: 'Chúng có cùng âm. Hiragana viết từ tiếng Nhật và ngữ pháp; Katakana viết từ mượn, tên nước ngoài và để nhấn mạnh.',
        },
      ],
      katakana: [
        {
          q: 'Có bao nhiêu chữ Katakana?',
          a: '46 chữ cơ bản, cùng âm với Hiragana. Thêm 25 âm đục và 33 âm ghép, bảng đầy đủ có 104 âm, cùng các tổ hợp như ファ (fa) cho từ nước ngoài.',
        },
        {
          q: 'Katakana dùng để làm gì?',
          a: 'Cho từ mượn (テレビ, terebi, ti vi), tên người và địa danh nước ngoài, tên khoa học của động thực vật, từ tượng thanh và để nhấn mạnh, giống như chữ nghiêng.',
        },
        {
          q: 'Katakana có khó hơn Hiragana không?',
          a: 'Âm giống nhau nên thường học nhanh hơn. Cái khó là vài cặp chữ giống nhau như シ (shi) và ツ (tsu).',
        },
        {
          q: 'Gạch dài ー trong Katakana nghĩa là gì?',
          a: 'Nó kéo dài nguyên âm đứng trước. コーヒー đọc là kōhī, với hai nguyên âm dài.',
        },
      ],
    },
    other: { hiragana: 'Bảng chữ Katakana', katakana: 'Bảng chữ Hiragana' },
    app: {
      title: 'Luyện tập trong Yumo',
      body: 'Ở đầu tab Luyện tập, Yumo có cả hai bảng kèm romaji. Chạm vào một chữ để luyện thứ tự nét bằng ngón tay. Miễn phí, không cần mua.',
      cta: 'Xem Yumo',
    },
  },
};
