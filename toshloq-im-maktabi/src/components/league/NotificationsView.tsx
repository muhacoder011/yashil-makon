import React from "react";
import { Bell, ArrowUpRight, ArrowDownRight, Trophy, Award, CheckCircle, Sparkles } from "lucide-react";
import { LeagueNotification } from "../../types";

interface NotificationsViewProps {
  notifications: LeagueNotification[];
  onMarkAsRead?: (notificationId: string) => void;
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  notifications,
  onMarkAsRead,
}) => {
  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-6 text-white shadow-xl border border-indigo-200/20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🔔</span>
          <div>
            <h2 className="font-display font-black text-xl md:text-2xl text-white tracking-wide">
              XABARNOMALAR VA LIGA BILDIRISHNOMALARI (Push Notifications)
            </h2>
            <p className="text-xs text-indigo-200 font-medium">
              Liga ko'tarilishi, tushishi, kuboklar va yangi nishonlar bo'yicha bildirishnomalar
            </p>
          </div>
        </div>

        <span className="bg-amber-400 text-slate-950 px-3 py-1 rounded-full text-xs font-black shadow-md">
          {notifications.filter(n => !n.read).length} ta yangi
        </span>
      </div>

      {/* Notifications Feed */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/80 p-6 shadow-xl space-y-3">
        {notifications.length === 0 ? (
          <div className="text-center py-12 text-slate-400 font-bold space-y-2">
            <Bell className="w-8 h-8 mx-auto text-slate-300" />
            <p>Hozircha xabarnomalar mavjud emas</p>
          </div>
        ) : (
          notifications.map((n) => {
            let icon = <Sparkles className="w-5 h-5 text-indigo-600" />;
            let bgClass = "bg-indigo-50 border-indigo-200";

            if (n.type === "promotion") {
              icon = <ArrowUpRight className="w-5 h-5 text-emerald-600" />;
              bgClass = "bg-emerald-50 border-emerald-200";
            } else if (n.type === "relegation") {
              icon = <ArrowDownRight className="w-5 h-5 text-rose-600" />;
              bgClass = "bg-rose-50 border-rose-200";
            } else if (n.type === "cup" || n.type === "season") {
              icon = <Trophy className="w-5 h-5 text-amber-600" />;
              bgClass = "bg-amber-50 border-amber-200";
            } else if (n.type === "badge") {
              icon = <Award className="w-5 h-5 text-purple-600" />;
              bgClass = "bg-purple-50 border-purple-200";
            }

            return (
              <div
                key={n.id}
                onClick={() => onMarkAsRead && onMarkAsRead(n.id)}
                className={`p-4 rounded-2xl border flex items-start justify-between gap-4 transition-all cursor-pointer shadow-xs ${bgClass} ${
                  !n.read ? "ring-2 ring-indigo-500 font-bold" : "opacity-85"
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-xs">
                    {icon}
                  </div>
                  <div>
                    <h4 className="font-display font-black text-sm text-slate-900">
                      {n.title}
                    </h4>
                    <p className="text-xs text-slate-700 font-medium mt-0.5 leading-relaxed">
                      {n.message}
                    </p>
                    <span className="text-[10px] text-slate-400 font-bold mt-1 block">
                      {n.date}
                    </span>
                  </div>
                </div>

                {!n.read && (
                  <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full shrink-0 mt-1" />
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
