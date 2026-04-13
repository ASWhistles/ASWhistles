"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  CalendarDays,
  CheckSquare,
  FolderKanban,
  Mail,
  BarChart3,
  TrendingUp,
  Lightbulb,
  Bell,
  Settings,
  ChevronRight,
  Zap,
  Menu,
  X,
} from "lucide-react";
import type { NavSection } from "@/lib/types";
import OverviewPanel from "./panels/OverviewPanel";
import CalendarPanel from "./panels/CalendarPanel";
import TasksPanel from "./panels/TasksPanel";
import ProjectsPanel from "./panels/ProjectsPanel";
import EmailPanel from "./panels/EmailPanel";
import SocialPanel from "./panels/SocialPanel";
import TrendsPanel from "./panels/TrendsPanel";
import IdeasPanel from "./panels/IdeasPanel";

const navItems: { id: NavSection; label: string; icon: React.ReactNode; badge?: number }[] = [
  { id: "overview",  label: "Overview",       icon: <LayoutDashboard size={18} /> },
  { id: "calendar",  label: "Calendar",        icon: <CalendarDays size={18} />, badge: 5 },
  { id: "tasks",     label: "Tasks",           icon: <CheckSquare size={18} />, badge: 4 },
  { id: "projects",  label: "Projects",        icon: <FolderKanban size={18} /> },
  { id: "email",     label: "Email",           icon: <Mail size={18} />, badge: 5 },
  { id: "social",    label: "Social Media",    icon: <BarChart3 size={18} /> },
  { id: "trends",    label: "Trends",          icon: <TrendingUp size={18} />, badge: 7 },
  { id: "ideas",     label: "Content Ideas",   icon: <Lightbulb size={18} /> },
];

const today = new Date();
const dateStr = today.toLocaleDateString("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});

function PanelRenderer({ active }: { active: NavSection }) {
  switch (active) {
    case "overview":  return <OverviewPanel />;
    case "calendar":  return <CalendarPanel />;
    case "tasks":     return <TasksPanel />;
    case "projects":  return <ProjectsPanel />;
    case "email":     return <EmailPanel />;
    case "social":    return <SocialPanel />;
    case "trends":    return <TrendsPanel />;
    case "ideas":     return <IdeasPanel />;
  }
}

export default function Dashboard() {
  const [active, setActive] = useState<NavSection>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const currentItem = navItems.find((n) => n.id === active)!;

  return (
    <div className="flex h-screen bg-[#0b0d14] overflow-hidden">
      {/* ── Sidebar overlay on mobile ── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={`
          fixed lg:relative z-30 flex flex-col h-full w-60 bg-[#12151f] border-r border-slate-800/60
          transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-800/60">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
          <div>
            <div className="text-sm font-bold text-white tracking-wide">ASWhistles</div>
            <div className="text-[10px] text-slate-500 uppercase tracking-widest">CEO Suite</div>
          </div>
          <button
            className="ml-auto lg:hidden text-slate-500 hover:text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={16} />
          </button>
        </div>

        {/* CEO Profile */}
        <div className="px-5 py-4 border-b border-slate-800/60">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                LF
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#12151f]" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Lexi Frederick</div>
              <div className="text-xs text-slate-500">Chief Executive Officer</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-0.5">
          <div className="px-2 pb-2 text-[10px] font-semibold text-slate-600 uppercase tracking-widest">
            Workspace
          </div>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActive(item.id); setSidebarOpen(false); }}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                transition-all duration-200 group relative
                ${active === item.id
                  ? "bg-violet-600/20 text-violet-300 border border-violet-600/30"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                }
              `}
            >
              <span className={active === item.id ? "text-violet-400" : "text-slate-500 group-hover:text-slate-300"}>
                {item.icon}
              </span>
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge !== undefined && (
                <span className={`
                  text-[10px] font-bold px-1.5 py-0.5 rounded-full
                  ${active === item.id
                    ? "bg-violet-500/40 text-violet-300"
                    : "bg-slate-700 text-slate-400"
                  }
                `}>
                  {item.badge}
                </span>
              )}
              {active === item.id && (
                <ChevronRight size={12} className="text-violet-400" />
              )}
            </button>
          ))}
        </nav>

        {/* Sidebar footer */}
        <div className="px-4 py-4 border-t border-slate-800/60">
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-500 hover:text-slate-300 hover:bg-slate-800/50 transition-all duration-200">
            <Settings size={16} />
            <span>Settings</span>
          </button>
        </div>
      </aside>

      {/* ── Main content ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center gap-4 px-6 py-3.5 bg-[#0f1117]/80 border-b border-slate-800/60 backdrop-blur-sm shrink-0">
          <button
            className="lg:hidden text-slate-500 hover:text-white"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>

          <div>
            <h1 className="text-base font-semibold text-white">{currentItem.label}</h1>
            <p className="text-xs text-slate-500">{dateStr}</p>
          </div>

          <div className="ml-auto flex items-center gap-3">
            {/* Urgency flag */}
            <div className="hidden sm:flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
              <span className="text-xs font-medium text-red-400">3 Urgent Items</span>
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="relative p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-all duration-200"
              >
                <Bell size={18} />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-violet-500 border border-[#0f1117]" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-10 w-80 bg-[#1a1d2e] border border-slate-700/60 rounded-xl shadow-2xl z-50 p-4">
                  <div className="text-sm font-semibold text-white mb-3">Notifications</div>
                  {[
                    { text: "NovaSkin CMO sent influencer brief for approval", time: "9:02 AM", dot: "bg-red-400" },
                    { text: "Dev flagged Blume TikTok CPM spike +40%", time: "10:45 AM", dot: "bg-orange-400" },
                    { text: "Jordan: April content calendar ready for review", time: "Yesterday", dot: "bg-blue-400" },
                    { text: "Sandra Reyes (Investor) replied to your Q1 update", time: "8:14 AM", dot: "bg-violet-400" },
                  ].map((n, i) => (
                    <div key={i} className="flex gap-3 py-2.5 border-b border-slate-700/40 last:border-0">
                      <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.dot}`} />
                      <div>
                        <p className="text-xs text-slate-300 leading-relaxed">{n.text}</p>
                        <p className="text-[10px] text-slate-600 mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Panel content */}
        <main className="flex-1 overflow-y-auto p-6 animate-fade-in">
          <PanelRenderer active={active} />
        </main>
      </div>
    </div>
  );
}
