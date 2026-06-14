"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useApp } from "@/lib/AppContext";
import MetricCard from "@/components/MetricCard";
import PulseRing from "@/components/PulseRing";
import StatusDot from "@/components/StatusDot";
import AgentActivity from "@/components/AgentActivity";
import TaskCard from "@/components/TaskCard";
import EmailCard from "@/components/EmailCard";
import AgentGraph from "@/components/AgentGraph";
import AgentTerminal from "@/components/AgentTerminal";
import AgentPerformanceChart from "@/components/AgentPerformanceChart";
import { getAgentStyle } from "@/lib/agentStyles";
import {
  ArrowRight,
  Calendar,
  Mail,
  CheckSquare,
  Cpu,
  Search,
  Zap,
  TrendingUp,
  Shield,
  Clock,
  BarChart3,
  Activity,
  Sparkles,
} from "lucide-react";

export default function Dashboard() {
  const {
    emails,
    events,
    tasks,
    activities,
    agentStatus,
    toggleSubtask,
    isRunning,
  } = useApp();

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Active agent for graph highlighting
  const activeAgentKey =
    Object.entries(agentStatus).find(
      ([_, val]) => val.status === "running"
    )?.[0] || null;

  // Metrics
  const processedEmailsCount = emails.length;
  const activeTasksCount = tasks.filter((t) => t.status !== "complete").length;
  const conflictsResolvedCount = events.filter(
    (e) => e.priority === "high"
  ).length;
  const totalAgentActions = Object.values(agentStatus).reduce(
    (acc, agent) => acc + (agent.actionsToday || 0),
    0
  );

  const avgSuccessRate = Object.values(agentStatus).length
    ? Math.round(
        Object.values(agentStatus).reduce(
          (acc, a) => acc + (a.successRate || 100),
          0
        ) / Object.values(agentStatus).length
      )
    : 100;

  // Filtered items
  const priorityTasks = [...tasks]
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 3);

  const urgentEmails = [...emails]
    .filter((e) => e.urgency === "high")
    .slice(0, 2);

  const upcomingEvents = [...events]
    .sort((a, b) => new Date(a.start) - new Date(b.start))
    .slice(0, 4);

  const formatEventTime = (dateStr) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
    } catch {
      return "";
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.06 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
    },
  };

  const formatAgentName = (key) => {
    const map = {
      emailAgent: "Email",
      calendarAgent: "Calendar",
      taskAgent: "Task",
      researchAgent: "Research",
      managerAgent: "Manager",
    };
    return map[key] || key;
  };

  const agentIcons = {
    emailAgent: Mail,
    calendarAgent: Calendar,
    taskAgent: CheckSquare,
    researchAgent: Search,
    managerAgent: Cpu,
  };

  return (
    <div className="flex flex-col gap-8">
      {/* ═══ SECTION 0: Hero Welcome ═══ */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h1
            className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-tight"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            Good{" "}
            {new Date().getHours() < 12
              ? "Morning"
              : new Date().getHours() < 17
              ? "Afternoon"
              : "Evening"}
            ,{" "}
            <span className="text-gradient">Commander</span>
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1.5 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[var(--purple-bright)]" />
            {totalAgentActions} autonomous actions executed today · {avgSuccessRate}% success rate
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="badge badge-green">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--green-pulse)] animate-pulse" />
            All Agents Healthy
          </div>
        </div>
      </motion.div>

      {/* ═══ SECTION 1: Metric Cards ═══ */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        <motion.div variants={itemVariants}>
          <MetricCard
            label="Emails Processed"
            value={processedEmailsCount}
            trend={12}
            trendDirection="up"
            color="#4A9EFF"
            icon={Mail}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <MetricCard
            label="Active Tasks"
            value={activeTasksCount}
            trend={4}
            trendDirection="down"
            color="#FFB547"
            icon={CheckSquare}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <MetricCard
            label="Conflicts Resolved"
            value={conflictsResolvedCount}
            trend={18}
            trendDirection="up"
            color="#00E5A0"
            icon={Shield}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <MetricCard
            label="Agent Actions"
            value={totalAgentActions}
            trend={24}
            trendDirection="up"
            color="#8B83FF"
            icon={Zap}
          />
        </motion.div>
      </motion.div>

      {/* ═══ SECTION 2: Agent Fleet Status Strip ═══ */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="card p-5 flex flex-wrap justify-between items-center gap-6"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[var(--purple-dim)] flex items-center justify-center">
            <Activity className="w-4 h-4 text-[var(--purple-bright)]" />
          </div>
          <div className="flex flex-col">
            <span
              className="text-xs font-bold text-[var(--text-primary)]"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Agent Fleet Status
            </span>
            <span className="text-[9px] uppercase font-bold tracking-wider text-[var(--text-muted)]">
              Real-time health monitoring
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 md:gap-7">
          {Object.entries(agentStatus).map(([key, info]) => {
            const style = getAgentStyle(key);
            const AgentIcon = agentIcons[key] || Cpu;
            const isActive = info.status === "running";

            return (
              <div key={key} className="flex items-center gap-3 group cursor-default">
                <div
                  className="relative w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300"
                  style={{
                    backgroundColor: isActive
                      ? `${style.color}15`
                      : "var(--bg-elevated)",
                    border: `1px solid ${
                      isActive ? `${style.color}30` : "var(--border-subtle)"
                    }`,
                    boxShadow: isActive
                      ? `0 0 16px ${style.color}20`
                      : "none",
                  }}
                >
                  {isActive && (
                    <span
                      className="absolute inset-0 rounded-lg animate-ping opacity-15"
                      style={{ backgroundColor: style.color }}
                    />
                  )}
                  <AgentIcon
                    className="w-4 h-4 transition-colors duration-300 relative z-10"
                    style={{
                      color: isActive ? style.color : "var(--text-secondary)",
                    }}
                  />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-[var(--text-primary)]">
                      {formatAgentName(key)}
                    </span>
                    <StatusDot status={info.status} />
                  </div>
                  <span
                    className="text-[9px] font-semibold uppercase tracking-wider"
                    style={{
                      color: isActive ? style.color : "var(--text-muted)",
                      fontFamily: "var(--font-jetbrains), monospace",
                    }}
                  >
                    {info.actionsToday || 0} actions
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* ═══ SECTION 3: Main Cockpit Grid ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ── Left Column: Orchestration & Terminal ── */}
        <div className="lg:col-span-4 flex flex-col gap-6 w-full">
          <AgentGraph activeAgent={activeAgentKey} isRunning={isRunning} />
          <AgentTerminal />
        </div>

        {/* ── Center Column: Analytics & Activity ── */}
        <div className="lg:col-span-4 flex flex-col gap-6 w-full">
          <AgentPerformanceChart />
          <AgentActivity activities={activities} />
        </div>

        {/* ── Right Column: Tasks, Emails, Calendar ── */}
        <div className="lg:col-span-4 flex flex-col gap-6 w-full">
          {/* Priority Tasks */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="section-header flex-grow">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-[var(--amber-dim)] flex items-center justify-center">
                    <CheckSquare className="w-3.5 h-3.5 text-[var(--amber-warn)]" />
                  </div>
                  <h3
                    className="text-sm font-bold text-[var(--text-primary)]"
                    style={{
                      fontFamily: "var(--font-space-grotesk), sans-serif",
                    }}
                  >
                    Priority Tasks
                  </h3>
                </div>
              </div>
              <Link
                href="/tasks"
                className="text-[10px] font-bold uppercase tracking-wider text-[var(--purple-bright)] hover:text-[var(--cyan-accent)] transition-colors flex items-center gap-1 shrink-0"
              >
                <span>View All</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              {priorityTasks.map((t, idx) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * idx, duration: 0.3 }}
                >
                  <TaskCard task={t} onToggleSubtask={toggleSubtask} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Urgent Emails */}
          <div className="flex flex-col gap-4">
            <div className="section-header">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-[rgba(74,158,255,0.1)] flex items-center justify-center">
                  <Mail className="w-3.5 h-3.5 text-[#4A9EFF]" />
                </div>
                <h3
                  className="text-sm font-bold text-[var(--text-primary)]"
                  style={{
                    fontFamily: "var(--font-space-grotesk), sans-serif",
                  }}
                >
                  Urgent Emails
                </h3>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              {urgentEmails.length > 0 ? (
                urgentEmails.map((email, idx) => (
                  <motion.div
                    key={email.id}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * idx, duration: 0.3 }}
                  >
                    <EmailCard email={email} />
                  </motion.div>
                ))
              ) : (
                <div className="card p-4 text-center">
                  <p className="text-xs text-[var(--text-muted)] italic">
                    No urgent emails — Inbox is clear ✓
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="card p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-[var(--purple-dim)] flex items-center justify-center">
                  <Calendar className="w-3.5 h-3.5 text-[var(--purple-bright)]" />
                </div>
                <h3
                  className="text-sm font-bold text-[var(--text-primary)]"
                  style={{
                    fontFamily: "var(--font-space-grotesk), sans-serif",
                  }}
                >
                  Upcoming Schedule
                </h3>
              </div>
              <span className="badge badge-purple text-[9px]">
                {upcomingEvents.length} events
              </span>
            </div>
            <div className="flex flex-col gap-3">
              {upcomingEvents.map((ev, idx) => (
                <motion.div
                  key={ev.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * idx, duration: 0.3 }}
                  className="flex items-start justify-between gap-3 p-3 rounded-xl bg-[rgba(22,28,42,0.3)] border border-[var(--border-subtle)] hover:border-[var(--border-glow)] transition-all duration-200 group"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-1 h-full min-h-[32px] rounded-full shrink-0"
                      style={{
                        backgroundColor:
                          ev.priority === "high"
                            ? "var(--red-alert)"
                            : ev.priority === "medium"
                            ? "var(--amber-warn)"
                            : "var(--purple-bright)",
                      }}
                    />
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-semibold text-[var(--text-primary)] group-hover:text-white transition-colors">
                        {ev.title}
                      </span>
                      <span className="text-[10px] text-[var(--text-muted)] truncate max-w-[160px]">
                        {ev.attendees?.join(", ") || "No attendees"}
                      </span>
                    </div>
                  </div>
                  <span
                    className="text-[11px] font-bold font-mono shrink-0 px-2.5 py-1 rounded-lg bg-[var(--bg-void)] border border-[var(--border-subtle)] text-[var(--cyan-accent)] tabular-nums"
                    style={{
                      fontFamily: "var(--font-jetbrains), monospace",
                    }}
                  >
                    {formatEventTime(ev.start)}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
