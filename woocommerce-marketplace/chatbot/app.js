import { makeSearch } from './search.js';
import { decodeEmbeddings, sectionTitle } from './semantic.js';
import { documentationTools, retrieve } from './pipeline.js';
import { rephrase } from './polish.js';
import { mountWhatsappConcierge } from './whatsapp-concierge.js';

if (window.parent !== window) document.documentElement.classList.add('embedded');

const concierge = mountWhatsappConcierge(document, { autoOpenDelay: 0 });
if (concierge) document.getElementById('ask').before(concierge);
function escalateToHuman(question, { open = true } = {}) {
  if (!concierge) return;
  const field = concierge.querySelector('input[name="text"]');
  if (field) field.value = question
    ? 'Hi Sushil, I asked the docs assistant: “' + String(question).slice(0, 200) + '” but couldn’t find an answer. Can you help?'
    : field.value;
  if (!open) return;
  const chat = concierge.querySelector('.wk-wa-chat');
  if (chat?.hidden) concierge.querySelector('.wk-wa-pill')?.click();
}

// A reply with no grounded source and the fallback/abstention wording is a
// "the guides don't cover this" outcome — the moment to offer a human.
function isNoAnswer(reply) {
  return !reply.sources?.length &&
    /couldn.t find|couldn.t verify|could not|which feature or setting|not (?:documented|covered|enough)|contact webkul/i.test(reply.answer || '') &&
    reply.scope !== 'restricted';
}

const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.hash.slice(1));
const page = params.get('page')?.replace(/\/$/, '/index.html') || '';
const selected = (params.get('selection') || '').slice(0, 500);

let pageTitle = '';
const history = [];
let searchPromise;
let docs;
let busy = false;

function updateComposer() {
  $('send').disabled = busy;
}

const form = $('ask');
const input = $('question');

function element(tag, text, parent) {
  const item = document.createElement(tag);
  item.textContent = text;
  parent.append(item);
  return item;
}

// Semantic gate (34 MB BGE embeddings): a query whose best passage cosine is
// below tau is treated as out of scope and abstains. Loaded lazily; search
// degrades to keyword ranking until it is ready or if the network blocks the
// model. No answer-generation model is downloaded — answers come from the
// grounded guide content itself.
const dense = { tau: 0.70 };
async function enableSemantic() {
  const meta = await (await fetch('./embeddings.json')).json();
  const buffer = await (await fetch('./embeddings.bin')).arrayBuffer();
  const vectors = decodeEmbeddings(buffer, meta.count, meta.dim);
  const { pipeline, AutoTokenizer, AutoModelForSequenceClassification } =
    await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2');
  const extractor = await pipeline('feature-extraction', meta.model);
  dense.embedQuery = async query =>
    Array.from((await extractor(meta.queryPrefix + query, { pooling: 'mean', normalize: true })).data);
  dense.urls = meta.urls;
  dense.vectors = vectors;
  // Cross-encoder reranker, loaded after the gate so search works meanwhile.
  // Scores each candidate passage jointly with the query and reorders them.
  const rerankerId = 'Xenova/ms-marco-MiniLM-L-6-v2';
  const tokenizer = await AutoTokenizer.from_pretrained(rerankerId);
  const model = await AutoModelForSequenceClassification.from_pretrained(rerankerId);
  dense.rerank = async (query, candidates) => {
    const inputs = await tokenizer(candidates.map(() => query),
      { text_pair: candidates.map(c => sectionTitle(c) + '\n' + c.text.slice(0, 500)), padding: true, truncation: true });
    const { logits } = await model(inputs);
    const scores = logits.tolist().map(row => row[0]);
    return candidates.map((row, i) => ({ row, score: scores[i] })).sort((a, b) => b.score - a.score).map(x => x.row);
  };
}

async function loadSearch() {
  const res = await fetch('./passages.json');
  if (!res.ok) throw new Error('Documentation index unavailable');
  const corpus = await res.json();
  pageTitle = corpus.find(row => row.url.split('#')[0] === page)?.title || '';
  if (pageTitle && !selected) {
    $('context').hidden = false;
    $('context').textContent = 'Context: ' + pageTitle;
  }
  const index = makeSearch(corpus, dense);
  enableSemantic().catch(() => {});
  docs = documentationTools(index, corpus);
  return docs;
}

// Warm the index + embedding gate on load so the first question is ready.
updateComposer();
searchPromise ??= loadSearch().catch(error => { searchPromise = undefined; throw error; });
searchPromise.catch(() => {});

if (selected) {
  $('context').hidden = false;
  $('context').textContent = 'Selected text: “' + selected + '”';
}

function ask(text) {
  if ($('send').disabled) return;
  input.value = text;
  form.requestSubmit();
}
document.querySelectorAll('.suggestion').forEach(button => { button.onclick = () => ask(button.textContent); });
input.onkeydown = event => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    if (!$('send').disabled) form.requestSubmit();
  }
};

async function typeAnswer(body) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const content = document.createDocumentFragment();
  content.append(...body.childNodes);
  const walker = document.createTreeWalker(content, NodeFilter.SHOW_ALL);
  const parents = new Map([[content, body]]);
  const durationPerCharacter = Math.min(13, 6000 / Math.max(1, content.textContent.length));
  const started = performance.now();
  let written = 0;
  body.setAttribute('aria-busy', 'true');
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const parent = parents.get(node.parentNode);
    if (node.nodeType !== Node.TEXT_NODE) {
      const copy = node.cloneNode(false);
      parent.append(copy);
      parents.set(node, copy);
      continue;
    }
    const output = document.createTextNode('');
    parent.append(output);
    let offset = 0;
    while (offset < node.length) {
      const budget = Math.floor((performance.now() - started) / durationPerCharacter) + 1 - written;
      if (budget <= 0) {
        await new Promise(resolve => setTimeout(resolve, 20));
        continue;
      }
      const chunk = node.data.slice(offset, offset + budget);
      output.appendData(chunk);
      offset += chunk.length;
      written += chunk.length;
    }
  }
  body.removeAttribute('aria-busy');
}

async function renderReply(container, reply, animate = false) {
  container.replaceChildren();
  const body = element('div', '', container);
  body.className = 'reply';
  const md = window.markdownit({ html: false, linkify: false }).disable(['image','link','autolink']);
  md.renderer.rules.text = (tokens, i) => md.utils.escapeHtml(tokens[i].content).replace(/\[(\d+)\]/g, (tag,id) => {
    const row = reply.sources[Number(id)-1];
    return row ? '<a class="citation" href="../' + md.utils.escapeHtml(row.url) + '">' + tag + '</a>' : '';
  });
  body.innerHTML = md.render(reply.answer);
  // A trailing citation on its own line duplicates the single source directly below.
  const last = body.lastElementChild;
  if (reply.sources.length === 1 && last?.matches('p') &&
      last.querySelector('.citation') && last.textContent.trim() === '[1]') last.remove();

  for (const title of body.querySelectorAll('p')) {
    const description = title.nextElementSibling;
    if (title.textContent.trim() === 'Completion Guardrail' && description?.matches('p')) {
      const note = document.createElement('aside');
      note.className = 'reply-note';
      title.before(note);
      note.append(title, description);
    }
  }
  if (animate) await typeAnswer(body);
  if (reply.sources.length) {
    const multiple = reply.sources.length > 1;
    const refs = element(multiple ? 'details' : 'footer', '', container);
    refs.className = 'sources';
    if (multiple) element('summary', 'Sources (' + reply.sources.length + ')', refs);
    else element('span', 'Source', refs);
    reply.sources.forEach((row,i) => {
      const link = element('a', (multiple ? '[' + (i+1) + '] ' : '') + row.title + (row.title !== row.heading ? ' · ' + row.heading : ''), refs);
      link.href = '../' + row.url;
    });
  }
  if (reply.follow_up_questions?.length) {
    element('p','Suggested questions',container).className = 'note';
    for (const followup of reply.follow_up_questions) {
      const button = element('button', followup, container);
      button.className = 'suggestion';
      button.onclick = () => ask(followup);
    }
  }
}

function referencesLastTurn(question) {
  return /\b(it|that|those|instead|shorter|simpler|summari[sz]e|example|mean by|explain again)\b|^(and |what about|why\??$)/i.test(question);
}

function guideLabelFor(guide) {
  return guide.calculated ? 'Commission calculation' : guide.verifiedProcedure ? 'Product approval steps' : 'Guide answer';
}

function publish(reply, label) {
  // Hook for the evaluation harness; undefined in production.
  window.evalPublish?.(reply, label);
}

form.onsubmit = async event => {
  event.preventDefault();
  const question = input.value.trim();
  if (!question || busy) return;
  busy = true;
  updateComposer();
  $('welcome').hidden = true;
  const card = element('article','',$('thread'));
  element('h2',question,card).className = 'question';
  const labelEl = element('p','',card);
  labelEl.className = 'answer-label';
  const container = element('div','',card);
  const thinking = element('div','',container);
  thinking.className = 'typing';
  thinking.append(element('span','',thinking), element('span','',thinking), element('span','',thinking));
  input.value = '';
  card.scrollIntoView({block:'start'});
  try {
    searchPromise ??= loadSearch().catch(error => { searchPromise = undefined; throw error; });
    const tools = await searchPromise;
    const previous = history.at(-1);
    const searchQuestion = question.replace(/(?:[?.!;,]\s*|\s+)(?:(?:please |just )?(?:give me|show me|answer (?:in|with)) (?:the |a )?(?:menu path and steps only|steps only|short answer|one sentence|simple terms))[.!?]*$/i, '').trim() || question;
    const guide = await retrieve(searchQuestion,previous,page,selected || pageTitle,tools);
    const followup = previous && referencesLastTurn(question);
    if (followup && !guide.sources.length && previous.sources.length &&
        /^(?:(?:can|could) you |please )?(?:make (?:it|that) (?:shorter|simpler)|summari[sz]e (?:it|that)|explain (?:it|that)(?: again| simply)?)\s*[?.!]*$/i.test(question.trim())) {
      guide.sources = previous.sources;
      guide.answer = previous.answer;
      guide.scope = previous.scope;
    }
    const label = guideLabelFor(guide);
    labelEl.textContent = label;
    await renderReply(container, guide, true);
    if (isNoAnswer(guide)) {
      const help = element('div', '', container);
      help.className = 'escalate';
      element('p', 'Need help from our support team?', help).className = 'note';
      const button = element('button', 'Chat with us on WhatsApp', help);
      button.className = 'suggestion wa-escalate';
      button.onclick = () => escalateToHuman(question);
      // Pre-fill the concierge message but leave the card closed so it never
      // covers the composer — the inline button and the floating pill both open it.
      escalateToHuman(question, { open: false });
    }
    publish(guide, label);
    history.push({ question, answer: guide.answer, heading: guide.sources[0]?.heading, scope: guide.scope, sources: guide.sources });
    $('status').textContent = '';
    // Progressive, on-device conversational polish when Chrome built-in AI is
    // available; the grounded guide answer already stands if it is not.
    if (!window.evalPublish && guide.sources.length && guide.scope !== 'features') {
      rephrase(guide.answer).then(text => { if (text && card.isConnected) renderReply(container, { ...guide, answer: text }); }).catch(() => {});
    }
  } catch {
    input.value = question;
    card.remove();
    $('status').textContent = 'The guides couldn’t load. Please try again.';
  } finally {
    busy = false;
    updateComposer();
  }
};
