/**
 * Ibrat AI — "Ibrat farzandlari" yo'nalishi uchun AI yordamchi
 * Xorijiy tillarni o'rganish, Ibrat academy ilovasi,
 * podkastlar tayyorlash, o'quv-seminarlar tashkil qilish
 */

export const DIRECTION_INFO = {
  id: 'ibrat',
  name: 'Ibrat farzandlari',
  title: '"Ibrat farzandlari" yo\'nalish sardori',
  icon: '🌍',
  color: '#2563eb',
  bgGradient: 'linear-gradient(135deg, #eff6ff, #dbeafe)',
  description: 'O\'quvchi yoshlar o\'rtasida xorijiy tillarga bo\'lgan qiziqishlarini kuchaytirish, loyihaning targ\'ibot jarayonlarini amalga oshirish, Ibrat izdoshlari marafonini tashkil qilish, podkastlar tayyorlash va o\'quv-seminarlar o\'tkazish.',
  responsibilities: [
    'Xorijiy tillarni o\'rganishni targ\'ib qilish',
    'Ibrat academy ilovasidan foydalanish',
    'Podkastlar tayyorlash',
    'El-yurt umidi stipendiantlari bilan uchrashuvlar',
    'Mahallalarda mashg\'ulotxonalar tashkil qilish',
  ],
};

// Tillar bo'yicha ma'lumotlar
const LANGUAGES = {
  english: {
    name: 'Ingliz tili',
    flag: '🇬🇧',
    difficulty: 'O\'rta',
    tips: [
      'Kundalik 10 ta yangi so\'z yod oling',
      'Ingliz tilidagi filmlarni subtitr bilan tomosha qiling',
      'Duolingo ilovasidan foydalaning',
      'Ingliz tilida kundalik yuriting',
    ],
  },
  russian: {
    name: 'Rus tili',
    flag: '🇷🇺',
    difficulty: 'O\'rta',
    tips: [
      'Rus tilidagi qo\'shiqlarni tinglang',
      'Rus tilida sodda matnlar o\'qing',
      'Rus tili grammatikasiga e\'tibor bering',
    ],
  },
  arabic: {
    name: 'Arab tili',
    flag: '🇸🇦',
    difficulty: 'Murakkab',
    tips: [
      'Alifbodan boshlang',
      'Arab tilidagi duolarni o\'rganing',
      'Har kuni 5 ta so\'zdan boshlang',
    ],
  },
  korean: {
    name: 'Koreys tili',
    flag: '🇰🇷',
    difficulty: 'Murakkab',
    tips: [
      'Hangul alifbosini o\'rganing',
      'K-drama tomosha qiling',
      'Koreys tilidagi K-pop qo\'shiqlarni tinglang',
    ],
  },
};

// Podkast mavzulari
const PODCAST_TOPICS = [
  'Til o\'rganish bo\'yicha maslahatlar',
  'Xorijiy ta\'lim imkoniyatlari',
  'Ibrat izdoshlari hikoyalari',
  'El-yurt umidi stipendiyasi haqida',
  'Madaniyatlararo muloqot',
  'Yangi tillarni o\'rganish sirlari',
  'Mahallada til o\'rganish tajribasi',
];

// Motivatsion iqtiboslar
const QUOTES = [
  'Til bilgan — el biladi.',
  'Har bir yangi til — yangi dunyo.',
  'O\'rganish — umrbod jarayon.',
  'Bilim — eng katta boylik.',
  'Xorijiy til — kelajak kaliti.',
  'Ibrat ol, ibrat ber!',
];

/**
 * AI tavsiyalar — Ibrat yo'nalishi bo'yicha faoliyat takliflari
 * @param {string} language - Til kodi
 * @returns {Object} Tavsiya
 */
export function getLanguageTips(language = null) {
  if (language && LANGUAGES[language]) {
    return LANGUAGES[language];
  }
  return LANGUAGES;
}

/**
 * Podcast mavzulari yaratish
 * @param {number} count - Mavzular soni
 * @returns {Array}
 */
export function getPodcastTopics(count = 3) {
  const shuffled = [...PODCAST_TOPICS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map((topic, i) => ({
    id: i + 1,
    title: topic,
    duration: '15-20 daqiqa',
    tips: [
      'Tayyor matn asosida olib boring',
      'Mehmon taklif qiling',
      'Tinglovchilarga savollar bering',
    ],
  }));
}

/**
 * O'quv seminar rejasini yaratish
 * @param {string} topic - Mavzu
 * @returns {Object}
 */
export function generateSeminarPlan(topic = 'til o\'rganish') {
  return {
    title: `${topic} — O\'quv seminar`,
    duration: '1.5 soat',
    structure: [
      { time: '0-15 min', activity: 'Kirish va tanishuv' },
      { time: '15-40 min', activity: `${topic} bo'yicha asosiy qism` },
      { time: '40-60 min', activity: 'Amaliy mashg\'ulot / guruhli ish' },
      { time: '60-80 min', activity: 'Savol-javob va muhokama' },
      { time: '80-90 min', activity: 'Yakunlash va sertifikat topshirish' },
    ],
    suggestions: [
      'Mahalla yoshlar etakchisi bilan hamkorlik qiling',
      'Ibrat academy ilovasini namoyish qiling',
      'Amaliy mashqlar tayyorlang',
    ],
  };
}

/**
 * AI tahlil — matnni tahlil qilish
 * @param {string} text
 * @returns {Object}
 */
export function analyzeText(text) {
  if (!text || text.trim().length < 3) {
    return { score: 0, suggestion: 'Matn kiritilmagan.' };
  }

  const keywords = {
    til: /til|ingliz|rus|arab|koreys|fransuz|nemis/i,
    ibrat: /ibrat|academy|akademiya|marafon/i,
    podcast: /podkast|podcast|intervyu|suhbat/i,
    seminar: /seminar|uchrashuv|master-klass|trening/i,
    sertifikat: /sertifikat|certificate/i,
  };

  let totalScore = 0;
  const found = [];
  for (const [key, regex] of Object.entries(keywords)) {
    if (regex.test(text)) {
      found.push(key);
      totalScore += 20;
    }
  }

  return {
    score: Math.min(totalScore, 100),
    keywords: found,
    suggestion: totalScore >= 40
      ? '✅ Ibrat yo\'nalishiga mos matn!'
      : 'Matnda til o\'rganish, podkast yoki seminar mavzularini qo\'shing.',
  };
}

export function getRandomQuote() {
  return QUOTES[Math.floor(Math.random() * QUOTES.length)];
}

export function getFullReport() {
  return {
    direction: DIRECTION_INFO,
    quote: getRandomQuote(),
    languages: LANGUAGES,
    stats: {
      totalLanguages: Object.keys(LANGUAGES).length,
      totalPodcastTopics: PODCAST_TOPICS.length,
    },
  };
}