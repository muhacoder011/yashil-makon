import { LeagueType, Student, Team, TeamCupMatch, SeasonHistoryEntry, LeagueNotification } from "../types";

export interface LeagueMeta {
  type: LeagueType;
  name: string;
  icon: string;
  color: string;
  gradient: string;
  borderGlow: string;
  textColor: string;
  badgeBg: string;
  description: string;
  promotionRules: string;
  relegationRules: string;
  minXpToEnter: number;
}

export const LEAGUES_CONFIG: Record<LeagueType, LeagueMeta> = {
  Bronze: {
    type: "Bronze",
    name: "Bronze League",
    icon: "🥉",
    color: "amber-700",
    gradient: "from-amber-700 via-amber-800 to-amber-900",
    borderGlow: "border-amber-600/40 shadow-amber-900/10",
    textColor: "text-amber-800",
    badgeBg: "bg-amber-100 text-amber-900 border-amber-300",
    description: "Yangi boshlovchilar ligasi. Top 20% o'quvchilar Silver ligaga ko'tariladi.",
    promotionRules: "Top 20% → Silver League",
    relegationRules: "Xavfsiz hudud (Tushish yo'q)",
    minXpToEnter: 0,
  },
  Silver: {
    type: "Silver",
    name: "Silver League",
    icon: "🥈",
    color: "slate-400",
    gradient: "from-slate-400 via-slate-500 to-slate-600",
    borderGlow: "border-slate-300 shadow-slate-400/20",
    textColor: "text-slate-700",
    badgeBg: "bg-slate-100 text-slate-800 border-slate-300",
    description: "Tajribali o'quvchilar ligasi. Top 25% Gold ligaga o'tadi.",
    promotionRules: "Top 25% → Gold League",
    relegationRules: "Bottom 15% → Bronze League",
    minXpToEnter: 200,
  },
  Gold: {
    type: "Gold",
    name: "Gold League",
    icon: "🥇",
    color: "amber-500",
    gradient: "from-amber-400 via-amber-500 to-yellow-600",
    borderGlow: "border-amber-400 shadow-amber-400/30",
    textColor: "text-amber-600",
    badgeBg: "bg-amber-50 text-amber-800 border-amber-300",
    description: "Iqtidorli va faol o'quvchilar ligasi. Top 20 o'quvchi Diamond ligaga ko'tariladi.",
    promotionRules: "Top 20 → Diamond League",
    relegationRules: "Bottom 20 → Silver League",
    minXpToEnter: 500,
  },
  Diamond: {
    type: "Diamond",
    name: "Diamond League",
    icon: "💎",
    color: "sky-500",
    gradient: "from-sky-400 via-blue-500 to-cyan-600",
    borderGlow: "border-sky-400 shadow-sky-400/30",
    textColor: "text-sky-600",
    badgeBg: "bg-sky-50 text-sky-800 border-sky-300",
    description: "Yuqori darajali bilimdonlar ligasi. Top 10 o'quvchi Elite ligaga chiqadi.",
    promotionRules: "Top 10 → Elite League",
    relegationRules: "Bottom 10 → Gold League",
    minXpToEnter: 1000,
  },
  Elite: {
    type: "Elite",
    name: "Elite League",
    icon: "👑",
    color: "indigo-600",
    gradient: "from-indigo-500 via-purple-600 to-indigo-800",
    borderGlow: "border-indigo-400 shadow-indigo-500/30",
    textColor: "text-indigo-600",
    badgeBg: "bg-indigo-50 text-indigo-900 border-indigo-300",
    description: "Saralangan elita o'quvchilar. Top 10 Master ligasiga yo'l oladi.",
    promotionRules: "Top 10 → Master League",
    relegationRules: "Bottom 10 → Diamond League",
    minXpToEnter: 2000,
  },
  Master: {
    type: "Master",
    name: "Master League",
    icon: "🔥",
    color: "rose-600",
    gradient: "from-rose-500 via-red-600 to-amber-600",
    borderGlow: "border-rose-500 shadow-rose-500/40",
    textColor: "text-rose-600",
    badgeBg: "bg-rose-50 text-rose-900 border-rose-300",
    description: "Oliy liga - Maktab chempionlari! Top 3 o'quvchi Champion Badge yutadi.",
    promotionRules: "Top 3 → 🏆 Champion Badge & Trophy",
    relegationRules: "Bottom 5 → Elite League",
    minXpToEnter: 3500,
  },
};

export interface BadgeMeta {
  id: string;
  title: string;
  icon: string;
  description: string;
  category: "Easy" | "Medium" | "Hard" | "Legendary" | "Special";
  color: string;
  badgeBg: string;
}

export const ALL_BADGES: BadgeMeta[] = [
  // 🟢 EASY BADGES
  { id: "Birinchi Qadam", title: "Birinchi Qadam", icon: "🌱", description: "Birinchi testni ishlash.", category: "Easy", color: "text-emerald-700", badgeBg: "bg-emerald-100 border-emerald-300 text-emerald-950" },
  { id: "Faol O'quvchi", title: "Faol O'quvchi", icon: "📖", description: "10 ta test ishlash.", category: "Easy", color: "text-emerald-700", badgeBg: "bg-emerald-100 border-emerald-300 text-emerald-950" },
  { id: "3 Kunlik Streak", title: "3 Kunlik Streak", icon: "🔥", description: "3 kun ketma-ket kirish.", category: "Easy", color: "text-emerald-700", badgeBg: "bg-emerald-100 border-emerald-300 text-emerald-950" },
  { id: "500 XP Club", title: "500 XP Club", icon: "⚡", description: "500 XP yig'ish.", category: "Easy", color: "text-emerald-700", badgeBg: "bg-emerald-100 border-emerald-300 text-emerald-950" },
  { id: "Haftalik Faol", title: "Haftalik Faol", icon: "📅", description: "5 kun faol bo'lish.", category: "Easy", color: "text-emerald-700", badgeBg: "bg-emerald-100 border-emerald-300 text-emerald-950" },
  { id: "10 To'g'ri Javob", title: "10 To'g'ri Javob", icon: "🎯", description: "Ketma-ket 10 ta to'g'ri javob.", category: "Easy", color: "text-emerald-700", badgeBg: "bg-emerald-100 border-emerald-300 text-emerald-950" },
  { id: "Bronze Climber", title: "Bronze Climber", icon: "🚀", description: "Silver League'ga chiqish.", category: "Easy", color: "text-emerald-700", badgeBg: "bg-emerald-100 border-emerald-300 text-emerald-950" },
  { id: "100 Savol", title: "100 Savol", icon: "📚", description: "100 ta savol ishlash.", category: "Easy", color: "text-emerald-700", badgeBg: "bg-emerald-100 border-emerald-300 text-emerald-950" },
  { id: "100% Test", title: "100% Test", icon: "💯", description: "Bir testni xatosiz tugatish.", category: "Easy", color: "text-emerald-700", badgeBg: "bg-emerald-100 border-emerald-300 text-emerald-950" },
  { id: "Jamoachi", title: "Jamoachi", icon: "🤝", description: "Biror jamoaga qo'shilish.", category: "Easy", color: "text-emerald-700", badgeBg: "bg-emerald-100 border-emerald-300 text-emerald-950" },

  // 🔵 MEDIUM BADGES
  { id: "Silver Champion", title: "Silver Champion", icon: "🥈", description: "Gold League'ga chiqish.", category: "Medium", color: "text-sky-700", badgeBg: "bg-sky-100 border-sky-300 text-sky-950" },
  { id: "Gold Champion", title: "Gold Champion", icon: "🥇", description: "Diamond League'ga chiqish.", category: "Medium", color: "text-sky-700", badgeBg: "bg-sky-100 border-sky-300 text-sky-950" },
  { id: "7 Kunlik Streak", title: "7 Kunlik Streak", icon: "🔥", description: "7 kun ketma-ket faol bo'lish.", category: "Medium", color: "text-sky-700", badgeBg: "bg-sky-100 border-sky-300 text-sky-950" },
  { id: "5000 XP Club", title: "5000 XP Club", icon: "⚡", description: "5000 XP yig'ish.", category: "Medium", color: "text-sky-700", badgeBg: "bg-sky-100 border-sky-300 text-sky-950" },
  { id: "500 Savol", title: "500 Savol", icon: "🎯", description: "500 ta savol ishlash.", category: "Medium", color: "text-sky-700", badgeBg: "bg-sky-100 border-sky-300 text-sky-950" },
  { id: "Top 10", title: "Top 10", icon: "🧠", description: "Haftalik Top 10 ga kirish.", category: "Medium", color: "text-sky-700", badgeBg: "bg-sky-100 border-sky-300 text-sky-950" },
  { id: "100 Test", title: "100 Test", icon: "📈", description: "100 ta testni yakunlash.", category: "Medium", color: "text-sky-700", badgeBg: "bg-sky-100 border-sky-300 text-sky-950" },
  { id: "1000 To'g'ri Javob", title: "1000 To'g'ri Javob", icon: "⭐", description: "1000 ta to'g'ri javob.", category: "Medium", color: "text-sky-700", badgeBg: "bg-sky-100 border-sky-300 text-sky-950" },
  { id: "Team Player", title: "Team Player", icon: "👨‍👩‍👧‍👦", description: "Jamoa bilan 3 hafta faol bo'lish.", category: "Medium", color: "text-sky-700", badgeBg: "bg-sky-100 border-sky-300 text-sky-950" },
  { id: "Cup Participant", title: "Cup Participant", icon: "🏆", description: "Kubok musobaqasida qatnashish.", category: "Medium", color: "text-sky-700", badgeBg: "bg-sky-100 border-sky-300 text-sky-950" },

  // 🟣 HARD BADGES
  { id: "Diamond Player", title: "Diamond Player", icon: "💎", description: "Elite League'ga chiqish.", category: "Hard", color: "text-purple-700", badgeBg: "bg-purple-100 border-purple-300 text-purple-950" },
  { id: "Elite Player", title: "Elite Player", icon: "👑", description: "Master League'ga chiqish.", category: "Hard", color: "text-purple-700", badgeBg: "bg-purple-100 border-purple-300 text-purple-950" },
  { id: "Hafta O'quvchisi", title: "Hafta O'quvchisi", icon: "🏆", description: "Weekly XP bo'yicha 1-o'rin.", category: "Hard", color: "text-purple-700", badgeBg: "bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 border-amber-500 text-amber-950 font-black shadow-md" },
  { id: "30 Kunlik Streak", title: "30 Kunlik Streak", icon: "⚔️", description: "30 kun ketma-ket faol bo'lish.", category: "Hard", color: "text-purple-700", badgeBg: "bg-purple-100 border-purple-300 text-purple-950" },
  { id: "Top 3", title: "Top 3", icon: "🚀", description: "Haftalik reytingda Top 3.", category: "Hard", color: "text-purple-700", badgeBg: "bg-purple-100 border-purple-300 text-purple-950" },
  { id: "XP Monster", title: "XP Monster", icon: "📈", description: "Bir haftada 3000 XP yig'ish.", category: "Hard", color: "text-purple-700", badgeBg: "bg-purple-100 border-purple-300 text-purple-950" },
  { id: "1000 Savol", title: "1000 Savol", icon: "🎯", description: "1000 ta savol ishlash.", category: "Hard", color: "text-purple-700", badgeBg: "bg-purple-100 border-purple-300 text-purple-950" },

  // 🟡 LEGENDARY BADGES
  { id: "Master Legend", title: "Master Legend", icon: "🔥", description: "Master League'da 4 hafta qolish.", category: "Legendary", color: "text-amber-800", badgeBg: "bg-amber-200 border-amber-400 text-amber-950 font-extrabold shadow-sm" },
  { id: "Season Champion", title: "Season Champion", icon: "👑", description: "Season yakunida 1-o'rin.", category: "Legendary", color: "text-amber-800", badgeBg: "bg-amber-200 border-amber-400 text-amber-950 font-extrabold shadow-sm" },
  { id: "Hall of Fame", title: "Hall of Fame", icon: "🌟", description: "100 000 XP yig'ish va 5 ta Season medalini qo'lga kiritish.", category: "Legendary", color: "text-amber-800", badgeBg: "bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-500 border-amber-600 text-slate-950 font-black shadow-lg" },

  // ⭐ SPECIAL / ADMIN BADGES
  { id: "Fan Olimpiadasi G'olibi", title: "Fan Olimpiadasi G'olibi", icon: "🥇", description: "Fan olimpiadasida 1, 2, 3-o'rin g'olibi.", category: "Special", color: "text-indigo-800", badgeBg: "bg-indigo-100 border-indigo-300 text-indigo-950 font-bold" },
  { id: "Maktab Chempioni", title: "Maktab Chempioni", icon: "🏆", description: "Maktab miqyosidagi umumiy chempionlik.", category: "Special", color: "text-indigo-800", badgeBg: "bg-amber-100 border-amber-400 text-amber-950 font-extrabold" },
  { id: "Ustoz Tanlovi", title: "Ustoz Tanlovi", icon: "👨‍🏫", description: "O'qituvchi va rahbarlar tomonidan beriladigan maxsus rag'bat.", category: "Special", color: "text-indigo-800", badgeBg: "bg-rose-100 border-rose-300 text-rose-950 font-bold" },
  { id: "Team Captain", title: "Team Captain", icon: "🎖️", description: "Jamoa sardori unvoni.", category: "Special", color: "text-indigo-800", badgeBg: "bg-blue-100 border-blue-300 text-blue-950 font-bold" },
  { id: "Cup Winner", title: "Cup Winner", icon: "🏅", description: "Kubok musobaqasi g'olibi.", category: "Special", color: "text-indigo-800", badgeBg: "bg-amber-100 border-amber-300 text-amber-950 font-bold" },
];

export function getZoneForStudent(
  index: number,
  totalInLeague: number,
  league: LeagueType
): "promotion" | "safe" | "relegation" {
  if (league === "Bronze") {
    const promoCount = Math.max(1, Math.ceil(totalInLeague * 0.2));
    if (index < promoCount) return "promotion";
    return "safe";
  }

  if (league === "Silver") {
    const promoCount = Math.max(1, Math.ceil(totalInLeague * 0.25));
    const relegCount = Math.max(1, Math.ceil(totalInLeague * 0.15));
    if (index < promoCount) return "promotion";
    if (index >= totalInLeague - relegCount) return "relegation";
    return "safe";
  }

  if (league === "Gold") {
    if (index < 20) return "promotion";
    if (index >= Math.max(20, totalInLeague - 20)) return "relegation";
    return "safe";
  }

  if (league === "Diamond") {
    if (index < 10) return "promotion";
    if (index >= Math.max(10, totalInLeague - 10)) return "relegation";
    return "safe";
  }

  if (league === "Elite") {
    if (index < 10) return "promotion";
    if (index >= Math.max(10, totalInLeague - 10)) return "relegation";
    return "safe";
  }

  if (league === "Master") {
    if (index < 3) return "promotion";
    if (index >= Math.max(3, totalInLeague - 5)) return "relegation";
    return "safe";
  }

  return "safe";
}

export function ensureStudentLeagueDefaults(student: Student, index: number = 0): Student {
  // Determine assigned default league based on activePoints or index if undefined
  let assignedLeague: LeagueType = student.league || "Bronze";
  if (!student.league) {
    const pts = student.activePoints || 0;
    if (pts > 2500) assignedLeague = "Master";
    else if (pts > 1800) assignedLeague = "Elite";
    else if (pts > 1200) assignedLeague = "Diamond";
    else if (pts > 700) assignedLeague = "Gold";
    else if (pts > 300) assignedLeague = "Silver";
    else assignedLeague = "Bronze";
  }

  const weekly = student.weeklyXP !== undefined ? student.weeklyXP : Math.floor((student.activePoints || 100) * 0.35);
  const season = student.seasonXP !== undefined ? student.seasonXP : Math.floor((student.activePoints || 100) * 0.8);
  const lifetime = student.lifetimeXP !== undefined ? student.lifetimeXP : (student.activePoints || 100);

  // Initial Badges assignment based on achievements
  const defaultBadges: string[] = student.badges && student.badges.length > 0 ? student.badges : ["Birinchi Qadam", "3 Kunlik Streak"];
  if (weekly >= 500 && !defaultBadges.includes("500 XP Club")) defaultBadges.push("500 XP Club");
  if (assignedLeague !== "Bronze" && !defaultBadges.includes("Bronze Climber")) defaultBadges.push("Bronze Climber");
  if ((assignedLeague === "Gold" || assignedLeague === "Diamond" || assignedLeague === "Elite" || assignedLeague === "Master") && !defaultBadges.includes("Silver Champion")) defaultBadges.push("Silver Champion");

  const isWinner = student.isStudentOfTheWeek || index === 0;

  if (isWinner && !defaultBadges.includes("Hafta O'quvchisi")) {
    defaultBadges.push("Hafta O'quvchisi");
  }

  return {
    ...student,
    league: assignedLeague,
    weeklyXP: weekly,
    seasonXP: season,
    lifetimeXP: lifetime,
    streak: student.streak || Math.floor(Math.random() * 12) + 2,
    badges: Array.from(new Set(defaultBadges)),
    achievements: student.achievements || ["Chorak A'lochisi", "Muntazam qatnashuvchi", "Mantiqiy topshiriq ustasi"],
    trophies: student.trophies || (assignedLeague === "Master" ? 3 : assignedLeague === "Elite" ? 1 : 0),
    lastActive: student.lastActive || "Bugun, 14:20",
    isStudentOfTheWeek: isWinner,
    hasGoldenFrame: isWinner,
    studentOfTheWeekWins: student.studentOfTheWeekWins || (isWinner ? 1 : 0),
    history: student.history || [
      { date: "Bugun, 09:15", action: "Test va Quiz ishlash", xpChange: +35 },
      { date: "Kecha, 16:40", action: "Uy vazifasini topshirish", xpChange: +50 },
      { date: "2 kun oldin", action: "Daily Login bonus", xpChange: +15 },
    ],
    promotionHistory: student.promotionHistory || [],
    relegationHistory: student.relegationHistory || [],
  };
}

export function generateInitialTeams(students: Student[]): Team[] {
  const defaultTeams: Team[] = [
    {
      id: "team_al_xorazmiy",
      name: "Al-Xorazmiy Zukkolari",
      avatar: "📐",
      captainId: students[0]?.id || "stu_1",
      captainName: students[0]?.name || "Jasur Xasanov",
      memberIds: students.slice(0, 5).map(s => s.id),
      membersCount: 5,
      averageXP: 0,
      weeklyXP: 420,
      wins: 12,
      leagueRank: 1,
    },
    {
      id: "team_ibn_sino",
      name: "Ibn Sino Vorislari",
      avatar: "🧪",
      captainId: students[1]?.id || "stu_2",
      captainName: students[1]?.name || "Madina Karimova",
      memberIds: students.slice(5, 10).map(s => s.id),
      membersCount: 5,
      averageXP: 0,
      weeklyXP: 380,
      wins: 9,
      leagueRank: 2,
    },
    {
      id: "team_mirzo_ulugbek",
      name: "Ulug'bek Yulduzlari",
      avatar: "🔭",
      captainId: students[2]?.id || "stu_3",
      captainName: students[2]?.name || "Azizbek Umarov",
      memberIds: students.slice(10, 15).map(s => s.id),
      membersCount: 5,
      averageXP: 0,
      weeklyXP: 340,
      wins: 7,
      leagueRank: 3,
    },
    {
      id: "team_fargoniylari",
      name: "Al-Farg'oniy Muhandislari",
      avatar: "⚙️",
      captainId: students[3]?.id || "stu_4",
      captainName: students[3]?.name || "Zuhra Aliyeva",
      memberIds: students.slice(15, 20).map(s => s.id),
      membersCount: 5,
      averageXP: 0,
      weeklyXP: 290,
      wins: 5,
      leagueRank: 4,
    },
  ];

  // Calculate true average XP based on member students
  return defaultTeams.map(t => {
    const teamMembers = students.filter(s => t.memberIds.includes(s.id));
    const totalXp = teamMembers.reduce((sum, s) => sum + (s.weeklyXP || s.activePoints || 0), 0);
    const avg = teamMembers.length > 0 ? Math.round(totalXp / teamMembers.length) : 0;
    return {
      ...t,
      averageXP: avg,
    };
  });
}

export function generateInitialCupMatches(teams: Team[]): TeamCupMatch[] {
  const t1 = teams[0]?.name || "Al-Xorazmiy Zukkolari";
  const t2 = teams[1]?.name || "Ibn Sino Vorislari";
  const t3 = teams[2]?.name || "Ulug'bek Yulduzlari";
  const t4 = teams[3]?.name || "Al-Farg'oniy Muhandislari";

  return [
    {
      id: "match_semi_1",
      round: "4",
      team1Id: teams[0]?.id || "team_1",
      team1Name: t1,
      team2Id: teams[1]?.id || "team_2",
      team2Name: t2,
      team1Score: 420,
      team2Score: 380,
      winnerId: teams[0]?.id || "team_1",
      winnerName: t1,
      date: "Yakshanba, 18:00",
      isCompleted: true,
    },
    {
      id: "match_semi_2",
      round: "4",
      team1Id: teams[2]?.id || "team_3",
      team1Name: t3,
      team2Id: teams[3]?.id || "team_4",
      team2Name: t4,
      team1Score: 350,
      team2Score: 390,
      winnerId: teams[3]?.id || "team_4",
      winnerName: t4,
      date: "Yakshanba, 19:30",
      isCompleted: true,
    },
    {
      id: "match_final_1",
      round: "Final",
      team1Id: teams[0]?.id || "team_1",
      team1Name: t1,
      team2Id: teams[3]?.id || "team_4",
      team2Name: t4,
      team1Score: 480,
      team2Score: 410,
      winnerId: teams[0]?.id || "team_1",
      winnerName: t1,
      date: "Yakshanba, 22:00",
      isCompleted: true,
    },
  ];
}

export function generateInitialSeasonHistory(): SeasonHistoryEntry[] {
  return [
    {
      seasonNumber: 1,
      startDate: "15 May 2026",
      endDate: "10 Iyul 2026",
      championStudentName: "Jasur Xasanov (10-A)",
      championTeamName: "Al-Xorazmiy Zukkolari",
      masterStudentsCount: 8,
      totalXpEarned: 14250,
    },
    {
      seasonNumber: 2,
      startDate: "11 Iyul 2026",
      endDate: "24 Iyul 2026",
      championStudentName: "Madina Karimova (11-B)",
      championTeamName: "Ibn Sino Vorislari",
      masterStudentsCount: 12,
      totalXpEarned: 19800,
    },
  ];
}
