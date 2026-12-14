import type { Dictionary } from './en';

// Typed as Dictionary, so a key added to en.ts and forgotten here fails the
// build rather than silently rendering English inside a Spanish page. Informal
// "tú" throughout, as the app itself addresses its users. Four-digit numbers
// carry no separator (7972), which is both the RAE rule and what Intl's es-ES
// formatter prints for the counts filled in at render time.
export const es: Dictionary = {
  nav: {
    home: 'Inicio de Yumo',
    links: [
      { href: '#how', label: 'Cómo funciona' },
      { href: '#features', label: 'Funciones' },
      { href: '#kana', label: 'Kana' },
      { href: '#levels', label: 'Niveles' },
      { href: '#pricing', label: 'Precio' },
    ],
    comingSoon: 'Próximamente',
    getIphone: 'Descargar para iPhone',
    getAndroid: 'Descargar para Android',
    getApp: 'Obtener la app',
    language: 'Idioma',
  },
  cta: {
    comingSoon: 'Próximamente',
    freeOn: 'Gratis en el App Store y Google Play',
    androidSoon: 'Gratis en el App Store. Android, próximamente.',
    iphoneSoon: 'Gratis en Google Play. iPhone, próximamente.',
    iphone: 'Descargar para iPhone',
    android: 'Descargar para Android',
  },
  appBanner: {
    label: 'Consigue la app Yumo',
    get: 'Obtener',
    dismiss: 'Cerrar',
  },
  hero: {
    /** Inside the H1, above the headline: names the product for the brand query. */
    brandLine: "Yumo · el widget de palabras japonesas y traductor",
    titleLead: 'Japonés, aprendido',
    titleAccent: 'sin esfuerzo',
    lede: "Una nueva palabra en japonés en tu pantalla de bloqueo cada pocas horas, con una frase real para verla en contexto. Practícala, escríbela y recuérdala sin esfuerzo.",
    ledeWithShare: "Una nueva palabra en japonés en tu pantalla de bloqueo cada pocas horas, con una frase real para verla en contexto. Practícala, escríbela y ahora compártela.",
    onStore: "en la App Store",
    isNew: "Novedad: comparte palabras en Stories",
    isNewTranslator: "Nuevo: el Traductor",
    ledeTranslator: "Una palabra japonesa nueva en tu pantalla de bloqueo cada pocas horas, y ahora un traductor que te enseña la frase, no solo la respuesta.",
    rated: "Valorada con {rating} de 5",
  },
  how: {
    eyebrow: 'Cómo funciona',
    titleLead: 'Tres pasos, y luego',
    titleAccent: 'nada',
    lede: 'Yumo está pensado para configurarlo una vez y olvidarte. El aprendizaje ocurre en pantallas que ya miras.',
    steps: [
      {
        n: '01',
        title: 'Añade el widget',
        body: 'Mantén pulsada la pantalla de bloqueo o de inicio y coloca Yumo. Esa es toda la configuración.',
      },
      {
        n: '02',
        title: 'Elige tu ritmo',
        body: 'Una palabra nueva cada 6, 12 o 24 horas en la versión gratuita. Cada 1, 2, 3 o 4 horas con Pro.',
      },
      {
        n: '03',
        title: 'Deja de pensar en ello',
        body: 'Las palabras llegan mientras miras la hora. Toca una para oírla, guardarla o practicar su escritura.',
      },
    ],
  },
  lockScreen: {
    eyebrow: 'Pantalla de bloqueo',
    titleLead: 'Aprendida antes incluso de',
    titleAccent: 'desbloquear',
    date: 'lunes, 2 de noviembre',
    sentence: { before: 'Los ', word: 'lunes', after: ' deberían ser ilegales.' },
    points: [
      {
        h: 'La pantalla que más miras',
        p: 'Miras la pantalla de bloqueo decenas de veces al día sin proponértelo. Yumo pone ahí una palabra, así que la lees antes de haber pensado en estudiar.',
      },
      {
        h: 'Una frase de ejemplo, ahí mismo',
        p: 'Con Yumo Pro, activa una actividad en vivo y cada palabra nueva traerá una frase de ejemplo a tu pantalla de bloqueo, en japonés, en romaji y en tu idioma, con la palabra resaltada. Necesita un iPhone con iOS 17.2 o posterior y conexión a internet.',
      },
      {
        h: 'Rectangular o en línea',
        p: 'El accesorio rectangular muestra el kanji, su lectura y su significado. El de una línea se coloca junto a la hora, para cuando lo quieres casi invisible.',
      },
      {
        h: 'Solo en iPhone, y lo decimos',
        p: 'Los widgets de pantalla de bloqueo son una función de iOS. Los teléfonos Android no los tienen, así que en Android Yumo vive en la pantalla de inicio.',
      },
    ],
  },
  homeScreen: {
    eyebrow: 'Pantalla de inicio',
    titleLead: 'Y en la pantalla desde la que',
    titleAccent: 'trabajas',
    titleTail: '',
    points: [
      {
        h: 'Pequeño o mediano',
        p: 'Cada widget tiene su propio nivel y su propio ritmo, así que puedes tener N5 en la pantalla de bloqueo y N3 en la de inicio a la vez.',
      },
      {
        h: 'En Android',
        p: 'Un widget de pantalla de inicio redimensionable que sigue el nivel y el ritmo que elijas en la app. Android no tiene widgets de pantalla de bloqueo, y Yumo no finge lo contrario.',
      },
      {
        h: 'Siempre correcto, siempre sin conexión',
        p: 'La palabra que aparece depende solo de la hora y de tus ajustes. Ningún servidor la decide, así que es idéntica en todos tus dispositivos y funciona en modo avión.',
      },
    ],
  },
  translator: {
    eyebrow: "Nuevo · Traductor",
    titleLead: "Tu intérprete",
    titleAccent: "de bolsillo",
    lede: "Escribe o di una frase en tu idioma y obtén japonés natural, con kanji, kana y romaji. Luego mira cómo está construida, palabra por palabra. También funciona al revés, del japonés a tu idioma.",
    shots: [
      { alt: "Una frase traducida al japonés, con su lectura y su romaji", caption: "Tu frase, en japonés natural" },
      { alt: "Una palabra de la frase explicada: su lectura, su significado y su papel", caption: "Cada palabra: qué significa y por qué está ahí" },
      { alt: "La misma frase en japonés informal, cortés y formal", caption: "Informal, cortés o formal" },
    ],
    cards: [
      { title: "Palabra por palabra", body: "Toca una palabra para ver qué significa y qué hace en la frase. Un verbo se separa en sus partes." },
      { title: "Tres tonos", body: "La misma frase informal, cortés o formal, y cuándo usar cada una." },
      { title: "Ejemplos, y luego Pruébalo", body: "Frases de ejemplo a tu nivel para cada palabra, luego escribe la tuya y recibe una cosa que corregir." },
    ],
    free: "{n} traducciones gratis cada semana",
    fine: "Inicio de sesión gratis con Apple o Google · necesita conexión a internet",
  },
  features: {
    eyebrow: 'Funciones',
    titleLead: 'App pequeña,',
    titleAccent: 'mucho',
    titleTail: 'dentro',
    lede: 'Todo lo que sigue funciona sin cuenta, sin conexión y sin enviar nada a ninguna parte.',
    items: [
      {
        id: 'strokes',
        title: 'Practica los trazos',
        body: 'Practica la escritura de kanji y kana con el orden de trazos guiado de KanjiVG.',
      },
      {
        id: 'audio',
        title: 'Escucha cada palabra',
        body: 'Pronunciación con la voz japonesa integrada de tu dispositivo. Sin descargas, sin streaming.',
      },
      {
        id: 'favourites',
        title: 'Guarda lo que importa',
        body: 'Conserva las palabras que quieras repasar; se quedan en tu dispositivo.',
      },
      {
        id: 'languages',
        title: 'Seis idiomas de significado',
        body: 'Inglés, francés, alemán, español, coreano y vietnamita, todos incluidos en la app.',
      },
      {
        id: 'browse',
        title: 'Explora el diccionario',
        body: 'Más de 8000 palabras con lecturas y significados. N5 en la versión gratuita, todos los niveles con Pro.',
      },
      {
        id: 'themes',
        title: 'Temas',
        body: 'Claro, oscuro o del sistema, y con Pro colores, transparencia y color de texto del widget.',
      },
      {
        id: 'notifications',
        title: 'Notificaciones, mismo ritmo',
        body: 'Notificaciones de palabras opcionales al ritmo del widget, programadas en el dispositivo.',
      },
      {
        id: 'offline',
        title: "Un diccionario sin conexión",
        body: "Todas las palabras están dentro de la app, así que aprender no necesita conexión. Solo el Traductor va por internet.",
      },
    ],
  },
  kana: {
    eyebrow: 'Kana',
    titleLead: 'Empieza donde empieza',
    titleAccent: 'el japonés',
    tabTitle: 'Práctica',
    hiragana: 'Hiragana',
    katakana: 'Katakana',
    basic: 'Básicos',
    points: [
      {
        h: 'Los dos silabarios, todos los kana',
        p: 'Hiragana y katakana lado a lado: los {basic} caracteres básicos, {dakuten} con dakuten y handakuten, y {combo} combinaciones, cada uno con su romaji.',
      },
      {
        h: 'Toca uno para escribirlo',
        p: 'Cada carácter abre la práctica del orden de trazos, de あ a ヲ. Las combinaciones como きゃ se practican carácter a carácter.',
      },
      {
        h: 'Gratis para todos',
        p: 'Las tablas de kana, arriba de la pestaña Práctica, forman parte de la versión gratuita. Sin Pro, sin cuenta, y funcionan sin conexión como el resto de Yumo.',
      },
    ],
  },
  levels: {
    eyebrow: 'Niveles',
    titleLead: 'De N5 a N1, o deja que',
    titleAccent: 'suba',
    lede: 'Las {total} palabras, ordenadas por nivel del JLPT. Yumo te empieza en Auto en N5; con Yumo Pro te hace subir con los días, volviendo a mezclar palabras anteriores para repasarlas. O elige un nivel y quédate en él.',
    words: '{n} palabras',
    // The reference page is English-only, so the marker rides on the button.
    reference: {
      title: 'Ver toda la lista N5',
      body: 'Las {n} palabras del nivel por el que todos empiezan: de lectura libre, sin cuenta y sin nada que instalar.',
      cta: 'Ver el vocabulario N5',
    },
    blurbs: {
      n5: 'Las primeras 719 palabras. Todo en la versión gratuita.',
      n4: 'Verbos y adjetivos cotidianos que de verdad vas a oír.',
      n3: 'El nivel puente, y el mayor salto de vocabulario.',
      n2: 'El japonés de la prensa y del trabajo.',
      n1: 'La recta final: 2794 palabras a las que la mayoría de cursos nunca llega.',
    },
  },
  browse: {
    eyebrow: 'Diccionario',
    titleLead: 'Todo el diccionario,',
    titleAccent: 'con buscador',
    tabTitle: 'Diccionario',
    searchPlaceholder: 'Busca kanji, kana, romaji, significado…',
    all: 'Todos',
    points: [
      {
        h: 'Busca como lo recuerdes',
        p: 'Busca entre {total} palabras por kanji, kana, romaji o significado. Cada entrada incluye su lectura, su romaji, su nivel del JLPT y significados en inglés, francés, alemán, español, coreano y vietnamita.',
      },
      {
        h: 'N5 gratis, todos los niveles con Pro',
        p: 'En la versión gratuita, el Diccionario cubre N5: {n5} palabras. Yumo Pro abre todos los niveles superiores.',
      },
      {
        h: 'Sin conexión, como el resto de Yumo',
        p: 'Todo viene dentro de la app, así que la búsqueda funciona sin ninguna conexión.',
      },
    ],
  },
  pricing: {
    eyebrow: 'Precio',
    titleLead: "Gratis para empezar,",
    titleAccent: "tuyo para siempre",
    lede: "Yumo Pro sigue siendo una compra única, tuya para siempre. Pro+ es la única suscripción, y solo para traducciones ilimitadas.",
    freeName: 'Gratis',
    proName: 'Yumo Pro',
    once: 'una vez',
    free: [
      'Vocabulario N5: {n5} palabras',
      'Una palabra nueva cada 6, 12 o 24 horas',
      'Widgets de pantalla de bloqueo y de inicio',
      'Tabla de hiragana y katakana',
      'Pronunciación y práctica de trazos',
      'Favoritos, notificaciones y temas',
      "{free} traducciones a la semana",
    ],
    pro: [
      'Todos los niveles, de N5 a N1: las {total} palabras',
      'Una palabra nueva cada 1, 2, 3 o 4 horas',
      'Frases de ejemplo en la pantalla de bloqueo (iPhone)',
      'El recorrido Auto, de N5 a N1',
      'Explora el diccionario completo',
      'Colores, transparencia y color de texto del widget',
    ],
    plus: {
      name: "Pro+",
      tag: "Traductor",
      month: "/ mes",
      monthly: "mensual",
      yearly: "anual",
      orYearly: "o {price} al año, dos meses gratis",
      cancel: "Cancela cuando quieras en los ajustes de tu cuenta de Apple.",
      items: [
        "Traducciones ilimitadas, en los dos sentidos (uso razonable)",
        "Cada frase desglosada, palabra por palabra",
        "Tono, ejemplos y Pruébalo",
      ],
      creditsLead: "¿Aún no quieres suscribirte? Paquetes de créditos que nunca caducan:",
      credits: "{n} créditos",
      each: "{price} cada uno",
    },
  },
  privacy: {
    eyebrow: 'Privacidad',
    titleLead: "No pide",
    titleAccent: "casi nada",
    lede: "Sin perfil, sin publicidad. Las palabras, el widget y la práctica funcionan sin cuenta; solo el Traductor necesita una.",
    claims: [
      {
        title: "Una cuenta solo para traducir",
        body: "Inicia sesión con Apple o Google, solo para el Traductor. Tus traducciones gratis, tu historial y tus compras van con la cuenta, y puedes borrarla cuando quieras en Ajustes.",
      },
      {
        title: "Tu frase, nada más",
        body: "Las frases las traduce Claude, la IA de Anthropic. El servidor de Yumo solo le envía la frase, nada que te identifique.",
      },
      {
        title: "Sin rastreo",
        body: "Sin analíticas de uso, sin informes de errores, sin identificadores publicitarios. Nada te sigue de una app a otra.",
      },
      {
        title: "Un diccionario sin conexión",
        body: "Todas las palabras están en la app y funcionan en modo avión. Tus palabras guardadas y tu progreso se quedan en tu teléfono.",
      },
    ],
    exceptionBefore:
      "Lo que más sale de tu teléfono: comprar Yumo Pro, Pro+ o créditos pasa por Apple (o, en la web, por Stripe, que cobra el pago con tarjeta) y por RevenueCat, que valida la compra para que puedas restaurarla; las notificaciones opcionales de Novedades pasan por OneSignal, que recibe el token de notificaciones de tu dispositivo; y la Frase en la pantalla de bloqueo (Yumo Pro) envía tu idioma, tu zona horaria y tus ajustes de palabras al servidor de Yumo. Todo se explica en detalle en la ",
    exceptionLink: 'política de privacidad',
    exceptionAfter: ' (en inglés).',
  },
  faq: {
    eyebrow: 'Preguntas',
    title: 'Antes de que preguntes',
    playSoon: 'Todavía no: estamos trabajando en la versión para Android, que aún no está en Google Play.',
    // Fills {platforms} in the first answer: Android joins it once Play lists the app.
    platforms: 'iPhone y Android',
    platformsSoon: 'iPhone y en la web, con una versión para Android en camino',
    // Fills {web} in the Android answer once lib/site has WEB_APP_URL.
    webApp: 'Mientras tanto, en un teléfono Android puedes usar Yumo en la web, en {url}: el Traductor, el diccionario, las tablas de kana y la práctica.',
    items: [
      {
        q: '¿Qué es Yumo?',
        a: "Yumo es una app para aprender japonés en {platforms}. Su widget pone una palabra japonesa nueva en tu pantalla de bloqueo o de inicio cada pocas horas, y su Traductor convierte cualquier frase en japonés natural y la explica palabra por palabra. El nivel N5 y {free} traducciones a la semana son gratis; una compra única de Yumo Pro por {price} desbloquea las {total} palabras, del N5 al N1, y Pro+ hace las traducciones ilimitadas.",
      },
      {
        q: "¿Cómo funciona el Traductor?",
        a: "Escribe o di una frase en español, inglés, francés, alemán, coreano o vietnamita, o en japonés, y Yumo te da la traducción con kanji, kana y romaji. Luego desglosa la frase palabra por palabra, te la muestra en tres tonos y te da ejemplos para practicar.",
      },
      {
        q: "¿Necesito una cuenta?",
        a: "Solo para el Traductor: un inicio de sesión gratis con Apple o Google, para que tus traducciones gratis y tu historial te sigan. Las palabras, el widget, los kana y la práctica funcionan sin cuenta.",
      },
      {
        q: "¿Cuántas traducciones son gratis?",
        a: "{free} a la semana, que se reinician el lunes. Con Pro+ son ilimitadas, o puedes comprar paquetes de créditos que nunca caducan.",
      },
      {
        q: "¿Yumo sigue funcionando sin conexión?",
        a: "Sí. El diccionario, el widget, los kana y la práctica funcionan sin conexión. El Traductor y la Frase en la pantalla de bloqueo necesitan conexión.",
      },
      {
        q: '¿Puedo aprender hiragana y katakana?',
        a: 'Sí. Las tablas de kana, arriba de la pestaña Práctica, muestran los dos silabarios con su romaji (caracteres básicos, dakuten y handakuten, y combinaciones), y al tocar cualquier kana se abre la práctica del orden de trazos. Es gratis, sin necesidad de comprar Yumo Pro.',
      },
      {
        q: '¿Por qué no ha cambiado la palabra?',
        a: 'Yumo cambia a un ritmo fijo: cada 6, 12 o 24 horas gratis, o cada 1 a 4 horas con Pro. Entre medias, la palabra se queda. Es a propósito: una palabra que ves durante unas horas es una palabra que recuerdas.',
      },
      {
        q: '¿Funciona en Android?',
        a: '{playSoon} {web} En Android, Yumo es un widget de pantalla de inicio: los teléfonos Android no tienen widgets de pantalla de bloqueo, así que esa parte sigue siendo solo para iPhone.',
      },
      {
        q: '¿Yumo Pro es una suscripción?',
        a: "No. Es una compra única vinculada a tu cuenta del App Store o de Google Play, y puedes restaurarla en cualquier dispositivo en el que inicies sesión. Pro+, para traducciones ilimitadas, es la única suscripción y puedes cancelarla cuando quieras.",
      },
      {
        q: "¿Yumo es gratis?",
        a: "Sí. El widget, las palabras N5, la tabla de hiragana y katakana y {free} traducciones a la semana son gratis, sin cuenta salvo para el Traductor. Solo pagas si quieres más.",
      },
      {
        q: "¿Cuánto cuesta Yumo Pro?",
        a: "Yumo Pro es una compra única de {price} que desbloquea las {total} palabras del N5 al N1. Pro+, para traducciones ilimitadas, es una suscripción aparte, mensual o anual.",
      },
      {
        q: 'No oigo nada al tocar el altavoz.',
        a: 'Yumo habla con la voz japonesa integrada de tu dispositivo. Si no tienes ninguna instalada, añade una en los ajustes de accesibilidad: en iPhone, en Contenido leído; en Android, en Salida de texto a voz.',
      },
      {
        q: '¿Cómo consigo un reembolso?',
        a: 'Si compraste en la app, los reembolsos los gestionan Apple y Google, no nosotros: usa reportaproblem.apple.com o tu historial de pedidos de Google Play. Si compraste en la web (app.yumo.lol), escríbenos con el correo de tu recibo.',
      },
    ],
  },
  reviews: {
    titleLead: "A la gente",
    titleAccent: "de verdad",
    titleEnd: "le gusta",
    translatedFrom: "Traducida del {language}",
    languages: { en: "inglés", fr: "francés", de: '', es: '', ko: '', vi: '' },
    prev: "Reseña anterior",
    next: "Reseña siguiente",
  },
  story: {
    eyebrow: "Novedad · Creador de stories",
    titleLead: "¿Has aprendido una palabra?",
    titleAccent: "Publícala.",
    lede: "Convierte cualquier palabra en una story de Instagram. Elige una foto, encuádrala y escoge el formato y el color.",
    caption: "aprende japonés con Yumo",
  },
  footer: {
    tagline: 'Japonés, sin abrir ninguna app.',
    support: 'Ayuda',
    jlpt: 'Lista de palabras N5',
    privacy: 'Privacidad',
    terms: 'Condiciones',
    contact: 'Contacto',
    social: 'Yumo en {network}',
    englishOnly: ' (EN)',
    attribution:
      '© 2026 Yumo por SofDji. Diagramas de orden de trazos © KanjiVG (Ulrich Apel), CC BY-SA 4.0. Las traducciones al francés, alemán y español incluyen datos de JMdict/EDICT (EDRDG), usados bajo licencia CC BY-SA 4.0.',
  },
  meta: {
    title: "Yumo: aprende japonés — traductor y widget de palabras",
    description:
      "Yumo pone palabras japonesas nuevas en tu pantalla de bloqueo, y su traductor con IA explica cada frase palabra por palabra. Más de 8000 palabras, N5 a N1.",
    ogDescription:
      "Una palabra japonesa nueva cada pocas horas, y un traductor que te enseña la frase. Más de 8000 palabras, del N5 al N1.",
  },
};
