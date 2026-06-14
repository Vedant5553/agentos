import { askGemini } from '@/lib/gemini';

/**
 * Manager Agent — Orchestrates all other agents, resolves conflicts,
 * generates daily briefings
 */
export async function orchestrateAgents(emailResults, calendarResults, taskResults) {
  try {
    const briefing = await askGemini(`
      You are an executive chief of staff AI. Generate a comprehensive daily intelligence briefing
      based on the following data from our AI agents. Write it as if you're briefing a CEO —
      professional, concise, actionable.

      Structure:
      1. Priority Alerts (anything requiring immediate attention)
      2. Key Updates (important developments)
      3. Today's Schedule Overview
      4. Task Summary
      5. Recommendations

      Keep it under 500 words. Use clear, direct language.

      Email Agent Results:
      ${JSON.stringify(emailResults?.results?.slice(0, 8) || [], null, 2)}

      Calendar Agent Results:
      ${JSON.stringify(calendarResults || {}, null, 2)}

      Task Agent Results:
      ${JSON.stringify(taskResults || {}, null, 2)}
    `);

    return {
      agent: 'managerAgent',
      briefing,
      decisions: [],
      status: 'complete',
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Manager Agent error:', error);
    return {
      agent: 'managerAgent',
      briefing: 'Failed to generate briefing due to an error.',
      decisions: [],
      status: 'error',
      error: error.message,
      timestamp: new Date().toISOString(),
    };
  }
}

/**
 * Generate a concise daily briefing transcript
 */
export async function generateBriefingTranscript(emailResults, calendarResults, taskResults) {
  try {
    const transcript = await askGemini(`
      You are an AI chief of staff generating a spoken daily briefing for a CEO.
      Write this as a natural speech transcript — as if you're speaking aloud.
      Start with "Good morning." and end with a closing statement.

      Cover in order:
      1. Priority alerts (critical items needing immediate action)
      2. Key meetings today (from calendar)
      3. Important emails requiring attention
      4. Task status and recommendations
      5. One strategic insight

      Keep it conversational but professional. Under 400 words.

      Data:
      - Emails processed: ${emailResults?.processed || 0}
      - High urgency: ${emailResults?.results?.filter(e => e.urgency === 'high').length || 0}
      - Calendar events: ${calendarResults?.totalEvents || 0}
      - Conflicts found: ${calendarResults?.conflicts?.length || 0}
      - Active tasks: ${taskResults?.newTasks?.length || 0}
      - Meeting load: ${calendarResults?.meetingLoad || 'unknown'}

      Email highlights:
      ${JSON.stringify(emailResults?.results?.filter(e => e.urgency === 'high').slice(0, 5) || [], null, 2)}

      Calendar summary: ${calendarResults?.dailySummary || 'No calendar data'}
    `);

    return transcript;
  } catch (error) {
    console.error('Briefing transcript error:', error);
    return 'Unable to generate briefing at this time.';
  }
}
