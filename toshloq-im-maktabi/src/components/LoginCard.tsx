import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  GraduationCap,
  Users,
  FileText,
  Eye,
  EyeOff,
  User,
  Lock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import AgencyLogo from "./AgencyLogo";
import { Student, Teacher } from "../types";

interface LoginCardProps {
  onLoginSuccess: (role: "director" | "student" | "teacher", identifier: string) => void;
  selectedRole: string;
  setSelectedRole: (role: string) => void;
  students: Student[];
  teachers?: Teacher[];
}

export default function LoginCard({
  onLoginSuccess,
  selectedRole,
  setSelectedRole,
  students,
  teachers = [],
}: LoginCardProps) {
  const [username, setUsername] = useState("TOSHLOQIM");
  const [password, setPassword] = useState("987654321");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [authenticatedRole, setAuthenticatedRole] = useState<"director" | "student" | "teacher" | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const userClean = username.trim();
    const passClean = password.trim();

    if (!userClean) {
      setError("Iltimos, loginni kiriting");
      return;
    }
    if (!passClean) {
      setError("Iltimos, parolni kiriting");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      // 1. Check for Director Login Credentials
      if (userClean === "TOSHLOQIM" && passClean === "987654321") {
        setIsLoading(false);
        setSuccess(true);
        setAuthenticatedRole("director");
        setTimeout(() => {
          onLoginSuccess("director", "TOSHLOQIM");
        }, 1200);
        return;
      }

      // 1.5 Check for Teacher Logins
      const matchedTeacher = teachers.find(
        (t) => t.login.toLowerCase() === userClean.toLowerCase() && t.pass === passClean
      );

      if (matchedTeacher) {
        setIsLoading(false);
        setSuccess(true);
        setAuthenticatedRole("teacher");
        setTimeout(() => {
          onLoginSuccess("teacher", matchedTeacher.id);
        }, 1200);
        return;
      }

      // 2. Check for Student Logins
      const matchedStudent = students.find(
        (s) => s.login.toLowerCase() === userClean.toLowerCase() && s.pass === passClean
      );

      if (matchedStudent) {
        if (matchedStudent.isFrozen) {
          setIsLoading(false);
          setError("DIQQAT: Sizning hisobingiz muzlatilgan! Dars vaqtida fokus rejimi qoidalarini buzganingiz uchun platformaga kirish bloklandi. Direktorga murojaat qiling.");
          return;
        }
        setIsLoading(false);
        setSuccess(true);
        setAuthenticatedRole("student");
        setTimeout(() => {
          onLoginSuccess("student", matchedStudent.id);
        }, 1200);
        return;
      }

      // 3. Fallback to default student if nothing else matches (for testing ease)
      if (userClean === "biloliddin0220" && passClean === "toshloq2026") {
        const fallbackStu = students.find(s => s.id === "default_biloliddin");
        if (fallbackStu?.isFrozen) {
          setIsLoading(false);
          setError("DIQQAT: Sizning hisobingiz muzlatilgan! Dars vaqtida fokus rejimi qoidalarini buzganingiz uchun platformaga kirish bloklandi. Direktorga murojaat qiling.");
          return;
        }
        setIsLoading(false);
        setSuccess(true);
        setAuthenticatedRole("student");
        setTimeout(() => {
          onLoginSuccess("student", "default_biloliddin");
        }, 1200);
        return;
      }

      // 4. Invalid credentials
      setIsLoading(false);
      setError("Login yoki parol noto'g'ri kiritildi! Iltimos, qayta urunib ko'ring.");
    }, 1200);
  };

  const roles = [
    { id: "student", label: "O'quvchi", icon: GraduationCap },
    { id: "parent", label: "Ota-ona", icon: Users },
    { id: "application", label: "Ariza", icon: FileText },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full max-w-[420px] sm:max-w-[440px] mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100/80 transition-all duration-300 relative overflow-hidden font-display"
      id="login-card-container"
    >
      {/* Decorative top colored line */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-indigo-600" />

      {/* Card Header */}
      <div className="flex flex-col items-center text-center mt-1 mb-4" id="card-header">
        {/* Logo container with dark background & gold accent for maximum visibility */}
        <div className="w-20 h-20 sm:w-22 sm:h-22 bg-indigo-950 rounded-2xl p-2 flex items-center justify-center mb-3 border-2 border-amber-400/60 shadow-xl shadow-indigo-950/20 transform hover:scale-105 transition-transform">
          <AgencyLogo size={56} />
        </div>

        {/* School Name Title */}
        <h1 className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-slate-800">
          Toshloq IM
        </h1>
        {/* Agency Subtitle */}
        <p className="text-[8px] sm:text-[9px] uppercase tracking-wider text-slate-400 font-bold mt-1 max-w-[260px] leading-relaxed">
          Ixtisoslashtirilgan Ta'lim Muassasalari Agentligi
        </p>

        <h2 className="font-display font-semibold text-sm sm:text-base text-indigo-700 mt-4 tracking-wider uppercase bg-indigo-50 px-4 py-1.5 rounded-xl">
          Tizimga kirish
        </h2>
      </div>

      <AnimatePresence mode="wait">
        {success ? (
          <motion.div
            key="success-state"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center py-10 text-center"
            id="success-message"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: 360 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <CheckCircle2 className="w-14 h-14 text-emerald-500" />
            </motion.div>
            <h3 className="font-display font-bold text-lg text-gray-800 mt-4">
              {authenticatedRole === "director" ? "Direktor bo'limiga kirildi!" : "Muvaffaqiyatli kirdingiz!"}
            </h3>
            <p className="text-gray-500 text-xs mt-1">
              Tizimga yo'naltirilmoqda...
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="login-form"
            onSubmit={handleLogin}
            className="space-y-4"
            id="login-form-element"
          >
            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-rose-50 border border-rose-100 text-rose-700 p-3.5 rounded-xl flex items-start gap-2.5 text-xs font-semibold"
                id="error-banner"
              >
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-600" />
                <span>{error}</span>
              </motion.div>
            )}

            {/* Login Input */}
            <div className="space-y-1.5" id="username-field-group">
              <label
                htmlFor="username"
                className="block text-xs font-bold text-slate-500 uppercase tracking-wider"
              >
                Login
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 transition-colors duration-200">
                  <User className="w-4 h-4" />
                </div>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Loginni kiriting"
                  disabled={isLoading}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl py-2.5 pl-11 pr-4 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all duration-200 font-semibold focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1.5" id="password-field-group">
              <div className="flex justify-between items-center">
                <label
                  htmlFor="password"
                  className="block text-xs font-bold text-slate-500 uppercase tracking-wider"
                >
                  Parol
                </label>
                <a
                  href="#forgot-password"
                  onClick={(e) => {
                    e.preventDefault();
                    setError("Parolni tiklash uchun maktab ma'muriyatiga murojaat qiling.");
                  }}
                  className="text-[11px] text-indigo-600 hover:underline font-bold"
                >
                  Parolni unutdingizmi?
                </a>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 transition-colors duration-200">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Parolni kiriting"
                  disabled={isLoading}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl py-2.5 pl-11 pr-11 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all duration-200 font-semibold focus:ring-2 focus:ring-indigo-500/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                  tabIndex={-1}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
                  id="toggle-password-visibility-btn"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="relative w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-indigo-500/10 focus:outline-none transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer"
              id="login-submit-btn"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span className="text-xs font-bold uppercase tracking-wider">Tekshirilmoqda...</span>
                </>
              ) : (
                <>
                  <span className="text-xs font-bold uppercase tracking-wider">Kirish</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 text-white" />
                </>
              )}
            </button>

            {/* Horizontal Line for design compliance */}
            <div className="relative flex py-2 items-center" id="form-separator">
              <div className="flex-grow border-t border-slate-100" />
              <span className="flex-shrink mx-4 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                Rollar / Bo'limlar
              </span>
              <div className="flex-grow border-t border-slate-100" />
            </div>

            {/* Bottom Role options (O'quvchi, Ota-ona, Ariza) */}
            <div className="grid grid-cols-3 gap-2" id="roles-grid">
              {roles.map((role) => {
                const Icon = role.icon;
                const isSelected = selectedRole === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => {
                      setSelectedRole(role.id);
                      setError(null);
                    }}
                    className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-indigo-50 border-indigo-200 text-indigo-700 font-bold shadow-sm"
                        : "bg-white border-slate-200/60 text-slate-600 hover:bg-slate-50"
                    }`}
                    id={`role-btn-${role.id}`}
                  >
                    <Icon className={`w-4 h-4 mb-1 transition-transform duration-200 ${isSelected ? "scale-110" : ""}`} />
                    <span className="text-[10px] font-bold uppercase tracking-tight">{role.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
