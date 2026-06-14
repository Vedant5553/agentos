"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function MetricCard({
  label,
  value,
  trend,
  trendDirection = "up",
  color = "#534AB7",
  icon: Icon,
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const duration = 1200; // 1.2s for premium feel
    const startValue = 0;
    const endValue = Number(value) || 0;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Easing out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.floor(easeOut * (endValue - startValue) + startValue));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [value]);

  const isUp = trendDirection === "up";

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className="card tilt-card relative overflow-hidden p-6 flex flex-col justify-between min-h-[160px] group"
    >
      {/* Background Gradient overlay based on color */}
      <div 
        className="absolute inset-0 opacity-10 transition-opacity duration-500 group-hover:opacity-20 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 100% 100%, ${color}, transparent 60%)`
        }}
      />

      {/* Top Animated Glow Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] opacity-50">
        <div 
          className="h-full w-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
            transform: 'translateX(-100%)',
            animation: 'slideInRight 3s ease-in-out infinite'
          }}
        />
      </div>

      <div className="flex justify-between items-start relative z-10">
        <div className="flex items-center gap-3">
          {Icon && (
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center border"
              style={{
                backgroundColor: `${color}15`,
                borderColor: `${color}30`,
                boxShadow: `0 0 12px ${color}10`,
              }}
            >
              <Icon className="w-4 h-4" style={{ color }} />
            </div>
          )}
          <span className="text-label text-[11px] font-bold tracking-wider text-[var(--text-secondary)] uppercase">
            {label}
          </span>
        </div>
      </div>

      <div className="flex items-end justify-between mt-6 relative z-10">
        <span
          className="text-5xl font-extrabold text-[var(--text-primary)] tracking-tight drop-shadow-md"
          style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
        >
          {displayValue}
        </span>

        {trend !== undefined && (
          <div
            className="flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1.5 rounded-lg border backdrop-blur-md"
            style={{
              color: isUp ? "var(--green-pulse)" : "var(--red-alert)",
              backgroundColor: isUp ? "rgba(0, 229, 160, 0.08)" : "rgba(255, 77, 106, 0.08)",
              borderColor: isUp ? "rgba(0, 229, 160, 0.2)" : "rgba(255, 77, 106, 0.2)",
            }}
          >
            <span 
              className="w-1.5 h-1.5 rounded-full animate-pulse" 
              style={{ backgroundColor: isUp ? "var(--green-pulse)" : "var(--red-alert)" }}
            />
            {isUp ? (
              <ArrowUpRight className="w-3.5 h-3.5" />
            ) : (
              <ArrowDownRight className="w-3.5 h-3.5" />
            )}
            <span>{trend}%</span>
          </div>
        )}
      </div>

      {/* Fake sparkline background */}
      <svg className="absolute bottom-0 left-0 right-0 h-12 w-full opacity-20 pointer-events-none" preserveAspectRatio="none">
        <path 
          d="M0,40 Q20,20 40,30 T80,10 T120,20 T160,5 T200,20 L200,40 L0,40 Z" 
          fill={color} 
        />
        <path 
          d="M0,40 Q20,20 40,30 T80,10 T120,20 T160,5 T200,20" 
          fill="none" 
          stroke={color} 
          strokeWidth="2" 
        />
      </svg>
    </motion.div>
  );
}
