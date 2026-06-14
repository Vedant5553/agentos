import { askGeminiJSON, askGemini } from '@/lib/gemini';

/**
 * Research Agent — Conducts deep research on any topic
 */
export async function conductResearch(query) {
  const startTime = Date.now();

  try {
    // Step 1: Generate search queries
    const searchQueries = await askGeminiJSON(`
      You are a research AI. Generate 5 specific search queries to thoroughly research this topic.
      Return JSON: { "queries": ["query1", "query2", ...] }

      Topic: ${query}
    `);

    // Step 2: For each query, synthesize knowledge (simulating web search via Gemini's knowledge)
    const findings = await askGeminiJSON(`
      You are a senior research analyst. Conduct thorough research on this topic and return:
      {
        "summary": "300-500 word executive summary",
        "findings": [
          "detailed finding 1",
          "detailed finding 2",
          "detailed finding 3",
          "detailed finding 4",
          "detailed finding 5"
        ],
        "sources": [
          {
            "url": "https://example.com/article",
            "title": "Source Title",
            "credibility": 1-10
          }
        ],
        "gaps": ["what wasn't found or needs more research"],
        "confidence": 1-10,
        "keyInsights": ["top 3 actionable insights"]
      }

      Research Topic: ${query}
      Search Queries Used: ${JSON.stringify(searchQueries.queries || [])}
    `);

    return {
      agent: 'researchAgent',
      query,
      status: 'complete',
      searchQueries: searchQueries.queries || [],
      ...findings,
      duration: Date.now() - startTime,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Research Agent error:', error);
    return {
      agent: 'researchAgent',
      query,
      status: 'error',
      summary: 'Research failed',
      findings: [],
      sources: [],
      gaps: ['Research could not be completed due to an error'],
      confidence: 0,
      error: error.message,
      duration: Date.now() - startTime,
      timestamp: new Date().toISOString(),
    };
  }
}
