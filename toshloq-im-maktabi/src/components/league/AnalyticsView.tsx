import React from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, BarChart, Bar } from "recharts";
import { TrendingUp, PieChart as PieIcon, BarChart3, Activity } from "lucide-react";
import { Student } from "../../types";

interface AnalyticsViewProps {
  students: Student[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ students }) => {
  // Weekly XP Trend mock data
  const xpTrendData = [
    { week: "1-Hafta", xp: 12500 },
    { week: "2-Hafta", xp: 18400 },
    { week: "3-Hafta", xp: 22100 },
    { week: "4-Hafta", xp: 28900 },
    { week: "5-Hafta", xp: 34500 },
    { week: "6-Hafta", xp: 41200 },
    { week: "7-Hafta", xp: 48600 },
  ];

  // League Distribution counts
  const leagues = ["Bronze", "Silver", "Gold", "Diamond", "Elite", "Master"];
  const colors = ["#b45309", "#64748b", "#f59e0b", "#0284c7", "#4f46e5", "#e11d48"];

  const pieData = leagues.map((lg, i) => ({
    name: lg,
    value: students.filter(s => (s.league || "Bronze") === lg).length,
    color: colors[i],
  }));

  // Grade performance bar data
  const gradeMap: Record<string, number> = {};
  students.forEach(s => {
    gradeMap[s.grade] = (gradeMap[s.grade] || 0) + (s.weeklyXP || 0);
  });
  const barData = Object.keys(gradeMap).map(g => ({
    grade: g,
    xp: gradeMap[g],
  }));

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-6 text-white shadow-xl border border-indigo-200/20">
        <div className="flex items-center gap-3">
          <span className="text-3xl">📈</span>
          <div>
            <h2 className="font-display font-black text-xl md:text-2xl text-white tracking-wide">
              LIGA STRATEGIYASI VA ANALITIKASI (Analytics & Stats)
            </h2>
            <p className="text-xs text-indigo-200 font-medium">
              XP o'sish dinamikasi, ligalar taqsimoti hamda sinflar bo'yicha ko'rsatkichlar
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* XP Progress Trend Chart */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/80 p-6 shadow-xl space-y-4">
          <h3 className="font-display font-extrabold text-sm text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-indigo-600" />
            <span>Umumiy XP Dinamikasi (O'sish grafigi)</span>
          </h3>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={xpTrendData}>
                <defs>
                  <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="week" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="xp" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorXp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* League Distribution Pie Chart */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/80 p-6 shadow-xl space-y-4">
          <h3 className="font-display font-extrabold text-sm text-slate-900 flex items-center gap-2">
            <PieIcon className="w-4 h-4 text-indigo-600" />
            <span>O'quvchilarning Ligalar Bo'yicha Taqsimoti</span>
          </h3>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Grade Performance Bar Chart */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/80 p-6 shadow-xl space-y-4">
        <h3 className="font-display font-extrabold text-sm text-slate-900 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-amber-500" />
          <span>Sinflar Bo'yicha Toplangan Haftalik XP Hissasi</span>
        </h3>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <XAxis dataKey="grade" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
              <Tooltip />
              <Bar dataKey="xp" fill="#f59e0b" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
