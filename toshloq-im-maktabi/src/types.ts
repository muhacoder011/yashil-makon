export type LeagueType = "Bronze" | "Silver" | "Gold" | "Diamond" | "Elite" | "Master";

export interface Student {
  id: string;
  name: string;
  login: string;
  pass: string;
  grade: string; // e.g. "9-A", "10-B"
  avatar?: string;
  attendance: number; // e.g. 95
  certificates: number; // e.g. 3
  activePoints: number; // e.g. 1200
  isFrozen?: boolean; // Focus mode frozen status
  freezeReason?: string; // Reason for account freezing
  
  // League System Properties
  league?: LeagueType;
  leagueRank?: number;
  weeklyXP?: number;
  seasonXP?: number;
  lifetimeXP?: number;
  streak?: number;
  badges?: string[];
  teamId?: string;
  teamName?: string;
  history?: Array<{ date: string; action: string; xpChange: number }>;
  promotionHistory?: Array<{ date: string; fromLeague: LeagueType; toLeague: LeagueType }>;
  relegationHistory?: Array<{ date: string; fromLeague: LeagueType; toLeague: LeagueType }>;
  lastActive?: string;
  trophies?: number;
  achievements?: string[];
  isStudentOfTheWeek?: boolean;
  hasGoldenFrame?: boolean;
  studentOfTheWeekWins?: number;
}

export interface Team {
  id: string;
  name: string;
  avatar?: string;
  captainId: string;
  captainName: string;
  memberIds: string[];
  membersCount: number;
  averageXP: number;
  weeklyXP: number;
  wins: number;
  leagueRank?: number;
}

export interface TeamCupMatch {
  id: string;
  round: "32" | "16" | "8" | "4" | "Final";
  team1Id: string;
  team1Name: string;
  team2Id: string;
  team2Name: string;
  team1Score: number;
  team2Score: number;
  winnerId?: string;
  winnerName?: string;
  date: string;
  isCompleted: boolean;
}

export interface SeasonHistoryEntry {
  seasonNumber: number;
  startDate: string;
  endDate: string;
  championStudentName: string;
  championTeamName: string;
  masterStudentsCount: number;
  totalXpEarned: number;
}

export interface LeagueNotification {
  id: string;
  studentId: string;
  title: string;
  message: string;
  type: "promotion" | "relegation" | "season" | "cup" | "badge";
  date: string;
  read: boolean;
}

export interface FocusModeSettings {
  isEnabled: boolean;
  startTime: string; // e.g. "08:00"
  endTime: string; // e.g. "16:00"
  forceStrictSimulation: boolean; // toggle to test/force focus mode right now
}

export interface FocusViolation {
  id: string;
  studentId: string;
  studentName: string;
  grade: string;
  timestamp: string;
  deviceType: string; // e.g., "Mobile", "Desktop"
  details: string; // e.g., "Tizimdan/tabdan chiqib ketishga urindi"
}

export interface ScheduleItem {
  id: string;
  grade: string;
  day: string; // e.g. "Dushanba"
  lessons: string[]; // e.g. ["Matematika", "Informatika", "Fizika"]
}

export interface Exam {
  id: string;
  subject: string;
  grade: string;
  date: string;
  time: string;
}

export interface SchoolDocument {
  id: string;
  name: string;
  type: "pdf" | "word" | "excel";
  size: string;
  uploadedAt: string;
}

export interface SystemStats {
  selectedYear: number;
  attendancePercent: number;
  totalCertificates: number;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  phone: string;
  email: string;
  grade: string; // e.g. "9-A" or "Mavjud emas"
  experience: string;
  avatar: string;
  login: string;
  pass: string;
  assignedClasses?: string[]; // e.g. ["9-A", "11-A"]
  bio?: string; // Long bio/description, achievements, qualifications
}

export interface StaffMember {
  id: string;
  name: string;
  role: string; // e.g. "Maktab Konsuli", "Direktor", "Direktor O'rinbosari", "Ma'naviyat bo'limi", "Psixolog", etc.
  login: string;
  pass: string;
  phone: string;
  email: string;
  avatar?: string;
  responsibilities?: string;
}

export interface StudentWarning {
  id: string;
  studentId: string;
  studentName: string;
  grade: string;
  reason: string;
  severity: "yuqori" | "o'rta" | "past";
  date: string;
  isResolved?: boolean;
}

export interface JournalStudentRecord {
  studentId: string;
  studentName: string;
  attendance: "keldi" | "kelmadi" | "sababli" | "sababsiz";
  dailyScore?: number; // 1-10
  bsbScore?: number; // 0 to max BSB
  chsbScore?: number; // 0 to 40
}

export interface ClassJournalEntry {
  id: string;
  grade: string;
  subject: string;
  date: string;
  bsbMaxScore: number; // e.g. 25, 40, 50
  chsbMaxScore: number; // constant 40
  records: Record<string, JournalStudentRecord>; // studentId -> record
  updatedAt: string;
}
