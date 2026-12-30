/* Skins 0 to 4: Equal today, Familiar chat, Liquid glass, Voice in chat, Voice glow. Each has trig, pay and chk, and its own movement */
(() => {
  'use strict';
  const { $, $$, st, SK, f, ic, mark, btn, planBtn, payBtn, rd, picked, price, per, bens, revs, wave, later, loop, count, drag, ids, PLANS, LIMIT, setPlan, setPay, paid, once, pay, cur, reduce, A, D } = PF;
  const back = (to, cls = 'ib back-b press', i = 'back') => `<button type="button" class="${cls}" data-go="${to}" aria-label="Back">${ic(i, 24)}</button>`;
  const dots20 = d => Array.from({ length: LIMIT }, (_, i) => `<i class="${i < d.a ? 'on' : ''}" style="--n:${i}"></i>`).join('');
  const see = 'See plans from ₹49';

  /* ==================== 0 · Equal today ==================== */
  const art0 = { try: 'gcoin', plus: 'plus', pro: 'crown', biz: 'crown' };
  const spark = '<i class="spk" style="left:86px;top:26px"></i><i class="spk b" style="left:250px;top:14px"></i><i class="spk c" style="left:262px;top:96px"></i><i class="spk d" style="left:74px;top:104px"></i>';
  SK[0] = {
    name: 'Equal today', idea: 'The base. Your current paywall look: warm gold, the crown, and brown buttons. The new flow and words sit inside it, so the other eight can be compared with it.',
    tips: { trig: ['Pull the sheet down to close it. A strip on Home brings it back.', 'The crown lands and the week’s meter fills.'], pay: ['Switch plans: the gold object turns into the plan’s own.', 'Scroll for benefits and reviews.'], chk: ['Change how to pay and watch the total.', 'Press Pay to see the end.'] },
    trig: d => `<img src="assets/wrapped/home-top.webp" class="h0" style="top:0" alt=""><img src="assets/wrapped/home-banner.webp" class="h0" style="left:16px;top:122px;width:361px" alt=""><img src="assets/wrapped/home-search.webp" class="h0" style="top:312px" alt=""><img src="assets/wrapped/home-rows.webp" class="h0" style="top:380px" alt=""><img src="assets/wrapped/home-tab.webp" class="h0" style="top:743px" alt=""><i class="bar0"></i>
      <button type="button" class="strip0 row press" data-open><span class="col"><b>${d.paused ? 'Equal is paused till Monday' : `${d.a} of ${LIMIT} free calls used`}</b><small>${d.paused ? 'New calls ring you' : `${d.left} left this week`}</small></span><span class="go0">See plans</span></button>
      <div class="dim0"></div><section class="sheet0"><i class="grab"></i><div class="art0"><i class="glow0"></i>${spark}<img src="${A}crown.webp" class="obj0" alt=""></div>
      <h2>${d.h}</h2><p class="p0">${d.p}</p><div class="card0"><div class="st0"><span><b data-c="${d.a}">${d.a}</b>calls answered</span><span><b data-c="${d.sp}">${d.sp}</b>${d.spamL}</span><span><b data-c="${d.th}">${d.th}</b>put through</span></div><div class="m0"><i style="--v:${d.a / LIMIT}"></i></div><small class="row sp"><span>This week</span><span>${d.a} of ${LIMIT} free calls</span></small></div>
      ${btn('pay', see + ic('next', 18, 2.4))}${btn('no', 'Not now', 'ctb')}</section>`,
    pay: d => `<div class="body"><div class="hero0"><div class="art0"><i class="glow0"></i>${spark}<img src="${A}${art0[st.plan]}.webp" class="obj0" alt=""></div><h2>Get Equal <em data-f="short">${cur().s}</em></h2><p>Equal handled ${d.a} calls for ${d.name} this week</p></div>
      <div class="seg0">${ids().map(p => planBtn(p, `${rd()}<b>${PLANS[p].s}</b>${p === d.pick ? '<span class="pk0">Picked for you</span>' : ''}`)).join('')}</div>
      <div class="price0 row"><div class="col"><b class="big">${f('price')} <s class="if-first">${f('was')}</s></b><span class="soft">${f('per')}</span></div><p>${f('desc')}</p></div>
      ${bens()}${revs()}<div style="height:150px"></div></div>${back('trig')}<button type="button" class="faq0 row">${ic('help', 18, 2.4)}FAQs</button>
      <div class="ftr">${btn('chk', f('cta') + ic('next', 18, 2.4))}<p class="fine">${f('fine')}</p></div>`,
    chk: () => `<div class="body"><div class="top0"><h2>How do you want to pay?</h2><p>${f('name')}, billed by Equal</p></div><div class="opts0">
      ${payBtn('auto', `<span class="rib0">${f('save')}</span><div class="row sp"><span class="row" style="gap:10px">${rd()}<b>Monthly with AutoPay</b></span><b class="p">${f('autop')}</b></div><ul><li>Equal never pauses. It renews on its own</li><li>We remind you 3 days before every charge</li><li>Cancel in Equal in two taps</li></ul>`, 'opt0')}
      ${payBtn('once', `<div class="row sp"><span class="row" style="gap:10px">${rd()}<b>${f('oncel')}</b></span><b class="p">${f('oncep')}</b></div><ul><li>${f('onced')}</li></ul>`, 'opt0')}</div>
      <div class="sum0"><div class="row sp"><span>${f('name')}</span><span>${f('full')}</span></div><div class="row sp gr if-first if-autopay"><span>First month with AutoPay</span><span>${f('off')}</span></div><div class="row sp t"><b>Pay today</b><b>${f('amt')}</b></div><p>${f('then')}</p></div></div>${back('pay')}
      <div class="ftr">${btn('paid', f('paycta'))}${btn('no', 'Not now', 'ctb')}</div>`,
    enter(s, k) {
      if (k !== 'trig') return; $$('[data-c]', s).forEach((e, i) => count(s, e, +e.dataset.c, 900 + i * 150)); const sh = $('.sheet0', s), dim = $('.dim0', s), open = v => { s.classList.toggle('shut', !v); sh.style.transform = ''; };
      drag(sh, (x, y) => { sh.style.transition = 'none'; sh.style.transform = `translateY(${Math.max(0, y)}px)`; dim.style.opacity = Math.max(0, 1 - y / 460); }, (x, y) => { sh.style.transition = ''; dim.style.opacity = ''; open(y < 120); }); sh.style.touchAction = 'none'; $('[data-open]', s).onclick = () => open(true); dim.onclick = () => open(false);
    },
    sync(s, k) { const o = k === 'pay' && $('.obj0', s), n = `${A}${art0[st.plan]}.webp`; if (!o || o.getAttribute('src') === n) return; o.src = n; o.classList.remove('spin'); void o.offsetWidth; o.classList.add('spin'); }
  };

  /* ==================== 1 · Familiar chat ==================== */
  const hd1 = (to, sub) => `<header class="hd1 row">${to ? back(to, 'ib press') : `<span class="ib">${ic('back', 24)}</span>`}<span class="av1">${mark(22)}</span><span class="col"><b>Equal AI</b><small data-sub>${sub}</small></span></header>`;
  const eq1 = (t, tm = '9:41 AM', cls = '') => `<div class="b1 ${cls}"><p>${t}</p><small>${tm}</small></div>`;
  const say1 = { try: '10 दिन के लिए Pro। Sirf ₹49, एक बार।'.replace('Sirf', 'सिर्फ'), plus: 'Plus में हर month 80 calls।', pro: 'Pro में हर call, पूरे week। पहला month ₹99।', biz: 'Business में customers को follow-up calls भी।' };
  SK[1] = {
    name: 'Familiar chat', idea: 'The paywall is a chat with Equal. People already know how to read messages, tap a reply and pick from a list, so nothing new has to be learned.',
    tips: { trig: ['Equal types its report message by message.', 'Tap “See plans”: your reply is sent, then the plans open.'], pay: ['Change the plan and Equal answers in the chat.', 'Play the voice note to hear a call Equal took.'], chk: ['The payment is a message, like paying in a chat app.', 'Press Pay and the ticks turn blue.'] },
    trig: d => `${hd1('', 'online')}<div class="chat1 body"><span class="day1">Today</span><div class="b1 typing"><span class="dots3"><i></i><i></i><i></i></span></div>
      ${eq1(`इस week मैंने आपके <b>${d.a} calls</b> संभाले।`, '9:41 AM', 'q')}
      <div class="b1 q wide"><b class="cap1">Your week</b><div class="ln1"><i>${ic('tel', 17)}</i><span>Calls answered</span><b>${d.a}</b></div><div class="ln1 r"><i>${ic('shield', 19)}</i><span>${d.spamL[0].toUpperCase() + d.spamL.slice(1)}</span><b>${d.sp}</b></div><div class="ln1 y"><i>${ic('in', 19)}</i><span>Put through to you</span><b>${d.th}</b></div><div class="d20">${dots20(d)}</div><small class="lft">${d.paused ? 'All free calls used. Back on Monday' : `${d.left} free calls left this week`}</small></div>
      ${eq1(d.paused ? 'अब calls सीधे आपको आएँगी। Pro के साथ पूरा week cover है।' : 'Busy week है! Pro के साथ हर call cover है, पूरे week।', '9:42 AM', 'q')}
      <div class="qr1 q"><button type="button" class="press" data-reply>${ic('note', 19)}${see}</button><button type="button" class="press" data-go="no">Not now</button></div></div>
      <div class="cmp1 row"><span>Type a message…</span><i class="mic1">${ic('mic', 22)}</i></div>`,
    pay: d => `${hd1('trig', 'online')}<div class="chat1 body p"><div class="b1 q"><p>${d.name}, आपके week के लिए कौन सा plan?</p><small>9:42 AM</small></div>
      <div class="list1 q"><b class="cap1">Choose a plan</b>${ids().map(p => planBtn(p, `${rd()}<span class="col"><b>${PLANS[p].n}</b>${picked(p)}<small>${PLANS[p].d}</small></span><span class="pr1 col"><span>${price(p)}</span><small>${per(p)}</small></span>`, 'row')).join('')}</div>
      <div class="b1 me q"><p data-me>${cur().n}</p><small>9:43 AM <u class="tk">${ic('check', 15, 2.4)}${ic('check', 15, 2.4)}</u></small></div><div class="b1 q" data-ans><p>${say1[st.plan]}</p><small>9:43 AM</small></div>
      <div class="b1 q wide vn1"><b class="cap1">${d.call}</b><div class="row"><button type="button" class="pb1 press" data-play aria-label="Play the call">${ic('play', 20)}</button><span class="wv1">${wave(34)}</span><small>0:12</small></div><p>“${d.said}”</p></div>
      ${bens()}${revs()}<div style="height:130px"></div></div><div class="ftr">${btn('chk', f('cta'))}<p class="fine">${f('fine')}</p></div>`,
    chk: d => `${hd1('pay', 'online')}<div class="chat1 body p"><span class="day1">Today</span><div class="b1 me q"><p>${f('name')} चाहिए</p><small>9:44 AM <u class="tk">${ic('check', 15, 2.4)}${ic('check', 15, 2.4)}</u></small></div>
      <div class="pay1 q"><div class="amt1"><small>Payment to Equal AI</small><b>${f('amt')}</b><span>${f('then')}</span></div>
      ${payBtn('auto', `${rd()}<span class="col"><b>Monthly with AutoPay</b><small>Never pauses. Reminder 3 days before every charge. Cancel anytime.</small></span><span class="tag">${f('save')}</span>`, 'row')}
      ${payBtn('once', `${rd()}<span class="col"><b>${f('oncel')}</b><small>${f('onced')}</small></span><b>${f('oncep')}</b>`, 'row')}<div class="ft1"><span class="row">${ic('lock', 16)}You approve it in your UPI app</span><u class="tk big">${ic('check', 17, 2.4)}${ic('check', 17, 2.4)}</u></div></div>
      <div class="b1 q"><p>Payment होते ही ${d.ins > 1 ? `आपके ${d.ins} instructions` : 'आपका instruction'} हर call पर लगेंगे।</p><small>9:44 AM</small></div></div>
      <div class="ftr">${btn('paid', f('paycta'))}${btn('no', 'Not now', 'ctb')}</div>`,
    enter(s, k) {
      const q = $$('.q', s), ty = $('.typing', s), box = $('.chat1', s), step = k === 'trig' ? 720 : 90; q.forEach(e => e.classList.add('wait')); const down = () => k === 'trig' && box.scrollTo({ top: 9999, behavior: 'smooth' });
      q.forEach((e, i) => later(s, () => { e.classList.remove('wait'); e.classList.add('got'); if (ty) { if (i === q.length - 1) ty.remove(); else e.after(ty); } down(); }, reduce ? 0 : (k === 'trig' ? 500 : 60) + i * step));
      if (k === 'trig') { const sub = $('[data-sub]', s); sub.textContent = 'typing…'; later(s, () => sub.textContent = 'online', q.length * step); $('[data-reply]', s).onclick = () => { $('.qr1', s).insertAdjacentHTML('beforebegin', `<div class="b1 me got"><p>See plans</p><small>9:42 AM <u class="tk">${ic('check', 15, 2.4)}${ic('check', 15, 2.4)}</u></small></div>`); $('.qr1', s).remove(); down(); later(s, () => PF.go('pay'), reduce ? 0 : 750); }; }
      const pb = $('[data-play]', s); if (pb) pb.onclick = () => { const b = $$('.wv1 i', s), on = !s.classList.contains('playing'); s.classList.toggle('playing', on); pb.innerHTML = ic(on ? 'pause' : 'play', 20); clearInterval(s.iv); if (!on) return; let i = 0; b.forEach(x => x.classList.remove('on')); s.iv = setInterval(() => { if (!PF.alive(s) || i >= b.length) { clearInterval(s.iv); s.classList.remove('playing'); pb.innerHTML = ic('play', 20); b.forEach(x => x.classList.remove('on')); return; } b[i++].classList.add('on'); }, 110); };
    },
    sync(s, k) { if (k !== 'pay') return; const m = $('[data-me]', s), a = $('[data-ans]', s); m.textContent = cur().n; [m.parentNode, a].forEach(e => { e.classList.remove('got'); void e.offsetWidth; e.classList.add('got'); }); a.innerHTML = '<span class="dots3"><i></i><i></i><i></i></span>'; clearTimeout(s.an); s.an = later(s, () => { a.innerHTML = `<p>${say1[st.plan]}</p><small>9:43 AM</small>`; }, reduce ? 0 : 650); },
    busy(s) { later(s, () => $('.pay1 .tk', s)?.classList.add('read'), 700); }
  };

  /* ==================== 2 · Liquid glass ==================== */
  const aura = '<div class="aura2"><i></i><i></i><i></i></div>';
  const ring = (s, d) => { // 20 free calls as 20 dots around the number. Used ones are lit, and a slow wave runs through them
    const c = $('.ring2', s); if (!c) return; const x = c.getContext('2d'), R = 2; c.width = 340 * R; c.height = 340 * R; x.scale(R, R); const draw = t => { x.clearRect(0, 0, 340, 340); for (let r = 0; r < 5; r++) { const n = r ? 56 + r * 8 : LIMIT, rad = r ? 126 + r * 10 : 108; for (let i = 0; i < n; i++) { const a = i / n * 6.283 - 1.571 + (r ? t * .05 * (r % 2 ? 1 : -1) : 0), w = .5 + .5 * Math.sin(a * 3 + t * 1.6 - r * .7), on = r ? 1 : i < d.a * Math.min(1, t / 1.1), k = r ? 1.1 + w * 1.5 : on ? 7 + w * 1.2 : 5; x.globalAlpha = r ? (.42 - r * .07) * (.35 + w * .65) : 1; x.beginPath(); x.arc(170 + Math.cos(a) * rad, 170 + Math.sin(a) * rad, k, 0, 7); x.fillStyle = r ? '#0A7A43' : on ? (i >= 16 ? '#A5E05A' : '#0A7A43') : '#D3DDD5'; x.fill(); } } x.globalAlpha = 1; };
    return draw;
  };
  SK[2] = {
    name: 'Liquid glass', idea: 'Clear glass over soft light. One lens slides between the choices, so it is always obvious what is picked and what it costs.',
    tips: { trig: ['20 dots are the 20 free calls. The used ones light up.', 'The last four turn lime: that is the moment to ask.'], pay: ['Drag the glass lens across the plans, or tap one.', 'The price rolls and the glass phone turns with it.'], chk: ['The lens stretches as it moves between the two ways to pay.', 'Press and hold to pay, like Hold to talk on the call screen.'] },
    trig: d => `${aura}<button type="button" class="ib gl x2 press" data-go="no" aria-label="Close">${ic('x', 22)}</button><div class="rg2"><canvas class="ring2"></canvas><div class="n2"><b data-n>${d.a}</b><span>${d.paused ? 'calls. Limit reached' : 'calls answered'}</span></div><i class="bdg2">${mark(26)}</i></div>
      <div class="tx2 in"><h2>${d.h}</h2><p>${d.p}</p><div class="row pl2"><span class="gl"><b>${d.sp}</b> ${d.spamL}</span><span class="gl"><b>${d.th}</b> put through</span></div></div><div class="dock2 gl">${btn('pay', see)}<button type="button" class="ib press" data-go="no" aria-label="Not now">${ic('x', 22)}</button></div>`,
    pay: d => `${aura}<div class="body"><div class="hr2"><img src="${A}glassphone.webp" class="ph2" alt=""><div class="big2"><s class="if-first">${f('was')}</s>${f('price')}<small>${f('per')}</small></div></div>
      <div class="lens2 gl" style="--n:${ids().length}"><i class="ln2"></i>${ids().map(p => planBtn(p, PLANS[p].s)).join('')}</div><div class="dt2 gl"><div class="row sp"><b>${f('name')}</b><span class="tag pk2">Picked for you</span></div><p>${f('desc')}</p><div class="row pf2"><i>${mark(20)}</i>Equal handled ${d.a} calls for you this week</div></div>${bens()}${revs()}<div style="height:150px"></div></div>
      ${back('trig', 'ib gl bk2 press')}<div class="ftr"><div class="dock2 gl in2">${btn('chk', f('cta'))}</div><p class="fine">${f('fine')}</p></div>`,
    chk: () => `${aura}${back('pay', 'ib gl bk2 press')}<div class="ck2 in"><h2>${f('amt')}</h2><p>${f('name')} · ${f('then')}</p></div><div class="cards2"><i class="ln2 gl"></i>
      ${payBtn('auto', `<div class="row sp"><b>Monthly with AutoPay</b><b>${f('autop')}</b></div><p>${ic('loop', 18)}Never pauses. Renews on its own</p><p>${ic('bell', 18)}Reminder 3 days before every charge</p><p>${ic('x', 18)}Cancel in Equal in two taps</p><span class="tag">${f('save')}</span>`)}
      ${payBtn('once', `<div class="row sp"><b>${f('oncel')}</b><b>${f('oncep')}</b></div><p>${ic('one', 18)}<span>${f('onced')}</span></p>`)}</div>
      <div class="ftr"><div class="dock2 gl in2"><button type="button" class="cta hold2"><i></i><span>Hold to pay ${f('amt')}</span></button></div>${btn('no', 'Not now', 'ctb')}</div>`,
    lens(s, k, now) {
      const L = $('.ln2', s), w = k === 'pay' ? $('.lens2', s) : $('.cards2', s), b = w && $('[aria-pressed=true]', w); if (!L || !b) return; L.style.cssText = `left:${b.offsetLeft}px;top:${b.offsetTop}px;width:${b.offsetWidth}px;height:${b.offsetHeight}px${now ? ';transition:none' : ''}`; if (!now) { L.classList.remove('sq'); void L.offsetWidth; L.classList.add('sq'); }
      const p = $('.pk2', s); if (p) p.style.visibility = st.plan === D().pick ? '' : 'hidden'; const h = $('.ph2', s); if (h) h.style.setProperty('--r', `${ids().indexOf(st.plan) * 14 - 20}deg`);
    },
    still(s, k, d) { this.lens(s, k, true); const r = ring(s, d); if (r) r(3); },
    enter(s, k, d) {
      this.lens(s, k, true); if (k === 'trig') { const r = ring(s, d); if (reduce) r(3); else loop(s, r); count(s, $('[data-n]', s), d.a, 1100); }
      if (k === 'pay') { const w = $('.lens2', s), L = $('.ln2', s); let x0; w.style.touchAction = 'none'; drag(w, dx => { if (x0 == null) x0 = L.offsetLeft; L.style.transition = 'none'; const m = w.clientWidth - L.offsetWidth - 5; L.style.left = Math.max(5, Math.min(m, x0 + dx)) + 'px'; }, (a, b, m) => { if (!m) return; const I = ids(), i = Math.round((L.offsetLeft - 5) / L.offsetWidth); x0 = null; const p = I[Math.max(0, Math.min(I.length - 1, i))]; if (p === st.plan) this.lens(s, k); else setPlan(p); }); }
      const h = $('.hold2', s); if (h) { let t; const off = () => { clearTimeout(t); h.classList.remove('held'); }; h.addEventListener('pointerdown', () => { h.classList.add('held'); t = setTimeout(paid, 950); }); ['pointerup', 'pointerleave', 'pointercancel'].forEach(e => h.addEventListener(e, off)); h.addEventListener('keydown', e => { if (e.key === 'Enter') paid(); }); h.addEventListener('contextmenu', e => e.preventDefault()); }
    },
    sync(s, k) { this.lens(s, k); }
  };

  /* ==================== 3 · Voice in chat ==================== */
  const orb = z => `<div class="orb3" style="--z:${z}px" aria-hidden="true"><i class="rng"></i><i class="rng"></i><span class="sky3"><b></b><b></b><b></b></span><span class="dt3">${'<i></i>'.repeat(6)}</span></div>`;
  const words = t => t.split(' ').map(w => `<span>${w}</span>`).join(' ');
  const say3 = (s, el, t, done) => { el.innerHTML = words(t); s.dataset.say = 1; const w = $$('span', el); clearInterval(s.iv); if (reduce) { w.forEach(x => x.classList.add('on')); delete s.dataset.say; if (done) done(); return; } let i = 0; s.iv = setInterval(() => { if (!PF.alive(s)) return clearInterval(s.iv); if (i < w.length) w[i++].classList.add('on'); else { clearInterval(s.iv); delete s.dataset.say; if (done) done(); } }, 210); };
  const talk3 = d => d.paused ? `इस week के ${LIMIT} free calls हो गए। अब calls सीधे आपको आएँगी। Pro के साथ पूरा week cover है।` : `इस week मैंने ${d.a} calls उठाए। ${d.sp} ${d.spamH} रोके, और ${d.th} calls आप तक पहुँचाए। अब सिर्फ ${d.left} free calls बचे हैं।`;
  const ask3 = d => [['कौन सा plan सही है?', () => `इस week ${d.a} calls आए, इसलिए आपके लिए ${PLANS[d.pick].n} सही है।`, d.pick], ['Cancel हो सकता है?', () => 'हाँ, Equal app में दो tap में, कभी भी।'], ['AutoPay क्या है?', () => 'हर month payment अपने आप। 3 दिन पहले reminder आता है।']];
  SK[3] = {
    name: 'Voice in chat', idea: 'Equal tells you about your week out loud, and answers questions about the plans. Someone who doesn’t like reading can still decide.',
    tips: { trig: ['Words turn dark as Equal says them, and the dots in the orb become its voice.', 'Tap the orb to hear it again.'], pay: ['Tap a question. Equal answers, and picks the plan for you.', 'Tap a plan yourself at any time.'], chk: ['Equal says what you will pay before you pay it.', 'Change the way to pay and it says the new amount.'] },
    trig: d => `<header class="hd3 row"><span class="ib">${ic('back', 24)}</span><span class="mk3">${mark(22, '#fff')}</span><span class="col"><b>Equal AI</b><small data-sub>Talking about your week</small></span><button type="button" class="ib g press" data-go="no" aria-label="Close">${ic('x', 22)}</button></header>
      <div class="ch3"><span class="day3">Today</span><div class="m3 g" data-say><b>Equal AI</b><p>${words(talk3(d))}</p><small>9:41 AM</small></div><div class="st3 in" style="--d:900ms"><span><b>${d.a}</b>answered</span><span><b>${d.sp}</b>spam stopped</span><span><b>${d.th}</b>put through</span></div></div>
      <button type="button" class="ob3" aria-label="Hear it again">${orb(112)}</button><div class="ftr">${btn('pay', see)}${btn('no', 'Not now', 'ctb')}</div>`,
    pay: d => `<div class="body"><div class="hp3">${orb(84)}<h2>Which plan fits your week?</h2></div><div class="an3" hidden><div class="m3 g"><p></p></div></div><div class="qs3">${ask3(d).map((q, i) => `<button type="button" class="press" data-q="${i}">${q[0]}</button>`).join('')}</div>
      <div class="pl3">${ids().map(p => planBtn(p, `<span class="col"><span class="row" style="gap:8px"><b>${PLANS[p].n}</b>${picked(p)}</span><small>${PLANS[p].d}</small></span><span class="col pr3"><span>${price(p)}</span><small>${per(p)}</small></span>${rd()}`, 'row')).join('')}</div>${bens()}${revs()}<div style="height:140px"></div></div>${back('trig', 'ib g bk3 press')}
      <div class="ftr">${btn('chk', f('cta'))}<p class="fine">${f('fine')}</p></div>`,
    chk: () => `${back('pay', 'ib g bk3 press')}<div class="ck3"><div class="row">${orb(64)}<div class="m3 g left"><p></p></div></div></div><div class="pl3 c">${payBtn('auto', `<span class="col"><span class="row" style="gap:8px"><b>Monthly with AutoPay</b></span><small>Never pauses. We remind you 3 days before every charge. Cancel in two taps.</small><span class="tag">${f('save')}</span></span><b class="pp">${f('autop')}</b>${rd()}`, 'row')}
      ${payBtn('once', `<span class="col"><b>${f('oncel')}</b><small>${f('onced')}</small></span><b class="pp">${f('oncep')}</b>${rd()}`, 'row')}</div><div class="sm3"><div class="row sp"><span>${f('name')}</span><span>${f('full')}</span></div><div class="row sp if-first if-autopay"><span>First month with AutoPay</span><span>${f('off')}</span></div><div class="row sp t"><b>Pay today</b><b>${f('amt')}</b></div><small>${f('then')}</small></div>
      <div class="ftr">${btn('paid', f('paycta'))}${btn('no', 'Not now', 'ctb')}</div>`,
    line: () => `आज ₹${PF.amount()}। ${once() ? '10 दिन बाद अपने आप बंद।' : pay() === 'once' ? '30 दिन बाद अपने आप बंद।' : `फिर हर month ₹${cur().p}, जब तक आप चाहें।`}`,
    still(s, k) { $$('.m3 p span', s).forEach(e => e.classList.add('on')); if (k === 'chk') $('.m3 p', s).textContent = this.line(); },
    enter(s, k, d) {
      if (k === 'trig') { const go = () => say3(s, $('.m3 p', s), talk3(d), () => $('[data-sub]', s).textContent = 'Your week with Equal'); later(s, go, 350); $('.ob3', s).onclick = go; }
      if (k === 'pay') $$('[data-q]', s).forEach(b => b.onclick = () => { const q = ask3(d)[b.dataset.q]; $$('[data-q]', s).forEach(x => x.classList.toggle('on', x === b)); $('.an3', s).hidden = false; say3(s, $('.an3 p', s), q[1](), () => q[2] && setPlan(q[2])); });
      if (k === 'chk') later(s, () => say3(s, $('.m3 p', s), this.line()), 300);
    },
    sync(s, k) { if (k === 'chk') say3(s, $('.m3 p', s), this.line()); }
  };

  /* ==================== 4 · Voice glow ==================== */
  const light = '<span class="lt4"><i></i><i></i><i></i></span>';
  SK[4] = {
    name: 'Voice glow', idea: 'Dark and calm, with one green light. The light shows how much of the week is used, then marks the plan, then carries the payment.',
    tips: { trig: ['Each bar is one call. They light up one by one, and the last free ones stay dark.', 'The light in the bar is fuller when more of the week is used.'], pay: ['The light moves under the plan you pick.', 'The price glows in the same light.'], chk: ['Slide the button to pay. The light follows your finger and fills the screen.', 'Or press Enter on the keyboard.'] },
    trig: d => `<header class="hd4 row sp"><span class="row lg4">${mark(24, '#BAFF29')}<b>equal ai</b></span><button type="button" class="ib press" data-go="no" aria-label="Close">${ic('x', 22)}</button></header><div class="gr4 in"><h2><em>Hello, ${d.name}</em></h2><h2>${d.h}</h2></div>
      <div class="bars4" aria-label="${d.a} of ${LIMIT} free calls used">${Array.from({ length: LIMIT }, (_, i) => `<i class="${i < d.a ? 'on' : ''}" style="--n:${i};height:${i < d.a ? Math.round(34 + 66 * Math.abs(Math.sin(i * 1.9 + 1) * Math.cos(i * .7))) : 16}%"></i>`).join('')}</div><div class="row sp cp4"><span>${d.a} calls this week</span><span>${d.paused ? 'None left' : `${d.left} free left`}</span></div>
      <div class="c4 st4 in" style="--d:300ms"><div class="row sp"><span>${d.spamL[0].toUpperCase() + d.spamL.slice(1)}</span><b>${d.sp}</b></div><div class="row sp"><span>Put through to you</span><b>${d.th}</b></div></div><p class="p4">${d.p}</p>
      <div class="ftr"><button type="button" class="bar4" data-go="pay" style="--lv:${d.a / LIMIT}">${light}<b>${see}</b></button>${btn('no', 'Not now', 'ctb')}</div>`,
    pay: d => `<div class="body"><div class="hp4"><p>${d.head}</p><div class="am4">${f('price')}</div><p><s class="if-first">${f('was')}</s> ${f('per')}</p></div><div class="pl4">${ids().map(p => planBtn(p, `${light}<span class="col"><span class="row" style="gap:8px"><b>${PLANS[p].n}</b>${picked(p)}</span><small>${PLANS[p].d}</small></span><span class="pr4">${price(p)}</span>`, 'row')).join('')}</div>${bens()}${revs()}<div style="height:150px"></div></div>${back('trig', 'ib bk4 press')}
      <div class="ftr"><button type="button" class="bar4" data-go="chk" style="--lv:.8">${light}<b>${f('cta')}</b></button><p class="fine">${f('fine')}</p></div>`,
    chk: () => `<div class="flood4"></div>${back('pay', 'ib bk4 press')}<div class="hp4 c"><p>Pay today</p><div class="am4 xl">${f('amt')}</div><p>${f('then')}</p></div><div class="pl4">${payBtn('auto', `${light}<span class="col"><b>Monthly with AutoPay</b><small>Never pauses. We remind you 3 days before every charge. Cancel in two taps.</small><span class="tag">${f('save')}</span></span><span class="pr4"><b>${f('autop')}</b></span>`, 'row')}${payBtn('once', `${light}<span class="col"><b>${f('oncel')}</b><small>${f('onced')}</small></span><span class="pr4"><b>${f('oncep')}</b></span>`, 'row')}</div>
      <div class="ftr"><div class="bar4 sl4">${light}<b>Slide to pay ${f('amt')}</b><button type="button" class="th4" aria-label="Slide to pay">${ic('next', 24, 2.4)}</button></div>${btn('no', 'Not now', 'ctb')}</div>`,
    enter(s) {
      const b = $('.sl4', s), t = $('.th4', s); if (!b) return; const max = 353 - 56 - 10, set = x => { b.style.setProperty('--x', x + 'px'); s.style.setProperty('--fl', Math.max(0, x / max)); }; t.style.touchAction = 'none';
      drag(t, dx => { b.classList.add('mv'); set(Math.max(0, Math.min(max, dx))); }, dx => { b.classList.remove('mv'); if (dx > max * .82) { set(max); paid(); } else set(0); }); t.addEventListener('keydown', e => { if (e.key === 'Enter') { set(max); paid(); } });
    },
    busy(s) { const l = $('.sl4>b', s); if (l) l.textContent = 'Opening your UPI app'; }
  };
})();
