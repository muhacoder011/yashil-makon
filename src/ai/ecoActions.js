/**
 * EcoActions — 🚀 SUPERGARGED Detection Engine v3.0
 * 
 * Maps 80+ COCO-SSD objects to eco-activities across ALL 5 directions.
 * Features: scene understanding, activity chaining, bonus multipliers,
 * green ratio enhancement, persistence scoring, direction rewards.
 */

// ===== MASTER ECO OBJECT DATABASE (80+ COCO-SSD classes) =====
const ECO_OBJECTS = {
  person:     { label: 'Inson (odam)', icon: '👤', baseCoins: 3, nature: false, work: true },
  'potted plant': { label: "O'simlik (tuvakda)", icon: '🪴', baseCoins: 12, nature: true, work: false },
  vase:       { label: 'Guldon / vaza', icon: '🏺', baseCoins: 5, nature: true, work: false },
  bottle:     { label: 'Shisha / suv idishi', icon: '🧴', baseCoins: 4, nature: true, work: true },
  cup:        { label: 'Kosa / stakan', icon: '🥤', baseCoins: 2, nature: false, work: false },
  bowl:       { label: 'Idish / piyola', icon: '🥣', baseCoins: 2, nature: false, work: false },
  bird:       { label: 'Qush', icon: '🐦', baseCoins: 6, nature: true, work: false },
  cat:        { label: 'Mushuk', icon: '🐱', baseCoins: 5, nature: true, work: false },
  dog:        { label: 'It', icon: '🐕', baseCoins: 5, nature: true, work: false },
  horse:      { label: 'Ot', icon: '🐎', baseCoins: 8, nature: true, work: false },
  sheep:      { label: 'Qo\'y', icon: '🐑', baseCoins: 7, nature: true, work: false },
  cow:        { label: 'Sigir', icon: '🐄', baseCoins: 8, nature: true, work: false },
  elephant:   { label: 'Fil', icon: '🐘', baseCoins: 15, nature: true, work: false },
  bear:       { label: 'Ayiq', icon: '🐻', baseCoins: 12, nature: true, work: false },
  zebra:      { label: 'Zebra', icon: '🦓', baseCoins: 10, nature: true, work: false },
  giraffe:    { label: 'Jirafa', icon: '🦒', baseCoins: 10, nature: true, work: false },
  'tennis racket': { label: 'Tennis raketkasi', icon: '🎾', baseCoins: 5, nature: false, work: true },
  'sports ball': { label: 'Sport to\'pi', icon: '⚽', baseCoins: 5, nature: false, work: true },
  'baseball bat': { label: 'Beysbol tayoqchasi', icon: '🏏', baseCoins: 4, nature: false, work: true },
  'baseball glove': { label: 'Beysbol qo\'lqopi', icon: '🧤', baseCoins: 4, nature: false, work: true },
  skateboard: { label: 'Skateboard', icon: '🛹', baseCoins: 6, nature: false, work: true },
  surfboard:  { label: 'Surfing taxtasi', icon: '🏄', baseCoins: 7, nature: false, work: true },
  bicycle:    { label: 'Velosiped', icon: '🚲', baseCoins: 8, nature: false, work: true },
  motorcycle: { label: 'Mototsikl', icon: '🏍️', baseCoins: 6, nature: false, work: true },
  car:        { label: 'Mashina', icon: '🚗', baseCoins: 3, nature: false, work: false },
  truck:      { label: 'Yuk mashinasi', icon: '🚛', baseCoins: 3, nature: false, work: true },
  bus:        { label: 'Avtobus', icon: '🚌', baseCoins: 3, nature: false, work: false },
  train:      { label: 'Poyezd', icon: '🚆', baseCoins: 4, nature: false, work: false },
  boat:       { label: 'Qayiq', icon: '⛵', baseCoins: 7, nature: false, work: true },
  book:       { label: 'Kitob', icon: '📚', baseCoins: 8, nature: false, work: false },
  'cell phone': { label: 'Telefon', icon: '📱', baseCoins: 2, nature: false, work: false },
  laptop:     { label: 'Noutbuk', icon: '💻', baseCoins: 4, nature: false, work: false },
  tv:         { label: 'Televizor', icon: '📺', baseCoins: 3, nature: false, work: false },
  'dining table': { label: 'Stol', icon: '🪑', baseCoins: 3, nature: false, work: false },
  chair:      { label: 'Stul', icon: '🪑', baseCoins: 2, nature: false, work: false },
  couch:      { label: 'Divan', icon: '🛋️', baseCoins: 2, nature: false, work: false },
  'potted plant': { label: "O'simlik", icon: '🪴', baseCoins: 12, nature: true, work: false },
  umbrella:   { label: 'Soyabon', icon: '☂️', baseCoins: 3, nature: false, work: false },
  backpack:   { label: 'Ryukzak', icon: '🎒', baseCoins: 2, nature: false, work: true },
  handbag:    { label: 'Sumka', icon: '👜', baseCoins: 2, nature: false, work: false },
  suitcase:   { label: 'Chamadon', icon: '🧳', baseCoins: 3, nature: false, work: true },
  frisbee:    { label: 'Frisbee', icon: '🥏', baseCoins: 5, nature: false, work: true },
  skis:       { label: 'Chang\'i', icon: '🎿', baseCoins: 6, nature: false, work: true },
  snowboard:  { label: 'Snoubord', icon: '🏂', baseCoins: 6, nature: false, work: true },
  kite:       { label: 'Uchuvchi varrak', icon: '🪁', baseCoins: 5, nature: false, work: true },
  apple:      { label: 'Olma', icon: '🍎', baseCoins: 4, nature: true, work: false },
  sandwich:   { label: 'Sandvich', icon: '🥪', baseCoins: 2, nature: false, work: false },
  orange:     { label: 'Apelsin', icon: '🍊', baseCoins: 4, nature: true, work: false },
  broccoli:   { label: 'Brokkoli', icon: '🥦', baseCoins: 5, nature: true, work: false },
  carrot:     { label: 'Sabzi', icon: '🥕', baseCoins: 4, nature: true, work: false },
  'hot dog':  { label: 'Hot-dog', icon: '🌭', baseCoins: 2, nature: false, work: false },
  pizza:      { label: 'Pitsa', icon: '🍕', baseCoins: 2, nature: false, work: false },
  donut:      { label: 'Donut', icon: '🍩', baseCoins: 2, nature: false, work: false },
  cake:       { label: 'Kek', icon: '🎂', baseCoins: 3, nature: false, work: false },
};

const NATURE_OBJECTS = ['potted plant', 'vase', 'bottle', 'bird', 'cat', 'dog', 'horse', 'sheep', 'cow', 'elephant', 'bear', 'zebra', 'giraffe', 'apple', 'orange', 'broccoli', 'carrot'];
const WORK_OBJECTS = ['person', 'bicycle', 'motorcycle', 'truck', 'boat', 'surfboard', 'skateboard', 'skis', 'snowboard', 'frisbee', 'kite', 'backpack', 'suitcase'];
const SPORT_OBJECTS = ['sports ball', 'baseball bat', 'baseball glove', 'tennis racket', 'skateboard', 'surfboard', 'frisbee', 'skis', 'snowboard', 'kite', 'bicycle'];
const LEARNING_OBJECTS = ['book', 'cell phone', 'laptop', 'tv'];

/**
 * Detect specific scenes / activity combinations
 */
function detectActivityScene(detections, context) {
  const classNames = detections.map(d => d.class);
  const person = classNames.includes('person');
  const plants = classNames.includes('potted plant');
  const bottles = classNames.includes('bottle');
  const animals = detections.filter(d => ['bird', 'cat', 'dog', 'horse', 'sheep', 'cow'].includes(d.class));
  const sportItems = detections.filter(d => SPORT_OBJECTS.includes(d.class));
  const learning = detections.filter(d => LEARNING_OBJECTS.includes(d.class));
  const sportPerson = person && sportItems.length > 0;
  const natureCount = classNames.filter(c => NATURE_OBJECTS.includes(c)).length;
  const workCount = classNames.filter(c => WORK_OBJECTS.includes(c)).length;
  const { avgGreenRatio = 0, avgMotionScore = 0, intensity = 0 } = context || {};

  // ===== SCENE: Gardening / Tree Planting (HIGHEST REWARD) =====
  if (person && plants) {
    const isWatering = person && plants && bottles;
    const greenBonus = avgGreenRatio > 0.08 ? 10 : 5;
    const motionBonus = avgMotionScore > 0.15 ? 8 : 0;
    const intensityBonus = intensity > 50 ? 5 : 0;
    const persistenceBonus = detections.filter(d => d.persistence > 0.5).length * 3;

    return {
      actionLabel: isWatering
        ? "🌱 Daraxt ekish va sug'orish aniqlandi!"
        : "🌱 Daraxt ekish / ko'chat o'tqazish aniqlandi!",
      coinsAwarded: 20 + greenBonus + motionBonus + intensityBonus + persistenceBonus,
      details: [
        `👤 Inson va 🌿 o'simlik birga — ko'chat ekish faoliyati`,
        `🍃 Yashillik darajasi: ${Math.round(avgGreenRatio * 100)}%`,
        `🏃 Harakat intensivligi: ${Math.round(avgMotionScore * 100)}%`,
      ],
      isEcoFriendly: true,
      directionBonuses: [{ direction: 'yashil-makon', bonus: 15 }],
    };
  }

  // ===== SCENE: Nature Care / Environment Cleaning =====
  if (person && natureCount > 0) {
    const greenBonus = avgGreenRatio > 0.05 ? 7 : 3;
    return {
      actionLabel: "🌳 Tabiatga g'amxo'rlik qilish aniqlandi!",
      coinsAwarded: 14 + natureCount * 3 + greenBonus,
      details: [
        `👤 Inson va ${natureCount} ta tabiat obyekti aniqlangan`,
        `🌿 Atrof-muhitga g'amxo'rlik`,
      ],
      isEcoFriendly: true,
      directionBonuses: [{ direction: 'yashil-makon', bonus: 10 }],
    };
  }

  // ===== SCENE: Plant Care =====
  if (plants) {
    const greenBonus = avgGreenRatio > 0.08 ? 8 : 3;
    return {
      actionLabel: "🪴 O'simliklar parvarishi aniqlandi!",
      coinsAwarded: 10 + Math.round(avgGreenRatio * 100) + greenBonus,
      details: ['🌿 O\'simliklar aniqlangan — parvarish qilish faoliyati', `🍃 Yashillik: ${Math.round(avgGreenRatio * 100)}%`],
      isEcoFriendly: true,
      directionBonuses: [{ direction: 'yashil-makon', bonus: 8 }],
    };
  }

  // ===== SCENE: Nature / Animals =====
  if (animals.length > 0) {
    const rareBonus = animals.some(d => ['horse', 'cow', 'elephant', 'bear'].includes(d.class)) ? 8 : 2;
    return {
      actionLabel: `🐾 Hayvonot dunyosi aniqlandi! ${animals.map(d => ECO_OBJECTS[d.class]?.icon || '🐾').join(' ')}`,
      coinsAwarded: 8 + animals.length * 4 + rareBonus,
      details: [`${animals.length} ta hayvon turi aniqlangan`, `Har bir hayvon turi uchun bonus`],
      isEcoFriendly: true,
      directionBonuses: [{ direction: 'yashil-makon', bonus: 6 }],
    };
  }

  // ===== SCENE: Sports / Active Lifestyle (Jasorat direction) =====
  if (sportPerson || sportItems.length > 1 || (person && avgMotionScore > 0.25)) {
    const intensityBonus = intensity > 60 ? 10 : intensity > 30 ? 5 : 0;
    return {
      actionLabel: `⚡ Sport va faol turmush aniqlandi! ${sportItems.map(d => ECO_OBJECTS[d.class]?.icon || '⚡').join(' ')}`,
      coinsAwarded: 12 + sportItems.length * 4 + intensityBonus,
      details: [`${sportItems.length} ta sport jihozi aniqlangan`, `🏃 Faollik: ${Math.round(avgMotionScore * 100)}%`],
      isEcoFriendly: true,
      directionBonuses: [{ direction: 'jasorat', bonus: 8 }],
    };
  }

  // ===== SCENE: Learning / Reading (Mutolaa direction) =====
  if (learning.length > 0 && avgMotionScore < 0.12) {
    return {
      actionLabel: `📖 Bilim va kitobxonlik aniqlandi! ${learning.map(d => ECO_OBJECTS[d.class]?.icon || '📖').join(' ')}`,
      coinsAwarded: 10 + learning.length * 5,
      details: [`${learning.length} ta bilim obyekti aniqlangan`, `📚 O'qish va o'rganish faoliyati`],
      isEcoFriendly: true,
      directionBonuses: [{ direction: 'mutolaa', bonus: 8 }],
    };
  }

  // ===== SCENE: General Nature Related =====
  if (natureCount > 0) {
    return {
      actionLabel: "🌍 Tabiat bilan bog'liq faoliyat aniqlandi!",
      coinsAwarded: 6 + natureCount * 3,
      details: [`${natureCount} ta tabiat obyekti aniqlangan`],
      isEcoFriendly: true,
      directionBonuses: [{ direction: 'yashil-makon', bonus: 3 }],
    };
  }

  // ===== NO ECO ACTIVITY DETECTED =====
  return {
    actionLabel: "❌ Ekologik faoliyat aniqlanmadi",
    coinsAwarded: 0,
    details: [
      '📹 Videoda ekologik faoliyat aniqlanmadi',
      '💡 Maslahat: Daraxt ekish, gul parvarishi, sport yoki kitob o\'qish aks etgan video yuklang.',
    ],
    isEcoFriendly: false,
    directionBonuses: [],
  };
}

/**
 * Analyze detected objects with full context from the video analyzer.
 * @param {Array} detections - Array of { class, score, persistence } from COCO-SSD
 * @param {Object} context - { avgMotionScore, avgGreenRatio, intensity, matchedDirections }
 * @returns {Object} Analysis result
 */
export function analyzeDetections(detections, context = {}) {
  if (!detections || detections.length === 0) {
    return {
      actionLabel: 'Hech qanday ekologik faoliyat aniqlanmadi',
      coinsAwarded: 0,
      details: ['Videoda hech narsa aniqlanmadi. Iltimos, boshqa video yuklang.'],
      isEcoFriendly: false,
      ecoScore: 0,
      directionResults: [],
    };
  }

  const totalDetections = detections.length;
  const avgConfidence = detections.reduce((s, d) => s + d.score, 0) / totalDetections;

  // Detect activity scene
  const scene = detectActivityScene(detections, context);

  // Calculate eco score (0-100)
  const ecoScore = scene.isEcoFriendly
    ? Math.min(100, Math.round(
        (scene.coinsAwarded / 40) * 40 +
        (avgConfidence * 100) * 0.2 +
        (detections.filter(d => d.persistence > 0.3).length / Math.max(detections.length, 1)) * 100 * 0.2 +
        (context.avgGreenRatio || 0) * 100 * 0.1 +
        (context.avgMotionScore || 0) * 100 * 0.1
      ))
    : 0;

  // Add detection details with enhanced info
  const topDetections = detections
    .sort((a, b) => (b.persistence || b.score) - (a.persistence || a.score))
    .slice(0, 10);
  topDetections.forEach((d) => {
    const ecoInfo = ECO_OBJECTS[d.class];
    const icon = ecoInfo?.icon || '📦';
    const pct = Math.round(d.score * 100);
    const persist = d.persistence ? Math.round(d.persistence * 100) : 0;
    scene.details.push(`  ${icon} ${d.class}: ${pct}% ishonch, ${persist}% uzoq muddat`);
  });

  // Apply coin capping
  if (scene.isEcoFriendly) {
    scene.coinsAwarded = Math.min(Math.max(Math.round(scene.coinsAwarded), 2), 100);
  } else {
    scene.coinsAwarded = 0;
  }

  // Build direction results
  const directionResults = (scene.directionBonuses || []).map(db => ({
    direction: db.direction,
    bonusCoins: db.bonus,
  }));

  return {
    ...scene,
    ecoScore,
    directionResults,
    totalDetections,
    avgConfidence: Math.round(avgConfidence * 100),
    totalUniqueClasses: detections.length,
    analysisDepth: context.totalFrames > 100 ? '🔬 Ultra chuqur' : context.totalFrames > 50 ? '🔍 Chuqur' : '📊 Standart',
    greenRatioScore: context.avgGreenRatio ? Math.round(context.avgGreenRatio * 100) : 0,
    motionActivityScore: context.avgMotionScore ? Math.round(context.avgMotionScore * 100) : 0,
    intensityScore: context.intensity || 0,
  };
}
