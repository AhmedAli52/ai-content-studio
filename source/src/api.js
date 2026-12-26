import { buildPrompt } from '../shared/prompts.js';

const MODEL = 'gemini-2.5-flash';

/** No server: the browser calls Gemini with the visitor's own key, or shows a demo answer. */
export async function generate({ tool, values, maxTokens, apiKey, signal, onText }) {
  const prompt = buildPrompt(tool, values);
  let result = '';
  const add = (text) => { result += text; onText(result); };

  if (!apiKey) {
    for (const word of `Demo mode. Add your own Gemini key in the sidebar for real answers.\n\nYour prompt was: ${prompt}`.split(' ')) {
      await new Promise((done) => setTimeout(done, 30));
      signal.throwIfAborted();
      add(`${word} `);
    }
    return result;
  }

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:streamGenerateContent?alt=sse`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: maxTokens } }),
    signal,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error?.message || `HTTP ${res.status}`);
  }

  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += value;
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop();
    for (const line of lines) {
      if (!line.startsWith('data:')) continue;
      for (const part of JSON.parse(line.slice(5)).candidates?.[0]?.content?.parts ?? []) {
        if (part.text && !part.thought) add(part.text);
      }
    }
  }
  if (!result) throw new Error('The model returned no text');
  return result;
}
