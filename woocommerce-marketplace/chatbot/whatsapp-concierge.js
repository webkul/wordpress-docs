// "Talk to Sushil" WhatsApp concierge — a faithful copy of the widget on
// sandbox.wcdemo.webkul.com. A floating pill (bottom-right) expands a small chat
// card whose form opens WhatsApp (api.whatsapp.com/send) with a message
// pre-filled. Starts collapsed; the pill toggles it, the X and Esc close it.

const WA_ICON = '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"></path></svg>';
// Self-hosted next to this module (shipped under /chatbot/) — no cross-site fetch.
const AVATAR = new URL('./sushil.png', import.meta.url).href;

const MARKUP = `
  <section class="wk-wa-chat" id="wk-wa-chat" role="dialog" aria-label="Talk to Sushil" hidden>
    <div class="wk-wa-chat-head">
      <span class="wk-wa-pill-av"><img src="${AVATAR}" alt="" width="42" height="42"></span>
      <div class="wk-wa-chat-who">
        <span class="wk-wa-chat-name">Sushil</span>
        <span class="wk-wa-chat-status">online · typically replies in 5 min</span>
      </div>
      <button type="button" class="wk-wa-chat-x" aria-label="Close chat">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>
      </button>
    </div>
    <div class="wk-wa-chat-body">
      <div class="wk-wa-bubble">Hi, how can I help you with your demo?</div>
    </div>
    <form class="wk-wa-chat-send" action="https://api.whatsapp.com/send" method="get" target="_blank" rel="noopener">
      <input type="hidden" name="phone" value="919015978797">
      <input type="hidden" name="type" value="phone_number">
      <input type="hidden" name="app" value="">
      <input type="hidden" name="utm_source" value="">
      <label>
        <input type="text" aria-label="Type your own question" name="text" value="Hi Sushil, I have a question about the WooCommerce Multi Vendor Marketplace demo." required pattern=".*\\S.*" maxlength="300" placeholder="Type your own question…" autocomplete="off"></label>
      <button type="submit" aria-label="Send on WhatsApp"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4l17.45-7.48a1 1 0 0 0 0-1.84L3.4 3.6a.99.99 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z"></path></svg></button>
    </form>
    <div class="wk-wa-chat-foot"><svg width="12" height="12" viewBox="0 0 24 24" fill="#128C4A" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"></path></svg>Continues in WhatsApp · a real person, no bots</div>
  </section>
  <button type="button" class="wk-wa-pill" aria-label="Talk to Sushil" aria-expanded="false" aria-controls="wk-wa-chat">
    <span class="wk-wa-pill-av"><img src="${AVATAR}" alt="" width="48" height="48">
      <span class="wk-wa-pill-wa">${WA_ICON}</span></span>
    <span class="wk-wa-pill-label">Talk to Sushil</span>
  </button>`;

export function mountWhatsappConcierge(doc = document, { autoOpenDelay = 0 } = {}) {
  if (doc.querySelector('.wk-wa-concierge')) return null;
  const root = doc.createElement('div');
  root.className = 'wk-wa-concierge';
  root.innerHTML = MARKUP;
  doc.body.append(root);
  const view = doc.defaultView || globalThis;

  // Attribution reflects wherever this is actually deployed (e.g. wpdoc.webkul.com),
  // not a hardcoded host. Falls back to empty when there is no hostname.
  const utm = root.querySelector('input[name="utm_source"]');
  if (utm) utm.value = view.location?.hostname || '';

  const pill = root.querySelector('.wk-wa-pill');
  const chat = root.querySelector('.wk-wa-chat');
  const closeBtn = root.querySelector('.wk-wa-chat-x');

  const setOpen = (open, { focus = true } = {}) => {
    chat.hidden = !open;
    pill.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open && focus) chat.querySelector('input[name="text"]')?.focus();
  };
  pill.addEventListener('click', () => setOpen(chat.hidden));
  closeBtn.addEventListener('click', () => { setOpen(false); pill.focus(); });
  doc.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !chat.hidden) { setOpen(false); pill.focus(); }
  });

  // Homepage greeting: pop the card open once, after a short delay, using the
  // built-in WhatsApp-style open animation. Once per browser session, and never
  // steals focus. A later visit (sessionStorage flag) or a manual close won't retrigger.
  if (autoOpenDelay > 0) {
    let greeted = false;
    try { greeted = view.sessionStorage?.getItem('wk-wa-greeted') === '1'; } catch {}
    if (!greeted) {
      view.setTimeout(() => {
        if (chat.hidden) setOpen(true, { focus: false });
        try { view.sessionStorage?.setItem('wk-wa-greeted', '1'); } catch {}
      }, autoOpenDelay);
    }
  }
  return root;
}
