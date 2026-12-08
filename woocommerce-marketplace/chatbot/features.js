import nlp from 'compromise/two';
import { terms } from './search.js';

const featurePage = 'documentation/features.html';
const presalePage = 'knowledge-base/getting-started/pre-sale-faqs.html';
const collections = /\b(?:features?|functionalit(?:y|ies)|functions?|capabilit(?:y|ies)|abilit(?:y|ies)|benefits?|tools?)\b/i;
const marketplace = /\b(?:marketplace|plug-?ins?|woocommerce|platform|packages?)\b/i;
const rolePatterns = {
  Admin: /\b(?:admins?|administrators?|(?:marketplace|store|site) owners?)\b/i,
  Vendor: /\b(?:vendors?|sellers?|merchants?)\b/i,
  Customer: /\b(?:customers?|buyers?|shoppers?)\b/i,
};
const roleLabels = {Admin:'Administrators', Vendor:'Vendors', Customer:'Customers'};

// Words describing the request or its format. The remaining words name the
// requested subject. An unfamiliar subject must never silently become “all”.
const catalogueLanguage = new Set((
  'add additional addon addons extension extensions plugin plugins package packages marketplace platform multivendor ' +
  'feature features function functions functionality functionalities capability capabilities ability abilities benefit benefits tool tools ' +
  'available availability included include includes including provide provides provided offer offers offered come comes support supported ' +
  'get getting receive gives give show share want need needed know explain tells walk through overview outline rundown quick brief tour catalog catalogue ' +
  'list lists listing checklist itemize summarize summarise summary grouped group grouping categories category by related relevant ' +
  'documentation documented docs link links linked its their individual detail details detailed describe description descriptions short simple english plain language ' +
  'everything thing things every all main most key major top essential complete full out box built builtin builtins built-in ' +
  'default standard core advanced enterprise basic only alone without exclude excluding omit separate separately extra paid required require requires ' +
  'buy buying purchase purchasing purchased after before if should will would use using used start starting build launch run makes ' +
  'have has doing does do can manage management business businesses own other different difference differences comparison compare between versus vs suitable ' +
  'admin vendor customer dashboard dashboards panel panels owners owner multiple many hundreds thousands sellers s and also ones those please'
).split(' '));

// Subjects are matched against headings in the current guide. Synonyms expand
// concepts such as payouts, which the guide labels “Vendor Transactions”.
const subjects = {
  register: /\b(registration|onboarding|kyc|vendor approval)\b/i,
  product: /\b(products?|catalog|bulk upload|inventory|barcode|select & sell|pricing management|attributes)\b/i,
  order: /\b(orders?|invoices?|refunds?|schedule pickup|store pickup)\b/i,
  commission: /\bcommission\b/i,
  payout: /\b(payouts?|withdrawals?|transactions?)\b/i,
  withdrawal: /\b(payouts?|withdrawals?|transactions?)\b/i,
};
const stripNumber = heading => heading.replace(/^\s*\d+[.)]\s+/, '');
const block = (type, ...lines) => ({ type, lines });
const highlights = [/registration/i, /vendor profile pages/i, /product management/i, /order management/i,
  /shipping management/i, /commission system/i, /transactions/i, /\bAI\b/i];

// Keep named products, actions and negation. Compromise removes conversational
// modifiers and auxiliary verbs before looking for a specific catalogue subject.
function subjectWords(text) {
  const words = nlp(text).compute('root').termList().filter(({normal, tags}) =>
    tags.has('Negative') || normal === 'never' ||
    !['Adverb','Modal','Copula','Pronoun','Determiner'].some(tag => tags.has(tag)));
  return terms(words.map(word => catalogueLanguage.has(word.root) ? word.root : word.normal).join(' '))
    .filter(word => !catalogueLanguage.has(word));
}

export function featureRequest(question, previous) {
  const q = question.toLowerCase().replace(/[’‘]/g, "'").replace(/\bmulti[- ]?vendor\b/g, 'marketplace');
  const explicit = collections.test(q);
  const contextual = previous?.scope === 'features' && /^(?:and |what about |(?:show |list )?only |just |with (?:links|descriptions))/i.test(q);
  const short = /^(?:what(?:'s| is) (?:included|supported)|what (?:will|do) i get)\s*[?.!]*$/.test(q);
  const vendorManagement = /\bmanag\w*\s+(?:(?:hundreds|thousands)\s+of|multiple|many|all)\s+(?:vendors|sellers)\b|\bmarketplace management tools\b/.test(q);
  const actorText = q.replace(/\b(?:vendor|seller)[- ](?=registration|onboarding)/g, '');
  const roles = vendorManagement ? ['Admin'] : Object.keys(rolePatterns).filter(role => rolePatterns[role].test(actorText));
  const broad = (marketplace.test(q) || roles.length) &&
    /\b(provides?|offers?|includes?|included|available|comes? with|can|manage|does|get|getting|different|suitable|after purchasing|should i (?:buy|purchase))\b/.test(q);
  if (!explicit && !broad && !contextual && !(short && (!previous || previous.scope === 'features'))) return;
  if (/\b(?:troubleshoot|fix|broken|not working|how (?:do|can|to) .{0,18}(?:enable|disable|configure|install))\b/.test(q)) return;
  const price = q.match(/[$£€₹]\s*\d[\d,.]*/)?.[0];
  const nameWords = q.replace(/[$£€₹]\s*\d[\d,.]*/g, '').replace(/\bpaid\s+(?:add[- ]?ons?|extensions?)/g, 'addons')
    .replace(/\badd[- ]ons?\b/g, 'addons').replace(/\b(?:store|site) owners?\b/g,'owner');
  const focus = subjectWords(nameWords);
  if (!explicit && focus.length) return;
  const extension = /\b(?:add[- ]?ons?|extensions?|additional plugins?)\b/.test(q);
  const excludeExtensions = /\b(?:without|excluding|exclude|omit)\b[^?.!]*\b(?:add[- ]?ons?|extensions?)\b/.test(q);
  return {
    roles, focus, price,
    severalTopics: /,|\b(?:and|or)\b/.test(q),
    dashboard: roles.includes('Vendor') && /\b(?:dashboard|panel)\b/.test(q),
    advanced: /\badvanced\b/.test(q),
    complete: /\b(?:all|every|complete|full|everything|list|checklist)\b/.test(q),
    descriptions: /\b(?:descriptions?|describ\w*|detailed|explain|simple english|plain language)\b/.test(q),
    links: /\b(?:links?|linked)\b/.test(q),
    checklist: /\bchecklist\b/.test(q),
    extensions: extension && !excludeExtensions,
    extensionsOnly: extension && /\b(?:which|what)\s+features?\s+(?:require|need)\b/.test(q) && !/\bbuilt[- ]in\b/.test(q),
    builtIn: extension || /\b(?:out of the box|built[- ]?in|by default|default|standard|core)\b/.test(q),
    purchase: !extension && /\b(?:purchas\w*|buy|buying|package)\b/.test(q),
    compare: /\b(?:different from|compare[sd]? (?:with|to)|compared (?:with|to))\b.*\bplugins?\b/.test(q),
    compareRoles: roles.length > 1 && /\b(?:compare|comparison|differences?|versus|vs)\b/.test(q),
    fit: /\bsuitable\b|\b(?:build|start)\b.*\bmarketplace\b/.test(q),
    scale: vendorManagement && /\b(?:hundreds|thousands)\b/.test(q),
  };
}

// “Give me all …” can request a published list or private store data. Allow
// the informational form only when its entire subject is a catalogue topic.
export function publishedFeatureSubjects(pages) {
  const headings = (pages.get(featurePage) || []).flatMap(row => terms(stripNumber(row.heading)));
  return new Set([...Object.keys(subjects), ...headings]);
}

export function asksForPublicFeatureList(question, publicSubjects) {
  const request = featureRequest(question);
  return Boolean(request && request.focus.every(word => publicSubjects?.has(word)));
}

const firstSentence = s => (s.match(/^.*?[.!?](?:\s|$)/)?.[0] || s).trim();
const joinList = new Intl.ListFormat('en', {type:'conjunction'});
const actorLead = /^(?:the )?((?:vendors?|sellers?|admins?|administrators?|customers?|buyers?)(?: and (?:vendors?|sellers?|admins?|customers?))?)\s+(?:can|may|have|get|receive|decide|control|are)\b/i;

function inlineItem(value) {
  const text = value.replaceAll('**','').replace(/[.!]$/,'');
  const first = text.split(/[\s-]/)[0];
  if (!/^[A-Z][a-z]+$/.test(first) || nlp(first).has('#ProperNoun')) return text;
  return text[0].toLowerCase() + text.slice(1);
}

function description(row, role) {
  const blocks = row.blocks || [];
  // A vendor mentioned in an admin instruction is its object, not its actor.
  const actorIndex = blocks.findIndex(b => {
    const actor = b.type === 'p' && b.lines[0].replaceAll('**','').match(actorLead)?.[1];
    return actor && (!role || rolePatterns[role].test(actor));
  });
  if (role && actorIndex < 0) return;
  const at = actorIndex >= 0 ? actorIndex : blocks.findIndex(b => b.type === 'p');
  if (at < 0) return firstSentence(row.text.split('\n')[0]);
  const lead = blocks[at].lines[0].replaceAll('**','');
  if (!lead.endsWith(':') || /[.!?]\s/.test(lead)) return firstSentence(lead);
  const label = lead.slice(0,-1);
  const list = blocks[at+1];
  if (list?.type !== 'ul' || !list.lines.length) return label + '.';
  const examples = list.lines.slice(0,3).map(inlineItem);
  // One short example is clearer than joining several full instructions.
  if (examples.join(' ').length > 130) examples.splice(1);
  if (/^(?:who|what|which)\b/i.test(examples[0]) && list.lines.length > 1) {
    return label + ' ' + examples[0] + ' (' + joinList.format(list.lines.slice(1).map(inlineItem)) + ').';
  }
  const items = joinList.format(examples);
  if (/\b(?:can|also|to|by|for|on|over|when|with|containing|improving|includes?|supports?|tracks?|displays?|configure|customize|manage|monitor|add|prevents?)$/i.test(label)) {
    return label + ' ' + items + '.';
  }
  if (/\b(?:types|providers)\b$/i.test(label)) return label + ', including ' + items + '.';
  return label + '. ' + list.lines[0].replaceAll('**','').replace(/[.!]$/,'') + '.';
}

function matchesSubject(row, word) {
  return (Object.hasOwn(subjects, word) && subjects[word].test(row.heading)) ||
    terms(stripNumber(row.heading)).includes(word);
}

// Read whole guide sections so lists can span the catalogue. A top-three
// passage search is appropriate for individual how-tos but truncates lists.
export function featureReply(request, tools) {
  const page = tools.readPage(featurePage);
  const entries = page.filter(row=>row.parents?.length || /^\d+[.)]\s/.test(row.heading));
  if (!entries.length) {
    if (request.focus.length) return;
    return {scope:'features', sources:[], blocks:[block('p','I couldn’t find a published marketplace feature list in the current guides.')]};
  }
  const intro = page.find(row => row.heading === row.title) || entries[0];
  const sources = [], blocks = [];
  function cite(row) {
    let n = sources.indexOf(row);
    if (n < 0) n = sources.push(row)-1;
    return '['+(n+1)+']';
  }
  function addSection(row, title, lines, type = 'ul') {
    if (!row || !lines.length) return;
    blocks.push(block('h3', title+' '+cite(row)), block(type, ...lines));
  }
  const {roles,focus,advanced,complete,descriptions,links,checklist} = request;
  if (focus.length) {
    // Qualifiers must all be documented. An unfamiliar product name or action
    // belongs to the normal specific-question pipeline.
    if (!focus.every(w=>entries.some(row=>matchesSubject(row,w)))) return;
  }
  if (roles.length && !focus.length) {
    const introduction = tools.readPage('documentation/index.html');
    const comparison = [];
    if (request.compareRoles) {
      for (const row of entries) {
        const cells = roles.map(role => description(row, role));
        if (cells.every(Boolean)) comparison.push([stripNumber(row.heading), ...cells]);
      }
      if (comparison.length) addSection(intro, 'Capabilities by role', [['Feature', ...roles.map(role => roleLabels[role])], ...comparison], 'table');
    }
    for (const role of roles) {
      if (role === 'Vendor' && request.dashboard) {
        const panel = tools.readPage('documentation/seller-panel-overview.html').find(r=>r.blocks?.some(b=>b.type==='table' && b.lines[0][0]==='Menu'));
        const table = panel?.blocks.find(b=>b.type==='table');
        if (table) { addSection(panel, 'Seller dashboard', table.lines, 'table'); continue; }
      }
      if (role === 'Customer') {
        const buyer = tools.readPage('customer-help-center/index.html').find(r=>/\bbuyer\b/i.test(r.heading));
        if (buyer) addSection(buyer, 'Customers', buyer.blocks.filter(b=>b.type==='p').slice(1).flatMap(b=>b.lines));
      } else {
        const capabilities = introduction.find(r=>r.heading === role+' Capabilities');
        if (capabilities && comparison.length) {
          blocks.push(block('p', capabilities.heading+' '+cite(capabilities)));
        } else if (capabilities) {
          addSection(capabilities, roleLabels[role], capabilities.blocks.filter(b=>b.type==='ul').flatMap(b=>b.lines));
        }
      }
    }
    if (!blocks.length) return;
    if (request.scale) {
      const registration = entries.find(row=>matchesSubject(row,'register'));
      if (registration) blocks.push(block('p', description(registration)+' '+cite(registration)+' The guide gives no tested capacity for a specific number of active sellers.'));
    }
  } else if (!request.extensionsOnly) {
    let selected = entries;
    if (advanced) selected = selected.filter(r=>r.parents?.some(h=>/\badvanced\b/i.test(h)));
    if (focus.length) selected = selected.filter(row => request.severalTopics
      ? focus.some(word => matchesSubject(row,word))
      : focus.every(word => matchesSubject(row,word)));
    if (roles.length) selected = selected.filter(row => roles.some(role=>description(row,role)));
    if (!selected.length) return;
    const full = complete || advanced || focus.length || links || checklist;
    if (!full) {
      selected = [...new Set(highlights.map(topic=>selected.find(r=>topic.test(r.heading))).filter(Boolean))];
      if (!selected.length) selected = entries.slice(0,8);
    }
    const listTitle = request.builtIn ? 'Features and integrations documented for the base plugin'
      : full ? 'Documented marketplace features' : 'Marketplace feature highlights';
    blocks.push(block('p', listTitle+' '+cite(intro)));
    const categories = new Map();
    for (const row of selected) {
      const category = row.parents?.[0] || intro.title;
      if (!categories.has(category)) categories.set(category, []);
      const name = stripNumber(row.heading);
      const explain = descriptions || !full || focus.length;
      const detail = explain && (roles.length ? roles.map(role=>description(row,role)).filter(Boolean).join(' ') : description(row));
      const label = (checklist?'☐ ':'') + (explain?'**'+name+'** — '+detail:name);
      categories.get(category).push(label+(links?' '+cite(row):''));
    }
    for (const [category,lines] of categories) blocks.push(block('h3',category),block('ul',...lines));
  }
  if (request.extensions || request.fit) {
    const faq = tools.readPage(presalePage);
    if (request.extensions) {
      const split = tools.readPage('documentation/how-to-manual-payouts-vs-stripe-split.html').find(r=>/paid add-on required/i.test(r.heading));
      if (split) addSection(split,'Documented add-on requirement',split.blocks.filter(b=>b.type==='p').flatMap(b=>b.lines),'p');
      const extras = faq.find(r=>/extend.*add-ons/i.test(r.heading));
      if (extras) addSection(extras,'Other compatible extensions',extras.blocks.filter(b=>b.type==='p').slice(0,1).flatMap(b=>b.lines.map(line=>line.replace(/^Yes\.\s*/i,''))),'p');
    }
    if (request.fit) {
      const purpose = faq.find(r=>/what does the plugin do/i.test(r.heading));
      if (purpose) blocks.unshift(block('p', firstSentence(purpose.text)+' '+cite(purpose)));
      const uses = faq.find(r=>/kind of marketplace.*build/i.test(r.heading));
      if (uses) addSection(uses,'Documented marketplace models',uses.blocks.filter(b=>b.type==='ul').flatMap(b=>b.lines));
    }
  }
  if (!blocks.length) return;
  if (request.price || request.purchase) {
    const pricing = tools.readPage('knowledge-base/billing-support/pricing-refunds-support.html').find(r=>r.title===r.heading);
    if (request.price) blocks.unshift(block('p','Check the current price and package on the Webkul Store. The feature guide does not confirm a tier at '+request.price+'.'+(pricing?' '+cite(pricing):'')));
    else if (pricing) addSection(pricing,'Included with purchase',[firstSentence(pricing.text)],'p');
  }
  if (request.compare) blocks.unshift(block('p','These are the capabilities documented for this plugin. A comparison with another plugin depends on its name and version.'));
  return {scope:'features', sources, blocks, suggestions:!complete && !focus.length && !roles.length && !request.extensions ? ['Show the complete marketplace feature list'] : []};
}
