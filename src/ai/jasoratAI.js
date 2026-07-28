/**
 * Jasorat AI — Jasorat yo'nalishi uchun AI yordamchi
 * Vatanga muhabbat, milliy va umuminsoniy qadriyatlar,
 * sog'lom turmush tarzi, vatanparvarlik tadbirlari
 */

// Jasorat yo'nalishi ma'lumotlari
export const DIRECTION_INFO = {
  id: 'jasorat',
  name: 'Jasorat',
  title: '"Jasorat" yo\'nalish sardori',
  icon: '🦅',
  color: '#dc2626',
  bgGradient: 'linear-gradient(135deg, #fef2f2, #fee2e2)',
  description: 'Bolalarni Vatanga muhabbat, milliy va umuminsoniy qadriyatlarga hurmat ruhida tarbiyalash, sog\'lom turmush tarzini keng targ\'ib qilish, vatanparvarlik tadbirlarini tashkillashtirish.',
  responsibilities: [
    'Vatanparvarlik tadbirlarini tashkil qilish',
    'Milliy qadriyatlarni targ\'ib qilish',
    'Sog\'lom turmush tarzini targ\'ib qilish',
    'Mahallalarda vatanparvarlik burchaklarini tashkil qilish',
  ],
};

// Tadbirlar va faoliyat turlari
const ACTIVITIES = {
  patriotic_events: {
    label: 'Vatanparvarlik tadbirlari',
    icon: '🇺🇿',
    ideas: [
      'Mustaqillik kuniga bag\'ishlangan tadbir tashkil qilish',
      'Vatan himoyachilari kuni munosabati bilan uchrashuv',
      'Milliy qahramonlar xotirasiga bag\'ishlangan kecha',
      'Davlat ramzlari (bayroq, gerb, madhiya) haqida ma\'rifiy dars',
      'Vatan haqida she\'rlar kechasi',
      'Tarixiy shaxslar haqida slayd-taqdimotlar tanlovi',
    ],
  },
  healthy_lifestyle: {
    label: 'Sog\'lom turmush tarzi',
    icon: '💪',
    ideas: [
      'Ertalabki badantarbiya mashg\'ulotlari',
      'Sog\'lom ovqatlanish bo\'yicha master-klass',
      'Sport musobaqalari (futbol, voleybol, stol tennisi)',
      'Velosiped sayohati',
      'Yoga va meditatsiya mashg\'ulotlari',
      'Sog\'lom turmush tarzi haftaligi',
    ],
  },
  national_values: {
    label: 'Milliy qadriyatlar',
    icon: '🎭',
    ideas: [
      'Milliy liboslar ko\'rgazmasi',
      'Mahalla bayramlarida milliy o\'yinlar tashkil qilish',
      'Milliy hunarmandchilik ko\'rgazmasi',
      'Oilaviy qadriyatlar mavzusida davra suhbati',
      'Millatlararo do\'stlik kechasi',
      'An\'anaviy milliy taomlar festivali',
    ],
  },
};

// Motivatsion iqtiboslar
const QUOTES = [
  'Vatanni sevmoq — iymondandir.',
  'Yurt tinchligi — eng katta boylik.',
  'Sog\'lom tan — sog\'lom ruh, sog\'lom ruh — buyuk maqsadlar garovi.',
  'Vatanparvar bo\'lish — har bir fuqaroning burchidir.',
  'Kuchli va sog\'lom avlod — kelajak poydevori.',
  'Milliy qadriyatlarimiz — bebaho merosimiz.',
];

/**
 * AI tavsiyalar — Jasorat yo'nalishi bo'yicha faoliyat takliflari
 * @param {string} category - Faoliyat turi
 * @returns {Object} Tavsiya
 */
export function getActivityIdeas(category = null) {
  if (category && ACTIVITIES[category]) {
    const activities = ACTIVITIES[category];
    const shuffled = [...activities.ideas].sort(() => Math.random() - 0.5);
    return {
      category: activities.label,
      icon: activities.icon,
      ideas: shuffled.slice(0, 3),
    };
  }

  // Barcha kategoriyalardan aralash tavsiyalar
  const allIdeas = [];
  for (const [key, val] of Object.entries(ACTIVITIES)) {
    const shuffled = [...val.ideas].sort(() => Math.random() - 0.5);
    allIdeas.push({
      category: val.label,
      icon: val.icon,
      ideas: shuffled.slice(0, 2),
    });
  }
  return allIdeas;
}

/**
 * Tasodifiy motivatsion iqtibos olish
 * @returns {string}
 */
export function getRandomQuote() {
  return QUOTES[Math.floor(Math.random() * QUOTES.length)];
}

/**
 * Tadbir rejasini yaratish
 * @param {string} activityType - Faoliyat turi
 * @param {number} duration - Kun davomiyligi
 * @returns {Object} Tadbir rejasi
 */
export function generateEventPlan(activityType = 'patriotic_events', duration = 1) {
  const activity = ACTIVITIES[activityType];
  if (!activity) return null;

  const selectedIdeas = [...activity.ideas].sort(() => Math.random() - 0.5).slice(0, duration * 2);

  return {
    title: `${activity.icon} ${activity.label} — Tadbir rejasi`,
    duration: `${duration} kun`,
    activities: selectedIdeas.map((idea, i) => ({
      day: Math.floor(i / 2) + 1,
      order: (i % 2) + 1,
      title: idea,
    })),
    quote: getRandomQuote(),
    tips: [
      'Ishtirokchilarni faol jalb qiling',
      'Tadbirni mahalla bolalari bilan birgalikda o\'tkazing',
      'Foto va video hujjatlashtirishni unutmang',
      'Natijalarni ijtimoiy tarmoqlarda ulashing',
    ],
  };
}

/**
 * AI tahlil — matnni tahlil qilish va Jasorat yo'nalishiga mosligini aniqlash
 * @param {string} text - Tahlil qilinadigan matn
 * @returns {Object} Tahlil natijasi
 */
export function analyzeText(text) {
  if (!text || text.trim().length < 3) {
    return {
      score: 0,
      category: null,
      keywords: [],
      suggestion: 'Matn kiritilmagan yoki juda qisqa.',
    };
  }

  const keywords = {
    vatan: /vatan|vatanga|vatandosh|vatanparvar/i,
    milliy: /milliy|millat|millatim/i,
    soglik: /sog'lom|salomatlik|sport|badantarbiya/i,
    qadriyat: /qadriyat|odob|axloq|hurmat/i,
    bayram: /bayram|tadbir|kecha|tantana/i,
    jasorat: /jasorat|mardlik|botirlik|qahramon/i,
  };

  const found = {};
  let totalScore = 0;
  for (const [key, regex] of Object.entries(keywords)) {
    if (regex.test(text)) {
      found[key] = true;
      totalScore += 20;
    }
  }

  const matchedCategories = [];
  if (found.vatan || found.jasorat) matchedCategories.push('patriotic_events');
  if (found.soglik) matchedCategories.push('healthy_lifestyle');
  if (found.milliy || found.qadriyat) matchedCategories.push('national_values');

  return {
    score: Math.min(totalScore, 100),
    categories: matchedCategories.map(c => ACTIVITIES[c]?.label).filter(Boolean),
    keywords: Object.keys(found),
    suggestion: totalScore >= 50
      ? 'Matn Jasorat yo\'nalishiga mos keladi! ✅'
      : 'Matnda Jasorat yo\'nalishiga oid ko\'proq mavzularni qo\'shish tavsiya etiladi.',
  };
}

/**
 * Yo'nalish bo'yicha to'liq AI hisobot
 * @returns {Object}
 */
export function getFullReport() {
  return {
    direction: DIRECTION_INFO,
    quote: getRandomQuote(),
    activityIdeas: getActivityIdeas(),
    stats: {
      totalActivityTypes: Object.keys(ACTIVITIES).length,
      totalActivityIdeas: Object.values(ACTIVITIES).reduce((sum, a) => sum + a.ideas.length, 0),
    },
  };
}