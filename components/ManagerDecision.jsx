"use client";

import React from "react";
import { Cpu, CheckCircle } from "lucide-react";

export default function ManagerDecision({ decision }) {
  if (!decision) return null;

  return (
    <div
      className="card p-5 overflow-hidden flex flex-col gap-3 relative border-l-4"
      style={{ borderLeftColor: "#FF6B9D" }} // Manager agent accent color
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[rgba(255,107,157,0.08)] flex items-center justify-center text-[#FF6B9D] border border-[rgba(255,107,157,0.3)] shrink-0 select-none">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h4
              className="text-sm font-semibold text-[var(--text-primary)]"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {decision.title}
            </h4>
            <span
              className="text-[10px] text-[var(--text-muted)] font-mono"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              {new Date(decision.timestamp).toLocaleTimeString()}
            </span>
          </div>
        </div>

        {decision.priority && (
          <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-[4px] border border-[rgba(255,107,157,0.3)] text-[#FF6B9D] bg-[rgba(255,107,157,0.08)]">
            Priority {decision.priority}
          </span>
        )}
      </div>

      <p className="text-xs text-[var(--text-secondary)] pl-11 leading-relaxed">
        {decision.description}
      </p>

      {decision.resolution && (
        <div className="mt-2 ml-11 p-3 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-lg flex items-start gap-2">
          <CheckCircle className="w-4 h-4 text-[var(--green-pulse)] shrink-0 mt-0.5" />
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] uppercase tracking-wider font-bold text-[var(--text-muted)]">
              Resolution Action
            </span>
            <p className="text-xs text-[var(--text-primary)] font-medium leading-relaxed">
              {decision.resolution}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
