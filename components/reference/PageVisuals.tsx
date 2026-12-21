import Image from 'next/image';
import type { Locale } from '@/lib/i18n';
import { numberFormat } from '@/lib/i18n';
import type { LearnPageKey } from '@/lib/reference/learn-copy';
import { LEVELS, LEVEL_LABELS, WORD_COUNTS } from '@/lib/tokens';
import { AnimeVisual } from './AnimeVisuals';

// Visual identity per discovery page, in the site DA: dark ground, surface
// cards, accent #E9ECA5, JLPT level colors. Photos are the repo's own Japan
// shots plus three generated guide banners in public/guides, optimized webp.

const ALT: Record<Locale, Record<string, string>> = {
  en: { tokyo: 'A Tokyo side street at dusk with lanterns and a ramen shop', kyoto: 'A Kyoto temple garden with red maple leaves and a stone lantern', station: 'A Japanese station food street at golden hour', sakura: 'Cherry blossoms in Japan in spring', fuji: 'Mount Fuji behind cherry blossoms in Japan' },
  fr: { tokyo: 'Une rue de Tokyo au crépuscule, lanternes et petit restaurant de ramen', kyoto: 'Un jardin de temple à Kyoto, érables rouges et lanterne de pierre', station: 'Une rue gourmande près d’une gare japonaise à l’heure dorée', sakura: 'Fleurs de cerisier au Japon au printemps', fuji: 'Le mont Fuji derrière des fleurs de cerisier au Japon' },
  de: { tokyo: 'Eine Tokioter Seitenstraße in der Dämmerung mit Laternen und Ramen-Laden', kyoto: 'Ein Tempelgarten in Kyoto mit rotem Ahorn und Steinlaterne', station: 'Eine Essensstraße an einem japanischen Bahnhof zur goldenen Stunde', sakura: 'Kirschblüten in Japan im Frühling', fuji: 'Der Berg Fuji hinter Kirschblüten in Japan' },
  es: { tokyo: 'Una calle de Tokio al atardecer con faroles y un local de ramen', kyoto: 'Un jardín de templo en Kioto con arces rojos y una linterna de piedra', station: 'Una calle de comida junto a una estación japonesa a la hora dorada', sakura: 'Flores de cerezo en Japón en primavera', fuji: 'El monte Fuji tras flores de cerezo en Japón' },
  ko: { tokyo: '해 질 녘 등불과 라멘 가게가 있는 도쿄 골목', kyoto: '붉은 단풍과 석등이 있는 교토 사찰 정원', station: '황금빛 시간대 일본 역 앞 먹자골목', sakura: '봄날 일본의 벚꽃', fuji: '벚꽃 너머로 보이는 일본의 후지산' },
  vi: { tokyo: 'Một con phố nhỏ ở Tokyo lúc hoàng hôn với đèn lồng và quán ramen', kyoto: 'Khu vườn chùa ở Kyoto với lá phong đỏ và đèn đá', station: 'Phố ẩm thực cạnh ga tàu Nhật Bản lúc hoàng hôn', sakura: 'Hoa anh đào ở Nhật Bản vào mùa xuân', fuji: 'Núi Phú Sĩ sau hoa anh đào ở Nhật Bản' },
};

const PHOTO: Partial<Record<LearnPageKey, { src: string; alt: string; pos: string; caption: Record<Locale, string> }>> = {
  'japanese-for-travel': { pos: '70% 50%', src: '/guides/japan-tokyo-street-dusk.svg', alt: 'tokyo', caption: { en: 'Tokyo at dusk. A few phrases open every door here.', fr: 'Tokyo au crépuscule. Quelques phrases ouvrent toutes les portes.', de: 'Tokio in der Dämmerung. Ein paar Sätze öffnen hier jede Tür.', es: 'Tokio al atardecer. Unas frases abren todas las puertas.', ko: '해 질 녘 도쿄. 몇 마디면 어디서든 통합니다.', vi: 'Tokyo lúc hoàng hôn. Vài câu nói mở mọi cánh cửa.' } },
  'japanese-for-beginners': { pos: '50% 50%', src: '/guides/japan-kyoto-temple-garden.svg', alt: 'kyoto', caption: { en: 'Kyoto, one word at a time.', fr: 'Kyoto, un mot à la fois.', de: 'Kyoto, ein Wort nach dem anderen.', es: 'Kioto, palabra a palabra.', ko: '교토, 단어 하나씩 차근차근.', vi: 'Kyoto, từng từ một.' } },
  'learn-japanese': { pos: '50% 50%', src: '/guides/japan-station-food-street.svg', alt: 'station', caption: { en: 'Japanese you can use the same day.', fr: 'Du japonais utilisable le jour même.', de: 'Japanisch, das du am selben Tag nutzen kannst.', es: 'Japonés que puedes usar el mismo día.', ko: '오늘 배워 오늘 쓰는 일본어.', vi: 'Tiếng Nhật học hôm nay, dùng hôm nay.' } },
  'japanese-phrases': { pos: '50% 42%', src: '/story/story-1.jpg', alt: 'sakura', caption: { en: 'Sakura season, greetings season.', fr: 'Saison des sakura, saison des salutations.', de: 'Sakura-Zeit, Begrüßungszeit.', es: 'Temporada de sakura, temporada de saludos.', ko: '벚꽃 시즌, 인사말 시즌.', vi: 'Mùa hoa anh đào, mùa chào hỏi.' } },
  'jlpt-preparation': { pos: '50% 88%', src: '/story/story-2.jpg', alt: 'fuji', caption: { en: 'Mount Fuji, climbed one level at a time: N5 to N1.', fr: 'Le mont Fuji se gravit un niveau à la fois : N5 à N1.', de: 'Der Fuji, Level für Level: N5 bis N1.', es: 'El monte Fuji, nivel a nivel: de N5 a N1.', ko: '후지산처럼 한 단계씩, N5부터 N1까지.', vi: 'Như núi Phú Sĩ, từng cấp độ một: N5 đến N1.' } },
};

const PHRASES = [
  ['こんにちは', 'konnichiwa'], ['ありがとう', 'arigatō'], ['すみません', 'sumimasen'],
  ['お願いします', 'onegaishimasu'], ['いくらですか', 'ikura desu ka'], ['大丈夫です', 'daijōbu desu'],
];
const NUMBERS = [['一', '1', 'ichi'], ['二', '2', 'ni'], ['三', '3', 'san'], ['四', '4', 'yon'], ['五', '5', 'go'], ['六', '6', 'roku'], ['七', '7', 'nana'], ['八', '8', 'hachi'], ['九', '9', 'kyū'], ['十', '10', 'jū']];
const PARTICLES = [['は', 'wa'], ['が', 'ga'], ['を', 'wo'], ['に', 'ni'], ['で', 'de'], ['へ', 'e'], ['と', 'to'], ['も', 'mo']];
const WORDS = [['猫', 'neko'], ['水', 'mizu'], ['学校', 'gakkō'], ['電車', 'densha'], ['友達', 'tomodachi'], ['明日', 'ashita'], ['美味しい', 'oishii'], ['旅行', 'ryokō']];
const LEVEL_COLORS: Record<string, string> = { n5: '#10B981', n4: '#14B8A6', n3: '#3B82F6', n2: '#8B5CF6', n1: '#F43F5E' };

function PhotoBanner({ locale, page }: { locale: Locale; page: LearnPageKey }) {
  const photo = PHOTO[page];
  if (!photo) return null;
  return (
    <figure className="mt-10">
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-surface">
        <Image src={photo.src} alt={ALT[locale][photo.alt]} fill priority sizes="(max-width: 768px) 100vw, 896px" className="object-cover" style={{ objectPosition: photo.pos }} />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 pt-14">
          <figcaption className="text-[15px] font-medium text-white">{photo.caption[locale]}</figcaption>
        </div>
      </div>
    </figure>
  );
}

function Tiles({ items, big }: { items: string[][]; big?: boolean }) {
  return (
    <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {items.map(([jp, sub]) => (
        <div key={jp} className="rounded-2xl border border-line bg-surface px-4 py-5 text-center">
          <p lang="ja" className={`font-jp font-semibold text-ink ${big ? 'text-4xl' : 'text-2xl'}`}>{jp}</p>
          <p className="mt-1 text-sm text-accent">{sub}</p>
        </div>
      ))}
    </div>
  );
}

function LevelLadder({ locale }: { locale: Locale }) {
  const nf = numberFormat(locale);
  const max = Math.max(...LEVELS.map((l) => WORD_COUNTS[l]));
  return (
    <div className="mt-10 space-y-3" aria-hidden="true">
      {LEVELS.map((level) => (
        <div key={level} className="flex items-center gap-3">
          <span className="w-10 shrink-0 rounded-full px-2 py-1 text-center text-xs font-bold text-black" style={{ backgroundColor: LEVEL_COLORS[level] }}>
            {LEVEL_LABELS[level]}
          </span>
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-surface">
            <div className="h-full rounded-full" style={{ width: `${Math.max(8, (WORD_COUNTS[level] / max) * 100)}%`, backgroundColor: LEVEL_COLORS[level] }} />
          </div>
          <span className="w-16 shrink-0 text-right text-sm text-muted">{nf.format(WORD_COUNTS[level])}</span>
        </div>
      ))}
    </div>
  );
}


// Meanings in the page language, same order as PHRASES, WORDS and PARTICLES.
const MEANINGS: Record<Locale, { phrases: string[]; words: string[]; particles: string[]; travel: string; free: string; wordsLabel: string; levels: string[] }> = {
  en: { phrases: ['hello', 'thank you', 'excuse me', 'please', 'how much is it?', 'it is fine'], words: ['cat', 'water', 'school', 'train', 'friend', 'tomorrow', 'delicious', 'travel'], particles: ['topic', 'subject', 'direct object', 'place or time', 'means or place of action', 'direction', 'and, with', 'also, too'], travel: 'travel', free: 'Free', wordsLabel: 'words', levels: ['Greetings, numbers and daily basics', 'Everyday conversation and simple texts', 'Daily life, work and news headlines', 'Fluent reading, work and study in Japan', 'Near-native, abstract and formal Japanese'] },
  fr: { phrases: ['bonjour', 'merci', 'excusez-moi', 's’il vous plaît', 'combien ça coûte ?', 'c’est bon, pas de souci'], words: ['chat', 'eau', 'école', 'train', 'ami', 'demain', 'délicieux', 'voyage'], particles: ['thème', 'sujet', 'complément d’objet', 'lieu ou moment', 'moyen ou lieu d’action', 'direction', 'et, avec', 'aussi'], travel: 'voyage', free: 'Gratuit', wordsLabel: 'mots', levels: ['Salutations, nombres et bases du quotidien', 'Conversation de tous les jours, textes simples', 'Vie quotidienne, travail et titres de presse', 'Lecture fluide, travail et études au Japon', 'Presque natif, japonais abstrait et formel'] },
  de: { phrases: ['hallo', 'danke', 'Entschuldigung', 'bitte', 'wie viel kostet das?', 'alles gut'], words: ['Katze', 'Wasser', 'Schule', 'Zug', 'Freund', 'morgen', 'lecker', 'Reise'], particles: ['Thema', 'Subjekt', 'direktes Objekt', 'Ort oder Zeit', 'Mittel oder Handlungsort', 'Richtung', 'und, mit', 'auch'], travel: 'Reise', free: 'Kostenlos', wordsLabel: 'Wörter', levels: ['Begrüßungen, Zahlen und Alltagsgrundlagen', 'Alltagsgespräche und einfache Texte', 'Alltag, Arbeit und Schlagzeilen', 'Flüssig lesen, Arbeit und Studium in Japan', 'Fast muttersprachlich, abstrakt und formell'] },
  es: { phrases: ['hola', 'gracias', 'perdón', 'por favor', '¿cuánto cuesta?', 'está bien'], words: ['gato', 'agua', 'escuela', 'tren', 'amigo', 'mañana', 'delicioso', 'viaje'], particles: ['tema', 'sujeto', 'objeto directo', 'lugar o momento', 'medio o lugar de la acción', 'dirección', 'y, con', 'también'], travel: 'viaje', free: 'Gratis', wordsLabel: 'palabras', levels: ['Saludos, números y bases diarias', 'Conversación diaria y textos simples', 'Vida diaria, trabajo y titulares', 'Lectura fluida, trabajo y estudios en Japón', 'Casi nativo, japonés abstracto y formal'] },
  ko: { phrases: ['안녕하세요', '감사합니다', '실례합니다', '부탁합니다', '얼마예요?', '괜찮아요'], words: ['고양이', '물', '학교', '전철', '친구', '내일', '맛있다', '여행'], particles: ['주제', '주어', '목적어', '장소나 시간', '수단이나 동작 장소', '방향', '와/과, 함께', '도, 역시'], travel: '여행', free: '무료', wordsLabel: '단어', levels: ['인사, 숫자, 일상 기초', '일상 회화와 쉬운 글', '일상생활, 일, 뉴스 제목', '유창한 읽기, 일본 취업과 유학', '원어민 수준, 추상적이고 격식 있는 일본어'] },
  vi: { phrases: ['xin chào', 'cảm ơn', 'xin lỗi, cho hỏi', 'làm ơn', 'bao nhiêu tiền?', 'không sao'], words: ['mèo', 'nước', 'trường học', 'tàu điện', 'bạn bè', 'ngày mai', 'ngon', 'du lịch'], particles: ['chủ đề', 'chủ ngữ', 'tân ngữ', 'nơi chốn hoặc thời gian', 'phương tiện hoặc nơi hành động', 'hướng đi', 'và, cùng với', 'cũng'], travel: 'du lịch', free: 'Miễn phí', wordsLabel: 'từ', levels: ['Chào hỏi, số đếm và cơ bản hằng ngày', 'Hội thoại hằng ngày và văn bản đơn giản', 'Đời sống, công việc và tiêu đề tin tức', 'Đọc trôi chảy, làm việc và học ở Nhật', 'Gần như người bản xứ, trừu tượng và trang trọng'] },
};

function MeaningTiles({ locale, items, meanings, big }: { locale: Locale; items: string[][]; meanings: string[]; big?: boolean }) {
  return (
    <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {items.map(([jp, reading], i) => (
        <div key={jp} className="rounded-2xl border border-line bg-surface px-4 py-5 text-center">
          <p lang="ja" className={`font-jp font-semibold text-ink ${big ? 'text-4xl' : 'text-2xl'}`}>{jp}</p>
          <p className="mt-1 text-sm text-accent">{reading}</p>
          <p className="mt-1 text-sm text-muted">{meanings[i]}</p>
        </div>
      ))}
    </div>
  );
}

function LevelGuide({ locale }: { locale: Locale }) {
  const nf = numberFormat(locale);
  const m = MEANINGS[locale];
  return (
    <ol className="mt-10 divide-y divide-line rounded-2xl border border-line bg-surface">
      {LEVELS.map((level, i) => (
        <li key={level} className="flex items-center gap-3 px-4 py-3">
          <span className="w-10 shrink-0 rounded-full px-2 py-1 text-center text-xs font-bold text-black" style={{ backgroundColor: LEVEL_COLORS[level] }}>{LEVEL_LABELS[level]}</span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm text-ink">{m.levels[i]}</span>
            <span className="block text-xs text-muted">{nf.format(WORD_COUNTS[level])} {m.wordsLabel}{level === 'n5' ? ` · ${m.free}` : ''}</span>
          </span>
          {level === 'n5' && <span className="shrink-0 rounded-full border border-accent/60 px-2 py-1 text-xs font-semibold text-accent">{m.free}</span>}
        </li>
      ))}
    </ol>
  );
}

export function PageVisual({ locale, page }: { locale: Locale; page: LearnPageKey }) {
  if (page === 'anime-japanese-phrases' || page === 'read-manga-in-japanese' || page === 'anime-to-learn-japanese') {
    return <AnimeVisual locale={locale} page={page} />;
  }
  return (
    <>
      <PhotoBanner locale={locale} page={page} />
      {page === 'japanese-phrases' && <MeaningTiles locale={locale} items={PHRASES} meanings={MEANINGS[locale].phrases} />}
      {page === 'japanese-numbers' && (
        <div className="mt-10 grid grid-cols-5 gap-2 sm:gap-3">
          {NUMBERS.map(([jp, digit, reading]) => (
            <div key={jp} className="rounded-2xl border border-line bg-surface px-2 py-4 text-center">
              <p lang="ja" className="font-jp text-3xl font-semibold text-ink">{jp}</p>
              <p className="mt-1 text-sm font-semibold text-accent">{digit}</p>
              <p className="text-xs text-muted">{reading}</p>
            </div>
          ))}
        </div>
      )}
      {page === 'japanese-grammar' && <MeaningTiles locale={locale} items={PARTICLES} meanings={MEANINGS[locale].particles} big />}
      {(page === 'japanese-vocabulary' || page === 'jlpt-vocabulary') && (
        <>
          <MeaningTiles locale={locale} items={WORDS} meanings={MEANINGS[locale].words} />
          <LevelLadder locale={locale} />
        </>
      )}
      {page === 'jlpt-preparation' && <LevelLadder locale={locale} />}
      {page === 'japanese-flashcards' && (
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface p-6 text-center opacity-80">
            <p lang="ja" className="font-jp text-4xl font-semibold text-muted">旅行</p>
            <p className="mt-2 text-sm text-muted">ryokō · {MEANINGS[locale].travel}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.14em] text-muted">Flashcard</p>
          </div>
          <div className="rounded-2xl border border-accent/50 bg-surface p-6 text-center">
            <p lang="ja" className="font-jp text-4xl font-semibold text-ink">旅行</p>
            <p className="mt-2 text-sm text-accent">ryokō · {MEANINGS[locale].travel}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.14em] text-accent">Yumo widget</p>
          </div>
        </div>
      )}
      {(page === 'learn-japanese' || page === 'japanese-for-beginners') && <LevelGuide locale={locale} />}
    </>
  );
}
