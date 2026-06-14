import { askGeminiJSON } from '@/lib/gemini';

/**
 * Calendar Agent — Analyzes events, detects conflicts, suggests optimizations
 */
export async function processCalendar(events) {
  try {
    const analysis = await askGeminiJSON(`
      You are an executive calendar management AI. Analyze these calendar events and return a JSON object:
      {
        "conflicts": [
          {
            "event1": "event title",
            "event2": "event title",
            "type": "overlap" | "back-to-back" | "travel-conflict",
            "suggestion": "how to resolve"
          }
        ],
        "optimizations": [
          {
            "suggestion": "string",
            "impact": "high" | "medium" | "low",
            "details": "string"
          }
        ],
        "focusTimeAvailable": "X hours",
        "meetingLoad": "light" | "moderate" | "heavy",
        "dailySummary": "2-3 sentence overview of the day"
      }

      Events:
      ${JSON.stringify(events, null, 2)}
    `);

    return {
      agent: 'calendarAgent',
      totalEvents: events.length,
      ...analysis,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Calendar Agent error:', error);
    return {
      agent: 'calendarAgent',
      totalEvents: events.length,
      conflicts: [],
      optimizations: [],
      focusTimeAvailable: 'unknown',
      meetingLoad: 'unknown',
      dailySummary: 'Failed to analyze calendar',
      error: error.message,
      timestamp: new Date().toISOString(),
    };
  }
}
