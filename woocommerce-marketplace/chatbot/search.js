import MiniSearch from 'minisearch';
import Fuse from 'fuse.js/basic';
import { questionRoots } from './language.js';
import { cosineRank } from './semantic.js';

const stop = new Set(('a an and are as at be by can do does for from how i in into is it me my of on or our that the their them there these this to we what when where which who why will with would you your everyone else each own using about guide guides help please tell marketplace woocommerce plugin').split(' '));
// Roles and broad actions help disambiguate a feature, but do not identify one.
const contextTerms = new Set('admin administrator vendor customer user manage management configure set setting enable use work works find explain'.split(' '));
const modifiers = new Set('only before after already just please always automatically'.split(' '));
const aliases = { merchants: 'vendor', merchant: 'vendor', admins: 'admin', administrators: 'admin', administrator: 'admin', managing: 'manage', vendors: 'vendor', sellers: 'vendor', seller: 'vendor', payouts: 'payout', withdrawals: 'withdrawal', commissions: 'commission', fees: 'fee', products: 'product', orders: 'order', payments: 'payment', settings: 'setting', paid: 'payout', installation: 'install', installing: 'install', registration: 'register', manually: 'manual', paying: 'payout', pay: 'payout',
  ledger: 'record', recorded: 'record', recording: 'record', adding: 'add', accounts: 'account',
  members: 'member', inviting: 'invite', charges: 'fee', methods: 'method', consumes: 'consume', consuming: 'consume', quotas: 'quota',
  connecting: 'connect', configuring: 'configure', endpoint: 'server', multi: 'multiple', buyers: 'customer', customers: 'customer', buy: 'purchase' };

function normalizeWord(word) {
  if (/^(publishes|publishing|published)$/.test(word)) return 'publish';
  if (word === 'listings') return 'listing';
  return Object.hasOwn(aliases, word) ? aliases[word] : word;
}

function fieldWeight(entry, word) {
  return 2 * entry.heading.has(word) + entry.title.has(word) + entry.body.has(word) + 0.6 * entry.parent.has(word);
}

// Cross-link / navigation sections that are keyword-dense but never answers.
const navHeading = /^(related guides?|related|quick links|see also|related articles|further reading|full reference)\b/i;

function tokenize(text) {
  return (text.toLowerCase().match(/[a-z0-9]+/g) || [])
    .filter(word => !stop.has(word)).map(normalizeWord);
}

export function terms(text) {
  return [...new Set(tokenize(text))];
}

// Fuse can also match substrings. Verify whole-word edits before changing a question.
function editDistance(a, b) {
  let previous = Array.from({length:b.length + 1}, (_, i) => i);
  let twoBack;
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(previous[j] + 1, current[j-1] + 1, previous[j-1] + Number(a[i-1] !== b[j-1]));
      if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) {
        current[j] = Math.min(current[j], twoBack[j-2] + 1);
      }
    }
    twoBack = previous;
    previous = current;
  }
  return previous[b.length];
}

// `dense` is optional: {vectors, embedQuery, tau}. When supplied, a query whose
// best passage cosine falls below tau is treated as out of scope and abstains,
// catching in-vocabulary but off-topic questions that lexical scoring cannot.
// Lexical-only callers (the Node eval adapter) omit it and are unaffected.
export function makeSearch(rows, dense) {
  const frequency = new Map();
  const index = rows.map(row => {
    const heading = new Set(terms(row.heading));
    const title = new Set(terms(row.title));
    const parent = new Set(terms((row.parents || []).join(' ')));
    const body = new Set(terms(row.text));
    for (const word of new Set([...heading, ...title, ...parent, ...body])) {
      frequency.set(word, (frequency.get(word) || 0) + 1);
    }
    return { row, heading, title, parent, body };
  });
  const rowByUrl = new Map(rows.map(row => [row.url, row]));
  // Preserve the original spelling for routing (e.g. “installation” vs “install”).
  // Learn candidate spellings and neighboring words from the published guides.
  const spellings = new Map();
  const pairs = new Map();
  for (const row of rows) {
    const tokens = (row.heading + ' ' + row.text).toLowerCase().match(/[a-z]+/g) || [];
    for (const [i, token] of tokens.entries()) {
      spellings.set(token, (spellings.get(token) || 0) + 1);
      if (i) {
        const pair = tokens[i - 1] + ' ' + token;
        pairs.set(pair, (pairs.get(pair) || 0) + 1);
      }
    }
  }
  const vocabulary = new Fuse([...new Set([...spellings.keys(), ...modifiers])], {
    threshold: 0.55, distance: 6,
  });
  const choices = new Map();
  function candidates(word) {
    if (choices.has(word)) return choices.get(word);
    const maxEdits = word.length >= 6 ? 2 : 1;
    const near = [];
    for (const {item} of vocabulary.search(word)) {
      if (Math.abs(word.length - item.length) > maxEdits) continue;
      const distance = editDistance(word, item);
      if (distance <= maxEdits) near.push({item, distance});
    }
    const closest = Math.min(...near.map(hit => hit.distance));
    const result = near.filter(hit => hit.distance === closest).map(hit => hit.item);
    choices.set(word, result);
    return result;
  }
  function correctQuery(query) {
    if (/[^\x00-\x7f]/.test(query.replace(/[’‘“”→—–]/g, ''))) return query;
    const tokens = query.toLowerCase().match(/[a-z]+/g) || [];
    let i = 0, roots;
    return query.replace(/[a-z]+/gi, original => {
      const word = tokens[i++];
      if (word.length < 2 || word.length > 25 || spellings.has(word) ||
          stop.has(word) || contextTerms.has(word) || modifiers.has(word)) return original;
      if (/^[A-Z][a-z]/.test(original) && i > 1) return original;
      roots ??= questionRoots(query);
      if (spellings.has(roots.get(word))) return original;
      // Keep regular inflections such as “rounding”, but repair missing doubled
      // consonants when the guide vocabulary supplies the spelling (“shipping”).
      if (word.endsWith('ing')) {
        const stem = word.slice(0, -3);
        if (spellings.has(stem) && !spellings.has(stem + stem.at(-1) + 'ing')) return original;
      }
      let best = original, high = 0;
      for (const candidate of candidates(word)) {
        const neighbors = (pairs.get(tokens[i - 2] + ' ' + candidate) || 0) +
          (pairs.get(candidate + ' ' + tokens[i]) || 0);
        if (word.length < 4 && !neighbors) continue;
        let prefix = 0;
        while (prefix < word.length && word[prefix] === candidate[prefix]) prefix++;
        const suffixMatch = word.slice(-2) === candidate.slice(-2);
        if (!neighbors && candidate.length < word.length && prefix < 2) continue;
        if (!neighbors && prefix < 2 && (!suffixMatch || word[0] !== candidate[0])) continue;
        if (!neighbors && Math.abs(word.length - candidate.length) >= 2 && prefix < 4) continue;
        const score = Math.log1p(spellings.get(candidate) || 1) + prefix + 3 * Math.log1p(neighbors);
        if (score > high) { best = candidate; high = score; }
      }
      tokens[i - 1] = best.toLowerCase();
      return best;
    });
  }
  const fullText = new MiniSearch({
    fields: ['title','heading','parent','text'],
    tokenize,
    searchOptions: {boost:{heading:3, title:2, parent:1.5}},
  });
  fullText.addAll(rows.map((row, id) => ({
    id, title:row.title, heading:row.heading, parent:(row.parents || []).join(' '), text:row.text,
  })));
  return {
    correctQuery,
    async find(query, page = '') {
      query = correctQuery(query);
      let denseActive = !!(dense?.vectors && dense.embedQuery);
      let belowThreshold = false;
      let semanticRows = [];
      if (denseActive) {
        try {
          const vector = await dense.embedQuery(query);
          const denseRanked = cosineRank(vector, dense.vectors);
          belowThreshold = (denseRanked[0]?.score ?? 0) < dense.tau;
          if (!belowThreshold && dense.rerank && dense.urls) {
            const pool = denseRanked.slice(0, 20).map(({id}) => rows[id]?.url === dense.urls[id] ? rows[id] : rowByUrl.get(dense.urls[id])).filter(Boolean);
            const reranked = await dense.rerank(query, pool);
            semanticRows = (reranked || []).filter(row => !navHeading.test(row.heading));
          }
        } catch {
          // Models can load successfully and subsequently fail during inference.
          denseActive = false;
        }
      }
      const roots = questionRoots(query);
      const alternatives = new Map();
      for (const [from, to] of roots) {
        const word = normalizeWord(from), root = normalizeWord(to);
        if (word !== root && frequency.has(root)) alternatives.set(word, root);
      }
      const words = [...new Set(terms(query).map(w => frequency.has(w) ? w : alternatives.get(w) || w))];
      const topics = words.filter(word => !contextTerms.has(word));
      if (!words.length || words.every(word => /^(?:it|working|not|setting|enable|much|issue|vendor|need|problem)$/.test(word))) return [];
      // When the semantic gate is active and passed, it is the authority on
      // scope — skip the lexical out-of-vocabulary abstention so a real feature
      // described in natural language ("purchase a product, verify OTP before
      // taking the goods") still answers despite synonyms/filler not in the
      // guides. Without the gate (Node eval adapter) keep the lexical check: an
      // unknown topic word cannot verify an unknown integration or product.
      if (!denseActive && topics.some(word => word.length >= 3 && !/^\d+$/.test(word) && !frequency.has(word))) return [];
      const searchWords = [...new Set([...words, ...alternatives.values()])];
      const matches = fullText.search(searchWords.join(' '));
      const actor = query.match(/\b(?:can|may|does|do) (?:an? |the )?(vendors?|sellers?|admins?|administrators?)\b/i)?.[1];
      const role = actor && (/vendor|seller/i.test(actor) ? 'vendor' : 'admin');
      const wantsSettings = /\b(?:enable|disable|set|configure|configuration|where)\b/i.test(query);
      const asksAboutSharing = /\b(?:everyone|shared|another|other vendors|other sellers)\b/i.test(query);
      const wantsConnection = /\b(?:connect|connection|configure|setup)\b/i.test(query);
      const namedFeature = topics.filter(word => !['disable', 'configuration', 'key'].includes(word));
      const settingWords = words.filter(word => !['admin', 'how', 'enable', 'disable', 'configure', 'set', 'setting', 'where'].includes(word));
      const creationTarget = role && /^how/i.test(query) && words.some(word => word === 'add' || word === 'create')
        ? topics.filter(word => !['add','create','new','account'].includes(word)) : [];
      const results = [];
      for (const [rank, hit] of matches.entries()) {
        const entry = index[hit.id];
        let score = 0, count = 0, topicMatches = 0;
        for (const word of words) {
          const weight = Math.max(fieldWeight(entry, word), 0.8 * fieldWeight(entry, alternatives.get(word)));
          if (!weight) continue;
          count++;
          const isTopic = !contextTerms.has(word);
          if (isTopic) topicMatches++;
          score += (isTopic || !topics.length ? 1 : 0.25) * weight * Math.log1p(index.length / frequency.get(word));
        }
        if (/^what (?:is|are)\b/i.test(query) && topics.length >= 2 && topics.length <= 3 && topicMatches < topics.length) continue;
        if (belowThreshold) {
          // A conservative exception for configuration queries with a named,
          // documented feature. Keep the semantic gate for unsupported actions.
          const namedSetting = wantsSettings && namedFeature.length > 0 && namedFeature.every(word =>
            entry.title.has(word) || entry.heading.has(word));
          if (!namedSetting) continue;
        }
        if (count < Math.ceil(words.length * .45) || (topics.length && !topicMatches)) continue;
        if (/\b(how|manage|configure|set up)\b/i.test(query) &&
            topics.some(word => entry.heading.has(word)) &&
            /^(go to|open|navigate to|under|enable|select)\b/i.test(entry.row.text)) score *= 1.45;
        if (entry.row.url.split('#')[0] === page) score *= 1.25;
        if (words.includes('admin') && !words.includes('vendor') && /\b(manage|configure|set)\b/i.test(query) &&
            /\b(default|global)\b/i.test(entry.row.heading) && topics.some(word => entry.heading.has(word)) &&
            /Marketplace\s*(?:→|>)/.test(entry.row.text)) score *= 1.6;
        const coverage = topics.length ? topicMatches / topics.length : count / words.length;
        // Prefer evidence that actually contains the requested control, menu destination,
        // or provider connection field. Page titles alone are poor evidence for setup.
        if (wantsSettings && entry.row.text.includes('→')) {
          const destinations = entry.row.text.matchAll(/→\s*([^→.,:;()\n]{2,48})/g);
          for (const [, destination] of destinations) {
            const label = terms(destination);
            if (label.length >= 2 && label.every(word => topics.includes(word))) {
              score *= 2;
              break;
            }
          }
        }
        if (wantsSettings && /admin settings|configuration/i.test(entry.row.heading) &&
            topics.some(word => entry.heading.has(word))) score *= 1.45;
        if (asksAboutSharing && /independent|shared|other (?:vendors|sellers)/i.test(entry.row.text) &&
            topics.some(word => entry.body.has(word) && !entry.title.has(word))) score *= 2.5;
        if (wantsSettings && entry.row.blocks?.some(block => block.type === 'table' &&
            block.lines.slice(1).some(cells => {
              const label = terms(cells[0]);
              return settingWords.length >= 2 && settingWords.every(word => label.includes(word));
            }))) score *= 1.8;
        if (wantsConnection && entry.row.blocks?.some(block => block.type === 'table' &&
            /credentials|endpoint/i.test(block.lines[0].join(' ')) && block.lines.slice(1).some(cells => terms(cells[0]).some(word => topics.includes(word)) &&
              /endpoint|api key|credentials/i.test(cells.slice(1).join(' '))))) score *= 2;
        if (creationTarget.length && (entry.title.has(role) || entry.body.has(role))) {
          // Prefer the operator's actual button label or menu action, e.g.
          // “Add Product”, over generic pages about configuring the product form.
          const controls = entry.row.text.matchAll(/\b(?:click(?:ing)?|choose|select)\s+(?:the\s+)?[+]?\b(?:add|create|invite) (?:a |an |new |vendor )*([a-z]+)\b/gi);
          for (const [, object] of controls) {
            if (creationTarget.includes(normalizeWord(object.toLowerCase()))) {
              if (!/wordpress admin/i.test(entry.row.text) || role === 'admin') {
                score *= 4;
                if (creationTarget.some(word => entry.heading.has(word)) &&
                    /\b(add(?:ing)?|creat(?:e|ing)|invit(?:e|ing))\b/i.test(entry.row.heading)) score *= 2;
              }
              break;
            }
          }
        }
        if (role && topics.length <= 2 && /\bcan\b/i.test(query)) {
          const subject = role === 'admin' ? /\b(?:admins?|administrators?|store owners?)\s+(?:can|may|have|are able to)\b/i :
            /\b(?:vendors?|sellers?)\s+(?:can|may|have|are able to)\b/i;
          const capability = entry.row.text.split(/[.\n]/).some(sentence => {
            const match = subject.exec(sentence);
            if (!match) return false;
            const predicate = terms(sentence.slice(match.index + match[0].length));
            return topics.length >= 2 && topics.every(word => predicate.includes(word));
          });
          if (capability) score *= 8;
        }
        if (actor && /^how/i.test(query) && entry.title.has(role)) score *= 1.2;
        if (role === 'vendor' && /^how/i.test(query) && /(?:seller|vendor) (?:dashboard|panel)/i.test(entry.row.text) &&
            !/wordpress admin/i.test(entry.row.text)) score *= 2.4;
        results.push({ row: entry.row, score: score * coverage * (1 + 0.5 / (1 + rank / 3)) });
      }
      // Keep the best directly matched text available even after model warm-up.
      // Semantic candidates fill in synonyms and break close lexical ties.
      const ranked = results.filter(item => !navHeading.test(item.row.heading.replace(/\*\*/g, '')));
      for (const item of ranked) {
        const position = semanticRows.indexOf(item.row);
        if (position >= 0) item.score *= 1 + .15 / (position + 1);
      }
      ranked.sort((a, b) => b.score - a.score);
      const lexicalRows = ranked.map(item => item.row);
      return [...new Set([...lexicalRows.slice(0, 3), ...semanticRows, ...lexicalRows])].slice(0, 3);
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
