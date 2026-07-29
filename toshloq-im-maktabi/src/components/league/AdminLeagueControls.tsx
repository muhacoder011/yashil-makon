import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Shield, Sparkles, RotateCcw, Award, Plus, Minus, ArrowUpRight, ArrowDownRight, RefreshCw, CheckCircle2 } from "lucide-react";
import { Student, LeagueType } from "../../types";
import { LEAGUES_CONFIG, ALL_BADGES, getZoneForStudent } from "../../lib/leagueHelper";

interface AdminLeagueControlsProps {
  students: Student[];
  onUpdateStudents: (updatedStudents: Student[]) => void;
  onAddNotification: (title: string, message: string, type: any) => void;
  triggerToast: (msg: string, type?: "success" | "info" | "warning" | "error") => void;
}

export const AdminLeagueControls: React.FC<AdminLeagueControlsProps> = ({
  students,
  onUpdateStudents,
  onAddNotification,
  triggerToast,
}) => {
  const [selectedStudentId, setSelectedStudentId] = useState<string>(students[0]?.id || "");
  const [xpAmount, setXpAmount] = useState<number>(100);
  const [xpReason, setXpReason] = useState<string>("Olimpiada natijasi va faolligi uchun");
  const [manualLeague, setManualLeague] = useState<LeagueType>("Gold");
  const [selectedBadge, setSelectedBadge] = useState<string>(ALL_BADGES[0].id);

  const selectedStudent = students.find(s => s.id === selectedStudentId);

  // Function to run Weekly League Promotion & Relegation Update
  const runWeeklyPromotionRelegation = () => {
    let updatedList = [...students];

    // Process each league
    const leagues: LeagueType[] = ["Bronze", "Silver", "Gold", "Diamond", "Elite", "Master"];
    let promoCountTotal = 0;
    let relegCountTotal = 0;

    const newLeagueAssignments: Record<string, LeagueType> = {};

    leagues.forEach((lg) => {
      const inLeague = updatedList
        .filter(s => (s.league || "Bronze") === lg)
        .sort((a, b) => (b.weeklyXP || b.activePoints || 0) - (a.weeklyXP || a.activePoints || 0));

      const totalInLg = inLeague.length;

      inLeague.forEach((stu, index) => {
        const zone = getZoneForStudent(index, totalInLg, lg);

        if (zone === "promotion") {
          if (lg === "Bronze") newLeagueAssignments[stu.id] = "Silver";
          else if (lg === "Silver") newLeagueAssignments[stu.id] = "Gold";
          else if (lg === "Gold") newLeagueAssignments[stu.id] = "Diamond";
          else if (lg === "Diamond") newLeagueAssignments[stu.id] = "Elite";
          else if (lg === "Elite") newLeagueAssignments[stu.id] = "Master";
          else if (lg === "Master") newLeagueAssignments[stu.id] = "Master"; // Earns Champion Badge

          if (lg !== "Master") promoCountTotal++;
        } else if (zone === "relegation") {
          if (lg === "Silver") newLeagueAssignments[stu.id] = "Bronze";
          else if (lg === "Gold") newLeagueAssignments[stu.id] = "Silver";
          else if (lg === "Diamond") newLeagueAssignments[stu.id] = "Gold";
          else if (lg === "Elite") newLeagueAssignments[stu.id] = "Diamond";
          else if (lg === "Master") newLeagueAssignments[stu.id] = "Elite";

          relegCountTotal++;
        } else {
          newLeagueAssignments[stu.id] = lg;
        }
      });
    });

    // Apply new leagues, add to history, reset weekly XP
    const finalStudents = updatedList.map((stu) => {
      const oldLeague = stu.league || "Bronze";
      const newLg = newLeagueAssignments[stu.id] || oldLeague;

      const promoHist = [...(stu.promotionHistory || [])];
      const relegHist = [...(stu.relegationHistory || [])];
      const badges = [...(stu.badges || [])];

      if (newLg !== oldLeague) {
        const lOrder = { Bronze: 1, Silver: 2, Gold: 3, Diamond: 4, Elite: 5, Master: 6 };
        if (lOrder[newLg] > lOrder[oldLeague]) {
          promoHist.push({ date: "Hozir", fromLeague: oldLeague, toLeague: newLg });
          if (!badges.includes("Top 10")) badges.push("Top 10");
        } else {
          relegHist.push({ date: "Hozir", fromLeague: oldLeague, toLeague: newLg });
        }
      }

      if (newLg === "Master" && !badges.includes("Champion")) {
        badges.push("Champion");
      }

      return {
        ...stu,
        league: newLg,
        weeklyXP: 0, // Reset Weekly XP for new week
        promotionHistory: promoHist,
        relegationHistory: relegHist,
        badges,
      };
    });

    onUpdateStudents(finalStudents);

    // Fire celebration confetti
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
      });
    } catch (e) {}

    onAddNotification(
      "Liga Reytingi Yangilandi!",
      `${promoCountTotal} nafar o'quvchi yuqori ligaga ko'tarildi va haftalik XP 0 ga qayta tiklandi!`,
      "promotion"
    );

    triggerToast(
      `Haftalik ligalar yangilandi! ${promoCountTotal} ta ko'tarilish, ${relegCountTotal} ta tushish amalga oshirildi.`,
      "success"
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-6 text-white shadow-xl border border-indigo-200/20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl">⚙️</span>
          <div>
            <h2 className="font-display font-black text-xl md:text-2xl text-white tracking-wide">
              DIREKTOR VA ADMIN LIGA BOSHQARUV PANELI
            </h2>
            <p className="text-xs text-indigo-200 font-medium">
              XP berish/ayirish, ligani qo'lda ko'chirish, badge berish hamda haftalik ko'tarilish/tushish tsiklini ishga tushirish
            </p>
          </div>
        </div>
      </div>

      {/* Main Admin Actions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. WEEKLY PROMOTION & RELEGATION ENGINE */}
        <div className="bg-gradient-to-br from-amber-500/10 via-indigo-500/10 to-slate-900/5 rounded-3xl border-2 border-amber-300 p-6 shadow-xl space-y-4 relative">
          <div className="flex items-center justify-between border-b border-amber-200 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-600" />
              <h3 className="font-display font-black text-base text-slate-900">
                HAFTALIK LIGA REYTINGINI YANGILASH (PROMOTION ENGINE)
              </h3>
            </div>
            <span className="bg-amber-400 text-slate-950 font-black text-[10px] px-2.5 py-0.5 rounded-full uppercase">
              Yakshanba 23:59
            </span>
          </div>

          <p className="text-xs text-slate-700 font-medium leading-relaxed">
            Ushbu tugma bosilganda tizim avtomatik ravishda barcha 6 liga a'zolarini hisoblab, tegishli o'quvchilarni yuqori ligaga ko'taradi yoki quyiga tushiradi. Haftalik XP resurslari 0 ga tenglashtiriladi.
          </p>

          <button
            onClick={runWeeklyPromotionRelegation}
            className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 hover:from-amber-600 hover:to-rose-700 text-white font-black text-sm py-4 px-6 rounded-2xl shadow-lg transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            <span>Haftalik Promotion & Relegation'ni Bajarish (XP 0 ga Tiklash)</span>
          </button>
        </div>

        {/* 2. INDIVIDUAL STUDENT XP & LEAGUE EDIT */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/80 p-6 shadow-xl space-y-4">
          <h3 className="font-display font-extrabold text-sm text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
            <Shield className="w-4 h-4 text-indigo-600" />
            <span>O'quvchiga Beg'araz XP yoki Badge Berish</span>
          </h3>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-extrabold text-slate-700 block mb-1">O'quvchini Tanlang:</label>
              <select
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900 focus:outline-none"
              >
                {students.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.grade}) — Hozirgi Liga: {s.league || "Bronze"}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-extrabold text-slate-700 block mb-1">XP Miqdori (+ / -):</label>
                <input
                  type="number"
                  value={xpAmount}
                  onChange={(e) => setXpAmount(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-bold focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-extrabold text-slate-700 block mb-1">Manbalik Sababi:</label>
                <input
                  type="text"
                  value={xpReason}
                  onChange={(e) => setXpReason(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-bold focus:outline-none"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                onClick={() => {
                  if (!selectedStudent) return;
                  const newXp = (selectedStudent.weeklyXP || 0) + xpAmount;
                  const newSeason = (selectedStudent.seasonXP || 0) + xpAmount;
                  const newLife = (selectedStudent.lifetimeXP || 0) + xpAmount;

                  const updated = students.map(s =>
                    s.id === selectedStudentId
                      ? {
                          ...s,
                          weeklyXP: Math.max(0, newXp),
                          seasonXP: Math.max(0, newSeason),
                          lifetimeXP: Math.max(0, newLife),
                          history: [
                            { date: "Hozir", action: `Admin bonus: ${xpReason}`, xpChange: xpAmount },
                            ...(s.history || []),
                          ],
                        }
                      : s
                  );
                  onUpdateStudents(updated);
                  triggerToast(`${selectedStudent.name}ga ${xpAmount} XP berildi!`, "success");
                }}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-md cursor-pointer transition-all flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>XP Biriktirish</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
