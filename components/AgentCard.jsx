"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, Mail, Calendar, CheckSquare, Search, Cpu, Play } from "lucide-react";
import PulseRing from "./PulseRing";
import StatusDot from "./StatusDot";
import { getAgentStyle } from "@/lib/agentStyles";
import { formatDistanceToNow } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

const iconMap = { Mail, Calendar, CheckSquare, Search, Cpu };

export default function AgentCard({ agent, onRunNow }) {
  const [expanded, setExpanded] = useState(false);
  const style = getAgentStyle(agent.key);
  const IconComponent = iconMap[style.icon] || Cpu;
  const isRunning = agent.status === "running";

  const formatLastRun = (dateStr) => {
    if (!dateStr) return "Never";
    try {
      return formatDistanceToNow(new Date(dateStr), { addSuffix: true });
    } catch {
      return "Unknown";
    }
  };

  return (
    <motion.div 
      className="card relative overflow-hidden flex flex-col transition-all duration-500 group"
      style={{
        borderTopColor: isRunning ? style.color : "var(--border-subtle)",
        boxShadow: isRunning ? `0 8px 32px ${style.color}20` : undefined
      }}
    >
      {/* Background Glow */}
      <div 
        className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${style.color}, transparent 60%)`
        }}
      />

      <div className="p-6 flex flex-col gap-6 relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* Agent Icon / Pulse */}
            <div 
              className="relative w-14 h-14 rounded-xl flex items-center justify-center border transition-all duration-500"
              style={{
                backgroundColor: isRunning ? `${style.color}15` : "rgba(255,255,255,0.03)",
                borderColor: isRunning ? style.color : "rgba(255,255,255,0.1)",
                boxShadow: isRunning ? `0 0 20px ${style.color}30` : "none"
              }}
            >
              {isRunning && (
                <span className="absolute inset-0 rounded-xl animate-ping opacity-20" style={{ backgroundColor: style.color }} />
              )}
              <IconComponent className="w-6 h-6" style={{ color: isRunning ? style.color : "var(--text-primary)" }} />
            </div>

            {/* Title & Status */}
            <div className="flex flex-col">
              <h3 className="text-lg font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>
                {style.label}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <StatusDot status={agent.status} />
                <span 
                  className="text-[10px] uppercase font-bold tracking-widest font-mono"
                  style={{ color: isRunning ? "var(--green-pulse)" : "var(--text-secondary)" }}
                >
                  {agent.status}
                </span>
              </div>
            </div>
          </div>

          {/* Action Area */}
          <div className="flex flex-col items-end gap-2">
            <button
              onClick={() => onRunNow && onRunNow(agent.key)}
              disabled={isRunning}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed border"
              style={{
                backgroundColor: isRunning ? "transparent" : `${style.color}15`,
                color: isRunning ? "var(--text-muted)" : style.color,
                borderColor: isRunning ? "transparent" : `${style.color}30`,
              }}
            >
              {isRunning ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)] animate-pulse" />
                  Running
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 fill-current" />
                  Run Sync
                </>
              )}
            </button>
            <span className="text-[9px] text-[var(--text-muted)] font-mono">
              Last: {formatLastRun(agent.lastRun)}
            </span>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[rgba(0,0,0,0.2)] border border-[rgba(255,255,255,0.03)] rounded-lg p-3">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-muted)] block mb-1">Actions Today</span>
            <span className="text-2xl font-bold font-mono text-[var(--text-primary)]">{agent.actionsToday || 0}</span>
          </div>
          <div className="bg-[rgba(0,0,0,0.2)] border border-[rgba(255,255,255,0.03)] rounded-lg p-3">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-muted)]">Success Rate</span>
              <span className="text-xs font-bold text-[var(--green-pulse)]">{agent.successRate || 100}%</span>
            </div>
            <div className="progress-bar w-full mt-2 bg-[rgba(255,255,255,0.1)]">
              <div 
                className="progress-fill" 
                style={{ width: `${agent.successRate || 100}%`, backgroundColor: "var(--green-pulse)" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Logs Toggle Footer */}
      <button 
        onClick={() => setExpanded(!expanded)}
        className="w-full py-2.5 bg-[rgba(0,0,0,0.4)] border-t border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.02)] transition-colors flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]"
      >
        {expanded ? "Hide Telemetry Logs" : "View Telemetry Logs"}
        {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
      </button>

      {/* Expanded Logs */}
      <AnimatePresence>
        {expanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-[rgba(255,255,255,0.05)] bg-[#030408] overflow-hidden"
          >
            <div className="p-4 max-h-48 overflow-y-auto custom-scrollbar flex flex-col gap-1.5 relative">
              <div className="absolute inset-0 pointer-events-none scanline opacity-10" />
              {agent.logs && agent.logs.length > 0 ? (
                agent.logs.map((log, index) => (
                  <div key={log.id || index} className="text-xs text-[var(--text-secondary)] font-mono flex items-start gap-3">
                    <span className="text-[var(--text-muted)] shrink-0">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                    <span className="text-[var(--cyan-accent)]">›</span>
                    <span className="break-words">{log.action}</span>
                  </div>
                ))
              ) : (
                <div className="text-xs text-[var(--text-muted)] italic font-mono p-2">No logs recorded for this session.</div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
