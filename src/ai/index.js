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