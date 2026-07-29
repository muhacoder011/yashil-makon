import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Award, Trophy, Zap, Shield, Sparkles, Flame, Clock, CheckCircle2, Star, TrendingUp, Calendar, UserCheck } from "lucide-react";
import { Student, LeagueType } from "../../types";
import { LEAGUES_CONFIG, ALL_BADGES } from "../../lib/leagueHelper";

interface PlayerProfileModalProps {
  student: Student | null;
  onClose: () => void;
  onAwardXp?: (studentId: string, amount: number, reason: string) => void;
  onGrantBadge?: (studentId: string, badgeId: string) => void;
  isAdmin?: boolean;
}

export const PlayerProfileModal: React.FC<PlayerProfileModalProps> = ({
  student,
  onClose,
  onAwardXp,
  onGrantBadge,
  isAdmin = false,
}) => {
  const [xpInput, setXpInput] = React.useState<number>(50);
  const [xpReason, setXpReason] = React.useState<string>("O'quv faolligi va erishilgan natija uchun");
  const [selectedBadgeToGrant, setSelectedBadgeToGrant] = React.useState<string>(ALL_BADGES[0].id);

  if (!student) return null;

  const currentLeague = student.league || "Bronze";
  const leagueMeta = LEAGUES_CONFIG[currentLeague];

  // Calculate XP progress to next league
  const nextLeagues: LeagueType[] = ["Bronze", "Silver", "Gold", "Diamond", "Elite", "Master"];
  const currIndex = nextLeagues.indexOf(currentLeague);
  const nextLeague = currIndex < nextLeagues.length - 1 ? nextLeagues[currIndex + 1] : null;
  const nextMinXp = nextLeague ? LEAGUES_CONFIG[nextLeague].minXpToEnter : 5000;
  const currentMinXp = LEAGUES_CONFIG[currentLeague].minXpToEnter;
  
  const xpInCurrentLevel = Math.max(0, (student.lifetimeXP || student.activePoints || 0) - currentMinXp);
  const totalXpNeededForLevel = Math.max(100, nextMinXp - currentMinXp);
  const progressPercent = nextLeague 
    ? Math.min(100, Math.round((xpInCurrentLevel / totalXpNeededForLevel) * 100))
    : 100;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white/95 backdrop-blur-xl border-2 border-indigo-100 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative space-y-6 p-6 text-slate-900"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full cursor-pointer transition-all border border-slate-200"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Banner Header */}
          <div className="relative rounded-2xl p-6 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white overflow-hidden shadow-lg border border-indigo-300/30">
            <div className="absolute top-0 right-0 p-8 opacity-10 font-black text-8xl select-none">
              {leagueMeta.icon}
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 relative z-10">
              {/* Avatar with Glow & Golden Frame */}
              <div className="relative shrink-0">
                <div
                  className={`w-20 h-20 rounded-2xl p-1 shadow-lg ${
                    student.hasGoldenFrame || student.isStudentOfTheWeek
                      ? "bg-gradient-to-tr from-amber-300 via-yellow-200 via-amber-500 to-amber-600 ring-4 ring-amber-400/50 animate-pulse"
                      : "bg-gradient-to-tr from-amber-300 to-indigo-400"
                  }`}
                >
                  <div className="w-full h-full bg-slate-900 rounded-xl flex items-center justify-center text-3xl font-bold uppercase overflow-hidden">
                    {student.avatar ? (
                      <img src={student.avatar} alt={student.name} className="w-full h-full object-cover" />
                    ) : (
                      <span>{student.name.charAt(0)}</span>
                    )}
                  </div>
                </div>

                {(student.hasGoldenFrame || student.isStudentOfTheWeek) && (
                  <div className="absolute -top-3 -left-3 bg-amber-400 text-slate-950 p-1.5 rounded-full text-xs shadow-xl border border-white font-black" title="Oltin Ramka (Golden Frame)">
                    👑
                  </div>
                )}

                <div className="absolute -bottom-2 -right-2 bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full text-[10px] font-black border border-white shadow-md flex items-center gap-1">
                  <span>{leagueMeta.icon}</span>
                  <span>{student.leagueRank ? `#${student.leagueRank}` : "#1"}</span>
                </div>
              </div>

              {/* Player Main Info */}
              <div className="text-center sm:text-left space-y-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h2 className="font-display font-extrabold text-xl md:text-2xl text-white tracking-wide">
                    {student.name}
                  </h2>
                  <span className="text-xs bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 px-2.5 py-0.5 rounded-lg font-bold">
                    {student.grade} SINF
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1 text-xs text-indigo-100 font-bold">
                  <span className={`px-3 py-1 rounded-full border text-xs font-black flex items-center gap-1.5 ${leagueMeta.badgeBg}`}>
                    <span>{leagueMeta.icon}</span>
                    <span>{leagueMeta.name}</span>
                  </span>

                  <span className="flex items-center gap-1 text-amber-300 bg-amber-400/20 px-2.5 py-1 rounded-full border border-amber-300/40">
                    <Flame className="w-4 h-4 fill-amber-300" />
                    <span>{student.streak || 7} KUN STREAK</span>
                  </span>
                </div>

                <p className="text-[11px] text-slate-300 font-medium pt-1 flex items-center justify-center sm:justify-start gap-1">
                  <Clock className="w-3.5 h-3.5 text-indigo-300" />
                  <span>Oxirgi faollik: {student.lastActive || "Bugun, 14:20"}</span>
                </p>
              </div>
            </div>
          </div>

          {/* XP Progress to Next League */}
          {nextLeague && (
            <div className="bg-slate-50 border border-indigo-100 rounded-2xl p-4 space-y-2 shadow-sm">
              <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1.5 text-indigo-900 font-extrabold">
                  <TrendingUp className="w-4 h-4 text-indigo-600" />
                  Keyingi bosqich: {LEAGUES_CONFIG[nextLeague].icon} {nextLeague} League
                </span>
                <span className="text-indigo-600 font-black">{progressPercent}%</span>
              </div>
              <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden p-0.5 border border-slate-300">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="bg-gradient-to-r from-blue-500 via-indigo-600 to-amber-400 h-full rounded-full shadow-md"
                />
              </div>
              <div className="flex justify-between text-[10px] font-bold text-slate-500">
                <span>Lifetime XP: {student.lifetimeXP || student.activePoints || 0} XP</span>
                <span>Kerakli XP: {nextMinXp} XP</span>
              </div>
            </div>
          )}

          {/* Metric Stats Cards Grid */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200/80 rounded-2xl p-3.5 text-center shadow-sm">
              <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider block">Weekly XP</span>
              <strong className="text-lg md:text-xl font-black text-blue-950 block mt-0.5">
                +{student.weeklyXP || 0}
              </strong>
              <span className="text-[9px] text-blue-600 font-semibold block mt-0.5">Ushbu hafta</span>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-200/80 rounded-2xl p-3.5 text-center shadow-sm">
              <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">Season XP</span>
              <strong className="text-lg md:text-xl font-black text-amber-950 block mt-0.5">
                {student.seasonXP || student.activePoints || 0}
              </strong>
              <span className="text-[9px] text-amber-700 font-semibold block mt-0.5">2-Mavsum</span>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200/80 rounded-2xl p-3.5 text-center shadow-sm">
              <span className="text-[10px] font-bold text-purple-800 uppercase tracking-wider block">Lifetime XP</span>
              <strong className="text-lg md:text-xl font-black text-purple-950 block mt-0.5">
                {student.lifetimeXP || student.activePoints || 0}
              </strong>
              <span className="text-[9px] text-purple-700 font-semibold block mt-0.5">Barcha vaqtlarda</span>
            </div>
          </div>

          {/* Badges Section */}
          <div className="space-y-3 pt-1 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-sm text-slate-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                <span>O'quvchi Nishonlari (Badges & Trophies)</span>
              </h3>
              <span className="text-xs font-bold text-indigo-600">
                {(student.badges || []).length} ta nishon
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {(student.badges || ["Top 10", "7 Day Streak"]).map((badgeId, idx) => {
                const meta = ALL_BADGES.find(b => b.id === badgeId) || {
                  id: badgeId,
                  title: badgeId,
                  icon: "🎖️",
                  description: "Nishon erishildi",
                  color: "bg-blue-100 text-blue-900 border-blue-300",
                };
                return (
                  <div
                    key={idx}
                    title={meta.description}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 shadow-sm transition-transform hover:scale-105 cursor-pointer ${meta.color}`}
                  >
                    <span>{meta.icon}</span>
                    <span>{meta.title}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Achievements list */}
          <div className="space-y-2 pt-1 border-t border-slate-100">
            <h3 className="font-display font-extrabold text-sm text-slate-900 flex items-center gap-2">
              <Star className="w-4 h-4 text-indigo-600" />
              <span>Erishilgan Yutuqlar va Kuboklar</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(student.achievements || ["Muntazam qatnashuvchi", "A'lochi va faol o'quvchi"]).map((ach, i) => (
                <div key={i} className="flex items-center gap-2 bg-slate-50 border border-slate-200/80 p-2.5 rounded-xl text-xs font-bold text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{ach}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent XP Activity Log */}
          <div className="space-y-2 pt-1 border-t border-slate-100">
            <h3 className="font-display font-extrabold text-sm text-slate-900 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>Oxirgi XP Faoliyatlari</span>
            </h3>
            <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
              {(student.history || [
                { date: "Bugun, 09:15", action: "Test va Quiz ishlash", xpChange: +35 },
                { date: "Kecha, 16:40", action: "Uy vazifasini topshirish", xpChange: +50 },
                { date: "2 kun oldin", action: "Daily Login bonus", xpChange: +15 },
              ]).map((item, index) => (
                <div key={index} className="flex items-center justify-between bg-slate-50 p-2 rounded-xl text-xs font-semibold border border-slate-200/60">
                  <div className="min-w-0">
                    <p className="text-slate-900 font-bold truncate">{item.action}</p>
                    <span className="text-[10px] text-slate-500">{item.date}</span>
                  </div>
                  <span className={`font-black text-xs px-2 py-0.5 rounded-lg shrink-0 ${
                    item.xpChange >= 0 ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                  }`}>
                    {item.xpChange >= 0 ? `+${item.xpChange}` : item.xpChange} XP
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ADMIN CONTROLS (If opened in Director / Admin view) */}
          {isAdmin && (
            <div className="bg-indigo-50/80 border-2 border-indigo-200 rounded-2xl p-4 space-y-3 pt-3">
              <div className="flex items-center gap-2 text-indigo-900 font-extrabold text-xs uppercase tracking-wider">
                <Shield className="w-4 h-4 text-indigo-600" />
                <span>Admin / Direktor Boshqaruv Paneli</span>
              </div>

              {/* Award XP Form */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="number"
                  value={xpInput}
                  onChange={(e) => setXpInput(Number(e.target.value))}
                  placeholder="XP miqdori"
                  className="bg-white border border-indigo-200 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none focus:border-indigo-500"
                />
                <input
                  type="text"
                  value={xpReason}
                  onChange={(e) => setXpReason(e.target.value)}
                  placeholder="Sabab..."
                  className="bg-white border border-indigo-200 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none focus:border-indigo-500 sm:col-span-2"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  onClick={() => {
                    if (onAwardXp) {
                      onAwardXp(student.id, xpInput, xpReason);
                    }
                  }}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs px-4 py-2 rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>XP Qo'shish / Berish</span>
                </button>

                {/* Grant Badge Dropdown */}
                <div className="flex items-center gap-2">
                  <select
                    value={selectedBadgeToGrant}
                    onChange={(e) => setSelectedBadgeToGrant(e.target.value)}
                    className="bg-white border border-indigo-200 text-slate-800 text-xs font-bold rounded-xl px-2.5 py-2 focus:outline-none"
                  >
                    {ALL_BADGES.map(b => (
                      <option key={b.id} value={b.id}>{b.icon} {b.title}</option>
                    ))}
                  </select>
                  <button
                    onClick={() => {
                      if (onGrantBadge) {
                        onGrantBadge(student.id, selectedBadgeToGrant);
                      }
                    }}
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs px-3.5 py-2 rounded-xl transition-all shadow-md cursor-pointer"
                  >
                    Badge Berish
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
