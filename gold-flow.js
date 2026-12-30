/* The page around the phone for the two versions of the Gold flow. A: gold-a.html, the iPhone payment flow from Figma in our Gold sheet design.
   B: gold-b.html, our paywall flow in the live Equal Gold design. The phones report their screen with postMessage, and this page sends them back what to show. */
(() => {
  'use strict';
  const V = {
    a: { src: 'gold-a.html', name: 'Your flow, our design', line: 'Every iPhone payment screen from Figma, as a Gold sheet', txt: 'Gold at ₹249 a month, 7 free days, 14 free calls a week, paid through Apple. The steps and words are the ones in your Figma, with its gaps left as they are.' },
    b: { src: 'gold-b.html', name: 'Our flow, your design', line: 'Our paywall, drawn like the live Equal Gold screens', txt: '10 days, Plus, Pro and Business, 20 free calls a week, paid with UPI. The steps, words and prices are the ones in our Gold sheet.' }
  };
  const WHO = { pro: 'Professional', biz: 'Small business', flood: 'Too many calls' };
  const FLOW = { trig: ['The paywall opens', 'why', { both: '17 calls', calls: '16 calls', ins: '3 instructions', paused: 'Limit reached' }], pay: ['Plans', 'plan', { try: '10 days', plus: 'Plus', pro: 'Pro', biz: 'Business' }], chk: ['Checkout', 'pay', { auto: 'AutoPay', once: 'Pay once' }] };
  const $ = s => document.querySelector(s), frames = {}, ready = {}, info = {}, start = { a: 'plans', b: 'trig' }; let v = 'a', who = 'pro', done = false;
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const send = p => { if (ready[v]) frames[v].contentWindow.postMessage(v === 'a' ? { gset: p } : { pwset: p }, '*'); };
  const link = () => { try { history.replaceState(null, '', `#${v}-${info[v] ? (v === 'a' ? info.a.now.at : done ? 'paid' : info.b.now.k) : start[v]}`); } catch { } };
  function phone() {
    Object.entries(frames).forEach(([k, f]) => f.hidden = k !== v);
    if (!frames[v]) { const k = v, f = frames[k] = document.createElement('iframe'); f.title = `Phone: ${V[k].name}`; f.src = `${V[k].src}?clean=phone#${k === 'a' ? start.a : '92-' + (start.b === 'paid' ? 'chk' : start.b)}`; f.onload = () => { ready[k] = 1; if (k === 'b' && start.b === 'paid') send({ k: 'chk', paid: 1 }); }; $('#fit').prepend(f); }
    $('#opts').innerHTML = `<section><h2>Versions</h2><ul class="l">${Object.entries(V).map(([k, x]) => `<li class="opt ${k === v ? 'on' : ''}"><button type="button" data-v="${k}" aria-pressed="${k === v}"><img src="assets/paywall/gold/t-${k}.webp" alt=""><span><b>${x.name}</b><small>${x.line}</small></span></button></li>`).join('')}</ul></section>`;
    $('#txt').textContent = V[v].txt; left();
  }
  function left() {
    const m = info[v]; if (!m) return; const n = m.now; let H = '', extra = '';
    const row = (on, key, name, L, a, val) => `<li class="step ${on ? 'on' : ''}"><button type="button" data-step="${esc(key)}" ${L.length ? `aria-expanded="${on}"` : ''}>${name}</button>${on && L.length ? `<div class="sub">${L.map(([k, t]) => `<button type="button" data-${a}="${k}" aria-pressed="${k === val}">${t}</button>`).join('')}</div>` : ''}</li>`;
    if (v === 'a') {
      const g = Object.keys(m.list).find(k => m.list[k].some(x => x[0] === n.at)), it = m.list[g].find(x => x[0] === n.at), mine = m.mine[n.at];
      H = Object.entries(m.list).map(([k, L]) => row(k === g, k, k, L, 'at', n.at)).join('');
      extra = `<div class="note"><span class="tagl">${it[3]}</span><h3>${it[1]}</h3><p>${it[2]}</p>${mine ? `<h3>Not in your Figma</h3><p>${mine}</p>` : ''}</div>`;
    } else {
      H = Object.entries(FLOW).map(([k, [name, a, L]]) => row(!done && k === n.k, k, name, Object.entries(L).filter(([i]) => !(i === 'biz' && n.who !== 'biz') && !(i === 'auto' && n.plan === 'try')), a, n[a])).join('') + row(done, 'paid', 'Payment done', [], '', '');
      extra = `<div class="set"><label>Person<select data-sel="who">${Object.entries(WHO).map(([k, x]) => `<option value="${k}" ${k === n.who ? 'selected' : ''}>${x}</option>`).join('')}</select></label></div><div class="note"><ul>${(done ? ['The dots join into the logo, then the crowned robot takes its place.'] : m.tips).map(t => `<li>${t}</li>`).join('')}</ul></div>`;
    }
    const f = document.activeElement && document.activeElement.closest('#left') ? document.activeElement.dataset : null, k = f && Object.keys(f)[0];
    $('#left').innerHTML = `<h2>Screen</h2><ol class="steps">${H}</ol>${extra}`; if (k) { const e = $(`#left [data-${k}="${CSS.escape(f[k])}"]`); if (e) e.focus({ preventScroll: true }); }
    link();
  }
  const pick = k => { v = k; phone(); };
  const along = d => { if (!info[v]) return; if (v === 'a') { const L = Object.values(info.a.list).flat().map(x => x[0]); send({ at: L[(L.indexOf(info.a.now.at) + d + L.length) % L.length] }); } else { const L = [...Object.keys(FLOW), 'paid']; to(L[(L.indexOf(done ? 'paid' : info.b.now.k) + d + 4) % 4]); } };
  const to = k => { if (k === 'paid') send({ k: 'chk', paid: 1 }); else send({ k }); };
  const every = on => { const a = $('#all'); a.hidden = !on; a.innerHTML = on ? `<iframe title="All screens" src="${V[v].src}?all&who=${who}#${v === 'b' ? '92-trig' : ''}"></iframe>` : ''; if (!on) $('#every').focus({ preventScroll: true }); };
  const key = k => { if (k === 'Escape') return every(0); if (!$('#all').hidden) return; if (k === 'ArrowDown' || k === 'ArrowUp') pick(v === 'a' ? 'b' : 'a'); if (k === 'ArrowRight') along(1); if (k === 'ArrowLeft') along(-1); };
  addEventListener('message', e => {
    const m = e.data; if (!m || !m.pw) return; const all = $('#all iframe'), inAll = all && all.contentWindow === e.source, from = Object.keys(frames).find(k => frames[k].contentWindow === e.source); if (!inAll && !from) return;
    if (m.key) return key(m.key); if (m.close) return every(0); if (m.pick) { every(0); return v === 'a' ? send({ at: m.pick.at }) : to(m.pick.k); }
    if (m.done && from === 'b') { done = true; return left(); } if (inAll || !m.now) return; info[from] = m; if (from === 'b') { done = false; who = m.now.who; } if (from === v) left();
  });
  document.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.v) pick(d.v); else if (d.step) v === 'a' ? send({ at: info.a.list[d.step][0][0] }) : to(d.step); else if (d.at) send({ at: d.at }); else if (d.why) send({ why: d.why }); else if (d.plan) send({ plan: d.plan }); else if (d.pay) send({ pay: d.pay }); else if (b.id === 'every') every(1); });
  document.addEventListener('change', e => { if (e.target.dataset.sel) send({ who: e.target.value }); });
  document.addEventListener('keydown', e => { if (e.target.tagName === 'SELECT' || !(e.key.startsWith('Arrow') || e.key === 'Escape')) return; e.preventDefault(); key(e.key); });
  const fit = () => { const m = $('.mid'), wide = innerWidth > 1000; $('#fit').style.setProperty('--k', wide ? Math.max(.5, Math.min(1.15, (innerHeight - 72) / 852, (m.clientWidth - 60) / 393)) : Math.min(1, (innerWidth - 76) / 393)); };
  addEventListener('resize', fit); fit();
  const h = location.hash.match(/^#([ab])-(\w+)$/); if (h) { v = h[1]; start[v] = h[2] in FLOW || h[2] === 'paid' || v === 'a' ? h[2] : 'trig'; } phone();
})();
