import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Trophy,
  Gamepad2,
  Target,
  Flame,
  Award,
  Users,
  Shield,
  Zap,
  CheckCircle,
  XCircle,
  ArrowLeft,
  ChevronRight,
  Play,
  RotateCcw,
  Sparkles,
  Sword,
  Skull,
  Timer,
  Clock,
  User,
  Star,
  Compass,
  BookOpen,
  CalendarDays,
  Activity,
  Heart,
  UserCheck
} from "lucide-react";
import { Student } from "../types";

interface GamesCenterProps {
  student: Student;
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  triggerLocalToast: (text: string, type: "success" | "info" | "error") => void;
}

// Word pairs for Memory Match
const MEMORY_CATEGORIES = {
  english: {
    title: "English ↔ O'zbekcha (So'z va Tarjima)",
    pairs: [
      { id: "e1_a", val: "Apple", match: "e1" },
      { id: "e1_b", val: "Olma", match: "e1" },
      { id: "e2_a", val: "Success", match: "e2" },
      { id: "e2_b", val: "Muvaffaqiyat", match: "e2" },
      { id: "e3_a", val: "Challenge", match: "e3" },
      { id: "e3_b", val: "Topshiriq/Sinov", match: "e3" },
      { id: "e4_a", val: "Knowledge", match: "e4" },
      { id: "e4_b", val: "Bilim", match: "e4" }
    ]
  },
  math: {
    title: "Matematika (Formula va Nomi)",
    pairs: [
      { id: "m1_a", val: "F = m * a", match: "m1" },
      { id: "m1_b", val: "Nyuton II qonuni", match: "m1" },
      { id: "m2_a", val: "E = m * c²", match: "m2" },
      { id: "m2_b", val: "Eynshteyn formulasi", match: "m2" },
      { id: "m3_a", val: "S = π * R²", match: "m3" },
      { id: "m3_b", val: "Doiraning yuzi", match: "m3" },
      { id: "m4_a", val: "a² + b² = c²", match: "m4" },
      { id: "m4_b", val: "Pifagor teoremasi", match: "m4" }
    ]
  },
  geography: {
    title: "Geografiya (Davlat va Poytaxt)",
    pairs: [
      { id: "g1_a", val: "O'zbekiston", match: "g1" },
      { id: "g1_b", val: "Toshkent", match: "g1" },
      { id: "g2_a", val: "Buyuk Britaniya", match: "g2" },
      { id: "g2_b", val: "London", match: "g2" },
      { id: "g3_a", val: "Yaponiya", match: "g3" },
      { id: "g3_b", val: "Tokio", match: "g3" },
      { id: "g4_a", val: "Fransiya", match: "g4" },
      { id: "g4_b", val: "Parij", match: "g4" }
    ]
  }
};

// Generic trivia questions for multiple games (League, Team, Duels, Boss, Daily, Quiz Rush)
const TRIVIA_QUESTIONS = [
  {
    q: "Axborot o'lchov birligi sifatida eng kichigi nima?",
    options: ["Bayt", "Kilobayt", "Bit", "Megabayt"],
    correct: 2,
    subject: "Informatika"
  },
  {
    q: "f(x) = 2x³ funksiyaning hosilasini toping.",
    options: ["f'(x) = 6x²", "f'(x) = 2x²", "f'(x) = 6x³", "f'(x) = 3x²"],
    correct: 0,
    subject: "Matematika"
  },
  {
    q: "O'zbekistonda birinchi konstitutsiya qachon qabul qilingan?",
    options: ["1991-yil 1-sentyabr", "1992-yil 8-dekabr", "1993-yil 2-iyul", "1990-yil 20-iyun"],
    correct: 1,
    subject: "Tarix"
  },
  {
    q: "Water is boiling at what temperature (Celsius)?",
    options: ["0 °C", "50 °C", "100 °C", "200 °C"],
    correct: 2,
    subject: "English/Physics"
  },
  {
    q: "Qaysi sayyorada hayot mavjudligi ilmiy jihatdan faqat Yerda isbotlangan?",
    options: ["Mars", "Yer", "Yupiter", "Venera"],
    correct: 1,
    subject: "Geografiya"
  },
  {
    q: "Osh tuzining kimyoviy formulasi qaysi?",
    options: ["H2O", "NaCl", "CO2", "HCl"],
    correct: 1,
    subject: "Kimyo"
  },
  {
    q: "HTMLda havola (link) yaratish uchun qaysi teg ishlatiladi?",
    options: ["<link>", "<a>", "<href>", "<src>"],
    correct: 1,
    subject: "Informatika"
  },
  {
    q: "Pifagor teoremasida gipotenuza kvadrati nimaga teng?",
    options: ["Katetlar yig'indisiga", "Katetlar ko'paytmasiga", "Katetlar kvadratlari yig'indisiga", "Katetlar ayirmasiga"],
    correct: 2,
    subject: "Matematika"
  },
  {
    q: "Who wrote 'Hamlet'?",
    options: ["William Shakespeare", "Charles Dickens", "Mark Twain", "Leo Tolstoy"],
    correct: 0,
    subject: "English"
  },
  {
    q: "Zichlikning formulasi qaysi?",
    options: ["ρ = m * V", "ρ = m / V", "ρ = V / m", "ρ = F / S"],
    correct: 1,
    subject: "Fizika"
  },
  {
    q: "Yorug'lik tezligi vakuumda taxminan qanchaga teng?",
    options: ["300,000 km/s", "340 m/s", "150,000 km/s", "1,000 km/s"],
    correct: 0,
    subject: "Fizika"
  },
  {
    q: "Python tilida ro'yxat (list) yaratish uchun qaysi qavslar ishlatiladi?",
    options: ["()", "{}", "[]", "<>"],
    correct: 2,
    subject: "Informatika"
  },
  {
    q: "Alisher Navoiy qaysi shahar hokimi bo'lgan?",
    options: ["Samarqand", "Buxoro", "Hirot", "Toshkent"],
    correct: 2,
    subject: "Tarix"
  },
  {
    q: "Hujayraning 'energetik stansiyasi' deb qaysi organoid ataladi?",
    options: ["Ribosoma", "Mitoxondriya", "Xloroplast", "Vakuola"],
    correct: 1,
    subject: "Biologiya"
  },
  {
    q: "CSSda elementning orqa fon rangini o'zgartirish xususiyati qaysi?",
    options: ["color", "background-color", "bg-color", "border-color"],
    correct: 1,
    subject: "Informatika"
  }
];

export default function GamesCenter({
  student,
  students,
  setStudents,
  triggerLocalToast
}: GamesCenterProps) {
  // Game state selectors
  // "menu" | "league" | "team" | "duel" | "boss" | "memory" | "daily" | "weekly" | "quiz_rush" | "achievements" | "leaderboards"
  const [activeGame, setActiveGame] = useState<string>("menu");

  // Persistent user stats specific to current student
  const [gameStats, setGameStats] = useState(() => {
    const key = `game_stats_stu_${student.id}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // use default fallback
      }
    }
    return {
      duelsWon: 0,
      duelsPlayed: 0,
      questionsSolved: 0,
      bossHits: 0,
      quizRushHighScore: 0,
      memoryBestTime: 999, // seconds
      challengesClaimed: [] as string[], // ids of weekly challenges claimed
      dailyCompleted: 0,
      weeklyQuestProgress: {
        questions: 0,
        duels: 0,
        streakDays: 4, // simulation default
        accuracySum: 0,
        accuracyCount: 0
      }
    };
  });

  // Save game stats on update
  useEffect(() => {
    localStorage.setItem(`game_stats_stu_${student.id}`, JSON.stringify(gameStats));
  }, [gameStats, student.id]);

  // General XP Reward Helper
  const rewardXP = useCallback((amount: number, reason: string) => {
    setStudents(prev => prev.map(s => {
      if (s.id === student.id) {
        return {
          ...s,
          activePoints: (s.activePoints || 0) + amount
        };
      }
      return s;
    }));
    triggerLocalToast(`+${amount} XP: ${reason} muvaffaqiyatli yakunlandi! 🌟`, "success");
  }, [student.id, setStudents, triggerLocalToast]);

  // Game 1: AQLLILAR LIGASI STATE
  const LEAGUE_NAMES = [
    "Bronza I", "Bronza II", "Bronza III",
    "Kumush I", "Kumush II", "Kumush III",
    "Oltin I", "Oltin II", "Oltin III",
    "Platina I", "Platina II", "Platina III",
    "Kibernetika ligasi", "Matematika chempionlari", "Algoritmlar ligasi",
    "Informatika ustalari", "Eynshteyn ligasi", "Ibn Sino akademiyasi",
    "Al-Xorazmiy elit ligasi", "Yulduzlar ligasi", "Super Aqllilar ligasi",
    "Kriptografiya ligasi", "Zukko I", "Zukko II", "Afsonaviy Al-Xorazmiy ligasi"
  ];

  // Map student XP to league index (0 to 24)
  const currentLeagueIdx = Math.min(
    Math.floor((student.activePoints || 0) / 100),
    24
  );

  // Generate simulated division students for the current league
  const [leagueOpponents, setLeagueOpponents] = useState<{ id: string; name: string; grade: string; xp: number; isMe?: boolean }[]>([]);

  useEffect(() => {
    // Generate constant set of opponents for the current league based on league index
    const seedPoints = currentLeagueIdx * 100 + 50;
    const items = [
      { id: student.id, name: student.name, grade: student.grade, xp: student.activePoints || 0, isMe: true }
    ];

    const UzbekNames = [
      "Ali To'rayev", "Madina Karimova", "Sardor Abduvaliyev", "Rano Sobirova", "Olim Ergashev",
      "Zilola Ahmedova", "Bekzod Umarov", "Nigora Hasanova", "Davron Shokirov", "Shahlo Yo'ldosheva",
      "Jasur Soliyev", "Gulnoza Qodirova", "Farruq Karimov", "Lola Ismoilova", "Rustam Nazarov",
      "Malika G'ofurova", "Diyorbek Rahmonov", "Asal Hakimova", "Bobur Mirzayev", "Guli Orifova"
    ];

    for (let i = 0; i < 19; i++) {
      const opposingName = UzbekNames[i % UzbekNames.length] + ` (№${10 - Math.floor(i/2)})`;
      const variance = Math.floor(Math.sin(i * 123) * 40);
      items.push({
        id: `league_opp_${i}`,
        name: opposingName,
        grade: `${8 + (i % 4)}-${["A", "B", "C"][i % 3]}`,
        xp: Math.max(10, seedPoints + variance),
        isMe: false
      });
    }

    // Sort descending by XP
    items.sort((a, b) => b.xp - a.xp);
    setLeagueOpponents(items);
  }, [currentLeagueIdx, student.id, student.name, student.grade, student.activePoints]);

  // Interactive Quiz state for League/Team/Daily matches
  const [currentQuizQuestions, setCurrentQuizQuestions] = useState<typeof TRIVIA_QUESTIONS>([]);
  const [quizIdx, setQuizIdx] = useState(-1); // -1 means not started
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);

  const startQuiz = (count: number) => {
    // shuffle and slice TRIVIA_QUESTIONS
    const shuffled = [...TRIVIA_QUESTIONS].sort(() => Math.random() - 0.5);
    setCurrentQuizQuestions(shuffled.slice(0, count));
    setQuizIdx(0);
    setQuizAnswers([]);
    setQuizCorrectCount(0);
  };

  const handleQuizAnswer = (optionIdx: number) => {
    const isCorrect = optionIdx === currentQuizQuestions[quizIdx].correct;
    if (isCorrect) {
      setQuizCorrectCount(prev => prev + 1);
    }
    const updatedAnswers = [...quizAnswers, optionIdx];
    setQuizAnswers(updatedAnswers);

    if (quizIdx + 1 < currentQuizQuestions.length) {
      setQuizIdx(quizIdx + 1);
    } else {
      // Quiz finished!
      const totalCorrect = isCorrect ? quizCorrectCount + 1 : quizCorrectCount;
      const pointsEarned = totalCorrect * 5;
      
      // Update statistics
      setGameStats(prev => ({
        ...prev,
        questionsSolved: prev.questionsSolved + currentQuizQuestions.length,
        weeklyQuestProgress: {
          ...prev.weeklyQuestProgress,
          questions: prev.weeklyQuestProgress.questions + currentQuizQuestions.length,
          accuracySum: prev.weeklyQuestProgress.accuracySum + (totalCorrect / currentQuizQuestions.length * 100),
          accuracyCount: prev.weeklyQuestProgress.accuracyCount + 1
        }
      }));

      rewardXP(pointsEarned, `Liga/Mavsumiy Bahs (${totalCorrect} ta to'g'ri javob)`);
      setQuizIdx(999); // 999 is result screen
    }
  };

  // Game 2: JAMOAVIY LIGA STATE
  // Group all students in the school by grade and calculate total XP
  const gradeXpScores = React.useMemo(() => {
    const scoreMap: Record<string, number> = {};
    // Add default mock scores for grades if database is small
    const gradesList = ["5-A", "6-B", "7-A", "8-C", "9-A", "9-B", "10-A", "10-B", "11-A", "11-B"];
    gradesList.forEach((g, idx) => {
      scoreMap[g] = 500 + Math.floor(Math.sin(idx * 45) * 300) + 120;
    });

    // Populate actual points from students list
    students.forEach(s => {
      if (s.grade) {
        scoreMap[s.grade] = (scoreMap[s.grade] || 0) + (s.activePoints || 0);
      }
    });

    const items = Object.entries(scoreMap).map(([grade, xp]) => ({
      grade,
      xp,
      isMyClass: grade === student.grade
    }));

    // Sort descending
    items.sort((a, b) => b.xp - a.xp);
    return items;
  }, [students, student.grade]);

  // Game 3: DUELLAR (1v1 Duels) STATE
  const [duelOpponent, setDuelOpponent] = useState<Student | null>(null);
  const [duelStatus, setDuelStatus] = useState<"none" | "searching" | "ready" | "playing" | "finished">("none");
  const [searchTimer, setSearchTimer] = useState(0);
  const [duelQuestions, setDuelQuestions] = useState<typeof TRIVIA_QUESTIONS>([]);
  const [duelIdx, setDuelIdx] = useState(0);
  const [duelPlayerScore, setDuelPlayerScore] = useState(0);
  const [duelOppScore, setDuelOppScore] = useState(0);
  const [duelSelectedOption, setDuelSelectedOption] = useState<number | null>(null);
  const [duelOppSelectedOption, setDuelOppSelectedOption] = useState<number | null>(null);
  const [duelLogs, setDuelLogs] = useState<string[]>([]);

  // Simulate matchmaking
  useEffect(() => {
    let timerId: any;
    if (duelStatus === "searching") {
      timerId = setInterval(() => {
        setSearchTimer(prev => {
          if (prev >= 4) {
            clearInterval(timerId);
            // Select random opponent from existing school students (excluding self)
            const others = students.filter(s => s.id !== student.id);
            const opponent = others.length > 0 
              ? others[Math.floor(Math.random() * others.length)]
              : { id: "opp_mock", name: "Jahongir To'ychiyev", grade: "10-A", activePoints: 1120 } as Student;

            setDuelOpponent(opponent);
            setDuelStatus("ready");
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerId);
  }, [duelStatus, students, student.id]);

  const startDuelGame = () => {
    const shuffled = [...TRIVIA_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 10);
    setDuelQuestions(shuffled);
    setDuelIdx(0);
    setDuelPlayerScore(0);
    setDuelOppScore(0);
    setDuelSelectedOption(null);
    setDuelOppSelectedOption(null);
    setDuelLogs(["Duel boshlandi! Sizga va raqibga 10 ta savol taqdim etiladi."]);
    setDuelStatus("playing");
  };

  const handleDuelAnswer = (optionIdx: number) => {
    if (duelSelectedOption !== null) return; // Prevent double click
    setDuelSelectedOption(optionIdx);

    const question = duelQuestions[duelIdx];
    const playerCorrect = optionIdx === question.correct;
    
    // Opponent choice simulation (75% correct probability, slight delay)
    const oppCorrect = Math.random() < 0.75;
    const oppChoice = oppCorrect 
      ? question.correct 
      : (question.correct + 1 + Math.floor(Math.random() * 2)) % 4;

    setDuelOppSelectedOption(oppChoice);

    // Update scores
    let pScoreAdd = playerCorrect ? 1 : 0;
    let oScoreAdd = oppCorrect ? 1 : 0;

    if (playerCorrect) setDuelPlayerScore(prev => prev + 1);
    if (oppCorrect) setDuelOppScore(prev => prev + 1);

    // Logs
    const roundLog = `Savol ${duelIdx + 1}: Siz ${playerCorrect ? "✅ TO'G'RI" : "❌ NOTO'G'RI"} javob berdingiz. Raqib ${oppCorrect ? "✅ TO'G'RI" : "❌ NOTO'G'RI"} javob berdi.`;
    setDuelLogs(prev => [roundLog, ...prev]);

    // Go to next question after short delay
    setTimeout(() => {
      if (duelIdx + 1 < 10) {
        setDuelIdx(prev => prev + 1);
        setDuelSelectedOption(null);
        setDuelOppSelectedOption(null);
      } else {
        // Duel complete
        setDuelStatus("finished");
        const xpEarned = pScoreAdd * 5 + (playerCorrect ? duelPlayerScore + 1 : duelPlayerScore) * 5;
        const playerWon = (duelPlayerScore + pScoreAdd) > (duelOppScore + oScoreAdd);
        const tie = (duelPlayerScore + pScoreAdd) === (duelOppScore + oScoreAdd);

        let finalReason = `1v1 Duel dars jangi (${duelPlayerScore + pScoreAdd}/10 to'g'ri)`;
        let bonusXp = 0;

        if (playerWon) {
          bonusXp = 25;
          finalReason += " + G'alaba Bonusi! ⚔️";
        } else if (tie) {
          bonusXp = 10;
          finalReason += " + Durang Bonusi!";
        }

        // Save stats
        setGameStats(prev => ({
          ...prev,
          duelsPlayed: prev.duelsPlayed + 1,
          duelsWon: prev.duelsWon + (playerWon ? 1 : 0),
          questionsSolved: prev.questionsSolved + 10,
          weeklyQuestProgress: {
            ...prev.weeklyQuestProgress,
            duels: prev.weeklyQuestProgress.duels + 1,
            questions: prev.weeklyQuestProgress.questions + 10
          }
        }));

        rewardXP(xpEarned + bonusXp, finalReason);
      }
    }, 2000);
  };

  // Game 4: BOSS JANGI STATE
  const [bossHp, setBossHp] = useState(() => {
    const saved = localStorage.getItem(`boss_hp_stu_${student.id}`);
    return saved ? parseInt(saved) : 3400; // starts around 3400/5000
  });

  const [bossMaxHp] = useState(5000);
  const [bossStatus, setBossStatus] = useState<"none" | "fighting" | "victory">("none");
  const [bossLogs, setBossLogs] = useState<string[]>([]);
  const [bossDamageDealt, setBossDamageDealt] = useState(0);

  const startBossFight = () => {
    startQuiz(5);
    setBossStatus("fighting");
    setBossDamageDealt(0);
    setBossLogs([
      "Boss jangi boshlandi! Har bir to'g'ri javobingiz Bossga 100 HP zarba beradi.",
      "Algoritm Lordi: 'Sizlar menda algoritmlar darsida o'ta olmaysizlar!'"
    ]);
  };

  const handleBossQuizAnswer = (optionIdx: number) => {
    const isCorrect = optionIdx === currentQuizQuestions[quizIdx].correct;
    if (isCorrect) {
      setQuizCorrectCount(prev => prev + 1);
      // Deal 100 damage to boss
      const dmg = 100;
      const newHp = Math.max(0, bossHp - dmg);
      setBossHp(newHp);
      localStorage.setItem(`boss_hp_stu_${student.id}`, newHp.toString());
      setBossDamageDealt(prev => prev + dmg);

      setBossLogs(prev => [
        `Siz Bossga 100 talofat yetkazdingiz! (Boss HP: ${newHp}/${bossMaxHp}) 💥`,
        ...prev
      ]);
    } else {
      setBossLogs(prev => [
        `Sizning zarbangiz xato ketdi! Boss qarshi hujum qildi. 🛡️`,
        ...prev
      ]);
    }

    const updatedAnswers = [...quizAnswers, optionIdx];
    setQuizAnswers(updatedAnswers);

    if (quizIdx + 1 < currentQuizQuestions.length) {
      setQuizIdx(quizIdx + 1);
    } else {
      // End of fight
      const totalCorrect = isCorrect ? quizCorrectCount + 1 : quizCorrectCount;
      const pointsEarned = totalCorrect * 5;
      const isDefeated = bossHp - (isCorrect ? 100 : 0) <= 0;

      let bonusXp = 0;
      let reason = `AI Boss jangi ishtirokchisi (+${totalCorrect} ta to'g'ri javob)`;
      if (isDefeated) {
        bonusXp = 50;
        reason += " + Boss Slayer Bonusi! 👑";
        setBossStatus("victory");
      }

      setGameStats(prev => ({
        ...prev,
        bossHits: prev.bossHits + totalCorrect,
        questionsSolved: prev.questionsSolved + 5
      }));

      rewardXP(pointsEarned + bonusXp, reason);
      setQuizIdx(999);
    }
  };

  // Game 5: MEMORY MATCH STATE
  const [memoryMode, setMemoryMode] = useState<"english" | "math" | "geography">("english");
  const [memoryCards, setMemoryCards] = useState<{ id: string; val: string; match: string; isFlipped: boolean; isMatched: boolean }[]>([]);
  const [flippedIndexes, setFlippedIndexes] = useState<number[]>([]);
  const [memoryTime, setMemoryTime] = useState(0);
  const [memoryActive, setMemoryActive] = useState(false);
  const [memoryMatchedCount, setMemoryMatchedCount] = useState(0);

  // Timer for memory match
  useEffect(() => {
    let interval: any;
    if (memoryActive) {
      interval = setInterval(() => {
        setMemoryTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [memoryActive]);

  const initMemoryGame = (category: "english" | "math" | "geography") => {
    setMemoryMode(category);
    // Duplicate & Shuffle
    const rawData = MEMORY_CATEGORIES[category].pairs;
    const shuffled = [...rawData]
      .sort(() => Math.random() - 0.5)
      .map(item => ({
        ...item,
        isFlipped: false,
        isMatched: false
      }));

    setMemoryCards(shuffled);
    setFlippedIndexes([]);
    setMemoryTime(0);
    setMemoryMatchedCount(0);
    setMemoryActive(true);
  };

  const handleCardClick = (idx: number) => {
    if (!memoryActive) return;
    if (memoryCards[idx].isMatched || memoryCards[idx].isFlipped) return;
    if (flippedIndexes.length >= 2) return;

    // Flip Card
    const updatedCards = [...memoryCards];
    updatedCards[idx].isFlipped = true;
    setMemoryCards(updatedCards);

    const newFlipped = [...flippedIndexes, idx];
    setFlippedIndexes(newFlipped);

    if (newFlipped.length === 2) {
      const firstIdx = newFlipped[0];
      const secondIdx = newFlipped[1];

      if (memoryCards[firstIdx].match === memoryCards[secondIdx].match) {
        // Match found!
        setTimeout(() => {
          const matchedCards = [...memoryCards];
          matchedCards[firstIdx].isMatched = true;
          matchedCards[secondIdx].isMatched = true;
          setMemoryCards(matchedCards);
          setFlippedIndexes([]);

          const nextCount = memoryMatchedCount + 1;
          setMemoryMatchedCount(nextCount);

          rewardXP(5, `Memory Match muvaffaqiyatli juftlik! (${memoryCards[firstIdx].val} ↔ ${memoryCards[secondIdx].val})`);

          if (nextCount === 4) {
            // Victory
            setMemoryActive(false);
            setGameStats(prev => ({
              ...prev,
              memoryBestTime: Math.min(prev.memoryBestTime, memoryTime)
            }));
            rewardXP(20, `Memory Match To'liq G'alaba! Vaqt: ${memoryTime} soniya 🧠`);
          }
        }, 600);
      } else {
        // No match, flip back
        setTimeout(() => {
          const resetCards = [...memoryCards];
          resetCards[firstIdx].isFlipped = false;
          resetCards[secondIdx].isFlipped = false;
          setMemoryCards(resetCards);
          setFlippedIndexes([]);
        }, 1200);
      }
    }
  };

  // Game 6: DAILY CHALLENGE STATE
  const playDailyChallenge = () => {
    startQuiz(20);
  };

  // Game 7: WEEKLY CHALLENGE CLAIM HANDLERS
  const claimWeeklyChallenge = (id: string, xpRewardAmount: number) => {
    if (gameStats.challengesClaimed.includes(id)) return;
    
    setGameStats(prev => ({
      ...prev,
      challengesClaimed: [...prev.challengesClaimed, id]
    }));

    rewardXP(xpRewardAmount, "Haftalik maxsus topshiriq mukofoti!");
  };

  // Game 8: QUIZ RUSH STATE
  const [quizRushTimer, setQuizRushTimer] = useState(60);
  const [quizRushActive, setQuizRushActive] = useState(false);
  const [quizRushScore, setQuizRushScore] = useState(0);
  const [quizRushQuestion, setQuizRushQuestion] = useState<typeof TRIVIA_QUESTIONS[0] | null>(null);

  // Timer Countdown for Quiz Rush
  useEffect(() => {
    let intervalId: any;
    if (quizRushActive) {
      intervalId = setInterval(() => {
        setQuizRushTimer(prev => {
          if (prev <= 1) {
            clearInterval(intervalId);
            setQuizRushActive(false);
            // End of Quiz Rush
            const earnedXp = quizRushScore * 5;
            const isNewRecord = quizRushScore > gameStats.quizRushHighScore;
            
            setGameStats(prevStats => ({
              ...prevStats,
              quizRushHighScore: Math.max(prevStats.quizRushHighScore, quizRushScore),
              questionsSolved: prevStats.questionsSolved + quizRushScore
            }));

            rewardXP(earnedXp, `Quiz Rush Tezkor Viktorina (${quizRushScore} ta to'g'ri!)`);
            if (isNewRecord) {
              triggerLocalToast(`Yangi rekord! Quiz Rush eng yuqori balingiz: ${quizRushScore} ta! 🚀`, "success");
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalId);
  }, [quizRushActive, quizRushScore, gameStats.quizRushHighScore, rewardXP, triggerLocalToast]);

  const startQuizRush = () => {
    setQuizRushActive(true);
    setQuizRushTimer(60);
    setQuizRushScore(0);
    nextQuizRushQuestion();
  };

  const nextQuizRushQuestion = () => {
    const randomQ = TRIVIA_QUESTIONS[Math.floor(Math.random() * TRIVIA_QUESTIONS.length)];
    setQuizRushQuestion(randomQ);
  };

  const handleQuizRushAnswer = (optionIdx: number) => {
    if (!quizRushQuestion) return;
    const isCorrect = optionIdx === quizRushQuestion.correct;
    if (isCorrect) {
      setQuizRushScore(prev => prev + 1);
      triggerLocalToast("+5 XP!", "success");
    } else {
      triggerLocalToast("Xato!", "error");
    }
    nextQuizRushQuestion();
  };

  // Game 9: ACHIEVEMENTS STATE - LIST DEFINITION
  const ACHIEVEMENTS_LIST = [
    {
      id: "streak_7",
      title: "🔥 7 kunlik Streak",
      desc: "Kamida 7 kun ketma-ket tizimga kiring",
      target: 7,
      current: gameStats.weeklyQuestProgress.streakDays,
      unlocked: gameStats.weeklyQuestProgress.streakDays >= 7,
      badgeColor: "from-orange-500 to-red-600"
    },
    {
      id: "questions_1000",
      title: "📚 1000 ta savol",
      desc: "O'yinlar markazida 1000 ta savolga javob bering",
      target: 1000,
      current: gameStats.questionsSolved,
      unlocked: gameStats.questionsSolved >= 1000,
      badgeColor: "from-blue-500 to-indigo-600"
    },
    {
      id: "duel_master",
      title: "⚔️ Duel Master",
      desc: "Duellarda jami 20 marta g'alaba qozoning",
      target: 20,
      current: gameStats.duelsWon,
      unlocked: gameStats.duelsWon >= 20,
      badgeColor: "from-purple-500 to-pink-600"
    },
    {
      id: "league_champ",
      title: "🏆 Liga Chempioni",
      desc: "Afsonaviy Al-Xorazmiy ligasiga yetib boring",
      target: 24,
      current: currentLeagueIdx,
      unlocked: currentLeagueIdx >= 24,
      badgeColor: "from-yellow-400 to-amber-600"
    },
    {
      id: "boss_slayer",
      title: "👑 Boss Slayer",
      desc: "Bossga jami 10 martadan ko'p to'g'ri zarba bering",
      target: 10,
      current: gameStats.bossHits,
      unlocked: gameStats.bossHits >= 10,
      badgeColor: "from-emerald-500 to-teal-600"
    },
    {
      id: "rush_master",
      title: "🧠 Quiz Rush Master",
      desc: "Quiz Rush o'yinida 15 tadan yuqori rekord o'rnating",
      target: 15,
      current: gameStats.quizRushHighScore,
      unlocked: gameStats.quizRushHighScore >= 15,
      badgeColor: "from-cyan-500 to-blue-600"
    }
  ];

  // Game 10: REYTINGLAR STATE
  const [leaderboardCategory, setLeaderboardCategory] = useState<"overall" | "subject" | "league" | "team" | "top100_w" | "top100_m">("overall");
  const [selectedSubject, setSelectedSubject] = useState("Informatika");

  // Get active leaderboard list sorted appropriately
  const filteredLeaderboardList = React.useMemo(() => {
    let list = [...students];

    if (leaderboardCategory === "overall") {
      list.sort((a, b) => (b.activePoints || 0) - (a.activePoints || 0));
    } else if (leaderboardCategory === "subject") {
      // simulate subject points with standard math variance for demo high fidelity
      const withSubject = list.map(s => {
        const charSum = s.name.split("").reduce((sum, c) => sum + c.charCodeAt(0), 0);
        const subjectPoints = Math.max(10, Math.floor((s.activePoints || 0) * 0.4) + (charSum % 150));
        return { ...s, displayPoints: subjectPoints };
      });
      withSubject.sort((a, b) => b.displayPoints - a.displayPoints);
      return withSubject;
    } else if (leaderboardCategory === "league") {
      return [...leagueOpponents];
    } else if (leaderboardCategory === "team") {
      return [...gradeXpScores];
    } else if (leaderboardCategory === "top100_w") {
      // Simulate weekly top 100 (sorted descending, sliced to top 100)
      list.sort((a, b) => (b.activePoints || 0) - (a.activePoints || 0));
    } else if (leaderboardCategory === "top100_m") {
      // Simulate monthly top 100
      list.sort((a, b) => (b.activePoints || 0) - (a.activePoints || 0));
    }

    return list.slice(0, 100);
  }, [students, leaderboardCategory, leagueOpponents, gradeXpScores]);

  return (
    <div className="space-y-6">
      {/* HEADER CONTROLLER */}
      {activeGame !== "menu" && (
        <button
          onClick={() => {
            setActiveGame("menu");
            setDuelStatus("none");
            setBossStatus("none");
            setMemoryActive(false);
            setQuizIdx(-1);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-950 border border-slate-200/80 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-md active:scale-95 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>O'yinlar Ro'yxatiga Qaytish</span>
        </button>
      )}

      <AnimatePresence mode="wait">
        {/* VIEW 1: MAIN GAMES MENU SELECTION */}
        {activeGame === "menu" && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {/* CARD 1: AQLLILAR LIGASI */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-md hover:shadow-md hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-slate-200/80 flex items-center justify-center text-indigo-600 shadow-md">
                  <Shield className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-950 uppercase tracking-wider flex items-center gap-1.5">
                    <span>1. Aqllilar Ligasi</span>
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-950 text-[9px] font-bold rounded-md border border-slate-200/60 uppercase shadow-md">LIGA {currentLeagueIdx + 1}/25</span>
                  </h4>
                  <p className="text-xs text-slate-600 mt-2 font-medium leading-relaxed">
                    25 ta liga bo'ylab ko'tarilish janglari. 20 tadan raqobatchi. Har hafta yakunida Top 4 yuqoriga chiqadi, Oxirgi 4 pastga tushadi!
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveGame("league")}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-md active:scale-95 transition-all cursor-pointer"
              >
                Liganing Joriy Holati
              </button>
            </div>

            {/* CARD 2: JAMOAVIY LIGA */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-md hover:shadow-md hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-pink-50 border border-slate-200/80 flex items-center justify-center text-pink-600 shadow-md">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-950 uppercase tracking-wider">
                    2. Jamoaviy Liga
                  </h4>
                  <p className="text-xs text-slate-600 mt-2 font-medium leading-relaxed">
                    Sinflar va guruhlar o'zaro jamoaviy umumiy XP bo'yicha bellashadi. O'z sinfingizni eng yuqori cho'qqiga ko'taring!
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveGame("team")}
                className="w-full py-3 bg-pink-600 hover:bg-pink-500 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-md active:scale-95 transition-all cursor-pointer"
              >
                Sinflar Reytingi
              </button>
            </div>

            {/* CARD 3: DUELLAR */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-md hover:shadow-md hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-rose-50 border border-slate-200/80 flex items-center justify-center text-rose-600 shadow-md">
                  <Sword className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-950 uppercase tracking-wider flex items-center gap-1.5">
                    <span>3. Duellar (1v1)</span>
                    <span className="px-2 py-0.5 bg-rose-100 text-rose-950 text-[9px] font-bold rounded-md border border-slate-200/60 uppercase shadow-md">LIVE</span>
                  </h4>
                  <p className="text-xs text-slate-600 mt-2 font-medium leading-relaxed">
                    Istagan sinfdoshingiz yoki tasodifiy o'quvchi bilan 1v1 dars jangi. 10 ta o'tilgan savol. G'olibga katta bonus XP!
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveGame("duel")}
                className="w-full py-3 bg-rose-600 hover:bg-rose-500 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-md active:scale-95 transition-all cursor-pointer"
              >
                Duel Boshlash
              </button>
            </div>

            {/* CARD 4: BOSS JANGI */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-md hover:shadow-md hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-800 shadow-md">
                  <Skull className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-950 uppercase tracking-wider flex items-center gap-1.5">
                    <span>4. Boss jangi</span>
                    <span className="px-2 py-0.5 bg-slate-900 text-white text-[9px] font-bold rounded-md border border-slate-200/60 uppercase shadow-md">HAFTADA BIR</span>
                  </h4>
                  <p className="text-xs text-slate-600 mt-2 font-medium leading-relaxed">
                    Butun maktab bitta kuchli AI Bossga qarshi! Savollarga to'g'ri javob berib uning HP ini kamaytiring va maxsus XP yutib oling.
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setActiveGame("boss");
                }}
                className="w-full py-3 bg-slate-950 hover:bg-slate-800 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-md active:scale-95 transition-all cursor-pointer"
              >
                Bossga Hujum Qilish
              </button>
            </div>

            {/* CARD 5: MEMORY MATCH */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-md hover:shadow-md hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-slate-200/80 flex items-center justify-center text-emerald-600 shadow-md">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-950 uppercase tracking-wider">
                    5. Memory Match
                  </h4>
                  <p className="text-xs text-slate-600 mt-2 font-medium leading-relaxed">
                    Xotirani tekshirish kartalari. So'zlar va tarjimalarni, formulalar va ularning tushunchalarini tezroq moslang.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveGame("memory")}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-md active:scale-95 transition-all cursor-pointer"
              >
                O'yinni Boshlash
              </button>
            </div>

            {/* CARD 6: DAILY CHALLENGE */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-md hover:shadow-md hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-slate-200/80 flex items-center justify-center text-amber-600 shadow-md">
                  <CalendarDays className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-950 uppercase tracking-wider flex items-center gap-1.5">
                    <span>6. Daily Challenge</span>
                    <span className="px-2 py-0.5 bg-amber-100 text-amber-950 text-[9px] font-bold rounded-md border border-slate-200/60 uppercase shadow-md">KUNLIK</span>
                  </h4>
                  <p className="text-xs text-slate-600 mt-2 font-medium leading-relaxed">
                    Har kuni yangilanadigan 20 ta savolli marafon. Barcha savolni to'liq to'g'ri ishlaganlar uchun ulkan bonus XP mukofotlari!
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setActiveGame("daily");
                }}
                className="w-full py-3 bg-amber-600 hover:bg-amber-500 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-md active:scale-95 transition-all cursor-pointer"
              >
                Bugungi Topshiriq
              </button>
            </div>

            {/* CARD 7: WEEKLY CHALLENGE */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-md hover:shadow-md hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-cyan-50 border border-slate-200/80 flex items-center justify-center text-cyan-600 shadow-md">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-950 uppercase tracking-wider flex items-center gap-1.5">
                    <span>7. Weekly Challenge</span>
                    <span className="px-2 py-0.5 bg-cyan-100 text-cyan-950 text-[9px] font-bold rounded-md border border-slate-200/60 uppercase shadow-md">HAFTALIK</span>
                  </h4>
                  <p className="text-xs text-slate-600 mt-2 font-medium leading-relaxed">
                    Xatolarsiz 300 ta savol ishlash, 10 ta duel g'alabasi kabi haftalik murakkab maqsadlar. Bajarib, ulkan XP xazinasini oching!
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveGame("weekly")}
                className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-md active:scale-95 transition-all cursor-pointer"
              >
                Haftalik Maqsadlarim
              </button>
            </div>

            {/* CARD 8: QUIZ RUSH */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-md hover:shadow-md hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-violet-50 border border-slate-200/80 flex items-center justify-center text-violet-600 shadow-md">
                  <Timer className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-950 uppercase tracking-wider flex items-center gap-1.5">
                    <span>8. Quiz Rush (60s)</span>
                    <span className="px-2 py-0.5 bg-violet-100 text-violet-950 text-[9px] font-bold rounded-md border border-slate-200/60 uppercase shadow-md">HOT</span>
                  </h4>
                  <p className="text-xs text-slate-600 mt-2 font-medium leading-relaxed">
                    60 soniyada maksimal to'g'ri javob topish tezlik o'yini. Haftalik TOP 100 rekordlar jadvalida eng yuqori o'rinni egallang.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveGame("quiz_rush")}
                className="w-full py-3 bg-violet-600 hover:bg-violet-500 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-md active:scale-95 transition-all cursor-pointer"
              >
                Tezkor Start (60 soniya)
              </button>
            </div>

            {/* CARD 9: ACHIEVEMENTS */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-md hover:shadow-md hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-yellow-50 border border-slate-200/80 flex items-center justify-center text-yellow-600 shadow-md">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-950 uppercase tracking-wider">
                    9. Yutuqlar (Achievements)
                  </h4>
                  <p className="text-xs text-slate-600 mt-2 font-medium leading-relaxed">
                    Erishgan muvaffaqiyatlaringiz evaziga beriladigan maxsus unvon, unikal nishon va mukofot ko'krak nishonlari gridi.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveGame("achievements")}
                className="w-full py-3 bg-yellow-500 hover:bg-indigo-100 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-md active:scale-95 transition-all cursor-pointer"
              >
                Mening Nishonlarim
              </button>
            </div>

            {/* CARD 10: LEADERBOARDS */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-md hover:shadow-md hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-slate-200/80 flex items-center justify-center text-blue-600 shadow-md">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-950 uppercase tracking-wider">
                    10. Reyting Tizimi
                  </h4>
                  <p className="text-xs text-slate-600 mt-2 font-medium leading-relaxed">
                    Maktab bo'yicha umumiy reyting, fanlar, ligalar va sinflar bo'yicha taqsimotlar hamda Haftalik / Oylik TOP 100 ligalari.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveGame("leaderboards")}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-md active:scale-95 transition-all cursor-pointer"
              >
                Reytinglarni Ko'rish
              </button>
            </div>
          </motion.div>
        )}

        {/* VIEW 2: AQLLILAR LIGASI DETAILS */}
        {activeGame === "league" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-md space-y-6">
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                  <h3 className="text-base font-display font-bold text-slate-950 uppercase tracking-wider flex items-center gap-2">
                    <Shield className="w-6 h-6 text-indigo-600" />
                    Aqllilar Ligasi: <span className="text-indigo-600">{LEAGUE_NAMES[currentLeagueIdx]}</span>
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">Har ligada 20 ta faol o'quvchi bellashadi. Eng yaxshi 4 tasi yuqoriga chiqadi, oxirgi 4 tasi esa quyi ligaga tushadi.</p>
                </div>
                <div className="flex items-center gap-3 bg-indigo-50 border border-slate-200/80 px-4 py-2 rounded-xl shadow-md">
                  <Clock className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs font-bold text-indigo-950 uppercase">Mavsum Tugashiga: 4 kun 11 soat</span>
                </div>
              </div>

              {/* Progress visual representation */}
              <div className="relative pt-1">
                <div className="flex mb-2 items-center justify-between text-xs">
                  <span className="font-bold text-slate-750">Sizning ligangiz: {currentLeagueIdx + 1}-liga (Jami 25 ta)</span>
                  <span className="font-bold text-indigo-600">{( (currentLeagueIdx + 1) / 25 * 100 ).toFixed(0)}% O'sish</span>
                </div>
                <div className="overflow-hidden h-3.5 text-xs flex rounded-md bg-indigo-100 border border-slate-200/80 shadow-md">
                  <div
                    style={{ width: `${((currentLeagueIdx + 1) / 25) * 100}%` }}
                    className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-600 h-full"
                  />
                </div>
              </div>

              {/* Interactive Quiz Area */}
              {quizIdx === -1 ? (
                <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-5 flex flex-col md:flex-row justify-between items-center gap-4 shadow-md">
                  <div>
                    <h4 className="text-xs font-bold text-slate-850 uppercase tracking-wider">Liga ochkolari va XP ni oshirish</h4>
                    <p className="text-xs text-slate-600 mt-1">Hozirgi mavsumiy ligada ball yig'ish va peshqadamlik uchun 5 talik bahsda qatnashing.</p>
                  </div>
                  <button
                    onClick={() => startQuiz(5)}
                    className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer border border-slate-200/80 shadow-md hover:shadow-md active:scale-95 transition-all transition-all"
                  >
                    Liga Bahsini Boshlash (+5 XP/to'g'ri)
                  </button>
                </div>
              ) : quizIdx === 999 ? (
                <div className="bg-emerald-50 border border-slate-200/80 rounded-xl p-6 text-center space-y-4 shadow-md">
                  <h4 className="font-display font-bold text-sm text-emerald-950 uppercase tracking-wider">Bahs yakunlandi!</h4>
                  <p className="text-xs text-emerald-900">
                    Siz 5 ta savoldan <strong>{quizCorrectCount} tasiga</strong> to'g'ri javob berdingiz va jami <strong>+{quizCorrectCount * 5} XP</strong> liga bahsi mukofotini qo'lga kiritdingiz!
                  </p>
                  <button
                    onClick={() => setQuizIdx(-1)}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider border border-slate-200/80 shadow-md hover:shadow-md active:scale-95 transition-all transition-all cursor-pointer"
                  >
                    Liganing jadvaliga qaytish
                  </button>
                </div>
              ) : (
                <div className="bg-slate-900 text-white border border-slate-100 rounded-xl p-6 space-y-4 shadow-md">
                  <div className="flex justify-between text-[10px] font-bold uppercase text-indigo-400 tracking-wider">
                    <span>SAVOL {quizIdx + 1} / 5</span>
                    <span>LIGA MATCH</span>
                  </div>
                  <h4 className="text-sm font-bold font-sans text-white">{currentQuizQuestions[quizIdx]?.q}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                    {currentQuizQuestions[quizIdx]?.options.map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleQuizAnswer(oIdx)}
                        className="p-3 bg-slate-800 hover:bg-indigo-950 text-left rounded-xl text-xs transition-all cursor-pointer border border-slate-200/80 shadow-md hover:shadow-md hover:scale-[1.01] transition-all active:translate-x-0 active:translate-y-0"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* League Standings Table */}
              <div className="border border-slate-200/80 rounded-xl overflow-hidden shadow-md">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200/80 text-[10px] font-bold text-slate-800 uppercase tracking-wider">
                      <th className="py-3 px-4 text-center">O'rin</th>
                      <th className="py-3 px-4">Ism Familiya</th>
                      <th className="py-3 px-4">Sinf</th>
                      <th className="py-3 px-4 text-right">Ochko (XP)</th>
                      <th className="py-3 px-4 text-center">Holat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leagueOpponents.map((opp, index) => {
                      const rank = index + 1;
                      const isTop4 = rank <= 4;
                      const isBottom4 = rank >= 17;
                      return (
                        <tr
                          key={opp.id}
                          className={`border-b border-slate-200 text-xs transition-colors ${
                            opp.isMe ? "bg-indigo-50 font-bold" : "hover:bg-slate-50"
                          }`}
                        >
                          <td className="py-3 px-4 text-center font-bold">
                            {rank === 1 && "🥇"}
                            {rank === 2 && "🥈"}
                            {rank === 3 && "🥉"}
                            {rank > 3 && rank}
                          </td>
                          <td className="py-3 px-4 flex items-center gap-2">
                            {opp.isMe ? (
                              <span className="text-indigo-900 font-extrabold">{opp.name} (Siz)</span>
                            ) : (
                              <span className="text-slate-800">{opp.name}</span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-slate-500 font-medium">{opp.grade}</td>
                          <td className="py-3 px-4 text-right font-mono font-bold text-slate-850">{opp.xp} XP</td>
                          <td className="py-3 px-4 text-center font-bold">
                            {isTop4 && <span className="text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded uppercase text-[9px]">▲ Yuqori</span>}
                            {isBottom4 && <span className="text-rose-600 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded uppercase text-[9px]">▼ QuYi</span>}
                            {!isTop4 && !isBottom4 && <span className="text-slate-400 font-normal">-</span>}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 3: JAMOAVIY LIGA (TEAM LEAGUE) */}
        {activeGame === "team" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-md space-y-6">
              <div>
                <h3 className="text-base font-display font-bold text-slate-950 uppercase tracking-wider flex items-center gap-2">
                  <Users className="w-6 h-6 text-pink-600" />
                  Jamoaviy Liga: Sinf va Guruhlar Bellashuvi
                </h3>
                <p className="text-xs text-slate-600 mt-1">Sinflardagi barcha o'quvchilarning faol ochkolari yig'indisi hisoblanadi. Joriy haftaning g'olib sinfiga qo'shimcha bonuslar ulashiladi.</p>
              </div>

              {/* Weekly Champion Visual Card */}
              {gradeXpScores.length > 0 && (
                <div className="bg-gradient-to-br from-pink-50 to-amber-50 border border-slate-200/80 p-5 rounded-xl flex flex-col sm:flex-row justify-between items-center gap-4 shadow-md">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-amber-100 border border-slate-200/60 rounded-full flex items-center justify-center text-3xl animate-bounce shadow-md">
                      👑
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-pink-700 uppercase tracking-wider block">Haftalik peshqadam jamoa</span>
                      <h4 className="font-display font-bold text-base text-slate-950 uppercase tracking-wide">
                        {gradeXpScores[0].grade} Sinf Jamoasi
                      </h4>
                      <p className="text-xs text-slate-600 font-medium">Ushbu guruh jami {gradeXpScores[0].xp} XP bilan yetakchilik qilmoqda!</p>
                    </div>
                  </div>
                  <div className="px-4 py-2 bg-pink-600 border border-slate-200/80 text-white font-bold text-xs rounded-xl uppercase tracking-wider shadow-md">
                    Chempionlik Unvoni
                  </div>
                </div>
              )}

              {/* Jamoaga yordam berish interfeysi */}
              {quizIdx === -1 ? (
                <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-5 flex flex-col md:flex-row justify-between items-center gap-4 shadow-md">
                  <div>
                    <h4 className="text-xs font-bold text-slate-850 uppercase tracking-wider">O'z sinfingizni yuqoriga ko'taring!</h4>
                    <p className="text-xs text-slate-600 mt-1">Har bir to'g'ri ishlangan savol sinf hisobiga qo'shilib jamoa reytingini oshiradi.</p>
                  </div>
                  <button
                    onClick={() => startQuiz(5)}
                    className="px-6 py-3 bg-pink-600 hover:bg-pink-500 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md hover:shadow-md active:scale-95 transition-all transition-all"
                  >
                    Jamoaviy Turnirda Qatnashish (+5 XP)
                  </button>
                </div>
              ) : quizIdx === 999 ? (
                <div className="bg-emerald-50 border border-slate-200/80 rounded-xl p-6 text-center space-y-4 shadow-md">
                  <h4 className="font-display font-bold text-sm text-emerald-950 uppercase tracking-wider">Turnir marafoni tugadi!</h4>
                  <p className="text-xs text-emerald-900">
                    Siz o'z sinfingiz foydasiga <strong>{quizCorrectCount} ta</strong> savolni to'g'ri yechdingiz va sinfingizga <strong>+{quizCorrectCount * 5} XP</strong> kiritdingiz!
                  </p>
                  <button
                    onClick={() => setQuizIdx(-1)}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider border border-slate-200/80 shadow-md hover:shadow-md active:scale-95 transition-all transition-all cursor-pointer"
                  >
                    Sinflar reytingiga qaytish
                  </button>
                </div>
              ) : (
                <div className="bg-slate-900 text-white border border-slate-100 rounded-xl p-6 space-y-4 shadow-md">
                  <div className="flex justify-between text-[10px] font-bold uppercase text-pink-400 tracking-wider">
                    <span>SAVOL {quizIdx + 1} / 5</span>
                    <span>SINF KUBOGI</span>
                  </div>
                  <h4 className="text-sm font-bold font-sans text-white">{currentQuizQuestions[quizIdx]?.q}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                    {currentQuizQuestions[quizIdx]?.options.map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleQuizAnswer(oIdx)}
                        className="p-3 bg-slate-800 hover:bg-pink-950 text-left rounded-xl text-xs transition-all cursor-pointer border border-slate-200/80 shadow-md hover:shadow-md hover:scale-[1.01] transition-all active:translate-x-0 active:translate-y-0"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Team Leaderboard list */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-850 uppercase tracking-wider">Sinflar reyting jadvali</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {gradeXpScores.map((g, idx) => (
                    <div
                      key={g.grade}
                      className={`p-4 rounded-xl border-2 transition-all flex justify-between items-center ${
                        g.isMyClass 
                          ? "border-pink-500 bg-pink-50/20 shadow-[3px_3px_0px_0px_rgba(219,39,119,1)]" 
                          : "border-slate-200/60 bg-white shadow-md"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs border border-slate-200/60 ${
                          idx === 0 ? "bg-amber-100 text-amber-950" :
                          idx === 1 ? "bg-slate-150 text-slate-950" :
                          idx === 2 ? "bg-orange-100 text-orange-950" :
                          "bg-slate-50 text-slate-400"
                        }`}>
                          {idx + 1}
                        </span>
                        <div>
                          <span className="font-display font-bold text-xs text-slate-950 uppercase tracking-wide block">
                            {g.grade} Sinf Jamoasi
                          </span>
                          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                            {g.isMyClass ? "Sizning Sinfingiz" : "Raqib Jamoa"}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-mono font-bold text-xs text-pink-600 block">{g.xp} XP</span>
                        <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-bold">Sinf jami</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 4: DUELLAR (1v1 Duels) */}
        {activeGame === "duel" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-md space-y-6">
              <div>
                <h3 className="text-base font-display font-bold text-slate-950 uppercase tracking-wider flex items-center gap-2">
                  <Sword className="w-6 h-6 text-rose-600" />
                  Duellar Markazi: 1v1 dars jangi
                </h3>
                <p className="text-xs text-slate-600 mt-1">Sinov savollariga tezkor javob bering. To'g'ri javobga +5 XP beriladi. Duel g'olibiga qo'shimcha +25 XP bonusi beriladi!</p>
              </div>

              {/* DUEL STATE none */}
              {duelStatus === "none" && (
                <div className="text-center py-10 max-w-sm mx-auto space-y-6 bg-slate-50 border border-slate-200/80 rounded-xl p-6 shadow-md">
                  <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto text-2xl border border-slate-200/80 shadow-md">
                    ⚔️
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-bold text-slate-950 uppercase tracking-wider">Raqibni aniqlash</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Maktab bo'ylab hozir online bo'lgan birorta o'quvchini avtomatik dars jangga chaqirasiz. Savollar o'tilgan darslardan.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setDuelStatus("searching");
                      setSearchTimer(0);
                    }}
                    className="w-full py-4 bg-rose-600 hover:bg-rose-500 text-white border border-slate-200/80 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-md active:scale-95 transition-all cursor-pointer"
                  >
                    Raqib qidirishni boshlash
                  </button>
                </div>
              )}

              {/* DUEL STATE searching */}
              {duelStatus === "searching" && (
                <div className="text-center py-12 max-w-sm mx-auto space-y-6 bg-slate-50 border border-slate-200/80 rounded-xl p-6 shadow-md">
                  <div className="relative">
                    <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto text-rose-600 text-2xl border border-slate-200/80 shadow-md animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center font-bold text-xs text-rose-700">
                      {searchTimer}s
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-slate-950 uppercase tracking-wider animate-pulse">Raqib qidirilmoqda...</h4>
                    <p className="text-xs text-slate-500">Tizimda mos reytingdagi o'quvchi tekshirilmoqda. Iltimos, tabni yopmang.</p>
                  </div>
                  <button
                    onClick={() => setDuelStatus("none")}
                    className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-[10px] border border-slate-200/80 font-extrabold uppercase rounded-lg tracking-wider shadow-md cursor-pointer"
                  >
                    Qidirishni bekor qilish
                  </button>
                </div>
              )}

              {/* DUEL STATE ready */}
              {duelStatus === "ready" && (
                <div className="text-center py-8 max-w-md mx-auto space-y-6 bg-slate-50 border border-slate-200/80 rounded-xl p-6 shadow-md">
                  <h4 className="text-sm font-bold text-slate-950 uppercase tracking-wider">Raqib topildi!</h4>
                  <div className="flex justify-center items-center gap-6">
                    {/* Me */}
                    <div className="text-center space-y-1.5 w-1/3">
                      <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center mx-auto text-2xl border border-slate-200/80 shadow-md">
                        👨‍🎓
                      </div>
                      <p className="font-bold text-xs text-slate-950 truncate">{student.name}</p>
                      <span className="text-[10px] text-slate-500 font-bold uppercase">{student.grade}-sinf</span>
                    </div>

                    {/* VS */}
                    <span className="text-xl font-bold text-rose-600 italic animate-pulse">VS</span>

                    {/* Opponent */}
                    <div className="text-center space-y-1.5 w-1/3">
                      <div className="w-14 h-14 bg-rose-100 rounded-full flex items-center justify-center mx-auto text-2xl border border-slate-200/80 shadow-md">
                        🥷
                      </div>
                      <p className="font-bold text-xs text-slate-950 truncate">{duelOpponent?.name}</p>
                      <span className="text-[10px] text-slate-500 font-bold uppercase">{duelOpponent?.grade}-sinf</span>
                    </div>
                  </div>

                  <button
                    onClick={startDuelGame}
                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-md active:scale-95 transition-all transition-all cursor-pointer"
                  >
                    Jangni boshlash! (10 ta savol)
                  </button>
                </div>
              )}

              {/* DUEL STATE playing */}
              {duelStatus === "playing" && (
                <div className="space-y-6">
                  {/* Scoreboard progress bars */}
                  <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200/80 shadow-md">
                    <div>
                      <div className="flex justify-between text-xs font-bold text-slate-800 mb-1">
                        <span className="truncate max-w-[100px] sm:max-w-none">Siz: {student.name}</span>
                        <span className="text-indigo-600 shrink-0">{duelPlayerScore} / 10 to'g'ri</span>
                      </div>
                      <div className="w-full bg-slate-200 h-3.5 rounded-md border border-slate-200/60 overflow-hidden">
                        <div style={{ width: `${(duelPlayerScore/10)*100}%` }} className="bg-indigo-600 h-full transition-all" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-bold text-slate-800 mb-1">
                        <span className="truncate max-w-[100px] sm:max-w-none">{duelOpponent?.name}</span>
                        <span className="text-rose-600 shrink-0">{duelOppScore} / 10 to'g'ri</span>
                      </div>
                      <div className="w-full bg-slate-200 h-3.5 rounded-md border border-slate-200/60 overflow-hidden">
                        <div style={{ width: `${(duelOppScore/10)*100}%` }} className="bg-rose-500 h-full transition-all" />
                      </div>
                    </div>
                  </div>

                  {/* Question visualizer */}
                  <div className="bg-slate-900 text-white border border-slate-100 rounded-xl p-6 space-y-4 shadow-md">
                    <div className="flex justify-between text-[10px] font-bold uppercase text-indigo-400 tracking-wider">
                      <span>SAVOL {duelIdx + 1} / 10</span>
                      <span>DARS DUELLI</span>
                    </div>
                    <h4 className="text-sm font-bold font-sans text-white">{duelQuestions[duelIdx]?.q}</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                      {duelQuestions[duelIdx]?.options.map((opt, oIdx) => {
                        const isSelectedByMe = duelSelectedOption === oIdx;
                        const isSelectedByOpp = duelOppSelectedOption === oIdx;
                        
                        let btnStyle = "bg-slate-800 hover:bg-indigo-950 border-slate-200/60 shadow-md";
                        if (isSelectedByMe && isSelectedByOpp) {
                          btnStyle = "bg-violet-700 border-slate-200/60 shadow-md ring-2 ring-violet-400";
                        } else if (isSelectedByMe) {
                          btnStyle = "bg-indigo-700 border-slate-200/60 shadow-md ring-2 ring-indigo-400";
                        } else if (isSelectedByOpp) {
                          btnStyle = "bg-rose-700 border-slate-200/60 shadow-md ring-2 ring-rose-400";
                        }

                        return (
                          <button
                            key={oIdx}
                            disabled={duelSelectedOption !== null}
                            onClick={() => handleDuelAnswer(oIdx)}
                            className={`p-3 text-left rounded-xl text-xs transition-all border-2 flex justify-between items-center ${btnStyle} ${
                              duelSelectedOption === null ? "cursor-pointer hover:scale-[1.01] transition-all" : "cursor-not-allowed"
                            }`}
                          >
                            <span>{opt}</span>
                            <div className="flex gap-1.5 shrink-0 ml-2">
                              {isSelectedByMe && <span className="bg-white text-indigo-900 text-[8px] font-bold px-1 py-0.5 rounded border border-slate-200/60 uppercase">Siz</span>}
                              {isSelectedByOpp && <span className="bg-white text-rose-900 text-[8px] font-bold px-1 py-0.5 rounded border border-slate-200/60 uppercase">Raqib</span>}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Duel logs */}
                  <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 max-h-36 overflow-y-auto space-y-1 shadow-md">
                    <h5 className="text-[10px] font-bold text-slate-800 uppercase tracking-widest border-b border-slate-250 pb-1 mb-2">Jang xronikasi</h5>
                    {duelLogs.map((log, index) => (
                      <p key={index} className="text-[11px] text-slate-700 font-bold leading-relaxed">{log}</p>
                    ))}
                  </div>
                </div>
              )}

              {/* DUEL STATE finished */}
              {duelStatus === "finished" && (
                <div className="text-center py-10 max-w-sm mx-auto space-y-6 bg-slate-50 border border-slate-200/80 rounded-xl p-6 shadow-md">
                  {duelPlayerScore > duelOppScore ? (
                    <div className="space-y-4">
                      <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto text-3xl animate-bounce border border-slate-200/80 shadow-md">
                        👑
                      </div>
                      <h4 className="font-display font-bold text-lg text-emerald-600 uppercase tracking-wider">Yorqin G'alaba!</h4>
                      <p className="text-xs text-slate-600 font-medium">
                        Siz raqibni <strong>{duelPlayerScore} : {duelOppScore}</strong> hisobida mag'lub qildingiz va <strong>+50 XP</strong> unvoni va g'alaba mukofotiga ega bo'ldingiz!
                      </p>
                    </div>
                  ) : duelPlayerScore === duelOppScore ? (
                    <div className="space-y-4">
                      <div className="w-16 h-16 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center mx-auto text-3xl border border-slate-200/80 shadow-md">
                        🤝
                      </div>
                      <h4 className="font-display font-bold text-lg text-amber-600 uppercase tracking-wider">Durang Natija!</h4>
                      <p className="text-xs text-slate-600 font-medium">
                        Jang teng yakunlandi, <strong>{duelPlayerScore} : {duelOppScore}</strong>. Siz <strong>+35 XP</strong> yutib oldingiz.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto text-3xl border border-slate-200/80 shadow-md">
                        🛡️
                      </div>
                      <h4 className="font-display font-bold text-lg text-rose-600 uppercase tracking-wider">Mag'lubiyat</h4>
                      <p className="text-xs text-slate-600 font-medium">
                        Afsuski, siz <strong>{duelPlayerScore} : {duelOppScore}</strong> hisobida yutqazdingiz. Mag'lubiyat bo'lsa-da, sizga <strong>+{duelPlayerScore * 5} XP</strong> berildi. Keyingi safar g'olib bo'lishingizga ishonamiz!
                      </p>
                    </div>
                  )}

                  <button
                    onClick={() => {
                      setDuelStatus("none");
                    }}
                    className="w-full py-3.5 bg-slate-950 hover:bg-slate-800 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md active:scale-95 transition-all cursor-pointer"
                  >
                    Yangi Duel qidirish
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* VIEW 5: BOSS JANGI */}
        {activeGame === "boss" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-md space-y-6">
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                  <h3 className="text-base font-display font-bold text-slate-950 uppercase tracking-wider flex items-center gap-2">
                    <Skull className="w-6 h-6 text-slate-950 animate-pulse" />
                    AI Boss Reyd Jangi: Algoritm Lordi v2.0
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">Haftalik umumiy hamkorlik reyd o'yini. Savollarga to'g'ri javob berib uning sog'ligini nolga tushiring!</p>
                </div>
                <div className="bg-red-50 border border-slate-200/80 px-4 py-2 rounded-xl text-right shadow-md">
                  <span className="text-[9px] font-bold text-red-700 uppercase tracking-wider block">Global reyd bossi</span>
                  <span className="text-xs font-mono font-bold text-red-955 uppercase">Joriy HP: {bossHp} / 5000 HP</span>
                </div>
              </div>

              {/* Boss HP Bar visualizer with status */}
              <div className="space-y-3 bg-slate-950 p-6 rounded-xl border border-slate-100 relative overflow-hidden shadow-md">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center select-none pointer-events-none opacity-10">
                  <span className="text-7xl font-sans">👿</span>
                </div>

                <div className="flex justify-between items-center text-xs font-bold text-slate-400">
                  <span>Boss: ALGORITM LORDI</span>
                  <span className="font-mono text-red-500 font-extrabold">{((bossHp/5000)*100).toFixed(0)}% HP</span>
                </div>

                {/* Giant animated health bar */}
                <div className="w-full bg-slate-800 h-6 rounded-md overflow-hidden border border-slate-200/80 shadow-inner">
                  <div 
                    style={{ width: `${(bossHp/5000)*100}%` }} 
                    className="bg-gradient-to-r from-red-600 via-rose-500 to-orange-500 h-full transition-all duration-1000 shadow-lg"
                  />
                </div>

                {bossHp <= 0 ? (
                  <p className="text-center text-emerald-400 font-bold text-xs uppercase tracking-wider animate-pulse pt-2">
                    🏆 BOSS MAĞLUB QILINDI! TABRIKLAYMIZ!
                  </p>
                ) : (
                  <p className="text-center text-rose-400 font-bold text-[10px] uppercase tracking-widest pt-2">
                    Barcha o'quvchilar reyd jangga safarbar etilgan!
                  </p>
                )}
              </div>

              {/* Boss fight interactive arena */}
              {bossHp <= 0 ? (
                <div className="bg-emerald-50 border border-slate-200/80 rounded-xl p-6 text-center space-y-4 shadow-md">
                  <h4 className="font-display font-bold text-sm text-emerald-950 uppercase tracking-wider">Katta G'alaba!</h4>
                  <p className="text-xs text-emerald-900">
                    Maktab jamoasi birgalikda Algoritm Lordini mag'lub etdi! Reydda ishtirok etgan barcha o'quvchilarga, jumladan sizga ham, <strong>+50 XP Boss Slayer Bonusi</strong> berildi!
                  </p>
                  <button
                    onClick={() => {
                      setBossHp(5000);
                      localStorage.setItem(`boss_hp_stu_${student.id}`, "5000");
                      setBossStatus("none");
                    }}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md active:scale-95 transition-all transition-all cursor-pointer"
                  >
                    Bossni qayta tiriltirish (Sinov)
                  </button>
                </div>
              ) : bossStatus === "none" ? (
                <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-5 flex flex-col md:flex-row justify-between items-center gap-4 shadow-md">
                  <div>
                    <h4 className="text-xs font-bold text-slate-850 uppercase tracking-wider">Bossga hujum qilish</h4>
                    <p className="text-xs text-slate-600 mt-1">5 ta dars savoli bo'yicha jangga kiring. Har to'g'ri javob bossga zarba beradi!</p>
                  </div>
                  <button
                    onClick={startBossFight}
                    className="px-6 py-3 bg-red-600 hover:bg-red-500 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md hover:shadow-md active:scale-95 transition-all transition-all"
                  >
                    Reyd Jangga Kirish (+5 XP)
                  </button>
                </div>
              ) : quizIdx === 999 ? (
                <div className="bg-emerald-50 border border-slate-200/80 rounded-xl p-6 text-center space-y-4 shadow-md">
                  <h4 className="font-display font-bold text-sm text-emerald-950 uppercase tracking-wider">Jang yakunlandi!</h4>
                  <p className="text-xs text-emerald-900">
                    Siz ushbu reyd raundida bossga jami <strong>{bossDamageDealt} HP talofat</strong> yetkazdingiz va <strong>+{quizCorrectCount * 5} XP</strong> mukofot ball oldingiz!
                  </p>
                  <button
                    onClick={() => setBossStatus("none")}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md active:scale-95 transition-all transition-all cursor-pointer"
                  >
                    Arena ko'rinishiga qaytish
                  </button>
                </div>
              ) : (
                <div className="bg-slate-900 text-white border border-slate-100 rounded-xl p-6 space-y-4 shadow-md">
                  <div className="flex justify-between text-[10px] font-bold uppercase text-red-400 tracking-wider">
                    <span>SAVOL {quizIdx + 1} / 5</span>
                    <span>BOSS REYDI JANGI</span>
                  </div>
                  <h4 className="text-sm font-bold font-sans text-white">{currentQuizQuestions[quizIdx]?.q}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                    {currentQuizQuestions[quizIdx]?.options.map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleBossQuizAnswer(oIdx)}
                        className="p-3 bg-slate-800 hover:bg-red-950 text-left rounded-xl text-xs transition-all cursor-pointer border border-slate-200/80 shadow-md hover:shadow-md hover:scale-[1.01] transition-all active:translate-x-0 active:translate-y-0"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Battle Logs simulation */}
              {bossStatus === "fighting" && (
                <div className="bg-slate-950 border border-slate-200/80 rounded-xl p-4 max-h-36 overflow-y-auto space-y-1 text-slate-300 font-mono text-[10px] shadow-md">
                  <h5 className="text-[10px] font-bold text-red-400 uppercase tracking-widest border-b border-slate-800 pb-1 mb-2">Hujum xronikalari</h5>
                  {bossLogs.map((log, index) => (
                    <p key={index} className="leading-relaxed font-bold">{log}</p>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* VIEW 6: MEMORY MATCH */}
        {activeGame === "memory" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-md space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-200/80 pb-4">
                <div>
                  <h3 className="text-base font-display font-bold text-slate-950 uppercase tracking-wider flex items-center gap-2">
                    <Zap className="w-6 h-6 text-emerald-600 animate-pulse" />
                    Memory Match: Xotira Sinovi
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">Kartalardagi so'z/tarjima yoki formula/nom juftliklarini to'g'ri topib oching. Har bir juftlikka +5 XP!</p>
                </div>
                
                {memoryActive && (
                  <div className="bg-emerald-50 border border-slate-200/80 px-4 py-2 rounded-xl text-slate-950 font-bold text-xs uppercase tracking-wider shadow-md">
                    Vaqt: {memoryTime}s
                  </div>
                )}
              </div>

              {!memoryActive && memoryMatchedCount === 0 && (
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-850 uppercase tracking-wider text-center">Mavzuni tanlang va boshlang:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
                    <button
                      onClick={() => initMemoryGame("english")}
                      className="p-5 bg-indigo-50 border border-slate-200/80 hover:bg-indigo-100 rounded-xl text-center font-bold text-xs text-indigo-950 uppercase tracking-wider cursor-pointer shadow-md hover:shadow-md active:scale-95 transition-all transition-all"
                    >
                      Ingliz tili (So'z ↔ Tarjima)
                    </button>
                    <button
                      onClick={() => initMemoryGame("math")}
                      className="p-5 bg-pink-50 border border-slate-200/80 hover:bg-pink-100 rounded-xl text-center font-bold text-xs text-pink-950 uppercase tracking-wider cursor-pointer shadow-md hover:shadow-md active:scale-95 transition-all transition-all"
                    >
                      Matematika (Formula ↔ Javob)
                    </button>
                    <button
                      onClick={() => initMemoryGame("geography")}
                      className="p-5 bg-emerald-50 border border-slate-200/80 hover:bg-emerald-100 rounded-xl text-center font-bold text-xs text-emerald-950 uppercase tracking-wider cursor-pointer shadow-md hover:shadow-md active:scale-95 transition-all transition-all"
                    >
                      Geografiya (Davlat ↔ Poytaxt)
                    </button>
                  </div>
                </div>
              )}

              {/* Memory Match Card Grid */}
              {(memoryActive || memoryMatchedCount > 0) && (
                <div className="space-y-6">
                  <p className="text-xs font-bold text-slate-800 text-center uppercase tracking-wider">
                    Mavzu: {MEMORY_CATEGORIES[memoryMode].title}
                  </p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                    {memoryCards.map((card, idx) => {
                      const isFlippedOrMatched = card.isFlipped || card.isMatched;
                      return (
                        <div
                          key={card.id}
                          onClick={() => handleCardClick(idx)}
                          className={`h-28 rounded-xl border-2 cursor-pointer transition-all duration-200 flex items-center justify-center p-3 text-center ${
                            card.isMatched 
                              ? "bg-emerald-100 border-slate-200/60 text-emerald-950 font-bold scale-95 shadow-md" 
                              : card.isFlipped 
                              ? "bg-indigo-50 border-slate-200/60 text-indigo-950 font-bold shadow-md" 
                              : "bg-slate-900 border-slate-200/60 text-indigo-400 hover:bg-slate-850 shadow-md hover:shadow-md hover:scale-[1.01] transition-all active:translate-x-0 active:translate-y-0"
                          }`}
                        >
                          {isFlippedOrMatched ? (
                            <span className="text-xs font-sans break-words leading-tight uppercase font-extrabold">{card.val}</span>
                          ) : (
                            <Gamepad2 className="w-8 h-8 text-indigo-400" />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {!memoryActive && memoryMatchedCount === 4 && (
                    <div className="text-center space-y-4 pt-4 border-t border-slate-200/80">
                      <h4 className="font-display font-bold text-sm text-emerald-950 uppercase tracking-wider">Tabriklaymiz! O'yin yakunlandi!</h4>
                      <p className="text-xs text-slate-650 font-medium">Barcha 4 ta juftlikni {memoryTime} soniyada xatolarsiz to'g'ri topdingiz!</p>
                      <button
                        onClick={() => {
                          setMemoryMatchedCount(0);
                        }}
                        className="px-5 py-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md active:scale-95 transition-all transition-all"
                      >
                        Qayta O'ynash
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* VIEW 7: DAILY CHALLENGE */}
        {activeGame === "daily" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-md space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <h3 className="text-base font-display font-bold text-slate-950 uppercase tracking-wider flex items-center gap-2">
                    <CalendarDays className="w-6 h-6 text-amber-600" />
                    Daily Challenge: Kunlik Marafon
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">Har kuni yangilanadigan 20 ta savollik dars marafoni. To'liq bajarganga qo'shimcha bonus taqdim qilinadi.</p>
                </div>
                <div className="bg-amber-50 border border-slate-200/80 px-4 py-2 rounded-xl text-amber-950 font-mono font-bold text-xs uppercase text-right shadow-md">
                  BUGUNGI BONUS: +40 XP
                </div>
              </div>

              {quizIdx === -1 ? (
                <div className="text-center py-10 max-w-md mx-auto space-y-6 bg-slate-50 border border-slate-200/80 rounded-xl p-6 shadow-md">
                  <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto text-2xl border border-slate-200/80 shadow-md">
                    🎯
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-bold text-slate-950 uppercase tracking-wider">Kunlik 20 ta savol</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Sinfingiz dars dasturi va eng muhim fanlar bo'yicha tuzilgan unikal 20 ta topshiriq. Bugun hali qatnashmadingiz.
                    </p>
                  </div>
                  <button
                    onClick={playDailyChallenge}
                    className="w-full py-4 bg-amber-600 hover:bg-amber-500 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-md active:scale-95 transition-all transition-all cursor-pointer"
                  >
                    Kunlik Marafonni Boshlash
                  </button>
                </div>
              ) : quizIdx === 999 ? (
                <div className="bg-emerald-50 border border-slate-200/80 rounded-xl p-6 text-center space-y-4 shadow-md">
                  <h4 className="font-display font-bold text-sm text-emerald-950 uppercase tracking-wider">Marafon tugadi!</h4>
                  <p className="text-xs text-emerald-900">
                    Siz 20 ta savoldan <strong>{quizCorrectCount} tasini</strong> to'g'ri bajardingiz! Hisobingizga jami <strong>+{quizCorrectCount * 5} XP</strong> qo'shildi!
                  </p>
                  {quizCorrectCount === 20 && (
                    <p className="text-xs text-amber-800 font-bold uppercase tracking-wide">
                      Super! 20/20 natija uchun unikal +40 XP bonus berildi! 🎉
                    </p>
                  )}
                  <button
                    onClick={() => setQuizIdx(-1)}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md active:scale-95 transition-all transition-all cursor-pointer"
                  >
                    Asosiy sahifaga qaytish
                  </button>
                </div>
              ) : (
                <div className="bg-slate-900 text-white border border-slate-100 rounded-xl p-6 space-y-4 shadow-md">
                  <div className="flex justify-between text-[10px] font-bold uppercase text-amber-400 tracking-wider">
                    <span>SAVOL {quizIdx + 1} / 20</span>
                    <span>KUNLIK CHALANGE</span>
                  </div>
                  <h4 className="text-sm font-bold font-sans text-white">{currentQuizQuestions[quizIdx]?.q}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                    {currentQuizQuestions[quizIdx]?.options.map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleQuizAnswer(oIdx)}
                        className="p-3 bg-slate-800 hover:bg-amber-950 text-left rounded-xl text-xs transition-all cursor-pointer border border-slate-200/80 shadow-md hover:shadow-md hover:scale-[1.01] transition-all active:translate-x-0 active:translate-y-0"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* VIEW 8: WEEKLY CHALLENGES */}
        {activeGame === "weekly" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-md space-y-6">
              <div>
                <h3 className="text-base font-display font-bold text-slate-950 uppercase tracking-wider flex items-center gap-2">
                  <Target className="w-6 h-6 text-cyan-600" />
                  Weekly Challenges: Haftalik Rejalar
                </h3>
                <p className="text-xs text-slate-600 mt-1">Har hafta boshida qo'yiladigan maktab bo'yicha global vazifalar. Bajarib bo'lib maxsus katta mukofotlarni bosing.</p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    id: "w_questions",
                    title: "300 ta savol ishlash",
                    desc: "O'yinlar markazi, duellar va ligalarda jami 300 ta savolga javob bering.",
                    target: 300,
                    current: gameStats.questionsSolved,
                    reward: 150
                  },
                  {
                    id: "w_duels",
                    title: "10 ta duel o'ynash",
                    desc: "1v1 dars duelida kamida 10 marta qatnashib tajriba to'plang.",
                    target: 10,
                    current: gameStats.duelsPlayed,
                    reward: 100
                  },
                  {
                    id: "w_accuracy",
                    title: "95% aniqlik darajasi",
                    desc: "O'rtacha to'g'ri javob foizini 95% va undan yuqori natijaga yetkazing.",
                    target: 95,
                    current: gameStats.weeklyQuestProgress.accuracyCount > 0 
                      ? Math.round(gameStats.weeklyQuestProgress.accuracySum / gameStats.weeklyQuestProgress.accuracyCount) 
                      : 80, // default fallback
                    reward: 200,
                    isPercent: true
                  },
                  {
                    id: "w_streak",
                    title: "5 kun ketma-ket faol bo'lish",
                    desc: "Ketma-ket 5 kun tizimga kirib dars topshiriqlarini bajaring.",
                    target: 5,
                    current: gameStats.weeklyQuestProgress.streakDays,
                    reward: 80
                  }
                ].map((task) => {
                  const isCompleted = task.current >= task.target;
                  const isClaimed = gameStats.challengesClaimed.includes(task.id);
                  const progressPct = Math.min(100, Math.round((task.current / task.target) * 100));

                  return (
                    <div 
                      key={task.id}
                      className={`p-5 rounded-xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                        isClaimed 
                          ? "border-slate-300 bg-slate-50/50 opacity-80" 
                          : "border-slate-200/60 bg-white shadow-md"
                      }`}
                    >
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] border border-slate-200/60 font-bold ${
                            isCompleted ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-500"
                          }`}>
                            ✓
                          </span>
                          <h4 className="font-display font-bold text-xs text-slate-950 uppercase tracking-wide">
                            {task.title}
                          </h4>
                        </div>
                        <p className="text-[11px] text-slate-600 font-bold leading-relaxed max-w-md">{task.desc}</p>
                        
                        {/* Progress Bar */}
                        <div className="space-y-1 max-w-xs">
                          <div className="flex justify-between text-[9px] font-bold text-slate-700">
                            <span>Jarayon: {task.current} / {task.target} {task.isPercent ? "%" : ""}</span>
                            <span>{progressPct}%</span>
                          </div>
                          <div className="w-full bg-slate-100 h-3 border border-slate-200/60 rounded-md overflow-hidden shadow-inner">
                            <div 
                              style={{ width: `${progressPct}%` }} 
                              className={`h-full ${isCompleted ? "bg-emerald-500" : "bg-cyan-500"}`} 
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-end sm:self-center">
                        <div className="text-right">
                          <span className="font-mono font-bold text-xs text-cyan-600 block">+{task.reward} XP</span>
                          <span className="text-[8px] text-slate-500 uppercase tracking-widest block font-bold">Mukofot</span>
                        </div>
                        {isClaimed ? (
                          <button
                            disabled
                            className="px-4 py-2 bg-slate-100 text-slate-400 text-[10px] border-2 border-slate-200 font-bold uppercase rounded-lg cursor-not-allowed"
                          >
                            Olingan
                          </button>
                        ) : isCompleted ? (
                          <button
                            onClick={() => claimWeeklyChallenge(task.id, task.reward)}
                            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] border border-slate-200/80 font-bold uppercase rounded-xl tracking-wider shadow-md active:scale-95 transition-all transition-all cursor-pointer"
                          >
                            Olish
                          </button>
                        ) : (
                          <button
                            disabled
                            className="px-4 py-2 bg-slate-100 text-slate-400 text-[10px] border border-slate-250 font-bold uppercase rounded-lg cursor-not-allowed"
                          >
                            Faol emas
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 9: QUIZ RUSH */}
        {activeGame === "quiz_rush" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-md space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <h3 className="text-base font-display font-bold text-slate-950 uppercase tracking-wider flex items-center gap-2">
                    <Timer className="w-6 h-6 text-violet-600 animate-pulse" />
                    Quiz Rush (60s): Tezkor Marafon
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">60 soniya ichida imkon boricha ko'proq savolga to'g'ri javob bering. Har bitta to'g'ri javob uchun +5 XP!</p>
                </div>
                <div className="bg-violet-50 border border-slate-200/80 px-4 py-2 rounded-xl text-right shadow-md">
                  <span className="text-[9px] font-bold text-violet-700 uppercase tracking-wider block">Shaxsiy rekord</span>
                  <span className="text-xs font-mono font-bold text-violet-950 uppercase">{gameStats.quizRushHighScore} Ta To'g'ri</span>
                </div>
              </div>

              {!quizRushActive ? (
                <div className="text-center py-10 max-w-sm mx-auto space-y-6 bg-slate-50 border border-slate-200/80 rounded-xl p-6 shadow-md">
                  <div className="w-16 h-16 bg-violet-50 text-violet-600 rounded-full flex items-center justify-center mx-auto text-3xl border border-slate-200/80 shadow-md">
                    ⏱️
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-bold text-slate-955 uppercase tracking-wider">60 soniyali marafon</h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">
                      Savolga javob berishingiz bilan keyingisi chiqadi. Vaqt tez o'tadi, diqqatni jamlang va shaxsiy rekordingizni yangilang!
                    </p>
                  </div>
                  <button
                    onClick={startQuizRush}
                    className="w-full py-4 bg-violet-600 hover:bg-violet-500 border border-slate-200/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md active:scale-95 transition-all cursor-pointer"
                  >
                    Tezkor Startni Bosish
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Rush HUD */}
                  <div className="flex justify-between items-center bg-slate-50 border border-slate-200/80 p-4 rounded-xl shadow-md">
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-violet-600 animate-pulse" />
                      <div>
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Qolgan vaqt</span>
                        <span className={`text-base font-mono font-bold ${quizRushTimer <= 10 ? "text-rose-600 animate-bounce" : "text-slate-800"}`}>
                          {quizRushTimer} soniya
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">To'g'ri topildi</span>
                      <span className="text-base font-mono font-bold text-violet-600">{quizRushScore} Ta</span>
                    </div>
                  </div>

                  {/* Interactive Question */}
                  {quizRushQuestion && (
                    <div className="bg-slate-900 text-white border border-slate-100 rounded-xl p-6 space-y-4 shadow-md">
                      <div className="flex justify-between text-[10px] font-bold uppercase text-violet-400 tracking-wider">
                        <span>FAN: {quizRushQuestion.subject}</span>
                        <span>TEZKOR VIKTORINA</span>
                      </div>
                      <h4 className="text-sm font-bold font-sans text-white">{quizRushQuestion.q}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                        {quizRushQuestion.options.map((opt, oIdx) => (
                          <button
                            key={oIdx}
                            onClick={() => handleQuizRushAnswer(oIdx)}
                            className="p-3 bg-slate-800 hover:bg-violet-950 text-left rounded-xl text-xs transition-all cursor-pointer border border-slate-200/80 shadow-md hover:shadow-md hover:scale-[1.01] transition-all active:translate-x-0 active:translate-y-0"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* VIEW 10: ACHIEVEMENTS (YUTUQLAR) */}
        {activeGame === "achievements" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-md space-y-6">
              <div>
                <h3 className="text-base font-display font-bold text-slate-950 uppercase tracking-wider flex items-center gap-2">
                  <Award className="w-6 h-6 text-yellow-600" />
                  Mening Gamified Nishon va Unvonlarim
                </h3>
                <p className="text-xs text-slate-600 mt-1">O'yinlar markazida faol o'ynash va natijalarni yaxshilash orqali beriladigan maxsus ko'krak nishonlar kolleksiyasi.</p>
              </div>

              {/* Achievements Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {ACHIEVEMENTS_LIST.map((ach) => {
                  const pct = Math.min(100, Math.round((ach.current / ach.target) * 100));
                  return (
                    <div
                      key={ach.id}
                      className={`rounded-xl border-2 p-5 flex flex-col justify-between gap-4 relative overflow-hidden transition-all duration-300 ${
                        ach.unlocked 
                          ? "border-slate-200/60 bg-gradient-to-br from-amber-50/50 to-white shadow-md scale-100" 
                          : "border-slate-300 bg-white/70 opacity-80"
                      }`}
                    >
                      <div className="flex gap-4">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${
                          ach.unlocked ? ach.badgeColor : "from-slate-300 to-slate-400"
                        } flex items-center justify-center shrink-0 border border-slate-200/80 shadow-md text-white font-bold text-lg select-none relative`}>
                          {ach.unlocked ? "🌟" : "🔒"}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-display font-bold text-xs text-slate-950 uppercase tracking-wide truncate">
                            {ach.title}
                          </h4>
                          <p className="text-[10px] text-slate-600 font-bold leading-relaxed mt-1">{ach.desc}</p>
                        </div>
                      </div>

                      {/* Progress bar inside badge */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[9px] font-bold text-slate-700 uppercase tracking-wider">
                          <span>Progress: {ach.current} / {ach.target}</span>
                          <span>{pct}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-3 border border-slate-200/60 rounded-md overflow-hidden shadow-inner">
                          <div 
                            style={{ width: `${pct}%` }} 
                            className={`h-full ${ach.unlocked ? "bg-amber-500" : "bg-slate-300"}`} 
                          />
                        </div>
                      </div>

                      {ach.unlocked && (
                        <span className="absolute top-2 right-2 text-[8px] font-bold text-slate-950 bg-amber-400 px-2 py-0.5 rounded-full border border-slate-200/60 uppercase tracking-widest">
                          Yutilgan
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 11: REYTINGLAR & LEADERBOARD (10. REYTINGLAR) */}
        {activeGame === "leaderboards" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-md space-y-6">
              <div>
                <h3 className="text-base font-display font-bold text-slate-950 uppercase tracking-wider flex items-center gap-2">
                  <Trophy className="w-6 h-6 text-blue-600" />
                  Maktab Reyting Tizimi hamda Top 100 ligalari
                </h3>
                <p className="text-xs text-slate-600 mt-1">Sinf, maktab, ligalar va dars jadvali bo'yicha eng yuqori ochko to'plagan o'quvchilar rekordlari.</p>
              </div>

              {/* Sub tabs inside Leaderboard */}
              <div className="flex flex-wrap gap-2 border-b border-slate-200/80 pb-4">
                {[
                  { id: "overall", label: "Umumiy", icon: Trophy },
                  { id: "subject", label: "Fanlar", icon: BookOpen },
                  { id: "league", label: "Liga", icon: Shield },
                  { id: "team", label: "Sinflar", icon: Users },
                  { id: "top100_w", label: "Haftalik Top 100", icon: Flame },
                  { id: "top100_m", label: "Oylik Top 100", icon: Award }
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = leaderboardCategory === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setLeaderboardCategory(item.id as any)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border border-slate-200/80 ${
                        isActive
                          ? "bg-blue-600 text-white shadow-md"
                          : "bg-slate-50 text-slate-850 border-slate-200/60 hover:bg-slate-100 active:scale-95 transition-all"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Subject selector if 'subject' is selected */}
              {leaderboardCategory === "subject" && (
                <div className="flex flex-wrap gap-1.5">
                  {["Informatika", "Matematika", "English", "Fizika"].map(subj => (
                    <button
                      key={subj}
                      onClick={() => setSelectedSubject(subj)}
                      className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-widest transition-colors cursor-pointer border border-slate-200/80 ${
                        selectedSubject === subj
                          ? "bg-slate-950 text-white shadow-md"
                          : "bg-slate-50 text-slate-850 hover:bg-slate-100"
                      }`}
                    >
                      {subj}
                    </button>
                  ))}
                </div>
              )}

              {/* Display Table */}
              <div className="border border-slate-200/80 rounded-xl overflow-hidden shadow-md bg-white">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200/80 text-[10px] font-bold text-slate-850 uppercase tracking-wider">
                      <th className="py-3 px-4 text-center w-16">O'rin</th>
                      <th className="py-3 px-4">
                        {leaderboardCategory === "team" ? "Sinf Jamoasi" : "Ism Familiya"}
                      </th>
                      {leaderboardCategory !== "team" && <th className="py-3 px-4">Sinf</th>}
                      <th className="py-3 px-4 text-right">Ochko (XP)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLeaderboardList.map((row: any, index) => {
                      const rank = index + 1;
                      const isMe = row.id === student.id || row.isMe || row.grade === student.grade;
                      
                      return (
                        <tr
                          key={row.id || row.grade || index}
                          className={`border-b border-slate-300 text-xs transition-colors ${
                            isMe ? "bg-blue-50/90 font-extrabold" : "hover:bg-slate-50"
                          }`}
                        >
                          <td className="py-3 px-4 text-center font-bold text-slate-950">
                            {rank === 1 && "🥇"}
                            {rank === 2 && "🥈"}
                            {rank === 3 && "🥉"}
                            {rank > 3 && rank}
                          </td>
                          <td className="py-3 px-4">
                            {leaderboardCategory === "team" ? (
                              <span className="text-slate-950 uppercase font-bold">{row.grade} Sinf Jamoasi</span>
                            ) : (
                              <span className="text-slate-950 font-bold">{row.name}</span>
                            )}
                          </td>
                          {leaderboardCategory !== "team" && (
                            <td className="py-3 px-4 text-slate-600 font-extrabold">{row.grade}</td>
                          )}
                          <td className="py-3 px-4 text-right font-mono font-bold text-slate-900">
                            {row.displayPoints || row.activePoints || row.xp || 0} XP
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
