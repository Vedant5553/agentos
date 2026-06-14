"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Calendar, CheckSquare, Search, Cpu, Activity } from "lucide-react";
import { getAgentStyle } from "@/lib/agentStyles";

const nodes = [
  { id: "managerAgent", angle: 0, radius: 0, icon: Cpu, label: "Manager" },
  { id: "emailAgent", angle: 0, radius: 140, icon: Mail, label: "Email" },
  { id: "calendarAgent", angle: 72, radius: 140, icon: Calendar, label: "Calendar" },
  { id: "taskAgent", angle: 144, radius: 140, icon: CheckSquare, label: "Task" },
  { id: "researchAgent", angle: 216, radius: 140, icon: Search, label: "Research" },
  { id: "userNode", angle: 288, radius: 140, icon: Activity, label: "Telemetry" }, // Mock node for symmetry
];

const connections = [
  { from: "emailAgent", to: "managerAgent" },
  { from: "calendarAgent", to: "managerAgent" },
  { from: "taskAgent", to: "managerAgent" },
  { from: "researchAgent", to: "managerAgent" },
  { from: "userNode", to: "managerAgent" },
  // Perimeter ring
  { from: "emailAgent", to: "calendarAgent" },
  { from: "calendarAgent", to: "taskAgent" },
  { from: "taskAgent", to: "researchAgent" },
  { from: "researchAgent", to: "userNode" },
  { from: "userNode", to: "emailAgent" },
];

export default function AgentGraph({ activeAgent = null, isRunning = false }) {
  const [packetFlows, setPacketFlows] = useState([]);
  
  // Calculate polar to Cartesian coordinates
  const getCoordinates = (radius, angleDegrees) => {
    const angleRadians = (angleDegrees - 90) * (Math.PI / 180);
    return {
      x: 250 + radius * Math.cos(angleRadians),
      y: 220 + radius * Math.sin(angleRadians),
    };
  };

  const positionedNodes = nodes.map(n => ({
    ...n,
    ...getCoordinates(n.radius, n.angle)
  }));

  // Simulate data packet flows
  useEffect(() => {
    if (!isRunning) {
      setPacketFlows([]);
      return;
    }

    const interval = setInterval(() => {
      // Pick random connections to send packets
      const conn = connections[Math.floor(Math.random() * connections.length)];
      const id = Math.random().toString();
      
      setPacketFlows((prev) => [...prev, { id, ...conn }]);

      setTimeout(() => {
        setPacketFlows((prev) => prev.filter((p) => p.id !== id));
      }, 2000);
    }, 400);

    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div className="card tilt-card p-6 flex flex-col gap-4 relative overflow-hidden h-[480px]" style={{ perspective: "1000px" }}>
      {/* Sci-Fi Grid Background with Scanlines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(108, 99, 255, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(108, 99, 255, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: "20px 20px",
          transform: "rotateX(60deg) scale(2)",
          transformOrigin: "center top",
        }}
      />
      <div className="absolute inset-0 pointer-events-none scanline opacity-40" />

      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4 z-10">
        <h3
          className="text-heading text-sm font-bold flex items-center gap-3 text-[var(--text-primary)]"
          style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
        >
          <div className="w-6 h-6 rounded border border-[var(--border-glow)] bg-[var(--purple-dim)] flex items-center justify-center">
            <Cpu className="w-3.5 h-3.5 text-[var(--purple-bright)]" />
          </div>
          <span>Neural Orchestration Mesh</span>
        </h3>
        <span className="badge badge-cyan text-[9px] shadow-[0_0_10px_rgba(0,212,255,0.2)]">
          {isRunning ? "Mesh Syncing" : "Idle"}
        </span>
      </div>

      {/* SVG Canvas */}
      <div className="relative flex-grow flex items-center justify-center mt-2">
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--cyan-accent)" stopOpacity="0.8" />
              <stop offset="100%" stopColor="var(--purple-bright)" stopOpacity="0.8" />
            </linearGradient>
            <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Connection Lines (Bezier curves for center connections) */}
          {connections.map((conn, idx) => {
            const fromNode = positionedNodes.find((n) => n.id === conn.from);
            const toNode = positionedNodes.find((n) => n.id === conn.to);
            if (!fromNode || !toNode) return null;

            // Make center connections curved
            const isCenterConn = conn.to === "managerAgent" || conn.from === "managerAgent";
            const d = isCenterConn
              ? `M ${fromNode.x} ${fromNode.y} Q 250 220 ${toNode.x} ${toNode.y}` // Quadratic curve
              : `M ${fromNode.x} ${fromNode.y} L ${toNode.x} ${toNode.y}`; // Straight line for perimeter

            const isActiveConn = packetFlows.some(p => p.from === conn.from && p.to === conn.to);

            return (
              <path
                key={`line-${idx}`}
                d={d}
                fill="none"
                stroke={isActiveConn ? "url(#glowGradient)" : "rgba(108, 99, 255, 0.15)"}
                strokeWidth={isActiveConn ? "2" : "1"}
                strokeDasharray={isCenterConn ? "none" : "4 4"}
                style={{ transition: "stroke 0.3s ease, stroke-width 0.3s ease" }}
                filter={isActiveConn ? "url(#neonGlow)" : "none"}
              />
            );
          })}

          {/* Flowing Packets */}
          <AnimatePresence>
            {packetFlows.map((flow) => {
              const fromNode = positionedNodes.find((n) => n.id === flow.from);
              const toNode = positionedNodes.find((n) => n.id === flow.to);
              if (!fromNode || !toNode) return null;
              
              const isCenterConn = flow.to === "managerAgent" || flow.from === "managerAgent";
              const pathD = isCenterConn
              ? `M ${fromNode.x} ${fromNode.y} Q 250 220 ${toNode.x} ${toNode.y}`
              : `M ${fromNode.x} ${fromNode.y} L ${toNode.x} ${toNode.y}`;

              return (
                <motion.g key={flow.id}>
                  <motion.circle
                    r="3"
                    fill="var(--cyan-accent)"
                    filter="url(#neonGlow)"
                  >
                    <animateMotion
                      dur="2s"
                      repeatCount="1"
                      path={pathD}
                      calcMode="spline"
                      keySplines="0.4 0 0.2 1"
                    />
                  </motion.circle>
                </motion.g>
              );
            })}
          </AnimatePresence>
        </svg>

        {/* Nodes HTML Layer */}
        {positionedNodes.map((node) => {
          const style = getAgentStyle(node.id) || { color: "var(--text-secondary)", bg: "var(--bg-elevated)", label: node.label };
          const Icon = node.icon;
          const isCenter = node.id === "managerAgent";
          const isNodeActive = activeAgent === node.id || (isRunning && node.id !== "researchAgent" && node.id !== "userNode");
          const size = isCenter ? 72 : 48;

          return (
            <div
              key={node.id}
              className="absolute flex flex-col items-center gap-2 transition-all duration-500 group"
              style={{
                left: `${node.x}px`,
                top: `${node.y}px`,
                transform: "translate(-50%, -50%)",
                zIndex: isCenter ? 20 : 10,
              }}
            >
              {/* Node Circle */}
              <div
                className="relative rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-500 border border-[rgba(255,255,255,0.05)]"
                style={{
                  width: `${size}px`,
                  height: `${size}px`,
                  backgroundColor: isNodeActive ? `${style.color}20` : "var(--bg-surface)",
                  boxShadow: isNodeActive ? `0 0 30px ${style.color}40, inset 0 0 10px ${style.color}20` : `0 4px 12px rgba(0,0,0,0.5)`,
                  borderColor: isNodeActive ? style.color : "var(--border-subtle)"
                }}
              >
                {/* Center rotating dashed ring */}
                {isCenter && (
                  <div className="absolute inset-[-10px] border border-dashed border-[var(--purple-core)] opacity-30 rounded-full animate-[rotateGlow_10s_linear_infinite]" />
                )}

                {/* Pulse ring when active */}
                {isNodeActive && (
                  <span
                    className="absolute inset-0 rounded-full animate-ping opacity-30"
                    style={{ backgroundColor: style.color }}
                  />
                )}
                
                <Icon
                  className="transition-colors duration-300"
                  style={{ 
                    color: isNodeActive ? style.color : "var(--text-secondary)",
                    width: isCenter ? "28px" : "20px",
                    height: isCenter ? "28px" : "20px",
                  }}
                />
              </div>

              {/* Node Label */}
              <div
                className="px-2.5 py-1 rounded-md text-[10px] font-bold tracking-widest uppercase backdrop-blur-md border border-[rgba(255,255,255,0.05)]"
                style={{
                  color: isNodeActive ? "var(--text-primary)" : "var(--text-muted)",
                  backgroundColor: "var(--bg-surface)",
                  fontFamily: "var(--font-jetbrains), monospace",
                }}
              >
                {node.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
