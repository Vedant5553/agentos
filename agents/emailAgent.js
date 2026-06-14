import { askGeminiJSON, askGemini } from '@/lib/gemini';

/**
 * Email Agent — Processes, classifies, and drafts replies to emails
 */
export async function processEmails(emails) {
  const results = [];

  for (const email of emails) {
    try {
      // Classify the email
      const classification = await askGeminiJSON(`
        Analyze this email and return a JSON object:
        {
          "urgency": "high" | "medium" | "low",
          "category": "string (e.g., finance, engineering, hr, legal, sales, investor, etc.)",
          "summary": "2-3 sentence executive summary",
          "requiresAction": true | false,
          "suggestedAction": "brief suggested next step"
        }

        From: ${email.from}
        Subject: ${email.subject}
        Body: ${email.body}
      `);

      let draftReply = null;
      if (classification.requiresAction) {
        draftReply = await askGemini(`
          Draft a professional, concise reply to this email.
          Be executive-level in tone — direct, warm but efficient.
          Keep it under 100 words.

          From: ${email.from}
          Subject: ${email.subject}
          Body: ${email.body}
        `);
      }

      results.push({
        emailId: email.id,
        from: email.from,
        subject: email.subject,
        ...classification,
        hasDraft: !!draftReply,
        draftReply: draftReply || null,
        processedAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error(`Error processing email from ${email.from}:`, error);
      results.push({
        emailId: email.id,
        from: email.from,
        subject: email.subject,
        urgency: 'medium',
        category: 'uncategorized',
        summary: 'Failed to process this email',
        requiresAction: false,
        hasDraft: false,
        draftReply: null,
        error: error.message,
        processedAt: new Date().toISOString(),
      });
    }
  }

  return {
    agent: 'emailAgent',
    processed: results.length,
    results,
    timestamp: new Date().toISOString(),
  };
}
