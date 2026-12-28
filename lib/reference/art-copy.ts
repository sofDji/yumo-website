// Captions of the discovery pages' drawings (components/reference/PageArt).
// Each one says what the object is and what it teaches, never a mood line.
import type { Locale } from '../i18n/locales';
import type { LearnPageKey } from './learn-copy';

type L10n = Record<Locale, string>;

export const ART_CAPTION: Record<LearnPageKey, L10n> = {
  'japanese-phrases': {
    en: 'A noren, the curtain at a shop’s door. This one says konnichiwa, hello. When it is out, the shop is open.',
    fr: 'Un noren, le rideau à l’entrée des boutiques. Celui-ci dit konnichiwa, bonjour. Quand il est sorti, c’est ouvert.',
    de: 'Ein Noren, der Vorhang am Ladeneingang. Dieser sagt konnichiwa, hallo. Hängt er draußen, ist geöffnet.',
    es: 'Un noren, la cortina a la entrada de las tiendas. Este dice konnichiwa, hola. Si está colgado, está abierto.',
    ko: '가게 입구에 거는 천, 노렌이에요. 여기에는 konnichiwa, 안녕하세요라고 쓰여 있어요. 노렌이 걸려 있으면 영업 중이에요.',
    vi: 'Noren, tấm rèm treo trước cửa tiệm. Tấm này ghi konnichiwa, xin chào. Rèm treo ra nghĩa là tiệm đang mở.',
  },
  'japanese-for-travel': {
    en: 'A station sign gives the name in hiragana, kanji and romaji, with the neighbouring stops below. The ticket reads: from Tōkyō, 210 yen zone.',
    fr: 'Un panneau de gare donne le nom en hiragana, en kanji et en romaji, avec les arrêts voisins en dessous. Le ticket indique : depuis Tōkyō, zone à 210 yens.',
    de: 'Ein Bahnhofsschild zeigt den Namen in Hiragana, Kanji und Romaji, darunter die Nachbarstationen. Auf dem Ticket steht: ab Tōkyō, 210-Yen-Zone.',
    es: 'El cartel de una estación da el nombre en hiragana, kanji y romaji, con las paradas vecinas debajo. El billete dice: desde Tōkyō, zona de 210 yenes.',
    ko: '역 표지판에는 역 이름이 히라가나, 한자, 로마자로 적혀 있고 아래에 이웃 역이 나와요. 표에는 “도쿄에서 210엔 구간”이라고 쓰여 있어요.',
    vi: 'Biển ga ghi tên bằng hiragana, kanji và romaji, bên dưới là các ga kế bên. Trên vé ghi: từ Tōkyō, chặng 210 yên.',
  },
  'japanese-for-beginners': {
    en: 'A kana practice sheet, read from the right: look at the model, trace it twice, then write it alone.',
    fr: 'Une feuille d’exercice de kana, à lire depuis la droite : regarder le modèle, le repasser deux fois, puis l’écrire seul.',
    de: 'Ein Kana-Übungsblatt, von rechts gelesen: Vorlage ansehen, zweimal nachziehen, dann frei schreiben.',
    es: 'Una hoja de práctica de kana, leída desde la derecha: mirar el modelo, repasarlo dos veces y luego escribirlo sin ayuda.',
    ko: '오른쪽부터 보는 가나 연습지예요. 본보기를 보고, 두 번 따라 쓰고, 마지막엔 혼자 써요.',
    vi: 'Tờ luyện viết kana, đọc từ bên phải: nhìn mẫu, tô lại hai lần, rồi tự viết.',
  },
  'learn-japanese': {
    en: 'Manuscript paper reads top to bottom, right to left: a sound (mi), a word (mizu, water), then a sentence, “I drink water every morning”.',
    fr: 'Le papier à manuscrit se lit de haut en bas et de droite à gauche : un son (mi), un mot (mizu, eau), puis une phrase, « je bois de l’eau tous les matins ».',
    de: 'Manuskriptpapier liest man von oben nach unten und von rechts nach links: ein Laut (mi), ein Wort (mizu, Wasser), dann ein Satz, „ich trinke jeden Morgen Wasser“.',
    es: 'El papel de manuscrito se lee de arriba abajo y de derecha a izquierda: un sonido (mi), una palabra (mizu, agua) y una frase, «bebo agua cada mañana».',
    ko: '원고지는 위에서 아래로, 오른쪽에서 왼쪽으로 읽어요. 소리 하나(mi), 단어 하나(mizu, 물), 그리고 문장 “매일 아침 물을 마셔요”.',
    vi: 'Giấy bản thảo đọc từ trên xuống, từ phải sang trái: một âm (mi), một từ (mizu, nước), rồi một câu, “sáng nào tôi cũng uống nước”.',
  },
  'japanese-grammar': {
    en: 'Watashi wa mizu o nomimasu, I drink water. Each particle couples onto the word before it, and the verb always comes last.',
    fr: 'Watashi wa mizu o nomimasu, je bois de l’eau. Chaque particule s’accroche au mot qui la précède, et le verbe vient toujours en dernier.',
    de: 'Watashi wa mizu o nomimasu, ich trinke Wasser. Jede Partikel hängt am Wort davor, und das Verb kommt immer zuletzt.',
    es: 'Watashi wa mizu o nomimasu, bebo agua. Cada partícula se engancha a la palabra anterior y el verbo va siempre al final.',
    ko: 'Watashi wa mizu o nomimasu, 저는 물을 마셔요. 조사는 앞 단어에 붙고, 동사는 항상 맨 뒤에 와요.',
    vi: 'Watashi wa mizu o nomimasu, tôi uống nước. Mỗi trợ từ móc vào từ đứng trước nó, và động từ luôn ở cuối.',
  },
  'japanese-verbs': {
    en: 'One verb, three branches: nomu, to drink, becomes nonde (te form), nomanai (do not drink) and nonda (drank). The group decides the branch.',
    fr: 'Un verbe, trois branches : nomu, boire, donne nonde (forme en te), nomanai (ne pas boire) et nonda (a bu). C’est le groupe qui décide de la branche.',
    de: 'Ein Verb, drei Zweige: nomu, trinken, wird nonde (te-Form), nomanai (nicht trinken) und nonda (trank). Die Gruppe entscheidet über den Zweig.',
    es: 'Un verbo, tres ramas: nomu, beber, da nonde (forma te), nomanai (no beber) y nonda (bebió). El grupo decide la rama.',
    ko: '동사 하나, 가지 세 개예요. nomu(마시다)는 nonde(て형), nomanai(마시지 않다), nonda(마셨다)가 돼요. 그룹이 가지를 정해요.',
    vi: 'Một động từ, ba nhánh: nomu, uống, thành nonde (dạng te), nomanai (không uống) và nonda (đã uống). Nhóm quyết định nhánh.',
  },
  'japanese-numbers': {
    en: 'Twenty-five on a soroban, the Japanese abacus. The bead above the bar is worth 5, each bead below is worth 1.',
    fr: 'Vingt-cinq sur un soroban, le boulier japonais. La boule au-dessus de la barre vaut 5, chaque boule en dessous vaut 1.',
    de: 'Fünfundzwanzig auf einem Soroban, dem japanischen Abakus. Die Perle über dem Steg zählt 5, jede darunter 1.',
    es: 'Veinticinco en un soroban, el ábaco japonés. La cuenta de arriba vale 5 y cada una de abajo vale 1.',
    ko: '일본 주판 소로반으로 나타낸 25예요. 가로대 위의 알은 5, 아래의 알은 하나에 1이에요.',
    vi: 'Số 25 trên soroban, bàn tính Nhật. Hạt phía trên thanh ngang là 5, mỗi hạt phía dưới là 1.',
  },
  'japanese-vocabulary': {
    en: 'Eight N5 words. Say what you see before you read the card.',
    fr: 'Huit mots du N5. Essayer de dire l’image avant de lire la carte.',
    de: 'Acht N5-Wörter. Erst das Bild benennen, dann die Karte lesen.',
    es: 'Ocho palabras del N5. Prueba a decir la imagen antes de leer la tarjeta.',
    ko: 'N5 단어 여덟 개예요. 카드를 읽기 전에 그림을 먼저 말해 보세요.',
    vi: 'Tám từ N5. Thử nói tên hình trước khi đọc thẻ.',
  },
  'jlpt-vocabulary': {
    en: 'Izakaya pin their menu to the wall on paper strips. Here, one word per JLPT level, with the number of words Yumo has at that level.',
    fr: 'Les izakaya affichent leur menu au mur sur des bandes de papier. Ici, un mot par niveau JLPT, avec le nombre de mots de ce niveau dans Yumo.',
    de: 'Izakaya hängen ihre Karte auf Papierstreifen an die Wand. Hier ein Wort pro JLPT-Level, mit der Zahl der Wörter dieses Levels in Yumo.',
    es: 'Las izakaya cuelgan el menú en tiras de papel. Aquí, una palabra por nivel JLPT, con cuántas palabras tiene Yumo en ese nivel.',
    ko: '이자카야는 메뉴를 종이 띠에 써서 벽에 붙여요. 여기에는 JLPT 레벨마다 단어 하나와 Yumo의 해당 레벨 단어 수를 적었어요.',
    vi: 'Izakaya dán thực đơn lên tường bằng những dải giấy. Ở đây mỗi cấp độ JLPT một từ, kèm số từ của cấp đó trong Yumo.',
  },
  'jlpt-preparation': {
    en: 'The climb in words: each flag is the total learned in Yumo once that level is finished.',
    fr: 'L’ascension en mots : chaque drapeau indique le total appris dans Yumo une fois le niveau terminé.',
    de: 'Der Aufstieg in Wörtern: Jede Flagge zeigt, wie viele Wörter nach dem Level in Yumo gelernt sind.',
    es: 'La subida en palabras: cada bandera es el total aprendido en Yumo al terminar ese nivel.',
    ko: '단어로 오르는 산이에요. 깃발마다 그 레벨을 끝냈을 때 Yumo에서 배운 단어의 합계를 보여 줘요.',
    vi: 'Chặng leo núi tính bằng từ: mỗi lá cờ là tổng số từ đã học trong Yumo khi xong cấp đó.',
  },
  'japanese-flashcards': {
    en: 'A tangochō, the ring of word cards students in Japan carry around. Ryokō means travel.',
    fr: 'Un tangochō, l’anneau de cartes que les élèves japonais emportent partout. Ryokō veut dire voyage.',
    de: 'Ein Tangochō, der Kartenring, den Schüler in Japan bei sich tragen. Ryokō heißt Reise.',
    es: 'Un tangochō, el aro de tarjetas que llevan los estudiantes en Japón. Ryokō significa viaje.',
    ko: '일본 학생들이 들고 다니는 고리 단어장, 단고초예요. Ryokō는 여행이라는 뜻이에요.',
    vi: 'Tangochō, vòng thẻ từ mà học sinh Nhật hay mang theo. Ryokō nghĩa là du lịch.',
  },
  'anime-japanese-phrases': {
    en: 'Three registers: “it’s fine”, safe with anyone; “seriously?”, for friends; and an insult that belongs to villains.',
    fr: 'Trois registres : « ça va », avec tout le monde ; « sérieux ? », entre amis ; et une insulte à laisser aux méchants.',
    de: 'Drei Register: „alles gut“ passt immer, „im Ernst?“ unter Freunden, und eine Beleidigung, die man den Schurken überlässt.',
    es: 'Tres registros: «está bien», con cualquiera; «¿en serio?», entre amigos; y un insulto que es mejor dejar a los villanos.',
    ko: '세 가지 말투예요. 누구에게나 쓰는 “괜찮아요”, 친구끼리 쓰는 “진짜?”, 그리고 악당에게 맡겨 둘 욕 한마디.',
    vi: 'Ba sắc thái: “không sao đâu” nói với ai cũng được; “thật á?” với bạn bè; và một câu chửi nên để dành cho phản diện.',
  },
  'read-manga-in-japanese': {
    en: 'Manga reads from the top right to the bottom left. The small なか beside 腹 is furigana, the reading of the kanji.',
    fr: 'Un manga se lit d’en haut à droite vers en bas à gauche. Le petit なか à côté de 腹 est un furigana, la lecture du kanji.',
    de: 'Manga liest man von oben rechts nach unten links. Das kleine なか neben 腹 ist Furigana, die Lesung des Kanji.',
    es: 'El manga se lee de arriba a la derecha a abajo a la izquierda. El pequeño なか junto a 腹 es furigana, la lectura del kanji.',
    ko: '만화는 오른쪽 위에서 왼쪽 아래로 읽어요. 腹 옆의 작은 なか가 한자의 읽는 법을 알려 주는 후리가나예요.',
    vi: 'Manga đọc từ góc trên bên phải xuống góc dưới bên trái. Chữ なか nhỏ cạnh 腹 là furigana, cách đọc của kanji.',
  },
  'anime-to-learn-japanese': {
    en: 'Japanese audio, Japanese subtitles, one word to keep per line. Here, tanoshikatta: it was fun.',
    fr: 'Audio japonais, sous-titres japonais, un mot à retenir par réplique. Ici, tanoshikatta : c’était amusant.',
    de: 'Japanischer Ton, japanische Untertitel, ein Wort pro Zeile zum Merken. Hier tanoshikatta: es hat Spaß gemacht.',
    es: 'Audio japonés, subtítulos japoneses y una palabra por línea para recordar. Aquí, tanoshikatta: fue divertido.',
    ko: '일본어 음성, 일본어 자막, 대사마다 단어 하나. 여기서는 tanoshikatta, 즐거웠어예요.',
    vi: 'Tiếng Nhật, phụ đề Nhật, mỗi câu giữ lại một từ. Ở đây là tanoshikatta: đã rất vui.',
  },
};

/** 私 は 水 を 飲みます, word by word, under the train. */
export const TRAIN: Record<Locale, [string, string, string, string, string]> = {
  en: ['I', 'topic', 'water', 'object', 'drink'],
  fr: ['moi', 'thème', 'eau', 'objet', 'boire'],
  de: ['ich', 'Thema', 'Wasser', 'Objekt', 'trinken'],
  es: ['yo', 'tema', 'agua', 'objeto', 'beber'],
  ko: ['저', '주제', '물', '목적어', '마셔요'],
  vi: ['tôi', 'chủ đề', 'nước', 'tân ngữ', 'uống'],
};
