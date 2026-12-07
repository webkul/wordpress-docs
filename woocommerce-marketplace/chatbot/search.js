const stop = new Set(('a an and are as at be by can do does for from how i in into is it me my of on or our that the their them there these this to we what when where which who why will with would you your about guide guides help please tell marketplace woocommerce plugin').split(' '));
// Roles and broad actions help disambiguate a feature, but do not identify one.
const contextTerms = new Set('admin administrator vendor customer user manage management configure set setting enable use work works find explain'.split(' '));
const modifiers = new Set('only before after already just please always automatically'.split(' '));
const aliases = { administrators: 'admin', administrator: 'admin', managing: 'manage', vendors: 'vendor', sellers: 'vendor', seller: 'vendor', payouts: 'payout', withdrawals: 'withdrawal', commissions: 'commission', fees: 'fee', products: 'product', orders: 'order', payments: 'payment', settings: 'setting', paid: 'payout', installation: 'install', installing: 'install', registration: 'register' };

function normalizeWord(word) {
  if (/^(publishes|publishing|published)$/.test(word)) return 'publish';
  if (word === 'listings') return 'listing';
  return Object.hasOwn(aliases, word) ? aliases[word] : word;
}

// Cross-link / navigation sections that are keyword-dense but never answers.
const navHeading = /^(related guides?|related|quick links|see also|related articles|further reading|full reference)\b/i;

function terms(text) {
  return [...new Set((text.toLowerCase().match(/[a-z0-9]+/g) || [])
    .filter(word => !stop.has(word)).map(normalizeWord))];
}

// Generate candidates for a single missing, repeated or transposed letter using
// words that actually occur in the guides. Keep ambiguous spellings unchanged.
function spellingVariants(word) {
  const variants = new Set();
  for (let i = 0; i < word.length; i++) {
    variants.add(word.slice(0, i) + word.slice(i + 1));
    if (i + 1 < word.length) {
      variants.add(word.slice(0, i) + word[i + 1] + word[i] + word.slice(i + 2));
    }
    for (const letter of 'abcdefghijklmnopqrstuvwxyz') {
      variants.add(word.slice(0, i) + letter + word.slice(i));
      variants.add(word.slice(0, i) + letter + word.slice(i + 1));
    }
  }
  for (const letter of 'abcdefghijklmnopqrstuvwxyz') variants.add(word + letter);
  return variants;
}

// Levenshtein distance, used to repair typos the single-edit pass misses by
// matching against words that actually occur in the guides.
function editDistance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length];
}

import { cosineRank } from './semantic.js';

// `dense` is optional: {vectors, embedQuery, tau}. When supplied, a query whose
// best passage cosine falls below tau is treated as out of scope and abstains,
// catching in-vocabulary but off-topic questions that lexical scoring cannot.
// Lexical-only callers (the Node eval adapter) omit it and are unaffected.
export function makeSearch(rows, dense) {
  const frequency = new Map();
  const index = rows.map(row => {
    const heading = new Set(terms(row.heading));
    const title = new Set(terms(row.title));
    const body = new Set(terms(row.text));
    for (const word of new Set([...heading, ...title, ...body])) {
      frequency.set(word, (frequency.get(word) || 0) + 1);
    }
    return { row, heading, title, body };
  });
  const rowByUrl = new Map(rows.map(row => [row.url, row]));
  const vocab = [...frequency.keys()];
  // Orama runs locally. The bundled ranking also works while the library loads
  // and on networks which block third-party scripts.
  let orama;
  async function enableOrama() {
    const { create, insertMultiple, search } = await import('https://cdn.jsdelivr.net/npm/@orama/orama@3.1.18/+esm');
    const db = create({ schema: { title: 'string', heading: 'string', text: 'string' } });
    await insertMultiple(db, rows.map((row, id) => ({ id: String(id), title: row.title, heading: row.heading, text: row.text })));
    orama = query => search(db, { term: query, boost: { heading: 3, title: 2 }, limit: 12 });
  }
  return {
    enableOrama,
    async find(query, page = '') {
      const denseActive = !!(dense?.vectors && dense.embedQuery);
      let denseRanked;
      if (denseActive) {
        const vector = await dense.embedQuery(query);
        denseRanked = cosineRank(vector, dense.vectors);
        if ((denseRanked[0]?.score ?? 0) < dense.tau) return [];
        // Cross-encoder rerank of the dense candidate pool: scores query+passage
        // jointly, far better at picking the right section than keyword or
        // cosine alone (measured +16pts top-3 recall). Loaded lazily, so this
        // only runs once the reranker is ready; otherwise fall through to lexical.
        if (dense.rerank && dense.urls) {
          const pool = denseRanked.slice(0, 20).map(d => rowByUrl.get(dense.urls[d.id])).filter(Boolean);
          const reranked = await dense.rerank(query, pool);
          if (reranked?.length) return reranked.slice(0, 3);
        }
      }
      const words = terms(query).map(word => {
        if (word.length < 4 || word.length > 28 || frequency.has(word)) return word;
        const candidates = new Set();
        const modifierMatches = [];
        for (const variant of spellingVariants(word)) {
          const candidate = normalizeWord(variant);
          if (modifiers.has(candidate)) modifierMatches.push(candidate);
          if (frequency.has(candidate)) candidates.add(candidate);
        }
        if (modifierMatches.length === 1) return modifierMatches[0];
        if (word.length === 4) return word;
        if (candidates.size === 1) return [...candidates][0];
        // Two-edit fallback: nearest guide word within distance 2 (ties broken by
        // frequency). Repairs typos like "configer" -> "configure" that the
        // single-edit pass cannot reach. Short words stay untouched to avoid
        // mangling distinct terms or rescuing genuinely unknown features.
        if (word.length >= 6) {
          let best = word, bestDistance = 3, bestFrequency = 0;
          for (const term of vocab) {
            if (Math.abs(term.length - word.length) > 2) continue;
            const distance = editDistance(word, term);
            if (distance > 2) continue;
            const count = frequency.get(term);
            if (distance < bestDistance || (distance === bestDistance && count > bestFrequency)) {
              best = term; bestDistance = distance; bestFrequency = count;
            }
          }
          if (bestDistance <= 2) return best;
        }
        return word;
      });
      const topics = words.filter(word => !contextTerms.has(word));
      if (!words.length) return [];
      // When the semantic gate is active and passed, it is the authority on
      // scope — skip the lexical out-of-vocabulary abstention so a real feature
      // described in natural language ("purchase a product, verify OTP before
      // taking the goods") still answers despite synonyms/filler not in the
      // guides. Without the gate (Node eval adapter) keep the lexical check: an
      // unknown topic word cannot verify an unknown integration or product.
      if (!denseActive && topics.some(word => word.length >= 3 && !/^\d+$/.test(word) && !frequency.has(word))) return [];
      const matches = orama ? (await orama(words.join(' '))).hits : [];
      const boosts = new Map(matches.map((hit, i) => [hit.id, 1 + 0.4 * (1 - i / 12)]));
      const results = [];
      for (const [i, entry] of index.entries()) {
        let score = 0, count = 0, topicMatches = 0;
        for (const word of words) {
          const weight = (entry.heading.has(word) ? 2 : 0) + (entry.title.has(word) ? 1 : 0) + (entry.body.has(word) ? 1 : 0);
          if (!weight) continue;
          count++;
          const isTopic = !contextTerms.has(word);
          if (isTopic) topicMatches++;
          score += (isTopic || !topics.length ? 1 : 0.25) * weight * Math.log1p(index.length / frequency.get(word));
        }
        if (count < Math.ceil(words.length * .45) || (topics.length && !topicMatches)) continue;
        if (/\b(how|manage|configure|set up)\b/i.test(query) &&
            topics.some(word => entry.heading.has(word)) &&
            /^(go to|open|navigate to|under|enable|select)\b/i.test(entry.row.text)) score *= 1.45;
        if (entry.row.url.split('#')[0] === page) score *= 1.25;
        const coverage = topics.length ? topicMatches / topics.length : count / words.length;
        results.push({ row: entry.row, score: score * coverage * (boosts.get(String(i)) || 1) });
      }
      // Dense similarity is used only as the out-of-scope gate above. Semantic
      // reranking of results measured net-negative against the eval set, so
      // ranking stays lexical. Navigation / cross-link sections ("Related
      // Guides", "Quick Links", …) are keyword magnets but never answers, so
      // drop them from the ranked results.
      return results.filter(item => !navHeading.test(item.row.heading.replace(/\*\*/g, '')))
        .sort((a,b) => b.score - a.score).slice(0,3).map(item => item.row);
    },
  };
}

export function excerpt(text, question, limit) {
  if (text.length <= limit) return text;
  const words = terms(question);
  const lines = text.split('\n');
  const scores = lines.map(line => terms(line).filter(word => words.includes(word)).length);
  let start = lines.slice(0, scores.indexOf(Math.max(...scores))).join('\n').length;
  if (start > 0) start++;
  start = Math.min(start, text.length - limit);
  return (start ? '…' : '') + text.slice(start, start + limit).trim() + (start + limit < text.length ? '…' : '');
}
