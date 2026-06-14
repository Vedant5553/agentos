"use client";

import React, { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import GlowButton from "@/components/GlowButton";
import { useApp } from "@/lib/AppContext";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  Shield,
  Activity,
  Clock,
} from "lucide-react";

export default function ClientLayout({ children }) {
  const {
    demoMode,
    setDemoMode,
    runAllAgents,
    isRunning,
    connectionStatus,
  } = useApp();

  const pathname = usePathname();
  const [time, setTime] = useState("");
  const [dateStr, setDateStr] = useState("");
  const [countdown, setCountdown] = useState({ minutes: 28, seconds: 14 });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Live Clock
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      setTime(
        date.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
      setDateStr(
        date.toLocaleDateString([], {
          weekday: "short",
          month: "short",
          day: "numeric",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Countdown timer simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        } else {
          return { minutes: 30, seconds: 0 };
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getBreadcrumb = () => {
    const map = {
      "/": { title: "Mission Control", subtitle: "Dashboard Overview" },
      "/agents": { title: "Agent Fleet", subtitle: "Control Center" },
      "/briefing": { title: "Intelligence", subtitle: "Daily Briefing" },
      "/tasks": { title: "Task Queue", subtitle: "Command Center" },
      "/research": { title: "Research", subtitle: "Agent Portal" },
    };
    return map[pathname] || { title: "AgentOS", subtitle: "Console" };
  };

  const formatCountdown = () => {
    const m = String(countdown.minutes).padStart(2, "0");
    const s = String(countdown.seconds).padStart(2, "0");
    return `${m}:${s}`;
  };

  const breadcrumb = getBreadcrumb();
  const sidebarWidth = sidebarCollapsed ? 72 : 240;

  return (
    <div className="min-h-screen flex text-[var(--text-primary)] bg-[var(--bg-void)] font-sans antialiased relative z-10">
      {/* Sidebar */}
      <Sidebar connectionStatus={connectionStatus} />

      {/* Primary Layout Wrapper */}
      <div
        className="flex-grow flex flex-col transition-all duration-300"
        style={{ paddingLeft: `${sidebarWidth}px` }}
      >
        {/* ══ Top Command Bar ══ */}
        <header className="sticky top-0 z-40 h-[64px] flex items-center justify-between px-8 border-b border-[var(--border-subtle)] bg-[rgba(5,8,16,0.65)] backdrop-blur-xl">
          {/* Left: Breadcrumbs */}
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <span
                className="text-sm font-bold tracking-wide text-[var(--text-primary)]"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                {breadcrumb.title}
              </span>
              <span className="text-[10px] font-medium text-[var(--text-muted)] tracking-wider uppercase">
                {breadcrumb.subtitle}
              </span>
            </div>
          </div>

          {/* Right: Controls */}
          <div className="flex items-center gap-5">
            {/* System Pulse Indicator */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(0,229,160,0.06)] border border-[rgba(0,229,160,0.15)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--green-pulse)] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--green-pulse)]" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--green-pulse)]">
                Systems Online
              </span>
            </div>

            {/* Next Run Countdown */}
            <div className="hidden md:flex items-center gap-2.5">
              <Clock className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              <div className="flex flex-col items-end">
                <span className="text-[9px] uppercase font-bold tracking-wider text-[var(--text-muted)]">
                  Next Cycle
                </span>
                <span
                  className="text-sm font-bold text-[var(--cyan-accent)] tabular-nums"
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                >
                  {formatCountdown()}
                </span>
              </div>
            </div>

            {/* Separator */}
            <div className="hidden md:block w-px h-8 bg-[var(--border-subtle)]" />

            {/* Date & Time */}
            <div className="hidden md:flex flex-col items-end">
              <span className="text-[9px] uppercase font-bold tracking-wider text-[var(--text-muted)]">
                {dateStr}
              </span>
              <span
                className="text-sm font-bold text-[var(--text-secondary)] tabular-nums"
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                {time}
              </span>
            </div>

            {/* Separator */}
            <div className="hidden md:block w-px h-8 bg-[var(--border-subtle)]" />

            {/* Demo Toggle */}
            <div className="flex items-center gap-2.5">
              <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Demo
              </span>
              <button
                onClick={() => setDemoMode(!demoMode)}
                className="relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border border-[var(--border-subtle)] transition-all duration-300 ease-in-out"
                style={{
                  backgroundColor: demoMode
                    ? "rgba(255,181,71,0.2)"
                    : "rgba(22,28,42,0.5)",
                  boxShadow: demoMode
                    ? "0 0 16px rgba(255,181,71,0.25), inset 0 0 8px rgba(255,181,71,0.1)"
                    : "none",
                  borderColor: demoMode
                    ? "rgba(255,181,71,0.4)"
                    : "var(--border-subtle)",
                }}
              >
                <span
                  className="inline-block h-3.5 w-3.5 transform rounded-full shadow-lg transition-all duration-300 ease-in-out mt-[2px]"
                  style={{
                    backgroundColor: demoMode ? "var(--amber-warn)" : "var(--text-muted)",
                    transform: demoMode
                      ? "translateX(20px)"
                      : "translateX(3px)",
                    boxShadow: demoMode ? "0 0 8px rgba(255,181,71,0.5)" : "none",
                  }}
                />
              </button>
            </div>

            {/* Run Agents CTA */}
            <GlowButton onClick={runAllAgents} isLoading={isRunning}>
              <Zap className="w-3.5 h-3.5" />
              <span>Run Agents</span>
            </GlowButton>
          </div>
        </header>

        {/* Demo Mode Alert Banner */}
        <AnimatePresence>
          {demoMode && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div
                className="px-8 py-2.5 flex items-center justify-center gap-3 border-b"
                style={{
                  background: "linear-gradient(90deg, rgba(255,181,71,0.04) 0%, rgba(255,181,71,0.08) 50%, rgba(255,181,71,0.04) 100%)",
                  borderColor: "rgba(255,181,71,0.1)",
                }}
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--amber-warn)] opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--amber-warn)]" />
                </span>
                <span className="text-xs font-semibold text-[var(--amber-warn)] tracking-wide">
                  Demo Mode Active — Agents operating on simulated data
                </span>
                <Shield className="w-3.5 h-3.5 text-[var(--amber-warn)] opacity-50" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content Area */}
        <main className="flex-grow p-8 max-w-[1480px] w-full mx-auto relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom Status Bar */}
        <footer className="h-8 px-8 flex items-center justify-between border-t border-[var(--border-subtle)] bg-[rgba(5,8,16,0.5)] backdrop-blur-sm text-[9px] font-mono text-[var(--text-muted)] tracking-wider uppercase select-none">
          <div className="flex items-center gap-4">
            <span>AgentOS v1.0.0-beta</span>
            <span className="opacity-30">|</span>
            <span className="flex items-center gap-1.5">
              <Activity className="w-2.5 h-2.5" />
              5 agents deployed
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span>Next.js 16 + Gemini 2.0</span>
            <span className="opacity-30">|</span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--green-pulse)] animate-pulse" />
              All systems nominal
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
