"use client";

import React from "react";

export default function PulseRing({ color = "#534AB7", isActive = false, size = 48 }) {
  const outerSize = size * 2;
  const innerSize = size / 2;

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: `${outerSize}px`, height: `${outerSize}px` }}
    >
      {isActive && (
        <div
          className="absolute rounded-full"
          style={{
            width: "100%",
            height: "100%",
            background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
            animation: "agentPulse 2.5s ease-out infinite",
          }}
        />
      )}
      <div
        className="absolute rounded-full z-10 flex items-center justify-center transition-all duration-300"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          backgroundColor: color,
          boxShadow: isActive ? `0 0 20px ${color}` : "none",
        }}
      />
    </div>
  );
}
