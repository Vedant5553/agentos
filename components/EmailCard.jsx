"use client";

import React from "react";
import { Mail, MessageSquareText } from "lucide-react";

const AVATAR_COLORS = [
  "#4A9EFF", // electric blue
  "#00E5A0", // mint green
  "#FFB300", // amber
  "#7B72E0", // purple
  "#FF6B9D", // coral pink
  "#FF4D6A", // red alert
];

// Helper to get a deterministic color from string
const getColorFromName = (name) => {
  if (!name) return AVATAR_COLORS[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % AVATAR_COLORS.length;
  return AVATAR_COLORS[index];
};

export default function EmailCard({ email }) {
  const avatarColor = getColorFromName(email.from);
  const initial = email.from ? email.from.charAt(0).toUpperCase() : "?";

  const getUrgencyStyles = (urgency) => {
    switch (urgency) {
      case "high":
        return { bg: "rgba(255, 77, 106, 0.08)", text: "var(--red-alert)", border: "rgba(255, 77, 106, 0.3)" };
      case "medium":
        return { bg: "rgba(255, 179, 0, 0.08)", text: "var(--amber-warn)", border: "rgba(255, 179, 0, 0.3)" };
      case "low":
      default:
        return { bg: "rgba(0, 229, 160, 0.08)", text: "var(--green-pulse)", border: "rgba(0, 229, 160, 0.3)" };
    }
  };

  const urgencyStyle = getUrgencyStyles(email.urgency);

  const formatTime = (timeStr) => {
    if (!timeStr) return "";
    try {
      const date = new Date(timeStr);
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      return "";
    }
  };

  return (
    <div className="card p-4 flex flex-col gap-3 hover:border-[var(--border-glow)] transition-all duration-200">
      <div className="flex items-start justify-between gap-3">
        {/* Avatar & Info */}
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 select-none text-[#F1F5F9]"
            style={{ backgroundColor: avatarColor, fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            {initial}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-[var(--text-primary)] truncate">
                {email.from}
              </span>
              <span className="text-[10px] text-[var(--text-muted)] truncate hidden md:inline">
                &lt;{email.email}&gt;
              </span>
            </div>
            <h4
              className="text-sm font-medium text-[var(--text-primary)] truncate mt-0.5"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              {email.subject}
            </h4>
          </div>
        </div>

        {/* Timestamp */}
        <span
          className="text-[10px] text-[var(--text-muted)] shrink-0 font-mono mt-0.5"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        >
          {formatTime(email.timestamp)}
        </span>
      </div>

      {/* Body Summary */}
      <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed pl-11">
        {email.body}
      </p>

      {/* Badges and tags */}
      <div className="flex flex-wrap items-center gap-2 pl-11">
        {/* Urgency Badge */}
        <span
          className="text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-[4px] border"
          style={{
            backgroundColor: urgencyStyle.bg,
            color: urgencyStyle.text,
            borderColor: urgencyStyle.border,
          }}
        >
          {email.urgency}
        </span>

        {/* Category Chip */}
        {email.category && (
          <span className="text-[9px] font-semibold text-[var(--text-secondary)] px-2 py-0.5 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] uppercase tracking-wider">
            {email.category}
          </span>
        )}

        {/* Draft Chip */}
        {email.hasDraft && (
          <span
            className="text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-[4px] border flex items-center gap-1"
            style={{
              backgroundColor: "rgba(123, 114, 224, 0.08)",
              color: "var(--purple-bright)",
              borderColor: "rgba(123, 114, 224, 0.3)",
            }}
          >
            <MessageSquareText className="w-2.5 h-2.5" />
            <span>Has Draft Reply</span>
          </span>
        )}
      </div>
    </div>
  );
}
