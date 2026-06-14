"use client";

import React from "react";
import { getAgentStyle } from "@/lib/agentStyles";

export default function AgentBadge({ agentName }) {
  const style = getAgentStyle(agentName);

  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-[6px] text-[10px] font-semibold tracking-wider uppercase border"
      style={{
        backgroundColor: style.bg,
        color: style.color,
        borderColor: style.color.replace(")", ", 0.3)").replace("rgb", "rgba"), // adjust opacity for border if needed, or simple inline fallback:
        // Actually, style.color is a hex color like #4A9EFF. Let's make an rgba version of the hex.
        // We can do this simply by using style.color + '4d' (30% opacity in hex)
        borderColor: `${style.color}4d`,
        fontFamily: "var(--font-inter), sans-serif",
      }}
    >
      {style.label}
    </span>
  );
}
