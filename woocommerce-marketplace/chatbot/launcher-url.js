// Builds the hash the launcher appends to the chatbot URL so the assistant opens
// with context: the current guide page and any text the reader has selected.
// Pure (no DOM) so it is unit-testable; the launcher supplies live values.
export function chatContextHash({ pathname = '', sitePath = '/', selection = '' } = {}) {
  const params = new URLSearchParams();
  if (pathname.startsWith(sitePath)) params.set('page', pathname.slice(sitePath.length));
  const text = String(selection ?? '').trim().slice(0, 500);
  if (text) params.set('selection', text);
  return params.toString();
}
