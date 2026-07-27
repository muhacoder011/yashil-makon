/**
 * EcoActions — maps COCO-SSD detected objects to eco-friendly actions
 * and determines coin rewards based on what the AI sees in videos.
 */

// COCO-SSD class IDs relevant to eco-friendly activities
// Full list: https://github.com/nicolaspanel/coco-ssd#classes
const ECO_OBJECTS = {
  person: {
    label: 'Inson (odam)',
    icon: '👤',
    baseCoins: 2,
    // person alone = minimal, person + tree/potted plant = high
  },
  'potted plant': {
    label: "O'simlik (tuvakda)",
    icon: '🪴',
    baseCoins: 8,
  },
  'vase': {
    label: 'Guldon / vaza',
    icon: '🏺',
    baseCoins: 3,
  },
};

// Objects that positively indicate nature / eco work
// Only genuine nature-related COCO-SSD classes
const NATURE_OBJECTS = [
  'potted plant',  // O'simlik / ko'chat
  'vase',          // Guldon (gul bilan bo'lishi mumkin)
  'bottle',        // Shisha / suv idishi (sug'orish uchun)
];

// Tools / objects that indicate active work (but NOT necessarily eco-friendly alone)
const WORK_OBJECTS = [
  'person',        // Inson (faqat boshqa ekologik obyektlar bilan birga)
];

/**
 * Analyze detected objects and generate a human-readable analysis result.
 * @param {Array} detections - Array of { class, score } from COCO-SSD
 * @returns {Object} { actionLabel, coinsAwarded, details, isEcoFriendly }
 */
export function analyzeDetections(detections) {
  if (!detections || detections.length === 0) {
    return {
      actionLabel: 'Hech qanday ekologik faoliyat aniqlanmadi',
      coinsAwarded: 0,
      details: ['Videoda tabiatga oid hech narsa aniqlanmadi. Iltimos, ekologik faoliyat aks etgan video yuklang.'],
      isEcoFriendly: false,
    };
  }

  // Count unique relevant objects
  const uniqueClasses = [...new Set(detections.map((d) => d.class))];
  const totalDetections = detections.length;
  const avgConfidence = detections.reduce((s, d) => s + d.score, 0) / totalDetections;

  // Check for nature-related objects
  const natureObjects = detections.filter((d) => NATURE_OBJECTS.includes(d.class));
  const workObjects = detections.filter((d) => WORK_OBJECTS.includes(d.class));
  const personDetected = detections.some((d) => d.class === 'person');
  const plantDetected = detections.some((d) => d.class === 'potted plant');

  let actionLabel = '';
  let coinsAwarded = 5; // base participation
  let details = [];
  let isEcoFriendly = false;

  // Build analysis based on what's detected
  if (personDetected && plantDetected) {
    // Person + plant = tree planting / gardening
    actionLabel = "Daraxt ekish / ko'chat o'tqazish aniqlandi 🌱";
    coinsAwarded = Math.floor(18 + avgConfidence * 12 + natureObjects.length * 2);
    details.push('👤 Inson va 🌿 o\'simlik birga aniqlangan — ko\'chat ekish faoliyati');
    isEcoFriendly = true;
  } else if (personDetected && natureObjects.length >= 1) {
    actionLabel = "Tabiatga g'amxo'rlik qilish aniqlandi 🌳";
    coinsAwarded = Math.floor(14 + avgConfidence * 10 + natureObjects.length * 2);
    details.push(`👤 Inson va ${natureObjects.length} ta tabiat obyekti aniqlangan`);
    isEcoFriendly = true;
  } else if (plantDetected) {
    actionLabel = "O'simliklar parvarishi aniqlandi 🪴";
    coinsAwarded = Math.floor(8 + avgConfidence * 6 + natureObjects.length);
    details.push('🌿 O\'simliklar aniqlangan — parvarish qilish faoliyati');
    isEcoFriendly = true;
  } else if (natureObjects.length > 0) {
    actionLabel = "Tabiat bilan bog'liq faoliyat aniqlandi 🌍";
    coinsAwarded = Math.floor(6 + natureObjects.length * 3);
    details.push(`${natureObjects.length} ta tabiat obyekti aniqlangan`);
    isEcoFriendly = true;
  } else {
    actionLabel = "Tabiatga oid faoliyat aniqlanmadi ❌";
    coinsAwarded = 0;
    details.push('Kechirasiz, videoda ekologik faoliyat aniqlanmadi. 0 tanga berildi.');
    details.push('💡 Maslahat: Daraxt ekish, gul parvarishi yoki hudud tozalash aks etgan video yuklang.');
  }

  // Add detection details
  const topDetections = detections
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
  topDetections.forEach((d) => {
    const pct = Math.round(d.score * 100);
    details.push(`  • ${d.class}: ${pct}% ishonchlilik`);
  });

  // Cap and round (only eco-friendly gets coins, non-eco gets 0)
  if (isEcoFriendly) {
    coinsAwarded = Math.min(Math.max(coinsAwarded, 2), 50);
    coinsAwarded = Math.round(coinsAwarded);
  } else {
    coinsAwarded = 0;
  }

  return {
    actionLabel,
    coinsAwarded,
    details,
    isEcoFriendly,
    totalDetections,
    avgConfidence: Math.round(avgConfidence * 100),
  };
}
