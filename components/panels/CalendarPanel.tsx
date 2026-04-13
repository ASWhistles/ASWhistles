"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Users, RefreshCw, StickyNote } from "lucide-react";
import { calendarEvents } from "@/lib/mockData";
import type { CalendarEvent } from "@/lib/types";

const WEEK_START = "2026-04-13"; // Monday

const days = [
  { label: "Mon", date: "2026-04-13" },
  { label: "Tue", date: "2026-04-14" },
  { label: "Wed", date: "2026-04-15" },
  { label: "Thu", date: "2026-04-16" },
  { label: "Fri", date: "2026-04-17" },
  { label: "Sat", date: "2026-04-18" },
  { label: "Sun", date: "2026-04-19" },
];

const typeStyle: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  meeting:  { bg: "bg-blue-500/15",    text: "text-blue-300",    border: "border-blue-500/30",    dot: "bg-blue-400" },
  call:     { bg: "bg-emerald-500/15", text: "text-emerald-300", border: "border-emerald-500/30", dot: "bg-emerald-400" },
  deadline: { bg: "bg-red-500/15",     text: "text-red-300",     border: "border-red-500/30",     dot: "bg-red-400" },
  review:   { bg: "bg-violet-500/15",  text: "text-violet-300",  border: "border-violet-500/30",  dot: "bg-violet-400" },
  content:  { bg: "bg-pink-500/15",    text: "text-pink-300",    border: "border-pink-500/30",    dot: "bg-pink-400" },
  personal: { bg: "bg-slate-500/15",   text: "text-slate-300",   border: "border-slate-500/30",   dot: "bg-slate-400" },
};

const typeLabel: Record<string, string> = {
  meeting: "Meeting", call: "Call", deadline: "Deadline",
  review: "Review", content: "Content", personal: "Personal",
};

function EventCard({ event, isExpanded, onToggle }: {
  event: CalendarEvent;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const s = typeStyle[event.type];
  return (
    <div
      onClick={onToggle}
      className={`
        rounded-lg border p-2.5 cursor-pointer transition-all duration-200 mb-2
        ${s.bg} ${s.border} hover:brightness-110
      `}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className={`text-xs font-semibold leading-snug ${s.text}`}>{event.title}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {event.startTime} — {event.endTime}
          </div>
        </div>
        <span className={`shrink-0 text-[9px] uppercase tracking-wide font-bold px-1.5 py-0.5 rounded border ${s.bg} ${s.text} ${s.border}`}>
          {typeLabel[event.type]}
        </span>
      </div>

      {isExpanded && (
        <div className="mt-2.5 pt-2.5 border-t border-white/10 space-y-1.5 text-xs text-slate-300">
          {event.attendees && event.attendees.length > 0 && (
            <div className="flex items-center gap-1.5">
              <Users size={11} className="text-slate-500" />
              <span>{event.attendees.join(", ")}</span>
            </div>
          )}
          {event.location && (
            <div className="flex items-center gap-1.5">
              <MapPin size={11} className="text-slate-500" />
              <span>{event.location}</span>
            </div>
          )}
          {event.isRecurring && (
            <div className="flex items-center gap-1.5">
              <RefreshCw size={11} className="text-slate-500" />
              <span className="text-slate-400">Recurring</span>
            </div>
          )}
          {event.notes && (
            <div className="flex items-start gap-1.5">
              <StickyNote size={11} className="text-slate-500 mt-0.5" />
              <span className="text-slate-400 leading-relaxed">{event.notes}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function CalendarPanel() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const today = "2026-04-13";

  const counts = days.reduce<Record<string, number>>((acc, d) => {
    acc[d.date] = calendarEvents.filter((e) => e.date === d.date).length;
    return acc;
  }, {});

  const weekEvents = calendarEvents.sort((a, b) => a.startTime.localeCompare(b.startTime));

  // Group by type for legend
  const typeCounts = calendarEvents.reduce<Record<string, number>>((acc, e) => {
    acc[e.type] = (acc[e.type] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="max-w-7xl space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white">Week of April 13 – 19, 2026</h2>
          <p className="text-sm text-slate-500">
            {calendarEvents.length} events this week
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg text-slate-500 hover:text-white hover:bg-slate-800/60 transition-all">
            <ChevronLeft size={18} />
          </button>
          <button className="px-3 py-1.5 text-xs font-medium text-violet-400 bg-violet-500/10 border border-violet-500/20 rounded-lg hover:bg-violet-500/20 transition-all">
            This Week
          </button>
          <button className="p-2 rounded-lg text-slate-500 hover:text-white hover:bg-slate-800/60 transition-all">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3">
        {Object.entries(typeCounts).map(([type, count]) => {
          const s = typeStyle[type];
          return (
            <div key={type} className="flex items-center gap-1.5 text-xs text-slate-400">
              <div className={`w-2 h-2 rounded-full ${s.dot}`} />
              <span>{typeLabel[type]} ({count})</span>
            </div>
          );
        })}
      </div>

      {/* Week grid */}
      <div className="grid grid-cols-7 gap-3">
        {days.map((day) => {
          const isToday = day.date === today;
          const dayEvents = weekEvents.filter((e) => e.date === day.date);
          const dayNum = parseInt(day.date.split("-")[2]);

          return (
            <div key={day.date} className="min-w-0">
              {/* Day header */}
              <div className={`text-center mb-3 pb-3 border-b ${isToday ? "border-violet-600/40" : "border-slate-800/60"}`}>
                <div className={`text-[10px] font-semibold uppercase tracking-widest mb-1 ${isToday ? "text-violet-400" : "text-slate-500"}`}>
                  {day.label}
                </div>
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center mx-auto
                  text-sm font-bold transition-all
                  ${isToday
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-600/30"
                    : "text-slate-300 hover:bg-slate-700/40"
                  }
                `}>
                  {dayNum}
                </div>
                {counts[day.date] > 0 && (
                  <div className="text-[9px] text-slate-600 mt-1.5">
                    {counts[day.date]} event{counts[day.date] !== 1 ? "s" : ""}
                  </div>
                )}
              </div>

              {/* Events */}
              <div>
                {dayEvents.length === 0 ? (
                  <div className="text-center py-4">
                    <div className="text-[10px] text-slate-700">Free</div>
                  </div>
                ) : (
                  dayEvents.map((event) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      isExpanded={expandedId === event.id}
                      onToggle={() =>
                        setExpandedId(expandedId === event.id ? null : event.id)
                      }
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Upcoming highlights */}
      <div className="card p-5">
        <h3 className="text-sm font-semibold text-white mb-4">This Week&apos;s Highlights</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              title: "Investor Call — Sandra Reyes",
              day: "Tuesday, Apr 14",
              time: "4:00 PM",
              note: "Bring Q1 metrics + Q2 growth projections",
              color: "border-l-violet-500",
            },
            {
              title: "New Biz Pitch — FolioCo",
              day: "Thursday, Apr 16",
              time: "2:00 PM",
              note: "Social audit + proposed strategy deck ready",
              color: "border-l-emerald-500",
            },
            {
              title: "Podcast Recording — Sage Wellness Ep. 5",
              day: "Wednesday, Apr 15",
              time: "1:00 PM",
              note: "Second-to-last episode — confirm guest prep",
              color: "border-l-pink-500",
            },
          ].map((h) => (
            <div key={h.title} className={`bg-slate-800/40 rounded-xl p-4 border-l-2 ${h.color}`}>
              <div className="text-xs font-semibold text-white mb-1">{h.title}</div>
              <div className="text-[11px] text-slate-400 mb-2">{h.day} · {h.time}</div>
              <div className="text-[11px] text-slate-500 leading-relaxed">{h.note}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
