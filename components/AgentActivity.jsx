"use client";

import React from "react";
import { formatDistanceToNow } from "date-fns";
import { Activity, Radio } from "lucide-react";
import { getAgentStyle } from "@/lib/agentStyles";
import { motion, AnimatePresence } from "framer-motion";

export default function AgentActivity({ activities = [] }) {
  // Show only latest 8
  const recentLogs = activities.slice(0, 8);

  return (
    <div className="card flex flex-col h-[380px] overflow-hidden relative group">
      {/* Header */}
      <div className="px-6 py-4 border-b border-[var(--border-subtle)] bg-[rgba(255,255,255,0.02)] flex items-center justify-between backdrop-blur-md z-10 relative">
        <div className="flex items-center gap-3">
          <div className="relative flex h-3 w-3 items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--green-pulse)] opacity-60" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--green-pulse)]" />
          </div>
          <h3 
            className="text-sm font-bold text-[var(--text-primary)]"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            Live Activity Feed
          </h3>
        </div>
        <div className="badge badge-purple bg-[rgba(108,99,255,0.1)] border border-[rgba(108,99,255,0.2)]">
          <Radio className="w-3 h-3 animate-pulse" />
          Syncing
        </div>
      </div>

      {/* Feed Container */}
      <div className="flex-grow overflow-y-auto custom-scrollbar p-5 flex flex-col gap-3 relative z-10">
        <AnimatePresence initial={false}>
          {recentLogs.length > 0 ? (
            recentLogs.map((log) => {
              const style = getAgentStyle(log.agent) || { color: "var(--text-muted)", label: "System" };
              
              return (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, x: 20, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="flex flex-col gap-2 p-3 rounded-xl bg-[rgba(22,28,42,0.4)] border border-[rgba(255,255,255,0.03)] hover:bg-[rgba(22,28,42,0.8)] transition-colors relative overflow-hidden"
                >
                  {/* Color Accent Line */}
                  <div 
                    className="absolute left-0 top-0 bottom-0 w-1 opacity-80"
                    style={{ backgroundColor: style.color }}
                  />
                  
                  <div className="flex items-center justify-between ml-2">
                    <span 
                      className="text-[10px] font-bold uppercase tracking-wider"
                      style={{ color: style.color }}
                    >
                      {style.label}
                    </span>
                    <span className="text-[10px] font-mono text-[var(--text-muted)]">
                      {formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}
                    </span>
                  </div>
                  
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed ml-2 font-medium">
                    {log.action}
                  </p>
                </motion.div>
              );
            })
          ) : (
            <div className="h-full flex flex-col items-center justify-center gap-3 text-[var(--text-muted)]">
              <Activity className="w-8 h-8 opacity-20" />
              <p className="text-xs font-mono italic">Waiting for telemetry data...</p>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Fade out bottom overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[var(--bg-surface)] to-transparent pointer-events-none z-20" />
    </div>
  );
}
