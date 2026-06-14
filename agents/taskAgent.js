import { askGeminiJSON } from '@/lib/gemini';

/**
 * Task Agent — Creates, prioritizes, and organizes tasks from various inputs
 */
export async function processTasks(emailResults, calendarAnalysis, existingTasks = []) {
  try {
    const taskAnalysis = await askGeminiJSON(`
      You are an executive task management AI. Based on the email analysis and calendar data,
      create and prioritize tasks. Return a JSON object:
      {
        "newTasks": [
          {
            "title": "string",
            "description": "string",
            "priority": 1-5 (5 is highest),
            "deadline": "ISO date string",
            "subtasks": [
              { "text": "string", "done": false }
            ],
            "recommendation": "do-now" | "schedule" | "delegate" | "drop",
            "aiNotes": "reasoning for prioritization",
            "source": "emailAgent" | "calendarAgent" | "managerAgent"
          }
        ],
        "updatedTasks": [
          {
            "taskId": "string (if updating existing)",
            "updates": {
              "priority": "number if changed",
              "recommendation": "string if changed",
              "aiNotes": "updated notes"
            }
          }
        ],
        "summary": "brief summary of task changes"
      }

      Email Analysis Results:
      ${JSON.stringify(emailResults?.results?.slice(0, 10) || [], null, 2)}

      Calendar Analysis:
      ${JSON.stringify(calendarAnalysis || {}, null, 2)}

      Existing Tasks:
      ${JSON.stringify(existingTasks.slice(0, 10), null, 2)}
    `);

    return {
      agent: 'taskAgent',
      ...taskAnalysis,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Task Agent error:', error);
    return {
      agent: 'taskAgent',
      newTasks: [],
      updatedTasks: [],
      summary: 'Failed to process tasks',
      error: error.message,
      timestamp: new Date().toISOString(),
    };
  }
}
