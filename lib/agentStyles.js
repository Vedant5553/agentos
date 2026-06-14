export const AGENT_STYLES = {
  emailagent: {
    key: 'emailagent',
    label: 'Email Agent',
    color: '#4A9EFF',
    bg: 'rgba(74,158,255,0.08)',
    icon: 'Mail',
    glowShadow: '0 0 24px rgba(74,158,255,0.3)',
  },
  calendaragent: {
    key: 'calendaragent',
    label: 'Calendar Agent',
    color: '#00E5A0',
    bg: 'rgba(0,229,160,0.08)',
    icon: 'Calendar',
    glowShadow: '0 0 24px rgba(0,229,160,0.3)',
  },
  taskagent: {
    key: 'taskagent',
    label: 'Task Agent',
    color: '#FFB300',
    bg: 'rgba(255,179,0,0.08)',
    icon: 'CheckSquare',
    glowShadow: '0 0 24px rgba(255,179,0,0.3)',
  },
  researchagent: {
    key: 'researchagent',
    label: 'Research Agent',
    color: '#7B72E0',
    bg: 'rgba(123,114,224,0.08)',
    icon: 'Search',
    glowShadow: '0 0 24px rgba(123,114,224,0.3)',
  },
  manageragent: {
    key: 'manageragent',
    label: 'Manager Agent',
    color: '#FF6B9D',
    bg: 'rgba(255,107,157,0.08)',
    icon: 'Cpu',
    glowShadow: '0 0 24px rgba(255,107,157,0.3)',
  },
};

export function getAgentStyle(agentName) {
  if (!agentName) return AGENT_STYLES.manageragent;
  const key = agentName.toLowerCase().replace(/[\s_-]/g, '');
  return AGENT_STYLES[key] || AGENT_STYLES.manageragent;
}

export const AGENT_LIST = Object.values(AGENT_STYLES);
