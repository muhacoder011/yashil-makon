import React, { useState } from "react";
import { X, Send, Shield, Users, Sparkles, CheckCircle2 } from "lucide-react";
import { LeagueType, Student, Team } from "../../types";
import { LeagueIcon } from "./LeagueIcon";

interface JoinLeagueRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  students: Student[];
  teams: Team[];
  currentUserStudentId?: string;
  onSubmitRequest: (requestData: {
    targetType: "league" | "team";
    targetName: string;
    reason: string;
  }) => void;
}

export const JoinLeagueRequestModal: React.FC<JoinLeagueRequestModalProps> = ({
  isOpen,
  onClose,
  students,
  teams,
  currentUserStudentId,
  onSubmitRequest,
}) => {
  const [targetType, setTargetType] = useState<"league" | "team">("league");
  const [selectedLeague, setSelectedLeague] = useState<LeagueType>("Gold");
  const [selectedTeamId, setSelectedTeamId] = useState<string>(teams[0]?.id || "");
  const [reason, setReason] = useState<string>("");

  if (!isOpen) return null;

  const currentUser = students.find((s) => s.id === currentUserStudentId) || students[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetName =
      targetType === "league"
        ? `${selectedLeague} League`
        : teams.find((t) => t.id === selectedTeamId)?.name || "Jamoa";

    onSubmitRequest({
      targetType,
      targetName,
      reason: reason || "Faol o'quvchi sifatida yuqori natijalar ko'rsatish niyatidaman.",
    });

    setReason("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-md">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-black text-base text-white">
                Qo'shilish So'rovi Yuborish
              </h3>
              <p className="text-xs text-indigo-200 font-medium">
                Liga yoki Jamoaga a'zo bo'lish uchun ariza topshirish
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Student Info Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-800 font-black text-sm">
              {currentUser?.name?.substring(0, 2).toUpperCase() || "O'Q"}
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-xs">{currentUser?.name}</h4>
              <p className="text-[10px] text-slate-500 font-semibold">
                Sinf: {currentUser?.grade} • Joriy Liga: <span className="text-indigo-600 font-bold">{currentUser?.league || "Bronze"}</span> • {currentUser?.activePoints || 0} XP
              </p>
            </div>
          </div>

          {/* Target Type Switch Tabs */}
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold uppercase text-slate-600 block tracking-wider">
              So'rov Turi:
            </label>
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-2xl">
              <button
                type="button"
                onClick={() => setTargetType("league")}
                className={`py-2 px-3 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  targetType === "league"
                    ? "bg-white text-indigo-700 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Shield className="w-4 h-4" />
                <span>Ligaga O'tish</span>
              </button>
              <button
                type="button"
                onClick={() => setTargetType("team")}
                className={`py-2 px-3 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  targetType === "team"
                    ? "bg-white text-indigo-700 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Jamoaga Qo'shilish</span>
              </button>
            </div>
          </div>

          {/* Target Selection Dropdown */}
          {targetType === "league" ? (
            <div className="space-y-1.5">
              <label className="text-xs font-extrabold uppercase text-slate-600 block tracking-wider">
                Tanlanayotgan Liga:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(["Bronze", "Silver", "Gold", "Diamond", "Elite", "Master"] as LeagueType[]).map(
                  (lg) => (
                    <button
                      key={lg}
                      type="button"
                      onClick={() => setSelectedLeague(lg)}
                      className={`p-2.5 rounded-xl border text-xs font-black flex items-center gap-2 transition-all cursor-pointer ${
                        selectedLeague === lg
                          ? "bg-indigo-50 border-indigo-500 text-indigo-900 shadow-xs ring-2 ring-indigo-500/20"
                          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <LeagueIcon type={lg} className="w-4 h-4 shrink-0" />
                      <span>{lg}</span>
                    </button>
                  )
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-1.5">
              <label className="text-xs font-extrabold uppercase text-slate-600 block tracking-wider">
                Tanlanayotgan Jamoa:
              </label>
              <select
                value={selectedTeamId}
                onChange={(e) => setSelectedTeamId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-900 focus:outline-none focus:border-indigo-500"
              >
                {teams.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} (Kapitan: {t.captainName})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Reason Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold uppercase text-slate-600 block tracking-wider">
              Izoh / Maqsad (Motivatsiya):
            </label>
            <textarea
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Nima uchun bu liga/jamoaga qo'shilmoqchisiz? Izoh qoldiring..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black transition-all cursor-pointer shadow-md flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>So'rovni Yuborish</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
