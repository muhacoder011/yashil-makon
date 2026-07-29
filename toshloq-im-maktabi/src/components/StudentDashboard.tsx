import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  LogOut,
  CalendarDays,
  Clock,
  Award,
  Trophy,
  BookOpen,
  Bell,
  CheckCircle,
  FileText,
  UserCheck,
  ShieldAlert,
  Lock,
  LockOpen,
  AlertOctagon,
  Fingerprint,
  LayoutDashboard,
  TrendingUp,
  User,
  Eye,
  EyeOff,
  Check,
  HelpCircle,
  Upload,
  BookOpenCheck,
  Sparkles,
  ChevronRight,
  Download,
  Flame,
  ArrowRight,
  Target,
  Bookmark,
  Search,
  CheckSquare,
  GraduationCap,
  Menu,
  X,
  Plus,
  Trash2,
  Star,
  Gamepad2,
  Shield,
  Maximize2,
  Minimize2
} from "lucide-react";
import { Student, ScheduleItem, Exam, SchoolDocument, FocusModeSettings } from "../types";
import AgencyLogo from "./AgencyLogo";
import GamesCenter from "./GamesCenter";
import { LeagueSystemHub } from "./league/LeagueSystemHub";

interface StudentDashboardProps {
  student: Student;
  onLogout: () => void;
  schedules: ScheduleItem[];
  exams: Exam[];
  focusMode: FocusModeSettings;
  onFocusViolation: (studentId: string, details: string) => void;
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  documents: SchoolDocument[];
}

// 5 questions for 11th grade and above
const QUESTIONS_11 = [
  {
    id: "q1",
    subject: "Matematika",
    text: "f(x) = 3x² + 5x funksiyaning hosilasini toping.",
    options: ["f'(x) = 6x + 5", "f'(x) = 3x + 5", "f'(x) = 6x² + 5", "f'(x) = 5x + 3"],
    correct: 0
  },
  {
    id: "q2",
    subject: "Ingliz tili",
    text: "Choose the correct verb form: 'If I had known the answer, I ___ you.'",
    options: ["would have told", "will tell", "told", "would tell"],
    correct: 0
  },
  {
    id: "q3",
    subject: "Kimyo",
    text: "Osh tuzining (natriy xlorid) kimyoviy formulasini aniqlang.",
    options: ["HCl", "NaCl", "NaOH", "Na2SO4"],
    correct: 1
  },
  {
    id: "q4",
    subject: "Tarix",
    text: "Buyuk shoir va mutafakkir Alisher Navoiy qaysi asrda yashab ijod etgan?",
    options: ["XIV asr", "XV asr", "XVI asr", "XVII asr"],
    correct: 1
  },
  {
    id: "q5",
    subject: "Biologiya",
    text: "O'simliklarda fotosintez jarayoni asosan hujayraning qaysi organoidida kechadi?",
    options: ["Mitoxondriya", "Xloroplast", "Ribosoma", "Vakuola"],
    correct: 1
  }
];

// 5 questions for 9th grade and below
const QUESTIONS_9 = [
  {
    id: "q1",
    subject: "Matematika",
    text: "2x - 7 = 15 tenglamaning ildizini toping.",
    options: ["9", "10", "11", "12"],
    correct: 2
  },
  {
    id: "q2",
    subject: "Ingliz tili",
    text: "Complete the sentence: 'She ___ to school every single day.'",
    options: ["go", "goes", "going", "gone"],
    correct: 1
  },
  {
    id: "q3",
    subject: "Kimyo",
    text: "Suv molekulasi tarkibida nechta vodorod atomi mavjud?",
    options: ["1 ta", "2 ta", "3 ta", "4 ta"],
    correct: 1
  },
  {
    id: "q4",
    subject: "Tarix",
    text: "Sohibqiron Amir Temur nechanchi yilda tavallud topgan?",
    options: ["1336-yil", "1346-yil", "1356-yil", "1366-yil"],
    correct: 0
  },
  {
    id: "q5",
    subject: "Biologiya",
    text: "Inson organizmidagi eng katta va eng og'ir ichki a'zo (organ) qaysi?",
    options: ["Jigar", "Yurak", "O'pka", "Oshqozon"],
    correct: 0
  }
];

// Default Homework list
const INITIAL_HOMEWORKS = [
  {
    id: "hw_1",
    subject: "Matematika",
    task: "Kvadrat tenglamalar mavzusidagi 12, 13 va 14-misollarni daftarga yozib yechish.",
    deadline: "Ertaga soat 18:00 gacha",
    xpReward: 10,
    status: "Kutilmoqda" // "Kutilmoqda" | "Topshirildi"
  },
  {
    id: "hw_2",
    subject: "Ingliz tili",
    task: "Mavzu: 'Mening kelajakdagi kasbim' haqida 150 ta so'zdan iborat insho yozish.",
    deadline: "18-iyulgacha",
    xpReward: 10,
    status: "Kutilmoqda"
  },
  {
    id: "hw_3",
    subject: "Informatika",
    task: "Python dasturlash tilida Fibonachchi ketma-ketligini hisoblovchi sikl algoritmini tuzing.",
    deadline: "20-iyulgacha",
    xpReward: 15,
    status: "Kutilmoqda"
  }
];

const AVATAR_PRESETS = [
  "gradient_1",
  "gradient_2",
  "gradient_3",
  "gradient_4",
  "gradient_5",
  "gradient_6"
];

// Presets for goal
const GOAL_PRESETS = [
  "Har kuni barcha darslarga qatnashish",
  "Kunlik mix-challengelarning barchasini to'g'ri yechish",
  "Matematikadan 10 ta qo'shimcha misol yechish",
  "Ingliz tilidan yangi 20 ta so'z yodlash",
  "Kutubxonadagi yangi kitobni o'qib chiqish"
];

export default function StudentDashboard({
  student,
  onLogout,
  schedules,
  exams,
  focusMode,
  onFocusViolation,
  students,
  setStudents,
  documents
}: StudentDashboardProps) {
  // Navigation tabs: "dashboard" | "education" | "leaderboard" | "certificates" | "profile" | "games"
  const [activeTab, setActiveTab] = useState<"dashboard" | "education" | "leaderboard" | "certificates" | "profile" | "games">("dashboard");

  // Leaderboard sub-tabs: "xp" | "davomat" | "streak" | "sertifikat" | "nishon"
  const [leaderboardTab, setLeaderboardTab] = useState<"xp" | "davomat" | "streak" | "sertifikat" | "nishon">("xp");
  
  // Leaderboard scope: "class" | "school"
  const [leaderboardScope, setLeaderboardScope] = useState<"class" | "school">("class");

  // State
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error("Fullscreen enable error:", err);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch((err) => {
          console.error("Fullscreen exit error:", err);
        });
      }
    }
  };
  const [selectedDay, setSelectedDay] = useState("Dushanba");
  const [toastMessage, setToastMessage] = useState<{ text: string; type: "success" | "info" | "error" } | null>(null);
  const [selectedGradeFilter, setSelectedGradeFilter] = useState(student.grade);
  const [showPassword, setShowPassword] = useState(false);

  // Homework local persistence
  const [homeworks, setHomeworks] = useState(() => {
    const saved = localStorage.getItem(`homeworks_stu_${student.id}`);
    return saved ? JSON.parse(saved) : INITIAL_HOMEWORKS;
  });

  const [activeHwId, setActiveHwId] = useState<string | null>(null);
  const [hwSubmissionText, setHwSubmissionText] = useState("");

  // Quiz / Challenge state
  const isHighGrade = student.grade.startsWith("11") || student.grade.startsWith("10");
  const quizQuestions = isHighGrade ? QUESTIONS_11 : QUESTIONS_9;
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({});
  const [isChallengeModalOpen, setIsChallengeModalOpen] = useState(false);
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
  const isChallengeFullyCompleted = quizQuestions.every(q => quizSubmitted[q.id]);
  const getChallengeCorrectCount = () => {
    let count = 0;
    quizQuestions.forEach(q => {
      if (quizAnswers[q.id] === q.correct) {
        count++;
      }
    });
    return count;
  };

  // Goals
  const [weeklyGoal, setWeeklyGoal] = useState<string>(() => {
    return localStorage.getItem(`goal_stu_${student.id}`) || "";
  });
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [tempGoalText, setTempGoalText] = useState("");
  const [isAssistantModalOpen, setIsAssistantModalOpen] = useState(false);
  const [assistantTab, setAssistantTab] = useState<'help' | 'verify' | 'stats'>('help');
  const [selectedClassmateToHelp, setSelectedClassmateToHelp] = useState('');
  const [helpExplanation, setHelpExplanation] = useState('');
  const [totalAssists, setTotalAssists] = useState(3);
  const [totalVerifications, setTotalVerifications] = useState(4);
  const [verificationStatus, setVerificationStatus] = useState<'pending' | 'done'>('pending');

  // Attendance Verification States
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [attendanceStep, setAttendanceStep] = useState<'intro' | 'checking' | 'confirmed' | 'failed'>('intro');
  const [checkingProgress, setCheckingProgress] = useState(0);
  const [teacherVerifications, setTeacherVerifications] = useState<{name: string; subject: string; status: 'pending' | 'verified' | 'failed'}[]>([]);

  // Dashboard Classmates Leaderboard Active Tab
  const [dashboardClassmatesTab, setDashboardClassmatesTab] = useState<'xp' | 'streak' | 'certificates'>('xp');

  // Interactive Test States
  const [activeTestId, setActiveTestId] = useState<string | null>(null);
  const [studentTestAnswers, setStudentTestAnswers] = useState<Record<string, string>>({});
  const [testTimeLeft, setTestTimeLeft] = useState<number>(0);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [showTestExitConfirm, setShowTestExitConfirm] = useState(false);
  const [showTestSubmitConfirm, setShowTestSubmitConfirm] = useState(false);
  const [testsList, setTestsList] = useState<{
    id: string;
    subject: string;
    teacher: string;
    title: string;
    description: string;
    timeLimit: number;
    questionCount: number;
    image: string;
    correctAnswers: string[];
    status: string;
    score: number | null;
    earnedXp: number | null;
  }[]>(() => {
    const key = `tests_list_stu_${student.id}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      try { return JSON.parse(saved); } catch(e) {}
    }
    return [
      {
        id: "test_1",
        subject: "Algebra va Geometriya",
        teacher: "Sobirova Barnoxon",
        title: "Kvadrat tenglamalar va funksiyalar testi",
        description: "Chap tomondagi test varag'idagi 10 ta savolni ko'rib chiqing va har biriga javob variantingizni kiriting.",
        timeLimit: 40,
        questionCount: 10,
        image: "MOCK_MATH",
        correctAnswers: ["A", "C", "B", "D", "A", "B", "C", "D", "A", "D"],
        status: "not_started",
        score: null,
        earnedXp: null,
      },
      {
        id: "test_2",
        subject: "Ingliz tili (English Grammar)",
        teacher: "Mansurov Dilshodbek",
        title: "IELTS Reading & Grammar Assessment",
        description: "Ushbu test grammatika qoidalari va gaplarni tahlil qilishni tekshirish uchun mo'ljallangan. 15 ta savolga javob bering.",
        timeLimit: 30,
        questionCount: 15,
        image: "MOCK_ENGLISH",
        correctAnswers: ["B", "A", "D", "C", "C", "A", "B", "D", "A", "C", "B", "D", "C", "A", "B"],
        status: "not_started",
        score: null,
        earnedXp: null,
      },
      {
        id: "test_3",
        subject: "Informatika va Dasturlash",
        teacher: "Mansurov Dilshodbek",
        title: "Web dasturlash asoslari va algoritmlar",
        description: "HTML teglari va CSS selektorlari bo'yicha tuzilgan topshiriqlar to'plami. Javoblaringizni A, B, C, D harflari ko'rinishida yozing.",
        timeLimit: 25,
        questionCount: 10,
        image: "MOCK_IT",
        correctAnswers: ["A", "B", "D", "C", "A", "C", "B", "D", "A", "C"],
        status: "not_started",
        score: null,
        earnedXp: null,
      },
      {
        id: "test_4",
        subject: "Fizika",
        teacher: "Usmonov Farhod",
        title: "Nyuton qonunlari va harakat dinamikasi",
        description: "Fizik masalalar va ularning nazariy savollariga javoblarni mos kataklarga kiritib chiqing.",
        timeLimit: 45,
        questionCount: 12,
        image: "MOCK_PHYSICS",
        correctAnswers: ["C", "D", "A", "B", "C", "B", "A", "D", "C", "D", "A", "B"],
        status: "not_started",
        score: null,
        earnedXp: null,
      }
    ];
  });

  // Certificate Tab States
  const [newCertName, setNewCertName] = useState("");
  const [newCertPreset, setNewCertPreset] = useState("gold_premium");
  const [newCertCustomFile, setNewCertCustomFile] = useState<string | null>(null);
  const [showCertUploadForm, setShowCertUploadForm] = useState(false);
  const [certificatesList, setCertificatesList] = useState<{id: string; name: string; date: string; image: string; type: string}[]>(() => {
    const key = `certs_list_stu_${student.id}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      try { return JSON.parse(saved); } catch(e) {}
    }
    return [
      {
        id: "c_1",
        name: "IELTS 7.5 Sertifikati (English Proficiency)",
        date: "2026-05-12",
        image: "https://images.unsplash.com/photo-1589330273594-fade1ee91647?w=400&auto=format&fit=crop&q=80",
        type: "gold_premium"
      },
      {
        id: "c_2",
        name: "Matematika Olimpiadasi G'olibligi (Maktab I-o'rin)",
        date: "2026-06-20",
        image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=400&auto=format&fit=crop&q=80",
        type: "science_achievement"
      }
    ];
  });

  // Profile Edit
  const [editName, setEditName] = useState(student.name);
  const [selectedAvatar, setSelectedAvatar] = useState(student.avatar || AVATAR_PRESETS[0]);
  const [dragActive, setDragActive] = useState(false);

  // Daily attendance state (He, Keldim button)
  const getTodayDateString = () => {
    const today = new Date();
    return `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
  };

  const [isCheckedIn, setIsCheckedIn] = useState(() => {
    const key = `checked_in_stu_${student.id}_${getTodayDateString()}`;
    return localStorage.getItem(key) === "true";
  });

  // Calculate Level and XP metrics dynamically based on user requirements
  const calculateLevelAndXP = (totalXp: number) => {
    let xp = totalXp || 0;
    let level = 1;
    let xpNeededForNext = 800;

    while (true) {
      const required = level <= 25 ? 800 : level <= 50 ? 1200 : 2000;
      if (xp >= required) {
        xp -= required;
        level++;
      } else {
        xpNeededForNext = required;
        break;
      }
    }
    return {
      level,
      currentXp: xp,
      nextLevelXp: xpNeededForNext,
      percent: Math.min(100, Math.floor((xp / xpNeededForNext) * 100))
    };
  };

  const levelInfo = calculateLevelAndXP(student.activePoints || 0);

  const triggerLocalToast = (text: string, type: "success" | "info" | "error" = "success") => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Persist homeworks
  useEffect(() => {
    localStorage.setItem(`homeworks_stu_${student.id}`, JSON.stringify(homeworks));
  }, [homeworks, student.id]);

  // Persist certificates
  useEffect(() => {
    localStorage.setItem(`certs_list_stu_${student.id}`, JSON.stringify(certificatesList));
  }, [certificatesList, student.id]);

  const renderAvatar = (name: string, avatarUrl?: string, className: string = "w-10 h-10 rounded-xl") => {
    // If it's a base64 custom uploaded file or similar (but not an Unsplash/AI image), render it
    if (avatarUrl && !avatarUrl.includes("unsplash.com") && (avatarUrl.startsWith("data:image") || avatarUrl.startsWith("blob:") || avatarUrl.includes("/presets/"))) {
      return (
        <img
          src={avatarUrl}
          alt={name}
          className={`${className} object-cover border border-slate-200 shrink-0`}
        />
      );
    }

    // Otherwise, render a stunning responsive gradient circle with the person's initials!
    const initials = name
      .split(" ")
      .map(n => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    const colors = [
      "from-indigo-500 to-purple-600 text-indigo-50 border-indigo-200",
      "from-emerald-500 to-teal-600 text-emerald-50 border-emerald-200",
      "from-pink-500 to-rose-600 text-pink-50 border-rose-200",
      "from-amber-500 to-orange-600 text-amber-50 border-amber-200",
      "from-cyan-500 to-blue-600 text-cyan-50 border-cyan-200",
      "from-violet-500 to-fuchsia-600 text-violet-50 border-violet-200"
    ];
    
    const charCodeSum = name.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
    let selectedColor = colors[charCodeSum % colors.length];

    if (avatarUrl && avatarUrl.startsWith("gradient_")) {
      const idx = parseInt(avatarUrl.split("_")[1]) || 1;
      selectedColor = colors[(idx - 1) % colors.length];
    }

    return (
      <div className={`${className} bg-gradient-to-br ${selectedColor} flex items-center justify-center font-display font-bold tracking-wider border shrink-0 select-none shadow-sm uppercase`}>
        {initials}
      </div>
    );
  };

  const renderVectorMockPaper = (testType: string) => {
    let title = "YAKUNIY IMTIHON NAZORATI";
    let questions: { q: string; a: string; b: string; c: string; d: string }[] = [];

    if (testType === "MOCK_MATH") {
      title = "MATEMATIKA VA GEOMETRIYA";
      questions = [
        { q: "1. Kvadrat tenglamani yeching: x² - 5x + 6 = 0", a: "A) x = 2; x = 3", b: "B) x = -2; x = -3", c: "C) x = 1; x = 6", d: "D) x = 0; x = 5" },
        { q: "2. y = √(x - 4) funksiyaning aniqlanish sohasini ko'rsating.", a: "A) x ∈ (-∞; 4)", b: "B) x ∈ [4; +∞)", c: "C) x ∈ (4; +∞)", d: "D) x ∈ [-4; 4]" },
        { q: "3. Arifmetik progressiyada a₁=3, d=2 bo'lsa, uning dastlabki 5 ta hadi yig'indisini toping.", a: "A) 25", b: "B) 35", c: "C) 45", d: "D) 15" },
        { q: "4. Uchburchak burchaklari nisbati 1:2:3 kabi. Eng kichik burchakni toping.", a: "A) 30°", b: "B) 45°", c: "C) 60°", d: "D) 15°" },
        { q: "5. log₂ 32 ning qiymatini toping.", a: "A) 5", b: "B) 16", c: "C) 6", d: "D) 4" },
        { q: "6. To'g'ri burchakli uchburchakning katetlari 6 sm va 8 sm. Gipotenuzani toping.", a: "A) 14 sm", b: "B) 10 sm", c: "C) 12 sm", d: "D) 9 sm" },
        { q: "7. Doiraning radiusi 5 sm bo'lsa, uning yuzini hisoblang (S = πR²).", a: "A) 10π sm²", b: "B) 25π sm²", c: "C) 15π sm²", d: "D) 5π sm²" },
        { q: "8. Ko'paytmani hisoblang: (a - b)(a + b)", a: "A) a² + b²", b: "B) a² - 2ab + b²", c: "C) a² - b²", d: "D) a² - ab + b²" },
        { q: "9. Sinus 90 gradusda nechaga teng bo'ladi?", a: "A) 1", b: "B) 0", c: "C) -1", d: "D) 0.5" },
        { q: "10. Tenglamani yeching: 2x + 8 = 16", a: "A) x = 4", b: "B) x = 8", c: "C) x = 2", d: "D) x = 6" }
      ];
    } else if (testType === "MOCK_ENGLISH") {
      title = "ENGLISH GRAMMAR & COMPREHENSION";
      questions = [
        { q: "1. Choose the correct form: She ___ her homework before going out.", a: "A) did", b: "B) done", c: "C) had done", d: "D) does" },
        { q: "2. If I ___ you, I would study harder.", a: "A) am", b: "B) was", c: "C) were", d: "D) would be" },
        { q: "3. Identify the antonym of the word 'Generous':", a: "A) Kind", b: "B) Selfish/Mean", c: "C) Friendly", d: "D) Brave" },
        { q: "4. This is the house ___ Jack built.", a: "A) who", b: "B) that/which", c: "C) where", d: "D) whose" },
        { q: "5. He has been living in Tashkent ___ 2018.", a: "A) for", b: "B) since", c: "C) in", d: "D) ago" },
        { q: "6. Choose the correct preposition: She is good ___ drawing.", a: "A) in", b: "B) at", c: "C) on", d: "D) with" },
        { q: "7. ___ of these books is yours?", a: "A) Who", b: "B) Which", c: "C) What", d: "D) Whose" },
        { q: "8. I look forward to ___ you soon.", a: "A) meet", b: "B) meeting", c: "C) met", d: "D) will meet" },
        { q: "9. Identify the silent letter in 'KNOW':", a: "A) K", b: "B) N", c: "C) O", d: "D) W" },
        { q: "10. This car is ___ than that one.", a: "A) fast", b: "B) faster", c: "C) more fast", d: "D) fastest" },
        { q: "11. 'To bite the bullet' means ___", a: "A) To eat metal", b: "B) To face a difficult situation", c: "C) To fire a gun", d: "D) To run fast" },
        { q: "12. Identify the plural of 'Child':", a: "A) Childs", b: "B) Children", c: "C) Childrens", d: "D) Childes" },
        { q: "13. I ___ basketball when it started to rain.", a: "A) was playing", b: "B) played", c: "C) have played", d: "D) play" },
        { q: "14. She speaks French very ___.", a: "A) good", b: "B) well", c: "C) nice", d: "D) beautiful" },
        { q: "15. Select the correct spelling:", a: "A) Necessary", b: "B) Neccessary", c: "C) Necesasry", d: "D) Necesary" }
      ];
    } else if (testType === "MOCK_IT") {
      title = "WEB PROGRAMMING & COMPUTATIONAL SCIENCE";
      questions = [
        { q: "1. HTMLda matnni qalin (bold) qilish uchun qaysi teg ishlatiladi?", a: "A) <b>", b: "B) <strong>", c: "C) <italic>", d: "D) A va B variantlar" },
        { q: "2. JavaScriptda o'zgarmas o'zgaruvchi e'lon qilish kalit so'zi nima?", a: "A) var", b: "B) let", c: "C) const", d: "D) constant" },
        { q: "3. CSSda elementlar orasidagi tashqi bo'shliq qaysi xususiyat bilan o'rnatiladi?", a: "A) padding", b: "B) margin", c: "C) border", d: "D) spacing" },
        { q: "4. Python tilida konsolga ma'lumot chiqarish qaysi buyruq orqali bajariladi?", a: "A) console.log()", b: "B) echo", c: "C) print()", d: "D) system.out" },
        { q: "5. Qaysi ma'lumotlar tuzilmasi 'LIFO' (Last In First Out) tamoyili asosida ishlaydi?", a: "A) Navbat (Queue)", b: "B) Stek (Stack)", c: "C) Massiv (Array)", d: "D) Daraxt (Tree)" },
        { q: "6. Git tizimida o'zgarishlarni serverga yuborish buyrug'ini ko'rsating.", a: "A) git pull", b: "B) git commit", c: "C) git push", d: "D) git add" },
        { q: "7. Qaysi protokol veb-saytlar xavfsizligini (shifrlashni) ta'minlaydi?", a: "A) HTTP", b: "B) HTTPS", c: "C) FTP", d: "D) SMTP" },
        { q: "8. HTML hujjatning asosiy tana qismi qaysi teg ichida yoziladi?", a: "A) <head>", b: "B) <body>", c: "C) <main>", d: "D) <html>" },
        { q: "9. 1 bayt necha bitdan iborat bo'ladi?", a: "A) 4 bit", b: "B) 8 bit", c: "C) 16 bit", d: "D) 1024 bit" },
        { q: "10. JavaScriptda '3' === 3 ifodaning natijasi nima bo'ladi?", a: "A) true", b: "B) false", c: "C) undefined", d: "D) null" }
      ];
    } else if (testType === "MOCK_PHYSICS") {
      title = "FIZIKA: HARAKAT DINAMIKASI VA MEXANIKA";
      questions = [
        { q: "1. Jismga ta'sir qiluvchi kuch formulasini ko'rsating (Nyutonning II-qonuni).", a: "A) F = m * a", b: "B) F = m / a", c: "C) F = G * m", d: "D) F = m * v" },
        { q: "2. Erkin tushish tezlanishi g ning o'rtacha qiymati nechaga teng?", a: "A) 9.81 m/s²", b: "B) 10 m/s²", c: "C) 1.62 m/s²", d: "D) 0 m/s²" },
        { q: "3. Jismning tezligi v = 15 m/s bo'lib, massasi m = 2 kg bo'lsa, uning kinetik energiyasini hisoblang (E = mv²/2).", a: "A) 30 J", b: "B) 225 J", c: "C) 150 J", d: "D) 450 J" },
        { q: "4. Bosim o'lchov birligi nima?", a: "A) Nyuton", b: "B) Joul", c: "C) Paskal", d: "D) Vatt" },
        { q: "5. Kuch momenti qanday formula bilan ifodalanadi?", a: "A) M = F * d", b: "B) M = F / d", c: "C) M = m * v", d: "D) M = E * t" },
        { q: "6. Tebranish davri va chastotasi orasidagi bog'liqlikni ko'rsating.", a: "A) T = 1 / ν", b: "B) T = ν", c: "C) T = ν²", d: "D) T = 2π * ν" },
        { q: "7. Qaysi haroratda suv eng yuqori zichlikka ega bo'ladi?", a: "A) 0 °C", b: "B) 4 °C", c: "C) 100 °C", d: "D) -4 °C" },
        { q: "8. Yorug'likning vakuumdagi tarqalish tezligi qancha?", a: "A) 300,000 km/s", b: "B) 3,000 km/s", c: "C) 340 m/s", d: "D) 150,000 km/s" },
        { q: "9. Jism massasi va hajmiga ko'ra zichlikni hisoblash formulasi qanday?", a: "A) ρ = m * V", b: "B) ρ = m / V", c: "C) ρ = V / m", d: "D) ρ = F / V" },
        { q: "10. Suyuqlikka botirilgan jismga ta'sir etuvchi ko'tarish kuchi nima deb ataladi?", a: "A) Og'irlik kuchi", b: "B) Arximed kuchi", c: "C) Ishqalanish kuchi", d: "D) Taranglik kuchi" },
        { q: "11. Issiqlik miqdori birligi qaysi variantda ko'rsatilgan?", a: "A) Joul (yoki Kaloriya)", b: "B) Nyuton", c: "C) Amper", d: "D) Volt" },
        { q: "12. Ampermetr zanjirga qanday ulanadi?", a: "A) Ketma-ket", b: "B) Parallel", c: "C) Aralash", d: "D) Ulanmaydi" }
      ];
    } else {
      title = "IMTIHON NAZORAT SINOVI";
      questions = Array.from({ length: 10 }).map((_, i) => ({
        q: `${i + 1}. Nazariy savol: Iltimos, ushbu savolga eng to'g'ri variantni tanlang.`,
        a: "A) Birinchi variant",
        b: "B) Ikkinchi variant",
        c: "C) Uchinchi variant",
        d: "D) To'rtinchi variant"
      }));
    }

    return (
      <div className="w-[680px] max-w-full bg-[#fdfdfc] border-[3px] border-[#334155] p-8 rounded-sm shadow-2xl text-slate-900 select-text font-serif">
        {/* Paper watermarks & decorative grids */}
        <div className="border border-slate-350 p-6 bg-white space-y-6 min-h-[85vh] relative">
          
          {/* Institution Header */}
          <div className="text-center space-y-1.5 border-b-2 border-slate-900 pb-5">
            <h4 className="font-sans font-bold text-xs md:text-sm tracking-wider text-slate-800 uppercase">
              Toshloq tuman xalq ta'limi bo'limi
            </h4>
            <h3 className="font-serif font-extrabold text-sm md:text-base tracking-normal text-slate-900 uppercase text-center leading-snug">
              TOSLOQ INFORMATIKA VA MATEMATIKA IXTISOSLASHTIRILGAN IM MAKTABI
            </h3>
            <p className="font-serif italic text-xs text-slate-500">
              Choraklik va yillik yakuniy nazorat imtihon materiallari
            </p>
          </div>

          {/* Test Metadata Sheet */}
          <div className="grid grid-cols-2 gap-4 text-[11px] font-sans font-bold border-b border-dashed border-slate-300 pb-4 text-slate-700">
            <div>
              <p>IMTIHON FANI: <span className="text-slate-900 font-extrabold uppercase">{title}</span></p>
              <p className="mt-1">SINF: <span className="text-indigo-900 font-extrabold uppercase">{student.grade}-SINF</span></p>
            </div>
            <div className="text-right">
              <p>SAVOLLAR SONI: <span className="text-slate-900 font-extrabold">{questions.length} TA</span></p>
              <p className="mt-1">VARIANT: <span className="text-indigo-900 font-extrabold">№ {testType.replace("MOCK_", "")}</span></p>
            </div>
          </div>

          {/* Guidelines */}
          <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg font-sans text-[10px] leading-relaxed text-slate-600">
            <strong className="text-slate-800 uppercase tracking-wider block mb-1">Muhim ko'rsatma:</strong>
            Savollarni diqqat bilan o'qing va eng mos keladigan variantni (A, B, C yoki D) tanlab, o'ng tarafdagi javoblar formasiga kiriting.
          </div>

          {/* Actual Questions List */}
          <div className="space-y-6 pt-2">
            {questions.map((item, idx) => (
              <div key={idx} className="space-y-2 text-xs leading-relaxed">
                <p className="font-bold text-slate-950 font-serif">{item.q}</p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-1 pl-4 text-slate-700 italic font-medium font-sans text-[11px]">
                  <span>{item.a}</span>
                  <span>{item.b}</span>
                  <span>{item.c}</span>
                  <span>{item.d}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Footer signature line mock */}
          <div className="border-t border-slate-200 pt-6 mt-10 flex justify-between items-center text-[10px] text-slate-400 font-bold font-sans">
            <span>Toshloq IM © Imtihon Nazorati</span>
            <span className="italic">Kafedra mudiri: ____________ (B. Sobirova)</span>
          </div>

        </div>
      </div>
    );
  };

  // Check focus mode
  const isFocusModeCurrentlyActive = useCallback(() => {
    if (!focusMode.isEnabled) return false;
    if (focusMode.forceStrictSimulation) return true;

    try {
      const now = new Date();
      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      const [startH, startM] = focusMode.startTime.split(":").map(Number);
      const [endH, endM] = focusMode.endTime.split(":").map(Number);

      const startMinutes = startH * 60 + startM;
      const endMinutes = endH * 60 + endM;

      if (startMinutes <= endMinutes) {
        return currentMinutes >= startMinutes && currentMinutes <= endMinutes;
      } else {
        return currentMinutes >= startMinutes || currentMinutes <= endMinutes;
      }
    } catch (e) {
      return false;
    }
  }, [focusMode]);

  // Tab change detection and blur handling for Focus mode
  useEffect(() => {
    if (student.isFrozen) return;

    const checkAndTriggerViolation = (eventSource: string) => {
      if (isFocusModeCurrentlyActive()) {
        const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        const deviceType = /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "Telefon" : "Kompyuter";
        onFocusViolation(
          student.id,
          `Oynadan tashqariga chiqish aniqlandi (${eventSource}, soat ${timeStr})`
        );
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        checkAndTriggerViolation("Tab almashinishi");
      }
    };

    const handleBlur = () => {
      checkAndTriggerViolation("Tizimdan/Ilovadan chalg'ish");
    };

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isFocusModeCurrentlyActive()) {
        e.preventDefault();
        checkAndTriggerViolation("Tizimni yopish urinishi");
        return "Fokus rejimi vaqtida oynani yopish taqiqlangan!";
      }
    };

    window.addEventListener("blur", handleBlur);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("blur", handleBlur);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [student.isFrozen, isFocusModeCurrentlyActive, onFocusViolation, student.id]);

  // Attendance Check-in Action (+50 XP)
  // Attendance Check-in Action (+50 XP) - Opens interactive verification flow
  const handleCheckIn = () => {
    if (isCheckedIn) return;
    setAttendanceStep('intro');
    setCheckingProgress(0);
    setTeacherVerifications([]);
    setShowAttendanceModal(true);
  };

  const startAttendanceVerification = (honest: boolean) => {
    setAttendanceStep('checking');
    setCheckingProgress(0);
    
    // Set up mock teachers checking student presence
    const mockTeachers = [
      { name: "Sobirova Barnoxon", subject: "Algebra va Geometriya" },
      { name: "Mansurov Dilshodbek", subject: "Informatika va Dasturlash" },
      { name: "Usmonov Farhod", subject: "Fizika" },
      { name: "Karimov Alisher", subject: "Tarix" }
    ].map(t => ({ ...t, status: 'pending' as const }));
    
    setTeacherVerifications(mockTeachers);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 25;
      setCheckingProgress(progress);
      
      const idxToUpdate = (progress / 25) - 1;
      
      setTeacherVerifications(prev => prev.map((item, idx) => {
        if (idx === idxToUpdate) {
          if (honest) {
            // honest path: all teachers say "verified"
            return { ...item, status: 'verified' as const };
          } else {
            // lying/false path: only first teacher might verify by mistake, others reject!
            return { ...item, status: idx === 0 ? 'verified' as const : 'failed' as const };
          }
        }
        return item;
      }));

      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          if (honest) {
            // Success: officially present!
            setAttendanceStep('confirmed');
            const key = `checked_in_stu_${student.id}_${getTodayDateString()}`;
            localStorage.setItem(key, "true");
            setIsCheckedIn(true);
            
            setStudents(prev => prev.map(s => {
              if (s.id === student.id) {
                return {
                  ...s,
                  activePoints: (s.activePoints || 0) + 50,
                  attendance: Math.min(100, (s.attendance || 90) + 1)
                };
              }
              return s;
            }));
            triggerLocalToast("Davomatingiz muvaffaqiyatli tasdiqlandi! +50 XP 🌟", "success");
          } else {
            // Failed: penalized with 100 XP deduction!
            setAttendanceStep('failed');
            setStudents(prev => prev.map(s => {
              if (s.id === student.id) {
                const currentPoints = s.activePoints || 0;
                return {
                  ...s,
                  activePoints: Math.max(0, currentPoints - 100)
                };
              }
              return s;
            }));
            triggerLocalToast("Tizimda yolg'on davomat aniqlandi! -100 XP jarima! 🚨", "error");
          }
        }, 1000);
      }
    }, 1200);
  };

  // Certificate Save Handler
  const handleSaveCertificate = () => {
    if (!newCertName.trim()) {
      triggerLocalToast("Iltimos, sertifikat nomini kiriting!", "error");
      return;
    }

    const imagePresetUrls: Record<string, string> = {
      gold_premium: "https://images.unsplash.com/photo-1589330273594-fade1ee91647?w=500&auto=format&fit=crop&q=80",
      science_achievement: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=500&auto=format&fit=crop&q=80",
      language_excellence: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=500&auto=format&fit=crop&q=80",
      coding_graduation: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80"
    };

    const newCert = {
      id: "cert_" + Date.now(),
      name: newCertName.trim(),
      date: new Date().toISOString().split('T')[0],
      image: newCertCustomFile || imagePresetUrls[newCertPreset] || imagePresetUrls.gold_premium,
      type: newCertPreset
    };

    const updatedCerts = [newCert, ...certificatesList];
    setCertificatesList(updatedCerts);
    localStorage.setItem(`certs_list_stu_${student.id}`, JSON.stringify(updatedCerts));

    // Update global student certificates count and reward points
    setStudents(prev => prev.map(s => {
      if (s.id === student.id) {
        return {
          ...s,
          certificates: (s.certificates || 0) + 1,
          activePoints: (s.activePoints || 0) + 30 // Reward 30 XP for uploading a cert
        };
      }
      return s;
    }));

    setNewCertName("");
    setNewCertCustomFile(null);
    triggerLocalToast("Sertifikat muvaffaqiyatli yuklandi va direktorda tasdiqlandi! +30 XP 🏆", "success");
  };

  // Submit Answer to Daily Challenge (+5 XP)
  const handleAnswerSubmit = (questionId: string, optionIdx: number, correctIdx: number) => {
    if (quizSubmitted[questionId]) return;

    setQuizAnswers(prev => ({ ...prev, [questionId]: optionIdx }));
    setQuizSubmitted(prev => ({ ...prev, [questionId]: true }));

    const isCorrect = optionIdx === correctIdx;
    if (isCorrect) {
      setStudents(prev => prev.map(s => {
        if (s.id === student.id) {
          return { ...s, activePoints: (s.activePoints || 0) + 5 };
        }
        return s;
      }));
      triggerLocalToast("To'g'ri javob! +5 XP hisobingizga qo'shildi! 🎓", "success");
    } else {
      triggerLocalToast("Noto'g'ri javob! Keyingi safar albatta muvaffaqiyat qozonasiz.", "error");
    }
  };

  // Submit Homework
  const handleHomeworkSubmit = (id: string) => {
    if (!hwSubmissionText.trim()) {
      triggerLocalToast("Iltimos, avval javobingizni yoki fayl havolasini kiriting", "error");
      return;
    }

    setHomeworks(prev => prev.map(hw => {
      if (hw.id === id) {
        return { ...hw, status: "Topshirildi" };
      }
      return hw;
    }));

    const targetHw = homeworks.find(h => h.id === id);
    const xpReward = targetHw ? targetHw.xpReward : 10;

    setStudents(prev => prev.map(s => {
      if (s.id === student.id) {
        return { ...s, activePoints: (s.activePoints || 0) + xpReward };
      }
      return s;
    }));

    triggerLocalToast(`Vazifa muvaffaqiyatli yuborildi! +${xpReward} XP taqdirlandi 🎉`, "success");
    setActiveHwId(null);
    setHwSubmissionText("");
  };

  // Submit Interactive Test
  const handleTestSubmit = (testId: string, customAnswers?: Record<string, string>) => {
    const activeAnswers = customAnswers || studentTestAnswers;
    const currentTest = testsList.find(t => t.id === testId);
    if (!currentTest) return;

    let correctCount = 0;
    for (let i = 0; i < currentTest.questionCount; i++) {
      const stuAns = (activeAnswers[`q_${i}`] || "").trim().toUpperCase();
      const correctAns = currentTest.correctAnswers[i].trim().toUpperCase();
      if (stuAns === correctAns) {
        correctCount++;
      }
    }

    const earnedXp = correctCount * 10;

    // Update global student points
    setStudents(prev => prev.map(s => {
      if (s.id === student.id) {
        return {
          ...s,
          activePoints: (s.activePoints || 0) + earnedXp
        };
      }
      return s;
    }));

    // Update test status
    const updatedTests = testsList.map(t => {
      if (t.id === testId) {
        return {
          ...t,
          status: "passed",
          score: correctCount,
          earnedXp: earnedXp
        };
      }
      return t;
    });

    setTestsList(updatedTests);
    localStorage.setItem(`tests_list_stu_${student.id}`, JSON.stringify(updatedTests));

    triggerLocalToast(`Test yakunlandi! Siz ${correctCount}/${currentTest.questionCount} ta to'g'ri topdingiz va +${earnedXp} XP oldingiz! 🏆`, "success");
    setActiveTestId(null);
  };

  // Timer countdown for the active test
  useEffect(() => {
    if (!activeTestId) return;
    
    const interval = setInterval(() => {
      setTestTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          // Auto submit
          handleTestSubmit(activeTestId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [activeTestId, studentTestAnswers, testsList]);

  // Save Goal
  const handleSaveGoal = () => {
    if (!tempGoalText.trim()) return;
    setWeeklyGoal(tempGoalText.trim());
    localStorage.setItem(`goal_stu_${student.id}`, tempGoalText.trim());
    
    // Reward 5 XP for setting a goal
    setStudents(prev => prev.map(s => {
      if (s.id === student.id) {
        return { ...s, activePoints: (s.activePoints || 0) + 5 };
      }
      return s;
    }));

    setShowGoalModal(false);
    triggerLocalToast("Haftalik maqsad muvaffaqiyatli saqlandi! +5 XP 🚀", "success");
  };

  // Add a custom certificate
  const handleAddCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCertName.trim()) {
      triggerLocalToast("Sertifikat nomini kiriting!", "error");
      return;
    }

    const newId = `c_${Date.now()}`;
    const newCert = {
      id: newId,
      name: newCertName.trim(),
      date: new Date().toISOString().split('T')[0],
      image: newCertCustomFile || "", 
      type: newCertPreset
    };

    setCertificatesList(prev => [newCert, ...prev]);
    
    // Reward XP (+50 XP for uploading/adding a new certificate!)
    setStudents(prev => prev.map(s => {
      if (s.id === student.id) {
        return {
          ...s,
          activePoints: (s.activePoints || 0) + 50,
          certificates: (s.certificates || 0) + 1
        };
      }
      return s;
    }));

    // Reset fields
    setNewCertName("");
    setNewCertCustomFile(null);
    setShowCertUploadForm(false);
    triggerLocalToast("Yangi sertifikat muvaffaqiyatli saqlandi va +50 XP berildi! 🏆", "success");
  };

  const handleCertFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewCertCustomFile(reader.result as string);
        triggerLocalToast("Sertifikat rasmi muvaffaqiyatli yuklandi!", "success");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteCertificate = (id: string) => {
    setCertificatesList(prev => prev.filter(c => c.id !== id));
    setStudents(prev => prev.map(s => {
      if (s.id === student.id) {
        return {
          ...s,
          certificates: Math.max(0, (s.certificates || 1) - 1)
        };
      }
      return s;
    }));
    triggerLocalToast("Sertifikat muvaffaqiyatli o'chirildi", "info");
  };

  // Update Profile Name and Avatar Preset
  const handleUpdateProfile = () => {
    if (!editName.trim()) {
      triggerLocalToast("Ism bo'sh bo'lishi mumkin emas", "error");
      return;
    }

    setStudents(prev => prev.map(s => {
      if (s.id === student.id) {
        return {
          ...s,
          name: editName.trim(),
          avatar: selectedAvatar
        };
      }
      return s;
    }));

    triggerLocalToast("Profil ma'lumotlari yangilandi! ✨", "success");
  };

  // Drag-and-drop avatar upload simulation
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const randomPreset = AVATAR_PRESETS[Math.floor(Math.random() * AVATAR_PRESETS.length)];
      setSelectedAvatar(randomPreset);
      triggerLocalToast("Rasm muvaffaqiyatli yuklandi!", "success");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const randomPreset = AVATAR_PRESETS[Math.floor(Math.random() * AVATAR_PRESETS.length)];
      setSelectedAvatar(randomPreset);
      triggerLocalToast("Rasm muvaffaqiyatli yuklandi!", "success");
    }
  };

  // Data helpers
  const activeSchedules = schedules.filter(s => s.grade === selectedGradeFilter);
  const currentDaySchedule = activeSchedules.find(s => s.day === selectedDay);
  const weekDays = ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];

  // Rankings
  const sortedStudentsByXP = [...students].sort((a, b) => (b.activePoints || 0) - (a.activePoints || 0));
  
  // Student of the week is high XP student (let's use the actual top one)
  const studentOfTheWeek = sortedStudentsByXP[0] || student;

  const classmates = students.filter(s => s.grade === student.grade);
  const sortedClassmatesByXP = [...classmates].sort((a, b) => (b.activePoints || 0) - (a.activePoints || 0));

  const sortedStudentsByAttendance = [...students].sort((a, b) => (b.attendance || 0) - (a.attendance || 0));
  const sortedClassmatesByAttendance = [...classmates].sort((a, b) => (b.attendance || 0) - (a.attendance || 0));

  // If student is frozen, show full lock interface
  if (student.isFrozen) {
    return (
      <div className="w-full max-w-4xl bg-white rounded-3xl p-8 md:p-14 shadow-2xl border-2 border-rose-500 text-slate-800 flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden mx-auto my-12" id="frozen-ui">
        <div className="absolute top-0 right-0 w-48 h-48 bg-rose-50 rounded-full blur-3xl pointer-events-none translate-x-12 -translate-y-12" />
        
        <div className="relative z-10 space-y-6">
          <div className="w-24 h-24 bg-rose-50 border-2 border-rose-500 rounded-3xl flex items-center justify-center mx-auto shadow-lg shadow-rose-200">
            <ShieldAlert className="w-12 h-12 text-rose-600 animate-bounce" />
          </div>

          <h2 className="text-3xl font-display font-bold text-rose-600 tracking-tight uppercase">
            HISOBLARINGIZ MUZLATILDI
          </h2>

          <div className="bg-slate-50 rounded-2xl border border-rose-100 p-6 text-left space-y-4 max-w-xl mx-auto shadow-inner">
            <div className="flex gap-2.5 items-center text-rose-700 font-extrabold text-xs uppercase tracking-wider pb-2 border-b border-slate-200">
              <AlertOctagon className="w-4 h-4 shrink-0" />
              <span>Xavfsizlik tizimi va dars monitoringi</span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed font-semibold">
              Toshloq Ixtisoslashtirilgan Maktabi qoidalariga binoan, dars vaqtida platformadan tashqariga chiqish va chalg'ish qat'iyan taqiqlangan. Hisobingiz monitoring tizimi tomonidan muzlatildi.
            </p>

            <div className="bg-rose-50/70 p-4 rounded-xl space-y-2 text-[11px] font-mono border border-rose-100/50 text-slate-700">
              <div className="flex justify-between">
                <span>O'quvchi:</span>
                <strong className="text-slate-900">{student.name} ({student.grade} SINF)</strong>
              </div>
              <div className="flex justify-between">
                <span>Tizim holati:</span>
                <strong className="text-rose-600 uppercase font-bold">MUZLATILGAN (BLOK)</strong>
              </div>
              <div className="flex justify-between">
                <span>Izoh:</span>
                <strong className="text-rose-700 text-right">{student.freezeReason || "Dars vaqtida boshqa tabga yoki ilovaga o'tish"}</strong>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
            Hisobingizni qayta faollashtirish uchun maktab ma'muriyatiga yoki direktoringizga murojaat qiling.
          </p>

          <div className="pt-4 flex justify-center gap-3">
            <button
              onClick={onLogout}
              className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl transition-all cursor-pointer font-bold text-xs uppercase tracking-wider shadow-md shadow-rose-600/15"
            >
              Tizimdan chiqish
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden text-slate-950 font-sans " id="student-portal">
      
      {/* MOBILE DRAWER (SLIDE-OUT LEFT SIDEBAR) */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            />

            {/* Slide-out Sidebar Panel */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative flex flex-col w-[260px] md:w-[280px] bg-[#a5b4fc] text-slate-950 h-full justify-between shadow-md border-r border-slate-200/40 z-50"
            >
              <div className="flex flex-col flex-grow overflow-y-auto">
                {/* Brand Logo Header */}
                <div className="p-6 border-b border-slate-100 bg-white flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-indigo-950 rounded-xl p-1 flex items-center justify-center border-2 border-amber-400/60 shadow-md shrink-0">
                      <AgencyLogo size={32} />
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-xs tracking-wider uppercase leading-none text-slate-950">Toshloq IM</h2>
                      <span className="text-[10px] text-slate-700 font-extrabold uppercase mt-1 block">O'quvchi Tizimi</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-1.5 rounded-lg bg-white text-slate-950 border border-slate-200/80 hover:bg-indigo-50 text-indigo-700 font-semibold transition-all cursor-pointer shadow-md"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Nav List */}
                <nav className="p-4 space-y-2.5">
                  <span className="text-[10px] font-bold text-slate-900 uppercase tracking-widest px-3 block mb-2">ASOSIY MENYU</span>
                  {[
                    { id: "dashboard", label: "Boshqaruv paneli", icon: LayoutDashboard },
                    { id: "education", label: "O'quv qismi", icon: BookOpenCheck },
                    { id: "games", label: "O'yinlar markazi", icon: Gamepad2 },
                    { id: "leagues", label: "Ligalar Tizimi", icon: Shield },
                    { id: "leaderboard", label: "Reyting & Yutuqlar", icon: TrendingUp },
                    { id: "certificates", label: "Sertifikatlar", icon: Award },
                    { id: "profile", label: "Profil Sozlamalari", icon: User }
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveTab(tab.id as any);
                          setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer border-2 ${
                          isActive
                            ? "bg-white text-slate-950 border-slate-200/60 shadow-md"
                            : "text-slate-950 border-transparent hover:border-slate-200/60 hover:bg-white/50"
                        }`}
                      >
                        <Icon className="w-5 h-5 shrink-0 text-slate-950" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Footer info & Logout */}
              <div className="p-4 border-t border-slate-100 bg-white/40 flex items-center justify-between gap-3 font-bold">
                <div className="flex items-center gap-3 min-w-0">
                  {renderAvatar(student.name, selectedAvatar, "w-10 h-10 rounded-xl border border-slate-200 shadow-sm shrink-0")}
                  <div className="min-w-0">
                    <p className="font-extrabold text-xs text-slate-950 truncate leading-tight">{student.name}</p>
                    <p className="text-[10px] text-slate-700 font-extrabold uppercase mt-0.5">{student.grade} SINF</p>
                  </div>
                </div>

                <button
                  onClick={onLogout}
                  className="p-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold uppercase transition-all shadow-md shrink-0 cursor-pointer"
                  title="Tizimdan chiqish"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* SIDEBAR NAVIGATION - Strictly identical styled like Director's */}
      <aside className="hidden lg:flex flex-col w-[260px] md:w-[280px] bg-[#a5b4fc] text-slate-950 shrink-0 h-full justify-between shadow-md border-r border-slate-200/40 z-30">
        <div className="flex flex-col flex-grow overflow-y-auto">
          {/* Brand Logo Header */}
          <div className="p-6 border-b border-slate-100 bg-white flex items-center justify-between" id="sb-branding">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-950 rounded-xl p-1 flex items-center justify-center border-2 border-amber-400/60 shadow-md shrink-0">
                <AgencyLogo size={36} />
              </div>
              <div>
                <h2 className="font-display font-bold text-xs tracking-wider uppercase leading-none text-slate-950">Toshloq IM</h2>
                <span className="text-[10px] text-slate-700 font-extrabold uppercase mt-1 block">O'quvchi Tizimi</span>
              </div>
            </div>
          </div>

          {/* Nav List */}
          <nav className="p-4 space-y-2.5" id="student-sidebar-menu">
            <span className="text-[10px] font-bold text-slate-900 uppercase tracking-widest px-3 block mb-2">ASOSIY MENYU</span>
            {[
              { id: "dashboard", label: "Boshqaruv paneli", icon: LayoutDashboard },
              { id: "education", label: "O'quv qismi", icon: BookOpenCheck },
              { id: "games", label: "O'yinlar markazi", icon: Gamepad2 },
              { id: "leagues", label: "Ligalar Tizimi", icon: Shield },
              { id: "leaderboard", label: "Reyting & Yutuqlar", icon: TrendingUp },
              { id: "certificates", label: "Sertifikatlar", icon: Award },
              { id: "profile", label: "Profil Sozlamalari", icon: User }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer border-2 ${
                    isActive
                      ? "bg-white text-slate-950 border-slate-200/60 shadow-md"
                      : "text-slate-950 border-transparent hover:border-slate-200/60 hover:bg-white/50"
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0 text-slate-950" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer info & Logout */}
        <div className="p-4 border-t border-slate-100 bg-white/40 flex items-center justify-between gap-3 font-bold" id="student-sidebar-footer">
          <div className="flex items-center gap-3 min-w-0">
            {renderAvatar(student.name, selectedAvatar, "w-10 h-10 rounded-xl border border-slate-200 shadow-sm shrink-0")}
            <div className="min-w-0">
              <p className="font-extrabold text-xs text-slate-950 truncate leading-tight">{student.name}</p>
              <p className="text-[10px] text-slate-700 font-extrabold uppercase mt-0.5">{student.grade} SINF</p>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="p-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold uppercase transition-all shadow-md shrink-0 cursor-pointer"
            title="Tizimdan chiqish"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* CENTER WORKSPACE */}
      <div className="flex-grow flex flex-col min-w-0 h-full overflow-hidden">
        
        {/* COMPACT TOP PROFILE NAVBAR */}
        <header className="bg-white border-b-[4px] border-slate-200/60 px-3 py-2.5 sm:px-6 sm:py-4 flex items-center justify-between z-10 shrink-0 shadow-sm gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            {/* Hamburger menu button for mobile drawer */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 sm:p-2 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 rounded-xl text-slate-950 cursor-pointer transition-colors shrink-0"
              id="student-mobile-hamburger"
            >
              <Menu className="w-4 h-4" />
            </button>

            {/* Ortga button matching screen design */}
            <button 
              onClick={() => setActiveTab("dashboard")}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-slate-200/80 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-md"
            >
              <span>Ortga</span>
            </button>

            <h2 className="text-xs sm:text-sm font-display font-bold text-slate-950 uppercase tracking-wider truncate">
              {activeTab === "dashboard" && "Boshqaruv paneli"}
              {activeTab === "leagues" && "Ligalar Tizimi"}
              {activeTab === "education" && "O'quv qismi"}
              {activeTab === "games" && "O'yinlar markazi"}
              {activeTab === "leaderboard" && "Reyting & Yutuqlar"}
              {activeTab === "certificates" && "Sertifikatlar"}
              {activeTab === "profile" && "Sozlamalar"}
            </h2>

            {/* Active Focus Mode alert */}
            {isFocusModeCurrentlyActive() && (
              <div className="hidden sm:flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-150 text-rose-600 text-[9px] font-bold uppercase tracking-wider animate-pulse ml-2 shrink-0">
                <Lock className="w-3 h-3" />
                <span>Fokus Rejimi</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Fullscreen Mode Button */}
            <button
              onClick={toggleFullscreen}
              title={isFullscreen ? "To'liq ekrandan chiqish" : "To'liq ekran rejimiga o'tish"}
              className="p-1.5 sm:p-2 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 rounded-xl text-slate-950 transition-colors cursor-pointer shadow-md flex items-center justify-center shrink-0"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4 text-indigo-600" />
              ) : (
                <Maximize2 className="w-4 h-4 text-slate-700" />
              )}
            </button>

            {/* XP and Level Status Pill matching exactly screen */}
            <div className="bg-indigo-50 border border-slate-200/80 rounded-xl px-2.5 py-1 flex items-center gap-1.5 sm:gap-2 shadow-md">
              <span className="w-4 h-4 sm:w-5 sm:h-5 bg-indigo-650 text-white text-[9px] sm:text-[10px] font-bold rounded-lg flex items-center justify-center border border-slate-200/60 shrink-0">
                {levelInfo.level}
              </span>
              <div className="flex items-center gap-1 text-[11px] sm:text-xs font-bold text-slate-950">
                <StarIcon className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                <span>{student.activePoints || 0} XP</span>
              </div>
              <div className="hidden sm:flex items-center gap-0.5 text-xs text-rose-500 font-bold border-l border-slate-100 pl-2">
                <Flame className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                <span>1</span>
              </div>
            </div>

            {/* Notification bell */}
            <div className="hidden sm:flex items-center gap-2.5">
              <button className="p-2 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 rounded-xl text-slate-950 transition-colors cursor-pointer relative shadow-md">
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full border border-slate-200/60" />
              </button>
            </div>

            {/* Small info text */}
            <div className="hidden md:block text-right">
              <p className="text-xs font-bold text-slate-950 leading-none uppercase tracking-wide">{student.name}</p>
              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block mt-1">O'quvchi</span>
            </div>

            {renderAvatar(student.name, selectedAvatar, "w-8 h-8 sm:w-9 sm:h-9 rounded-xl border border-slate-200/80 shadow-md shrink-0")}
          </div>
        </header>

        {/* SCROLLABLE CONTENT BODY */}
        <main className="flex-grow overflow-y-auto p-6 space-y-6">
          
          {/* TOAST */}
          <AnimatePresence>
            {toastMessage && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                className={`fixed top-5 right-5 z-55 flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200/80 shadow-md text-xs font-bold leading-none ${
                  toastMessage.type === "success"
                    ? "bg-[#4ade80] text-slate-950"
                    : toastMessage.type === "error"
                    ? "bg-[#fca5a5] text-slate-950"
                    : "bg-[#a5b4fc] text-slate-950"
                }`}
              >
                <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
                <span>{toastMessage.text}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* TAB 1: BOSHQRUV PANEL (DASHBOARD) - MATCHES SCREEN DESIGNS PRECISELY */}
          {activeTab === "dashboard" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              {/* Welcome Title */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3" id="welcome-title">
                <div>
                  <h1 className="text-xl md:text-2xl font-display font-bold text-slate-950 uppercase tracking-wider">
                    Salom, {student.name || "Biloliddin Akramov"}!
                  </h1>
                  <p className="text-xs text-slate-500 font-extrabold uppercase mt-1">Sizning bugungi faoliyatlar va dars jadvali tayyor.</p>
                </div>
              </div>

              {/* ACTION BANNERS - STACKED VERTICALLY IN FULL WIDTH */}
              <div className="space-y-4" id="dashboard-hero-banners">
                
                {/* Banner 2: HAFTA O'QUVCHISI (Gold & Rose Majestic Banner) */}
                <div className="bg-gradient-to-r from-amber-300 via-orange-350 to-rose-350 rounded-2xl p-6 text-slate-950 flex flex-col md:flex-row items-center justify-between gap-5 border border-slate-100 shadow-md relative overflow-hidden transition-all duration-300">
                  <div className="flex flex-col sm:flex-row items-center gap-5 relative z-10 text-center sm:text-left min-w-0 flex-grow">
                    <div className="relative">
                      <img
                        src={studentOfTheWeek.avatar || "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80"}
                        alt={studentOfTheWeek.name}
                        className="w-16 h-16 rounded-xl object-cover border border-slate-100 shrink-0 shadow-md"
                      />
                      <span className="absolute -top-2.5 -right-2.5 bg-indigo-600 text-white shadow-lg shadow-indigo-500/10 p-1 rounded-lg shadow-md border border-slate-200/80">
                        <Trophy className="w-4 h-4 fill-yellow-600 text-slate-950" />
                      </span>
                    </div>

                    <div className="min-w-0 space-y-1">
                      <span className="text-[9px] font-bold bg-white text-slate-950 border border-slate-200/80 px-2.5 py-0.5 rounded-md uppercase tracking-wider block w-fit mx-auto sm:mx-0">
                        Hafta O'quvchisi • {studentOfTheWeek.grade} SINF
                      </span>
                      <h4 className="text-base md:text-lg font-display font-bold truncate tracking-tight uppercase text-slate-950">
                        {studentOfTheWeek.name}
                      </h4>
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-1.5 text-xs font-bold text-slate-900">
                        <span className="flex items-center gap-1 bg-white/70 border border-slate-200/80 px-2.5 py-1 rounded-lg">
                          <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                          {Math.floor((studentOfTheWeek.attendance || 90) / 10) + 2}-kunlik streak
                        </span>
                        <span className="flex items-center gap-1 bg-white/70 border border-slate-200/80 px-2.5 py-1 rounded-lg">
                          <Award className="w-3.5 h-3.5 text-indigo-700" />
                          {studentOfTheWeek.certificates || 0} ta sertifikat
                        </span>
                        <span className="flex items-center gap-1 bg-white/70 border border-slate-200/80 px-2.5 py-1 rounded-lg">
                          <StarIcon className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          {studentOfTheWeek.activePoints || 0} XP
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => triggerLocalToast(`Tabrik va sovg'a ${studentOfTheWeek.name}ga muvaffaqiyatli yuborildi! 🎁`, "success")}
                    className="w-full md:w-auto px-6 py-3 bg-white hover:bg-yellow-100 border border-slate-200/80 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-md shrink-0 flex items-center justify-center gap-2 z-10"
                  >
                    <span>Tabriklash 🎁</span>
                    <ArrowRight className="w-4 h-4 text-slate-950" />
                  </button>
                </div>

                {/* Banner 3: Sizda 1 ta ochiq test bor (Indigo-Purple) */}
                <div className="bg-[#a5b4fc] rounded-2xl p-5 text-slate-950 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-100 shadow-md relative overflow-hidden transition-all duration-300">
                  <div className="flex items-center gap-4 relative z-10 text-left min-w-0 flex-grow">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-slate-200/80 shrink-0">
                      <BookOpen className="w-6 h-6 text-indigo-650" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm md:text-base font-display font-bold text-slate-950 uppercase tracking-tight">
                        Sizda 1 ta ochiq test bor
                      </h4>
                      <p className="text-xs text-slate-900 font-extrabold mt-0.5 leading-relaxed">
                        Hoziroq ishlab, natijangizni oshiring
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab("education")}
                    className="w-full sm:w-auto px-5 py-2.5 bg-white hover:bg-yellow-100 border border-slate-200/80 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 shrink-0 z-10 shadow-md"
                  >
                    <span>Testlarga o'tish</span>
                    <ArrowRight className="w-4 h-4 text-slate-950" />
                  </button>
                </div>

                {/* Banner 4: Kunlik Challenge (Amber/Yellow-Orange) */}
                <div className="bg-gradient-to-r from-amber-300 to-yellow-300 rounded-2xl p-5 text-slate-950 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-100 shadow-md relative overflow-hidden transition-all duration-300">
                  <div className="flex items-center gap-4 relative z-10 text-left min-w-0 flex-grow">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-slate-200/80 shrink-0">
                      <Flame className="w-6 h-6 text-amber-650 fill-amber-500" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm md:text-base font-display font-bold text-slate-950 uppercase tracking-tight">
                        Kunlik Mix-Challenge (Tezkor Sinov)
                      </h4>
                      <p className="text-xs text-slate-900 font-extrabold mt-0.5 leading-relaxed">
                        {isChallengeFullyCompleted 
                          ? "Siz bugungi barcha 5 ta savolga javob berdingiz. Natijalarni ko'ring!" 
                          : "Aralash fanlardan 5 ta qiziqarli tezkor savol! To'g'ri javoblar uchun +25 XP gacha jamg'aring."}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setCurrentChallengeIndex(0);
                      setIsChallengeModalOpen(true);
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 bg-white hover:bg-yellow-100 border border-slate-200/80 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 shrink-0 z-10 shadow-md"
                  >
                    <span>{isChallengeFullyCompleted ? "Natijalarni ko'rish" : "BOSHLASH"}</span>
                    <ArrowRight className="w-4 h-4 text-slate-950" />
                  </button>
                </div>

                {/* Banner 5: Haftalik Maqsad (Pink/Rose) */}
                <div className="bg-[#fda4af] rounded-2xl p-5 text-slate-950 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-100 shadow-md relative overflow-hidden transition-all duration-300">
                  <div className="flex items-center gap-4 relative z-10 text-left min-w-0 flex-grow">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-slate-200/80 shrink-0">
                      <Target className="w-6 h-6 text-rose-600" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm md:text-base font-display font-bold text-slate-950 uppercase tracking-tight">
                        Haftalik Maqsad
                      </h4>
                      <p className="text-xs text-slate-900 font-extrabold mt-0.5 leading-relaxed">
                        {weeklyGoal 
                          ? `Joriy maqsadli rejangiz: "${weeklyGoal}"` 
                          : "Bu hafta uchun hali maqsad qo'ymadingiz. Rivojlanish ko'rsatkichingiz uchun maqsad qo'ying!"}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setTempGoalText(weeklyGoal || "");
                      setShowGoalModal(true);
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 bg-white hover:bg-yellow-100 border border-slate-200/80 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 shrink-0 z-10 shadow-md"
                  >
                    <span>{weeklyGoal ? "O'zgartirish" : "Maqsad qo'yish"}</span>
                    <ArrowRight className="w-4 h-4 text-slate-950" />
                  </button>
                </div>

              </div>

              {/* STATS CARDS ROW (4 Cards) */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4" id="dashboard-stats-cards">
                
                {/* 1. O'zlashtirilayotgan barcha fanlar */}
                <div className="bg-white border border-slate-100 rounded-2xl p-3 sm:p-5 shadow-sm flex items-center gap-2.5 sm:gap-4 transition-all min-w-0">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 bg-indigo-50 text-indigo-950 rounded-xl flex items-center justify-center border border-slate-200/80 shrink-0">
                    <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0 flex-grow">
                    <span className="text-[10px] sm:text-xs text-slate-500 font-extrabold uppercase tracking-tight sm:tracking-wider block truncate">O'zlashtirish</span>
                    <strong className="text-xs sm:text-sm font-display font-bold text-slate-950 block truncate">
                      {(() => {
                        const studentSchedules = schedules.filter(s => s.grade === student.grade);
                        const subjectSet = new Set<string>();
                        studentSchedules.forEach(s => {
                          if (s.lessons) {
                            s.lessons.forEach(l => {
                              if (l && l.trim()) subjectSet.add(l.trim());
                            });
                          }
                        });
                        return subjectSet.size || 6;
                      })()} ta fan
                    </strong>
                  </div>
                </div>

                {/* 2. Davomat */}
                <div className="bg-white border border-slate-100 rounded-2xl p-3 sm:p-5 shadow-sm flex items-center gap-2.5 sm:gap-4 transition-all min-w-0">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 bg-emerald-50 text-emerald-950 rounded-xl flex items-center justify-center border border-slate-200/80 shrink-0">
                    <CalendarDays className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0 flex-grow">
                    <span className="text-[10px] sm:text-xs text-slate-500 font-extrabold uppercase tracking-tight sm:tracking-wider block truncate">Davomat</span>
                    <strong className="text-xs sm:text-base font-display font-bold text-slate-950 block">{student.attendance || 95}%</strong>
                  </div>
                </div>

                {/* 3. O'zlashtirish */}
                <div className="bg-white border border-slate-100 rounded-2xl p-3 sm:p-5 shadow-sm flex items-center gap-2.5 sm:gap-4 transition-all min-w-0">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 bg-cyan-50 text-cyan-950 rounded-xl flex items-center justify-center border border-slate-200/80 shrink-0">
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0 flex-grow">
                    <span className="text-[10px] sm:text-xs text-slate-500 font-extrabold uppercase tracking-tight sm:tracking-wider block truncate">O'rtacha ball</span>
                    <strong className="text-xs sm:text-base font-display font-bold text-slate-950 block">88%</strong>
                  </div>
                </div>

                {/* 4. Ishlangan testlar */}
                <div className="bg-white border border-slate-100 rounded-2xl p-3 sm:p-5 shadow-sm flex items-center gap-2.5 sm:gap-4 transition-all min-w-0">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 bg-amber-50 text-amber-950 rounded-xl flex items-center justify-center border border-slate-200/80 shrink-0">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0 flex-grow">
                    <span className="text-[10px] sm:text-xs text-slate-500 font-extrabold uppercase tracking-tight sm:tracking-wider block truncate">Testlar</span>
                    <strong className="text-xs sm:text-base font-display font-bold text-slate-950 block">70 ta</strong>
                  </div>
                </div>

              </div>

              {/* BENTO GRID LAYOUT */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                
                {/* Left Block (xl:col-span-2) - Sinfdoshlar Reytingi (STRETCHED) */}
                <div className="xl:col-span-2 space-y-6">
                  
                  {/* Group Leaderboard (Sinfdoshlar) */}
                  <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-md space-y-5">
                    <div className="border-b border-slate-200/80 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                      <div>
                        <h4 className="font-display font-bold text-sm text-slate-950 uppercase tracking-wider">Sinfdoshlar Reytingi</h4>
                        <p className="text-xs text-slate-500 font-extrabold uppercase mt-0.5">{student.grade} sinfidagi o'quvchilar ko'rsatkichlari</p>
                      </div>
                      
                      {/* Sub Tabs for dashboard classmates ranking (XP, Streak, Certificates) */}
                      <div className="flex p-1 bg-slate-100 rounded-xl border border-slate-200/80 self-start sm:self-center shrink-0 shadow-md">
                        {(["xp", "streak", "certificates"] as const).map((tab) => (
                          <button
                            key={tab}
                            onClick={() => setDashboardClassmatesTab(tab)}
                            className={`px-3.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                              dashboardClassmatesTab === tab
                                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/10 border border-slate-200/60 font-bold shadow-sm"
                                : "text-slate-500 hover:text-slate-850"
                            }`}
                          >
                            {tab === "xp" && "Faollik (XP)"}
                            {tab === "streak" && "Davomat Streak"}
                            {tab === "certificates" && "Sertifikatlar"}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                      {(() => {
                        let sortedList = [...classmates];
                        if (dashboardClassmatesTab === "xp") {
                          sortedList.sort((a, b) => (b.activePoints || 0) - (a.activePoints || 0));
                        } else if (dashboardClassmatesTab === "streak") {
                          sortedList.sort((a, b) => (b.attendance || 0) - (a.attendance || 0));
                        } else {
                          sortedList.sort((a, b) => (b.certificates || 0) - (a.certificates || 0));
                        }

                        return sortedList.map((stu, index) => {
                          const isMe = stu.id === student.id;
                          return (
                            <div
                              key={stu.id}
                              className={`flex items-center justify-between p-4 rounded-xl border border-slate-200/80 transition-all ${
                                isMe
                                  ? "bg-indigo-50 shadow-md ring-1 ring-indigo-500/10"
                                  : "bg-slate-50/50 hover:bg-slate-100"
                              }`}
                            >
                              <div className="flex items-center gap-3.5 min-w-0">
                                <span className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 border border-slate-200/80 ${
                                  index === 0 ? "bg-amber-300 text-slate-950" :
                                  index === 1 ? "bg-slate-300 text-slate-950" :
                                  index === 2 ? "bg-orange-300 text-slate-950" :
                                  "bg-white text-slate-500"
                                }`}>
                                  {index + 1}
                                </span>
                                <img
                                  src={stu.avatar || AVATAR_PRESETS[index % AVATAR_PRESETS.length]}
                                  alt={stu.name}
                                  className="w-10 h-10 rounded-xl object-cover border border-slate-200/80 shrink-0"
                                />
                                <div className="min-w-0">
                                  <span className={`text-xs block truncate uppercase ${isMe ? "font-bold text-slate-950" : "font-bold text-slate-800"}`}>
                                    {stu.name} {isMe && <span className="text-[8px] bg-indigo-650 text-white font-extrabold px-1 py-0.5 rounded ml-1 border border-slate-200/60 shadow-md">Siz</span>}
                                  </span>
                                  <span className="text-[9px] text-slate-500 font-extrabold block mt-0.5 uppercase tracking-wider">
                                    {dashboardClassmatesTab === "xp" && "Reyting ballari"}
                                    {dashboardClassmatesTab === "streak" && "Attendance streak"}
                                    {dashboardClassmatesTab === "certificates" && "Tasdiqlangan sertifikatlar"}
                                  </span>
                                </div>
                              </div>
                              
                              <div className="text-right shrink-0 ml-1">
                                {dashboardClassmatesTab === "xp" && (
                                  <span className="text-xs font-bold text-slate-950 font-mono bg-indigo-100 px-2.5 py-1 rounded-lg border border-slate-200/80 shadow-md">
                                    {stu.activePoints || 0} XP
                                  </span>
                                )}
                                {dashboardClassmatesTab === "streak" && (
                                  <div className="flex items-center gap-1.5 bg-rose-100 border border-slate-200/80 px-2 py-0.5 rounded-lg shadow-md">
                                    <span className="text-[10px] font-bold text-slate-950 font-mono">
                                      {Math.floor((stu.attendance || 90) / 10) + 2} streak
                                    </span>
                                    <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                                  </div>
                                )}
                                {dashboardClassmatesTab === "certificates" && (
                                  <div className="flex items-center gap-1 bg-amber-100 border border-slate-200/80 px-2.5 py-1 rounded-lg shadow-md">
                                    <span className="text-xs font-bold text-slate-950 font-mono">
                                      {stu.certificates || 0}
                                    </span>
                                    <Trophy className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        });
                      })()}
                    </div>
                  </div>

                </div>

                {/* Right Block (xl:col-span-1) - Bugungi Dars Jadvali */}
                <div className="xl:col-span-1 space-y-6">
                  
                  {/* BUGUNGI DARS MASHG'ULOTLARI */}
                  <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-md space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-200/80 pb-3">
                      <div>
                        <h4 className="font-display font-bold text-sm text-slate-950 uppercase tracking-wider">Bugungi Dars Jadvali</h4>
                        <p className="text-xs text-slate-500 font-extrabold uppercase mt-0.5">
                          {(() => {
                            const days = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
                            return days[new Date().getDay()] === "Yakshanba" ? "Dushanba (Ertangi darslar)" : days[new Date().getDay()];
                          })()} kuni uchun jadval
                        </p>
                      </div>
                      <span className="text-xs font-bold bg-indigo-50 border border-slate-200/80 text-indigo-950 px-3 py-1 rounded-xl shadow-md">
                        {(() => {
                          const days = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
                          const todayName = days[new Date().getDay()];
                          const activeDay = todayName === "Yakshanba" ? "Dushanba" : todayName;
                          const activeSchedules = schedules.filter(s => s.grade === student.grade);
                          const sch = activeSchedules.find(s => s.day === activeDay);
                          return sch ? sch.lessons.length : 0;
                        })()} ta dars
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {(() => {
                        const days = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
                        const todayName = days[new Date().getDay()];
                        const activeDay = todayName === "Yakshanba" ? "Dushanba" : todayName;
                        const activeSchedules = schedules.filter(s => s.grade === student.grade);
                        const sch = activeSchedules.find(s => s.day === activeDay);

                        if (sch && sch.lessons.length > 0) {
                          return sch.lessons.map((les, idx) => (
                            <div key={idx} className="bg-slate-50 hover:bg-slate-100 transition-all border border-slate-200/80 p-3 rounded-xl flex justify-between items-center shadow-md">
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="w-7 h-7 bg-indigo-50 border border-slate-200/80 text-indigo-950 rounded-lg flex items-center justify-center text-xs font-bold shrink-0">
                                  {idx + 1}
                                </span>
                                <span className="text-xs font-bold text-slate-950 truncate uppercase">{les}</span>
                              </div>
                              
                              <span className="text-[10px] text-slate-950 font-mono flex items-center gap-1 font-bold shrink-0 ml-2 bg-yellow-100 border border-slate-200/60 px-1.5 py-0.5 rounded-md">
                                <Clock className="w-3.5 h-3.5 text-slate-950" />
                                {
                                  idx === 0 ? "08:30" :
                                  idx === 1 ? "09:25" :
                                  idx === 2 ? "10:25" :
                                  idx === 3 ? "11:20" :
                                  idx === 4 ? "12:15" :
                                  idx === 5 ? "13:10" :
                                  idx === 6 ? "14:05" :
                                  idx === 7 ? "15:00" : "15:50"
                                }
                              </span>
                            </div>
                          ));
                        } else {
                          return (
                            <div className="text-center py-8 bg-slate-50 border-2 border-dashed border-slate-200/60 rounded-xl text-slate-500 font-extrabold text-xs uppercase tracking-wider">
                              Bugun uchun dars jadvali kiritilmagan.
                            </div>
                          );
                        }
                      })()}
                    </div>
                  </div>

                </div>

              </div>

            </motion.div>
          )}

          {/* TAB 2: O'QUV QISMI (EDUCATION) - INTERACTIVE TESTS & WEEKLY SCHEDULE */}
          {activeTab === "education" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              {/* INTERACTIVE TESTS SECTION */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
                <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                  <div>
                    <h4 className="font-display font-bold text-base text-slate-800 uppercase tracking-wider flex items-center gap-2">
                      <BookOpenCheck className="w-5 h-5 text-indigo-600" />
                      O'qituvchilar tomonidan yuklangan testlar
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">Ustozlar yuklagan test savollari yoki rasmli test materiallari bo'yicha imtihon topshiring.</p>
                  </div>
                  <span className="text-xs font-bold bg-indigo-50 text-indigo-600 px-3.5 py-1.5 rounded-xl border border-indigo-100 self-start sm:self-center">
                    {testsList.filter(t => t.status === "not_started").length} ta topshirilmagan test bor
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {testsList.map((test, idx) => {
                    const isPassed = test.status === "passed";
                    
                    // Distinct, elegant, modern light-tint gradient backgrounds (completely borderless, no dark/black outlines)
                    const bgGradients = [
                      "bg-gradient-to-br from-indigo-50 via-purple-50/30 to-indigo-50/20 shadow-md shadow-indigo-100/30 hover:shadow-xl hover:shadow-indigo-200/40 hover:-translate-y-0.5",
                      "bg-gradient-to-br from-emerald-50 via-teal-50/30 to-cyan-50/20 shadow-md shadow-emerald-100/30 hover:shadow-xl hover:shadow-emerald-200/40 hover:-translate-y-0.5",
                      "bg-gradient-to-br from-amber-50 via-orange-50/30 to-yellow-50/20 shadow-md shadow-amber-100/30 hover:shadow-xl hover:shadow-amber-200/40 hover:-translate-y-0.5",
                      "bg-gradient-to-br from-rose-50 via-pink-50/30 to-fuchsia-50/20 shadow-md shadow-rose-100/30 hover:shadow-xl hover:shadow-rose-200/40 hover:-translate-y-0.5",
                    ];
                    const cardBg = bgGradients[idx % bgGradients.length];

                    return (
                      <div
                        key={test.id}
                        className={`rounded-3xl p-6 transition-all duration-300 flex flex-col justify-between gap-5 border-none relative overflow-hidden ${
                          isPassed
                            ? "bg-gradient-to-br from-emerald-50/80 to-teal-50/80 opacity-95 shadow-sm"
                            : cardBg
                        }`}
                      >
                        {/* Decorative background visual blob */}
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/20 rounded-full blur-2xl pointer-events-none" />

                        <div className="space-y-4">
                          <div className="flex justify-between items-center gap-2">
                            <span className="text-[10px] font-bold bg-white/70 backdrop-blur-sm text-slate-800 px-3 py-1.5 rounded-xl border border-slate-100/80 uppercase tracking-wider shadow-xs">
                              {test.subject}
                            </span>
                            {isPassed ? (
                              <span className="text-[10px] font-bold bg-emerald-600 text-white px-3 py-1.5 rounded-xl uppercase tracking-wider flex items-center gap-1 shadow-xs">
                                <Check className="w-3.5 h-3.5" />
                                Topshirildi
                              </span>
                            ) : (
                              <span className="text-[10px] font-bold bg-white/90 text-amber-700 px-3 py-1.5 rounded-xl border border-amber-100/50 uppercase tracking-wider shadow-xs">
                                {test.timeLimit} daqiqa
                              </span>
                            )}
                          </div>

                          <div className="space-y-1">
                            <h5 className="text-sm font-bold text-slate-800 leading-relaxed font-display">
                              {test.title}
                            </h5>
                            <p className="text-xs text-slate-500 font-semibold flex items-center gap-1.5">
                              <span className="text-slate-400 font-bold">O'qituvchi:</span>
                              <span className="text-indigo-650 font-bold">{test.teacher}</span>
                            </p>
                          </div>

                          <p className="text-xs text-slate-650 leading-relaxed font-semibold bg-white/70 backdrop-blur-sm border border-white/50 p-4 rounded-2xl shadow-xs">
                            {test.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-4 pt-3.5 border-t border-slate-200/30 mt-1 z-10">
                          <div className="text-xs text-slate-500 font-bold">
                            Savollar soni: <span className="text-slate-800 font-bold font-mono bg-white/60 px-2 py-0.5 rounded-lg border border-slate-100">{test.questionCount} ta</span>
                          </div>

                          {isPassed ? (
                            <div className="text-right">
                              <div className="text-xs font-bold text-emerald-700 font-mono bg-white/80 px-2.5 py-1 rounded-xl shadow-xs border border-emerald-100 inline-block">
                                {test.score}/{test.questionCount} To'g'ri
                              </div>
                              <div className="text-[10px] font-bold text-emerald-800/85 mt-1">
                                +{test.earnedXp} XP yutdingiz
                              </div>
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                setActiveTestId(test.id);
                                setTestTimeLeft(test.timeLimit * 60);
                                // Initialize empty answers
                                const emptyAns: Record<string, string> = {};
                                for (let i = 0; i < test.questionCount; i++) {
                                  emptyAns[`q_${i}`] = "";
                                }
                                setStudentTestAnswers(emptyAns);
                                triggerLocalToast(`${test.title} boshlandi! Omad yor bo'lsin! 🚀`, "info");
                              }}
                              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md shadow-indigo-600/10 transition-all flex items-center gap-2 shrink-0"
                            >
                              <span>Testni boshlash</span>
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* HAFTALIK DARS JADVALI (MOVED TO BOTTOM AS REQUESTED) */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-800 uppercase tracking-wider flex items-center gap-2">
                      <CalendarDays className="w-5 h-5 text-indigo-600" />
                      Haftalik Dars Jadvali
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">Direktor va o'qituvchilar tomonidan belgilangan dars mashg'ulotlari.</p>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-center">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Sinfni ko'ring:</label>
                    <select
                      value={selectedGradeFilter}
                      onChange={(e) => setSelectedGradeFilter(e.target.value)}
                      className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                    >
                      <option value="11-A">11-A SINF</option>
                      <option value="9-A">9-A SINF</option>
                      <option value="10-B">10-B SINF</option>
                    </select>
                  </div>
                </div>

                {/* Day selector buttons */}
                <div className="flex flex-wrap gap-1.5 pt-1" id="days-tabs">
                  {weekDays.map((day) => (
                    <button
                      key={day}
                      onClick={() => setSelectedDay(day)}
                      className={`px-3.5 py-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                        selectedDay === day
                          ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10"
                          : "bg-slate-50 border border-slate-100 text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>

                {/* Lesson rows list */}
                <div className="space-y-2.5 pt-2">
                  {currentDaySchedule && currentDaySchedule.lessons.length > 0 ? (
                    currentDaySchedule.lessons.map((les, idx) => (
                      <div key={idx} className="bg-slate-50 hover:bg-slate-100/50 transition-all border border-slate-150 p-3.5 rounded-2xl flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <span className="w-7 h-7 bg-indigo-50 border border-indigo-150 text-indigo-600 rounded-xl flex items-center justify-center text-xs font-bold">
                            {idx + 1}
                          </span>
                          <span className="text-xs font-bold text-slate-800">{les}</span>
                        </div>
                        
                        <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1 font-bold">
                          <Clock className="w-3.5 h-3.5 text-slate-300" />
                          {
                            idx === 0 ? "08:30" :
                            idx === 1 ? "09:25" :
                            idx === 2 ? "10:25" :
                            idx === 3 ? "11:20" :
                            idx === 4 ? "12:15" :
                            idx === 5 ? "13:10" :
                            idx === 6 ? "14:05" :
                            idx === 7 ? "15:00" : "15:50"
                          }
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 bg-slate-50 border border-slate-200 border-dashed rounded-2xl text-slate-400 font-bold text-xs italic">
                      {selectedDay} kuni uchun dars jadvali kiritilmagan.
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: REYTING VA YUTUQLAR (LEADERBOARD) - FULL DETAILED RATINGS */}
          {activeTab === "leaderboard" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
                
                {/* Header section with switchers */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-800 uppercase tracking-wider">O'quvchilar Reytingi</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Maktabdagi barcha o'quvchilar va sinflarning faollik reytingi jurnali.</p>
                  </div>

                  {/* Leaderboard Scope Selection: Sinf reytingi vs Umumiy maktab */}
                  <div className="flex p-1 bg-slate-100 rounded-2xl border border-slate-200">
                    <button
                      onClick={() => setLeaderboardScope("class")}
                      className={`px-3.5 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        leaderboardScope === "class"
                          ? "bg-white text-[#1e1b4b] shadow-sm"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      Sinf Reytingi ({student.grade})
                    </button>
                    <button
                      onClick={() => setLeaderboardScope("school")}
                      className={`px-3.5 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        leaderboardScope === "school"
                          ? "bg-white text-[#1e1b4b] shadow-sm"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      Umumiy Maktab
                    </button>
                  </div>
                </div>

                {/* Sub-tabs for Rating metric: XP | Attendance | Streak | Badges */}
                <div className="flex flex-wrap gap-2" id="leaderboard-tabs">
                  {[
                    { id: "xp", label: "XP", icon: Award },
                    { id: "davomat", label: "Davomat", icon: CalendarDays },
                    { id: "streak", label: "Nishonlar & Yutuqlar", icon: Trophy }
                  ].map((subTab) => {
                    const Icon = subTab.icon;
                    const isSelected = leaderboardTab === subTab.id;
                    return (
                      <button
                        key={subTab.id}
                        onClick={() => setLeaderboardTab(subTab.id as any)}
                        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                          isSelected
                            ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                            : "bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{subTab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Rank display based on selections */}
                <div className="space-y-3">
                  {(() => {
                    // Pick list
                    const rawList = leaderboardScope === "class" ? classmates : students;
                    let sortedList = [...rawList];

                    if (leaderboardTab === "xp") {
                      sortedList.sort((a, b) => (b.activePoints || 0) - (a.activePoints || 0));
                    } else if (leaderboardTab === "davomat") {
                      sortedList.sort((a, b) => (b.attendance || 0) - (a.attendance || 0));
                    } else {
                      // Streak sorting (placeholder based on points)
                      sortedList.sort((a, b) => (b.activePoints || 0) - (a.activePoints || 0));
                    }

                    return sortedList.map((stu, index) => {
                      const isMe = stu.id === student.id;
                      const levelCalculated = calculateLevelAndXP(stu.activePoints || 0).level;
                      
                      return (
                        <div
                          key={stu.id}
                          className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                            isMe
                              ? "bg-indigo-50 border-indigo-250 ring-2 ring-indigo-600/10"
                              : "bg-slate-50 border-slate-200/60 hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            {/* Rank index badge */}
                            <span className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                              index === 0 ? "bg-amber-100 text-amber-700 border border-amber-200" :
                              index === 1 ? "bg-slate-200 text-slate-700 border border-slate-300" :
                              index === 2 ? "bg-orange-100 text-orange-700 border border-orange-200" :
                              "bg-white text-slate-500 border border-slate-200"
                            }`}>
                              {index + 1}
                            </span>

                            {renderAvatar(stu.name, stu.avatar || AVATAR_PRESETS[index % AVATAR_PRESETS.length], "w-10 h-10 rounded-xl")}

                            <div className="min-w-0">
                              <span className={`text-xs font-bold block truncate ${isMe ? "text-[#1e1b4b]" : "text-slate-800"}`}>
                                {stu.name} {isMe && <span className="text-[9px] bg-indigo-600 text-white font-extrabold px-1.5 py-0.5 rounded-md ml-1.5 uppercase">Siz</span>}
                              </span>
                              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block mt-0.5">
                                {stu.grade} SINF • {leaderboardTab === "xp" ? `LEVEL ${levelCalculated}` : "Maktab O'quvchisi"}
                              </span>
                            </div>
                          </div>

                          {/* Metric stats value display */}
                          <div className="text-right shrink-0 ml-2">
                            {leaderboardTab === "xp" && (
                              <span className="text-xs font-bold text-slate-800 bg-slate-100 px-3 py-1 rounded-lg">
                                {stu.activePoints || 0} XP
                              </span>
                            )}
                            {leaderboardTab === "davomat" && (
                              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg">
                                {stu.attendance || 95}% Davomat
                              </span>
                            )}
                            {leaderboardTab === "streak" && (
                              <div className="flex items-center gap-1.5">
                                <span className="text-[10px] font-bold text-slate-500">9 ta Nishon</span>
                                <Trophy className="w-4 h-4 text-amber-500" />
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    });
                  })()}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 4: PROFIL SOZLAMALARI (PROFILE) - VIEW PASSWORD, CHANGE AVATAR & NAME */}
          {activeTab === "profile" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {/* Left Settings Column */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Personal Information edit card */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <div className="border-b border-slate-100 pb-3">
                    <h4 className="font-display font-bold text-sm text-slate-800 uppercase tracking-wider">Shaxsiy Profil Ma'lumotlari</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Ismingiz va avatar rasmingizni tahrirlang.</p>
                  </div>

                  <div className="space-y-4">
                    
                    {/* Display Name Input */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">To'liq ism-sharifingiz</label>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        placeholder="Ism-sharifingizni kiriting..."
                        className="w-full border border-slate-200 p-3 rounded-2xl text-xs bg-slate-50 font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>

                    {/* Grade Block (non editable) */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Sinfingiz (O'zgartirib bo'lmaydi)</label>
                      <div className="w-full bg-slate-100 border border-slate-200 p-3 rounded-2xl text-xs font-bold text-slate-500">
                        {student.grade} sinf o'quvchisi (Toshloq Ixtisoslashtirilgan Maktabi)
                      </div>
                    </div>

                    {/* Save profile info button */}
                    <button
                      onClick={handleUpdateProfile}
                      className="w-full sm:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-md shadow-indigo-600/10"
                    >
                      Profilni Saqlash
                    </button>

                  </div>
                </div>

                {/* Avatar presets gallery */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <div className="border-b border-slate-100 pb-3">
                    <h4 className="font-display font-bold text-sm text-slate-800 uppercase tracking-wider">Profil rasmini tanlang</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Tizimda ko'rinadigan rasmlardan birini yoki kompyuterdan yangisini yuklang.</p>
                  </div>

                  {/* Avatar gallery list */}
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                    {AVATAR_PRESETS.map((p, idx) => {
                      const isSelected = selectedAvatar === p;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedAvatar(p)}
                          className={`relative rounded-2xl aspect-square overflow-hidden border-2 transition-all cursor-pointer ${
                            isSelected ? "border-indigo-600 scale-[1.05]" : "border-transparent opacity-80 hover:opacity-100"
                          }`}
                        >
                          {renderAvatar(student.name, p, "w-full h-full")}
                          {isSelected && (
                            <div className="absolute inset-0 bg-indigo-600/20 flex items-center justify-center">
                              <span className="p-1 bg-indigo-600 text-white rounded-full">
                                <Check className="w-3 h-3" />
                              </span>
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Drag and Drop File Upload Simulation */}
                  <div
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all ${
                      dragActive ? "border-indigo-600 bg-indigo-50/50" : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2 animate-bounce" />
                    <p className="text-xs font-bold text-slate-600">O'zingizning shaxsiy rasmingizni tortib bu yerga tashlang</p>
                    <p className="text-[10px] text-slate-400 mt-1 font-semibold">yoki kompyuterdan faylni yuklash uchun bosing</p>
                    
                    <label className="inline-block mt-3 px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-xl text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all">
                      Faylni tanlash
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleFileChange}
                      />
                    </label>
                  </div>

                </div>

              </div>

              {/* Right Login / Password Column */}
              <div className="space-y-6">
                
                {/* Security Password Box (View only - cannot change) */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <div className="border-b border-slate-100 pb-2.5 flex items-center gap-2">
                    <Lock className="w-4.5 h-4.5 text-indigo-600" />
                    <div>
                      <h4 className="font-display font-bold text-xs text-slate-800 uppercase tracking-wider">Kirish Ma'lumotlari</h4>
                      <p className="text-[10px] text-slate-400">Tizimga ulanish paroli</p>
                    </div>
                  </div>

                  {/* Warning label */}
                  <div className="bg-amber-50 border border-amber-100 p-3 rounded-xl text-[10px] font-semibold text-amber-700 leading-normal flex gap-2">
                    <AlertOctagon className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                    <span>Xavfsizlik yuzasidan shaxsiy parolingizni o'zgartira olmaysiz. Agar parolingizni unutgan bo'lsangiz, uni faqat sinf rahbari yoki direktor o'zgartirib bera oladi.</span>
                  </div>

                  {/* Username Login (read only) */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Foydalanuvchi logini</label>
                    <div className="w-full bg-slate-100 border border-slate-200 px-3 py-2.5 rounded-xl text-xs font-mono font-bold text-slate-600 select-all">
                      {student.login}
                    </div>
                  </div>

                  {/* Password Display (read only with view toggle) */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Parol (Faqat ko'rish uchun)</label>
                    <div className="relative">
                      <div className="w-full bg-slate-100 border border-slate-200 px-3 py-2.5 rounded-xl text-xs font-mono font-bold text-slate-600 select-all pr-10">
                        {showPassword ? student.pass : "••••••••"}
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-2.5 top-2 p-1 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

              </div>

            </motion.div>
          )}

          {/* TAB 5: SERTIFIKATLAR (CERTIFICATES) - FULLY FUNCTIONAL AND REWRITTEN */}
          {activeTab === "certificates" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
                
                {/* Header section with toggle form button */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <h4 className="font-display font-bold text-base text-slate-800 uppercase tracking-wider flex items-center gap-2">
                      <Award className="w-5.5 h-5.5 text-indigo-600" />
                      Mening Tasdiqlangan Sertifikatlarim
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">O'qituvchilar va ma'muriyat tomonidan berilgan rasmiy yutuqlar jurnali hamda o'z sertifikatlaringizni yuklash qismi.</p>
                  </div>
                  
                  <button
                    onClick={() => setShowCertUploadForm(!showCertUploadForm)}
                    className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-indigo-600/10 cursor-pointer"
                  >
                    {showCertUploadForm ? (
                      <>
                        <X className="w-4 h-4" />
                        <span>Yopish</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Yangi Sertifikat Qo'shish</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Collapse Certificate Add Form */}
                <AnimatePresence>
                  {showCertUploadForm && (
                    <motion.form
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      onSubmit={handleAddCertificate}
                      className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-4 overflow-hidden"
                    >
                      <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Yangi sertifikat yoki diplom tafsilotlari</h5>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        {/* Certificate name input */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Sertifikat / Yutuq nomi</label>
                          <input
                            type="text"
                            required
                            placeholder="Masalan: IELTS 7.5, Matematika Olimpiadasi, IT Certificate..."
                            value={newCertName}
                            onChange={(e) => setNewCertName(e.target.value)}
                            className="w-full border border-slate-200 p-2.5 rounded-xl text-xs bg-white font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                          />
                        </div>

                        {/* Preset templates selector */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Dizayn / Shablon uslubi</label>
                          <select
                            value={newCertPreset}
                            onChange={(e) => setNewCertPreset(e.target.value)}
                            className="w-full border border-slate-200 p-2.5 rounded-xl text-xs bg-white font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                          >
                            <option value="gold_premium">Gold Premium (Oltin xoshiyali)</option>
                            <option value="science_achievement">Science Excellence (Akademik ko'k)</option>
                            <option value="it_specialist">IT Specialist (Kiber binafsha)</option>
                            <option value="sport_champion">Sport Champion (Zafarli qizil)</option>
                          </select>
                        </div>

                      </div>

                      {/* File upload drag drop zone for base64 upload */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Sertifikat hujjati rasmi (ixtiyoriy)</label>
                        <div className="border border-dashed border-slate-300 rounded-xl p-4 bg-white text-center hover:border-indigo-500 transition-colors relative">
                          {newCertCustomFile ? (
                            <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl p-2.5">
                              <div className="flex items-center gap-2 min-w-0">
                                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                                <span className="text-[11px] font-bold text-emerald-800 truncate">Rasm yuklandi (Base64)</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setNewCertCustomFile(null)}
                                className="text-[10px] font-bold text-rose-600 hover:underline uppercase shrink-0"
                              >
                                O'chirish
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-1">
                              <Upload className="w-6 h-6 text-slate-400 mx-auto" />
                              <p className="text-[11px] font-bold text-slate-600">Kompyuterdan sertifikat rasmini yuklang</p>
                              <label className="inline-block mt-1.5 px-3 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-[9px] font-bold uppercase tracking-wider cursor-pointer">
                                Faylni tanlash
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={handleCertFileChange}
                                  className="hidden"
                                />
                              </label>
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-md"
                      >
                        Sertifikatni Saqlash (+50 XP BONUS)
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>

                {/* Certificates Grid List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {certificatesList.map((cert) => {
                    const isGold = cert.type === "gold_premium";
                    const isScience = cert.type === "science_achievement";
                    const isIT = cert.type === "it_specialist";
                    const isSport = cert.type === "sport_champion";

                    // Custom border & background styles based on preset
                    const frameStyle = 
                      isGold ? "border-amber-400 bg-gradient-to-br from-amber-50/50 via-yellow-50/20 to-amber-100/30 ring-4 ring-amber-400/10 shadow-amber-100/40" :
                      isScience ? "border-cyan-400 bg-gradient-to-br from-cyan-50/50 via-teal-50/20 to-indigo-100/30 ring-4 ring-cyan-400/10 shadow-cyan-100/40" :
                      isIT ? "border-purple-400 bg-gradient-to-br from-purple-50/50 via-indigo-50/20 to-slate-100/30 ring-4 ring-purple-400/10 shadow-purple-100/40" :
                      "border-rose-400 bg-gradient-to-br from-rose-50/50 via-orange-50/20 to-red-100/30 ring-4 ring-rose-400/10 shadow-rose-100/40";

                    return (
                      <div
                        key={cert.id}
                        className={`rounded-3xl border-2 p-5 flex flex-col justify-between gap-5 relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 ${frameStyle}`}
                      >
                        {/* Certificate inner body content (diploma layout) */}
                        <div className="border border-slate-200/50 bg-white/90 backdrop-blur-sm rounded-2xl p-6 space-y-4 relative overflow-hidden">
                          {/* Inner gold seal badge */}
                          <div className={`absolute top-3 right-3 w-10 h-10 rounded-full border flex items-center justify-center shrink-0 ${
                            isGold ? "border-amber-300 bg-amber-50 text-amber-600" :
                            isScience ? "border-cyan-300 bg-cyan-50 text-cyan-600" :
                            isIT ? "border-purple-300 bg-purple-50 text-purple-600" :
                            "border-rose-300 bg-rose-50 text-rose-600"
                          }`}>
                            <Trophy className="w-5 h-5 fill-current" />
                          </div>

                          <div className="text-center space-y-2">
                            <span className={`text-[8px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${
                              isGold ? "bg-amber-100/50 text-amber-800 border-amber-200" :
                              isScience ? "bg-cyan-100/50 text-cyan-800 border-cyan-200" :
                              isIT ? "bg-purple-100/50 text-purple-800 border-purple-200" :
                              "bg-rose-100/50 text-rose-800 border-rose-200"
                            }`}>
                              Rasmiy Mukofot
                            </span>
                            
                            <h5 className="font-serif italic font-extrabold text-sm md:text-base text-slate-800 tracking-tight leading-snug">
                              {cert.name}
                            </h5>
                          </div>

                          {/* Student name display with elegant spacing */}
                          <div className="text-center space-y-1 border-t border-b border-slate-100 py-3.5 my-2">
                            <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest block">Taqdim etiladi:</span>
                            <span className="font-display font-bold text-xs md:text-sm text-[#1e1b4b] uppercase tracking-wide block">
                              {student.name}
                            </span>
                            <p className="text-[10px] text-slate-500 font-semibold leading-relaxed max-w-xs mx-auto">
                              O'quv jarayonida ko'rsatgan yuksak natijalari hamda faol intilishi munosabati bilan munosib taqdirlanadi.
                            </p>
                          </div>

                          {/* Footer signature line */}
                          <div className="flex justify-between items-center text-[8px] text-slate-400 font-bold uppercase tracking-wider pt-1.5 font-mono">
                            <div>
                              <span>Sana: </span>
                              <span className="text-slate-700">{cert.date}</span>
                            </div>
                            <div className="text-right">
                              <span className="block border-b border-slate-300 pb-0.5 mb-0.5">Toshloq IM</span>
                              <span>Maktab Ma'muriyati</span>
                            </div>
                          </div>
                        </div>

                        {/* Card controls (Download & delete) */}
                        <div className="flex items-center justify-between gap-3 px-1 z-10">
                          <button
                            onClick={() => {
                              triggerLocalToast("Sertifikat yuklanmoqda... PDF formatda saqlanmoqda! 📥", "info");
                              setTimeout(() => {
                                triggerLocalToast("Sertifikat yuklab olindi! 🏆", "success");
                              }, 1500);
                            }}
                            className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-[10px] font-bold uppercase tracking-wider cursor-pointer shadow-sm transition-all"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Yuklab olish</span>
                          </button>

                          <button
                            onClick={() => handleDeleteCertificate(cert.id)}
                            className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl border border-rose-100 hover:border-rose-200 transition-colors cursor-pointer"
                            title="Sertifikatni o'chirish"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                      </div>
                    );
                  })}
                </div>

              </div>
            </motion.div>
          )}

          {/* TAB: LIGALAR TIZIMI (LEAGUE SYSTEM) */}
          {activeTab === "leagues" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <LeagueSystemHub
                initialStudents={students}
                onUpdateStudentsList={setStudents}
                currentUserStudentId={student.id}
                isAdminView={false}
              />
            </motion.div>
          )}

          {activeTab === "games" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <GamesCenter
                student={student}
                students={students}
                setStudents={setStudents}
                triggerLocalToast={triggerLocalToast}
              />
            </motion.div>
          )}

        </main>
      </div>

      {/* WEEKLY GOAL MODAL */}
      <AnimatePresence>
        {showGoalModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4"
            >
              <div className="flex items-center gap-2.5 text-indigo-600 font-bold text-sm uppercase tracking-wider pb-2 border-b border-slate-100">
                <Target className="w-5 h-5" />
                <span>Haftalik Maqsad Qo'yish</span>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                Ushbu hafta oxirigacha erishmoqchi bo'lgan maqsadlaringizdan birini tanlang yoki o'zingiz yozing. Maqsadni saqlaganingiz uchun <strong className="text-indigo-600">+5 XP</strong> qo'shiladi!
              </p>

              {/* Goal Presets suggestions */}
              <div className="space-y-2">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Tavsiya etilgan maqsadlar:</span>
                <div className="flex flex-wrap gap-1.5">
                  {GOAL_PRESETS.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setTempGoalText(preset)}
                      className={`px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all border text-left cursor-pointer leading-tight ${
                        tempGoalText === preset
                          ? "bg-indigo-50 border-indigo-200 text-indigo-700"
                          : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Input */}
              <div className="space-y-1.5 pt-1">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">O'zingiz yozing:</label>
                <input
                  type="text"
                  value={tempGoalText}
                  onChange={(e) => setTempGoalText(e.target.value)}
                  placeholder="Maqsadingizni batafsil yozing..."
                  className="w-full border border-slate-200 p-2.5 text-xs rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 font-bold"
                />
              </div>

              <div className="flex justify-end gap-2 text-[10px] pt-2">
                <button
                  onClick={() => setShowGoalModal(false)}
                  className="px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-500 font-bold rounded-xl"
                >
                  Bekor qilish
                </button>
                <button
                  onClick={handleSaveGoal}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase rounded-xl"
                >
                  Maqsadni Tasdiqlash (+5 XP)
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* KUNLIK CHALLENGE INTERACTIVE TEST MODAL */}
      <AnimatePresence>
        {isChallengeModalOpen && (
          <div className="fixed inset-0 bg-[#0f172a]/85 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border-2 border-indigo-100 overflow-hidden flex flex-col my-8"
              id="challenge-test-modal"
            >
              {/* Modal Header */}
              <div className="bg-[#1e1b4b] text-white p-5 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-amber-400 rounded-xl flex items-center justify-center text-amber-950 font-bold">
                    <Flame className="w-5 h-5 fill-amber-950" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xs md:text-sm uppercase tracking-wider text-amber-300">
                      Kunlik Mix-Challenge
                    </h3>
                    <p className="text-[10px] text-indigo-200 font-bold">Har bir to'g'ri javobga +5 XP</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsChallengeModalOpen(false)}
                  className="p-1.5 bg-white/10 hover:bg-white/20 text-indigo-200 hover:text-white rounded-xl transition-all cursor-pointer font-bold text-xs font-mono"
                >
                  Yopish
                </button>
              </div>

              {/* Progress Bar (Only show if in test phase, i.e. currentChallengeIndex < 5) */}
              {currentChallengeIndex < 5 && !isChallengeFullyCompleted && (
                <div className="bg-slate-100 h-2 w-full relative">
                  <div 
                    className="bg-gradient-to-r from-amber-400 to-yellow-500 h-full transition-all duration-300"
                    style={{ width: `${(currentChallengeIndex) / 5 * 100}%` }}
                  />
                </div>
              )}

              {/* Modal Main Content */}
              <div className="p-6 md:p-8 overflow-y-auto max-h-[70vh] space-y-6">
                
                {/* CASE 1: Still taking the test (or in review but not showing summary yet) */}
                {currentChallengeIndex < 5 && (!isChallengeFullyCompleted || quizSubmitted[quizQuestions[currentChallengeIndex]?.id]) ? (
                  (() => {
                    const q = quizQuestions[currentChallengeIndex];
                    if (!q) return null;
                    const isAnswered = quizSubmitted[q.id];
                    const selectedOpt = quizAnswers[q.id];
                    
                    return (
                      <div className="space-y-6" key={q.id}>
                        {/* Question Tracker & Subject */}
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-xl uppercase tracking-wide font-mono">
                            {q.subject} fani
                          </span>
                          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">
                            Savol: {currentChallengeIndex + 1} / 5
                          </span>
                        </div>

                        {/* Question Text */}
                        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-inner">
                          <h4 className="text-sm md:text-base font-extrabold text-slate-800 leading-relaxed">
                            {q.text}
                          </h4>
                        </div>

                        {/* Options list */}
                        <div className="space-y-3">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Variantlardan birini tanlang:</span>
                          <div className="grid grid-cols-1 gap-3">
                            {q.options.map((opt, optIdx) => {
                              const isCorrectOption = optIdx === q.correct;
                              const isSelectedOption = optIdx === selectedOpt;

                              let btnStyle = "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50";
                              let iconEl = null;

                              if (isAnswered) {
                                if (isCorrectOption) {
                                  btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-950 font-extrabold";
                                  iconEl = <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />;
                                } else if (isSelectedOption) {
                                  btnStyle = "border-rose-500 bg-rose-50 text-rose-950 font-extrabold";
                                  iconEl = <AlertOctagon className="w-5 h-5 text-rose-600 shrink-0" />;
                                } else {
                                  btnStyle = "border-slate-100 bg-white text-slate-400 opacity-50 cursor-not-allowed";
                                }
                              }

                              const letter = ["A", "B", "C", "D"][optIdx];

                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  disabled={isAnswered}
                                  onClick={() => handleAnswerSubmit(q.id, optIdx, q.correct)}
                                  className={`w-full p-4 rounded-2xl border text-left text-xs md:text-sm transition-all flex items-center justify-between cursor-pointer group ${btnStyle}`}
                                >
                                  <div className="flex items-center gap-3">
                                    <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold uppercase ${
                                      isAnswered
                                        ? isCorrectOption
                                          ? "bg-emerald-600 text-white"
                                          : isSelectedOption
                                          ? "bg-rose-600 text-white"
                                          : "bg-slate-100 text-slate-400"
                                        : "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100"
                                    }`}>
                                      {letter}
                                    </span>
                                    <span className="font-semibold">{opt}</span>
                                  </div>
                                  {iconEl}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Interactive prompt or advice */}
                        <AnimatePresence>
                          {isAnswered && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className={`p-4 rounded-2xl border text-xs leading-relaxed font-bold ${
                                selectedOpt === q.correct
                                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                                  : "bg-rose-50 border-rose-200 text-rose-800"
                              }`}
                            >
                              {selectedOpt === q.correct 
                                ? "✨ Judayam zo'r! Savolga to'g'ri javob berdingiz va +5 XP hisobingizga muvaffaqiyatli qo'shildi!"
                                : `😔 Noto'g'ri javob. To'g'ri javob: ${q.options[q.correct]}. Keyingi darsda o'rganib olasiz!`
                              }
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Footer Action to Next/Summary */}
                        <div className="flex justify-between items-center pt-2">
                          <button
                            type="button"
                            onClick={() => {
                              if (currentChallengeIndex > 0) {
                                setCurrentChallengeIndex(prev => prev - 1);
                              }
                            }}
                            disabled={currentChallengeIndex === 0}
                            className={`px-4 py-2 text-xs font-bold rounded-xl border ${
                              currentChallengeIndex === 0
                                ? "text-slate-300 border-slate-100 cursor-not-allowed"
                                : "text-slate-600 border-slate-200 hover:bg-slate-50 cursor-pointer"
                            }`}
                          >
                            Orqaga
                          </button>

                          {isAnswered ? (
                            <button
                              type="button"
                              onClick={() => {
                                if (currentChallengeIndex < 4) {
                                  setCurrentChallengeIndex(prev => prev + 1);
                                } else {
                                  setCurrentChallengeIndex(5); // Go to summary
                                }
                              }}
                              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xs font-bold uppercase tracking-wider shadow-md shadow-indigo-600/10 cursor-pointer flex items-center gap-1.5 font-mono"
                            >
                              <span>{currentChallengeIndex < 4 ? "Keyingi Savol" : "Natijalarni ko'rish"}</span>
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          ) : (
                            <span className="text-xs text-slate-400 font-bold italic animate-pulse font-mono">Davom etish uchun javob belgilang</span>
                          )}
                        </div>
                      </div>
                    );
                  })()
                ) : (
                  /* CASE 2: Summary / Results Screen (either reached index 5, or already finished and clicked banner) */
                  (() => {
                    const totalCorrect = getChallengeCorrectCount();
                    const totalQuestions = quizQuestions.length;
                    const totalPointsGained = totalCorrect * 5;
                    const isPerfect = totalCorrect === totalQuestions;

                    return (
                      <div className="space-y-6 text-center py-4">
                        <div className="w-20 h-20 bg-amber-50 border border-amber-300 rounded-3xl flex items-center justify-center mx-auto shadow-xl shadow-amber-500/10 relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-tr from-amber-400/20 to-transparent" />
                          <Trophy className="w-10 h-10 text-amber-500 animate-pulse relative z-10" />
                        </div>

                        <div className="space-y-1.5">
                          <h2 className="text-xl md:text-2xl font-display font-bold text-slate-800 uppercase tracking-tight">
                            {isPerfect ? "Ajoyib! Mukammal Natija! 🏆" : "Sinov Yakunlandi! 🎉"}
                          </h2>
                          <p className="text-xs text-slate-400 max-w-md mx-auto font-medium">
                            Siz bugungi Kunlik Mix-Challengeni muvaffaqiyatli topshirdingiz va bilimingizni sinab ko'rdingiz.
                          </p>
                        </div>

                        {/* Metrics Panel */}
                        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto pt-2">
                          <div className="bg-emerald-50/70 border border-emerald-100 rounded-2xl p-4">
                            <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider block font-mono">To'g'ri javoblar</span>
                            <strong className="text-xl md:text-2xl font-display font-bold text-emerald-800 block mt-1 font-mono">
                              {totalCorrect} / {totalQuestions}
                            </strong>
                          </div>

                          <div className="bg-indigo-50/70 border border-indigo-100 rounded-2xl p-4">
                            <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-wider block font-mono">Jamg'arilgan ballar</span>
                            <strong className="text-xl md:text-2xl font-display font-bold text-indigo-800 block mt-1 font-mono">
                              +{totalPointsGained} XP
                            </strong>
                          </div>
                        </div>

                        {/* Question breakdown / Review list */}
                        <div className="text-left space-y-3 pt-4 border-t border-slate-100">
                          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Savollarni qayta ko'rib chiqish:</h4>
                          <div className="space-y-2.5">
                            {quizQuestions.map((q, idx) => {
                              const isCorrect = quizAnswers[q.id] === q.correct;
                              return (
                                <div 
                                  key={q.id}
                                  onClick={() => {
                                    setCurrentChallengeIndex(idx);
                                  }}
                                  className="p-3.5 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-2xl flex items-center justify-between gap-4 cursor-pointer transition-colors"
                                >
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-2">
                                      <span className="text-[8px] font-bold bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded uppercase font-mono">
                                        {q.subject}
                                      </span>
                                      <span className="text-[10px] text-slate-400 font-bold font-mono">#{idx + 1}-savol</span>
                                    </div>
                                    <p className="text-xs font-bold text-slate-700 truncate mt-1">{q.text}</p>
                                  </div>

                                  <div className="shrink-0 flex items-center gap-1.5">
                                    {isCorrect ? (
                                      <span className="bg-emerald-50 text-emerald-700 border border-emerald-150 px-2 py-1 rounded-xl text-[10px] font-bold flex items-center gap-1 font-mono">
                                        <Check className="w-3 h-3" />
                                        <span>To'g'ri</span>
                                      </span>
                                    ) : (
                                      <span className="bg-rose-50 text-rose-700 border border-rose-150 px-2 py-1 rounded-xl text-[10px] font-bold flex items-center gap-1 font-mono">
                                        <AlertOctagon className="w-3 h-3" />
                                        <span>Xato</span>
                                      </span>
                                    )}
                                    <ChevronRight className="w-4 h-4 text-slate-400" />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Final Modal Action */}
                        <div className="pt-4 flex justify-center gap-3">
                          <button
                            type="button"
                            onClick={() => setIsChallengeModalOpen(false)}
                            className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xs font-bold uppercase tracking-wider shadow-lg shadow-indigo-600/15 cursor-pointer transition-all font-mono"
                          >
                            PANELGA QAYTISH
                          </button>
                        </div>
                      </div>
                    );
                  })()
                )}

              </div>
            </motion.div>
          </div>
        )}
        {activeTestId && (
          (() => {
            const currentTest = testsList.find(t => t.id === activeTestId);
            if (!currentTest) return null;

            const formatTime = (seconds: number) => {
              const mins = Math.floor(seconds / 60);
              const secs = seconds % 60;
              return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
            };

            return (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-slate-900 text-white flex flex-col md:flex-row overflow-hidden font-sans"
              >
                {/* LEFT SIDE: TEACHER'S UPLOADED TEST IMAGE / FILE (60% width on desktop) */}
                <div className="w-full md:w-[60%] h-[50vh] md:h-full bg-slate-950 flex flex-col border-b md:border-b-0 md:border-r border-slate-800 relative">
                  
                  {/* Top Bar for image controls */}
                  <div className="absolute top-0 inset-x-0 bg-slate-900/90 backdrop-blur-md p-4 flex justify-between items-center z-10 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold bg-indigo-650 text-white px-2.5 py-1 rounded-md uppercase tracking-wider">
                        TEST MATERIALLARI
                      </span>
                      <span className="text-xs text-slate-300 font-bold truncate hidden sm:inline">
                        {currentTest.title}
                      </span>
                    </div>

                    {/* Zoom controls */}
                    <div className="flex items-center gap-1 bg-slate-850 p-1 rounded-xl border border-slate-800">
                      <button
                        onClick={() => setZoomLevel(prev => Math.max(50, prev - 25))}
                        className="px-2.5 py-1 text-xs font-bold bg-slate-800 hover:bg-slate-700 rounded-lg cursor-pointer transition-colors"
                        title="Uzoqlashtirish"
                      >
                        -
                      </button>
                      <span className="text-[10px] font-bold font-mono px-2 text-slate-300">
                        {zoomLevel}%
                      </span>
                      <button
                        onClick={() => setZoomLevel(prev => Math.min(250, prev + 25))}
                        className="px-2.5 py-1 text-xs font-bold bg-slate-800 hover:bg-slate-700 rounded-lg cursor-pointer transition-colors"
                        title="Yaqinlashtirish"
                      >
                        +
                      </button>
                      <button
                        onClick={() => setZoomLevel(100)}
                        className="px-2 py-1 text-[9px] font-bold bg-slate-800 hover:bg-slate-700 rounded-lg cursor-pointer transition-colors ml-1 uppercase"
                      >
                        Asliga
                      </button>
                    </div>
                  </div>

                  {/* Scrollable image container with zoom styling */}
                  <div className="flex-1 overflow-auto p-8 pt-20 flex items-start justify-center">
                    <div 
                      className="transition-transform duration-200 ease-out origin-top"
                      style={{ 
                        transform: `scale(${zoomLevel / 100})`,
                        maxWidth: zoomLevel <= 100 ? "100%" : "none"
                      }}
                    >
                      {currentTest.image.startsWith("MOCK_") ? (
                        renderVectorMockPaper(currentTest.image)
                      ) : (
                        <img
                          src={currentTest.image}
                          alt="Test varag'i"
                          referrerPolicy="no-referrer"
                          className="rounded-2xl shadow-2xl border border-slate-800 select-none pointer-events-none max-h-[85vh] object-contain"
                        />
                      )}
                    </div>
                  </div>

                  {/* Bottom helper bar */}
                  <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-sm px-3.5 py-2 rounded-xl border border-slate-800 text-[10px] text-slate-400 font-bold hidden md:block">
                    💡 Test rasmini yaqinlashtirish uchun o'ng burchakdagi tugmalardan foydalaning.
                  </div>
                </div>

                {/* RIGHT SIDE: ANSWER INPUTS AND SUBMISSION PANEL (40% width on desktop) */}
                <div className="w-full md:w-[40%] h-[50vh] md:h-full bg-slate-900 flex flex-col overflow-hidden">
                  
                  {/* Subject and Countdown Timer Header */}
                  <div className="p-6 bg-slate-900 border-b border-slate-800 flex justify-between items-center shrink-0">
                    <div>
                      <span className="text-[9px] font-bold bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-md border border-emerald-500/30 uppercase tracking-wider block w-max">
                        {currentTest.subject}
                      </span>
                      <h3 className="font-display font-bold text-sm text-white mt-1.5 truncate">
                        {currentTest.title}
                      </h3>
                      <p className="text-[10px] text-slate-400 font-bold mt-0.5">Ustoz: {currentTest.teacher}</p>
                    </div>

                    {/* TIMER CARD */}
                    <div className={`p-3 rounded-2xl border text-center font-mono shrink-0 ${
                      testTimeLeft < 120 
                        ? "bg-rose-500/10 border-rose-500/30 text-rose-400 animate-pulse" 
                        : "bg-amber-500/10 border-amber-500/30 text-amber-400"
                    }`}>
                      <span className="text-[9px] font-bold uppercase tracking-wider block text-slate-400">Qolgan vaqt</span>
                      <span className="text-lg font-bold block mt-0.5">
                        {formatTime(testTimeLeft)}
                      </span>
                    </div>
                  </div>

                  {/* Scrollable Questions Answer Fields List */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    <div className="bg-slate-850 p-4 rounded-2xl border border-slate-800 space-y-1.5 mb-2">
                      <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">Ko'rsatma</span>
                      <p className="text-xs text-slate-300 font-bold leading-relaxed">
                        Chap tomondagi rasmda nechta savol bo'lsa, mos ravishda javoblarni kiritib chiqing. Bir to'g'ri javob uchun +10 XP beriladi.
                      </p>
                    </div>

                    <div className="space-y-3">
                      {Array.from({ length: currentTest.questionCount }).map((_, index) => {
                        const questionKey = `q_${index}`;
                        const currentVal = studentTestAnswers[questionKey] || "";

                        return (
                          <div 
                            key={index}
                            className="bg-slate-850 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="w-8 h-8 bg-slate-800 border border-slate-700 text-white rounded-xl flex items-center justify-center text-xs font-bold font-mono shrink-0">
                                {index + 1}
                              </span>
                              <div>
                                <span className="text-xs font-bold text-slate-200 font-mono block">Savol #{index + 1}</span>
                                <span className="text-[9px] text-slate-400 font-bold block mt-0.5 uppercase tracking-wider">Javob varianti</span>
                              </div>
                            </div>

                            {/* Options buttons (A, B, C, D) for lightning-fast input */}
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {["A", "B", "C", "D"].map((opt) => {
                                const isSelected = currentVal === opt;
                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    onClick={() => {
                                      setStudentTestAnswers(prev => ({
                                        ...prev,
                                        [questionKey]: opt
                                      }));
                                    }}
                                    className={`w-8 h-8 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                      isSelected
                                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105"
                                        : "bg-slate-800 hover:bg-slate-700 text-slate-300"
                                    }`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}

                              {/* Text Input for Custom Write-in Answers */}
                              <input
                                type="text"
                                maxLength={20}
                                placeholder="Javob..."
                                value={currentVal}
                                onChange={(e) => {
                                  const text = e.target.value.toUpperCase();
                                  setStudentTestAnswers(prev => ({
                                    ...prev,
                                    [questionKey]: text
                                  }));
                                }}
                                className="w-20 bg-slate-900 border border-slate-750 text-white placeholder:text-slate-600 rounded-xl px-2.5 py-1.5 text-xs font-bold text-center uppercase outline-none focus:border-indigo-500 transition-colors"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Submission and Control Footer */}
                  <div className="p-6 bg-slate-900 border-t border-slate-800 grid grid-cols-2 gap-4 shrink-0 relative">
                    <button
                      type="button"
                      onClick={() => {
                        setShowTestExitConfirm(true);
                      }}
                      className="py-4 bg-slate-800 hover:bg-slate-750 text-slate-300 rounded-2xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
                    >
                      Testdan chiqish
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowTestSubmitConfirm(true);
                      }}
                      className="py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xs font-bold uppercase tracking-wider shadow-lg shadow-indigo-600/15 cursor-pointer transition-all"
                    >
                      Testni yakunlash
                    </button>
                  </div>

                  {/* Custom Test Exit Confirmation Overlay */}
                  {showTestExitConfirm && (
                    <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md flex items-center justify-center z-50 p-6">
                      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-sm w-full text-center space-y-5 shadow-2xl animate-fade-in">
                        <div className="w-12 h-12 bg-rose-500/10 text-rose-400 rounded-full flex items-center justify-center mx-auto">
                          <AlertOctagon className="w-6 h-6 animate-pulse" />
                        </div>
                        <div className="space-y-1.5">
                          <h4 className="text-white font-bold text-sm uppercase tracking-wide">Testdan chiqishni tasdiqlaysizmi?</h4>
                          <p className="text-xs text-slate-400 leading-normal font-medium">Hozirgacha kiritilgan barcha javoblar bekor qilinadi va saqlanmaydi.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setShowTestExitConfirm(false)}
                            className="py-2.5 bg-slate-800 hover:bg-slate-750 text-slate-300 rounded-xl text-xs font-bold uppercase transition-colors cursor-pointer"
                          >
                            Yo'q, Qolish
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setShowTestExitConfirm(false);
                              setActiveTestId(null);
                              triggerLocalToast("Test bekor qilindi.", "info");
                            }}
                            className="py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold uppercase transition-all shadow-md shadow-rose-600/10 cursor-pointer"
                          >
                            Ha, Chiqish
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Custom Test Submit Confirmation Overlay */}
                  {showTestSubmitConfirm && (() => {
                    const unansweredCount = Object.values(studentTestAnswers).filter(v => !v).length;
                    return (
                      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md flex items-center justify-center z-50 p-6">
                        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-sm w-full text-center space-y-5 shadow-2xl animate-fade-in">
                          <div className="w-12 h-12 bg-indigo-500/10 text-indigo-400 rounded-full flex items-center justify-center mx-auto">
                            <CheckCircle className="w-6 h-6" />
                          </div>
                          <div className="space-y-1.5">
                            <h4 className="text-white font-bold text-sm uppercase tracking-wide">Testni yakunlash</h4>
                            {unansweredCount > 0 ? (
                              <p className="text-xs text-rose-400 leading-normal font-bold">
                                Diqqat! Sizda {unansweredCount} ta javob berilmagan savol bor. Baribir testni yakunlab topshirmoqchisiz?
                              </p>
                            ) : (
                              <p className="text-xs text-slate-400 leading-normal font-medium">
                                Barcha savollarga javob kiritildi. Testni yakunlab tekshirishga yuborishni tasdiqlaysizmi?
                              </p>
                            )}
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <button
                              type="button"
                              onClick={() => setShowTestSubmitConfirm(false)}
                              className="py-2.5 bg-slate-800 hover:bg-slate-750 text-slate-300 rounded-xl text-xs font-bold uppercase transition-colors cursor-pointer"
                            >
                              Yo'q, Qaytish
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setShowTestSubmitConfirm(false);
                                handleTestSubmit(activeTestId);
                              }}
                              className="py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold uppercase transition-all shadow-md shadow-indigo-600/10 cursor-pointer"
                            >
                              Ha, Yakunlash
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                </div>

              </motion.div>
            );
          })()
        )}

      </AnimatePresence>

    </div>
  );
}

// Custom simple Star icon for top points bar
function StarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
      stroke="currentColor"
      className={props.className}
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11.48 3.499c.174-.374.743-.374.918 0l2.483 5.342 5.86.853c.416.06.582.57.282.863l-4.24 4.129 1.002 5.834c.071.417-.369.737-.738.541l-5.241-2.757-5.242 2.757c-.37.196-.81-.124-.738-.541l1.002-5.834-4.24-4.13c-.3-.293-.134-.803.282-.862l5.86-.854L11.48 3.5Z"
      />
    </svg>
  );
}
