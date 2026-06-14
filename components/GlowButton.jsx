"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function GlowButton({ children, onClick, isLoading = false, className = "" }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      disabled={isLoading}
      className={`relative group overflow-hidden rounded-xl bg-[rgba(108,99,255,0.1)] disabled:opacity-70 disabled:cursor-not-allowed ${className}`}
      style={{
        padding: "10px 24px",
      }}
    >
      {/* Animated Conic Border Wrapper */}
      <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
        <div 
          className="absolute w-[200%] h-[200%] left-[-50%] top-[-50%] animate-[rotateGlow_4s_linear_infinite]"
          style={{
            background: "conic-gradient(from 0deg, transparent 70%, var(--cyan-accent) 85%, var(--purple-bright) 100%)",
            opacity: isLoading ? 0.8 : 0.4,
          }}
        />
      </div>

      {/* Button Background masking the inner part */}
      <div className="absolute inset-[1px] rounded-[11px] bg-[rgba(22,28,42,0.9)] backdrop-blur-md group-hover:bg-[rgba(108,99,255,0.15)] transition-colors duration-300" />
      
      {/* Inner Glow */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-[inset_0_0_12px_rgba(108,99,255,0.4)]" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center gap-2 text-sm font-bold text-[var(--text-primary)]">
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-[var(--cyan-accent)]" />
            <span className="animate-pulse">Processing...</span>
          </>
        ) : (
          children
        )}
      </div>
    </motion.button>
  );
}
