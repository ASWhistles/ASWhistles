"use client";

import { useState } from "react";
import {
  Plus,
  Clock,
  CheckCircle2,
  Circle,
  AlertCircle,
  ArrowRightCircle,
  Tag,
  X,
  GripVertical,
  Filter,
} from "lucide-react";
import { initialTodos } from "@/lib/mockData";
import type { Todo, TaskStatus, Priority } from "@/lib/types";

const priorityStyle: Record<Priority, { badge: string; dot: string; label: string }> = {
  urgent: { badge: "badge-urgent", dot: "bg-red-400",    label: "Urgent" },
  high:   { badge: "badge-high",   dot: "bg-orange-400", label: "High" },
  medium: { badge: "badge-medium", dot: "bg-yellow-400", label: "Medium" },
  low:    { badge: "badge-low",    dot: "bg-slate-400",  label: "Low" },
};

const categoryColor: Record<string, string> = {
  marketing:  "bg-pink-500/20 text-pink-400",
  operations: "bg-blue-500/20 text-blue-400",
  finance:    "bg-emerald-500/20 text-emerald-400",
  team:       "bg-violet-500/20 text-violet-400",
  growth:     "bg-amber-500/20 text-amber-400",
  product:    "bg-cyan-500/20 text-cyan-400",
};

const columns: { id: TaskStatus; label: string; icon: React.ReactNode; color: string }[] = [
  { id: "todo",        label: "To Do",       icon: <Circle size={14} />,           color: "text-slate-400" },
  { id: "in_progress", label: "In Progress", icon: <ArrowRightCircle size={14} />, color: "text-blue-400" },
  { id: "review",      label: "Review",      icon: <AlertCircle size={14} />,      color: "text-yellow-400" },
  { id: "done",        label: "Done",        icon: <CheckCircle2 size={14} />,     color: "text-emerald-400" },
];

function TaskCard({
  task,
  onStatusChange,
  onDelete,
}: {
  task: Todo;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onDelete: (id: string) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const p = priorityStyle[task.priority];

  return (
    <div
      className="card card-hover p-3 relative group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* drag handle */}
      <div className="absolute left-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-40 transition-opacity cursor-grab">
        <GripVertical size={12} className="text-slate-500" />
      </div>

      {/* delete */}
      <button
        onClick={() => onDelete(task.id)}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-slate-600 hover:text-red-400 transition-all"
      >
        <X size={12} />
      </button>

      <div className="pl-3 pr-4">
        {/* Priority dot + title */}
        <div className="flex items-start gap-2 mb-2">
          <div className={`w-2 h-2 rounded-full shrink-0 mt-1.5 ${p.dot}`} />
          <p className={`text-xs font-medium leading-snug ${task.status === "done" ? "line-through text-slate-500" : "text-slate-200"}`}>
            {task.title}
          </p>
        </div>

        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-1.5 ml-4">
          <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded border ${p.badge}`}>
            {p.label}
          </span>
          <span className={`text-[9px] px-1.5 py-0.5 rounded ${categoryColor[task.category]}`}>
            {task.category}
          </span>
          {task.dueDate && (
            <span className="flex items-center gap-0.5 text-[9px] text-slate-600">
              <Clock size={8} />
              {task.dueDate.slice(5)}
            </span>
          )}
        </div>

        {/* Tags */}
        {task.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 ml-4 mt-1.5">
            {task.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="flex items-center gap-0.5 text-[9px] text-slate-600">
                <Tag size={7} />
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Status changer */}
        <div className="ml-4 mt-2">
          <select
            value={task.status}
            onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
            className="text-[9px] bg-slate-700/40 border border-slate-600/40 text-slate-400 rounded px-1 py-0.5 focus:outline-none cursor-pointer"
          >
            {columns.map((col) => (
              <option key={col.id} value={col.id}>{col.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default function TasksPanel() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [filterPriority, setFilterPriority] = useState<Priority | "all">("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [addingToColumn, setAddingToColumn] = useState<TaskStatus | null>(null);

  const filteredTodos = todos.filter((t) => {
    const matchPriority = filterPriority === "all" || t.priority === filterPriority;
    const matchCategory = filterCategory === "all" || t.category === filterCategory;
    return matchPriority && matchCategory;
  });

  const handleStatusChange = (id: string, newStatus: TaskStatus) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t)));
  };

  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAddTask = (status: TaskStatus) => {
    if (!newTaskTitle.trim()) return;
    const newTask: Todo = {
      id: `t${Date.now()}`,
      title: newTaskTitle.trim(),
      priority: "medium",
      status,
      category: "marketing",
      tags: [],
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setTodos((prev) => [...prev, newTask]);
    setNewTaskTitle("");
    setAddingToColumn(null);
  };

  const categories = [...new Set(todos.map((t) => t.category))];
  const urgentCount = todos.filter((t) => t.priority === "urgent" && t.status !== "done").length;
  const doneCount = todos.filter((t) => t.status === "done").length;

  return (
    <div className="max-w-7xl space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-white">Task Board</h2>
          <p className="text-sm text-slate-500">
            {todos.filter((t) => t.status !== "done").length} open · {doneCount} completed
            {urgentCount > 0 && (
              <span className="ml-2 text-red-400 font-medium">{urgentCount} urgent</span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Filter size={12} />
            <span>Filter:</span>
          </div>
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value as Priority | "all")}
            className="text-xs bg-slate-800/60 border border-slate-700/50 text-slate-300 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-violet-500/60"
          >
            <option value="all">All Priorities</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="text-xs bg-slate-800/60 border border-slate-700/50 text-slate-300 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-violet-500/60"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Progress bar */}
      <div className="card p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-slate-400">Overall Progress</span>
          <span className="text-xs font-semibold text-white">
            {Math.round((doneCount / todos.length) * 100)}%
          </span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill bg-gradient-to-r from-violet-600 to-indigo-500"
            style={{ width: `${(doneCount / todos.length) * 100}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-slate-600 mt-2">
          {columns.map((col) => {
            const count = todos.filter((t) => t.status === col.id).length;
            return (
              <span key={col.id} className={col.color}>
                {col.label}: {count}
              </span>
            );
          })}
        </div>
      </div>

      {/* Kanban columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {columns.map((col) => {
          const colTasks = filteredTodos.filter((t) => t.status === col.id);
          return (
            <div key={col.id} className="bg-slate-900/40 border border-slate-800/40 rounded-xl p-3">
              {/* Column header */}
              <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-800/60">
                <div className={`flex items-center gap-2 text-xs font-semibold ${col.color}`}>
                  {col.icon}
                  {col.label}
                </div>
                <span className="text-[10px] bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded-full">
                  {colTasks.length}
                </span>
              </div>

              {/* Task cards */}
              <div className="space-y-2 min-h-[80px]">
                {colTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onStatusChange={handleStatusChange}
                    onDelete={handleDelete}
                  />
                ))}
              </div>

              {/* Add task inline */}
              {addingToColumn === col.id ? (
                <div className="mt-2 space-y-2">
                  <input
                    autoFocus
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleAddTask(col.id);
                      if (e.key === "Escape") setAddingToColumn(null);
                    }}
                    placeholder="Task title… (Enter to add)"
                    className="input-base text-xs"
                  />
                  <div className="flex gap-2">
                    <button onClick={() => handleAddTask(col.id)} className="btn-primary text-xs py-1.5">
                      Add
                    </button>
                    <button onClick={() => setAddingToColumn(null)} className="btn-ghost text-xs">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setAddingToColumn(col.id)}
                  className="mt-2 w-full flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-400 py-1.5 rounded-lg hover:bg-slate-800/40 transition-all px-2"
                >
                  <Plus size={12} />
                  Add task
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
