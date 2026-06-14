"use client";

import React, { useState } from "react";
import { Calendar, ChevronDown, ChevronUp, AlertCircle, Sparkles } from "lucide-react";
import { formatDistanceToNow, isAfter } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

const PRIORITY_COLORS = {
  5: { border: "var(--red-alert)", text: "var(--red-alert)", bg: "rgba(255, 77, 106, 0.1)" },
  4: { border: "var(--amber-warn)", text: "var(--amber-warn)", bg: "rgba(255, 179, 0, 0.1)" },
  3: { border: "var(--purple-bright)", text: "var(--purple-bright)", bg: "rgba(123, 114, 224, 0.1)" },
  2: { border: "#4A9EFF", text: "#4A9EFF", bg: "rgba(74, 158, 255, 0.1)" },
  1: { border: "var(--text-muted)", text: "var(--text-secondary)", bg: "var(--bg-elevated)" },
};

const RECOMMENDATION_LABELS = {
  "do-now": { text: "Do Now", style: "border-[var(--red-alert)] text-[var(--red-alert)] bg-[rgba(255,77,106,0.1)]" },
  "schedule": { text: "Schedule", style: "border-[var(--purple-bright)] text-[var(--purple-bright)] bg-[rgba(123,114,224,0.1)]" },
  "delegate": { text: "Delegate", style: "border-[#4A9EFF] text-[#4A9EFF] bg-[rgba(74,158,255,0.1)]" },
  "drop": { text: "Drop", style: "border-[var(--text-muted)] text-[var(--text-secondary)] bg-[var(--bg-elevated)]" },
};

export default function TaskCard({ task, onToggleSubtask }) {
  const [showAiNotes, setShowAiNotes] = useState(false);
  const priorityInfo = PRIORITY_COLORS[task.priority] || PRIORITY_COLORS[1];
  const recInfo = RECOMMENDATION_LABELS[task.recommendation] || RECOMMENDATION_LABELS["schedule"];

  const formatDeadline = (dateStr) => {
    if (!dateStr) return { text: "No deadline", color: "text-[var(--text-muted)]" };
    try {
      const date = new Date(dateStr);
      const isOverdue = !isAfter(date, new Date()) && task.status !== "complete";
      const distance = formatDistanceToNow(date, { addSuffix: true });
      return {
        text: distance,
        color: isOverdue ? "text-[var(--red-alert)]" : "text-[var(--text-secondary)]",
        overdue: isOverdue,
      };
    } catch {
      return { text: "Invalid date", color: "text-[var(--text-muted)]" };
    }
  };

  const deadline = formatDeadline(task.deadline);

  return (
    <div
      className="card overflow-hidden flex flex-col justify-between group transition-all duration-300"
      style={{
        borderTop: `2px solid ${priorityInfo.border}`,
        background: `linear-gradient(180deg, ${priorityInfo.bg} 0%, rgba(12,16,28,0.8) 20%, rgba(12,16,28,0.8) 100%)`
      }}
    >
      <div className="p-5 flex flex-col gap-4">
        {/* Top line with Priority Circle */}
        <div className="flex justify-between items-start gap-4">
          <div className="min-w-0">
            <h4
              className="text-base font-bold text-[var(--text-primary)] group-hover:text-white transition-colors leading-snug"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {task.title}
            </h4>
            {task.description && (
              <p className="text-[13px] text-[var(--text-secondary)] mt-1.5 leading-relaxed line-clamp-2">
                {task.description}
              </p>
            )}
          </div>

          {/* Priority Circle Badge */}
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-[11px] shrink-0 border select-none transition-transform group-hover:scale-110"
            style={{
              borderColor: priorityInfo.border,
              color: priorityInfo.text,
              backgroundColor: priorityInfo.bg,
              fontFamily: "var(--font-jetbrains), monospace",
              boxShadow: `0 0 12px ${priorityInfo.bg}`
            }}
          >
            P{task.priority}
          </div>
        </div>

        {/* Subtask checklist */}
        {task.subtasks && task.subtasks.length > 0 && (
          <div className="flex flex-col gap-1.5 mt-2">
            <span className="text-[9px] uppercase tracking-wider font-bold text-[var(--text-muted)] mb-1">
              Checklist
            </span>
            {task.subtasks.map((sub, idx) => (
              <label
                key={idx}
                className="flex items-center gap-3 cursor-pointer select-none text-sm group/label p-2 rounded-md hover:bg-[rgba(255,255,255,0.03)] transition-colors"
              >
                <div className="relative flex items-center justify-center w-4 h-4">
                  <input
                    type="checkbox"
                    checked={sub.done}
                    onChange={() => onToggleSubtask && onToggleSubtask(task.id, idx)}
                    className="absolute inset-0 opacity-0 cursor-pointer z-10 w-full h-full"
                  />
                  <div className={`w-4 h-4 rounded-sm border ${sub.done ? "bg-[var(--purple-core)] border-[var(--purple-core)]" : "bg-transparent border-[var(--border-subtle)] group-hover/label:border-[var(--purple-bright)]"} transition-colors`} />
                  {sub.done && (
                    <svg className="absolute w-2.5 h-2.5 text-white pointer-events-none" viewBox="0 0 12 10" fill="none">
                      <path d="M1 5L4.5 8.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
                <span className={`transition-all ${sub.done ? "line-through text-[var(--text-muted)]" : "text-[var(--text-primary)]"}`}>
                  {sub.text}
                </span>
              </label>
            ))}
          </div>
        )}

        {/* AI Notes and Toggle */}
        {task.aiNotes && (
          <div className="mt-2">
            <button
              onClick={() => setShowAiNotes(!showAiNotes)}
              className="w-full flex items-center justify-between p-2 rounded-lg bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.05)] transition-colors text-[10px] uppercase font-bold tracking-wider text-[var(--cyan-accent)] select-none cursor-pointer"
            >
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Processing Context</span>
              </div>
              {showAiNotes ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
            <AnimatePresence>
              {showAiNotes && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="text-xs italic text-[var(--text-secondary)] mt-2 bg-[rgba(0,212,255,0.05)] p-3 rounded-lg border border-[rgba(0,212,255,0.15)] leading-relaxed">
                    {task.aiNotes}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Card Footer */}
      <div className="px-5 py-3 bg-[rgba(0,0,0,0.3)] border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
        {/* Deadline info */}
        <div className="flex items-center gap-1.5 text-xs font-semibold">
          <Calendar className={`w-3.5 h-3.5 ${deadline.overdue ? "text-[var(--red-alert)]" : "text-[var(--text-muted)]"}`} />
          <span className={deadline.color}>{deadline.text}</span>
          {deadline.overdue && (
            <AlertCircle className="w-3.5 h-3.5 text-[var(--red-alert)] shrink-0 animate-pulse" />
          )}
        </div>

        {/* Recommendation badge */}
        <span
          className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 border rounded-md ${recInfo.style} shadow-sm`}
        >
          {recInfo.text}
        </span>
      </div>
    </div>
  );
}
