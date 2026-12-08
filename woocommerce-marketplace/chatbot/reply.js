import { terms } from './search.js';
// Commission setup has two documented scopes. Only use these instructions for
// setup requests. Questions about refunds, coupons, calculations, etc. use search.
const commission = /\bcom{1,2}is{1,2}ions?\b/i;
const singleVendor = /\b(one|single|specific|individual|particular|override|overrides|different|per[ -](seller|vendor))\b/i;
const setupWords = new Set('how i we you do does can could it find that both and would should is are to in the a an for my me of on as and what about only just change changing set setting setup up configure manage managing edit add specify choose apply use want need where all every each vendors vendor sellers seller admin administrator default global storewide rate rates fees fee fixed amount percentage percent one single specific individual particular override overrides different differently per commission commissions'.split(' '));
// Intent-neutral filler words. Tolerated so a stray "have" or "please" cannot
// veto an otherwise clear commission-setup question; precision is still enforced
// below by requiring a commission token AND a setup verb.
const filler = new Set('have has had get got gotta gonna wanna like trying try tried please kindly help helping now actually basically really so hey hi hello ok okay thanks pls plz able im ive ill id m ve ll d'.split(' '));

export function commissionLocation(question, previousScope) {
  const prior = ['both','default','seller','example'].includes(previousScope);
  if ((!prior && !commission.test(question)) || /\b(payout|withdraw\w*|product|shipping|order|coupon|tax|refund)\b/i.test(question)) return false;
  return /\b(menu path|where (?:do i|to) click|just the clicks|where exactly)\b/i.test(question) ||
    (prior && /^where (?:is|was) (?:that|this|the) (?:option|setting|control)(?: again)?[?.! ]*$/i.test(question.trim()));
}

export function withPreviousRate(question, previous) {
  if (!['both','default','seller'].includes(previous?.scope) || !/^(what (?:if|about)|and if)\b/i.test(question) ||
      !/[$₹£€]/.test(question) || !/\b(sale|sell|order|item|product)\b/i.test(question) || /%|\bfixed\b/i.test(question)) return question;
  const prior = previous.question || '';
  const rates = prior.match(/\b\d+(?:\.\d+)?\s*%/g);
  if (!/\b(set|configure|apply)\b/i.test(prior) || /[$₹£€]|\b(fixed|not|instead|or)\b|[-−]\s*\d/i.test(prior) ||
      rates?.length !== 1 || parseFloat(rates[0]) > 100) return question;
  return question.replace(/[?.!]+$/, '') + ' at ' + rates[0] + '?';
}

export function commissionScope(question, previousScope) {
  // A confirmation tag does not change the underlying capability. A rate in
  // a setup request is an input value, rather than a sale to calculate.
  const subject = question.toLowerCase()
    .replace(/[,?.! ]*(?:is (?:that|this) true|right|correct)[?!. ]*$/, '')
    .replace(/\d+(?:\.\d+)?\s*%/g, 'percentage')
    .replace(/\badministrators?\b/g, 'admin');
  const policy = /\b(?:vendor|seller)s?\b/.test(subject) && /\b(?:same|different|individual)\b/.test(subject);
  const words = subject.replace(commission, 'commission').match(/[a-z0-9]+/g) || [];
  if (!words.length || words.some(word => !setupWords.has(word) && !filler.has(word) && !(policy && /^(?:must|same|allow|why|doesn|t|webkul)$/.test(word)))) return '';
  if (!commission.test(question) && !(previousScope && /\b(rate|default|global|all|one|each|fixed|override|specific|storewide|per vendor)\b/i.test(question))) return '';
  if (!policy && !/\b(set|setting|setup|configure|manage|edit|apply|choose|change|override|where|one|specific|default|all|storewide|different)\b/i.test(question)) return '';
  if (policy && /\bsame\b/i.test(subject) && /\b(set|configure|apply)\b/i.test(subject) && !/\b(must|only|have to)\b/i.test(subject)) return 'default';
  if (policy || singleVendor.test(question) || /\beach (?:seller|vendor)|differently/i.test(question)) return 'seller';
  return /\b(global|all|default|storewide)\b/i.test(question) ? 'default' : 'both';
}

const section = (type, ...lines) => ({ type, lines });

export function productApprovalIntent(question, previous) {
  const followup = previous?.scope === 'product-approval';
  if (followup && /^(?:and )?where (?:is|was) (?:that|the|this) (?:option|setting|toggle)(?: again)?[?.! ]*$/i.test(question.trim())) return 'location';
  if (followup && /^(?:and )?(?:how|where) (?:can|do|should) (?:i|we) (?:review|approve) (?:it|them|those|the submissions?)[?.! ]*$/i.test(question.trim())) return 'queue';
  if (followup && /^(?:does|can) (?:this|that|the) (?:setting|rule) (?:apply|be applied) (?:only )?to (?:only )?(?:one|a single) (?:vendor|seller)[?.! ]*$/i.test(question.trim())) return 'scope';
  // Product reviews, seller registration and shared-catalog offers have separate settings.
  if (/\b(reviews|ratings?|product review|registration|kyc|offers?|only (?:one|some)|specific (?:vendors?|category)|categories|refunds?|orders?|commission)\b/i.test(question)) return;
  const product = /\b(products?|listings?|items?)\b/i.test(question);
  const moderation = /\b(approv\w*|moderation|moderate|auto.?publish\w*)\b/i.test(question) ||
    /\breview\b.*?\b(submissions?|publish\w*|go(?:ing)? live|before .*live)\b/i.test(question) ||
    /\bpublish\w*\b.*?\b(directly|automatically|immediately|instantly|without)\b/i.test(question);
  if (moderation && (product || (followup && /\b(it|them|this|those|that|submissions)\b/i.test(question)))) return 'setup';
}

export function productApprovalReply(intent, question, pages) {
  const setting = pages.find(r=>r.url.endsWith('product-settings.html#vendor-product-settings') &&
    r.text.includes('Allow Vendor to Publish') && r.text.includes('Disable to require admin approval'));
  const location = pages.find(r=>r.url.split('#')[0].endsWith('/product-settings.html') && r.heading === r.title &&
    /Marketplace\s*>\s*Settings\s*>\s*Product/i.test(r.text));
  const queue = pages.find(r=>r.url.endsWith('admin-panel-management.html#end-to-end-approval-lifecycle') &&
    /Marketplace\s*>\s*Product Approval/i.test(r.text) && /clicking Approve/i.test(r.text));
  const reply = (sources,blocks) => ({scope:'product-approval',verifiedProcedure:true,sources,blocks});
  if (intent === 'queue' && queue) return reply([queue],[section('p','Open **Marketplace → Product Approval**. Select the pending product, review it and click **Approve** to publish it. [1]')]);
  if (intent === 'scope' && setting) return reply([setting],[section('p','The guide describes **Allow Vendor to Publish** as a marketplace-wide setting for vendor submissions. I couldn’t verify a per-seller exception in this guide. [1]')]);
  if (intent === 'location' && setting && location) return reply([location,setting],[section('p','In WordPress Admin, go to **Marketplace → Settings → Product**. [1] Under **Vendor Product Settings**, find **Allow Vendor to Publish**. [2]')]);
  if (!setting || !location || !queue) return;
  const direct = /\b(?:enable|turn on) (?:automatic|auto) product approval\b/i.test(question) || /\b(?:auto.?publish|publish\w*\b.{0,65}\b(?:directly|instantly|immediately|automatically|without)|automatically publish)\b/i.test(question) &&
    !/\b(prevent|stop|disable|require|force|cannot|can.t|must not|only after|turn off)\b/i.test(question) ||
    /\b(?:turn off|disable|remove)\s+(?:manual |admin |product )*approval\b/i.test(question);
  const blocks = direct ? [
    section('p','Vendors can publish without admin review when **Allow Vendor to Publish** is enabled. [1]'),
    section('ol','In WordPress Admin, open **Marketplace → Settings → Product**. [2]',
      'Under **Vendor Product Settings**, turn on **Allow Vendor to Publish** and save your changes. Vendor products can then publish automatically. [1]')
  ] : [
    section('p','To require admin approval before a vendor’s product goes live, turn off **Allow Vendor to Publish**. [1]'),
    section('ol','In WordPress Admin, open **Marketplace → Settings → Product**. [2]',
      'Under **Vendor Product Settings**, uncheck **Allow Vendor to Publish** and save your changes. New or edited vendor products will wait for approval. [1]',
      'Open **Marketplace → Product Approval**, review the submission, and click **Approve** when it is ready to publish. [3]'),
  ];
  return reply(direct ? [setting,location] : [setting,location,queue],blocks);
}

export function commissionReply(scope, corpus, question = '') {
  const global = corpus.find(row => row.url.endsWith('how-to-configure-fees-and-payouts.html#_1-set-default-commission-rules') && row.text.includes('Default Commission'));
  const vendor = corpus.find(row => row.url.endsWith('vendor-management-and-product-assignment.html#dual-commission-rate-sales-summary') && row.text.includes('Save'));
  const formula = corpus.find(row => row.url.endsWith('configuration-general-settings.html#default-commission') && /fixed/i.test(row.text) && /percentage/i.test(row.text));
  if ((['both','default'].includes(scope) && !global) || (['both','seller'].includes(scope) && !vendor) || (['both','example'].includes(scope) && !formula)) return;
  const sources = [];
  const blocks = [];
  const cite = row => '[' + sources.push(row) + ']';
  const percent = question.match(/(?<![-.\d])\b\d+(?:\.\d+)?\s*%/g);
  const rate = percent?.length === 1 && parseFloat(percent[0]) <= 100 && !/[$₹£€]|\bfixed\b/i.test(question) ? percent[0] : '';
  if (scope !== 'example') {
    blocks.push(section('p', scope === 'both' ? 'Set a default commission for all vendors, or give an individual vendor a different rate.' :
      scope === 'seller' ? 'You can give one vendor a rate that overrides the marketplace default.' : 'Set a default commission for all vendors in WordPress Admin.'));
    if (scope !== 'seller') {
      blocks.push(section('h3', 'Set the marketplace default ' + cite(global)),
        section('ol', 'In WordPress Admin, open **Marketplace → Settings → General**.',
          rate ? 'Under **Default Commission**, set the percentage rate to **' + rate + '**.' : 'Under **Default Commission**, enter a fixed amount, a percentage, or both.', 'Save your changes.'));
    }
    if (scope !== 'default') {
      blocks.push(section('h3', 'Set a rate for one vendor ' + cite(vendor)),
        section('ol', 'Open **Marketplace → Vendors** in WordPress Admin.', 'Find the seller, click **Manage**, and open the **Commission** tab.',
          rate ? 'Set **Percentage Fee** to **' + rate + '** and click **Save**.' : 'Enter the **Fixed Fee**, **Percentage Fee**, or both, then click **Save**.'),
        section('p', 'This rate takes priority for that vendor. Vendors without an override use the marketplace default.'));
    }
  }
  if (scope === 'example' || (scope === 'both' && !rate)) {
    blocks.push(section('h3', 'Example on a $100 sale ' + cite(formula)),
      { type: 'table', lines: [['Commission rule', 'Sale', 'Admin earns'], ['Fixed $5', '$100', '$5'], ['10%', '$100', '$10'], ['$5 + 10%', '$100', '$15']] },
      section('p', 'These examples exclude tax, discounts, and other adjustments.'));
  }
  return { scope, sources, blocks, suggestions: scope === 'seller' ? ['How do I set the default for all vendors?', 'How is commission calculated?'] :
    ['How is vendor commission calculated?', 'How can vendors withdraw their earnings?'].filter(q => scope !== 'example' || !q.includes('calculated')) };
}

const overlapStop = new Set('the a an of to in on for and or is are do does how what where which who when can could would will i you my your it this that these those with as at be been get use using related see also vendor vendors seller sellers customer customers buyer buyers product products marketplace plugin store shop page'.split(' '));
function contentWords(text) {
  return [...new Set((String(text).toLowerCase().match(/[a-z0-9]+/g) || []).filter(word => word.length > 2 && !overlapStop.has(word)))];
}
function sectionOverlap(queryWords, row) {
  const heading = new Set(contentWords(row.heading || ''));
  const body = new Set(contentWords(row.text || ''));
  let score = 0;
  for (const word of queryWords) score += heading.has(word) ? 3 : body.has(word) ? 1 : 0;
  return score;
}

// Pre-sale / commercial questions (pricing, buying, demo, licensing terms,
// support duration, add-ons, competitor comparison, suitability). These are
// answered from the Pre-sale FAQ guide where possible, and always close with
// the store and live-demo links so a prospective buyer can act.
const STORE_LINK = 'https://store.webkul.com/woocommerce-multivendor-marketplace.html';
const DEMO_LINK = 'https://sandbox.wcdemo.webkul.com/?s=woocommerce-marketplace';
const presaleCommercial = /\b(buy|buying|purchas\w*|purchse|pursh\w*|pre[\s-]?sale|pre[\s-]?sales|sales te(?:am|em)|quotation|\bquote\b|\bprice\b|pricing|\bprise\b|\bcost\b|kitne ka|kharid\w*|subscription|one[\s-]?time|one tiem|yearly|renew\w*|refund (?:policy|period)|get a refund|money[\s-]?back|premium version|hidden (?:charge|fee|cost)|transaction fees?|mon(?:th|t)ly (?:fee|charge|chrge)|feature list|included in (?:the )?(?:base|plugin|price)|limit on (?:the )?number|unlimited (?:website|site|domain|vendor|seller|sellar)s?|multiple (?:website|site|domain)s?|staging (?:website|site|environment)|transfer .*licen[cs]e|licen[cs]e .*(?:domain|website|transfer|staging)|future updates?|updates? (?:free|included)|technical support|support (?:period|expires?|included)|installation service|customization service|coding (?:knowledge|skill)|why (?:should i )?choose|schedule (?:a )?(?:demo|demonstration)|free (?:version|trial|trail)|\btrial\b|\btrail\b|\bdemo\b|sandbox|discount|discont|add[\s-]?ons?\b|better than|cheaper than|\bdokan\b|\bwcfm\b|migrat\w* from|which plugin should i|do i need to pay|budget of|buy ?now|webkul mp|how much (?:does|is|to|for|will|would|it|a))\b/i;
const presaleSuitability = /^(?:can (?:i|we|this plugin|it)|is this (?:plugin )?(?:suitable|good|right)|does this plugin|do i need)\b[^?]*\b(build|amazon|etsy|ebay|b2b|wholesale|grocery|digital product|fashion|auction|rental|booking|enterprise|beginners?|small business(?:es)?|coding)\b/i;
const presaleAbout = /\bwhat does (?:the|this) plugin do\b/i;

export function isPresale(question) {
  const q = String(question).trim();
  if (!q) return false;
  // True/false premise checks ("…, right?/correct?") must reach the premise
  // correction path, which cites the canonical guide — not the pre-sale answer.
  if (/\b(right|correct)\s*\??$|is (?:that|this) true/i.test(q)) return false;
  // Storefront buying (customer is the one purchasing), license-code lookups and
  // product-level buying are features/support, not pre-sale — exclude so the
  // store links are not bolted onto a how-it-works answer. "before buying /
  // purchasing" is a genuine pre-sale signal, so keep those.
  if (!/before (?:buy|purchas|i buy)/i.test(q) &&
      /(customers?|buyers?|guests?|shoppers?)\b[^?]{0,25}\b(buy|buying|purchas\w*|order|checkout|collect)/i.test(q)) return false;
  if (/\b(?:regular|sale|product) price\b/i.test(q)) return false;
  if (/purchase code|order id|license key/i.test(q)) return false;
  if (/\bproducts?\b/i.test(q) && /\b(buy|buying|purchas\w*)\b/i.test(q)) return false;
  // "Install/configure Dokan" asks to use a competitor — out of scope, not a comparison.
  if (/\b(install|configure|set ?up|activate|use|setting up)\b/i.test(q) && /\b(dokan|wcfm|magento|shopify)\b/i.test(q) && !/migrat\w* from|better than|cheaper than|difference/i.test(q)) return false;
  return presaleCommercial.test(q) || presaleSuitability.test(q) || presaleAbout.test(q);
}

export function presaleReply(question, faqPages) {
  if (!isPresale(question)) return;
  const q = question.toLowerCase();
  const find = anchor => faqPages.find(row => row.url.endsWith('pre-sale-faqs.html#' + anchor));
  let section_id, lead;
  if (/\bdemo\b|sandbox|\btrial\b|\btrail\b|try (?:it|the|before)|test (?:the|it|customer|before)/.test(q)) {
    section_id = 'is-there-a-live-interactive-demo';
  } else if (/licen[cs]e|domain|multiple (?:website|site)|unlimited (?:website|site|domain)|staging|transfer/.test(q)) {
    section_id = 'how-many-domains-does-a-single-license-cover';
  } else if (/add[\s-]?on|extension|extend/.test(q)) {
    section_id = 'can-i-extend-the-marketplace-with-add-ons';
  } else if (/support|update|expire|renew/.test(q)) {
    section_id = 'is-support-and-updates-included';
  } else if (/\bbuild\b|marketplace like|suitable|amazon|etsy|ebay|b2b|wholesale|grocery|digital|fashion|auction|rental|booking|enterprise|beginner|small business|unlimited (?:vendor|seller)/.test(q)) {
    section_id = 'what-kind-of-marketplace-can-i-build';
  } else if (presaleAbout.test(q)) {
    section_id = 'what-does-the-plugin-do';
  } else if (/dokan|wcfm|magento|better than|cheaper than|\bvs\b|versus|migrat/.test(q)) {
    lead = 'I’m the WooCommerce Multi-Vendor Marketplace documentation assistant, so I can’t compare it against other products. You can evaluate every feature yourself on the live demo, and see the full feature list and pricing on the Webkul store page.';
  } else if (/quotation|\bquote\b|sales team|pre[\s-]?sale|contact|schedule|talk with/.test(q)) {
    lead = 'Webkul’s pre-sales team can help with quotes, requirements and a guided demo. You can reach them from the store page, and explore the product yourself on the live demo.';
  } else if (/refund/.test(q)) {
    lead = 'Refund terms are set by the marketplace you purchase from (the Webkul Store or Envato / CodeCanyon). Please check the refund policy on the store page before buying.';
  } else {
    lead = 'You can see the full feature list and current pricing, and purchase the plugin, on the Webkul store page — and try everything first on the live demo.';
  }
  const sources = [];
  const blocks = [];
  const faq = section_id && find(section_id);
  if (faq) {
    sources.push(faq);
    blocks.push(...(faq.blocks || [section('p', faq.text)]), section('p', '[1]'));
  } else {
    blocks.push(section('p', lead));
  }
  blocks.push(section('p', '**Buy & full pricing:** [Webkul Store](' + STORE_LINK + ')'));
  blocks.push(section('p', '**Live demo:** [Open the live demo](' + DEMO_LINK + ')'));
  return { scope: 'presale', sources, blocks };
}

export function guideReply(question, rows, corpus = rows) {
  if (!rows.length) return { blocks: [section('p', 'I couldn’t find that in the marketplace guides. Which feature or setting are you working with?')], sources: [] };
  const measure = question.match(/^how many ([a-z]+?)s?\b/i);
  const comparison = /\b(?:compare|comparison|versus|vs|differ|difference)\b/i.test(question);
  const task = !measure && !comparison && /\b(how|steps|configure|enable|install|register|set up)\b/i.test(question);
  const definition = /^(what (is|are)|define)\b/i.test(question);
  let best = rows[0];
  const hasSteps = row => row.blocks?.some(b => b.type === 'ol');
  const queryTerms = new Set(terms(question));
  if (/\b(configure|set up)\b/i.test(question)) {
    const feature = [...queryTerms].filter(w=>!['configure','set','up','admin','vendor','together'].includes(w));
    const overview = feature.length > 0 && feature.length <= 2 && corpus.find(row => row.heading === row.title &&
      /configuration|settings|management/i.test(row.title) && feature.every(w=>terms(row.title).includes(w)));
    if (overview) {
      const panels = overview.blocks?.find(b=>b.type === 'table' && /tab|panel/i.test(b.lines[0][0]));
      const intro = overview.blocks?.find(b=>b.type === 'p');
      if (intro && panels) return {sources:[overview], blocks:[intro,panels]};
      const access = corpus.find(row=>row.title === overview.title && /^accessing|^navigating/i.test(row.heading) &&
        row.blocks?.some(b=>b.type === 'ol'));
      if (intro && access) return {sources:[overview,access], blocks:[intro,...access.blocks]};
    }
  }
  const currency = question.match(/(?<![-\w])[$₹£€]\s*\d+(?:,\d{3})*(?:\.\d{1,2})?(?![\d.])/g);
  if (currency?.length === 1 && /\b(set|configure|enter|change)\b/i.test(question)) {
    const fieldWords = terms(question.replace(currency[0], '')).filter(w => !['set','configure','enter','change','amount','value'].includes(w));
    for (const row of corpus) {
      for (const block of row.blocks || []) {
        if (block.type !== 'ol' || fieldWords.length < 2) continue;
        for (const line of block.lines) {
          const label = [...line.matchAll(/\*\*([^*]+)\*\*/g)].map(m=>m[1])
            .find(name=>name.includes(currency[0][0]) && fieldWords.every(word=>terms(name).includes(word)));
          if (!label) continue;
          const path = block.lines.find(l=>/^(go to|open|navigate to)\b/i.test(l) && / → | > /.test(l));
          const enable = line.match(/^(?:turn on|enable) \*\*[^*]+\*\*/i)?.[0];
          const steps = [path, enable, 'Enter **' + currency[0] + '** in **' + label + '**.'].filter(Boolean);
          return {sources:[row], blocks:[section('ol',...steps)]};
        }
      }
    }
  }
  if (measure) {
    const quantity = new RegExp('\\b(?:\\d+|one|two|three|four|five|six|seven|eight|nine|ten)[-\\s]+' + measure[1] + 's?\\b','i');
    const topics = terms(question).filter(word => word !== 'many' && !word.startsWith(measure[1]));
    for (const row of [...new Set([...rows, ...corpus])]) {
      const line = row.blocks?.flatMap(b=>b.lines).find(line => typeof line === 'string' && quantity.test(line) &&
        topics.some(word=>terms(line).includes(word)));
      if (line) return {sources:[row], blocks:[section('p',line)]};
    }
  }
  if (comparison) {
    for (const row of corpus) {
      if (!/comparison|versus|\bvs\b/i.test(row.heading)) continue;
      const table = row.blocks?.find(b=>b.type === 'table' && b.lines[0].length >= 3 &&
        b.lines[0].slice(1).every(cell=>terms(cell).some(word=>queryTerms.has(word))));
      if (table) return {sources:[row], blocks:[table]};
    }
  }
  // A question-shaped heading can exactly match the requested actor and
  // action, even when the user writes “seller” where the guide uses “vendor”.
  if (!measure && queryTerms.size >= 2) {
    const faq = rows.find(row => {
      if (!/^(how|which|where|can|does|do|what)\b/i.test(row.heading)) return false;
      const heading = terms(row.heading);
      return heading.length === queryTerms.size && heading.every(word=>queryTerms.has(word)) &&
        (!task || row.blocks?.some(b=>['ol','ul'].includes(b.type)));
    });
    if (faq) {
      const blocks = faq.blocks?.length ? faq.blocks : [section('p', faq.text)];
      const footer = blocks.findIndex(b => /^(still need help\?|related:|full reference)/i.test(String(b.lines[0])));
      if (footer !== 0) return { sources: [faq], blocks: footer < 0 ? blocks : blocks.slice(0, footer) };
    }
  }
  // Match the requested operation and its object in the heading before a generic
  // workflow on a neighboring page can displace it. Build wizard steps from the guide.
  const creation = question.match(/^how (?:can|do|does) (?:a |an |the )?(vendor|seller|admin|administrator)s? (?:add|create) (?:a |an )?(?:new )?([a-z ]+?)[?.!]*$/i);
  if (creation) {
    const actor = /admin/i.test(creation[1]) ? /\b(?:admin|administrator)s?\b/i : /\b(?:vendor|seller)s?\b/i;
    const object = terms(creation[2]).filter(word => word !== 'account');
    const procedure = rows.find(row => actor.test(row.text) && /\b(?:add(?:ing)?|creat(?:e|ing))\b/i.test(row.heading) &&
      object.length && object.every(word => terms(row.heading).includes(word)));
    if (procedure) {
      const steps = procedure.blocks?.find(block => ['ul','ol'].includes(block.type) &&
        block.lines.length > 1 && block.lines.every(line => /^\*{0,2}step \d+/i.test(line)));
      if (!steps) return {blocks: procedure.blocks || [section('p', procedure.text)], sources: [procedure]};
      const isEntryPath = block => block.type === 'p' && block.lines.some(line =>
        /\*\*(?:add|create) /i.test(line) && / > | → /.test(line) && object.every(word => terms(line).includes(word)));
      const entry = corpus.find(row => row.title === procedure.title && row.blocks?.some(isEntryPath));
      const start = entry?.blocks.find(isEntryPath);
      const blocks = start ? [section('p', start.lines.join(' ') + ' [1]')] : [];
      const introduction = procedure.blocks.find(block => block.type === 'p');
      if (introduction) blocks.push(section('p', introduction.lines.join(' ') + (start ? ' [2]' : ' [1]')));
      return { blocks: [...blocks, steps], sources: start ? [entry, procedure] : [procedure] };
    }
  }
  const quantitySetting = /\b(minimum|maximum)\b/i.test(question) && /\b(set|configure|change)\b/i.test(question);
  if (quantitySetting || /\b(?:enable|disable)\b/i.test(question)) {
    const feature = [...queryTerms].filter(term => !['set','configure','change','amount','how','enable','disable','admin'].includes(term));
    for (const row of quantitySetting ? corpus : rows) {
      for (const table of (row.blocks || []).filter(block => block.type === 'table' && /setting/i.test(block.lines[0][0]))) {
        const matches = table.lines.slice(1).filter(cells => feature.length >= 2 &&
          feature.every(term => terms(cells[0]).includes(term)));
        if (matches.length) return { blocks: [
          ...row.blocks.filter(block => block.type === 'p' && block.lines.some(line => / > | → /.test(line))),
          {type:'table', lines:[table.lines[0], ...matches]},
        ], sources: [row] };
      }
    }
  }
  // A named switch can live below the guide's introductory navigation path.
  if (queryTerms.has('enable')) {
    const control = rows.find(row => {
      const heading = terms(row.heading);
      return heading.includes('enable') && heading.length > 1 && heading.every(word => queryTerms.has(word));
    });
    if (control) {
      const intro = corpus.find(row => row.title === control.title && row.heading === row.title);
      const path = intro?.blocks?.flatMap(block => block.lines).find(line =>
        typeof line === 'string' && /^\*\*[^*]+(?: > | → )[^*]+\*\*$/.test(line));
      if (path) return { blocks: [section('p', path.replaceAll(' > ', ' → ') + ' [1]'),
        section('h3', control.heading + ' [2]'), ...control.blocks], sources: [intro, control] };
    }
  }
  if (/\b(?:everyone|shared|another|other vendors|other sellers)\b/i.test(question)) {
    for (const row of rows) {
      const explanation = row.blocks?.find(block => block.type === 'p' &&
        block.lines.some(line => /independent|shared/i.test(line) && /other (?:vendors|sellers)|another/i.test(line)));
      if (explanation) return { blocks: [explanation], sources: [row] };
    }
  }
  // A path ending at the named control is direct evidence for a settings question.
  if (/\b(?:set|configure|where|change)\b/i.test(question)) {
    for (const row of rows) {
      for (const block of row.blocks || []) {
        const line = block.lines.find(line => typeof line === 'string' &&
          [...line.matchAll(/(?:→|>)\s*([^→>*.,:;()\n]{2,48})/g)].some(match => {
            const label = terms(match[1]);
            return label.length >= 2 && label.every(word => queryTerms.has(word));
          }));
        if (line) return { blocks: [section('p', line)], sources: [row] };
      }
    }
  }
  if (/\b(connect|connection|providers?|supports?|supported|use)\b/i.test(question)) {
    const answers = [];
    for (const row of corpus) {
      const table = row.blocks?.find(b => b.type === 'table' && /^provider$/i.test(b.lines[0][0]));
      if (!table) continue;
      const matches = table.lines.slice(1).filter(cells => terms(cells[0]).some(word => word.length > 2 && queryTerms.has(word)));
      if (matches.length) answers.push({row, table:{type:'table',lines:[table.lines[0],...matches]}});
    }
    if (answers.length) {
      const selected = answers.slice(0,2);
      return {sources:selected.map(a=>a.row),blocks:selected.flatMap(({row,table},i)=>[section('p','**'+row.heading+'** ['+(i+1)+']'),table])};
    }
  }
  if (task) {
    // Some guides put the actual workflow under Step 1, Step 2, ... after a
    // short overview. Assemble those steps in publication order.
    const overview = rows.find(row => row.heading === row.title && /^how do i/i.test(row.title));
    if (overview) {
      const route = overview.url.split('#')[0];
      const stages = corpus.filter(row => row.url.startsWith(route + '#') && /^step \d+:/i.test(row.heading));
      if (stages.length) {
        return {
          sources: stages,
          blocks: stages.flatMap(row => [
            section('p', '**' + row.heading + '**'),
            ...row.blocks.filter(block => block.type === 'ol'),
          ]),
        };
      }
    }
    const walkThrough = rows.find(row => /how-to-/.test(row.url) && hasSteps(row) &&
      /^(Go to|Open|In the .*Dashboard)/i.test(row.text));
    if (walkThrough && (walkThrough.title === best.title ||
        (!hasSteps(best) && !/settings|configuration/i.test(best.heading)))) best = walkThrough;
  }
  if (task && best.heading === best.title && !hasSteps(best)) {
    const topic = contentWords(question);
    const procedures = corpus.filter(row => row.title === best.title && hasSteps(row));
    procedures.sort((a,b) => sectionOverlap(topic,b) - sectionOverlap(topic,a));
    if (procedures.length) best = procedures[0];
  }
  if (task && !hasSteps(best)) {
    const procedure = rows.find(row => hasSteps(row) && (row.title === best.title || (/how-to-/.test(row.url) && !/settings|configuration/i.test(best.heading))));
    if (procedure) best = procedure;
    else if (best.title === best.heading) {
      best = rows.find(row => row.title === best.title && /^method 1\b/i.test(row.heading)) || best;
    }
  }
  if (definition && !/requirements/i.test(question)) {
    const overview = rows.find(row => row.title === row.heading && /\b(is|are|define|allows)\b/i.test(row.text.split('\n')[0]));
    if (overview) best = overview;
  }
  if (/^(does|can|is|do)\b/i.test(question) && best.title === best.heading) {
    best = rows.find(row => row.title === best.title && /^(yes|no)\b|\b(requires? an add-on|not included in the core)\b/i.test(row.text.split('\n')[0])) || best;
  }
  // For a direct question, the section that best echoes it — often an FAQ whose
  // heading restates the question — answers more precisely than the page's lead
  // section. Re-pick within the chosen page so the cited page stays identical.
  const interrogative = /^(where|which|what happens|who|does|do|can|is|are|will)\b/i.test(question);
  if (interrogative) {
    const base = best.url.split('#')[0];
    // Score on the question's distinguishing words — those not already in the
    // page title — so a specific FAQ or detail section outranks the generic
    // overview, whose heading merely echoes the page title.
    const titleWords = new Set(contentWords(best.title || ''));
    const distinct = contentWords(question).filter(word => !titleWords.has(word));
    if (distinct.length) {
      let pickScore = sectionOverlap(distinct, best);
      for (const row of corpus) {
        if (row.url.split('#')[0] !== base || row === best) continue;
        const score = sectionOverlap(distinct, row);
        if (score > pickScore) { best = row; pickScore = score; }
      }
    }
  }
  let blocks = (best.blocks || [section('p', best.text)]).filter(b =>
    !/^(related:|full reference guides:|still need help\?|tip$|note$)/i.test(String(b.lines[0]).replaceAll('**','')));
  const table = blocks.find(b => b.type === 'table');
  if (table && /\b(require|minimum|version|requirements|recommended)\b/i.test(question)) {
    const fields = table.lines.slice(1).filter(([label]) => label && question.toLowerCase().includes(label.replaceAll('**','').toLowerCase()));
    if (fields.length) blocks = fields.map(([label, value]) => section('p', '**' + label.replaceAll('**','') + '**: ' + value));
  }
  return { blocks, sources: [best] };
}

// An explicit "just the clicks" follow-up should return the path immediately.
export function navigationReply(question, previous, pages) {
  if (!commissionLocation(question, previous?.scope)) return;
  const scope = singleVendor.test(question) ? 'seller' : /\b(default|global|all)\b/i.test(question) ? 'default' : previous?.scope || 'both';
  const reply = commissionReply(scope === 'example' ? 'both' : scope, pages);
  if (!reply) return;
  const lines = [];
  if (scope !== 'seller') lines.push('**All vendors:** WordPress Admin → Marketplace → Settings → General → **Default Commission**. [1]');
  if (scope !== 'default') lines.push('**One vendor:** WordPress Admin → Marketplace → Vendors → **Manage** next to that seller → **Commission**. [' + (scope === 'seller' ? 1 : 2) + ']');
  return { ...reply, blocks:lines.map(line => section('p',line)), suggestions:[], concise:true, exactPath:true };
}

// A self-contained commission calculation: one sale amount, an optional
// percentage and an optional fixed fee (the documented rule allows a fixed
// amount, a percentage, or both). Deductions that depend on store data — tax,
// coupons, discounts, refunds, shipping — stay with the regular workflow.
// Parse "$X sale at R% plus a fixed $F fee" into {sale, rate, fixed}. Returns
// null unless a concrete sale amount is identified — a capability question such
// as "Can I charge $5 plus 10%?" has no sale amount and is not a calculation.
function parseCalculation(question) {
  if (/tax|coupon|discount|refund|shipping|\b(net|after|off|negative)\b|[-−]\s*[$₹£€\d]/i.test(question)) return null;
  const amounts = [...question.matchAll(/([$₹£€])\s*(\d+(?:,\d{3})*(?:\.\d{1,2})?)(?![\d.,])/g)];
  const rates = [...question.matchAll(/(\d+(?:\.\d+)?)\s*%/g)];
  if (!amounts.length || amounts.length > 2 || rates.length > 1) return null;
  let sale, fixed;
  for (const match of amounts) {
    const value = Number(match[2].replaceAll(',',''));
    const after = question.slice(match.index + match[0].length).trimStart();
    const before = question.slice(0, match.index);
    if (/^(?:sale|order|item|product)\b/i.test(after) ||
        /\b(?:sale|order|item|price|product)\s+(?:(?:price|worth|of|is|at)\s+)*$/i.test(before)) sale = value;
    else if (/^fee\b/i.test(after) || /\b(?:fixed|flat)\s*(?:fee\s*)?(?:of\s*)?$/i.test(before)) fixed = value;
  }
  if (sale === undefined || (!rates.length && fixed === undefined)) return null;
  const rate = rates.length ? Number(rates[0][1]) : 0;
  if (rate > 100 || !Number.isSafeInteger(Math.round(sale * 100))) return null;
  return { sale, rate, fixed:fixed ?? 0, symbol: amounts[0][1] };
}

export function isCommissionCalculation(question, previous) {
  if (!commission.test(question) && !['both','seller','default','example'].includes(previous?.scope)) return false;
  return !!parseCalculation(question);
}

export function commissionCalculation(question, previous, pages) {
  if (!isCommissionCalculation(question, previous)) return;
  const rule = pages.find(row=>row.url.endsWith('configuration-general-settings.html#default-commission'));
  if (!rule) return;
  const { sale, rate, fixed, symbol } = parseCalculation(question);
  if (rate > 100 || !Number.isSafeInteger(Math.round(sale*100))) return;
  const percentFee = sale * rate / 100;
  const exact = /before rounding/i.test(question);
  const fee = fixed + (exact ? percentFee : Math.round((percentFee + Number.EPSILON) * 100) / 100);
  const money = n => symbol + n.toLocaleString('en-US', {maximumFractionDigits: 3});
  const rule_text = rate && fixed ? '**' + rate + '%** plus a fixed **' + money(fixed) + '**' :
    fixed ? 'a fixed fee of **' + money(fixed) + '**' : '**' + rate + '%**';
  const scope = /^(what (?:if|about)|and if)\b/i.test(question) && previous?.scope ? previous.scope : 'example';
  return {scope, calculated:true, sources:[rule], blocks:[
    section('p','On a **' + money(sale) + '** sale at ' + rule_text + ', the admin commission is **' + money(fee) + '**. The vendor’s share is **' + money(sale-fee) + '** before any other adjustments. [1]'),
  ]};
}
