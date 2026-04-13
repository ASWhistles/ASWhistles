"use client";

import { useState } from "react";
import {
  Users,
  CalendarDays,
  DollarSign,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { initialProjects } from "@/lib/mockData";
import type { Project, ProjectStatus } from "@/lib/types";

const statusStyle: Record<ProjectStatus, { badge: string; label: string; icon: React.ReactNode; barColor: string }> = {
  on_track:  {
    badge: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30",
    label: "On Track",
    icon: <CheckCircle2 size={12} />,
    barColor: "bg-emerald-500",
  },
  at_risk: {
    badge: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
    label: "At Risk",
    icon: <AlertTriangle size={12} />,
    barColor: "bg-yellow-500",
  },
  behind: {
    badge: "bg-red-500/20 text-red-400 border border-red-500/30",
    label: "Behind",
    icon: <Clock size={12} />,
    barColor: "bg-red-500",
  },
  completed: {
    badge: "bg-slate-500/20 text-slate-400 border border-slate-500/30",
    label: "Completed",
    icon: <CheckCircle2 size={12} />,
    barColor: "bg-slate-500",
  },
};

function BudgetBar({ spent, budget }: { spent: number; budget: number }) {
  const pct = Math.min((spent / budget) * 100, 100);
  const isOverspend = pct > 85;
  return (
    <div>
      <div className="flex justify-between text-[10px] text-slate-500 mb-1">
        <span>${spent.toLocaleString()} spent</span>
        <span className={isOverspend ? "text-red-400" : ""}>${budget.toLocaleString()} budget</span>
      </div>
      <div className="progress-bar">
        <div
          className={`progress-fill ${isOverspend ? "bg-red-500" : "bg-emerald-500"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);
  const s = statusStyle[project.status];
  const daysLeft = Math.ceil(
    (new Date(project.dueDate).getTime() - new Date("2026-04-13").getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="card card-hover p-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold text-white mb-0.5 truncate">{project.name}</h3>
          <p className="text-xs text-slate-500">{project.client}</p>
        </div>
        <span className={`shrink-0 text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1 ${s.badge}`}>
          {s.icon}
          {s.label}
        </span>
      </div>

      {/* Progress */}
      <div className="mb-3">
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-slate-400">Progress</span>
          <span className="font-semibold text-white">{project.progress}%</span>
        </div>
        <div className="progress-bar">
          <div className={`progress-fill ${s.barColor}`} style={{ width: `${project.progress}%` }} />
        </div>
      </div>

      {/* Key metrics row */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        <div className="bg-slate-800/40 rounded-lg p-2 text-center">
          <div className="flex items-center justify-center gap-1 text-slate-500 mb-0.5">
            <CalendarDays size={10} />
          </div>
          <div className={`text-xs font-semibold ${daysLeft < 14 ? "text-red-400" : "text-white"}`}>
            {daysLeft}d
          </div>
          <div className="text-[9px] text-slate-600">left</div>
        </div>
        <div className="bg-slate-800/40 rounded-lg p-2 text-center">
          <div className="flex items-center justify-center gap-1 text-slate-500 mb-0.5">
            <DollarSign size={10} />
          </div>
          <div className="text-xs font-semibold text-white">
            {Math.round((project.spent / project.budget) * 100)}%
          </div>
          <div className="text-[9px] text-slate-600">budget used</div>
        </div>
        <div className="bg-slate-800/40 rounded-lg p-2 text-center">
          <div className="flex items-center justify-center gap-1 text-slate-500 mb-0.5">
            <Users size={10} />
          </div>
          <div className="text-xs font-semibold text-white">{project.team.length}</div>
          <div className="text-[9px] text-slate-600">people</div>
        </div>
      </div>

      {/* Next milestone */}
      <div className="flex items-start gap-2 bg-violet-500/10 border border-violet-500/20 rounded-lg p-2.5 mb-3">
        <Target size={12} className="text-violet-400 mt-0.5 shrink-0" />
        <div className="text-xs text-violet-300 leading-snug">{project.nextMilestone}</div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>

      {/* Expand toggle */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-center gap-1 text-[10px] text-slate-600 hover:text-slate-400 transition-colors py-1"
      >
        {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        {expanded ? "Less" : "More details"}
      </button>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-slate-700/40 space-y-3 animate-fade-in">
          <p className="text-xs text-slate-400 leading-relaxed">{project.description}</p>

          <BudgetBar spent={project.spent} budget={project.budget} />

          <div>
            <div className="text-[10px] text-slate-600 uppercase tracking-wide mb-1.5">Team</div>
            <div className="flex flex-wrap gap-1.5">
              {project.team.map((member) => (
                <div key={member} className="text-[10px] bg-slate-700/40 text-slate-300 px-2 py-1 rounded-full border border-slate-600/40">
                  {member}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <div className="text-[10px] text-slate-600 mb-0.5">Start date</div>
              <div className="text-slate-300">{project.startDate}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-600 mb-0.5">Due date</div>
              <div className="text-slate-300">{project.dueDate}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectsPanel() {
  const [filter, setFilter] = useState<ProjectStatus | "all">("all");

  const filtered = initialProjects.filter((p) => filter === "all" || p.status === filter);
  const totalBudget = initialProjects.reduce((s, p) => s + p.budget, 0);
  const totalSpent = initialProjects.reduce((s, p) => s + p.spent, 0);
  const atRiskCount = initialProjects.filter((p) => p.status === "at_risk" || p.status === "behind").length;

  return (
    <div className="max-w-7xl space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-lg font-bold text-white">Active Projects</h2>
          <p className="text-sm text-slate-500">
            {initialProjects.length} total · {atRiskCount > 0 && (
              <span className="text-yellow-400">{atRiskCount} need attention</span>
            )}
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {(["all", "on_track", "at_risk", "behind", "completed"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                filter === s
                  ? "bg-violet-600/20 text-violet-300 border-violet-600/40"
                  : "text-slate-400 border-slate-700/50 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              {s === "all" ? "All" : statusStyle[s].label}
            </button>
          ))}
        </div>
      </div>

      {/* Portfolio summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Portfolio Budget", value: `$${totalBudget.toLocaleString()}`, icon: <DollarSign size={16} />, color: "text-emerald-400" },
          { label: "Total Spent", value: `$${totalSpent.toLocaleString()}`, icon: <TrendingUp size={16} />, color: "text-blue-400" },
          { label: "Remaining Budget", value: `$${(totalBudget - totalSpent).toLocaleString()}`, icon: <Target size={16} />, color: "text-violet-400" },
          { label: "At Risk / Behind", value: atRiskCount.toString(), icon: <AlertTriangle size={16} />, color: "text-yellow-400" },
        ].map((stat) => (
          <div key={stat.label} className="card p-4">
            <div className={`mb-2 ${stat.color}`}>{stat.icon}</div>
            <div className="text-xl font-bold text-white">{stat.value}</div>
            <div className="text-xs text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Project cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
