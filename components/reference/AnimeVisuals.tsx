import Image from 'next/image';
import type { Locale } from '@/lib/i18n';
import type { AnimePageKey } from '@/lib/reference/anime-copy';
import { SaasCta } from './SaasCta';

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
  'naruto': { slug: 'naruto', name: "Naruto", level: 'N3', source: 'https://shop.viz.com/collections/naruto/products/naruto-vol-1-uzumaki-naruto' },
  'death-note': { slug: 'death-note', name: "Death Note", level: 'N2', source: 'https://www.viz.com/manga-books/manga/death-note-volume-1/product/513/digital' },
  'dragon-ball': { slug: 'dragon-ball', name: "Dragon Ball", level: 'N4–N3', source: 'https://www.viz.com/manga-books/manga/dragon-ball-volume-1-0/product/104' },
  'attack-on-titan': { slug: 'attack-on-titan', name: "Attack on Titan", level: 'N2', source: 'https://www.penguinrandomhouse.com/books/218360/attack-on-titan-1-by-hajime-isayama/' },
  'demon-slayer': { slug: 'demon-slayer', name: "Demon Slayer", level: 'N3', source: 'https://www.viz.com/manga-books/manga/demon-slayer-kimetsu-no-yaiba-volume-1/product/5547' },
  'jujutsu-kaisen': { slug: 'jujutsu-kaisen', name: "Jujutsu Kaisen", level: 'N2', source: 'https://www.viz.com/manga-books/manga/jujutsu-kaisen-volume-1/product/6116' },
  'my-hero-academia': { slug: 'my-hero-academia', name: "My Hero Academia", level: 'N3', source: 'https://www.viz.com/manga-books/manga/my-hero-academia-volume-1/product/3767' },
  'kagurabachi': { slug: 'kagurabachi', name: "Kagurabachi", level: 'N3–N2', source: 'https://www.viz.com/manga-books/manga/kagurabachi-volume-1/product/8072' },
  'sakamoto-days': { slug: 'sakamoto-days', name: "Sakamoto Days", level: 'N3', source: 'https://www.viz.com/manga-books/manga/sakamoto-days-volume-1/product/7027' },
  'chainsaw-man': { slug: 'chainsaw-man', name: "Chainsaw Man", level: 'N3', source: 'https://www.viz.com/manga-books/manga/chainsaw-man-volume-1/product/6419' },
  'hells-paradise': { slug: 'hells-paradise', name: "Hell's Paradise", level: 'N2', source: 'https://www.viz.com/manga-books/manga/hell-s-paradise-jigokuraku-volume-1/product/6210/paperback' },
  'solo-leveling': { slug: 'solo-leveling', name: "Solo Leveling", level: 'N3', source: 'https://yenpress.com/titles/9781975319441-solo-leveling-vol-1-comic' },
  'fullmetal-alchemist': { slug: 'fullmetal-alchemist', name: "Fullmetal Alchemist", level: 'N3', source: 'https://www.viz.com/manga-books/manga/fullmetal-alchemist-volume-1/product/399' },
  'kindergarten-wars': { slug: 'kindergarten-wars', name: "Kindergarten Wars", level: 'N3', source: 'https://yenpress.com/titles/9798855409093-kindergarten-wars-vol-1' },
  'blue-lock': { slug: 'blue-lock', name: "Blue Lock", level: 'N3', source: 'https://kodansha.us/series/blue-lock/volume-1/' },
  'hunter-x-hunter': { slug: 'hunter-x-hunter', name: "Hunter x Hunter", level: 'N3', source: 'https://www.viz.com/manga-books/manga/hunter-x-hunter-volume-1/product/339/paperback' },
  'apothecary-diaries': { slug: 'apothecary-diaries', name: "The Apothecary Diaries", level: 'N2', source: 'https://squareenixmangaandbooks.square-enix-games.com/en-us/product/9781646090709' },
  'daemons-shadow-realm': { slug: 'daemons-shadow-realm', name: "Daemons of the Shadow Realm", level: 'N3', source: 'https://squareenixmangaandbooks.square-enix-games.com/en-us/product/9781646091867' },
  'black-clover': { slug: 'black-clover', name: "Black Clover", level: 'N3', source: 'https://www.viz.com/manga-books/manga/black-clover-volume-1/product/4795' },
  'monster': { slug: 'monster', name: "Monster", level: 'N2–N1', source: 'https://shop.viz.com/products/monster-the-perfect-edition-vol-1' },
  'berserk': { slug: 'berserk', name: "Berserk", level: 'N2–N1', source: 'https://www.darkhorse.com/books/12-705/berserk-volume-1-tpb/' },
  'vinland-saga': { slug: 'vinland-saga', name: "Vinland Saga", level: 'N2–N1', source: 'https://kodansha.us/series/vinland-saga/volume-1/' },
  'vagabond': { slug: 'vagabond', name: "Vagabond", level: 'N1', source: 'https://www.viz.com/manga-books/manga/vagabond-definitive-edition-volume-1/product/8139' },
  'ghost-in-the-shell': { slug: 'ghost-in-the-shell', name: "Ghost in the Shell", level: 'N1', source: 'https://kodansha.us/series/the-ghost-in-the-shell/volume-1/' },
  'pluto': { slug: 'pluto', name: "Pluto", level: 'N2–N1', source: 'https://www.viz.com/manga-books/manga/pluto-urasawa-x-tezuka-volume-1/product/1455/digital' },
  'legend-galactic-heroes': { slug: 'legend-galactic-heroes', name: "Legend of the Galactic Heroes", level: 'N1', source: 'https://www.viz.com/manga-books/novel/legend-of-the-galactic-heroes-volume-1/product/3720' },
  'pokemon': { slug: 'pokemon', name: "Pokémon", level: 'N4', source: 'https://www.viz.com/manga-books/manga/pokemon-adventures-volume-1/product/1958' },
};
const NOTES: Record<string, Record<Locale, [string, string]>> = {"chis-sweet-home": {"en": ["Slow family speech", "Childish words to enjoy, not copy"], "fr": ["Parole familiale lente", "Mots enfantins à savourer, pas copier"], "de": ["Langsame Familiensprache", "Kinderwörter genießen, nicht kopieren"], "es": ["Habla familiar lenta", "Palabras infantiles para disfrutar, no copiar"], "ko": ["느린 가족 대화", "아이 말투는 즐기되 따라 하지 않기"], "vi": ["Thoại gia đình chậm", "Giọng trẻ con để thưởng thức, đừng bắt chước"]}, "doraemon": {"en": ["Daily school and home words", "Some old fashioned expressions"], "fr": ["Mots école et maison", "Quelques expressions anciennes"], "de": ["Schul und Alltagswörter", "Manche altmodische Ausdrücke"], "es": ["Palabras de escuela y casa", "Algunas expresiones antiguas"], "ko": ["학교와 집 일상 단어", "조금 옛날 표현도 있음"], "vi": ["Từ trường học và gia đình", "Một số cách nói hơi cũ"]}, "shirokuma-cafe": {"en": ["Polite cafe small talk", "Animal puns fly fast"], "fr": ["Petite conversation polie de café", "Jeux de mots animaux rapides"], "de": ["Höflicher Café Smalltalk", "Tier Wortspiele sind schnell"], "es": ["Charla educada de café", "Juegos de palabras de animales rápidos"], "ko": ["정중한 카페 스몰토크", "동물 말장난은 빠르게 지나감"], "vi": ["Trò chuyện lịch sự quán cà phê", "Chơi chữ động vật khá nhanh"]}, "yuru-camp": {"en": ["Calm hobby and nature words", "Camping terms pile up"], "fr": ["Mots calmes loisirs et nature", "Termes de camping en nombre"], "de": ["Ruhige Hobby und Naturwörter", "Viele Camping Begriffe"], "es": ["Palabras tranquilas de aficiones y naturaleza", "Muchos términos de camping"], "ko": ["잔잔한 취미와 자연 단어", "캠핑 용어가 많이 나옴"], "vi": ["Từ sở thích và thiên nhiên êm", "Nhiều thuật ngữ cắm trại"]}, "frieren": {"en": ["Calm narration, fantasy words", "Magic terms are not daily Japanese"], "fr": ["Narration calme, mots fantasy", "Termes magiques pas quotidiens"], "de": ["Ruhige Erzählung, Fantasy Wörter", "Magie Begriffe sind kein Alltag"], "es": ["Narración calmada, fantasía", "Términos mágicos no diarios"], "ko": ["차분한 내레이션, 판타지 단어", "마법 용어는 일상어가 아님"], "vi": ["Lời kể êm, từ fantasy", "Thuật ngữ phép thuật không hằng ngày"]}, "haikyu": {"en": ["School, team and sports speech", "Shouting and slang at speed"], "fr": ["Parole école, équipe et sport", "Cris et argot à grande vitesse"], "de": ["Schul, Team und Sportsprache", "Schreien und Slang in Tempo"], "es": ["Habla de escuela, equipo y deporte", "Gritos y jerga a velocidad"], "ko": ["학교, 팀, 스포츠 말투", "외침과 속어가 빠름"], "vi": ["Thoại trường học, đội và thể thao", "La hét và tiếng lóng nhanh"]}, "yotsuba": {"en": ["Short daily bubbles, furigana", "Child speech, check register"], "fr": ["Bulles quotidiennes courtes, furigana", "Parole enfantine, vérifier le registre"], "de": ["Kurze Alltagsblasen, Furigana", "Kindersprache, Register prüfen"], "es": ["Globos diarios cortos, furigana", "Habla infantil, revisa registro"], "ko": ["짧은 일상 말풍선, 후리가나", "아이 말투, 말투 확인 필요"], "vi": ["Bong bóng đời thường ngắn, furigana", "Giọng trẻ con, kiểm tra sắc thái"]}, "takagi-san": {"en": ["School teasing, daily verbs", "Casual speech between classmates"], "fr": ["Taquineries école, verbes quotidiens", "Parole familière entre camarades"], "de": ["Schul Necken, Alltagsverben", "Lockere Sprache unter Mitschülern"], "es": ["Bromas escolares, verbos diarios", "Habla informal entre compañeros"], "ko": ["학교 장난, 일상 동사", "반 친구끼리 반말 많음"], "vi": ["Trêu đùa trường học, động từ hằng ngày", "Thoại thân mật giữa bạn học"]}, "komi": {"en": ["School life, written notes", "Silence means fewer spoken lines"], "fr": ["Vie scolaire, notes écrites", "Silence égale moins de répliques"], "de": ["Schulleben, geschriebene Notizen", "Stille heißt weniger gesprochene Zeilen"], "es": ["Vida escolar, notas escritas", "Silencio, menos líneas habladas"], "ko": ["학교 생활, 필담 많음", "침묵이라 spoken 대사 적음"], "vi": ["Đời học sinh, nhiều ghi giấy", "Ít thoại nói vì nhân vật ít nói"]}, "one-piece": {"en": ["Adventure, pirate slang", "Dialect and invented terms"], "fr": ["Aventure, argot pirate", "Dialecte et termes inventés"], "de": ["Abenteuer, Piraten Slang", "Dialekt und erfundene Begriffe"], "es": ["Aventura, jerga pirata", "Dialecto y términos inventados"], "ko": ["모험, 해적 속어", "사투리와 지어낸 용어"], "vi": ["Phiêu lưu, tiếng lóng hải tặc", "Phương ngữ và thuật ngữ bịa"]}, "spy-family": {"en": ["Family and school, some spy terms", "Child and formal speech mix"], "fr": ["Famille et école, termes espion", "Mélange enfantin et formel"], "de": ["Familie und Schule, Spion Begriffe", "Kinder und formelle Sprache gemischt"], "es": ["Familia y escuela, términos espía", "Mezcla infantil y formal"], "ko": ["가족과 학교, 스파이 용어", "아이 말투와 격식체 섞임"], "vi": ["Gia đình và trường học, từ gián điệp", "Trộn giọng trẻ con và trang trọng"]}, "naruto": {"en": ["Ninja words, loud casual speech", "Rude hero endings, do not copy"], "fr": ["Mots ninja, parole familière forte", "Fins de héros rudes, ne pas copier"], "de": ["Ninja Wörter, laute lockere Sprache", "Grobe Heldenendungen, nicht kopieren"], "es": ["Palabras ninja, habla informal fuerte", "Finales de héroe rudos, no copiar"], "ko": ["닌자 단어, 큰 반말", "주인공 말끝, 따라 하지 않기"], "vi": ["Từ ninja, thoại thân mật ồn", "Đuôi câu anh hùng thô, đừng bắt chước"]}, "death-note": {"en": ["Dense dialogue, police and formal speech", "Hard reading, dark vocabulary"], "fr": ["Dialogues denses, police et formel", "Lecture dure, vocabulaire sombre"], "de": ["Dichte Dialoge, Polizei und formell", "Schwere Lektüre, dunkles Vokabular"], "es": ["Diálogos densos, policía y formal", "Lectura dura, vocabulario oscuro"], "ko": ["빽빽한 대사, 경찰과 격식체", "어려운 읽기, 어두운 어휘"], "vi": ["Thoại dày, cảnh sát và trang trọng", "Đọc khó, từ vựng u tối"]}, "dragon-ball": {"en": ["Simple early speech, battle words", "Rude fighting talk"], "fr": ["Parole simple au début, mots de combat", "Parole de bagarre rude"], "de": ["Einfache Sprache am Anfang, Kampfwörter", "Grobe Streitsprache"], "es": ["Habla simple al inicio, palabras de combate", "Habla de pelea ruda"], "ko": ["초반은 쉬운 말, 전투 단어", "거친 싸움 말투"], "vi": ["Đầu truyện thoại đơn giản, từ chiến đấu", "Giọng gây sự thô"]}, "attack-on-titan": {"en": ["Military words, no furigana in manga", "Dark, dense, hard listening"], "fr": ["Mots militaires, manga sans furigana", "Sombre, dense, écoute dure"], "de": ["Militärwörter, Manga ohne Furigana", "Dunkel, dicht, schwer zu hören"], "es": ["Palabras militares, manga sin furigana", "Oscuro, denso, escucha dura"], "ko": ["군사 단어, 만화 후리가나 없음", "어둡고 빽빽해 듣기 어려움"], "vi": ["Từ quân sự, manga không furigana", "U tối, dày, nghe khó"]}, "demon-slayer": {"en": ["Kind hero, period words", "Old fashioned terms pile up"], "fr": ["Héros gentil, mots d’époque", "Termes anciens en nombre"], "de": ["Freundlicher Held, Zeitwörter", "Viele altmodische Begriffe"], "es": ["Héroe amable, palabras de época", "Muchos términos antiguos"], "ko": ["착한 주인공, 시대 단어", "옛날 용어가 많이 나옴"], "vi": ["Anh hùng hiền, từ thời xưa", "Nhiều thuật ngữ cổ"]}, "jujutsu-kaisen": {"en": ["School plus curse terms", "Technical explanations are dense"], "fr": ["École et termes de malédiction", "Explications techniques denses"], "de": ["Schule plus Fluch Begriffe", "Technische Erklärungen sind dicht"], "es": ["Escuela y términos de maldición", "Explicaciones técnicas densas"], "ko": ["학교와 저주 용어", "기술 설명이 빽빽함"], "vi": ["Trường học và thuật ngữ nguyền", "Giải thích kỹ thuật dày"]}, "my-hero-academia": {"en": ["School, heroes, clear narration", "Quirk terms are invented"], "fr": ["École, héros, narration claire", "Termes de pouvoirs inventés"], "de": ["Schule, Helden, klare Erzählung", "Kraft Begriffe sind erfunden"], "es": ["Escuela, héroes, narración clara", "Términos de poderes inventados"], "ko": ["학교, 히어로, 또렷한 내레이션", "개성 용어는 지어낸 말"], "vi": ["Trường học, anh hùng, lời kể rõ", "Thuật ngữ năng lực là bịa"]}, "pokemon": {"en": ["Simple repeated lines, creature names", "Names differ by language"], "fr": ["Phrases simples répétées, noms de créatures", "Les noms changent selon la langue"], "de": ["Einfache wiederholte Sätze, Kreaturennamen", "Namen unterscheiden sich je Sprache"], "es": ["Frases simples repetidas, nombres de criaturas", "Los nombres cambian por idioma"], "ko": ["쉽고 반복되는 대사, 포켓몬 이름", "이름은 언어마다 다름"], "vi": ["Câu đơn giản lặp lại, tên Pokémon", "Tên khác nhau theo ngôn ngữ"]}, "kagurabachi": {"en": ["Swordsmith, yakuza and sorcerers", "Anime announced for 2027, manga first"], "fr": ["Forgeron, yakuza et sorciers", "Anime annoncé pour 2027, manga d’abord"], "de": ["Schmied, Yakuza und Zauberer", "Anime für 2027 angekündigt, erst Manga"], "es": ["Herrero, yakuza y hechiceros", "Anime anunciado para 2027, primero el manga"], "ko": ["도공, 야쿠자, 술사", "애니는 2027년 예정, 만화 먼저"], "vi": ["Thợ rèn, yakuza và thuật sĩ", "Anime dự kiến 2027, đọc manga trước"]}, "sakamoto-days": {"en": ["Shop, family and assassin slang", "Fast jokes and hitman terms"], "fr": ["Boutique, famille et argot tueur", "Blagues rapides et termes de tueur"], "de": ["Laden, Familie und Killer Slang", "Schnelle Witze und Killer Begriffe"], "es": ["Tienda, familia y jerga de sicario", "Bromas rápidas y términos de sicario"], "ko": ["가게, 가족, 킬러 속어", "빠른 농담과 킬러 용어"], "vi": ["Cửa hàng, gia đình, lóng sát thủ", "Đùa nhanh, thuật ngữ sát thủ"]}, "chainsaw-man": {"en": ["Simple hero speech, devil words", "Crude slang, dark humour"], "fr": ["Parole simple du héros, mots démons", "Argot cru, humour noir"], "de": ["Einfache Heldensprache, Teufelswörter", "Grober Slang, schwarzer Humor"], "es": ["Habla simple del héroe, demonios", "Jerga cruda, humor negro"], "ko": ["주인공의 쉬운 말, 악마 단어", "거친 속어, 블랙 유머"], "vi": ["Thoại anh hùng đơn giản, từ quỷ", "Tiếng lóng thô, hài đen"]}, "hells-paradise": {"en": ["Ninja, period and island words", "Old terms, mature scenes"], "fr": ["Ninja, mots d’époque et d’île", "Termes anciens, scènes matures"], "de": ["Ninja, Zeit und Inselwörter", "Alte Begriffe, reife Szenen"], "es": ["Ninja, época e isla", "Términos antiguos, escenas maduras"], "ko": ["닌자, 시대, 섬 단어", "옛 용어, 성인 장면"], "vi": ["Ninja, từ thời xưa và đảo", "Thuật ngữ cổ, cảnh người lớn"]}, "solo-leveling": {"en": ["Korean manhwa, Japanese via the anime", "Not a Japanese manga originally"], "fr": ["Manhwa coréen, japonais via l’anime", "Pas un manga japonais à l’origine"], "de": ["Koreanischer Manhwa, Japanisch über Anime", "Ursprünglich kein japanischer Manga"], "es": ["Manhwa coreano, japonés vía el anime", "No es manga japonés de origen"], "ko": ["한국 만화, 일본어는 애니로", "원래 일본 만화가 아님"], "vi": ["Manhwa Hàn, tiếng Nhật qua anime", "Gốc không phải manga Nhật"]}, "fullmetal-alchemist": {"en": ["Military, alchemy, clear heroes", "Science and army terms"], "fr": ["Militaire, alchimie, héros clairs", "Termes science et armée"], "de": ["Militär, Alchemie, klare Helden", "Wissenschaft und Armee Begriffe"], "es": ["Militar, alquimia, héroes claros", "Términos de ciencia y ejército"], "ko": ["군대, 연금술, 또렷한 주인공", "과학과 군대 용어"], "vi": ["Quân đội, giả kim, anh hùng rõ", "Thuật ngữ khoa học và quân đội"]}, "kindergarten-wars": {"en": ["Kindergarten daily words, assassin comedy", "Manga only for now, fast gags"], "fr": ["Mots de maternelle, comédie tueur", "Manga seulement pour l’instant"], "de": ["Kindergarten Alltag, Killer Komödie", "Vorerst nur Manga, schnelle Gags"], "es": ["Palabras de jardín, comedia de sicarios", "Solo manga por ahora"], "ko": ["유치원 일상 단어, 킬러 코미디", "지금은 만화만, 빠른 개그"], "vi": ["Từ mẫu giáo, hài sát thủ", "Hiện chỉ có manga, gag nhanh"]}, "blue-lock": {"en": ["Football, ego and training speech", "Shouting and sports slang"], "fr": ["Football, ego et entraînement", "Cris et argot sportif"], "de": ["Fußball, Ego und Training", "Schreien und Sport Slang"], "es": ["Fútbol, ego y entrenamiento", "Gritos y jerga deportiva"], "ko": ["축구, 자존심, 훈련 말투", "외침과 스포츠 속어"], "vi": ["Bóng đá, cái tôi, luyện tập", "La hét và lóng thể thao"]}, "hunter-x-hunter": {"en": ["Exam, adventure, clear early speech", "Later arcs get very dense"], "fr": ["Examen, aventure, début clair", "Arcs tardifs très denses"], "de": ["Prüfung, Abenteuer, klarer Anfang", "Spätere Arcs sehr dicht"], "es": ["Examen, aventura, inicio claro", "Arcos tardíos muy densos"], "ko": ["시험, 모험, 초반은 또렷함", "후반 에피소드는 빽빽함"], "vi": ["Kỳ thi, phiêu lưu, đầu rõ", "Arc sau rất dày"]}, "apothecary-diaries": {"en": ["Palace, medicine, formal speech", "Period and medical terms"], "fr": ["Palais, médecine, parole formelle", "Termes d’époque et médicaux"], "de": ["Palast, Medizin, formelle Sprache", "Zeit und Medizin Begriffe"], "es": ["Palacio, medicina, habla formal", "Términos de época y médicos"], "ko": ["궁궐, 의학, 격식체", "시대와 의학 용어"], "vi": ["Cung điện, y học, thoại trang trọng", "Thuật ngữ cổ và y học"]}, "daemons-shadow-realm": {"en": ["Village, twins and daemon terms", "By the Fullmetal Alchemist author"], "fr": ["Village, jumeaux et démons", "Par l’autrice de Fullmetal Alchemist"], "de": ["Dorf, Zwillinge und Dämonen", "Von der Fullmetal Alchemist Autorin"], "es": ["Pueblo, gemelos y demonios", "De la autora de Fullmetal Alchemist"], "ko": ["마을, 쌍둥이, 데몬 용어", "강철의 연금술사 작가"], "vi": ["Làng, sinh đôi và daemon", "Cùng tác giả Fullmetal Alchemist"]}, "black-clover": {"en": ["Magic school, loud clear hero", "Spell names are invented"], "fr": ["École de magie, héros clair et fort", "Noms de sorts inventés"], "de": ["Magieschule, lauter klarer Held", "Zaubernamen sind erfunden"], "es": ["Escuela de magia, héroe claro", "Nombres de hechizos inventados"], "ko": ["마법 학교, 크고 또렷한 주인공", "마법 이름은 지어낸 말"], "vi": ["Trường phép thuật, anh hùng rõ", "Tên phép là bịa"]}, "monster": {"en": ["Medicine, police, post Cold War Europe", "Long adult dialogue, few furigana cues"], "fr": ["Médecine, police, Europe post guerre froide", "Longs dialogues adultes"], "de": ["Medizin, Polizei, Europa nach dem Kalten Krieg", "Lange Erwachsenendialoge"], "es": ["Medicina, policía, Europa pos Guerra Fría", "Diálogos adultos largos"], "ko": ["의학, 경찰, 냉전 이후 유럽", "긴 성인 대사"], "vi": ["Y học, cảnh sát, châu Âu hậu Chiến tranh Lạnh", "Thoại người lớn dài"]}, "berserk": {"en": ["Medieval war, religion, philosophy", "Archaic and brutal speech, mature"], "fr": ["Guerre médiévale, religion, philosophie", "Parole archaïque et brutale, mature"], "de": ["Mittelalterkrieg, Religion, Philosophie", "Archaische brutale Sprache, Erwachsene"], "es": ["Guerra medieval, religión, filosofía", "Habla arcaica y brutal, adulto"], "ko": ["중세 전쟁, 종교, 철학", "고어투와 거친 말, 성인물"], "vi": ["Chiến tranh trung cổ, tôn giáo, triết học", "Thoại cổ và tàn bạo, người lớn"]}, "vinland-saga": {"en": ["Vikings, history, politics, farming", "Historical terms, no furigana"], "fr": ["Vikings, histoire, politique, agriculture", "Termes historiques, sans furigana"], "de": ["Wikinger, Geschichte, Politik, Landwirtschaft", "Historische Begriffe, kein Furigana"], "es": ["Vikingos, historia, política, agricultura", "Términos históricos, sin furigana"], "ko": ["바이킹, 역사, 정치, 농업", "역사 용어, 후리가나 없음"], "vi": ["Viking, lịch sử, chính trị, nông nghiệp", "Thuật ngữ lịch sử, không furigana"]}, "vagabond": {"en": ["Samurai era, Zen, literary narration", "Period speech, dense kanji, manga only"], "fr": ["Ère samouraï, zen, narration littéraire", "Parole d’époque, kanji denses, manga seulement"], "de": ["Samurai Zeit, Zen, literarische Erzählung", "Zeitsprache, dichte Kanji, nur Manga"], "es": ["Era samurái, zen, narración literaria", "Habla de época, kanji densos, solo manga"], "ko": ["사무라이 시대, 선, 문학적 서술", "시대 말투, 빽빽한 한자, 만화만"], "vi": ["Thời samurai, Thiền, lời kể văn học", "Thoại cổ, kanji dày, chỉ manga"]}, "ghost-in-the-shell": {"en": ["Politics, tech, philosophy, law", "Technical notes and abstract debate"], "fr": ["Politique, tech, philosophie, droit", "Notes techniques et débats abstraits"], "de": ["Politik, Technik, Philosophie, Recht", "Technische Notizen, abstrakte Debatten"], "es": ["Política, tecnología, filosofía, derecho", "Notas técnicas y debate abstracto"], "ko": ["정치, 기술, 철학, 법", "기술 주석과 추상적 논쟁"], "vi": ["Chính trị, công nghệ, triết học, luật", "Chú thích kỹ thuật, tranh luận trừu tượng"]}, "pluto": {"en": ["Robot rights, war, detective story", "Legal and emotional adult dialogue"], "fr": ["Droits des robots, guerre, enquête", "Dialogues juridiques et adultes"], "de": ["Roboterrechte, Krieg, Krimi", "Juristische und erwachsene Dialoge"], "es": ["Derechos robots, guerra, detective", "Diálogos legales y adultos"], "ko": ["로봇 권리, 전쟁, 수사", "법률과 성인 대사"], "vi": ["Quyền robot, chiến tranh, trinh thám", "Thoại pháp lý, người lớn"]}, "legend-galactic-heroes": {"en": ["Space opera, politics, military strategy", "Formal speeches, huge cast, novel first"], "fr": ["Space opera, politique, stratégie militaire", "Discours formels, immense casting, roman d’abord"], "de": ["Space Opera, Politik, Militärstrategie", "Formelle Reden, riesige Besetzung, Roman zuerst"], "es": ["Space opera, política, estrategia militar", "Discursos formales, reparto enorme, novela primero"], "ko": ["스페이스 오페라, 정치, 군사 전략", "격식 연설, 거대한 등장인물, 소설 원작"], "vi": ["Space opera, chính trị, chiến lược quân sự", "Diễn văn trang trọng, dàn nhân vật lớn, tiểu thuyết gốc"]}};
const UI: Record<Locale, Record<string,string>> = {"en": {"phrasesTitle": "Full phrases first, sorted by register", "wordsTitle": "And the words you hear all the time", "famousTitle": "The famous ones everyone knows", "trendingTitle": "Trending now and reader picks", "n1Title": "N1: the advanced shelf", "n1Intro": "N1 means adult Japanese at full speed: politics, medicine, law, history, philosophy and literary narration, with dense kanji and little repetition. These works go beyond N2. Yumo covers vocabulary up to N1, including 2,794 N1 words, so the widget keeps feeding you the top of the ladder.", "credit": "Official artwork © its rights holders, shown to identify the work.", "source": "Source", "alt": "Official artwork of", "green": "Say anywhere", "yellow": "Friends only", "red": "Anime only", "brk": "One line, word by word", "tones": "Same meaning, 3 tones", "works": "Works cited on this page"}, "fr": {"phrasesTitle": "D’abord les phrases complètes, triées par registre", "wordsTitle": "Et les mots qu’on entend tout le temps", "famousTitle": "Les très connus que tout le monde connaît", "trendingTitle": "Tendance et demandés", "n1Title": "N1 : l’étagère avancée", "n1Intro": "N1 veut dire japonais adulte à pleine vitesse : politique, médecine, droit, histoire, philosophie et narration littéraire, kanji denses et peu de répétitions. Ces œuvres dépassent N2. Yumo couvre le vocabulaire jusqu’à N1, dont 2 794 mots N1, le widget te nourrit donc tout en haut de l’échelle.", "credit": "Image officielle © ayants droit, montrée pour identifier l’œuvre.", "source": "Source", "alt": "Image officielle de", "green": "À dire partout", "yellow": "Entre amis", "red": "Anime seulement", "brk": "Une réplique, mot à mot", "tones": "Même sens, 3 tons", "works": "Œuvres citées sur cette page"}, "de": {"phrasesTitle": "Zuerst ganze Sätze, nach Register sortiert", "wordsTitle": "Und die Wörter, die man ständig hört", "famousTitle": "Die berühmten, die jeder kennt", "trendingTitle": "Gerade angesagt und Leserwünsche", "n1Title": "N1: das fortgeschrittene Regal", "n1Intro": "N1 heißt Erwachsenenjapanisch in vollem Tempo: Politik, Medizin, Recht, Geschichte, Philosophie und literarische Erzählung, dichte Kanji, wenig Wiederholung. Diese Werke gehen über N2 hinaus. Yumo deckt Wortschatz bis N1 ab, darunter 2.794 N1 Wörter.", "credit": "Offizielles Artwork © Rechteinhaber, zur Identifizierung des Werks gezeigt.", "source": "Quelle", "alt": "Offizielles Artwork von", "green": "Überall sagbar", "yellow": "Nur Freunde", "red": "Nur Anime", "brk": "Eine Zeile, Wort für Wort", "tones": "Gleiche Bedeutung, 3 Tonlagen", "works": "Auf dieser Seite genannte Werke"}, "es": {"phrasesTitle": "Primero frases completas, por registro", "wordsTitle": "Y las palabras que se oyen siempre", "famousTitle": "Los famosos que todos conocen", "trendingTitle": "Tendencia y pedidos", "n1Title": "N1: el estante avanzado", "n1Intro": "N1 significa japonés adulto a toda velocidad: política, medicina, derecho, historia, filosofía y narración literaria, kanji densos y poca repetición. Estas obras superan N2. Yumo cubre vocabulario hasta N1, con 2.794 palabras N1.", "credit": "Imagen oficial © sus titulares, mostrada para identificar la obra.", "source": "Fuente", "alt": "Imagen oficial de", "green": "Dilo en todas partes", "yellow": "Solo amigos", "red": "Solo anime", "brk": "Una línea, palabra por palabra", "tones": "Mismo sentido, 3 tonos", "works": "Obras citadas en esta página"}, "ko": {"phrasesTitle": "먼저 완성된 문장부터, 말투별로", "wordsTitle": "그리고 계속 듣게 되는 단어들", "famousTitle": "모두가 아는 유명 작품", "trendingTitle": "지금 뜨는 작품과 요청 작품", "n1Title": "N1: 고급 서가", "n1Intro": "N1은 성인 일본어를 제 속도로 읽고 듣는 단계예요. 정치, 의학, 법, 역사, 철학, 문학적 서술, 빽빽한 한자와 적은 반복이 나옵니다. 이 작품들은 N2를 넘어요. Yumo는 N1 단어 2,794개를 포함해 N1까지 어휘를 다룹니다.", "credit": "공식 이미지 © 권리자, 작품을 식별하기 위해 표시했습니다.", "source": "출처", "alt": "공식 이미지", "green": "어디서든 OK", "yellow": "친구끼리만", "red": "애니에서만", "brk": "한 대사, 단어별로", "tones": "같은 뜻, 3가지 말투", "works": "이 페이지에서 인용한 작품"}, "vi": {"phrasesTitle": "Câu hoàn chỉnh trước, xếp theo sắc thái", "wordsTitle": "Và những từ nghe hoài trong anime", "famousTitle": "Những bộ nổi tiếng ai cũng biết", "trendingTitle": "Đang thịnh hành và được yêu cầu", "n1Title": "N1: kệ nâng cao", "n1Intro": "N1 nghĩa là tiếng Nhật người lớn ở tốc độ thật: chính trị, y học, luật, lịch sử, triết học và lời kể văn học, kanji dày, ít lặp lại. Các bộ này vượt N2. Yumo phủ từ vựng đến N1, gồm 2.794 từ N1.", "credit": "Hình chính thức © chủ sở hữu quyền, hiển thị để nhận diện tác phẩm.", "source": "Nguồn", "alt": "Hình chính thức của", "green": "Dùng mọi nơi", "yellow": "Chỉ bạn bè", "red": "Chỉ trong anime", "brk": "Một câu thoại, từng từ", "tones": "Cùng nghĩa, 3 sắc thái", "works": "Tác phẩm được nhắc trên trang này"}};
const MEANINGS: Record<Locale, string[]> = {"en": ["amazing", "cute", "thank you", "good luck", "it is fine", "I see", "amazing / oh no", "seriously", "wait a second", "it cannot be helped", "rude you", "rude you", "fighting talk", "hero ending", "samurai speech"], "fr": ["génial", "mignon", "merci", "bon courage", "ça va", "je vois", "génial / aïe", "sérieusement", "attends une seconde", "on n'y peut rien", "tu, rude", "tu, rude", "cherche bagarre", "fin de héros", "parole samouraï"], "de": ["toll", "süß", "danke", "viel Erfolg", "alles gut", "verstehe", "toll / oh nein", "ernsthaft", "warte kurz", "kann man nichts machen", "grobes du", "grobes du", "Streitsprache", "Heldenendung", "Samurai Sprache"], "es": ["increíble", "lindo", "gracias", "ánimo", "está bien", "ya veo", "increíble / uy", "en serio", "espera un segundo", "no hay remedio", "tú, rudo", "tú, rudo", "busca pelea", "final de héroe", "habla samurái"], "ko": ["대단해", "귀여워", "고마워", "힘내", "괜찮아", "그렇구나", "대박 / 큰일", "진짜로", "잠깐만", "어쩔 수 없어", "무례한 너", "무례한 너", "싸움 말투", "주인공 말끝", "사무라이 말투"], "vi": ["tuyệt", "dễ thương", "cảm ơn", "cố lên", "không sao", "ra vậy", "đỉnh / thôi xong", "thật á", "chờ chút", "đành chịu", "mày, thô lỗ", "mày, thô lỗ", "giọng gây sự", "đuôi câu anh hùng", "giọng samurai"]};

const ANIME_WORKS = ['chis-sweet-home','doraemon','shirokuma-cafe','yuru-camp','frieren','haikyu'];
const FAMOUS_ANIME = ['pokemon','naruto','dragon-ball','death-note','attack-on-titan','demon-slayer','jujutsu-kaisen','my-hero-academia','one-piece'];
const TRENDING_ANIME = ['kagurabachi','sakamoto-days','chainsaw-man','hells-paradise','solo-leveling','fullmetal-alchemist','blue-lock','hunter-x-hunter','apothecary-diaries','black-clover'];
const TRENDING_MANGA = ['kagurabachi','sakamoto-days','chainsaw-man','hells-paradise','solo-leveling','fullmetal-alchemist','kindergarten-wars','blue-lock','hunter-x-hunter','apothecary-diaries','daemons-shadow-realm','black-clover'];
const FAMOUS_MANGA = ['naruto','dragon-ball','death-note','attack-on-titan','demon-slayer','jujutsu-kaisen','my-hero-academia'];
const MANGA_WORKS = ['chis-sweet-home','yotsuba','takagi-san','komi','frieren','one-piece','spy-family'];
const N1_ANIME = ['monster','berserk','vinland-saga','ghost-in-the-shell','pluto','legend-galactic-heroes'];
const N1_MANGA = ['monster','berserk','vinland-saga','vagabond','ghost-in-the-shell','pluto'];
const PHRASE_WORKS = ['doraemon','naruto','one-piece','spy-family'];
const REGISTER: { color: string; key: string; items: [string,string][] }[] = [
  { color: '#10B981', key: 'green', items: [['すごい','sugoi'],['かわいい','kawaii'],['ありがとう','arigatō'],['がんばって','ganbatte'],['大丈夫','daijōbu'],['なるほど','naruhodo']] },
  { color: '#EAB308', key: 'yellow', items: [['やばい','yabai'],['マジで','maji de'],['ちょっと待って','chotto matte'],['しょうがない','shō ga nai']] },
  { color: '#F43F5E', key: 'red', items: [['おまえ','omae'],['きさま','kisama'],['てめえ','temee'],['だぜ','da ze'],['でござる','de gozaru']] },
];

const PHRASE_GROUPS: { color: string; key: string; items: [string,string,Record<Locale,string>][] }[] = [
  { color: '#10B981', key: 'green', items: [
    ['ありがとうございます','arigatō gozaimasu',{en:'thank you very much',fr:'merci beaucoup',de:'vielen Dank',es:'muchas gracias',ko:'정말 감사합니다',vi:'cảm ơn rất nhiều'}],
    ['がんばってください','ganbatte kudasai',{en:'good luck, you can do it',fr:'bon courage',de:'viel Erfolg',es:'ánimo, tú puedes',ko:'힘내세요',vi:'cố lên nhé'}],
    ['大丈夫です','daijōbu desu',{en:'it is fine, no problem',fr:'ça va, pas de souci',de:'alles gut, kein Problem',es:'está bien, sin problema',ko:'괜찮아요',vi:'không sao đâu'}],
    ['なるほど、そうですね','naruhodo, sō desu ne',{en:'I see, that makes sense',fr:'je vois, en effet',de:'verstehe, stimmt',es:'ya veo, tiene sentido',ko:'그렇구나, 맞아요',vi:'ra vậy, đúng rồi'}],
    ['すごいですね','sugoi desu ne',{en:'that is amazing',fr:'c’est génial',de:'das ist toll',es:'es increíble',ko:'대단하네요',vi:'tuyệt thật đấy'}],
    ['かわいいですね','kawaii desu ne',{en:'that is cute',fr:'c’est mignon',de:'das ist süß',es:'es lindo',ko:'귀엽네요',vi:'dễ thương quá'}],
  ]},
  { color: '#EAB308', key: 'yellow', items: [
    ['やばい、すごい','yabai, sugoi',{en:'wow, amazing',fr:'waouh, génial',de:'wow, krass',es:'guau, increíble',ko:'대박, 대단해',vi:'đỉnh thật'}],
    ['マジで？','maji de?',{en:'seriously?',fr:'sérieusement ?',de:'ernsthaft?',es:'¿en serio?',ko:'진짜로?',vi:'thật á?'}],
    ['ちょっと待って','chotto matte',{en:'wait a second',fr:'attends une seconde',de:'warte kurz',es:'espera un segundo',ko:'잠깐만',vi:'chờ chút'}],
    ['しょうがないな','shō ga nai na',{en:'it cannot be helped',fr:'on n’y peut rien',de:'kann man nichts machen',es:'no hay remedio',ko:'어쩔 수 없지',vi:'đành chịu thôi'}],
    ['いいじゃん','ii jan',{en:'nice, not bad',fr:'pas mal, sympa',de:'nicht schlecht',es:'nada mal',ko:'좋잖아',vi:'hay đấy chứ'}],
  ]},
  { color: '#F43F5E', key: 'red', items: [
    ['おまえ、やるな','omae, yaru na',{en:'you are good, hero style',fr:'tu assures, style héros',de:'du bist gut, Heldenstil',es:'eres bueno, estilo héroe',ko:'너 제법이네, 주인공 말투',vi:'ngươi khá đấy, giọng anh hùng'}],
    ['きさま、何者だ','kisama, nanimono da',{en:'who are you, villain style',fr:'qui es-tu, style méchant',de:'wer bist du, Schurkenstil',es:'¿quién eres?, estilo villano',ko:'네놈, 정체가 뭐냐',vi:'ngươi là ai, giọng phản diện'}],
    ['てめえ、許さない','temee, yurusanai',{en:'I will not forgive you, fighting talk',fr:'je ne te pardonnerai pas, cherche bagarre',de:'ich vergebe dir nicht, Streitsprache',es:'no te perdonaré, busca pelea',ko:'네놈, 용서 못 해',vi:'ta không tha cho ngươi, giọng gây sự'}],
    ['俺は負けないぜ','ore wa makenai ze',{en:'I will not lose, hero ending',fr:'je ne perdrai pas, fin de héros',de:'ich verliere nicht, Heldenendung',es:'no perderé, final de héroe',ko:'나는 지지 않아, 주인공 말끝',vi:'ta sẽ không thua, đuôi câu anh hùng'}],
    ['拙者は侍でござる','sessha wa samurai de gozaru',{en:'I am a samurai, fiction speech',fr:'je suis un samouraï, parole de fiction',de:'ich bin ein Samurai, Fiktionssprache',es:'soy un samurái, habla de ficción',ko:'나는 사무라이다, 시대극 말투',vi:'ta là samurai, giọng phim cổ trang'}],
  ]},
];

const BREAKDOWN: [string,string,Record<Locale,string>][] = [
  ['今日','kyō',{en:'today',fr:"aujourd'hui",de:'heute',es:'hoy',ko:'오늘',vi:'hôm nay'}],
  ['は','wa',{en:'topic marker',fr:'marqueur de thème',de:'Thema Partikel',es:'marcador de tema',ko:'주제 조사',vi:'trợ từ chủ đề'}],
  ['楽しかった','tanoshikatta',{en:'was fun, past of tanoshii',fr:'était amusant, passé',de:'war schön, Vergangenheit',es:'fue divertido, pasado',ko:'즐거웠어, 과거형',vi:'đã vui, quá khứ'}],
  ['ね','ne',{en:'right? shared feeling',fr:'hein, sentiment partagé',de:'oder, geteiltes Gefühl',es:'verdad, sentimiento compartido',ko:'그치, 공감',vi:'nhỉ, cảm xúc chung'}],
];
const TONE_MEANING: Record<Locale,string> = {en:'Today was fun.',fr:'Aujourd’hui c’était amusant.',de:'Heute war schön.',es:'Hoy fue divertido.',ko:'오늘 즐거웠어요.',vi:'Hôm nay rất vui.'};
const TONE_ROMAJI = ['kyō wa tanoshikatta ne.','kyō wa tanoshikatta desu ne.','honjitsu wa tanoshii hitotoki o arigatō gozaimashita.'];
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
  if (page === 'anime-to-learn-japanese') return (<><WorksGrid locale={locale} slugs={ANIME_WORKS} /><h2 className="mt-14 text-lg font-semibold text-ink">{ui.famousTitle}</h2><WorksGrid locale={locale} slugs={FAMOUS_ANIME} /><h2 className="mt-14 text-lg font-semibold text-ink">{ui.trendingTitle}</h2><WorksGrid locale={locale} slugs={TRENDING_ANIME} /><h2 className="mt-14 text-lg font-semibold text-ink">{ui.n1Title}</h2><p className="mt-3 text-[15px] leading-relaxed text-muted">{ui.n1Intro}</p><WorksGrid locale={locale} slugs={N1_ANIME} /></>);
  if (page === 'read-manga-in-japanese') return (<><WorksGrid locale={locale} slugs={MANGA_WORKS} /><h2 className="mt-14 text-lg font-semibold text-ink">{ui.famousTitle}</h2><WorksGrid locale={locale} slugs={FAMOUS_MANGA} /><h2 className="mt-14 text-lg font-semibold text-ink">{ui.trendingTitle}</h2><WorksGrid locale={locale} slugs={TRENDING_MANGA} /><h2 className="mt-14 text-lg font-semibold text-ink">{ui.n1Title}</h2><p className="mt-3 text-[15px] leading-relaxed text-muted">{ui.n1Intro}</p><WorksGrid locale={locale} slugs={N1_MANGA} /></>);
  let idx = 0;
  return (
    <>
      <h2 className="mt-12 text-2xl font-semibold tracking-tight text-ink">{ui.phrasesTitle}</h2>
      <div className="mt-8 space-y-8">
        {PHRASE_GROUPS.map((group) => (
          <section key={group.key}>
            <h3 className="flex items-center gap-2 text-lg font-semibold text-ink">
              <span aria-hidden="true" className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: group.color }} />
              {ui[group.key]}
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {group.items.map(([jp, reading, meaning]) => (
                <div key={jp} className="rounded-2xl border bg-surface px-5 py-5" style={{ borderColor: group.color + '66' }}>
                  <p lang="ja" className="font-jp text-xl font-semibold text-ink">{jp}</p>
                  <p className="mt-1 text-sm text-accent">{reading}</p>
                  <p className="mt-1 text-sm text-muted">{meaning[locale]}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      <h2 className="mt-16 text-2xl font-semibold tracking-tight text-ink">{ui.wordsTitle}</h2>
      <div className="mt-8 space-y-8">
        {REGISTER.map((group) => (
          <section key={group.key}>
            <h3 className="flex items-center gap-2 text-lg font-semibold text-ink">
              <span aria-hidden="true" className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: group.color }} />
              {ui[group.key]}
            </h3>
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
        <p className="mt-1 text-sm text-accent">kyō wa tanoshikatta ne.</p>
        <p className="mt-1 text-sm text-muted">{{en:'Today was fun, right?',fr:'Aujourd’hui c’était amusant, hein ?',de:'Heute war schön, oder?',es:'Hoy fue divertido, ¿verdad?',ko:'오늘 즐거웠지?',vi:'Hôm nay vui nhỉ?'}[locale]}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {BREAKDOWN.map(([jp, reading, meaning]) => (
            <div key={jp} className="rounded-xl border border-line px-3 py-4 text-center">
              <p lang="ja" className="font-jp text-xl font-semibold text-ink">{jp}</p>
              <p className="mt-1 text-xs text-accent">{reading}</p>
              <p className="mt-1 text-xs text-muted">{meaning[locale]}</p>
            </div>
          ))}
        </div>
        <SaasCta locale={locale} />
        <h3 className="mt-8 text-lg font-semibold text-ink">{ui.tones}</h3>
        <ul className="mt-3 space-y-2">
          {TONES.map(([jp, label], ti) => (
            <li key={jp} className="flex flex-wrap items-baseline gap-x-3">
              <span className="rounded-full border border-accent/60 px-2 py-0.5 text-xs font-semibold text-accent">{label[locale]}</span>
              <span>
                <span lang="ja" className="font-jp block text-[15px] text-ink">{jp}</span>
                <span className="block text-sm text-accent">{TONE_ROMAJI[ti]}</span>
                <span className="block text-sm text-muted">{TONE_MEANING[locale]}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
      <h2 className="mt-14 text-lg font-semibold text-ink">{ui.works}</h2>
      <WorksGrid locale={locale} slugs={PHRASE_WORKS} />
    </>
  );
}
