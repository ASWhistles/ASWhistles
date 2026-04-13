"use client";

import {
  DollarSign,
  Users,
  Zap,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  CheckSquare,
  CalendarDays,
  Mail,
  Lightbulb,
  Clock,
  AlertCircle,
  Star,
} from "lucide-react";
import { kpis, initialTodos, calendarEvents, initialEmails, socialMetrics } from "@/lib/mockData";

const iconMap: Record<string, React.ReactNode> = {
  DollarSign: <DollarSign size={20} />,
  Users: <Users size={20} />,
  Zap: <Zap size={20} />,
  TrendingUp: <TrendingUp size={20} />,
};

const priorityColor: Record<string, string> = {
  urgent: "bg-red-500/20 text-red-400 border-red-500/30",
  high: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  low: "bg-slate-500/20 text-slate-400 border-slate-500/30",
};

const eventTypeColor: Record<string, string> = {
  meeting: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  call: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  deadline: "bg-red-500/20 text-red-400 border-red-500/30",
  review: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  content: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  personal: "bg-slate-500/20 text-slate-400 border-slate-500/30",
};

export default function OverviewPanel() {
  const today = "2026-04-13";
  const todayEvents = calendarEvents
    .filter((e) => e.date === today)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const urgentTodos = initialTodos.filter(
    (t) => (t.priority === "urgent" || t.priority === "high") && t.status !== "done"
  ).slice(0, 4);

  const unreadEmails = initialEmails.filter((e) => !e.read).slice(0, 3);

  const totalFollowers = socialMetrics.reduce((s, m) => s + m.followers, 0);
  const avgEngagement =
    socialMetrics.reduce((s, m) => s + m.engagementRate, 0) / socialMetrics.length;

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Morning brief */}
      <div className="bg-gradient-to-r from-violet-900/40 via-indigo-900/30 to-slate-900/40 border border-violet-800/30 rounded-xl p-5">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center shrink-0">
            <Star size={18} className="text-violet-400" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-white mb-1">Good morning, Lexi</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              You have{" "}
              <span className="text-violet-400 font-semibold">3 today&apos;s events</span> and{" "}
              <span className="text-red-400 font-semibold">3 urgent items</span> requiring your attention.
              The NovaSkin influencer brief needs sign-off today, and Dev flagged a Blume TikTok CPM spike.
              Sandra Reyes (investor) also replied — worth reading before your 4 PM call.
            </p>
          </div>
        </div>
      </div>

      {/* KPI grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="card p-4 card-hover">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-9 h-9 rounded-lg bg-slate-700/60 flex items-center justify-center ${kpi.color}`}>
                {iconMap[kpi.icon]}
              </div>
              <span
                className={`text-xs font-medium flex items-center gap-1 ${
                  kpi.changeType === "up"
                    ? "text-emerald-400"
                    : kpi.changeType === "down"
                    ? "text-red-400"
                    : "text-slate-400"
                }`}
              >
                {kpi.changeType === "up" ? (
                  <ArrowUpRight size={12} />
                ) : kpi.changeType === "down" ? (
                  <ArrowDownRight size={12} />
                ) : null}
                {kpi.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-white mb-0.5">{kpi.value}</div>
            <div className="text-xs text-slate-500">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <CalendarDays size={16} className="text-violet-400" />
              <h3 className="text-sm font-semibold text-white">Today&apos;s Schedule</h3>
            </div>
            <span className="text-xs text-slate-500">{todayEvents.length} events</span>
          </div>
          <div className="space-y-3">
            {todayEvents.map((event) => (
              <div key={event.id} className="flex gap-3 group">
                <div className="text-right shrink-0 w-14">
                  <div className="text-xs font-medium text-slate-300">{event.startTime}</div>
                  <div className="text-[10px] text-slate-600">{event.endTime}</div>
                </div>
                <div className="flex-1 min-w-0 bg-slate-800/60 rounded-lg p-2.5 border border-slate-700/40 group-hover:border-slate-600/60 transition-all">
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs font-medium text-slate-200 leading-snug">{event.title}</div>
                    <span className={`shrink-0 text-[10px] px-1.5 py-0.5 rounded border ${eventTypeColor[event.type]}`}>
                      {event.type}
                    </span>
                  </div>
                  {event.attendees && (
                    <div className="text-[10px] text-slate-500 mt-1">
                      {event.attendees.slice(0, 2).join(", ")}
                      {event.attendees.length > 2 && ` +${event.attendees.length - 2}`}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Tasks */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AlertCircle size={16} className="text-red-400" />
              <h3 className="text-sm font-semibold text-white">Priority Tasks</h3>
            </div>
            <span className="text-xs text-red-400 font-medium">
              {urgentTodos.filter((t) => t.priority === "urgent").length} urgent
            </span>
          </div>
          <div className="space-y-2.5">
            {urgentTodos.map((task) => (
              <div key={task.id} className="flex gap-3 p-2.5 bg-slate-800/60 rounded-lg border border-slate-700/40 hover:border-slate-600/60 transition-all group">
                <CheckSquare
                  size={15}
                  className="mt-0.5 shrink-0 text-slate-600 group-hover:text-violet-400 transition-colors"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-slate-200 leading-snug mb-1">{task.title}</div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded border ${priorityColor[task.priority]}`}>
                      {task.priority}
                    </span>
                    {task.dueDate && (
                      <span className="flex items-center gap-1 text-[10px] text-slate-500">
                        <Clock size={9} />
                        {task.dueDate}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inbox + Social Snapshot */}
        <div className="space-y-4">
          {/* Unread Emails */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-blue-400" />
                <h3 className="text-sm font-semibold text-white">Inbox Priority</h3>
              </div>
              <span className="text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30 px-2 py-0.5 rounded-full">
                {initialEmails.filter((e) => !e.read).length} unread
              </span>
            </div>
            <div className="space-y-2">
              {unreadEmails.map((email) => (
                <div key={email.id} className="flex gap-2.5 p-2 rounded-lg hover:bg-slate-700/30 transition-all cursor-pointer group">
                  <div className={`w-1.5 shrink-0 rounded-full mt-1.5 ${email.priority === "urgent" ? "bg-red-400" : email.priority === "high" ? "bg-orange-400" : "bg-blue-400"}`} />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-200 truncate">{email.from}</div>
                    <div className="text-[11px] text-slate-400 truncate">{email.subject}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social quick snapshot */}
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={16} className="text-pink-400" />
              <h3 className="text-sm font-semibold text-white">Social Snapshot</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-800/60 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-white">
                  {(totalFollowers / 1000).toFixed(1)}K
                </div>
                <div className="text-[10px] text-slate-500">Total Followers</div>
              </div>
              <div className="bg-slate-800/60 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-emerald-400">
                  {avgEngagement.toFixed(1)}%
                </div>
                <div className="text-[10px] text-slate-500">Avg Engagement</div>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
              <Lightbulb size={12} className="text-yellow-400" />
              <span>6 content ideas ready to review</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h3 className="text-xs font-semibold text-slate-600 uppercase tracking-widest mb-3">Quick Actions</h3>
        <div className="flex flex-wrap gap-2">
          {[
            { label: "Add Task", color: "text-violet-400 border-violet-600/40 hover:bg-violet-600/10" },
            { label: "Log a Project Update", color: "text-blue-400 border-blue-600/40 hover:bg-blue-600/10" },
            { label: "Draft LinkedIn Post", color: "text-indigo-400 border-indigo-600/40 hover:bg-indigo-600/10" },
            { label: "Schedule Meeting", color: "text-emerald-400 border-emerald-600/40 hover:bg-emerald-600/10" },
            { label: "Generate Content Idea", color: "text-yellow-400 border-yellow-600/40 hover:bg-yellow-600/10" },
          ].map((action) => (
            <button
              key={action.label}
              className={`text-xs font-medium px-3 py-2 rounded-lg border bg-slate-800/40 transition-all duration-200 ${action.color}`}
            >
              + {action.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
