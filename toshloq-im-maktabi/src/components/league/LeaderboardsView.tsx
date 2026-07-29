import React, { useState } from "react";
import { Search, Trophy, Globe, Users, Award, Calendar, Flame, Filter, Star, Shield } from "lucide-react";
import { Student, Team } from "../../types";
import { LEAGUES_CONFIG } from "../../lib/leagueHelper";

interface LeaderboardsViewProps {
  students: Student[];
  teams: Team[];
  onSelectStudent: (student: Student) => void;
}

export const LeaderboardsView: React.FC<LeaderboardsViewProps> = ({
  students,
  teams,
  onSelectStudent,
}) => {
  const [activeLeaderboardTab, setActiveLeaderboardTab] = useState<
    "global" | "league" | "class" | "team" | "weekly" | "season" | "lifetime"
  >("weekly");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClass, setSelectedClass] = useState("all");

  const classesList = Array.from(new Set(students.map(s => s.grade))).sort();

  // Sort logic based on active Leaderboard tab
  const getSortedStudents = () => {
    let list = [...students];

    if (selectedClass !== "all") {
      list = list.filter(s => s.grade === selectedClass);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        s =>
          s.name.toLowerCase().includes(q) ||
          s.grade.toLowerCase().includes(q) ||
          (s.league || "").toLowerCase().includes(q)
      );
    }

    switch (activeLeaderboardTab) {
      case "weekly":
        return list.sort((a, b) => (b.weeklyXP || 0) - (a.weeklyXP || 0));
      case "season":
        return list.sort((a, b) => (b.seasonXP || b.activePoints || 0) - (a.seasonXP || a.activePoints || 0));
      case "lifetime":
      case "global":
        return list.sort((a, b) => (b.lifetimeXP || b.activePoints || 0) - (a.lifetimeXP || a.activePoints || 0));
      case "league":
        return list.sort((a, b) => {
          const lOrder = { Master: 6, Elite: 5, Diamond: 4, Gold: 3, Silver: 2, Bronze: 1 };
          const aVal = lOrder[a.league || "Bronze"] * 10000 + (a.weeklyXP || 0);
          const bVal = lOrder[b.league || "Bronze"] * 10000 + (b.weeklyXP || 0);
          return bVal - aVal;
        });
      default:
        return list.sort((a, b) => (b.weeklyXP || 0) - (a.weeklyXP || 0));
    }
  };

  const sortedList = getSortedStudents();

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-6 text-white shadow-xl border border-indigo-200/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📊</span>
            <div>
              <h2 className="font-display font-black text-xl md:text-2xl text-white tracking-wide">
                LEADERBOARD — UMUMIY REYTINGLAR
              </h2>
              <p className="text-xs text-indigo-200 font-medium">
                Global, Liga, Sinf, Jamoa, Haftalik va Season reytinglari
              </p>
            </div>
          </div>
        </div>

        {/* Search Bar inside Header */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Qidirish (Ism, Sinf, Liga)..."
            className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl pl-9 pr-4 py-2 text-xs font-bold text-white placeholder-slate-300 focus:outline-none focus:border-amber-300"
          />
        </div>
      </div>

      {/* Multi-Tab Filter Switcher */}
      <div className="flex flex-wrap items-center gap-2 bg-white/80 backdrop-blur-md p-3 rounded-2xl border border-slate-200/80 shadow-sm">
        {[
          { id: "weekly", label: "Haftalik (Weekly)", icon: Calendar },
          { id: "season", label: "Season XP", icon: Trophy },
          { id: "lifetime", label: "Lifetime XP", icon: Star },
          { id: "league", label: "League Leaderboard", icon: Shield },
          { id: "global", label: "Global", icon: Globe },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeLeaderboardTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveLeaderboardTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                isActive
                  ? "bg-indigo-600 text-white shadow-md"
                  : "bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/60"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}

        {/* Class selector filter */}
        <div className="ml-auto flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-slate-500" />
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold rounded-xl px-3 py-1.5 focus:outline-none"
          >
            <option value="all">Barcha Sinflar</option>
            {classesList.map(c => (
              <option key={c} value={c}>{c} Sinf</option>
            ))}
          </select>
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-extrabold border-b border-slate-200 tracking-wider">
              <tr>
                <th className="py-3.5 px-4 text-center w-16">Rank</th>
                <th className="py-3.5 px-4">O'quvchi</th>
                <th className="py-3.5 px-4">Sinf</th>
                <th className="py-3.5 px-4 text-center">Liga</th>
                <th className="py-3.5 px-4 text-center">Haftalik XP</th>
                <th className="py-3.5 px-4 text-center">Season XP</th>
                <th className="py-3.5 px-4 text-center">Lifetime XP</th>
                <th className="py-3.5 px-4 text-center">Streak</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold">
              {sortedList.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400 font-bold">
                    Hech qanday o'quvchi topilmadi
                  </td>
                </tr>
              ) : (
                sortedList.map((stu, index) => {
                  const rank = index + 1;
                  const lgMeta = LEAGUES_CONFIG[stu.league || "Bronze"];

                  return (
                    <tr
                      key={stu.id}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="py-3.5 px-4 text-center font-black">
                        {rank === 1 ? (
                          <span className="inline-flex items-center justify-center w-7 h-7 bg-amber-400 text-slate-950 rounded-full font-black text-xs shadow-md">
                            🥇 1
                          </span>
                        ) : rank === 2 ? (
                          <span className="inline-flex items-center justify-center w-7 h-7 bg-slate-300 text-slate-950 rounded-full font-black text-xs shadow-md">
                            🥈 2
                          </span>
                        ) : rank === 3 ? (
                          <span className="inline-flex items-center justify-center w-7 h-7 bg-amber-700 text-white rounded-full font-black text-xs shadow-md">
                            🥉 3
                          </span>
                        ) : (
                          <span className="text-slate-500 font-bold">#{rank}</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-slate-200 border border-slate-300 flex items-center justify-center text-xs font-bold text-slate-800 overflow-hidden shrink-0">
                            {stu.avatar ? (
                              <img src={stu.avatar} alt={stu.name} className="w-full h-full object-cover" />
                            ) : (
                              stu.name.charAt(0)
                            )}
                          </div>
                          <span className="font-extrabold text-slate-900 block leading-snug">
                            {stu.name}
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 font-bold text-slate-700">
                        {stu.grade}
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-black inline-flex items-center gap-1 ${lgMeta.badgeBg}`}>
                          <span>{lgMeta.icon}</span>
                          <span>{lgMeta.name}</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-center font-black text-indigo-700 text-sm">
                        +{stu.weeklyXP || 0}
                      </td>

                      <td className="py-3.5 px-4 text-center font-bold text-slate-800">
                        {stu.seasonXP || stu.activePoints || 0}
                      </td>

                      <td className="py-3.5 px-4 text-center font-black text-slate-900">
                        {stu.lifetimeXP || stu.activePoints || 0}
                      </td>

                      <td className="py-3.5 px-4 text-center font-black text-amber-600">
                        <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 px-2.5 py-0.5 rounded-full border border-amber-200">
                          <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                          <span>{stu.streak || 5} d</span>
                        </span>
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
