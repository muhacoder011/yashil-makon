import React, { useState, useEffect } from "react";
import { Shield, Trophy, Users, Globe, Calendar, TrendingUp, Bell, Settings, Award, Sparkles, UserPlus } from "lucide-react";
import { Student, Team, TeamCupMatch, SeasonHistoryEntry, LeagueNotification } from "../../types";
import {
  ensureStudentLeagueDefaults,
  generateInitialTeams,
  generateInitialCupMatches,
  generateInitialSeasonHistory,
} from "../../lib/leagueHelper";

import { LeaguePage } from "./LeaguePage";
import { TeamLeagueView } from "./TeamLeagueView";
import { LeaderboardsView } from "./LeaderboardsView";
import { SeasonView } from "./SeasonView";
import { AnalyticsView } from "./AnalyticsView";
import { NotificationsView } from "./NotificationsView";
import { AdminLeagueControls } from "./AdminLeagueControls";
import { PlayerProfileModal } from "./PlayerProfileModal";
import { BadgesGalleryView } from "./BadgesGalleryView";
import { JoinLeagueRequestModal } from "./JoinLeagueRequestModal";

interface LeagueSystemHubProps {
  initialStudents: Student[];
  onUpdateStudentsList?: (students: Student[]) => void;
  currentUserStudentId?: string;
  isAdminView?: boolean;
}

export const LeagueSystemHub: React.FC<LeagueSystemHubProps> = ({
  initialStudents,
  onUpdateStudentsList,
  currentUserStudentId,
  isAdminView = false,
}) => {
  const [activeTab, setActiveTab] = useState<
    "leagues" | "badges" | "teams" | "leaderboard" | "season" | "analytics" | "notifications" | "admin"
  >("leagues");

  // Load state from localStorage or initialize
  const [students, setStudents] = useState<Student[]>(() => {
    const prepared = initialStudents.map((s, idx) => ensureStudentLeagueDefaults(s, idx));
    return prepared;
  });

  const [teams, setTeams] = useState<Team[]>(() => {
    try {
      const saved = localStorage.getItem("toshloq_league_teams");
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return generateInitialTeams(students);
  });

  const [cupMatches, setCupMatches] = useState<TeamCupMatch[]>(() => {
    try {
      const saved = localStorage.getItem("toshloq_league_cup_matches");
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return generateInitialCupMatches(teams);
  });

  const [seasonHistory, setSeasonHistory] = useState<SeasonHistoryEntry[]>(() => {
    try {
      const saved = localStorage.getItem("toshloq_league_season_history");
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return generateInitialSeasonHistory();
  });

  const [notifications, setNotifications] = useState<LeagueNotification[]>(() => {
    try {
      const saved = localStorage.getItem("toshloq_league_notifications");
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [
      {
        id: "notif_1",
        studentId: currentUserStudentId || "stu_1",
        title: "🔥 Gold Ligaga Ko'tarildingiz!",
        message: "O'tgan haftadagi faoliyatingiz uchun Gold League reytingidan joy oldingiz. Tabriklaymiz!",
        type: "promotion",
        date: "Bugun, 08:30",
        read: false,
      },
      {
        id: "notif_2",
        studentId: currentUserStudentId || "stu_1",
        title: "🏆 Team Cup Turniri Yakunlandi",
        message: "Sizning 'Al-Xorazmiy Zukkolari' jamoangiz turnir chempioni bo'ldi!",
        type: "cup",
        date: "Kecha, 22:00",
        read: false,
      },
    ];
  });

  const [selectedStudentForModal, setSelectedStudentForModal] = useState<Student | null>(null);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<{ message: string; type: string } | null>(null);

  const triggerToast = (message: string, type: "success" | "info" | "warning" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleJoinRequestSubmitted = (requestData: {
    targetType: "league" | "team";
    targetName: string;
    reason: string;
  }) => {
    const newNotif: LeagueNotification = {
      id: "req_" + Date.now(),
      studentId: currentUserStudentId || "stu_1",
      title: `📩 ${requestData.targetType === "league" ? "Liga" : "Jamoa"}ga Qo'shilish So'rovi`,
      message: `Maqsadingiz: ${requestData.targetName}. Sabab: ${requestData.reason}. Holati: Kutilmoqda`,
      type: "promotion",
      date: "Hozirgina",
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
    triggerToast(`🚀 ${requestData.targetName} bo'yicha so'rovingiz muvaffaqiyatli yuborildi!`, "success");
  };

  // Sync back to parent if updated
  useEffect(() => {
    if (onUpdateStudentsList) {
      onUpdateStudentsList(students);
    }
    try {
      localStorage.setItem("toshloq_league_teams", JSON.stringify(teams));
      localStorage.setItem("toshloq_league_cup_matches", JSON.stringify(cupMatches));
      localStorage.setItem("toshloq_league_season_history", JSON.stringify(seasonHistory));
      localStorage.setItem("toshloq_league_notifications", JSON.stringify(notifications));
    } catch (e) {}
  }, [students, teams, cupMatches, seasonHistory, notifications]);

  // Handle adding custom notifications
  const handleAddNotification = (title: string, message: string, type: any) => {
    const newNotif: LeagueNotification = {
      id: "notif_" + Date.now(),
      studentId: currentUserStudentId || "all",
      title,
      message,
      type,
      date: "Hozir",
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Handle creating a new team
  const handleCreateTeam = (teamName: string, avatar: string) => {
    const newTeam: Team = {
      id: "team_" + Date.now(),
      name: teamName,
      avatar,
      captainId: currentUserStudentId || "stu_1",
      captainName: students.find(s => s.id === currentUserStudentId)?.name || "Murodov Akmal",
      memberIds: [currentUserStudentId || "stu_1"],
      membersCount: 1,
      averageXP: 320,
      weeklyXP: 320,
      wins: 0,
      leagueRank: teams.length + 1,
    };
    setTeams(prev => [newTeam, ...prev]);
    triggerToast(`'${teamName}' jamoasi muvaffaqiyatli yaratildi!`, "success");
  };

  // Handle Awarding XP to student in Modal
  const handleAwardXp = (studentId: string, amount: number, reason: string) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id === studentId) {
          const updatedWeekly = (s.weeklyXP || 0) + amount;
          const updatedSeason = (s.seasonXP || 0) + amount;
          const updatedLifetime = (s.lifetimeXP || 0) + amount;
          const newHistory = [
            { date: "Hozir", action: reason, xpChange: amount },
            ...(s.history || []),
          ];

          const updatedStu = {
            ...s,
            weeklyXP: updatedWeekly,
            seasonXP: updatedSeason,
            lifetimeXP: updatedLifetime,
            history: newHistory,
          };

          if (selectedStudentForModal?.id === studentId) {
            setSelectedStudentForModal(updatedStu);
          }
          return updatedStu;
        }
        return s;
      })
    );
    triggerToast(`O'quvchiga +${amount} XP biriktirildi!`, "success");
  };

  // Handle Granting Badge to student in Modal
  const handleGrantBadge = (studentId: string, badgeId: string) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id === studentId) {
          const badges = [...(s.badges || [])];
          if (!badges.includes(badgeId)) badges.push(badgeId);

          const updatedStu = { ...s, badges };
          if (selectedStudentForModal?.id === studentId) {
            setSelectedStudentForModal(updatedStu);
          }
          return updatedStu;
        }
        return s;
      })
    );
    triggerToast(`O'quvchiga '${badgeId}' badge'i topshirildi!`, "success");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-3 md:p-6 space-y-6">
      {/* Toast Alert */}
      {toast && (
        <div className="fixed top-5 right-5 z-[100] bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-amber-400 font-bold text-xs flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-400" />
          <span>{toast.message}</span>
        </div>
      )}

      {/* TOP GLASSMORPHISM NAVIGATION TABS */}
      <div className="bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-2xl md:rounded-3xl p-2.5 md:p-3 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-3 relative z-40">
        <div className="flex items-center gap-3 px-1">
          <div className="w-9 h-9 bg-gradient-to-tr from-amber-400 via-indigo-600 to-blue-700 rounded-xl p-0.5 shadow-xs shrink-0">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-white font-black text-base">
              <Trophy className="w-4 h-4 text-amber-400" />
            </div>
          </div>
          <div>
            <h1 className="font-display font-black text-xs md:text-sm text-slate-950 uppercase tracking-wide leading-none">
              League System
            </h1>
            <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block mt-0.5">
              Toshloq IM Ligas Tizimi
            </span>
          </div>
        </div>

        {/* Navigation Tabs List */}
        <div className="flex items-center gap-1 overflow-x-auto py-1 scrollbar-none w-full md:w-auto">
          {[
            { id: "leagues", label: "Ligalar", icon: Shield },
            { id: "badges", label: "30+ Badgelar", icon: Award },
            { id: "teams", label: "Jamoalar", icon: Users },
            { id: "leaderboard", label: "Leaderboard", icon: Globe },
            { id: "season", label: "Mavsum", icon: Calendar },
            { id: "analytics", label: "Analitika", icon: TrendingUp },
            { id: "notifications", label: "Xabarlar", icon: Bell },
            ...(isAdminView ? [{ id: "admin", label: "Admin", icon: Settings }] : []),
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap min-h-[38px] ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB CONTENTS */}
      {activeTab === "leagues" && (
        <LeaguePage
          students={students}
          onSelectStudent={(stu) => setSelectedStudentForModal(stu)}
          currentUserStudentId={currentUserStudentId}
          onRequestJoin={() => setIsJoinModalOpen(true)}
        />
      )}

      {activeTab === "badges" && (
        <BadgesGalleryView
          currentStudent={students.find(s => s.id === currentUserStudentId) || students[0]}
          allStudents={students}
          isAdmin={isAdminView}
          onGrantBadge={(badgeId) => {
            const stuId = currentUserStudentId || students[0]?.id;
            if (stuId) handleGrantBadge(stuId, badgeId);
          }}
        />
      )}

      {activeTab === "teams" && (
        <TeamLeagueView
          teams={teams}
          cupMatches={cupMatches}
          students={students}
          onCreateTeam={handleCreateTeam}
          onSelectStudent={(stu) => setSelectedStudentForModal(stu)}
        />
      )}

      {activeTab === "leaderboard" && (
        <LeaderboardsView
          students={students}
          teams={teams}
          onSelectStudent={(stu) => setSelectedStudentForModal(stu)}
        />
      )}

      {activeTab === "season" && (
        <SeasonView
          seasonHistory={seasonHistory}
          currentSeasonNumber={2}
        />
      )}

      {activeTab === "analytics" && (
        <AnalyticsView
          students={students}
        />
      )}

      {activeTab === "notifications" && (
        <NotificationsView
          notifications={notifications}
          onMarkAsRead={(id) => {
            setNotifications(prev =>
              prev.map(n => (n.id === id ? { ...n, read: true } : n))
            );
          }}
        />
      )}

      {activeTab === "admin" && (
        <AdminLeagueControls
          students={students}
          onUpdateStudents={(updated) => setStudents(updated)}
          onAddNotification={handleAddNotification}
          triggerToast={triggerToast}
        />
      )}

      {/* PLAYER PROFILE MODAL */}
      <PlayerProfileModal
        student={selectedStudentForModal}
        onClose={() => setSelectedStudentForModal(null)}
        onAwardXp={handleAwardXp}
        onGrantBadge={handleGrantBadge}
        isAdmin={isAdminView}
      />

      {/* JOIN REQUEST MODAL */}
      <JoinLeagueRequestModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
        students={students}
        teams={teams}
        currentUserStudentId={currentUserStudentId}
        onSubmitRequest={handleJoinRequestSubmitted}
      />
    </div>
  );
};
