import React from "react";
import { Trophy, Crown, Sparkles, Award, Star, Flame, ArrowUpRight } from "lucide-react";
import { Student } from "../../types";

interface StudentOfTheWeekHeroProps {
  student?: Student;
  allStudents?: Student[];
  onCalculateNewWinner?: () => void;
  isAdmin?: boolean;
}

export const StudentOfTheWeekHero: React.FC<StudentOfTheWeekHeroProps> = ({
  student,
  allStudents = [],
  onCalculateNewWinner,
  isAdmin = false,
}) => {
  // Find top weekly student if not explicitly provided
  const topStudent = student || [...allStudents].sort((a, b) => (b.weeklyXP || 0) - (a.weeklyXP || 0))[0];

  if (!topStudent) return null;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 p-1 shadow-2xl transition-all duration-300 hover:shadow-amber-500/20">
      {/* Background Animated Gradient Mesh */}
      <div className="bg-slate-950 rounded-[22px] p-6 md:p-8 text-white relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Glow Spheres */}
        <div className="absolute -top-24 -left-24 w-60 h-60 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-yellow-400/20 rounded-full blur-3xl pointer-events-none" />

        {/* Left Info Column */}
        <div className="space-y-4 max-w-xl text-center lg:text-left z-10">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400/20 via-yellow-300/20 to-amber-500/20 border border-amber-400/40 px-3.5 py-1.5 rounded-full shadow-inner">
            <Crown className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-black tracking-widest text-amber-300 uppercase">
              HAFTA O'QUVCHISI (STUDENT OF THE WEEK)
            </span>
          </div>

          <div className="space-y-1">
            <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-wide leading-tight">
              {topStudent.name}
            </h2>
            <p className="text-sm font-bold text-amber-200/90 flex items-center justify-center lg:justify-start gap-2">
              <span>Sinfi: <strong className="text-white">{topStudent.grade}</strong></span>
              <span>•</span>
              <span>Liga: <strong className="text-amber-300">{topStudent.league || "Gold"}</strong></span>
            </p>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed font-medium">
            Ushbu haftada <strong className="text-amber-300">+{topStudent.weeklyXP || 480} XP</strong> yig'ib platforma bo'yicha 1-o'rinni egalladi! +500 Bonus XP va maxsus Profil Oltin Ramkasi sohibi.
          </p>

          {/* Rewards Grid */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
            <span className="bg-amber-400/10 border border-amber-400/30 text-amber-300 px-3 py-1 rounded-xl text-[11px] font-black flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-amber-400" />
              <span>+500 Bonus XP</span>
            </span>
            <span className="bg-amber-400/10 border border-amber-400/30 text-amber-300 px-3 py-1 rounded-xl text-[11px] font-black flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              <span>Oltin Ramka (Golden Frame)</span>
            </span>
            <span className="bg-amber-400/10 border border-amber-400/30 text-amber-300 px-3 py-1 rounded-xl text-[11px] font-black flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>Student of the Week Badge</span>
            </span>
          </div>
        </div>

        {/* Right Photo Avatar with Golden Frame */}
        <div className="relative shrink-0 z-10 flex flex-col items-center">
          {/* Golden Frame Rings */}
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-2 bg-gradient-to-tr from-amber-300 via-yellow-200 via-amber-500 to-amber-600 shadow-[0_0_30px_rgba(245,158,11,0.3)]">
            <div className="w-full h-full rounded-full bg-slate-900 border-2 border-amber-300 p-1 flex items-center justify-center overflow-hidden">
              <img
                src={topStudent.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80"}
                alt={topStudent.name}
                className="w-full h-full rounded-full object-cover"
              />
            </div>

            {/* Crown Floating Badge */}
            <div className="absolute -top-3 -right-1 bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 p-2.5 rounded-full shadow-xl border-2 border-white font-black text-sm">
              👑
            </div>

            {/* XP Floating Badge */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-slate-950 border border-amber-400 text-amber-300 px-3 py-0.5 rounded-full text-xs font-black shadow-lg whitespace-nowrap flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>{topStudent.weeklyXP || 480} XP</span>
            </div>
          </div>

          {isAdmin && onCalculateNewWinner && (
            <button
              onClick={onCalculateNewWinner}
              className="mt-4 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs py-2 px-4 rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>Yangi Hafta G'olibini Hisoblash</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
