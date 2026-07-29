import React, { useState, useRef } from "react";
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
  Trash2,
  Edit2,
  Lock,
  LockOpen,
  Download,
  UploadCloud,
  File,
  Settings,
  Bell,
  CheckCircle,
  TrendingUp,
  Award,
  ChevronRight,
  BookOpen,
  Eye,
  EyeOff,
  UserCheck,
  CalendarDays,
  Clock,
  Menu,
  X,
  AlertTriangle,
  ShieldAlert,
  MessageSquare,
  Send,
  GraduationCap,
  Smile,
  MessageCircle,
  Phone,
  Mail,
  RotateCcw,
  Sparkles,
  FileSpreadsheet,
  CheckSquare,
  Printer,
  Crown,
  Medal,
  FileCheck,
  SendHorizontal,
  Trophy,
  Building2,
  UserPlus,
  Shield,
  Star,
  Briefcase,
  BadgeCheck
} from "lucide-react";
import { Student, ScheduleItem, Exam, SchoolDocument, Teacher, StaffMember, FocusModeSettings, FocusViolation } from "../types";
import AgencyLogo from "./AgencyLogo";

const sortGradesHelper = (a: string, b: string) => {
  const matchA = a.match(/^(\d+)(.*)$/);
  const matchB = b.match(/^(\d+)(.*)$/);
  if (matchA && matchB) {
    const numA = parseInt(matchA[1], 10);
    const numB = parseInt(matchB[1], 10);
    if (numA !== numB) {
      return numA - numB;
    }
    return matchA[2].localeCompare(matchB[2]);
  }
  return a.localeCompare(b);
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
    return `https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80`;
  }
  return `https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80`;
};

interface DirectorDashboardProps {
  onLogout: () => void;
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  schedules: ScheduleItem[];
  setSchedules: React.Dispatch<React.SetStateAction<ScheduleItem[]>>;
  exams: Exam[];
  setExams: React.Dispatch<React.SetStateAction<Exam[]>>;
  documents: SchoolDocument[];
  setDocuments: React.Dispatch<React.SetStateAction<SchoolDocument[]>>;
  teachers: Teacher[];
  setTeachers: React.Dispatch<React.SetStateAction<Teacher[]>>;
  focusMode: FocusModeSettings;
  setFocusMode: React.Dispatch<React.SetStateAction<FocusModeSettings>>;
  focusViolations: FocusViolation[];
  setFocusViolations: React.Dispatch<React.SetStateAction<FocusViolation[]>>;
}

export default function DirectorDashboard({
  onLogout,
  students,
  setStudents,
  schedules,
  setSchedules,
  exams,
  setExams,
  documents,
  setDocuments,
  teachers,
  setTeachers,
  focusMode,
  setFocusMode,
  focusViolations,
  setFocusViolations,
}: DirectorDashboardProps) {
  const [activeTab, setActiveTab] = useState<"dashboard" | "students" | "schedule" | "documents" | "profile" | "teachers" | "focus_mode" | "students_rating" | "school_members" | "year_end">("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState<number>(2026);

  // Academic Year Management States
  const [academicYearTitle, setAcademicYearTitle] = useState<string>(() => {
    return localStorage.getItem("toshloq_academic_year") || "2025-2026 O'quv yili";
  });
  const [showStartNewYearModal1, setShowStartNewYearModal1] = useState(false);
  const [showStartNewYearModal2, setShowStartNewYearModal2] = useState(false);
  const [newYearTitleInput, setNewYearTitleInput] = useState("");
  const [confirmCheckbox, setConfirmCheckbox] = useState(false);
  const [showHonorCertificateModal, setShowHonorCertificateModal] = useState(false);

  // Send Work Plan to Teachers States
  const [selectedTeacherForPlan, setSelectedTeacherForPlan] = useState<string>("all");
  const [workPlanNote, setWorkPlanNote] = useState("");
  const [workPlanFileName, setWorkPlanFileName] = useState("Yillik_Ish_Tartibi_2026_2027.xlsx");
  const [docSendFormat, setDocSendFormat] = useState<"excel" | "word" | "pdf">("excel");

  // Dynamic Grades (Classes) State
  const [grades, setGrades] = useState<string[]>(() => {
    const initial = ["5-A", "5-B", "5-D", "6-A", "6-B", "7-A", "7-B", "8-A", "8-B", "9-A", "9-B", "10-A", "10-B", "11-A", "11-B"];
    return [...initial].sort(sortGradesHelper);
  });
  const [newGradeName, setNewGradeName] = useState("");

  // Teacher Management States
  const [teacherName, setTeacherName] = useState("");
  const [teacherSubject, setTeacherSubject] = useState("");
  const [teacherPhone, setTeacherPhone] = useState("");
  const [teacherEmail, setTeacherEmail] = useState("");
  const [teacherGrade, setTeacherGrade] = useState("Mavjud emas");
  const [teacherExperience, setTeacherExperience] = useState("2 yil");
  const [teacherLogin, setTeacherLogin] = useState("");
  const [teacherPass, setTeacherPass] = useState("");
  const [teacherBio, setTeacherBio] = useState("");
  const [teacherAssignedClasses, setTeacherAssignedClasses] = useState<string[]>([]);
  const [editingTeacherId, setEditingTeacherId] = useState<string | null>(null);
  const [searchTeacher, setSearchTeacher] = useState("");

  // O'quvchilar Reytingi (Leaderboard) States
  const [searchRatingStudent, setSearchRatingStudent] = useState("");
  const [filterRatingGrade, setFilterRatingGrade] = useState("all");
  const [filterRatingAgeGroup, setFilterRatingAgeGroup] = useState("all"); // "all", "5", "6", "7", "8", "9", "10", "11"
  const [sortByRating, setSortByRating] = useState<"xp" | "attendance" | "score" | "certificates">("xp");

  // Maktab A'zolari & Xodimlar (School Members) States
  const [schoolMembersSubTab, setSchoolMembersSubTab] = useState<"admin_roles" | "staff_directory">("admin_roles");
  const [staffMembers, setStaffMembers] = useState<StaffMember[]>(() => {
    const saved = localStorage.getItem("toshloq_admin_staff");
    if (saved) {
      try { return JSON.parse(saved); } catch(e) {}
    }
    return [
      {
        id: "staff_1",
        name: "Akramov Akmaljon",
        role: "Maktab Konsuli / Platforma Nazoratchisi",
        login: "console_akramov",
        pass: "console2026",
        phone: "+998 90 555 11 22",
        email: "console@toshloqim.uz",
        responsibilities: "Tizim umumiy nazorati va ma'lumotlar bazasi integratsiyasi"
      },
      {
        id: "staff_3",
        name: "Olimov Rustamjon",
        role: "Direktor O'rinbosari (Zam Director - O'quv Ishlari)",
        login: "zam_olimov",
        pass: "zam2026",
        phone: "+998 91 234 56 78",
        email: "olimov@toshloqim.uz",
        responsibilities: "Dars jadvali, BSB/CHSB nazorati va fan o'qituvchilari rejalari"
      },
      {
        id: "staff_4",
        name: "Karimov Jamshid",
        role: "Ma'naviyat va Ma'rifat Ishlari Bo'yicha O'rinbosar",
        login: "manaviyat_karimov",
        pass: "manaviyat2026",
        phone: "+998 93 345 67 89",
        email: "karimov@toshloqim.uz",
        responsibilities: "Ma'naviy-ma'rifiy tadbirlar, sinf rahbarlari ishi va tarbiya"
      },
      {
        id: "staff_5",
        name: "Yusuphodjayeva Nodira",
        role: "Maktab Psixologi",
        login: "psixolog_nodira",
        pass: "psixolog2026",
        phone: "+998 94 456 78 90",
        email: "nodira@toshloqim.uz",
        responsibilities: "O'quvchilar ruhiy holati, kasbga yo'naltirish va psixologik testlar"
      }
    ];
  });

  const [showAddStaffModal, setShowAddStaffModal] = useState(false);
  const [editingStaffId, setEditingStaffId] = useState<string | null>(null);
  const [staffFormName, setStaffFormName] = useState("");
  const [staffFormRole, setStaffFormRole] = useState("Direktor O'rinbosari (Zam Director)");
  const [staffFormLogin, setStaffFormLogin] = useState("");
  const [staffFormPass, setStaffFormPass] = useState("");
  const [staffFormPhone, setStaffFormPhone] = useState("");
  const [staffFormEmail, setStaffFormEmail] = useState("");
  const [staffFormResponsibilities, setStaffFormResponsibilities] = useState("");

  const [memberFilterType, setMemberFilterType] = useState<"all" | "admin" | "teacher">("all");
  const [memberSearchQuery, setMemberSearchQuery] = useState("");
  const [showPasswordsMap, setShowPasswordsMap] = useState<Record<string, boolean>>({});

  React.useEffect(() => {
    localStorage.setItem("toshloq_admin_staff", JSON.stringify(staffMembers));
  }, [staffMembers]);

  const getCombinedMembersList = () => {
    const list: Array<{
      id: string;
      category: "admin" | "teacher";
      name: string;
      roleOrSubject: string;
      login: string;
      pass: string;
      phone: string;
      email: string;
      avatar?: string;
      details: string;
    }> = [];

    if (memberFilterType === "all" || memberFilterType === "admin") {
      staffMembers.forEach(s => {
        list.push({
          id: s.id,
          category: "admin",
          name: s.name,
          roleOrSubject: s.role,
          login: s.login,
          pass: s.pass,
          phone: s.phone || "+998 90 000 00 00",
          email: s.email || "-",
          avatar: s.avatar,
          details: s.responsibilities || "Mas'ul ma'muriy lavozim"
        });
      });
    }

    if (memberFilterType === "all" || memberFilterType === "teacher") {
      teachers.forEach(t => {
        list.push({
          id: t.id,
          category: "teacher",
          name: t.name,
          roleOrSubject: `${t.subject} fani`,
          login: t.login,
          pass: t.pass,
          phone: t.phone || "+998 90 000 00 00",
          email: t.email || "-",
          avatar: t.avatar,
          details: `Sinflar: ${t.assignedClasses ? t.assignedClasses.join(", ") : t.grade} | Tajriba: ${t.experience}`
        });
      });
    }

    if (!memberSearchQuery.trim()) return list;

    const q = memberSearchQuery.toLowerCase();
    return list.filter(item => 
      item.name.toLowerCase().includes(q) ||
      item.roleOrSubject.toLowerCase().includes(q) ||
      item.login.toLowerCase().includes(q) ||
      item.phone.toLowerCase().includes(q)
    );
  };

  const exportMembersToExcel = () => {
    const list = getCombinedMembersList();
    let csv = "\uFEFF";
    csv += "№,Turi,Ism-Familiya,Lavozimi / Fani,Login,Parol,Telefon,Email,Batafsil / Sinflar\n";

    list.forEach((row, idx) => {
      const clean = (val: string) => `"${(val || "").toString().replace(/"/g, '""')}"`;
      const cat = row.category === "admin" ? "Ma'muriyat" : "O'qituvchi";
      csv += `${idx + 1},${clean(cat)},${clean(row.name)},${clean(row.roleOrSubject)},${clean(row.login)},${clean(row.pass)},${clean(row.phone)},${clean(row.email)},${clean(row.details)}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Maktab_Xodimlari_va_Oqituvchilari_${new Date().toISOString().slice(0,10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    triggerToast("Maktab xodimlari ro'yxati Excel (CSV) shaklida yuklab olindi!", "success");
  };

  const handleResetAchievementsToZero = () => {
    if (window.confirm("Barcha o'quvchilarning erishgan yutuqlari (XP ballar, sertifikatlar, qatnashish yutuqlari) 0 ga tushirilsinmi?")) {
      const resetList = students.map(s => ({
        ...s,
        activePoints: 0,
        certificates: 0,
        attendance: 0
      }));
      setStudents(resetList);
      try {
        localStorage.setItem("toshloq_students", JSON.stringify(resetList));
        localStorage.removeItem("toshloq_warnings");
        localStorage.removeItem("toshloq_journal");
        localStorage.removeItem("toshloq_focus_violations");
        Object.keys(localStorage).forEach(key => {
          if (key.startsWith("certs_stu_") || key.startsWith("goal_stu_") || key.startsWith("hw_sub_")) {
            localStorage.removeItem(key);
          }
        });
      } catch(e) {}
      triggerToast("Barcha o'quvchilarning erishgan yutuqlari (XP, sertifikatlar) 0 ga tushirildi!", "success");
    }
  };

  // Test Monitoring States
  const [dummyUpdate, setDummyUpdate] = useState(0);
  const [searchTestStudent, setSearchTestStudent] = useState("");
  const [filterTestSubject, setFilterTestSubject] = useState("all");
  const [filterTestGrade, setFilterTestGrade] = useState("all");

  // Telegram-like Chat States
  const [selectedChannel, setSelectedChannel] = useState("general");
  const [chatInput, setChatInput] = useState("");
  const [searchChat, setSearchChat] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { id: "m_1", channel: "general", sender: "Mansurov Dilshodbek", role: "O'qituvchi", text: "Assalomu alaykum o'quvchilar, bugun 11-A sinfida dasturlash bo'yicha amaliy darsimiz kompyuter xonasida bo'lib o'tadi.", time: "08:12", isSelf: false, avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80" },
    { id: "m_2", channel: "general", sender: "Biloliddin Akramov", role: "O'quvchi", text: "Vaalaykum assalom ustoz, tushundik darsga tayyormiz.", time: "08:15", isSelf: false, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" },
    { id: "m_3", channel: "general", sender: "Sobirova Barnoxon", role: "O'qituvchi", text: "Matematikadan olimpiada masalalari kanalga yuklandi, yechishga harakat qilib ko'ringlar.", time: "08:32", isSelf: false, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" },
    
    { id: "m_4", channel: "teachers", sender: "Sobirova Barnoxon", role: "O'qituvchi", text: "Hurmatli hamkasblar, bugungi pedagogik kengash soat 15:00 da direktor xonasida boshlanadi.", time: "09:05", isSelf: false, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" },
    { id: "m_5", channel: "teachers", sender: "Usmonov Farhod", role: "O'qituvchi", text: "Katta rahmat eslatma uchun, barcha materiallarim tayyor.", time: "09:12", isSelf: false, avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&auto=format&fit=crop&q=80" },
    
    { id: "m_6", channel: "student_biloliddin", sender: "Biloliddin Akramov", role: "O'quvchi", text: "Ustoz, dars jadvali bo'yicha savolim bor edi, ertaga darsimiz bo'ladimi?", time: "Kecha 19:40", isSelf: false, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" },
  ]);

  // Director details state
  const [directorName, setDirectorName] = useState("Akramov Biloliddin");
  const [directorLogin, setDirectorLogin] = useState("TOSHLOQIM");
  const [directorPass, setDirectorPass] = useState("987654321");
  const [directorAvatar, setDirectorAvatar] = useState("https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80");
  const [showDirPass, setShowDirPass] = useState(false);

  // Student CRUD states
  const [stuName, setStuName] = useState("");
  const [stuLogin, setStuLogin] = useState("");
  const [stuPass, setStuPass] = useState("");
  const [stuGrade, setStuGrade] = useState("5-A");
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [freezePromptStudentId, setFreezePromptStudentId] = useState<string | null>(null);
  const [freezeReasonText, setFreezeReasonText] = useState("");
  const [searchStudent, setSearchStudent] = useState("");
  const [filterGrade, setFilterGrade] = useState("All");

  // Schedule CRUD states
  const [selectedScheduleGrade, setSelectedScheduleGrade] = useState("5-A");
  const [newLessons, setNewLessons] = useState<string[]>(["", "", "", "", "", "", "", ""]);
  const [scheduleDay, setScheduleDay] = useState("Dushanba");

  const handleGradeChange = (grade: string) => {
    setSelectedScheduleGrade(grade);
    const found = schedules.find(s => s.grade === grade && s.day === scheduleDay);
    if (found) {
      const padded = [...found.lessons];
      while (padded.length < 8) padded.push("");
      setNewLessons(padded.slice(0, 8));
    } else {
      setNewLessons(["", "", "", "", "", "", "", ""]);
    }
  };

  const handleDayChange = (day: string) => {
    setScheduleDay(day);
    const found = schedules.find(s => s.grade === selectedScheduleGrade && s.day === day);
    if (found) {
      const padded = [...found.lessons];
      while (padded.length < 8) padded.push("");
      setNewLessons(padded.slice(0, 8));
    } else {
      setNewLessons(["", "", "", "", "", "", "", ""]);
    }
  };

  // Exam states
  const [examSubject, setExamSubject] = useState("");
  const [examGrade, setExamGrade] = useState("5-A");
  const [examDate, setExamDate] = useState("");
  const [examTime, setExamTime] = useState("");

  // Document states
  const [searchDoc, setSearchDoc] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  // General Notification messages
  const [notification, setNotification] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const triggerToast = (text: string, type: "success" | "error" = "success") => {
    setNotification({ text, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Student handlers
  const handleAddOrUpdateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stuName.trim() || !stuLogin.trim() || !stuPass.trim()) {
      triggerToast("Barcha maydonlarni to'ldiring", "error");
      return;
    }

    if (editingStudentId) {
      setStudents(prev =>
        prev.map(s =>
          s.id === editingStudentId
            ? { ...s, name: stuName, login: stuLogin, pass: stuPass, grade: stuGrade }
            : s
        )
      );
      triggerToast("O'quvchi muvaffaqiyatli tahrirlandi!");
      setEditingStudentId(null);
    } else {
      // Check if login already exists
      if (students.some(s => s.login.toLowerCase() === stuLogin.toLowerCase())) {
        triggerToast("Bu login band! Boshqa login kiriting.", "error");
        return;
      }
      const newStu: Student = {
        id: "stu_" + Date.now(),
        name: stuName,
        login: stuLogin,
        pass: stuPass,
        grade: stuGrade,
        attendance: 100,
        certificates: 0,
        activePoints: 0,
      };
      setStudents(prev => [newStu, ...prev]);
      triggerToast("Yangi o'quvchi qo'shildi!");
    }

    setStuName("");
    setStuLogin("");
    setStuPass("");
  };

  const handleEditStudent = (student: Student) => {
    setEditingStudentId(student.id);
    setStuName(student.name);
    setStuLogin(student.login);
    setStuPass(student.pass);
    setStuGrade(student.grade);
    setActiveTab("students");
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm("Haqiqatan ham bu o'quvchini tizimdan o'chirmoqchimisiz?")) {
      setStudents(prev => prev.filter(s => s.id !== id));
      triggerToast("O'quvchi o'chirildi", "success");
    }
  };

  const generateRandomCredentials = () => {
    if (!stuName) {
      triggerToast("Iltimos, avval ism familiyani kiriting", "error");
      return;
    }
    const translit = stuName.toLowerCase().replace(/[^a-z]/g, "") || "student";
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setStuLogin(`${translit}${randomNum}`);
    setStuPass(`pass${randomNum}`);
  };

  const handleAutoGenerateTeacherLogin = () => {
    if (!teacherName.trim()) {
      triggerToast("Avval o'qituvchi ismini kiriting!", "error");
      return;
    }
    const translit = teacherName.toLowerCase().replace(/[^a-z]/g, "") || "teach";
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setTeacherLogin(`${translit}${randomNum}`);
    setTeacherPass(`t_pass${randomNum}`);
    triggerToast("Login va parol generatsiya qilindi!");
  };

  // Teacher handlers
  const handleAddOrUpdateTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherName.trim() || !teacherSubject.trim() || !teacherPhone.trim()) {
      triggerToast("Iltimos, ism, fan va telefon raqamini to'ldiring", "error");
      return;
    }

    let finalLogin = teacherLogin.trim();
    let finalPass = teacherPass.trim();

    if (!finalLogin || !finalPass) {
      const translit = teacherName.toLowerCase().replace(/[^a-z]/g, "") || "teach";
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      if (!finalLogin) finalLogin = `${translit}${randomNum}`;
      if (!finalPass) finalPass = `t_pass${randomNum}`;
    }

    if (editingTeacherId) {
      setTeachers(prev =>
        prev.map(t =>
          t.id === editingTeacherId
            ? { 
                ...t, 
                name: teacherName, 
                subject: teacherSubject, 
                phone: teacherPhone, 
                email: teacherEmail, 
                grade: teacherGrade, 
                experience: teacherExperience,
                login: finalLogin,
                pass: finalPass,
                assignedClasses: teacherAssignedClasses
              }
            : t
        )
      );
      triggerToast("O'qituvchi ma'lumotlari muvaffaqiyatli yangilandi!");
      setEditingTeacherId(null);
    } else {
      const newTeach = {
        id: "t_" + Date.now(),
        name: teacherName,
        subject: teacherSubject,
        phone: teacherPhone,
        email: teacherEmail || `${teacherName.toLowerCase().replace(/[^a-z]/g, "")}@toshloqim.uz`,
        grade: teacherGrade,
        experience: teacherExperience,
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
        login: finalLogin,
        pass: finalPass,
        assignedClasses: teacherAssignedClasses
      };
      setTeachers(prev => [newTeach, ...prev]);
      triggerToast("Yangi o'qituvchi muvaffaqiyatli qo'shildi!");
    }

    setTeacherName("");
    setTeacherSubject("");
    setTeacherPhone("");
    setTeacherEmail("");
    setTeacherGrade("Mavjud emas");
    setTeacherExperience("2 yil");
    setTeacherLogin("");
    setTeacherPass("");
    setTeacherAssignedClasses([]);
  };

  const handleEditTeacher = (t: any) => {
    setEditingTeacherId(t.id);
    setTeacherName(t.name);
    setTeacherSubject(t.subject);
    setTeacherPhone(t.phone);
    setTeacherEmail(t.email);
    setTeacherGrade(t.grade || "Mavjud emas");
    setTeacherExperience(t.experience);
    setTeacherLogin(t.login || "");
    setTeacherPass(t.pass || "");
    setTeacherAssignedClasses(t.assignedClasses || []);
    setActiveTab("teachers");
  };

  const handleDeleteTeacher = (id: string) => {
    if (confirm("Haqiqatan ham ushbu o'qituvchini o'chirmoqchimisiz?")) {
      setTeachers(prev => prev.filter(t => t.id !== id));
      triggerToast("O'qituvchi o'chirildi", "success");
    }
  };

  // Add Class (Grade) Handler
  const handleAddGrade = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newGradeName.trim().toUpperCase();
    if (!cleanName) {
      triggerToast("Sinf nomini kiriting", "error");
      return;
    }
    if (grades.includes(cleanName)) {
      triggerToast("Ushbu sinf allaqachon mavjud!", "error");
      return;
    }
    setGrades(prev => [...prev, cleanName].sort());
    triggerToast(`Yangi ${cleanName} sinfi muvaffaqiyatli qo'shildi!`);
    setNewGradeName("");
  };

  // Send Chat Message Handler
  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsg = {
      id: "m_self_" + Date.now(),
      channel: selectedChannel,
      sender: directorName,
      role: "Direktor",
      text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isSelf: true,
      avatar: directorAvatar
    };

    setChatMessages(prev => [...prev, newMsg]);
    const originalInput = chatInput;
    setChatInput("");

    // Setup an automated reply based on selected channel after 1.5s
    setTimeout(() => {
      let replyText = "Tushundik, rahmat!";
      let replierName = "Sardorbek Rahimjonov";
      let replierRole = "O'quvchi";
      let replierAvatar = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80";

      if (selectedChannel === "teachers") {
        replyText = "Xabar olindi. Topshiriqlar ijrosini nazorat qilamiz, hurmatli Direktor.";
        replierName = "Sobirova Barnoxon";
        replierRole = "O'qituvchi";
        replierAvatar = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80";
      } else if (selectedChannel === "student_biloliddin") {
        replyText = "Rahmat ustoz, javob uchun. Hozir darslar ustida ishlayapman.";
        replierName = "Biloliddin Akramov";
        replierRole = "O'quvchi";
        replierAvatar = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80";
      } else {
        // general channel
        const responses = [
          "Darslar jadvali juda qulay qilib tuzilibdi, rahmat!",
          "Toshloq ixtisoslashtirilgan maktabining barcha ustozlariga rahmat!",
          "Tushundim, e'lon uchun rahmat.",
          "Olimpiada savollarini ko'rib chiqdim, qiziqarli ekan."
        ];
        replyText = responses[Math.floor(Math.random() * responses.length)];
        const members = [
          { name: "Usmonov Farhod", role: "O'qituvchi", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&auto=format&fit=crop&q=80" },
          { name: "Sardorbek Rahimjonov", role: "O'quvchi", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80" }
        ];
        const picked = members[Math.floor(Math.random() * members.length)];
        replierName = picked.name;
        replierRole = picked.role;
        replierAvatar = picked.avatar;
      }

      const autoReply = {
        id: "m_auto_" + Date.now(),
        channel: selectedChannel,
        sender: replierName,
        role: replierRole,
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isSelf: false,
        avatar: replierAvatar
      };

      setChatMessages(prev => [...prev, autoReply]);
    }, 1500);
  };

  // Schedule handlers
  const handleSaveSchedule = () => {
    const cleanedLessons = newLessons.filter(l => l.trim() !== "");
    if (cleanedLessons.length === 0) {
      triggerToast("Kamida bitta fan kiriting", "error");
      return;
    }

    const existingIdx = schedules.findIndex(
      s => s.grade === selectedScheduleGrade && s.day === scheduleDay
    );

    if (existingIdx >= 0) {
      setSchedules(prev => {
        const copy = [...prev];
        copy[existingIdx] = { ...copy[existingIdx], lessons: cleanedLessons };
        return copy;
      });
      triggerToast(`${selectedScheduleGrade} sinf uchun ${scheduleDay} dars jadvali yangilandi!`);
    } else {
      const newItem: ScheduleItem = {
        id: "sch_" + Date.now(),
        grade: selectedScheduleGrade,
        day: scheduleDay,
        lessons: cleanedLessons,
      };
      setSchedules(prev => [...prev, newItem]);
      triggerToast(`${selectedScheduleGrade} sinf uchun ${scheduleDay} dars jadvali yaratildi!`);
    }
  };

  const handleAddExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!examSubject.trim() || !examDate || !examTime) {
      triggerToast("Barcha imtihon maydonlarini to'ldiring", "error");
      return;
    }

    const newEx: Exam = {
      id: "ex_" + Date.now(),
      subject: examSubject,
      grade: examGrade,
      date: examDate,
      time: examTime,
    };

    setExams(prev => [newEx, ...prev]);
    triggerToast("Imtihon jadvali muvaffaqiyatli qo'shildi!");
    setExamSubject("");
  };

  const handleDeleteExam = (id: string) => {
    setExams(prev => prev.filter(e => e.id !== id));
    triggerToast("Imtihon o'chirildi");
  };

  // Document upload / download
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const extension = file.name.split(".").pop()?.toLowerCase();
      let type: "pdf" | "word" | "excel" = "pdf";
      if (extension === "xlsx" || extension === "xls") type = "excel";
      else if (extension === "doc" || extension === "docx") type = "word";

      const newDoc: SchoolDocument = {
        id: "doc_" + Date.now(),
        name: file.name,
        type,
        size: (file.size / 1024 / 1024).toFixed(2) + " MB",
        uploadedAt: new Date().toLocaleDateString(),
      };

      setDocuments(prev => [newDoc, ...prev]);
      triggerToast("Fayl muvaffaqiyatli yuklandi!");
    }
  };

  const triggerDownload = (filename: string, format: "pdf" | "word" | "excel") => {
    triggerToast(`${filename}.${format} fayli yuklab olinmoqda...`);
    setTimeout(() => {
      // Simulate real download by opening a blank container with style representation
      const dummy = document.createElement("a");
      dummy.innerText = "download";
      triggerToast(`${filename}.${format} yuklab olindi!`);
    }, 1500);
  };

  const handleDeleteDoc = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
    triggerToast("Hujjat o'chirildi", "success");
  };

  // Custom static stats & aggregates
  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchStudent.toLowerCase()) ||
      s.login.toLowerCase().includes(searchStudent.toLowerCase());
    const matchesGrade = filterGrade === "All" || s.grade === filterGrade;
    return matchesSearch && matchesGrade;
  });

  const totalStudentsCount = students.length;
  const avgAttendance = Math.round(students.reduce((acc, s) => acc + s.attendance, 0) / (students.length || 1));
  const totalCertificatesCount = students.reduce((acc, s) => acc + s.certificates, 0);

  // Active classes computation
  const activeClasses = grades.map((g) => {
    const classStudents = students.filter(s => s.grade === g);
    const count = classStudents.length;
    
    // Average attendance for this grade
    const att = count > 0 
      ? Math.round(classStudents.reduce((acc, s) => acc + s.attendance, 0) / count)
      : 95; // default if empty
      
    // Average o'zlashtirish (based on activePoints or certificates)
    const points = count > 0
      ? Math.round(classStudents.reduce((acc, s) => acc + (s.activePoints || 0), 0) / count)
      : 75; // default if empty
      
    // Class XP System (based on total certificates and points)
    const totalCerts = classStudents.reduce((acc, s) => acc + (s.certificates || 0), 0);
    const xpSystem = (totalCerts * 15) + (count * 5) + (points * 0.5);
    
    // Final composite active score (percentage 0-100)
    const rawScore = (att * 0.4) + (Math.min(points, 100) * 0.4) + (Math.min(xpSystem, 100) * 0.2);
    const score = Math.min(Math.max(Math.round(rawScore), 60), 100); // normalized between 60% and 100% for realistic look
    
    return {
      grade: g,
      score,
      attendance: att,
      points: Math.min(points, 100),
      xp: Math.round(xpSystem) || 45,
      count
    };
  }).sort((a, b) => b.score - a.score); // Sorted from highest score to lowest!

  return (
    <div className="flex h-screen w-screen bg-slate-50 dark:bg-slate-950 overflow-hidden relative" id="director-panel">
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-xl shadow-md flex items-center gap-2 border border-slate-200/80 text-xs font-bold uppercase ${
              notification.type === "error"
                ? "bg-rose-100 text-rose-900"
                : "bg-emerald-100 text-emerald-900"
            }`}
          >
            <CheckCircle className="w-4 h-4 shrink-0" />
            <span>{notification.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Purple Left Sidebar */}
      <aside
        className={`w-[260px] md:w-[280px] bg-[#a5b4fc] text-slate-950 flex flex-col justify-between z-30 transition-all duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } fixed md:static h-full shadow-md border-r border-slate-200/40`}
        id="director-sidebar"
      >
        <div className="flex flex-col flex-grow overflow-y-auto">
          {/* Sidebar Brand Header */}
          <div className="p-6 border-b border-slate-100 bg-white flex items-center justify-between" id="sidebar-header">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-950 rounded-xl p-1 flex items-center justify-center border-2 border-amber-400/60 shadow-md shrink-0">
                <AgencyLogo size={36} />
              </div>
              <div>
                <h2 className="font-display font-bold text-xs tracking-wider uppercase leading-none text-slate-950">Toshloq IM</h2>
                <span className="text-[10px] text-slate-700 font-extrabold uppercase mt-1 block">Boshqaruv Paneli</span>
              </div>
            </div>
            {/* Mobile close sidebar */}
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden p-1.5 rounded-lg bg-white text-slate-950 border border-slate-200/80 hover:bg-indigo-50 text-indigo-700 font-semibold transition-all cursor-pointer shadow-md"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Items list */}
          <nav className="p-4 space-y-2.5" id="sidebar-nav">
            <span className="text-[10px] font-bold text-slate-900 uppercase tracking-widest px-3 block mb-2">ASOSIY MENYU</span>
            
            <button
              onClick={() => { setActiveTab("dashboard"); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer border-2 ${
                activeTab === "dashboard"
                  ? "bg-white text-slate-950 border-slate-200/60 shadow-md"
                  : "text-slate-950 border-transparent hover:border-slate-200/60 hover:bg-white/50"
              }`}
            >
              <LayoutDashboard className="w-5 h-5 shrink-0" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => { setActiveTab("students"); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer border-2 ${
                activeTab === "students"
                  ? "bg-white text-slate-950 border-slate-200/60 shadow-md"
                  : "text-slate-950 border-transparent hover:border-slate-200/60 hover:bg-white/50"
              }`}
            >
              <Users className="w-5 h-5 shrink-0" />
              <span>O'quvchilar Boshqaruvi</span>
            </button>

            <button
              onClick={() => { setActiveTab("teachers"); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer border-2 ${
                activeTab === "teachers"
                  ? "bg-white text-slate-950 border-slate-200/60 shadow-md"
                  : "text-slate-950 border-transparent hover:border-slate-200/60 hover:bg-white/50"
              }`}
            >
              <GraduationCap className="w-5 h-5 shrink-0" />
              <span>O'qituvchilar Boshqaruvi</span>
            </button>

            <button
              onClick={() => { setActiveTab("school_members"); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer border-2 ${
                activeTab === "school_members"
                  ? "bg-white text-slate-950 border-slate-200/60 shadow-md"
                  : "text-slate-950 border-transparent hover:border-slate-200/60 hover:bg-white/50"
              }`}
            >
              <Building2 className="w-5 h-5 shrink-0" />
              <span>Maktab A'zolari & Xodimlar</span>
            </button>

            <button
              onClick={() => { setActiveTab("students_rating"); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer border-2 ${
                activeTab === "students_rating"
                  ? "bg-white text-slate-950 border-slate-200/60 shadow-md"
                  : "text-slate-950 border-transparent hover:border-slate-200/60 hover:bg-white/50"
              }`}
            >
              <Trophy className="w-5 h-5 shrink-0 text-amber-600" />
              <span>O'quvchilar Reytingi</span>
            </button>

            <button
              onClick={() => { setActiveTab("schedule"); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer border-2 ${
                activeTab === "schedule"
                  ? "bg-white text-slate-950 border-slate-200/60 shadow-md"
                  : "text-slate-950 border-transparent hover:border-slate-200/60 hover:bg-white/50"
              }`}
            >
              <Calendar className="w-5 h-5 shrink-0" />
              <span>Dars Jadvali & Imtihon</span>
            </button>

            <button
              onClick={() => { setActiveTab("documents"); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer border-2 ${
                activeTab === "documents"
                  ? "bg-white text-slate-950 border-slate-200/60 shadow-md"
                  : "text-slate-950 border-transparent hover:border-slate-200/60 hover:bg-white/50"
              }`}
            >
              <FileText className="w-5 h-5 shrink-0" />
              <span>Hujjatlar</span>
            </button>

            <button
              onClick={() => { setActiveTab("focus_mode"); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer border-2 ${
                activeTab === "focus_mode"
                  ? "bg-white text-slate-950 border-slate-200/60 shadow-md"
                  : "text-slate-950 border-transparent hover:border-slate-200/60 hover:bg-white/50"
              }`}
            >
              <EyeOff className="w-5 h-5 shrink-0 text-slate-950" />
              <span className="flex items-center gap-1.5">
                Fokus Rejimi
                {focusMode.isEnabled && (
                  <span className="w-2.5 h-2.5 bg-rose-500 rounded-full border border-slate-200/60 animate-pulse inline-block" />
                )}
              </span>
            </button>

            <button
              onClick={() => { setActiveTab("profile"); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer border-2 ${
                activeTab === "profile"
                  ? "bg-white text-slate-950 border-slate-200/60 shadow-md"
                  : "text-slate-950 border-transparent hover:border-slate-200/60 hover:bg-white/50"
              }`}
            >
              <Settings className="w-5 h-5 shrink-0" />
              <span>Profil Sozlamalari</span>
            </button>

            <button
              onClick={() => { setActiveTab("year_end"); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer border-2 ${
                activeTab === "year_end"
                  ? "bg-amber-500 text-slate-950 border-amber-400 shadow-md"
                  : "text-slate-950 border-transparent hover:border-amber-300/60 hover:bg-amber-50/50"
              }`}
            >
              <Award className="w-5 h-5 shrink-0 text-amber-600" />
              <span className="flex items-center justify-between w-full">
                <span>Yillik Yakun</span>
                <span className="text-[9px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-black border border-amber-300">Yangi</span>
              </span>
            </button>
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-100 bg-white/40 flex items-center justify-between gap-3 font-bold" id="sidebar-footer">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <img
              src={directorAvatar}
              alt="Director"
              className="w-10 h-10 rounded-lg object-cover border border-slate-200/80"
            />
            <div className="overflow-hidden">
              <h4 className="text-xs font-bold truncate leading-tight text-slate-950 uppercase">{directorName}</h4>
              <span className="text-[9px] text-slate-700 font-bold block uppercase tracking-tight">Maktab Direktori</span>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="p-2 bg-rose-100 hover:bg-rose-200 border border-slate-200/80 rounded-lg text-slate-950 transition-colors cursor-pointer shadow-md"
            title="Chiqish"
          >
            <LogOut className="w-5 h-5 font-bold" />
          </button>
        </div>
      </aside>

      {/* Sidebar backdrop overlay on mobile */}
      {sidebarOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-20"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* 2. White Main Work Area */}
      <div className="flex-grow flex flex-col min-w-0 bg-slate-50 transition-colors duration-300" id="main-work-area">
        {/* Top Navbar */}
        <header className="h-16 border-b-[3px] border-slate-200/60 px-6 flex items-center justify-between bg-white z-10 shrink-0" id="director-topbar">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 bg-white hover:bg-indigo-50 text-indigo-700 border border-slate-200/80 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs md:text-sm text-slate-500 font-bold">
              <span className="font-bold uppercase text-xs bg-indigo-50 text-indigo-700 border border-slate-200/60 px-2 py-0.5 rounded">Direktor</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-950" />
              <span className="text-slate-950 font-bold capitalize">
                {activeTab === "dashboard"
                  ? "Boshqaruv paneli"
                  : activeTab === "students"
                  ? "O'quvchilar Boshqaruvi"
                  : activeTab === "teachers"
                  ? "O'qituvchilar Boshqaruvi"
                  : activeTab === "school_members"
                  ? "Maktab A'zolari & Xodimlar"
                  : activeTab === "students_rating"
                  ? "O'quvchilar Reytingi & Liderlar"
                  : activeTab === "schedule"
                  ? "Dars Jadvali & Imtihonlar"
                  : activeTab === "documents"
                  ? "Hujjatlar Ombori"
                  : activeTab === "focus_mode"
                  ? "Fokus Rejimi Nazorati"
                  : activeTab === "year_end"
                  ? "Yillik Yakun & O'quv Yili Sarhisobi"
                  : "Shaxsiy profil"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-slate-950 leading-tight uppercase">{directorName}</p>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">Toshloq IM tizimi</span>
            </div>
            <img
              src={directorAvatar}
              alt="Director Profile"
              className="w-9 h-9 rounded-full object-cover border border-slate-200/80"
            />
          </div>
        </header>

        {/* Inner Scrollable Panel Content */}
        <div className="flex-grow p-6 md:p-8 overflow-y-auto" id="inner-tab-view">
          <AnimatePresence mode="wait">
            {activeTab === "dashboard" && (
              <motion.div
                key="tab-dashboard"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                {/* Year Selection Section */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-2xl border border-slate-100 gap-4 shadow-md" id="year-filter-panel">
                  <div>
                    <h3 className="font-display font-bold text-sm text-slate-950 uppercase">
                      Maktab Ko'rsatkichlari & Statistikasi
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 font-bold">
                      Belgilangan o'quv yili bo'yicha real vaqtdagi integrallashgan ma'lumotlar.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900 uppercase">Yilni tanlang:</span>
                    <select
                      value={selectedYear}
                      onChange={(e) => setSelectedYear(Number(e.target.value))}
                      className="bg-white border border-slate-200/80 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-950 focus:outline-none"
                    >
                      <option value={2026}>2025-2026 o'quv yili</option>
                      <option value={2025}>2024-2025 o'quv yili</option>
                    </select>
                  </div>
                </div>

                {/* Key Stat Cards (Total Students, Attendance, Certificates) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6" id="dashboard-key-stats">
                  {/* Total Students Card */}
                  <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md flex items-center justify-between" id="stat-total-students">
                    <div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Jami O'quvchilar</span>
                      <h4 className="text-2xl font-display font-bold text-slate-950 mt-1 uppercase">{totalStudentsCount} nafar</h4>
                      <p className="text-[10px] text-indigo-700 font-bold mt-1 bg-indigo-50 border border-slate-200/60 px-2 py-0.5 rounded inline-block uppercase">Faol tizim a'zolari</p>
                    </div>
                    <div className="w-12 h-12 bg-indigo-100 text-slate-950 border border-slate-200/80 rounded-2xl flex items-center justify-center shadow-md">
                      <Users className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Attendance Card */}
                  <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md flex items-center justify-between" id="stat-attendance">
                    <div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Davomat Foizi</span>
                      <h4 className="text-2xl font-display font-bold text-slate-950 mt-1 uppercase">{avgAttendance}%</h4>
                      <p className="text-[10px] text-slate-950 font-bold mt-1 bg-[#4ade80] border border-slate-200/60 px-2 py-0.5 rounded inline-block uppercase">O'rtacha faollik</p>
                    </div>
                    <div className="w-12 h-12 bg-emerald-100 text-slate-950 border border-slate-200/80 rounded-2xl flex items-center justify-center shadow-md">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Certificates Card */}
                  <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md flex items-center justify-between" id="stat-certificates">
                    <div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Sertifikatlar soni</span>
                      <h4 className="text-2xl font-display font-bold text-slate-950 mt-1 uppercase">{totalCertificatesCount} ta</h4>
                      <p className="text-[10px] text-slate-950 font-bold mt-1 bg-[#f59e0b] border border-slate-200/60 px-2 py-0.5 rounded inline-block uppercase">Yutuqlar ko'rsatkichi</p>
                    </div>
                    <div className="w-12 h-12 bg-amber-100 text-slate-950 border border-slate-200/80 rounded-2xl flex items-center justify-center shadow-md">
                      <Award className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                {/* Grid for Ratings & Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="dashboard-ratings-grid">
                  {/* Left: Active classes bar chart & Certificates rating */}
                  <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md space-y-6" id="dashboard-class-rating">
                    <div className="border-b border-slate-200/80 pb-3">
                      <h4 className="font-display font-bold text-sm text-slate-950 uppercase">Eng faol sinflar reytingi</h4>
                      <p className="text-xs text-slate-500 font-bold">Davomat va o'zlashtirish ko'rsatkichlari uyg'unligida.</p>
                    </div>
                    <div className="space-y-4">
                      {activeClasses.slice(0, 5).map((item, idx) => (
                        <div key={item.grade} className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 space-y-2 shadow-md">
                          <div className="flex justify-between items-center text-xs">
                            <div className="flex items-center gap-2">
                              <span className={`w-6 h-6 flex items-center justify-center rounded text-xs font-bold shrink-0 border border-slate-200/80 shadow-md ${
                                idx === 0 ? "bg-amber-300 text-slate-950" :
                                idx === 1 ? "bg-slate-300 text-slate-950" :
                                idx === 2 ? "bg-orange-300 text-slate-950" :
                                "bg-slate-100 text-slate-500"
                              }`}>
                                {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `${idx + 1}`}
                              </span>
                              <span className="font-bold text-slate-950 uppercase">{item.grade} sinfi</span>
                              <span className="text-[10px] text-slate-500 font-bold">({item.count} o'quvchi)</span>
                            </div>
                            <span className="font-bold text-indigo-700 bg-indigo-50 border border-slate-200/60 px-2 py-0.5 rounded text-[10px] uppercase">{item.score}% faollik</span>
                          </div>
                          <div className="w-full bg-slate-200 h-3 rounded border border-slate-200/60 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${item.score}%` }}
                              transition={{ duration: 1, delay: idx * 0.1 }}
                              className={`h-full rounded bg-indigo-600 border-r border-slate-200/60`}
                            />
                          </div>
                          <div className="flex justify-between items-center text-[10px] text-slate-600 font-bold px-1">
                            <span>Davomat: <strong className="text-slate-950">{item.attendance}%</strong></span>
                            <span>O'zlashtirish: <strong className="text-slate-950">{item.points || 0} ball</strong></span>
                            <span>Sinf XP: <strong className="text-slate-950">{item.xp || 0} XP</strong></span>
                          </div>
                        </div>
                      ))}

                      {/* Formula explanation disclaimer */}
                      <div className="bg-indigo-50 border border-slate-200/80 rounded-xl p-3 text-[10px] text-slate-900 leading-normal space-y-1 shadow-md">
                        <span className="font-bold text-slate-950 uppercase block">📊 Reyting hisoblash tizimi:</span>
                        <p className="font-bold">Ballar <strong>Davomat foizi + O'quvchilar o'rtacha balli + Sinf XP</strong> tizimi uyg'unligida hisoblanadi.</p>
                        <span className="text-slate-700 font-bold block mt-1 italic">⚙️ Sinf XP tizimi (bu sohada hali qo'shimcha darsliklar beriladi).</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Graphic & Diagram representation & Best Students Leaderboard */}
                  <div className="flex flex-col gap-6" id="dashboard-graphics-container">
                    {/* Card 1: Grafik va diagrammalar with School-wide attendance metric */}
                    <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md flex flex-col justify-between" id="dashboard-graphics">
                      <div>
                        <div className="border-b border-slate-200/80 pb-3 flex justify-between items-center">
                          <div>
                            <h4 className="font-display font-bold text-sm text-slate-950 uppercase">Grafik va diagrammalar</h4>
                            <p className="text-xs text-slate-500 font-bold">Haftalik o'rtacha davomat tendensiyasi.</p>
                          </div>
                          {/* 100% scale indicator of how many percent of the whole school attended */}
                          <div className="text-right">
                            <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Butun Maktab Davomati</span>
                            <div className="flex items-center gap-1.5 justify-end mt-0.5">
                              <span className="text-base font-bold text-slate-950 bg-[#4ade80] border border-slate-200/60 px-2 py-0.5 rounded-lg">{avgAttendance}%</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Interactive Visual Graph representation using pure CSS/SVG */}
                        <div className="py-6 flex items-end justify-between h-40 px-2" id="simulated-bar-chart">
                          {[
                            { label: "Dush", val: Math.round(avgAttendance * 0.95) },
                            { label: "Sesh", val: Math.round(avgAttendance * 1.02) > 100 ? 100 : Math.round(avgAttendance * 1.02) },
                            { label: "Chor", val: Math.round(avgAttendance * 0.98) },
                            { label: "Pay", val: Math.round(avgAttendance * 1.01) > 100 ? 100 : Math.round(avgAttendance * 1.01) },
                            { label: "Jum", val: Math.round(avgAttendance * 1.04) > 100 ? 100 : Math.round(avgAttendance * 1.04) },
                            { label: "Shan", val: Math.round(avgAttendance * 0.84) }
                          ].map((d) => (
                            <div key={d.label} className="flex flex-col items-center gap-2 group w-1/7">
                              <div className="w-full bg-slate-50 border border-slate-200/80 rounded-lg h-24 flex items-end relative overflow-hidden shadow-md">
                                <motion.div
                                  initial={{ height: 0 }}
                                  animate={{ height: `${d.val}%` }}
                                  transition={{ duration: 0.8 }}
                                  className="w-full bg-[#a5b4fc] border-t border-slate-200/60 hover:opacity-90 transition-opacity"
                                />
                                <span className="absolute top-1 left-1/2 -translate-x-1/2 text-[9px] font-bold text-slate-950 opacity-0 group-hover:opacity-100 transition-opacity bg-white px-1 rounded border border-slate-200/60 shadow">
                                  {d.val}%
                                </span>
                              </div>
                              <span className="text-[10px] font-bold text-slate-950 uppercase">{d.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Display overall school attendance progress bar out of 100% */}
                      <div className="bg-slate-50 border border-slate-200/80 p-3 rounded-xl space-y-1.5 shadow-md">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-950 uppercase">Maktab-bo'yacha o'rtacha davomat ulushi</span>
                          <span className="font-bold text-indigo-905 bg-indigo-50 px-2 py-0.5 rounded border border-slate-200/60">{avgAttendance}/100%</span>
                        </div>
                        <div className="w-full bg-slate-200 h-3 rounded border border-slate-200/60 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${avgAttendance}%` }}
                            transition={{ duration: 1 }}
                            className="h-full bg-indigo-600 rounded"
                          />
                        </div>
                      </div>

                      <div className="pt-3 mt-3 border-t border-slate-200/80 text-center flex items-center justify-center gap-1.5 text-[10px] text-slate-600 font-bold">
                        <TrendingUp className="w-4 h-4 text-[#22c55e]" />
                        <span>Maktab bo'yicha jami {totalStudentsCount} o'quvchining joriy darslardagi umumiy davomat ko'rsatkichi.</span>
                      </div>
                    </div>

                    {/* Card 2: Eng yaxshi o'quvchilar reytingi (leaderboard based on XP) */}
                    <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md space-y-4" id="dashboard-student-leaderboard">
                      <div className="border-b border-slate-200/80 pb-3">
                        <h4 className="font-display font-bold text-sm text-slate-950 uppercase">🏆 Eng yaxshi o'quvchilar reytingi (XP)</h4>
                        <p className="text-xs text-slate-500 font-bold">Tizimda eng faol va yuqori ball (XP) to'plagan o'quvchilar.</p>
                      </div>

                      <div className="space-y-3">
                        {[...students]
                          .sort((a, b) => (b.activePoints || 0) - (a.activePoints || 0))
                          .slice(0, 5)
                          .map((s, idx) => (
                            <div key={s.id} className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200/80 hover:bg-slate-100 transition-all duration-200 shadow-md">
                              <div className="flex items-center gap-3.5 min-w-0">
                                {/* Rank Icon or Number */}
                                <span className={`w-6 h-6 flex items-center justify-center rounded text-xs font-bold shrink-0 border border-slate-200/80 shadow-md ${
                                  idx === 0 ? "bg-amber-300 text-slate-950" :
                                  idx === 1 ? "bg-slate-300 text-slate-950" :
                                  idx === 2 ? "bg-orange-300 text-slate-950" :
                                  "bg-slate-100 text-slate-500"
                                }`}>
                                  {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `${idx + 1}`}
                                </span>
                                {/* Student Profile picture */}
                                <img
                                  src={getStudentAvatar(s)}
                                  alt={s.name}
                                  className="w-10 h-10 rounded-full object-cover border border-slate-200/80 shrink-0 shadow-md"
                                />
                                <div className="min-w-0">
                                  <span className="font-bold text-xs text-slate-950 block truncate uppercase">{s.name}</span>
                                  <span className="text-[10px] text-slate-600 font-bold block">{s.grade} sinfi</span>
                                </div>
                              </div>
                              {/* XP badge */}
                              <div className="shrink-0 text-right">
                                <span className="font-bold text-indigo-700 bg-indigo-50 border border-slate-200/60 px-2.5 py-1 rounded text-xs block">
                                  {s.activePoints || 0} XP
                                </span>
                                <span className="text-[8px] text-slate-500 font-bold block mt-0.5">{s.certificates || 0} sertifikat</span>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>


              </motion.div>
            )}

            {activeTab === "students" && (
              <motion.div
                key="tab-students"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8"
              >
                {/* Left: Add Student Form */}
                <div className="lg:col-span-1 bg-white border border-slate-100 p-6 rounded-2xl shadow-md h-fit space-y-5" id="add-student-card">
                  <div>
                    <h3 className="font-display font-bold text-sm text-slate-950 uppercase">
                      {editingStudentId ? "O'quvchini tahrirlash" : "O'quvchi qo'shish"}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 font-bold">
                      Yangi o'quvchi ma'lumotlarini to'ldiring va tizim uchun login yarating.
                    </p>
                  </div>

                  <form onSubmit={handleAddOrUpdateStudent} className="space-y-4" id="director-add-student-form">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-900 uppercase tracking-wider block">Ism va familiya</label>
                      <input
                        type="text"
                        placeholder="Ism va familiyani kiriting"
                        value={stuName}
                        onChange={(e) => setStuName(e.target.value)}
                        className="w-full bg-white border border-slate-200/80 rounded-xl px-4 py-3 text-xs font-bold text-slate-950 placeholder-gray-400 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-bold text-slate-900 uppercase tracking-wider block">Login</label>
                        <button
                          type="button"
                          onClick={generateRandomCredentials}
                          className="text-[10px] text-indigo-700 hover:underline font-bold uppercase"
                        >
                          Avtomatik yaratish
                        </button>
                      </div>
                      <input
                        type="text"
                        placeholder="Login yarating"
                        value={stuLogin}
                        onChange={(e) => setStuLogin(e.target.value)}
                        className="w-full bg-white border border-slate-200/80 rounded-xl px-4 py-3 text-xs font-bold text-slate-950 placeholder-gray-400 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-900 uppercase tracking-wider block">Parol</label>
                      <input
                        type="text"
                        placeholder="Parol yarating"
                        value={stuPass}
                        onChange={(e) => setStuPass(e.target.value)}
                        className="w-full bg-white border border-slate-200/80 rounded-xl px-4 py-3 text-xs font-bold text-slate-950 placeholder-gray-400 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-900 uppercase tracking-wider block">Sinfni biriktirish</label>
                      <select
                        value={stuGrade}
                        onChange={(e) => setStuGrade(e.target.value)}
                        className="w-full bg-white border border-slate-200/80 rounded-xl px-4 py-3 text-xs font-bold text-slate-950 focus:outline-none"
                      >
                        {grades.map(g => (
                          <option key={g} value={g}>{g} sinfi</option>
                        ))}
                      </select>
                    </div>

                    <div className="pt-2 flex gap-2">
                      <button
                        type="submit"
                        className="flex-grow bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-slate-200/80 font-bold py-3 rounded-xl shadow-md active:scale-95 transition-all text-xs cursor-pointer text-center uppercase"
                        id="save-student-btn"
                      >
                        {editingStudentId ? "O'zgarishlarni saqlash" : "O'quvchini qo'shish"}
                      </button>
                      {editingStudentId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingStudentId(null);
                            setStuName("");
                            setStuLogin("");
                            setStuPass("");
                          }}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-850 font-bold border border-slate-200/80 px-4 py-3 rounded-xl text-xs transition-all cursor-pointer"
                        >
                          Bekor qilish
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* Right: Students Table with search and filter */}
                <div className="lg:col-span-2 bg-white border border-slate-100 p-6 rounded-2xl shadow-md flex flex-col h-full" id="students-table-card">
                  {/* Filter and Search header */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center border-b border-slate-200/80 pb-5 mb-5" id="students-table-header">
                    <div>
                      <h3 className="font-display font-bold text-sm text-slate-950 uppercase">
                        O'quvchilar Ro'yxati
                      </h3>
                      <p className="text-xs text-slate-500 font-bold mt-0.5">
                        Barcha ro'yxatdan o'tgan o'quvchilar va ularning kirish hisob ma'lumotlari.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                      {/* Search */}
                      <div className="relative flex-grow sm:flex-grow-0">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-950 pointer-events-none" />
                        <input
                          type="text"
                          placeholder="Ism yoki login..."
                          value={searchStudent}
                          onChange={(e) => setSearchStudent(e.target.value)}
                          className="pl-9 pr-3 py-2 bg-white border border-slate-200/80 rounded-xl text-xs font-bold text-slate-950 placeholder-gray-450 focus:outline-none w-full sm:w-44"
                        />
                      </div>

                      {/* Filter Grade */}
                      <select
                        value={filterGrade}
                        onChange={(e) => setFilterGrade(e.target.value)}
                        className="bg-white border border-slate-200/80 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-950 focus:outline-none"
                      >
                        <option value="All">Barcha sinflar</option>
                        {grades.map(g => (
                          <option key={g} value={g}>{g} sinf</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Table Element container */}
                  <div className="flex-grow overflow-x-auto" id="students-table-responsive-container">
                    <table className="w-full text-left border-collapse" id="students-data-table">
                      <thead>
                        <tr className="border-b border-slate-200/80 text-[11px] font-bold text-slate-900 uppercase tracking-wider">
                          <th className="py-3 px-2">Ism Familiya</th>
                          <th className="py-3 px-2">Sinf</th>
                          <th className="py-3 px-2">Login</th>
                          <th className="py-3 px-2 hidden sm:table-cell">Parol</th>
                          <th className="py-3 px-2 text-right">Amallar</th>
                        </tr>
                      </thead>
                      <tbody className="text-xs font-bold text-slate-850 divide-y divide-slate-100">
                        {filteredStudents.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="py-12 text-center text-slate-500 font-bold">
                              O'quvchilar topilmadi
                            </td>
                          </tr>
                        ) : (
                          filteredStudents.map((stu) => (
                            <tr key={stu.id} className="hover:bg-slate-50 transition-colors">
                              <td className="py-3.5 px-2 font-bold text-slate-950 uppercase">
                                {stu.name}
                              </td>
                              <td className="py-3.5 px-2">
                                <span className="bg-indigo-100 text-slate-950 font-bold border border-slate-200/60 px-2 py-0.5 rounded text-[10px]">
                                  {stu.grade}
                                </span>
                              </td>
                              <td className="py-3.5 px-2 font-mono text-[11px] text-slate-700">
                                {stu.login}
                              </td>
                              <td className="py-3.5 px-2 font-mono text-[11px] text-slate-500 hidden sm:table-cell">
                                {stu.pass}
                              </td>
                              <td className="py-3.5 px-2 text-right">
                                <div className="flex gap-2 justify-end">
                                  <button
                                    onClick={() => {
                                      if (stu.isFrozen) {
                                        setStudents(prev => prev.map(item => item.id === stu.id ? { ...item, isFrozen: false, freezeReason: undefined } : item));
                                        triggerToast(`${stu.name} muzlatishdan chiqarildi!`);
                                      } else {
                                        setFreezePromptStudentId(stu.id);
                                        setFreezeReasonText("");
                                      }
                                    }}
                                    className={`p-1.5 rounded border border-slate-200/80 shadow-md active:scale-95 transition-all transition-all cursor-pointer ${
                                      stu.isFrozen
                                        ? "text-emerald-800 bg-[#4ade80] hover:bg-[#22c55e]"
                                        : "text-rose-800 bg-rose-100 hover:bg-rose-200"
                                    }`}
                                    title={stu.isFrozen ? "Muzlatishdan chiqarish (Faollashtirish)" : "Muzlatish"}
                                  >
                                    {stu.isFrozen ? (
                                      <LockOpen className="w-4 h-4" />
                                    ) : (
                                      <Lock className="w-4 h-4" />
                                    )}
                                  </button>
                                  <button
                                    onClick={() => handleEditStudent(stu)}
                                    className="p-1.5 text-slate-950 hover:bg-slate-100 rounded border border-slate-200/80 shadow-md active:scale-95 transition-all transition-all cursor-pointer"
                                    title="Tahrirlash"
                                  >
                                    <Edit2 className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteStudent(stu.id)}
                                    className="p-1.5 text-rose-800 bg-rose-100 hover:bg-rose-200 rounded border border-slate-200/80 shadow-md active:scale-95 transition-all transition-all cursor-pointer"
                                    title="O'chirish"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "schedule" && (
              <motion.div
                key="tab-schedule"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8"
              >
                {/* Left Column for Class & Schedule edit */}
                <div className="lg:col-span-1 space-y-6">
                  {/* Add Class Card */}
                  <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md space-y-4" id="add-class-card">
                    <div>
                      <h3 className="font-display font-bold text-sm text-slate-950 uppercase">
                        Yangi sinf qo'shish
                      </h3>
                      <p className="text-xs text-slate-500 font-bold mt-0.5">
                        Tizimga yangi sinf/guruh nomini qo'shing.
                      </p>
                    </div>

                    <form onSubmit={handleAddGrade} className="space-y-3">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-900 uppercase tracking-wider block">Sinf nomi</label>
                        <input
                          type="text"
                          placeholder="Masalan: 10-C yoki 8-A"
                          value={newGradeName}
                          onChange={(e) => setNewGradeName(e.target.value)}
                          className="w-full bg-white border border-slate-200/80 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-950 focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-slate-200/80 font-bold py-2.5 rounded-xl text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md active:scale-95 uppercase"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Sinf qo'shish</span>
                      </button>
                    </form>
                  </div>

                  {/* Left Form: Edit Schedule for selected class */}
                  <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md space-y-6" id="edit-schedule-card">
                    <div>
                      <h3 className="font-display font-bold text-sm text-slate-950 uppercase">
                        Jadvalni tahrirlash / qo'shish
                      </h3>
                      <p className="text-xs text-slate-500 font-bold mt-0.5">
                        Sinflar kesimida haftalik dars jadvalini shakllantiring.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-900 uppercase tracking-wider block">Sinf</label>
                          <select
                            value={selectedScheduleGrade}
                            onChange={(e) => handleGradeChange(e.target.value)}
                            className="w-full bg-white border border-slate-200/80 rounded-xl px-3 py-2 text-xs font-bold text-slate-950 focus:outline-none"
                          >
                            {grades.map(g => (
                              <option key={g} value={g}>{g} sinf</option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-900 uppercase tracking-wider block">Kun</label>
                          <select
                            value={scheduleDay}
                            onChange={(e) => handleDayChange(e.target.value)}
                            className="w-full bg-white border border-slate-200/80 rounded-xl px-3 py-2 text-xs font-bold text-slate-950 focus:outline-none"
                          >
                            <option value="Dushanba">Dushanba</option>
                            <option value="Seshanba">Seshanba</option>
                            <option value="Chorshanba">Chorshanba</option>
                            <option value="Payshanba">Payshanba</option>
                            <option value="Juma">Juma</option>
                            <option value="Shanba">Shanba</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-3 pt-2">
                        <label className="text-[10px] font-bold text-slate-900 uppercase tracking-wider block">Darslar ro'yxati</label>
                        {newLessons.map((les, idx) => (
                          <div key={idx} className="flex gap-2 items-center">
                            <span className="text-xs font-bold text-slate-500 w-5 text-right">{idx + 1}.</span>
                            <input
                              type="text"
                              placeholder={`${idx + 1}-dars fan nomi`}
                              value={les}
                              onChange={(e) => {
                                const copy = [...newLessons];
                                copy[idx] = e.target.value;
                                setNewLessons(copy);
                              }}
                              className="flex-grow bg-white border border-slate-200/80 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-955 focus:outline-none"
                            />
                          </div>
                        ))}
                      </div>

                      <button
                        onClick={handleSaveSchedule}
                        className="w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-slate-200/80 font-bold py-3 rounded-xl shadow-md active:scale-95 text-xs cursor-pointer uppercase"
                        id="save-schedule-btn"
                      >
                        Jadvalni saqlash
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Area: Displays Schedules table + Exam reminders */}
                <div className="lg:col-span-2 space-y-8" id="schedule-display-area">
                  {/* Class Schedule Table View */}
                  <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md" id="schedules-view-card">
                    <div className="border-b border-slate-200/80 pb-4 mb-4 flex justify-between items-center">
                      <div>
                        <h4 className="font-display font-bold text-sm text-slate-950 uppercase">
                          {selectedScheduleGrade} sinf jadvali
                        </h4>
                        <p className="text-xs text-slate-500 font-bold">Kunlar kesimida tasdiqlangan fan darslari.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="schedules-grid">
                      {["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"].map((day) => {
                        const sItem = schedules.find(s => s.grade === selectedScheduleGrade && s.day === day);
                        return (
                          <div key={day} className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 shadow-md">
                            <h5 className="text-xs font-bold text-indigo-950 border-b border-slate-200/80 pb-1.5 mb-2 flex justify-between items-center uppercase">
                              <span>{day}</span>
                              {!sItem && <span className="text-[9px] bg-slate-200 border border-slate-200/60 text-slate-600 px-1 rounded uppercase">Bo'sh</span>}
                            </h5>
                            <ul className="space-y-1.5">
                              {sItem && sItem.lessons.length > 0 ? (
                                sItem.lessons.map((les, lidx) => (
                                  <li key={lidx} className="text-xs flex gap-2 text-slate-900 font-bold">
                                    <span className="font-bold text-slate-400">{lidx + 1}.</span>
                                    <span>{les}</span>
                                  </li>
                                ))
                              ) : (
                                <li className="text-[11px] text-slate-500 font-bold italic py-1">Hali kiritilmagan</li>
                              )}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Automatic Exam Reminders section */}
                  <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md" id="exams-reminder-card">
                    <div className="border-b border-slate-200/80 pb-4 mb-4">
                      <h4 className="font-display font-bold text-sm text-slate-950 uppercase">
                        Yaqinlashayotgan Imtihonlar & Avtomatik Eslatmalar
                      </h4>
                      <p className="text-xs text-slate-500 font-bold">O'quvchilar dars panellarida ko'rinadigan imtihon kunlari.</p>
                    </div>

                    <form onSubmit={handleAddExam} className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-6" id="add-exam-form">
                      <input
                        type="text"
                        placeholder="Fan nomi"
                        value={examSubject}
                        onChange={(e) => setExamSubject(e.target.value)}
                        className="bg-white border border-slate-200/80 rounded-xl px-3 py-2 text-xs font-bold text-slate-950 focus:outline-none"
                      />
                      <select
                        value={examGrade}
                        onChange={(e) => setExamGrade(e.target.value)}
                        className="bg-white border border-slate-200/80 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-955 focus:outline-none"
                      >
                        {grades.map(g => (
                          <option key={g} value={g}>{g} sinf</option>
                        ))}
                      </select>
                      <input
                        type="date"
                        value={examDate}
                        onChange={(e) => setExamDate(e.target.value)}
                        className="bg-white border border-slate-200/80 rounded-xl px-3 py-2 text-xs font-bold text-slate-955 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="bg-[#a5b4fc] hover:bg-[#818cf8] text-slate-950 border border-slate-200/80 font-bold rounded-xl text-xs py-2 transition-all cursor-pointer flex items-center justify-center gap-1 shadow-md active:scale-95 transition-all uppercase"
                        id="add-exam-btn"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Qo'shish</span>
                      </button>
                    </form>

                    <div className="space-y-3" id="exams-list">
                      {exams.length === 0 ? (
                        <p className="text-center py-6 text-xs text-slate-500 font-bold">Hozircha rejalashtirilgan imtihonlar yo'q</p>
                      ) : (
                        exams.map((ex) => (
                          <div key={ex.id} className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center justify-between gap-4 shadow-md">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-[#a5b4fc] border border-slate-200/60 flex items-center justify-center text-slate-950 shadow-md">
                                <CalendarDays className="w-4 h-4" />
                              </div>
                              <div>
                                <h6 className="text-xs font-bold text-slate-950 uppercase">{ex.subject} imtihoni</h6>
                                <p className="text-[10px] text-slate-500 mt-0.5 font-bold">Sinf: <span className="font-bold text-indigo-700">{ex.grade}</span> | Sana: {ex.date}</p>
                              </div>
                            </div>
                            <button
                              onClick={() => handleDeleteExam(ex.id)}
                              className="p-1.5 text-rose-800 bg-rose-100 hover:bg-rose-200 border border-slate-200/80 rounded shadow-md active:scale-95 transition-all transition-all cursor-pointer"
                              title="O'chirish"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "teachers" && (
              <motion.div
                key="tab-teachers"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8"
              >
                {/* Left Side: Add / Edit Teacher form */}
                <div className="lg:col-span-1 bg-white border border-slate-100 p-6 rounded-2xl shadow-md h-fit space-y-6">
                  <div>
                    <h3 className="font-display font-bold text-sm text-slate-950 uppercase">
                      {editingTeacherId ? "O'qituvchini tahrirlash" : "Yangi o'qituvchi qo'shish"}
                    </h3>
                    <p className="text-xs text-slate-500 font-bold mt-0.5">
                      Tizimga yangi o'qituvchi kiriting yoki mavjudlarini tahrirlang.
                    </p>
                  </div>

                  <form onSubmit={handleAddOrUpdateTeacher} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-900 uppercase tracking-wider block">O'qituvchi F.I.O.</label>
                      <input
                        type="text"
                        required
                        placeholder="Masalan: Mansurov Dilshodbek"
                        value={teacherName}
                        onChange={(e) => setTeacherName(e.target.value)}
                        className="w-full bg-white border border-slate-200/80 rounded-xl px-4 py-3 text-xs font-bold text-slate-950 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-900 uppercase tracking-wider block">Mutaxassislik fani</label>
                      <input
                        type="text"
                        required
                        placeholder="Masalan: Informatika va Dasturlash"
                        value={teacherSubject}
                        onChange={(e) => setTeacherSubject(e.target.value)}
                        className="w-full bg-white border border-slate-200/80 rounded-xl px-4 py-3 text-xs font-bold text-slate-955 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-900 uppercase tracking-wider block">Sinf rahbariyati</label>
                        <select
                          value={teacherGrade}
                          onChange={(e) => setTeacherGrade(e.target.value)}
                          className="w-full bg-white border border-slate-200/80 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-955 focus:outline-none"
                        >
                          <option value="Mavjud emas">Mavjud emas (Sinf rahbari emas)</option>
                          {grades.map(g => (
                            <option key={g} value={g}>{g} sinf rahbari</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-900 uppercase tracking-wider block">Tajribasi</label>
                        <select
                          value={teacherExperience}
                          onChange={(e) => setTeacherExperience(e.target.value)}
                          className="w-full bg-white border border-slate-200/80 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-955 focus:outline-none"
                        >
                          <option value="1 yil">1 yil</option>
                          <option value="2 yil">2 yil</option>
                          <option value="3-5 yil">3-5 yil</option>
                          <option value="5-10 yil">5-10 yil</option>
                          <option value="10-15 yil">10-15 yil</option>
                          <option value="15+ yil">15+ yil</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-900 uppercase tracking-wider block">Dars Beradigan Sinflari (Vazifa & Testlar uchun)</label>
                      <div className="grid grid-cols-4 gap-2 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 max-h-36 overflow-y-auto shadow-inner" id="teacher-classes-checkboxes">
                        {grades.map(g => {
                          const isChecked = teacherAssignedClasses.includes(g);
                          return (
                            <label key={g} className="flex items-center gap-1.5 text-xs font-bold text-slate-900 cursor-pointer select-none">
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setTeacherAssignedClasses(prev => [...prev, g]);
                                  } else {
                                    setTeacherAssignedClasses(prev => prev.filter(item => item !== g));
                                  }
                                }}
                                className="rounded border border-slate-200/80 text-indigo-600 focus:ring-0 w-3.5 h-3.5"
                              />
                              <span>{g}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-900 uppercase tracking-wider block">Telefon raqami</label>
                      <input
                        type="text"
                        required
                        placeholder="Masalan: +998 90 123 45 67"
                        value={teacherPhone}
                        onChange={(e) => setTeacherPhone(e.target.value)}
                        className="w-full bg-white border border-slate-200/80 rounded-xl px-4 py-3 text-xs font-bold text-slate-955 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-900 uppercase tracking-wider block">Elektron pochta (ixtiyoriy)</label>
                      <input
                        type="email"
                        placeholder="Masalan: dilshod@toshloqim.uz"
                        value={teacherEmail}
                        onChange={(e) => setTeacherEmail(e.target.value)}
                        className="w-full bg-white border border-slate-200/80 rounded-xl px-4 py-3 text-xs font-bold text-slate-955 focus:outline-none"
                      />
                    </div>

                    {/* Secret Credentials Generation block for teachers */}
                    <div className="bg-indigo-50 rounded-2xl p-4 border border-slate-200/80 space-y-3 shadow-md">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-bold text-slate-950 uppercase block">Maxfiy hisob ma'lumotlari</label>
                        <button
                          type="button"
                          onClick={handleAutoGenerateTeacherLogin}
                          className="text-[10px] font-bold text-indigo-700 hover:text-indigo-900 transition-all underline cursor-pointer uppercase"
                        >
                          Generatsiya qilish
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-slate-700 uppercase">Login</span>
                          <input
                            type="text"
                            placeholder="t_login123"
                            value={teacherLogin}
                            onChange={(e) => setTeacherLogin(e.target.value)}
                            className="w-full bg-white border border-slate-200/80 rounded-xl px-3 py-2 text-xs font-bold text-slate-950 focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-slate-700 uppercase">Maxfiy parol</span>
                          <input
                            type="text"
                            placeholder="t_pass123"
                            value={teacherPass}
                            onChange={(e) => setTeacherPass(e.target.value)}
                            className="w-full bg-white border border-slate-200/80 rounded-xl px-3 py-2 text-xs font-bold text-slate-950 focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      {editingTeacherId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingTeacherId(null);
                            setTeacherName("");
                            setTeacherSubject("");
                            setTeacherPhone("");
                            setTeacherEmail("");
                          }}
                          className="flex-1 bg-slate-150 hover:bg-slate-200 text-slate-950 border border-slate-200/80 font-bold py-3 rounded-xl text-xs transition-all cursor-pointer uppercase"
                        >
                          Bekor qilish
                        </button>
                      )}
                      <button
                        type="submit"
                        className="flex-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-slate-200/80 font-bold py-3 rounded-xl text-xs shadow-md active:scale-95 transition-all cursor-pointer uppercase"
                      >
                        {editingTeacherId ? "Yangilash" : "Qo'shish"}
                      </button>
                    </div>
                  </form>
                </div>

                {/* Right Side: Teachers List with search */}
                <div className="lg:col-span-2 bg-white border border-slate-100 p-6 rounded-2xl shadow-md flex flex-col h-full">
                  <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center border-b border-slate-200/80 pb-4 mb-5">
                    <div>
                      <h3 className="font-display font-bold text-sm text-slate-955 uppercase">
                        Maktab O'qituvchilari
                      </h3>
                      <p className="text-xs text-slate-500 font-bold mt-0.5">Tizimda faoliyat ko'rsatayotgan barcha pedagogik xodimlar.</p>
                    </div>

                    <div className="relative w-full sm:w-64">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-950 pointer-events-none" />
                      <input
                        type="text"
                        placeholder="O'qituvchilarni qidirish..."
                        value={searchTeacher}
                        onChange={(e) => setSearchTeacher(e.target.value)}
                        className="pl-9 pr-3 py-2.5 bg-white border border-slate-200/80 rounded-xl text-xs font-bold text-slate-950 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex-grow overflow-x-auto max-h-[580px] overflow-y-auto pr-1" id="teachers-table-responsive-container">
                    <table className="w-full text-left border-collapse" id="teachers-data-table">
                      <thead>
                        <tr className="border-b border-slate-200/80 text-[11px] font-bold text-slate-900 uppercase tracking-wider">
                          <th className="py-3 px-2">O'qituvchi / Fan</th>
                          <th className="py-3 px-2">Sinf Rahbari</th>
                          <th className="py-3 px-2 hidden md:table-cell">Aloqa</th>
                          <th className="py-3 px-2">Hisob Ma'lumotlari</th>
                          <th className="py-3 px-2 text-right">Amallar</th>
                        </tr>
                      </thead>
                      <tbody className="text-xs font-bold text-slate-850 divide-y divide-slate-100">
                        {teachers.filter(t => 
                          t.name.toLowerCase().includes(searchTeacher.toLowerCase()) || 
                          t.subject.toLowerCase().includes(searchTeacher.toLowerCase())
                        ).length === 0 ? (
                          <tr>
                            <td colSpan={5} className="py-12 text-center text-slate-500 font-bold">
                              O'qituvchilar topilmadi
                            </td>
                          </tr>
                        ) : (
                          teachers
                             .filter(t => 
                               t.name.toLowerCase().includes(searchTeacher.toLowerCase()) || 
                               t.subject.toLowerCase().includes(searchTeacher.toLowerCase())
                             )
                            .map((t) => (
                              <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                                <td className="py-3.5 px-2">
                                  <div className="flex items-center gap-3">
                                    <img src={t.avatar} alt={t.name} className="w-9 h-9 rounded-full object-cover border border-slate-200/80 shadow-md" />
                                    <div>
                                      <span className="font-bold text-slate-950 block leading-tight uppercase">{t.name}</span>
                                      <span className="text-[10px] text-slate-650 font-bold block mt-0.5">{t.subject} • Tajriba: {t.experience}</span>
                                      {t.assignedClasses && t.assignedClasses.length > 0 ? (
                                        <div className="flex flex-wrap gap-1 mt-1">
                                          {t.assignedClasses.map(c => (
                                            <span key={c} className="bg-[#a5b4fc] text-slate-950 border border-slate-200/60 font-bold px-1.5 py-0.5 rounded text-[8px] uppercase tracking-wide shadow-md">{c} SINF</span>
                                          ))}
                                        </div>
                                      ) : (
                                        <span className="text-[9px] text-rose-600 font-bold block mt-0.5 uppercase">Sinflari belgilanmagan</span>
                                      )}
                                    </div>
                                  </div>
                                </td>
                                <td className="py-3.5 px-2">
                                  <span className={`inline-block text-[10px] font-bold border border-slate-200/60 px-2 py-0.5 rounded ${
                                    t.grade === "Mavjud emas"
                                      ? "bg-slate-100 text-slate-500"
                                      : "bg-indigo-100 text-indigo-950"
                                  }`}>
                                    {t.grade === "Mavjud emas" ? "Sinf rahbari emas" : `${t.grade} sinf`}
                                  </span>
                                </td>
                                <td className="py-3.5 px-2 hidden md:table-cell">
                                  <div className="space-y-0.5 text-slate-700">
                                    <span className="block font-bold">{t.phone}</span>
                                    <span className="block text-[10px] text-slate-500 font-bold">{t.email}</span>
                                  </div>
                                </td>
                                <td className="py-3.5 px-2">
                                  <div className="inline-flex flex-col gap-0.5 bg-slate-50 p-1.5 rounded-lg border border-slate-200/80 text-[10px] font-mono shadow-md">
                                    <div className="flex gap-1.5">
                                      <span className="text-slate-500 font-bold">Login:</span>
                                      <span className="font-bold text-slate-950">{t.login || "yo'q"}</span>
                                    </div>
                                    <div className="flex gap-1.5">
                                      <span className="text-slate-500 font-bold">Parol:</span>
                                      <span className="font-bold text-indigo-700">{t.pass || "yo'q"}</span>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-3.5 px-2 text-right">
                                  <div className="flex gap-2 justify-end">
                                    <button
                                      onClick={() => handleEditTeacher(t)}
                                      className="p-1.5 text-slate-950 hover:bg-slate-100 rounded border border-slate-200/80 shadow-md active:scale-95 transition-all transition-all cursor-pointer"
                                      title="Tahrirlash"
                                    >
                                      <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteTeacher(t.id)}
                                      className="p-1.5 text-rose-800 bg-rose-100 hover:bg-rose-200 rounded border border-slate-200/80 shadow-md active:scale-95 transition-all transition-all cursor-pointer"
                                      title="O'chirish"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "focus_mode" && (
              <motion.div
                key="tab-focus-mode"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Header */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4" id="focus-header">
                  <div>
                    <h3 className="font-display font-extrabold text-base text-slate-900 flex items-center gap-2">
                      <ShieldAlert className="w-5 h-5 text-indigo-650 animate-bounce" />
                      <span>Fokus Rejimi Nazorat Paneli</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Dars soatlari davomida o'quvchilarni platformadan chiqib ketishini taqiqlash, monitoring qilish va hisoblarini muzlatish.
                    </p>
                  </div>
                  <div className={`px-4 py-2 rounded-xl text-xs font-bold border inline-flex items-center gap-2 ${
                    focusMode.isEnabled 
                      ? "bg-emerald-50 border-emerald-200 text-emerald-700" 
                      : "bg-slate-50 border-slate-200 text-slate-600"
                  }`} id="focus-system-status">
                    <span className={`w-2.5 h-2.5 rounded-full ${focusMode.isEnabled ? "bg-emerald-500 animate-pulse" : "bg-slate-400"}`} />
                    <span>Tizim: {focusMode.isEnabled ? "YONIQ" : "O'CHIK"}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="focus-grid-layout">
                  {/* Left Column: Settings & Quick Freeze */}
                  <div className="lg:col-span-1 space-y-6">
                    {/* Settings Panel */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4" id="focus-settings-box">
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider pb-2 border-b border-slate-100">
                        Sozlamalar
                      </h4>

                      {/* Main Switch */}
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
                        <div>
                          <span className="text-xs font-bold text-slate-800 block">Fokus rejimini yoqish</span>
                          <span className="text-[10px] text-slate-400 block mt-0.5">Avtomatik dars soatlari nazorati</span>
                        </div>
                        <button
                          onClick={() => setFocusMode(prev => ({ ...prev, isEnabled: !prev.isEnabled }))}
                          className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none cursor-pointer ${
                            focusMode.isEnabled ? "bg-indigo-600" : "bg-slate-200"
                          }`}
                        >
                          <span className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform shadow-md ${
                            focusMode.isEnabled ? "right-0.5 translate-x-0" : "left-0.5"
                          }`} />
                        </button>
                      </div>

                      {/* Time Range */}
                      <div className="space-y-3">
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Nisbiy dars oralig'i (Aniq vaqt)</label>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <span className="text-[10px] text-slate-400 block mb-1">Boshlanishi:</span>
                            <input
                              type="time"
                              value={focusMode.startTime}
                              onChange={(e) => setFocusMode(prev => ({ ...prev, startTime: e.target.value }))}
                              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 w-full focus:ring-2 focus:ring-indigo-500"
                            />
                          </div>
                          <div>
                            <span className="text-[10px] text-slate-400 block mb-1">Tugashi:</span>
                            <input
                              type="time"
                              value={focusMode.endTime}
                              onChange={(e) => setFocusMode(prev => ({ ...prev, endTime: e.target.value }))}
                              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 w-full focus:ring-2 focus:ring-indigo-500"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Simulation Override Toggle */}
                      <div className="flex items-start gap-3 p-3 bg-amber-500/10 rounded-xl border border-amber-500/20">
                        <input
                          type="checkbox"
                          id="strict-simulation"
                          checked={focusMode.forceStrictSimulation}
                          onChange={(e) => setFocusMode(prev => ({ ...prev, forceStrictSimulation: e.target.checked }))}
                          className="mt-1 h-3.5 w-3.5 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded cursor-pointer"
                        />
                        <label htmlFor="strict-simulation" className="cursor-pointer">
                          <span className="text-xs font-bold text-amber-900 block">Majburiy doimiy nazorat</span>
                          <span className="text-[9px] text-amber-700 block mt-0.5">Soatdan qat'iy nazar platformadan chiqishni jazolash (Simulyatsiya rejimida tekshirish uchun juda mos).</span>
                        </label>
                      </div>
                    </div>

                    {/* Manual Override (Freeze/Unfreeze Quick Actions) */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3" id="focus-manual-override">
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider pb-2 border-b border-slate-100">
                        O'quvchini Muzlatish (Manual)
                      </h4>
                      <p className="text-[10px] text-slate-400 leading-relaxed">
                        Agar o'quvchi maktab tartibini buzsa, uning akkauntini qo'lda muzlatib qo'yishingiz mumkin.
                      </p>
                      
                      <div className="space-y-2 pt-1">
                        {students.map(s => {
                          const isCurrentlyFrozen = s.isFrozen;
                          return (
                            <div key={s.id} className="flex justify-between items-center p-2 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                              <div>
                                <span className="font-bold text-slate-800 block">{s.name}</span>
                                <span className="text-[10px] text-slate-400 block">{s.grade} sinf</span>
                              </div>
                              <button
                                onClick={() => {
                                  if (isCurrentlyFrozen) {
                                    setStudents(prev => prev.map(item => item.id === s.id ? { ...item, isFrozen: false, freezeReason: undefined } : item));
                                    triggerToast(`${s.name} muzlatishdan chiqarildi!`);
                                  } else {
                                    setFreezePromptStudentId(s.id);
                                    setFreezeReasonText("");
                                  }
                                }}
                                className={`px-2.5 py-1.5 rounded-lg text-[10px] font-extrabold cursor-pointer transition-colors uppercase ${
                                  isCurrentlyFrozen 
                                    ? "bg-emerald-100 hover:bg-emerald-200 text-emerald-800" 
                                    : "bg-rose-100 hover:bg-rose-200 text-rose-800"
                                }`}
                              >
                                {isCurrentlyFrozen ? "Ochish" : "Muzlatish"}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Active Frozen Accounts & Violations List */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Frozen Students Quick Alert Box */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3" id="frozen-list-container">
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider pb-2 border-b border-slate-100 flex justify-between items-center">
                        <span>Hozirda muzlatilgan o'quvchilar</span>
                        <span className="bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full text-[10px] font-bold">
                          {students.filter(s => s.isFrozen).length} ta o'quvchi
                        </span>
                      </h4>

                      {students.filter(s => s.isFrozen).length === 0 ? (
                        <div className="py-8 text-center text-xs font-semibold text-slate-400 italic">
                          Hozirda muzlatilgan akkauntlar mavjud emas. Barcha o'quvchilar faol!
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {students.filter(s => s.isFrozen).map(s => (
                            <div key={s.id} className="p-3 bg-rose-50/70 border border-rose-150 rounded-xl flex gap-3 items-start">
                              <div className="p-2 bg-rose-100 text-rose-600 rounded-lg shrink-0">
                                <Lock className="w-4 h-4" />
                              </div>
                              <div className="space-y-1.5 flex-grow min-w-0">
                                <div className="flex justify-between items-center">
                                  <h5 className="text-xs font-bold text-slate-850 truncate">{s.name}</h5>
                                  <span className="text-[9px] bg-rose-100 text-rose-700 font-extrabold px-1.5 py-0.5 rounded-md shrink-0">{s.grade}</span>
                                </div>
                                <p className="text-[10px] text-slate-500 truncate font-semibold">Sabab: {s.freezeReason || "Qoidabuzarlik"}</p>
                                <button
                                  onClick={() => {
                                    setStudents(prev => prev.map(item => item.id === s.id ? { ...item, isFrozen: false, freezeReason: undefined } : item));
                                    triggerToast(`${s.name} muzlatishdan chiqarildi!`);
                                  }}
                                  className="w-full text-center py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-extrabold transition-colors uppercase cursor-pointer animate-pulse"
                                >
                                  Muzlatishdan chiqarish
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Violations log table */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3" id="focus-logs-table">
                      <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                          Qoidabuzarliklar jurnali (Focus Logs)
                        </h4>
                        <button
                          onClick={() => {
                            setFocusViolations([]);
                            triggerToast("Qoidabuzarliklar jurnali tozalandi!");
                          }}
                          className="text-[10px] font-extrabold text-rose-600 hover:text-rose-700 cursor-pointer"
                        >
                          Loglarni tozalash
                        </button>
                      </div>

                      <div className="overflow-x-auto max-h-[350px] overflow-y-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-slate-100 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                              <th className="py-2.5 px-2">O'quvchi / Sinf</th>
                              <th className="py-2.5 px-2">Vaqt</th>
                              <th className="py-2.5 px-2">Qurilma</th>
                              <th className="py-2.5 px-2">Tafsilotlar</th>
                              <th className="py-2.5 px-2 text-right">Harakat</th>
                            </tr>
                          </thead>
                          <tbody className="text-[11px] font-medium text-slate-700 divide-y divide-slate-100">
                            {focusViolations.length === 0 ? (
                              <tr>
                                <td colSpan={5} className="py-8 text-center text-slate-400 font-bold italic">
                                  Hech qanday qoidabuzarlik qayd etilmagan.
                                </td>
                              </tr>
                            ) : (
                              focusViolations.map((v) => {
                                const isFrozenNow = students.find(s => s.id === v.studentId)?.isFrozen;
                                return (
                                  <tr key={v.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="py-3 px-2">
                                      <span className="font-bold text-slate-900 block">{v.studentName}</span>
                                      <span className="text-[9px] text-slate-400 font-bold block">{v.grade} sinf</span>
                                    </td>
                                    <td className="py-3 px-2 text-slate-500 font-mono text-[10px]">{v.timestamp}</td>
                                    <td className="py-3 px-2 font-semibold">
                                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold ${
                                        v.deviceType === "Telefon" 
                                          ? "bg-amber-100 text-amber-800" 
                                          : "bg-blue-100 text-blue-800"
                                      }`}>
                                        {v.deviceType}
                                      </span>
                                    </td>
                                    <td className="py-3 px-2 font-semibold text-rose-600">
                                      {v.details}
                                    </td>
                                    <td className="py-3 px-2 text-right">
                                      {isFrozenNow ? (
                                        <button
                                          onClick={() => {
                                            setStudents(prev => prev.map(item => item.id === v.studentId ? { ...item, isFrozen: false, freezeReason: undefined } : item));
                                            triggerToast(`${v.studentName} hisobi faollashtirildi!`);
                                          }}
                                          className="px-2 py-1 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 rounded text-[9px] font-extrabold transition-colors uppercase cursor-pointer"
                                        >
                                          Ochish
                                        </button>
                                      ) : (
                                        <span className="text-emerald-500 font-bold text-[10px] uppercase">Faol</span>
                                      )}
                                    </td>
                                  </tr>
                                );
                              })
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "documents" && (
              <motion.div
                key="tab-documents"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* Minimalist Executive Header Banner */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">
                      <FileText className="w-4 h-4 text-slate-700" />
                      <span>Hujjatlar va Rejalar Boshqaruvi</span>
                    </div>
                    <h2 className="text-xl font-black text-slate-900 font-display">
                      Maktab Hujjatlar Ombori & Yillik Ish Rejalari
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Excel (.xlsx), Word (.docx) va PDF formatdagi o'quv rejalari hamda rasmiy hujjatlarni yuklash va xodimlarga yuborish.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-center">
                      <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Jami Hujjatlar</span>
                      <span className="text-base font-extrabold text-slate-900">{documents.length} ta</span>
                    </div>
                    <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-xl px-3.5 py-2 text-center">
                      <span className="text-[10px] text-emerald-700 font-bold block uppercase tracking-wider">Excel (.xlsx)</span>
                      <span className="text-base font-extrabold text-emerald-900">{documents.filter(d => d.type === "excel").length} ta</span>
                    </div>
                    <div className="bg-indigo-50/60 border border-indigo-200/80 rounded-xl px-3.5 py-2 text-center">
                      <span className="text-[10px] text-indigo-700 font-bold block uppercase tracking-wider">Word (.docx)</span>
                      <span className="text-base font-extrabold text-indigo-900">{documents.filter(d => d.type === "word").length} ta</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* LEFT COLUMN: Send / Upload Document to Teachers/Staff */}
                  <div className="lg:col-span-1 space-y-6">
                    {/* Send Excel or Word Document Card */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold">
                            <SendHorizontal className="w-4 h-4" />
                          </div>
                          <div>
                            <h3 className="font-bold text-sm text-slate-900">Hujjat Yuborish</h3>
                            <p className="text-[11px] text-slate-500">Excel / Word fayllarni biriktirish</p>
                          </div>
                        </div>
                        <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono font-bold uppercase">
                          {docSendFormat.toUpperCase()}
                        </span>
                      </div>

                      <div className="space-y-3.5">
                        {/* Format Selection (Excel / Word / PDF) */}
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-1.5">Fayl Formati:</label>
                          <div className="grid grid-cols-3 gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setDocSendFormat("excel");
                                if (!workPlanFileName.endsWith(".xlsx")) {
                                  setWorkPlanFileName(workPlanFileName.replace(/\.[^/.]+$/, "") + ".xlsx");
                                }
                              }}
                              className={`py-2 px-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                                docSendFormat === "excel"
                                  ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                              }`}
                            >
                              <FileSpreadsheet className="w-3.5 h-3.5" />
                              <span>Excel</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setDocSendFormat("word");
                                if (!workPlanFileName.endsWith(".docx")) {
                                  setWorkPlanFileName(workPlanFileName.replace(/\.[^/.]+$/, "") + ".docx");
                                }
                              }}
                              className={`py-2 px-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                                docSendFormat === "word"
                                  ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                              }`}
                            >
                              <FileText className="w-3.5 h-3.5" />
                              <span>Word</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setDocSendFormat("pdf");
                                if (!workPlanFileName.endsWith(".pdf")) {
                                  setWorkPlanFileName(workPlanFileName.replace(/\.[^/.]+$/, "") + ".pdf");
                                }
                              }}
                              className={`py-2 px-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                                docSendFormat === "pdf"
                                  ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                              }`}
                            >
                              <File className="w-3.5 h-3.5" />
                              <span>PDF</span>
                            </button>
                          </div>
                        </div>

                        {/* Recipient */}
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-1">Qabul Qiluvchi:</label>
                          <select
                            value={selectedTeacherForPlan}
                            onChange={(e) => setSelectedTeacherForPlan(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 cursor-pointer"
                          >
                            <option value="all">📢 Barcha O'qituvchilar va Xodimlarga</option>
                            {teachers.map(t => (
                              <option key={t.id} value={t.id}>👤 {t.name} ({t.subject})</option>
                            ))}
                          </select>
                        </div>

                        {/* File Name */}
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-1">Hujjat Sarlavhasi / Fayl Nomi:</label>
                          <input
                            type="text"
                            value={workPlanFileName}
                            onChange={(e) => setWorkPlanFileName(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                            placeholder={docSendFormat === "excel" ? "Yillik_Ish_Tartibi_2026.xlsx" : docSendFormat === "word" ? "Oquv_Rejasi_2026.docx" : "Maktab_Nizomi.pdf"}
                          />
                        </div>

                        {/* Notes */}
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-1">Izoh / Ko'rsatma (Ixtiyoriy):</label>
                          <textarea
                            rows={2}
                            value={workPlanNote}
                            onChange={(e) => setWorkPlanNote(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                            placeholder="Hurmatli o'qituvchi, ushbu reja va hujjat asosida ishlashingiz so'raladi..."
                          />
                        </div>

                        {/* File Upload / Attachment trigger */}
                        <div className="pt-1 space-y-2">
                          <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileUpload}
                            className="hidden"
                            accept=".pdf,.doc,.docx,.xls,.xlsx"
                          />
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="w-full border border-dashed border-slate-300 hover:border-slate-400 bg-slate-50 hover:bg-slate-100 py-2 px-3 rounded-xl text-xs font-bold text-slate-700 flex items-center justify-center gap-2 cursor-pointer transition-colors"
                          >
                            <UploadCloud className="w-4 h-4 text-slate-500" />
                            <span>Kompuyuterdan Fayl Biriktirish</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              const recipientName = selectedTeacherForPlan === "all" ? "Barcha O'qituvchilar" : teachers.find(t => t.id === selectedTeacherForPlan)?.name || "O'qituvchi";
                              let cleanName = workPlanFileName.trim() || `Hujjat_${Date.now()}`;
                              const ext = docSendFormat === "excel" ? ".xlsx" : docSendFormat === "word" ? ".docx" : ".pdf";
                              if (!cleanName.endsWith(ext)) {
                                cleanName += ext;
                              }

                              const newDoc: SchoolDocument = {
                                id: "doc_sent_" + Date.now(),
                                name: cleanName,
                                type: docSendFormat,
                                size: docSendFormat === "excel" ? "1.85 MB" : docSendFormat === "word" ? "820 KB" : "2.40 MB",
                                uploadedAt: new Date().toLocaleDateString()
                              };
                              setDocuments(prev => [newDoc, ...prev]);

                              // Save to localStorage for Teachers panel
                              try {
                                const existingPlans = JSON.parse(localStorage.getItem("toshloq_teacher_workplans") || "[]");
                                const planEntry = {
                                  id: "plan_" + Date.now(),
                                  teacherId: selectedTeacherForPlan,
                                  teacherName: recipientName,
                                  fileName: newDoc.name,
                                  note: workPlanNote.trim() || "Direktorat tomonidan yuborilgan rasmiy hujjat.",
                                  sentAt: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                                  sender: directorName + " (Direktor)"
                                };
                                localStorage.setItem("toshloq_teacher_workplans", JSON.stringify([planEntry, ...existingPlans]));
                              } catch (e) {
                                console.error(e);
                              }

                              triggerToast(`Hujjat (${newDoc.name}) ${recipientName} uchun muvaffaqiyatli yuborildi!`, "success");
                              setWorkPlanNote("");
                            }}
                            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-2.5 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                          >
                            <SendHorizontal className="w-4 h-4" />
                            <span>Hujjatni Yuborish</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Quick Report Downloads Card */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
                      <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider">Tayyor Statistika & Hisobotlar</h4>
                      <div className="space-y-2">
                        <button
                          onClick={() => triggerDownload("Davomat_va_BSB_Hisoboti", "excel")}
                          className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 p-2.5 rounded-xl flex items-center justify-between text-xs font-bold text-slate-800 cursor-pointer transition-colors"
                        >
                          <span className="flex items-center gap-2">
                            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                            <span>Davomat & BSB Reyting (Excel)</span>
                          </span>
                          <Download className="w-3.5 h-3.5 text-slate-400" />
                        </button>

                        <button
                          onClick={() => triggerDownload("Oquvchilar_Roystati_ToshloqIM", "pdf")}
                          className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 p-2.5 rounded-xl flex items-center justify-between text-xs font-bold text-slate-800 cursor-pointer transition-colors"
                        >
                          <span className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-rose-600" />
                            <span>O'quvchilar Master Ro'yxati (PDF)</span>
                          </span>
                          <Download className="w-3.5 h-3.5 text-slate-400" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT COLUMN: Repository Files List */}
                  <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center border-b border-slate-100 pb-4">
                        <div>
                          <h3 className="font-bold text-base text-slate-900">Barcha Yuklangan va Yuborilgan Hujjatlar</h3>
                          <p className="text-xs text-slate-500 mt-0.5">Tizimdagi fayllar va o'quv rejalari ro'yxati</p>
                        </div>

                        <div className="relative w-full sm:w-64">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                          <input
                            type="text"
                            placeholder="Nomi bo'yicha qidirish..."
                            value={searchDoc}
                            onChange={(e) => setSearchDoc(e.target.value)}
                            className="pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 w-full"
                          />
                        </div>
                      </div>

                      <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto">
                        {documents.filter(d => d.name.toLowerCase().includes(searchDoc.toLowerCase())).length === 0 ? (
                          <div className="text-center py-16 text-slate-400 text-xs font-medium">
                            Siz qidirgan nom bo'yicha hech qanday hujjat topilmadi.
                          </div>
                        ) : (
                          documents
                            .filter(d => d.name.toLowerCase().includes(searchDoc.toLowerCase()))
                            .map((doc) => (
                              <div key={doc.id} className="py-3 flex items-center justify-between gap-3 hover:bg-slate-50/80 px-2 rounded-xl transition-colors">
                                <div className="flex items-center gap-3 min-w-0">
                                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                                    doc.type === "excel" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                                    doc.type === "word" ? "bg-indigo-50 text-indigo-700 border-indigo-200" :
                                    "bg-slate-100 text-slate-700 border-slate-200"
                                  }`}>
                                    {doc.type === "excel" ? <FileSpreadsheet className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                                  </div>
                                  <div className="min-w-0">
                                    <h5 className="text-xs font-bold text-slate-900 truncate max-w-[280px] md:max-w-[400px]">{doc.name}</h5>
                                    <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                                      <span className="font-mono uppercase bg-slate-100 px-1.5 py-0.2 rounded text-slate-600 font-bold">{doc.type}</span>
                                      <span>Hajmi: {doc.size}</span>
                                      <span>•</span>
                                      <span>Sana: {doc.uploadedAt}</span>
                                    </div>
                                  </div>
                                </div>

                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button
                                    onClick={() => triggerDownload(doc.name.split(".")[0], doc.type)}
                                    className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                                    title="Yuklab olish"
                                  >
                                    <Download className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteDoc(doc.id)}
                                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                                    title="O'chirish"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            ))
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "profile" && (
              <motion.div
                key="tab-profile"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8"
              >
                {/* Profile card left representation */}
                <div className="lg:col-span-1 bg-white border border-slate-100 p-6 rounded-2xl shadow-sm flex flex-col items-center text-center h-fit" id="profile-card">
                  <div className="relative group">
                    <img
                      src={directorAvatar}
                      alt="Director Big Avatar"
                      className="w-24 h-24 rounded-full object-cover border-4 border-indigo-100"
                    />
                    <button
                      onClick={() => {
                        const urls = [
                          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
                          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
                          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
                        ];
                        const next = urls[Math.floor(Math.random() * urls.length)];
                        setDirectorAvatar(next);
                        triggerToast("Profil rasmi muvaffaqiyatli o'zgartirildi!");
                      }}
                      className="absolute bottom-0 right-0 bg-indigo-600 text-white p-1.5 rounded-full hover:bg-indigo-700 transition-colors shadow-md cursor-pointer"
                      title="Rasm almashtirish"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h3 className="font-display font-extrabold text-lg text-slate-800 mt-4">{directorName}</h3>
                  <span className="text-xs text-indigo-600 font-bold bg-indigo-50 px-2.5 py-1 rounded-full mt-1 inline-block">
                    Maktab Direktori
                  </span>

                  <div className="w-full border-t border-slate-100 mt-6 pt-5 space-y-3.5 text-xs text-left" id="profile-brief">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Muassasa nomi:</span>
                      <span className="font-bold text-slate-700">Toshloq IM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Tizim holati:</span>
                      <span className="font-bold text-emerald-500">Faol va himoyalangan</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Yuritilayotgan sinflar:</span>
                      <span className="font-bold text-slate-700">9-sinf, 10-sinf, 11-sinf</span>
                    </div>
                  </div>
                </div>

                {/* Director Settings form right representation */}
                <div className="lg:col-span-2 bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-6" id="director-edit-info-card">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-slate-800">Shaxsiy ma'lumotlar & Tizim sozlamalari</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Tizimga kirish logini va parolini shu yerda tahrirlashingiz mumkin.</p>
                  </div>

                  <div className="space-y-4" id="director-edit-info-form">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase block">Direktor ismi</label>
                        <input
                          type="text"
                          value={directorName}
                          onChange={(e) => setDirectorName(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 font-bold"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase block">Login</label>
                        <input
                          type="text"
                          value={directorLogin}
                          onChange={(e) => setDirectorLogin(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 font-bold"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase block">Parol</label>
                      <div className="relative">
                        <input
                          type={showDirPass ? "text" : "password"}
                          value={directorPass}
                          onChange={(e) => setDirectorPass(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 font-bold pr-12"
                        />
                        <button
                          type="button"
                          onClick={() => setShowDirPass(!showDirPass)}
                          className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                        >
                          {showDirPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 space-y-4">
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Tizim xavfsizlik sozlamalari</h4>
                      <div className="space-y-3 text-xs" id="security-checkboxes">
                        <label className="flex items-center gap-2.5 text-slate-600">
                          <input type="checkbox" defaultChecked className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                          <span>Har bir o'quvchi faqat o'z logini orqali kirishi majburiy</span>
                        </label>
                        <label className="flex items-center gap-2.5 text-slate-600">
                          <input type="checkbox" defaultChecked className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                          <span>Xavfsizlik protokollarini avtomatik yangilab borish</span>
                        </label>
                        <label className="flex items-center gap-2.5 text-slate-600">
                          <input type="checkbox" defaultChecked className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                          <span>Muntazam ravishda hisobot va jurnallarni zaxiralash</span>
                        </label>
                      </div>
                    </div>

                    <button
                      onClick={() => triggerToast("Sozlamalar saqlandi!")}
                      className="mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl text-xs transition-all shadow-lg shadow-indigo-500/10 cursor-pointer"
                      id="save-profile-settings-btn"
                    >
                      Ma'lumotlarni saqlash
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "students_rating" && (
              <motion.div
                key="tab-students-rating"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
                id="director-students-rating-view"
              >
                {/* Header Title & Intro */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-6 rounded-2xl shadow-xs border border-slate-100 gap-4" id="rating-header">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-slate-800 flex items-center gap-2">
                      <Trophy className="w-6 h-6 text-amber-500" />
                      <span>O'quvchilar Umumiy Reytingi va Liderlar Jadvali</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Tizimdagi barcha {students.length} ta o'quvchining XP ballari, ustozlar tomonidan qo'yilgan 10-ballik tizimdagi o'rtacha baholari, yillik davomati hamda erishgan sertifikatlari.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => triggerToast("Reyting natijalari muvaffaqiyatli chop etildi!", "success")}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-4 py-2 rounded-xl text-xs flex items-center gap-2 transition-all shadow-md cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Reytingni Chop Etish</span>
                    </button>
                  </div>
                </div>

                {/* Top Leaderboard Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-6" id="rating-summary-cards">
                  {/* Top Student */}
                  {(() => {
                    const topStudent = [...students].sort((a, b) => (b.activePoints || 0) - (a.activePoints || 0))[0];
                    return (
                      <div className="bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 text-white p-5 rounded-2xl shadow-md space-y-2 relative overflow-hidden">
                        <div className="absolute top-2 right-2 opacity-20 text-5xl">👑</div>
                        <span className="text-[10px] font-black uppercase tracking-wider block text-amber-100">🥇 1-O'RIN LIDER O'QUVCHI</span>
                        <h4 className="text-lg font-display font-black leading-tight">{topStudent ? topStudent.name : "Mavjud emas"}</h4>
                        <div className="flex items-center justify-between text-xs pt-1 border-t border-amber-400/40">
                          <span className="font-bold">{topStudent ? topStudent.grade : "-"} sinf</span>
                          <span className="font-black bg-white text-amber-950 px-2 py-0.5 rounded-lg text-xs">{topStudent ? topStudent.activePoints : 0} XP</span>
                        </div>
                      </div>
                    );
                  })()}

                  <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Jami Ro'yxatdan O'tganlar</span>
                      <h4 className="text-2xl font-display font-extrabold text-slate-800 mt-1">{students.length} ta o'quvchi</h4>
                      <p className="text-[10px] text-emerald-600 font-bold mt-1">Barcha sinflar kesimida</p>
                    </div>
                    <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                      <Users className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">O'rtacha Maktab XP</span>
                      <h4 className="text-2xl font-display font-extrabold text-slate-800 mt-1">
                        {students.length > 0 ? Math.round(students.reduce((acc, s) => acc + (s.activePoints || 0), 0) / students.length) : 0} XP
                      </h4>
                      <p className="text-[10px] text-indigo-600 font-bold mt-1">Faollik ko'rsatkichi</p>
                    </div>
                    <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                      <Award className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Erishilgan Sertifikatlar</span>
                      <h4 className="text-2xl font-display font-extrabold text-slate-800 mt-1">
                        {students.reduce((acc, s) => acc + (s.certificates || 0), 0)} ta
                      </h4>
                      <p className="text-[10px] text-amber-600 font-bold mt-1">Xalqaro va maktab yutuqlari</p>
                    </div>
                    <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                      <Medal className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Filter and Rating Table */}
                <div className="bg-white border border-slate-100 rounded-3xl shadow-xs overflow-hidden" id="students-rating-table-panel">
                  {/* Search and Filters */}
                  <div className="p-5 border-b border-slate-100 flex flex-col lg:flex-row gap-4 items-center justify-between bg-slate-50/50">
                    <div className="relative w-full lg:w-80">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="O'quvchi ismi yoki logini bo'yicha qidiruv..."
                        value={searchRatingStudent}
                        onChange={(e) => setSearchRatingStudent(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    <div className="flex flex-wrap gap-3 items-center w-full lg:w-auto">
                      {/* Sinf bo'yicha filter */}
                      <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-2 rounded-xl text-xs font-bold text-slate-600">
                        <span>Sinf:</span>
                        <select
                          value={filterRatingGrade}
                          onChange={(e) => setFilterRatingGrade(e.target.value)}
                          className="focus:outline-none bg-transparent font-bold text-indigo-600 cursor-pointer"
                        >
                          <option value="all">Barcha sinflar</option>
                          {grades.map(g => (
                            <option key={g} value={g}>{g} sinf</option>
                          ))}
                        </select>
                      </div>

                      {/* Tengdoshlar / Yosh bosqichi bo'yicha filter */}
                      <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-2 rounded-xl text-xs font-bold text-slate-600">
                        <span>Tengdoshlar:</span>
                        <select
                          value={filterRatingAgeGroup}
                          onChange={(e) => setFilterRatingAgeGroup(e.target.value)}
                          className="focus:outline-none bg-transparent font-bold text-indigo-600 cursor-pointer"
                        >
                          <option value="all">Barcha bosqichlar</option>
                          <option value="5">5-sinflar tengdoshlari</option>
                          <option value="6">6-sinflar tengdoshlari</option>
                          <option value="7">7-sinflar tengdoshlari</option>
                          <option value="8">8-sinflar tengdoshlari</option>
                          <option value="9">9-sinflar tengdoshlari</option>
                          <option value="10">10-sinflar tengdoshlari</option>
                          <option value="11">11-sinflar tengdoshlari</option>
                        </select>
                      </div>

                      {/* Saralash */}
                      <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-2 rounded-xl text-xs font-bold text-slate-600">
                        <span>Saralash:</span>
                        <select
                          value={sortByRating}
                          onChange={(e) => setSortByRating(e.target.value as any)}
                          className="focus:outline-none bg-transparent font-bold text-indigo-600 cursor-pointer"
                        >
                          <option value="xp">XP Ballari bo'yicha</option>
                          <option value="score">10-ballik Baholar bo'yicha</option>
                          <option value="attendance">Davomat bo'yicha</option>
                          <option value="certificates">Sertifikatlar bo'yicha</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Table listing ALL registered students */}
                  <div className="overflow-x-auto">
                    {(() => {
                      let filtered = students.filter(s => {
                        const matchesSearch = s.name.toLowerCase().includes(searchRatingStudent.toLowerCase()) || (s.login && s.login.toLowerCase().includes(searchRatingStudent.toLowerCase()));
                        const matchesGrade = filterRatingGrade === "all" || s.grade === filterRatingGrade;
                        const matchesAge = filterRatingAgeGroup === "all" || (s.grade && s.grade.startsWith(filterRatingAgeGroup));
                        return matchesSearch && matchesGrade && matchesAge;
                      });

                      filtered.sort((a, b) => {
                        if (sortByRating === "xp") return (b.activePoints || 0) - (a.activePoints || 0);
                        if (sortByRating === "attendance") return (b.attendance || 0) - (a.attendance || 0);
                        if (sortByRating === "certificates") return (b.certificates || 0) - (a.certificates || 0);
                        if (sortByRating === "score") {
                          const scoreA = Math.min(10, Math.max(5, ((a.activePoints || 0) / 150) + 5));
                          const scoreB = Math.min(10, Math.max(5, ((b.activePoints || 0) / 150) + 5));
                          return scoreB - scoreA;
                        }
                        return 0;
                      });

                      if (filtered.length === 0) {
                        return (
                          <div className="p-12 text-center space-y-3">
                            <div className="text-4xl">🎓</div>
                            <h5 className="font-extrabold text-slate-700 text-sm">Hozircha o'quvchilar topilmadi</h5>
                            <p className="text-xs text-slate-400">Filtr parametrlarini o'zgartiring yoki yangi o'quvchilar qo'shing.</p>
                          </div>
                        );
                      }

                      return (
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-slate-100 bg-slate-50/60 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                              <th className="py-4 px-6 text-center">O'rin (#)</th>
                              <th className="py-4 px-6">O'quvchi & Login</th>
                              <th className="py-4 px-6">Sinf</th>
                              <th className="py-4 px-6">XP Ball</th>
                              <th className="py-4 px-6">10-Ballik Bahosi (Ustozlar)</th>
                              <th className="py-4 px-6">Davomat</th>
                              <th className="py-4 px-6">Sertifikatlar</th>
                              <th className="py-4 px-6 text-center">Rag'batlantirish / Amal</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-xs font-medium">
                            {filtered.map((stu, index) => {
                              const rank = index + 1;
                              const tenScaleScore = Math.min(10.0, Math.max(6.5, 6.5 + ((stu.activePoints || 0) / 350))).toFixed(1);

                              return (
                                <tr key={stu.id} className="hover:bg-slate-50/60 transition-colors">
                                  <td className="py-4 px-6 text-center">
                                    {rank === 1 ? (
                                      <span className="w-8 h-8 rounded-full bg-amber-400 text-slate-950 font-black text-xs inline-flex items-center justify-center shadow-md border-2 border-amber-300">👑 1</span>
                                    ) : rank === 2 ? (
                                      <span className="w-8 h-8 rounded-full bg-slate-200 text-slate-800 font-black text-xs inline-flex items-center justify-center shadow-xs border border-slate-300">🥈 2</span>
                                    ) : rank === 3 ? (
                                      <span className="w-8 h-8 rounded-full bg-amber-700/20 text-amber-900 font-black text-xs inline-flex items-center justify-center border border-amber-600/30">🥉 3</span>
                                    ) : (
                                      <span className="font-extrabold text-slate-400 font-mono">#{rank}</span>
                                    )}
                                  </td>
                                  <td className="py-4 px-6">
                                    <div className="flex items-center gap-3">
                                      <img
                                        src={stu.avatar || `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80`}
                                        alt={stu.name}
                                        className="w-9 h-9 rounded-full object-cover border border-slate-200"
                                      />
                                      <div>
                                        <span className="font-extrabold text-slate-900 block leading-tight">{stu.name}</span>
                                        <span className="text-[10px] font-mono text-slate-400 block mt-0.5">@{stu.login}</span>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="py-4 px-6">
                                    <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-extrabold rounded-lg border border-indigo-100">
                                      {stu.grade} sinf
                                    </span>
                                  </td>
                                  <td className="py-4 px-6 font-extrabold text-indigo-650 font-mono text-sm">
                                    +{stu.activePoints || 0} XP
                                  </td>
                                  <td className="py-4 px-6">
                                    <span className="px-2.5 py-1 bg-emerald-50 text-emerald-800 font-black text-xs rounded-lg border border-emerald-200">
                                      ⭐ {tenScaleScore} / 10 ball
                                    </span>
                                  </td>
                                  <td className="py-4 px-6">
                                    <span className={`px-2.5 py-1 text-[10px] font-extrabold rounded-lg border ${
                                      (stu.attendance || 100) >= 95 ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-amber-50 text-amber-700 border-amber-200"
                                    }`}>
                                      {stu.attendance || 100}%
                                    </span>
                                  </td>
                                  <td className="py-4 px-6">
                                    <span className="px-2.5 py-1 bg-amber-50 text-amber-800 text-[10px] font-extrabold rounded-lg border border-amber-200 flex items-center gap-1 w-fit">
                                      <Award className="w-3.5 h-3.5" />
                                      <span>{stu.certificates || 0} ta sertifikat</span>
                                    </span>
                                  </td>
                                  <td className="py-4 px-6 text-center">
                                    <button
                                      onClick={() => {
                                        setStudents(prev => prev.map(s => s.id === stu.id ? { ...s, activePoints: (s.activePoints || 0) + 100 } : s));
                                        triggerToast(`${stu.name}ga +100 XP bonus mukofoti berildi!`, "success");
                                      }}
                                      className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-extrabold px-3 py-1.5 rounded-lg text-[10px] transition-all cursor-pointer border border-indigo-200 uppercase tracking-wider inline-flex items-center gap-1"
                                    >
                                      <Sparkles className="w-3 h-3 text-amber-500" />
                                      <span>+100 XP Bonus</span>
                                    </button>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      );
                    })()}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "school_members" && (
              <motion.div
                key="tab-school-members"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
                id="director-school-members-view"
              >
                {/* Minimalist Top Control Bar */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">
                      <Building2 className="w-4 h-4 text-slate-700" />
                      <span>Maktab Ma'muriyati & O'qituvchilar</span>
                    </div>
                    <h2 className="text-xl font-black text-slate-900 font-display">
                      Maktab Xodimlari va O'qituvchilar
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Ma'muriy lavozimlar, o'qituvchilar va xodimlarning login, parol va uzun ma'lumotlari.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      onClick={exportMembersToExcel}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-xs cursor-pointer"
                      id="export-excel-btn"
                    >
                      <FileSpreadsheet className="w-4 h-4" />
                      <span>Excel (CSV) Yuklab Olish</span>
                    </button>

                    <button
                      onClick={() => {
                        setEditingStaffId(null);
                        setStaffFormName("");
                        setStaffFormRole("Direktor O'rinbosari (Zam Director)");
                        setStaffFormLogin("");
                        setStaffFormPass("");
                        setStaffFormPhone("");
                        setStaffFormEmail("");
                        setStaffFormResponsibilities("");
                        setShowAddStaffModal(true);
                      }}
                      className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-xs cursor-pointer"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>+ Yangi Xodim Qo'shish</span>
                    </button>
                  </div>
                </div>

                {/* Filter and Search Bar */}
                <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs flex flex-col sm:flex-row gap-4 items-center justify-between">
                  {/* Category Filter Tabs */}
                  <div className="flex bg-slate-100 p-1 rounded-xl w-full sm:w-auto">
                    <button
                      onClick={() => setMemberFilterType("all")}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                        memberFilterType === "all" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Hammasi ({staffMembers.length + teachers.length})
                    </button>
                    <button
                      onClick={() => setMemberFilterType("admin")}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                        memberFilterType === "admin" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Ma'muriyat ({staffMembers.length})
                    </button>
                    <button
                      onClick={() => setMemberFilterType("teacher")}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                        memberFilterType === "teacher" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      O'qituvchilar ({teachers.length})
                    </button>
                  </div>

                  {/* Search Box */}
                  <div className="relative w-full sm:w-72">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Ism, lavozim yoki login..."
                      value={memberSearchQuery}
                      onChange={(e) => setMemberSearchQuery(e.target.value)}
                      className="pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 w-full"
                    />
                  </div>
                </div>

                {/* Table Layout - Top to Bottom (Excel Format) */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                          <th className="py-3 px-4 w-12 text-center">№</th>
                          <th className="py-3 px-4">Turi</th>
                          <th className="py-3 px-4">Ism-Familiya</th>
                          <th className="py-3 px-4">Lavozim / Fan</th>
                          <th className="py-3 px-4">Login</th>
                          <th className="py-3 px-4">Parol</th>
                          <th className="py-3 px-4">Telefon / Email</th>
                          <th className="py-3 px-4">Uzun Ma'lumot / Biriktirilgan Sinflar</th>
                          <th className="py-3 px-4 text-right">Amal</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs text-slate-800 font-medium">
                        {getCombinedMembersList().length === 0 ? (
                          <tr>
                            <td colSpan={9} className="py-12 text-center text-slate-400 text-xs font-medium">
                              Hech qanday xodim yoki o'qituvchi topilmadi
                            </td>
                          </tr>
                        ) : (
                          getCombinedMembersList().map((member, idx) => {
                            const isPassVisible = showPasswordsMap[member.id] || false;
                            return (
                              <tr key={member.id} className="hover:bg-slate-50/80 transition-colors">
                                <td className="py-3.5 px-4 text-center font-mono text-slate-400 font-bold">{idx + 1}</td>
                                <td className="py-3.5 px-4">
                                  <span className={`px-2 py-0.5 text-[10px] font-extrabold rounded-md uppercase border ${
                                    member.category === "admin"
                                      ? "bg-slate-900 text-white border-slate-900"
                                      : "bg-emerald-50 text-emerald-800 border-emerald-200"
                                  }`}>
                                    {member.category === "admin" ? "Ma'muriyat" : "O'qituvchi"}
                                  </span>
                                </td>
                                <td className="py-3.5 px-4">
                                  <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-800 flex items-center justify-center font-bold shrink-0 border border-slate-200 text-xs">
                                      {member.name.charAt(0)}
                                    </div>
                                    <span className="font-bold text-slate-900">{member.name}</span>
                                  </div>
                                </td>
                                <td className="py-3.5 px-4 font-bold text-slate-700">
                                  {member.roleOrSubject}
                                </td>
                                <td className="py-3.5 px-4 font-mono font-bold text-indigo-700 bg-slate-50/50">
                                  {member.login}
                                </td>
                                <td className="py-3.5 px-4 font-mono">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-bold text-emerald-800">
                                      {isPassVisible ? member.pass : "••••••••"}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setShowPasswordsMap(prev => ({ ...prev, [member.id]: !isPassVisible }));
                                      }}
                                      className="p-1 text-slate-400 hover:text-slate-700 rounded transition-colors cursor-pointer"
                                      title={isPassVisible ? "Yashirish" : "Ko'rsatish"}
                                    >
                                      {isPassVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                                    </button>
                                  </div>
                                </td>
                                <td className="py-3.5 px-4">
                                  <div className="text-[11px] space-y-0.5">
                                    <div className="font-bold text-slate-800">{member.phone}</div>
                                    <div className="text-slate-400">{member.email}</div>
                                  </div>
                                </td>
                                <td className="py-3.5 px-4 max-w-xs text-slate-600 text-[11px] leading-relaxed">
                                  {member.details}
                                </td>
                                <td className="py-3.5 px-4 text-right">
                                  {member.category === "admin" ? (
                                    <div className="flex items-center justify-end gap-1">
                                      <button
                                        onClick={() => {
                                          const staff = staffMembers.find(s => s.id === member.id);
                                          if (staff) {
                                            setEditingStaffId(staff.id);
                                            setStaffFormName(staff.name);
                                            setStaffFormRole(staff.role);
                                            setStaffFormLogin(staff.login);
                                            setStaffFormPass(staff.pass);
                                            setStaffFormPhone(staff.phone);
                                            setStaffFormEmail(staff.email);
                                            setStaffFormResponsibilities(staff.responsibilities || "");
                                            setShowAddStaffModal(true);
                                          }
                                        }}
                                        className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
                                        title="Tahrirlash"
                                      >
                                        <Edit2 className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        onClick={() => {
                                          setStaffMembers(prev => prev.filter(s => s.id !== member.id));
                                          triggerToast("Xodim ro'yxatdan o'chirildi!");
                                        }}
                                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors cursor-pointer"
                                        title="O'chirish"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  ) : (
                                    <span className="text-[10px] text-slate-400 italic">O'qituvchi</span>
                                  )}
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "year_end" && (
              <motion.div
                key="tab-year-end"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
                id="director-year-end-view"
              >
                {/* Header Banner */}
                <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-indigo-950 p-6 md:p-8 rounded-3xl text-white border-2 border-amber-500/40 shadow-2xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div className="space-y-2 max-w-2xl z-10">
                    <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-400/40 px-3 py-1 rounded-xl text-xs font-bold uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>O'quv Yili Yakuniy Sarhisobi</span>
                    </div>
                    <h2 className="font-display font-black text-2xl md:text-3xl tracking-tight text-white">
                      {academicYearTitle}
                    </h2>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-medium">
                      Maktab ma'muriyati va o'quvchilar tomonidan erishilgan yutuqlar, yillik davomat ko'rsatkichlari, "Yil O'quvchisi" e'tirofi va yangi o'quv yilini boshlash.
                    </p>
                  </div>

                  <div className="z-10 shrink-0 flex flex-wrap items-center gap-2.5">
                    <button
                      onClick={handleResetAchievementsToZero}
                      className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold py-3.5 px-5 rounded-2xl text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-xl shadow-amber-500/20 cursor-pointer border border-amber-300 hover:scale-105 active:scale-95"
                      id="reset-achievements-btn"
                    >
                      <Medal className="w-4 h-4" />
                      <span>Yutuqlarni 0 ga Tushirish</span>
                    </button>

                    <button
                      onClick={() => {
                        setNewYearTitleInput("");
                        setShowStartNewYearModal1(true);
                      }}
                      className="bg-rose-600 hover:bg-rose-500 text-white font-extrabold py-3.5 px-6 rounded-2xl text-xs uppercase tracking-wider transition-all flex items-center gap-2.5 shadow-xl shadow-rose-600/30 cursor-pointer border border-rose-400/40 hover:scale-105 active:scale-95"
                      id="start-new-academic-year-btn"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Yangi O'quv Yilini Boshlash</span>
                    </button>
                  </div>
                </div>

                {/* 4 Summary Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Erishilgan Yutuqlar</span>
                      <div className="w-9 h-9 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center font-bold">
                        <Medal className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-slate-900">48 ta Oliy O'rin</h3>
                    <p className="text-[10px] text-slate-400 font-semibold">Olimpiadalar & Respublika tanlovlari</p>
                  </div>

                  <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Xalqaro Sertifikatlar</span>
                      <div className="w-9 h-9 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-bold">
                        <FileCheck className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-slate-900">124 ta Sertifikat</h3>
                    <p className="text-[10px] text-slate-400 font-semibold">IELTS, CEFR B2/C1, IT & Robototexnika</p>
                  </div>

                  <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Yillik O'rtacha Davomat</span>
                      <div className="w-9 h-9 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center font-bold">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-emerald-600">96.8%</h3>
                    <p className="text-[10px] text-emerald-600/80 font-bold">Yuqori intizom ko'rsatkichi</p>
                  </div>

                  <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Yangi O'quv Yili Holati</span>
                      <div className="w-9 h-9 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center font-bold">
                        <Award className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-slate-900">Sarhisob Qilindi</h3>
                    <p className="text-[10px] text-purple-600 font-bold">Arxiv va tozalashga tayyor</p>
                  </div>
                </div>

                {/* YIL O'QUVCHISI (Student of the Year) Featured Spotlight Card */}
                {(() => {
                  const topStudent = [...students].sort((a, b) => (b.activePoints || 0) - (a.activePoints || 0))[0] || students[0];
                  if (!topStudent) return null;

                  return (
                    <div className="bg-gradient-to-br from-amber-500/10 via-amber-100/30 to-amber-500/10 border-2 border-amber-400 p-6 md:p-8 rounded-3xl shadow-xl space-y-6 relative overflow-hidden" id="student-of-the-year-card">
                      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                          <div className="relative">
                            <img
                              src={getStudentAvatar(topStudent)}
                              alt={topStudent.name}
                              className="w-24 h-24 rounded-2xl object-cover border-4 border-amber-400 shadow-xl"
                            />
                            <div className="absolute -top-3 -right-3 bg-amber-400 text-slate-950 p-2 rounded-full shadow-lg font-black animate-bounce">
                              <Crown className="w-5 h-5" />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <div className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-950 font-black text-[10px] uppercase px-2.5 py-0.5 rounded-full tracking-wider shadow-sm">
                              <Crown className="w-3 h-3" />
                              <span>YIL O'QUVCHISI — {academicYearTitle}</span>
                            </div>
                            <h3 className="font-display font-black text-2xl text-slate-900">{topStudent.name}</h3>
                            <p className="text-xs text-slate-600 font-bold">{topStudent.grade} sinf o'quvchisi • Toshloq Ixtisoslashtirilgan Maktabi</p>

                            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-2">
                              <span className="bg-white border border-amber-300 text-amber-900 font-extrabold text-xs px-3 py-1 rounded-xl shadow-xs">
                                🏆 Jami Ball: <strong className="text-amber-600">{topStudent.activePoints || 1280} XP</strong>
                              </span>
                              <span className="bg-white border border-emerald-300 text-emerald-900 font-extrabold text-xs px-3 py-1 rounded-xl shadow-xs">
                                📊 Davomat: <strong className="text-emerald-600">99.4%</strong>
                              </span>
                              <span className="bg-white border border-indigo-300 text-indigo-900 font-extrabold text-xs px-3 py-1 rounded-xl shadow-xs">
                                📜 3 ta Sertifikat
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="shrink-0">
                          <button
                            onClick={() => setShowHonorCertificateModal(true)}
                            className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-3 px-6 rounded-2xl text-xs uppercase tracking-wider transition-all flex items-center gap-2.5 shadow-xl shadow-amber-400/20 cursor-pointer border border-amber-300 hover:scale-105 active:scale-95"
                            id="view-honor-certificate-btn"
                          >
                            <Award className="w-5 h-5" />
                            <span>Faxriy Yorliqni Ko'rish / Yuklash</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* Yillik Davomat Ko'rsatkichlari (Sinf-by-Sinf) */}
                <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-xs space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <h4 className="font-display font-extrabold text-base text-slate-800">Sinf Davomat Foizlari (Yillik Statistika)</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Barcha sinflar bo'yicha yillik intizom va qatnashish darajasi.</p>
                    </div>
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-100">
                      O'rtacha: 96.8%
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      { grade: "5-Sinf", percent: 97.4, color: "bg-emerald-500" },
                      { grade: "6-Sinf", percent: 96.2, color: "bg-emerald-500" },
                      { grade: "7-Sinf", percent: 95.8, color: "bg-emerald-500" },
                      { grade: "8-Sinf", percent: 97.1, color: "bg-emerald-500" },
                      { grade: "9-Sinf", percent: 96.0, color: "bg-emerald-500" },
                      { grade: "10-Sinf", percent: 98.2, color: "bg-indigo-500" },
                      { grade: "11-Sinf", percent: 97.5, color: "bg-indigo-500" }
                    ].map((item, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-100 p-4 rounded-2xl space-y-2">
                        <div className="flex justify-between items-center text-xs font-extrabold text-slate-800">
                          <span>{item.grade}</span>
                          <span className="text-emerald-600">{item.percent}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${item.color} rounded-full transition-all duration-500`}
                            style={{ width: `${item.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reset Warning Section */}
                <div className="bg-rose-50 border-2 border-rose-200 p-6 rounded-3xl space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center shrink-0 border border-rose-200">
                      <AlertTriangle className="w-6 h-6 text-rose-600 animate-bounce" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-display font-extrabold text-base text-rose-900">Yangi O'quv Yilini Boshlash & Tizimni Tozalash</h4>
                      <p className="text-xs text-rose-700/90 leading-relaxed font-medium">
                        Tugma bosilganda tizim sizdan 2 marta ketma-ket tasdiq so'raydi hamda yangi o'quv yili nomini kiritishingizni talab qiladi. Barcha eski baholar, davomat va reytinglar tozalanadi.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                    <button
                      onClick={handleResetAchievementsToZero}
                      className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold py-3 px-5 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-md cursor-pointer"
                    >
                      <Medal className="w-4 h-4" />
                      <span>Yutuqlarni (XP, Sertifikatlarni) 0 ga Tushirish</span>
                    </button>
                    <button
                      onClick={() => {
                        setNewYearTitleInput("");
                        setShowStartNewYearModal1(true);
                      }}
                      className="bg-rose-600 hover:bg-rose-700 text-white font-extrabold py-3 px-6 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg shadow-rose-600/20 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Yangi O'quv Yilini Boshlash</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* MODAL 1: First Confirmation for New Academic Year */}
      <AnimatePresence>
        {showStartNewYearModal1 && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-rose-200 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5"
            >
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center shrink-0 border border-rose-200">
                  <ShieldAlert className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-base text-slate-900">1-BOSQICH TASDIQLASH</h3>
                  <p className="text-xs font-bold text-rose-600">Rostdan ham yangi o'quv yilini boshlamoqchimisiz?</p>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed font-medium bg-slate-50 p-4 rounded-2xl border border-slate-150">
                Ushbu amal joriy <strong>{academicYearTitle}</strong> bo'yicha barcha o'quvchilarning baholarini, erishgan yutuqlarini (XP, sertifikatlar) hamda davomat yozuvlarini tozalaydi va 0 ga tushiradi. Ushbu harakatni ortga qaytarib bo'lmaydi!
              </p>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowStartNewYearModal1(false)}
                  className="px-5 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer transition-colors"
                >
                  Bekor qilish
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowStartNewYearModal1(false);
                    setShowStartNewYearModal2(true);
                  }}
                  className="px-5 py-2.5 text-xs font-extrabold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-lg shadow-rose-600/20 cursor-pointer transition-all flex items-center gap-2"
                >
                  <span>Ha, Tasdiqlayman (Keyingi Bosqich)</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: Second Confirmation & New Academic Year Title Entry */}
      <AnimatePresence>
        {showStartNewYearModal2 && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border-2 border-indigo-500/30 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5"
            >
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center shrink-0 border border-indigo-200">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-base text-slate-900">2-BOSQICH: YANGI O'QUV YILI NOMINI YOZISH</h3>
                  <p className="text-xs font-bold text-indigo-600">Direktor sifatida yangi o'quv yili nomini o'zingiz yozing</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-slate-700 block">Yangi O'quv Yili Nomi (Direktor tomonidan kiritiladi):</label>
                  <input
                    type="text"
                    value={newYearTitleInput}
                    onChange={(e) => setNewYearTitleInput(e.target.value)}
                    placeholder="O'quv yili nomini yozing (masalan: 2026-2027 O'quv yili)..."
                    className="w-full bg-slate-50 border-2 border-indigo-200 focus:border-indigo-500 rounded-2xl px-4 py-3 text-sm text-slate-900 font-bold focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-3 p-3 bg-amber-50 border border-amber-200 rounded-2xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={confirmCheckbox}
                    onChange={(e) => setConfirmCheckbox(e.target.checked)}
                    className="mt-0.5 rounded border-amber-400 text-indigo-600 focus:ring-indigo-500 w-4 h-4 shrink-0"
                  />
                  <span className="text-xs font-bold text-amber-900 leading-snug">
                    O'quvchilar erishgan barcha yutuqlar (XP ballari, sertifikatlari, davomat va baholar) 0 ga tushirilib, yangi ({newYearTitleInput.trim() || "o'quv yili"}) boshlanishini tasdiqlayman.
                  </span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowStartNewYearModal2(false);
                    setConfirmCheckbox(false);
                  }}
                  className="px-5 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer transition-colors"
                >
                  Bekor qilish
                </button>
                <button
                  type="button"
                  disabled={!confirmCheckbox || !newYearTitleInput.trim()}
                  onClick={() => {
                    const finalYearName = newYearTitleInput.trim();
                    setAcademicYearTitle(finalYearName);
                    localStorage.setItem("toshloq_academic_year", finalYearName);

                    // Reset students' earned achievements (activePoints, certificates, attendance) to 0
                    const resetStudentsList = students.map(s => ({
                      ...s,
                      activePoints: 0,
                      certificates: 0,
                      attendance: 0
                    }));
                    setStudents(resetStudentsList);

                    // Clear local storage keys
                    try {
                      localStorage.setItem("toshloq_students", JSON.stringify(resetStudentsList));
                      localStorage.removeItem("toshloq_warnings");
                      localStorage.removeItem("toshloq_journal");
                      localStorage.removeItem("toshloq_focus_violations");
                      localStorage.removeItem("toshloq_teacher_workplans");
                      Object.keys(localStorage).forEach(key => {
                        if (key.startsWith("certs_stu_") || key.startsWith("goal_stu_") || key.startsWith("hw_sub_")) {
                          localStorage.removeItem(key);
                        }
                      });
                    } catch(e) {}

                    setShowStartNewYearModal2(false);
                    setConfirmCheckbox(false);
                    triggerToast(`Yangi o'quv yili (${finalYearName}) boshlandi! Barcha erishilgan yutuqlar 0 ga tushirildi.`, "success");
                  }}
                  className={`px-5 py-2.5 text-xs font-extrabold rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
                    confirmCheckbox && newYearTitleInput.trim()
                      ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200"
                      : "bg-slate-200 text-slate-400 cursor-not-allowed"
                  }`}
                >
                  <span>Yangi O'quv Yilini Boshlash (0 ga Tushirish)</span>
                  <Sparkles className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 3: Student of the Year Honor Certificate */}
      <AnimatePresence>
        {showHonorCertificateModal && (() => {
          const topStudent = [...students].sort((a, b) => (b.activePoints || 0) - (a.activePoints || 0))[0] || students[0];
          if (!topStudent) return null;

          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-gradient-to-b from-amber-50 via-white to-amber-50 border-8 border-amber-400 rounded-3xl max-w-2xl w-full p-8 shadow-2xl space-y-6 relative text-center text-slate-900 border-double"
              >
                <button
                  onClick={() => setShowHonorCertificateModal(false)}
                  className="absolute top-4 right-4 p-2 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-full cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex justify-center mb-2">
                  <div className="w-16 h-16 bg-amber-400 rounded-2xl flex items-center justify-center border-2 border-amber-500 shadow-lg">
                    <Crown className="w-10 h-10 text-slate-950" />
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="font-serif font-black text-xs uppercase tracking-widest text-amber-800">O'ZBEKISTON RESPUBLIKASI MAKTABGACHA VA MAKTAB TA'LIMI VAZIRLIGI</h4>
                  <h3 className="font-serif font-black text-xl text-slate-900 tracking-wider">TOSHLOQ IXTISOSLASHTIRILGAN MAKTABI</h3>
                  <div className="h-0.5 w-32 bg-amber-400 mx-auto my-2" />
                  <h2 className="font-serif font-black text-3xl text-amber-600 tracking-widest uppercase">FAXRIY YORLIQ</h2>
                </div>

                <p className="text-xs text-slate-600 font-serif italic max-w-md mx-auto">
                  {academicYearTitle} davomida yuksak bilim, namunali intizom hamda faollik ko'rsatib, maktab doirasida eng yuqori natijaga erishgani uchun:
                </p>

                <div className="py-2 border-y-2 border-amber-300 my-4 bg-amber-100/50 rounded-2xl">
                  <h1 className="font-serif font-black text-2xl text-slate-900 uppercase tracking-wide">{topStudent.name}</h1>
                  <p className="text-xs font-bold text-amber-800 mt-1">{topStudent.grade} sinf o'quvchisi • {topStudent.activePoints || 1280} XP Ball</p>
                </div>

                <p className="text-xs font-serif text-slate-700 leading-relaxed max-w-lg mx-auto">
                  <strong>"YIL O'QUVCHISI"</strong> unvoni bilan tantanali ravishda mukofotlanadi va kelgusi o'quv ishlarida ulkan zafarlar tilanadi!
                </p>

                <div className="flex justify-between items-end pt-6 border-t border-amber-200 text-xs font-serif font-bold">
                  <div className="text-left">
                    <p className="text-slate-500 text-[10px] uppercase">Berilgan sana:</p>
                    <p className="text-slate-900">{new Date().toLocaleDateString()}</p>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 border-2 border-amber-500 rounded-full flex items-center justify-center bg-amber-100/80 mx-auto mb-1 text-[10px] font-black text-amber-900 uppercase text-center leading-tight shadow-inner">
                      TOSHLOQ IM <br /> MUHR
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-slate-500 text-[10px] uppercase">Maktab Direktori:</p>
                    <p className="text-slate-900 font-black">{directorName}</p>
                  </div>
                </div>

                <div className="pt-2 flex justify-center gap-3">
                  <button
                    onClick={() => {
                      triggerToast("Faxriy Yorliq chop etishga tayyorlandi (PDF)!", "success");
                      window.print();
                    }}
                    className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-2.5 px-6 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Chop etish / PDF Yuklash</span>
                  </button>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>

      {freezePromptStudentId && (() => {
        const targetStudent = students.find(item => item.id === freezePromptStudentId);
        if (!targetStudent) return null;
        return (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in" id="manual-freeze-reason-modal">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
              <div className="flex items-center gap-2.5 text-rose-600 font-extrabold text-sm uppercase tracking-wider pb-2 border-b border-slate-100">
                <ShieldAlert className="w-5 h-5 shrink-0 animate-pulse" />
                <span>O'quvchini Muzlatish</span>
              </div>
              
              <div className="text-xs space-y-1">
                <p className="text-slate-500 font-medium">Muzlatilayotgan o'quvchi:</p>
                <p className="font-bold text-slate-800 text-sm bg-slate-50 p-2.5 rounded-xl border border-slate-150">
                  {targetStudent.name} ({targetStudent.grade} sinf)
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Tezkor Sabablar (SABASIZ MUZLATISH MUMKIN EMAS):
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Dars vaqtida o'yin o'ynadi",
                    "Imtihon qoidalarini buzdi",
                    "Darsda darsdan tashqari ishlarga chalg'idi",
                    "Platformadan ruxsatsiz chiqib ketdi"
                  ].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setFreezeReasonText(preset)}
                      className={`px-2.5 py-1.5 rounded-xl text-[10px] font-semibold transition-all border cursor-pointer ${
                        freezeReasonText === preset
                          ? "bg-rose-50 border-rose-200 text-rose-600"
                          : "bg-slate-50 border-slate-150 text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="freeze-reason-input" className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Batafsil Sabab:
                </label>
                <textarea
                  id="freeze-reason-input"
                  rows={3}
                  value={freezeReasonText}
                  onChange={(e) => setFreezeReasonText(e.target.value)}
                  placeholder="Muzlatish sababini batafsilroq yozing..."
                  className="w-full rounded-2xl border border-slate-200 p-3 text-xs bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500 font-medium"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setFreezePromptStudentId(null);
                    setFreezeReasonText("");
                  }}
                  className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl cursor-pointer transition-colors"
                >
                  Bekor qilish
                </button>
                <button
                  type="button"
                  disabled={!freezeReasonText.trim()}
                  onClick={() => {
                    setStudents(prev => prev.map(item => item.id === freezePromptStudentId ? { ...item, isFrozen: true, freezeReason: freezeReasonText.trim() } : item));
                    triggerToast(`${targetStudent.name} hisobi muvaffaqiyatli muzlatildi!`, "error");
                    setFreezePromptStudentId(null);
                    setFreezeReasonText("");
                  }}
                  className={`px-4 py-2 text-xs font-bold text-white rounded-xl shadow-md transition-all cursor-pointer ${
                    freezeReasonText.trim()
                      ? "bg-rose-600 hover:bg-rose-700 shadow-rose-600/15"
                      : "bg-rose-400 opacity-60 cursor-not-allowed"
                  }`}
                >
                  Muzlatishni Tasdiqlash
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* MODAL 5: Add / Edit School Staff Member */}
      <AnimatePresence>
        {showAddStaffModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-bold">
                    <UserPlus className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-base text-slate-900">
                      {editingStaffId ? "Xodim Ma'lumotlarini Tahrirlash" : "Yangi Xodim Biriktirish"}
                    </h3>
                    <p className="text-xs text-slate-500">Maktab konsul, zam direktor va boshqa lavozimlar</p>
                  </div>
                </div>
                <button onClick={() => setShowAddStaffModal(false)} className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!staffFormName.trim() || !staffFormLogin.trim() || !staffFormPass.trim()) {
                    triggerToast("Iltimos, barcha majburiy maydonlarni to'ldiring!", "error");
                    return;
                  }

                  if (editingStaffId) {
                    setStaffMembers(prev => prev.map(s => s.id === editingStaffId ? {
                      ...s,
                      name: staffFormName,
                      role: staffFormRole,
                      login: staffFormLogin,
                      pass: staffFormPass,
                      phone: staffFormPhone || "+998 90 000 00 00",
                      email: staffFormEmail || "staff@toshloqim.uz",
                      responsibilities: staffFormResponsibilities
                    } : s));
                    triggerToast("Xodim ma'lumotlari yangilandi!", "success");
                  } else {
                    const newStaff: StaffMember = {
                      id: "staff_" + Date.now(),
                      name: staffFormName,
                      role: staffFormRole,
                      login: staffFormLogin,
                      pass: staffFormPass,
                      phone: staffFormPhone || "+998 90 000 00 00",
                      email: staffFormEmail || "staff@toshloqim.uz",
                      responsibilities: staffFormResponsibilities
                    };
                    setStaffMembers(prev => [...prev, newStaff]);
                    triggerToast("Yangi xodim muvaffaqiyatli biriktirildi!", "success");
                  }
                  setShowAddStaffModal(false);
                }}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block">Ism va Familiyasi:</label>
                  <input
                    type="text"
                    required
                    value={staffFormName}
                    onChange={(e) => setStaffFormName(e.target.value)}
                    placeholder="Masalan: Olimov Rustamjon"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block">Lavozimi / Yo'nalishi:</label>
                  <select
                    value={staffFormRole}
                    onChange={(e) => setStaffFormRole(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                  >
                    <option value="Maktab Konsuli / Platforma Nazoratchisi">Maktab Konsuli / Platforma Nazoratchisi</option>
                    <option value="Direktor O'rinbosari (Zam Director - O'quv Ishlari)">Direktor O'rinbosari (Zam Director - O'quv Ishlari)</option>
                    <option value="Ma'naviyat va Ma'rifat Ishlari Bo'yicha O'rinbosar">Ma'naviyat va Ma'rifat Ishlari Bo'yicha O'rinbosar</option>
                    <option value="Maktab Psixologi">Maktab Psixologi</option>
                    <option value="Tarbiyaviy Ishlar va Sport Mas'uli">Tarbiyaviy Ishlar va Sport Mas'uli</option>
                    <option value="IT va Dasturlash Bo'limi Boshlig'i">IT va Dasturlash Bo'limi Boshlig'i</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">Login (Tizimga kirish):</label>
                    <input
                      type="text"
                      required
                      value={staffFormLogin}
                      onChange={(e) => setStaffFormLogin(e.target.value)}
                      placeholder="login_123"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">Parol:</label>
                    <input
                      type="text"
                      required
                      value={staffFormPass}
                      onChange={(e) => setStaffFormPass(e.target.value)}
                      placeholder="parol123"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">Telefon raqami:</label>
                    <input
                      type="text"
                      value={staffFormPhone}
                      onChange={(e) => setStaffFormPhone(e.target.value)}
                      placeholder="+998 90 123 45 67"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">Email:</label>
                    <input
                      type="email"
                      value={staffFormEmail}
                      onChange={(e) => setStaffFormEmail(e.target.value)}
                      placeholder="staff@toshloqim.uz"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block">Mas'uliyat yo'nalishi / Izoh:</label>
                  <textarea
                    rows={2}
                    value={staffFormResponsibilities}
                    onChange={(e) => setStaffFormResponsibilities(e.target.value)}
                    placeholder="Xodimning asosiy vazifalari va vakolatlari haqida ma'lumot..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAddStaffModal(false)}
                    className="px-4 py-2 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer"
                  >
                    Bekor qilish
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-extrabold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md cursor-pointer"
                  >
                    {editingStaffId ? "Saqlash" : "Xodimni Biriktirish"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
