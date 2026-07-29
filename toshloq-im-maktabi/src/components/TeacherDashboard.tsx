import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  User,
  LogOut,
  Plus,
  Search,
  Filter,
  TrendingUp,
  Award,
  ChevronRight,
  BookOpen,
  UserCheck,
  Clock,
  Menu,
  X,
  MessageSquare,
  Send,
  GraduationCap,
  Award as AwardIcon,
  Smile,
  FileDown,
  CheckCircle,
  AlertCircle,
  ShieldAlert,
  AlertTriangle,
  Lock,
  Unlock,
  Save,
  Check,
  PlusCircle,
  Trash2,
  FileSpreadsheet,
  Download
} from "lucide-react";
import { Student, ScheduleItem, Exam, SchoolDocument, Teacher, StudentWarning, FocusViolation } from "../types";
import AgencyLogo from "./AgencyLogo";

interface TeacherDashboardProps {
  teacher: Teacher;
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  schedules: ScheduleItem[];
  exams: Exam[];
  documents: SchoolDocument[];
  focusViolations?: FocusViolation[];
  setFocusViolations?: React.Dispatch<React.SetStateAction<FocusViolation[]>>;
  onLogout: () => void;
}

export default function TeacherDashboard({
  teacher,
  students,
  setStudents,
  schedules,
  exams,
  documents,
  focusViolations = [],
  setFocusViolations,
  onLogout,
}: TeacherDashboardProps) {
  const [activeTab, setActiveTab] = useState<"dashboard" | "journal" | "my-class" | "schedule" | "documents" | "chat">("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchStudent, setSearchStudent] = useState("");
  const [toastMessage, setToastMessage] = useState<{ text: string; type: "success" | "info" | "error" } | null>(null);

  // Director assigned subject classes (Dars beradigan sinflar)
  const directorAssignedClasses = teacher.assignedClasses && teacher.assignedClasses.length > 0
    ? teacher.assignedClasses
    : ["9-A", "10-B", "11-A"];

  // Homeroom class assigned by Director (Sinf rahbarligi)
  const homeroomGrade = (teacher.grade && teacher.grade !== "Mavjud emas" && teacher.grade !== "Sinf rahbari emas")
    ? teacher.grade
    : null;

  // Combined unique classes for teacher
  const teacherClasses = Array.from(new Set([
    ...directorAssignedClasses,
    ...(homeroomGrade ? [homeroomGrade] : [])
  ])).filter(Boolean);

  const finalClasses = teacherClasses.length > 0 ? teacherClasses : ["9-A", "10-B", "11-A"];

  const [selectedClassToManage, setSelectedClassToManage] = useState<string>(() => finalClasses[0]);

  // ---------------------------------------------------------
  // DARSLAR JURNALI (Gradebook / Journal) States
  // ---------------------------------------------------------
  const [selectedJournalClass, setSelectedJournalClass] = useState<string>(() => directorAssignedClasses[0]);
  const [journalDate, setJournalDate] = useState<string>(() => new Date().toISOString().split("T")[0]);
  const [bsbMaxScore, setBsbMaxScore] = useState<number>(25); // Teacher customizable BSB max score
  const chsbMaxScore = 40; // Constant 40 max rating for CHSB

  // Journal records: studentId -> { attendance, dailyScore, bsbScore, chsbScore }
  const [journalRecords, setJournalRecords] = useState<Record<string, {
    attendance: "keldi" | "kelmadi" | "sababli" | "sababsiz";
    dailyScore: number;
    bsbScore: number;
    chsbScore: number;
  }>>({});

  // Load journal records when selected class or date changes
  useEffect(() => {
    const key = `toshloq_journal_${selectedJournalClass}_${journalDate}`;
    const saved = localStorage.getItem(key);
    const currentStudents = students.filter(s => s.grade === selectedJournalClass);

    if (saved) {
      try {
        setJournalRecords(JSON.parse(saved));
        return;
      } catch (e) {}
    }

    // Default initial records for each student in selected class
    const initialRecs: Record<string, {
      attendance: "keldi" | "kelmadi" | "sababli" | "sababsiz";
      dailyScore: number;
      bsbScore: number;
      chsbScore: number;
    }> = {};

    currentStudents.forEach((stu, idx) => {
      initialRecs[stu.id] = {
        attendance: "keldi",
        dailyScore: idx % 2 === 0 ? 9 : 10,
        bsbScore: Math.min(bsbMaxScore, 20 + (idx % 5)),
        chsbScore: Math.min(40, 32 + (idx % 8))
      };
    });

    setJournalRecords(initialRecs);
  }, [selectedJournalClass, journalDate, students]);

  // ---------------------------------------------------------
  // OGOHLANTIRISH TUSHGAN O'QUVCHILAR (Warnings) States
  // ---------------------------------------------------------
  const [warnings, setWarnings] = useState<StudentWarning[]>(() => {
    const saved = localStorage.getItem("toshloq_warnings");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: "w_1",
        studentId: "stu_1",
        studentName: "Sardorbek Rahimjonov",
        grade: "9-A",
        reason: "Dars jarayonida diqqatni buzib, telefondan ruxsatsiz foydalandi.",
        severity: "yuqori",
        date: "2026-07-22",
        isResolved: false
      },
      {
        id: "w_2",
        studentId: "default_biloliddin",
        studentName: "Biloliddin Akramov",
        grade: "11-A",
        reason: "BSB natijasi past va 2 kun sababsiz dars qoldirdi.",
        severity: "o'rta",
        date: "2026-07-20",
        isResolved: true
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem("toshloq_warnings", JSON.stringify(warnings));
  }, [warnings]);

  const [showWarningModal, setShowWarningModal] = useState(false);
  const [newWarningStudentId, setNewWarningStudentId] = useState<string>("");
  const [newWarningReason, setNewWarningReason] = useState<string>("");
  const [newWarningSeverity, setNewWarningSeverity] = useState<"yuqori" | "o'rta" | "past">("yuqori");

  // Homework creation states
  const [showHomeworkModal, setShowHomeworkModal] = useState(false);
  const [hwTaskText, setHwTaskText] = useState("");
  const [hwDeadline, setHwDeadline] = useState("Ertaga soat 18:00 gacha");
  const [hwXpReward, setHwXpReward] = useState(15);
  const [hwSelectedGrades, setHwSelectedGrades] = useState<string[]>([finalClasses[0]]);

  // Test creation states
  const [showTestModal, setShowTestModal] = useState(false);
  const [newTestTitle, setNewTestTitle] = useState("");
  const [newTestTimeLimit, setNewTestTimeLimit] = useState(20);
  const [newTestSelectedGrades, setNewTestSelectedGrades] = useState<string[]>([finalClasses[0]]);
  const [newTestQuestions, setNewTestQuestions] = useState<Array<{
    text: string;
    options: string[];
    correct: number;
  }>>([
    { text: "1. Kvadratik tenglama ildizlarining ko'paytmasi nimaga teng?", options: ["Diskriminantga", "Ozod hadga (Viyet bo'yicha)", "X1 va X2 yig'indisiga", "Nolga"], correct: 1 },
    { text: "2. Quyidagilardan qaysi biri to'g'ri bog'lovchi hisoblanadi?", options: ["Chunki", "Ammo", "Va", "Barcha javoblar to'g'ri"], correct: 3 },
    { text: "3. Birinchi hisoblash mashinalari (EHM) qaysi asrda paydo bo'lgan?", options: ["XVII asr", "XVIII asr", "XIX asr", "XX asr"], correct: 3 },
    { text: "4. Web-sahifa yaratish uchun qaysi gipermatnli tildan foydalaniladi?", options: ["Python", "C++", "HTML", "Java"], correct: 2 },
    { text: "5. Alisher Navoiy yozgan mashhur dostonlar to'plami qanday ataladi?", options: ["Devon", "Xamsa", "G'azallar", "Chor Devon"], correct: 1 },
  ]);

  // Chat states
  const [selectedChannel, setSelectedChannel] = useState(homeroomGrade ? "general" : "teachers");
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { id: "m_1", channel: "general", sender: "Mansurov Dilshodbek", role: "O'qituvchi", text: "Assalomu alaykum o'quvchilar, bugun 11-A sinfida dasturlash bo'yicha amaliy darsimiz kompyuter xonasida bo'lib o'tadi.", time: "08:12", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80" },
    { id: "m_2", channel: "general", sender: "Biloliddin Akramov", role: "O'quvchi", text: "Vaalaykum assalom ustoz, tushundik darsga tayyormiz.", time: "08:15", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" },
    { id: "m_3", channel: "general", sender: "Sobirova Barnoxon", role: "O'qituvchi", text: "Matematikadan olimpiada masalalari kanalga yuklandi, yechishga harakat qilib ko'ringlar.", time: "08:32", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" },
    { id: "m_4", channel: "teachers", sender: "Sobirova Barnoxon", role: "O'qituvchi", text: "Hurmatli hamkasblar, bugungi pedagogik kengash soat 15:00 da direktor xonasida boshlanadi.", time: "09:05", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" },
    { id: "m_5", channel: "teachers", sender: "Usmonov Farhod", role: "O'qituvchi", text: "Katta rahmat eslatma uchun, barcha materiallarim tayyor.", time: "09:12", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&auto=format&fit=crop&q=80" }
  ]);

  // Award XP state
  const [xpAmount, setXpAmount] = useState<number>(50);
  const [xpReason, setXpReason] = useState<string>("Darsda faol qatnashdi");

  const triggerToast = (text: string, type: "success" | "info" | "error" = "success") => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Filter students belonging to the currently selected class
  const classStudents = students.filter(s => s.grade === selectedClassToManage);
  const totalClassStudents = classStudents.length;

  const avgClassAttendance = totalClassStudents > 0
    ? Math.round(classStudents.reduce((acc, s) => acc + s.attendance, 0) / totalClassStudents)
    : 100;

  const totalClassPoints = classStudents.reduce((acc, s) => acc + (s.activePoints || 0), 0);
  const totalClassCertificates = classStudents.reduce((acc, s) => acc + (s.certificates || 0), 0);

  // Filter homeroom students
  const homeroomStudents = homeroomGrade ? students.filter(s => s.grade === homeroomGrade) : [];
  const homeroomWarnings = warnings.filter(w => homeroomGrade && w.grade === homeroomGrade);

  // Journal Save Handler
  const handleSaveJournal = () => {
    const key = `toshloq_journal_${selectedJournalClass}_${journalDate}`;
    localStorage.setItem(key, JSON.stringify(journalRecords));

    // Update students points & attendance in global state
    setStudents(prev => prev.map(s => {
      if (s.grade === selectedJournalClass && journalRecords[s.id]) {
        const rec = journalRecords[s.id];
        const addedXp = (rec.attendance === "keldi" ? 10 : 0) + (rec.dailyScore * 5) + (rec.bsbScore * 2) + (rec.chsbScore * 3);
        const newAtt = rec.attendance === "keldi" ? Math.min(100, (s.attendance || 90) + 1) : Math.max(0, (s.attendance || 90) - 5);
        return {
          ...s,
          attendance: newAtt,
          activePoints: (s.activePoints || 0) + addedXp
        };
      }
      return s;
    }));

    triggerToast(`${selectedJournalClass} sinfi jurnali muvaffaqiyatli saqlandi! Ballar o'quvchilarga biriktirildi. 📚`, "success");
  };

  // Set all attendance in journal to "keldi"
  const handleMarkAllPresentInJournal = () => {
    const updated = { ...journalRecords };
    const currentStudents = students.filter(s => s.grade === selectedJournalClass);
    currentStudents.forEach(stu => {
      updated[stu.id] = {
        ...(updated[stu.id] || { dailyScore: 8, bsbScore: 20, chsbScore: 30 }),
        attendance: "keldi"
      };
    });
    setJournalRecords(updated);
    triggerToast("Barcha o'quvchilar 'Keldi' deb belgilandi!", "info");
  };

  // Add new Warning Handler
  const handleAddWarning = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWarningStudentId) {
      triggerToast("Iltimos, o'quvchini tanlang!", "error");
      return;
    }
    if (!newWarningReason.trim()) {
      triggerToast("Iltimos, ogohlantirish sababini kiriting!", "error");
      return;
    }

    const targetStudent = students.find(s => s.id === newWarningStudentId);
    if (!targetStudent) return;

    const newWarn: StudentWarning = {
      id: "w_" + Date.now(),
      studentId: targetStudent.id,
      studentName: targetStudent.name,
      grade: targetStudent.grade,
      reason: newWarningReason.trim(),
      severity: newWarningSeverity,
      date: new Date().toISOString().split("T")[0],
      isResolved: false
    };

    setWarnings(prev => [newWarn, ...prev]);
    setShowWarningModal(false);
    setNewWarningReason("");
    setNewWarningStudentId("");
    triggerToast(`${targetStudent.name} uchun ogohlantirish qayd etildi!`, "warning" as any);
  };

  // Toggle warning resolved status
  const handleToggleWarningResolved = (id: string) => {
    setWarnings(prev => prev.map(w => {
      if (w.id === id) {
        const nextState = !w.isResolved;
        triggerToast(nextState ? "Ogohlantirish yechildi deb belgilandi." : "Ogohlantirish faollashtirildi.", "info");
        return { ...w, isResolved: nextState };
      }
      return w;
    }));
  };

  // Freeze / Unfreeze student account
  const handleToggleFreezeStudent = (studentId: string) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const nextStatus = !s.isFrozen;
        triggerToast(nextStatus ? `${s.name} hisobi vaqtincha muzlatildi!` : `${s.name} hisobi qayta tiklandi!`, nextStatus ? "error" : "success");
        return {
          ...s,
          isFrozen: nextStatus,
          freezeReason: nextStatus ? "Sinf rahbari tomonidan ogohlantirish sababli muzlatildi" : undefined
        };
      }
      return s;
    }));
  };

  // Delete Warning
  const handleDeleteWarning = (id: string) => {
    setWarnings(prev => prev.filter(w => w.id !== id));
    triggerToast("Ogohlantirish o'chirildi", "info");
  };

  // Homework creation handler
  const handleAssignHomework = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hwTaskText.trim()) {
      triggerToast("Iltimos, vazifa matnini kiriting!", "error");
      return;
    }
    if (hwSelectedGrades.length === 0) {
      triggerToast("Iltimos, kamida bitta sinfni tanlang!", "error");
      return;
    }

    const newHwId = "hw_" + Date.now();
    const newHw = {
      id: newHwId,
      subject: teacher.subject,
      task: hwTaskText.trim(),
      deadline: hwDeadline.trim() || "Ertaga soat 18:00 gacha",
      xpReward: Number(hwXpReward),
      status: "Kutilmoqda"
    };

    hwSelectedGrades.forEach(grade => {
      const gradeStudents = students.filter(s => s.grade === grade);
      gradeStudents.forEach(stu => {
        const key = `homeworks_stu_${stu.id}`;
        let existingHws = [];
        try {
          const saved = localStorage.getItem(key);
          existingHws = saved ? JSON.parse(saved) : [];
        } catch(e) {
          existingHws = [];
        }
        const updated = [newHw, ...existingHws];
        localStorage.setItem(key, JSON.stringify(updated));
      });
    });

    triggerToast(`Vazifa muvaffaqiyatli ${hwSelectedGrades.join(", ")} sinflariga yuborildi! 🚀`, "success");
    setHwTaskText("");
    setShowHomeworkModal(false);
  };

  // Test creation handler
  const handleCreateTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTestTitle.trim()) {
      triggerToast("Iltimos, test sarlavhasini kiriting!", "error");
      return;
    }
    if (newTestSelectedGrades.length === 0) {
      triggerToast("Iltimos, kamida bitta sinfni tanlang!", "error");
      return;
    }

    const newTestId = "test_" + Date.now();
    const correctOptions = newTestQuestions.map(q => {
      const optionLetters = ["A", "B", "C", "D"];
      return optionLetters[q.correct] || "A";
    });

    const newTest = {
      id: newTestId,
      subject: teacher.subject,
      teacher: teacher.name,
      title: newTestTitle.trim(),
      description: `${teacher.subject} fanidan maxsus nazorat testi.`,
      timeLimit: Number(newTestTimeLimit) || 20,
      questionCount: newTestQuestions.length,
      correctAnswers: correctOptions,
      questions: newTestQuestions.map((q, idx) => ({
        id: `q${idx + 1}`,
        subject: teacher.subject,
        text: q.text,
        options: q.options,
        correct: q.correct
      })),
      status: "not_started",
      score: null,
      earnedXp: null,
      assignedGrade: newTestSelectedGrades.join(", ")
    };

    newTestSelectedGrades.forEach(grade => {
      const gradeStudents = students.filter(s => s.grade === grade);
      gradeStudents.forEach(stu => {
        const key = `tests_list_stu_${stu.id}`;
        let existingTests = [];
        try {
          const saved = localStorage.getItem(key);
          if (saved) existingTests = JSON.parse(saved);
        } catch(e) {
          existingTests = [];
        }
        const updated = [newTest, ...existingTests];
        localStorage.setItem(key, JSON.stringify(updated));
      });
    });

    triggerToast(`Yangi test muvaffaqiyatli ${newTestSelectedGrades.join(", ")} sinflariga yuborildi! 📝`, "success");
    setNewTestTitle("");
    setShowTestModal(false);
  };

  // Award XP handler
  const handleAwardXP = (studentId: string) => {
    const target = students.find(s => s.id === studentId);
    if (target) {
      triggerToast(`${target.name} o'quvchisiga +${xpAmount} XP berildi!`);
    }
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const newPts = (s.activePoints || 0) + xpAmount;
        return { ...s, activePoints: newPts };
      }
      return s;
    }));
  };

  // Give Certificate handler
  const handleAwardCertificate = (studentId: string) => {
    const target = students.find(s => s.id === studentId);
    if (target) {
      triggerToast(`${target.name} o'quvchisiga sertifikat topshirildi va 200 XP berildi!`, "success");
    }
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const newCerts = (s.certificates || 0) + 1;
        const newPts = (s.activePoints || 0) + 200;
        return { ...s, certificates: newCerts, activePoints: newPts };
      }
      return s;
    }));
  };

  // Toggle Attendance handler
  const handleToggleAttendance = (studentId: string, currentAtt: number) => {
    const target = students.find(s => s.id === studentId);
    if (target) {
      triggerToast(`${target.name} davomati yangilandi!`, "info");
    }
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const newAtt = currentAtt >= 100 ? 0 : 100;
        return { ...s, attendance: newAtt };
      }
      return s;
    }));
  };

  // Plus Attendance handler
  const handlePlusAttendance = (studentId: string) => {
    const target = students.find(s => s.id === studentId);
    if (target) {
      triggerToast(`${target.name} davomati +10% oshirildi va +15 XP berildi! 🌟`, "success");
    }
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const currentAtt = s.attendance || 0;
        const newAtt = Math.min(100, currentAtt + 10);
        const newPts = (s.activePoints || 0) + 15;
        return { ...s, attendance: newAtt, activePoints: newPts };
      }
      return s;
    }));
  };

  // Send message in Telegram group chat
  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const newMsg = {
      id: "m_" + Date.now(),
      channel: selectedChannel,
      sender: teacher.name,
      role: "O'qituvchi",
      text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      avatar: teacher.avatar
    };
    setChatMessages(prev => [...prev, newMsg]);
    setChatInput("");
  };

  const getStudentAvatar = (s: Student) => {
    if (s.avatar) return s.avatar;
    if (s.name.includes("Biloliddin")) {
      return "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80";
    }
    if (s.name.includes("Sardor")) {
      return "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80";
    }
    if (s.name.includes("Madina")) {
      return "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80";
    }
    const isFemale = s.name.endsWith("a") || s.name.endsWith("eva") || s.name.endsWith("ova");
    if (isFemale) {
      return "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80";
    }
    return `https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80`;
  };

  return (
    <div className="flex h-screen w-screen bg-slate-100 overflow-hidden relative p-0" id="teacher-panel">
      {/* Dynamic Toast System */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -40, scale: 0.95 }}
            className={`fixed top-12 right-12 z-55 px-5 py-3.5 rounded-xl shadow-md flex items-center gap-3 border border-slate-200/80 text-xs font-bold uppercase tracking-wider ${
              toastMessage.type === "success"
                ? "bg-[#4ade80] text-slate-950"
                : toastMessage.type === "error"
                ? "bg-[#fca5a5] text-slate-950"
                : "bg-[#a5b4fc] text-slate-950"
            }`}
          >
            <CheckCircle className="w-4.5 h-4.5 shrink-0" />
            <span>{toastMessage.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar - Desktop Navigation */}
      <aside className="hidden lg:flex flex-col w-72 bg-[#15133c] text-white shrink-0 h-full justify-between p-6 z-20 border-r border-slate-200/40 shadow-md">
        <div className="space-y-8">
          {/* Logo Brand */}
          <div className="flex items-center gap-3.5 pb-5 border-b border-white/10" id="sb-branding">
            <div className="w-11 h-11 bg-indigo-950 rounded-xl p-1 flex items-center justify-center border-2 border-amber-400/60 shadow-md shrink-0">
              <AgencyLogo size={32} />
            </div>
            <div>
              <span className="font-display font-bold text-white text-sm tracking-wider uppercase block">
                TOSHLOQ IM
              </span>
              <span className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest block">
                Pedagogik Tizim
              </span>
            </div>
          </div>

          {/* Teacher Profile Widget */}
          <div className="bg-indigo-900/30 border border-slate-200/80 p-3.5 rounded-xl flex gap-3 items-center shadow-md">
            <img src={teacher.avatar} alt={teacher.name} className="w-10 h-10 rounded-lg border border-slate-200/80 object-cover shrink-0" />
            <div className="min-w-0">
              <h4 className="text-xs font-bold text-white truncate uppercase">{teacher.name}</h4>
              <p className="text-[10px] text-indigo-300 font-extrabold truncate uppercase mt-0.5">{teacher.subject}</p>
              <span className="inline-block text-[8px] bg-indigo-500 border border-slate-200/60 text-white font-bold uppercase px-1.5 py-0.5 rounded mt-1">
                {homeroomGrade ? `${homeroomGrade} sinf rahbari` : "Sinf rahbari emas"}
              </span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="space-y-2">
            {[
              { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
              { id: "journal", label: "Darslar Jurnali", icon: BookOpen },
              { id: "my-class", label: "Mening Sinfim", icon: Users, badge: homeroomGrade || undefined },
              { id: "schedule", label: "Dars Jadvali", icon: Calendar },
              { id: "chat", label: "Telegram Chat", icon: MessageSquare },
              { id: "documents", label: "Hujjatlar", icon: FileText }
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border-2 ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/10 border-slate-200/60 shadow-md"
                      : "text-indigo-200 border-transparent hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? "text-slate-950" : "text-indigo-300"}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge ? (
                    <span className="text-[9px] bg-emerald-500 text-slate-950 px-1.5 py-0.5 rounded-full font-extrabold uppercase">
                      {item.badge}
                    </span>
                  ) : (
                    <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isActive ? "opacity-100 text-slate-950" : "opacity-0"}`} />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Logout Section */}
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 border-2 border-rose-500/25 hover:border-rose-500 text-rose-350 hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
        >
          <LogOut className="w-4.5 h-4.5" />
          <span>Tizimdan chiqish</span>
        </button>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col h-full overflow-hidden min-w-0">
        {/* Top Navigation Header */}
        <header className="h-16 bg-white border-b border-slate-200/80 shrink-0 px-6 flex items-center justify-between z-10 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 bg-slate-100 text-slate-900 rounded-xl hover:bg-slate-200 transition-all"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">O'qituvchi Kabineti</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-xs font-bold text-slate-950 uppercase tracking-wide">
                {activeTab === "dashboard" && "Boshqaruv Paneli"}
                {activeTab === "journal" && "Darslar Jurnali (Baholash)"}
                {activeTab === "my-class" && (homeroomGrade ? `${homeroomGrade} Sinfi (Sinf Rahbarligi)` : "Mening Sinfim")}
                {activeTab === "schedule" && "Dars Mashg'ulotlari Jadvali"}
                {activeTab === "chat" && "Ichki Telegram Chat"}
                {activeTab === "documents" && "O'quv Hujjatlari Ombori"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block text-[10px] font-bold bg-indigo-50 border border-slate-200/60 text-indigo-700 px-2.5 py-1 rounded-lg uppercase">
              Fan: {teacher.subject}
            </span>
            <div className="flex items-center gap-2 bg-slate-100 border border-slate-200/80 px-3 py-1.5 rounded-xl">
              <User className="w-4 h-4 text-slate-700" />
              <span className="text-xs font-bold text-slate-900 uppercase truncate max-w-[120px] sm:max-w-none">{teacher.name}</span>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-100">
          <AnimatePresence mode="wait">

            {/* ------------------------------------------------------------- */}
            {/* DASHBOARD TAB */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "dashboard" && (
              <motion.div
                key="dash"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Welcome Card */}
                <div className="bg-gradient-to-r from-indigo-950 to-indigo-900 text-white border border-slate-100 rounded-2xl p-6 shadow-md relative overflow-hidden">
                  <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="relative space-y-3 z-10 max-w-xl">
                    <span className="text-[9px] bg-indigo-50 text-indigo-700 border border-slate-200/60 font-bold px-2 py-0.5 rounded uppercase tracking-wider shadow-md">
                      Hush kelibsiz
                    </span>
                    <h2 className="text-2xl font-bold font-display tracking-tight leading-tight uppercase">
                      {teacher.name}
                    </h2>
                    <p className="text-xs text-indigo-200 leading-relaxed font-semibold">
                      Toshloq IM o'quv platformasida o'z faningiz jurnallarini to'ldirishingiz, dars berasiz sinflarga vazifa va test yuborishingiz, hamda sinf rahbarligi bo'yicha ogohlantirishlarni nazorat qilishingiz mumkin.
                    </p>
                  </div>
                </div>

                {/* Quick Class Switcher & Action buttons */}
                <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <span className="text-xs font-bold text-slate-950 uppercase tracking-wider shrink-0">
                      Direktor biriktirgan sinflar:
                    </span>
                    <div className="flex gap-2 flex-wrap">
                      {directorAssignedClasses.map((cl) => (
                        <button
                          key={cl}
                          onClick={() => {
                            setSelectedJournalClass(cl);
                            setActiveTab("journal");
                          }}
                          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border border-slate-200/80 transition-all cursor-pointer shadow-md bg-indigo-50 hover:bg-indigo-100 text-indigo-700`}
                        >
                          {cl} SINF JURNALI →
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2.5 w-full md:w-auto shrink-0 justify-end">
                    <button
                      onClick={() => {
                        setHwSelectedGrades([selectedClassToManage]);
                        setShowHomeworkModal(true);
                      }}
                      className="flex-1 md:flex-initial flex items-center justify-center gap-2 bg-[#4ade80] hover:bg-[#22c55e] text-slate-950 border border-slate-200/80 font-bold uppercase tracking-wider px-5 py-3 rounded-xl text-xs shadow-md transition-all cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Vazifa Berish</span>
                    </button>

                    <button
                      onClick={() => {
                        setNewTestSelectedGrades([selectedClassToManage]);
                        setShowTestModal(true);
                      }}
                      className="flex-1 md:flex-initial flex items-center justify-center gap-2 bg-[#a5b4fc] hover:bg-[#818cf8] text-slate-950 border border-slate-200/80 font-bold uppercase tracking-wider px-5 py-3 rounded-xl text-xs shadow-md transition-all cursor-pointer"
                    >
                      <FileText className="w-4 h-4" />
                      <span>Test Yaratish</span>
                    </button>
                  </div>
                </div>

                {/* KPI Metrics block */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
                  <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-md flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">Dars Beradigan Sinflar</span>
                      <h4 className="text-xl font-bold text-slate-950 font-display mt-1 uppercase">{directorAssignedClasses.length} ta sinf</h4>
                      <span className="text-[9px] bg-indigo-50 border border-slate-200/60 px-1.5 py-0.5 rounded font-bold mt-1 inline-block uppercase text-indigo-700">
                        {directorAssignedClasses.join(", ")}
                      </span>
                    </div>
                    <div className="w-10 h-10 bg-indigo-50 border border-slate-200/80 text-indigo-950 rounded-lg flex items-center justify-center shrink-0 shadow-md">
                      <BookOpen className="w-5 h-5 text-indigo-700" />
                    </div>
                  </div>

                  <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-md flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">Sinf Rahbarligi</span>
                      <h4 className="text-xl font-bold text-slate-950 font-display mt-1 uppercase">
                        {homeroomGrade ? `${homeroomGrade} sinf` : "Biriktirilmagan"}
                      </h4>
                      <span className="text-[9px] text-emerald-950 bg-emerald-50 border border-slate-200/60 px-1.5 py-0.5 rounded font-bold mt-1 inline-block uppercase">
                        {homeroomGrade ? `${homeroomStudents.length} ta o'quvchi` : "Mavjud emas"}
                      </span>
                    </div>
                    <div className="w-10 h-10 bg-emerald-50 border border-slate-200/80 text-emerald-950 rounded-lg flex items-center justify-center shrink-0 shadow-md">
                      <Users className="w-5 h-5 text-emerald-700" />
                    </div>
                  </div>

                  <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-md flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">Ogohlantirish Olganlar</span>
                      <h4 className="text-xl font-bold text-slate-950 font-display mt-1 uppercase">
                        {warnings.filter(w => !w.isResolved).length} nafar
                      </h4>
                      <span className="text-[9px] text-amber-950 bg-amber-50 border border-slate-200/60 px-1.5 py-0.5 rounded font-bold mt-1 inline-block uppercase">
                        Faol ogohlantirishlar
                      </span>
                    </div>
                    <div className="w-10 h-10 bg-amber-50 border border-slate-200/80 text-amber-950 rounded-lg flex items-center justify-center shrink-0 shadow-md">
                      <ShieldAlert className="w-5 h-5 text-amber-700" />
                    </div>
                  </div>

                  <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-md flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">Jami Jurnal Kirimlar</span>
                      <h4 className="text-xl font-bold text-slate-950 font-display mt-1 uppercase">100% Faol</h4>
                      <span className="text-[9px] text-violet-950 bg-violet-50 border border-slate-200/60 px-1.5 py-0.5 rounded font-bold mt-1 inline-block uppercase">
                        Elektron jurnal
                      </span>
                    </div>
                    <div className="w-10 h-10 bg-violet-50 border border-slate-200/80 text-violet-950 rounded-lg flex items-center justify-center shrink-0 shadow-md">
                      <GraduationCap className="w-5 h-5 text-violet-700" />
                    </div>
                  </div>
                </div>

                {/* Inner dashboard panels */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left: My upcoming lessons */}
                  <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md space-y-4">
                    <div className="border-b border-slate-200/80 pb-3">
                      <h3 className="font-display font-bold text-sm text-slate-950 uppercase">Mening fan darslarim</h3>
                      <p className="text-[11px] text-slate-500 font-bold">Haftalik reja bo'yicha dars taqsimoti.</p>
                    </div>

                    <div className="space-y-2.5">
                      {schedules.length === 0 ? (
                        <p className="text-xs text-slate-400 font-bold py-4 text-center">Dars jadvali kiritilmagan</p>
                      ) : (
                        schedules.map((s, idx) => (
                          <div key={idx} className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200/80 shadow-md">
                            <div className="flex items-center gap-3">
                              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 border border-slate-200/60" />
                              <div className="text-xs">
                                <span className="font-bold text-slate-950 block">{s.day} kuni</span>
                                <span className="text-[10px] text-indigo-700 font-bold uppercase">{s.grade} sinfi darsi</span>
                              </div>
                            </div>
                            <div className="flex gap-1.5 flex-wrap justify-end">
                              {s.lessons.slice(0, 3).map((l, i) => (
                                <span key={i} className="text-[9px] bg-white border border-slate-200/60 px-1.5 py-0.5 rounded font-bold text-slate-950 uppercase">
                                  {l}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Right: Imtihonlar */}
                  <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md space-y-4">
                    <div className="border-b border-slate-200/80 pb-3">
                      <h3 className="font-display font-bold text-sm text-slate-950 uppercase">Yaqindagi imtihonlar & Nazoratlar</h3>
                      <p className="text-[11px] text-slate-500 font-bold">Yaqin orada bo'lib o'tadigan BSB / CHSB va sinov nazoratlari.</p>
                    </div>

                    <div className="space-y-2.5">
                      {exams.length === 0 ? (
                        <p className="text-xs text-slate-400 font-bold py-4 text-center">Imtihonlar jadvali mavjud emas</p>
                      ) : (
                        exams.map((ex) => (
                          <div key={ex.id} className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200/80 shadow-md">
                            <div className="text-xs">
                              <span className="font-bold text-slate-950 block">{ex.subject}</span>
                              <span className="text-[10px] text-slate-500 font-bold uppercase">Sinf: {ex.grade}</span>
                            </div>
                            <div className="text-right">
                              <span className="font-bold text-indigo-700 text-xs block">{ex.date}</span>
                              <span className="text-[10px] text-slate-500 font-bold">{ex.time} da</span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* DARSLAR JURNALI TAB (CLASS GRADEBOOK) */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "journal" && (
              <motion.div
                key="journal-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Director Assigned Classes Banner */}
                <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-md space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-200/80 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="bg-indigo-600 text-white text-[10px] font-bold uppercase px-2.5 py-0.5 rounded">
                          Direktor biriktirgan sinflar
                        </span>
                        <span className="text-xs font-bold text-slate-500 uppercase">Fan: {teacher.subject}</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-950 font-display mt-1 uppercase">
                        {selectedJournalClass} Sinfi Darslar Jurnali
                      </h3>
                    </div>

                    <button
                      onClick={handleMarkAllPresentInJournal}
                      className="px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <UserCheck className="w-4 h-4 text-emerald-700" />
                      <span>Barchasini "Keldi" Qilish</span>
                    </button>
                  </div>

                  {/* Class Pills */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-slate-700 uppercase mr-1">Sinfni tanlang:</span>
                    {directorAssignedClasses.map(grade => (
                      <button
                        key={grade}
                        onClick={() => setSelectedJournalClass(grade)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide border transition-all cursor-pointer shadow-md ${
                          selectedJournalClass === grade
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-indigo-500/20"
                            : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {grade} Sinfi Jurnali
                      </button>
                    ))}
                  </div>

                  {/* Journal Parameters bar */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-700 uppercase block">Dars Sanasi</label>
                      <input
                        type="date"
                        value={journalDate}
                        onChange={(e) => setJournalDate(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold text-slate-950 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-700 uppercase block">
                        BSB Maksimal Balli (O'qituvchi belgilaydi)
                      </label>
                      <input
                        type="number"
                        min={5}
                        max={100}
                        value={bsbMaxScore}
                        onChange={(e) => setBsbMaxScore(Number(e.target.value) || 25)}
                        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold text-slate-950 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-700 uppercase block">
                        CHSB Maksimal Balli (Konstanta 40)
                      </label>
                      <input
                        type="number"
                        disabled
                        value={chsbMaxScore}
                        className="w-full bg-slate-200/60 border border-slate-300 rounded-lg px-3 py-2 text-xs font-bold text-slate-600 cursor-not-allowed"
                      />
                    </div>
                  </div>
                </div>

                {/* Journal Table */}
                <div className="bg-white border border-slate-200/80 rounded-2xl shadow-md overflow-hidden">
                  <div className="p-4 border-b border-slate-200/80 bg-slate-50 flex justify-between items-center">
                    <h4 className="text-xs font-bold text-slate-950 uppercase tracking-wide">
                      {selectedJournalClass} Sinfi O'quvchilari Ro'yxati ({journalDate} holatiga)
                    </h4>
                    <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-slate-200/60 px-2.5 py-1 rounded-lg uppercase">
                      Ism va Familiya bo'yicha
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-100 text-slate-900 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider">
                          <th className="p-3.5 text-center w-12">№</th>
                          <th className="p-3.5">O'quvchi Ismi va Familiyasi</th>
                          <th className="p-3.5 text-center">Davomat</th>
                          <th className="p-3.5 text-center w-32">Kundalik Baho (1-10)</th>
                          <th className="p-3.5 text-center w-36">BSB Ball (0-{bsbMaxScore})</th>
                          <th className="p-3.5 text-center w-36">CHSB Ball (0-40)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs font-bold text-slate-900">
                        {students.filter(s => s.grade === selectedJournalClass).length === 0 ? (
                          <tr>
                            <td colSpan={6} className="text-center py-12 text-slate-400 font-bold">
                              Ushbu sinfda o'quvchilar mavjud emas
                            </td>
                          </tr>
                        ) : (
                          students
                            .filter(s => s.grade === selectedJournalClass)
                            .map((stu, idx) => {
                              const rec = journalRecords[stu.id] || {
                                attendance: "keldi",
                                dailyScore: 9,
                                bsbScore: 20,
                                chsbScore: 32
                              };

                              return (
                                <tr key={stu.id} className="hover:bg-slate-50/80 transition-colors">
                                  <td className="p-3.5 text-center text-slate-400 font-mono">{idx + 1}</td>
                                  <td className="p-3.5">
                                    <div className="flex items-center gap-3">
                                      <img src={getStudentAvatar(stu)} alt={stu.name} className="w-8 h-8 rounded-full object-cover border border-slate-200" />
                                      <div>
                                        <span className="font-bold text-slate-950 uppercase block">{stu.name}</span>
                                        <span className="text-[10px] text-slate-500 font-semibold block">Login: {stu.login}</span>
                                      </div>
                                    </div>
                                  </td>

                                  {/* Davomat Selector */}
                                  <td className="p-3.5 text-center">
                                    <div className="flex justify-center gap-1">
                                      {(["keldi", "kelmadi", "sababli", "sababsiz"] as const).map(status => (
                                        <button
                                          key={status}
                                          type="button"
                                          onClick={() => {
                                            setJournalRecords(prev => ({
                                              ...prev,
                                              [stu.id]: {
                                                ...(prev[stu.id] || { dailyScore: 8, bsbScore: 20, chsbScore: 30 }),
                                                attendance: status
                                              }
                                            }));
                                          }}
                                          className={`px-2 py-1 rounded text-[10px] font-bold uppercase transition-all cursor-pointer border ${
                                            rec.attendance === status
                                              ? status === "keldi"
                                                ? "bg-emerald-500 text-slate-950 border-emerald-600 shadow-sm"
                                                : status === "kelmadi"
                                                ? "bg-rose-500 text-white border-rose-600 shadow-sm"
                                                : status === "sababli"
                                                ? "bg-amber-400 text-slate-950 border-amber-500 shadow-sm"
                                                : "bg-indigo-500 text-white border-indigo-600 shadow-sm"
                                              : "bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200"
                                          }`}
                                        >
                                          {status}
                                        </button>
                                      ))}
                                    </div>
                                  </td>

                                  {/* Kundalik Baho (1-10) */}
                                  <td className="p-3.5 text-center">
                                    <input
                                      type="number"
                                      min={1}
                                      max={10}
                                      value={rec.dailyScore}
                                      onChange={(e) => {
                                        const val = Math.min(10, Math.max(1, Number(e.target.value) || 0));
                                        setJournalRecords(prev => ({
                                          ...prev,
                                          [stu.id]: { ...rec, dailyScore: val }
                                        }));
                                      }}
                                      className="w-16 mx-auto text-center bg-slate-50 border border-slate-200/80 rounded-lg py-1 text-xs font-bold text-indigo-700 focus:outline-none"
                                    />
                                  </td>

                                  {/* BSB Ball */}
                                  <td className="p-3.5 text-center">
                                    <input
                                      type="number"
                                      min={0}
                                      max={bsbMaxScore}
                                      value={rec.bsbScore}
                                      onChange={(e) => {
                                        const val = Math.min(bsbMaxScore, Math.max(0, Number(e.target.value) || 0));
                                        setJournalRecords(prev => ({
                                          ...prev,
                                          [stu.id]: { ...rec, bsbScore: val }
                                        }));
                                      }}
                                      className="w-20 mx-auto text-center bg-slate-50 border border-slate-200/80 rounded-lg py-1 text-xs font-bold text-slate-950 focus:outline-none"
                                    />
                                  </td>

                                  {/* CHSB Ball (0-40) */}
                                  <td className="p-3.5 text-center">
                                    <input
                                      type="number"
                                      min={0}
                                      max={40}
                                      value={rec.chsbScore}
                                      onChange={(e) => {
                                        const val = Math.min(40, Math.max(0, Number(e.target.value) || 0));
                                        setJournalRecords(prev => ({
                                          ...prev,
                                          [stu.id]: { ...rec, chsbScore: val }
                                        }));
                                      }}
                                      className="w-20 mx-auto text-center bg-slate-50 border border-slate-200/80 rounded-lg py-1 text-xs font-bold text-emerald-700 focus:outline-none"
                                    />
                                  </td>
                                </tr>
                              );
                            })
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Save Journal Footer */}
                  <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
                    <button
                      onClick={handleSaveJournal}
                      className="px-6 py-3 bg-[#4ade80] hover:bg-[#22c55e] text-slate-950 font-bold uppercase text-xs rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-2 active:scale-95"
                    >
                      <Save className="w-4 h-4" />
                      <span>Jurnalni Saqlash va Tizimga Tasdiqlash</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* MENING SINFIM TAB (SINF RAHBARLIGI) */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "my-class" && (
              <motion.div
                key="myclass-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {!homeroomGrade ? (
                  /* State when no homeroom class assigned */
                  <div className="bg-amber-50 border-2 border-amber-200 p-8 rounded-2xl shadow-md text-center space-y-4 max-w-2xl mx-auto my-12">
                    <div className="w-16 h-16 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
                      <ShieldAlert className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-amber-950 font-display uppercase">
                        Sinf Rahbarligi Biriktirilmagan
                      </h3>
                      <p className="text-xs text-amber-800 font-semibold mt-2 leading-relaxed">
                        Hurmatli <strong>{teacher.name}</strong>, hozircha Direktor tomonidan sizga biror bir sinf rahbarligi tayinlanmagan. Siz dars beradigan sinflaringiz dars jurnallarini <strong>"DARSLAR JURNALI"</strong> bo'limida ko'rishingiz va to'ldirishingiz mumkin.
                      </p>
                    </div>
                  </div>
                ) : (
                  /* Homeroom View when active */
                  <>
                    {/* Header Banner */}
                    <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold bg-emerald-500 text-slate-950 uppercase px-2.5 py-0.5 rounded">
                            Sinf Rahbarligi: {homeroomGrade}
                          </span>
                          <span className="text-xs text-slate-500 font-bold uppercase">Sinf Rahbari: {teacher.name}</span>
                        </div>
                        <h3 className="text-xl font-bold font-display text-slate-950 mt-1 uppercase">
                          {homeroomGrade} Sinfi O'quvchilari Nazorati va Ogohlantirishlar
                        </h3>
                      </div>

                      <button
                        onClick={() => {
                          if (homeroomStudents.length > 0) {
                            setNewWarningStudentId(homeroomStudents[0].id);
                          }
                          setShowWarningModal(true);
                        }}
                        className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white font-bold uppercase px-4 py-2.5 rounded-xl text-xs shadow-md transition-all cursor-pointer active:scale-95"
                      >
                        <AlertTriangle className="w-4 h-4" />
                        <span>Ogohlantirish Berish</span>
                      </button>
                    </div>

                    {/* KPI Metrics for Homeroom */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
                      <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-md flex items-center justify-between">
                        <div>
                          <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">Sinf A'zolari</span>
                          <h4 className="text-xl font-bold text-slate-950 font-display mt-1 uppercase">{homeroomStudents.length} nafar</h4>
                          <span className="text-[9px] text-indigo-950 bg-indigo-50 border border-slate-200/60 px-1.5 py-0.5 rounded font-bold mt-1 inline-block uppercase">
                            {homeroomGrade} sinfi
                          </span>
                        </div>
                        <div className="w-10 h-10 bg-indigo-50 border border-slate-200/80 text-indigo-950 rounded-lg flex items-center justify-center shrink-0 shadow-md">
                          <Users className="w-5 h-5 text-indigo-700" />
                        </div>
                      </div>

                      <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-md flex items-center justify-between">
                        <div>
                          <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">Sinf O'rtacha Davomati</span>
                          <h4 className="text-xl font-bold text-slate-950 font-display mt-1 uppercase">
                            {homeroomStudents.length > 0
                              ? Math.round(homeroomStudents.reduce((a, b) => a + b.attendance, 0) / homeroomStudents.length)
                              : 100}%
                          </h4>
                          <span className="text-[9px] text-emerald-950 bg-emerald-50 border border-slate-200/60 px-1.5 py-0.5 rounded font-bold mt-1 inline-block uppercase">
                            Haqiqiy holat
                          </span>
                        </div>
                        <div className="w-10 h-10 bg-emerald-50 border border-slate-200/80 text-emerald-950 rounded-lg flex items-center justify-center shrink-0 shadow-md">
                          <TrendingUp className="w-5 h-5 text-emerald-700" />
                        </div>
                      </div>

                      <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-md flex items-center justify-between">
                        <div>
                          <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">Sinf To'plagan XP</span>
                          <h4 className="text-xl font-bold text-slate-950 font-display mt-1 uppercase">
                            {homeroomStudents.reduce((a, b) => a + (b.activePoints || 0), 0)} XP
                          </h4>
                          <span className="text-[9px] text-amber-950 bg-amber-50 border border-slate-200/60 px-1.5 py-0.5 rounded font-bold mt-1 inline-block uppercase">
                            Umumiy ball
                          </span>
                        </div>
                        <div className="w-10 h-10 bg-amber-50 border border-slate-200/80 text-amber-950 rounded-lg flex items-center justify-center shrink-0 shadow-md">
                          <Award className="w-5 h-5 text-amber-700" />
                        </div>
                      </div>

                      <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-md flex items-center justify-between">
                        <div>
                          <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">Ogohlantirish Tushganlar</span>
                          <h4 className="text-xl font-bold text-rose-600 font-display mt-1 uppercase">
                            {homeroomWarnings.filter(w => !w.isResolved).length} nafar
                          </h4>
                          <span className="text-[9px] text-rose-950 bg-rose-50 border border-slate-200/60 px-1.5 py-0.5 rounded font-bold mt-1 inline-block uppercase">
                            Maxsus nazoratda
                          </span>
                        </div>
                        <div className="w-10 h-10 bg-rose-50 border border-slate-200/80 text-rose-950 rounded-lg flex items-center justify-center shrink-0 shadow-md">
                          <ShieldAlert className="w-5 h-5 text-rose-600" />
                        </div>
                      </div>
                    </div>

                    {/* SECTION: OGOHLANTIRISH TUSHGAN O'QUVCHILAR JADVALI */}
                    <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-md space-y-4">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-200/80 pb-3 gap-2">
                        <div>
                          <h3 className="font-display font-bold text-sm text-slate-950 uppercase flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-rose-600" />
                            <span>Ogohlantirish Tushgan O'quvchilar Jadvali</span>
                          </h3>
                          <p className="text-xs text-slate-500 font-bold mt-0.5">
                            Intizom, davomat yoki BSB/CHSB o'zlashtirish sababli ogohlantirilgan o'quvchilar.
                          </p>
                        </div>
                        <span className="text-xs font-bold text-slate-500 uppercase">
                          Jami: {homeroomWarnings.length} ta qayd
                        </span>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-100 text-slate-900 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider">
                              <th className="p-3 text-center w-12">№</th>
                              <th className="p-3">O'quvchi</th>
                              <th className="p-3">Ogohlantirish Sababi</th>
                              <th className="p-3 text-center">Darajasi</th>
                              <th className="p-3 text-center">Sana</th>
                              <th className="p-3 text-center">Holati</th>
                              <th className="p-3 text-center">Amallar</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-xs font-bold text-slate-900">
                            {homeroomWarnings.length === 0 ? (
                              <tr>
                                <td colSpan={7} className="text-center py-8 text-slate-400 font-bold">
                                  Hozircha birorta ham ogohlantirish mavjud emas 🎉
                                </td>
                              </tr>
                            ) : (
                              homeroomWarnings.map((w, idx) => {
                                const stu = students.find(s => s.id === w.studentId);
                                return (
                                  <tr key={w.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="p-3 text-center text-slate-400 font-mono">{idx + 1}</td>
                                    <td className="p-3">
                                      <span className="font-bold text-slate-950 block uppercase">{w.studentName}</span>
                                      <span className="text-[10px] text-slate-500 font-bold">Sinf: {w.grade}</span>
                                    </td>
                                    <td className="p-3 text-slate-700 max-w-xs leading-normal">
                                      {w.reason}
                                    </td>
                                    <td className="p-3 text-center">
                                      <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded border ${
                                        w.severity === "yuqori"
                                          ? "bg-rose-100 text-rose-800 border-rose-200"
                                          : w.severity === "o'rta"
                                          ? "bg-amber-100 text-amber-800 border-amber-200"
                                          : "bg-indigo-100 text-indigo-800 border-indigo-200"
                                      }`}>
                                        {w.severity}
                                      </span>
                                    </td>
                                    <td className="p-3 text-center text-slate-500 font-mono text-[11px]">{w.date}</td>
                                    <td className="p-3 text-center">
                                      <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded ${
                                        w.isResolved ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                                      }`}>
                                        {w.isResolved ? "Hal qilindi" : "Faol ogohlantirish"}
                                      </span>
                                    </td>
                                    <td className="p-3 text-center">
                                      <div className="flex items-center justify-center gap-1.5">
                                        <button
                                          onClick={() => handleToggleWarningResolved(w.id)}
                                          className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-[10px] font-bold transition-all cursor-pointer"
                                          title="Yechildi deb belgilash"
                                        >
                                          {w.isResolved ? "Qaytadan ochish" : "Yechildi"}
                                        </button>

                                        {stu && (
                                          <button
                                            onClick={() => handleToggleFreezeStudent(stu.id)}
                                            className={`p-1.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                                              stu.isFrozen
                                                ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                                                : "bg-amber-100 text-amber-800 hover:bg-amber-200"
                                            }`}
                                            title={stu.isFrozen ? "Hisobni ochish" : "Hisobni muzlatish"}
                                          >
                                            {stu.isFrozen ? <Unlock className="w-3.5 h-3.5 inline" /> : <Lock className="w-3.5 h-3.5 inline" />}
                                          </button>
                                        )}

                                        <button
                                          onClick={() => handleDeleteWarning(w.id)}
                                          className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition-all cursor-pointer"
                                          title="O'chirish"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* SECTION: HOMEROOM STUDENTS RATING & LIST */}
                    <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-md space-y-4">
                      <div className="flex justify-between items-center border-b border-slate-200/80 pb-3">
                        <h3 className="font-display font-bold text-sm text-slate-950 uppercase">
                          {homeroomGrade} Sinfi O'quvchilari Reytingi va O'zlashtirishi
                        </h3>
                        <span className="text-xs font-bold text-slate-500 uppercase">Jami: {homeroomStudents.length} nafar</span>
                      </div>

                      <div className="space-y-3">
                        {homeroomStudents.map((s, idx) => (
                          <div key={s.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-slate-100 transition-all shadow-md">
                            <div className="flex gap-3.5 items-center">
                              <span className="text-xs font-bold text-slate-400 w-4 font-mono">{idx + 1}</span>
                              <img src={getStudentAvatar(s)} alt={s.name} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                              <div>
                                <h4 className="text-xs font-bold text-slate-950 uppercase">{s.name}</h4>
                                <div className="flex gap-2 items-center text-[10px] text-slate-500 font-bold mt-0.5">
                                  <span>Login: <strong className="text-slate-900 font-mono">{s.login}</strong></span>
                                  <span>•</span>
                                  <span>Parol: <strong className="text-slate-900 font-mono">{s.pass}</strong></span>
                                </div>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className="text-[9px] font-bold bg-indigo-50 border border-slate-200 text-indigo-700 px-1.5 py-0.5 rounded uppercase">
                                    {s.activePoints || 0} XP
                                  </span>
                                  <span className="text-[9px] font-bold bg-emerald-50 border border-slate-200 text-emerald-800 px-1.5 py-0.5 rounded uppercase">
                                    Davomat: {s.attendance}%
                                  </span>
                                  {s.isFrozen && (
                                    <span className="text-[9px] font-bold bg-rose-500 text-white px-1.5 py-0.5 rounded uppercase">
                                      Muzlatilgan
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="flex gap-2">
                              <button
                                onClick={() => handleAwardXP(s.id)}
                                className="px-3 py-1.5 bg-[#4ade80] hover:bg-[#22c55e] text-slate-950 font-bold uppercase text-[10px] rounded-lg shadow-sm cursor-pointer"
                              >
                                + Rag'bat
                              </button>
                              <button
                                onClick={() => handleAwardCertificate(s.id)}
                                className="px-3 py-1.5 bg-[#f59e0b] hover:bg-[#d97706] text-slate-950 font-bold uppercase text-[10px] rounded-lg shadow-sm cursor-pointer"
                              >
                                Sertifikat
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* DARS JADVALI TAB */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "schedule" && (
              <motion.div
                key="sched"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                  <div className="border-b border-slate-200/80 pb-3 mb-5">
                    <h3 className="font-display font-bold text-sm text-slate-950 uppercase">Dars mashg'ulotlari jadvali</h3>
                    <p className="text-xs text-slate-500 font-bold">Maktabdagi barcha faol sinflar va kunlar dars taqsimoti.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {schedules.map((s, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-200/80 p-4.5 rounded-xl space-y-3.5 shadow-md">
                        <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
                          <span className="text-xs font-bold bg-indigo-50 text-indigo-700 border border-slate-200/60 px-2.5 py-0.5 rounded uppercase tracking-wider">
                            {s.grade} sinfi
                          </span>
                          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{s.day}</span>
                        </div>
                        <ul className="space-y-2">
                          {s.lessons.map((less, lIdx) => (
                            <li key={lIdx} className="flex gap-3 items-center text-xs">
                              <span className="w-5 h-5 flex items-center justify-center rounded-md bg-white border border-slate-200/60 font-bold text-slate-950 text-[10px]">
                                {lIdx + 1}
                              </span>
                              <span className="font-bold text-slate-800">{less}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* TELEGRAM CHAT TAB */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "chat" && (
              <motion.div
                key="telechat"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[580px]"
              >
                {/* Left side channels */}
                <div className="lg:col-span-1 bg-white border border-slate-100 rounded-2xl shadow-md flex flex-col overflow-hidden h-full">
                  <div className="p-4 border-b border-slate-200/80 bg-slate-50">
                    <h3 className="font-display font-bold text-sm text-slate-950 uppercase">Muloqot kanallari</h3>
                    <p className="text-[10px] text-slate-500 font-bold">Ichki muloqot va e'lonlar tarmoqlari.</p>
                  </div>

                  <div className="p-2 space-y-2 overflow-y-auto flex-grow bg-slate-50">
                    {[
                      { id: "general", label: "📣 Umumiy maktab e'lonlari", desc: "Barcha sinf o'quvchilari va xodimlar" },
                      { id: "teachers", label: "💼 Pedagogik guruh", desc: "Faqat o'qituvchilar va ma'muriyat" },
                      ...(homeroomGrade ? [{ id: "class-chat", label: `👥 ${homeroomGrade} sinf guruhi`, desc: `Rahbarlikdagi o'quvchilar muloqoti` }] : [])
                    ].map((chan) => (
                      <button
                        key={chan.id}
                        onClick={() => setSelectedChannel(chan.id)}
                        className={`w-full text-left p-3 rounded-xl transition-all flex flex-col gap-0.5 cursor-pointer border-2 ${
                          selectedChannel === chan.id
                            ? "bg-indigo-50 text-indigo-700 font-semibold border-slate-200/60 shadow-md"
                            : "bg-white border-slate-200 hover:border-slate-200/60"
                        }`}
                      >
                        <span className="text-xs font-bold text-slate-950 uppercase tracking-tight">{chan.label}</span>
                        <span className="text-[10px] text-slate-500 font-bold truncate">{chan.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Right side messages */}
                <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl shadow-md flex flex-col overflow-hidden h-full">
                  <div className="p-4 border-b border-slate-200/80 bg-slate-100 shrink-0">
                    <h4 className="text-xs font-bold text-slate-950 uppercase">
                      {selectedChannel === "general" ? "📣 Umumiy maktab e'lonlari" : selectedChannel === "teachers" ? "💼 Pedagogik guruh" : `👥 ${homeroomGrade} sinf guruhi`}
                    </h4>
                    <p className="text-[10px] text-slate-500 font-bold mt-0.5">Real vaqtda xabarlar almashinuvi.</p>
                  </div>

                  <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-50">
                    {chatMessages
                      .filter(m => m.channel === selectedChannel || (selectedChannel === "class-chat" && m.channel === "class-chat"))
                      .map((msg) => {
                        const isSelf = msg.sender === teacher.name;
                        return (
                          <div key={msg.id} className={`flex gap-3 max-w-[85%] ${isSelf ? "ml-auto flex-row-reverse" : ""}`}>
                            <img src={msg.avatar} alt="Sender" className="w-8 h-8 rounded-full border border-slate-200/80 object-cover shrink-0" />
                            <div>
                              <div className={`flex items-baseline gap-1.5 ${isSelf ? "justify-end" : ""}`}>
                                <span className="text-[10px] font-bold text-slate-950 uppercase">{msg.sender}</span>
                                <span className="text-[8px] bg-indigo-50 text-indigo-700 border border-slate-200/60 px-1 rounded font-bold uppercase">{msg.role}</span>
                                <span className="text-[8px] text-slate-500 font-bold">{msg.time}</span>
                              </div>
                              <div className={`mt-1 p-3 rounded-2xl text-xs leading-relaxed font-bold border border-slate-200/80 shadow-md ${
                                isSelf
                                  ? "bg-indigo-600 text-white rounded-tr-none"
                                  : "bg-white text-slate-950 rounded-tl-none"
                              }`}>
                                {msg.text}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>

                  <div className="p-3 border-t border-slate-200/80 shrink-0 flex gap-2 bg-white">
                    <input
                      type="text"
                      placeholder="Xabar yozing..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                      className="flex-grow bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-3 text-xs text-slate-850 font-bold focus:outline-none"
                    />
                    <button
                      onClick={handleSendMessage}
                      className="bg-[#4ade80] hover:bg-[#22c55e] text-slate-950 border border-slate-200/80 p-3 rounded-xl transition-all cursor-pointer shadow-md"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* HUJJATLAR TAB */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "documents" && (
              <motion.div
                key="docs"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Director Work Plans Section */}
                {(() => {
                  try {
                    const rawPlans = JSON.parse(localStorage.getItem("toshloq_teacher_workplans") || "[]");
                    const teacherPlans = rawPlans.filter((p: any) =>
                      p.teacherId === "all" || p.teacherId === teacher.id || (p.teacherName && p.teacherName.toLowerCase().includes(teacher.name.toLowerCase()))
                    );

                    if (teacherPlans.length === 0) return null;

                    return (
                      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 p-6 rounded-2xl border-2 border-emerald-400/40 text-white space-y-4 shadow-xl">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center border border-emerald-400/40 shrink-0">
                            <FileSpreadsheet className="w-5 h-5 text-emerald-400" />
                          </div>
                          <div>
                            <h3 className="font-display font-extrabold text-sm text-white flex items-center gap-2">
                              <span>Direktorat Tarafidan Yuborilgan Yillik Ish Tartiblari</span>
                              <span className="text-[10px] bg-emerald-400 text-slate-950 px-2 py-0.5 rounded font-black uppercase">Excel</span>
                            </h3>
                            <p className="text-xs text-emerald-200/80">Direktor nomidan biriktirilgan dars soatlari va yillik ish rejasi fayllari.</p>
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          {teacherPlans.map((plan: any, idx: number) => (
                            <div key={plan.id || idx} className="bg-slate-900/90 border border-emerald-500/30 p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                              <div className="space-y-1">
                                <span className="font-bold text-xs text-white block flex items-center gap-2">
                                  <span>📄 {plan.fileName || "Yillik_Ish_Tartibi.xlsx"}</span>
                                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">2.14 MB</span>
                                </span>
                                <p className="text-[11px] text-slate-300 font-medium">💬 {plan.note || "Direktorat tomonidan yuborilgan yillik ish reja."}</p>
                                <span className="text-[10px] text-slate-400 block font-semibold">Yuboruvchi: {plan.sender || "Direktor"} • {plan.sentAt || "Bugun"}</span>
                              </div>

                              <button
                                onClick={() => triggerToast(`Excel fayl (${plan.fileName || 'Yillik Ish Tartibi'}) yuklab olindi!`, "success")}
                                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold py-2 px-4 rounded-xl text-xs transition-all flex items-center gap-2 cursor-pointer shadow-md shrink-0"
                              >
                                <Download className="w-4 h-4" />
                                <span>Excel Faylni Yuklash</span>
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  } catch (e) {
                    return null;
                  }
                })()}

                <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                  <div className="border-b border-slate-200/80 pb-3 mb-5">
                    <h3 className="font-display font-bold text-sm text-slate-950 uppercase">O'quv hujjatlari va hisobotlar</h3>
                    <p className="text-xs text-slate-500 font-bold">Ma'muriyat tomonidan o'qituvchilar va hamkasblar uchun yuklangan fayllar kutubxonasi.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {documents.map((doc) => (
                      <div key={doc.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between hover:bg-slate-100 transition-all shadow-md">
                        <div className="flex gap-3.5 items-center">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center border border-slate-200/80 shadow-md ${
                            doc.type === "pdf" ? "bg-rose-100 text-rose-900" : "bg-emerald-100 text-emerald-900"
                          }`}>
                            <FileText className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-slate-950 block truncate max-w-[200px] sm:max-w-[320px] uppercase">{doc.name}</span>
                            <span className="text-[10px] text-slate-500 font-bold">Fayl: {doc.size} • Yuklangan: {doc.uploadedAt}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => triggerToast("Hujjat yuklab olinmoqda...", "info")}
                          className="p-2.5 bg-white hover:bg-indigo-50 text-indigo-700 font-semibold border border-slate-200/80 rounded-xl transition-all cursor-pointer shadow-md"
                        >
                          <FileDown className="w-4 h-4 text-slate-950" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </main>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* MODAL: OGOHLANTIRISH BERISH */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence>
        {showWarningModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-bold text-slate-950 uppercase flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>Yangi Ogohlantirish Qayd Etish</span>
                </h3>
                <button
                  onClick={() => setShowWarningModal(false)}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddWarning} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-700 uppercase block">O'quvchini Tanlang</label>
                  <select
                    value={newWarningStudentId}
                    onChange={(e) => setNewWarningStudentId(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-950 focus:outline-none"
                  >
                    {homeroomStudents.map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.grade} sinfi)</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-700 uppercase block">Ogohlantirish Sababi</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Masalan: Darsda telefon ishlatdi / BSB bahosi yetarsiz / Intizom buzilishi..."
                    value={newWarningReason}
                    onChange={(e) => setNewWarningReason(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-950 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-700 uppercase block">Ogohlantirish Darajasi</label>
                  <select
                    value={newWarningSeverity}
                    onChange={(e) => setNewWarningSeverity(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-950 focus:outline-none"
                  >
                    <option value="yuqori">Yuqori (Qizil belgi - Og'ir holat)</option>
                    <option value="o'rta">O'rta (Sariq belgi - O'rtacha)</option>
                    <option value="past">Past (Ko'k belgi - Eslatma)</option>
                  </select>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowWarningModal(false)}
                    className="flex-1 bg-slate-100 text-slate-800 font-bold py-3 rounded-xl text-xs uppercase"
                  >
                    Bekor Qilish
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 rounded-xl text-xs uppercase shadow-md"
                  >
                    Saqlash va Yuborish
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: VAZIFA YUBORISH */}
      <AnimatePresence>
        {showHomeworkModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-bold text-slate-950 uppercase flex items-center gap-2">
                  <Plus className="w-4 h-4 text-emerald-600" />
                  <span>Sinfga Yangi Vazifa Biriktirish</span>
                </h3>
                <button onClick={() => setShowHomeworkModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAssignHomework} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-700 uppercase block">Vazifa Topshirig'i Matni</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Masalan: 15-20 misollarni daftarga yechish..."
                    value={hwTaskText}
                    onChange={(e) => setHwTaskText(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-950 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 uppercase block">Muxlat (Deadline)</label>
                    <input
                      type="text"
                      value={hwDeadline}
                      onChange={(e) => setHwDeadline(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-950 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 uppercase block">XP Mukofoti</label>
                    <input
                      type="number"
                      value={hwXpReward}
                      onChange={(e) => setHwXpReward(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-950 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-700 uppercase block">Sinflarni Tanlang</label>
                  <div className="flex gap-2 flex-wrap bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                    {directorAssignedClasses.map(g => (
                      <label key={g} className="flex items-center gap-1.5 text-xs font-bold text-slate-900 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={hwSelectedGrades.includes(g)}
                          onChange={(e) => {
                            if (e.target.checked) setHwSelectedGrades(prev => [...prev, g]);
                            else setHwSelectedGrades(prev => prev.filter(item => item !== g));
                          }}
                          className="rounded text-indigo-600 focus:ring-0"
                        />
                        <span>{g}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button type="button" onClick={() => setShowHomeworkModal(false)} className="flex-1 bg-slate-100 font-bold py-3 rounded-xl text-xs uppercase">
                    Bekor Qilish
                  </button>
                  <button type="submit" className="flex-1 bg-emerald-500 text-slate-950 font-bold py-3 rounded-xl text-xs uppercase shadow-md">
                    Vazifani Yuborish
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: TEST YARATISH */}
      <AnimatePresence>
        {showTestModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-bold text-slate-950 uppercase flex items-center gap-2">
                  <FileText className="w-4 h-4 text-indigo-600" />
                  <span>Yangi Nazorat Testi Yaratish</span>
                </h3>
                <button onClick={() => setShowTestModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateTest} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-700 uppercase block">Test Sarlavhasi</label>
                  <input
                    type="text"
                    required
                    placeholder="Masalan: Kvadratik tenglamalar va funksiyalar"
                    value={newTestTitle}
                    onChange={(e) => setNewTestTitle(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-950 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 uppercase block">Vaqt Chegarasi (Daqiqa)</label>
                    <input
                      type="number"
                      value={newTestTimeLimit}
                      onChange={(e) => setNewTestTimeLimit(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-950 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 uppercase block">Mavjud Savollar</label>
                    <span className="text-xs font-bold text-indigo-700 block py-2">{newTestQuestions.length} ta savol</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-700 uppercase block">Yuboriladigan Sinflar</label>
                  <div className="flex gap-2 flex-wrap bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                    {directorAssignedClasses.map(g => (
                      <label key={g} className="flex items-center gap-1.5 text-xs font-bold text-slate-900 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newTestSelectedGrades.includes(g)}
                          onChange={(e) => {
                            if (e.target.checked) setNewTestSelectedGrades(prev => [...prev, g]);
                            else setNewTestSelectedGrades(prev => prev.filter(item => item !== g));
                          }}
                          className="rounded text-indigo-600 focus:ring-0"
                        />
                        <span>{g}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button type="button" onClick={() => setShowTestModal(false)} className="flex-1 bg-slate-100 font-bold py-3 rounded-xl text-xs uppercase">
                    Bekor Qilish
                  </button>
                  <button type="submit" className="flex-1 bg-indigo-600 text-white font-bold py-3 rounded-xl text-xs uppercase shadow-md">
                    Testni Biriktirish
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden fixed inset-0 bg-black z-30"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="lg:hidden fixed top-0 bottom-0 left-0 w-72 bg-indigo-950 text-white p-6 flex flex-col justify-between z-40"
            >
              <div className="space-y-8">
                {/* Logo and Close */}
                <div className="flex justify-between items-center border-b border-indigo-900/60 pb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-indigo-950 rounded-xl p-1 flex items-center justify-center border-2 border-amber-400/60 shadow-md shrink-0">
                      <AgencyLogo size={32} />
                    </div>
                    <div>
                      <span className="font-display font-bold text-sm tracking-widest uppercase block text-indigo-100">
                        TOSHLOQ IM
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-1 hover:bg-indigo-900 text-indigo-300 rounded-lg transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Nav Items */}
                <nav className="space-y-1.5">
                  {[
                    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
                    { id: "journal", label: "Darslar Jurnali", icon: BookOpen },
                    { id: "my-class", label: "Mening Sinfim", icon: Users },
                    { id: "schedule", label: "Dars Jadvali", icon: Calendar },
                    { id: "chat", label: "Telegram Chat", icon: MessageSquare },
                    { id: "documents", label: "Hujjatlar", icon: FileText }
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id as any);
                          setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-xs font-bold tracking-wide transition-all ${
                          activeTab === item.id
                            ? "bg-indigo-600 text-white shadow-lg"
                            : "text-indigo-200 hover:bg-indigo-900/40 hover:text-white"
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <Icon className="w-4.5 h-4.5 shrink-0" />
                          <span>{item.label}</span>
                        </div>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Logout */}
              <button
                onClick={onLogout}
                className="flex items-center gap-3.5 w-full bg-indigo-900/20 hover:bg-rose-500/10 hover:text-rose-400 text-indigo-300 px-4 py-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer border border-transparent"
              >
                <LogOut className="w-4.5 h-4.5" />
                <span>Tizimdan chiqish</span>
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
