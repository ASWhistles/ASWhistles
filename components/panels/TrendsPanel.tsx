"use client";

import { useState } from "react";
import {
  TrendingUp,
  Flame,
  ThumbsUp,
  Minus,
  ThumbsDown,
  Hash,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  Zap,
} from "lucide-react";
import { trends } from "@/lib/mockData";
import type { Trend } from "@/lib/types";

const sentimentStyle = {
  positive: { icon: <ThumbsUp size={12} />, color: "text-emerald-400", bg: "bg-emerald-500/20", border: "border-emerald-500/30" },
  neutral:  { icon: <Minus size={12} />,    color: "text-yellow-400",  bg: "bg-yellow-500/20",  border: "border-yellow-500/30" },
  negative: { icon: <ThumbsDown size={12} />, color: "text-red-400",   bg: "bg-red-500/20",     border: "border-red-500/30" },
};

const categoryStyle: Record<string, string> = {
  content:    "bg-pink-500/20 text-pink-400",
  industry:   "bg-blue-500/20 text-blue-400",
  culture:    "bg-amber-500/20 text-amber-400",
  competitor: "bg-red-500/20 text-red-400",
  keyword:    "bg-emerald-500/20 text-emerald-400",
};

function RelevanceBar({ score }: { score: number }) {
  const color =
    score >= 90 ? "bg-red-500" :
    score >= 75 ? "bg-orange-500" :
    score >= 60 ? "bg-yellow-500" :
    "bg-slate-500";

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 rounded-full bg-slate-700/60 overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-500 ${color}`} style={{ width: `${score}%` }} />
      </div>
      <span className="text-xs font-semibold text-white w-8 text-right">{score}</span>
    </div>
  );
}

function TrendCard({ trend }: { trend: Trend }) {
  const [expanded, setExpanded] = useState(false);
  const s = sentimentStyle[trend.sentiment];
  const isHot = trend.relevanceScore >= 90;

  return (
    <div className={`card card-hover p-4 transition-all duration-200 ${isHot ? "border-orange-500/30" : ""}`}>
      {/* Top row */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {isHot && <Flame size={14} className="text-orange-400 shrink-0" />}
            <h3 className="text-sm font-bold text-white truncate">{trend.topic}</h3>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-[10px] px-1.5 py-0.5 rounded ${categoryStyle[trend.category]}`}>
              {trend.category}
            </span>
            <span className="text-[10px] text-slate-500">{trend.volume}</span>
            <span className="text-[10px] text-emerald-400 font-medium">{trend.risingRate}</span>
          </div>
        </div>
        <div className={`shrink-0 flex items-center gap-1 text-[10px] px-2 py-1 rounded-full border ${s.bg} ${s.color} ${s.border}`}>
          {s.icon}
          <span className="capitalize">{trend.sentiment}</span>
        </div>
      </div>

      {/* Relevance */}
      <div className="mb-3">
        <div className="flex justify-between text-[10px] text-slate-500 mb-1">
          <span>Relevance to ASWhistles</span>
        </div>
        <RelevanceBar score={trend.relevanceScore} />
      </div>

      {/* Platforms */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {trend.platforms.map((p) => (
          <span key={p} className="tag text-[10px] capitalize">{p}</span>
        ))}
      </div>

      {/* Hashtags */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {trend.hashtags.map((tag) => (
          <span key={tag} className="flex items-center gap-0.5 text-[10px] text-violet-400">
            <Hash size={9} />
            {tag.replace("#", "")}
          </span>
        ))}
      </div>

      {/* Opportunity — expand/collapse */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between text-xs text-slate-500 hover:text-slate-300 transition-colors py-1"
      >
        <div className="flex items-center gap-1.5">
          <Lightbulb size={12} className="text-yellow-400" />
          <span>Content opportunity</span>
        </div>
        {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      </button>

      {expanded && (
        <div className="mt-2 bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3 animate-fade-in">
          <p className="text-xs text-yellow-200 leading-relaxed">{trend.opportunity}</p>
        </div>
      )}
    </div>
  );
}

export default function TrendsPanel() {
  const [filter, setFilter] = useState<"all" | string>("all");
  const [sortBy, setSortBy] = useState<"relevance" | "volume">("relevance");

  const categories = [...new Set(trends.map((t) => t.category))];

  const filtered = trends
    .filter((t) => filter === "all" || t.category === filter)
    .sort((a, b) =>
      sortBy === "relevance"
        ? b.relevanceScore - a.relevanceScore
        : b.volume.localeCompare(a.volume)
    );

  const hotTrends = trends.filter((t) => t.relevanceScore >= 90);

  return (
    <div className="max-w-7xl space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-lg font-bold text-white">Trending Topics</h2>
          <p className="text-sm text-slate-500">
            {trends.length} trends monitored · {hotTrends.length} highly relevant to your agency
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">Sort:</span>
          <button
            onClick={() => setSortBy("relevance")}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
              sortBy === "relevance"
                ? "bg-violet-600/20 text-violet-300 border-violet-600/40"
                : "text-slate-400 border-slate-700/50 hover:text-slate-200"
            }`}
          >
            Relevance
          </button>
          <button
            onClick={() => setSortBy("volume")}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
              sortBy === "volume"
                ? "bg-violet-600/20 text-violet-300 border-violet-600/40"
                : "text-slate-400 border-slate-700/50 hover:text-slate-200"
            }`}
          >
            Volume
          </button>
        </div>
      </div>

      {/* Hot trends callout */}
      {hotTrends.length > 0 && (
        <div className="bg-gradient-to-r from-orange-900/30 to-red-900/20 border border-orange-700/30 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Flame size={16} className="text-orange-400" />
            <span className="text-sm font-semibold text-orange-300">Hot Right Now — Act Fast</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {hotTrends.map((t) => (
              <div key={t.id} className="flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/20 rounded-full px-3 py-1">
                <Zap size={10} className="text-orange-400" />
                <span className="text-xs text-orange-300 font-medium">{t.topic}</span>
                <span className="text-[10px] text-orange-500">{t.risingRate}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category filters */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setFilter("all")}
          className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
            filter === "all"
              ? "bg-violet-600/20 text-violet-300 border-violet-600/40"
              : "text-slate-400 border-slate-700/50 hover:text-slate-200 hover:bg-slate-800/50"
          }`}
        >
          All Categories
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-all capitalize ${
              filter === cat
                ? "bg-violet-600/20 text-violet-300 border-violet-600/40"
                : "text-slate-400 border-slate-700/50 hover:text-slate-200 hover:bg-slate-800/50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Trend cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((trend) => (
          <TrendCard key={trend.id} trend={trend} />
        ))}
      </div>

      {/* Competitor / platform pulse */}
      <div className="card p-5">
        <h3 className="text-sm font-semibold text-white mb-4">Platform Pulse This Week</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { platform: "TikTok",    insight: "Educational carousel-style videos with on-screen text are outperforming all other formats — avg +340% reach vs regular posts.", hot: true },
            { platform: "Instagram", insight: "Reels under 30 seconds are dominating explore pages. Trending audio: lo-fi hip-hop remixes + motivational voiceovers.", hot: false },
            { platform: "LinkedIn",  insight: "Vulnerability-driven posts (personal struggle → business lesson) are seeing 3–5x higher engagement than polished corporate content.", hot: true },
            { platform: "Twitter/X", insight: "Long-form threads with data and numbered lists are outperforming quick takes. Niche marketing communities most active 7–9 AM EST.", hot: false },
          ].map((p) => (
            <div key={p.platform} className={`rounded-xl p-4 border ${p.hot ? "bg-orange-500/5 border-orange-600/20" : "bg-slate-800/30 border-slate-700/30"}`}>
              <div className="flex items-center gap-2 mb-2">
                {p.hot && <Flame size={12} className="text-orange-400" />}
                <span className="text-xs font-bold text-white">{p.platform}</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">{p.insight}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
