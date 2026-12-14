import type { Locale } from './i18n/locales';

/**
 * The home page's newer sections (December 2026 redesign): how it works as a
 * loop through the whole app, one Widgets section with tabs, and one Learn
 * section for levels, kana and the dictionary. The text they reuse from the
 * old sections stays in the dictionaries; only what is new is here.
 */
export interface HomeCopy {
  how: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    lede: string;
    steps: { title: string; body: string }[];
    /** {word} is the meaning of the word being quizzed. */
    quiz: string;
    quizLabel: string;
    next: string;
    note: string;
  };
  widgets: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    lede: string;
    tabsLabel: string;
    tabs: { lock: string; home: string; android: string };
    proRhythm: string;
  };
  learn: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    /** {total} is the rounded word count, "8,000+". */
    lede: string;
    levels: string;
    auto: string;
    free: string;
    kana: string;
    dictionary: string;
  };
  storyMaker: {
    steps: string[];
  };
  appPopup: {
    title: string;
    body: string;
    cta: string;
    qr: string;
    close: string;
  };
  readPolicy: string;
}

export const HOME_COPY: Record<Locale, HomeCopy> = {
  en: {
    how: {
      eyebrow: 'How it works',
      titleLead: 'From your sentence to a word',
      titleAccent: 'that stays',
      lede: 'Start from what you actually want to say. Yumo puts it into Japanese, shows you how it is built, has you practise it, then brings it back to your screen until it sticks.',
      steps: [
        {
          title: 'Translate',
          body: 'Type or say a sentence in your language and get natural Japanese, with kanji, kana and romaji.',
        },
        {
          title: 'Understand',
          body: 'Tap a word to see what it means and why it is there. Casual, polite or formal: you pick the tone.',
        },
        {
          title: 'Practise',
          body: 'Quizzes on the words you have met, by meaning and by ear. Then write your own sentence and get one thing to fix.',
        },
        {
          title: 'Remember',
          body: 'The widget brings your words back to your Lock Screen and Home Screen, at the rhythm you choose.',
        },
      ],
      quiz: 'How do you say “{word}”?',
      quizLabel: 'Quiz',
      next: 'Next',
      note: 'Steps 1 to 3 also work in your browser, with nothing to install.',
    },
    widgets: {
      eyebrow: 'Widgets',
      titleLead: 'Words on the screens you',
      titleAccent: 'already look at',
      lede: 'A new word every 6, 12 or 24 hours for free, every 1 to 4 hours with Yumo Pro. Each widget keeps its own level and rhythm.',
      tabsLabel: 'Where the widget goes',
      tabs: { lock: 'Lock Screen', home: 'Home Screen', android: 'Android' },
      proRhythm: '1 · 2 · 3 · 4 h with Pro',
    },
    learn: {
      eyebrow: 'Learn',
      titleLead: 'From kana to N1,',
      titleAccent: 'at your pace',
      lede: '{total} words graded by JLPT level, both kana scripts, and a dictionary you can search every way. Every word can be heard, traced and saved.',
      levels: 'Levels N5 to N1',
      auto: 'Auto mode climbs with you',
      free: 'free',
      kana: 'Hiragana and katakana',
      dictionary: 'The dictionary',
    },
    storyMaker: {
      steps: ['Pick a word you learned, or type one.', 'Add a photo from your phone.', 'Choose the ratio and the colour, then share.'],
    },
    appPopup: {
      title: 'Get Yumo on your iPhone',
      body: 'A new word on your Lock Screen every few hours, and the translator in your pocket.',
      cta: 'Open on the App Store',
      qr: 'Scan with your iPhone to install',
      close: 'Close',
    },
    readPolicy: 'Read the full privacy policy',
  },
  fr: {
    how: {
      eyebrow: 'Comment ça marche',
      titleLead: 'De votre phrase à un mot',
      titleAccent: 'qui reste',
      lede: 'Vous partez de ce que vous voulez vraiment dire. Yumo le met en japonais, vous montre comment c’est construit, vous le fait pratiquer, puis le ramène sur votre écran jusqu’à ce que ça rentre.',
      steps: [
        {
          title: 'Traduisez',
          body: 'Écrivez ou dites une phrase dans votre langue et obtenez un japonais naturel, avec kanji, kana et romaji.',
        },
        {
          title: 'Comprenez',
          body: 'Touchez un mot pour voir ce qu’il veut dire et pourquoi il est là. Familier, poli ou formel : vous choisissez le ton.',
        },
        {
          title: 'Pratiquez',
          body: 'Des quiz sur les mots que vous avez croisés, par le sens et à l’oreille. Puis écrivez votre propre phrase : Yumo vous dit la chose à corriger.',
        },
        {
          title: 'Retenez',
          body: 'Le widget remet vos mots sur l’écran verrouillé et l’écran d’accueil, au rythme que vous choisissez.',
        },
      ],
      quiz: 'Comment dit-on « {word} » ?',
      quizLabel: 'Quiz',
      next: 'Suivant',
      note: 'Les étapes 1 à 3 marchent aussi dans votre navigateur, sans rien installer.',
    },
    widgets: {
      eyebrow: 'Widgets',
      titleLead: 'Des mots sur les écrans que vous',
      titleAccent: 'regardez déjà',
      lede: 'Un nouveau mot toutes les 6, 12 ou 24 heures gratuitement, toutes les 1 à 4 heures avec Yumo Pro. Chaque widget garde son niveau et son rythme.',
      tabsLabel: 'Où placer le widget',
      tabs: { lock: 'Écran verrouillé', home: 'Écran d’accueil', android: 'Android' },
      proRhythm: '1 · 2 · 3 · 4 h avec Pro',
    },
    learn: {
      eyebrow: 'Apprendre',
      titleLead: 'Des kana au N1,',
      titleAccent: 'à votre rythme',
      lede: '{total} mots classés par niveau JLPT, les deux alphabets kana et un dictionnaire où tout se cherche. Chaque mot s’écoute, se trace et se garde.',
      levels: 'Niveaux N5 à N1',
      auto: 'Le mode Auto monte avec vous',
      free: 'gratuit',
      kana: 'Hiragana et katakana',
      dictionary: 'Le dictionnaire',
    },
    storyMaker: {
      steps: ['Choisissez un mot appris, ou tapez-en un.', 'Ajoutez une photo de votre téléphone.', 'Choisissez le format et la couleur, puis partagez.'],
    },
    appPopup: {
      title: 'Yumo sur votre iPhone',
      body: 'Un nouveau mot sur votre écran verrouillé, et le traducteur dans votre poche.',
      cta: 'Ouvrir sur l’App Store',
      qr: 'Scannez avec votre iPhone pour installer',
      close: 'Fermer',
    },
    readPolicy: 'Lire la politique de confidentialité',
  },
  de: {
    how: {
      eyebrow: 'So funktioniert’s',
      titleLead: 'Von deinem Satz zu einem Wort,',
      titleAccent: 'das bleibt',
      lede: 'Du startest mit dem, was du wirklich sagen willst. Yumo macht Japanisch daraus, zeigt dir, wie es gebaut ist, lässt dich üben und bringt es zurück auf deinen Bildschirm, bis es sitzt.',
      steps: [
        {
          title: 'Übersetzen',
          body: 'Schreib oder sprich einen Satz in deiner Sprache und bekomm natürliches Japanisch, mit Kanji, Kana und Romaji.',
        },
        {
          title: 'Verstehen',
          body: 'Tipp auf ein Wort und sieh, was es bedeutet und warum es dort steht. Locker, höflich oder förmlich: du wählst den Ton.',
        },
        {
          title: 'Üben',
          body: 'Quiz zu den Wörtern, die dir begegnet sind, nach Bedeutung und nach Gehör. Dann schreib deinen eigenen Satz und bekomm eine Sache zum Verbessern.',
        },
        {
          title: 'Behalten',
          body: 'Das Widget bringt deine Wörter zurück auf Sperr- und Home-Bildschirm, in dem Rhythmus, den du wählst.',
        },
      ],
      quiz: 'Wie sagt man „{word}“?',
      quizLabel: 'Quiz',
      next: 'Weiter',
      note: 'Schritt 1 bis 3 klappen auch im Browser, ohne Installation.',
    },
    widgets: {
      eyebrow: 'Widgets',
      titleLead: 'Wörter auf den Bildschirmen, die du',
      titleAccent: 'sowieso ansiehst',
      lede: 'Gratis ein neues Wort alle 6, 12 oder 24 Stunden, mit Yumo Pro alle 1 bis 4 Stunden. Jedes Widget hat sein eigenes Level und seinen Rhythmus.',
      tabsLabel: 'Wo das Widget hinkommt',
      tabs: { lock: 'Sperrbildschirm', home: 'Home-Bildschirm', android: 'Android' },
      proRhythm: '1 · 2 · 3 · 4 Std. mit Pro',
    },
    learn: {
      eyebrow: 'Lernen',
      titleLead: 'Von Kana bis N1,',
      titleAccent: 'in deinem Tempo',
      lede: '{total} Wörter nach JLPT-Level, beide Kana-Schriften und ein Wörterbuch, in dem du alles suchen kannst. Jedes Wort kannst du hören, nachzeichnen und speichern.',
      levels: 'Level N5 bis N1',
      auto: 'Der Auto-Modus wächst mit dir',
      free: 'gratis',
      kana: 'Hiragana und Katakana',
      dictionary: 'Das Wörterbuch',
    },
    storyMaker: {
      steps: ['Wählen Sie ein gelerntes Wort oder tippen Sie eins ein.', 'Fügen Sie ein Foto von Ihrem Handy hinzu.', 'Wählen Sie Format und Farbe, dann teilen Sie.'],
    },
    appPopup: {
      title: 'Yumo auf Ihrem iPhone',
      body: 'Ein neues Wort auf Ihrem Sperrbildschirm und der Übersetzer in Ihrer Tasche.',
      cta: 'Im App Store öffnen',
      qr: 'Mit dem iPhone scannen, um zu installieren',
      close: 'Schließen',
    },
    readPolicy: 'Ganze Datenschutzerklärung lesen',
  },
  es: {
    how: {
      eyebrow: 'Cómo funciona',
      titleLead: 'De tu frase a una palabra',
      titleAccent: 'que se queda',
      lede: 'Empiezas por lo que de verdad quieres decir. Yumo lo pasa al japonés, te enseña cómo está construido, te lo hace practicar y lo vuelve a poner en tu pantalla hasta que se queda.',
      steps: [
        {
          title: 'Traduce',
          body: 'Escribe o di una frase en tu idioma y obtén un japonés natural, con kanji, kana y romaji.',
        },
        {
          title: 'Entiende',
          body: 'Toca una palabra para ver qué significa y por qué está ahí. Informal, cortés o formal: tú eliges el tono.',
        },
        {
          title: 'Practica',
          body: 'Quizzes con las palabras que te has encontrado, por significado y de oído. Luego escribe tu propia frase y recibe una cosa que corregir.',
        },
        {
          title: 'Recuerda',
          body: 'El widget vuelve a poner tus palabras en la pantalla de bloqueo y de inicio, al ritmo que elijas.',
        },
      ],
      quiz: '¿Cómo se dice «{word}»?',
      quizLabel: 'Quiz',
      next: 'Siguiente',
      note: 'Los pasos 1 a 3 también funcionan en tu navegador, sin instalar nada.',
    },
    widgets: {
      eyebrow: 'Widgets',
      titleLead: 'Palabras en las pantallas que',
      titleAccent: 'ya miras',
      lede: 'Una palabra nueva cada 6, 12 o 24 horas gratis, cada 1 a 4 horas con Yumo Pro. Cada widget tiene su propio nivel y su ritmo.',
      tabsLabel: 'Dónde va el widget',
      tabs: { lock: 'Pantalla de bloqueo', home: 'Pantalla de inicio', android: 'Android' },
      proRhythm: '1 · 2 · 3 · 4 h con Pro',
    },
    learn: {
      eyebrow: 'Aprender',
      titleLead: 'De los kana al N1,',
      titleAccent: 'a tu ritmo',
      lede: '{total} palabras por nivel JLPT, los dos silabarios kana y un diccionario en el que se busca de todas las formas. Cada palabra se escucha, se traza y se guarda.',
      levels: 'Niveles N5 a N1',
      auto: 'El modo Auto sube contigo',
      free: 'gratis',
      kana: 'Hiragana y katakana',
      dictionary: 'El diccionario',
    },
    storyMaker: {
      steps: ['Elija una palabra aprendida o escriba una.', 'Añada una foto de su teléfono.', 'Elija el formato y el color, y compártala.'],
    },
    appPopup: {
      title: 'Yumo en su iPhone',
      body: 'Una palabra nueva en su pantalla de bloqueo y el traductor en su bolsillo.',
      cta: 'Abrir en la App Store',
      qr: 'Escanee con su iPhone para instalar',
      close: 'Cerrar',
    },
    readPolicy: 'Leer la política de privacidad',
  },
  ko: {
    how: {
      eyebrow: '사용 방법',
      titleLead: '내 문장에서',
      titleAccent: '오래 남는 단어로',
      lede: '정말 하고 싶은 말에서 시작하세요. Yumo가 일본어로 바꾸고, 어떻게 만들어졌는지 보여 주고, 연습하게 한 뒤, 익숙해질 때까지 화면에 다시 띄워 줘요.',
      steps: [
        {
          title: '번역하기',
          body: '내 언어로 문장을 쓰거나 말하면 한자, 가나, 로마자가 함께 있는 자연스러운 일본어가 나와요.',
        },
        {
          title: '이해하기',
          body: '단어를 탭하면 뜻과 그 자리에 있는 이유를 볼 수 있어요. 반말, 존댓말, 격식체 중에서 말투를 골라요.',
        },
        {
          title: '연습하기',
          body: '만났던 단어로 뜻과 듣기 퀴즈를 풀어요. 그다음 직접 문장을 쓰면 고칠 점 하나를 알려 줘요.',
        },
        { title: '기억하기', body: '위젯이 잠금 화면과 홈 화면에 단어를 원하는 주기로 다시 보여 줘요.' },
      ],
      quiz: '“{word}”을(를) 일본어로 뭐라고 할까요?',
      quizLabel: '퀴즈',
      next: '다음',
      note: '1~3단계는 설치 없이 브라우저에서도 할 수 있어요.',
    },
    widgets: {
      eyebrow: '위젯',
      titleLead: '이미 보고 있는 화면에',
      titleAccent: '단어를',
      lede: '무료로 6, 12, 24시간마다, Yumo Pro로는 1~4시간마다 새 단어가 나와요. 위젯마다 레벨과 주기를 따로 정할 수 있어요.',
      tabsLabel: '위젯을 놓을 곳',
      tabs: { lock: '잠금 화면', home: '홈 화면', android: 'Android' },
      proRhythm: 'Pro는 1 · 2 · 3 · 4시간',
    },
    learn: {
      eyebrow: '배우기',
      titleLead: '가나부터 N1까지,',
      titleAccent: '내 속도로',
      lede: 'JLPT 레벨별 {total}개 단어, 두 가지 가나, 그리고 어떤 방식으로든 찾을 수 있는 사전. 모든 단어를 듣고, 따라 쓰고, 저장할 수 있어요.',
      levels: 'N5부터 N1까지',
      auto: '자동 모드가 함께 올라가요',
      free: '무료',
      kana: '히라가나와 가타카나',
      dictionary: '사전',
    },
    storyMaker: {
      steps: ['배운 단어를 고르거나 직접 입력하세요.', '휴대폰에서 사진을 추가하세요.', '비율과 색을 고르고 공유하세요.'],
    },
    appPopup: {
      title: 'iPhone에서 Yumo 받기',
      body: '잠금 화면에 새 단어가 오고, 번역기가 주머니 속에 있어요.',
      cta: 'App Store에서 열기',
      qr: 'iPhone으로 스캔해 설치하세요',
      close: '닫기',
    },
    readPolicy: '개인정보 처리방침 전체 보기',
  },
  vi: {
    how: {
      eyebrow: 'Cách hoạt động',
      titleLead: 'Từ câu của bạn đến một từ',
      titleAccent: 'nhớ mãi',
      lede: 'Bắt đầu từ điều bạn thật sự muốn nói. Yumo chuyển nó sang tiếng Nhật, chỉ bạn cách câu được ghép lại, cho bạn luyện tập, rồi đưa nó trở lại màn hình cho đến khi bạn nhớ.',
      steps: [
        {
          title: 'Dịch',
          body: 'Gõ hoặc nói một câu bằng ngôn ngữ của bạn và nhận tiếng Nhật tự nhiên, có kanji, kana và romaji.',
        },
        {
          title: 'Hiểu',
          body: 'Chạm vào một từ để xem nghĩa và lý do nó ở đó. Thân mật, lịch sự hay trang trọng: bạn chọn giọng điệu.',
        },
        {
          title: 'Luyện tập',
          body: 'Câu đố với những từ bạn đã gặp, theo nghĩa và bằng tai. Rồi tự viết câu của bạn và nhận một điểm cần sửa.',
        },
        { title: 'Ghi nhớ', body: 'Widget đưa các từ trở lại màn hình khóa và màn hình chính, theo nhịp bạn chọn.' },
      ],
      quiz: '“{word}” trong tiếng Nhật là gì?',
      quizLabel: 'Câu đố',
      next: 'Tiếp',
      note: 'Bước 1 đến 3 cũng dùng được ngay trên trình duyệt, không cần cài đặt.',
    },
    widgets: {
      eyebrow: 'Widget',
      titleLead: 'Từ vựng trên những màn hình bạn',
      titleAccent: 'vẫn nhìn mỗi ngày',
      lede: 'Một từ mới mỗi 6, 12 hoặc 24 giờ miễn phí, mỗi 1 đến 4 giờ với Yumo Pro. Mỗi widget có cấp độ và nhịp riêng.',
      tabsLabel: 'Nơi đặt widget',
      tabs: { lock: 'Màn hình khóa', home: 'Màn hình chính', android: 'Android' },
      proRhythm: '1 · 2 · 3 · 4 giờ với Pro',
    },
    learn: {
      eyebrow: 'Học',
      titleLead: 'Từ kana đến N1,',
      titleAccent: 'theo nhịp của bạn',
      lede: '{total} từ theo cấp độ JLPT, cả hai bảng kana và một từ điển tra được theo mọi cách. Mỗi từ đều nghe được, tập viết được và lưu lại được.',
      levels: 'Cấp độ N5 đến N1',
      auto: 'Chế độ Tự động lên cấp cùng bạn',
      free: 'miễn phí',
      kana: 'Hiragana và katakana',
      dictionary: 'Từ điển',
    },
    storyMaker: {
      steps: ['Chọn một từ đã học, hoặc nhập một từ.', 'Thêm một ảnh từ điện thoại của bạn.', 'Chọn tỷ lệ và màu, rồi chia sẻ.'],
    },
    appPopup: {
      title: 'Yumo trên iPhone',
      body: 'Một từ mới trên màn hình khóa, và trình dịch luôn trong túi bạn.',
      cta: 'Mở trên App Store',
      qr: 'Quét bằng iPhone để cài đặt',
      close: 'Đóng',
    },
    readPolicy: 'Đọc toàn bộ chính sách quyền riêng tư',
  },
};
