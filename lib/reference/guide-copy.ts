// Copy for the second discovery lot, in every locale:
// /japanese-for-beginners, /japanese-phrases, /japanese-numbers and
// /jlpt-vocabulary. These are the next queries learners type when they do not
// know Yumo yet: beginners, phrases and greetings, numbers and counting, and
// JLPT vocabulary by level. Korean and Vietnamese first, as before, written
// natively. Placeholders: {n5}, {total}, {free}, {price}, same as learn-copy.
// The intro of each page is the AEO answer, 40 to 60 words.
import type { Locale } from '../i18n/locales';
import type { LearnCopy } from './learn-copy';

export type GuidePageKey =
  | 'japanese-for-beginners'
  | 'japanese-phrases'
  | 'japanese-numbers'
  | 'jlpt-vocabulary';

export const GUIDE_COPY: Record<Locale, Record<GuidePageKey, LearnCopy>> = {
  "en": {
    "japanese-for-beginners": {
      "title": "Japanese for Beginners: Start the Right Way",
      "description": "Learn basic Japanese step by step: hiragana and katakana first, then {n5} free N5 words and simple phrases, on iPhone and web with Yumo.",
      "eyebrow": "Japanese for beginners",
      "h1": "Japanese for beginners, in the right order",
      "linkLabel": "Japanese for beginners",
      "intro": "To start Japanese as a beginner, learn hiragana and katakana first, then the most common N5 vocabulary, then short phrases you can actually use. Yumo follows that order with {n5} free N5 words, daily review and meanings in 6 languages, on iPhone and web.",
      "sections": [
        {
          "h": "Step 1: learn hiragana and katakana",
          "p": "Basic Japanese starts with kana. Hiragana covers native Japanese words and grammar endings, while katakana is used for foreign words and names. Learning both alphabets first means you can read the pronunciation of new words instead of relying on romaji, which makes everything after it easier."
        },
        {
          "h": "Step 2: build N5 vocabulary",
          "p": "Next, learn the words you will meet most often. JLPT N5 is the beginner level, and Yumo includes {n5} free N5 words with meanings in 6 languages. Short daily review sessions beat long occasional ones, and the lock screen widget shows a new word every few hours so you keep seeing Japanese during the day."
        },
        {
          "h": "Step 3: use short phrases early",
          "p": "Once you know some kana and core words, start using simple phrases for greetings, thanks and everyday requests. When a sentence is unclear, Yumo's AI translator breaks it down word by word in 3 tones, with {free} free translations per week, so you understand how the phrase is built."
        }
      ],
      "faqTitle": "Japanese for beginners: common questions",
      "faq": [
        {
          "q": "How long does it take to learn basic Japanese?",
          "a": "It depends on how often you practise. With short daily sessions, kana can come quickly, and N5 vocabulary builds steadily over the following weeks. Consistency matters more than long study sessions."
        },
        {
          "q": "Should beginners learn kanji right away?",
          "a": "Start with hiragana and katakana, then N5 vocabulary. Kanji becomes much easier once you already recognise common words and can read their kana readings."
        },
        {
          "q": "Is Yumo free for beginners?",
          "a": "Yes. The {n5} N5 words are free, and you get {free} free AI translations per week. Pro is a one-time purchase at {price} and unlocks {total} words from N5 to N1. Yumo is available on iPhone and on the web at app.yumo.lol, with Android in development."
        }
      ],
      "app": {
        "title": "Start Japanese with Yumo",
        "body": "Follow the beginner path in Yumo: kana, then {n5} free N5 words, with a lock screen widget that shows a new word every few hours. Available on iPhone and on the web at app.yumo.lol.",
        "cta": "Download Yumo on iPhone"
      },
      "webCta": "Try Yumo on the web"
    },
    "japanese-phrases": {
      "title": "Japanese Phrases: Greetings and Useful Basics",
      "description": "Essential Japanese phrases with readings and meanings: greetings, polite expressions and travel basics, plus a word by word AI translator in Yumo.",
      "eyebrow": "Japanese phrases",
      "h1": "Japanese phrases you will actually use",
      "linkLabel": "Japanese phrases",
      "intro": "The most useful Japanese phrases to learn first are greetings and polite basics: konnichiwa for hello, arigatou gozaimasu for thank you, and sumimasen for excuse me. Learn their readings and meanings below, then practise them with vocabulary in Yumo on iPhone and web.",
      "sections": [
        {
          "h": "Japanese greetings for every day",
          "p": "こんにちは (konnichiwa) means hello or good afternoon, おはようございます (ohayou gozaimasu) is a polite good morning, and こんばんは (konbanwa) means good evening. To say goodbye, use さようなら (sayounara), and じゃあね (jaa ne) with friends."
        },
        {
          "h": "Polite phrases that open doors",
          "p": "ありがとうございます (arigatou gozaimasu) means thank you very much, すみません (sumimasen) means excuse me or sorry, and お願いします (onegai shimasu) means please when making a request. Adding ください (kudasai) after a noun also asks for something politely."
        },
        {
          "h": "Travel phrases in Japan",
          "p": "どこですか (doko desu ka) means where is it, いくらですか (ikura desu ka) means how much is it, and これをください (kore o kudasai) means this one, please. If you get stuck, Yumo's AI translator explains a sentence word by word in 3 tones, with {free} free translations per week."
        }
      ],
      "faqTitle": "Japanese phrases: common questions",
      "faq": [
        {
          "q": "What is the most useful Japanese phrase?",
          "a": "すみません (sumimasen) is hard to beat. It means excuse me, sorry, and it also gets someone's attention politely in a shop or restaurant."
        },
        {
          "q": "How do you say thank you in Japanese?",
          "a": "ありがとうございます (arigatou gozaimasu) is the polite form for thank you very much. With friends, ありがとう (arigatou) on its own is enough."
        },
        {
          "q": "Can Yumo translate my own phrases?",
          "a": "Yes. The AI translator breaks a sentence down word by word and offers 3 tones, with {free} free translations per week. Pro is a one-time purchase at {price}."
        }
      ],
      "app": {
        "title": "Practise phrases with Yumo",
        "body": "Learn the vocabulary behind these phrases with {n5} free N5 words and meanings in 6 languages, then check your own sentences with the word by word AI translator. On iPhone and on the web at app.yumo.lol.",
        "cta": "Download Yumo on iPhone"
      },
      "webCta": "Try Yumo on the web"
    },
    "japanese-numbers": {
      "title": "Japanese Numbers 1 to 10 and How to Count",
      "description": "Learn Japanese numbers 1 to 10 with readings, see how counting in Japanese builds 11, 20 and 25, and meet simple counters, with Yumo vocabulary.",
      "eyebrow": "Japanese numbers",
      "h1": "Japanese numbers and counting, made simple",
      "linkLabel": "Japanese numbers",
      "intro": "Japanese numbers 1 to 10 are ichi, ni, san, yon, go, roku, nana, hachi, kyuu and juu. Counting in Japanese then combines them: juu-ichi is 11 and ni-juu is 20. Learn the readings below and review the words in Yumo.",
      "sections": [
        {
          "h": "Numbers 1 to 10 in Japanese",
          "p": "一 ichi (1), 二 ni (2), 三 san (3), 四 yon (4), 五 go (5), 六 roku (6), 七 nana (7), 八 hachi (8), 九 kyuu (9) and 十 juu (10). Four can also be read shi and seven shichi, but yon and nana are the safer everyday choices."
        },
        {
          "h": "How counting in Japanese is built",
          "p": "Japanese numbers combine in a regular pattern. Eleven is juu-ichi (10 + 1), twenty is ni-juu (2 x 10), and twenty-five is ni-juu-go (2 x 10 + 5). Once you know 1 to 10, you can build numbers up to 99 with the same logic."
        },
        {
          "h": "Counters: counting things and people",
          "p": "Japanese often adds a counter after the number depending on what you count. For example, -ko is a general counter for small objects and -nin counts people. Start with plain numbers first, then add the most common counters as you meet them in vocabulary."
        }
      ],
      "faqTitle": "Japanese numbers: common questions",
      "faq": [
        {
          "q": "Why does Japanese have two readings for 4 and 7?",
          "a": "Four is yon or shi, and seven is nana or shichi. Yon and nana are preferred in many everyday contexts, while shi and shichi appear in set expressions and some counting systems."
        },
        {
          "q": "How do you say 100 in Japanese?",
          "a": "100 is hyaku. The same building pattern continues: ni-hyaku is 200 and san-byaku is 300, with a few sound changes to learn along the way."
        },
        {
          "q": "Where can I practise numbers and vocabulary?",
          "a": "In Yumo, starting with {n5} free N5 words and meanings in 6 languages. The lock screen widget shows a new word every few hours, on iPhone and on the web at app.yumo.lol."
        }
      ],
      "app": {
        "title": "Review numbers with Yumo",
        "body": "Numbers stick when you see them often. Yumo reviews vocabulary daily and its lock screen widget shows a new word every few hours, starting with {n5} free N5 words on iPhone and web.",
        "cta": "Download Yumo on iPhone"
      },
      "webCta": "Try Yumo on the web"
    },
    "jlpt-vocabulary": {
      "title": "JLPT Vocabulary from N5 to N1, in Order",
      "description": "JLPT vocabulary from N5 to N1 in a clear order: start with {n5} free N5 words, then build toward {total} words with Yumo on iPhone and web.",
      "eyebrow": "JLPT vocabulary",
      "h1": "JLPT vocabulary, level by level",
      "linkLabel": "JLPT vocabulary",
      "intro": "JLPT vocabulary is organised by level, from N5 for beginners to N1 for advanced learners. Start with JLPT N5 vocabulary, the most common everyday words, then move up level by level. Yumo gives you {n5} free N5 words and {total} words in total.",
      "sections": [
        {
          "h": "The five JLPT levels, N5 to N1",
          "p": "N5 covers basic everyday Japanese, N4 builds on it for simple conversations, N3 is the intermediate step, and N2 and N1 cover advanced reading and listening. Each level assumes the vocabulary of the levels before it, so the order matters."
        },
        {
          "h": "Start with the free N5 word list",
          "p": "JLPT N5 vocabulary is the foundation: greetings, numbers, time, family, food and common verbs. Yumo includes {n5} free N5 words with hiragana and katakana readings and meanings in 6 languages, so you can start without paying anything."
        },
        {
          "h": "From N5 to N1 without gaps",
          "p": "After N5, keep going level by level instead of jumping around. Yumo covers {total} words from N5 to N1, and Pro is a one-time purchase at {price}. The lock screen widget shows a new word every few hours to keep review going between sessions."
        }
      ],
      "faqTitle": "JLPT vocabulary: common questions",
      "faq": [
        {
          "q": "Which JLPT level should I start with?",
          "a": "Start with N5 unless you already read kana comfortably and know basic everyday words. A solid N5 base makes N4 and everything after it much smoother."
        },
        {
          "q": "Is the JLPT N5 vocabulary list free in Yumo?",
          "a": "Yes, the {n5} N5 words are free. Pro, a one-time purchase at {price}, unlocks the full {total} words from N5 to N1."
        },
        {
          "q": "Where can I study JLPT vocabulary with Yumo?",
          "a": "On iPhone and on the web at app.yumo.lol. Android is in development. Meanings are available in 6 languages, with kana readings for every word."
        }
      ],
      "app": {
        "title": "Study JLPT vocabulary with Yumo",
        "body": "Start free with {n5} N5 words, then unlock {total} words from N5 to N1 with Pro for {price}, a one-time purchase. On iPhone and on the web at app.yumo.lol.",
        "cta": "Download Yumo on iPhone"
      },
      "webCta": "Try Yumo on the web"
    }
  },
  "fr": {
    "japanese-for-beginners": {
      "title": "Japonais pour débutants : par où commencer",
      "description": "Apprendre le japonais débutant dans le bon ordre : hiragana et katakana, puis {n5} mots N5 gratuits et des phrases simples, sur iPhone et web.",
      "eyebrow": "Japonais pour débutants",
      "h1": "Le japonais pour débutants, dans le bon ordre",
      "linkLabel": "Japonais pour débutants",
      "intro": "Pour débuter le japonais, apprenez d'abord les hiragana et les katakana, puis le vocabulaire N5 le plus courant, puis des phrases courtes utilisables au quotidien. Yumo suit cet ordre avec {n5} mots N5 gratuits et des significations en 6 langues, sur iPhone et web.",
      "sections": [
        {
          "h": "Étape 1 : apprendre les hiragana et katakana",
          "p": "Le japonais débutant commence par les kana. Les hiragana servent aux mots japonais et aux terminaisons grammaticales, les katakana aux mots étrangers et aux noms propres. Apprendre ces deux alphabets d'abord permet de lire la prononciation des mots nouveaux au lieu de dépendre du romaji."
        },
        {
          "h": "Étape 2 : construire le vocabulaire N5",
          "p": "Ensuite, apprenez les mots que vous croiserez le plus souvent. Le JLPT N5 est le niveau débutant, et Yumo comprend {n5} mots N5 gratuits avec des significations en 6 langues. De courtes révisions quotidiennes valent mieux que de longues sessions rares, et le widget d'écran verrouillé affiche un nouveau mot toutes les quelques heures."
        },
        {
          "h": "Étape 3 : utiliser des phrases courtes tôt",
          "p": "Une fois les kana et les mots de base connus, utilisez des phrases simples pour saluer, remercier et demander quelque chose. Quand une phrase n'est pas claire, le traducteur IA de Yumo la décompose mot à mot en 3 tons, avec {free} traductions gratuites par semaine."
        }
      ],
      "faqTitle": "Japonais pour débutants : questions fréquentes",
      "faq": [
        {
          "q": "Combien de temps pour apprendre les bases du japonais ?",
          "a": "Cela dépend de la régularité. Avec de courtes sessions quotidiennes, les kana viennent vite et le vocabulaire N5 se construit semaine après semaine. La constance compte plus que la durée des sessions."
        },
        {
          "q": "Faut-il apprendre les kanji tout de suite ?",
          "a": "Commencez par les hiragana et les katakana, puis le vocabulaire N5. Les kanji deviennent bien plus faciles quand vous reconnaissez déjà les mots courants et savez lire leurs kana."
        },
        {
          "q": "Yumo est-il gratuit pour débuter ?",
          "a": "Oui. Les {n5} mots N5 sont gratuits, avec {free} traductions IA gratuites par semaine. Pro est un achat unique à {price} et débloque {total} mots de N5 à N1. Yumo est disponible sur iPhone et sur le web à app.yumo.lol, Android est en développement."
        }
      ],
      "app": {
        "title": "Commencez le japonais avec Yumo",
        "body": "Suivez le parcours débutant dans Yumo : les kana, puis {n5} mots N5 gratuits, avec un widget d'écran verrouillé qui affiche un nouveau mot toutes les quelques heures. Sur iPhone et sur le web à app.yumo.lol.",
        "cta": "Télécharger Yumo sur iPhone"
      },
      "webCta": "Essayer Yumo sur le web"
    },
    "japanese-phrases": {
      "title": "Phrases japonaises utiles et salutations",
      "description": "Phrases utiles en japonais avec lecture et sens : salutations japonaises, politesse et bases pour voyager, plus le traducteur IA mot à mot de Yumo.",
      "eyebrow": "Phrases japonaises",
      "h1": "Les phrases japonaises que vous utiliserez vraiment",
      "linkLabel": "Phrases japonaises",
      "intro": "Les phrases utiles en japonais à apprendre en premier sont les salutations et les formules de politesse : konnichiwa pour bonjour, arigatou gozaimasu pour merci et sumimasen pour pardon. Découvrez leur lecture et leur sens ci-dessous, puis entraînez-vous avec Yumo sur iPhone et web.",
      "sections": [
        {
          "h": "Les salutations japonaises du quotidien",
          "p": "こんにちは (konnichiwa) veut dire bonjour, おはようございます (ohayou gozaimasu) est le bonjour poli du matin, et こんばんは (konbanwa) veut dire bonsoir. Pour dire au revoir, utilisez さようなら (sayounara), et じゃあね (jaa ne) entre amis."
        },
        {
          "h": "Les formules de politesse essentielles",
          "p": "ありがとうございます (arigatou gozaimasu) veut dire merci beaucoup, すみません (sumimasen) veut dire pardon ou excusez-moi, et お願いします (onegai shimasu) veut dire s'il vous plaît pour formuler une demande. ください (kudasai) après un nom permet aussi de demander quelque chose poliment."
        },
        {
          "h": "Phrases utiles en voyage au Japon",
          "p": "どこですか (doko desu ka) veut dire où est-ce, いくらですか (ikura desu ka) veut dire combien ça coûte, et これをください (kore o kudasai) veut dire celui-ci, s'il vous plaît. En cas de doute, le traducteur IA de Yumo explique une phrase mot à mot en 3 tons, avec {free} traductions gratuites par semaine."
        }
      ],
      "faqTitle": "Phrases japonaises : questions fréquentes",
      "faq": [
        {
          "q": "Quelle est la phrase japonaise la plus utile ?",
          "a": "すみません (sumimasen) est difficile à battre : elle veut dire pardon, excusez-moi, et elle permet aussi d'attirer poliment l'attention dans un magasin ou un restaurant."
        },
        {
          "q": "Comment dit-on merci en japonais ?",
          "a": "ありがとうございます (arigatou gozaimasu) est la forme polie pour merci beaucoup. Entre amis, ありがとう (arigatou) suffit."
        },
        {
          "q": "Yumo peut-il traduire mes propres phrases ?",
          "a": "Oui. Le traducteur IA décompose une phrase mot à mot et propose 3 tons, avec {free} traductions gratuites par semaine. Pro est un achat unique à {price}."
        }
      ],
      "app": {
        "title": "Entraînez vos phrases avec Yumo",
        "body": "Apprenez le vocabulaire derrière ces phrases avec {n5} mots N5 gratuits et des significations en 6 langues, puis vérifiez vos propres phrases avec le traducteur IA mot à mot. Sur iPhone et sur le web à app.yumo.lol.",
        "cta": "Télécharger Yumo sur iPhone"
      },
      "webCta": "Essayer Yumo sur le web"
    },
    "japanese-numbers": {
      "title": "Nombres en japonais de 1 à 10 et compter",
      "description": "Les nombres en japonais de 1 à 10 avec leur lecture, le principe pour compter en japonais jusqu'à 11, 20 et 25, et les compteurs, avec Yumo.",
      "eyebrow": "Nombres en japonais",
      "h1": "Les nombres en japonais, simplement",
      "linkLabel": "Nombres en japonais",
      "intro": "Les nombres en japonais de 1 à 10 sont ichi, ni, san, yon, go, roku, nana, hachi, kyuu et juu. Pour compter en japonais, on les combine ensuite : juu-ichi vaut 11 et ni-juu vaut 20. Apprenez les lectures ci-dessous avec Yumo.",
      "sections": [
        {
          "h": "Les nombres de 1 à 10 en japonais",
          "p": "一 ichi (1), 二 ni (2), 三 san (3), 四 yon (4), 五 go (5), 六 roku (6), 七 nana (7), 八 hachi (8), 九 kyuu (9) et 十 juu (10). Quatre se lit aussi shi et sept shichi, mais yon et nana sont les choix les plus sûrs au quotidien."
        },
        {
          "h": "Le principe pour compter en japonais",
          "p": "Les nombres japonais se combinent de façon régulière. Onze se dit juu-ichi (10 + 1), vingt se dit ni-juu (2 x 10) et vingt-cinq ni-juu-go (2 x 10 + 5). Une fois 1 à 10 connus, vous pouvez construire les nombres jusqu'à 99 avec la même logique."
        },
        {
          "h": "Les compteurs pour compter objets et personnes",
          "p": "Le japonais ajoute souvent un compteur après le nombre selon ce que l'on compte. Par exemple, -ko est un compteur général pour les petits objets et -nin sert à compter les personnes. Commencez par les nombres seuls, puis ajoutez les compteurs les plus courants au fil du vocabulaire."
        }
      ],
      "faqTitle": "Nombres en japonais : questions fréquentes",
      "faq": [
        {
          "q": "Pourquoi 4 et 7 ont-ils deux lectures en japonais ?",
          "a": "Quatre se dit yon ou shi, sept se dit nana ou shichi. Yon et nana sont préférés dans beaucoup de contextes quotidiens, tandis que shi et shichi apparaissent dans des expressions figées et certains comptages."
        },
        {
          "q": "Comment dit-on 100 en japonais ?",
          "a": "100 se dit hyaku. Le même principe continue : ni-hyaku vaut 200 et san-byaku vaut 300, avec quelques changements de prononciation à apprendre au passage."
        },
        {
          "q": "Où réviser les nombres et le vocabulaire ?",
          "a": "Dans Yumo, en commençant par {n5} mots N5 gratuits avec des significations en 6 langues. Le widget d'écran verrouillé affiche un nouveau mot toutes les quelques heures, sur iPhone et sur le web à app.yumo.lol."
        }
      ],
      "app": {
        "title": "Révisez les nombres avec Yumo",
        "body": "Les nombres restent en mémoire quand on les voit souvent. Yumo fait réviser le vocabulaire chaque jour et son widget d'écran verrouillé affiche un nouveau mot toutes les quelques heures, dès {n5} mots N5 gratuits sur iPhone et web.",
        "cta": "Télécharger Yumo sur iPhone"
      },
      "webCta": "Essayer Yumo sur le web"
    },
    "jlpt-vocabulary": {
      "title": "Vocabulaire JLPT de N5 à N1, dans l'ordre",
      "description": "Vocabulaire JLPT de N5 à N1 dans un ordre clair : commencez par {n5} mots N5 gratuits, puis progressez vers {total} mots avec Yumo, iPhone et web.",
      "eyebrow": "Vocabulaire JLPT",
      "h1": "Le vocabulaire JLPT, niveau par niveau",
      "linkLabel": "Vocabulaire JLPT",
      "intro": "Le vocabulaire JLPT est organisé par niveau, de N5 pour les débutants à N1 pour les apprenants avancés. Commencez par le vocabulaire N5, les mots du quotidien les plus courants, puis montez niveau par niveau. Yumo propose {n5} mots N5 gratuits et {total} mots au total.",
      "sections": [
        {
          "h": "Les cinq niveaux du JLPT, de N5 à N1",
          "p": "N5 couvre le japonais de base du quotidien, N4 permet des conversations simples, N3 est l'étape intermédiaire, et N2 et N1 couvrent la lecture et l'écoute avancées. Chaque niveau suppose le vocabulaire des niveaux précédents, donc l'ordre compte."
        },
        {
          "h": "Commencez par la liste N5 gratuite",
          "p": "Le vocabulaire JLPT N5 est la fondation : salutations, nombres, heure, famille, nourriture et verbes courants. Yumo comprend {n5} mots N5 gratuits avec lectures en hiragana et katakana et significations en 6 langues, pour commencer sans rien payer."
        },
        {
          "h": "De N5 à N1 sans trous",
          "p": "Après N5, avancez niveau par niveau plutôt que de sauter d'un sujet à l'autre. Yumo couvre {total} mots de N5 à N1, et Pro est un achat unique à {price}. Le widget d'écran verrouillé affiche un nouveau mot toutes les quelques heures pour réviser entre les sessions."
        }
      ],
      "faqTitle": "Vocabulaire JLPT : questions fréquentes",
      "faq": [
        {
          "q": "Par quel niveau JLPT commencer ?",
          "a": "Commencez par N5, sauf si vous lisez déjà les kana facilement et connaissez les mots de base du quotidien. Une base N5 solide rend N4 et la suite bien plus fluides."
        },
        {
          "q": "La liste de vocabulaire N5 est-elle gratuite dans Yumo ?",
          "a": "Oui, les {n5} mots N5 sont gratuits. Pro, achat unique à {price}, débloque l'ensemble des {total} mots de N5 à N1."
        },
        {
          "q": "Où étudier le vocabulaire JLPT avec Yumo ?",
          "a": "Sur iPhone et sur le web à app.yumo.lol. Android est en développement. Les significations sont disponibles en 6 langues, avec la lecture en kana pour chaque mot."
        }
      ],
      "app": {
        "title": "Étudiez le vocabulaire JLPT avec Yumo",
        "body": "Commencez gratuitement avec {n5} mots N5, puis débloquez {total} mots de N5 à N1 avec Pro à {price}, en achat unique. Sur iPhone et sur le web à app.yumo.lol.",
        "cta": "Télécharger Yumo sur iPhone"
      },
      "webCta": "Essayer Yumo sur le web"
    }
  },
  "de": {
    "japanese-for-beginners": {
      "app": {
        "body": "Yumo zeigt dir alle paar Stunden ein neues japanisches Wort auf dem Sperrbildschirm, von den ersten N5-Wörtern bis zu allen {total} Wörtern von N5 bis N1. Dazu kommen beide Kana-Tabellen und ein Übersetzer, der jeden Satz Wort für Wort erklärt.",
        "cta": "Yumo für iPhone laden",
        "title": "Japanisch lernen, ganz nebenbei"
      },
      "description": "Japanisch für Anfänger, Schritt für Schritt: erst Hiragana und Katakana, dann {n5} kostenlose N5-Wörter und erste Sätze mit Yumo auf iPhone und im Web.",
      "eyebrow": "Japanisch lernen",
      "faq": [
        {
          "a": "Mit den Kana. Hiragana und Katakana zu lesen dauert nicht lange und macht danach jedes neue Wort leichter, weil du seine echte Schreibweise und Aussprache siehst. Danach ist der N5-Wortschatz der nächste Schritt, und erst dann kommen ganze Sätze.",
          "q": "Womit sollte ich als Anfänger anfangen: Kana oder Wörter?"
        },
        {
          "a": "Ja. Die {n5} N5-Wörter, die Hiragana- und Katakana-Tabellen, das Sperrbildschirm-Widget und {free} Übersetzungen pro Woche sind kostenlos. Yumo Pro ist ein einmaliger Kauf für {price} und schaltet alle {total} Wörter von N5 bis N1 frei, wenn du weitergehen willst.",
          "q": "Ist Yumo für Anfänger kostenlos?"
        },
        {
          "a": "Yumo gibt es für iPhone und als Webversion auf app.yumo.lol. Eine Android-Version ist in Entwicklung.",
          "q": "Auf welchen Geräten kann ich mit Yumo lernen?"
        }
      ],
      "faqTitle": "Häufige Fragen zum Japanischlernen als Anfänger",
      "h1": "Japanisch für Anfänger: die Grundlagen in der richtigen Reihenfolge",
      "intro": "Japanisch für Anfänger beginnt am besten mit den Japanisch Grundlagen in fester Reihenfolge: zuerst Hiragana und Katakana lesen, dann die ersten N5-Wörter lernen und danach einfache Sätze bilden. Yumo führt dich genau so durch den Einstieg, mit {n5} kostenlosen N5-Wörtern und einem neuen Wort auf dem Sperrbildschirm alle paar Stunden.",
      "linkLabel": "Japanisch für Anfänger",
      "sections": [
        {
          "h": "Schritt 1: Hiragana und Katakana lesen lernen",
          "p": "Die beiden Kana-Schriften sind die Basis von allem. Hiragana steht für japanische Wörter und Grammatik, Katakana für Lehnwörter und Namen aus anderen Sprachen. Wer beide lesen kann, muss sich nicht mehr auf Romaji verlassen und erkennt neue Wörter direkt in ihrer echten Schreibweise. Yumo hat beide Tabellen in der App, damit du jederzeit nachschauen und üben kannst."
        },
        {
          "h": "Schritt 2: N5-Wortschatz aufbauen",
          "p": "Nach den Kana kommen die ersten Wörter. Die Stufe N5 ist der Einstieg in die JLPT-Skala und deckt den Alltag ab: Zahlen, Zeit, Essen, Familie und die häufigsten Verben. In Yumo sind die {n5} Wörter der N5-Liste kostenlos, mit Lesung und Bedeutung in sechs Sprachen, darunter Deutsch. Das Widget legt dir alle paar Stunden ein neues Wort auf den Sperrbildschirm, sodass du lernst, ohne die App zu öffnen."
        },
        {
          "h": "Schritt 3: Erste Sätze bilden und verstehen",
          "p": "Mit Kana und den ersten Wörtern kannst du anfangen, Sätze zu bauen und zu zerlegen. Der Yumo-Übersetzer macht aus deinem Satz natürliches Japanisch und erklärt ihn Wort für Wort, in drei Tonlagen: locker, höflich und förmlich. {free} Übersetzungen pro Woche sind kostenlos, genug, um jeden Tag einen eigenen Satz zu üben und zu sehen, wie Japanisch wirklich funktioniert."
        }
      ],
      "title": "Japanisch für Anfänger: Grundlagen lernen",
      "webCta": "Im Web lernen auf app.yumo.lol"
    },
    "japanese-phrases": {
      "app": {
        "body": "Yumo legt dir alle paar Stunden ein neues japanisches Wort auf den Sperrbildschirm und erklärt deine eigenen Sätze Wort für Wort, in drei Tonlagen. Die {n5} N5-Wörter sind kostenlos, alle {total} Wörter von N5 bis N1 gibt es mit Yumo Pro als einmaligem Kauf für {price}.",
        "cta": "Yumo für iPhone laden",
        "title": "Vom ersten Satz zum echten Wortschatz"
      },
      "description": "Japanische Sätze und Begrüßungen für den Alltag, mit Lesung und Bedeutung: von Ohayō bis Arigatō, plus Übersetzer mit drei Tonlagen in Yumo.",
      "eyebrow": "Japanisch sprechen",
      "faq": [
        {
          "a": "Ohayō ist die lockere Form für Freunde und Familie. Ohayō gozaimasu ist höflicher und passt bei Kollegen, im Hotel oder gegenüber Fremden. Im Japanischen entscheidet die Beziehung zum Gegenüber über die Form, deshalb lohnt es sich, beide zu kennen.",
          "q": "Was ist der Unterschied zwischen Ohayō und Ohayō gozaimasu?"
        },
        {
          "a": "Arigatō (ありがとう) reicht unter Freunden. Höflicher ist Arigatō gozaimasu (ありがとうございます), und für etwas, das schon vorbei ist, sagt man Arigatō gozaimashita (ありがとうございました).",
          "q": "Wie sage ich Danke auf Japanisch?"
        },
        {
          "a": "Ja. Der Übersetzer in Yumo macht aus deinem Satz natürliches Japanisch, erklärt ihn Wort für Wort und zeigt ihn in drei Tonlagen: locker, höflich und förmlich. {free} Übersetzungen pro Woche sind kostenlos, auf iPhone und im Web auf app.yumo.lol.",
          "q": "Kann Yumo mir eigene Sätze auf Japanisch bauen?"
        }
      ],
      "faqTitle": "Häufige Fragen zu japanischen Sätzen",
      "h1": "Japanische Sätze und Begrüßungen für den Alltag",
      "intro": "Die wichtigsten japanischen Sätze für den Alltag sind kurz und lassen sich sofort benutzen: Ohayō (おはよう) heißt Guten Morgen, Arigatō (ありがとう) Danke und Sumimasen (すみません) Entschuldigung. Auf dieser Seite findest du japanische Begrüßungen und nützliche Sätze mit Lesung und Bedeutung, damit du sie richtig aussprichst und im passenden Moment einsetzt.",
      "linkLabel": "Japanische Sätze",
      "sections": [
        {
          "h": "Japanische Begrüßungen nach Tageszeit",
          "p": "Ohayō (おはよう) sagt man am Morgen, unter Freunden reicht diese kurze Form, höflicher ist Ohayō gozaimasu (おはようございます). Tagsüber heißt es Konnichiwa (こんにちは), am Abend Konbanwa (こんばんは), und vor dem Schlafen Oyasumi nasai (おやすみなさい). Zum Abschied passt Sayōnara (さようなら) in förmlichen Situationen, unter Freunden sagt man eher Ja ne (じゃね), also bis später."
        },
        {
          "h": "Sätze, die du jeden Tag brauchst",
          "p": "Arigatō gozaimasu (ありがとうございます) ist die höfliche Form von Danke. Sumimasen (すみません) heißt Entschuldigung und dient auch dazu, jemanden anzusprechen, etwa im Restaurant. Onegaishimasu (お願いします) bedeutet bitte, wenn du um etwas bittest. Daijōbu desu (大丈夫です) heißt ist schon gut oder kein Problem, und Wakarimasen (分かりません) bedeutet ich verstehe nicht. Mit Mō ichido onegaishimasu (もう一度お願いします) bittest du darum, etwas noch einmal zu sagen."
        },
        {
          "h": "Unterwegs: bestellen, fragen, bezahlen",
          "p": "Kore o kudasai (これをください) heißt das hier, bitte, und funktioniert beim Bestellen fast überall. Ikura desu ka (いくらですか) fragt nach dem Preis: Wie viel kostet das? Toire wa doko desu ka (トイレはどこですか) heißt Wo ist die Toilette? Wenn du einen eigenen Satz brauchst, baut ihn der Yumo-Übersetzer für dich und erklärt ihn Wort für Wort, locker, höflich oder förmlich. {free} Übersetzungen pro Woche sind kostenlos."
        }
      ],
      "title": "Japanische Sätze und Begrüßungen",
      "webCta": "Im Web lernen auf app.yumo.lol"
    },
    "japanese-numbers": {
      "app": {
        "body": "Yumo zeigt dir alle paar Stunden ein neues japanisches Wort auf dem Sperrbildschirm, von den Zahlen und ersten N5-Wörtern bis zu allen {total} Wörtern von N5 bis N1, mit Lesung und Bedeutung in sechs Sprachen.",
        "cta": "Yumo für iPhone laden",
        "title": "Zahlen lernen, ohne daran zu denken"
      },
      "description": "Japanische Zahlen von 1 bis 10 mit Lesung und Bedeutung. Lerne auf Japanisch zu zählen und größere Zahlen Schritt für Schritt zu bilden.",
      "eyebrow": "Japanisch Grundlagen",
      "faq": [
        {
          "a": "Shi klingt wie das japanische Wort für Tod und wird deshalb oft vermieden. Im Alltag und beim Zählen sagt man yon. Shi taucht trotzdem in festen Ausdrücken auf, etwa bei Monaten und Uhrzeiten. Dasselbe gilt für nana statt shichi bei der 7 und kyū statt ku bei der 9.",
          "q": "Warum hat die 4 zwei Lesungen, yon und shi?"
        },
        {
          "a": "11 ist jūichi (十 plus 一), 20 ist nijū (zwei mal zehn) und 100 ist hyaku. Das Muster bleibt gleich: erst die Zehner, dann die Einer, also ist 42 yonjūni.",
          "q": "Wie sagt man 11, 20 und 100 auf Japanisch?"
        },
        {
          "a": "Ja. Die Zahlen sind Teil der N5-Stufe, und die {n5} N5-Wörter sind in Yumo kostenlos, auf iPhone und im Web auf app.yumo.lol. Alle {total} Wörter von N5 bis N1 schaltet Yumo Pro als einmaliger Kauf für {price} frei.",
          "q": "Gehören die Zahlen zum kostenlosen Teil von Yumo?"
        }
      ],
      "faqTitle": "Häufige Fragen zu japanischen Zahlen",
      "h1": "Japanische Zahlen von 1 bis 10 und darüber hinaus",
      "intro": "Auf Japanisch zählen ist einfacher, als es aussieht: Die japanischen Zahlen von 1 bis 10 heißen ichi, ni, san, yon, go, roku, nana, hachi, kyū und jū. Wer diese zehn Wörter kennt, kann größere Zahlen nach einem klaren Muster zusammensetzen, zum Beispiel jūichi für 11 und nijū für 20.",
      "linkLabel": "Japanische Zahlen",
      "sections": [
        {
          "h": "Die Zahlen von 1 bis 10 auf Japanisch",
          "p": "1 ist ichi (一, いち), 2 ist ni (二, に), 3 ist san (三, さん), 4 ist yon (四, よん), 5 ist go (五, ご), 6 ist roku (六, ろく), 7 ist nana (七, なな), 8 ist hachi (八, はち), 9 ist kyū (九, きゅう) und 10 ist jū (十, じゅう). Für 4, 7 und 9 gibt es auch die Lesungen shi, shichi und ku, die du in festen Ausdrücken hören wirst. Zum Zählen im Alltag sind yon, nana und kyū die sicherste Wahl."
        },
        {
          "h": "Größere Zahlen zusammensetzen",
          "p": "Ab 11 baust du die Zahlen wie Bausteine zusammen. 11 ist jūichi, also zehn plus eins, 15 ist jūgo und 19 ist jūkū. Die Zehner drehen die Reihenfolge um: 20 ist nijū, zwei mal zehn, 30 ist sanjū und 21 ist nijūichi. 100 heißt hyaku (百, ひゃく). Bei 300, 600 und 800 verändert sich der Klang leicht: sanbyaku, roppyaku und happyaku."
        },
        {
          "h": "Zahlen im Alltag üben",
          "p": "Zahlen begegnen dir überall: Preise, Uhrzeiten, Daten und Telefonnummern. Sie gehören zum N5-Wortschatz, den du in Yumo kostenlos lernst, denn die {n5} N5-Wörter sind gratis. Das Widget zeigt dir alle paar Stunden ein neues Wort auf dem Sperrbildschirm, mit Lesung und Bedeutung in sechs Sprachen, sodass auch die Zahlen ganz nebenbei sitzen."
        }
      ],
      "title": "Japanische Zahlen: auf Japanisch zählen",
      "webCta": "Im Web lernen auf app.yumo.lol"
    },
    "jlpt-vocabulary": {
      "app": {
        "body": "Yumo zeigt dir alle paar Stunden ein neues Wort auf dem Sperrbildschirm, sortiert nach JLPT-Stufe von N5 bis N1, mit Lesung und Bedeutung in sechs Sprachen. Die {n5} N5-Wörter sind kostenlos, der Rest kommt mit Yumo Pro für {price} als einmaligem Kauf.",
        "cta": "Yumo für iPhone laden",
        "title": "JLPT Vokabeln auf deinem Sperrbildschirm"
      },
      "description": "JLPT Vokabeln von N5 bis N1 in der richtigen Reihenfolge lernen: {n5} N5-Wörter kostenlos, alle {total} Wörter mit Yumo Pro als Einmalkauf.",
      "eyebrow": "JLPT Vorbereitung",
      "faq": [
        {
          "a": "Von N5 nach N1, ohne Stufen zu überspringen. N5 gibt dir die Grundlagen, und jede folgende Stufe baut auf dem Wortschatz der vorherigen auf. Wer direkt bei N3 einsteigt, stolpert ständig über Wörter, die als bekannt vorausgesetzt werden.",
          "q": "In welcher Reihenfolge sollte ich die JLPT-Stufen lernen?"
        },
        {
          "a": "Ja, alle {n5} N5-Wörter sind kostenlos, zusammen mit den Hiragana- und Katakana-Tabellen, dem Sperrbildschirm-Widget und {free} Übersetzungen pro Woche. Erst die Stufen darüber gehören zu Yumo Pro.",
          "q": "Ist die N5-Wortliste in Yumo wirklich kostenlos?"
        },
        {
          "a": "Yumo Pro ist ein einmaliger Kauf für {price} und schaltet alle {total} Wörter von N5 bis N1 frei. Yumo gibt es für iPhone und im Web auf app.yumo.lol, eine Android-Version ist in Entwicklung.",
          "q": "Was kostet der gesamte Wortschatz von N5 bis N1?"
        }
      ],
      "faqTitle": "Häufige Fragen zu JLPT Vokabeln",
      "h1": "JLPT Vokabeln von N5 bis N1, Stufe für Stufe",
      "intro": "JLPT Vokabeln lernst du am besten in der Reihenfolge der Stufen: N5 ist der Einstieg, danach folgen N4, N3 und N2, bis N1 die schwierigste Stufe ist. Yumo sortiert {total} Wörter nach genau diesen Stufen, und die {n5} Wörter der N5-Liste sind kostenlos, damit du sofort anfangen kannst.",
      "linkLabel": "JLPT Vokabeln",
      "sections": [
        {
          "h": "Die fünf Stufen von N5 bis N1",
          "p": "Der JLPT hat fünf Stufen. N5 deckt die Grundlagen des Alltags ab, N4 baut darauf auf und macht dich sicherer in einfachen Gesprächen. N3 ist die Mitte, ab der du Alltagssituationen gut verstehst. N2 und N1 gehen in Richtung fließendes, anspruchsvolles Japanisch, wie es in Nachrichten und im Beruf gebraucht wird. Die Reihenfolge ist kein Zufall: Jede Stufe setzt die Wörter der vorherigen voraus."
        },
        {
          "h": "Mit der kostenlosen N5-Liste anfangen",
          "p": "Die N5-Liste ist der richtige Startpunkt, egal ob du die Prüfung planst oder einfach Japanisch lernen willst. In Yumo sind alle {n5} N5-Wörter kostenlos, jedes mit Lesung und Bedeutung in sechs Sprachen, darunter Deutsch. Das Widget legt dir alle paar Stunden ein neues Wort auf den Sperrbildschirm, sodass die Liste sich fast von selbst durcharbeitet, ohne dass du die App öffnen musst."
        },
        {
          "h": "Von N4 bis N1 mit Yumo Pro",
          "p": "Wenn N5 sitzt, geht es mit N4, N3, N2 und N1 weiter. Yumo Pro ist ein einmaliger Kauf für {price} und schaltet alle {total} Wörter von N5 bis N1 frei, kein Abo für den Wortschatz. Dazu kommt der Übersetzer, der deine Sätze Wort für Wort erklärt und in drei Tonlagen zeigt, locker, höflich und förmlich. {free} Übersetzungen pro Woche sind auch ohne Pro kostenlos."
        }
      ],
      "title": "JLPT Vokabeln N5 bis N1 lernen",
      "webCta": "Im Web lernen auf app.yumo.lol"
    }
  },
  "es": {
    "japanese-for-beginners": {
      "app": {
        "body": "Yumo pone una palabra japonesa nueva en tu pantalla de bloqueo cada pocas horas, desde las primeras palabras N5 hasta las {total} palabras de N5 a N1. Incluye las dos tablas kana y un traductor que explica cada frase palabra por palabra.",
        "cta": "Descargar Yumo para iPhone",
        "title": "Aprende japonés casi sin darte cuenta"
      },
      "description": "Japonés para principiantes paso a paso: primero hiragana y katakana, luego {n5} palabras N5 gratis y tus primeras frases con Yumo en iPhone y web.",
      "eyebrow": "Aprender japonés",
      "faq": [
        {
          "a": "Por los kana. Aprender a leer hiragana y katakana lleva poco tiempo y hace que cada palabra nueva sea más fácil, porque ves su escritura y su pronunciación reales. Después viene el vocabulario N5, y solo entonces las frases completas.",
          "q": "¿Por dónde empiezo si soy principiante: kana o palabras?"
        },
        {
          "a": "Sí. Las {n5} palabras N5, las tablas de hiragana y katakana, el widget de la pantalla de bloqueo y {free} traducciones a la semana son gratis. Yumo Pro es una compra única de {price} que desbloquea las {total} palabras de N5 a N1 cuando quieras seguir avanzando.",
          "q": "¿Yumo es gratis para principiantes?"
        },
        {
          "a": "Yumo está disponible para iPhone y en versión web en app.yumo.lol. La versión para Android está en desarrollo.",
          "q": "¿En qué dispositivos puedo aprender con Yumo?"
        }
      ],
      "faqTitle": "Preguntas frecuentes para empezar con el japonés",
      "h1": "Japonés para principiantes: lo básico en el orden correcto",
      "intro": "El japonés para principiantes se aprende mejor en un orden claro: primero leer hiragana y katakana, después aprender las primeras palabras N5 y luego formar frases sencillas. Es el camino del japonés básico que sigue Yumo, con {n5} palabras N5 gratis y una palabra nueva en tu pantalla de bloqueo cada pocas horas.",
      "linkLabel": "Japonés para principiantes",
      "sections": [
        {
          "h": "Paso 1: aprender a leer hiragana y katakana",
          "p": "Los dos silabarios kana son la base de todo. El hiragana se usa para las palabras japonesas y la gramática, y el katakana para préstamos y nombres de otros idiomas. Cuando sabes leer los dos, dejas de depender del romaji y reconoces cada palabra nueva en su escritura real. Yumo incluye las dos tablas en la app para consultarlas y practicarlas cuando quieras."
        },
        {
          "h": "Paso 2: construir el vocabulario N5",
          "p": "Después de los kana vienen las primeras palabras. El nivel N5 es la entrada a la escala del JLPT y cubre el día a día: números, horas, comida, familia y los verbos más frecuentes. En Yumo, las {n5} palabras de la lista N5 son gratis, con lectura y significado en seis idiomas, incluido el español. El widget pone una palabra nueva en tu pantalla de bloqueo cada pocas horas, así aprendes sin abrir la app."
        },
        {
          "h": "Paso 3: formar y entender tus primeras frases",
          "p": "Con los kana y las primeras palabras ya puedes empezar a construir frases y a desmontarlas. El traductor de Yumo convierte tu frase en japonés natural y la explica palabra por palabra, en tres tonos: informal, educado y formal. Tienes {free} traducciones a la semana gratis, suficientes para practicar una frase tuya cada día y ver cómo funciona el japonés de verdad."
        }
      ],
      "title": "Japonés para principiantes: japonés básico",
      "webCta": "Aprender en la web en app.yumo.lol"
    },
    "japanese-phrases": {
      "app": {
        "body": "Yumo pone una palabra japonesa nueva en tu pantalla de bloqueo cada pocas horas y explica tus frases palabra por palabra, en tres tonos. Las {n5} palabras N5 son gratis y las {total} palabras de N5 a N1 llegan con Yumo Pro, en una compra única de {price}.",
        "cta": "Descargar Yumo para iPhone",
        "title": "De tu primera frase al vocabulario de verdad"
      },
      "description": "Frases en japonés y saludos en japonés para el día a día, con lectura y significado, de ohayō a arigatō, y un traductor con tres tonos en Yumo.",
      "eyebrow": "Hablar japonés",
      "faq": [
        {
          "a": "Ohayō es la forma informal para amigos y familia. Ohayō gozaimasu es más educada y encaja con compañeros de trabajo, en un hotel o con desconocidos. En japonés, la relación con la otra persona decide la forma, así que conviene conocer las dos.",
          "q": "¿Cuál es la diferencia entre ohayō y ohayō gozaimasu?"
        },
        {
          "a": "Arigatō (ありがとう) basta entre amigos. La forma educada es arigatō gozaimasu (ありがとうございます), y para algo que ya pasó se dice arigatō gozaimashita (ありがとうございました).",
          "q": "¿Cómo se dice gracias en japonés?"
        },
        {
          "a": "Sí. El traductor de Yumo convierte tu frase en japonés natural, la explica palabra por palabra y la muestra en tres tonos: informal, educado y formal. Tienes {free} traducciones a la semana gratis, en iPhone y en la web en app.yumo.lol.",
          "q": "¿Puede Yumo crear mis propias frases en japonés?"
        }
      ],
      "faqTitle": "Preguntas frecuentes sobre frases en japonés",
      "h1": "Frases en japonés y saludos para el día a día",
      "intro": "Las frases en japonés más útiles para el día a día son cortas y se pueden usar desde el primer día: ohayō (おはよう) es buenos días, arigatō (ありがとう) es gracias y sumimasen (すみません) es perdón. Aquí tienes saludos en japonés y frases prácticas con su lectura y su significado para decirlas bien.",
      "linkLabel": "Frases en japonés",
      "sections": [
        {
          "h": "Saludos en japonés según la hora del día",
          "p": "Ohayō (おはよう) se dice por la mañana y entre amigos basta esa forma corta; la forma educada es ohayō gozaimasu (おはようございます). Durante el día se dice konnichiwa (こんにちは), por la tarde y noche konbanwa (こんばんは), y antes de dormir oyasumi nasai (おやすみなさい). Para despedirte, sayōnara (さようなら) encaja en situaciones formales, mientras que entre amigos se dice más ja ne (じゃね), algo así como hasta luego."
        },
        {
          "h": "Frases que usarás cada día",
          "p": "Arigatō gozaimasu (ありがとうございます) es la forma educada de dar las gracias. Sumimasen (すみません) significa perdón y también sirve para llamar la atención de alguien, por ejemplo en un restaurante. Onegaishimasu (お願いします) es por favor cuando pides algo. Daijōbu desu (大丈夫です) quiere decir no pasa nada o está bien, y wakarimasen (分かりません) significa no entiendo. Con mō ichido onegaishimasu (もう一度お願いします) pides que te lo repitan una vez más."
        },
        {
          "h": "De viaje: pedir, preguntar y pagar",
          "p": "Kore o kudasai (これをください) significa esto, por favor, y funciona para pedir en casi cualquier sitio. Ikura desu ka (いくらですか) pregunta el precio: ¿cuánto cuesta? Toire wa doko desu ka (トイレはどこですか) es ¿dónde está el baño? Si necesitas una frase tuya, el traductor de Yumo la construye y la explica palabra por palabra, en tono informal, educado o formal. Tienes {free} traducciones a la semana gratis."
        }
      ],
      "title": "Frases en japonés y saludos útiles",
      "webCta": "Aprender en la web en app.yumo.lol"
    },
    "japanese-numbers": {
      "app": {
        "body": "Yumo te muestra una palabra japonesa nueva en la pantalla de bloqueo cada pocas horas, desde los números y las primeras palabras N5 hasta las {total} palabras de N5 a N1, con lectura y significado en seis idiomas.",
        "cta": "Descargar Yumo para iPhone",
        "title": "Aprende los números sin pensar en ello"
      },
      "description": "Números en japonés del 1 al 10 con lectura y significado. Aprende a contar en japonés y a formar números más grandes paso a paso con Yumo.",
      "eyebrow": "Japonés básico",
      "faq": [
        {
          "a": "Shi suena como la palabra japonesa para muerte y por eso se suele evitar. En el día a día y al contar se dice yon. Aun así, shi aparece en expresiones fijas, como en meses y horas. Pasa lo mismo con nana en lugar de shichi para el 7 y kyū en lugar de ku para el 9.",
          "q": "¿Por qué el 4 tiene dos lecturas, yon y shi?"
        },
        {
          "a": "El 11 es jūichi (diez más uno), el 20 es nijū (dos veces diez) y el 100 es hyaku. El patrón se mantiene: primero las decenas y luego las unidades, así que el 42 es yonjūni.",
          "q": "¿Cómo se dicen el 11, el 20 y el 100 en japonés?"
        },
        {
          "a": "Sí. Los números pertenecen al nivel N5, y las {n5} palabras N5 son gratis en Yumo, en iPhone y en la web en app.yumo.lol. Las {total} palabras de N5 a N1 se desbloquean con Yumo Pro, en una compra única de {price}.",
          "q": "¿Los números forman parte de la versión gratis de Yumo?"
        }
      ],
      "faqTitle": "Preguntas frecuentes sobre los números en japonés",
      "h1": "Números en japonés del 1 al 10 y más allá",
      "intro": "Contar en japonés es más fácil de lo que parece: los números en japonés del 1 al 10 son ichi, ni, san, yon, go, roku, nana, hachi, kyū y jū. Con esas diez palabras puedes formar números más grandes siguiendo un patrón claro, como jūichi para el 11 y nijū para el 20.",
      "linkLabel": "Números en japonés",
      "sections": [
        {
          "h": "Los números del 1 al 10 en japonés",
          "p": "El 1 es ichi (一, いち), el 2 es ni (二, に), el 3 es san (三, さん), el 4 es yon (四, よん), el 5 es go (五, ご), el 6 es roku (六, ろく), el 7 es nana (七, なな), el 8 es hachi (八, はち), el 9 es kyū (九, きゅう) y el 10 es jū (十, じゅう). Para el 4, el 7 y el 9 también existen las lecturas shi, shichi y ku, que oirás en expresiones fijas. Para contar en el día a día, yon, nana y kyū son la opción más segura."
        },
        {
          "h": "Formar números más grandes",
          "p": "A partir del 11, los números se arman como piezas. El 11 es jūichi, diez más uno, el 15 es jūgo y el 19 es jūkū. Las decenas invierten el orden: el 20 es nijū, dos veces diez, el 30 es sanjū y el 21 es nijūichi. El 100 se dice hyaku (百, ひゃく). En el 300, el 600 y el 800 el sonido cambia un poco: sanbyaku, roppyaku y happyaku."
        },
        {
          "h": "Practicar los números en el día a día",
          "p": "Los números aparecen en todas partes: precios, horas, fechas y números de teléfono. Forman parte del vocabulario N5, que en Yumo aprendes gratis, porque las {n5} palabras N5 no cuestan nada. El widget te muestra una palabra nueva en la pantalla de bloqueo cada pocas horas, con lectura y significado en seis idiomas, así los números se te quedan casi sin esfuerzo."
        }
      ],
      "title": "Números en japonés: contar en japonés",
      "webCta": "Aprender en la web en app.yumo.lol"
    },
    "jlpt-vocabulary": {
      "app": {
        "body": "Yumo te muestra una palabra nueva en la pantalla de bloqueo cada pocas horas, ordenada por nivel JLPT de N5 a N1, con lectura y significado en seis idiomas. Las {n5} palabras N5 son gratis y el resto llega con Yumo Pro, en una compra única de {price}.",
        "cta": "Descargar Yumo para iPhone",
        "title": "Vocabulario JLPT en tu pantalla de bloqueo"
      },
      "description": "Vocabulario JLPT de N5 a N1 en el orden correcto: {n5} palabras N5 gratis y las {total} palabras con Yumo Pro en una compra única.",
      "eyebrow": "Preparación JLPT",
      "faq": [
        {
          "a": "De N5 a N1, sin saltarte niveles. N5 te da la base y cada nivel siguiente se apoya en el vocabulario del anterior. Si empiezas directamente en N3, tropezarás todo el rato con palabras que se dan por sabidas.",
          "q": "¿En qué orden debería aprender los niveles del JLPT?"
        },
        {
          "a": "Sí, las {n5} palabras N5 son gratis, junto con las tablas de hiragana y katakana, el widget de la pantalla de bloqueo y {free} traducciones a la semana. Solo los niveles superiores forman parte de Yumo Pro.",
          "q": "¿La lista de palabras N5 de Yumo es gratis de verdad?"
        },
        {
          "a": "Yumo Pro es una compra única de {price} que desbloquea las {total} palabras de N5 a N1. Yumo está disponible para iPhone y en la web en app.yumo.lol, y la versión para Android está en desarrollo.",
          "q": "¿Cuánto cuesta todo el vocabulario de N5 a N1?"
        }
      ],
      "faqTitle": "Preguntas frecuentes sobre el vocabulario JLPT",
      "h1": "Vocabulario JLPT de N5 a N1, nivel a nivel",
      "intro": "El vocabulario JLPT se aprende mejor siguiendo el orden de los niveles: N5 es el inicio, después vienen N4, N3 y N2, y N1 es el nivel más difícil. Yumo ordena {total} palabras por esos niveles, y las {n5} palabras de la lista N5 son gratis para que empieces hoy mismo.",
      "linkLabel": "Vocabulario JLPT",
      "sections": [
        {
          "h": "Los cinco niveles de N5 a N1",
          "p": "El JLPT tiene cinco niveles. N5 cubre lo básico del día a día y N4 construye sobre eso para que te defiendas en conversaciones sencillas. N3 es el punto medio, a partir del cual entiendes bien las situaciones cotidianas. N2 y N1 apuntan a un japonés fluido y exigente, como el de las noticias y el trabajo. El orden no es casual: cada nivel da por sabidas las palabras del anterior."
        },
        {
          "h": "Empieza con la lista N5 gratuita",
          "p": "La lista N5 es el punto de partida correcto, tanto si preparas el examen como si solo quieres aprender japonés. En Yumo, las {n5} palabras N5 son gratis, cada una con lectura y significado en seis idiomas, incluido el español. El widget pone una palabra nueva en tu pantalla de bloqueo cada pocas horas, así la lista se va trabajando casi sola, sin abrir la app."
        },
        {
          "h": "De N4 a N1 con Yumo Pro",
          "p": "Cuando el N5 ya lo tienes, sigues con N4, N3, N2 y N1. Yumo Pro es una compra única de {price} que desbloquea las {total} palabras de N5 a N1, sin suscripción para el vocabulario. Además tienes el traductor, que explica tus frases palabra por palabra y las muestra en tres tonos: informal, educado y formal. Sin Pro ya tienes {free} traducciones a la semana gratis."
        }
      ],
      "title": "Vocabulario JLPT de N5 a N1",
      "webCta": "Aprender en la web en app.yumo.lol"
    }
  },
  "ko": {
    "japanese-for-beginners": {
      "app": {
        "body": "아이폰 잠금화면 위젯이 몇 시간마다 새 단어를 보여 주어, 앱을 열지 않아도 자연스럽게 복습할 수 있습니다. 아이폰과 웹 app.yumo.lol에서 사용할 수 있으며, 안드로이드 버전은 개발 중입니다.",
        "cta": "아이폰에서 Yumo 시작하기",
        "title": "Yumo로 매일 조금씩 일본어 기초 쌓기"
      },
      "description": "일본어 초보라면 히라가나와 가타카나를 먼저 익히고, 자주 쓰는 JLPT N5 단어와 짧은 회화 표현으로 차근차근 넘어가세요. Yumo에서는 N5 단어 {n5}개를 무료로 배우고 잠금화면 위젯으로 복습할 수 있습니다.",
      "eyebrow": "일본어 기초",
      "faq": [
        {
          "a": "히라가나와 가타카나를 먼저 익히고, 그다음 N5 단어와 짧은 인사 문장으로 넘어가는 순서를 추천합니다. 가나를 읽을 수 있어야 단어와 문장을 제대로 복습할 수 있습니다.",
          "q": "일본어를 전혀 모르는데 무엇부터 배워야 하나요?"
        },
        {
          "a": "처음에는 가나와 기본 단어에 집중해도 충분합니다. 자주 보는 단어부터 한자를 함께 익히면 부담이 줄고, N5 단계에서 자연스럽게 한자에 익숙해질 수 있습니다.",
          "q": "한자를 처음부터 외워야 하나요?"
        },
        {
          "a": "네. N5 단어 {n5}개는 무료로 배울 수 있고, AI 번역도 주 {free}회까지 무료로 쓸 수 있습니다. Pro는 {price} 일회성 구매입니다.",
          "q": "Yumo는 무료로 시작할 수 있나요?"
        }
      ],
      "faqTitle": "일본어 초보 자주 묻는 질문",
      "h1": "일본어 초보, 어디서부터 시작할까요?",
      "intro": "일본어 초보에게 가장 좋은 순서는 히라가나와 가타카나를 먼저 읽을 수 있게 익히고, 그다음 JLPT N5 핵심 단어 {n5}개를 배우며, 마지막으로 인사와 자기소개 같은 짧은 문장을 말해 보는 것입니다. 처음부터 문법을 완벽하게 외우려 하기보다 매일 조금씩 소리 내어 읽고 복습하면 기초가 빠르게 잡힙니다.",
      "linkLabel": "일본어 초보 가이드",
      "sections": [
        {
          "h": "1단계: 히라가나와 가타카나부터",
          "p": "일본어 기초의 출발점은 가나입니다. 히라가나는 일본어 고유 단어와 문법 요소에, 가타카나는 외래어와 외국 이름에 주로 쓰입니다. 두 문자 체계를 읽을 수 있게 되면 발음을 한글로 외우는 습관을 버리고 일본어 소리를 그대로 익힐 수 있어 이후 단어 학습이 훨씬 쉬워집니다."
        },
        {
          "h": "2단계: JLPT N5 단어부터 차근차근",
          "p": "가나를 읽을 수 있으면 일상에서 가장 자주 나오는 N5 단어로 넘어가세요. Yumo에서는 N5 단어 {n5}개를 무료로 배울 수 있고, 전체로는 N5부터 N1까지 {total}개 이상의 단어가 준비되어 있습니다. 단어 뜻은 6개 언어로 제공되므로 한국어로 바로 확인할 수 있습니다."
        },
        {
          "h": "3단계: 짧은 문장으로 말해 보기",
          "p": "단어를 어느 정도 알면 인사, 감사, 자기소개처럼 바로 쓸 수 있는 짧은 문장을 연습하세요. Yumo의 AI 번역기는 문장을 단어 단위로 풀어 주고 세 가지 말투로 보여 주어, 왜 그런 표현이 되는지 이해하면서 일본어 회화 표현을 익힐 수 있습니다."
        }
      ],
      "title": "일본어 초보 기초 가이드: 가나부터 N5 단어까지",
      "webCta": "웹에서 바로 시작하기"
    },
    "japanese-phrases": {
      "app": {
        "body": "Yumo에서는 N5 단어 {n5}개를 무료로 배우고, AI 번역기로 원하는 문장을 세 가지 말투로 확인할 수 있습니다. 아이폰과 웹 app.yumo.lol에서 사용할 수 있으며, 안드로이드 버전은 개발 중입니다.",
        "cta": "아이폰에서 Yumo 시작하기",
        "title": "표현을 외우고, 내 문장도 만들어 보기"
      },
      "description": "일본어 인사말부터 감사, 사과, 여행에서 바로 쓰는 회화 표현까지 읽는 법과 뜻을 함께 정리했습니다. 오하요, 아리가토 같은 기본 표현을 익히고 Yumo AI 번역기로 내 문장도 세 가지 말투로 바꿔 보세요. 매일 조금씩 소리 내어 연습해 보세요.",
      "eyebrow": "일본어 회화 표현",
      "faq": [
        {
          "a": "낮에는 こんにちは(곤니치와), 아침에는 おはようございます(오하요 고자이마스), 저녁에는 こんばんは(곤방와)라고 합니다. 상대와 시간대에 맞춰 골라 쓰세요.",
          "q": "일본어로 안녕하세요는 뭐라고 하나요?"
        },
        {
          "a": "감사합니다는 ありがとうございます(아리가토 고자이마스), 죄송합니다는 すみません(스미마셍)입니다. 스미마셍은 실례합니다라는 뜻으로 말을 걸 때도 자주 쓰입니다.",
          "q": "감사합니다와 죄송합니다는 어떻게 말하나요?"
        },
        {
          "a": "Yumo의 AI 번역기는 문장을 단어 단위로 풀어 설명하고 세 가지 말투로 보여 줍니다. 주 {free}회까지 무료로 사용할 수 있습니다.",
          "q": "내 문장을 일본어로 바꾸고 싶으면 어떻게 하나요?"
        }
      ],
      "faqTitle": "일본어 회화 표현 자주 묻는 질문",
      "h1": "바로 쓰는 일본어 인사말과 회화 표현",
      "intro": "일본어 인사말은 상황에 따라 달라집니다. 아침에는 おはようございます(오하요 고자이마스, 좋은 아침입니다), 낮에는 こんにちは(곤니치와, 안녕하세요), 저녁에는 こんばんは(곤방와, 좋은 저녁입니다)라고 합니다. 여기에 감사와 사과, 여행 표현 몇 가지를 더하면 일본에서 대부분의 기본 대화를 무리 없이 시작할 수 있습니다. 발음은 천천히 또렷하게 연습하면 상대가 훨씬 쉽게 이해합니다.",
      "linkLabel": "일본어 회화 표현 모음",
      "sections": [
        {
          "h": "기본 인사말: 시간대와 상황에 맞게",
          "p": "おはようございます(오하요 고자이마스)는 좋은 아침입니다, こんにちは(곤니치와)는 안녕하세요, こんばんは(곤방와)는 좋은 저녁입니다라는 뜻입니다. 헤어질 때는 さようなら(사요나라, 안녕히 가세요), 다시 만날 때는 またね(마타네, 또 봐)처럼 가벼운 표현도 자주 씁니다. 처음 만난 사람에게는 はじめまして(하지메마시테, 처음 뵙겠습니다)라고 인사하세요."
        },
        {
          "h": "예의 표현: 감사, 사과, 부탁",
          "p": "ありがとうございます(아리가토 고자이마스)는 감사합니다, すみません(스미마셍)은 죄송합니다 또는 실례합니다라는 뜻으로 말을 걸 때도 씁니다. 부탁할 때는 お願いします(오네가이시마스, 부탁드립니다), 괜찮다고 답할 때는 大丈夫です(다이조부데스, 괜찮습니다)가 유용합니다. 식사 전에는 いただきます(이다다키마스, 잘 먹겠습니다)라고 합니다."
        },
        {
          "h": "여행에서 바로 쓰는 표현",
          "p": "이것은 얼마예요?는 これはいくらですか(고레와 이쿠라데스카), 화장실은 어디예요?는 トイレはどこですか(토이레와 도코데스카)라고 묻습니다. 계산할 때는 お会計をお願いします(오카이케오 오네가이시마스, 계산 부탁드립니다), 길을 물을 때는 すみません、駅はどこですか(스미마셍, 에키와 도코데스카, 실례합니다 역은 어디예요?)처럼 말하면 됩니다."
        }
      ],
      "title": "일본어 회화 표현과 인사말 모음: 여행 필수 문장",
      "webCta": "웹에서 바로 시작하기"
    },
    "japanese-numbers": {
      "app": {
        "body": "아이폰 잠금화면 위젯이 몇 시간마다 새 단어를 보여 주어 숫자 표현과 기본 단어를 자연스럽게 반복할 수 있습니다. 아이폰과 웹 app.yumo.lol에서 사용할 수 있으며, 안드로이드 버전은 개발 중입니다.",
        "cta": "아이폰에서 Yumo 시작하기",
        "title": "숫자도 단어도 매일 조금씩 복습하기"
      },
      "description": "일본어 숫자 1부터 10까지 한자와 가나, 읽는 법을 한눈에 정리했습니다. 이치, 니, 산부터 시작해 십 단위와 백 단위가 어떻게 조합되는지 원리를 익히면 가격, 시간, 날짜를 일본어로 말하기 쉬워집니다. 매일 반복하면 금방 익숙해집니다.",
      "eyebrow": "일본어 숫자",
      "faq": [
        {
          "a": "이치, 니, 산, 욘, 고, 로쿠, 나나, 하치, 큐, 주 순서입니다. 가나로는 いち、に、さん、よん、ご、ろく、なな、はち、きゅう、じゅう라고 씁니다.",
          "q": "일본어로 1부터 10까지 어떻게 세나요?"
        },
        {
          "a": "4는 욘과 시, 7은 나나와 시치, 9는 큐와 쿠로 읽을 수 있습니다. 단어나 상황에 따라 선호되는 읽기가 다르며, 단순히 셀 때는 욘, 나나, 큐가 흔합니다.",
          "q": "4와 7, 9는 왜 읽는 법이 두 가지인가요?"
        },
        {
          "a": "날짜, 시간, 가격 표현과 함께 자주 쓰는 N5 단어를 배우면 실전에서 바로 활용할 수 있습니다. Yumo에서는 N5 단어 {n5}개를 무료로 제공합니다.",
          "q": "숫자 다음에는 무엇을 배우면 좋나요?"
        }
      ],
      "faqTitle": "일본어 숫자 자주 묻는 질문",
      "h1": "일본어 숫자, 1부터 10까지 세는 법",
      "intro": "일본어 숫자는 1부터 10까지의 기본 읽기를 외우면 대부분 해결됩니다. 1은 いち(이치), 2는 に(니), 3은 さん(산), 4는 よん(욘), 5는 ご(고), 6은 ろく(로쿠), 7은 なな(나나), 8은 はち(하치), 9는 きゅう(큐), 10은 じゅう(주)입니다. 이후 숫자는 이 기본 단위를 조합해 만듭니다. 가격과 시간을 말할 때 특히 자주 쓰이므로 소리 내어 반복해 익혀 두세요.",
      "linkLabel": "일본어 숫자 세기",
      "sections": [
        {
          "h": "1부터 10까지: 한자와 읽기",
          "p": "一 いち(이치, 1), 二 に(니, 2), 三 さん(산, 3), 四 よん(욘, 4), 五 ご(고, 5), 六 ろく(로쿠, 6), 七 なな(나나, 7), 八 はち(하치, 8), 九 きゅう(큐, 9), 十 じゅう(주, 10)입니다. 4는 し(시), 7은 しち(시치), 9는 く(쿠)라고 읽기도 하지만, 숫자 세기에서는 욘, 나나, 큐가 더 자주 쓰입니다."
        },
        {
          "h": "조합 원리: 11부터 99까지",
          "p": "11은 十一 じゅういち(주이치)처럼 10에 1을 붙입니다. 20은 二十 にじゅう(니주)처럼 2와 10을 곱하는 방식입니다. 25는 二十五 にじゅうご(니주고)로, 십의 자리와 일의 자리를 차례로 읽으면 됩니다. 이 원리만 알면 99까지는 어렵지 않게 말할 수 있습니다."
        },
        {
          "h": "백, 천, 만 단위와 실전 활용",
          "p": "100은 百 ひゃく(햐쿠), 1000은 千 せん(센), 10000은 一万 いちまん(이치만)입니다. 일본어는 만 단위로 끊어 읽는 경우가 많아 가격을 들을 때 주의가 필요합니다. Yumo에서 N5 단어 {n5}개를 무료로 배우며 숫자와 함께 쓰는 기본 단어도 익혀 보세요."
        }
      ],
      "title": "일본어 숫자 세기: 1부터 10까지 읽는 법",
      "webCta": "웹에서 바로 시작하기"
    },
    "jlpt-vocabulary": {
      "app": {
        "body": "아이폰과 웹 app.yumo.lol에서 N5 단어 {n5}개를 무료로 시작하고, 잠금화면 위젯으로 몇 시간마다 새 단어를 복습하세요. 안드로이드 버전은 개발 중입니다.",
        "cta": "아이폰에서 Yumo 시작하기",
        "title": "N5 무료 단어부터 JLPT 단어 쌓기"
      },
      "description": "JLPT 단어는 N5부터 N1까지 단계별로 쌓는 것이 핵심입니다. 무료 N5 단어 {n5}개부터 시작해 전체 {total}개 이상의 단어로 넓혀 가는 순서와, 위젯 복습으로 잊지 않게 외우는 방법을 정리했습니다. 지금 바로 무료로 시작해 보세요.",
      "eyebrow": "JLPT 단어",
      "faq": [
        {
          "a": "Yumo에서 무료로 제공하는 N5 단어 {n5}개부터 시작하세요. 일상 기본 단어를 먼저 익히면 N4 이후 학습이 훨씬 수월해집니다.",
          "q": "JLPT N5 단어는 몇 개부터 시작하면 좋나요?"
        },
        {
          "a": "Yumo에는 N5부터 N1까지 {total}개 이상의 단어가 준비되어 있습니다. 레벨 순서대로 차근차근 넓혀 가는 방식을 추천합니다.",
          "q": "N5부터 N1까지 단어는 총 몇 개인가요?"
        },
        {
          "a": "Pro는 {price} 일회성 구매입니다. 무료로는 N5 단어 {n5}개와 주 {free}회 AI 번역을 사용할 수 있으니, 먼저 무료로 시작해 보고 결정해도 됩니다.",
          "q": "Pro로 업그레이드하면 무엇이 달라지나요?"
        }
      ],
      "faqTitle": "JLPT 단어 자주 묻는 질문",
      "h1": "JLPT 단어, N5부터 N1까지 어떻게 외울까요?",
      "intro": "JLPT 단어는 쉬운 N5부터 가장 어려운 N1까지 단계가 나뉘어 있습니다. 처음에는 일상에서 자주 쓰는 JLPT N5 단어 {n5}개를 먼저 익히고, 익숙해지면 N4, N3, N2, N1 순서로 넓혀 가세요. Yumo에는 N5부터 N1까지 {total}개 이상의 단어가 있으며, 뜻은 6개 언어로 확인할 수 있습니다.",
      "linkLabel": "JLPT 단어 공부법",
      "sections": [
        {
          "h": "레벨별 특징: N5부터 N1까지",
          "p": "N5는 인사, 숫자, 가족, 음식처럼 생활 기본 단어 중심입니다. N4와 N3로 갈수록 일상 회화와 글에서 쓰는 표현이 늘고, N2와 N1에서는 뉴스, 업무, 학술 맥락의 단어가 많아집니다. 자기 레벨보다 한 단계 위 단어까지 조금씩 섞으면 실력이 꾸준히 오릅니다."
        },
        {
          "h": "학습 순서: 무료 N5 목록부터",
          "p": "먼저 무료로 제공되는 N5 단어 목록 {n5}개를 끝까지 한 번 돌려 보세요. 그다음 헷갈리는 단어만 골라 반복하고, 문장 속에서 어떻게 쓰이는지 확인하면 암기가 오래갑니다. 기초가 잡힌 뒤에는 N4 단어로 넘어가 같은 방식으로 쌓아 가면 됩니다."
        },
        {
          "h": "잊지 않게 복습하는 방법",
          "p": "단어는 한 번 외우는 것보다 짧게 자주 보는 편이 효과적입니다. Yumo의 아이폰 잠금화면 위젯은 몇 시간마다 새 단어를 보여 주어 하루 중 자연스럽게 복습하게 도와줍니다. AI 번역기로 예문을 단어 단위로 풀어 보면 단어의 실제 쓰임도 함께 익힐 수 있습니다."
        }
      ],
      "title": "JLPT 단어 공부법: N5부터 N1까지 순서 정리",
      "webCta": "웹에서 바로 시작하기"
    }
  },
  "vi": {
    "japanese-for-beginners": {
      "app": {
        "body": "Widget màn hình khóa iPhone hiển thị từ mới sau mỗi vài giờ, giúp bạn ôn lại tự nhiên mà không cần mở ứng dụng. Yumo có trên iPhone và web app.yumo.lol, bản Android đang được phát triển.",
        "cta": "Bắt đầu với Yumo trên iPhone",
        "title": "Xây nền tiếng Nhật mỗi ngày cùng Yumo"
      },
      "description": "Học tiếng Nhật cơ bản đúng thứ tự: hiragana, katakana, rồi từ vựng JLPT N5 và câu ngắn. Yumo cho học miễn phí {n5} từ N5 và ôn trên màn hình khóa iPhone.",
      "eyebrow": "Tiếng Nhật cơ bản",
      "faq": [
        {
          "a": "Hãy học hiragana và katakana trước, rồi đến từ vựng N5 và các câu chào hỏi ngắn. Đọc được kana là điều kiện để ôn từ và câu cho đúng.",
          "q": "Chưa biết gì về tiếng Nhật thì nên học gì trước?"
        },
        {
          "a": "Chưa cần. Giai đoạn đầu chỉ cần tập trung vào kana và từ cơ bản. Kanji sẽ quen dần khi bạn gặp lại những từ thường dùng ở trình độ N5.",
          "q": "Có cần học kanji ngay từ đầu không?"
        },
        {
          "a": "Có. Bạn học miễn phí {n5} từ N5 và dùng dịch AI {free} lượt mỗi tuần. Bản Pro là mua một lần với giá {price}.",
          "q": "Yumo có dùng miễn phí được không?"
        }
      ],
      "faqTitle": "Câu hỏi thường gặp khi mới học tiếng Nhật",
      "h1": "Tiếng Nhật cho người mới bắt đầu: học từ đâu?",
      "intro": "Với người mới bắt đầu, thứ tự hiệu quả nhất là học đọc hiragana và katakana trước, sau đó học {n5} từ vựng JLPT N5, rồi tập nói câu ngắn như chào hỏi và giới thiệu bản thân. Học ít nhưng đều mỗi ngày sẽ chắc nền tảng hơn cố thuộc lòng ngữ pháp ngay từ đầu.",
      "linkLabel": "Tiếng Nhật cho người mới bắt đầu",
      "sections": [
        {
          "h": "Bước 1: Học hiragana và katakana",
          "p": "Nền tảng tiếng Nhật cơ bản bắt đầu từ kana. Hiragana dùng cho từ gốc Nhật và các yếu tố ngữ pháp, còn katakana dùng cho từ vay mượn và tên nước ngoài. Khi đọc được cả hai bảng chữ, bạn sẽ phát âm đúng hơn và học từ vựng dễ dàng hơn nhiều so với việc ghi phiên âm tiếng Việt."
        },
        {
          "h": "Bước 2: Học từ vựng N5 thường gặp nhất",
          "p": "Đọc được kana rồi, hãy chuyển sang các từ N5 xuất hiện hằng ngày. Yumo cho bạn học miễn phí {n5} từ N5, trong tổng số hơn {total} từ từ N5 đến N1. Nghĩa của từ có sẵn bằng 6 ngôn ngữ, nên bạn có thể tra và ghi nhớ nhanh hơn."
        },
        {
          "h": "Bước 3: Tập nói bằng câu ngắn",
          "p": "Khi đã có vốn từ cơ bản, hãy luyện những câu dùng ngay được như chào hỏi, cảm ơn và giới thiệu bản thân. Trình dịch AI của Yumo tách câu theo từng từ và đưa ra ba sắc thái nói khác nhau, giúp bạn hiểu vì sao câu được nói như vậy."
        }
      ],
      "title": "Tiếng Nhật cho người mới bắt đầu: từ kana đến N5",
      "webCta": "Học ngay trên web"
    },
    "japanese-phrases": {
      "app": {
        "body": "Với Yumo, bạn học miễn phí {n5} từ N5 và dùng dịch AI để xem câu của mình ở ba sắc thái nói khác nhau. Ứng dụng có trên iPhone và web app.yumo.lol, bản Android đang được phát triển.",
        "cta": "Bắt đầu với Yumo trên iPhone",
        "title": "Học mẫu câu và tự tạo câu của bạn"
      },
      "description": "Mẫu câu tiếng Nhật hằng ngày: chào hỏi, cảm ơn, xin lỗi và câu du lịch, kèm cách đọc và nghĩa. Dùng dịch AI của Yumo để tạo câu của riêng bạn.",
      "eyebrow": "Mẫu câu tiếng Nhật",
      "faq": [
        {
          "a": "Ban ngày nói こんにちは (konnichiwa), buổi sáng nói おはようございます (ohayō gozaimasu), buổi tối nói こんばんは (konbanwa). Chọn câu theo thời điểm và người đối diện.",
          "q": "Xin chào trong tiếng Nhật nói thế nào?"
        },
        {
          "a": "Cảm ơn là ありがとうございます (arigatō gozaimasu), xin lỗi là すみません (sumimasen). Sumimasen cũng dùng như câu xin phép khi muốn hỏi ai đó điều gì.",
          "q": "Cảm ơn và xin lỗi nói thế nào?"
        },
        {
          "a": "Trình dịch AI của Yumo tách câu theo từng từ và đưa ra ba sắc thái nói. Bạn dùng miễn phí {free} lượt mỗi tuần.",
          "q": "Muốn dịch câu của mình sang tiếng Nhật thì sao?"
        }
      ],
      "faqTitle": "Câu hỏi thường gặp về mẫu câu tiếng Nhật",
      "h1": "Chào hỏi tiếng Nhật và mẫu câu dùng ngay",
      "intro": "Chào hỏi tiếng Nhật thay đổi theo thời điểm trong ngày. Buổi sáng nói おはようございます (ohayō gozaimasu, chào buổi sáng), ban ngày nói こんにちは (konnichiwa, xin chào), buổi tối nói こんばんは (konbanwa, chào buổi tối). Thêm vài câu cảm ơn, xin lỗi và câu du lịch cơ bản là bạn đã xử lý được hầu hết tình huống thường gặp.",
      "linkLabel": "Mẫu câu tiếng Nhật",
      "sections": [
        {
          "h": "Chào hỏi cơ bản theo thời điểm",
          "p": "おはようございます (ohayō gozaimasu) là chào buổi sáng, こんにちは (konnichiwa) là xin chào dùng ban ngày, こんばんは (konbanwa) là chào buổi tối. Khi chia tay nói さようなら (sayōnara, tạm biệt), thân mật hơn thì またね (mata ne, hẹn gặp lại). Lần đầu gặp ai đó, hãy nói はじめまして (hajimemashite, rất vui được gặp bạn)."
        },
        {
          "h": "Câu lịch sự: cảm ơn, xin lỗi, nhờ vả",
          "p": "ありがとうございます (arigatō gozaimasu) nghĩa là cảm ơn, còn すみません (sumimasen) nghĩa là xin lỗi hoặc xin phép, cũng dùng để gọi sự chú ý. Khi nhờ ai đó, nói お願いします (onegai shimasu, làm ơn giúp tôi). Để nói không sao đâu, dùng 大丈夫です (daijōbu desu). Trước bữa ăn, người Nhật nói いただきます (itadakimasu, tôi xin phép dùng bữa)."
        },
        {
          "h": "Mẫu câu khi đi du lịch Nhật Bản",
          "p": "Hỏi giá: これはいくらですか (kore wa ikura desu ka, cái này bao nhiêu tiền?). Hỏi nhà vệ sinh: トイレはどこですか (toire wa doko desu ka, nhà vệ sinh ở đâu?). Tính tiền: お会計をお願いします (okaikei o onegai shimasu, cho tôi tính tiền). Hỏi đường: すみません、駅はどこですか (sumimasen, eki wa doko desu ka, xin lỗi, ga ở đâu ạ?)."
        }
      ],
      "title": "Mẫu câu tiếng Nhật và chào hỏi thường dùng nhất",
      "webCta": "Học ngay trên web"
    },
    "japanese-numbers": {
      "app": {
        "body": "Widget màn hình khóa iPhone hiển thị từ mới sau mỗi vài giờ, giúp bạn lặp lại số đếm và từ cơ bản một cách tự nhiên. Yumo có trên iPhone và web app.yumo.lol, bản Android đang được phát triển.",
        "cta": "Bắt đầu với Yumo trên iPhone",
        "title": "Ôn số đếm và từ vựng mỗi ngày"
      },
      "description": "Số đếm tiếng Nhật từ 1 đến 10 với kanji, kana và cách đọc. Nắm cách ghép hàng chục, hàng trăm để nói giá tiền, giờ giấc và ngày tháng tự tin hơn.",
      "eyebrow": "Số đếm tiếng Nhật",
      "faq": [
        {
          "a": "Theo thứ tự: ichi, ni, san, yon, go, roku, nana, hachi, kyū, jū. Viết bằng kana là いち、に、さん、よん、ご、ろく、なな、はち、きゅう、じゅう.",
          "q": "Đếm từ 1 đến 10 bằng tiếng Nhật thế nào?"
        },
        {
          "a": "Số 4 đọc là yon hoặc shi, 7 là nana hoặc shichi, 9 là kyū hoặc ku. Cách đọc phụ thuộc vào từ đi kèm, còn khi đếm số đơn thuần thường dùng yon, nana, kyū.",
          "q": "Vì sao số 4, 7 và 9 có hai cách đọc?"
        },
        {
          "a": "Hãy học cách nói ngày, giờ, giá tiền cùng từ vựng N5 thường gặp. Yumo cung cấp miễn phí {n5} từ N5 để bạn luyện tiếp.",
          "q": "Học số xong nên học tiếp gì?"
        }
      ],
      "faqTitle": "Câu hỏi thường gặp về số đếm tiếng Nhật",
      "h1": "Đếm số tiếng Nhật từ 1 đến 10",
      "intro": "Đếm số tiếng Nhật bắt đầu từ mười số: 1 là いち (ichi), 2 là に (ni), 3 là さん (san), 4 là よん (yon), 5 là ご (go), 6 là ろく (roku), 7 là なな (nana), 8 là はち (hachi), 9 là きゅう (kyū), 10 là じゅう (jū). Số lớn hơn đều ghép từ các đơn vị này.",
      "linkLabel": "Số đếm tiếng Nhật",
      "sections": [
        {
          "h": "Số 1 đến 10: kanji và cách đọc",
          "p": "一 いち (ichi, 1), 二 に (ni, 2), 三 さん (san, 3), 四 よん (yon, 4), 五 ご (go, 5), 六 ろく (roku, 6), 七 なな (nana, 7), 八 はち (hachi, 8), 九 きゅう (kyū, 9), 十 じゅう (jū, 10). Số 4 còn đọc là し (shi), 7 là しち (shichi), 9 là く (ku), nhưng khi đếm số thường dùng yon, nana và kyū."
        },
        {
          "h": "Nguyên tắc ghép số từ 11 đến 99",
          "p": "Số 11 là 十一 じゅういち (jūichi), tức là 10 cộng 1. Số 20 là 二十 にじゅう (nijū), tức là 2 nhân 10. Số 25 là 二十五 にじゅうご (nijūgo): đọc hàng chục trước rồi đến hàng đơn vị. Nắm được cách ghép này là bạn đếm được tới 99 mà không cần học thuộc từng số."
        },
        {
          "h": "Hàng trăm, nghìn, vạn và cách dùng thực tế",
          "p": "100 là 百 ひゃく (hyaku), 1000 là 千 せん (sen), 10000 là 一万 いちまん (ichiman). Tiếng Nhật thường nhóm số theo vạn (mười nghìn) nên khi nghe giá tiền cần chú ý. Học thêm {n5} từ N5 miễn phí trên Yumo để dùng số đếm trong câu nói hằng ngày."
        }
      ],
      "title": "Số đếm tiếng Nhật: đếm từ 1 đến 10 dễ nhớ",
      "webCta": "Học ngay trên web"
    },
    "jlpt-vocabulary": {
      "app": {
        "body": "Học miễn phí {n5} từ N5 trên iPhone và web app.yumo.lol, rồi ôn từ mới sau mỗi vài giờ bằng widget màn hình khóa. Bản Android đang được phát triển.",
        "cta": "Bắt đầu với Yumo trên iPhone",
        "title": "Bắt đầu từ vựng JLPT với N5 miễn phí"
      },
      "description": "Từ vựng JLPT học theo cấp từ N5 đến N1: bắt đầu với {n5} từ N5 miễn phí, mở rộng tới hơn {total} từ và ôn bằng widget màn hình khóa để nhớ lâu.",
      "eyebrow": "Từ vựng JLPT",
      "faq": [
        {
          "a": "Hãy bắt đầu với {n5} từ vựng N5 miễn phí trên Yumo. Nắm chắc từ sinh hoạt cơ bản sẽ giúp các cấp N4 trở lên dễ học hơn nhiều.",
          "q": "Từ vựng N5 nên bắt đầu với bao nhiêu từ?"
        },
        {
          "a": "Yumo có hơn {total} từ từ N5 đến N1. Bạn nên học theo thứ tự cấp độ, từ dễ đến khó, thay vì nhảy cóc.",
          "q": "Tổng số từ vựng từ N5 đến N1 là bao nhiêu?"
        },
        {
          "a": "Pro là mua một lần với giá {price}. Bản miễn phí đã gồm {n5} từ N5 và {free} lượt dịch AI mỗi tuần, đủ để bạn bắt đầu và cân nhắc sau.",
          "q": "Bản Pro khác bản miễn phí thế nào?"
        }
      ],
      "faqTitle": "Câu hỏi thường gặp về từ vựng JLPT",
      "h1": "Từ vựng JLPT: học N5 đến N1 theo thứ tự nào?",
      "intro": "Từ vựng JLPT được chia từ N5 dễ nhất đến N1 khó nhất. Người mới nên học trước {n5} từ vựng N5 dùng trong đời sống hằng ngày, sau đó lần lượt lên N4, N3, N2 rồi N1. Yumo có hơn {total} từ từ N5 đến N1, với nghĩa bằng 6 ngôn ngữ để bạn tra cứu nhanh.",
      "linkLabel": "Từ vựng JLPT",
      "sections": [
        {
          "h": "Mỗi cấp độ gồm những từ nào",
          "p": "N5 tập trung vào từ sinh hoạt cơ bản như chào hỏi, số đếm, gia đình và đồ ăn. Lên N4 và N3, lượng từ dùng trong hội thoại và văn viết hằng ngày tăng dần. Ở N2 và N1, từ vựng nghiêng về tin tức, công việc và học thuật. Học chắc cấp hiện tại rồi chạm nhẹ sang cấp trên là cách tiến bộ đều nhất."
        },
        {
          "h": "Thứ tự học: bắt đầu từ danh sách N5 miễn phí",
          "p": "Trước hết hãy học trọn danh sách từ vựng N5 miễn phí gồm {n5} từ. Sau đó ôn lại những từ hay nhầm và xem chúng xuất hiện trong câu như thế nào để nhớ lâu. Khi nền N5 đã vững, chuyển sang N4 và lặp lại cùng một cách học cho các cấp tiếp theo."
        },
        {
          "h": "Cách ôn để không quên từ",
          "p": "Từ vựng nhớ lâu nhờ gặp lại thường xuyên trong thời gian ngắn, thay vì học dồn một lần. Widget màn hình khóa iPhone của Yumo hiển thị từ mới sau mỗi vài giờ, giúp bạn ôn tự nhiên suốt ngày. Dịch AI tách câu theo từng từ cũng giúp bạn thấy cách dùng thật của từ."
        }
      ],
      "title": "Từ vựng JLPT từ N5 đến N1: học theo thứ tự nào",
      "webCta": "Học ngay trên web"
    }
  }
};
