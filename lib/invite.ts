// The page behind a friend's link, https://yumo.lol/i/CODE?l=fr. The app writes
// the link (its account/invite.ts); vercel.json sends it to /invite/fr, and the
// page reads the code from the address. Not a page to find in a search engine.
import type { Locale } from './i18n';

/** What a friend gets with a code. Same as INVITE_CREDITS in Yumo-api. */
export const INVITE_CREDITS = 5;

/** The code in the address, or null when there is none that could work. */
export function inviteCode(pathname: string): string | null {
  const code = /^\/i\/([^/]+)\/?$/.exec(pathname)?.[1]?.toUpperCase() ?? '';
  return /^[2-9A-HJKMNP-Z]{6}$/.test(code) ? code : null;
}

/** The Translator in the browser, which keeps the code until the friend signs in. */
export function webInviteUrl(lang: Locale, code: string | null): string {
  return `https://app.yumo.lol/translator?lang=${lang}${code ? `&invite=${code}` : ''}`;
}

type InviteCopy = {
  title: string;
  description: string;
  from: string;
  words: { together: string; japanese: string; object: string; study: string };
  gift: string;
  credits: string;
  download: string;
  web: string;
  codeLabel: string;
  copy: string;
  copied: string;
  note: string;
  // Once Google Play lists the app too.
  noteBoth: string;
};

export const INVITE_COPY: Record<Locale, InviteCopy> = {
  en: {
    title: 'Shall we learn Japanese together?',
    description: 'A friend gives you 5 translations on Yumo, with every word explained.',
    from: 'A friend writes to you:',
    words: { together: 'together', japanese: 'Japanese', object: 'object', study: 'shall we learn?' },
    gift: 'And gives you {credits} to write back.',
    credits: '5 translations',
    download: 'Download Yumo',
    web: 'Continue on the web',
    codeLabel: 'Code to enter when you sign up',
    copy: 'Copy the code',
    copied: 'Code copied',
    note: 'For a new account. Free, on iPhone and on the web.',
    noteBoth: 'For a new account. Free, on iPhone, Android and the web.',
  },
  fr: {
    title: 'On apprend le japonais ensemble\u00A0?',
    description: 'Un ami t’offre 5 traductions sur Yumo, avec chaque mot expliqué.',
    from: 'Un ami t’écrit\u00A0:',
    words: { together: 'ensemble', japanese: 'le japonais', object: 'objet', study: 'on apprend\u00A0?' },
    gift: 'Et t’offre {credits} pour lui répondre.',
    credits: '5 traductions',
    download: 'Télécharger Yumo',
    web: 'Continuer sur le web',
    codeLabel: 'Code à donner à l’inscription',
    copy: 'Copier le code',
    copied: 'Code copié',
    note: 'Pour un nouveau compte. Gratuit, sur iPhone et sur le web.',
    noteBoth: 'Pour un nouveau compte. Gratuit, sur iPhone, Android et sur le web.',
  },
  de: {
    title: 'Lernen wir zusammen Japanisch?',
    description: 'Du bekommst 5 Übersetzungen auf Yumo geschenkt, jedes Wort erklärt.',
    from: 'Jemand schreibt dir:',
    words: { together: 'zusammen', japanese: 'Japanisch', object: 'Objekt', study: 'wollen wir lernen?' },
    gift: 'Und schenkt dir {credits} für deine Antwort.',
    credits: '5 Übersetzungen',
    download: 'Yumo laden',
    web: 'Im Browser weitermachen',
    codeLabel: 'Code für die Anmeldung',
    copy: 'Code kopieren',
    copied: 'Code kopiert',
    note: 'Für ein neues Konto. Kostenlos, auf dem iPhone und im Web.',
    noteBoth: 'Für ein neues Konto. Kostenlos, für iPhone, Android und im Web.',
  },
  es: {
    title: '¿Aprendemos japonés juntos?',
    description: 'Un amigo te regala 5 traducciones en Yumo, con cada palabra explicada.',
    from: 'Un amigo te escribe:',
    words: { together: 'juntos', japanese: 'japonés', object: 'objeto', study: '¿estudiamos?' },
    gift: 'Y te regala {credits} para responderle.',
    credits: '5 traducciones',
    download: 'Descargar Yumo',
    web: 'Continuar en la web',
    codeLabel: 'Código para el registro',
    copy: 'Copiar el código',
    copied: 'Código copiado',
    note: 'Para una cuenta nueva. Gratis, en iPhone y en la web.',
    noteBoth: 'Para una cuenta nueva. Gratis, en iPhone, Android y en la web.',
  },
  ko: {
    title: '같이 일본어 공부할래요?',
    description: '친구가 Yumo 번역 5회를 선물했어요. 단어마다 설명도 볼 수 있어요.',
    from: '친구가 이렇게 썼어요.',
    words: { together: '함께', japanese: '일본어', object: '을/를', study: '공부할래요?' },
    gift: '답장할 수 있게 {credits}도 선물했어요.',
    credits: '번역 5회',
    download: 'Yumo 다운로드',
    web: '웹에서 계속하기',
    codeLabel: '가입할 때 넣는 코드',
    copy: '코드 복사',
    copied: '코드를 복사했어요',
    note: '새 계정에서 쓸 수 있어요. 무료, iPhone과 웹에서.',
    noteBoth: '새 계정에서 쓸 수 있어요. 무료, iPhone, Android, 웹에서.',
  },
  vi: {
    title: 'Mình học tiếng Nhật cùng nhau nhé?',
    description: 'Bạn của bạn tặng 5 lượt dịch trên Yumo, có giải thích từng từ.',
    from: 'Một người bạn viết cho bạn:',
    words: { together: 'cùng nhau', japanese: 'tiếng Nhật', object: 'tân ngữ', study: 'mình học nhé?' },
    gift: 'Và tặng bạn {credits} để trả lời.',
    credits: '5 lượt dịch',
    download: 'Tải Yumo',
    web: 'Tiếp tục trên web',
    codeLabel: 'Mã để nhập khi đăng ký',
    copy: 'Sao chép mã',
    copied: 'Đã sao chép mã',
    note: 'Dành cho tài khoản mới. Miễn phí, trên iPhone và web.',
    noteBoth: 'Dành cho tài khoản mới. Miễn phí, trên iPhone, Android và web.',
  },
};
