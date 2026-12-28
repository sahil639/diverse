/* Screen 2, Options 1 to 4: change what Equal will say. The words are edited in the message itself, the iPhone keyboard (glass.js) comes up,
   and the message moves up so the words and Save response stay above it. Return, Save response or a tap outside saves. Escape goes back */
(() => {
  'use strict';
  const BTN = '.slot .k-pre :is([data-edit17],[data-vedit],[data-edit],[data-medit])', TOP = 542; // TOP: the message ends here, just above the keyboard
  const $ = (s, r) => r.querySelector(s); let now = null; // { b: button, p: words, scr, box: the message, was: the words before }
  const kb = () => window.EQ_GLASS.kb;
  function place() { let y = now.box.offsetHeight, e = now.box; while (e && e !== now.scr) { y += e.offsetTop; e = e.offsetParent; } now.box.style.translate = `0 ${Math.min(0, TOP - y)}px`; }
  const caps = () => kb().shift($('.g-kb', now.scr), !now.p.textContent.trim() || /[.!?]\s$/.test(now.p.textContent));
  const label = (b, on) => { b.setAttribute('aria-pressed', on); const s = $('span', b); if (s) s.textContent = on ? 'Save response' : 'Edit response'; };
  function open(b) {
    const scr = b.closest('.scr'), p = $('[data-greet]', scr); if (!$('.g-kb', scr)) scr.insertAdjacentHTML('beforeend', kb().html());
    now = { b, p, scr, box: p.closest('.vn17,.v-draft,.g-card,.m-card'), was: p.textContent }; p.textContent = now.was.trim().replace(/^“|”$/g, ''); label(b, true); void scr.offsetWidth; scr.classList.add('editing');
    p.contentEditable = 'plaintext-only'; p.inputMode = 'none'; p.focus({ preventScroll: true }); getSelection().selectAllChildren(p); getSelection().collapseToEnd(); caps(); place();
  }
  function close(keep = true) {
    if (!now) return; const { b, p, scr, box, was } = now; const t = p.textContent.trim(); p.textContent = !keep || !t ? was : `“${t.replace(/^“|”$/g, '')}”`; // no quote marks while typing. An empty message goes back to the old words
    p.removeAttribute('contenteditable'); p.blur(); label(b, false); scr.classList.remove('editing'); box.style.translate = ''; now = null;
  }
  function key(k) {
    const el = $('.g-kb', now.scr), up = el.classList.contains('up');
    if (k === 'send') { close(); return; } if (k === 'shift') { kb().shift(el, !up); return; } if (k === 'num') { el.classList.toggle('num'); kb().keysIn(el); return; }
    if (document.activeElement !== now.p) { now.p.focus({ preventScroll: true }); getSelection().selectAllChildren(now.p); getSelection().collapseToEnd(); }
    if (k === 'del') document.execCommand('delete'); else document.execCommand('insertText', false, up ? k.toUpperCase() : k);
  }
  addEventListener('mousedown', e => { if (now && e.target.closest('.g-kb')) e.preventDefault(); }, true); // the cursor stays in the words
  addEventListener('click', e => {
    if (now && !now.p.isConnected) now = null; const t = e.target.closest ? e.target : null, b = t && t.closest(BTN), stop = () => e.stopImmediatePropagation();
    if (b) { stop(); if (now) close(); else open(b); return; } if (!now || !t) return;
    if (t.closest('.g-kb')) { stop(); const k = t.closest('[data-key]'); if (k) key(k.dataset.key); } else if (!now.box.contains(t)) close();
  }, true);
  addEventListener('input', e => { if (now && e.target === now.p) { caps(); place(); } }, true);
  addEventListener('keydown', e => { if (!now || e.target !== now.p) return; if (e.key === 'Enter') { e.preventDefault(); close(); } else if (e.key === 'Escape') close(false); }, true);
})();
