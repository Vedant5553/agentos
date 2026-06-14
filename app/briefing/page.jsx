"use client";

import React, { useState, useEffect } from "react";
import { Volume2, Play, Pause, FastForward, Rewind, Activity, Sparkles, Send } from "lucide-react";
import { motion } from "framer-motion";
import { useApp } from "@/lib/AppContext";
import GlowButton from "@/components/GlowButton";

export default function BriefingPage() {
  const { briefing } = useApp();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(120); // mock duration

  // Mock audio progress
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, duration]);

  const formatTime = (time) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto">
      {/* Hero Header */}
      <div className="flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-6 relative">
        <div className="absolute right-0 top-0 w-32 h-32 bg-[var(--cyan-accent)] opacity-[0.15] blur-[80px] pointer-events-none" />
        <h1 
          className="text-4xl font-extrabold text-[var(--text-primary)] tracking-tight flex items-center gap-3"
          style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
        >
          <div className="w-10 h-10 rounded-xl bg-[var(--cyan-dim)] border border-[var(--cyan-accent)] flex items-center justify-center">
            <Volume2 className="w-5 h-5 text-[var(--cyan-accent)]" />
          </div>
          Intelligence <span className="text-gradient">Briefing</span>
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Your synthesized morning report. The Manager Agent has consolidated your emails, calendar, and active tasks.
        </p>
        
        <div className="mt-4 flex items-center gap-4 text-xs font-mono font-bold tracking-wider text-[var(--text-muted)]">
          <span>{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</span>
          <span>•</span>
          <span className="text-[var(--green-pulse)]">AI Synthesized</span>
        </div>
      </div>

      {briefing ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Main Transcript / Highlights */}
          <div className="md:col-span-8 flex flex-col gap-6">
            <div className="card p-8 bg-[rgba(22,28,42,0.6)] backdrop-blur-xl border-[rgba(255,255,255,0.08)] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--cyan-accent)] to-[var(--purple-core)]" />
              
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-6 flex items-center gap-2" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>
                <Sparkles className="w-4 h-4 text-[var(--cyan-accent)]" />
                Key Briefing Highlights
              </h3>
              
              <div className="flex flex-col gap-4">
                {briefing.text.split("\n\n").map((paragraph, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * idx }}
                    className="p-4 rounded-xl bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.03)] flex gap-4 items-start"
                  >
                    <div className="w-6 h-6 rounded-full bg-[var(--bg-elevated)] flex items-center justify-center shrink-0 border border-[var(--border-subtle)] text-[10px] font-bold text-[var(--text-muted)]">
                      {idx + 1}
                    </div>
                    <p className="text-[15px] leading-relaxed text-[var(--text-secondary)] font-medium">
                      {paragraph}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Audio Player Panel */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <div className="card p-6 bg-[rgba(5,8,16,0.9)] border-[rgba(0,212,255,0.2)] shadow-[0_8px_32px_rgba(0,212,255,0.1)] flex flex-col items-center sticky top-24">
              <div className="w-16 h-16 rounded-full bg-[rgba(0,212,255,0.1)] flex items-center justify-center mb-6 relative">
                {isPlaying && (
                  <span className="absolute inset-0 rounded-full animate-ping opacity-30 bg-[var(--cyan-accent)]" />
                )}
                <Volume2 className="w-8 h-8 text-[var(--cyan-accent)]" />
              </div>
              
              {/* Waveform Fake */}
              <div className="w-full flex items-center justify-center gap-1 h-12 mb-6">
                {Array.from({ length: 24 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      height: isPlaying ? [10, Math.random() * 40 + 10, 10] : 10,
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.5 + Math.random() * 0.5,
                      ease: "easeInOut",
                    }}
                    className="w-1.5 rounded-full bg-[var(--cyan-accent)]"
                    style={{ opacity: 0.3 + (i % 5) * 0.15 }}
                  />
                ))}
              </div>

              {/* Scrubber */}
              <div className="w-full mb-6">
                <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)] mb-2 font-bold tracking-wider">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
                <div className="h-1.5 w-full bg-[rgba(255,255,255,0.1)] rounded-full relative cursor-pointer overflow-hidden">
                  <div 
                    className="absolute top-0 left-0 h-full bg-[var(--cyan-accent)] rounded-full"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  />
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-6">
                <button className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">
                  <Rewind className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-14 h-14 rounded-full bg-[var(--cyan-accent)] text-[var(--bg-void)] flex items-center justify-center hover:scale-105 transition-transform shadow-[0_0_20px_rgba(0,212,255,0.4)]"
                >
                  {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
                </button>
                <button className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">
                  <FastForward className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Email dispatch */}
            <div className="card p-6 bg-[rgba(22,28,42,0.4)] border border-[var(--border-subtle)]">
              <h4 className="text-sm font-bold text-[var(--text-primary)] mb-2" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>Distribute Briefing</h4>
              <p className="text-xs text-[var(--text-secondary)] mb-4">Send this synthesized report to your team or external channels.</p>
              <GlowButton className="w-full">
                <Send className="w-4 h-4" /> Send Email Summary
              </GlowButton>
            </div>
          </div>
        </div>
      ) : (
        <div className="card p-16 flex flex-col items-center justify-center text-center gap-6 bg-[rgba(255,255,255,0.01)] border-dashed border-[var(--border-subtle)]">
          <div className="w-20 h-20 rounded-full bg-[rgba(255,255,255,0.03)] flex items-center justify-center relative">
            <Activity className="w-8 h-8 text-[var(--text-muted)]" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>No Briefing Available</h3>
            <p className="text-sm text-[var(--text-secondary)] max-w-md mt-2">
              Run the agent orchestration cycle from the dashboard to generate your synthesized daily intelligence briefing.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
