// Free, on-device conversational rewrite via Chrome's built-in AI (Gemini Nano),
// when the browser supports the Prompt API. The rewrite is grounded: it may only
// rephrase the guide answer, never add facts, and must keep the [n] citation
// markers. Kept free of any DOM dependency so the grounding guard is testable
// and the model call can be exercised with an injected API in Node.

export const SYSTEM_PROMPT =
  'Rewrite the documentation answer in a clear, friendly, conversational tone. ' +
  'Keep every fact, menu path, number, and [n] citation marker exactly as given. ' +
  'Do not add any information that is not in the text.';

// Distinct citation markers ([1], [2], ...) present in a string.
function citations(text) {
  return new Set(String(text ?? '').match(/\[\d+\]/g) || []);
}

// The grounding guard. Returns the candidate rewrite only when it is non-empty
// and carries exactly the same set of citation markers as the original — no
// dropped citation (an uncited claim) and no invented one (a fabricated source).
// Otherwise returns null so the original grounded answer stands.
export function acceptRephrase(original, candidate) {
  const text = String(candidate ?? '').trim();
  if (!text) return null;
  const want = citations(original);
  const got = citations(candidate);
  if (want.size !== got.size) return null;
  for (const marker of want) if (!got.has(marker)) return null;
  return text;
}

// Rephrase `answer` with Chrome's built-in Prompt API. `api` is injectable for
// testing and defaults to the browser global. Returns the grounded rewrite, or
// null when the API is absent, the model is unavailable, the call fails, or the
// output fails the grounding guard — in every null case the guide answer stands.
export async function rephrase(answer, api = globalThis.LanguageModel || globalThis.ai?.languageModel) {
  if (!api) return null;
  try {
    const availability = await api.availability?.() ?? await api.capabilities?.().then(c => c?.available);
    if (availability && availability !== 'available' && availability !== 'readily') return null;
    const session = await api.create({ initialPrompts: [{ role: 'system', content: SYSTEM_PROMPT }] });
    const out = await session.prompt(answer);
    session.destroy?.();
    return acceptRephrase(answer, out);
  } catch {
    return null;
  }
}
