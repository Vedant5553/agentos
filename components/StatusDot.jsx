"use client";

import React from "react";
import clsx from "clsx";

export default function StatusDot({ status = "idle" }) {
  let color = "var(--text-muted)";
  let animationClass = "";

  if (status === "running") {
    color = "var(--green-pulse)";
    animationClass = "animate-[statusPulse_1.5s_infinite_ease-in-out]";
  } else if (status === "complete") {
    color = "var(--green-pulse)";
  } else if (status === "error") {
    color = "var(--red-alert)";
    animationClass = "animate-[statusShake_0.3s_infinite_ease-in-out]";
  }

  return (
    <div
      className={clsx("w-2.5 h-2.5 rounded-full inline-block transition-all duration-300", animationClass)}
      style={{ backgroundColor: color }}
    />
  );
}
