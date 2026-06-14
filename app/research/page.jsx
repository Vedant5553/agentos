"use client";

import React, { useState } from "react";
import { Search, Loader2, BookOpen, ExternalLink, Activity } from "lucide-react";
import { useApp } from "@/lib/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import ResearchResult from "@/components/ResearchResult";

export default function ResearchPage() {
  const { researchHistory, setResearchHistory } = useApp();
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim() || isSearching) return;

    setIsSearching(true);

    try {
      const res = await fetch("/api/research-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();

      if (data.success) {
        setResearchHistory((prev) => [
          {
            id: crypto.randomUUID(),
            query,
            timestamp: new Date().toISOString(),
            results: data,
          },
          ...prev,
        ]);
        setQuery("");
      } else {
        alert("Research failed: " + data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to connect to research agent");
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">
      {/* Hero */}
      <div className="flex flex-col gap-3 text-center items-center">
        <div className="w-16 h-16 rounded-2xl bg-[rgba(139,131,255,0.1)] border border-[rgba(139,131,255,0.2)] flex items-center justify-center mb-2">
          <Search className="w-8 h-8 text-[var(--purple-bright)]" />
        </div>
        <h1 
          className="text-4xl font-extrabold text-[var(--text-primary)] tracking-tight"
          style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
        >
          Deep <span className="text-gradient-purple">Research Portal</span>
        </h1>
        <p className="text-sm text-[var(--text-secondary)] max-w-lg">
          Ask the Research Agent to investigate any topic. It will execute multi-step web searches, synthesize findings, and generate a comprehensive executive report.
        </p>
      </div>

      {/* Search Input Box */}
      <div className="card p-2 bg-[rgba(0,0,0,0.4)] backdrop-blur-xl border border-[rgba(255,255,255,0.1)] shadow-[0_8px_32px_rgba(0,0,0,0.4)] rounded-2xl group focus-within:border-[var(--purple-core)] focus-within:shadow-[0_0_24px_rgba(108,99,255,0.3)] transition-all">
        <form onSubmit={handleSearch} className="flex items-center gap-2 relative">
          <div className="pl-4">
            <Search className={`w-5 h-5 ${isSearching ? "text-[var(--purple-core)]" : "text-[var(--text-muted)]"} transition-colors`} />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What should I research for you?"
            disabled={isSearching}
            className="flex-grow bg-transparent border-none outline-none focus:ring-0 text-base py-3 px-2 text-white placeholder-[var(--text-muted)]"
          />
          <button
            type="submit"
            disabled={isSearching || !query.trim()}
            className="bg-[var(--purple-core)] hover:bg-[var(--purple-bright)] disabled:bg-[rgba(108,99,255,0.3)] disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-bold transition-colors flex items-center gap-2"
          >
            {isSearching ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Synthesizing...</span>
              </>
            ) : (
              <span>Commence</span>
            )}
          </button>
        </form>
      </div>

      {/* Research History / Results Feed */}
      <div className="flex flex-col gap-6 mt-4">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
          <h3 className="text-sm font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>
            Intelligence Reports
          </h3>
          <span className="badge badge-purple">{researchHistory.length} files</span>
        </div>

        <AnimatePresence>
          {researchHistory.length > 0 ? (
            researchHistory.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <ResearchResult result={item} />
              </motion.div>
            ))
          ) : (
            <div className="card p-12 flex flex-col items-center justify-center text-center gap-4 bg-[rgba(255,255,255,0.01)] border-dashed border-[var(--border-subtle)]">
              <BookOpen className="w-10 h-10 text-[var(--text-muted)] opacity-50" />
              <div>
                <p className="text-sm font-bold text-[var(--text-secondary)]">No active intelligence reports.</p>
                <p className="text-xs text-[var(--text-muted)] mt-1">Initiate a query above to dispatch the research agent.</p>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
