// The Japanese shown beside each section of a discovery page, with its reading
// and its meaning in the page's language. Romaji follows the section texts.
import type { Locale } from '../i18n/locales';

type L10n = Record<Locale, string>;
export type Row = { jp: string; reading: string; meaning: L10n };

const r = (jp: string, reading: string, en: string, fr: string, de: string, es: string, ko: string, vi: string): Row => ({
  jp, reading, meaning: { en, fr, de, es, ko, vi },
});

export const GREETINGS: Row[] = [
  r('おはようございます', 'ohayou gozaimasu', 'good morning', 'bonjour, le matin', 'guten Morgen', 'buenos días', '안녕하세요 (아침)', 'chào buổi sáng'),
  r('こんにちは', 'konnichiwa', 'hello, good afternoon', 'bonjour, en journée', 'hallo, guten Tag', 'hola, buenas tardes', '안녕하세요 (낮)', 'xin chào, ban ngày'),
  r('こんばんは', 'konbanwa', 'good evening', 'bonsoir', 'guten Abend', 'buenas noches, al llegar', '안녕하세요 (저녁)', 'chào buổi tối'),
  r('じゃあね', 'jaa ne', 'see you, with friends', 'à plus, entre amis', 'bis dann, unter Freunden', 'nos vemos, entre amigos', '또 봐, 친구끼리', 'gặp lại nhé, với bạn bè'),
  r('さようなら', 'sayounara', 'goodbye', 'au revoir', 'auf Wiedersehen', 'adiós', '안녕히 가세요', 'tạm biệt'),
];

export const POLITE: Row[] = [
  r('ありがとうございます', 'arigatou gozaimasu', 'thank you very much', 'merci beaucoup', 'vielen Dank', 'muchas gracias', '정말 감사합니다', 'cảm ơn rất nhiều'),
  r('すみません', 'sumimasen', 'excuse me, sorry', 'excusez-moi, pardon', 'Entschuldigung', 'perdón, disculpe', '실례합니다, 죄송합니다', 'xin lỗi, cho hỏi'),
  r('お願いします', 'onegai shimasu', 'please, for a request', 's’il vous plaît, pour demander', 'bitte, bei einer Bitte', 'por favor, al pedir algo', '부탁합니다', 'làm ơn, khi nhờ việc gì'),
  r('水をください', 'mizu o kudasai', 'water, please', 'de l’eau, s’il vous plaît', 'Wasser, bitte', 'agua, por favor', '물 주세요', 'cho tôi xin nước'),
];

export const ASKING: Row[] = [
  r('どこですか', 'doko desu ka', 'where is it?', 'où est-ce ?', 'wo ist es?', '¿dónde está?', '어디예요?', 'ở đâu vậy?'),
  r('いくらですか', 'ikura desu ka', 'how much is it?', 'combien ça coûte ?', 'wie viel kostet das?', '¿cuánto cuesta?', '얼마예요?', 'bao nhiêu tiền?'),
  r('これをください', 'kore o kudasai', 'this one, please', 'celui-ci, s’il vous plaît', 'dieses, bitte', 'este, por favor', '이거 주세요', 'cho tôi cái này'),
];

export const TRANSPORT: Row[] = [
  r('駅はどこですか', 'eki wa doko desu ka', 'where is the station?', 'où est la gare ?', 'wo ist der Bahnhof?', '¿dónde está la estación?', '역이 어디예요?', 'nhà ga ở đâu?'),
  r('切符をください', 'kippu o kudasai', 'a ticket, please', 'un billet, s’il vous plaît', 'eine Fahrkarte, bitte', 'un billete, por favor', '표 주세요', 'cho tôi một vé'),
  r('右', 'migi', 'right', 'droite', 'rechts', 'derecha', '오른쪽', 'bên phải'),
  r('左', 'hidari', 'left', 'gauche', 'links', 'izquierda', '왼쪽', 'bên trái'),
];

export const EATING: Row[] = [
  r('これをください', 'kore o kudasai', 'this one, please', 'celui-ci, s’il vous plaît', 'dieses, bitte', 'este, por favor', '이거 주세요', 'cho tôi cái này'),
  r('お会計をお願いします', 'okaikei o onegai shimasu', 'the bill, please', 'l’addition, s’il vous plaît', 'die Rechnung, bitte', 'la cuenta, por favor', '계산해 주세요', 'cho tôi tính tiền'),
  r('カードは使えますか', 'kaado wa tsukaemasu ka', 'do you take cards?', 'vous prenez la carte ?', 'kann ich mit Karte zahlen?', '¿aceptan tarjeta?', '카드 되나요?', 'có dùng thẻ được không?'),
];

export const STUCK: Row[] = [
  r('すみません', 'sumimasen', 'excuse me', 'excusez-moi', 'Entschuldigung', 'disculpe', '저기요, 실례합니다', 'xin lỗi, cho hỏi'),
  r('もう一度お願いします', 'mou ichido onegai shimasu', 'once more, please', 'encore une fois, s’il vous plaît', 'noch einmal, bitte', 'una vez más, por favor', '한 번 더 부탁합니다', 'làm ơn nói lại lần nữa'),
];

export const PARTICLES: Row[] = [
  r('は', 'wa', 'topic', 'thème', 'Thema', 'tema', '주제', 'chủ đề'),
  r('が', 'ga', 'subject', 'sujet', 'Subjekt', 'sujeto', '주어', 'chủ ngữ'),
  r('を', 'wo', 'object', 'objet', 'Objekt', 'objeto', '목적어', 'tân ngữ'),
  r('に', 'ni', 'to, at a time', 'vers, à une heure', 'nach, um', 'a, a una hora', '~에', 'đến, vào lúc'),
  r('へ', 'e', 'towards', 'direction', 'Richtung', 'hacia', '~로, 방향', 'về phía'),
  r('で', 'de', 'at, by means of', 'lieu, moyen', 'Ort, Mittel', 'lugar, medio', '~에서, ~로', 'tại, bằng'),
  r('と', 'to', 'with, and', 'avec, et', 'mit, und', 'con, y', '~와, ~과', 'với, và'),
  r('も', 'mo', 'also', 'aussi', 'auch', 'también', '~도', 'cũng'),
  r('の', 'no', 'possession', 'possession', 'Besitz', 'posesión', '~의', 'của'),
  r('か', 'ka', 'question', 'question', 'Frage', 'pregunta', '의문', 'câu hỏi'),
];

/** 行く in three registers; the meaning column carries the register. */
export const GO: Row[] = [
  r('行く', 'iku', 'I go, casual', 'je vais, familier', 'ich gehe, locker', 'voy, informal', '가, 반말', 'tôi đi, thân mật'),
  r('行きます', 'ikimasu', 'I go, polite', 'je vais, poli', 'ich gehe, höflich', 'voy, cortés', '가요, 정중한 말', 'tôi đi, lịch sự'),
  r('参ります', 'mairimasu', 'I go, formal', 'je vais, formel', 'ich gehe, formell', 'voy, formal', '갑니다, 격식체', 'tôi đi, trang trọng'),
];

export const DIGITS: [string, string][] = [
  ['一', 'ichi'], ['二', 'ni'], ['三', 'san'], ['四', 'yon'], ['五', 'go'],
  ['六', 'roku'], ['七', 'nana'], ['八', 'hachi'], ['九', 'kyuu'], ['十', 'juu'],
];

export const BUILT: { n: string; parts: [string, string][]; reading: string }[] = [
  { n: '11', parts: [['十', '10'], ['一', '1']], reading: 'juu-ichi' },
  { n: '20', parts: [['二', '2'], ['十', '10']], reading: 'ni-juu' },
  { n: '25', parts: [['二', '2'], ['十', '10'], ['五', '5']], reading: 'ni-juu-go' },
  { n: '99', parts: [['九', '9'], ['十', '10'], ['九', '9']], reading: 'kyuu-juu-kyuu' },
];

export const COUNTERS: { label: L10n; kind: 'person' | 'thing'; items: [string, string][] }[] = [
  { kind: 'thing', label: { en: 'small objects', fr: 'petits objets', de: 'kleine Dinge', es: 'objetos pequeños', ko: '작은 물건', vi: 'đồ vật nhỏ' }, items: [['一個', 'ikko'], ['二個', 'niko'], ['三個', 'sanko']] },
  { kind: 'person', label: { en: 'people', fr: 'personnes', de: 'Personen', es: 'personas', ko: '사람', vi: 'người' }, items: [['一人', 'hitori'], ['二人', 'futari'], ['三人', 'sannin']] },
];

export const N5_SAMPLE: Row[] = [
  r('猫', 'neko', 'cat', 'chat', 'Katze', 'gato', '고양이', 'mèo'),
  r('水', 'mizu', 'water', 'eau', 'Wasser', 'agua', '물', 'nước'),
  r('学校', 'gakkou', 'school', 'école', 'Schule', 'escuela', '학교', 'trường học'),
  r('電車', 'densha', 'train', 'train', 'Zug', 'tren', '전철', 'tàu điện'),
  r('友達', 'tomodachi', 'friend', 'ami', 'Freund', 'amigo', '친구', 'bạn bè'),
  r('明日', 'ashita', 'tomorrow', 'demain', 'morgen', 'mañana', '내일', 'ngày mai'),
  r('美味しい', 'oishii', 'delicious', 'délicieux', 'lecker', 'delicioso', '맛있다', 'ngon'),
  r('旅行', 'ryokou', 'travel', 'voyage', 'Reise', 'viaje', '여행', 'du lịch'),
];

/** Textbook form, then what the bubble says. */
export const CONTRACTIONS: { from: string; to: string; reading: string; meaning: L10n }[] = [
  { from: '食べている', to: '食べてる', reading: 'tabete iru, tabeteru', meaning: { en: 'is eating', fr: 'est en train de manger', de: 'isst gerade', es: 'está comiendo', ko: '먹고 있다', vi: 'đang ăn' } },
  { from: '行かなければ', to: '行かなきゃ', reading: 'ikanakereba, ikanakya', meaning: { en: 'have to go', fr: 'il faut y aller', de: 'muss gehen', es: 'hay que ir', ko: '가야 해', vi: 'phải đi thôi' } },
  { from: '忘れてしまう', to: '忘れちゃう', reading: 'wasurete shimau, wasurechau', meaning: { en: 'end up forgetting', fr: 'finir par oublier', de: 'am Ende vergessen', es: 'acabar olvidando', ko: '잊어버리다', vi: 'lỡ quên mất' } },
];

export const LEVEL_GUIDE: Record<Locale, { free: string; words: string; can: string[] }> = {
  en: { free: 'Free', words: 'words', can: ['Greetings, numbers and daily basics', 'Everyday conversation and simple texts', 'Daily life, work and news headlines', 'Fluent reading, work and study in Japan', 'Near-native, abstract and formal Japanese'] },
  fr: { free: 'Gratuit', words: 'mots', can: ['Salutations, nombres et bases du quotidien', 'Conversation de tous les jours, textes simples', 'Vie quotidienne, travail et titres de presse', 'Lecture fluide, travail et études au Japon', 'Presque natif, japonais abstrait et formel'] },
  de: { free: 'Kostenlos', words: 'Wörter', can: ['Begrüßungen, Zahlen und Alltagsgrundlagen', 'Alltagsgespräche und einfache Texte', 'Alltag, Arbeit und Schlagzeilen', 'Flüssig lesen, Arbeit und Studium in Japan', 'Fast muttersprachlich, abstrakt und formell'] },
  es: { free: 'Gratis', words: 'palabras', can: ['Saludos, números y bases diarias', 'Conversación diaria y textos simples', 'Vida diaria, trabajo y titulares', 'Lectura fluida, trabajo y estudios en Japón', 'Casi nativo, japonés abstracto y formal'] },
  ko: { free: '무료', words: '단어', can: ['인사, 숫자, 일상 기초', '일상 회화와 쉬운 글', '일상생활, 일, 뉴스 제목', '유창한 읽기, 일본 취업과 유학', '원어민 수준, 추상적이고 격식 있는 일본어'] },
  vi: { free: 'Miễn phí', words: 'từ', can: ['Chào hỏi, số đếm và cơ bản hằng ngày', 'Hội thoại hằng ngày và văn bản đơn giản', 'Đời sống, công việc và tiêu đề tin tức', 'Đọc trôi chảy, làm việc và học ở Nhật', 'Gần như người bản xứ, trừu tượng và trang trọng'] },
};
