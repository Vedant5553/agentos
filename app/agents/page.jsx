"use client";

import React from "react";
import { motion } from "framer-motion";
import { useApp } from "@/lib/AppContext";
import AgentCard from "@/components/AgentCard";
import { Cpu, Activity, Zap, CheckCircle2 } from "lucide-react";

export default function AgentsPage() {
  const { agentStatus, runSingleAgent } = useApp();
  
  const agentsList = Object.entries(agentStatus).map(([key, val]) => ({
    key,
    ...val
  }));

  const activeCount = agentsList.filter(a => a.status === 'running').length;
  const totalActions = agentsList.reduce((acc, a) => acc + (a.actionsToday || 0), 0);
  const avgSuccess = Math.round(agentsList.reduce((acc, a) => acc + (a.successRate || 100), 0) / (agentsList.length || 1));

  return (
    <div className="flex flex-col gap-8">
      {/* Hero Section */}
      <div className="flex flex-col gap-2">
        <h1 
          className="text-4xl font-extrabold text-[var(--text-primary)] tracking-tight"
          style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
        >
          Agent Fleet <span className="text-gradient-purple">Control Center</span>
        </h1>
        <p className="text-sm text-[var(--text-secondary)] max-w-2xl">
          Manage, monitor, and override autonomous agent operations. Each node operates independently using Gemini 2.0 Flash intelligence to process your data.
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Agents", value: agentsList.length, icon: Cpu, color: "var(--purple-bright)" },
          { label: "Currently Active", value: activeCount, icon: Activity, color: "var(--cyan-accent)" },
          { label: "Actions Today", value: totalActions, icon: Zap, color: "var(--amber-warn)" },
          { label: "Fleet Health", value: `${avgSuccess}%`, icon: CheckCircle2, color: "var(--green-pulse)" },
        ].map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="card p-4 flex items-center gap-4 bg-[rgba(22,28,42,0.4)]"
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.05)]">
              <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">{stat.label}</div>
              <div className="text-xl font-extrabold text-[var(--text-primary)] font-mono">{stat.value}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Grid of Agent Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
        {agentsList.map((agent, idx) => (
          <motion.div
            key={agent.key}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + (idx * 0.1), duration: 0.4 }}
          >
            <AgentCard agent={agent} onRunNow={runSingleAgent} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
