/**
 * Ustoz AI — "Ustoz Al" yo'nalishi uchun AI yordamchi
 * Kasb-hunar, zamonaviy kasblarni o'rganish, fan olimpiadalari,
 * "Ustoz Al" burchaklari, ijtimoiy himoyaga muhtoj bolalar bilan ishlash
 */

export const DIRECTION_INFO = {
  id: 'ustoz',
  name: 'Ustoz Al',
  title: '"Ustoz Al" yo\'nalish sardori',
  icon: '🎓',
  color: '#7c3aed',
  bgGradient: 'linear-gradient(135deg, #f5f3ff, #ede9fe)',
  description: 'O\'quvchi yoshlarning kasb-hunar va zamonaviy kasblarni o\'rganishga bo\'lgan qiziqishlarini qo\'llab-quvvatlash, fan olimpiadalari tashkil qilish, "Ustoz Al" burchaklarini tashkil qilish va ijtimoiy himoyaga muhtoj bolalar bilan ishlash.',
  responsibilities: [
    'Zamonaviy kasblarni targ\'ib qilish',
    'Fan olimpiadalari tashkil qilish',
    '"Ustoz Al" burchaklarini tashkil qilish',
    'Ijtimoiy himoyaga muhtoj bolalar bilan ishlash',
    'Videodarsliklarni o\'rganishga ko\'maklashish',
  ],
};

// Zamonaviy kasblar
const MODERN_PROFESSIONS = {
  programming: {
    name: 'Dasturchi (Programmer)',
    icon: '💻',
    category: 'IT',
    description: 'Veb-sayt va mobil ilovalar yaratish',
    skills: ['JavaScript', 'Python', 'React', 'Node.js'],
    learningTime: '6-12 oy',
  },
  design: {
    name: 'Dizayner (Designer)',
    icon: '🎨',
    category: 'Kreativ',
    description: 'Grafik dizayn, UI/UX dizayn',
    skills: ['Figma', 'Photoshop', 'Illustrator'],
    learningTime: '4-8 oy',
  },
  robotics: {
    name: 'Robototexnika (Robotics)',
    icon: '🤖',
    category: 'Muhandislik',
    description: 'Robotlar yaratish va dasturlash',
    skills: ['Arduino', 'Python', 'Elektronika'],
    learningTime: '8-14 oy',
  },
  ai: {
    name: 'Sun\'iy intellekt (AI)',
    icon: '🧠',
    category: 'IT',
    description: 'AI modellar yaratish va o\'qitish',
    skills: ['Python', 'TensorFlow', 'Machine Learning'],
    learningTime: '12-18 oy',
  },
  video_editing: {
    name: 'Video montaj (Video Editor)',
    icon: '🎬',
    category: 'Media',
    description: 'Video va kontent yaratish',
    skills: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    learningTime: '3-6 oy',
  },
};

// Fan olimpiadalari mavzulari
const OLYMPIAD_TOPICS = {
  mathematics: {
    name: 'Matematika',
    icon: '📐',
    level: '5-11 sinflar',
    sampleQuestions: [
      '3 xonali sonning raqamlari yig\'indisi 15 ga teng. Agar bu son 9 ga bo\'linsa, qanday son bo\'ladi?',
      'Bir sonni 7 ga bo\'lganda, qoldiq 4. Shu sonni 5 ga bo\'lganda qoldiq necha?',
      'Agar 2^x = 32 bo\'lsa, x ni toping.',
    ],
  },
  physics: {
    name: 'Fizika',
    icon: '⚡',
    level: '7-11 sinflar',
    sampleQuestions: [
      'Yorug\'lik tezligi qancha va u qanday muhitda eng yuqori?',
      'Nyutonning 3-qonunini tushuntiring.',
      'Elektr toki qarshiligi nimaga bog\'liq?',
    ],
  },
  informatics: {
    name: 'Informatika',
    icon: '🖥️',
    level: '5-11 sinflar',
    sampleQuestions: [
      'Ikkilik sanoq sistemasidagi 1010 soni o\'nlik sanoq sistemasida nechiga teng?',
      'Algoritm nima? Misol keltiring.',
      'HTML da giperhavola qanday yaratiladi?',
    ],
  },
};

// Motivatsion iqtiboslar
const QUOTES = [
  'Bilimli bo\'lish — eng katta boylik.',
  'Zamonaviy kasb — kelajak kafolati.',
  'O\'qish va o\'rganish — hech qachon kech emas.',
  'Har bir buyuk mutaxassis bir paytlar yangi boshlovchi bo\'lgan.',
  'Fan — taraqqiyot poydevori.',
  'O\'z kasbining ustasi bo\'l!',
];

/**
 * Zamonaviy kasblar ro'yxati
 * @param {string} category - Kasb toifasi
 * @returns {Object}
 */
export function getProfessions(category = null) {
  if (category) {
    const filtered = Object.entries(MODERN_PROFESSIONS)
      .filter(([, v]) => v.category.toLowerCase() === category.toLowerCase())
      .reduce((acc, [k, v]) => ({ ...acc, [k]: v }), {});
    return filtered;
  }
  return MODERN_PROFESSIONS;
}

/**
 * Tasodifiy kasb tavsiyasi
 * @returns {Object}
 */
export function recommendProfession() {
  const entries = Object.entries(MODERN_PROFESSIONS);
  const [key, profession] = entries[Math.floor(Math.random() * entries.length)];
  return {
    ...profession,
    id: key,
    advice: `${profession.icon} ${profession.name} — ${profession.description}. O\'rganish muddati: ${profession.learningTime}`,
  };
}

/**
 * Olimpiada savollarini olish
 * @param {string} subject - Fan nomi
 * @returns {Object}
 */
export function getOlympiadQuestions(subject = null) {
  if (subject && OLYMPIAD_TOPICS[subject]) {
    return OLYMPIAD_TOPICS[subject];
  }
  return OLYMPIAD_TOPICS;
}

/**
 * Olimpiada rejasini yaratish
 * @param {Array} subjects - Fanlar ro'yxati
 * @returns {Object}
 */
export function generateOlympiadPlan(subjects = ['mathematics', 'physics']) {
  const selectedSubjects = subjects
    .filter(s => OLYMPIAD_TOPICS[s])
    .map(s => OLYMPIAD_TOPICS[s]);

  return {
    title: '🎯 Fan olimpiadasi rejasi',
    duration: '1 kun',
    subjects: selectedSubjects.map(s => ({
      name: `${s.icon} ${s.name}`,
      level: s.level,
      sampleQuestions: s.sampleQuestions.slice(0, 2),
    })),
    rules: [
      'Har bir fandan 10 ta savol',
      'Har bir savol uchun 2 daqiqa',
      'Eng yuqori ball to\'plagan g\'olib bo\'ladi',
      'Sovrindorlarga sertifikat va esdalik sovg\'alari',
    ],
  };
}

/**
 * "Tengdosh-tengdoshga" o'rganish bo'yicha maslahat
 * @returns {Object}
 */
export function getPeerLearningTips() {
  return {
    title: '🤝 Tengdosh-tengdoshga tamoyili',
    tips: [
      'Kichik guruhlar tuzing (3-5 kishi)',
      'Har hafta bir mavzu bo\'yicha uchrashing',
      'Navbat bilan taqdimot qiling',
      'Bir-biringizga savollar bering',
      'Platformadagi videodarsliklarni birgalikda tomosha qiling',
    ],
  };
}

/**
 * Ijtimoiy himoyaga muhtoj bolalar bilan ishlash bo'yicha tavsiyalar
 * @returns {Array}
 */
export function getSocialSupportTips() {
  return [
    {
      title: 'Maxsus e\'tibor',
      description: 'Nogironligi bor bolalar uchun alohida yondashuv kerak',
      tips: [
        'Uyiga borib dars o\'tish',
        'Maxsus o\'quv materiallari tayyorlash',
        'Psixolog bilan hamkorlik qilish',
      ],
    },
    {
      title: 'Inklyuziv ta\'lim',
      description: 'Barcha bolalar birgalikda o\'rganishi uchun sharoit yaratish',
      tips: [
        'Guruhlarda maxsus ehtiyojli bolalarni qo\'shish',
        'Oddiy va tushunarli tilda tushuntirish',
        'Rag\'batlantirish va motivatsiya',
      ],
    },
  ];
}

export function getRandomQuote() {
  return QUOTES[Math.floor(Math.random() * QUOTES.length)];
}

/**
 * AI tahlil
 */
export function analyzeText(text) {
  if (!text || text.trim().length < 3) {
    return { score: 0, suggestion: 'Matn kiritilmagan.' };
  }

  const keywords = {
    kasb: /kasb|hunar|profession|mutaxassis/i,
    dasturlash: /dastur|kod|programming|javascript|python/i,
    olimpiada: /olimpiada|tanlov|bellashuv|musobaqa/i,
    fan: /fan|matematika|fizika|informatika|kimyo|biologiya/i,
    talim: /ta'lim|o'quv|maktab|dars|video darslik|videodarslik/i,
    ijtimoiy: /ijtimoiy|himoya|nogiron|muhtoj|ko'mak/i,
  };

  const found = [];
  let totalScore = 0;
  for (const [key, regex] of Object.entries(keywords)) {
    if (regex.test(text)) {
      found.push(key);
      totalScore += 17;
    }
  }

  return {
    score: Math.min(totalScore, 100),
    keywords: found,
    suggestion: totalScore >= 40
      ? '✅ Ustoz Al yo\'nalishiga mos!'
      : 'Matnda kasb-hunar, fan yoki olimpiada mavzularini qo\'shing.',
  };
}

export function getFullReport() {
  return {
    direction: DIRECTION_INFO,
    quote: getRandomQuote(),
    stats: {
      totalProfessions: Object.keys(MODERN_PROFESSIONS).length,
      totalOlympiadTopics: Object.keys(OLYMPIAD_TOPICS).length,
    },
  };
}