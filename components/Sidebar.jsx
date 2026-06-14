"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Cpu, Volume2, CheckSquare, Search } from "lucide-react";
import clsx from "clsx";
import StatusDot from "./StatusDot";

export default function Sidebar({ connectionStatus = {} }) {
  const pathname = usePathname();

  const navItems = [
    { label: "Mission Control", href: "/", icon: LayoutDashboard },
    { label: "Agent Fleet", href: "/agents", icon: Cpu },
    { label: "Daily Briefing", href: "/briefing", icon: Volume2 },
    { label: "Task Queue", href: "/tasks", icon: CheckSquare },
    { label: "Research Hub", href: "/research", icon: Search },
  ];

  return (
    <aside
      className="fixed top-0 left-0 bottom-0 w-[240px] flex flex-col justify-between border-r shrink-0 z-50 select-none bg-[rgba(5,8,16,0.85)] backdrop-blur-2xl border-[rgba(255,255,255,0.05)] shadow-[4px_0_24px_rgba(0,0,0,0.5)]"
      style={{ fontFamily: "var(--font-inter), sans-serif" }}
    >
      {/* Glow overlay from side */}
      <div className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.03] bg-gradient-to-r from-[var(--purple-core)] to-transparent" />

      {/* Top Section */}
      <div className="flex flex-col relative z-10">
        {/* Logo Section */}
        <div className="px-6 pt-8 pb-6">
          <div className="flex items-center gap-3">
            {/* Animated Logo Orb */}
            <div className="relative w-8 h-8 rounded-lg bg-[rgba(108,99,255,0.15)] border border-[rgba(108,99,255,0.3)] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--purple-core)] to-[var(--cyan-accent)] opacity-40 mix-blend-screen" />
              <div className="absolute -inset-1 rounded-full border border-dashed border-[rgba(255,255,255,0.2)] animate-[rotateGlow_8s_linear_infinite]" />
              <div className="w-3 h-3 rounded-full bg-white shadow-[0_0_12px_var(--cyan-accent)]" />
            </div>
            <div className="flex flex-col">
              <span
                className="text-xl font-extrabold tracking-tight text-[var(--text-primary)]"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                AgentOS
              </span>
              <span
                className="text-[9px] font-mono font-bold text-[var(--purple-bright)] uppercase tracking-widest"
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                Core v1.0
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="px-6 mb-6">
          <div className="h-px bg-gradient-to-r from-[rgba(255,255,255,0.1)] to-transparent" />
        </div>

        {/* Navigation Section */}
        <div className="flex flex-col gap-2 px-4">
          <span className="px-2 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-2">
            System Modules
          </span>
          <nav className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    "h-11 flex items-center gap-3 px-3 rounded-xl relative overflow-hidden transition-all duration-300 group cursor-pointer text-sm font-semibold border",
                    isActive
                      ? "text-[var(--text-primary)] bg-[rgba(108,99,255,0.1)] border-[rgba(108,99,255,0.2)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"
                      : "text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)] hover:bg-[rgba(255,255,255,0.03)]"
                  )}
                >
                  {/* Active Indicator Glow Bar */}
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--purple-bright)] shadow-[0_0_12px_var(--purple-bright)]" />
                  )}

                  {/* Icon */}
                  <Icon 
                    className={clsx(
                      "w-[18px] h-[18px] shrink-0 transition-all duration-300",
                      isActive ? "text-[var(--purple-bright)] drop-shadow-[0_0_8px_rgba(139,131,255,0.5)]" : "text-[var(--text-muted)] group-hover:text-[var(--text-secondary)]"
                    )} 
                  />

                  {/* Label */}
                  <span className="tracking-wide">{item.label}</span>
                  
                  {/* Hover subtle reveal gradient */}
                  <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[rgba(255,255,255,0.03)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Bottom User & Status Section */}
      <div className="mt-auto flex flex-col relative z-10">
        {/* Status Mini-Panel */}
        <div className="px-6 py-4 border-t border-[rgba(255,255,255,0.05)] bg-[rgba(0,0,0,0.2)] flex flex-col gap-3">
          <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
            Services Link
          </span>
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between text-[11px] font-medium text-[var(--text-secondary)]">
              <span>Firebase DB</span>
              <StatusDot status={connectionStatus.firebase ? "complete" : "error"} />
            </div>
            <div className="flex items-center justify-between text-[11px] font-medium text-[var(--text-secondary)]">
              <span>Gemini Brain</span>
              <StatusDot status={connectionStatus.gemini ? "complete" : "error"} />
            </div>
            <div className="flex items-center justify-between text-[11px] font-medium text-[var(--text-secondary)]">
              <span>Google API</span>
              <StatusDot status={connectionStatus.gmail ? "complete" : "error"} />
            </div>
          </div>
        </div>
        
        {/* User Profile Stub */}
        <div className="p-4 flex items-center gap-3 border-t border-[rgba(255,255,255,0.02)] bg-[rgba(5,8,16,0.9)] hover:bg-[rgba(22,28,42,0.8)] transition-colors cursor-pointer group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--purple-core)] to-[var(--cyan-accent)] p-[1px]">
            <div className="w-full h-full rounded-full bg-[var(--bg-void)] flex items-center justify-center overflow-hidden">
              <span className="text-xs font-bold text-[var(--text-primary)]">CTO</span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-[var(--text-primary)] group-hover:text-white">Vedant</span>
            <span className="text-[10px] text-[var(--text-muted)]">System Admin</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
