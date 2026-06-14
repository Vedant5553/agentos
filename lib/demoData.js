export const DEMO_EMAILS = [
  { id: "e1", from: "investor@sequoia.com", subject: "Term Sheet Follow-up & Due Diligence", body: "We are extremely impressed with the AgentOS demo. Moving to fast-track diligence. Please send the cap table, architecture docs, and schedule a technical deep-dive for tomorrow.", urgency: "high", category: "funding", hasDraft: true, timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString() },
  { id: "e2", from: "ceo@acmecorp.com", subject: "URGENT: Prod Server Database Alert", body: "The main cluster is showing 95% CPU utilization. Memory leaks suspected in the orchestrator service. Need this mitigated immediately before the US traffic spike.", urgency: "high", category: "alerts", hasDraft: false, timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString() },
  { id: "e3", from: "alex@design.co", subject: "V3 UI Mocks Ready for Review", body: "I've uploaded the Figma files for the new dark mode glassmorphism interface. Take a look when you have a minute. I think the neon accents really pop now.", urgency: "medium", category: "design", hasDraft: false, timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString() },
  { id: "e4", from: "billing@aws.amazon.com", subject: "Invoice Available: June 2026", body: "Your monthly AWS invoice is now available. Total amount: $12,450.32. Automatic deduction will occur in 3 days.", urgency: "medium", category: "finance", hasDraft: false, timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString() },
  { id: "e5", from: "github-actions@github.com", subject: "Deployment Failed: Production Branch", body: "The recent commit broke the build pipeline. Failing step: npm run test. 4 tests failing in the /agents module.", urgency: "high", category: "devops", hasDraft: false, timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString() },
  { id: "e6", from: "hiring@company.com", subject: "Candidate Interview: Sr. AI Engineer", body: "Sarah Jenkins is ready for her technical screen at 2 PM. Please review her GitHub portfolio before the call.", urgency: "medium", category: "hr", hasDraft: true, timestamp: new Date(Date.now() - 1000 * 60 * 200).toISOString() },
  { id: "e7", from: "newsletter@hackernews.com", subject: "Daily Digest: AI Agents taking over?", body: "Top stories today: 1. Why multi-agent systems are the future. 2. Show HN: AgentOS. 3. New GPU clusters announced.", urgency: "low", category: "news", hasDraft: false, timestamp: new Date(Date.now() - 1000 * 60 * 300).toISOString() },
  { id: "e8", from: "security@cloudflare.com", subject: "DDoS Attack Mitigated", body: "We automatically mitigated a Layer 7 DDoS attack targeting your API endpoints. No downtime was observed.", urgency: "medium", category: "alerts", hasDraft: false, timestamp: new Date(Date.now() - 1000 * 60 * 500).toISOString() }
];

export const DEMO_EVENTS = [
  { id: "c1", title: "Technical Diligence: Sequoia", start: new Date(Date.now() + 1000 * 60 * 60 * 2).toISOString(), end: new Date(Date.now() + 1000 * 60 * 60 * 3).toISOString(), attendees: ["investor@sequoia.com", "cto@company.com"], priority: "high" },
  { id: "c2", title: "Emergency Prod Sync", start: new Date(Date.now() + 1000 * 60 * 30).toISOString(), end: new Date(Date.now() + 1000 * 60 * 60).toISOString(), attendees: ["devops@company.com", "ceo@company.com"], priority: "high" },
  { id: "c3", title: "Design Review V3", start: new Date(Date.now() + 1000 * 60 * 60 * 5).toISOString(), end: new Date(Date.now() + 1000 * 60 * 60 * 6).toISOString(), attendees: ["alex@design.co"], priority: "medium" },
  { id: "c4", title: "Candidate Screen: Sarah J.", start: new Date(Date.now() + 1000 * 60 * 60 * 4).toISOString(), end: new Date(Date.now() + 1000 * 60 * 60 * 5).toISOString(), attendees: ["hr@company.com", "sarah@gmail.com"], priority: "medium" }
];

export const DEMO_TASKS = [
  {
    id: "t1",
    title: "Compile Architecture Docs for Diligence",
    description: "Investor requested full system architecture, scaling limits, and agent orchestrator flowcharts.",
    priority: 5,
    recommendation: "do-now",
    status: "pending",
    subtasks: [
      { text: "Export Figma architecture diagrams", done: true },
      { text: "Update scaling metrics in Notion", done: false },
      { text: "Draft executive summary", done: false }
    ],
    aiNotes: "Critical path for funding. Email intent analyzer flagged this as 98% urgency. Recommend dropping non-essential afternoon meetings to focus on this.",
    deadline: new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString()
  },
  {
    id: "t2",
    title: "Investigate Cluster Memory Leak",
    description: "Production cluster hitting 95% CPU. Likely related to the new agent memory context window holding un-garbage-collected strings.",
    priority: 5,
    recommendation: "do-now",
    status: "pending",
    subtasks: [
      { text: "Check Datadog APM traces", done: false },
      { text: "Rollback orchestrator service to v1.0.4", done: false },
      { text: "Write post-mortem", done: false }
    ],
    aiNotes: "High risk of service degradation within 2 hours. Automatically paged DevOps. Recommend immediate rollback.",
    deadline: new Date(Date.now() + 1000 * 60 * 60).toISOString()
  },
  {
    id: "t3",
    title: "Review V3 UI Mocks",
    description: "Alex sent the new glassmorphism designs for the dashboard. Need approval before handoff to frontend.",
    priority: 3,
    recommendation: "schedule",
    status: "pending",
    subtasks: [
      { text: "Review dark mode palette", done: false },
      { text: "Check mobile responsiveness", done: false },
      { text: "Leave comments in Figma", done: false }
    ],
    aiNotes: "Low immediate risk. Scheduled for your low-energy block at 4:00 PM.",
    deadline: new Date(Date.now() + 1000 * 60 * 60 * 48).toISOString()
  },
  {
    id: "t4",
    title: "Fix GitHub Actions Pipeline",
    description: "Production branch is failing CI tests. 4 tests in /agents module are asserting incorrect JSON structures.",
    priority: 4,
    recommendation: "delegate",
    status: "pending",
    subtasks: [
      { text: "Pull latest main branch", done: false },
      { text: "Update snapshot tests", done: false },
      { text: "Push hotfix", done: false }
    ],
    aiNotes: "Pipeline blocked. Attempted auto-fix but AST tree parsing failed. Delegating to Senior Backend Engineer.",
    deadline: new Date(Date.now() + 1000 * 60 * 120).toISOString()
  }
];

export const DEMO_LOGS = [
  "SYSTEM CONFIG: Initializing distributed agent mesh...",
  "AUTH: Validating Firebase secure tokens [OK]",
  "LLM_GATEWAY: Establishing sustained WebSocket to Gemini 2.0 Flash...",
  "TELEMETRY: Memory allocation stable at 42%.",
  "ORCHESTRATOR: Awaiting directive."
];

export const DEMO_ACTIVITY = [
  { id: "a1", agent: "managerAgent", action: "System initialized and ready.", timestamp: new Date(Date.now() - 10000).toISOString() },
  { id: "a2", agent: "emailAgent", action: "Fetched 32 new unread emails.", timestamp: new Date(Date.now() - 5000).toISOString() }
];

export const DEMO_AGENT_STATUS = {
  managerAgent: { status: "idle", actionsToday: 0, successRate: 100, logs: [] },
  emailAgent: { status: "idle", actionsToday: 42, successRate: 98, logs: [] },
  calendarAgent: { status: "idle", actionsToday: 12, successRate: 100, logs: [] },
  taskAgent: { status: "idle", actionsToday: 56, successRate: 95, logs: [] },
  researchAgent: { status: "idle", actionsToday: 5, successRate: 100, logs: [] }
};

export const DEMO_BRIEFING = null;
export const DEMO_RESEARCH = [];
