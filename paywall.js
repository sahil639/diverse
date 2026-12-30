/* The page around the paywall phone. Right: the styles, each with its variations. Left: the controls of the screen on the phone.
   The phone is another page in a frame: paywall-flow.html (three screens, 9 styles) or paywall-chat.html (Familiar chat, 24 states).
   TO ADD A VARIATION: add a line to `vars` of its style. src 'flow' takes o, the style's number in paywall-flow.js. A new page needs a line in SRC,
   and has to send and read the same messages as paywall-chat.js (search for "pwset"). */
(() => {
  'use strict';
  const SRC = { flow: 'paywall-flow.html', chat: 'paywall-chat.html' };
  const STYLES = [
    { set: 'Current', id: '1', name: 'Familiar chat', line: 'Equal talks, you reply', img: 'chat', vars: [{ name: 'One thread', line: 'Every state, start to renewal', src: 'chat' }, { name: 'Three screens', line: 'The first version', src: 'flow', o: 1 }, { name: 'Status updates', src: 'flow', o: 11 }, { name: 'Call list', src: 'flow', o: 12 }] },
    { set: 'Current', id: '2', name: 'Liquid glass', line: 'A lens you slide', vars: [{ name: 'Glass lens', src: 'flow', o: 2 }, { name: 'Jar of calls', src: 'flow', o: 21 }, { name: 'Glass tiles', src: 'flow', o: 22 }] },
    { set: 'Current', id: '3', name: 'Voice in chat', line: 'Equal says it out loud', vars: [{ name: 'Talking orb', src: 'flow', o: 3 }, { name: 'Equal calls you', src: 'flow', o: 31 }, { name: 'Week player', src: 'flow', o: 32 }] },
    { set: 'Current', id: '4', name: 'Voice glow', line: 'Dark, lit by your calls', vars: [{ name: 'Call bars', src: 'flow', o: 4 }, { name: 'Light ring', src: 'flow', o: 41 }, { name: 'Horizon', src: 'flow', o: 42 }] },
    { set: 'Archived', id: '5', name: 'Morning sky', line: 'The week is a day', vars: [{ name: 'Moving sun', src: 'flow', o: 5 }, { name: 'Up in the air', src: 'flow', o: 51 }, { name: 'Evening stars', src: 'flow', o: 52 }] },
    { set: 'Archived', id: '6', name: 'Big cards', line: 'One idea per card', vars: [{ name: 'Card deck', src: 'flow', o: 6 }, { name: 'Colour bands', src: 'flow', o: 61 }, { name: 'Scratch card', src: 'flow', o: 62 }] },
    { set: 'Archived', id: '7', name: 'Night signal', line: 'A board of small lights', vars: [{ name: 'Light board', src: 'flow', o: 7 }, { name: 'Station board', src: 'flow', o: 71 }, { name: 'Week in lights', src: 'flow', o: 72 }] },
    { set: 'Archived', id: '8', name: 'Night glass', line: 'Dark glass over leaves', vars: [{ name: 'Tilting glass', src: 'flow', o: 8 }, { name: 'Crystal cave', src: 'flow', o: 81 }, { name: 'Living room', src: 'flow', o: 82 }] },
    { set: 'Equal today', id: '0', name: 'Equal today', line: 'The base to compare with', vars: [{ name: 'Gold sheet', src: 'flow', o: 0 }, { name: 'Gold coin', src: 'flow', o: 90 }, { name: 'Card on Home', src: 'flow', o: 91 }] }
  ];
  const WHO = { pro: 'Professional', biz: 'Small business', flood: 'Too many calls' };
  // the three screens of paywall-flow.html, and what can change on each
  const FLOW = { trig: ['The paywall opens', 'why', { both: '17 calls', calls: '16 calls', ins: '3 instructions', paused: 'Limit reached' }], pay: ['Plans', 'plan', { try: '10 days', plus: 'Plus', pro: 'Pro', biz: 'Business' }], chk: ['Checkout', 'pay', { auto: 'AutoPay', once: 'Pay once' }] };
  const STEP = { trig: 'open', pay: 'plans', chk: 'chk' }, BACK = g => g === 'The paywall opens' ? 'trig' : g === 'Plans' ? 'pay' : 'chk';

  const $ = s => document.querySelector(s), st = { s: STYLES[0], v: 0, who: 'pro' }, frames = {}, ready = {}; let info = null, step = 'trig';
  const cur = () => st.s.vars[st.v], send = p => { const f = frames[cur().src]; if (ready[cur().src]) f.contentWindow.postMessage({ pwset: p }, '*'); };
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  function phone(extra = {}) { // show the chosen variation at the same step of the flow, so styles are easy to compare
    const c = cur(); info = null; Object.entries(frames).forEach(([k, f]) => f.hidden = k !== c.src);
    const first = c.src === 'flow' ? { o: c.o, k: step, who: st.who, fresh: 1, ...extra } : { at: STEP[step], who: st.who, ...extra };
    if (!frames[c.src]) { const f = frames[c.src] = document.createElement('iframe'); f.title = 'Phone'; f.src = `${SRC[c.src]}?clean=phone&who=${st.who}#${c.src === 'flow' ? `${c.o}-${step}` : first.at}`; f.onload = () => { ready[c.src] = 1; if (cur().src === c.src) send({ ...(cur().src === 'flow' ? { o: cur().o, k: step } : {}), ...extra, ...(extra.why || extra.plan || cur().o !== c.o ? { fresh: 1 } : {}) }); }; $('#fit').prepend(f); } else send(first);
    right(); link();
  }
  const link = () => { try { history.replaceState(null, '', `#${st.s.id}-${st.v + 1}-${info && info.pw === 'chat' ? info.now.at : step}`); } catch { } };
  const pick = (id, v = 0) => { st.s = STYLES.find(s => s.id === id) || STYLES[0]; st.v = Math.min(v, st.s.vars.length - 1); phone(); };

  function right() {
    const sets = [...new Set(STYLES.map(s => s.set))];
    $('#opts').innerHTML = sets.map(g => `<section><h2>${g}</h2><ul class="l">${STYLES.filter(s => s.set === g).map(s => { const on = s === st.s; return `<li class="opt ${on ? 'on' : ''}"><button type="button" data-s="${s.id}" aria-pressed="${on}"><img src="assets/paywall/flow/t-${s.img || s.id}.webp" alt=""><span><b>${s.name}</b><small>${s.line}</small></span></button>${on && s.vars.length > 1 ? `<div class="vars">${s.vars.map((v, i) => `<button type="button" data-v="${i}" aria-pressed="${i === st.v}"><b>${v.name}</b>${v.line ? `<small>${v.line}</small>` : ''}</button>`).join('')}</div>` : ''}</li>`; }).join('')}</ul></section>`).join('');
    const o = $('.opt.on'); if (o) { const box = innerWidth > 1000 ? $('.styles') : $('#opts'), a = o.getBoundingClientRect(), b = box.getBoundingClientRect(); const foot = b.bottom - 90; if (a.top < b.top) box.scrollTop += a.top - b.top - 60; else if (a.bottom > foot) box.scrollTop += Math.min(a.bottom - foot, a.top - b.top - 20); if (a.right > b.right || a.left < b.left) box.scrollLeft += a.left - b.left - 16; }
  }
  function left() {
    if (!info) return; const n = info.now, chat = info.pw === 'chat'; let H = '', g = '';
    const row = (on, key, name, L, a, val) => `<li class="step ${on ? 'on' : ''}"><button type="button" data-step="${esc(key)}" aria-expanded="${on}">${name}</button>${on ? `<div class="sub">${L.map(([k, t]) => `<button type="button" data-${a}="${k}" aria-pressed="${k === val}">${t}</button>`).join('')}</div>` : ''}</li>`;
    if (chat) { g = Object.keys(info.states).find(k => info.states[k].some(x => x[0] === n.at)); step = BACK(g); H = Object.entries(info.states).map(([k, L]) => row(k === g, k, k, L, 'at', n.at)).join(''); }
    else { step = n.k; H = Object.entries(FLOW).map(([k, [name, a, L]]) => row(k === n.k, k, name, Object.entries(L).filter(([i]) => !(i === 'biz' && n.who !== 'biz') && !(i === 'auto' && n.plan === 'try')), a, n[a])).join(''); }
    st.who = n.who; const sel = (t, a, L, v) => `<label>${t}<select data-sel="${a}">${Object.entries(L).map(([k, x]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${x}</option>`).join('')}</select></label>`;
    const set = sel('Person', 'who', WHO, n.who) + (chat ? sel('Phone', 'mode', info.lists.mode, n.mode) + (['Checkout', 'Payment'].includes(g) ? sel('UPI app', 'upi', info.lists.upi, n.upi) : '') : '');
    const open = document.activeElement && document.activeElement.closest('#left') ? [document.activeElement.dataset, document.activeElement.tagName] : null;
    $('#left').innerHTML = `<h2>Screen</h2><ol class="steps">${H}</ol><div class="set">${set}</div><div class="note">${chat ? `<p>${info.note}</p>` : `<ul>${info.tips.map(t => `<li>${t}</li>`).join('')}</ul>`}</div>`;
    if (open) { const [d] = open, k = Object.keys(d)[0]; const e = k && $(`#left [data-${k}="${CSS.escape(d[k])}"]`); if (e) e.focus({ preventScroll: true }); }
    link();
  }
  const move = d => { const i = STYLES.indexOf(st.s); pick(STYLES[(i + d + STYLES.length) % STYLES.length].id); };
  const along = d => { if (!info) return; if (info.pw === 'chat') { const L = Object.values(info.states).flat().map(x => x[0]); send({ at: L[(L.indexOf(info.now.at) + d + L.length) % L.length] }); } else { const L = Object.keys(FLOW); send({ k: L[(L.indexOf(info.now.k) + d + 3) % 3] }); } };
  const key = k => { if (k === 'Escape') return every(0); if (!$('#all').hidden) return; if (k === 'ArrowDown') move(1); if (k === 'ArrowUp') move(-1); if (k === 'ArrowRight') along(1); if (k === 'ArrowLeft') along(-1); };
  function every(on) { const a = $('#all'); a.hidden = !on; a.innerHTML = on ? `<iframe title="All screens" src="${SRC[cur().src]}?all&who=${st.who}"></iframe>` : ''; if (!on) $('#every').focus({ preventScroll: true }); }

  addEventListener('message', e => {
    const m = e.data; if (!m || !m.pw || ![...document.querySelectorAll('iframe')].some(f => f.contentWindow === e.source)) return; const inAll = $('#all iframe') && $('#all iframe').contentWindow === e.source;
    if (m.key) return key(m.key); if (m.close) return every(0);
    if (m.pick) { every(0); if (m.pw === 'chat') return send({ at: m.pick.at, mode: m.pick.mode }); step = m.pick.k; const s = STYLES.find(x => x.vars.some(v => v.src === 'flow' && v.o === m.pick.o)); return pick(s.id, s.vars.findIndex(v => v.src === 'flow' && v.o === m.pick.o)); }
    if (inAll || m.pw !== cur().src || (m.pw === 'flow' && m.now.o !== cur().o)) return; info = m; left();
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.s) pick(d.s); else if (d.v) pick(st.s.id, +d.v); else if (d.step) info.pw === 'chat' ? send({ at: info.states[d.step][0][0] === 'load' ? 'plans' : info.states[d.step][0][0] }) : send({ k: d.step });
    else if (d.at) send({ at: d.at }); else if (d.why) send({ why: d.why }); else if (d.plan) send({ plan: d.plan }); else if (d.pay) send({ pay: d.pay }); else if (b.id === 'every') every(1);
  });
  document.addEventListener('change', e => { const a = e.target.dataset.sel; if (a) { if (a === 'who') st.who = e.target.value; send({ [a]: e.target.value }); } });
  document.addEventListener('keydown', e => { if (e.target.tagName === 'SELECT' || !(e.key.startsWith('Arrow') || e.key === 'Escape')) return; e.preventDefault(); key(e.key); });
  const fit = () => { const m = $('.mid'), wide = innerWidth > 1000; $('#fit').style.setProperty('--k', wide ? Math.max(.5, Math.min(1.15, (innerHeight - 72) / 852, (m.clientWidth - 60) / 393)) : Math.min(1, (innerWidth - 76) / 393)); };
  addEventListener('resize', fit); fit();
  const h = location.hash.match(/^#(\d)-(\d+)-(\w+)$/); let extra = {}; if (h) { st.s = STYLES.find(s => s.id === h[1]) || STYLES[0]; st.v = Math.max(0, Math.min(+h[2] - 1, st.s.vars.length - 1)); if (FLOW[h[3]]) step = h[3]; if (cur().src === 'chat' && h[3] !== 'trig' && !(FLOW[h[3]] && h[3] !== 'chk')) extra = { at: h[3] }; }
  phone(extra);
})();
