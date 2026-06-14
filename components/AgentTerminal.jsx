"use client";

import React, { useState, useEffect, useRef } from "react";
import { Terminal, CornerDownLeft, CircleDot, Database, Cpu } from "lucide-react";
import { useApp } from "@/lib/AppContext";
import { motion, AnimatePresence } from "framer-motion";

const MOCK_COT = [
  "[INTENT_ENGINE] Parsing multi-modal inputs...",
  "[SEMANTIC_ROUTER] Detected overlapping semantic boundaries in incoming tasks.",
  "[CONFLICT_RESOLVER] Email urgency [98%] overrides Calendar block [45%].",
  "[REASONING_NODE] Injecting context window into Gemini 2.0 Flash...",
  "[GEMINI_FLASH] Streaming inference... confidence interval 0.94.",
  "[ORCHESTRATOR] Distributing finalized actions to worker agents.",
  "[DB_SYNC] Committing vectors to persistent store.",
  "[TELEMETRY] Cycle complete. Latency 142ms."
];

export default function AgentTerminal() {
  const { agentStatus, runSingleAgent, runAllAgents, isRunning } = useApp();
  const [history, setHistory] = useState([
    { text: "AgentOS Core v2.0-hyper online.", type: "system", time: "00:00:01" },
    { text: "Type /help to query system catalog commands.", type: "muted", time: "00:00:02" },
  ]);
  const [input, setInput] = useState("");
  const terminalEndRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [history]);

  // Simulate CoT streaming when running
  useEffect(() => {
    if (!isRunning) return;

    let idx = 0;
    const interval = setInterval(() => {
      if (idx < MOCK_COT.length) {
        setHistory(prev => [...prev, { text: MOCK_COT[idx], type: "cot", time: getTimeStr() }]);
        idx++;
      } else {
        clearInterval(interval);
      }
    }, 400); // Fast streaming

    return () => clearInterval(interval);
  }, [isRunning]);

  const getTimeStr = () => {
    const d = new Date();
    return `${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}:${d.getSeconds().toString().padStart(2,'0')}.${d.getMilliseconds().toString().padStart(3,'0')}`;
  };

  const addLine = (text, type = "output") => {
    setHistory((prev) => [...prev, { text, type, time: getTimeStr() }]);
  };

  const handleCommand = async (e) => {
    e.preventDefault();
    const cmd = input.trim();
    if (!cmd) return;

    addLine(`commander@agentos:~$ ${cmd}`, "input");
    setInput("");

    const parts = cmd.split(" ");
    const command = parts[0].toLowerCase();
    const args = parts.slice(1).join(" ");

    switch (command) {
      case "/help":
        addLine("Available commands catalog:", "system");
        addLine("  /help            - List system console options", "output");
        addLine("  /status          - Fetch individual node statuses", "output");
        addLine("  /run [agent]     - Execute agent (email, calendar, task, manager)", "output");
        addLine("  /run-all         - Run full orchestration cycles", "output");
        addLine("  /clear           - Wipe terminal scroll history", "output");
        break;

      case "/status":
        addLine("System Core Health Matrices:", "system");
        Object.entries(agentStatus).forEach(([key, val]) => {
          addLine(`  ${key}: [${val.status.toUpperCase()}] | Actions: ${val.actionsToday}`, "output");
        });
        break;

      case "/run":
        const target = args.toLowerCase();
        const validAgents = {
          email: "emailAgent", calendar: "calendarAgent", task: "taskAgent",
          manager: "managerAgent", research: "researchAgent",
        };
        const agentKey = validAgents[target];
        if (agentKey) {
          addLine(`Triggering direct sync on ${agentKey}...`, "system");
          runSingleAgent(agentKey);
        } else {
          addLine(`Error: Unknown agent target "${args}".`, "error");
        }
        break;

      case "/run-all":
        addLine("Triggering full orchestrator pipeline...", "system");
        runAllAgents();
        break;

      case "/clear":
        setHistory([]);
        break;

      default:
        addLine(`Command error: "${command}" not recognized.`, "error");
    }
  };

  return (
    <div className="card tilt-card border-[rgba(0,212,255,0.2)] bg-[rgba(3,5,8,0.9)] overflow-hidden flex flex-col h-[380px] shadow-[0_12px_48px_rgba(0,212,255,0.15)] relative">
      {/* Intense Background Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--cyan-accent)] opacity-5 blur-[100px] pointer-events-none" />

      {/* Fake Terminal Window Controls */}
      <div className="bg-[rgba(0,0,0,0.4)] px-4 py-2 border-b border-[rgba(0,212,255,0.15)] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E] shadow-[0_0_8px_#FF5F56]" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123] shadow-[0_0_8px_#FFBD2E]" />
          <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29] shadow-[0_0_8px_#27C93F]" />
        </div>
        <div className="flex items-center gap-2 text-[var(--cyan-accent)]">
          <Terminal className="w-3.5 h-3.5" />
          <span className="text-[10px] font-bold tracking-widest font-mono uppercase drop-shadow-[0_0_8px_var(--cyan-accent)]">
            gemini-core_tty1
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Database className="w-3 h-3 text-[var(--text-muted)] animate-pulse" />
          <Cpu className="w-3 h-3 text-[var(--purple-bright)] animate-spin" style={{ animationDuration: '3s' }} />
        </div>
      </div>

      {/* Terminal Viewport */}
      <div className="relative flex-grow p-5 overflow-y-auto custom-scrollbar flex flex-col gap-1 font-mono text-xs leading-relaxed tracking-wide">
        {/* CRT Scanline Overlay */}
        <div className="absolute inset-0 pointer-events-none scanline opacity-30 mix-blend-overlay" />
        
        <AnimatePresence>
          {history.map((line, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.2 }}
              className="flex items-start gap-3"
              style={{
                color:
                  line.type === "input" ? "var(--text-primary)" :
                  line.type === "system" ? "var(--cyan-accent)" :
                  line.type === "error" ? "var(--red-alert)" :
                  line.type === "cot" ? "var(--purple-bright)" :
                  line.type === "muted" ? "var(--text-muted)" : "var(--text-secondary)",
                textShadow: line.type === "system" || line.type === "cot" ? `0 0 10px ${line.type === "cot" ? "var(--purple-core)" : "var(--cyan-accent)"}` : "none",
                fontFamily: "var(--font-jetbrains), monospace"
              }}
            >
              <span className="text-[var(--text-muted)] shrink-0 select-none opacity-50">[{line.time}]</span>
              <span className="break-words font-semibold">{line.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isRunning && (
          <div className="flex items-center gap-3 text-[var(--green-pulse)] mt-2 font-bold drop-shadow-[0_0_8px_var(--green-pulse)]">
            <span className="text-[var(--text-muted)] shrink-0 opacity-50">[{getTimeStr()}]</span>
            <span className="animate-pulse">▶ ACTIVE ORCHESTRATION SYNC IN PROGRESS...</span>
          </div>
        )}
        <div ref={terminalEndRef} className="h-4" />
      </div>

      {/* Input Row */}
      <form
        onSubmit={handleCommand}
        className="border-t border-[rgba(0,212,255,0.15)] bg-[rgba(0,0,0,0.6)] px-4 py-3 flex items-center gap-3 relative"
      >
        <span
          className="text-xs font-mono font-bold text-[var(--green-pulse)] drop-shadow-[0_0_8px_rgba(0,255,178,0.6)]"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        >
          commander@agentos:~$
        </span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter command directive..."
          className="flex-grow bg-transparent border-none outline-none focus:ring-0 p-0 text-xs font-mono text-white tracking-wide font-bold"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        />
        {/* Blinking Cursor Fake */}
        <span className="absolute right-12 w-2 h-4 bg-[var(--green-pulse)] animate-[pulse_0.5s_infinite] pointer-events-none shadow-[0_0_10px_var(--green-pulse)]" />
        
        <button
          type="submit"
          className="text-[var(--cyan-accent)] hover:text-white transition-colors p-1 drop-shadow-[0_0_5px_var(--cyan-accent)]"
        >
          <CornerDownLeft className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
