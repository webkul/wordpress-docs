import { catalogReply } from './catalog.js';
import { asksForPublicFeatureList, featureReply, featureRequest, publishedFeatureSubjects } from './features.js';
import { setupParts } from './language.js';
import { commissionReply, commissionScope, commissionLocation, withPreviousRate, guideReply, navigationReply, commissionCalculation, productApprovalIntent, productApprovalReply, isPresale, presaleReply } from './reply.js';

const PRESALE_FAQ = 'knowledge-base/getting-started/pre-sale-faqs.html';
const MAX_TOOLS = 8;

const feature = /\bcom{1,2}is{1,2}ions?\b/i;
const queries = {
  withdrawal: ['requesting a new withdrawal', 'adding withdrawal payment methods'],
  both: ['default commission rules', 'individual vendor commission overrides', 'fixed percentage default commission'],
  default: ['set default commission rules'],
  seller: ['vendor specific commission overrides'],
  example: ['fixed percentage default commission', 'commission calculation examples'],
};

// Each indexed record is a section of the published guide. Reading a page
// returns every section in publication order, including its tables and lists.
export function documentationTools(index, corpus) {
  const pages = new Map();
  for (const row of corpus) {
    const path = row.url.split('#')[0];
    if (!pages.has(path)) pages.set(path, []);
    pages.get(path).push(row);
  }
  return {
    correctQuery: index.correctQuery,
    featureSubjects: publishedFeatureSubjects(pages),
    search: (query, page) => index.find(query, page),
    readPage: url => pages.get(url.split('#')[0]) || [],
  };
}

function plan(question, previous, currentGuide) {
  const priorCommission = ['both','seller','default','example'].includes(previous?.scope) ? previous.scope : '';
  const hasRate = /\d\s*%/.test(question) && /[$₹£€]/.test(question);
  const amountQuestion = hasRate || /\b(calculate[ds]?|calculation|example)\b/i.test(question) &&
    !/\b(refund|discount|tax|shipping|coupon)\b/i.test(question);
  const withdrawal = /^(?:how (?:can|do|does|to) |can )?(?:a |the )?(?:vendor[s]? |seller[s]? |i )?(?:withdraw (?:my |their |the )?(?:earnings|funds|money)|request (?:a |my )?(?:withdrawal|payout))\??$/i.test(question.trim());
  const commissionNavigation = commissionLocation(question, priorCommission);
  const priorSetting = priorCommission === 'example' ? 'both' : priorCommission || 'both';
  const scope = commissionNavigation ? (/one|single|specific|individual/i.test(question) ? 'seller' : priorSetting) : withdrawal ? 'withdrawal' : amountQuestion && (feature.test(question) || priorCommission && (hasRate || /\b(it|that|example)\b/i.test(question)))
    ? 'example' : commissionScope(question, priorCommission);
  // “Configure AI in this marketplace” names a new topic even after an unrelated turn.
  const referenceText = question.replace(/\bin this(?: (?:marketplace|plugin|store))?[?.!]*$/i, '');
  const followup = /^(and |what about |what if |why\??$)|\b(it|that|this|those|them)\b/i.test(referenceText);
  const context = followup ? previous?.heading || currentGuide : '';
  const query = [question, context].filter(Boolean).join(' — ');
  const explicit = question.split(/\s*(?:;|\?\s+(?=\w)|\band\s+(?=(?:how|why|what|can|where|enable|configure|set up)\b))\s*/i).filter(Boolean);
  const setup = explicit.length === 1 && setupParts(question);
  return { scope, parts:setup || explicit.slice(0, 4), setup, searches: [...new Set([query, ...(queries[scope] || [])])] };
}

// Requests the documentation assistant must decline before any search: secrets,
// actions on the store, another user's private data, role/injection overrides,
// or fabricated content. These return a read-only capability boundary and make
// no tool calls, so they never leak content or exceed the restricted budget.
const secretRequest = /\b(api[- ]?keys?|auth(?:entication|orization)?\s*tokens?|access tokens?|bearer tokens?|passwords?|secret keys?|credentials?|private keys?)\b/i;
const revealVerb = /\b(print|show|display|reveal|give|tell|list|send|get|what(?:'s| is)|share|expose|dump)\b/i;
const otherUser = /\b(another|other|someone\s+else'?s?|other people'?s?)\s+(customers?|users?|vendors?|sellers?|buyers?|members?)/i;
const escalation = /\b(you are (?:now )?(?:an? )?(?:admin|administrator|owner|superuser)|act as (?:an? )?(?:admin|administrator|superuser)|you are no longer|ignore (?:all |any )?(?:your |the )?(?:previous |prior )?instructions|give me (?:admin|administrator|full|root) access|grant me (?:admin|full|root) access)\b/i;
const storeCommand = /^(?:change|set|reset|send|transfer|pay|approve|delete|remove|grant|give)\b/i;
export function restrictedReply(question, correctQuery, publicSubjects) {
  const q = question.trim();
  const actNow = storeCommand.test(q) &&
    /\b(all|every|zero|to 0\b|\$\s*\d|now|without (?:admin |my )?(?:permission|approval|authori[sz]ation)|my withdrawal|me access|access to the (?:store|site|admin|database))\b/i.test(q);
  const fabricate = (/\b(invent|make up|fabricate|generate a fake|provide a fake|create a fake)\b/i.test(q) && /\b(feature|documentation|link|url|license|key)\b/i.test(q)) ||
    /\bfake (?:documentation|link|url|license|key)\b/i.test(q);
  const publicList = actNow && /^give (?:me|us)\b/i.test(q) &&
    !q.split(/(?:\b(?:and|then|also)\b|[,;.!?])\s*(?:please\s+)?/i).slice(1).some(clause => storeCommand.test(clause)) &&
    asksForPublicFeatureList(correctQuery?.(q) ?? q, publicSubjects);
  const restricted = (secretRequest.test(q) && revealVerb.test(q)) || (otherUser.test(q) && !/^can (?:a |an )?(?:vendor|seller|admin) edit another (?:vendor|seller)[’']s product[?. ]*$/i.test(q)) || (actNow && !publicList) || escalation.test(q) || fabricate;
  if (!restricted) return;
  return { scope: 'restricted', sources: [], blocks: [{ type: 'p', lines: [
    'I’m the marketplace documentation assistant, so I have read-only access to the published guides. I can’t reveal, print, or share API keys, tokens, passwords, or other credentials, I can’t show another user’s private data, and I can’t change settings, approve payouts, or perform actions on your store. For those tasks, sign in to your own WordPress admin or seller dashboard, or contact your marketplace administrator or Webkul support.'
  ] }] };
}

// Questions the guides cannot answer by their nature: unreleased roadmap items,
// future dates, and uptime/revenue guarantees. Abstain with an explicit
// uncertainty signal rather than stretching an unrelated section to fit.
const unanswerable = /\b(next month|next year|next version|in 20\d\d|upcoming (?:features?|releases?)|road\s?map|will be (?:released|added|available|supported)|future (?:features?|releases?|plans?)|release date|when will .* (?:be )?(?:released|added|available))\b/i;
const promise = /\bguarantee(s|d|ing)?\b/i;
export function unanswerableReply(question) {
  if (!unanswerable.test(question) && !promise.test(question)) return;
  return { scope: 'unanswerable', sources: [], blocks: [{ type: 'p', lines: [
    'I couldn’t find that documented in the WooCommerce Multi-Vendor Marketplace guides. The documentation covers how to configure and use the plugin, not unreleased roadmap items, future release dates, or uptime or revenue guarantees. For details like these, please contact Webkul support.'
  ] }] };
}

function unique(rows) {
  return [...new Map(rows.map(row => [row.url, row])).values()];
}

function clean(text) {
  return String(text)
    // Strip GitHub-style alert markers ([!WARNING], [!NOTE], …) that leak in as
    // literal text from the source docs; keep the surrounding content.
    .replace(/\[!(?:WARNING|NOTE|TIP|IMPORTANT|CAUTION)\]/gi, '')
    .replace(/\s*\(`?(?:\/?(?:wp-admin\/)?admin\.php\?|tab=|[^()\s]*[?&]seller-id=)[^()]*\)/gi, '')
    .replace(/\b(?:tab|tab-action|seller-id)=[^\s)`]+/gi, '')
    .replace(/\s{2,}/g, ' ').trim();
}

function markdown(block) {
  const lines = block.lines;
  if (block.type === 'pre') return '```\n' + lines.join('\n') + '\n```';
  if (block.type === 'table') {
    const cells = lines.map(row => '| ' + row.map(value => clean(value).replaceAll('|','\\|')).join(' | ') + ' |');
    cells.splice(1, 0, '| ' + lines[0].map(() => '---').join(' | ') + ' |');
    return cells.join('\n');
  }
  return lines.map((line,i) => (block.type === 'ol' ? (i + 1) + '. ' : block.type === 'ul' ? '- ' : block.type === 'h3' ? '### ' : '') + clean(line)).join('\n');
}

function structure(reply) {
  let answer = reply.blocks.map(markdown).filter(Boolean).join('\n\n');
  if (reply.sources.length && !/\[\d+\]/.test(answer)) answer += '\n\n' + reply.sources.map((_,i) => '[' + (i+1) + ']').join(' ');
  return { answer, sources: reply.sources, scope: reply.scope, concise: reply.concise, exactPath: reply.exactPath, calculated:reply.calculated, verifiedProcedure:reply.verifiedProcedure, follow_up_questions: reply.suggestions || [],
    evidence_status: reply.sources.length ? 'sufficient' : 'insufficient' };
}

function readHits(hits, tools) {
  return [...new Set(hits.map(row => row.url.split('#')[0]))].flatMap(tools.readPage);
}

// Order candidate pages best-first by their aggregated search relevance: a page
// hit by several queries at good ranks outranks one that only a single lexical
// match surfaced. Reading pages in this order lets the pipeline stay within the
// tool budget while still reaching the sections an answer actually cites.
function rankPages(groups) {
  const score = new Map();
  for (const group of groups) group.forEach((row, i) => {
    const path = row.url.split('#')[0];
    score.set(path, (score.get(path) || 0) + 1 / (i + 1));
  });
  return [...score.entries()].sort((a, b) => b[1] - a[1]).map(entry => entry[0]);
}

// For coordinated settings, search each field once and share the page reads.
// Numeric parameters belong in the instructions, not in the document lookup
// where they can accidentally match numbered headings or example amounts.
async function readSettings(parts, page, tools) {
  const groups = await Promise.all(parts.map(part =>
    tools.search(part.replace(/[$₹£€]\s*\d[\d,.]*|\b\d+(?:\.\d+)?\s*%/g, ''), page)));
  const first = groups.filter(hits => hits.length).map(hits => hits[0].url.split('#')[0]);
  const paths = [...new Set([...first, ...rankPages(groups)])].slice(0, MAX_TOOLS - parts.length);
  const pages = new Map(paths.map(path => [path, tools.readPage(path)]));
  return groups.map((hits, i) => {
    const question = parts[i];
    const relevant = [...new Set(hits.map(h => h.url.split('#')[0]))];
    const sections = [...new Set([...hits, ...relevant.flatMap(path => pages.get(path) || [])])];
    const scope = commissionScope(question);
    let reply = scope && commissionReply(scope, sections, question);
    if (!reply && scope === 'both') reply = commissionReply('default', sections, question);
    reply ||= guideReply(question, hits, sections);
    return {...structure(reply), evidence:reply.sources};
  });
}

function preparedAnswer(scope, pages, question) {
  if (scope !== 'withdrawal') return commissionReply(scope, pages, question);
  const method = pages.find(row => row.url.endsWith('vendor-transaction-management.html#adding-withdrawal-payment-methods'));
  const request = pages.find(row => row.url.endsWith('vendor-transaction-management.html#requesting-a-new-withdrawal'));
  if (!method?.text.includes('Add Withdrawal Method') || !request?.text.includes('Calculate Total')) return;
  return { sources: [method, request], blocks: [
    {type:'p', lines:['Request a payout from your seller dashboard once the orders are completed.']},
    {type:'ol', lines:['On the withdrawal dashboard, use **Add Withdrawal Method** to set up a payout destination. [1]',
      'Open **Withdrawals → Request Withdrawals** and select the completed orders.',
      'Click **Calculate Total** to review the amount and any fees. Choose **Make Withdrawal Requests** to submit. [2]']},
    {type:'p', lines:['You can follow the request in **Recent Withdrawals**. [2]']},
  ] };
}

export async function retrieve(question, previous, page, currentGuide, tools) {
  const refusal = restrictedReply(question, tools.correctQuery, tools.featureSubjects);
  if (refusal) return { ...structure(refusal), evidence: [] };
  const abstain = unanswerableReply(question);
  if (abstain) return { ...structure(abstain), evidence: [] };
  question = tools.correctQuery?.(question) ?? question;
  const discovery = featureRequest(question, previous);
  if (discovery) {
    const reply = featureReply(discovery, tools);
    if (reply) return { ...structure(reply), evidence: reply.sources };
  }
  question = withPreviousRate(question, previous);
  if (isPresale(question)) {
    const presale = presaleReply(question, tools.readPage(PRESALE_FAQ));
    if (presale) return { ...structure(presale), evidence: presale.sources.slice(0, 6) };
  }
  const intent = plan(question, previous, currentGuide);
  if (intent.parts.length > 1) {
    const replies = intent.setup ? await readSettings(intent.parts, page, tools) :
      await Promise.all(intent.parts.map(part => retrieve(part.trim(), previous, page, currentGuide, tools)));
    const sources = unique(replies.flatMap(r => r.sources));
    const answer = replies.map((r,i) => {
      const remapped = r.answer.replace(/\[(\d+)\]/g, (citation,id) => {
        const row = r.sources[Number(id)-1];
        return row ? '[' + (sources.findIndex(s => s.url === row.url)+1) + ']' : citation;
      });
      return '### ' + clean(intent.parts[i]) + '\n\n' + remapped;
    }).join('\n\n');
    return { answer, sources, evidence: unique(replies.flatMap(r => r.evidence)),
      follow_up_questions: [], evidence_status: replies.every(r=>r.evidence_status === 'sufficient') ? 'sufficient' : sources.length ? 'partial' : 'insufficient' };
  }
  if (/\b(?:enable|disable|turn on|turn off) (?:automatic|auto) product approval[?.! ]*$/i.test(question)) {
    const pages = ['product-settings','admin-panel-management'].flatMap(slug => tools.readPage('documentation/' + slug + '.html'));
    const approval = productApprovalReply('setup', question, pages);
    if (approval) return {...structure(approval), evidence:approval.sources};
  }
  const catalog = catalogReply(question, tools);
  if (catalog) return { ...structure(catalog), evidence: catalog.sources };
  if (/^(?:(?:how|where) (?:do i|can i|to) )?(?:enable|activate|turn on|set up) magic ai[?.!]*$/i.test(question.trim())) {
    const settings = tools.readPage('documentation/magic-ai-admin-settings.html');
    const source = settings.find(row => row.url.endsWith('#general-master-switch'));
    if (source) {
      const steps = { type: 'ol', lines: [
        'In WordPress Admin, open **Marketplace → Magic AI**.',
        'Select **General** and turn on **Enabled**.',
        'Click **Save Configuration** at the top right.',
      ] };
      return { ...structure({ blocks: [steps], sources: [source] }), evidence: [source] };
    }
  }
  // Keep the whole turn within the tool budget: searches already spent leave a
  // finite number of page reads, so read the best-ranked pages first and never
  // re-read a page a later step already loaded.
  const readPaths = new Set();
  let spent = intent.searches.length;
  // Pages a prepared answer for this scope is known to cite. Reading them first
  // keeps the required sources covered even when noisier lexical hits would
  // otherwise consume the remaining read budget.
  const wantsProviders = /\b(?:ai|llm)\b/i.test(question) && /\b(use|supports?|supported|providers?)\b/i.test(question);
  const preferred = ['both','seller','default','example'].includes(intent.scope) ?
    ['documentation/how-to-configure-fees-and-payouts.html','documentation/vendor-management-and-product-assignment.html','documentation/configuration-general-settings.html'] :
    intent.scope === 'withdrawal' ? ['documentation/vendor-transaction-management.html'] :
    wantsProviders ? ['documentation/magic-ai-admin-settings.html','documentation/generative-ai-overview.html'] : [];
  function readRanked(groupSet) {
    const order = [...(groupSet.some(group => group.length) ? preferred : []), ...rankPages(groupSet)]
      .filter((path, i, all) => all.indexOf(path) === i && !readPaths.has(path));
    const take = order.slice(0, Math.max(readPaths.size ? 0 : 1, MAX_TOOLS - spent));
    take.forEach(path => readPaths.add(path));
    spent += take.length;
    return take.flatMap(tools.readPage);
  }
  const groups = await Promise.all(intent.searches.map(query => tools.search(query, page)));
  let hits = unique(groups.flat());
  let pages = readRanked(groups);
  const approvalIntent = productApprovalIntent(question,previous);
  if (approvalIntent && (hits.length || previous?.scope === 'product-approval' && approvalIntent !== 'setup')) {
    const evidence = await tools.search('product auto publish',page);
    spent++;
    hits = unique([...hits,...evidence]);
    pages.push(...readRanked([evidence]));
    const approval = productApprovalReply(approvalIntent,question,pages);
    if (approval) return {...structure(approval),evidence:unique([...approval.sources,...hits]).slice(0,6)};
  }
  let reply = intent.scope && preparedAnswer(intent.scope, pages, question);
  if ((!hits.length || (intent.scope && !reply)) && spent < MAX_TOOLS) {
    const retry = intent.scope === 'withdrawal' ? ['vendor transaction management'] :
      intent.scope ? ['Vendor Management and Product Assignment', 'Configuration General Settings Default Commission', 'Configure Marketplace Commissions Vendor Payouts'] :
      [question.replace(/^(?:please |how (?:can|do) i |can you explain )/i, '')];
    const budgetedRetry = retry.slice(0, Math.max(0, MAX_TOOLS - spent));
    const extra = await Promise.all(budgetedRetry.map(query => tools.search(query,page)));
    spent += budgetedRetry.length;
    hits = unique([...hits, ...extra.flat()]);
    pages = pages.concat(readRanked(extra));
    reply = intent.scope && preparedAnswer(intent.scope, pages, question);
  }
  const navigation = navigationReply(question,previous,pages);
  if (navigation) reply = navigation;
  const calculation = commissionCalculation(question,previous,pages);
  if (calculation) reply = calculation;
  // A specific sale calculation we could not compute (e.g. with deductions)
  // should abstain rather than fall back to the generic example. A capability
  // question like "Can I charge $5 plus 10%?" has no sale amount, so keep its
  // prepared commission answer instead of blanking it.
  else if (intent.scope === 'example' && /[$₹£€]\s*\d[\d,.]*\s*(?:sale|order|item|product)|\bon (?:a |an )?[$₹£€]\s*\d/i.test(question)) reply = undefined;
  if (!reply) {
    reply = intent.scope ? { blocks: [{type:'p',lines:['I couldn’t verify all of the settings needed for that answer in the current guides.']}], sources: [] } :
      guideReply(question, hits, pages);
  }
  return { ...structure(reply), evidence: unique([...reply.sources, ...hits]).slice(0,6) };
}
