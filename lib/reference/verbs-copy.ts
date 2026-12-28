// Copy and data for /japanese-verbs in every locale.
//
// Intent: japanese verbs, japanese verb conjugation, verbes japonais,
// conjugaison japonaise, japanische Verben, verbos japoneses, 일본어 동사,
// động từ tiếng Nhật. This page owns verb groups and forms only:
// japanese-grammar keeps particles and sentence structure, jlpt-vocabulary
// and jlpt/n5 keep the level lists, and this page links into all of them.
// Every Japanese form carries its romaji and, for the dictionary form, its
// meaning in the page language directly underneath.
import type { Locale } from '../i18n/locales';
import type { LearnCopy } from './learn-copy';

export type VerbGroup = 1 | 2 | 3;

export interface Verb {
  jp: string;
  romaji: string;
  group: VerbGroup;
  te: string;
  teRomaji: string;
  nai: string;
  naiRomaji: string;
  ta: string;
  taRomaji: string;
  meaning: Record<Locale, string>;
}

// jp, romaji, group, te, teRomaji, nai, naiRomaji, ta, taRomaji,
// then the meaning in en, fr, de, es, ko, vi.
type RawVerb = [string, string, VerbGroup, string, string, string, string, string, string, string, string, string, string, string, string];

const RAW: RawVerb[] = [
  ['する', 'suru', 3, 'して', 'shite', 'しない', 'shinai', 'した', 'shita', 'to do', 'faire', 'tun, machen', 'hacer', '하다', 'làm'],
  ['来る', 'kuru', 3, '来て', 'kite', '来ない', 'konai', '来た', 'kita', 'to come', 'venir', 'kommen', 'venir', '오다', 'đến'],
  ['行く', 'iku', 1, '行って', 'itte', '行かない', 'ikanai', '行った', 'itta', 'to go', 'aller', 'gehen', 'ir', '가다', 'đi'],
  ['帰る', 'kaeru', 1, '帰って', 'kaette', '帰らない', 'kaeranai', '帰った', 'kaetta', 'to go home', 'rentrer', 'nach Hause gehen', 'volver a casa', '돌아가다', 'về nhà'],
  ['食べる', 'taberu', 2, '食べて', 'tabete', '食べない', 'tabenai', '食べた', 'tabeta', 'to eat', 'manger', 'essen', 'comer', '먹다', 'ăn'],
  ['飲む', 'nomu', 1, '飲んで', 'nonde', '飲まない', 'nomanai', '飲んだ', 'nonda', 'to drink', 'boire', 'trinken', 'beber', '마시다', 'uống'],
  ['見る', 'miru', 2, '見て', 'mite', '見ない', 'minai', '見た', 'mita', 'to see, to watch', 'voir, regarder', 'sehen, schauen', 'ver, mirar', '보다', 'xem, nhìn'],
  ['聞く', 'kiku', 1, '聞いて', 'kiite', '聞かない', 'kikanai', '聞いた', 'kiita', 'to listen, to ask', 'écouter, demander', 'hören, fragen', 'escuchar, preguntar', '듣다, 묻다', 'nghe, hỏi'],
  ['話す', 'hanasu', 1, '話して', 'hanashite', '話さない', 'hanasanai', '話した', 'hanashita', 'to speak', 'parler', 'sprechen', 'hablar', '말하다', 'nói'],
  ['読む', 'yomu', 1, '読んで', 'yonde', '読まない', 'yomanai', '読んだ', 'yonda', 'to read', 'lire', 'lesen', 'leer', '읽다', 'đọc'],
  ['書く', 'kaku', 1, '書いて', 'kaite', '書かない', 'kakanai', '書いた', 'kaita', 'to write', 'écrire', 'schreiben', 'escribir', '쓰다', 'viết'],
  ['買う', 'kau', 1, '買って', 'katte', '買わない', 'kawanai', '買った', 'katta', 'to buy', 'acheter', 'kaufen', 'comprar', '사다', 'mua'],
  ['会う', 'au', 1, '会って', 'atte', '会わない', 'awanai', '会った', 'atta', 'to meet', 'rencontrer', 'treffen', 'encontrarse con', '만나다', 'gặp'],
  ['知る', 'shiru', 1, '知って', 'shitte', '知らない', 'shiranai', '知った', 'shitta', 'to know', 'savoir, connaître', 'wissen, kennen', 'saber, conocer', '알다', 'biết'],
  ['思う', 'omou', 1, '思って', 'omotte', '思わない', 'omowanai', '思った', 'omotta', 'to think', 'penser', 'denken', 'pensar, creer', '생각하다', 'nghĩ'],
  ['作る', 'tsukuru', 1, '作って', 'tsukutte', '作らない', 'tsukuranai', '作った', 'tsukutta', 'to make', 'faire, fabriquer', 'machen, herstellen', 'hacer, crear', '만들다', 'làm, tạo ra'],
  ['使う', 'tsukau', 1, '使って', 'tsukatte', '使わない', 'tsukawanai', '使った', 'tsukatta', 'to use', 'utiliser', 'benutzen', 'usar', '쓰다, 사용하다', 'dùng'],
  ['働く', 'hataraku', 1, '働いて', 'hataraite', '働かない', 'hatarakanai', '働いた', 'hataraita', 'to work', 'travailler', 'arbeiten', 'trabajar', '일하다', 'làm việc'],
  ['遊ぶ', 'asobu', 1, '遊んで', 'asonde', '遊ばない', 'asobanai', '遊んだ', 'asonda', 'to play', 'jouer', 'spielen', 'jugar', '놀다', 'chơi'],
  ['泳ぐ', 'oyogu', 1, '泳いで', 'oyoide', '泳がない', 'oyoganai', '泳いだ', 'oyoida', 'to swim', 'nager', 'schwimmen', 'nadar', '수영하다', 'bơi'],
  ['走る', 'hashiru', 1, '走って', 'hashitte', '走らない', 'hashiranai', '走った', 'hashitta', 'to run', 'courir', 'laufen, rennen', 'correr', '달리다', 'chạy'],
  ['歩く', 'aruku', 1, '歩いて', 'aruite', '歩かない', 'arukanai', '歩いた', 'aruita', 'to walk', 'marcher', 'zu Fuß gehen', 'caminar', '걷다', 'đi bộ'],
  ['起きる', 'okiru', 2, '起きて', 'okite', '起きない', 'okinai', '起きた', 'okita', 'to wake up', 'se réveiller, se lever', 'aufwachen, aufstehen', 'despertarse, levantarse', '일어나다', 'thức dậy'],
  ['寝る', 'neru', 2, '寝て', 'nete', '寝ない', 'nenai', '寝た', 'neta', 'to sleep, to go to bed', 'dormir, se coucher', 'schlafen, ins Bett gehen', 'dormir, acostarse', '자다', 'ngủ'],
  ['教える', 'oshieru', 2, '教えて', 'oshiete', '教えない', 'oshienai', '教えた', 'oshieta', 'to teach, to tell', 'enseigner, dire', 'lehren, sagen', 'enseñar, decir', '가르치다, 알려 주다', 'dạy, cho biết'],
  ['習う', 'narau', 1, '習って', 'naratte', '習わない', 'narawanai', '習った', 'naratta', 'to learn', 'apprendre', 'lernen', 'aprender', '배우다', 'học'],
  ['忘れる', 'wasureru', 2, '忘れて', 'wasurete', '忘れない', 'wasurenai', '忘れた', 'wasureta', 'to forget', 'oublier', 'vergessen', 'olvidar', '잊다', 'quên'],
  ['覚える', 'oboeru', 2, '覚えて', 'oboete', '覚えない', 'oboenai', '覚えた', 'oboeta', 'to remember, to memorise', 'retenir, mémoriser', 'sich merken', 'recordar, memorizar', '외우다, 기억하다', 'nhớ, ghi nhớ'],
  ['開ける', 'akeru', 2, '開けて', 'akete', '開けない', 'akenai', '開けた', 'aketa', 'to open', 'ouvrir', 'öffnen', 'abrir', '열다', 'mở'],
  ['閉める', 'shimeru', 2, '閉めて', 'shimete', '閉めない', 'shimenai', '閉めた', 'shimeta', 'to close', 'fermer', 'schließen', 'cerrar', '닫다', 'đóng'],
  ['出る', 'deru', 2, '出て', 'dete', '出ない', 'denai', '出た', 'deta', 'to go out, to leave', 'sortir', 'hinausgehen', 'salir', '나가다', 'ra ngoài'],
  ['入る', 'hairu', 1, '入って', 'haitte', '入らない', 'hairanai', '入った', 'haitta', 'to enter', 'entrer', 'eintreten', 'entrar', '들어가다', 'vào'],
  ['座る', 'suwaru', 1, '座って', 'suwatte', '座らない', 'suwaranai', '座った', 'suwatta', 'to sit', "s'asseoir", 'sitzen, sich setzen', 'sentarse', '앉다', 'ngồi'],
  ['立つ', 'tatsu', 1, '立って', 'tatte', '立たない', 'tatanai', '立った', 'tatta', 'to stand', 'se lever, être debout', 'stehen, aufstehen', 'ponerse de pie', '서다', 'đứng'],
  ['止まる', 'tomaru', 1, '止まって', 'tomatte', '止まらない', 'tomaranai', '止まった', 'tomatta', 'to stop', "s'arrêter", 'anhalten, stehen bleiben', 'pararse, detenerse', '멈추다', 'dừng lại'],
  ['始まる', 'hajimaru', 1, '始まって', 'hajimatte', '始まらない', 'hajimaranai', '始まった', 'hajimatta', 'to begin', 'commencer', 'beginnen', 'empezar', '시작되다', 'bắt đầu'],
  ['終わる', 'owaru', 1, '終わって', 'owatte', '終わらない', 'owaranai', '終わった', 'owatta', 'to finish, to end', 'finir, se terminer', 'enden', 'terminar', '끝나다', 'kết thúc'],
  ['分かる', 'wakaru', 1, '分かって', 'wakatte', '分からない', 'wakaranai', '分かった', 'wakatta', 'to understand', 'comprendre', 'verstehen', 'entender', '알다, 이해하다', 'hiểu'],
  ['ある', 'aru', 1, 'あって', 'atte', 'ない', 'nai', 'あった', 'atta', 'to exist (things)', 'exister, il y a (choses)', 'sein, es gibt (Dinge)', 'haber, existir (cosas)', '있다 (사물)', 'có (đồ vật)'],
  ['いる', 'iru', 2, 'いて', 'ite', 'いない', 'inai', 'いた', 'ita', 'to exist (people, animals)', 'exister, il y a (personnes)', 'sein, es gibt (Personen)', 'estar, existir (personas)', '있다 (사람, 동물)', 'có (người, động vật)'],
  ['なる', 'naru', 1, 'なって', 'natte', 'ならない', 'naranai', 'なった', 'natta', 'to become', 'devenir', 'werden', 'convertirse en', '되다', 'trở thành'],
  ['できる', 'dekiru', 2, 'できて', 'dekite', 'できない', 'dekinai', 'できた', 'dekita', 'to be able to do', 'pouvoir faire', 'können, schaffen', 'poder hacer', '할 수 있다', 'có thể làm'],
  ['持つ', 'motsu', 1, '持って', 'motte', '持たない', 'motanai', '持った', 'motta', 'to hold, to have', 'tenir, avoir', 'halten, haben', 'tener, sostener', '들다, 가지다', 'cầm, có'],
  ['置く', 'oku', 1, '置いて', 'oite', '置かない', 'okanai', '置いた', 'oita', 'to put, to place', 'poser, mettre', 'legen, stellen', 'poner, colocar', '놓다', 'đặt, để'],
  ['取る', 'toru', 1, '取って', 'totte', '取らない', 'toranai', '取った', 'totta', 'to take', 'prendre', 'nehmen', 'tomar, coger', '집다, 받다', 'lấy'],
  ['渡す', 'watasu', 1, '渡して', 'watashite', '渡さない', 'watasanai', '渡した', 'watashita', 'to hand over', 'donner, remettre', 'übergeben', 'entregar', '건네다', 'đưa, trao'],
  ['借りる', 'kariru', 2, '借りて', 'karite', '借りない', 'karinai', '借りた', 'karita', 'to borrow', 'emprunter', 'ausleihen (nehmen)', 'pedir prestado', '빌리다', 'mượn'],
  ['貸す', 'kasu', 1, '貸して', 'kashite', '貸さない', 'kasanai', '貸した', 'kashita', 'to lend', 'prêter', 'verleihen', 'prestar', '빌려주다', 'cho mượn'],
  ['洗う', 'arau', 1, '洗って', 'aratte', '洗わない', 'arawanai', '洗った', 'aratta', 'to wash', 'laver', 'waschen', 'lavar', '씻다', 'rửa, giặt'],
  ['歌う', 'utau', 1, '歌って', 'utatte', '歌わない', 'utawanai', '歌った', 'utatta', 'to sing', 'chanter', 'singen', 'cantar', '노래하다', 'hát'],
];

export const VERBS: Verb[] = RAW.map(([jp, romaji, group, te, teRomaji, nai, naiRomaji, ta, taRomaji, en, fr, de, es, ko, vi]) => ({
  jp, romaji, group, te, teRomaji, nai, naiRomaji, ta, taRomaji,
  meaning: { en, fr, de, es, ko, vi },
}));

export interface VerbUi {
  tableTitle: string;
  tableIntro: string;
  searchLabel: string;
  searchPlaceholder: string;
  all: string;
  group: string;
  groups: [string, string, string];
  verb: string;
  teForm: string;
  negative: string;
  past: string;
  results: string;
  none: string;
  examplesTitle: string;
  examplesIntro: string;
  nextTitle: string;
  next: { path: string; label: string }[];
}

export const VERB_UI: Record<Locale, VerbUi> = {
  en: {
    tableTitle: '50 essential Japanese verbs',
    tableIntro: 'Search by Japanese, romaji or meaning, or filter by group. Each verb shows its te form, its negative and its past, the three forms you need first.',
    searchLabel: 'Search a verb',
    searchPlaceholder: 'Search nomu, drink, 飲む…',
    all: 'All groups',
    group: 'Group',
    groups: ['Group 1 (godan)', 'Group 2 (ichidan)', 'Group 3 (irregular)'],
    verb: 'Verb', teForm: 'Te form', negative: 'Negative', past: 'Past',
    results: 'verbs',
    none: 'No verb matches your search.',
    examplesTitle: 'Verbs in real sentences',
    examplesIntro: 'The verb always comes last. Read each sentence word by word, then try your own in the translator.',
    nextTitle: 'Keep going',
    next: [
      { path: 'japanese-grammar', label: 'Japanese grammar and particles' },
      { path: 'jlpt-vocabulary', label: 'JLPT vocabulary by level' },
      { path: 'japanese-flashcards', label: 'Japanese flashcards' },
      { path: 'japanese-translator', label: 'Japanese translator' },
    ],
  },
  fr: {
    tableTitle: '50 verbes japonais essentiels',
    tableIntro: 'Cherche par japonais, romaji ou traduction, ou filtre par groupe. Chaque verbe donne sa forme en te, sa forme négative et son passé, les trois formes à connaître en premier.',
    searchLabel: 'Chercher un verbe',
    searchPlaceholder: 'Chercher nomu, boire, 飲む…',
    all: 'Tous les groupes',
    group: 'Groupe',
    groups: ['Groupe 1 (godan)', 'Groupe 2 (ichidan)', 'Groupe 3 (irréguliers)'],
    verb: 'Verbe', teForm: 'Forme en te', negative: 'Négative', past: 'Passé',
    results: 'verbes',
    none: 'Aucun verbe ne correspond à ta recherche.',
    examplesTitle: 'Les verbes dans de vraies phrases',
    examplesIntro: 'Le verbe vient toujours en dernier. Lis chaque phrase mot à mot, puis essaie la tienne dans le traducteur.',
    nextTitle: 'Continuer',
    next: [
      { path: 'japanese-grammar', label: 'Grammaire et particules japonaises' },
      { path: 'jlpt-vocabulary', label: 'Vocabulaire JLPT par niveau' },
      { path: 'japanese-flashcards', label: 'Flashcards de japonais' },
      { path: 'japanese-translator', label: 'Traducteur japonais' },
    ],
  },
  de: {
    tableTitle: '50 wichtige japanische Verben',
    tableIntro: 'Suche nach Japanisch, Romaji oder Bedeutung, oder filtere nach Gruppe. Jedes Verb zeigt te-Form, Verneinung und Vergangenheit, die drei Formen, die du zuerst brauchst.',
    searchLabel: 'Verb suchen',
    searchPlaceholder: 'nomu, trinken, 飲む suchen…',
    all: 'Alle Gruppen',
    group: 'Gruppe',
    groups: ['Gruppe 1 (Godan)', 'Gruppe 2 (Ichidan)', 'Gruppe 3 (unregelmäßig)'],
    verb: 'Verb', teForm: 'te-Form', negative: 'Verneinung', past: 'Vergangenheit',
    results: 'Verben',
    none: 'Kein Verb passt zu deiner Suche.',
    examplesTitle: 'Verben in echten Sätzen',
    examplesIntro: 'Das Verb kommt immer zuletzt. Lies jeden Satz Wort für Wort und probiere dann deinen eigenen im Übersetzer.',
    nextTitle: 'Weiter geht es',
    next: [
      { path: 'japanese-grammar', label: 'Japanische Grammatik und Partikeln' },
      { path: 'jlpt-vocabulary', label: 'JLPT-Vokabeln nach Level' },
      { path: 'japanese-flashcards', label: 'Japanisch Karteikarten' },
      { path: 'japanese-translator', label: 'Japanisch Übersetzer' },
    ],
  },
  es: {
    tableTitle: '50 verbos japoneses esenciales',
    tableIntro: 'Busca por japonés, romaji o significado, o filtra por grupo. Cada verbo muestra su forma te, su negativa y su pasado, las tres formas que necesitas primero.',
    searchLabel: 'Buscar un verbo',
    searchPlaceholder: 'Buscar nomu, beber, 飲む…',
    all: 'Todos los grupos',
    group: 'Grupo',
    groups: ['Grupo 1 (godan)', 'Grupo 2 (ichidan)', 'Grupo 3 (irregulares)'],
    verb: 'Verbo', teForm: 'Forma te', negative: 'Negativa', past: 'Pasado',
    results: 'verbos',
    none: 'Ningún verbo coincide con tu búsqueda.',
    examplesTitle: 'Verbos en frases reales',
    examplesIntro: 'El verbo va siempre al final. Lee cada frase palabra por palabra y luego prueba la tuya en el traductor.',
    nextTitle: 'Seguir aprendiendo',
    next: [
      { path: 'japanese-grammar', label: 'Gramática y partículas japonesas' },
      { path: 'jlpt-vocabulary', label: 'Vocabulario JLPT por nivel' },
      { path: 'japanese-flashcards', label: 'Tarjetas de japonés' },
      { path: 'japanese-translator', label: 'Traductor de japonés' },
    ],
  },
  ko: {
    tableTitle: '꼭 알아야 할 일본어 동사 50개',
    tableIntro: '일본어, 로마자, 뜻으로 검색하거나 그룹으로 걸러 보세요. 동사마다 て형, 부정형, 과거형을 보여 줘요. 먼저 익혀야 할 세 가지 형태예요.',
    searchLabel: '동사 검색',
    searchPlaceholder: 'nomu, 마시다, 飲む 검색…',
    all: '모든 그룹',
    group: '그룹',
    groups: ['1그룹 (5단)', '2그룹 (1단)', '3그룹 (불규칙)'],
    verb: '동사', teForm: 'て형', negative: '부정형', past: '과거형',
    results: '개 동사',
    none: '검색과 맞는 동사가 없어요.',
    examplesTitle: '실제 문장 속 동사',
    examplesIntro: '동사는 항상 맨 뒤에 와요. 문장을 단어별로 읽어 보고, 번역기에서 내 문장도 해 보세요.',
    nextTitle: '이어서 공부하기',
    next: [
      { path: 'japanese-grammar', label: '일본어 문법과 조사' },
      { path: 'jlpt-vocabulary', label: '레벨별 JLPT 단어' },
      { path: 'japanese-flashcards', label: '일본어 플래시카드' },
      { path: 'japanese-translator', label: '일본어 번역기' },
    ],
  },
  vi: {
    tableTitle: '50 động từ tiếng Nhật thiết yếu',
    tableIntro: 'Tìm theo tiếng Nhật, romaji hoặc nghĩa, hoặc lọc theo nhóm. Mỗi động từ có dạng te, dạng phủ định và dạng quá khứ, ba dạng cần học trước tiên.',
    searchLabel: 'Tìm động từ',
    searchPlaceholder: 'Tìm nomu, uống, 飲む…',
    all: 'Mọi nhóm',
    group: 'Nhóm',
    groups: ['Nhóm 1 (godan)', 'Nhóm 2 (ichidan)', 'Nhóm 3 (bất quy tắc)'],
    verb: 'Động từ', teForm: 'Dạng te', negative: 'Phủ định', past: 'Quá khứ',
    results: 'động từ',
    none: 'Không có động từ nào khớp với tìm kiếm.',
    examplesTitle: 'Động từ trong câu thật',
    examplesIntro: 'Động từ luôn ở cuối câu. Đọc từng câu theo từng từ, rồi thử câu của bạn trong trình dịch.',
    nextTitle: 'Học tiếp',
    next: [
      { path: 'japanese-grammar', label: 'Ngữ pháp và trợ từ tiếng Nhật' },
      { path: 'jlpt-vocabulary', label: 'Từ vựng JLPT theo cấp độ' },
      { path: 'japanese-flashcards', label: 'Flashcard tiếng Nhật' },
      { path: 'japanese-translator', label: 'Trình dịch tiếng Nhật' },
    ],
  },
};

export interface VerbExample {
  jp: string;
  romaji: string;
  translation: Record<Locale, string>;
  words: { jp: string; romaji: string; gloss: Record<Locale, string> }[];
}

export const VERB_EXAMPLES: VerbExample[] = [
  {
    jp: '私は毎朝水を飲みます。',
    romaji: 'Watashi wa maiasa mizu o nomimasu.',
    translation: {
      en: 'I drink water every morning.',
      fr: "Je bois de l'eau tous les matins.",
      de: 'Ich trinke jeden Morgen Wasser.',
      es: 'Bebo agua cada mañana.',
      ko: '저는 매일 아침 물을 마셔요.',
      vi: 'Sáng nào tôi cũng uống nước.',
    },
    words: [
      { jp: '私', romaji: 'watashi', gloss: { en: 'I', fr: 'moi', de: 'ich', es: 'yo', ko: '저', vi: 'tôi' } },
      { jp: 'は', romaji: 'wa', gloss: { en: 'topic', fr: 'thème', de: 'Thema', es: 'tema', ko: '주제', vi: 'chủ đề' } },
      { jp: '毎朝', romaji: 'maiasa', gloss: { en: 'every morning', fr: 'tous les matins', de: 'jeden Morgen', es: 'cada mañana', ko: '매일 아침', vi: 'mỗi sáng' } },
      { jp: '水', romaji: 'mizu', gloss: { en: 'water', fr: 'eau', de: 'Wasser', es: 'agua', ko: '물', vi: 'nước' } },
      { jp: 'を', romaji: 'o', gloss: { en: 'object', fr: 'objet', de: 'Objekt', es: 'objeto', ko: '목적어', vi: 'tân ngữ' } },
      { jp: '飲みます', romaji: 'nomimasu', gloss: { en: 'drink (polite)', fr: 'boire (poli)', de: 'trinken (höflich)', es: 'beber (cortés)', ko: '마셔요', vi: 'uống (lịch sự)' } },
    ],
  },
  {
    jp: '昨日友達と映画を見ました。',
    romaji: 'Kinou tomodachi to eiga o mimashita.',
    translation: {
      en: 'Yesterday I watched a film with a friend.',
      fr: "Hier, j'ai regardé un film avec un ami.",
      de: 'Gestern habe ich mit einem Freund einen Film gesehen.',
      es: 'Ayer vi una película con un amigo.',
      ko: '어제 친구와 영화를 봤어요.',
      vi: 'Hôm qua tôi xem phim với bạn.',
    },
    words: [
      { jp: '昨日', romaji: 'kinou', gloss: { en: 'yesterday', fr: 'hier', de: 'gestern', es: 'ayer', ko: '어제', vi: 'hôm qua' } },
      { jp: '友達', romaji: 'tomodachi', gloss: { en: 'friend', fr: 'ami', de: 'Freund', es: 'amigo', ko: '친구', vi: 'bạn' } },
      { jp: 'と', romaji: 'to', gloss: { en: 'with', fr: 'avec', de: 'mit', es: 'con', ko: '와, 과', vi: 'với' } },
      { jp: '映画', romaji: 'eiga', gloss: { en: 'film', fr: 'film', de: 'Film', es: 'película', ko: '영화', vi: 'phim' } },
      { jp: 'を', romaji: 'o', gloss: { en: 'object', fr: 'objet', de: 'Objekt', es: 'objeto', ko: '목적어', vi: 'tân ngữ' } },
      { jp: '見ました', romaji: 'mimashita', gloss: { en: 'watched (polite past)', fr: 'regarder (passé poli)', de: 'gesehen (höflich, Vergangenheit)', es: 'vi (pasado cortés)', ko: '봤어요', vi: 'đã xem (lịch sự)' } },
    ],
  },
  {
    jp: '明日東京へ行きます。',
    romaji: 'Ashita Toukyou e ikimasu.',
    translation: {
      en: 'Tomorrow I am going to Tokyo.',
      fr: 'Demain, je vais à Tokyo.',
      de: 'Morgen fahre ich nach Tokio.',
      es: 'Mañana voy a Tokio.',
      ko: '내일 도쿄에 가요.',
      vi: 'Ngày mai tôi đi Tokyo.',
    },
    words: [
      { jp: '明日', romaji: 'ashita', gloss: { en: 'tomorrow', fr: 'demain', de: 'morgen', es: 'mañana', ko: '내일', vi: 'ngày mai' } },
      { jp: '東京', romaji: 'Toukyou', gloss: { en: 'Tokyo', fr: 'Tokyo', de: 'Tokio', es: 'Tokio', ko: '도쿄', vi: 'Tokyo' } },
      { jp: 'へ', romaji: 'e', gloss: { en: 'to, towards', fr: 'vers, à', de: 'nach, zu', es: 'a, hacia', ko: '으로, 에', vi: 'đến, về phía' } },
      { jp: '行きます', romaji: 'ikimasu', gloss: { en: 'go (polite)', fr: 'aller (poli)', de: 'gehen, fahren (höflich)', es: 'ir (cortés)', ko: '가요', vi: 'đi (lịch sự)' } },
    ],
  },
];

export const VERBS_COPY: Record<Locale, Record<'japanese-verbs', LearnCopy>> = {
  en: {
    'japanese-verbs': {
      title: 'Japanese Verbs: 50 Essential Verbs and Conjugation',
      description: 'Japanese verbs in 3 groups, with the te form, negative and past of 50 essential verbs, romaji and meanings, plus example sentences broken down word by word.',
      eyebrow: 'Japanese verbs',
      h1: 'Japanese verbs, group by group',
      linkLabel: 'Japanese verbs',
      intro: 'Japanese verbs fall into three groups: godan verbs change their last sound, ichidan verbs drop ru and add the ending, and two verbs, suru (to do) and kuru (to come), are irregular. Learn the group of a verb and you can build its te form, its negative and its past, the forms below for 50 essential verbs.',
      sections: [
        { h: 'The three verb groups', p: 'Group 1, godan, ends in an u sound that moves: nomu (to drink) becomes nomanai (do not drink) and nomimasu (drink, polite). Group 2, ichidan, ends in eru or iru and simply drops ru: taberu (to eat) becomes tabenai and tabemasu. Group 3 is only suru (to do) and kuru (to come). Watch the traps: kaeru (to go home) and hairu (to enter) look like group 2 but conjugate as group 1.' },
        { h: 'The forms that matter first', p: 'Four forms cover most of daily Japanese. The dictionary form, nomu, is the one in word lists. The te form, nonde, links actions and makes requests. The negative, nomanai, says what does not happen, and the past, nonda, says what did. The polite masu form, nomimasu, is the safe default with people you do not know well. The table gives te, negative and past for every verb, so you can check a form in seconds.' },
        { h: 'Learn verbs inside sentences', p: 'A verb alone does not teach you its particle: mizu o nomu (to drink water) needs o, Toukyou e iku (to go to Tokyo) needs e. That is why the examples below break full sentences down word by word, and why Yumo shows verbs inside its JLPT word lists, with {n5} N5 words free and a translator that explains any sentence you paste, {free} free translations a week.' },
      ],
      faqTitle: 'Questions about Japanese verbs',
      faq: [
        { q: 'How many verb groups are there in Japanese?', a: 'Three. Group 1 (godan) changes its final sound, group 2 (ichidan) drops ru, and group 3 has just two irregular verbs: suru (to do) and kuru (to come).' },
        { q: 'What is the te form used for?', a: 'The te form links actions (tabete, nomu: eat and drink), makes requests with kudasai (please), and builds the ongoing form with iru. It is the single most useful form after the dictionary form, which is why the table lists it for all 50 verbs.' },
        { q: 'How do I make a Japanese verb negative?', a: 'Group 2 drops ru and adds nai: taberu becomes tabenai. Group 1 moves the final sound to a and adds nai: nomu becomes nomanai, kau becomes kawanai. Aru (to exist, for things) is the exception: its negative is simply nai.' },
        { q: 'Where can I practise these verbs?', a: 'In Yumo, verbs appear inside the JLPT vocabulary, {n5} N5 words free, on your Lock Screen every few hours, with meanings in six languages. The Yumo translator breaks down any sentence word by word, including which form the verb is in.' },
      ],
      app: { title: 'Meet the verbs on your Lock Screen', body: 'Install Yumo and the widget shows a new JLPT word every few hours, verbs included, starting with the free {n5} N5 words.', cta: 'See Yumo' },
      webCta: 'Or break down a sentence on the web',
    },
  },
  fr: {
    'japanese-verbs': {
      title: 'Verbes japonais : 50 verbes essentiels et conjugaison',
      description: 'Les verbes japonais en 3 groupes, avec forme en te, négative et passé de 50 verbes essentiels, romaji et traductions, et des phrases décomposées mot à mot.',
      eyebrow: 'Verbes japonais',
      h1: 'Les verbes japonais, groupe par groupe',
      linkLabel: 'Verbes japonais',
      intro: 'Les verbes japonais se rangent en trois groupes : les godan changent leur dernier son, les ichidan perdent ru et prennent la terminaison, et deux verbes, suru (faire) et kuru (venir), sont irréguliers. Connais le groupe d’un verbe et tu peux construire sa forme en te, sa négative et son passé, donnés ci-dessous pour 50 verbes essentiels.',
      sections: [
        { h: 'Les trois groupes de verbes', p: 'Le groupe 1, godan, finit par un son en u qui bouge : nomu (boire) donne nomanai (ne pas boire) et nomimasu (boire, poli). Le groupe 2, ichidan, finit en eru ou iru et perd simplement ru : taberu (manger) donne tabenai et tabemasu. Le groupe 3 ne compte que suru (faire) et kuru (venir). Attention aux pièges : kaeru (rentrer) et hairu (entrer) ressemblent au groupe 2 mais se conjuguent en groupe 1.' },
        { h: 'Les formes qui comptent en premier', p: 'Quatre formes couvrent l’essentiel du japonais quotidien. La forme du dictionnaire, nomu, est celle des listes de mots. La forme en te, nonde, enchaîne les actions et sert aux demandes. La négative, nomanai, dit ce qui ne se fait pas, et le passé, nonda, ce qui s’est fait. La forme polie en masu, nomimasu, est le choix sûr avec les gens que tu connais peu. Le tableau donne te, négative et passé pour chaque verbe.' },
        { h: 'Apprendre les verbes dans des phrases', p: 'Un verbe seul n’apprend pas sa particule : mizu o nomu (boire de l’eau) demande o, Toukyou e iku (aller à Tokyo) demande e. C’est pour cela que les exemples ci-dessous décomposent des phrases entières mot à mot, et que Yumo montre les verbes dans ses listes JLPT, avec {n5} mots N5 gratuits et un traducteur qui explique toute phrase collée, {free} traductions gratuites par semaine.' },
      ],
      faqTitle: 'Questions sur les verbes japonais',
      faq: [
        { q: 'Combien y a-t-il de groupes de verbes en japonais ?', a: 'Trois. Le groupe 1 (godan) change son son final, le groupe 2 (ichidan) perd ru, et le groupe 3 ne compte que deux irréguliers : suru (faire) et kuru (venir).' },
        { q: 'À quoi sert la forme en te ?', a: 'La forme en te enchaîne les actions (tabete, nomu : manger et boire), sert aux demandes avec kudasai (s’il vous plaît) et construit l’action en cours avec iru. C’est la forme la plus utile après celle du dictionnaire, d’où sa place dans le tableau pour les 50 verbes.' },
        { q: 'Comment mettre un verbe japonais à la forme négative ?', a: 'Le groupe 2 perd ru et ajoute nai : taberu donne tabenai. Le groupe 1 passe son son final en a et ajoute nai : nomu donne nomanai, kau donne kawanai. Aru (exister, pour les choses) est l’exception : sa négative est simplement nai.' },
        { q: 'Où pratiquer ces verbes ?', a: 'Dans Yumo, les verbes apparaissent dans le vocabulaire JLPT, {n5} mots N5 gratuits, sur ton écran verrouillé toutes les quelques heures, avec les traductions en six langues. Le traducteur Yumo décompose toute phrase mot à mot, forme du verbe comprise.' },
      ],
      app: { title: 'Retrouve les verbes sur ton écran verrouillé', body: 'Installe Yumo : le widget affiche un mot JLPT nouveau toutes les quelques heures, verbes compris, à partir des {n5} mots N5 gratuits.', cta: 'Voir Yumo' },
      webCta: 'Ou décomposer une phrase sur le web',
    },
  },
  de: {
    'japanese-verbs': {
      title: 'Japanische Verben: 50 wichtige Verben konjugieren',
      description: 'Japanische Verben in 3 Gruppen, mit te-Form, Verneinung und Vergangenheit von 50 wichtigen Verben, Romaji und Bedeutungen, plus Sätze Wort für Wort erklärt.',
      eyebrow: 'Japanische Verben',
      h1: 'Japanische Verben, Gruppe für Gruppe',
      linkLabel: 'Japanische Verben',
      intro: 'Japanische Verben gehören zu drei Gruppen: Godan-Verben ändern ihren letzten Laut, Ichidan-Verben lassen ru weg und hängen die Endung an, und zwei Verben, suru (tun) und kuru (kommen), sind unregelmäßig. Kennst du die Gruppe, kannst du te-Form, Verneinung und Vergangenheit bilden, unten für 50 wichtige Verben.',
      sections: [
        { h: 'Die drei Verbgruppen', p: 'Gruppe 1, Godan, endet auf einen u-Laut, der sich bewegt: nomu (trinken) wird zu nomanai (nicht trinken) und nomimasu (trinken, höflich). Gruppe 2, Ichidan, endet auf eru oder iru und lässt einfach ru weg: taberu (essen) wird zu tabenai und tabemasu. Gruppe 3 besteht nur aus suru (tun) und kuru (kommen). Vorsicht, Fallen: kaeru (nach Hause gehen) und hairu (eintreten) sehen aus wie Gruppe 2, gehen aber wie Gruppe 1.' },
        { h: 'Die Formen, die zuerst zählen', p: 'Vier Formen decken das meiste Alltagsjapanisch ab. Die Wörterbuchform nomu steht in den Wortlisten. Die te-Form nonde verbindet Handlungen und bildet Bitten. Die Verneinung nomanai sagt, was nicht geschieht, die Vergangenheit nonda, was geschah. Die höfliche masu-Form nomimasu ist die sichere Wahl bei Menschen, die du kaum kennst. Die Tabelle gibt te-Form, Verneinung und Vergangenheit für jedes Verb.' },
        { h: 'Verben in Sätzen lernen', p: 'Ein Verb allein lehrt seine Partikel nicht: mizu o nomu (Wasser trinken) braucht o, Toukyou e iku (nach Tokio fahren) braucht e. Darum zerlegen die Beispiele unten ganze Sätze Wort für Wort, und darum zeigt Yumo Verben in seinen JLPT-Wortlisten, mit {n5} kostenlosen N5-Wörtern und einem Übersetzer, der jeden eingefügten Satz erklärt, {free} kostenlose Übersetzungen pro Woche.' },
      ],
      faqTitle: 'Fragen zu japanischen Verben',
      faq: [
        { q: 'Wie viele Verbgruppen gibt es im Japanischen?', a: 'Drei. Gruppe 1 (Godan) ändert den Endlaut, Gruppe 2 (Ichidan) lässt ru weg, und Gruppe 3 hat nur zwei unregelmäßige Verben: suru (tun) und kuru (kommen).' },
        { q: 'Wofür braucht man die te-Form?', a: 'Die te-Form verbindet Handlungen (tabete, nomu: essen und trinken), bildet Bitten mit kudasai (bitte) und die Verlaufsform mit iru. Nach der Wörterbuchform ist sie die nützlichste Form, darum steht sie bei allen 50 Verben in der Tabelle.' },
        { q: 'Wie verneint man ein japanisches Verb?', a: 'Gruppe 2 lässt ru weg und hängt nai an: taberu wird tabenai. Gruppe 1 setzt den Endlaut auf a und hängt nai an: nomu wird nomanai, kau wird kawanai. Aru (sein, für Dinge) ist die Ausnahme: die Verneinung heißt einfach nai.' },
        { q: 'Wo kann ich diese Verben üben?', a: 'In Yumo stehen Verben im JLPT-Wortschatz, {n5} N5-Wörter kostenlos, alle paar Stunden auf deinem Sperrbildschirm, mit Bedeutungen in sechs Sprachen. Der Yumo-Übersetzer zerlegt jeden Satz Wort für Wort, auch die Verbform.' },
      ],
      app: { title: 'Verben auf deinem Sperrbildschirm', body: 'Installiere Yumo: Das Widget zeigt alle paar Stunden ein neues JLPT-Wort, Verben eingeschlossen, ab den kostenlosen {n5} N5-Wörtern.', cta: 'Yumo ansehen' },
      webCta: 'Oder einen Satz im Web aufschlüsseln',
    },
  },
  es: {
    'japanese-verbs': {
      title: 'Verbos japoneses: 50 verbos esenciales y conjugación',
      description: 'Verbos japoneses en 3 grupos, con forma te, negativa y pasado de 50 verbos esenciales, romaji y significados, y frases desglosadas palabra por palabra.',
      eyebrow: 'Verbos japoneses',
      h1: 'Verbos japoneses, grupo a grupo',
      linkLabel: 'Verbos japoneses',
      intro: 'Los verbos japoneses se dividen en tres grupos: los godan cambian su último sonido, los ichidan pierden ru y añaden la terminación, y dos verbos, suru (hacer) y kuru (venir), son irregulares. Si sabes el grupo de un verbo, puedes formar su forma te, su negativa y su pasado, que están abajo para 50 verbos esenciales.',
      sections: [
        { h: 'Los tres grupos de verbos', p: 'El grupo 1, godan, termina en un sonido u que se mueve: nomu (beber) da nomanai (no beber) y nomimasu (beber, cortés). El grupo 2, ichidan, termina en eru o iru y solo pierde ru: taberu (comer) da tabenai y tabemasu. El grupo 3 solo tiene suru (hacer) y kuru (venir). Cuidado con las trampas: kaeru (volver a casa) y hairu (entrar) parecen del grupo 2 pero se conjugan como grupo 1.' },
        { h: 'Las formas que importan primero', p: 'Cuatro formas cubren casi todo el japonés diario. La forma de diccionario, nomu, es la de las listas de palabras. La forma te, nonde, enlaza acciones y sirve para pedir. La negativa, nomanai, dice lo que no pasa, y el pasado, nonda, lo que pasó. La forma cortés en masu, nomimasu, es la opción segura con gente que apenas conoces. La tabla da forma te, negativa y pasado de cada verbo.' },
        { h: 'Aprender verbos dentro de frases', p: 'Un verbo solo no enseña su partícula: mizu o nomu (beber agua) pide o, Toukyou e iku (ir a Tokio) pide e. Por eso los ejemplos de abajo desglosan frases completas palabra por palabra, y por eso Yumo muestra los verbos dentro de sus listas JLPT, con {n5} palabras N5 gratis y un traductor que explica cualquier frase que pegues, {free} traducciones gratis por semana.' },
      ],
      faqTitle: 'Preguntas sobre verbos japoneses',
      faq: [
        { q: '¿Cuántos grupos de verbos hay en japonés?', a: 'Tres. El grupo 1 (godan) cambia su sonido final, el grupo 2 (ichidan) pierde ru, y el grupo 3 solo tiene dos irregulares: suru (hacer) y kuru (venir).' },
        { q: '¿Para qué sirve la forma te?', a: 'La forma te enlaza acciones (tabete, nomu: comer y beber), sirve para pedir con kudasai (por favor) y forma la acción en curso con iru. Es la forma más útil tras la de diccionario, por eso la tabla la da para los 50 verbos.' },
        { q: '¿Cómo se hace la negativa de un verbo japonés?', a: 'El grupo 2 pierde ru y añade nai: taberu da tabenai. El grupo 1 pasa su sonido final a a y añade nai: nomu da nomanai, kau da kawanai. Aru (existir, para cosas) es la excepción: su negativa es simplemente nai.' },
        { q: '¿Dónde puedo practicar estos verbos?', a: 'En Yumo los verbos aparecen dentro del vocabulario JLPT, {n5} palabras N5 gratis, en tu pantalla de bloqueo cada pocas horas, con significados en seis idiomas. El traductor de Yumo desglosa cualquier frase palabra por palabra, incluida la forma del verbo.' },
      ],
      app: { title: 'Verbos en tu pantalla de bloqueo', body: 'Instala Yumo y el widget mostrará una palabra JLPT nueva cada pocas horas, verbos incluidos, desde las {n5} palabras N5 gratis.', cta: 'Ver Yumo' },
      webCta: 'O desglosa una frase en la web',
    },
  },
  ko: {
    'japanese-verbs': {
      title: '일본어 동사 50개: 그룹과 활용 한눈에',
      description: '일본어 동사 3그룹과 꼭 필요한 동사 50개의 て형, 부정형, 과거형을 로마자와 뜻과 함께 정리했어요. 예문은 단어별로 분석해요.',
      eyebrow: '일본어 동사',
      h1: '일본어 동사, 그룹별로 정리',
      linkLabel: '일본어 동사',
      intro: '일본어 동사는 세 그룹으로 나뉘어요. 1그룹(5단)은 마지막 소리가 바뀌고, 2그룹(1단)은 ru를 빼고 어미를 붙이고, suru(하다)와 kuru(오다) 두 개만 불규칙이에요. 동사의 그룹을 알면 て형, 부정형, 과거형을 만들 수 있어요. 아래에 꼭 필요한 동사 50개를 정리했어요.',
      sections: [
        { h: '동사 세 그룹', p: '1그룹(5단)은 u 소리로 끝나고 그 소리가 움직여요. nomu(마시다)는 nomanai(마시지 않다), nomimasu(마셔요)가 돼요. 2그룹(1단)은 eru나 iru로 끝나고 ru만 빼면 돼요. taberu(먹다)는 tabenai, tabemasu가 돼요. 3그룹은 suru(하다)와 kuru(오다)뿐이에요. 함정 주의: kaeru(돌아가다)와 hairu(들어가다)는 2그룹처럼 보이지만 1그룹으로 활용해요.' },
        { h: '먼저 익힐 형태', p: '네 가지 형태면 일상 일본어 대부분을 커버해요. 사전형 nomu는 단어장에 실린 형태예요. て형 nonde는 동작을 잇고 부탁할 때 써요. 부정형 nomanai는 하지 않는 것을, 과거형 nonda는 한 것을 말해요. 정중한 masu형 nomimasu는 잘 모르는 사람에게 안전한 선택이에요. 표에서 동사마다 て형, 부정형, 과거형을 확인할 수 있어요.' },
        { h: '문장 속에서 동사 배우기', p: '동사만 외우면 조사를 몰라요. mizu o nomu(물을 마시다)에는 o가, Toukyou e iku(도쿄에 가다)에는 e가 필요해요. 그래서 아래 예문은 문장 전체를 단어별로 분석해요. Yumo도 JLPT 단어 목록 안에서 동사를 보여 줘요. N5 단어 {n5}개가 무료이고, 번역기는 붙여 넣은 문장을 설명해 줘요. 주 {free}회 무료 번역이에요.' },
      ],
      faqTitle: '일본어 동사 질문',
      faq: [
        { q: '일본어 동사 그룹은 몇 개예요?', a: '세 개예요. 1그룹(5단)은 끝소리가 바뀌고, 2그룹(1단)은 ru를 빼고, 3그룹은 suru(하다)와 kuru(오다) 두 불규칙 동사뿐이에요.' },
        { q: 'て형은 어디에 써요?', a: 'て형은 동작을 잇고(tabete, nomu: 먹고 마시다), kudasai와 함께 부탁을 만들고, iru와 함께 진행형을 만들어요. 사전형 다음으로 가장 쓸모 있는 형태라 표에 50개 동사 모두 실었어요.' },
        { q: '일본어 동사 부정형은 어떻게 만들어요?', a: '2그룹은 ru를 빼고 nai를 붙여요. taberu는 tabenai가 돼요. 1그룹은 끝소리를 a로 바꾸고 nai를 붙여요. nomu는 nomanai, kau는 kawanai가 돼요. aru(있다, 사물)는 예외로 부정형이 그냥 nai예요.' },
        { q: '이 동사들을 어디서 연습해요?', a: 'Yumo에서는 JLPT 단어 안에 동사가 나와요. N5 단어 {n5}개가 무료로, 몇 시간마다 잠금 화면에 여섯 언어 뜻과 함께 떠요. Yumo 번역기는 어떤 문장이든 단어별로 분석해 동사 형태까지 알려 줘요.' },
      ],
      app: { title: '잠금 화면에서 동사 만나기', body: 'Yumo를 설치하면 위젯이 몇 시간마다 새 JLPT 단어를 보여 줘요. 동사도 포함되고, 무료 N5 단어 {n5}개부터 시작해요.', cta: 'Yumo 보기' },
      webCta: '또는 웹에서 문장 분석하기',
    },
  },
  vi: {
    'japanese-verbs': {
      title: 'Động từ tiếng Nhật: 50 động từ thiết yếu và cách chia',
      description: 'Động từ tiếng Nhật theo 3 nhóm, với dạng te, phủ định và quá khứ của 50 động từ thiết yếu, romaji và nghĩa, cùng câu ví dụ phân tích từng từ.',
      eyebrow: 'Động từ tiếng Nhật',
      h1: 'Động từ tiếng Nhật, theo từng nhóm',
      linkLabel: 'Động từ tiếng Nhật',
      intro: 'Động từ tiếng Nhật chia thành ba nhóm: nhóm godan đổi âm cuối, nhóm ichidan bỏ ru rồi thêm đuôi, và hai động từ suru (làm) cùng kuru (đến) là bất quy tắc. Biết nhóm của một động từ là bạn chia được dạng te, dạng phủ định và dạng quá khứ, có đủ ở dưới cho 50 động từ thiết yếu.',
      sections: [
        { h: 'Ba nhóm động từ', p: 'Nhóm 1, godan, kết thúc bằng âm u và âm này thay đổi: nomu (uống) thành nomanai (không uống) và nomimasu (uống, lịch sự). Nhóm 2, ichidan, kết thúc bằng eru hoặc iru và chỉ bỏ ru: taberu (ăn) thành tabenai và tabemasu. Nhóm 3 chỉ có suru (làm) và kuru (đến). Cẩn thận bẫy: kaeru (về nhà) và hairu (vào) trông như nhóm 2 nhưng chia theo nhóm 1.' },
        { h: 'Các dạng cần học trước', p: 'Bốn dạng bao phủ gần hết tiếng Nhật hằng ngày. Dạng từ điển nomu là dạng trong danh sách từ. Dạng te nonde nối các hành động và dùng để nhờ vả. Dạng phủ định nomanai nói điều không xảy ra, dạng quá khứ nonda nói điều đã xảy ra. Dạng lịch sự masu nomimasu là lựa chọn an toàn với người chưa thân. Bảng dưới cho dạng te, phủ định và quá khứ của từng động từ.' },
        { h: 'Học động từ trong câu', p: 'Học động từ riêng lẻ không biết trợ từ đi kèm: mizu o nomu (uống nước) cần o, Toukyou e iku (đi Tokyo) cần e. Vì vậy các ví dụ dưới phân tích câu trọn vẹn từng từ, và Yumo đặt động từ trong danh sách từ JLPT, với {n5} từ N5 miễn phí và trình dịch giải thích mọi câu bạn dán vào, {free} lượt dịch miễn phí mỗi tuần.' },
      ],
      faqTitle: 'Hỏi đáp về động từ tiếng Nhật',
      faq: [
        { q: 'Tiếng Nhật có mấy nhóm động từ?', a: 'Ba nhóm. Nhóm 1 (godan) đổi âm cuối, nhóm 2 (ichidan) bỏ ru, và nhóm 3 chỉ có hai động từ bất quy tắc: suru (làm) và kuru (đến).' },
        { q: 'Dạng te dùng để làm gì?', a: 'Dạng te nối hành động (tabete, nomu: ăn rồi uống), dùng để nhờ với kudasai (làm ơn) và tạo dạng đang diễn ra với iru. Đây là dạng hữu ích nhất sau dạng từ điển, nên bảng có dạng te cho cả 50 động từ.' },
        { q: 'Chia phủ định động từ tiếng Nhật thế nào?', a: 'Nhóm 2 bỏ ru rồi thêm nai: taberu thành tabenai. Nhóm 1 đổi âm cuối sang a rồi thêm nai: nomu thành nomanai, kau thành kawanai. Aru (có, cho đồ vật) là ngoại lệ: phủ định của nó chỉ là nai.' },
        { q: 'Luyện các động từ này ở đâu?', a: 'Trong Yumo, động từ nằm trong từ vựng JLPT, {n5} từ N5 miễn phí, hiện trên màn hình khóa mỗi vài giờ với nghĩa bằng sáu ngôn ngữ. Trình dịch Yumo phân tích mọi câu từng từ, kể cả dạng của động từ.' },
      ],
      app: { title: 'Gặp động từ trên màn hình khóa', body: 'Cài Yumo, widget sẽ hiện một từ JLPT mới mỗi vài giờ, có cả động từ, bắt đầu từ {n5} từ N5 miễn phí.', cta: 'Xem Yumo' },
      webCta: 'Hoặc phân tích câu trên web',
    },
  },
};
