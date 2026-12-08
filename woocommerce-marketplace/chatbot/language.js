import nlp from 'compromise/two';

// Add inflections as search alternatives. Keep the original question, role,
// negation, model names and numeric values available to the answer planner.
export function questionRoots(question) {
  const roots = new Map();
  for (const term of nlp(question).compute('root').termList()) {
    if (term.root && term.root !== term.normal && (term.tags.has('Verb') || term.tags.has('Noun'))) {
      roots.set(term.normal, term.root);
    }
  }
  return roots;
}

// Carry a shared setup verb into coordinated settings. Require distinct
// marketplace features so names such as “Select and Sell” stay together.
export function setupParts(question) {
  const match = question.match(/^(.*?\b(?:configure|enable|disable|set up|set))\s+(.+)$/i);
  if (!match) return;
  const fields = match[2].replace(/[?.!]+$/, '').split(/,\s+(?:and\s+)?|\s+and\s+/i);
  if (fields.length < 2 || fields.length > 4) return;
  const topics = fields.map(field => field.toLowerCase().match(/\b(commission|withdrawal|payout|shipping|registration|product approval|ai|pickup|tax)(?:s|es)?\b/)?.[1]);
  if (topics.every(Boolean) && new Set(topics).size === fields.length) {
    return fields.map(field => match[1] + ' ' + field.trim() + '?');
  }
}
