import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Users, Trophy, Shield, Plus, Sparkles, Award, Swords, ChevronRight, CheckCircle, Info, UserPlus } from "lucide-react";
import { Team, TeamCupMatch, Student } from "../../types";

interface TeamLeagueViewProps {
  teams: Team[];
  cupMatches: TeamCupMatch[];
  students: Student[];
  onCreateTeam?: (teamName: string, avatar: string) => void;
  onSelectStudent: (student: Student) => void;
}

export const TeamLeagueView: React.FC<TeamLeagueViewProps> = ({
  teams,
  cupMatches,
  students,
  onCreateTeam,
  onSelectStudent,
}) => {
  const [activeTab, setActiveTab] = useState<"league" | "cup">("league");
  const [showCreateTeamModal, setShowCreateTeamModal] = useState(false);
  const [newTeamName, setNewTeamName] = useState("");
  const [newTeamAvatar, setNewTeamAvatar] = useState("🏆");

  // Sort teams by average XP
  const sortedTeams = [...teams].sort((a, b) => b.averageXP - a.averageXP);

  const avatarsList = ["🏆", "📐", "🧪", "🔭", "⚙️", "🚀", "⚡", "👑", "🔥", "💎"];

  return (
    <div className="space-y-6">
      {/* Top Banner Navigation Header */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-6 text-white shadow-xl border border-indigo-200/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🏆</span>
            <div>
              <h2 className="font-display font-black text-xl md:text-2xl text-white tracking-wide">
                JAMOA LIGASI VA TURNIR KUBOGI (School League & Cup)
              </h2>
              <p className="text-xs text-indigo-200 font-medium">
                O'quvchilar 5-20 kishilik jamoalarga birikib bellashadi. O'rtacha XP hisoblanadi.
              </p>
            </div>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center bg-white/10 p-1.5 rounded-2xl border border-white/20 shrink-0">
          <button
            onClick={() => setActiveTab("league")}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "league"
                ? "bg-white text-slate-950 shadow-md"
                : "text-indigo-200 hover:text-white"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>School League</span>
          </button>
          <button
            onClick={() => setActiveTab("cup")}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "cup"
                ? "bg-amber-400 text-slate-950 shadow-md"
                : "text-indigo-200 hover:text-white"
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Team Cup Turniri</span>
          </button>
        </div>
      </div>

      {activeTab === "league" ? (
        <div className="space-y-6">
          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-slate-200/80 shadow-sm">
            <div>
              <h3 className="font-display font-extrabold text-sm text-slate-900">
                Maktab Jamoaviy Reytingi (Formula: Jamoa XP Yig'indisi ÷ A'zolar soni)
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Jamoadagi barcha o'quvchilar harakati birgalikda o'rtacha ballni tashkil etadi
              </p>
            </div>

            <button
              onClick={() => setShowCreateTeamModal(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-2 shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Yangi Jamoa Tuzish</span>
            </button>
          </div>

          {/* Teams Table Display (Top to Bottom Table like individual leagues) */}
          <div className="bg-white rounded-2xl md:rounded-3xl border border-slate-200 shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100/80 text-slate-500 uppercase text-[10px] font-extrabold border-b border-slate-200 tracking-wider">
                  <tr>
                    <th className="py-3 px-3 text-center w-12">O'rin</th>
                    <th className="py-3 px-3">Jamoa Nomi</th>
                    <th className="py-3 px-3">Kapitan</th>
                    <th className="py-3 px-3">Jamoa A'zolari</th>
                    <th className="py-3 px-3 text-center">O'rtacha XP</th>
                    <th className="py-3 px-3 text-center">Haftalik XP</th>
                    <th className="py-3 px-3 text-center">G'alabalar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-semibold">
                  {sortedTeams.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-10 text-center text-slate-400 font-bold">
                        Hozircha jamoalar mavjud emas
                      </td>
                    </tr>
                  ) : (
                    sortedTeams.map((team, rankIndex) => {
                      const teamMembers = students.filter((s) => team.memberIds.includes(s.id));
                      const captain = students.find((s) => s.id === team.captainId);
                      const rank = rankIndex + 1;

                      return (
                        <tr
                          key={team.id}
                          className="transition-colors hover:bg-slate-50/80"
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

                          {/* Team Name & Avatar */}
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-base shadow-xs shrink-0">
                                {team.avatar || "🏆"}
                              </div>
                              <div>
                                <span className="font-extrabold text-slate-900 block leading-tight text-xs">
                                  {team.name}
                                </span>
                                <span className="text-[10px] text-slate-500 font-medium">
                                  {teamMembers.length} nafar a'zo
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Captain Name */}
                          <td className="py-3 px-3 text-slate-800 font-bold text-xs">
                            <span className="bg-slate-100 text-indigo-950 px-2 py-0.5 rounded-md text-[11px]">
                              👑 {team.captainName || captain?.name || "Biriktirilmagan"}
                            </span>
                          </td>

                          {/* Team Members Chips List */}
                          <td className="py-3 px-3">
                            <div className="flex flex-wrap gap-1 max-w-xs md:max-w-md">
                              {teamMembers.map((member) => (
                                <span
                                  key={member.id}
                                  className="bg-slate-100 text-slate-800 text-[11px] font-bold px-2 py-0.5 rounded-lg transition-colors inline-flex items-center gap-1"
                                  title={`${member.name}: ${member.weeklyXP || 0} XP`}
                                >
                                  <span>{member.name}</span>
                                  <span className="text-[10px] text-indigo-600 font-black">
                                    ({member.weeklyXP || 0})
                                  </span>
                                </span>
                              ))}
                            </div>
                          </td>

                          {/* Average XP */}
                          <td className="py-3 px-3 text-center font-black text-indigo-700 text-xs">
                            {team.averageXP} XP
                          </td>

                          {/* Weekly XP */}
                          <td className="py-3 px-3 text-center font-bold text-slate-800 text-xs">
                            +{team.weeklyXP || 0}
                          </td>

                          {/* Wins */}
                          <td className="py-3 px-3 text-center font-bold text-amber-700 text-xs">
                            <span className="bg-amber-50 text-amber-900 border border-amber-200 px-2 py-0.5 rounded-md text-[11px] font-black">
                              🏆 {team.wins || 5} ta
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
      ) : (
        /* TEAM CUP TOURNAMENT BRACKET VIEW */
        <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/80 p-6 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <h3 className="font-display font-extrabold text-base text-slate-900 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <span>TEAM CUP TURNIRI — Single Elimination Format</span>
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                32 → 16 → 8 → 4 → Semi-Final → Final → Champion Trophy
              </p>
            </div>

            <div className="bg-amber-100 text-amber-900 px-3.5 py-1.5 rounded-2xl border border-amber-300 font-extrabold text-xs flex items-center gap-2 shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>G'olib Jamoa: Al-Xorazmiy Zukkolari 🏆</span>
            </div>
          </div>

          {/* Interactive Bracket Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
            {/* Round 1: Semi-Finals */}
            <div className="space-y-4">
              <div className="bg-indigo-50 border border-indigo-200 p-2.5 rounded-xl text-center text-xs font-extrabold text-indigo-900 uppercase tracking-wider">
                1/2 YARIM FINAL MATCHLARI
              </div>

              {cupMatches.filter(m => m.round === "4").map(match => (
                <div key={match.id} className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 space-y-3 shadow-sm">
                  <div className="flex justify-between items-center text-[10px] font-extrabold text-slate-400">
                    <span>{match.date}</span>
                    <span className="text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-md">YAKUNLANGAN</span>
                  </div>

                  <div className="space-y-2">
                    <div className={`flex justify-between items-center p-2 rounded-xl text-xs font-black ${
                      match.winnerId === match.team1Id ? "bg-amber-100 text-amber-950 border border-amber-300" : "bg-white text-slate-700"
                    }`}>
                      <span>{match.team1Name}</span>
                      <span className="text-sm font-black">{match.team1Score} XP</span>
                    </div>

                    <div className={`flex justify-between items-center p-2 rounded-xl text-xs font-black ${
                      match.winnerId === match.team2Id ? "bg-amber-100 text-amber-950 border border-amber-300" : "bg-white text-slate-700"
                    }`}>
                      <span>{match.team2Name}</span>
                      <span className="text-sm font-black">{match.team2Score} XP</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Round 2: Final Match */}
            <div className="space-y-4">
              <div className="bg-amber-50 border border-amber-300 p-2.5 rounded-xl text-center text-xs font-extrabold text-amber-950 uppercase tracking-wider">
                FINAL TUSHUVI
              </div>

              {cupMatches.filter(m => m.round === "Final").map(match => (
                <div key={match.id} className="bg-gradient-to-b from-amber-500/10 to-indigo-500/10 border-2 border-amber-400 rounded-2xl p-5 space-y-4 shadow-md relative">
                  <div className="flex justify-between items-center text-[10px] font-extrabold text-amber-900">
                    <span>{match.date}</span>
                    <span className="bg-amber-400 text-slate-950 px-2 py-0.5 rounded-md font-black">CHAMPION MATCH</span>
                  </div>

                  <div className="space-y-2.5">
                    <div className={`flex justify-between items-center p-3 rounded-2xl text-xs font-black shadow-sm ${
                      match.winnerId === match.team1Id ? "bg-amber-300 text-slate-950 border-2 border-amber-400" : "bg-white text-slate-800"
                    }`}>
                      <span>🏆 {match.team1Name}</span>
                      <span className="text-base font-black">{match.team1Score} XP</span>
                    </div>

                    <div className="text-center font-black text-[10px] text-slate-400 uppercase">VS</div>

                    <div className={`flex justify-between items-center p-3 rounded-2xl text-xs font-black shadow-sm ${
                      match.winnerId === match.team2Id ? "bg-amber-300 text-slate-950 border-2 border-amber-400" : "bg-white text-slate-800"
                    }`}>
                      <span>{match.team2Name}</span>
                      <span className="text-base font-black">{match.team2Score} XP</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Trophy Winner Spotlight */}
            <div className="space-y-4">
              <div className="bg-amber-400 text-slate-950 p-2.5 rounded-xl text-center text-xs font-black uppercase tracking-wider shadow-md">
                2-SEASON CHAMPION CUP G'OLIBI
              </div>

              <div className="bg-gradient-to-tr from-amber-200 via-amber-300 to-yellow-400 border-2 border-amber-500 rounded-3xl p-6 text-center space-y-3 shadow-xl">
                <span className="text-6xl block">🏆</span>
                <h3 className="font-display font-black text-lg text-slate-950">
                  Al-Xorazmiy Zukkolari
                </h3>
                <p className="text-xs text-amber-950 font-bold">
                  Barcha a'zolarga +500 XP va "Champion Cup 2026" maxsus oltin kubogi va sertifikatlari topshirildi!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CREATE TEAM MODAL */}
      {showCreateTeamModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 border-2 border-indigo-100 shadow-2xl">
            <h3 className="font-display font-black text-lg text-slate-900">
              Yangi Jamoa Tuzish
            </h3>
            <p className="text-xs text-slate-500">
              Jamoangiz uchun nom va emojini tanlang. Siz kapitan bo'lasiz.
            </p>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-extrabold text-slate-700 block mb-1">Jamoa Nomi:</label>
                <input
                  type="text"
                  value={newTeamName}
                  onChange={(e) => setNewTeamName(e.target.value)}
                  placeholder="Masalan: Ibn Sino Vorislari..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-extrabold text-slate-700 block mb-1">Jamoa Emojisi:</label>
                <div className="flex flex-wrap gap-2">
                  {avatarsList.map((av) => (
                    <button
                      key={av}
                      type="button"
                      onClick={() => setNewTeamAvatar(av)}
                      className={`w-9 h-9 rounded-xl text-lg flex items-center justify-center border cursor-pointer transition-all ${
                        newTeamAvatar === av ? "bg-indigo-600 text-white border-indigo-600 shadow-md" : "bg-slate-50 border-slate-200"
                      }`}
                    >
                      {av}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowCreateTeamModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
              >
                Bekor qilish
              </button>
              <button
                onClick={() => {
                  if (newTeamName.trim() && onCreateTeam) {
                    onCreateTeam(newTeamName.trim(), newTeamAvatar);
                    setShowCreateTeamModal(false);
                    setNewTeamName("");
                  }
                }}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-md cursor-pointer"
              >
                Jamoani Yaratish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
