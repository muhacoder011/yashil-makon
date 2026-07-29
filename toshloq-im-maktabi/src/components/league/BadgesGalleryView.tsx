import React, { useState } from "react";
import { Award, Lock, CheckCircle2, Sparkles, Search, Filter, ShieldCheck, Flame, Star, Trophy } from "lucide-react";
import { ALL_BADGES, BadgeMeta } from "../../lib/leagueHelper";
import { Student } from "../../types";

interface BadgesGalleryViewProps {
  currentStudent?: Student;
  allStudents?: Student[];
  onGrantBadge?: (badgeId: string) => void;
  isAdmin?: boolean;
}

export const BadgesGalleryView: React.FC<BadgesGalleryViewProps> = ({
  currentStudent,
  onGrantBadge,
  isAdmin = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("Barchasi");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<"all" | "unlocked" | "locked">("all");
  const [selectedBadge, setSelectedBadge] = useState<BadgeMeta | null>(null);

  const unlockedSet = new Set(currentStudent?.badges || []);

  const categories = [
    { id: "Barchasi", label: "Barcha Badgelar", icon: "🎖️" },
    { id: "Easy", label: "🟢 Easy (10)", icon: "🌱" },
    { id: "Medium", label: "🔵 Medium (10)", icon: "🥈" },
    { id: "Hard", label: "🟣 Hard (7)", icon: "💎" },
    { id: "Legendary", label: "🟡 Legendary (3)", icon: "🌟" },
    { id: "Special", label: "⭐ Special/Admin (5)", icon: "👑" },
  ];

  const filteredBadges = ALL_BADGES.filter((badge) => {
    const matchesCat = selectedCategory === "Barchasi" || badge.category === selectedCategory;
    const matchesSearch =
      badge.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      badge.description.toLowerCase().includes(searchTerm.toLowerCase());

    const isUnlocked = unlockedSet.has(badge.id);
    let matchesStatus = true;
    if (statusFilter === "unlocked") matchesStatus = isUnlocked;
    if (statusFilter === "locked") matchesStatus = !isUnlocked;

    return matchesCat && matchesSearch && matchesStatus;
  });

  const totalUnlocked = ALL_BADGES.filter((b) => unlockedSet.has(b.id)).length;
  const progressPercent = Math.round((totalUnlocked / ALL_BADGES.length) * 100);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-900 rounded-3xl p-6 text-white shadow-xl border border-indigo-200/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 rounded-2xl p-1 shadow-lg shrink-0 flex items-center justify-center text-slate-950">
            <Award className="w-8 h-8 text-slate-950" />
          </div>
          <div>
            <h2 className="font-display font-black text-xl md:text-2xl text-white tracking-wide flex items-center gap-2">
              <span>BADGELAR PLATFORMASI VA YUTUQLAR (30+ Badges)</span>
            </h2>
            <p className="text-xs text-indigo-200 font-medium mt-0.5">
              Platformadagi testlar, streaklar, ligalar hamda admin mukofotlari nishonlari
            </p>
          </div>
        </div>

        {/* Progress Badge */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl w-full md:w-auto shrink-0 flex items-center gap-4">
          <div>
            <div className="text-[10px] uppercase font-bold text-indigo-300">Yutug'ingiz Darajasi</div>
            <div className="text-lg font-black text-amber-300">
              {totalUnlocked} / {ALL_BADGES.length} Badge ({progressPercent}%)
            </div>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-amber-400 flex items-center justify-center font-black text-xs text-white bg-slate-900/80">
            {progressPercent}%
          </div>
        </div>
      </div>

      {/* Category Tabs & Search Bar */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/80 p-5 shadow-lg space-y-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Search & Status Filter */}
          <div className="flex items-center gap-2 w-full lg:w-auto shrink-0">
            <div className="relative flex-1 lg:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Badgelarni izlash..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-100 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none"
            >
              <option value="all">Barchasi</option>
              <option value="unlocked">Ochilganlar ✅</option>
              <option value="locked">Qulflanganlar 🔒</option>
            </select>
          </div>
        </div>

        {/* Badges Grid Display */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pt-2">
          {filteredBadges.map((badge) => {
            const isUnlocked = unlockedSet.has(badge.id);

            let borderStyle = "border-slate-200 bg-slate-50/70";
            if (isUnlocked) {
              if (badge.category === "Legendary") {
                borderStyle = "border-amber-400 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 shadow-md ring-1 ring-amber-300";
              } else if (badge.category === "Special") {
                borderStyle = "border-indigo-300 bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 shadow-md";
              } else if (badge.category === "Hard") {
                borderStyle = "border-purple-300 bg-purple-50/60 shadow-xs";
              } else if (badge.category === "Medium") {
                borderStyle = "border-sky-300 bg-sky-50/60 shadow-xs";
              } else {
                borderStyle = "border-emerald-300 bg-emerald-50/60 shadow-xs";
              }
            }

            return (
              <div
                key={badge.id}
                onClick={() => setSelectedBadge(badge)}
                className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-3 relative overflow-hidden group hover:-translate-y-1 ${borderStyle} ${
                  !isUnlocked ? "opacity-60 grayscale-[0.5]" : ""
                }`}
              >
                {/* Category Ribbon */}
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${badge.badgeBg}`}>
                    {badge.category}
                  </span>

                  {isUnlocked ? (
                    <span className="flex items-center gap-1 text-[10px] font-extrabold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Ochilgan</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] font-extrabold text-slate-500 bg-slate-200 px-2 py-0.5 rounded-full">
                      <Lock className="w-3 h-3" />
                      <span>Qulf</span>
                    </span>
                  )}
                </div>

                {/* Badge Icon & Title */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 shadow-md transition-transform group-hover:scale-110 ${
                      isUnlocked
                        ? "bg-white border border-slate-200"
                        : "bg-slate-200 border border-slate-300 text-slate-400"
                    }`}
                  >
                    {badge.icon}
                  </div>

                  <div>
                    <h4 className="font-display font-black text-xs text-slate-900 leading-snug">
                      {badge.title}
                    </h4>
                    <p className="text-[11px] text-slate-600 line-clamp-2 mt-0.5 font-medium leading-tight">
                      {badge.description}
                    </p>
                  </div>
                </div>

                {/* Footer Admin / Action Indicator */}
                {isAdmin && onGrantBadge && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onGrantBadge(badge.id);
                    }}
                    className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-bold text-[10px] py-1.5 px-3 rounded-xl transition-colors flex items-center justify-center gap-1"
                  >
                    <Award className="w-3 h-3" />
                    <span>{isUnlocked ? "Qaytadan topshirish" : "O'quvchiga Topshirish"}</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* BADGE DETAIL MODAL */}
      {selectedBadge && (
        <div className="fixed inset-0 z-[110] bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="text-center space-y-3">
              <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-amber-300 via-yellow-200 to-amber-500 p-1 shadow-xl flex items-center justify-center text-5xl">
                <div className="w-full h-full bg-white rounded-[22px] flex items-center justify-center">
                  {selectedBadge.icon}
                </div>
              </div>

              <div>
                <span className={`text-[10px] font-black px-3 py-1 rounded-full border uppercase ${selectedBadge.badgeBg}`}>
                  {selectedBadge.category} Badge
                </span>
                <h3 className="font-display font-black text-xl text-slate-950 mt-2">
                  {selectedBadge.title}
                </h3>
                <p className="text-xs text-slate-600 font-medium mt-1 leading-relaxed">
                  {selectedBadge.description}
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs space-y-2">
              <div className="flex justify-between items-center text-slate-700 font-bold">
                <span>Holati:</span>
                {unlockedSet.has(selectedBadge.id) ? (
                  <span className="text-emerald-600 font-black flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Qo'lga kiritilgan
                  </span>
                ) : (
                  <span className="text-slate-500 font-black flex items-center gap-1">
                    <Lock className="w-4 h-4" /> Hali ochilmagan
                  </span>
                )}
              </div>

              <div className="flex justify-between items-center text-slate-700 font-bold">
                <span>Kategoriyasi:</span>
                <span className="text-indigo-600 font-extrabold">{selectedBadge.category}</span>
              </div>
            </div>

            <div className="flex gap-2">
              {isAdmin && onGrantBadge && (
                <button
                  onClick={() => {
                    onGrantBadge(selectedBadge.id);
                    setSelectedBadge(null);
                  }}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs py-3 rounded-xl shadow-md cursor-pointer transition-all flex items-center justify-center gap-1.5"
                >
                  <Award className="w-4 h-4" />
                  <span>O'quvchiga Berish</span>
                </button>
              )}

              <button
                onClick={() => setSelectedBadge(null)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs py-3 rounded-xl transition-all cursor-pointer"
              >
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
