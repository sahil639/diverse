/* Weak network and no signal, on top of the real screens of Options 1 to 4 (28 Dec). Styles are in net.css.
   The screens are the same as the normal ones. Lite is also for low-end phones, so nothing moves: EQ_STILL tells every animation to draw its resting picture once.
   Lite       no animation, messages appear as whole lines, and a voice note is fetched when it is tapped
   No signal  a photo that is not on the phone becomes a letter, messages wait, and a call to Mom starts when the signal is back */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg', got = new Set(); let mode = 'full', queue = [], call = null;

  /* ---------- photos: a letter when the photo is missing. The first letter of the name ---------- */
  const PEOPLE = { 'friend-a': 'R', 'friend-b': 'A', 'friend-c': 'S', 'loved-a': 'V', 'loved-b': 'K', 'loved-c': 'P' }; // example names
  const PHOTO = '.phone :is(.pic,.orb-ph,.trio,.v-face) img, .phone svg image';
  const src = el => el.getAttribute('src') || el.getAttribute('href') || '';
  const letter = el => { const who = src(el).match(/people\/([\w-]+)\./); if (who) return PEOPLE[who[1]] || '?'; const own = el.closest('.k-home') && !el.closest('[data-to]') && !el.closest('eq-connect,eq-orbit'); return own ? 'A' : 'M'; }; // A is Ashish, on his own tab
  const make = (n, at) => { const e = document.createElementNS(NS, n); Object.entries(at).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
  function swap(el) {
    if (el.hasAttribute('data-noph')) return; el.setAttribute('data-noph', ''); let box, x = 50, y = 50, r = 50;
    if (el.localName === 'image') { const c = el.parentNode.querySelector('circle'); box = make('g', { class: 'net-l' }); if (c) { x = +c.getAttribute('cx') || 0; y = +c.getAttribute('cy') || 0; r = +c.getAttribute('r'); } } else box = make('svg', { class: 'net-l', viewBox: '0 0 100 100', 'aria-hidden': 'true' });
    const t = make('text', { x, y: y + r * .33, 'font-size': r * .94, 'text-anchor': 'middle' }); t.textContent = letter(el); box.append(t); el.after(box);
  }
  const back = el => { el.removeAttribute('data-noph'); const l = el.nextElementSibling; if (l && l.matches('.net-l')) l.remove(); };
  addEventListener('error', e => { const el = e.target; if (el.matches && el.matches(PHOTO)) { el.setAttribute('data-bad', ''); swap(el); } }, true); // a photo that really fails, in any mode

  function dress(root = document) {
    $$(PHOTO, root).forEach(el => mode === 'off' || el.hasAttribute('data-bad') ? swap(el) : el.hasAttribute('data-noph') && back(el));
    $$('.sb svg:not(:has(.net-g))', root).forEach(s => { const g = make('text', { class: 'net-g', x: 22, y: 12.8 }); g.textContent = '2G'; s.append(g); });
    $$('.k-call', root).forEach(s => { if ($('.net-st', s)) return; const t = $('[data-clk]', s) || $('[data-time]', s); if (t) t.insertAdjacentHTML('afterend', `<span class="net-st">${t.matches('[data-clk]') ? ' · ' : ''}No signal</span>`); });
  }

  /* ---------- a short note under the status bar, then it leaves ---------- */
  let gone = 0;
  function toast(t) { const box = $('.slot.on .phone>.in'); $$('.net-toast').forEach(x => x.remove()); clearTimeout(gone); if (!box || mode === 'full' && !t) return; const n = document.createElement('p'); n.className = 'net-toast'; n.setAttribute('role', 'status'); n.textContent = t; box.append(n); gone = setTimeout(() => n.remove(), 3400); }

  const seen = el => !!el && el.checkVisibility({ opacityProperty: true, visibilityProperty: true }); // the chat already says it, so no note is needed

  /* ---------- a message: sent now, or kept until the signal is back ---------- */
  function send(f, el) {
    if (mode !== 'off') { f(); return; } if (el) (el.matches('.m-ln') ? $('p', el) : el).insertAdjacentHTML('beforeend', '<small class="net-wait">Waiting for signal</small>'); queue.push(() => { if (el) $$('.net-wait', el).forEach(x => x.remove()); if (!el || el.isConnected) f(); }); if (!seen(el)) toast('No signal. Your message will send later.');
  }

  // what cannot work without a signal says so. Everything else goes on as usual
  document.addEventListener('click', e => {
    const b = mode !== 'full' && e.target.closest && e.target.closest('.slot button'); if (!b) return; const halt = () => { e.preventDefault(); e.stopImmediatePropagation(); };
    if ('play' in b.dataset) {
      const p = b.closest('.pl'), id = p.dataset.secs; if (got.has(id)) return; halt(); if (mode === 'off') { toast('No signal. This voice note loads when it’s back.'); return; } if (p.dataset.wait) return;
      const t = $('.pt', p), was = t.textContent; p.dataset.wait = 1; t.textContent = 'Loading'; setTimeout(() => { delete p.dataset.wait; t.textContent = was; got.add(id); if (b.isConnected) b.click(); }, 900); return;
    }
    if (mode !== 'off') return;
    if (b.closest('.k-pre') && b.matches('[data-to=call],[data-ring],[data-ringm]') && !/Cancel/.test(b.textContent)) { halt(); call = b; toast('No signal. Equal will call Mom when it’s back.'); }
    else if ('join' in b.dataset) { halt(); toast('No signal. You can join when it’s back.'); }
    else if (b.dataset.extra && b.closest('.s18') && !seen($('.g-chat', b.closest('.scr')))) toast('No signal. Your message will send later.');
  }, true);

  // animations started from code jump straight to their end
  const run = Element.prototype.animate; Element.prototype.animate = function (...a) { const an = run.apply(this, a); if (window.EQ_STILL && this.closest('.phone')) { try { an.finish(); } catch { an.cancel(); } } return an; };

  window.EQ_NET = {
    get mode() { return mode; }, get off() { return mode === 'off'; }, calm: ms => mode === 'full' ? ms : 0, get still() { return mode !== 'full'; }, dress, toast, send,
    set(m) {
      const was = mode; mode = m; window.EQ_STILL = m !== 'full'; dress(); if (m !== 'off' || !seen($('.slot.on .k-call :is([data-talk],[data-tx])'))) toast(m === 'lite' ? was === 'off' ? 'Signal is back, but weak. Lite mode is on.' : 'Weak network. Lite mode is on.' : m === 'off' ? 'No signal. Your messages will send later.' : ''); if (m === 'full') $$('.net-toast').forEach(x => x.remove());
      if (was === 'off' && m !== 'off') { const q = queue, c = call; queue = []; call = null; q.forEach(f => f()); if (c && c.isConnected && c.offsetParent) setTimeout(() => c.click(), 700); }
    },
    leave() { call = null; },
    watch() { const o = new MutationObserver(() => dress()); ['#phones', '#bth'].forEach(q => o.observe($(q), { childList: true, subtree: true })); }
  };
})();
