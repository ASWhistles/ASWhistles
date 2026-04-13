// ─── Core Enums ────────────────────────────────────────────────────────────────

export type Priority = "urgent" | "high" | "medium" | "low";
export type TaskStatus = "todo" | "in_progress" | "review" | "done";
export type ProjectStatus = "on_track" | "at_risk" | "behind" | "completed";
export type EventType = "meeting" | "call" | "deadline" | "review" | "personal" | "content";
export type Platform = "instagram" | "tiktok" | "linkedin" | "twitter" | "facebook" | "youtube";
export type ContentFormat = "reel" | "post" | "story" | "thread" | "carousel" | "video" | "blog" | "podcast";
export type EmailCategory = "client" | "team" | "partner" | "newsletter" | "vendor" | "press";

// ─── Todo / Task ────────────────────────────────────────────────────────────────

export interface Todo {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: TaskStatus;
  dueDate?: string;
  category: "marketing" | "operations" | "finance" | "team" | "growth" | "product";
  tags: string[];
  assignee?: string;
  createdAt: string;
}

// ─── Project ────────────────────────────────────────────────────────────────────

export interface Project {
  id: string;
  name: string;
  client: string;
  description: string;
  progress: number;
  status: ProjectStatus;
  startDate: string;
  dueDate: string;
  budget: number;
  spent: number;
  team: string[];
  nextMilestone: string;
  tags: string[];
}

// ─── Calendar Event ─────────────────────────────────────────────────────────────

export interface CalendarEvent {
  id: string;
  title: string;
  startTime: string; // "HH:MM"
  endTime: string;
  date: string;      // "YYYY-MM-DD"
  type: EventType;
  attendees?: string[];
  location?: string;
  notes?: string;
  isRecurring?: boolean;
}

// ─── Email ──────────────────────────────────────────────────────────────────────

export interface Email {
  id: string;
  from: string;
  fromEmail: string;
  subject: string;
  preview: string;
  receivedAt: string;
  priority: Priority;
  read: boolean;
  starred: boolean;
  category: EmailCategory;
  hasAttachment?: boolean;
}

// ─── Social Media ───────────────────────────────────────────────────────────────

export interface SocialMetrics {
  platform: Platform;
  handle: string;
  followers: number;
  followersChange: number; // % change this week
  engagementRate: number;
  reach: number;
  impressions: number;
  postsThisWeek: number;
  topPostCaption: string;
  topPostLikes: number;
  color: string;
}

export interface SocialPost {
  id: string;
  platform: Platform;
  caption: string;
  scheduledFor?: string;
  status: "draft" | "scheduled" | "published";
  likes?: number;
  comments?: number;
  shares?: number;
  reach?: number;
}

// ─── Trend ──────────────────────────────────────────────────────────────────────

export interface Trend {
  id: string;
  topic: string;
  platforms: Platform[];
  volume: string;
  sentiment: "positive" | "neutral" | "negative";
  relevanceScore: number;
  hashtags: string[];
  opportunity: string;
  category: "content" | "industry" | "culture" | "competitor" | "keyword";
  risingRate: string;
}

// ─── Content Idea ───────────────────────────────────────────────────────────────

export interface ContentIdea {
  id: string;
  title: string;
  platforms: Platform[];
  format: ContentFormat;
  hook: string;
  caption: string;
  cta: string;
  hashtags: string[];
  saved: boolean;
  dismissed: boolean;
  generatedAt: string;
  trendTie?: string;
}

// ─── KPI / Metric ───────────────────────────────────────────────────────────────

export interface KPI {
  label: string;
  value: string;
  change: string;
  changeType: "up" | "down" | "neutral";
  icon: string;
  color: string;
}

// ─── Navigation ─────────────────────────────────────────────────────────────────

export type NavSection =
  | "overview"
  | "calendar"
  | "tasks"
  | "projects"
  | "email"
  | "social"
  | "trends"
  | "ideas";
