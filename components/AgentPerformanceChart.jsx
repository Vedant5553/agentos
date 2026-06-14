"use client";

import React, { useState } from "react";
import { AreaChart, Activity, DollarSign, Zap } from "lucide-react";

const CHART_DATA = {
  actions: {
    label: "Agent Actions (24h)",
    color: "#8B83FF", 
    fill: "rgba(139, 131, 255, 0.2)",
    points: [12, 19, 15, 25, 32, 28, 45, 38, 52, 48, 60, 68],
    times: ["02:00", "04:00", "06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00", "24:00"],
    metric: "442 Total",
  },
  latency: {
    label: "API Response Latency (ms)",
    color: "#00E5A0", 
    fill: "rgba(0, 229, 160, 0.2)",
    points: [420, 380, 510, 390, 310, 290, 480, 410, 320, 280, 290, 270],
    times: ["02:00", "04:00", "06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00", "24:00"],
    metric: "320ms Avg",
  },
  cost: {
    label: "API Costs Saved ($)",
    color: "#FFB547", 
    fill: "rgba(255, 181, 71, 0.2)",
    points: [1.2, 2.4, 3.8, 5.1, 6.8, 8.4, 10.2, 12.1, 14.5, 16.8, 18.2, 20.4],
    times: ["02:00", "04:00", "06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00", "24:00"],
    metric: "$20.40 Saved",
  },
};

export default function AgentPerformanceChart() {
  const [activeTab, setActiveTab] = useState("actions");
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const data = CHART_DATA[activeTab];
  const maxVal = Math.max(...data.points);
  const minVal = Math.min(...data.points);
  
  const width = 600;
  const height = 200;
  const padding = 20;

  // Catmull-Rom to Bezier helper for smooth curves
  const getSmoothPath = (points) => {
    if (points.length === 0) return "";
    let path = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i === 0 ? 0 : i - 1];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[i + 2 === points.length ? i + 1 : i + 2];

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
    }
    return path;
  };

  const svgPoints = data.points.map((val, idx) => {
    const x = padding + (idx / (data.points.length - 1)) * (width - padding * 2);
    const y = height - padding - ((val - minVal * 0.8) / (maxVal - minVal * 0.8)) * (height - padding * 2);
    return { x, y, val, time: data.times[idx] };
  });

  const pathD = getSmoothPath(svgPoints);
  const areaD = `${pathD} L ${svgPoints[svgPoints.length - 1].x} ${height - padding} L ${svgPoints[0].x} ${height - padding} Z`;

  return (
    <div className="card p-6 flex flex-col gap-6 relative overflow-hidden h-[380px] group">
      {/* Premium subtle background noise */}
      <div className="noise-overlay" />
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4 z-10 relative">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] flex items-center justify-center">
            <AreaChart className="w-4 h-4 text-[var(--text-primary)]" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>
              Telemetry Analytics
            </h3>
            <span className="text-[10px] text-[var(--text-secondary)] uppercase tracking-wider font-semibold font-mono">
              System performance over 24h
            </span>
          </div>
        </div>

        {/* Premium segmented control */}
        <div className="flex bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] p-1 rounded-xl relative">
          {[{ id: "actions", label: "Actions", icon: Zap },
            { id: "latency", label: "Latency", icon: Activity },
            { id: "cost", label: "Savings", icon: DollarSign },
          ].map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="relative flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold select-none z-10"
                style={{ color: isActive ? "var(--text-primary)" : "var(--text-muted)" }}
              >
                {isActive && (
                  <div className="absolute inset-0 bg-[var(--bg-elevated)] rounded-lg border border-[rgba(255,255,255,0.1)] shadow-sm z-[-1]" />
                )}
                <tab.icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="relative flex-grow flex flex-col justify-end z-10">
        <div className="absolute top-0 left-0 flex flex-col z-20">
          <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-muted)] mb-1">
            {hoveredIndex !== null ? `Time: ${svgPoints[hoveredIndex].time}` : data.label}
          </span>
          <span 
            className="text-4xl font-extrabold tracking-tight drop-shadow-md transition-colors duration-300"
            style={{ 
              fontFamily: "var(--font-space-grotesk), sans-serif",
              color: hoveredIndex !== null ? data.color : "var(--text-primary)"
            }}
          >
            {hoveredIndex !== null ? svgPoints[hoveredIndex].val : data.metric}
          </span>
        </div>

        <div className="w-full h-[200px] mt-10 relative">
          <svg className="w-full h-full overflow-visible" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
            <defs>
              <linearGradient id={`grad-${activeTab}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={data.color} stopOpacity="0.4" />
                <stop offset="100%" stopColor={data.color} stopOpacity="0.0" />
              </linearGradient>
              <filter id="glowLine">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Gridlines */}
            {Array.from({ length: 4 }).map((_, idx) => {
              const y = padding + (idx / 3) * (height - padding * 2);
              return (
                <line
                  key={`grid-${idx}`}
                  x1={padding} y1={y} x2={width - padding} y2={y}
                  stroke="rgba(255, 255, 255, 0.05)"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
              );
            })}

            {/* Active Vertical Crosshair */}
            {hoveredIndex !== null && (
              <line
                x1={svgPoints[hoveredIndex].x}
                y1={padding}
                x2={svgPoints[hoveredIndex].x}
                y2={height - padding}
                stroke={data.color}
                strokeDasharray="4 4"
                strokeWidth="1"
                opacity="0.5"
              />
            )}

            {/* Smooth Area Path */}
            <path 
              d={areaD} 
              fill={`url(#grad-${activeTab})`} 
              style={{ transition: "d 0.5s cubic-bezier(0.4, 0, 0.2, 1)" }}
            />

            {/* Smooth Line Path */}
            <path
              d={pathD}
              fill="none"
              stroke={data.color}
              strokeWidth="3"
              strokeLinecap="round"
              filter="url(#glowLine)"
              style={{ transition: "d 0.5s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.3s ease" }}
            />

            {/* Interactive Points */}
            {svgPoints.map((pt, idx) => (
              <g
                key={idx}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="cursor-pointer"
              >
                <circle cx={pt.x} cy={pt.y} r="16" fill="transparent" />
                <circle
                  cx={pt.x} cy={pt.y}
                  r={hoveredIndex === idx ? "6" : "0"}
                  fill="#FFF"
                  stroke={data.color}
                  strokeWidth="3"
                  className="transition-all duration-200"
                  style={{ opacity: hoveredIndex === idx ? 1 : 0 }}
                />
              </g>
            ))}
          </svg>
        </div>

        {/* Custom X-axis labels */}
        <div className="flex justify-between px-[20px] pt-3 text-[10px] font-mono text-[var(--text-muted)] font-semibold select-none">
          {data.times.map((t, idx) => (
            <span key={idx} className={idx % 2 !== 0 ? "hidden sm:inline" : "opacity-70"}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
