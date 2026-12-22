import { faqItems } from './faq';
import type { Dictionary, Locale } from './i18n';

/** The /pricing page's own words. The plans, prices and answers on it are the
 *  home page's, so the two can never quote different figures. */
export const PRICING_COPY: Record<Locale, { title: string; description: string; h1: string; faqTitle: string }> = {
  en: {
    title: 'Pricing: Free Plan, Yumo Pro and Pro+',
    description:
      'What Yumo costs: a free plan with the N5 words and widgets, Yumo Pro as a one-time purchase, and Pro+ for unlimited Japanese translations.',
    h1: 'Yumo pricing',
    faqTitle: 'Questions about pricing',
  },
  fr: {
    title: 'Tarifs : gratuit, Yumo Pro et Pro+',
    description:
      'Combien coûte Yumo : une version gratuite avec les mots N5 et les widgets, Yumo Pro en achat unique, et Pro+ pour des traductions illimitées.',
    h1: 'Les tarifs de Yumo',
    faqTitle: 'Questions sur les tarifs',
  },
  de: {
    title: 'Preise: kostenlos, Yumo Pro und Pro+',
    description:
      'Was Yumo kostet: kostenlos mit N5-Wörtern und Widgets, Yumo Pro als einmaliger Kauf und Pro+ für unbegrenzte Übersetzungen.',
    h1: 'Die Preise von Yumo',
    faqTitle: 'Fragen zu den Preisen',
  },
  es: {
    title: 'Precios: gratis, Yumo Pro y Pro+',
    description:
      'Cuánto cuesta Yumo: una versión gratis con las palabras N5 y los widgets, Yumo Pro como compra única y Pro+ para traducciones ilimitadas.',
    h1: 'Los precios de Yumo',
    faqTitle: 'Preguntas sobre los precios',
  },
  ko: {
    title: '가격: 무료, Yumo Pro, Pro+',
    description:
      'Yumo 가격 안내: N5 단어와 위젯은 무료, Yumo Pro는 한 번만 구매, Pro+는 무제한 일본어 번역을 위한 구독이에요.',
    h1: 'Yumo 가격',
    faqTitle: '가격에 대한 질문',
  },
  vi: {
    title: 'Bảng giá: miễn phí, Yumo Pro và Pro+',
    description:
      'Yumo giá bao nhiêu: bản miễn phí có từ N5 và tiện ích, Yumo Pro mua một lần, và Pro+ để dịch tiếng Nhật không giới hạn.',
    h1: 'Bảng giá Yumo',
    faqTitle: 'Câu hỏi về giá',
  },
};

/** The home FAQ's questions about money, by their place in the dictionaries:
 *  free, Pro's price, subscription or not, free translations, account, refund. */
export const PRICING_QUESTIONS = [9, 10, 8, 3, 2, 12];

/** Those questions, answered exactly as on the home page. */
export function pricingFaq(locale: Locale, t: Dictionary['faq'], price?: string) {
  const all = faqItems(locale, t, price);
  return PRICING_QUESTIONS.map((i) => all.find((item) => item.q === t.items[i].q)!);
}
