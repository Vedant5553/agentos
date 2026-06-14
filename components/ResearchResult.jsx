"use client";

import React, { useState } from "react";
import { Search, FileText, Globe, AlertTriangle } from "lucide-react";

export default function ResearchResult({ research }) {
  const [activeTab, setActiveTab] = useState("summary");

  if (!research) {
    return (
      <div className="card p-6 flex flex-col items-center justify-center text-center text-[var(--text-muted)] italic">
        No active research session results to display. Use the form above to trigger a research run.
      </div>
    );
  }

  const getCredibilityColor = (score) => {
    if (score >= 8) return "var(--green-pulse)";
    if (score >= 5) return "var(--amber-warn)";
    return "var(--red-alert)";
  };

  const tabs = [
    { id: "summary", label: "Executive Summary", icon: FileText },
    { id: "findings", label: "Key Findings", icon: Search },
    { id: "sources", label: "Sources & Citation", icon: Globe },
    { id: "gaps", label: "Information Gaps", icon: AlertTriangle },
  ];

  return (
    <div className="card w-full flex flex-col overflow-hidden transition-all duration-300">
      {/* Internal Navigation Tab Bar */}
      <div className="flex border-b border-[var(--border-subtle)] overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-2 px-5 py-4 text-xs font-semibold uppercase tracking-wider select-none border-b-2 transition-all duration-150 shrink-0 cursor-pointer"
              style={{
                color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                borderColor: isActive ? "var(--purple-core)" : "transparent",
              }}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="p-6 bg-[var(--bg-surface)]">
        {/* Tab 1: Executive Summary */}
        {activeTab === "summary" && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Query Topic
              </h4>
              <p
                className="text-lg font-bold text-[var(--text-primary)]"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                {research.query}
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Executive Synthesis
              </h4>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed text-justify">
                {research.summary}
              </p>
            </div>

            {/* Confidence Bar */}
            <div className="bg-[var(--bg-void)] border border-[var(--border-subtle)] p-4 rounded-xl flex flex-col gap-2">
              <div className="flex justify-between text-xs font-semibold text-[var(--text-secondary)]">
                <span>Research Integrity &amp; Confidence</span>
                <span>{research.confidence || 0}/10</span>
              </div>
              <div className="progress-bar w-full">
                <div
                  className="progress-fill"
                  style={{
                    width: `${(research.confidence || 0) * 10}%`,
                    backgroundColor: "var(--purple-core)",
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Findings */}
        {activeTab === "findings" && (
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
              Synthesized Discoveries
            </h4>
            <div className="flex flex-col gap-3">
              {research.findings && research.findings.length > 0 ? (
                research.findings.map((finding, idx) => (
                  <div
                    key={idx}
                    className="flex gap-4 p-4 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-xl items-start"
                  >
                    <div className="w-6 h-6 rounded-full bg-[var(--bg-void)] flex items-center justify-center font-bold text-xs text-[var(--purple-bright)] border border-[var(--border-subtle)] shrink-0 select-none">
                      {idx + 1}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed mt-0.5">
                      {finding}
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-xs text-[var(--text-muted)] italic">
                  No findings generated.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Sources */}
        {activeTab === "sources" && (
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
              Referenced Knowledge
            </h4>
            <div className="flex flex-col gap-3">
              {research.sources && research.sources.length > 0 ? (
                research.sources.map((src, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-4 p-4 bg-[var(--bg-void)] border border-[var(--border-subtle)] rounded-xl"
                  >
                    <div className="min-w-0">
                      <h5 className="text-xs font-semibold text-[var(--text-primary)] truncate">
                        {src.title}
                      </h5>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] text-[var(--purple-bright)] hover:underline truncate block mt-0.5"
                      >
                        {src.url}
                      </a>
                    </div>

                    {/* Credibility Score Pip */}
                    <div className="flex items-center gap-2 shrink-0 bg-[var(--bg-elevated)] px-2.5 py-1.5 rounded-full border border-[var(--border-subtle)]">
                      <div
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: getCredibilityColor(src.credibility) }}
                      />
                      <span className="text-[10px] font-semibold text-[var(--text-secondary)] font-mono">
                        {src.credibility}/10
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-xs text-[var(--text-muted)] italic">
                  No citation resources cataloged.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 4: Gaps */}
        {activeTab === "gaps" && (
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
              Knowledge Blindspots &amp; Recommendations
            </h4>
            <div className="flex flex-col gap-3">
              {research.gaps && research.gaps.length > 0 ? (
                research.gaps.map((gap, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-xl flex gap-3 items-start"
                  >
                    <AlertTriangle className="w-4.5 h-4.5 text-[var(--amber-warn)] shrink-0 mt-0.5" />
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {gap}
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-xs text-[var(--text-muted)] italic">
                  No critical gaps identified in this query scope.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
