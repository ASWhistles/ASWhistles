"use client";

import { useState } from "react";
import {
  Lightbulb,
  Bookmark,
  BookmarkCheck,
  X,
  Shuffle,
  Hash,
  Megaphone,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
} from "lucide-react";
import { initialContentIdeas } from "@/lib/mockData";
import type { ContentIdea, Platform, ContentFormat } from "@/lib/types";

const formatBadge: Record<ContentFormat, string> = {
  reel:     "bg-pink-500/20 text-pink-400 border-pink-500/30",
  post:     "bg-blue-500/20 text-blue-400 border-blue-500/30",
  story:    "bg-amber-500/20 text-amber-400 border-amber-500/30",
  thread:   "bg-violet-500/20 text-violet-400 border-violet-500/30",
  carousel: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  video:    "bg-red-500/20 text-red-400 border-red-500/30",
  blog:     "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  podcast:  "bg-orange-500/20 text-orange-400 border-orange-500/30",
};

const platformColors: Record<Platform, string> = {
  instagram: "text-pink-400",
  tiktok:    "text-slate-300",
  linkedin:  "text-blue-400",
  twitter:   "text-sky-400",
  youtube:   "text-red-400",
  facebook:  "text-indigo-400",
};

// Bonus ideas for the "Generate More" button
const bonusIdeas: Omit<ContentIdea, "id" | "saved" | "dismissed" | "generatedAt">[] = [
  {
    title: "The $0 Marketing Strategy That Works",
    platforms: ["tiktok", "instagram"],
    format: "reel",
    hook: "'I helped a brand grow 10K followers in 30 days with zero ad spend. Here's exactly what we did:'",
    caption: "Organic is NOT dead. It just requires the right strategy. Here are the 5 moves that consistently work for our clients 📈 #OrganicGrowth #MarketingTips",
    cta: "Save this and try move #3 this week. Drop your results in the comments.",
    hashtags: ["#organicgrowth", "#marketingtips", "#zerodollarmarketing"],
    trendTie: "Creator Economy",
  },
  {
    title: "Client Red Flags Every Brand Should Know",
    platforms: ["linkedin", "twitter"],
    format: "thread",
    hook: "After 5 years in agency marketing, here are 8 client red flags that always lead to failed campaigns (thread):",
    caption: "This is the post I wish existed when I started. Some of these will sting 😬 But the best client relationships start with honest conversations.",
    cta: "Share this with any brand considering hiring an agency.",
    hashtags: ["#agencylife", "#marketingfounders", "#brandstrategy"],
  },
  {
    title: "Before & After: Social Media Audit",
    platforms: ["instagram", "linkedin"],
    format: "carousel",
    hook: "Slide 1: We audited a brand's Instagram. Here's what we found (and fixed):",
    caption: "A social media audit doesn't have to be scary. It should be your roadmap. We're sharing the exact framework we use with every new client.",
    cta: "DM us 'AUDIT' to get our free social audit checklist.",
    hashtags: ["#socialmediaaudit", "#instagramstrategy", "#digitalmarketing"],
  },
];

function IdeaCard({
  idea,
  onSave,
  onDismiss,
}: {
  idea: ContentIdea;
  onSave: (id: string) => void;
  onDismiss: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState<"hook" | "caption" | "cta" | null>(null);

  const copyText = (text: string, field: "hook" | "caption" | "cta") => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(field);
    setTimeout(() => setCopied(null), 2000);
  };

  if (idea.dismissed) return null;

  return (
    <div className={`card p-4 transition-all duration-300 ${idea.saved ? "border-violet-500/40 bg-violet-900/10" : ""}`}>
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold text-white mb-1.5">{idea.title}</h3>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-[10px] px-2 py-0.5 rounded-full border ${formatBadge[idea.format]}`}>
              {idea.format}
            </span>
            {idea.platforms.map((p) => (
              <span key={p} className={`text-[10px] capitalize font-medium ${platformColors[p]}`}>
                {p}
              </span>
            ))}
            {idea.trendTie && (
              <span className="text-[9px] text-orange-400 flex items-center gap-0.5">
                🔥 {idea.trendTie}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => onSave(idea.id)}
            className={`p-1.5 rounded-lg transition-all ${
              idea.saved
                ? "text-violet-400 bg-violet-500/20"
                : "text-slate-600 hover:text-violet-400 hover:bg-violet-500/10"
            }`}
            title={idea.saved ? "Unsave" : "Save idea"}
          >
            {idea.saved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
          </button>
          <button
            onClick={() => onDismiss(idea.id)}
            className="p-1.5 rounded-lg text-slate-700 hover:text-red-400 hover:bg-red-500/10 transition-all"
            title="Dismiss"
          >
            <X size={15} />
          </button>
        </div>
      </div>

      {/* Hook */}
      <div className="mb-2.5">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">Hook</span>
          <button
            onClick={() => copyText(idea.hook, "hook")}
            className="flex items-center gap-1 text-[10px] text-slate-600 hover:text-slate-300 transition-colors"
          >
            {copied === "hook" ? <Check size={10} className="text-emerald-400" /> : <Copy size={10} />}
            {copied === "hook" ? "Copied!" : "Copy"}
          </button>
        </div>
        <div className="bg-slate-800/60 rounded-lg p-2.5 border border-slate-700/40">
          <p className="text-xs text-slate-300 leading-relaxed italic">{idea.hook}</p>
        </div>
      </div>

      {/* Expand for full caption & CTA */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between text-xs text-slate-500 hover:text-slate-300 transition-colors py-1.5"
      >
        <span>Full caption & CTA</span>
        {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      </button>

      {expanded && (
        <div className="space-y-2.5 mt-1 animate-fade-in">
          {/* Caption */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">Caption</span>
              <button
                onClick={() => copyText(idea.caption, "caption")}
                className="flex items-center gap-1 text-[10px] text-slate-600 hover:text-slate-300 transition-colors"
              >
                {copied === "caption" ? <Check size={10} className="text-emerald-400" /> : <Copy size={10} />}
                {copied === "caption" ? "Copied!" : "Copy"}
              </button>
            </div>
            <div className="bg-slate-800/60 rounded-lg p-2.5 border border-slate-700/40">
              <p className="text-xs text-slate-300 leading-relaxed">{idea.caption}</p>
            </div>
          </div>

          {/* CTA */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1">
                <Megaphone size={10} className="text-violet-400" />
                <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">CTA</span>
              </div>
              <button
                onClick={() => copyText(idea.cta, "cta")}
                className="flex items-center gap-1 text-[10px] text-slate-600 hover:text-slate-300 transition-colors"
              >
                {copied === "cta" ? <Check size={10} className="text-emerald-400" /> : <Copy size={10} />}
                {copied === "cta" ? "Copied!" : "Copy"}
              </button>
            </div>
            <div className="bg-violet-500/10 border border-violet-500/20 rounded-lg p-2.5">
              <p className="text-xs text-violet-300 leading-relaxed">{idea.cta}</p>
            </div>
          </div>

          {/* Hashtags */}
          <div className="flex flex-wrap gap-1.5">
            {idea.hashtags.map((tag) => (
              <span key={tag} className="flex items-center gap-0.5 text-[10px] text-slate-500 hover:text-violet-400 cursor-pointer transition-colors">
                <Hash size={9} />
                {tag.replace("#", "")}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function IdeasPanel() {
  const [ideas, setIdeas] = useState<ContentIdea[]>(initialContentIdeas);
  const [filterFormat, setFilterFormat] = useState<ContentFormat | "all">("all");
  const [showSaved, setShowSaved] = useState(false);

  const handleSave = (id: string) =>
    setIdeas((prev) => prev.map((i) => (i.id === id ? { ...i, saved: !i.saved } : i)));

  const handleDismiss = (id: string) =>
    setIdeas((prev) => prev.map((i) => (i.id === id ? { ...i, dismissed: true } : i)));

  const generateMore = () => {
    const newIdeas: ContentIdea[] = bonusIdeas.map((idea, idx) => ({
      ...idea,
      id: `ci_bonus_${Date.now()}_${idx}`,
      saved: false,
      dismissed: false,
      generatedAt: new Date().toISOString().slice(0, 10),
    }));
    setIdeas((prev) => [...prev, ...newIdeas]);
  };

  const formats = [...new Set(ideas.filter((i) => !i.dismissed).map((i) => i.format))];

  const filtered = ideas.filter((i) => {
    if (i.dismissed) return false;
    const matchFormat = filterFormat === "all" || i.format === filterFormat;
    const matchSaved = !showSaved || i.saved;
    return matchFormat && matchSaved;
  });

  const savedCount = ideas.filter((i) => i.saved && !i.dismissed).length;
  const activeCount = ideas.filter((i) => !i.dismissed).length;

  return (
    <div className="max-w-7xl space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-lg font-bold text-white">Content Ideas</h2>
          <p className="text-sm text-slate-500">
            {activeCount} ideas · {savedCount} saved
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setShowSaved(!showSaved)}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-all flex items-center gap-1.5 ${
              showSaved
                ? "bg-violet-600/20 text-violet-300 border-violet-600/40"
                : "text-slate-400 border-slate-700/50 hover:text-slate-200 hover:bg-slate-800/50"
            }`}
          >
            <BookmarkCheck size={12} />
            Saved ({savedCount})
          </button>
          <button
            onClick={generateMore}
            className="btn-primary text-xs"
          >
            <Sparkles size={13} />
            Generate More
          </button>
        </div>
      </div>

      {/* Intro callout */}
      <div className="bg-gradient-to-r from-violet-900/30 to-indigo-900/20 border border-violet-700/30 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <Lightbulb size={18} className="text-yellow-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Ideas are generated based on your{" "}
              <span className="text-violet-400 font-medium">current trending topics</span>,{" "}
              <span className="text-violet-400 font-medium">active clients</span>, and{" "}
              <span className="text-violet-400 font-medium">your agency&apos;s content pillars</span>.
              Save your favourites, copy hooks & captions directly, or dismiss ideas you&apos;ve already used.
            </p>
          </div>
        </div>
      </div>

      {/* Format filter */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setFilterFormat("all")}
          className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
            filterFormat === "all"
              ? "bg-violet-600/20 text-violet-300 border-violet-600/40"
              : "text-slate-400 border-slate-700/50 hover:text-slate-200 hover:bg-slate-800/50"
          }`}
        >
          All Formats
        </button>
        {formats.map((f) => (
          <button
            key={f}
            onClick={() => setFilterFormat(f)}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-all capitalize ${
              filterFormat === f
                ? "bg-violet-600/20 text-violet-300 border-violet-600/40"
                : "text-slate-400 border-slate-700/50 hover:text-slate-200 hover:bg-slate-800/50"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Ideas grid */}
      {filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <Shuffle size={32} className="text-slate-700 mx-auto mb-3" />
          <p className="text-sm text-slate-600 mb-4">No ideas match your filter.</p>
          <button onClick={generateMore} className="btn-primary mx-auto">
            <Sparkles size={13} />
            Generate new ideas
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((idea) => (
            <IdeaCard
              key={idea.id}
              idea={idea}
              onSave={handleSave}
              onDismiss={handleDismiss}
            />
          ))}
        </div>
      )}

      {/* Content pillars guide */}
      <div className="card p-5">
        <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
          <Lightbulb size={14} className="text-yellow-400" />
          ASWhistles Content Pillars
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            { pillar: "Education",      desc: "Marketing tips, how-to's, industry insights", color: "border-blue-500/40 text-blue-400" },
            { pillar: "Social Proof",   desc: "Case studies, results, client wins", color: "border-emerald-500/40 text-emerald-400" },
            { pillar: "Behind-Scenes",  desc: "Agency life, team, process", color: "border-violet-500/40 text-violet-400" },
            { pillar: "Thought Leader", desc: "CEO POV, industry takes, hot opinions", color: "border-orange-500/40 text-orange-400" },
            { pillar: "Entertainment",  desc: "Relatable agency humour, trending formats", color: "border-pink-500/40 text-pink-400" },
          ].map((item) => (
            <div key={item.pillar} className={`bg-slate-800/30 border rounded-xl p-3 ${item.color.split(" ")[0]}`}>
              <div className={`text-xs font-bold mb-1 ${item.color.split(" ")[1]}`}>{item.pillar}</div>
              <p className="text-[10px] text-slate-500 leading-snug">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
