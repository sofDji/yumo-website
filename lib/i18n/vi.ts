import type { Dictionary } from './en';

// Vietnamese, in the same register as the app's own UI: "bạn", northern
// standard. Typed against the English dictionary, so a missing key breaks the
// build rather than silently rendering English inside a Vietnamese page.
// Written by Claude, not a native speaker.
export const vi: Dictionary = {
  nav: {
    home: 'Trang chủ Yumo',
    links: [
      { href: '#how', label: 'Cách hoạt động' },
      { href: '#features', label: 'Tính năng' },
      { href: '#kana', label: 'Kana' },
      { href: '#levels', label: 'Cấp độ' },
      { href: '#pricing', label: 'Giá' },
    ],
    comingSoon: 'Sắp ra mắt',
    getIphone: 'Tải cho iPhone',
    getAndroid: 'Tải cho Android',
    getApp: 'Tải ứng dụng',
    language: 'Ngôn ngữ',
  },
  cta: {
    comingSoon: 'Sắp ra mắt',
    freeOn: 'Miễn phí trên App Store và Google Play',
    androidSoon: 'Miễn phí trên App Store. Android sắp ra mắt.',
    iphoneSoon: 'Miễn phí trên Google Play. iPhone sắp ra mắt.',
    iphone: 'Tải cho iPhone',
    android: 'Tải cho Android',
  },
  appBanner: {
    label: 'Tải ứng dụng Yumo',
    get: 'Tải',
    dismiss: 'Đóng',
  },
  hero: {
    /** Inside the H1, above the headline: names the product for the brand query. */
    brandLine: "Yumo · tiện ích từ tiếng Nhật và trình dịch",
    titleLead: 'Học tiếng Nhật',
    titleAccent: 'thật nhẹ nhàng',
    lede: "Vài giờ lại có một từ tiếng Nhật mới trên màn hình khóa, kèm một câu thật để thấy cách dùng. Luyện tập, tập viết và nhớ từ thật nhẹ nhàng.",
    ledeWithShare: "Vài giờ lại có một từ tiếng Nhật mới trên màn hình khóa, kèm một câu thật để thấy cách dùng. Luyện tập, tập viết và giờ còn chia sẻ được nữa.",
    onStore: "trên App Store",
    isNew: "Mới: chia sẻ từ thành Story",
    isNewTranslator: "Mới: Trình dịch",
    ledeTranslator: "Cứ vài giờ một từ tiếng Nhật mới trên màn hình khóa, và giờ còn có trình dịch dạy bạn cả câu, chứ không chỉ đưa ra đáp án.",
    rated: "Được đánh giá {rating} trên 5",
  },
  how: {
    eyebrow: 'Cách hoạt động',
    titleLead: 'Ba bước, rồi',
    titleAccent: 'không cần làm gì nữa',
    lede: 'Yumo được tạo ra để cài một lần rồi quên đi. Việc học diễn ra ngay trên những màn hình bạn vẫn nhìn mỗi ngày.',
    steps: [
      {
        n: '01',
        title: 'Thêm tiện ích',
        body: 'Nhấn giữ màn hình khóa hoặc màn hình chính rồi thêm Yumo. Chỉ cần vậy thôi.',
      },
      {
        n: '02',
        title: 'Chọn nhịp của bạn',
        body: 'Một từ mới sau mỗi 6, 12 hoặc 24 giờ với bản miễn phí. Sau mỗi 1, 2, 3 hoặc 4 giờ với bản Pro.',
      },
      {
        n: '03',
        title: 'Không cần nghĩ đến nữa',
        body: 'Từ mới đến trong lúc bạn xem giờ. Chạm vào một từ để nghe, lưu lại hoặc tập viết theo nét.',
      },
    ],
  },
  lockScreen: {
    eyebrow: 'Màn hình khóa',
    titleLead: 'Học được cả trước khi',
    titleAccent: 'mở khóa',
    date: 'Thứ Hai, 2 tháng 11',
    sentence: { before: '', word: 'Thứ Hai', after: ' nên bị cấm theo luật.' },
    points: [
      {
        h: 'Màn hình bạn xem nhiều nhất',
        p: 'Mỗi ngày bạn nhìn màn hình khóa hàng chục lần mà không cần nghĩ. Yumo đặt một từ ở đó, nên bạn đã đọc nó trước cả khi nghĩ đến chuyện học.',
      },
      {
        h: 'Câu ví dụ ngay trên màn hình khóa',
        p: 'Với Yumo Pro, hãy bật Hoạt động trực tiếp: mỗi từ mới sẽ đi kèm một câu ví dụ bằng tiếng Nhật, romaji và ngôn ngữ của bạn, với từ được tô nổi bật. Cần iPhone chạy iOS 17.2 trở lên và có kết nối mạng.',
      },
      {
        h: 'Dạng chữ nhật hoặc một dòng',
        p: 'Tiện ích chữ nhật hiện kanji, cách đọc và nghĩa. Tiện ích một dòng nằm cạnh giờ, cho những lúc bạn muốn nó gần như vô hình.',
      },
      {
        h: 'Chỉ có trên iPhone, và chúng tôi nói rõ',
        p: 'Tiện ích màn hình khóa là tính năng của iOS. Điện thoại Android không có, nên trên Android Yumo nằm ở màn hình chính.',
      },
    ],
  },
  homeScreen: {
    eyebrow: 'Màn hình chính',
    titleLead: 'Và trên màn hình bạn',
    titleAccent: 'làm việc',
    titleTail: 'mỗi ngày',
    points: [
      {
        h: 'Cỡ nhỏ hoặc vừa',
        p: 'Mỗi tiện ích có cấp độ và nhịp riêng, nên bạn có thể học N5 trên màn hình khóa và N3 trên màn hình chính cùng lúc.',
      },
      {
        h: 'Trên Android',
        p: 'Một tiện ích màn hình chính có thể đổi kích thước, theo cấp độ và nhịp bạn chọn trong ứng dụng. Android không có tiện ích màn hình khóa, nên Yumo không giả vờ là có.',
      },
      {
        h: 'Luôn đúng, luôn không cần mạng',
        p: 'Từ được hiện chỉ phụ thuộc vào thời gian và cài đặt của bạn. Không có máy chủ nào quyết định, nên nó giống nhau trên mọi thiết bị và vẫn chạy ở chế độ máy bay.',
      },
    ],
  },
  translator: {
    eyebrow: "Mới · Trình dịch",
    titleLead: "Phiên dịch viên",
    titleAccent: "bỏ túi",
    lede: "Gõ hoặc nói một câu bằng ngôn ngữ của bạn và nhận tiếng Nhật tự nhiên, kèm kanji, kana và romaji. Rồi xem câu được ghép lại thế nào, từng từ một. Chiều ngược lại cũng được, từ tiếng Nhật sang ngôn ngữ của bạn.",
    shots: [
      { alt: "Một câu được dịch sang tiếng Nhật, kèm cách đọc và romaji", caption: "Câu của bạn, bằng tiếng Nhật tự nhiên" },
      { alt: "Một từ trong câu được giải thích: cách đọc, nghĩa và vai trò", caption: "Từng từ: nghĩa là gì và vì sao ở đó" },
      { alt: "Cùng một câu ở dạng thân mật, lịch sự và trang trọng", caption: "Thân mật, lịch sự hay trang trọng" },
    ],
    cards: [
      { title: "Từng từ một", body: "Chạm vào một từ để xem nghĩa và vai trò của nó trong câu. Động từ được tách thành từng phần." },
      { title: "Ba sắc thái", body: "Cùng một câu ở dạng thân mật, lịch sự hay trang trọng, và khi nào nên dùng." },
      { title: "Ví dụ, rồi Thử viết", body: "Câu ví dụ đúng trình độ cho từng từ, rồi tự viết câu của bạn và nhận một điểm cần sửa." },
    ],
    free: "{n} lượt dịch miễn phí mỗi tuần",
    fine: "Đăng nhập miễn phí bằng Apple hoặc Google · cần kết nối mạng",
  },
  features: {
    eyebrow: 'Tính năng',
    titleLead: 'Ứng dụng nhỏ,',
    titleAccent: 'nội dung',
    titleTail: 'sâu',
    lede: 'Mọi thứ dưới đây đều chạy không cần tài khoản, không cần mạng và không gửi gì đi đâu cả.',
    items: [
      {
        id: 'strokes',
        title: 'Tập viết theo nét',
        body: 'Luyện viết kanji và kana với thứ tự nét có hướng dẫn từ KanjiVG.',
      },
      {
        id: 'audio',
        title: 'Nghe từng từ',
        body: 'Phát âm bằng giọng tiếng Nhật có sẵn trong máy. Không cần tải, không cần phát trực tuyến.',
      },
      {
        id: 'favourites',
        title: 'Lưu những gì quan trọng',
        body: 'Giữ lại những từ bạn muốn xem lại; chúng ở ngay trên máy của bạn.',
      },
      {
        id: 'languages',
        title: 'Nghĩa bằng sáu ngôn ngữ',
        body: 'Tiếng Anh, Pháp, Đức, Tây Ban Nha, Hàn và Việt, tất cả đều có sẵn trong ứng dụng.',
      },
      {
        id: 'browse',
        title: 'Tra cứu từ điển',
        body: 'Hơn 8.000 từ với cách đọc và nghĩa. N5 với bản miễn phí, mọi cấp độ với bản Pro.',
      },
      {
        id: 'themes',
        title: 'Giao diện',
        body: 'Sáng, tối hoặc theo hệ thống, cùng màu tiện ích, độ trong suốt và màu chữ với bản Pro.',
      },
      {
        id: 'notifications',
        title: 'Thông báo cùng nhịp',
        body: 'Thông báo từ mới tùy chọn theo lịch của tiện ích, được đặt ngay trên máy.',
      },
      {
        id: 'offline',
        title: "Từ điển ngoại tuyến",
        body: "Mọi từ đều nằm sẵn trong app, nên học không cần mạng. Chỉ Trình dịch mới cần kết nối.",
      },
    ],
  },
  kana: {
    eyebrow: 'Kana',
    titleLead: 'Bắt đầu từ nơi tiếng Nhật',
    titleAccent: 'bắt đầu',
    tabTitle: 'Luyện tập',
    hiragana: 'Hiragana',
    katakana: 'Katakana',
    basic: 'Cơ bản',
    points: [
      {
        h: 'Cả hai bảng chữ, đủ mọi kana',
        p: 'Hiragana và katakana đặt cạnh nhau: {basic} chữ cơ bản, {dakuten} chữ có dakuten và handakuten, và {combo} chữ ghép, mỗi chữ đều có romaji.',
      },
      {
        h: 'Chạm để tập viết',
        p: 'Mỗi chữ đều mở phần luyện thứ tự nét, từ あ đến ヲ. Các chữ ghép như きゃ được luyện từng chữ một.',
      },
      {
        h: 'Miễn phí cho tất cả',
        p: 'Bảng kana ở đầu tab Luyện tập thuộc bản miễn phí. Không cần Pro, không cần tài khoản, và không cần mạng như phần còn lại của Yumo.',
      },
    ],
  },
  levels: {
    eyebrow: 'Cấp độ',
    titleLead: 'Từ N5 đến N1, hoặc để nó',
    titleAccent: 'tự leo lên',
    lede: 'Toàn bộ {total} từ, chia theo cấp độ JLPT. Yumo bắt đầu ở chế độ Auto từ N5; với Yumo Pro, bạn được đưa lên dần theo ngày, và những từ đã gặp sẽ quay lại để ôn. Hoặc chọn một cấp độ và ở lại đó.',
    words: '{n} từ',
    reference: {
      title: 'Xem toàn bộ danh sách N5',
      body: 'Toàn bộ {n} từ ở cấp độ mà ai cũng bắt đầu: đọc miễn phí, không cần tài khoản, không cần cài đặt.',
      cta: 'Xem từ vựng N5',
    },
    blurbs: {
      n5: '719 từ đầu tiên. Tất cả đều có trong bản miễn phí.',
      n4: 'Động từ và tính từ hằng ngày mà bạn thật sự sẽ nghe thấy.',
      n3: 'Cấp độ cầu nối, và là bước nhảy từ vựng lớn nhất.',
      n2: 'Tiếng Nhật của báo chí và nơi làm việc.',
      n1: 'Phần đuôi dài: 2.794 từ mà hầu hết các khóa học không bao giờ chạm tới.',
    },
  },
  browse: {
    eyebrow: 'Từ điển',
    titleLead: 'Toàn bộ từ điển,',
    titleAccent: 'tìm được ngay',
    tabTitle: 'Từ điển',
    searchPlaceholder: 'Tìm kanji, kana, romaji, nghĩa…',
    all: 'Tất cả',
    points: [
      {
        h: 'Tìm theo cách bạn nhớ',
        p: 'Tìm trong {total} từ theo kanji, kana, romaji hoặc nghĩa. Mỗi mục đều có cách đọc, romaji, cấp độ JLPT và nghĩa bằng tiếng Anh, Pháp, Đức, Tây Ban Nha, Hàn và Việt.',
      },
      {
        h: 'N5 miễn phí, mọi cấp độ với Pro',
        p: 'Với bản miễn phí, phần Từ điển gồm N5: {n5} từ. Yumo Pro mở tất cả các cấp độ cao hơn.',
      },
      {
        h: 'Không cần mạng, như phần còn lại của Yumo',
        p: 'Mọi thứ đều nằm sẵn trong ứng dụng, nên tìm kiếm chạy cả khi không có kết nối.',
      },
    ],
  },
  pricing: {
    eyebrow: 'Giá',
    titleLead: "Bắt đầu miễn phí,",
    titleAccent: "mua một lần dùng mãi",
    lede: "Yumo Pro vẫn là mua một lần, của bạn mãi mãi. Pro+ là gói đăng ký duy nhất, chỉ để dịch không giới hạn.",
    freeName: 'Miễn phí',
    proName: 'Yumo Pro',
    once: 'một lần',
    free: [
      'Từ vựng N5: {n5} từ',
      'Một từ mới sau mỗi 6, 12 hoặc 24 giờ',
      'Tiện ích màn hình khóa và màn hình chính',
      'Bảng hiragana và katakana',
      'Phát âm và luyện viết theo nét',
      'Yêu thích, thông báo và giao diện',
      "{free} lượt dịch mỗi tuần",
    ],
    pro: [
      'Mọi cấp độ từ N5 đến N1: toàn bộ {total} từ',
      'Một từ mới sau mỗi 1, 2, 3 hoặc 4 giờ',
      'Câu ví dụ trên màn hình khóa (iPhone)',
      'Hành trình Auto, leo từ N5 lên N1',
      'Tra cứu toàn bộ từ điển',
      'Màu tiện ích, độ trong suốt và màu chữ',
    ],
    plus: {
      name: "Pro+",
      tag: "Trình dịch",
      month: "/ tháng",
      monthly: "theo tháng",
      yearly: "theo năm",
      orYearly: "hoặc {price} mỗi năm, tặng hai tháng",
      cancel: "Hủy bất cứ lúc nào trong cài đặt tài khoản Apple.",
      items: [
        "Dịch không giới hạn, cả hai chiều (sử dụng hợp lý)",
        "Mọi câu được phân tích từng từ",
        "Sắc thái, ví dụ và Thử viết",
      ],
      creditsLead: "Chưa muốn đăng ký? Gói lượt dịch không bao giờ hết hạn:",
      credits: "{n} lượt",
      each: "{price} mỗi lượt",
    },
  },
  privacy: {
    eyebrow: 'Quyền riêng tư',
    titleLead: "Gần như",
    titleAccent: "không cần gì",
    lede: "Không hồ sơ, không quảng cáo. Từ vựng, tiện ích và luyện tập dùng được không cần tài khoản; chỉ Trình dịch mới cần.",
    claims: [
      {
        title: "Tài khoản chỉ để dịch",
        body: "Đăng nhập bằng Apple hoặc Google, chỉ dành cho Trình dịch. Lượt dịch miễn phí, lịch sử và giao dịch mua đi theo tài khoản, và bạn có thể xóa tài khoản bất cứ lúc nào trong Cài đặt.",
      },
      {
        title: "Chỉ câu của bạn, không gì khác",
        body: "Câu được dịch bởi Claude, AI của Anthropic. Máy chủ Yumo chỉ gửi câu đó, không gửi gì để nhận ra bạn.",
      },
      {
        title: "Không theo dõi",
        body: "Không phân tích sử dụng, không báo cáo lỗi, không mã quảng cáo. Không gì theo bạn từ app này sang app khác.",
      },
      {
        title: "Từ điển ngoại tuyến",
        body: "Mọi từ đều nằm trong app và dùng được ở chế độ máy bay. Từ đã lưu và tiến độ của bạn ở lại trên điện thoại.",
      },
    ],
    exceptionBefore:
      "Những gì khác rời khỏi điện thoại của bạn: mua Yumo Pro, Pro+ hoặc lượt dịch đi qua Apple (hoặc, trên web, qua Stripe, nơi xử lý thanh toán bằng thẻ) và RevenueCat, nơi xác nhận giao dịch để bạn khôi phục sau này; thông báo Tin mới (không bắt buộc) đi qua OneSignal, nơi nhận mã thông báo đẩy của thiết bị; và Câu trên màn hình khóa (Yumo Pro) gửi ngôn ngữ, múi giờ và cài đặt từ của bạn tới máy chủ Yumo. Tất cả được mô tả đầy đủ trong ",
    exceptionLink: 'chính sách quyền riêng tư',
    exceptionAfter: ' (bằng tiếng Anh).',
  },
  faq: {
    eyebrow: 'Câu hỏi',
    title: 'Trước khi bạn hỏi',
    playSoon: 'Chưa có: chúng tôi đang phát triển phiên bản Android, hiện chưa có trên Google Play.',
    // Fills {platforms} in the first answer: Android joins it once Play lists the app.
    platforms: 'iPhone và Android',
    platformsSoon: 'iPhone và web, phiên bản Android đang được phát triển',
    // Fills {web} in the Android answer once lib/site has WEB_APP_URL.
    webApp: 'Trong lúc chờ, trên điện thoại Android bạn có thể dùng Yumo trên web tại {url}: có Trình dịch, từ điển, bảng kana và phần luyện tập.',
    items: [
      {
        q: 'Yumo là gì?',
        a: "Yumo là app học tiếng Nhật cho {platforms}. Tiện ích của Yumo đưa một từ tiếng Nhật mới lên màn hình khóa hoặc màn hình chính sau mỗi vài giờ, và Trình dịch biến bất kỳ câu nào thành tiếng Nhật tự nhiên rồi giải thích từng từ. Cấp N5 và {free} lượt dịch mỗi tuần là miễn phí; mua Yumo Pro một lần với giá {price} để mở khóa toàn bộ {total} từ từ N5 đến N1, và Pro+ cho dịch không giới hạn.",
      },
      {
        q: "Trình dịch hoạt động thế nào?",
        a: "Gõ hoặc nói một câu bằng tiếng Việt, Anh, Pháp, Đức, Tây Ban Nha, Hàn hoặc tiếng Nhật, và Yumo đưa bản dịch kèm kanji, kana và romaji. Sau đó Yumo phân tích câu từng từ, cho xem ở ba sắc thái và đưa ví dụ để luyện tập.",
      },
      {
        q: "Có cần tài khoản không?",
        a: "Chỉ cần cho Trình dịch: đăng nhập miễn phí bằng Apple hoặc Google, để lượt dịch miễn phí và lịch sử đi theo bạn. Từ vựng, tiện ích, kana và luyện tập dùng được không cần tài khoản.",
      },
      {
        q: "Được dịch miễn phí bao nhiêu lần?",
        a: "{free} lượt mỗi tuần, đặt lại vào thứ Hai. Pro+ cho dịch không giới hạn, hoặc bạn có thể mua gói lượt dịch không bao giờ hết hạn.",
      },
      {
        q: "Yumo vẫn dùng được khi không có mạng chứ?",
        a: "Có. Từ điển, tiện ích, kana và luyện tập đều dùng được ngoại tuyến. Trình dịch và Câu trên màn hình khóa cần kết nối mạng.",
      },
      {
        q: 'Tôi có thể học hiragana và katakana không?',
        a: 'Có. Bảng kana ở đầu tab Luyện tập hiện cả hai bảng chữ cùng romaji: chữ cơ bản, dakuten và handakuten, và chữ ghép. Chạm vào bất kỳ kana nào để luyện thứ tự nét. Phần này miễn phí, không cần mua Yumo Pro.',
      },
      {
        q: 'Vì sao từ chưa đổi?',
        a: 'Yumo đổi từ theo nhịp cố định: sau mỗi 6, 12 hoặc 24 giờ với bản miễn phí, hoặc sau mỗi 1 đến 4 giờ với bản Pro. Giữa các mốc đó từ được giữ nguyên. Đây là chủ ý: từ bạn thấy trong vài giờ là từ bạn sẽ nhớ.',
      },
      {
        q: 'Yumo có chạy trên Android không?',
        a: '{playSoon} {web} Trên Android, Yumo là tiện ích màn hình chính: điện thoại Android không có tiện ích màn hình khóa, nên phần đó chỉ có trên iPhone.',
      },
      {
        q: 'Yumo Pro có phải là thuê bao không?',
        a: "Không. Đây là giao dịch một lần gắn với tài khoản App Store hoặc Google Play của bạn, có thể khôi phục trên mọi thiết bị bạn đăng nhập. Pro+, để dịch không giới hạn, là gói đăng ký duy nhất và có thể hủy bất cứ lúc nào.",
      },
      {
        q: "Yumo có miễn phí không?",
        a: "Có. Tiện ích, các từ N5, bảng hiragana và katakana và {free} lượt dịch mỗi tuần đều miễn phí, không cần tài khoản trừ Trình dịch. Bạn chỉ trả tiền khi muốn thêm.",
      },
      {
        q: "Yumo Pro giá bao nhiêu?",
        a: "Yumo Pro là mua một lần với giá {price}, mở khóa toàn bộ {total} từ từ N5 đến N1. Pro+, để dịch không giới hạn, là gói đăng ký riêng theo tháng hoặc theo năm.",
      },
      {
        q: 'Tôi chạm vào loa nhưng không nghe thấy gì.',
        a: 'Yumo phát âm bằng giọng tiếng Nhật có sẵn trong máy. Nếu chưa có, hãy thêm trong phần Trợ năng: trên iPhone là Nội dung được đọc, trên Android là Đầu ra chuyển văn bản thành giọng nói.',
      },
      {
        q: 'Làm sao để được hoàn tiền?',
        a: 'Với giao dịch trong ứng dụng, việc hoàn tiền do Apple và Google xử lý, không phải chúng tôi: hãy dùng reportaproblem.apple.com, hoặc lịch sử đơn hàng Google Play của bạn. Với giao dịch trên web (app.yumo.lol), hãy gửi email cho chúng tôi bằng địa chỉ email trên biên lai.',
      },
    ],
  },
  reviews: {
    titleLead: "Mọi người",
    titleAccent: "thật sự",
    titleEnd: "yêu thích",
    translatedFrom: "Dịch từ {language}",
    languages: { en: "tiếng Anh", fr: "tiếng Pháp", de: '', es: '', ko: '', vi: '' },
    prev: "Đánh giá trước",
    next: "Đánh giá tiếp theo",
  },
  story: {
    eyebrow: "Mới · Tạo Story",
    titleLead: "Vừa học được một từ?",
    titleAccent: "Đăng ngay.",
    lede: "Biến bất kỳ từ nào thành một Story trên Instagram. Chọn ảnh, căn khung, rồi chọn tỉ lệ và màu sắc.",
    caption: "học tiếng Nhật cùng Yumo",
  },
  footer: {
    tagline: 'Tiếng Nhật, không cần mở ứng dụng.',
    support: 'Hỗ trợ',
    jlpt: 'Danh sách từ N5',
    privacy: 'Quyền riêng tư',
    terms: 'Điều khoản',
    contact: 'Liên hệ',
    social: 'Yumo trên {network}',
    englishOnly: ' (tiếng Anh)',
    attribution:
      '© 2026 Yumo by SofDji. Sơ đồ thứ tự nét © KanjiVG (Ulrich Apel), CC BY-SA 4.0. Bản dịch tiếng Pháp, Đức và Tây Ban Nha có dùng dữ liệu từ JMdict/EDICT (EDRDG), theo giấy phép CC BY-SA 4.0.',
  },
  meta: {
    title: "Yumo: Học tiếng Nhật — trình dịch và tiện ích từ vựng",
    description:
      "Yumo đưa một từ tiếng Nhật mới lên màn hình khóa sau mỗi vài giờ, và trình dịch AI giải thích từng từ trong câu. Hơn 8.000 từ từ JLPT N5 đến N1.",
    ogDescription:
      "Cứ vài giờ một từ tiếng Nhật mới, và trình dịch dạy bạn cả câu. Hơn 8.000 từ, từ N5 đến N1.",
  },
};
