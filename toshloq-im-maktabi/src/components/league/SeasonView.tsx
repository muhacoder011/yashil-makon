import React from "react";
import { Trophy, Calendar, Sparkles, Shield, Clock, Award, History, CheckCircle2 } from "lucide-react";
import { SeasonHistoryEntry } from "../../types";

interface SeasonViewProps {
  seasonHistory: SeasonHistoryEntry[];
  currentSeasonNumber: number;
}

export const SeasonView: React.FC<SeasonViewProps> = ({
  seasonHistory,
  currentSeasonNumber = 2,
}) => {
  return (
    <div className="space-y-6">
      {/* Top Active Season Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-6 text-white shadow-xl border border-indigo-200/20 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 text-9xl font-black select-none">
          🏆
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="bg-amber-400 text-slate-950 font-black text-[10px] px-3 py-1 rounded-full uppercase tracking-wider shadow-md inline-block">
              1 Season = 8 Hafta
            </span>
            <h2 className="font-display font-black text-2xl text-white tracking-wide">
              Mavsum {currentSeasonNumber} (Season {currentSeasonNumber})
            </h2>
            <p className="text-xs text-indigo-200 font-medium">
              Season yakunlanganda ranking muzlatiladi. Chempionlar aniqlanib, maxsus kuboklar va badge'lar topshiriladi. Keyin yangi Season boshlanadi.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl space-y-1 text-center shrink-0">
            <span className="text-[10px] uppercase font-bold text-indigo-200 block">Season Yakuniga Qoldi</span>
            <strong className="text-2xl font-black text-amber-300 block">12 kun : 08:45:20</strong>
            <span className="text-[10px] text-slate-300 font-bold block">Yakshanba, 23:59 da yangilanadi</span>
          </div>
        </div>
      </div>

      {/* Season Rules Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white/90 backdrop-blur-md border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-bold">
            <Clock className="w-5 h-5" />
          </div>
          <h4 className="font-display font-extrabold text-sm text-slate-900">8 Haftalik Tsikl</h4>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            Har 8 haftada umumiy mavsumiy reyting va kuboklar qayta ko'rib chiqiladi.
          </p>
        </div>

        <div className="bg-white/90 backdrop-blur-md border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center font-bold">
            <Trophy className="w-5 h-5" />
          </div>
          <h4 className="font-display font-extrabold text-sm text-slate-900">Muzlatish & Mukofotlash</h4>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            Season tugagach, ranking muzlatiladi va eng faol g'oliblarga Champion kuboklari beriladi.
          </p>
        </div>

        <div className="bg-white/90 backdrop-blur-md border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center font-bold">
            <History className="w-5 h-5" />
          </div>
          <h4 className="font-display font-extrabold text-sm text-slate-900">Eski Seasonlar Arxivi</h4>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            Barcha o'tgan season g'oliblari va natijalari Season History bo'limida saqlanadi.
          </p>
        </div>
      </div>

      {/* Season History List */}
      <div className="bg-white/90 backdrop-blur-md border border-slate-200/80 rounded-3xl p-6 shadow-xl space-y-4">
        <h3 className="font-display font-extrabold text-base text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
          <History className="w-5 h-5 text-indigo-600" />
          <span>O'tgan Seasonlar Arxivi (Season History)</span>
        </h3>

        <div className="space-y-3">
          {seasonHistory.map((item) => (
            <div key={item.seasonNumber} className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-amber-400 text-slate-950 font-black rounded-2xl flex items-center justify-center text-lg shadow-md shrink-0">
                  S{item.seasonNumber}
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-sm text-slate-900">
                    Season {item.seasonNumber} ({item.startDate} — {item.endDate})
                  </h4>
                  <p className="text-xs text-slate-600 font-medium mt-0.5">
                    Chempion O'quvchi: <strong className="text-indigo-900">{item.championStudentName}</strong> | Chempion Jamoa: <strong className="text-indigo-900">{item.championTeamName}</strong>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-bold text-slate-700 bg-white p-2.5 rounded-xl border border-slate-200/80">
                <div>
                  <span className="text-[9px] uppercase font-bold text-slate-400 block">Master O'quvchilar</span>
                  <span className="font-black text-rose-600">{item.masterStudentsCount} nafar</span>
                </div>
                <div className="w-px h-6 bg-slate-200" />
                <div>
                  <span className="text-[9px] uppercase font-bold text-slate-400 block">Jami XP Toplandi</span>
                  <span className="font-black text-indigo-600">+{item.totalXpEarned} XP</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
