import React, { useState } from "react";
import { Search, Trophy, Shield, Sparkles, Flame, ChevronRight, Info, Filter, ArrowUpRight, ArrowDownRight, UserCheck, Crown, Award, Medal, Send, UserPlus } from "lucide-react";
import { Student, LeagueType } from "../../types";
import { LEAGUES_CONFIG, getZoneForStudent, ALL_BADGES } from "../../lib/leagueHelper";
import { LeagueIcon } from "./LeagueIcon";

interface LeaguePageProps {
  students: Student[];
  onSelectStudent: (student: Student) => void;
  currentUserStudentId?: string;
  onRequestJoin?: () => void;
}

export const LeaguePage: React.FC<LeaguePageProps> = ({
  students,
  onSelectStudent,
  currentUserStudentId,
  onRequestJoin,
}) => {
  const [selectedLeague, setSelectedLeague] = useState<LeagueType>("Gold");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGradeFilter, setSelectedGradeFilter] = useState<string>("all");

  const leaguesList: LeagueType[] = ["Bronze", "Silver", "Gold", "Diamond", "Elite", "Master"];

  // Filter students for selected league
  const leagueStudents = students
    .filter(s => (s.league || "Bronze") === selectedLeague)
    .sort((a, b) => (b.weeklyXP || b.activePoints || 0) - (a.weeklyXP || a.activePoints || 0));

  // Apply search query and grade filter
  const filteredStudents = leagueStudents.filter(s => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.grade.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.league || "").toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = selectedGradeFilter === "all" || s.grade === selectedGradeFilter;
    return matchesSearch && matchesGrade;
  });

  const currentMeta = LEAGUES_CONFIG[selectedLeague];

  // Unique list of grades
  const grades = Array.from(new Set(students.map(s => s.grade))).sort();

  return (
    <div className="space-y-5">
      {/* 6 MINIMAL LEAGUES SELECTOR (WITH VECTOR ICONS) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none sm:grid sm:grid-cols-3 lg:grid-cols-6">
        {leaguesList.map((lg) => {
          const meta = LEAGUES_CONFIG[lg];
          const isSelected = lg === selectedLeague;
          const count = students.filter(s => (s.league || "Bronze") === lg).length;

          return (
            <button
              key={lg}
              onClick={() => setSelectedLeague(lg)}
              className={`min-w-[130px] sm:min-w-0 p-3 rounded-2xl transition-all duration-150 cursor-pointer text-left relative overflow-hidden border shrink-0 flex flex-col justify-between min-h-[76px] ${
                isSelected
                  ? `bg-slate-900 text-white border-indigo-500 shadow-md ring-2 ring-indigo-500/20`
                  : `bg-white hover:bg-slate-50 text-slate-800 border-slate-200`
              }`}
            >
              <div className="flex items-center justify-between gap-1 w-full">
                <div className="p-1 rounded-lg bg-slate-100/50">
                  <LeagueIcon type={lg} className="w-5 h-5" />
                </div>
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                  isSelected ? "bg-indigo-950 text-indigo-300 border-indigo-700" : meta.badgeBg
                }`}>
                  {count} ta
                </span>
              </div>

              <div className="mt-1">
                <h4 className={`font-display font-black text-xs leading-tight ${isSelected ? "text-white" : "text-slate-900"}`}>
                  {meta.name}
                </h4>
                <p className={`text-[10px] font-semibold ${isSelected ? "text-slate-400" : "text-slate-500"}`}>
                  Min: {meta.minXpToEnter} XP
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* SELECTED LEAGUE HEADER & ZONE RULES BANNER */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl md:rounded-3xl p-4 md:p-6 text-white shadow-lg border border-indigo-200/20 relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                <LeagueIcon type={selectedLeague} className="w-8 h-8 md:w-10 md:h-10" />
              </div>
              <div>
                <h2 className="font-display font-black text-lg md:text-2xl text-white tracking-wide">
                  {currentMeta.name}
                </h2>
                <p className="text-xs text-indigo-200 font-medium">
                  {currentMeta.description}
                </p>
              </div>
            </div>

            {/* Zone Rules Pill Legend */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <div className="flex items-center gap-1 bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 px-2.5 py-1 rounded-lg text-[11px] font-bold">
                <ArrowUpRight className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                <span>Ko'tarilish: {currentMeta.promotionRules}</span>
              </div>
              <div className="flex items-center gap-1 bg-rose-500/20 border border-rose-400/30 text-rose-200 px-2.5 py-1 rounded-lg text-[11px] font-bold">
                <ArrowDownRight className="w-3.5 h-3.5 text-rose-300 shrink-0" />
                <span>Tushish xavfi: {currentMeta.relegationRules}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 p-3 rounded-xl flex items-center justify-around sm:justify-end gap-4">
              <div className="text-center">
                <span className="text-[10px] uppercase font-bold text-indigo-200 block">A'zolar</span>
                <strong className="text-base md:text-lg font-black text-amber-300">{leagueStudents.length}</strong>
              </div>
              <div className="h-6 w-px bg-white/20" />
              <div className="text-center">
                <span className="text-[10px] uppercase font-bold text-indigo-200 block">Top XP</span>
                <strong className="text-base md:text-lg font-black text-amber-300">
                  {leagueStudents[0]?.weeklyXP || 0} XP
                </strong>
              </div>
            </div>

            {onRequestJoin && (
              <button
                onClick={onRequestJoin}
                className="px-4 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-xl text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <UserPlus className="w-4 h-4 text-slate-950" />
                <span>Qo'shilish So'rovi</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* SEARCH & FILTERS BAR */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Ismi yoki sinfi bo'yicha qidiruv..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-500 shrink-0" />
          <select
            value={selectedGradeFilter}
            onChange={(e) => setSelectedGradeFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500 w-full sm:w-auto"
          >
            <option value="all">Barcha Sinflar</option>
            {grades.map(g => (
              <option key={g} value={g}>{g} Sinf</option>
            ))}
          </select>
        </div>
      </div>

      {/* LEAGUE RANKINGS TABLE / MOBILE CARDS */}
      <div className="bg-white rounded-2xl md:rounded-3xl border border-slate-200 shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/80 text-slate-500 uppercase text-[10px] font-extrabold border-b border-slate-200 tracking-wider">
              <tr>
                <th className="py-3 px-3 text-center w-12">O'rin</th>
                <th className="py-3 px-3">O'quvchi</th>
                <th className="py-3 px-3">Sinf</th>
                <th className="py-3 px-3 text-center">Haftalik XP</th>
                <th className="py-3 px-3 text-center">Season XP</th>
                <th className="py-3 px-3 text-center">Streak</th>
                <th className="py-3 px-3 text-center">Nishonlar</th>
                <th className="py-3 px-3 text-center">Holati</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-slate-400 font-bold">
                    O'quvchi topilmadi
                  </td>
                </tr>
              ) : (
                filteredStudents.map((stu) => {
                  const originalIndex = leagueStudents.findIndex(s => s.id === stu.id);
                  const rank = originalIndex + 1;
                  const zone = getZoneForStudent(originalIndex, leagueStudents.length, selectedLeague);
                  const isCurrentUser = stu.id === currentUserStudentId;

                  let zoneBadge = (
                    <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md text-[10px] font-bold border border-slate-200">
                      Xavfsiz
                    </span>
                  );
                  let rowBorder = "";

                  if (zone === "promotion") {
                    zoneBadge = (
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md text-[10px] font-black border border-emerald-300 inline-flex items-center gap-0.5">
                        <ArrowUpRight className="w-3 h-3 text-emerald-600" />
                        <span>Yuqori</span>
                      </span>
                    );
                    rowBorder = "bg-emerald-50/20";
                  } else if (zone === "relegation") {
                    zoneBadge = (
                      <span className="bg-rose-100 text-rose-800 px-2 py-0.5 rounded-md text-[10px] font-black border border-rose-300 inline-flex items-center gap-0.5">
                        <ArrowDownRight className="w-3 h-3 text-rose-600" />
                        <span>Tushish</span>
                      </span>
                    );
                    rowBorder = "bg-rose-50/20";
                  }

                  return (
                    <tr
                      key={stu.id}
                      className={`transition-colors hover:bg-slate-50 ${rowBorder} ${
                        isCurrentUser ? "bg-indigo-50/80 font-black border-l-4 border-l-indigo-600" : ""
                      }`}
                    >
                      {/* Rank Column */}
                      <td className="py-3 px-3 text-center font-black">
                        {rank === 1 ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 bg-amber-400 text-slate-950 rounded-full font-black text-[11px] shadow-xs">
                            1
                          </span>
                        ) : rank === 2 ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 bg-slate-300 text-slate-950 rounded-full font-black text-[11px] shadow-xs">
                            2
                          </span>
                        ) : rank === 3 ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 bg-amber-700 text-white rounded-full font-black text-[11px] shadow-xs">
                            3
                          </span>
                        ) : (
                          <span className="text-slate-600 font-bold">#{rank}</span>
                        )}
                      </td>

                      {/* Name & Avatar */}
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold overflow-hidden shrink-0 ${
                            stu.hasGoldenFrame || stu.isStudentOfTheWeek
                              ? "bg-amber-400 p-0.5 shadow-md"
                              : "bg-slate-200 border border-slate-300"
                          }`}>
                            <div className="w-full h-full rounded-[10px] bg-slate-900 flex items-center justify-center text-white overflow-hidden">
                              {stu.avatar ? (
                                <img src={stu.avatar} alt={stu.name} className="w-full h-full object-cover" />
                              ) : (
                                stu.name.charAt(0)
                              )}
                            </div>
                          </div>
                          <div>
                            <span className="font-extrabold text-slate-900 block leading-tight">
                              {stu.name} {isCurrentUser && <span className="text-indigo-600 text-[10px]">(Siz)</span>}
                            </span>
                            <span className="text-[10px] text-slate-500 font-medium">
                              Lifetime: {stu.lifetimeXP || stu.activePoints || 0} XP
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Grade */}
                      <td className="py-3 px-3 font-bold text-slate-700">
                        {stu.grade}
                      </td>

                      {/* Weekly XP */}
                      <td className="py-3 px-3 text-center font-black text-indigo-700 text-xs">
                        +{stu.weeklyXP || 0}
                      </td>

                      {/* Season XP */}
                      <td className="py-3 px-3 text-center font-bold text-slate-800">
                        {stu.seasonXP || stu.activePoints || 0}
                      </td>

                      {/* Streak */}
                      <td className="py-3 px-3 text-center font-black text-amber-600">
                        <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 px-2 py-0.5 rounded-md border border-amber-200 text-[10px]">
                          <Flame className="w-3 h-3 text-amber-500 fill-amber-500" />
                          <span>{stu.streak || 5} d</span>
                        </span>
                      </td>

                      {/* Badges */}
                      <td className="py-3 px-3 text-center">
                        <div className="flex items-center justify-center gap-0.5">
                          {(stu.badges || ["Top 10"]).slice(0, 3).map((b, i) => {
                            const badgeObj = ALL_BADGES.find(x => x.id === b) || { icon: "🎖️", title: b };
                            return (
                              <span key={i} title={badgeObj.title} className="text-xs">
                                {badgeObj.icon}
                              </span>
                            );
                          })}
                          {(stu.badges || []).length > 3 && (
                            <span className="text-[9px] text-slate-400 font-bold">
                              +{(stu.badges || []).length - 3}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Zone */}
                      <td className="py-3 px-3 text-center">
                        {zoneBadge}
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
  );
};

