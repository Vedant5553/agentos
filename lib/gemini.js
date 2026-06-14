import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export const geminiFlash = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
export const geminiPro = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });

/**
 * Ask Gemini a question and get a text response
 */
export async function askGemini(prompt, model = 'flash') {
  try {
    const selectedModel = model === 'pro' ? geminiPro : geminiFlash;
    const result = await selectedModel.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API error:', error);
    throw new Error(`Gemini API error: ${error.message}`);
  }
}

/**
 * Ask Gemini and parse JSON response
 */
export async function askGeminiJSON(prompt, model = 'flash') {
  const jsonPrompt = `${prompt}\n\nIMPORTANT: Respond ONLY with valid JSON. No markdown, no code blocks, no extra text.`;
  try {
    const text = await askGemini(jsonPrompt, model);
    // Clean up potential markdown formatting
    const cleaned = text
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();
    return JSON.parse(cleaned);
  } catch (error) {
    console.error('Gemini JSON parse error:', error);
    throw new Error(`Failed to parse Gemini JSON response: ${error.message}`);
  }
}
