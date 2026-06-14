"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  DEMO_EMAILS,
  DEMO_EVENTS,
  DEMO_TASKS,
  DEMO_ACTIVITY,
  DEMO_AGENT_STATUS,
  DEMO_BRIEFING,
  DEMO_RESEARCH,
} from "./demoData";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [demoMode, setDemoMode] = useState(true);
  const [emails, setEmails] = useState([]);
  const [events, setEvents] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [activities, setActivities] = useState([]);
  const [agentStatus, setAgentStatus] = useState({});
  const [briefing, setBriefing] = useState(null);
  const [researchHistory, setResearchHistory] = useState([]);
  const [activeResearch, setActiveResearch] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState({
    firebase: true,
    gemini: true,
    gmail: true,
  });

  // Load initial data
  useEffect(() => {
    if (demoMode) {
      setEmails(DEMO_EMAILS);
      setEvents(DEMO_EVENTS);
      setTasks(DEMO_TASKS);
      setActivities(DEMO_ACTIVITY);
      setAgentStatus(DEMO_AGENT_STATUS);
      setBriefing(DEMO_BRIEFING);
      setResearchHistory(DEMO_RESEARCH);
      setConnectionStatus({
        firebase: true,
        gemini: true,
        gmail: true,
      });
    } else {
      // Empty / real data state
      setEmails([]);
      setEvents([]);
      setTasks([]);
      setActivities([]);
      setAgentStatus({
        emailAgent: { status: "idle", lastRun: null, actionsToday: 0, successRate: 100 },
        calendarAgent: { status: "idle", lastRun: null, actionsToday: 0, successRate: 100 },
        taskAgent: { status: "idle", lastRun: null, actionsToday: 0, successRate: 100 },
        researchAgent: { status: "idle", lastRun: null, actionsToday: 0, successRate: 100 },
        managerAgent: { status: "idle", lastRun: null, actionsToday: 0, successRate: 100 },
      });
      setBriefing(null);
      setConnectionStatus({
        firebase: false,
        gemini: false,
        gmail: false,
      });
    }
  }, [demoMode]);

  const toggleSubtask = (taskId, subtaskIdx) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const updatedSubtasks = [...t.subtasks];
          updatedSubtasks[subtaskIdx] = {
            ...updatedSubtasks[subtaskIdx],
            done: !updatedSubtasks[subtaskIdx].done,
          };
          return { ...t, subtasks: updatedSubtasks };
        }
        return t;
      })
    );
  };

  const addTask = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
    addActivity("taskAgent", `Created new task: "${newTask.title}"`);
  };

  const addActivity = (agent, action) => {
    const newAct = {
      id: crypto.randomUUID(),
      agent,
      action,
      timestamp: new Date().toISOString(),
    };
    setActivities((prev) => [newAct, ...prev]);

    // Update agent actions counter
    setAgentStatus((prev) => {
      const current = prev[agent] || { actionsToday: 0, successRate: 100 };
      return {
        ...prev,
        [agent]: {
          ...current,
          actionsToday: (current.actionsToday || 0) + 1,
          lastRun: new Date().toISOString(),
        },
      };
    });
  };

  const runSingleAgent = async (agentKey) => {
    // Set running state
    setAgentStatus((prev) => ({
      ...prev,
      [agentKey]: { ...prev[agentKey], status: "running" },
    }));

    addActivity(agentKey, `Initializing direct execution sequence...`);

    // Simulate agent running latency
    await new Promise((res) => setTimeout(res, 2000));

    // Success response
    setAgentStatus((prev) => ({
      ...prev,
      [agentKey]: {
        ...prev[agentKey],
        status: "complete",
        lastRun: new Date().toISOString(),
        actionsToday: prev[agentKey].actionsToday + 1,
      },
    }));

    addActivity(agentKey, `Direct execution cycle complete.`);
  };

  const runAllAgents = async () => {
    if (isRunning) return;
    setIsRunning(true);

    // Set all statuses to running
    const keys = ["emailAgent", "calendarAgent", "taskAgent", "managerAgent"];
    setAgentStatus((prev) => {
      const next = { ...prev };
      keys.forEach((k) => {
        next[k] = { ...next[k], status: "running" };
      });
      return next;
    });

    addActivity("managerAgent", "Triggering global agent orchestration cycle...");

    try {
      const res = await fetch("/api/run-agents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ demoMode, emails, events, tasks }),
      });

      const data = await res.json();
      if (data.success) {
        // Feed the returns
        if (data.briefing) setBriefing(data.briefing);
        if (data.logs) {
          // Add logs to activity feed
          data.logs.forEach((log) => {
            addActivity(log.agent, log.action);
          });
        }
      }
    } catch (e) {
      console.error("Agent orchestration error: ", e);
      addActivity("managerAgent", `Error during orchestration: ${e.message}`);
    } finally {
      // Set all statuses back to complete
      setAgentStatus((prev) => {
        const next = { ...prev };
        keys.forEach((k) => {
          next[k] = {
            ...next[k],
            status: "complete",
            lastRun: new Date().toISOString(),
          };
        });
        return next;
      });
      setIsRunning(false);
    }
  };

  return (
    <AppContext.Provider
      value={{
        demoMode,
        setDemoMode,
        emails,
        setEmails,
        events,
        setEvents,
        tasks,
        setTasks,
        activities,
        setActivities,
        agentStatus,
        setAgentStatus,
        briefing,
        setBriefing,
        researchHistory,
        setResearchHistory,
        activeResearch,
        setActiveResearch,
        isRunning,
        runAllAgents,
        runSingleAgent,
        toggleSubtask,
        addTask,
        connectionStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
