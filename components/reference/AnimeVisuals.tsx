import Image from 'next/image';
import type { Locale } from '@/lib/i18n';
import type { AnimePageKey } from '@/lib/reference/anime-copy';

// Anime and manga visuals. Thumbnails are official promotional artwork,
// shown small and editorially to identify each work discussed, credited
// under every card with a link to the source page. Rights stay with their
// holders; a thumbnail comes down immediately if a holder asks.

type Work = { slug: string; name: string; level: string; source: string };
const WORKS: Record<string, Work> = {
  'chis-sweet-home': { slug: 'chis-sweet-home', name: "Chi's Sweet Home", level: 'N5', source: 'https://anilist.co/anime/3841' },
  'doraemon': { slug: 'doraemon', name: "Doraemon", level: 'N5', source: 'https://www.anime.digital/anime/doraemon-2005' },
  'shirokuma-cafe': { slug: 'shirokuma-cafe', name: "Shirokuma Cafe", level: 'N4', source: 'https://anilist.co/anime/12815/Shirokuma-Cafe' },
  'yuru-camp': { slug: 'yuru-camp', name: "Yuru Camp", level: 'N4', source: 'https://yurucamp.jp/' },
  'frieren': { slug: 'frieren', name: "Frieren", level: 'N3', source: 'https://www.viz.com/manga-books/manga/frieren-beyond-journey-s-end-volume-1/product/6872' },
  'haikyu': { slug: 'haikyu', name: "Haikyu!!", level: 'N3', source: 'https://haikyu.jp/season1/' },
  'yotsuba': { slug: 'yotsuba', name: "Yotsuba&!", level: 'N5–N4', source: 'https://yenpress.com/series/yotsuba' },
  'takagi-san': { slug: 'takagi-san', name: "Teasing Master Takagi-san", level: 'N4', source: 'https://yenpress.com/titles/9781975386122-teasing-master-takagi-san-vol-1' },
  'komi': { slug: 'komi', name: "Komi Can't Communicate", level: 'N4', source: 'https://www.viz.com/manga-books/manga/komi-cant-communicate-volume-1/product/5931/digital' },
  'one-piece': { slug: 'one-piece', name: "One Piece", level: 'N2', source: 'https://www.viz.com/manga-books/manga/one-piece-volume-1/product/139' },
  'spy-family': { slug: 'spy-family', name: "SPY x FAMILY", level: 'N2', source: 'https://www.viz.com/manga-books/manga/spy-x-family-volume-1-0/product/6302/paperback' },
};
const NOTES: Record<string, Record<Locale, [string, string]>> = {"chis-sweet-home": {"en": ["Slow family speech", "Childish words to enjoy, not copy"], "fr": ["Parole familiale lente", "Mots enfantins à savourer, pas copier"], "de": ["Langsame Familiensprache", "Kinderwörter genießen, nicht kopieren"], "es": ["Habla familiar lenta", "Palabras infantiles para disfrutar, no copiar"], "ko": ["느린 가족 대화", "아이 말투는 즐기되 따라 하지 않기"], "vi": ["Thoại gia đình chậm", "Giọng trẻ con để thưởng thức, đừng bắt chước"]}, "doraemon": {"en": ["Daily school and home words", "Some old fashioned expressions"], "fr": ["Mots école et maison", "Quelques expressions anciennes"], "de": ["Schul und Alltagswörter", "Manche altmodische Ausdrücke"], "es": ["Palabras de escuela y casa", "Algunas expresiones antiguas"], "ko": ["학교와 집 일상 단어", "조금 옛날 표현도 있음"], "vi": ["Từ trường học và gia đình", "Một số cách nói hơi cũ"]}, "shirokuma-cafe": {"en": ["Polite cafe small talk", "Animal puns fly fast"], "fr": ["Petite conversation polie de café", "Jeux de mots animaux rapides"], "de": ["Höflicher Café Smalltalk", "Tier Wortspiele sind schnell"], "es": ["Charla educada de café", "Juegos de palabras de animales rápidos"], "ko": ["정중한 카페 스몰토크", "동물 말장난은 빠르게 지나감"], "vi": ["Trò chuyện lịch sự quán cà phê", "Chơi chữ động vật khá nhanh"]}, "yuru-camp": {"en": ["Calm hobby and nature words", "Camping terms pile up"], "fr": ["Mots calmes loisirs et nature", "Termes de camping en nombre"], "de": ["Ruhige Hobby und Naturwörter", "Viele Camping Begriffe"], "es": ["Palabras tranquilas de aficiones y naturaleza", "Muchos términos de camping"], "ko": ["잔잔한 취미와 자연 단어", "캠핑 용어가 많이 나옴"], "vi": ["Từ sở thích và thiên nhiên êm", "Nhiều thuật ngữ cắm trại"]}, "frieren": {"en": ["Calm narration, fantasy words", "Magic terms are not daily Japanese"], "fr": ["Narration calme, mots fantasy", "Termes magiques pas quotidiens"], "de": ["Ruhige Erzählung, Fantasy Wörter", "Magie Begriffe sind kein Alltag"], "es": ["Narración calmada, fantasía", "Términos mágicos no diarios"], "ko": ["차분한 내레이션, 판타지 단어", "마법 용어는 일상어가 아님"], "vi": ["Lời kể êm, từ fantasy", "Thuật ngữ phép thuật không hằng ngày"]}, "haikyu": {"en": ["School, team and sports speech", "Shouting and slang at speed"], "fr": ["Parole école, équipe et sport", "Cris et argot à grande vitesse"], "de": ["Schul, Team und Sportsprache", "Schreien und Slang in Tempo"], "es": ["Habla de escuela, equipo y deporte", "Gritos y jerga a velocidad"], "ko": ["학교, 팀, 스포츠 말투", "외침과 속어가 빠름"], "vi": ["Thoại trường học, đội và thể thao", "La hét và tiếng lóng nhanh"]}, "yotsuba": {"en": ["Short daily bubbles, furigana", "Child speech, check register"], "fr": ["Bulles quotidiennes courtes, furigana", "Parole enfantine, vérifier le registre"], "de": ["Kurze Alltagsblasen, Furigana", "Kindersprache, Register prüfen"], "es": ["Globos diarios cortos, furigana", "Habla infantil, revisa registro"], "ko": ["짧은 일상 말풍선, 후리가나", "아이 말투, 말투 확인 필요"], "vi": ["Bong bóng đời thường ngắn, furigana", "Giọng trẻ con, kiểm tra sắc thái"]}, "takagi-san": {"en": ["School teasing, daily verbs", "Casual speech between classmates"], "fr": ["Taquineries école, verbes quotidiens", "Parole familière entre camarades"], "de": ["Schul Necken, Alltagsverben", "Lockere Sprache unter Mitschülern"], "es": ["Bromas escolares, verbos diarios", "Habla informal entre compañeros"], "ko": ["학교 장난, 일상 동사", "반 친구끼리 반말 많음"], "vi": ["Trêu đùa trường học, động từ hằng ngày", "Thoại thân mật giữa bạn học"]}, "komi": {"en": ["School life, written notes", "Silence means fewer spoken lines"], "fr": ["Vie scolaire, notes écrites", "Silence égale moins de répliques"], "de": ["Schulleben, geschriebene Notizen", "Stille heißt weniger gesprochene Zeilen"], "es": ["Vida escolar, notas escritas", "Silencio, menos líneas habladas"], "ko": ["학교 생활, 필담 많음", "침묵이라 spoken 대사 적음"], "vi": ["Đời học sinh, nhiều ghi giấy", "Ít thoại nói vì nhân vật ít nói"]}, "one-piece": {"en": ["Adventure, pirate slang", "Dialect and invented terms"], "fr": ["Aventure, argot pirate", "Dialecte et termes inventés"], "de": ["Abenteuer, Piraten Slang", "Dialekt und erfundene Begriffe"], "es": ["Aventura, jerga pirata", "Dialecto y términos inventados"], "ko": ["모험, 해적 속어", "사투리와 지어낸 용어"], "vi": ["Phiêu lưu, tiếng lóng hải tặc", "Phương ngữ và thuật ngữ bịa"]}, "spy-family": {"en": ["Family and school, some spy terms", "Child and formal speech mix"], "fr": ["Famille et école, termes espion", "Mélange enfantin et formel"], "de": ["Familie und Schule, Spion Begriffe", "Kinder und formelle Sprache gemischt"], "es": ["Familia y escuela, términos espía", "Mezcla infantil y formal"], "ko": ["가족과 학교, 스파이 용어", "아이 말투와 격식체 섞임"], "vi": ["Gia đình và trường học, từ gián điệp", "Trộn giọng trẻ con và trang trọng"]}};
const UI: Record<Locale, Record<string,string>> = {"en": {"credit": "Official artwork © its rights holders, shown to identify the work.", "source": "Source", "alt": "Official artwork of", "green": "Say anywhere", "yellow": "Friends only", "red": "Anime only", "brk": "One line, word by word", "tones": "Same meaning, 3 tones", "works": "Works cited on this page"}, "fr": {"credit": "Image officielle © ayants droit, montrée pour identifier l’œuvre.", "source": "Source", "alt": "Image officielle de", "green": "À dire partout", "yellow": "Entre amis", "red": "Anime seulement", "brk": "Une réplique, mot à mot", "tones": "Même sens, 3 tons", "works": "Œuvres citées sur cette page"}, "de": {"credit": "Offizielles Artwork © Rechteinhaber, zur Identifizierung des Werks gezeigt.", "source": "Quelle", "alt": "Offizielles Artwork von", "green": "Überall sagbar", "yellow": "Nur Freunde", "red": "Nur Anime", "brk": "Eine Zeile, Wort für Wort", "tones": "Gleiche Bedeutung, 3 Tonlagen", "works": "Auf dieser Seite genannte Werke"}, "es": {"credit": "Imagen oficial © sus titulares, mostrada para identificar la obra.", "source": "Fuente", "alt": "Imagen oficial de", "green": "Dilo en todas partes", "yellow": "Solo amigos", "red": "Solo anime", "brk": "Una línea, palabra por palabra", "tones": "Mismo sentido, 3 tonos", "works": "Obras citadas en esta página"}, "ko": {"credit": "공식 이미지 © 권리자, 작품을 식별하기 위해 표시했습니다.", "source": "출처", "alt": "공식 이미지", "green": "어디서든 OK", "yellow": "친구끼리만", "red": "애니에서만", "brk": "한 대사, 단어별로", "tones": "같은 뜻, 3가지 말투", "works": "이 페이지에서 인용한 작품"}, "vi": {"credit": "Hình chính thức © chủ sở hữu quyền, hiển thị để nhận diện tác phẩm.", "source": "Nguồn", "alt": "Hình chính thức của", "green": "Dùng mọi nơi", "yellow": "Chỉ bạn bè", "red": "Chỉ trong anime", "brk": "Một câu thoại, từng từ", "tones": "Cùng nghĩa, 3 sắc thái", "works": "Tác phẩm được nhắc trên trang này"}};
const MEANINGS: Record<Locale, string[]> = {"en": ["amazing", "cute", "thank you", "good luck", "it is fine", "I see", "amazing / oh no", "seriously", "wait a second", "it cannot be helped", "rude you", "rude you", "fighting talk", "hero ending", "samurai speech"], "fr": ["génial", "mignon", "merci", "bon courage", "ça va", "je vois", "génial / aïe", "sérieusement", "attends une seconde", "on n'y peut rien", "tu, rude", "tu, rude", "cherche bagarre", "fin de héros", "parole samouraï"], "de": ["toll", "süß", "danke", "viel Erfolg", "alles gut", "verstehe", "toll / oh nein", "ernsthaft", "warte kurz", "kann man nichts machen", "grobes du", "grobes du", "Streitsprache", "Heldenendung", "Samurai Sprache"], "es": ["increíble", "lindo", "gracias", "ánimo", "está bien", "ya veo", "increíble / uy", "en serio", "espera un segundo", "no hay remedio", "tú, rudo", "tú, rudo", "busca pelea", "final de héroe", "habla samurái"], "ko": ["대단해", "귀여워", "고마워", "힘내", "괜찮아", "그렇구나", "대박 / 큰일", "진짜로", "잠깐만", "어쩔 수 없어", "무례한 너", "무례한 너", "싸움 말투", "주인공 말끝", "사무라이 말투"], "vi": ["tuyệt", "dễ thương", "cảm ơn", "cố lên", "không sao", "ra vậy", "đỉnh / thôi xong", "thật á", "chờ chút", "đành chịu", "mày, thô lỗ", "mày, thô lỗ", "giọng gây sự", "đuôi câu anh hùng", "giọng samurai"]};

const ANIME_WORKS = ['chis-sweet-home','doraemon','shirokuma-cafe','yuru-camp','frieren','haikyu'];
const MANGA_WORKS = ['chis-sweet-home','yotsuba','takagi-san','komi','frieren','one-piece','spy-family'];
const PHRASE_WORKS = ['doraemon','frieren','spy-family'];
const REGISTER: { color: string; key: string; items: [string,string][] }[] = [
  { color: '#10B981', key: 'green', items: [['すごい','sugoi'],['かわいい','kawaii'],['ありがとう','arigatō'],['がんばって','ganbatte'],['大丈夫','daijōbu'],['なるほど','naruhodo']] },
  { color: '#EAB308', key: 'yellow', items: [['やばい','yabai'],['マジで','maji de'],['ちょっと待って','chotto matte'],['しょうがない','shō ga nai']] },
  { color: '#F43F5E', key: 'red', items: [['おまえ','omae'],['きさま','kisama'],['てめえ','temee'],['だぜ','da ze'],['でござる','de gozaru']] },
];
const BREAKDOWN: [string,string,Record<Locale,string>][] = [
  ['今日','kyō',{en:'today',fr:"aujourd'hui",de:'heute',es:'hoy',ko:'오늘',vi:'hôm nay'}],
  ['は','wa',{en:'topic marker',fr:'marqueur de thème',de:'Thema Partikel',es:'marcador de tema',ko:'주제 조사',vi:'trợ từ chủ đề'}],
  ['楽しかった','tanoshikatta',{en:'was fun, past of tanoshii',fr:'était amusant, passé',de:'war schön, Vergangenheit',es:'fue divertido, pasado',ko:'즐거웠어, 과거형',vi:'đã vui, quá khứ'}],
  ['ね','ne',{en:'right? shared feeling',fr:'hein, sentiment partagé',de:'oder, geteiltes Gefühl',es:'verdad, sentimiento compartido',ko:'그치, 공감',vi:'nhỉ, cảm xúc chung'}],
];
const TONES: [string,Record<Locale,string>][] = [
  ['今日は楽しかったね。',{en:'casual',fr:'familier',de:'locker',es:'informal',ko:'반말',vi:'thân mật'}],
  ['今日は楽しかったですね。',{en:'polite',fr:'poli',de:'höflich',es:'educado',ko:'정중한 말',vi:'lịch sự'}],
  ['本日は楽しいひとときをありがとうございました。',{en:'formal',fr:'formel',de:'formell',es:'formal',ko:'격식체',vi:'trang trọng'}],
];

function WorkCard({ locale, slug }: { locale: Locale; slug: string }) {
  const w = WORKS[slug];
  const [type, trap] = NOTES[slug][locale];
  const ui = UI[locale];
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="relative aspect-[3/4] bg-black/30">
        <Image src={`/anime/${slug}.svg`} alt={`${ui.alt} ${w.name}`} fill loading="lazy" sizes="(max-width: 640px) 50vw, 280px" className="object-cover" />
        <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2 py-1 text-xs font-bold text-white">{w.level}</span>
      </div>
      <figcaption className="p-4">
        <p className="font-semibold text-ink">{w.name}</p>
        <p className="mt-1 text-sm text-muted">{type}</p>
        <p className="mt-1 text-xs text-accent">{trap}</p>
        <p className="mt-3 text-[11px] leading-relaxed text-muted">{ui.credit}{' '}
          <a href={w.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{ui.source}</a>
        </p>
      </figcaption>
    </figure>
  );
}

function WorksGrid({ locale, slugs }: { locale: Locale; slugs: string[] }) {
  return (
    <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {slugs.map((s) => <WorkCard key={s} locale={locale} slug={s} />)}
    </div>
  );
}

export function AnimeVisual({ locale, page }: { locale: Locale; page: AnimePageKey }) {
  const ui = UI[locale];
  if (page === 'anime-to-learn-japanese') return <WorksGrid locale={locale} slugs={ANIME_WORKS} />;
  if (page === 'read-manga-in-japanese') return <WorksGrid locale={locale} slugs={MANGA_WORKS} />;
  let idx = 0;
  return (
    <>
      <div className="mt-10 space-y-8">
        {REGISTER.map((group) => (
          <section key={group.key}>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
              <span aria-hidden="true" className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: group.color }} />
              {ui[group.key]}
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {group.items.map(([jp, reading]) => {
                const meaning = MEANINGS[locale][idx++];
                return (
                  <div key={jp} className="rounded-2xl border bg-surface px-4 py-5 text-center" style={{ borderColor: group.color + '66' }}>
                    <p lang="ja" className="font-jp text-2xl font-semibold text-ink">{jp}</p>
                    <p className="mt-1 text-sm text-accent">{reading}</p>
                    <p className="mt-1 text-sm text-muted">{meaning}</p>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      <section className="mt-14 rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">{ui.brk}</h2>
        <p lang="ja" className="font-jp mt-4 text-xl text-ink">今日は楽しかったね。</p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {BREAKDOWN.map(([jp, reading, meaning]) => (
            <div key={jp} className="rounded-xl border border-line px-3 py-4 text-center">
              <p lang="ja" className="font-jp text-xl font-semibold text-ink">{jp}</p>
              <p className="mt-1 text-xs text-accent">{reading}</p>
              <p className="mt-1 text-xs text-muted">{meaning[locale]}</p>
            </div>
          ))}
        </div>
        <h3 className="mt-8 text-lg font-semibold text-ink">{ui.tones}</h3>
        <ul className="mt-3 space-y-2">
          {TONES.map(([jp, label]) => (
            <li key={jp} className="flex flex-wrap items-baseline gap-x-3">
              <span className="rounded-full border border-accent/60 px-2 py-0.5 text-xs font-semibold text-accent">{label[locale]}</span>
              <span lang="ja" className="font-jp text-[15px] text-ink">{jp}</span>
            </li>
          ))}
        </ul>
      </section>
      <h2 className="mt-14 text-lg font-semibold text-ink">{ui.works}</h2>
      <WorksGrid locale={locale} slugs={PHRASE_WORKS} />
    </>
  );
}
