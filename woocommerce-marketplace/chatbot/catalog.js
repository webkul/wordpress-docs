// Extract product answers from the relevant operator's published guide. The
// router chooses a guide family; labels, instructions and citations come from
// the current passage index, including individual editor fields in tables.
const vendorGuide = 'vendor-product-management';
const adminGuide = 'admin-panel-management';
const settingsGuide = 'product-settings';
const assignmentGuide = 'vendor-management-and-product-assignment';
const offersGuide = 'selling-existing-products';

const ignore = new Set(('a an and are as at be by can do does for from how i in into is it my of on or the their them they to what when where which who why will with without would you ' +
  'admin administrator vendor seller product marketplace woocommerce using enter set configure add create find option enable existing new each individual different allow able').split(' '));
const vocabulary = {
  adding:'add', creates:'create', created:'create', creating:'create', sellers:'seller', vendors:'vendor',
  administrators:'administrator', products:'product', editing:'edit', changes:'change', assigned:'assign',
  multiple:'multiple', variations:'variation', attributes:'attribute', prices:'price', pricing:'price',
  categories:'category', images:'image', quantities:'quantity', settings:'setting', types:'type',
  dimensions:'dimension', measurements:'dimension', thumbnail:'image', picture:'image', inventory:'stock',
  scheduled:'schedule', scheduling:'schedule', tags:'tag', descriptions:'description', downloadable:'downloadable',
  approved:'approve', approval:'approve', rejected:'reject', rejection:'reject', published:'publish',
  backorders:'backorder', dashboards:'dashboard', owns:'own', affiliates:'affiliate', colour:'color'
};
function tokens(text) {
  return (String(text).toLowerCase().match(/[a-z0-9]+/g) || []).map(w => vocabulary[w] || w);
}
const productTopic = /\b(products?|sku|variations?|attributes?|gallery|backorders?|stock|inventory|sale price|schedule a .*sale|tax.exempt|select and sell)\b/i;
const explicitActor = /\b(admin(?:istrator)?s?|vendors?|sellers?|merchants?)\b/i;
const uncertain = () => ({sources:[], blocks:[{type:'p',lines:['I couldn’t verify that specific product capability in the marketplace guides.']}]});

function fieldLines(row) {
  const out = [];
  for (const block of row.blocks || []) {
    if (block.type === 'table') {
      for (const cells of block.lines.slice(1)) {
        out.push({label:cells[0], text:cells.filter(Boolean).join(' · ')});
      }
    } else {
      for (const line of block.lines) {
        if (line.length < 25 || /^\[!|^Related:|^Full Reference/i.test(line)) continue;
        out.push({label:line.match(/^\*\*(.+?)\*\*/)?.[1] || '', text:line});
      }
    }
  }
  return out;
}

function extractFields(rows, words) {
  const results = [];
  for (const row of rows) {
    const heading = new Set(tokens(row.heading));
    for (const line of fieldLines(row)) {
      const label = new Set(tokens(line.label));
      const body = new Set(tokens(line.text));
      const matched = words.filter(word => body.has(word) || heading.has(word));
      if (!matched.length) continue;
      const score = matched.reduce((total, word) => total + (body.has(word) ? 2 : 0) +
        (heading.has(word) ? 2 : 0) + (label.has(word) ? 3 : 0), 0);
      results.push({row, line, coverage:matched.length / words.length, score:score - Math.min(line.text.length, 1000)/1500});
    }
  }
  return results.sort((a,b) => b.coverage - a.coverage || b.score - a.score);
}

function fromSections(sections) {
  const sources = [], blocks = [];
  for (const {row, lines, label} of sections) {
    if (!row || !lines?.length) continue;
    let id = sources.indexOf(row);
    if (id < 0) id = sources.push(row) - 1;
    blocks.push({type:'p',lines:['**' + (label || row.heading) + '** [' + (id+1) + ']']});
    blocks.push({type:lines.length === 1 ? 'p' : 'ul', lines});
  }
  return sources.length ? {sources,blocks} : uncertain();
}

export function catalogReply(question, tools) {
  const q = question.toLowerCase();
  if (!productTopic.test(q)) return;
  const actor = explicitActor.exec(q)?.[1] || '';
  const admin = actor.startsWith('admin');
  const how = /^how\b/.test(q);
  const granting = /\b(restrict|allow(?:ed)?|prevent)\b/.test(q);
  const troubleshooting = /\b(unable|missing|cannot|not visible|not appearing|not working|can't|can't see)\b/.test(q);
  const moderation = /\b(approv\w*|reject\w*|review .*vendor product|pending review|publish\w*|storefront)\b/.test(q);
  const productType = q.match(/\b(simple|variable|virtual|downloadable|grouped|external|affiliate)\b/)?.[1];
  const createProduct = /\b(create|add)\s+(?:a |an |new )*(?:(?:simple|variable|virtual|downloadable|grouped|external|or|affiliate) )*products?\b(?!\s+(?:sku|tags?|attributes?|variations?|description|categor|image|name))/.test(q);
  const shared = /select and sell|same product|shared product|existing marketplace product/.test(q);
  const ai = /\bai\b/.test(q);
  const bulk = /\b(bulk|csv|import|export)\b/.test(q);
  // Leave unrelated commerce and existing multi-part / commission flows to the planner.
  if (/\b(commission|payout|withdrawal|checkout|cart|reviews|refunds?|registration)\b/.test(q)) return;
  if (/customer review|product reviews|manage their inventory|stock for a single variation/.test(q)) return;
  if (moderation && /force|stop|prevent|automatic|require .*approval|after admin approval/.test(q) && !/editing an approved/.test(q)) return;
  if (!actor && !shared && !troubleshooting && !moderation) return;
  if (/\b(duplicate|tax.exempt)\b/.test(q)) return uncertain();
  const read = slug => tools.readPage('documentation/' + slug + '.html');
  const byHeading = (rows, name) => rows.find(row => row.heading.toLowerCase() === name.toLowerCase());
  const excerpt = (row, limit = 4) => ({row,lines:row ? fieldLines(row).slice(0,limit).map(line => line.text) : []});
  if (/another vendor.s product/.test(q)) return fromSections([excerpt(byHeading(read('vendor-separate-dashboard'),'Managing Products for Vendors'),1)]);
  if (/(?:two vendors|across vendors).*same sku/.test(q)) {
    const row = byHeading(read('vendor-inventories'),'Configurable Inventory Settings');
    const line = fieldLines(row || {}).find(l => /sku/i.test(l.label));
    const result = fromSections([{row, lines:line ? [line.text] : []}]);
    result.blocks.push({type:'p',lines:['The guide specifies uniqueness within your catalog. It does not establish whether this rule spans two vendors.']});
    return result;
  }
  if (!admin && /tax setting/.test(q)) {
    const row = byHeading(read('vendor-site-setting'),'1. Product Stepper');
    return fromSections([{row,lines:fieldLines(row || {}).filter(l=>/tax class/i.test(l.text)).map(l=>l.text)}]);
  }
  if (/not visible.*vendor dashboard/.test(q)) return fromSections([excerpt(byHeading(read(assignmentGuide),'Key Points'),6)]);
  if (/create new product categories/.test(q)) {
    const row = byHeading(read(settingsGuide),'Vendor Product Settings');
    const line = fieldLines(row || {}).find(l=>l.label.includes('Allowed Categories'));
    const result = fromSections([{row,lines:line ? [line.text] : []}]);
    result.blocks.push({type:'p',lines:['I couldn’t verify that vendors can create a new category from this screen.']});
    return result;
  }
  if (!admin && /edit a product created by an admin/.test(q)) return fromSections([
    excerpt(byHeading(read(assignmentGuide),'Key Points'),2),
    excerpt(byHeading(read('vendor-separate-dashboard'),'Managing Products for Vendors'),1)
  ]);
  if (/\b(?:create|creation)\b/.test(q) && /\badmin\b/.test(q) && /\band (?:a |an )?vendor\b/.test(q)) {
    return fromSections([excerpt(byHeading(read(adminGuide),'Product Management by Admin')),
      excerpt(byHeading(read(vendorGuide),'Adding a New Product: The 3-Step Wizard Flow'),1)]);
  }
  if (admin && (createProduct || /product types.*creat|types of products .*creat/.test(q)) && !ai && !bulk && !shared && !granting && !troubleshooting) {
    const rows = read(adminGuide);
    const sections = [excerpt(byHeading(rows,'Product Management by Admin'))];
    if (how) {
      const screen = read('magic-ai-admin-content-generation').find(row => row.text.includes('Products > Add New'));
      if (screen) sections.unshift({row:screen,label:'Admin product editor',lines:['In WordPress Admin, open **Products > Add New**.']});
    }
    if (productType === 'variable') {
      const row = byHeading(rows,'Editing Marketplace Products (Admin Edit Screen)');
      if (row?.text.includes('Variable Products Setup & Variations')) sections.push({row,lines:['Set up attributes and variations in the WooCommerce product editor. The admin guide links to **Variable Products Setup & Variations** for the detailed procedure.']});
    }
    if (/for a vendor|on behalf/.test(q)) sections.push(excerpt(byHeading(read(assignmentGuide),'Assign Product from Product Page')));
    return fromSections(sections);
  }
  if ((admin && productType && /\b(enable|allow|restrict|disable|permit)\b/.test(q) && /\b(?:for )?(?:vendors?|sellers?|merchants?)\b/.test(q)) ||
      (/product types?|types of products/.test(q) && /restrict|which|what|allow/.test(q)) ||
      (troubleshooting && productType) || (/restrict|unable/.test(q) && /categor/.test(q))) {
    const rows = read(settingsGuide), config = byHeading(rows,'Vendor Product Settings');
    const label = /categor/.test(q) ? 'Allowed Categories' : 'Allowed Product Types';
    const line = fieldLines(config || {}).find(line => line.label.includes(label));
    return fromSections([excerpt(byHeading(rows,'Configuration – Product Settings'),1),{row:config,lines:line ? [line.text] : []}]);
  }
  if (/\b(assign|assigned|reassign)\b/.test(q) && !/categor|shipping class|attribute/.test(q) && admin) {
    const rows = read(assignmentGuide);
    return fromSections([excerpt(byHeading(rows,'Assign Product from Product Page')),excerpt(byHeading(rows,'Key Points'),2)]);
  }
  if (!admin && (createProduct || /add product option|from the frontend dashboard|without accessing wordpress admin/.test(q)) && !ai && !bulk && !shared && !troubleshooting &&
      !/\b(sizes|colors|variation|approval|publish|stock|image|price)\b/.test(q)) {
    const rows = read(vendorGuide);
    const entry = byHeading(rows,'Listing Products: The 3 Onboarding Pathways');
    const wizard = byHeading(rows,'Adding a New Product: The 3-Step Wizard Flow');
    const stages = wizard?.blocks.find(b=>b.type==='ul' && b.lines.every(l=>/^\*\*Step \d/i.test(l)));
    const sections = [excerpt(entry,1),{row:wizard,lines:[...(wizard?.blocks[0]?.lines || []), ...(stages?.lines || [])]}];
    if (productType === 'variable') sections.push(excerpt(byHeading(rows,'Managing Variable Products & Variations')));
    if (productType) {
      const config = byHeading(read(settingsGuide),'Vendor Product Settings');
      const field = fieldLines(config || {}).find(l=>l.label.includes('Allowed Product Types'));
      if (field) sections.push({row:config,lines:[field.text]});
      if (['virtual','downloadable','external','affiliate'].includes(productType)) {
        const editor = byHeading(rows,'Detailed Section Breakdown');
        const field = fieldLines(editor || {}).find(l=>tokens(l.text).includes(productType));
        if (field) sections.push({row:editor,lines:[field.text]});
      }
    }
    return fromSections(sections);
  }
  if (!admin && /approval status/.test(q)) {
    const rows = read(vendorGuide), row = byHeading(rows,'Catalog Table Data');
    return fromSections([excerpt(byHeading(rows,'Accessing the Vendor Product List'),1),
      {row,lines:fieldLines(row || {}).filter(l => l.label === '**Status**').map(l=>l.text)}]);
  }
  if (!admin && /edit.*after.*approved/.test(q)) return fromSections([
    excerpt(byHeading(read('vendor-separate-dashboard'),'Managing Products for Vendors'),1),
    excerpt(byHeading(read(adminGuide),'End-to-End Approval Lifecycle:'),1)
  ]);
  if (!admin && /change.*existing product image/.test(q)) {
    const row = byHeading(read(vendorGuide),'Detailed Section Breakdown');
    return fromSections([{row,lines:fieldLines(row || {}).filter(l=>/thumbnail/i.test(l.text)).map(l=>l.text)}]);
  }
  if (moderation) {
    // Existing configuration workflow handles enabling/disabling automatic publication.
    if (/\b(enable|disable|automatic|without admin approval|require approval|before .*publish)\b/.test(q) && !troubleshooting) return;
    if (/\b(approve|review|reject)\b/.test(q) && admin || /\b(reject\w*|pending|storefront|approved|approval status)\b/.test(q)) {
      const row = admin ? byHeading(read(adminGuide),'End-to-End Approval Lifecycle:') :
        byHeading(read(vendorGuide),'Product Approval & Rejection Workflow');
      return fromSections([excerpt(row,7)]);
    }
  }
  if (troubleshooting) {
    // Only present documented configuration checks; the guides cannot identify
    // the actual cause of a problem in a visitor's store.
    const rows = read(settingsGuide);
    const config = byHeading(rows,'Vendor Product Settings');
    const labels = /image/.test(q) ? /image/i : /stock|price/.test(q) ? /stock|price/i : /allowed product types/i;
    const fields = fieldLines(config || {}).filter(l => labels.test(l.label));
    if (!fields.length) {
      const row = /stock/.test(q) ? byHeading(read('vendor-inventories'),'How to Save Single-Product Changes') :
        byHeading(read(vendorGuide),'Step 2 of 3: Product Details');
      const lines = fieldLines(row || {}).filter(l => /stock/.test(q) || (/image/.test(q) ? /Product Thumbnail/i : /Pricing & Scheduling/i).test(l.text)).map(l=>l.text);
      const result = fromSections([{row,lines}]);
      result.blocks.unshift({type:'p',lines:['I couldn’t establish the cause from the guides. Here is the documented workflow to check.']});
      return result;
    }
    const result = fromSections([{row:config, lines:fields.map(l=>l.text)}]);
    result.blocks.unshift({type:'p',lines:['I couldn’t verify the cause in your store. The guide documents these settings to check.']});
    return result;
  }
  if (ai && /product|image/.test(q)) {
    if (granting) {
      const row = byHeading(read('magic-ai-admin-settings'),'Section 3: Limits & Quotas');
      const result = fromSections([excerpt(row,2)]);
      result.blocks.push({type:'p',lines:['The guide documents a quota per seller. I couldn’t verify a separate enable switch for a specific seller.']});
      return result;
    }
    const page = /enhance/.test(q) ? 'magic-ai-image-enhancer' : admin ? 'magic-ai-admin-content-generation' : 'generate-product-content';
    const rows = read(page);
    const names = /enhance/.test(q) ? ['1. Accessing the Image Enhancer','Step 3: Generate the Enhancement','Step 4: Apply to Product'] :
      admin ? ['Where to Find It','Step-by-Step Workflow'] : ['Method 2: Add/Edit Product Form Assistant'];
    return fromSections(names.map(name => excerpt(byHeading(rows,name),6)));
  }
  if (shared && /enable|activate|install|disable/.test(q)) return;
  if (shared) {
    const rows = read(offersGuide);
    if (admin) return fromSections([excerpt(byHeading(read('admin-select-and-sell'),'Workflow 1: Making Catalog Products Claimable by Vendors'),6)]);
    if (/difference|compare/.test(q)) return fromSections([excerpt(byHeading(read(vendorGuide),'1. Create New Products'),2),excerpt(byHeading(rows,'Listing an Existing Product (Select & Sell Flow)'),2)]);
    const sections = [excerpt(byHeading(rows,'Listing an Existing Product (Select & Sell Flow)'),4)];
    const fields = byHeading(rows,'Field Specifications:');
    if (/price|inventory|stock|offer/.test(q)) sections.push({row:fields,lines:fieldLines(fields || {}).filter(l=>/price|stock|quantity/i.test(l.label)).map(l=>l.text)});
    return fromSections(sections);
  }
  if (bulk && /product|stock|catalog/.test(q)) {
    if (admin && /import/.test(q)) {
      const rows = read(adminGuide), filter = byHeading(rows,'Dual Filter Controls (Vendor & Assignment Status)');
      return fromSections([{row:filter,lines:fieldLines(filter || {}).filter(l=>/imports bulk products/.test(l.text)).map(l=>l.text)},
        excerpt(byHeading(rows,'Step-by-Step Mass Vendor Assignment'),6)]);
    }
    if (/stock/.test(q)) return fromSections([excerpt(byHeading(read('vendor-inventories'),'How to Perform a Bulk Stock Adjustment'),7)]);
    if (/price/.test(q)) return fromSections([excerpt(byHeading(read('bulk-upload'),'Export Your Products (Catalog Round-Tripping)'),5)]);
    const rows = read('bulk-upload');
    const names = /export/.test(q) ? ['Export Your Products (Catalog Round-Tripping)'] :
      ['Pathway A: List Your Own Products','Step 1: Upload a CSV file','Step 2: Intelligent Column Mapping'];
    return fromSections(names.map(name=>excerpt(byHeading(rows,name),3)));
  }
  if (/variation|multiple sizes|different sizes/.test(q) && !admin) {
    return fromSections([excerpt(byHeading(read(vendorGuide),'Managing Variable Products & Variations'),7)]);
  }
  if (admin && /(?:edit|delete)\b.*product/.test(q)) return fromSections([excerpt(byHeading(read(adminGuide),'Product List (Admin End)'),6)]);
  if (!admin && /delete.*own product/.test(q)) return fromSections([excerpt(byHeading(read(vendorGuide),'Bulk Catalog Actions'),5)]);
  // Use individual editor controls as evidence rather than retrieving a whole
  // page simply because it includes generic words such as “vendor” or “product”.
  if (admin || !/sku|categor|stock|image|photo|gallery|attribut|tag|price|schedul|dimension|weight|shipping class|tax|draft|publish|product name|description|inventory|backorder/i.test(q)) return;
  const rows = read(vendorGuide);
  const editor = rows.filter(row => /^step [123] of 3|^detailed section breakdown|^managing variable products/i.test(row.heading));
  const words = [...new Set(tokens(q).filter(w=>!ignore.has(w) && !['change','mark','set','upload','regularly','existing','manage','multiple','assign','out','as','schedule','select','save','allow','only','individual','new'].includes(w)))];
  if (/schedul/.test(q)) words.push('schedule');
  if (!words.length) return;
  const wanted = /gallery/.test(q) ? ['gallery'] : /(?:long|product) description/.test(q) && !/short/.test(q) ? ['long','description'] : words;
  const specific = /sku/.test(q) ? editor.filter(r=>r.heading.startsWith('Step 2')) : editor;
  const [best] = extractFields(specific,wanted);
  if (!best || best.coverage < .65) return uncertain();
  return fromSections([{row:best.row,lines:[best.line.text]}]);
}
