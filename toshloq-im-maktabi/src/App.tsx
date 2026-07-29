import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import LoginCard from "./components/LoginCard";
import DirectorDashboard from "./components/DirectorDashboard";
import StudentDashboard from "./components/StudentDashboard";
import TeacherDashboard from "./components/TeacherDashboard";
import { Student, ScheduleItem, Exam, SchoolDocument, Teacher, FocusModeSettings, FocusViolation } from "./types";
import AgencyLogo from "./components/AgencyLogo";

export default function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // Authentication states
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<"director" | "student" | "teacher" | null>(null);
  const [currentStudentId, setCurrentStudentId] = useState<string | null>(null);
  const [currentTeacherId, setCurrentTeacherId] = useState<string | null>(null);

  // Teacher Management States (Elevated to App level to allow login checks)
  const [teachers, setTeachers] = useState<Teacher[]>(() => {
    const saved = localStorage.getItem("toshloq_teachers");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: "t_1",
        name: "Mansurov Dilshodbek",
        subject: "Informatika va Dasturlash",
        phone: "+998 90 123 45 67",
        email: "dilshod@toshloqim.uz",
        grade: "11-A",
        experience: "8 yil",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80",
        login: "dilshod123",
        pass: "pass123",
      },
      {
        id: "t_2",
        name: "Sobirova Barnoxon",
        subject: "Algebra va Geometriya",
        phone: "+998 93 456 78 90",
        email: "barno@toshloqim.uz",
        grade: "9-A",
        experience: "12 yil",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
        login: "barno123",
        pass: "pass123",
      },
      {
        id: "t_3",
        name: "Usmonov Farhod",
        subject: "Fizika",
        phone: "+998 91 987 65 43",
        email: "farhod@toshloqim.uz",
        grade: "10-B",
        experience: "6 yil",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=120&auto=format&fit=crop&q=80",
        login: "farhod123",
        pass: "pass123",
      }
    ];
  });

  // Initializing stateful mock data (persists in memory during app run)
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem("toshloq_students");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: "default_biloliddin",
        name: "Biloliddin Akramov",
        login: "biloliddin0220",
        pass: "toshloq2026",
        grade: "11-A",
        attendance: 98,
        certificates: 3,
        activePoints: 1420,
        isFrozen: false,
      },
      {
        id: "stu_1",
        name: "Sardorbek Rahimjonov",
        login: "sardor99",
        pass: "sardor2026",
        grade: "9-A",
        attendance: 94,
        certificates: 1,
        activePoints: 850,
        isFrozen: false,
      },
      {
        id: "stu_2",
        name: "Madinabonu G'aniyeva",
        login: "madina05",
        pass: "madina2026",
        grade: "10-B",
        attendance: 96,
        certificates: 2,
        activePoints: 1100,
        isFrozen: false,
      }
    ];
  });

  // Focus Mode Settings
  const [focusMode, setFocusMode] = useState<FocusModeSettings>(() => {
    const saved = localStorage.getItem("focus_mode_config");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {
      isEnabled: true,
      startTime: "08:00",
      endTime: "16:00",
      forceStrictSimulation: true, // Keep simulation enabled by default for testing
    };
  });

  // Focus Violations
  const [focusViolations, setFocusViolations] = useState<FocusViolation[]>(() => {
    const saved = localStorage.getItem("focus_violations");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: "viol_1",
        studentId: "stu_1",
        studentName: "Sardorbek Rahimjonov",
        grade: "9-A",
        timestamp: "2026-07-15 09:12",
        deviceType: "Mobile",
        details: "Tizimdan chiqib, boshqa ilovaga o'tishga urindi."
      }
    ];
  });

  // Save states to localStorage
  useEffect(() => {
    localStorage.setItem("toshloq_students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("toshloq_teachers", JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    localStorage.setItem("focus_mode_config", JSON.stringify(focusMode));
  }, [focusMode]);

  useEffect(() => {
    localStorage.setItem("focus_violations", JSON.stringify(focusViolations));
  }, [focusViolations]);

  // Focus violation handler
  const handleFocusViolation = (studentId: string, details: string) => {
    const targetStudent = students.find(s => s.id === studentId);
    if (!targetStudent) return;
    
    // Check if already frozen
    if (targetStudent.isFrozen) return;

    // Create violation record
    const newViolation: FocusViolation = {
      id: "viol_" + Date.now(),
      studentId: studentId,
      studentName: targetStudent.name,
      grade: targetStudent.grade,
      timestamp: new Date().toISOString().replace("T", " ").substring(0, 16),
      deviceType: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "Telefon" : "Kompyuter",
      details: details || "Platformani tark etishga urindi (unfocused window)"
    };

    setFocusViolations(prev => [newViolation, ...prev]);

    // Freeze account immediately
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          isFrozen: true,
          freezeReason: "Fokus rejimi qoidalarini buzganlik (Dars vaqtida platformadan chiqish)"
        };
      }
      return s;
    }));
  };

  const [schedules, setSchedules] = useState<ScheduleItem[]>([
    {
      id: "sch_1",
      grade: "11-A",
      day: "Dushanba",
      lessons: ["Informatika", "Matematika", "Fizika", "Adabiyot", "Tarih"],
    },
    {
      id: "sch_2",
      grade: "11-A",
      day: "Seshanba",
      lessons: ["Kimyo", "Biologiya", "Matematika", "Ingliz tili", "Jismoniy tarbiya"],
    },
    {
      id: "sch_3",
      grade: "9-A",
      day: "Dushanba",
      lessons: ["Matematika", "Ona tili", "Fizika", "Kimyo"],
    }
  ]);

  const [exams, setExams] = useState<Exam[]>([
    {
      id: "ex_1",
      subject: "Informatika (Algoritmlash)",
      grade: "11-A",
      date: "2026-07-20",
      time: "09:00",
    },
    {
      id: "ex_2",
      subject: "Algebra va Geometriya",
      grade: "11-A",
      date: "2026-07-25",
      time: "10:30",
    },
    {
      id: "ex_3",
      subject: "Fizika",
      grade: "9-A",
      date: "2026-07-18",
      time: "09:00",
    }
  ]);

  const [documents, setDocuments] = useState<SchoolDocument[]>([
    {
      id: "doc_1",
      name: "Toshloq_IM_yillik_reja_2026.pdf",
      type: "pdf",
      size: "2.4 MB",
      uploadedAt: "2026-07-10",
    },
    {
      id: "doc_2",
      name: "Sinflar_kesimida_davomat_iyul.xlsx",
      type: "excel",
      size: "1.1 MB",
      uploadedAt: "2026-07-14",
    }
  ]);

  const [selectedRole, setSelectedRole] = useState("student");

  // Sync dark/light theme
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const handleLoginSuccess = (role: "director" | "student" | "teacher", identifier: string) => {
    setUserRole(role);
    if (role === "student") {
      setCurrentStudentId(identifier);
    } else if (role === "teacher") {
      setCurrentTeacherId(identifier);
    }
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setCurrentStudentId(null);
    setCurrentTeacherId(null);
  };

  // Get active student object if logged in
  const activeStudent = students.find(s => s.id === currentStudentId) || students[0];
  // Get active teacher object if logged in
  const activeTeacher = teachers.find(t => t.id === currentTeacherId) || teachers[0];

  const isDashboardLayout = isLoggedIn;

  return (
    <div
      className={`min-h-screen flex flex-col justify-between relative transition-colors duration-500 overflow-x-hidden font-sans select-none ${
        isDashboardLayout
          ? "bg-slate-50" // Dashboards requested white/light background
          : "bg-gradient-to-br from-[#4A1D96] via-[#7C3AED] to-[#0891B2]" // Beautiful gradient for login and student
      }`}
      id="app-root-container"
    >
      {/* Decorative ambient glow circles - hidden for Dashboard screen to keep clean aesthetic */}
      {!isDashboardLayout && (
        <>
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-fuchsia-500/20 blur-[120px] pointer-events-none animate-pulse duration-[8000ms]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-400/20 blur-[120px] pointer-events-none animate-pulse duration-[10000ms]" />
        </>
      )}

      {/* Top Bar - Hidden for Dashboard because Dashboard already has a custom Header */}
      {!isDashboardLayout && (
        <header className="w-full max-w-7xl mx-auto px-6 py-2.5 flex justify-between items-center z-10" id="app-header">
          <div className="flex items-center gap-2.5" id="app-header-logo-group">
            <div className="w-10 h-10 bg-indigo-950 rounded-xl p-1 flex items-center justify-center border-2 border-amber-400/60 shadow-lg shrink-0">
              <AgencyLogo size={28} />
            </div>
            <span className="font-display font-extrabold text-white text-xs tracking-wide uppercase">
              Toshloq IM
            </span>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center justify-center p-2 rounded-full bg-white/10 hover:bg-white/20 dark:bg-slate-900/40 dark:hover:bg-slate-900/60 backdrop-blur-md border border-white/20 dark:border-slate-800/80 text-white shadow-lg transition-all duration-300 transform hover:scale-110 active:scale-95 cursor-pointer"
            title={darkMode ? "Yorug' rejimga o'tish" : "Tungi rejimga o'tish"}
            id="theme-toggle-btn"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </header>
      )}

      {/* Main Content Body */}
      <main
        className={`z-10 ${
          isDashboardLayout
            ? "w-full h-screen block overflow-hidden"
            : "flex-grow flex items-center justify-center p-3 sm:p-4"
        }`}
        id="app-main-content"
      >
        <AnimatePresence mode="wait">
          {!isLoggedIn ? (
            <motion.div
              key="login-view"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="w-full flex justify-center items-center"
              id="login-view-wrapper"
            >
              <LoginCard
                onLoginSuccess={handleLoginSuccess}
                selectedRole={selectedRole}
                setSelectedRole={setSelectedRole}
                students={students}
                teachers={teachers}
              />
            </motion.div>
          ) : userRole === "director" ? (
            /* Director Dashboard with sidebar and requested metrics */
            <DirectorDashboard
              onLogout={handleLogout}
              students={students}
              setStudents={setStudents}
              schedules={schedules}
              setSchedules={setSchedules}
              exams={exams}
              setExams={setExams}
              documents={documents}
              setDocuments={setDocuments}
              teachers={teachers}
              setTeachers={setTeachers}
              focusMode={focusMode}
              setFocusMode={setFocusMode}
              focusViolations={focusViolations}
              setFocusViolations={setFocusViolations}
            />
          ) : userRole === "teacher" ? (
            /* Teacher Dashboard with class ratings and XP/attendance management */
            <TeacherDashboard
              teacher={activeTeacher}
              students={students}
              setStudents={setStudents}
              schedules={schedules}
              exams={exams}
              documents={documents}
              focusViolations={focusViolations}
              setFocusViolations={setFocusViolations}
              onLogout={handleLogout}
            />
          ) : (
            /* Student Personal Dashboard */
            <StudentDashboard
              student={activeStudent}
              onLogout={handleLogout}
              schedules={schedules}
              exams={exams}
              focusMode={focusMode}
              onFocusViolation={handleFocusViolation}
              students={students}
              setStudents={setStudents}
              documents={documents}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Footer copyright info - Hidden for Dashboards */}
      {!isDashboardLayout && (
        <footer className="w-full text-center py-3.5 text-white/60 dark:text-slate-500 text-[11px] font-medium z-10" id="app-footer">
        </footer>
      )}
    </div>
  );
}
