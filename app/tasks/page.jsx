"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/lib/AppContext";
import TaskCard from "@/components/TaskCard";
import { CheckSquare, Filter, Plus, ListTodo } from "lucide-react";

export default function TasksPage() {
  const { tasks, toggleSubtask, addTask } = useApp();
  const [filter, setFilter] = useState("all"); // all, do-now, schedule, delegate
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const filteredTasks = tasks.filter(t => {
    if (filter === "all") return true;
    return t.recommendation === filter;
  });

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addTask({
      id: crypto.randomUUID(),
      title: newTaskTitle,
      description: "Manually added task via Command Center.",
      priority: 3,
      recommendation: "do-now",
      status: "pending",
      subtasks: [],
      aiNotes: "User priority injected. Evaluating context...",
      deadline: new Date(Date.now() + 86400000).toISOString()
    });
    setNewTaskTitle("");
    setIsAdding(false);
  };

  const filters = [
    { id: "all", label: "All Tasks" },
    { id: "do-now", label: "Do Now" },
    { id: "schedule", label: "Schedule" },
    { id: "delegate", label: "Delegate" }
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <h1 
            className="text-4xl font-extrabold text-[var(--text-primary)] tracking-tight flex items-center gap-3"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            <div className="w-10 h-10 rounded-xl bg-[var(--purple-dim)] border border-[var(--purple-core)] flex items-center justify-center">
              <CheckSquare className="w-5 h-5 text-[var(--purple-bright)]" />
            </div>
            Task <span className="text-gradient">Command Center</span>
          </h1>
          <p className="text-sm text-[var(--text-secondary)] max-w-2xl mt-1">
            Tasks synthesized from emails, calendar events, and manual inputs. AI prioritizes and categorizes automatically.
          </p>
        </div>

        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="btn-secondary flex items-center gap-2 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Task</span>
        </button>
      </div>

      {/* Manual Task Add Dropdown */}
      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <form onSubmit={handleAddTask} className="card p-5 bg-[rgba(108,99,255,0.05)] border-[rgba(108,99,255,0.2)] flex gap-3">
              <input 
                type="text" 
                value={newTaskTitle}
                onChange={e => setNewTaskTitle(e.target.value)}
                placeholder="Enter new high-priority task..."
                autoFocus
                className="flex-grow bg-[rgba(0,0,0,0.4)] border border-[rgba(255,255,255,0.1)] text-sm rounded-lg px-4 focus:border-[var(--purple-core)] outline-none text-white transition-colors"
              />
              <button type="submit" className="bg-[var(--purple-core)] text-white px-6 rounded-lg font-bold text-sm hover:bg-[var(--purple-bright)] transition-colors">
                Add
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filters */}
      <div className="flex items-center gap-3 pb-4 border-b border-[var(--border-subtle)]">
        <Filter className="w-4 h-4 text-[var(--text-muted)]" />
        <div className="flex flex-wrap gap-2">
          {filters.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                filter === f.id 
                  ? "bg-[var(--text-primary)] text-[var(--bg-void)]" 
                  : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:bg-[rgba(255,255,255,0.1)]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Task Grid */}
      {filteredTasks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          <AnimatePresence>
            {filteredTasks.map((task, idx) => (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2, delay: idx * 0.05 }}
              >
                <TaskCard task={task} onToggleSubtask={toggleSubtask} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="card p-12 flex flex-col items-center justify-center text-center gap-4 bg-[rgba(255,255,255,0.02)] border-dashed">
          <div className="w-16 h-16 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center">
            <ListTodo className="w-8 h-8 text-[var(--text-muted)]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[var(--text-primary)]">No tasks found</h3>
            <p className="text-sm text-[var(--text-secondary)] max-w-sm mt-1">
              No tasks match the current filter criteria.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
