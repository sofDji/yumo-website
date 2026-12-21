// Copy for the anime and manga lot: /anime-japanese-phrases,
// /read-manga-in-japanese and /anime-to-learn-japanese, in every locale.
// Angles chosen with Sofian on 21 December 2026: register-sorted anime
// phrases first, first manga second, anime by JLPT level third. Levels for
// series are learner estimates, never official grades. Yumo contains no
// anime, manga or subtitles; it retains words and breaks down lines.
import type { Locale } from '../i18n/locales';
import type { LearnCopy } from './learn-copy';

export type AnimePageKey =
  | 'anime-japanese-phrases'
  | 'read-manga-in-japanese'
  | 'anime-to-learn-japanese';

export const ANIME_COPY: Record<Locale, Record<AnimePageKey, LearnCopy>> = {
  "en": {
    "anime-japanese-phrases": {
      "title": "Anime Japanese Phrases You Can Actually Say",
      "description": "Anime Japanese phrases and vocabulary sorted by register: say anywhere, friends only, anime only, with readings, meanings and a word by word breakdown.",
      "eyebrow": "Anime Japanese",
      "h1": "Anime Japanese phrases you can actually say",
      "linkLabel": "Anime phrases you can say",
      "intro": "Anime teaches real Japanese, but register decides everything: すごい (sugoi, amazing) and 大丈夫 (daijōbu, it is fine) work anywhere, while おまえ (omae) and だぜ (da ze) mark a fictional hero, not a polite speaker. Yumo helps you check the tone of any phrase and revise the useful words on your Lock Screen.",
      "sections": [
        {
          "h": "Green: say these anywhere",
          "p": "すごい (sugoi) amazing, かわいい (kawaii) cute, ありがとう (arigatō) thank you, がんばって (ganbatte) good luck, 大丈夫 (daijōbu) it is fine, and なるほど (naruhodo) I see. These are everyday words, most of them inside the JLPT N5 to N4 vocabulary Yumo teaches for free at N5."
        },
        {
          "h": "Yellow: friends only",
          "p": "やばい (yabai) can mean amazing or oh no, マジで (maji de) means seriously, ちょっと待って (chotto matte) is wait a second, and しょうがない (shō ga nai) means it cannot be helped. Natural with friends, too casual for a teacher, a boss or a shop."
        },
        {
          "h": "Red: anime only, never in real life",
          "p": "おまえ (omae) and きさま (kisama) are rude ways to say you, てめえ (temee) is fighting talk, だぜ (da ze) is a hero ending, and でござる (de gozaru) belongs to samurai fiction. Understanding them makes anime fun; saying them to a real person makes it awkward."
        },
        {
          "h": "Check the tone before you use a phrase",
          "p": "Yumo's translator breaks a sentence down word by word, explains each word's role, and shows the same sentence in casual, polite and formal Japanese, with {free} free translations a week. Hear a phrase in an episode, check its register, then let the widget bring the useful words back on your Lock Screen."
        }
      ],
      "faqTitle": "Anime Japanese questions",
      "faq": [
        {
          "q": "Can you learn Japanese from anime?",
          "a": "Yes, for listening, everyday words and motivation, if you also learn kana and core vocabulary in order. Anime alone teaches casual and fictional registers, so pair it with JLPT vocabulary and check tones before speaking."
        },
        {
          "q": "Why does anime Japanese sound different?",
          "a": "Characters speak in role language: heroes, samurai, elders and villains each have endings and pronouns real people rarely use. That is why the same meaning has a casual, polite and formal version, which Yumo shows side by side."
        },
        {
          "q": "Which anime words should I learn first?",
          "a": "The green list above: sugoi, kawaii, arigatō, ganbatte, daijōbu, naruhodo. They are frequent, polite enough, and inside the {n5} free N5 words and the {total} words from N5 to N1 in Yumo."
        }
      ],
      "app": {
        "title": "Keep the useful anime words",
        "body": "Install Yumo and the Lock Screen widget revises JLPT words every few hours, starting with the {n5} free N5 words. Check any anime phrase in the translator before you say it.",
        "cta": "Download Yumo on iPhone"
      },
      "webCta": "Try Yumo on the web"
    },
    "read-manga-in-japanese": {
      "title": "Read Your First Manga in Japanese: Furigana Guide",
      "description": "Read manga in Japanese as a beginner: furigana explained, series by real JLPT level, bubble contractions, and a page by page method with Yumo vocabulary.",
      "eyebrow": "Manga in Japanese",
      "h1": "Read your first manga in Japanese",
      "linkLabel": "Read manga in Japanese",
      "intro": "You do not need JLPT N2 to start: kana plus roughly 500 to 800 words and a manga with furigana are enough for a first series. Yumo's {n5} free N5 words cover that base, the widget revises words you meet, and the translator breaks down bubbles that block you.",
      "sections": [
        {
          "h": "Furigana help, but do not make a manga easy",
          "p": "Furigana are the small kana printed beside kanji to show the reading. They remove the reading problem, not the vocabulary or grammar problem. A shonen series with furigana can still sit around N2, while a quiet slice of life series can be readable near N4."
        },
        {
          "h": "Series by estimated level",
          "p": "Chi's Sweet Home and Yotsuba&! sit around N5 to N4: short bubbles, daily life, lots of repetition. Teasing Master Takagi-san and Komi Can't Communicate are closer to N4. Frieren is nearer N3, and One Piece and SPY x FAMILY are closer to N2 despite furigana. Levels are estimates, not official grades."
        },
        {
          "h": "Bubble contractions textbooks skip",
          "p": "Manga speech squeezes grammar: てる for ている, なきゃ for must, ちゃう for end up doing. Seeing them in cards first stops a whole bubble from looking like a new word. When one blocks you, paste the sentence into Yumo's translator for a word by word breakdown and 3 tones."
        },
        {
          "h": "A method that does not exhaust you",
          "p": "First pass for the story, second pass only for words that repeat. Do not look up everything: mark the sentence, keep reading, then check two or three blockers. Buy the Japanese edition legally, in print or ebook, and make sure it is not the translated edition."
        },
        {
          "h": "The famous ones: Naruto, Death Note, Dragon Ball and friends",
          "p": "Pokémon sits near N4 to N3 with simple repeated lines. Naruto, Dragon Ball, My Hero Academia and Demon Slayer are closer to N3 to N2: battle speech, slang and invented terms. Death Note, Attack on Titan and Jujutsu Kaisen are N2 and beyond, dense or dark vocabulary. Watch and read them for love, study daily Japanese with calmer series, and check any line in Yumo before reusing it. Trending and requested picks: Kagurabachi (anime announced for 2027, read the manga first), Sakamoto Days, Chainsaw Man, Hell's Paradise, Fullmetal Alchemist and Kindergarten Wars sit around N3 to N2, Solo Leveling is a Korean manhwa so Japanese comes from the anime dub, and Blue Lock, Hunter x Hunter, The Apothecary Diaries, Daemons of the Shadow Realm and Black Clover are the 2026 trending names to know. And yes, there is an N1 shelf: Monster, Berserk, Vinland Saga and Pluto sit around N2 to N1, Ghost in the Shell and Legend of the Galactic Heroes are N1, Vagabond is N1 manga with no anime. N1 means adult politics, medicine, law, history and philosophy at full speed. Yumo covers vocabulary up to N1, including 2,794 N1 words."
        }
      ],
      "faqTitle": "Manga reading questions",
      "faq": [
        {
          "q": "What manga is easiest in Japanese?",
          "a": "Chi's Sweet Home and Yotsuba&! are classic first picks: everyday scenes, short bubbles and furigana. Start after kana and the {n5} free N5 words in Yumo."
        },
        {
          "q": "Do I need furigana?",
          "a": "At the start, yes. Furigana let you read kanji you cannot yet recall and connect sound to meaning. Later, series without furigana become training for kanji recognition."
        },
        {
          "q": "How does Yumo help with manga?",
          "a": "The widget revises JLPT words from N5 to N1 on your Lock Screen, and the translator explains a difficult bubble word by word in casual, polite and formal Japanese, {free} free translations a week."
        }
      ],
      "app": {
        "title": "Build the vocabulary to read manga",
        "body": "Start with the {n5} free N5 words on your Lock Screen, then unlock all {total} words from N5 to N1 with Yumo Pro, a one-time purchase at {price}.",
        "cta": "Download Yumo on iPhone"
      },
      "webCta": "Try Yumo on the web"
    },
    "anime-to-learn-japanese": {
      "title": "Best Anime to Learn Japanese, by JLPT Level",
      "description": "Which anime to watch to learn Japanese by JLPT level: slice of life first, useful words, traps, and a viewing method with Japanese subtitles and Yumo.",
      "eyebrow": "Anime by level",
      "h1": "Best anime to learn Japanese, by JLPT level",
      "linkLabel": "Anime to learn Japanese",
      "intro": "To learn Japanese with anime, start with slice of life, not battle shonen: slow daily speech at N5 to N4, school and work stories at N3, fast genre speech later. Yumo keeps the words from each episode alive on your Lock Screen and its translator breaks down lines word by word.",
      "sections": [
        {
          "h": "N5 to N4: slow, daily, repeatable",
          "p": "Chi's Sweet Home and Doraemon use short everyday sentences, family words and clear repetition, with some childish speech to enjoy but not copy. Shirokuma Cafe and Yuru Camp add polite cafe and hobby vocabulary at a gentle pace. Levels are estimates for learners, not official labels."
        },
        {
          "h": "N3: real stories, real speed",
          "p": "Frieren brings calm narration and fantasy words, Haikyu!! brings school, team and sports speech at natural speed. You will miss lines; that is normal. Keep 5 to 10 phrases per episode, not fifty."
        },
        {
          "h": "N2 and beyond: motivation picks",
          "p": "Big shonen and spy stories are great motivation and hard listening: slang, dialect, shouting, invented terms. Watch them for love of the series, study with the calmer ones, and check any line you want to reuse in the translator's 3 tones."
        },
        {
          "h": "How to watch so it teaches you",
          "p": "Japanese audio always. Subtitles in your language first if needed, Japanese subtitles as soon as kana are solid. Rewatch a 2 to 5 minute scene, shadow a few lines aloud, save the repeated words, and let the Yumo widget revise them. Watch legally; catalogues vary by country."
        },
        {
          "h": "The famous ones: Naruto, Death Note, Dragon Ball and friends",
          "p": "Pokémon sits near N4 to N3 with simple repeated lines. Naruto, Dragon Ball, My Hero Academia and Demon Slayer are closer to N3 to N2: battle speech, slang and invented terms. Death Note, Attack on Titan and Jujutsu Kaisen are N2 and beyond, dense or dark vocabulary. Watch and read them for love, study daily Japanese with calmer series, and check any line in Yumo before reusing it. Trending and requested picks: Kagurabachi (anime announced for 2027, read the manga first), Sakamoto Days, Chainsaw Man, Hell's Paradise, Fullmetal Alchemist and Kindergarten Wars sit around N3 to N2, Solo Leveling is a Korean manhwa so Japanese comes from the anime dub, and Blue Lock, Hunter x Hunter, The Apothecary Diaries, Daemons of the Shadow Realm and Black Clover are the 2026 trending names to know. And yes, there is an N1 shelf: Monster, Berserk, Vinland Saga and Pluto sit around N2 to N1, Ghost in the Shell and Legend of the Galactic Heroes are N1, Vagabond is N1 manga with no anime. N1 means adult politics, medicine, law, history and philosophy at full speed. Yumo covers vocabulary up to N1, including 2,794 N1 words."
        }
      ],
      "faqTitle": "Anime learning questions",
      "faq": [
        {
          "q": "What anime is best for JLPT N5?",
          "a": "Chi's Sweet Home and Doraemon: short daily sentences and repetition. Pair them with kana and the {n5} free N5 words in Yumo."
        },
        {
          "q": "Should I use Japanese subtitles?",
          "a": "Yes, as soon as you read kana. Japanese subtitles connect sound, kana and kanji. Before that, your language's subtitles with Japanese audio still train listening."
        },
        {
          "q": "Does Yumo include anime?",
          "a": "No. Yumo does not contain anime, manga or subtitles. It helps you retain the words you hear with the Lock Screen widget and understand lines with the word by word translator."
        }
      ],
      "app": {
        "title": "Keep episode words alive",
        "body": "A new JLPT word on your Lock Screen every few hours, {n5} N5 words free, meanings in 6 languages. Check lines in the translator before reusing them.",
        "cta": "Download Yumo on iPhone"
      },
      "webCta": "Try Yumo on the web"
    }
  },
  "fr": {
    "anime-japanese-phrases": {
      "title": "Phrases d'anime en japonais à dire vraiment",
      "description": "Phrases et vocabulaire d'anime japonais triés par registre : partout, entre amis, anime seulement, lectures, sens et découpage mot à mot.",
      "eyebrow": "Japonais d'anime",
      "h1": "Les phrases d'anime que tu peux vraiment dire",
      "linkLabel": "Phrases d'anime à dire",
      "intro": "Les anime apprennent du vrai japonais, mais le registre décide de tout : すごい (sugoi, génial) et 大丈夫 (daijōbu, ça va) passent partout, alors que おまえ (omae) et だぜ (da ze) signalent un héros de fiction. Yumo aide à vérifier le ton d'une phrase et à réviser les mots utiles sur l'écran verrouillé.",
      "sections": [
        {
          "h": "Vert : à dire partout",
          "p": "すごい (sugoi) génial, かわいい (kawaii) mignon, ありがとう (arigatō) merci, がんばって (ganbatte) bon courage, 大丈夫 (daijōbu) ça va, なるほど (naruhodo) je vois. Des mots du quotidien, pour la plupart dans le vocabulaire N5 à N4, gratuit en N5 dans Yumo."
        },
        {
          "h": "Jaune : entre amis seulement",
          "p": "やばい (yabai) génial ou aïe selon le contexte, マジで (maji de) sérieusement, ちょっと待って (chotto matte) attends une seconde, しょうがない (shō ga nai) on n'y peut rien. Naturel entre amis, trop familier pour un prof, un patron ou un magasin."
        },
        {
          "h": "Rouge : anime seulement",
          "p": "おまえ (omae) et きさま (kisama) sont des façons rudes de dire tu, てめえ (temee) cherche la bagarre, だぜ (da ze) est une fin de phrase de héros, でござる (de gozaru) appartient aux samouraïs de fiction. Les comprendre rend l'anime plus drôle, les dire en vrai rend la scène gênante."
        },
        {
          "h": "Vérifier le ton avant d'utiliser une phrase",
          "p": "Le traducteur Yumo découpe une phrase mot à mot, explique le rôle de chaque mot et montre la même phrase en familier, poli et formel, avec {free} traductions gratuites par semaine. Entends une phrase dans un épisode, vérifie son registre, puis laisse le widget ramener les mots utiles."
        }
      ],
      "faqTitle": "Questions japonais d'anime",
      "faq": [
        {
          "q": "Peut-on apprendre le japonais avec les anime ?",
          "a": "Oui, pour l'écoute, les mots du quotidien et la motivation, si on apprend aussi les kana et le vocabulaire de base dans l'ordre. Les anime seuls enseignent des registres familiers et fictifs, donc combine avec le vocabulaire JLPT."
        },
        {
          "q": "Pourquoi le japonais d'anime sonne différent ?",
          "a": "Les personnages parlent en langage de rôle : héros, samouraïs, vieillards et méchants ont des fins de phrase et pronoms rares dans la vraie vie. D'où les versions familière, polie et formelle que Yumo montre côte à côte."
        },
        {
          "q": "Quels mots d'anime apprendre d'abord ?",
          "a": "La liste verte : sugoi, kawaii, arigatō, ganbatte, daijōbu, naruhodo. Fréquents, assez polis, et dans les {n5} mots N5 gratuits et les {total} mots N5 à N1 de Yumo."
        }
      ],
      "app": {
        "title": "Garde les mots d'anime utiles",
        "body": "Installe Yumo, le widget révise les mots JLPT toutes les quelques heures, en commençant par les {n5} mots N5 gratuits. Vérifie chaque phrase d'anime dans le traducteur avant de la dire.",
        "cta": "Télécharger Yumo sur iPhone"
      },
      "webCta": "Essayer Yumo sur le web"
    },
    "read-manga-in-japanese": {
      "title": "Lire ton premier manga en japonais : furigana",
      "description": "Lire un manga en japonais débutant : furigana expliqués, séries par niveau JLPT réel, contractions de bulles et méthode page par page avec Yumo.",
      "eyebrow": "Manga en japonais",
      "h1": "Lire ton premier manga en japonais",
      "linkLabel": "Lire un manga en japonais",
      "intro": "Pas besoin du JLPT N2 pour commencer : les kana, environ 500 à 800 mots et un manga avec furigana suffisent pour une première série. Les {n5} mots N5 gratuits de Yumo couvrent cette base, le widget révise les mots rencontrés et le traducteur décoque les bulles qui bloquent.",
      "sections": [
        {
          "h": "Les furigana aident, sans rendre le manga facile",
          "p": "Les furigana sont les petits kana à côté des kanji qui donnent la lecture. Ils règlent le problème de lecture, pas celui du vocabulaire ni de la grammaire. Un shonen avec furigana peut rester autour de N2, une tranche de vie calme peut se lire vers N4."
        },
        {
          "h": "Des séries par niveau estimé",
          "p": "Chi's Sweet Home et Yotsuba&! sont autour de N5 à N4 : bulles courtes, vie quotidienne, répétitions. Takagi-san et Komi Can't Communicate sont plus proches de N4. Frieren vers N3, One Piece et SPY x FAMILY plutôt N2 malgré les furigana. Niveaux estimés, pas officiels."
        },
        {
          "h": "Les contractions de bulles que les manuels sautent",
          "p": "La parole manga compresse la grammaire : てる pour ている, なきゃ pour devoir, ちゃう pour finir par faire. Les voir en cartes évite de prendre une bulle entière pour un mot nouveau. Si ça bloque, colle la phrase dans le traducteur Yumo, découpage mot à mot et 3 tons."
        },
        {
          "h": "Une méthode qui n'épuise pas",
          "p": "Premier passage pour l'histoire, deuxième seulement pour les mots qui reviennent. Ne cherche pas tout : marque la phrase, continue, puis vérifie deux ou trois blocages. Achète légalement l'édition japonaise, papier ou ebook, en vérifiant que ce n'est pas la traduction."
        },
        {
          "h": "Les très connus : Naruto, Death Note, Dragon Ball et les autres",
          "p": "Pokémon est vers N4 à N3, phrases simples et répétées. Naruto, Dragon Ball, My Hero Academia et Demon Slayer sont plutôt N3 à N2 : parole de combat, argot, termes inventés. Death Note, Attack on Titan et Jujutsu Kaisen sont N2 et plus, vocabulaire dense ou sombre. Regarde-les et lis-les par passion, apprends le quotidien avec des séries plus calmes, et vérifie chaque réplique dans Yumo avant de la réutiliser. Tendance et demandés : Kagurabachi (anime annoncé pour 2027, lis d’abord le manga), Sakamoto Days, Chainsaw Man, Hell's Paradise, Fullmetal Alchemist et Kindergarten Wars sont vers N3 à N2, Solo Leveling est un manhwa coréen donc le japonais vient du doublage anime, et Blue Lock, Hunter x Hunter, The Apothecary Diaries, Daemons of the Shadow Realm et Black Clover sont les noms tendance 2026 à connaître. Et oui, il y a une étagère N1 : Monster, Berserk, Vinland Saga et Pluto sont vers N2 à N1, Ghost in the Shell et Legend of the Galactic Heroes sont N1, Vagabond est un manga N1 sans anime. N1 veut dire politique, médecine, droit, histoire et philosophie adultes à pleine vitesse. Yumo couvre le vocabulaire jusqu’à N1, dont 2 794 mots N1."
        }
      ],
      "faqTitle": "Questions lecture manga",
      "faq": [
        {
          "q": "Quel manga est le plus facile en japonais ?",
          "a": "Chi's Sweet Home et Yotsuba&! sont les classiques pour débuter : scènes du quotidien, bulles courtes, furigana. Commence après les kana et les {n5} mots N5 gratuits de Yumo."
        },
        {
          "q": "Faut-il des furigana ?",
          "a": "Au début, oui. Ils permettent de lire des kanji pas encore mémorisés et de relier son et sens. Plus tard, les séries sans furigana entraînent la reconnaissance des kanji."
        },
        {
          "q": "Comment Yumo aide pour les manga ?",
          "a": "Le widget révise les mots JLPT de N5 à N1 sur l'écran verrouillé, et le traducteur explique une bulle difficile mot à mot en familier, poli et formel, {free} traductions gratuites par semaine."
        }
      ],
      "app": {
        "title": "Construis le vocabulaire pour lire",
        "body": "Commence par les {n5} mots N5 gratuits sur ton écran verrouillé, puis débloque les {total} mots N5 à N1 avec Yumo Pro, achat unique à {price}.",
        "cta": "Télécharger Yumo sur iPhone"
      },
      "webCta": "Essayer Yumo sur le web"
    },
    "anime-to-learn-japanese": {
      "title": "Quels anime regarder par niveau JLPT",
      "description": "Quels anime regarder pour apprendre le japonais par niveau JLPT : tranche de vie d'abord, mots utiles, pièges et méthode sous-titres japonais avec Yumo.",
      "eyebrow": "Anime par niveau",
      "h1": "Quels anime regarder pour apprendre le japonais, par niveau",
      "linkLabel": "Anime par niveau JLPT",
      "intro": "Pour apprendre le japonais avec les anime, commence par la tranche de vie, pas les shonen de combat : parole quotidienne lente en N5 à N4, histoires d'école et de travail en N3, parole de genre rapide plus tard. Yumo garde les mots de chaque épisode sur ton écran verrouillé et découpe les répliques mot à mot.",
      "sections": [
        {
          "h": "N5 à N4 : lent, quotidien, répétable",
          "p": "Chi's Sweet Home et Doraemon utilisent des phrases courtes du quotidien, des mots de famille et beaucoup de répétitions, avec un langage enfantin à savourer sans le copier. Shirokuma Cafe et Yuru Camp ajoutent vocabulaire poli de café et de loisirs, rythme doux. Niveaux estimés pour apprenants."
        },
        {
          "h": "N3 : vraies histoires, vraie vitesse",
          "p": "Frieren apporte narration calme et mots de fantasy, Haikyu!! parole d'école, d'équipe et de sport à vitesse naturelle. Tu manqueras des répliques, c'est normal. Garde 5 à 10 phrases par épisode, pas cinquante."
        },
        {
          "h": "N2 et plus : les choix motivation",
          "p": "Les gros shonen et histoires d'espions motivent fort et s'écoutent difficilement : argot, dialecte, cris, termes inventés. Regarde-les par amour de la série, étudie avec les plus calmes, vérifie dans les 3 tons du traducteur toute réplique à réutiliser."
        },
        {
          "h": "Regarder de façon à apprendre",
          "p": "Audio japonais toujours. Sous-titres dans ta langue si besoin, sous-titres japonais dès les kana solides. Revois une scène de 2 à 5 minutes, répète quelques répliques à voix haute, garde les mots qui reviennent, laisse le widget Yumo les réviser. Regarde légalement, catalogues variables par pays."
        },
        {
          "h": "Les très connus : Naruto, Death Note, Dragon Ball et les autres",
          "p": "Pokémon est vers N4 à N3, phrases simples et répétées. Naruto, Dragon Ball, My Hero Academia et Demon Slayer sont plutôt N3 à N2 : parole de combat, argot, termes inventés. Death Note, Attack on Titan et Jujutsu Kaisen sont N2 et plus, vocabulaire dense ou sombre. Regarde-les et lis-les par passion, apprends le quotidien avec des séries plus calmes, et vérifie chaque réplique dans Yumo avant de la réutiliser. Tendance et demandés : Kagurabachi (anime annoncé pour 2027, lis d’abord le manga), Sakamoto Days, Chainsaw Man, Hell's Paradise, Fullmetal Alchemist et Kindergarten Wars sont vers N3 à N2, Solo Leveling est un manhwa coréen donc le japonais vient du doublage anime, et Blue Lock, Hunter x Hunter, The Apothecary Diaries, Daemons of the Shadow Realm et Black Clover sont les noms tendance 2026 à connaître. Et oui, il y a une étagère N1 : Monster, Berserk, Vinland Saga et Pluto sont vers N2 à N1, Ghost in the Shell et Legend of the Galactic Heroes sont N1, Vagabond est un manga N1 sans anime. N1 veut dire politique, médecine, droit, histoire et philosophie adultes à pleine vitesse. Yumo couvre le vocabulaire jusqu’à N1, dont 2 794 mots N1."
        }
      ],
      "faqTitle": "Questions anime et japonais",
      "faq": [
        {
          "q": "Quel anime pour le JLPT N5 ?",
          "a": "Chi's Sweet Home et Doraemon : phrases quotidiennes courtes et répétitions. Combine avec les kana et les {n5} mots N5 gratuits de Yumo."
        },
        {
          "q": "Faut-il les sous-titres japonais ?",
          "a": "Oui, dès que tu lis les kana. Ils relient son, kana et kanji. Avant, les sous-titres dans ta langue avec audio japonais entraînent déjà l'écoute."
        },
        {
          "q": "Yumo contient-il des anime ?",
          "a": "Non. Yumo ne contient ni anime, ni manga, ni sous-titres. Il aide à retenir les mots entendus avec le widget et à comprendre les répliques avec le traducteur mot à mot."
        }
      ],
      "app": {
        "title": "Garde les mots des épisodes",
        "body": "Un nouveau mot JLPT sur ton écran verrouillé toutes les quelques heures, {n5} mots N5 gratuits, significations en 6 langues. Vérifie les répliques avant de les réutiliser.",
        "cta": "Télécharger Yumo sur iPhone"
      },
      "webCta": "Essayer Yumo sur le web"
    }
  },
  "de": {
    "anime-japanese-phrases": {
      "title": "Anime Japanisch: Sätze, die du sagen kannst",
      "description": "Anime Sätze und Vokabeln nach Register sortiert: überall sagbar, nur Freunde, nur Anime, mit Lesungen, Bedeutungen und Wort für Wort Erklärung.",
      "eyebrow": "Anime Japanisch",
      "h1": "Anime Sätze, die du wirklich sagen kannst",
      "linkLabel": "Anime Sätze sagen",
      "intro": "Anime lehren echtes Japanisch, aber das Register entscheidet: すごい (sugoi, toll) und 大丈夫 (daijōbu, alles gut) gehen überall, おまえ (omae) und だぜ (da ze) markieren einen fiktiven Helden. Yumo hilft, den Ton zu prüfen und nützliche Wörter auf dem Sperrbildschirm zu wiederholen.",
      "sections": [
        {
          "h": "Grün: überall sagbar",
          "p": "すごい (sugoi) toll, かわいい (kawaii) süß, ありがとう (arigatō) danke, がんばって (ganbatte) viel Erfolg, 大丈夫 (daijōbu) alles gut, なるほど (naruhodo) verstehe. Alltagswörter, meist im JLPT Bereich N5 bis N4, N5 in Yumo kostenlos."
        },
        {
          "h": "Gelb: nur unter Freunden",
          "p": "やばい (yabai) toll oder oh nein, マジで (maji de) ernsthaft, ちょっと待って (chotto matte) warte kurz, しょうがない (shō ga nai) kann man nichts machen. Unter Freunden natürlich, für Lehrer, Chef oder Laden zu salopp."
        },
        {
          "h": "Rot: nur im Anime",
          "p": "おまえ (omae) und きさま (kisama) sind grobe Formen für du, てめえ (temee) ist Streitsprache, だぜ (da ze) eine Heldenendung, でござる (de gozaru) gehört Samurai Fiktion. Verstehen macht Spaß, Sagen wird peinlich."
        },
        {
          "h": "Ton prüfen, bevor du sprichst",
          "p": "Yumos Übersetzer zerlegt Sätze Wort für Wort, erklärt jede Rolle und zeigt denselben Satz locker, höflich und formell, mit {free} kostenlosen Übersetzungen pro Woche. Phrase hören, Register prüfen, Widget wiederholt die nützlichen Wörter."
        }
      ],
      "faqTitle": "Fragen zum Anime Japanisch",
      "faq": [
        {
          "q": "Kann man mit Anime Japanisch lernen?",
          "a": "Ja, für Hören, Alltagswörter und Motivation, wenn Kana und Grundwortschatz in Reihenfolge dazukommen. Anime allein lehren lockere und fiktive Register, also mit JLPT Vokabeln kombinieren."
        },
        {
          "q": "Warum klingt Anime Japanisch anders?",
          "a": "Figuren sprechen Rollensprache: Helden, Samurai, Greise und Schurken haben Endungen und Pronomen, die echte Menschen selten nutzen. Darum zeigt Yumo locker, höflich und formell nebeneinander."
        },
        {
          "q": "Welche Anime Wörter zuerst?",
          "a": "Die grüne Liste: sugoi, kawaii, arigatō, ganbatte, daijōbu, naruhodo. Häufig, höflich genug und in den {n5} kostenlosen N5 Wörtern und {total} Wörtern N5 bis N1."
        }
      ],
      "app": {
        "title": "Nützliche Anime Wörter behalten",
        "body": "Installiere Yumo, das Widget wiederholt JLPT Wörter alle paar Stunden, beginnend mit {n5} kostenlosen N5 Wörtern. Prüfe Anime Sätze im Übersetzer, bevor du sie sagst.",
        "cta": "Yumo auf dem iPhone laden"
      },
      "webCta": "Yumo im Web testen"
    },
    "read-manga-in-japanese": {
      "title": "Ersten Manga auf Japanisch lesen: Furigana",
      "description": "Manga auf Japanisch für Anfänger lesen: Furigana erklärt, Serien nach echtem JLPT Level, Sprechblasen Kürzungen und Methode Seite für Seite mit Yumo.",
      "eyebrow": "Manga auf Japanisch",
      "h1": "Deinen ersten Manga auf Japanisch lesen",
      "linkLabel": "Manga auf Japanisch lesen",
      "intro": "Du brauchst kein JLPT N2: Kana plus etwa 500 bis 800 Wörter und ein Manga mit Furigana reichen für die erste Serie. Yumos {n5} kostenlose N5 Wörter decken diese Basis, das Widget wiederholt gehörte Wörter und der Übersetzer zerlegt schwierige Sprechblasen.",
      "sections": [
        {
          "h": "Furigana helfen, machen aber nicht leicht",
          "p": "Furigana sind kleine Kana neben Kanji mit der Lesung. Sie lösen das Leseproblem, nicht Wortschatz oder Grammatik. Ein Shonen mit Furigana kann um N2 liegen, eine ruhige Alltagsserie um N4 lesbar sein."
        },
        {
          "h": "Serien nach geschätztem Level",
          "p": "Chi's Sweet Home und Yotsuba&! liegen um N5 bis N4: kurze Blasen, Alltag, Wiederholung. Takagi-san und Komi Can't Communicate näher an N4. Frieren eher N3, One Piece und SPY x FAMILY eher N2 trotz Furigana. Schätzungen, keine offiziellen Stufen."
        },
        {
          "h": "Kürzungen, die Lehrbücher auslassen",
          "p": "Manga Sprache drückt Grammatik zusammen: てる für ている, なきゃ für müssen, ちゃう für am Ende tun. Als Karten gesehen wirkt keine Blase mehr wie ein neues Wort. Blockiert etwas, zerlegt Yumos Übersetzer den Satz Wort für Wort in 3 Tonlagen."
        },
        {
          "h": "Methode ohne Erschöpfung",
          "p": "Erster Durchgang für die Geschichte, zweiter nur für wiederkehrende Wörter. Nicht alles nachschlagen: Satz markieren, weiterlesen, zwei oder drei Blocker prüfen. Japanische Ausgabe legal kaufen, Print oder Ebook, keine Übersetzung erwischen."
        },
        {
          "h": "Die Berühmten: Naruto, Death Note, Dragon Ball und Co.",
          "p": "Pokémon liegt bei N4 bis N3, einfache wiederholte Sätze. Naruto, Dragon Ball, My Hero Academia und Demon Slayer sind eher N3 bis N2: Kampfsprache, Slang, erfundene Begriffe. Death Note, Attack on Titan und Jujutsu Kaisen sind N2 und mehr, dichtes oder dunkles Vokabular. Schau und lies sie aus Liebe, lerne Alltag mit ruhigeren Serien und prüfe jede Zeile in Yumo. Angesagt und gewünscht: Kagurabachi (Anime für 2027 angekündigt, erst den Manga lesen), Sakamoto Days, Chainsaw Man, Hell's Paradise, Fullmetal Alchemist und Kindergarten Wars liegen bei N3 bis N2, Solo Leveling ist ein koreanischer Manhwa, Japanisch kommt also aus der Anime Synchro, und Blue Lock, Hunter x Hunter, The Apothecary Diaries, Daemons of the Shadow Realm und Black Clover sind die Trendnamen 2026. Und ja, es gibt ein N1 Regal: Monster, Berserk, Vinland Saga und Pluto liegen bei N2 bis N1, Ghost in the Shell und Legend of the Galactic Heroes sind N1, Vagabond ist N1 Manga ohne Anime. N1 heißt Politik, Medizin, Recht, Geschichte und Philosophie für Erwachsene in vollem Tempo. Yumo deckt Wortschatz bis N1 ab, darunter 2.794 N1 Wörter."
        }
      ],
      "faqTitle": "Fragen zum Manga Lesen",
      "faq": [
        {
          "q": "Welcher Manga ist auf Japanisch am leichtesten?",
          "a": "Chi's Sweet Home und Yotsuba&! sind Klassiker für den Anfang: Alltag, kurze Blasen, Furigana. Nach Kana und den {n5} kostenlosen N5 Wörtern starten."
        },
        {
          "q": "Brauche ich Furigana?",
          "a": "Am Anfang ja. Sie lassen dich Kanji lesen, die du noch nicht erkennst, und verbinden Klang und Bedeutung. Später trainieren Serien ohne Furigana die Kanji Erkennung."
        },
        {
          "q": "Wie hilft Yumo beim Manga?",
          "a": "Das Widget wiederholt JLPT Wörter N5 bis N1 auf dem Sperrbildschirm, der Übersetzer erklärt schwierige Blasen Wort für Wort locker, höflich und formell, {free} Übersetzungen pro Woche gratis."
        }
      ],
      "app": {
        "title": "Wortschatz zum Lesen aufbauen",
        "body": "Starte mit {n5} kostenlosen N5 Wörtern auf dem Sperrbildschirm, dann alle {total} Wörter N5 bis N1 mit Yumo Pro, einmaliger Kauf für {price}.",
        "cta": "Yumo auf dem iPhone laden"
      },
      "webCta": "Yumo im Web testen"
    },
    "anime-to-learn-japanese": {
      "title": "Welche Anime zum Japanisch lernen, nach JLPT",
      "description": "Welche Anime zum Japanisch lernen nach JLPT Level: Alltag zuerst, nützliche Wörter, Fallen und Methode mit japanischen Untertiteln und Yumo.",
      "eyebrow": "Anime nach Level",
      "h1": "Welche Anime zum Japanisch lernen, nach JLPT Level",
      "linkLabel": "Anime nach JLPT Level",
      "intro": "Zum Japanisch lernen mit Anime starte mit Alltag statt Kampf Shonen: langsame Alltagssprache N5 bis N4, Schul und Arbeitsgeschichten N3, schnelle Genre Sprache später. Yumo hält Wörter jeder Folge auf dem Sperrbildschirm und zerlegt Zeilen Wort für Wort.",
      "sections": [
        {
          "h": "N5 bis N4: langsam, alltäglich, wiederholbar",
          "p": "Chi's Sweet Home und Doraemon nutzen kurze Alltagssätze, Familienwörter und klare Wiederholung, mit Kindersprache zum Genießen, nicht Kopieren. Shirokuma Cafe und Yuru Camp ergänzen höflichen Café und Hobby Wortschatz in ruhigem Tempo. Schätzungen für Lernende."
        },
        {
          "h": "N3: echte Geschichten, echtes Tempo",
          "p": "Frieren bringt ruhige Erzählung und Fantasy Wörter, Haikyu!! Schul, Team und Sportsprache in natürlichem Tempo. Du wirst Zeilen verpassen, normal. Behalte 5 bis 10 Sätze pro Folge, nicht fünfzig."
        },
        {
          "h": "N2 und mehr: Motivationswahl",
          "p": "Große Shonen und Spion Geschichten motivieren stark und hören sich schwer: Slang, Dialekt, Schreien, erfundene Begriffe. Aus Liebe zur Serie schauen, mit ruhigeren lernen, wiederverwendete Zeilen in 3 Tonlagen prüfen."
        },
        {
          "h": "So schauen, dass es lehrt",
          "p": "Japanisches Audio immer. Untertitel in deiner Sprache falls nötig, japanische Untertitel sobald Kana sitzen. Szene von 2 bis 5 Minuten wiederholen, Zeilen laut nachsprechen, wiederkehrende Wörter behalten, Yumo Widget wiederholt sie. Legal schauen, Kataloge variieren je Land."
        },
        {
          "h": "Die Berühmten: Naruto, Death Note, Dragon Ball und Co.",
          "p": "Pokémon liegt bei N4 bis N3, einfache wiederholte Sätze. Naruto, Dragon Ball, My Hero Academia und Demon Slayer sind eher N3 bis N2: Kampfsprache, Slang, erfundene Begriffe. Death Note, Attack on Titan und Jujutsu Kaisen sind N2 und mehr, dichtes oder dunkles Vokabular. Schau und lies sie aus Liebe, lerne Alltag mit ruhigeren Serien und prüfe jede Zeile in Yumo. Angesagt und gewünscht: Kagurabachi (Anime für 2027 angekündigt, erst den Manga lesen), Sakamoto Days, Chainsaw Man, Hell's Paradise, Fullmetal Alchemist und Kindergarten Wars liegen bei N3 bis N2, Solo Leveling ist ein koreanischer Manhwa, Japanisch kommt also aus der Anime Synchro, und Blue Lock, Hunter x Hunter, The Apothecary Diaries, Daemons of the Shadow Realm und Black Clover sind die Trendnamen 2026. Und ja, es gibt ein N1 Regal: Monster, Berserk, Vinland Saga und Pluto liegen bei N2 bis N1, Ghost in the Shell und Legend of the Galactic Heroes sind N1, Vagabond ist N1 Manga ohne Anime. N1 heißt Politik, Medizin, Recht, Geschichte und Philosophie für Erwachsene in vollem Tempo. Yumo deckt Wortschatz bis N1 ab, darunter 2.794 N1 Wörter."
        }
      ],
      "faqTitle": "Fragen Anime und Japanisch",
      "faq": [
        {
          "q": "Welcher Anime für JLPT N5?",
          "a": "Chi's Sweet Home und Doraemon: kurze Alltagssätze und Wiederholung. Mit Kana und {n5} kostenlosen N5 Wörtern kombinieren."
        },
        {
          "q": "Japanische Untertitel nutzen?",
          "a": "Ja, sobald du Kana liest. Sie verbinden Klang, Kana und Kanji. Davor trainieren Untertitel in deiner Sprache mit japanischem Audio schon das Hören."
        },
        {
          "q": "Enthält Yumo Anime?",
          "a": "Nein. Yumo enthält keine Anime, Manga oder Untertitel. Es hilft, gehörte Wörter mit dem Widget zu behalten und Zeilen mit dem Wort für Wort Übersetzer zu verstehen."
        }
      ],
      "app": {
        "title": "Folgen Wörter behalten",
        "body": "Ein neues JLPT Wort auf dem Sperrbildschirm alle paar Stunden, {n5} N5 Wörter gratis, Bedeutungen in 6 Sprachen. Zeilen vor Wiederverwendung prüfen.",
        "cta": "Yumo auf dem iPhone laden"
      },
      "webCta": "Yumo im Web testen"
    }
  },
  "es": {
    "anime-japanese-phrases": {
      "title": "Frases de anime en japonés que sí puedes decir",
      "description": "Frases y vocabulario de anime japonés por registro: en todas partes, solo amigos, solo anime, lecturas, significados y desglose palabra por palabra.",
      "eyebrow": "Japonés de anime",
      "h1": "Frases de anime que sí puedes decir en japonés",
      "linkLabel": "Frases de anime para decir",
      "intro": "El anime enseña japonés real, pero el registro lo decide todo: すごい (sugoi, increíble) y 大丈夫 (daijōbu, está bien) funcionan en todas partes, おまえ (omae) y だぜ (da ze) marcan a un héroe de ficción. Yumo ayuda a revisar el tono y repasar las palabras útiles en la pantalla de bloqueo.",
      "sections": [
        {
          "h": "Verde: dilo en todas partes",
          "p": "すごい (sugoi) increíble, かわいい (kawaii) lindo, ありがとう (arigatō) gracias, がんばって (ganbatte) ánimo, 大丈夫 (daijōbu) está bien, なるほど (naruhodo) ya veo. Palabras diarias, casi todas en vocabulario N5 a N4, N5 gratis en Yumo."
        },
        {
          "h": "Amarillo: solo entre amigos",
          "p": "やばい (yabai) increíble o uy, マジで (maji de) en serio, ちょっと待って (chotto matte) espera un segundo, しょうがない (shō ga nai) no hay remedio. Natural entre amigos, demasiado informal para un profesor, jefe o tienda."
        },
        {
          "h": "Rojo: solo anime",
          "p": "おまえ (omae) y きさま (kisama) son formas rudas de decir tú, てめえ (temee) busca pelea, だぜ (da ze) es final de héroe, でござる (de gozaru) pertenece a samuráis de ficción. Entenderlos divierte, decirlos incomoda."
        },
        {
          "h": "Revisa el tono antes de usar una frase",
          "p": "El traductor de Yumo desglosa una frase palabra por palabra, explica cada función y muestra la misma frase en informal, educado y formal, con {free} traducciones gratis por semana. Escucha una frase, revisa su registro y deja que el widget traiga las palabras útiles."
        }
      ],
      "faqTitle": "Preguntas de japonés de anime",
      "faq": [
        {
          "q": "¿Se puede aprender japonés con anime?",
          "a": "Sí, para escucha, palabras diarias y motivación, si también aprendes kana y vocabulario básico en orden. El anime solo enseña registros informales y ficticios, combínalo con vocabulario JLPT."
        },
        {
          "q": "¿Por qué el japonés de anime suena distinto?",
          "a": "Los personajes hablan lenguaje de rol: héroes, samuráis, ancianos y villanos tienen finales y pronombres raros en la vida real. Por eso Yumo muestra informal, educado y formal lado a lado."
        },
        {
          "q": "¿Qué palabras de anime aprender primero?",
          "a": "La lista verde: sugoi, kawaii, arigatō, ganbatte, daijōbu, naruhodo. Frecuentes, bastante educadas y dentro de las {n5} palabras N5 gratis y las {total} de N5 a N1."
        }
      ],
      "app": {
        "title": "Guarda las palabras útiles de anime",
        "body": "Instala Yumo y el widget repasa palabras JLPT cada pocas horas, empezando con {n5} palabras N5 gratis. Revisa cada frase de anime en el traductor antes de decirla.",
        "cta": "Descargar Yumo en iPhone"
      },
      "webCta": "Probar Yumo en la web"
    },
    "read-manga-in-japanese": {
      "title": "Lee tu primer manga en japonés: furigana",
      "description": "Leer manga en japonés principiante: furigana explicado, series por nivel JLPT real, contracciones de globos y método página a página con Yumo.",
      "eyebrow": "Manga en japonés",
      "h1": "Lee tu primer manga en japonés",
      "linkLabel": "Leer manga en japonés",
      "intro": "No necesitas JLPT N2 para empezar: kana más unas 500 a 800 palabras y un manga con furigana bastan para una primera serie. Las {n5} palabras N5 gratis de Yumo cubren esa base, el widget repasa palabras vistas y el traductor desglosa globos que bloquean.",
      "sections": [
        {
          "h": "El furigana ayuda, no lo hace fácil",
          "p": "El furigana son kana pequeños junto a kanji con la lectura. Resuelve la lectura, no el vocabulario ni la gramática. Un shonen con furigana puede estar cerca de N2, una serie tranquila de vida diaria puede leerse hacia N4."
        },
        {
          "h": "Series por nivel estimado",
          "p": "Chi's Sweet Home y Yotsuba&! están cerca de N5 a N4: globos cortos, vida diaria, repetición. Takagi-san y Komi Can't Communicate más cerca de N4. Frieren hacia N3, One Piece y SPY x FAMILY más bien N2 pese al furigana. Niveles estimados, no oficiales."
        },
        {
          "h": "Contracciones que los libros saltan",
          "p": "El habla manga comprime gramática: てる por ている, なきゃ por tener que, ちゃう por acabar haciendo. Verlas en tarjetas evita tomar un globo entero por palabra nueva. Si bloquea, pega la frase en el traductor Yumo, desglose y 3 tonos."
        },
        {
          "h": "Método sin agotarte",
          "p": "Primera pasada para la historia, segunda solo para palabras que se repiten. No busques todo: marca la frase, sigue, revisa dos o tres bloqueos. Compra legalmente la edición japonesa, papel o ebook, asegurando que no sea la traducción."
        },
        {
          "h": "Los famosos: Naruto, Death Note, Dragon Ball y compañía",
          "p": "Pokémon está cerca de N4 a N3, frases simples y repetidas. Naruto, Dragon Ball, My Hero Academia y Demon Slayer están más cerca de N3 a N2: habla de combate, jerga y términos inventados. Death Note, Attack on Titan y Jujutsu Kaisen son N2 y más, vocabulario denso u oscuro. Míralos y léelos por amor, estudia lo diario con series tranquilas y revisa cada línea en Yumo. Tendencia y pedidos: Kagurabachi (anime anunciado para 2027, lee primero el manga), Sakamoto Days, Chainsaw Man, Hell's Paradise, Fullmetal Alchemist y Kindergarten Wars están cerca de N3 a N2, Solo Leveling es un manhwa coreano así que el japonés viene del doblaje del anime, y Blue Lock, Hunter x Hunter, The Apothecary Diaries, Daemons of the Shadow Realm y Black Clover son los nombres tendencia 2026. Y sí, hay un estante N1: Monster, Berserk, Vinland Saga y Pluto están cerca de N2 a N1, Ghost in the Shell y Legend of the Galactic Heroes son N1, Vagabond es manga N1 sin anime. N1 significa política, medicina, derecho, historia y filosofía adultas a toda velocidad. Yumo cubre vocabulario hasta N1, con 2.794 palabras N1."
        }
      ],
      "faqTitle": "Preguntas de lectura manga",
      "faq": [
        {
          "q": "¿Qué manga es más fácil en japonés?",
          "a": "Chi's Sweet Home y Yotsuba&! son clásicos para empezar: escenas diarias, globos cortos, furigana. Empieza tras kana y las {n5} palabras N5 gratis."
        },
        {
          "q": "¿Necesito furigana?",
          "a": "Al principio sí. Permite leer kanji aún no memorizados y unir sonido y significado. Después, series sin furigana entrenan reconocimiento de kanji."
        },
        {
          "q": "¿Cómo ayuda Yumo con manga?",
          "a": "El widget repasa palabras JLPT N5 a N1 en pantalla de bloqueo y el traductor explica un globo difícil palabra por palabra en informal, educado y formal, {free} traducciones gratis por semana."
        }
      ],
      "app": {
        "title": "Crea vocabulario para leer",
        "body": "Empieza con {n5} palabras N5 gratis en tu pantalla de bloqueo, luego desbloquea las {total} palabras N5 a N1 con Yumo Pro, compra única de {price}.",
        "cta": "Descargar Yumo en iPhone"
      },
      "webCta": "Probar Yumo en la web"
    },
    "anime-to-learn-japanese": {
      "title": "Qué anime ver por nivel JLPT para aprender",
      "description": "Qué anime ver para aprender japonés por nivel JLPT: vida diaria primero, palabras útiles, trampas y método con subtítulos japoneses y Yumo.",
      "eyebrow": "Anime por nivel",
      "h1": "Qué anime ver para aprender japonés, por nivel JLPT",
      "linkLabel": "Anime por nivel JLPT",
      "intro": "Para aprender japonés con anime empieza con vida diaria, no shonen de combate: habla diaria lenta N5 a N4, historias de escuela y trabajo N3, habla de género rápida después. Yumo guarda palabras de cada episodio en tu pantalla de bloqueo y desglosa líneas palabra por palabra.",
      "sections": [
        {
          "h": "N5 a N4: lento, diario, repetible",
          "p": "Chi's Sweet Home y Doraemon usan frases diarias cortas, palabras de familia y repetición clara, con habla infantil para disfrutar sin copiar. Shirokuma Cafe y Yuru Camp añaden vocabulario educado de café y aficiones a ritmo suave. Niveles estimados."
        },
        {
          "h": "N3: historias reales, velocidad real",
          "p": "Frieren trae narración calmada y palabras de fantasía, Haikyu!! habla de escuela, equipo y deporte a velocidad natural. Perderás líneas, normal. Guarda 5 a 10 frases por episodio, no cincuenta."
        },
        {
          "h": "N2 y más: elección motivación",
          "p": "Grandes shonen e historias de espías motivan mucho y se escuchan difíciles: jerga, dialecto, gritos, términos inventados. Míralos por amor a la serie, estudia con los tranquilos y revisa líneas reutilizables en 3 tonos."
        },
        {
          "h": "Ver de forma que enseñe",
          "p": "Audio japonés siempre. Subtítulos en tu idioma si hace falta, subtítulos japoneses en cuanto kana sea sólido. Repite una escena de 2 a 5 minutos, di líneas en voz alta, guarda palabras repetidas y deja que el widget las repase. Mira legalmente, catálogos varían por país."
        },
        {
          "h": "Los famosos: Naruto, Death Note, Dragon Ball y compañía",
          "p": "Pokémon está cerca de N4 a N3, frases simples y repetidas. Naruto, Dragon Ball, My Hero Academia y Demon Slayer están más cerca de N3 a N2: habla de combate, jerga y términos inventados. Death Note, Attack on Titan y Jujutsu Kaisen son N2 y más, vocabulario denso u oscuro. Míralos y léelos por amor, estudia lo diario con series tranquilas y revisa cada línea en Yumo. Tendencia y pedidos: Kagurabachi (anime anunciado para 2027, lee primero el manga), Sakamoto Days, Chainsaw Man, Hell's Paradise, Fullmetal Alchemist y Kindergarten Wars están cerca de N3 a N2, Solo Leveling es un manhwa coreano así que el japonés viene del doblaje del anime, y Blue Lock, Hunter x Hunter, The Apothecary Diaries, Daemons of the Shadow Realm y Black Clover son los nombres tendencia 2026. Y sí, hay un estante N1: Monster, Berserk, Vinland Saga y Pluto están cerca de N2 a N1, Ghost in the Shell y Legend of the Galactic Heroes son N1, Vagabond es manga N1 sin anime. N1 significa política, medicina, derecho, historia y filosofía adultas a toda velocidad. Yumo cubre vocabulario hasta N1, con 2.794 palabras N1."
        }
      ],
      "faqTitle": "Preguntas anime y japonés",
      "faq": [
        {
          "q": "¿Qué anime para JLPT N5?",
          "a": "Chi's Sweet Home y Doraemon: frases diarias cortas y repetición. Combina con kana y {n5} palabras N5 gratis."
        },
        {
          "q": "¿Subtítulos japoneses?",
          "a": "Sí, en cuanto leas kana. Unen sonido, kana y kanji. Antes, subtítulos en tu idioma con audio japonés ya entrenan escucha."
        },
        {
          "q": "¿Yumo incluye anime?",
          "a": "No. Yumo no contiene anime, manga ni subtítulos. Ayuda a retener palabras oídas con el widget y entender líneas con el traductor palabra por palabra."
        }
      ],
      "app": {
        "title": "Guarda palabras de episodios",
        "body": "Una palabra JLPT nueva en tu pantalla de bloqueo cada pocas horas, {n5} palabras N5 gratis, significados en 6 idiomas. Revisa líneas antes de reutilizarlas.",
        "cta": "Descargar Yumo en iPhone"
      },
      "webCta": "Probar Yumo en la web"
    }
  },
  "ko": {
    "anime-japanese-phrases": {
      "title": "애니에서 듣는 일본어 표현, 써도 되는 말",
      "description": "애니메이션 일본어 표현과 단어를 말투별로 정리: 어디서든 OK, 친구끼리만, 애니에서만. 읽는 법, 뜻, 단어별 풀이까지.",
      "eyebrow": "애니 일본어",
      "h1": "애니에서 듣는 일본어 표현, 실생활에서 써도 되는 말과 안 되는 말",
      "linkLabel": "애니 일본어 표현",
      "intro": "애니는 진짜 일본어를 가르쳐 주지만 말투가 전부입니다. すごい(스고이, 대단해)와 大丈夫(다이죠부, 괜찮아)는 어디서든 되지만, おまえ(오마에)와 だぜ(다제)는 실제 사람이 아니라 허구의 주인공 말투예요. Yumo로 표현의 말투를 확인하고 쓸모 있는 단어를 잠금 화면에서 복습하세요.",
      "sections": [
        {
          "h": "초록: 어디서든 써도 되는 말",
          "p": "すごい(스고이) 대단해, かわいい(카와이이) 귀여워, ありがとう(아리가토) 고마워, がんばって(간밧테) 힘내, 大丈夫(다이죠부) 괜찮아, なるほど(나루호도) 그렇구나. 일상 단어이고 대부분 JLPT N5에서 N4 범위, N5는 Yumo에서 무료예요."
        },
        {
          "h": "노랑: 친구끼리만",
          "p": "やばい(야바이)는 대박일 수도, 큰일일 수도 있어요. マジで(마지데) 진짜로, ちょっと待って(촛토 맛테) 잠깐만, しょうがない(쇼가 나이) 어쩔 수 없어. 친구끼리는 자연스럽지만 선생님, 상사, 가게에서는 너무 가벼워요."
        },
        {
          "h": "빨강: 애니에서만, 실생활 금지",
          "p": "おまえ(오마에)와 きさま(키사마)는 무례한 너, てめえ(테메에)는 싸움 말투, だぜ(다제)는 주인공 말끝, でござる(데 고자루)는 사무라이 시대극 말투예요. 알아들으면 애니가 재밌어지고, 실제로 말하면 어색해져요."
        },
        {
          "h": "쓰기 전에 말투 확인하기",
          "p": "Yumo 번역기는 문장을 단어별로 풀고 각 단어의 역할을 설명하며, 같은 문장을 반말, 정중한 말, 격식체로 보여 줘요. 주 {free}회 무료 번역. 에피소드에서 들은 표현의 말투를 확인하고, 쓸모 있는 단어는 위젯이 잠금 화면으로 다시 가져옵니다."
        }
      ],
      "faqTitle": "애니 일본어 질문",
      "faq": [
        {
          "q": "애니로 일본어를 배울 수 있나요?",
          "a": "네, 듣기와 일상 단어, 동기부여에 좋아요. 단, 가나와 기본 단어를 순서대로 함께 배워야 해요. 애니만 보면 반말과 허구 말투만 늘 수 있어 JLPT 단어와 같이 가세요."
        },
        {
          "q": "왜 애니 일본어는 다르게 들리나요?",
          "a": "캐릭터마다 역할 말투가 있어요. 주인공, 사무라이, 노인, 악당은 실제 사람이 잘 안 쓰는 말끝과 대명사를 씁니다. 그래서 Yumo가 반말, 정중한 말, 격식체를 나란히 보여 줘요."
        },
        {
          "q": "어떤 애니 단어부터 외울까요?",
          "a": "초록 목록부터요. 스고이, 카와이이, 아리가토, 간밧테, 다이죠부, 나루호도. 자주 나오고 정중함도 괜찮으며, 무료 N5 {n5}개와 N5부터 N1까지 {total}개 단어 안에 있어요."
        }
      ],
      "app": {
        "title": "쓸모 있는 애니 단어 지키기",
        "body": "Yumo를 설치하면 위젯이 몇 시간마다 JLPT 단어를 복습시켜 줘요. 무료 N5 {n5}개부터 시작하고, 애니 표현은 말하기 전에 번역기로 확인하세요.",
        "cta": "아이폰에서 Yumo 받기"
      },
      "webCta": "웹에서 Yumo 써보기"
    },
    "read-manga-in-japanese": {
      "title": "일본어로 만화 읽기: 후리가나와 쉬운 만화",
      "description": "일본어로 만화 읽기 초보 가이드: 후리가나 설명, 실제 JLPT 수준별 작품, 말풍선 줄임말, 페이지별 방법과 Yumo 단어까지.",
      "eyebrow": "일본어 만화",
      "h1": "일본어로 만화 읽기, 초보자용 쉬운 만화와 후리가나",
      "linkLabel": "일본어 만화 읽기",
      "intro": "JLPT N2가 없어도 시작할 수 있어요. 가나와 500에서 800개 정도 단어, 후리가나가 있는 만화면 첫 작품을 읽을 수 있습니다. Yumo의 무료 N5 {n5}개가 그 바탕을 채우고, 위젯이 만난 단어를 복습시키며, 번역기가 막히는 말풍선을 단어별로 풀어 줘요.",
      "sections": [
        {
          "h": "후리가나가 있어도 쉽다는 뜻은 아니에요",
          "p": "후리가나는 한자 옆에 읽는 법을 작게 적은 가나예요. 읽기 문제는 풀어 주지만 단어와 문법 문제는 그대로예요. 후리가나 있는 소년 만화도 N2 근처일 수 있고, 잔잔한 일상물은 N4 근처에서 읽힐 수 있어요."
        },
        {
          "h": "추정 수준별 작품",
          "p": "치즈 스위트 홈과 요츠바랑은 N5에서 N4 근처예요. 짧은 말풍선, 일상, 반복이 많아요. 타카기 양과 코미 양은 N4에 가깝고, 프리렌은 N3 근처, 원피스와 스파이 패밀리는 후리가나가 있어도 N2에 가까워요. 공식 등급이 아닌 추정입니다."
        },
        {
          "h": "교과서가 건너뛰는 말풍선 줄임말",
          "p": "만화 대사는 문법을 압축해요. てる는 ている, なきゃ는 해야 해, ちゃう는 결국 해 버려. 카드로 먼저 보면 말풍선 전체가 새 단어처럼 보이지 않아요. 막히면 문장을 Yumo 번역기에 넣어 단어별 풀이와 3가지 말투를 확인하세요."
        },
        {
          "h": "지치지 않는 방법",
          "p": "첫 번째는 이야기로, 두 번째는 반복되는 단어만 보세요. 전부 찾지 말고 문장을 표시한 뒤 계속 읽고, 막힌 곳 두세 개만 확인하세요. 일본어판을 합법적으로 사고, 번역판이 아닌지 확인하세요."
        },
        {
          "h": "유명 작품: 나루토, 데스노트, 드래곤볼 등",
          "p": "포켓몬은 N4에서 N3 정도, 쉽고 반복되는 대사가 많아요. 나루토, 드래곤볼, 나의 히어로 아카데미아, 귀멸의 칼날은 N3에서 N2에 가까워요. 전투 말투와 속어, 지어낸 용어가 많아요. 데스노트, 진격의 거인, 주술회전은 N2 이상, 어휘가 빽빽하거나 어두워요. 좋아해서 보고 읽되, 일상 일본어는 잔잔한 작품으로 공부하고 대사는 Yumo에서 확인하세요. 지금 뜨는 작품과 요청 작품: 카구라바치(애니는 2027년 예정, 만화 먼저), 사카모토 데이즈, 체인소 맨, 지옥락, 강철의 연금술사, 유치원 전쟁은 N3에서 N2 정도예요. 나 혼자만 레벨업은 한국 만화라 일본어는 애니 더빙으로 들어요. 블루 록, 헌터x헌터, 약사의 혼잣말, 황천의 츠가이, 블랙 클로버는 2026년 트렌드 이름이에요. 그리고 네, N1 서가도 있어요. 몬스터, 베르세르크, 빈란드 사가, 플루토는 N2에서 N1 정도, 공각기동대와 은하영웅전설은 N1, 배가본드는 애니 없는 N1 만화예요. N1은 정치, 의학, 법, 역사, 철학을 성인 속도로 다루는 단계예요. Yumo는 N1 단어 2,794개를 포함해 N1까지 다룹니다."
        }
      ],
      "faqTitle": "만화 읽기 질문",
      "faq": [
        {
          "q": "일본어로 가장 쉬운 만화는 무엇인가요?",
          "a": "치즈 스위트 홈과 요츠바랑이 고전적인 첫 선택이에요. 일상 장면, 짧은 말풍선, 후리가나. 가나와 무료 N5 {n5}개 다음에 시작하세요."
        },
        {
          "q": "후리가나가 꼭 필요한가요?",
          "a": "처음에는 네. 아직 외우지 못한 한자를 읽고 소리와 뜻을 연결하게 해 줘요. 나중에는 후리가나 없는 작품이 한자 인식 훈련이 됩니다."
        },
        {
          "q": "Yumo가 만화 읽기에 어떻게 도움이 되나요?",
          "a": "위젯이 N5부터 N1까지 JLPT 단어를 잠금 화면에서 복습시키고, 번역기가 어려운 말풍선을 반말, 정중한 말, 격식체로 단어별 설명해요. 주 {free}회 무료 번역."
        }
      ],
      "app": {
        "title": "읽을 수 있는 단어 만들기",
        "body": "잠금 화면 무료 N5 {n5}개부터 시작하고, Yumo Pro 한 번 결제 {price}로 N5부터 N1까지 {total}개 단어를 여세요.",
        "cta": "아이폰에서 Yumo 받기"
      },
      "webCta": "웹에서 Yumo 써보기"
    },
    "anime-to-learn-japanese": {
      "title": "JLPT 수준별 일본어 공부용 애니 추천",
      "description": "JLPT 수준별 일본어 공부용 애니 추천: 일상물부터, 쓸모 있는 단어, 함정, 일본어 자막 방법과 Yumo까지.",
      "eyebrow": "수준별 애니",
      "h1": "JLPT 수준별 일본어 공부용 애니 추천",
      "linkLabel": "수준별 애니 추천",
      "intro": "애니로 일본어를 배우려면 전투 소년물보다 일상물부터 보세요. N5에서 N4는 느린 일상 대화, N3는 학교와 일 이야기, 빠른 장르 말투는 나중에요. Yumo는 에피소드 단어를 잠금 화면에 남기고 대사를 단어별로 풀어 줘요.",
      "sections": [
        {
          "h": "N5에서 N4: 느리고 일상적이고 반복 가능",
          "p": "치즈 스위트 홈과 도라에몽은 짧은 일상 문장, 가족 단어, 또렷한 반복을 써요. 아이 말투는 즐기되 따라 하지 마세요. 시로쿠마 카페와 유루캠프는 정중한 카페와 취미 단어를 잔잔한 속도로 더해요. 학습자용 추정 수준입니다."
        },
        {
          "h": "N3: 진짜 이야기, 진짜 속도",
          "p": "프리렌은 차분한 내레이션과 판타지 단어, 하이큐는 학교와 팀, 스포츠 말을 자연 속도로 들려줘요. 대사를 놓치는 건 정상이에요. 에피소드마다 5개에서 10개 문장만 남기세요."
        },
        {
          "h": "N2 이상: 동기부여용 선택",
          "p": "큰 소년물과 스파이 이야기는 동기는 강하지만 듣기는 어려워요. 속어, 사투리, 외침, 지어낸 용어. 작품 사랑으로 보고, 공부는 잔잔한 작품으로, 다시 쓸 대사는 번역기 3가지 말투로 확인하세요."
        },
        {
          "h": "배움이 되는 시청 방법",
          "p": "일본어 음성은 항상 켜세요. 필요하면 한국어 자막, 가나가 익으면 일본어 자막으로 바꾸세요. 2분에서 5분 장면을 다시 보고 몇 대사를 소리 내어 따라 하고, 반복 단어를 남기면 Yumo 위젯이 복습시켜 줘요. 합법적으로 보고, 카탈로그는 나라마다 달라요."
        },
        {
          "h": "유명 작품: 나루토, 데스노트, 드래곤볼 등",
          "p": "포켓몬은 N4에서 N3 정도, 쉽고 반복되는 대사가 많아요. 나루토, 드래곤볼, 나의 히어로 아카데미아, 귀멸의 칼날은 N3에서 N2에 가까워요. 전투 말투와 속어, 지어낸 용어가 많아요. 데스노트, 진격의 거인, 주술회전은 N2 이상, 어휘가 빽빽하거나 어두워요. 좋아해서 보고 읽되, 일상 일본어는 잔잔한 작품으로 공부하고 대사는 Yumo에서 확인하세요. 지금 뜨는 작품과 요청 작품: 카구라바치(애니는 2027년 예정, 만화 먼저), 사카모토 데이즈, 체인소 맨, 지옥락, 강철의 연금술사, 유치원 전쟁은 N3에서 N2 정도예요. 나 혼자만 레벨업은 한국 만화라 일본어는 애니 더빙으로 들어요. 블루 록, 헌터x헌터, 약사의 혼잣말, 황천의 츠가이, 블랙 클로버는 2026년 트렌드 이름이에요. 그리고 네, N1 서가도 있어요. 몬스터, 베르세르크, 빈란드 사가, 플루토는 N2에서 N1 정도, 공각기동대와 은하영웅전설은 N1, 배가본드는 애니 없는 N1 만화예요. N1은 정치, 의학, 법, 역사, 철학을 성인 속도로 다루는 단계예요. Yumo는 N1 단어 2,794개를 포함해 N1까지 다룹니다."
        }
      ],
      "faqTitle": "애니 공부 질문",
      "faq": [
        {
          "q": "JLPT N5에는 어떤 애니가 좋나요?",
          "a": "치즈 스위트 홈과 도라에몽이에요. 짧은 일상 문장과 반복. 가나와 무료 N5 {n5}개와 함께 보세요."
        },
        {
          "q": "일본어 자막을 써야 하나요?",
          "a": "가나를 읽으면 네. 소리와 가나, 한자를 연결해 줘요. 그 전에는 한국어 자막과 일본어 음성만으로도 듣기 훈련이 됩니다."
        },
        {
          "q": "Yumo에 애니가 들어 있나요?",
          "a": "아니요. Yumo에는 애니, 만화, 자막이 없습니다. 들은 단어를 위젯으로 지키고 대사를 단어별 번역기로 이해하게 도와줘요."
        }
      ],
      "app": {
        "title": "에피소드 단어 지키기",
        "body": "몇 시간마다 잠금 화면에 새 JLPT 단어, 무료 N5 {n5}개, 6개 언어 뜻. 대사는 다시 쓰기 전에 확인하세요.",
        "cta": "아이폰에서 Yumo 받기"
      },
      "webCta": "웹에서 Yumo 써보기"
    }
  },
  "vi": {
    "anime-japanese-phrases": {
      "title": "Câu thoại anime dùng được ngoài đời",
      "description": "Câu thoại và từ vựng anime tiếng Nhật theo sắc thái: dùng mọi nơi, chỉ bạn bè, chỉ trong anime, cách đọc, nghĩa và phân tích từng từ.",
      "eyebrow": "Tiếng Nhật anime",
      "h1": "Câu thoại anime dùng được ngoài đời, và câu chỉ nên nghe",
      "linkLabel": "Câu thoại anime",
      "intro": "Anime dạy tiếng Nhật thật, nhưng sắc thái quyết định tất cả: すごい (sugoi, tuyệt) và 大丈夫 (daijōbu, không sao) dùng được mọi nơi, còn おまえ (omae) và だぜ (da ze) là giọng nhân vật hư cấu. Yumo giúp kiểm tra sắc thái và ôn từ hữu ích trên màn hình khóa.",
      "sections": [
        {
          "h": "Xanh: dùng được mọi nơi",
          "p": "すごい (sugoi) tuyệt, かわいい (kawaii) dễ thương, ありがとう (arigatō) cảm ơn, がんばって (ganbatte) cố lên, 大丈夫 (daijōbu) không sao, なるほど (naruhodo) ra vậy. Từ hằng ngày, phần lớn trong JLPT N5 đến N4, N5 miễn phí trong Yumo."
        },
        {
          "h": "Vàng: chỉ giữa bạn bè",
          "p": "やばい (yabai) đỉnh hoặc thôi xong, マジで (maji de) thật á, ちょっと待って (chotto matte) chờ chút, しょうがない (shō ga nai) đành chịu. Tự nhiên với bạn bè, quá suồng sã với thầy cô, sếp hay cửa hàng."
        },
        {
          "h": "Đỏ: chỉ trong anime",
          "p": "おまえ (omae) và きさま (kisama) là cách gọi mày thô lỗ, てめえ (temee) là giọng gây sự, だぜ (da ze) là đuôi câu anh hùng, でござる (de gozaru) thuộc samurai hư cấu. Hiểu thì xem vui, nói thật thì ngượng."
        },
        {
          "h": "Kiểm tra sắc thái trước khi dùng",
          "p": "Trình dịch Yumo phân tích câu từng từ, giải thích vai trò mỗi từ và cho cùng câu ở thân mật, lịch sự, trang trọng, {free} lượt dịch miễn phí mỗi tuần. Nghe câu trong tập phim, kiểm tra sắc thái, rồi widget đưa từ hữu ích trở lại màn hình khóa."
        }
      ],
      "faqTitle": "Hỏi đáp tiếng Nhật anime",
      "faq": [
        {
          "q": "Học tiếng Nhật qua anime được không?",
          "a": "Được, cho nghe, từ hằng ngày và động lực, nếu học thêm kana và từ vựng nền theo thứ tự. Chỉ anime sẽ dạy giọng suồng sã và hư cấu, hãy kết hợp từ vựng JLPT."
        },
        {
          "q": "Vì sao tiếng Nhật anime nghe khác?",
          "a": "Nhân vật nói theo vai: anh hùng, samurai, ông lão, phản diện có đuôi câu và đại từ hiếm ngoài đời. Vì vậy Yumo cho thân mật, lịch sự, trang trọng cạnh nhau."
        },
        {
          "q": "Học từ anime nào trước?",
          "a": "Danh sách xanh: sugoi, kawaii, arigatō, ganbatte, daijōbu, naruhodo. Thường gặp, đủ lịch sự, nằm trong {n5} từ N5 miễn phí và {total} từ N5 đến N1."
        }
      ],
      "app": {
        "title": "Giữ lại từ anime hữu ích",
        "body": "Cài Yumo, widget ôn từ JLPT vài giờ một lần, bắt đầu với {n5} từ N5 miễn phí. Kiểm tra câu anime trong trình dịch trước khi nói.",
        "cta": "Tải Yumo trên iPhone"
      },
      "webCta": "Dùng thử Yumo trên web"
    },
    "read-manga-in-japanese": {
      "title": "Đọc manga tiếng Nhật: furigana cho người mới",
      "description": "Đọc manga tiếng Nhật cho người mới: furigana là gì, truyện theo trình độ JLPT thật, rút gọn trong bong bóng thoại và cách đọc từng trang với Yumo.",
      "eyebrow": "Manga tiếng Nhật",
      "h1": "Đọc manga tiếng Nhật cho người mới, furigana và trình độ thật",
      "linkLabel": "Đọc manga tiếng Nhật",
      "intro": "Không cần JLPT N2 mới bắt đầu: kana, khoảng 500 đến 800 từ và manga có furigana là đủ cho truyện đầu tiên. {n5} từ N5 miễn phí của Yumo phủ nền đó, widget ôn từ đã gặp và trình dịch phân tích bong bóng thoại gây bí.",
      "sections": [
        {
          "h": "Có furigana không nghĩa là dễ",
          "p": "Furigana là kana nhỏ cạnh kanji ghi cách đọc. Nó giải quyết việc đọc, không giải quyết từ vựng hay ngữ pháp. Shonen có furigana vẫn có thể quanh N2, truyện đời thường yên tĩnh có thể đọc quanh N4."
        },
        {
          "h": "Truyện theo trình độ ước lượng",
          "p": "Chi's Sweet Home và Yotsuba&! quanh N5 đến N4: bong bóng ngắn, đời thường, lặp lại nhiều. Takagi-san và Komi Can't Communicate gần N4 hơn. Frieren gần N3, One Piece và SPY x FAMILY gần N2 dù có furigana. Đây là ước lượng, không phải cấp chính thức."
        },
        {
          "h": "Rút gọn sách giáo khoa bỏ qua",
          "p": "Thoại manga nén ngữ pháp: てる thay ている, なきゃ là phải làm, ちゃう là lỡ làm mất. Thấy trước dạng thẻ sẽ không coi cả bong bóng là từ mới. Bí thì dán câu vào trình dịch Yumo để phân tích từng từ và 3 sắc thái."
        },
        {
          "h": "Cách đọc không kiệt sức",
          "p": "Lượt đầu đọc lấy truyện, lượt hai chỉ xem từ lặp lại. Đừng tra tất cả: đánh dấu câu, đọc tiếp, rồi kiểm tra hai ba chỗ bí. Mua bản tiếng Nhật hợp pháp, giấy hoặc ebook, chắc chắn không phải bản dịch."
        },
        {
          "h": "Những bộ nổi tiếng: Naruto, Death Note, Dragon Ball",
          "p": "Pokémon khoảng N4 đến N3, câu đơn giản và lặp lại. Naruto, Dragon Ball, My Hero Academia và Demon Slayer gần N3 đến N2: thoại chiến đấu, tiếng lóng, thuật ngữ bịa. Death Note, Attack on Titan và Jujutsu Kaisen từ N2 trở lên, từ vựng dày hoặc u tối. Xem và đọc vì đam mê, học tiếng Nhật hằng ngày bằng bộ êm hơn, và kiểm tra câu thoại trong Yumo trước khi dùng. Đang thịnh hành và được yêu cầu: Kagurabachi (anime dự kiến 2027, đọc manga trước), Sakamoto Days, Chainsaw Man, Hell's Paradise, Fullmetal Alchemist và Kindergarten Wars khoảng N3 đến N2, Solo Leveling là manhwa Hàn nên tiếng Nhật đến từ bản lồng tiếng anime, còn Blue Lock, Hunter x Hunter, The Apothecary Diaries, Daemons of the Shadow Realm và Black Clover là những cái tên xu hướng 2026. Và đúng, có kệ N1: Monster, Berserk, Vinland Saga và Pluto quanh N2 đến N1, Ghost in the Shell và Legend of the Galactic Heroes là N1, Vagabond là manga N1 không có anime. N1 nghĩa là chính trị, y học, luật, lịch sử và triết học người lớn ở tốc độ thật. Yumo phủ từ vựng đến N1, gồm 2.794 từ N1."
        }
      ],
      "faqTitle": "Hỏi đáp đọc manga",
      "faq": [
        {
          "q": "Manga tiếng Nhật nào dễ nhất?",
          "a": "Chi's Sweet Home và Yotsuba&! là lựa chọn đầu kinh điển: cảnh đời thường, bong bóng ngắn, furigana. Bắt đầu sau kana và {n5} từ N5 miễn phí."
        },
        {
          "q": "Có cần furigana không?",
          "a": "Lúc đầu có. Nó giúp đọc kanji chưa nhớ và nối âm với nghĩa. Sau này truyện không furigana luyện nhận diện kanji."
        },
        {
          "q": "Yumo giúp đọc manga thế nào?",
          "a": "Widget ôn từ JLPT N5 đến N1 trên màn hình khóa, trình dịch giải thích bong bóng khó từng từ ở thân mật, lịch sự, trang trọng, {free} lượt dịch miễn phí mỗi tuần."
        }
      ],
      "app": {
        "title": "Xây từ vựng để đọc",
        "body": "Bắt đầu với {n5} từ N5 miễn phí trên màn hình khóa, rồi mở {total} từ N5 đến N1 với Yumo Pro, mua một lần {price}.",
        "cta": "Tải Yumo trên iPhone"
      },
      "webCta": "Dùng thử Yumo trên web"
    },
    "anime-to-learn-japanese": {
      "title": "Anime học tiếng Nhật theo trình độ JLPT",
      "description": "Anime học tiếng Nhật theo trình độ JLPT: đời thường trước, từ hữu ích, bẫy thường gặp và cách xem phụ đề tiếng Nhật cùng Yumo.",
      "eyebrow": "Anime theo trình độ",
      "h1": "Anime học tiếng Nhật theo trình độ JLPT",
      "linkLabel": "Anime theo JLPT",
      "intro": "Học tiếng Nhật qua anime hãy bắt đầu bằng đời thường, không phải shonen chiến đấu: thoại hằng ngày chậm ở N5 đến N4, chuyện trường học và công việc ở N3, giọng thể loại nhanh để sau. Yumo giữ từ mỗi tập trên màn hình khóa và phân tích thoại từng từ.",
      "sections": [
        {
          "h": "N5 đến N4: chậm, đời thường, lặp lại được",
          "p": "Chi's Sweet Home và Doraemon dùng câu hằng ngày ngắn, từ gia đình và lặp lại rõ, có giọng trẻ con để thưởng thức chứ không bắt chước. Shirokuma Cafe và Yuru Camp thêm từ lịch sự quán cà phê và sở thích với nhịp nhẹ. Trình độ ước lượng cho người học."
        },
        {
          "h": "N3: truyện thật, tốc độ thật",
          "p": "Frieren có lời kể êm và từ fantasy, Haikyu!! có thoại trường học, đội và thể thao tốc độ tự nhiên. Bỏ lỡ thoại là bình thường. Giữ 5 đến 10 câu mỗi tập, không phải năm mươi."
        },
        {
          "h": "N2 trở lên: chọn vì động lực",
          "p": "Shonen lớn và truyện gián điệp tạo động lực mạnh nhưng nghe khó: tiếng lóng, phương ngữ, la hét, thuật ngữ bịa. Xem vì yêu truyện, học với truyện êm hơn, kiểm tra thoại muốn dùng lại ở 3 sắc thái."
        },
        {
          "h": "Xem sao cho thành học",
          "p": "Luôn bật tiếng Nhật. Phụ đề tiếng Việt nếu cần, phụ đề tiếng Nhật khi kana vững. Xem lại cảnh 2 đến 5 phút, nói theo vài thoại, giữ từ lặp lại và để widget Yumo ôn. Xem hợp pháp, danh mục thay đổi theo nước."
        },
        {
          "h": "Những bộ nổi tiếng: Naruto, Death Note, Dragon Ball",
          "p": "Pokémon khoảng N4 đến N3, câu đơn giản và lặp lại. Naruto, Dragon Ball, My Hero Academia và Demon Slayer gần N3 đến N2: thoại chiến đấu, tiếng lóng, thuật ngữ bịa. Death Note, Attack on Titan và Jujutsu Kaisen từ N2 trở lên, từ vựng dày hoặc u tối. Xem và đọc vì đam mê, học tiếng Nhật hằng ngày bằng bộ êm hơn, và kiểm tra câu thoại trong Yumo trước khi dùng. Đang thịnh hành và được yêu cầu: Kagurabachi (anime dự kiến 2027, đọc manga trước), Sakamoto Days, Chainsaw Man, Hell's Paradise, Fullmetal Alchemist và Kindergarten Wars khoảng N3 đến N2, Solo Leveling là manhwa Hàn nên tiếng Nhật đến từ bản lồng tiếng anime, còn Blue Lock, Hunter x Hunter, The Apothecary Diaries, Daemons of the Shadow Realm và Black Clover là những cái tên xu hướng 2026. Và đúng, có kệ N1: Monster, Berserk, Vinland Saga và Pluto quanh N2 đến N1, Ghost in the Shell và Legend of the Galactic Heroes là N1, Vagabond là manga N1 không có anime. N1 nghĩa là chính trị, y học, luật, lịch sử và triết học người lớn ở tốc độ thật. Yumo phủ từ vựng đến N1, gồm 2.794 từ N1."
        }
      ],
      "faqTitle": "Hỏi đáp anime và tiếng Nhật",
      "faq": [
        {
          "q": "Anime nào cho JLPT N5?",
          "a": "Chi's Sweet Home và Doraemon: câu hằng ngày ngắn và lặp lại. Kết hợp kana và {n5} từ N5 miễn phí."
        },
        {
          "q": "Có nên dùng phụ đề tiếng Nhật?",
          "a": "Có, khi đọc được kana. Nó nối âm, kana và kanji. Trước đó phụ đề tiếng Việt với âm tiếng Nhật vẫn luyện nghe."
        },
        {
          "q": "Yumo có anime không?",
          "a": "Không. Yumo không chứa anime, manga hay phụ đề. Nó giúp giữ từ đã nghe bằng widget và hiểu thoại bằng trình dịch từng từ."
        }
      ],
      "app": {
        "title": "Giữ từ của mỗi tập",
        "body": "Từ JLPT mới trên màn hình khóa vài giờ một lần, {n5} từ N5 miễn phí, nghĩa 6 ngôn ngữ. Kiểm tra thoại trước khi dùng lại.",
        "cta": "Tải Yumo trên iPhone"
      },
      "webCta": "Dùng thử Yumo trên web"
    }
  }
};
