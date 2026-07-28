/**
 * Yashil Makon AI — "Yashil makon" yo'nalishi uchun kengaytirilgan AI yordamchi
 * Ekologik madaniyat, mahallalarni obodonlashtirish,
 * ko'kalamzorlashtirish, atrof-muhit ifloslanishini oldini olish
 * 
 * Bu modul ecoActions.js ni to'ldiradi va kengaytiradi
 */

export const DIRECTION_INFO = {
  id: 'yashil-makon',
  name: 'Yashil makon',
  title: '"Yashil makon" yo\'nalish sardori',
  icon: '🌿',
  color: '#16a34a',
  bgGradient: 'linear-gradient(135deg, #f0fdf4, #dcfce7)',
  description: 'Bolalar o\'rtasida ekologik madaniyatni targ\'ib qilish, mahallalarni obodonlashtirish va ko\'kalamzorlashtirish ishlarini tashkil qilishda ko\'maklashish, ekologiya va atrof-muhit ifloslanishini oldini olish.',
  responsibilities: [
    'Ekologik madaniyatni targ\'ib qilish',
    'Mahallalarni obodonlashtirish',
    'Ko\'kalamzorlashtirish ishlari',
    'Atrof-muhit ifloslanishini oldini olish',
    'Ekologik tashabbuslar ishlab chiqish',
  ],
};

// Ekologik tadbirlar
const ECO_ACTIVITIES = {
  tree_planting: {
    label: 'Daraxt ekish',
    icon: '🌳',
    ideas: [
      'Mahalla hududida 10 tadan ko\'chat ekish',
      'Maktab hovlisida mevali daraxtlar ekish',
      'Ko\'cha bo\'ylab manzarali daraxtlar ekish',
      'Bog\' va parklarda ko\'chat ekish aksiyasi',
    ],
  },
  cleaning: {
    label: 'Hudud tozalash',
    icon: '🧹',
    ideas: [
      'Mahalla ko\'chalarini tozalash',
      'Soy bo\'ylarini axlatdan tozalash',
      'Hovli va bog\'larni saralash',
      'Plastik chiqindilarni yig\'ish aksiyasi',
    ],
  },
  gardening: {
    label: 'Gul va o\'simlik parvarishi',
    icon: '🌸',
    ideas: [
      'Gulzorlar tashkil qilish',
      'Tuvakdagi o\'simliklarni parvarish qilish',
      'Mahalla gulchilar tanlovi',
      'Vertikal bog\'lar yaratish',
    ],
  },
  education: {
    label: 'Ekologik ta\'lim',
    icon: '📗',
    ideas: [
      'Ekologiya mavzusida ochiq dars',
      'Chiqindilarni qayta ishlash bo\'yicha seminar',
      'Suv tejash bo\'yicha master-klass',
      'Ekologik plakatlar tanlovi',
    ],
  },
};

const QUOTES = [
  'Yashil makon — sog\'lom avlod!',
  'Tabiatni asrang — kelajakni asrang.',
  'Bir daraxt eksangiz, umr bo\'yi barakat!',
  'Toza tabiat — toza vatan.',
  'Ekologiya — hayotimiz ko\'zgusi.',
];

/**
 * Ekologik tadbirlar
 */
export function getEcoActivities(category = null) {
  if (category && ECO_ACTIVITIES[category]) {
    const activities = ECO_ACTIVITIES[category];
    const shuffled = [...activities.ideas].sort(() => Math.random() - 0.5);
    return {
      label: activities.label,
      icon: activities.icon,
      ideas: shuffled.slice(0, 3),
    };
  }

  const result = [];
  for (const [, val] of Object.entries(ECO_ACTIVITIES)) {
    const shuffled = [...val.ideas].sort(() => Math.random() - 0.5);
    result.push({
      label: val.label,
      icon: val.icon,
      ideas: shuffled.slice(0, 2),
    });
  }
  return result;
}

/**
 * Chiqindilarni qayta ishlash bo'yicha maslahatlar
 */
export function getRecyclingTips() {
  return [
    {
      material: 'Plastik',
      icon: '🧴',
      tips: [
        'Plastik butilkalarni alohida yig\'ing',
        'Plastik qoplarni qayta ishlating',
        'Bir marta ishlatiladigan plastikdan voz keching',
      ],
    },
    {
      material: 'Qog\'oz',
      icon: '📄',
      tips: [
        'Ishlatilgan qog\'ozlarni qayta yig\'ing',
        'Eski darsliklarni kutubxonaga topshiring',
        'Qog\'oz idishlarni kompost qiling',
      ],
    },
    {
      material: 'Shisha',
      icon: '🍾',
      tips: [
        'Shisha idishlarni alohida yig\'ing',
        'Shisha butilkalarni qayta ishlatish punktlariga topshiring',
        'Shisha siniklarini ehtiyot bilan yig\'ing',
      ],
    },
  ];
}

/**
 * Obodonlashtirish rejasi
 */
export function generateBeautificationPlan() {
  return {
    title: '🏘️ Mahallani obodonlashtirish rejasi',
    steps: [
      'Hududni ko\'zdan kechirish va reja tuzish',
      'Daraxt va butalarni kesish/tartibga solish',
      'Gulzorlar tashkil qilish',
      'Axlat va chiqindilarni tozalash',
      'Yoritish va skameykalarni ta\'mirlash',
      'Devorlarni yangilash va bezash',
    ],
    season: 'Bahor yoki kuz fasli tavsiya etiladi',
  };
}

export function getRandomQuote() {
  return QUOTES[Math.floor(Math.random() * QUOTES.length)];
}

export function getFullReport() {
  return {
    direction: DIRECTION_INFO,
    quote: getRandomQuote(),
    stats: {
      totalActivityTypes: Object.keys(ECO_ACTIVITIES).length,
      totalActivityIdeas: Object.values(ECO_ACTIVITIES).reduce((s, a) => s + a.ideas.length, 0),
    },
  };
}