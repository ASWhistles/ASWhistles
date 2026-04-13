"use client";

import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Eye,
  Heart,
  BarChart2,
  ExternalLink,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
} from "lucide-react";
import { socialMetrics } from "@/lib/mockData";
import type { Platform } from "@/lib/types";

// TikTok icon (lucide doesn't have it)
function TikTokIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.29 6.29 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.85a8.18 8.18 0 004.79 1.54V7c-1.07 0-2.05-.34-2.97-.96l-.05.65z"/>
    </svg>
  );
}

const platformIcon: Record<Platform, React.ReactNode> = {
  instagram: <Instagram size={18} />,
  tiktok:    <TikTokIcon size={18} />,
  linkedin:  <Linkedin size={18} />,
  twitter:   <Twitter size={18} />,
  youtube:   <Youtube size={18} />,
  facebook:  <BarChart2 size={18} />,
};

const platformColor: Record<Platform, { bg: string; text: string; border: string; bar: string }> = {
  instagram: { bg: "bg-pink-500/15",   text: "text-pink-400",    border: "border-pink-500/30",   bar: "bg-gradient-to-r from-pink-600 to-orange-500" },
  tiktok:    { bg: "bg-slate-700/40",  text: "text-slate-300",   border: "border-slate-600/40",  bar: "bg-gradient-to-r from-cyan-500 to-red-500" },
  linkedin:  { bg: "bg-blue-500/15",   text: "text-blue-400",    border: "border-blue-500/30",   bar: "bg-gradient-to-r from-blue-600 to-blue-400" },
  twitter:   { bg: "bg-sky-500/15",    text: "text-sky-400",     border: "border-sky-500/30",    bar: "bg-gradient-to-r from-sky-500 to-sky-400" },
  youtube:   { bg: "bg-red-500/15",    text: "text-red-400",     border: "border-red-500/30",    bar: "bg-gradient-to-r from-red-600 to-red-400" },
  facebook:  { bg: "bg-indigo-500/15", text: "text-indigo-400",  border: "border-indigo-500/30", bar: "bg-gradient-to-r from-indigo-600 to-indigo-400" },
};

function formatFollowers(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

function formatImpressions(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return n.toString();
}

export default function SocialPanel() {
  const [selected, setSelected] = useState<Platform | null>(null);

  const selectedMetric = selected
    ? socialMetrics.find((m) => m.platform === selected)
    : null;

  const totalFollowers = socialMetrics.reduce((s, m) => s + m.followers, 0);
  const totalImpressions = socialMetrics.reduce((s, m) => s + m.impressions, 0);
  const totalReach = socialMetrics.reduce((s, m) => s + m.reach, 0);
  const avgEngagement = socialMetrics.reduce((s, m) => s + m.engagementRate, 0) / socialMetrics.length;

  return (
    <div className="max-w-7xl space-y-5">
      {/* Header */}
      <div>
        <h2 className="text-lg font-bold text-white">Social Media Performance</h2>
        <p className="text-sm text-slate-500">Week of April 7 – 13, 2026</p>
      </div>

      {/* Portfolio totals */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Followers",   value: formatFollowers(totalFollowers), icon: <Users size={16} />,    color: "text-violet-400" },
          { label: "Total Reach",       value: formatImpressions(totalReach),   icon: <Eye size={16} />,      color: "text-blue-400" },
          { label: "Total Impressions", value: formatImpressions(totalImpressions), icon: <BarChart2 size={16} />, color: "text-pink-400" },
          { label: "Avg Engagement",    value: `${avgEngagement.toFixed(1)}%`,  icon: <Heart size={16} />,    color: "text-emerald-400" },
        ].map((stat) => (
          <div key={stat.label} className="card p-4">
            <div className={`mb-2 ${stat.color}`}>{stat.icon}</div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="text-xs text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Platform cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {socialMetrics.map((metric) => {
          const c = platformColor[metric.platform];
          const isSelected = selected === metric.platform;
          return (
            <div
              key={metric.platform}
              onClick={() => setSelected(isSelected ? null : metric.platform)}
              className={`
                card p-4 cursor-pointer transition-all duration-200
                ${isSelected ? `${c.bg} ${c.border} border-2` : "card-hover border"}
              `}
            >
              {/* Platform header */}
              <div className="flex items-center justify-between mb-3">
                <div className={`flex items-center gap-2 ${c.text}`}>
                  {platformIcon[metric.platform]}
                  <span className="text-xs font-bold capitalize">{metric.platform}</span>
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium ${
                  metric.followersChange >= 0 ? "text-emerald-400" : "text-red-400"
                }`}>
                  {metric.followersChange >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {metric.followersChange >= 0 ? "+" : ""}{metric.followersChange}%
                </div>
              </div>

              {/* Followers */}
              <div className="mb-3">
                <div className="text-2xl font-bold text-white">
                  {formatFollowers(metric.followers)}
                </div>
                <div className="text-xs text-slate-500">followers</div>
              </div>

              {/* Mini stats */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="bg-slate-800/40 rounded-lg p-2">
                  <div className="text-xs font-semibold text-white">
                    {metric.engagementRate}%
                  </div>
                  <div className="text-[9px] text-slate-600">engagement</div>
                </div>
                <div className="bg-slate-800/40 rounded-lg p-2">
                  <div className="text-xs font-semibold text-white">
                    {metric.postsThisWeek}
                  </div>
                  <div className="text-[9px] text-slate-600">posts/week</div>
                </div>
              </div>

              {/* Reach bar */}
              <div>
                <div className="flex justify-between text-[9px] text-slate-600 mb-1">
                  <span>reach</span>
                  <span>{formatImpressions(metric.reach)}</span>
                </div>
                <div className="progress-bar">
                  <div
                    className={`progress-fill ${c.bar}`}
                    style={{ width: `${(metric.reach / 1_000_000) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Platform detail */}
      {selectedMetric && (
        <div className={`card p-5 border-2 ${platformColor[selectedMetric.platform].border} animate-slide-up`}>
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className={`flex items-center gap-2 mb-1 ${platformColor[selectedMetric.platform].text}`}>
                {platformIcon[selectedMetric.platform]}
                <span className="font-bold capitalize">{selectedMetric.platform}</span>
                <span className="text-slate-500 text-sm">· {selectedMetric.handle}</span>
              </div>
              <p className="text-sm text-slate-400">Detailed performance breakdown</p>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              Close
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            {[
              { label: "Followers",    value: formatFollowers(selectedMetric.followers) },
              { label: "Weekly Growth", value: `+${selectedMetric.followersChange}%` },
              { label: "Reach",        value: formatImpressions(selectedMetric.reach) },
              { label: "Impressions",  value: formatImpressions(selectedMetric.impressions) },
            ].map((stat) => (
              <div key={stat.label} className="bg-slate-800/40 rounded-xl p-3 text-center">
                <div className="text-lg font-bold text-white">{stat.value}</div>
                <div className="text-[10px] text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 bg-slate-800/30 rounded-xl p-4 border border-slate-700/40">
            <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-2">
              Top Post This Week
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">{selectedMetric.topPostCaption}</p>
            <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
              <Heart size={12} className="text-pink-400" />
              <span>{selectedMetric.topPostLikes.toLocaleString()} likes</span>
              <ExternalLink size={11} className="ml-2 cursor-pointer hover:text-slate-300" />
            </div>
          </div>
        </div>
      )}

      {/* Posting schedule reminder */}
      <div className="card p-4">
        <h3 className="text-xs font-semibold text-white mb-3">This Week&apos;s Posting Plan</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { platform: "instagram", posts: "5 posts (2 Reels, 2 carousels, 1 Story)", status: "on_track" },
            { platform: "tiktok",    posts: "6 videos (3 educational, 2 POV, 1 BTS)", status: "on_track" },
            { platform: "linkedin",  posts: "3 posts (1 thought leadership, 2 team spotlights)", status: "pending" },
            { platform: "twitter",   posts: "Daily engagement threads + 2 original posts", status: "on_track" },
          ].map((item) => {
            const c = platformColor[item.platform as Platform];
            return (
              <div key={item.platform} className={`${c.bg} border ${c.border} rounded-xl p-3`}>
                <div className={`flex items-center gap-1.5 text-xs font-semibold mb-1.5 capitalize ${c.text}`}>
                  {platformIcon[item.platform as Platform]}
                  {item.platform}
                </div>
                <p className="text-[11px] text-slate-400 leading-snug">{item.posts}</p>
                <div className={`mt-2 text-[9px] font-semibold uppercase tracking-wide ${
                  item.status === "on_track" ? "text-emerald-400" : "text-yellow-400"
                }`}>
                  {item.status === "on_track" ? "On Track" : "Pending Approval"}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
