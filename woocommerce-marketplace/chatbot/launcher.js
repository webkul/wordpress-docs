import { chatContextHash } from './launcher-url.js';
import { mountWhatsappConcierge } from './whatsapp-concierge.js';

// Mounts the "Ask AI" assistant as a right-docked drawer on the documentation
// pages. The trigger lives in the "On this page" rail (with a floating fallback
// for pages/screens without the rail); the chatbot itself runs unchanged inside
// an iframe. Opening slides the drawer in from the right. Also mounts the
// "Talk to Sushil" WhatsApp concierge (bottom-right).

const home = new URL('./', import.meta.url);
const site = new URL('../', home);

for (const sheet of ['./launcher.css', './whatsapp-concierge.css']) {
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = new URL(sheet, home).href;
  document.head.append(style);
}

// The live-agent WhatsApp concierge is independent of the Ask AI drawer. On the
// site homepage it greets by auto-opening after 2s (once per session).
const atHome = () => location.pathname.replace(/index\.html$/, '').replace(/\/$/, '') === site.pathname.replace(/\/$/, '');
mountWhatsappConcierge(document, { autoOpenDelay: atHome() ? 2000 : 0 });

const ASSISTANT_ICON = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
  <g stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
    <rect x="4" y="7" width="16" height="13" rx="4.5"/>
    <path d="M12 7V4M2 12v3m20-3v3m-12 1.5q2 1.5 4 0"/>
  </g>
  <g fill="currentColor"><circle cx="12" cy="3.5" r="1.5"/><circle cx="9" cy="12.5" r="1.3"/><circle cx="15" cy="12.5" r="1.3"/></g>
</svg>`;
const LAYERED_CHAT_ICON = `<svg viewBox="0 0 32 32" width="32" height="32" fill="none" aria-hidden="true">
  <path fill="var(--chat-back)" d="M3 6.5A3.5 3.5 0 0 1 6.5 3h12A3.5 3.5 0 0 1 22 6.5v8a3.5 3.5 0 0 1-3.5 3.5H10l-5 4v-5A3.5 3.5 0 0 1 3 14z"/>
  <path fill="var(--chat-front)" d="M10 13a4 4 0 0 1 4-4h11a4 4 0 0 1 4 4v8a4 4 0 0 1-3 3.9V29l-5.5-4H14a4 4 0 0 1-4-4z"/>
  <path fill="white" d="M19.5 11.8c.7 3.1 1.7 4.1 4.7 4.9-3 .8-4 1.8-4.7 4.9-.8-3.1-1.8-4.1-4.8-4.9 3-.8 4-1.8 4.8-4.9Z"/>
</svg>`;
const SPARK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2l1.7 4.6L18.3 8.3l-4.6 1.7L12 14.6l-1.7-4.6L5.7 8.3l4.6-1.7L12 2Zm6.5 11 .9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9.9-2.4Z"/></svg>';

// Current page + selection, passed to the chatbot so it can ground on context.
function contextHash() {
  return chatContextHash({
    pathname: location.pathname,
    sitePath: site.pathname,
    selection: window.getSelection()?.toString() || '',
  });
}

// ---- The drawer (built once, reused) ----
const backdrop = document.createElement('div');
backdrop.className = 'ai-drawer-backdrop';
backdrop.hidden = true;

const drawer = document.createElement('aside');
drawer.className = 'ai-drawer';
drawer.setAttribute('role', 'dialog');
drawer.setAttribute('aria-modal', 'true');
drawer.setAttribute('aria-label', 'Ask AI');
drawer.hidden = true;
drawer.innerHTML = `
  <header class="ai-drawer__head">
    <p class="ai-drawer__title"><span class="ai-drawer__spark">${ASSISTANT_ICON}</span>Ask AI</p>
    <div class="ai-drawer__actions">
      <button type="button" class="ai-drawer__expand" aria-label="Expand" aria-pressed="false" title="Expand">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5"/></svg>
      </button>
      <button type="button" class="ai-drawer__close" aria-label="Close">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
      </button>
    </div>
  </header>
  <div class="ai-drawer__body"></div>`;

const body = drawer.querySelector('.ai-drawer__body');
let frame;
let lastFocused = null;

function ensureFrame() {
  const href = home.href + '#' + contextHash();
  if (frame?.dataset.src !== href) {
    frame?.remove();
    frame = document.createElement('iframe');
    frame.className = 'ai-drawer__frame';
    frame.title = 'Marketplace documentation chat';
    frame.src = href;
    frame.dataset.src = href;
    body.append(frame);
  }
}

function openDrawer() {
  lastFocused = document.activeElement;
  ensureFrame();
  backdrop.hidden = false;
  drawer.hidden = false;
  // Next frame so the slide-in transition runs from the off-screen state.
  requestAnimationFrame(() => {
    backdrop.classList.add('is-open');
    drawer.classList.add('is-open');
  });
  document.documentElement.classList.add('ai-drawer-lock');
  drawer.querySelector('.ai-drawer__close').focus();
}

function closeDrawer() {
  backdrop.classList.remove('is-open');
  drawer.classList.remove('is-open');
  document.documentElement.classList.remove('ai-drawer-lock');
  const done = () => { backdrop.hidden = true; drawer.hidden = true; drawer.removeEventListener('transitionend', done); };
  drawer.addEventListener('transitionend', done);
  setTimeout(done, 360); // fallback if transitionend doesn't fire (reduced motion)
  lastFocused?.focus?.();
}

drawer.querySelector('.ai-drawer__close').addEventListener('click', closeDrawer);
backdrop.addEventListener('click', closeDrawer);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !drawer.hidden) closeDrawer();
});

const expandBtn = drawer.querySelector('.ai-drawer__expand');
expandBtn.addEventListener('click', () => {
  const wide = drawer.classList.toggle('ai-drawer--wide');
  expandBtn.setAttribute('aria-pressed', wide ? 'true' : 'false');
  expandBtn.setAttribute('aria-label', wide ? 'Collapse' : 'Expand');
});

document.body.append(backdrop, drawer);

// ---- Triggers ----
function makeTrigger(className, icon = SPARK) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.setAttribute('aria-haspopup', 'dialog');
  button.innerHTML = `<span class="ai-trigger__spark">${icon}</span><span class="ai-trigger__label">Ask AI</span>`;
  button.addEventListener('click', openDrawer);
  return button;
}

// Floating fallback (bottom-left) for pages without the rail. Not on the
// homepage — there the "Ask AI" button beside "Browse all articles" is the only one.
const fab = makeTrigger('ai-trigger ai-trigger--fab');
document.body.append(fab);
const compactRail = matchMedia('(max-width: 1359.98px)');
const headerTrigger = makeTrigger('ai-trigger ai-trigger--header', LAYERED_CHAT_ICON);

// Preferred placement: top of the "On this page" rail footer. The rail is built
// by the theme after hydration and rebuilt on SPA navigation, so watch for it
// and (re)insert the card, hiding the floating fallback while the rail trigger
// is on screen.
function placeRailTrigger() {
  const footer = document.querySelector('.doc-page-toc__footer');
  const navItems = document.querySelector('.vp-navbar .vp-navbar-items-wrapper > .vp-navbar-items');
  const showInHeader = !atHome() && compactRail.matches && navItems;
  if (showInHeader) {
    if (navItems.nextElementSibling !== headerTrigger) navItems.after(headerTrigger);
  } else {
    headerTrigger.remove();
  }
  fab.classList.toggle('is-hidden', Boolean(atHome() || showInHeader || (footer && !compactRail.matches)));
  if (!footer) return;
  if (!footer.querySelector('.ai-trigger--rail')) {
    footer.prepend(makeTrigger('ai-trigger ai-trigger--rail wk-aside-card', LAYERED_CHAT_ICON));
  }
}

// Homepage only: an "Ask AI" button next to "Browse all articles" in the guides
// section header. The two are grouped so they sit together on the right.
function placeHomeTrigger() {
  if (!atHome()) return;
  const all = document.querySelector('.all-articles');
  if (!all || all.closest('.ai-home-actions')) return;
  const group = document.createElement('div');
  group.className = 'ai-home-actions';
  all.replaceWith(group);
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ai-home-btn';
  button.setAttribute('aria-haspopup', 'dialog');
  button.innerHTML = `${LAYERED_CHAT_ICON}Ask AI`;
  button.addEventListener('click', openDrawer);
  group.append(all, button);
}

function placeTriggers() { placeRailTrigger(); placeHomeTrigger(); }
placeTriggers();
compactRail.addEventListener('change', placeTriggers);
new MutationObserver(placeTriggers).observe(document.body, { childList: true, subtree: true });
