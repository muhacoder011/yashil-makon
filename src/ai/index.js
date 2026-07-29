/**
 * Yo'nalishlar AI — Barcha 5 yo'nalish uchun markazlashtirilgan AI modul
 * Bu modul barcha yo'nalishlarni birlashtiradi va ular bilan ishlashni osonlashtiradi
 */

import * as jasorat from './jasoratAI';
import * as ibrat from './ibratAI';
import * as ustoz from './ustozAI';
import * as mutolaa from './mutolaaAI';
import * as yashilMakon from './yashilMakonAI';

// Barcha yo'nalishlar
export const ALL_DIRECTIONS = [
  jasorat.DIRECTION_INFO,
  ibrat.DIRECTION_INFO,
  ustoz.DIRECTION_INFO,
  mutolaa.DIRECTION_INFO,
  yashilMakon.DIRECTION_INFO,
];

// Yo'nalish modullari
export const DIRECTION_MODULES = {
  jasorat,
  ibrat,
  ustoz,
  mutolaa,
  'yashil-makon': yashilMakon,
};

/**
 * ID bo'yicha yo'nalish ma'lumotini olish
 * @param {string} id - Yo'nalish ID si
 * @returns {Object|null}
 */
export function getDirectionById(id) {
  return ALL_DIRECTIONS.find(d => d.id === id) || null;
}

/**
 * Yo'nalish modulini olish
 * @param {string} id
 * @returns {Object|null}
 */
export function getDirectionModule(id) {
  return DIRECTION_MODULES[id] || null;
}

/**
 * Tasodifiy yo'nalish bo'yicha faoliyat tavsiyasi
 * @returns {Object}
 */
export function getRandomActivitySuggestion() {
  const dirIds = Object.keys(DIRECTION_MODULES);
  const randomId = dirIds[Math.floor(Math.random() * dirIds.length)];
  const module = DIRECTION_MODULES[randomId];
  const direction = getDirectionById(randomId);

  // Har bir modulda getActivityIdeas yoki shunga o'xshash funksiya bor
  let activityIdeas = null;
  if (module.getActivityIdeas) {
    activityIdeas = module.getActivityIdeas();
  } else if (module.getEcoActivities) {
    activityIdeas = module.getEcoActivities();
  }

  return {
    direction,
    quote: module.getRandomQuote?.() || '',
    activities: activityIdeas,
  };
}

// Har bir yo'nalish uchun batafsil qo'llanma (step-by-step instructions)
export const DIRECTION_GUIDES = {
  jasorat: {
    general: [
      'Mahalla yoshlarini birlashtiruvchi vatanparvarlik tadbirlarini rejalashtiring',
      'Sog\'lom turmush tarzini targ\'ib qiluvchi sport musobaqalarini tashkil qiling',
      'Milliy qadriyatlarimizni aks ettiruvchi madaniy tadbirlar o\'tkazing',
      'Tadbir davomida foto va video hujjatlashtirishni unutmang',
      'Natijalarni platformaga yuklab, tangalar yig\'ing',
    ],
    steps: [
      '1-qadam: Tadbir mavzusini aniqlang (vatanparvarlik, sport yoki milliy qadriyatlar)',
      '2-qadam: Mahalla yoshlar etakchisi bilan hamkorlik qiling',
      '3-qadam: Tadbir kunini belgilang va ishtirokchilarni xabardor qiling',
      '4-qadam: Kerakli jihozlar (bayroq, sport anjomlari, milliy liboslar) tayyorlang',
      '5-qadam: Tadbirni o\'tkazing va videoga oling',
      '6-qadam: Videoni platformaga yuklab, AI tahlilidan o\'tkazing',
    ],
  },
  ibrat: {
    general: [
      'Xorijiy tillarni o\'rganishni kundalik odatga aylantiring',
      'Ibrat academy ilovasidan muntazam foydalaning',
      'Til o\'rganish bo\'yicha podkastlar tayyorlang',
      'Mahallada til o\'rganish to\'garaklari tashkil qiling',
      'El-yurt umidi stipendiantlari bilan uchrashuvlar o\'tkazing',
    ],
    steps: [
      '1-qadam: O\'rganmoqchi bo\'lgan tilingizni tanlang (ingliz, rus, arab, koreys)',
      '2-qadam: Kundalik 10 ta yangi so\'z yod olishni boshlang',
      '3-qadam: Ibrat academy ilovasini yuklab oling va ro\'yxatdan o\'ting',
      '4-qadam: Har kuni 15-20 daqiqa til o\'rganishga ajrating',
      '5-qadam: O\'rganganlaringizni amalda qo\'llang (subbat, yozish, o\'qish)',
      '6-qadam: Til o\'rganish jarayoningizni videoga olib, platformaga yuklang',
    ],
  },
  ustoz: {
    general: [
      'Zamonaviy kasblarni o\'rganishga qiziqish uyg\'oting',
      'Fan olimpiadalarida ishtirok etishga tayyorlaning',
      '"Ustoz Al" burchaklarini tashkil qiling',
      'Ijtimoiy himoyaga muhtoj bolalar bilan ishlang',
      'Videodarsliklar orqali bilim olishni yo\'lga qo\'ying',
    ],
    steps: [
      '1-qadam: Qiziqishingizga mos zamonaviy kasbni tanlang (dasturchi, dizayner, robototexnika)',
      '2-qadam: Tanlangan kasb bo\'yicha onlayn kurslarni toping',
      '3-qadam: Har kuni kamida 30 daqiqa o\'rganishga vaqt ajrating',
      '4-qadam: O\'rganganlaringizni amaliy loyihalarda qo\'llang',
      '5-qadam: Bilim va ko\'nikmalaringizni boshqalar bilan ulashing',
      '6-qadam: O\'quv jarayoningizni videoga olib, platformada baham ko\'ring',
    ],
  },
  'yashil-makon': {
    general: [
      'Mahalla hududida ko\'chat ekish aksiyalarini tashkil qiling',
      'Atrof-muhitni tozalash va obodonlashtirish ishlarida qatnashing',
      'Gul va o\'simliklarni parvarish qilishni o\'rganing',
      'Ekologik ta\'lim tadbirlarida ishtirok eting',
      'Chiqindilarni qayta ishlash bo\'yicha bilimlaringizni oshiring',
    ],
    steps: [
      '1-qadam: Ekologik faoliyat turini tanlang (daraxt ekish, tozalash, gul parvarishi)',
      '2-qadam: Kerakli jihozlarni tayyorlang (ko\'chat, belkurak, suv, qo\'lqop)',
      '3-qadam: Mahalla fuqarolar yig\'ini bilan kelishib oling',
      '4-qadam: Faoliyatni amalga oshiring va jarayonni videoga oling',
      '5-qadam: Video tahlil qilish uchun platformaga yuklang',
      '6-qadam: Ekologik faoliyatingizni ijtimoiy tarmoqlarda ulashing',
    ],
  },
  mutolaa: {
    general: [
      'Har kuni kamida 15 sahifa kitob o\'qishni odat qiling',
      'O\'qigan kitoblaringiz haqida qisqa izohlar yozib boring',
      'Mutolaa marafonida ishtirok eting',
      'Yozuvchi va shoirlar bilan uchrashuvlarga qatnashing',
      'Kitob yarmarkalari va ko\'rgazmalariga tashrif buyuring',
    ],
    steps: [
      '1-qadam: O\'qish uchun kitob tanlang (o\'zbek klassikasi, jahon adabiyoti yoki zamonaviy asarlar)',
      '2-qadam: Har kuni ma\'lum vaqt ajrating (ertalab 20 daqiqa yoki kechqurun)',
      '3-qadam: O\'qiganlaringizni muhim joylarini belgilab boring',
      '4-qadam: O\'qigan kitobingiz haqida qisqa video tayyorlang',
      '5-qadam: Videoni platformaga yuklab, boshqalarni ham kitob o\'qishga undang',
      '6-qadam: Do\'stlaringizni ham mutolaa marafoniga qo\'shiling',
    ],
  },
};

/**
 * Tasodifiy tavsiya uchun batafsil qo'llanma olish
 * @param {Object} suggestion - getRandomActivitySuggestion natijasi
 * @returns {Object} Batafsil qo'llanma
 */
export function getSuggestionGuide(suggestion) {
  if (!suggestion || !suggestion.direction) return null;

  const dirId = suggestion.direction.id;
  const guides = DIRECTION_GUIDES[dirId];
  if (!guides) return null;

  // Tavsiya etilgan faoliyatdan kelib chiqib qo'llanma yaratish
  const activities = Array.isArray(suggestion.activities)
    ? suggestion.activities
    : [suggestion.activities].filter(Boolean);

  const activitySteps = [];
  if (activities.length > 0) {
    activities.forEach((activity, idx) => {
      const ideas = activity.ideas || [];
      if (ideas.length > 0) {
        const randomIdea = ideas[Math.floor(Math.random() * ideas.length)];
        const ideaTitle = typeof randomIdea === 'string' ? randomIdea : (randomIdea.title || '');
        activitySteps.push({
          category: activity.category || activity.label || `Faoliyat ${idx + 1}`,
          icon: activity.icon || '💡',
          idea: ideaTitle,
          steps: [
            `${activity.icon || '📋'} ${ideaTitle}`,
            '📝 Kerakli jihozlar va materiallarni tayyorlang',
            '👥 Ishtirokchilarni xabardor qiling va jalb eting',
            '🎥 Faoliyatni amalga oshiring va videoga oling',
            '📤 Videoni platformaga yuklang va AI tahlilini oling',
            '🏆 Tangalar yig\'ing va reytingda ko\'tariling',
          ],
        });
      }
    });
  }

  return {
    direction: suggestion.direction,
    quote: suggestion.quote,
    activities: suggestion.activities,
    generalTips: guides.general,
    basicSteps: guides.steps,
    activitySteps,
    tips: [
      '✅ Har bir faoliyatni videoga olishni unutmang',
      '🎯 AI tahlili uchun sifatli video tayyorlang',
      '📅 Muntazam ravishda faoliyat ko\'rsating',
      '👥 Do\'stlaringizni ham platformaga taklif qiling',
      '🏆 Reytingda yuqori o\'rinlarni egallashga intiling',
    ],
  };
}

/**
 * Barcha yo'nalishlar bo'yicha umumiy hisobot
 * @returns {Object}
 */
export function getAllDirectionsReport() {
  return ALL_DIRECTIONS.map(d => {
    const mod = DIRECTION_MODULES[d.id];
    const report = mod.getFullReport?.() || {};
    return {
      ...d,
      ...report,
    };
  });
}

/**
 * Matnni barcha yo'nalishlar bo'yicha tahlil qilish
 * @param {string} text
 * @returns {Array}
 */
export function analyzeTextAcrossDirections(text) {
  const results = [];
  for (const [id, mod] of Object.entries(DIRECTION_MODULES)) {
    if (mod.analyzeText) {
      const result = mod.analyzeText(text);
      results.push({
        direction: getDirectionById(id),
        ...result,
      });
    }
  }
  return results.sort((a, b) => b.score - a.score);
}

/**
 * Har bir yo'nalish uchun noyob dizayn sozlamalari
 */
export const DIRECTION_DESIGNS = {
  jasorat: {
    decorativeIcon: '⚔️',
    iconBg: 'linear-gradient(135deg, #fef2f2, #fee2e2)',
    borderStyle: '3px solid',
    shadowStyle: '0 8px 32px rgba(220, 38, 38, 0.25)',
    tagStyle: 'solid',
    fontAccent: "'Trebuchet MS', sans-serif",
    description: 'Jasoratli va kuchli — harbiy-vatanparvarlik uslubi',
    uniqueElement: 'shield-pattern',
  },
  ibrat: {
    decorativeIcon: '🌐',
    iconBg: 'linear-gradient(135deg, #eff6ff, #dbeafe)',
    borderStyle: '2px dashed',
    shadowStyle: '0 8px 32px rgba(37, 99, 235, 0.15)',
    tagStyle: 'rounded',
    fontAccent: "'Segoe UI', sans-serif",
    description: 'Global va zamonaviy — ilm-fan uslubi',
    uniqueElement: 'dot-pattern',
  },
  ustoz: {
    decorativeIcon: '🎓',
    iconBg: 'linear-gradient(135deg, #f5f3ff, #ede9fe)',
    borderStyle: '2px solid',
    shadowStyle: '0 8px 32px rgba(124, 58, 237, 0.2)',
    tagStyle: 'gradient',
    fontAccent: "'Georgia', serif",
    description: 'Akademik va nafis — mentorlik uslubi',
    uniqueElement: 'line-pattern',
  },
  'yashil-makon': {
    decorativeIcon: '🌱',
    iconBg: 'linear-gradient(135deg, #f0fdf4, #dcfce7)',
    borderStyle: '2px dotted',
    shadowStyle: '0 8px 32px rgba(22, 163, 74, 0.2)',
    tagStyle: 'pill',
    fontAccent: "'Trebuchet MS', sans-serif",
    description: 'Tabiiy va organik — ekologik uslub',
    uniqueElement: 'leaf-pattern',
  },
  mutolaa: {
    decorativeIcon: '📖',
    iconBg: 'linear-gradient(135deg, #fffbeb, #fef3c7)',
    borderStyle: '2px solid',
    shadowStyle: '0 8px 32px rgba(217, 119, 6, 0.2)',
    tagStyle: 'bookmark',
    fontAccent: "'Georgia', serif",
    description: 'Klassik va iliq — kitobxon uslubi',
    uniqueElement: 'book-pattern',
  },
};

/**
 * Yo'nalishning dizayn sozlamalarini olish
 * @param {string} id - Yo'nalish ID si
 * @returns {Object}
 */
export function getDirectionDesign(id) {
  return DIRECTION_DESIGNS[id] || DIRECTION_DESIGNS.jasorat;
}