"use client";

import { useState } from "react";
import {
  Mail,
  Star,
  Paperclip,
  Search,
  Archive,
  Reply,
  Trash2,
  ExternalLink,
  Circle,
  Filter,
} from "lucide-react";
import { initialEmails } from "@/lib/mockData";
import type { Email, EmailCategory } from "@/lib/types";

const priorityDot: Record<string, string> = {
  urgent: "bg-red-400",
  high:   "bg-orange-400",
  medium: "bg-blue-400",
  low:    "bg-slate-600",
};

const categoryBadge: Record<EmailCategory, string> = {
  client:     "bg-blue-500/20 text-blue-400",
  team:       "bg-violet-500/20 text-violet-400",
  partner:    "bg-emerald-500/20 text-emerald-400",
  newsletter: "bg-slate-500/20 text-slate-400",
  vendor:     "bg-amber-500/20 text-amber-400",
  press:      "bg-pink-500/20 text-pink-400",
};

function EmailRow({
  email,
  isSelected,
  onSelect,
  onStar,
  onRead,
  onDelete,
}: {
  email: Email;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onStar: (id: string) => void;
  onRead: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const timeStr = new Date(email.receivedAt).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <div
      onClick={() => { onSelect(email.id); onRead(email.id); }}
      className={`
        flex items-start gap-3 px-4 py-3.5 cursor-pointer border-b border-slate-800/40
        transition-all duration-200 group relative
        ${isSelected ? "bg-violet-600/10 border-l-2 border-l-violet-500" : "hover:bg-slate-800/30"}
        ${!email.read ? "bg-slate-800/20" : ""}
      `}
    >
      {/* Priority indicator */}
      <div className={`w-2 h-2 rounded-full shrink-0 mt-2 ${priorityDot[email.priority]}`} />

      {/* Star */}
      <button
        onClick={(e) => { e.stopPropagation(); onStar(email.id); }}
        className="shrink-0 mt-0.5"
      >
        <Star
          size={14}
          className={`transition-colors ${email.starred ? "fill-yellow-400 text-yellow-400" : "text-slate-700 hover:text-yellow-400"}`}
        />
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-0.5">
          <span className={`text-xs font-semibold truncate ${!email.read ? "text-white" : "text-slate-300"}`}>
            {email.from}
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            {email.hasAttachment && <Paperclip size={11} className="text-slate-600" />}
            <span className="text-[10px] text-slate-600">{timeStr}</span>
          </div>
        </div>
        <div className={`text-xs mb-1 truncate ${!email.read ? "text-slate-200 font-medium" : "text-slate-400"}`}>
          {email.subject}
        </div>
        <div className="flex items-center gap-2">
          <p className="text-[11px] text-slate-500 truncate flex-1">{email.preview}</p>
          <span className={`shrink-0 text-[9px] px-1.5 py-0.5 rounded ${categoryBadge[email.category]}`}>
            {email.category}
          </span>
        </div>
      </div>

      {/* Quick actions on hover */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden group-hover:flex items-center gap-1 bg-slate-900/80 rounded-lg px-1.5 py-1 border border-slate-700/50">
        <button
          onClick={(e) => { e.stopPropagation(); }}
          className="p-1 text-slate-600 hover:text-blue-400 transition-colors"
          title="Reply"
        >
          <Reply size={12} />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); }}
          className="p-1 text-slate-600 hover:text-slate-300 transition-colors"
          title="Archive"
        >
          <Archive size={12} />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(email.id); }}
          className="p-1 text-slate-600 hover:text-red-400 transition-colors"
          title="Delete"
        >
          <Trash2 size={12} />
        </button>
      </div>
    </div>
  );
}

export default function EmailPanel() {
  const [emails, setEmails] = useState<Email[]>(initialEmails);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState<EmailCategory | "all">("all");
  const [filterUnread, setFilterUnread] = useState(false);

  const handleStar = (id: string) =>
    setEmails((prev) => prev.map((e) => (e.id === id ? { ...e, starred: !e.starred } : e)));

  const handleRead = (id: string) =>
    setEmails((prev) => prev.map((e) => (e.id === id ? { ...e, read: true } : e)));

  const handleDelete = (id: string) =>
    setEmails((prev) => prev.filter((e) => e.id !== id));

  const filtered = emails.filter((e) => {
    const matchSearch =
      !search ||
      e.from.toLowerCase().includes(search.toLowerCase()) ||
      e.subject.toLowerCase().includes(search.toLowerCase()) ||
      e.preview.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCategory === "all" || e.category === filterCategory;
    const matchUnread = !filterUnread || !e.read;
    return matchSearch && matchCat && matchUnread;
  });

  const selected = emails.find((e) => e.id === selectedId);
  const unreadCount = emails.filter((e) => !e.read).length;
  const urgentCount = emails.filter((e) => e.priority === "urgent" && !e.read).length;

  const categories: EmailCategory[] = ["client", "team", "partner", "press", "newsletter", "vendor"];

  return (
    <div className="max-w-7xl space-y-5">
      {/* Header stats */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-lg font-bold text-white">Inbox</h2>
          <p className="text-sm text-slate-500">
            {unreadCount} unread
            {urgentCount > 0 && (
              <span className="ml-2 text-red-400">{urgentCount} urgent</span>
            )}
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setFilterUnread(!filterUnread)}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-all flex items-center gap-1.5 ${
              filterUnread
                ? "bg-violet-600/20 text-violet-300 border-violet-600/40"
                : "text-slate-400 border-slate-700/50 hover:text-slate-200 hover:bg-slate-800/50"
            }`}
          >
            <Circle size={8} className={filterUnread ? "fill-violet-400 text-violet-400" : ""} />
            Unread only
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Email list */}
        <div className="xl:col-span-3 card overflow-hidden">
          {/* Search + filter bar */}
          <div className="p-3 border-b border-slate-700/50 space-y-2">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search emails…"
                className="input-base pl-9 text-xs py-2"
              />
            </div>
            <div className="flex gap-1.5 flex-wrap">
              <button
                onClick={() => setFilterCategory("all")}
                className={`text-[10px] px-2 py-1 rounded-lg border transition-all ${
                  filterCategory === "all"
                    ? "bg-violet-600/20 text-violet-300 border-violet-600/30"
                    : "text-slate-500 border-slate-700/40 hover:text-slate-300"
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`text-[10px] px-2 py-1 rounded-lg border transition-all ${
                    filterCategory === cat
                      ? "bg-violet-600/20 text-violet-300 border-violet-600/30"
                      : "text-slate-500 border-slate-700/40 hover:text-slate-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Email rows */}
          <div className="divide-y divide-slate-800/40 overflow-y-auto max-h-[520px]">
            {filtered.length === 0 ? (
              <div className="py-12 text-center text-sm text-slate-600">No emails match your filter.</div>
            ) : (
              filtered.map((email) => (
                <EmailRow
                  key={email.id}
                  email={email}
                  isSelected={selectedId === email.id}
                  onSelect={setSelectedId}
                  onStar={handleStar}
                  onRead={handleRead}
                  onDelete={handleDelete}
                />
              ))
            )}
          </div>
        </div>

        {/* Email detail / action pane */}
        <div className="xl:col-span-2 space-y-4">
          {selected ? (
            <div className="card p-5 animate-fade-in">
              {/* Email header */}
              <div className="mb-4 pb-4 border-b border-slate-700/50">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-sm font-semibold text-white leading-snug">{selected.subject}</h3>
                  <button className="text-slate-600 hover:text-slate-300 shrink-0">
                    <ExternalLink size={14} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-medium text-slate-300">{selected.from}</div>
                    <div className="text-[10px] text-slate-600">{selected.fromEmail}</div>
                  </div>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded ${categoryBadge[selected.category]}`}>
                    {selected.category}
                  </span>
                </div>
              </div>

              {/* Email body preview */}
              <p className="text-xs text-slate-300 leading-relaxed mb-5">{selected.preview}</p>

              {/* AI-suggested reply starters */}
              <div className="bg-violet-900/20 border border-violet-700/30 rounded-xl p-4 mb-4">
                <div className="text-[10px] font-semibold text-violet-400 uppercase tracking-widest mb-3">
                  Suggested Reply Starters
                </div>
                <div className="space-y-2">
                  {selected.category === "client" && [
                    "Thanks for the update — I'll review and get back to you by [time] today.",
                    "Appreciate you flagging this. Let me loop in [team member] and we'll have a plan by tomorrow.",
                    "Confirmed — I'll take a look at the attachment and share feedback shortly.",
                  ].map((s, i) => (
                    <div key={i} className="text-[11px] text-slate-300 bg-slate-800/40 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-700/40 transition-all border border-slate-700/30">
                      {s}
                    </div>
                  ))}
                  {selected.category === "team" && [
                    "Thanks for the heads up — let&apos;s connect on this. Can you hop on a quick call today?",
                    "Got it. I&apos;ll review and share my take before EOD.",
                    "Great work! Let&apos;s move forward — next step is…",
                  ].map((s, i) => (
                    <div key={i} className="text-[11px] text-slate-300 bg-slate-800/40 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-700/40 transition-all border border-slate-700/30">
                      {s}
                    </div>
                  ))}
                  {(selected.category === "partner" || selected.category === "press") && [
                    "Thanks so much — really excited about this. Let&apos;s sync to align on details.",
                    "I appreciate you reaching out. I&apos;ll have a response to you within 24 hours.",
                    "This is great timing — I&apos;d love to connect further. Are you free this week?",
                  ].map((s, i) => (
                    <div key={i} className="text-[11px] text-slate-300 bg-slate-800/40 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-700/40 transition-all border border-slate-700/30">
                      {s}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-2">
                <button className="btn-primary flex-1 justify-center text-xs">
                  <Reply size={13} />
                  Reply
                </button>
                <button className="btn-secondary text-xs">
                  <Archive size={13} />
                  Archive
                </button>
              </div>
            </div>
          ) : (
            <div className="card p-8 text-center">
              <Mail size={32} className="text-slate-700 mx-auto mb-3" />
              <p className="text-sm text-slate-600">Select an email to read and reply</p>
            </div>
          )}

          {/* Priority flags */}
          <div className="card p-4">
            <div className="text-xs font-semibold text-white mb-3 flex items-center gap-2">
              <Filter size={12} className="text-violet-400" />
              Needs Your Attention
            </div>
            <div className="space-y-2">
              {emails
                .filter((e) => e.priority === "urgent" || e.starred)
                .slice(0, 4)
                .map((e) => (
                  <div
                    key={e.id}
                    onClick={() => { setSelectedId(e.id); handleRead(e.id); }}
                    className="flex items-start gap-2 p-2 rounded-lg hover:bg-slate-700/30 cursor-pointer transition-all"
                  >
                    <div className={`w-2 h-2 rounded-full shrink-0 mt-1.5 ${priorityDot[e.priority]}`} />
                    <div className="min-w-0">
                      <div className="text-[11px] font-medium text-slate-200 truncate">{e.from}</div>
                      <div className="text-[10px] text-slate-500 truncate">{e.subject}</div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
