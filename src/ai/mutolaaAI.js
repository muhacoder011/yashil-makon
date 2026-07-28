/**
 * Mutolaa AI — "Mutolaa" yo'nalishi uchun AI yordamchi
 * Kitobxonlik madaniyati, "Kitobxon millat" g'oyasi,
 * Mutolaa marafoni, yozuvchi va shoirlar bilan uchrashuvlar,
 * kitob yarmarkalari
 */

export const DIRECTION_INFO = {
  id: 'mutolaa',
  name: 'Mutolaa',
  title: '"Mutolaa" yo\'nalish sardori',
  icon: '📚',
  color: '#d97706',
  bgGradient: 'linear-gradient(135deg, #fffbeb, #fef3c7)',
  description: 'Bolalar o\'rtasida kitobxonlik madaniyatini keng targ\'ib qilish, "Kitobxon millat" umummilliy g\'oyasini singdirish, Mutolaa marafoni loyihasini an\'anaviy tarzda amalga oshirish, yozuvchi va shoirlar bilan ijodiy uchrashuvlar tashkil qilish.',
  responsibilities: [
    'Kitobxonlik madaniyatini targ\'ib qilish',
    'Mutolaa marafoni tashkil qilish',
    'Yozuvchi va shoirlar bilan uchrashuvlar',
    'Kitob yarmarkalari tashkil qilish',
    '"Farzandimga kitob sovg\'a qilaman" aksiyasi',
  ],
};

// Kitob tavsiyalari
const BOOK_RECOMMENDATIONS = {
  uzbek_classics: {
    category: "O'zbek klassikasi",
    icon: '📖',
    books: [
      { title: 'Alisher Navoiy — "Xamsa"', age: '14+', description: 'Mashhur besh doston' },
      { title: 'Abdulla Qodiriy — "O\'tgan kunlar"', age: '14+', description: 'O\'zbek romanchiligi asoschisi' },
      { title: 'Cho\'lpon — "Kecha va kunduz"', age: '14+', description: 'Milliy uyg\'onish davri asari' },
      { title: 'Oybek — "Qutlug\' qon"', age: '12+', description: 'Oila va jamiyat haqida roman' },
      { title: 'G\'afur G\'ulom — "Shum bola"', age: '10+', description: 'Bolalik xotiralari' },
    ],
  },
  world_literature: {
    category: 'Jahon adabiyoti',
    icon: '🌍',
    books: [
      { title: 'Antuan de Sent-Ekzyuperi — "Kichkina shahzoda"', age: '8+', description: 'Hayot haqida ibratli hikoya' },
      { title: 'Jek London — "Oq so\'yloq"', age: '12+', description: 'Sarguzasht va jasorat' },
      { title: 'Mark Tven — "Tom Soyerning sarguzashtlari"', age: '10+', description: 'Bolalik sarguzashtlari' },
      { title: 'Daniel Defo — "Robinzon Kruzo"', age: '12+', description: 'Omon qolish sarguzashti' },
    ],
  },
  modern_uzbek: {
    category: 'Zamonaviy o\'zbek adabiyoti',
    icon: '✨',
    books: [
      { title: 'Tohir Malik — "Shaytanat"', age: '16+', description: 'Zamonaviy o\'zbek romani' },
      { title: 'O\'tkir Hoshimov — "Ikki eshik orasi"', age: '14+', description: 'Oilaviy qadriyatlar' },
      { title: 'Xudoyberdi To\'xtaboyev — "Besh bolali yigitcha"', age: '10+', description: 'Bolalarga bag\'ishlangan asar' },
    ],
  },
};

// Mutolaa marafoni rejasi
const MARATHON_PLANS = {
  weekly: { name: 'Haftalik', duration: '7 kun', dailyPages: 15 },
  monthly: { name: 'Oylik', duration: '30 kun', dailyPages: 10 },
};

// Yozuvchilar va shoirlar
const WRITERS = [
  { name: 'Alisher Navoiy', era: 'XV asr', works: 'Xamsa, Mahbub ul-qulub', icon: '📝' },
  { name: 'Abdulla Qodiriy', era: 'XX asr', works: 'O\'tgan kunlar, Mehrobdan chayon', icon: '✍️' },
  { name: 'G\'afur G\'ulom', era: 'XX asr', works: 'Shum bola, Yodgor', icon: '📖' },
  { name: 'Erkin Vohidov', era: 'XX asr', works: 'Sog\'inch, Nido', icon: '🖋️' },
  { name: 'Muhammad Yusuf', era: 'XX asr', works: 'Ishq kemasi, Yurak', icon: '💝' },
];

const QUOTES = [
  'Kitob — bilim bulog\'i.',
  'Kitob o\'qigan — el o\'qigan.',
  'Mutolaa — ma\'naviy ozuqa.',
  'Yaxshi kitob — eng yaxshi do\'st.',
  'Kitobxon millat — buyuk millat.',
  'Har bir uyda kitob, har bir qalbda nur!',
];

/**
 * Kitob tavsiyalari
 */
export function getBookRecommendations(category = null, age = null) {
  let books = BOOK_RECOMMENDATIONS;
  
  if (category && books[category]) {
    books = { [category]: books[category] };
  }

  const result = {};
  for (const [key, val] of Object.entries(books)) {
    let filtered = [...val.books];
    if (age) {
      const ageNum = parseInt(age);
      filtered = filtered.filter(b => {
        const bookAge = parseInt(b.age);
        return bookAge <= ageNum;
      });
    }
    if (filtered.length > 0) {
      result[key] = { ...val, books: filtered };
    }
  }
  return result;
}

/**
 * Mutolaa marafoni rejasini yaratish
 */
export function generateMarathonPlan(type = 'weekly', books = []) {
  const plan = MARATHON_PLANS[type] || MARATHON_PLANS.weekly;
  
  const schedule = [];
  const totalDays = parseInt(plan.duration);
  for (let i = 1; i <= totalDays; i++) {
    schedule.push({
      day: i,
      pagesToRead: plan.dailyPages,
      status: 'rejalashtirilgan',
    });
  }

  return {
    title: `📖 Mutolaa marafoni — ${plan.name}`,
    duration: plan.duration,
    dailyPages: plan.dailyPages,
    totalPages: plan.dailyPages * totalDays,
    schedule,
    tips: [
      'Har kuni belgilangan sahifani o\'qing',
      'O\'qiganlaringiz haqida qisqa izoh yozing',
      'Do\'stlaringizni ham marafonga qo\'shing',
      'Eng faol ishtirokchi maxsus sovg\'a oladi',
    ],
    books: books.length > 0 ? books : ['O\'zingiz tanlagan kitob'],
  };
}

/**
 * Kitob yarmarkasi rejasi
 */
export function generateBookFairPlan() {
  return {
    title: '📚 Kitob yarmarkasi rejasi',
    slogan: '"Farzandimga kitob sovg\'a qilaman"',
    activities: [
      'Kitob ko\'rgazmasi va savdosi',
      'Yozuvchi va shoirlar bilan uchrashuv',
      'Kitobxonlik tanlovi',
      'Eng ko\'p kitob o\'qigan o\'quvchini taqdirlash',
      'She\'rlar kechasi',
    ],
    partners: ['Mahalla fuqarolar yig\'ini', 'Yoshlar ishlari agentligi', 'Kutubxona'],
  };
}

/**
 * Yozuvchi bilan uchrashuv rejasi
 */
export function generateWriterMeeting() {
  const writer = WRITERS[Math.floor(Math.random() * WRITERS.length)];
  return {
    title: `✍️ ${writer.name} bilan ijodiy uchrashuv`,
    writer,
    structure: [
      'Kirish: Yozuvchi hayoti va ijodi haqida',
      'Asosiy qism: Asarlari tahlili',
      'Savol-javob',
      'She\'r o\'qish',
      'Yakuniy so\'z va esdalik suratlari',
    ],
  };
}

/**
 * AI tahlil
 */
export function analyzeText(text) {
  if (!text || text.trim().length < 3) {
    return { score: 0, suggestion: 'Matn kiritilmagan.' };
  }

  const keywords = {
    kitob: /kitob|asar|roman|hikoya|she'r|sheʼr|doston/i,
    mutolaa: /mutolaa|o'qish|o‘qish|kitobxon/i,
    yozuvchi: /yozuvchi|shoir|adib|navoiy|qodiriy|g'ulom/i,
    marafon: /marafon|tanlov|musobaqa/i,
    madaniyat: /madaniyat|ma'naviyat|maʼnaviyat|bilim/i,
  };

  const found = [];
  let totalScore = 0;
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
      ? '✅ Mutolaa yo\'nalishiga mos matn!'
      : 'Matnda kitob, mutolaa yoki adabiyot mavzularini qo\'shing.',
  };
}

export function getRandomQuote() {
  return QUOTES[Math.floor(Math.random() * QUOTES.length)];
}

export function getFullReport() {
  return {
    direction: DIRECTION_INFO,
    quote: getRandomQuote(),
    bookCategories: Object.keys(BOOK_RECOMMENDATIONS).length,
    totalBooks: Object.values(BOOK_RECOMMENDATIONS).reduce((s, c) => s + c.books.length, 0),
  };
}