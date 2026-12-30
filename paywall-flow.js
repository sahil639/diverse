/* Paywall in 9 styles. This file has the words, prices, plan logic and page. Each style is a skin (paywall-skins-a.js, paywall-skins-b.js)
   with three screens: trig (the paywall opens), pay (paywall) and chk (checkout).
   Words, prices and rules come from "Equal · 16–20 calls paywall prototype". */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const Q = new URLSearchParams(location.search), CLEAN = Q.get('clean') === 'phone', reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LIMIT = 20, st = { o: 1, k: 'trig', who: 'pro', why: 'both', plan: 'pro', pay: 'auto' };

  /* ---------- people, from the prototype ---------- */
  const WHO = {
    pro: { tab: 'Professional', name: 'Rohan', spam: .4, thr: .2, spamL: 'spam kept out', spamH: 'spam calls', pick: 'pro', head: 'Handle every call your way', call: 'ICICI Bank', callS: 'Card check, message taken', said: 'जी, Rohan अभी meeting में हैं। आपका message उन तक पहुँच जाएगा।', inst: 'Meeting में bank का call आए, तो message ले लो।', rev: 'It handles delivery and bank calls while I’m in meetings. I only pick up what matters.' },
    biz: { tab: 'Small business', name: 'Sharma Dental', spam: .35, thr: .3, spamL: 'spam kept out', spamH: 'spam calls', pick: 'biz', head: 'Never miss a patient again', call: 'Ritika, patient', callS: 'Wants to move Thursday’s visit', said: 'जी, Doctor अभी patient के साथ हैं। वो आपको call करेंगे।', inst: 'Patient का call आए, तो नाम और time पूछ लो।', rev: 'I don’t lose patients to missed calls any more. I call back between appointments.' },
    flood: { tab: 'Too many calls', name: 'Sunil', spam: .62, thr: .1, spamL: 'loan and spam stopped', spamH: 'loan और spam calls', pick: 'plus', head: 'A quiet phone, all week', call: 'Loan offer', callS: 'Declined for you', said: 'नहीं, उन्हें loan नहीं चाहिए। Please दोबारा call मत कीजिए।', inst: 'Loan और insurance वालों को मना कर दो।', rev: 'Loan calls stopped bothering me. Equal just says no for me.' }
  };
  const WHY = { both: { tab: 'Both', calls: 17, ins: 3 }, calls: { tab: '16 calls', calls: 16, ins: 1 }, ins: { tab: '3 instructions', calls: 9, ins: 3 }, paused: { tab: 'Limit reached', calls: 20, ins: 2 } };
  const PLANS = {
    try: { n: 'Pro for 10 days', s: '10 days', d: 'Everything in Pro. Ends on its own.', p: 49, per: 'for 10 days', once: 1, cap: 'All calls', b1: ['Equal answers every call', 'No weekly pause for 10 days'] },
    plus: { n: 'Plus', s: 'Plus', d: '80 calls a month, with recordings', p: 49, per: 'a month', cap: '80 calls', b1: ['Equal answers 80 calls a month', `No pause after ${LIMIT} calls a week`] },
    pro: { n: 'Pro', s: 'Pro', d: 'Unlimited calls. Equal can call people for you too', p: 159, per: 'a month', first: 99, cap: 'All calls', b1: ['Equal answers every call', 'All week, with no pause'] },
    biz: { n: 'Business', s: 'Business', d: 'Pro, plus customer insights and follow-up calls', p: 499, per: 'a month', cap: 'All calls', b1: ['Equal answers every customer', 'And makes the follow-up calls'] }
  };
  const ids = () => ['try', 'plus', 'pro', ...(st.who === 'biz' ? ['biz'] : [])];
  const D = () => { // everything a screen needs to know about this week
    const w = WHO[st.who], y = WHY[st.why], a = y.calls, sp = Math.round(a * w.spam), th = Math.max(1, Math.round(a * w.thr)), left = LIMIT - a, i = `${y.ins} instruction${y.ins > 1 ? 's' : ''}`;
    const h = left <= 0 ? 'Equal is paused till Monday' : st.why === 'ins' ? `Your ${i} are working` : st.why === 'both' ? `${a} calls handled, your way` : `Equal answered ${a} calls this week`;
    const p = left <= 0 ? `All ${LIMIT} free calls are used. New calls ring you directly.` : st.why === 'ins' ? `They handled ${a} calls this week. Keep them on every call with Pro.` : `${left} free calls are left. Pro keeps Equal on all week.`;
    return { ...w, a, sp, th, left, ins: y.ins, h, p, paused: left <= 0, notNow: left > 0 ? `Okay. ${left} free calls left` : 'Okay. Equal is back on Monday' };
  };
  const cur = () => PLANS[st.plan], once = () => !!cur().once, pay = () => once() ? 'once' : st.pay, amount = () => { const c = cur(); return pay() === 'auto' && c.first ? c.first : c.p; };
  const rs = v => `₹${v}`;
  const F = {
    name: () => cur().n, price: () => rs(cur().first || cur().p), was: () => cur().first ? rs(cur().p) : '', per: () => cur().first ? 'first month' : cur().per, desc: () => cur().d,
    cta: () => `Get ${cur().n} for ${rs(cur().first || cur().p)}`, fine: () => once() ? 'Paid once. Ends on its own.' : `${cur().first ? 'Then' : 'Renews at'} ${rs(cur().p)} a month. Cancel anytime.`,
    amt: () => rs(amount()), paycta: () => `Pay ${rs(amount())} with UPI`, autop: () => rs(cur().first || cur().p), oncep: () => rs(cur().p), full: () => rs(cur().p), save: () => cur().first ? `Save ₹${cur().p - cur().first}` : 'Never pauses', off: () => cur().first ? `−₹${cur().p - cur().first}` : '',
    then: () => once() ? 'Ends after 10 days' : pay() === 'once' ? 'Ends after 30 days' : `Then ${rs(cur().p)} every month`, oncel: () => once() ? 'Pay once for 10 days' : 'Pay once for a month', onced: () => once() ? 'Ends on its own. Nothing to cancel.' : 'Equal pauses after 30 days until you pay again.',
    b1: () => cur().b1[0], b1s: () => cur().b1[1], cap: () => cur().cap, short: () => cur().s
  };
  const f = (k, cls = '') => `<span class="roll ${cls}" data-f="${k}">${F[k]()}</span>`;

  /* ---------- parts ---------- */
  const IC = {
    back: '<path d="M15 5l-7 7 7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M5 12.5l4.500 4.500L19 7.500"/>', next: '<path d="M9 5l7 7-7 7"/>', loop: '<path d="M4.500 12a7.500 7.500 0 0 1 13-5l2 2M19.500 12a7.500 7.500 0 0 1-13 5l-2-2M19.500 4.500V9H15M4.500 19.500V15H9"/>', note: '<rect x="5" y="3.500" width="14" height="17" rx="3"/><path d="M9 8.500h6M9 12.500h6M9 16.500h3"/>', shield: '<path d="M12 3l7.500 2.800v5.700c0 4.500-3.200 7.800-7.500 9.500-4.300-1.700-7.500-5-7.500-9.500V5.800z"/><path d="M8.800 12l2.400 2.400 4.200-4.600"/>', rec: '<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 10.500v3"/>', bell: '<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15zM10 20.500h4"/>', one: '<path d="M8.500 7.500L12.500 5v14M8.500 19h8"/>', in: '<path d="M19 5L7 17M7 8v9h9"/>', help: '<path d="M9 9.500a3 3 0 1 1 4.300 2.700c-.9.400-1.300 1-1.300 1.900M12 17.600v.01"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>', lock: '<rect x="5" y="10.500" width="14" height="10" rx="3"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>'
  };
  const TEL = '<path d="M6.600 10.800c1.400 2.800 3.800 5.100 6.600 6.600l2.200-2.200c.3-.3.7-.4 1-.2 1.100.4 2.300.6 3.600.6.600 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.600 21 3 13.400 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.200.2 2.400.6 3.600.1.300 0 .7-.2 1z"/>';
  const ic = (n, s = 22, w = 2) => n === 'tel' ? `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor">${TEL}</svg>` : n === 'play' ? `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.500v13l11-6.500z"/></svg>` : n === 'pause' ? `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><rect x="6.500" y="5" width="4" height="14" rx="1"/><rect x="13.500" y="5" width="4" height="14" rx="1"/></svg>` : `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;
  const mark = (w, c = 'currentColor') => `<svg width="${w}" height="${w * 2 / 3}" viewBox="0 0 30 20" fill="${c}" role="img" aria-label="Equal">${[5, 15, 25].map(x => `<circle cx="${x}" cy="5" r="5"/><circle cx="${x}" cy="15" r="5"/>`).join('')}</svg>`;
  const sb = () => `<div class="sb"><span>9:41</span><svg width="78" height="14" viewBox="0 0 78 14" fill="currentColor"><rect y="8.500" width="3.200" height="4.500" rx="1"/><rect x="5" y="6" width="3.200" height="7" rx="1"/><rect x="10" y="3.500" width="3.200" height="9.500" rx="1"/><rect x="15" y="1" width="3.200" height="12" rx="1"/><path d="M34 2.500c2.600 0 5 1 6.800 2.700l1.300-1.400A11.700 11.700 0 0 0 34 .6c-3.100 0-6 1.200-8.100 3.200l1.300 1.400A9.800 9.800 0 0 1 34 2.500zm0 4.200c1.500 0 2.800.6 3.800 1.500l1.300-1.400a7.400 7.400 0 0 0-10.200 0l1.300 1.400c1-.9 2.300-1.500 3.800-1.500zM34 13l2.300-2.500a3.300 3.300 0 0 0-4.600 0z"/><rect x="49.500" y="1" width="23" height="12" rx="3.800" fill="none" stroke="currentColor" stroke-opacity=".4"/><rect x="51.300" y="2.800" width="19.400" height="8.400" rx="2.300"/><path d="M74.300 5v4c.9-.3 1.400-1.100 1.400-2s-.5-1.700-1.400-2z" opacity=".5"/></svg></div><i class="hi"></i>`;
  const btn = (go, t, cls = 'cta', x = '') => `<button type="button" class="${cls}" data-go="${go}" ${x}>${t}</button>`;
  const planBtn = (id, html, cls = '') => `<button type="button" class="${cls}" data-plan="${id}" aria-pressed="${id === st.plan}">${html}</button>`;
  const payBtn = (id, html, cls = '') => `<button type="button" class="${cls} ${id === 'auto' ? 'if-auto' : ''}" data-pay="${id}" aria-pressed="${id === pay()}">${html}</button>`;
  const rd = () => `<span class="rd">${ic('check', 14, 3.4)}</span>`;
  const picked = id => id === D().pick ? '<span class="tag">Picked for you</span>' : '';
  const price = id => { const p = PLANS[id]; return `${p.first ? `<s>₹${p.p}</s> ` : ''}<b>₹${p.first || p.p}</b>`; };
  const per = id => PLANS[id].first ? 'first month' : PLANS[id].per;
  const bens = () => { const d = D(); return `<div class="sec"><h3>What you get</h3><div class="bens"><div class="ben"><i>${ic('tel', 18)}</i><div><b>${f('b1')}</b><p>${f('b1s')}</p></div></div><div class="ben"><i>${ic('note', 19)}</i><div><b>Your ${d.ins} instruction${d.ins > 1 ? 's' : ''} on every call</b><p>“${d.inst}”</p></div></div><div class="ben"><i>${ic('rec', 19)}</i><div><b>Every recording and transcript</b><p>Listen back to any call</p></div></div></div><p class="auto if-auto">With AutoPay we remind you 3 days before every charge. Cancel in Equal anytime.</p></div>`; };
  const revs = () => `<div class="sec"><h3>What people say</h3><div class="revs">${[D().rev, 'The instructions are the best part. I told it what to say once, and it does it every time.'].map(t => `<div class="rev"><div class="stars" aria-label="5 stars">★★★★★</div><p>${t}</p><small><span class="smp">Sample</span>Replace with a real review</small></div>`).join('')}</div></div>`;
  const wave = (n, seed = 3) => Array.from({ length: n }, (_, i) => `<i style="height:${Math.round(18 + 78 * Math.abs(Math.sin(i * 1.7 + seed) * Math.sin(i * .43 + seed * 2)))}%"></i>`).join('');

  /* ---------- timers belong to a screen, and stop when it goes ---------- */
  const alive = s => s.isConnected && s === $('#phone .scr'), later = (s, fn, ms) => setTimeout(() => alive(s) && fn(), ms);
  const loop = (s, fn) => { let l = performance.now(), t0 = l; const go = n => { if (!alive(s)) return; fn((n - t0) / 1000, Math.min(.05, (n - l) / 1000)); l = n; requestAnimationFrame(go); }; requestAnimationFrame(go); };
  const count = (s, el, to, ms = 900) => { if (!el) return; if (reduce) { el.textContent = to; return; } const t0 = performance.now(); el.textContent = 0; const go = n => { if (!alive(s)) return; const p = Math.min(1, (n - t0) / ms); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); };
  // a finger moving on something: gives dx, dy from the start, and an end call
  const drag = (el, move, end = () => { }) => { if (!el) return; el.style.touchAction = el.style.touchAction || 'pan-y'; el.addEventListener('pointerdown', e => { const x = e.clientX, y = e.clientY, k = K(); let m = 0; const mv = v => { const dx = (v.clientX - x) / k, dy = (v.clientY - y) / k; if (Math.abs(dx) + Math.abs(dy) > 5) m = 1; if (m) move(dx, dy, v); }, up = v => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); end((v.clientX - x) / k, (v.clientY - y) / k, m); if (m) { const no = c => { c.stopPropagation(); c.preventDefault(); }; addEventListener('click', no, true); setTimeout(() => removeEventListener('click', no, true), 60); } }; addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); }); };
  const K = () => parseFloat(getComputedStyle($('.phones .fit')).getPropertyValue('--k')) || 1;

  /* ---------- render ---------- */
  const base = o => o >= 90 ? 0 : o > 9 ? Math.floor(o / 10) : o; // variation 42 is the second new variation of style 4
  const SK = {}, SCR = { trig: 'The paywall opens', pay: 'Paywall', chk: 'Checkout' };
  const meta = s => { s.dataset.plan = st.plan; s.dataset.pay = pay(); s.dataset.once = once() ? 1 : 0; s.dataset.first = cur().first ? 1 : 0; s.dataset.who = st.who; s.dataset.paused = D().paused ? 1 : 0; };
  const make = (o, k) => { const s = document.createElement('div'); s.className = `scr o${base(o)} ${o > 9 ? 'x' + o : ''} k-${k}`; meta(s); s.innerHTML = SK[o][k](D()) + sb(); const b = k === 'pay' && base(o) !== 1 && $('.body', s); if (b) { s.insertAdjacentHTML('beforeend', '<i class="tf"></i>'); b.addEventListener('scroll', () => s.classList.toggle('scd', b.scrollTop > 40)); } return s; };
  function show() {
    const s = make(st.o, st.k), P = $('#phone'); P.replaceChildren(s); const K0 = SK[st.o]; if (K0.enter) K0.enter(s, st.k, D()); side();
    if (!CLEAN) history.replaceState(null, '', `#${st.o}-${st.k}`);
  }
  function sync(s) { // a plan or a way to pay was chosen: only what changed moves
    meta(s); $$('[data-plan]', s).forEach(b => b.setAttribute('aria-pressed', b.dataset.plan === st.plan)); $$('[data-pay]:is(button)', s).forEach(b => b.setAttribute('aria-pressed', b.dataset.pay === pay()));
    $$('[data-f]', s).forEach(e => { const v = F[e.dataset.f](); if (e.textContent === v) return; e.textContent = v; e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); });
    if (SK[st.o].sync) SK[st.o].sync(s, st.k, D());
    now();
  }
  const setPlan = id => { if (st.plan === id) return; st.plan = id; sync($('#phone .scr')); }, setPay = id => { if (st.pay === id) return; st.pay = id; sync($('#phone .scr')); };
  const go = k => { st.k = k; show(); };
  const toast = t => { const s = $('#phone .scr'); $('.toast', s)?.remove(); const e = document.createElement('div'); e.className = 'toast'; e.setAttribute('role', 'status'); e.textContent = t; s.append(e); setTimeout(() => e.remove(), 2700); };
  function paid() { // Pay: a short wait for the UPI app, then loose dots join into the Equal logo
    const s = $('#phone .scr'); if (s.classList.contains('busy')) return; s.classList.add('busy'); const c = $('.ftr .cta', s) || $('.cta', s); if (c) c.innerHTML = 'Opening your UPI app<span class="dots3"><i></i><i></i><i></i></span>'; if (SK[st.o].busy) SK[st.o].busy(s);
    later(s, () => { const e = document.createElement('div'); e.className = 'paid'; e.innerHTML = `<eq-join></eq-join><h2>${cur().n} is on</h2><p>${F.b1()}. ${D().ins > 1 ? `Your ${D().ins} instructions work on every call.` : F.b1s() + '.'}</p>${btn('restart', 'Done')}`; s.append(e); const j = $('eq-join', e), on = () => e.classList.add('on'); j.addEventListener('landed', on); setTimeout(on, reduce ? 0 : 3300); }, reduce ? 200 : 1500);
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
    if (t.closest('#phone')) {
      if (d.plan) return setPlan(d.plan); if (d.pay && !once()) return setPay(d.pay);
      if (d.go === 'no') return toast(D().notNow); if (d.go === 'paid') return paid(); if (d.go === 'restart') return go('trig');
      if (d.go) return go(d.go);
      return;
    }
    if (d.o && d.k && parent !== window) return tell({ pick: { o: +d.o, k: d.k } }); if (d.close && parent !== window) return tell({ close: 1 });
    if (d.o) { st.o = +d.o; if (d.k) { st.k = d.k; wall(false); } show(); } else if (d.scr) go(d.scr); else if (d.who) { st.who = d.who; st.plan = WHO[d.who].pick; st.pay = 'auto'; show(); } else if (d.why) { st.why = d.why; show(); } else if (t.id === 'all') wall(true); else if (d.close) wall(false);
  });
  document.addEventListener('keydown', e => { if (!Object.keys(SK).length) return; if (parent !== window) { if (e.key.startsWith('Arrow') || e.key === 'Escape') tell({ key: e.key }); return; } if (e.target.closest('#phone,input') || !$('#wall').hidden) return; const K3 = Object.keys(SCR), i = K3.indexOf(st.k); if (e.key === 'ArrowRight') go(K3[(i + 1) % 3]); if (e.key === 'ArrowLeft') go(K3[(i + 2) % 3]); });

  /* ---------- the page ---------- */
  const pill = (el, L, k, on) => { el.innerHTML = L.map(([v, t]) => `<button type="button" data-${k}="${v}" aria-pressed="${String(v) === String(on)}">${t}</button>`).join(''); };
  // inside paywall.html: tell the page what the phone shows, and do what its controls say
  const tell = m => { if (parent !== window) parent.postMessage({ pw: 'flow', ...m }, '*'); };
  addEventListener('message', e => { const m = e.data; if (!m || !m.pwset || !Object.keys(SK).length) return; const p = m.pwset; if (p.who && p.who !== st.who) { st.plan = WHO[p.who].pick; } Object.assign(st, p); if (p.plan === undefined && p.fresh) { st.plan = WHO[st.who].pick; st.pay = 'auto'; } if (!ids().includes(st.plan)) st.plan = 'pro'; if (st.pay === 'once' ? false : once() && st.k === 'chk' && p.pay) st.plan = 'pro'; show(); });
  const now = () => tell({ now: { o: st.o, k: st.k, who: st.who, why: st.why, plan: st.plan, pay: pay() }, name: SK[st.o].name, idea: SK[st.o].idea, tips: SK[st.o].tips[st.k] });
  function side() {
    now();
    const s = SK[st.o]; $('#title').textContent = `${st.o ? st.o + ' · ' : ''}${s.name}`; $('#idea').textContent = s.idea;
    $$('[data-opts]').forEach(p => pill(p, p.dataset.opts.split(',').map(o => [o, `${+o ? o + ' ' : ''}${SK[o].name}`]), 'o', st.o)); pill($('#scrs'), Object.entries(SCR), 'scr', st.k); pill($('#who'), Object.entries(WHO).map(([k, v]) => [k, v.tab]), 'who', st.who); pill($('#why'), Object.entries(WHY).map(([k, v]) => [k, v.tab]), 'why', st.why);
    $('#tryit').innerHTML = s.tips[st.k].map(t => `<li>${t}</li>`).join('');
  }
  function wall(on) {
    $('#wall').hidden = !on; $('#page').hidden = on; if (!on) return; scrollTo(0, 0);
    $('#wall').innerHTML = `<header><h1>All ${Object.keys(SK).length * 3} screens</h1><button class="all-b" type="button" data-close="1">Back to the phone</button></header>`;
    Object.entries(SK).sort(([a], [b]) => String(a).localeCompare(String(b))).forEach(([o, s]) => { const d = document.createElement('div'); d.innerHTML = `<h3>${+o > 9 ? SK[base(+o)].name + ' · ' : ''}${s.name}</h3><div class="trio"></div>`; $('#wall').append(d); Object.keys(SCR).forEach(k => { const c = document.createElement('div'); c.className = 'fit'; c.innerHTML = `<div class="phone mini still"></div><button type="button" data-o="${o}" data-k="${k}" aria-label="Open ${s.name}, ${SCR[k]}"></button>`; $('.trio', d).append(c); const m = make(+o, k); $('.phone', c).append(m); if (s.still) s.still(m, k, D()); }); });
  }
  const fit = () => { const k = CLEAN ? 1 : innerWidth <= 900 ? Math.min(1, (innerWidth - 76) / 393) : Math.min(1, Math.max(.6, (innerHeight - 100) / 852)); $('.phones .fit').style.setProperty('--k', k); };
  function start() {
    if (CLEAN) document.documentElement.classList.add('clean'); if (parent !== window) document.documentElement.classList.add('dark');
    const read = () => { const m = location.hash.match(/^#(\d+)-(trig|pay|chk)/); if (m) { st.o = +m[1]; st.k = m[2]; } }; read(); ['who', 'why'].forEach(k => { const v = Q.get(k); if (v && { who: WHO, why: WHY }[k][v]) st[k] = v; }); st.plan = Q.get('plan') || WHO[st.who].pick; if (!ids().includes(st.plan)) st.plan = 'pro'; if (Q.get('pay')) st.pay = Q.get('pay');
    addEventListener('hashchange', () => { read(); show(); }); addEventListener('resize', fit); fit(); show(); if (Q.has('all')) wall(true); if (Q.has('paid')) { go('chk'); paid(); }
    const y = +Q.get('y'); if (y) setTimeout(() => { const b = $('#phone .body'); if (b) b.scrollTop = y; }, 600);
  }
  window.PF = { $, $$, st, SK, D, F, f, ic, mark, sb, btn, planBtn, payBtn, rd, picked, price, per, bens, revs, wave, later, loop, count, drag, ids, PLANS, LIMIT, setPlan, setPay, go, paid, toast, cur, once, pay, amount, alive, reduce, start, A: 'assets/paywall/flow/' };
})();
