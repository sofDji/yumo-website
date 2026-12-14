import type { Dictionary } from './en';

// Typed as Dictionary, so a key added to en.ts and forgotten here fails the
// build rather than silently rendering English inside a French page.
export const fr: Dictionary = {
  nav: {
    home: 'Accueil Yumo',
    links: [
      { href: '#how', label: 'Comment ça marche' },
      { href: '#features', label: 'Fonctionnalités' },
      { href: '#kana', label: 'Kana' },
      { href: '#levels', label: 'Niveaux' },
      { href: '#pricing', label: 'Tarif' },
    ],
    comingSoon: 'Bientôt disponible',
    getIphone: 'Télécharger pour iPhone',
    getAndroid: 'Télécharger pour Android',
    getApp: "Obtenir l'app",
    language: 'Langue',
  },
  cta: {
    comingSoon: 'Bientôt disponible',
    freeOn: "Gratuit sur l'App Store et Google Play",
    androidSoon: "Gratuit sur l'App Store. Bientôt sur Android.",
    iphoneSoon: 'Gratuit sur Google Play. Bientôt sur iPhone.',
    iphone: 'Télécharger pour iPhone',
    android: 'Télécharger pour Android',
  },
  appBanner: {
    label: "Obtenir l'app Yumo",
    get: 'Obtenir',
    dismiss: 'Fermer',
  },
  hero: {
    /** Inside the H1, above the headline: names the product for the brand query. */
    brandLine: "Yumo · le widget de mots japonais et traducteur",
    titleLead: 'Le japonais, appris',
    titleAccent: 'sans effort',
    lede: "Un nouveau mot japonais sur votre écran verrouillé toutes les quelques heures, avec une vraie phrase pour le voir en contexte. Entraînez-vous, écrivez-le et retenez-le sans effort.",
    ledeWithShare: "Un nouveau mot japonais sur votre écran verrouillé toutes les quelques heures, avec une vraie phrase pour le voir en contexte. Entraînez-vous, écrivez-le et, maintenant, partagez-le.",
    onStore: "sur l’App Store",
    isNew: "Nouveau : partage des mots en story",
    isNewTranslator: "Nouveau : le Traducteur",
    ledeTranslator: "Un nouveau mot japonais sur votre écran verrouillé toutes les quelques heures, et maintenant un traducteur qui vous apprend la phrase, pas seulement la réponse.",
    rated: "Noté {rating} sur 5",
  },
  how: {
    eyebrow: 'Comment ça marche',
    titleLead: 'Trois étapes, puis',
    titleAccent: 'plus rien',
    lede: "Yumo se configure une fois, puis s'oublie. L'apprentissage se fait sur les écrans que vous regardez déjà.",
    steps: [
      {
        n: '01',
        title: 'Ajoutez le widget',
        body: "Appuyez longuement sur votre écran de verrouillage ou d'accueil et posez-y Yumo. C'est toute la configuration.",
      },
      {
        n: '02',
        title: 'Choisissez votre rythme',
        body: 'Un nouveau mot toutes les 6, 12 ou 24 heures en version gratuite. Toutes les 1, 2, 3 ou 4 heures avec Pro.',
      },
      {
        n: '03',
        title: "N'y pensez plus",
        body: "Les mots arrivent pendant que vous regardez l'heure. Touchez-en un pour l'écouter, l'enregistrer ou en tracer les traits.",
      },
    ],
  },
  lockScreen: {
    eyebrow: 'Écran de verrouillage',
    titleLead: 'Appris avant même de',
    titleAccent: 'déverrouiller',
    date: 'lundi 2 novembre',
    sentence: { before: 'Le ', word: 'lundi', after: ' devrait être illégal.' },
    points: [
      {
        h: "L'écran que vous consultez le plus",
        p: "Vous regardez votre écran de verrouillage des dizaines de fois par jour sans y penser. Yumo y place un mot : la lecture se fait avant même que l'idée d'étudier vous vienne.",
      },
      {
        h: 'Une phrase d’exemple, juste là',
        p: 'Avec Yumo Pro, activez une activité en direct : chaque nouveau mot apporte une phrase d’exemple sur votre écran verrouillé, en japonais, en romaji et dans votre langue, le mot mis en évidence. Nécessite un iPhone sous iOS 17.2 ou plus récent et une connexion.',
      },
      {
        h: 'Rectangulaire ou en ligne',
        p: "L'accessoire rectangulaire affiche le kanji, sa lecture et son sens. La version en ligne se glisse à côté de l'heure, sur une seule ligne, pour un affichage presque invisible.",
      },
      {
        h: 'iPhone uniquement, et nous le disons',
        p: "Les widgets d'écran de verrouillage sont une fonctionnalité iOS. Les téléphones Android n'en ont pas : sur Android, Yumo vit sur l'écran d'accueil.",
      },
    ],
  },
  homeScreen: {
    eyebrow: "Écran d'accueil",
    titleLead: "Et sur l'écran d'où vous",
    titleAccent: 'travaillez',
    titleTail: '',
    points: [
      {
        h: 'Petit ou moyen',
        p: "Chaque widget porte son propre niveau et son propre rythme : vous pouvez afficher du N5 sur l'écran de verrouillage et du N3 sur l'écran d'accueil en même temps.",
      },
      {
        h: 'Sur Android',
        p: "Un widget d'écran d'accueil redimensionnable, qui suit le niveau et le rythme définis dans l'application. Android n'a pas de widgets d'écran de verrouillage, et Yumo ne prétend pas le contraire.",
      },
      {
        h: 'Toujours juste, toujours hors ligne',
        p: "Le mot affiché est une pure fonction de l'heure et de vos réglages. Aucun serveur ne le décide : il est identique sur chaque appareil et fonctionne en mode avion.",
      },
    ],
  },
  translator: {
    eyebrow: "Nouveau · Traducteur",
    titleLead: "Votre interprète",
    titleAccent: "de poche",
    lede: "Écrivez ou dites une phrase dans votre langue et obtenez un japonais naturel, avec les kanji, les kana et le romaji. Puis voyez comment elle est construite, mot à mot. Ça marche aussi dans l'autre sens, du japonais vers votre langue.",
    shots: [
      { alt: "Une phrase traduite en japonais, avec sa lecture et son romaji", caption: "Votre phrase, en japonais naturel" },
      { alt: "Un mot de la phrase expliqué : sa lecture, son sens et son rôle", caption: "Chaque mot : ce qu'il veut dire et pourquoi il est là" },
      { alt: "La même phrase en japonais familier, poli et soutenu", caption: "Familier, poli ou soutenu" },
    ],
    cards: [
      { title: "Mot à mot", body: "Touchez un mot pour voir son sens et son rôle dans la phrase. Un verbe est découpé en morceaux." },
      { title: "Trois tons", body: "La même phrase en familier, poli ou soutenu, et quand utiliser chacun." },
      { title: "Des exemples, puis Essayer", body: "Des phrases d'exemple à votre niveau pour chaque mot, puis écrivez la vôtre et recevez une chose à corriger." },
    ],
    free: "{n} traductions gratuites chaque semaine",
    fine: "Connexion gratuite avec Apple ou Google · connexion internet nécessaire",
  },
  features: {
    eyebrow: 'Fonctionnalités',
    titleLead: 'Petite application,',
    titleAccent: 'riche',
    titleTail: '',
    lede: "Tout ce qui suit fonctionne sans compte, sans connexion, et sans rien envoyer nulle part.",
    items: [
      {
        id: 'strokes',
        title: 'Tracez les traits',
        body: "Entraînez-vous à écrire les kanji et les kana, ordre des traits guidé par KanjiVG.",
      },
      {
        id: 'audio',
        title: 'Écoutez chaque mot',
        body: "Prononciation par la voix japonaise de votre appareil. Aucun téléchargement, aucun streaming.",
      },
      {
        id: 'favourites',
        title: 'Gardez ce qui compte',
        body: 'Conservez les mots à revoir ; ils restent sur votre appareil.',
      },
      {
        id: 'languages',
        title: 'Six langues de traduction',
        body: "Anglais, français, allemand, espagnol, coréen et vietnamien, tous inclus dans l'application.",
      },
      {
        id: 'browse',
        title: 'Parcourez le dictionnaire',
        body: 'Plus de 8 000 mots avec lectures et traductions. N5 en version gratuite, tous les niveaux avec Pro.',
      },
      {
        id: 'themes',
        title: 'Thèmes',
        body: 'Clair, sombre ou système, plus les couleurs, la transparence et la couleur du texte du widget avec Pro.',
      },
      {
        id: 'notifications',
        title: 'Notifications, même rythme',
        body: 'Notifications de mots optionnelles, au rythme du widget, programmées localement.',
      },
      {
        id: 'offline',
        title: "Un dictionnaire hors ligne",
        body: "Tous les mots sont dans l'app : apprendre ne demande aucune connexion. Seul le Traducteur passe par internet.",
      },
    ],
  },
  kana: {
    eyebrow: 'Kana',
    titleLead: 'Commencez là où le japonais',
    titleAccent: 'commence',
    tabTitle: 'Pratique',
    hiragana: 'Hiragana',
    katakana: 'Katakana',
    basic: 'De base',
    points: [
      {
        h: 'Les deux alphabets, tous les kana',
        p: 'Hiragana et katakana côte à côte : les {basic} caractères de base, {dakuten} avec dakuten et handakuten, et {combo} combinaisons, chacun avec son romaji.',
      },
      {
        h: "Touchez-en un pour l'écrire",
        p: "Chaque caractère ouvre un entraînement à l'ordre des traits, de あ à ヲ. Les combinaisons comme きゃ se travaillent caractère par caractère.",
      },
      {
        h: 'Gratuit pour tous',
        p: "Les tableaux des kana, en haut de l'onglet Pratique, font partie de la version gratuite. Pas de Pro, pas de compte, et ils fonctionnent hors ligne comme le reste de Yumo.",
      },
    ],
  },
  levels: {
    eyebrow: 'Niveaux',
    titleLead: 'Du N5 au N1, ou laissez-le',
    titleAccent: 'progresser',
    lede: "Les {total} mots, classés par niveau JLPT. Yumo vous lance en mode Auto au N5 ; avec Yumo Pro, il vous fait monter au fil des jours, en réintroduisant les mots précédents pour les réviser. Ou choisissez un niveau et restez-y.",
    words: '{n} mots',
    // The reference page is English-only, so the marker rides on the button —
    // the thing actually being clicked — rather than through footer.englishOnly.
    reference: {
      title: 'Voir toute la liste N5',
      body: 'Les {n} mots du niveau par lequel tout le monde commence — en lecture libre, sans compte, sans rien à installer.',
      cta: 'Parcourir le vocabulaire N5',
    },
    blurbs: {
      n5: 'Les 719 premiers mots. Tout est inclus dans la version gratuite.',
      n4: 'Les verbes et adjectifs du quotidien, ceux que vous entendrez vraiment.',
      n3: 'Le niveau charnière, et le plus grand saut de vocabulaire.',
      n2: 'Le japonais de la presse et du travail.',
      n1: "La longue traîne — 2 794 mots que la plupart des cours n'atteignent jamais.",
    },
  },
  browse: {
    eyebrow: 'Dictionnaire',
    titleLead: 'Tout le dictionnaire,',
    titleAccent: 'consultable',
    tabTitle: 'Dictionnaire',
    searchPlaceholder: 'Rechercher kanji, kana, romaji, sens…',
    all: 'Tous',
    points: [
      {
        h: 'Cherchez comme le mot vous revient',
        p: 'Recherchez parmi {total} mots par kanji, kana, romaji ou sens. Chaque entrée porte sa lecture, son romaji, son niveau JLPT et ses traductions en anglais, français, allemand, espagnol, coréen et vietnamien.',
      },
      {
        h: 'N5 gratuit, tous les niveaux avec Pro',
        p: 'En version gratuite, le dictionnaire couvre le N5 — {n5} mots. Yumo Pro ouvre tous les niveaux au-dessus.',
      },
      {
        h: 'Hors ligne, comme le reste de Yumo',
        p: "Tout est embarqué dans l'application : la recherche fonctionne sans aucune connexion.",
      },
    ],
  },
  pricing: {
    eyebrow: 'Tarif',
    titleLead: "Gratuit pour commencer,",
    titleAccent: "à vous pour toujours",
    lede: "Yumo Pro reste un achat unique, à vous pour toujours. Pro+ est le seul abonnement, et seulement pour des traductions illimitées.",
    freeName: 'Gratuit',
    proName: 'Yumo Pro',
    once: 'une fois',
    free: [
      'Vocabulaire N5 — {n5} mots',
      'Un nouveau mot toutes les 6, 12 ou 24 heures',
      "Widgets écran de verrouillage et écran d'accueil",
      'Tableau des hiragana et katakana',
      'Prononciation et tracé des traits',
      'Favoris, notifications et thèmes',
      "{free} traductions par semaine",
    ],
    pro: [
      'Tous les niveaux, du N5 au N1 — les {total} mots',
      'Un nouveau mot toutes les 1, 2, 3 ou 4 heures',
      'Des phrases d’exemple sur l’écran verrouillé (iPhone)',
      'Le parcours Auto, du N5 au N1',
      'Le dictionnaire complet',
      'Couleurs, transparence et couleur du texte du widget',
    ],
    plus: {
      name: "Pro+",
      tag: "Traducteur",
      month: "/ mois",
      monthly: "mensuel",
      yearly: "annuel",
      orYearly: "ou {price} par an, deux mois offerts",
      cancel: "Résiliable à tout moment dans les réglages de votre compte Apple.",
      items: [
        "Traductions illimitées, dans les deux sens (usage raisonnable)",
        "Chaque phrase décomposée, mot à mot",
        "Ton, exemples et Essayer",
      ],
      creditsLead: "Pas prêt pour un abonnement ? Des packs de crédits qui n'expirent jamais :",
      credits: "{n} crédits",
      each: "{price} l'unité",
    },
  },
  privacy: {
    eyebrow: 'Confidentialité',
    titleLead: "Elle ne demande",
    titleAccent: "presque rien",
    lede: "Aucun profil, aucune publicité. Les mots, le widget et l'entraînement marchent sans compte ; seul le Traducteur en demande un.",
    claims: [
      {
        title: "Un compte seulement pour traduire",
        body: "Connexion avec Apple ou Google, uniquement pour le Traducteur. Vos traductions gratuites, votre historique et vos achats suivent le compte, que vous pouvez supprimer à tout moment dans les Réglages.",
      },
      {
        title: "Votre phrase, rien d'autre",
        body: "Les phrases sont traduites par Claude, l'IA d'Anthropic. Le serveur de Yumo ne lui envoie que la phrase, rien qui vous identifie.",
      },
      {
        title: "Aucun pistage",
        body: "Aucune statistique d'usage, aucun rapport de plantage, aucun identifiant publicitaire. Rien ne vous suit d'une app à l'autre.",
      },
      {
        title: "Un dictionnaire hors ligne",
        body: "Tous les mots sont dans l'app et marchent en mode avion. Vos mots enregistrés et votre progression restent sur votre téléphone.",
      },
    ],
    exceptionBefore:
      "Ce qui quitte aussi votre téléphone : un achat de Yumo Pro, Pro+ ou de crédits passe par Apple (ou, sur le web, par Stripe, qui encaisse le paiement par carte) et par RevenueCat, qui le valide pour que vous puissiez le restaurer ; les notifications facultatives Nouveautés passent par OneSignal, qui reçoit le jeton de notification de votre appareil ; et la Phrase sur l'écran verrouillé (Yumo Pro) envoie votre langue, votre fuseau horaire et vos réglages de mots au serveur de Yumo. Tout est détaillé dans la ",
    exceptionLink: 'politique de confidentialité',
    exceptionAfter: ' (en anglais).',
  },
  faq: {
    eyebrow: 'Questions',
    title: 'Avant de demander',
    playSoon: "Pas encore : nous travaillons sur la version Android, qui n'est pas encore sur Google Play.",
    // Fills {platforms} in the first answer: Android joins it once Play lists the app.
    platforms: 'iPhone et Android',
    platformsSoon: 'iPhone et sur le web, avec une version Android en préparation',
    // Fills {web} in the Android answer once lib/site has WEB_APP_URL.
    webApp: "En attendant, sur un téléphone Android, vous pouvez utiliser Yumo sur le web, sur {url} : le Traducteur, le dictionnaire, les tableaux des kana et l'entraînement.",
    items: [
      {
        q: "Qu'est-ce que Yumo ?",
        a: "Yumo est une application pour apprendre le japonais, sur {platforms}. Son widget affiche un nouveau mot japonais sur votre écran verrouillé ou d'accueil toutes les quelques heures, et son Traducteur transforme n'importe quelle phrase en japonais naturel et l'explique mot à mot. Le niveau N5 et {free} traductions par semaine sont gratuits ; un achat unique de {price} pour Yumo Pro débloque les {total} mots, du N5 au N1, et Pro+ rend les traductions illimitées.",
      },
      {
        q: "Comment marche le Traducteur ?",
        a: "Écrivez ou dites une phrase en français, anglais, allemand, espagnol, coréen ou vietnamien, ou en japonais, et Yumo vous donne la traduction avec les kanji, les kana et le romaji. Puis il décompose la phrase mot à mot, la montre en trois tons et vous donne des exemples pour vous entraîner.",
      },
      {
        q: "Faut-il un compte ?",
        a: "Seulement pour le Traducteur : une connexion gratuite avec Apple ou Google, pour que vos traductions gratuites et votre historique vous suivent. Les mots, le widget, les kana et l'entraînement marchent sans compte.",
      },
      {
        q: "Combien de traductions sont gratuites ?",
        a: "{free} par semaine, remises à zéro le lundi. Pro+ les rend illimitées, ou vous pouvez acheter des packs de crédits qui n'expirent jamais.",
      },
      {
        q: "Yumo marche-t-il toujours hors ligne ?",
        a: "Oui. Le dictionnaire, le widget, les kana et l'entraînement marchent hors ligne. Le Traducteur et la Phrase sur l'écran verrouillé ont besoin d'une connexion.",
      },
      {
        q: 'Puis-je apprendre les hiragana et les katakana ?',
        a: "Oui. Les tableaux des kana, en haut de l'onglet Pratique, présentent les deux alphabets avec leur romaji — caractères de base, dakuten et handakuten, et combinaisons — et toucher un kana ouvre l'entraînement à l'ordre des traits. C'est gratuit, sans achat de Yumo Pro.",
      },
      {
        q: "Pourquoi le mot n'a-t-il pas changé ?",
        a: "Yumo tourne à un rythme fixe — toutes les 6, 12 ou 24 heures en gratuit, ou toutes les 1 à 4 heures avec Pro. Entre deux, le mot reste. C'est voulu : un mot vu pendant quelques heures est un mot retenu.",
      },
      {
        q: 'Est-ce que ça marche sur Android ?',
        a: "{playSoon} {web} Sur Android, Yumo est un widget d'écran d'accueil : les téléphones Android n'ont pas de widgets d'écran de verrouillage, cette partie reste réservée à l'iPhone.",
      },
      {
        q: 'Yumo Pro est-il un abonnement ?',
        a: "Non. C'est un achat unique lié à votre compte App Store ou Google Play, restaurable sur tous les appareils où vous êtes connecté. Pro+, pour des traductions illimitées, est le seul abonnement, résiliable à tout moment.",
      },
      {
        q: "Yumo est-il gratuit ?",
        a: "Oui. Le widget, les mots N5, le tableau des hiragana et katakana et {free} traductions par semaine sont gratuits, sans compte sauf pour le Traducteur. Vous ne payez que si vous voulez plus.",
      },
      {
        q: "Combien coûte Yumo Pro ?",
        a: "Yumo Pro est un achat unique de {price} qui débloque les {total} mots du N5 au N1. Pro+, pour des traductions illimitées, est un abonnement séparé, mensuel ou annuel.",
      },
      {
        q: "Je n'entends rien quand je touche le haut-parleur.",
        a: "Yumo utilise la voix japonaise intégrée à votre appareil. Si aucune n'est installée, ajoutez-en une dans les réglages d'accessibilité — sur iPhone dans Contenu énoncé, sur Android dans Synthèse vocale.",
      },
      {
        q: 'Comment obtenir un remboursement ?',
        a: 'Pour un achat fait dans l’app, les remboursements sont gérés par Apple et Google, pas par nous : utilisez reportaproblem.apple.com, ou votre historique de commandes Google Play. Pour un achat fait sur le web (app.yumo.lol), écrivez-nous avec l’adresse e-mail de votre reçu.',
      },
    ],
  },
  reviews: {
    titleLead: "Les gens",
    titleAccent: "aiment",
    titleEnd: "vraiment",
    translatedFrom: "Traduit de {language}",
    languages: { en: "l’anglais", fr: "français", de: '', es: '', ko: '', vi: '' },
    prev: "Avis précédent",
    next: "Avis suivant",
  },
  story: {
    eyebrow: "Nouveau · Story maker",
    titleLead: "Un mot appris ?",
    titleAccent: "Postez-le.",
    lede: "Transformez n’importe quel mot en story Instagram. Choisissez une photo, cadrez-la, puis choisissez le format et la couleur.",
    caption: "apprends le japonais avec Yumo",
  },
  footer: {
    tagline: "Le japonais, sans ouvrir d'application.",
    support: 'Assistance',
    jlpt: 'Liste de mots N5',
    privacy: 'Confidentialité',
    terms: 'Conditions',
    contact: 'Contact',
    social: 'Yumo sur {network}',
    englishOnly: ' (EN)',
    attribution:
      '© 2026 Yumo par SofDji. Diagrammes d’ordre des traits © KanjiVG (Ulrich Apel), CC BY-SA 4.0. Les traductions française, allemande et espagnole intègrent des données de JMdict/EDICT (EDRDG), utilisées sous licence CC BY-SA 4.0.',
  },
  meta: {
    title: "Yumo : apprendre le japonais — traducteur et widget",
    description:
      "Yumo affiche un nouveau mot japonais sur votre écran verrouillé, et son traducteur IA explique chaque phrase mot à mot. Plus de 8 000 mots, du N5 au N1.",
    ogDescription:
      "Un nouveau mot japonais toutes les quelques heures, et un traducteur qui vous apprend la phrase. Plus de 8 000 mots, du N5 au N1.",
  },
};
