// Gemini REST call. The key comes from .env (VITE_GEMINI_API_KEY) – never hard-code it.
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const MODEL = import.meta.env.VITE_GEMINI_MODEL || 'gemini-2.5-flash';

const SYSTEM_PROMPT =
  'You are the DoSelect Chatbot, a friendly assistant inside an online exam platform. ' +
  'Answer any question the user asks clearly and concisely. ' +
  'For help about using the test platform (attempting, resuming, submitting), give short practical guidance.';

/**
 * history: [{ role: 'user' | 'bot', text }]  (the last item is the new user message)
 * returns the model's reply text
 */
export async function askGemini(history) {
  if (!API_KEY) {
    throw new Error('Gemini API key is missing. Add VITE_GEMINI_API_KEY to your .env file and restart npm run dev.');
  }

  const contents = history.map((m) => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.text }],
  }));

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
      }),
    }
  );

  if (!res.ok) {
    let detail = '';
    try {
      detail = (await res.json())?.error?.message || '';
    } catch {
      /* ignore */
    }
    throw new Error(detail || `Request failed (${res.status})`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
  if (!text) throw new Error('The assistant returned an empty reply. Please try again.');
  return text;
}
