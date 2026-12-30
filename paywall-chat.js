/* Familiar chat paywall, every state. One thread: each state is a few messages added under the last ones.
   People, prices and plan rules come from paywall-flow.js, so both pages always say the same. */
(() => {
  'use strict';
  const { $, $$, st, D, F, f, ic, mark, planBtn, payBtn, rd, picked, price, per, wave, ids, PLANS, LIMIT, cur, once, pay } = PF;
  const Q = new URLSearchParams(location.search), CLEAN = Q.get('clean') === 'phone', reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NEXT = '30 January', WARN = '27 January';
  let mode = 'normal', upi = 'paid', at = 'open', cyc = 0, tried = 0; // cyc: paying again a month later. tried: the UPI app already failed once
  const ends = () => cyc ? '1 March' : NEXT, warn = () => cyc ? '26 February' : WARN;
  const calm = () => reduce || mode === 'lite', off = () => mode === 'off';

  /* ---------- messages ---------- */
  const clock = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  const ticks = r => `<u class="tk ${r ? 'read' : ''}">${off() ? clock : ic('check', 16, 2.4) + ic('check', 16, 2.4)}</u>`;
  const m = (t, tm, c = '') => `<div class="b ${c}"><p>${t}<small>${tm}</small></p></div>`;          // from Equal
  const u = (t, tm) => `<div class="b me"><p>${t}<small>${tm} ${ticks(1)}</small></p></div>`;          // from the person
  const day = t => `<span class="day">${t}</span>`;
  const acts = (...L) => `<div class="acts">${L.map(([go, t, i, main]) => `<button type="button" class="press ${main ? 'main' : ''}" data-to="${go}">${i ? ic(i, 19) : ''}<span>${t}</span></button>`).join('')}</div>`;
  const card = (cls, h, body, tm = '') => `<div class="b card ${cls}">${h ? `<b class="cap">${h}</b>` : ''}${body}${tm ? `<small class="end">${tm}</small>` : ''}</div>`;
  const kv = L => `<dl class="kv">${L.filter(Boolean).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const foot = (go, t, no, noT, x = '') => `${go ? `<button type="button" class="cta" data-to="${go}" ${x}>${t}</button>` : ''}${no ? `<button type="button" class="ctb" data-to="${no}">${noT}</button>` : ''}`;
  const load6 = `<span class="load6" aria-hidden="true">${'<i></i>'.repeat(6)}</span>`;
  const up = t => t[0].toUpperCase() + t.slice(1);
  const insT = d => d.ins > 1 ? `आपके ${d.ins} instructions` : 'आपका instruction';

  // what Equal says about the chosen plan. It uses this week's calls, so the advice can be checked
  const month = d => Math.round(d.a * 4.3 / 5) * 5;
  const why = d => ({
    try: '10 दिन के लिए पूरा Pro। सिर्फ़ ₹49, एक बार। अपने आप बंद हो जाएगा।',
    plus: month(d) >= 80 ? `आपकी calls month में करीब ${month(d)} होंगी। Plus में 80 हैं, तो थोड़ी कम पड़ेंगी।` : `आपकी calls month में करीब ${month(d)} होंगी। Plus में 80 हैं, तो काफ़ी हैं।`,
    pro: 'Pro में calls की कोई limit नहीं। पहला month ₹99, फिर ₹159।',
    biz: 'Business में Pro का सब कुछ, और customers को follow-up calls भी।'
  }[st.plan]);
  const ASK = [
    ['Cancel हो सकता है?', 'हाँ, कभी भी। Equal में दो tap, बस।'],
    ['AutoPay क्या है?', 'हर month payment अपने आप। हर बार 3 दिन पहले यहीं message आएगा।'],
    ['Free में क्या मिलेगा?', `हर week ${LIMIT} calls। Limit के बाद calls सीधे आपको आएँगी, Monday तक।`]
  ];

  /* ---------- the bigger messages ---------- */
  const report = d => card('rep', 'Your week', `<div class="big"><b data-n>${d.a}</b><span>calls answered<br>by Equal</span></div><div class="d20" role="img" aria-label="${d.a} of ${LIMIT} free calls used">${Array.from({ length: LIMIT }, (_, i) => `<i class="${i < d.a ? 'on' : ''} ${d.paused ? 'full' : ''}" style="--n:${i}"></i>`).join('')}</div><p class="left ${d.paused ? 'warn' : ''}">${d.paused ? `All ${LIMIT} free calls used. More on Monday` : `${d.left} of ${LIMIT} free calls left this week`}</p><div class="ln"><i class="r">${ic('shield', 19)}</i><span>${up(d.spamL)}</span><b>${d.sp}</b></div><div class="ln"><i class="y">${ic('in', 19)}</i><span>Put through to you</span><b>${d.th}</b></div>`);
  const list = () => `<div class="b card list"><b class="cap">Choose a plan</b>${ids().map(p => planBtn(p, `${rd()}<span class="col"><span class="nm"><b>${PLANS[p].n}</b>${picked(p)}</span><small>${PLANS[p].d}</small></span><span class="pr col"><b>₹${PLANS[p].first || PLANS[p].p}</b><small>${per(p)}</small>${PLANS[p].first ? `<small>then ₹${PLANS[p].p}</small>` : ''}</span>`, 'row')).join('')}</div>`;
  const asks = got => `<div class="asks">${ASK.map((a, i) => i === got ? '' : `<button type="button" class="press" data-ask="${i}">${a[0]}</button>`).join('')}</div>`;
  const note = d => `<div class="b card vn"><b class="cap">A call Equal took: ${d.call}</b><div class="row"><button type="button" class="pb press" data-play aria-label="Play the call">${ic('play', 20)}</button><span class="wv">${wave(32)}</span><small data-t>${mode === 'lite' ? 'Tap to load' : '0:12'}</small></div><p class="sub">“${d.said}”</p></div>`;
  const gets = d => `<div class="b card get"><b class="cap">What you get with ${f('name')}</b>${[['tel', f('b1'), f('b1s')], ['note', `Your ${d.ins} instruction${d.ins > 1 ? 's' : ''} on every call`, `“${d.inst}”`], ['rec', 'Every recording and transcript', 'Listen back to any call']].map(([i, a, b]) => `<div class="ln top"><i>${ic(i, 18)}</i><span><b>${a}</b><small>${b}</small></span></div>`).join('')}</div>`;
  const rev = d => `<div class="b card"><b class="cap">What people say</b><span class="stars" aria-label="5 stars">★★★★★</span><p class="sub">${d.rev}</p><small class="smpl"><span class="smp">Sample</span>Replace with a real review</small></div>`;
  const bill = () => `<div class="b card bill"><div class="amt"><span>Pay Equal AI</span><b>${f('amt')}</b><span>${f('name')} · ${f('then')}</span></div>
    ${payBtn('auto', `${rd()}<span class="col"><span class="nm"><b>Monthly with AutoPay</b></span><small>Never pauses. We message you 3 days before every payment. Cancel anytime.</small></span><span class="pr col"><b>${f('autop')}</b><span class="tag if-first">${f('save')}</span></span>`, 'row')}
    ${payBtn('once', `${rd()}<span class="col"><span class="nm"><b>${f('oncel')}</b></span><small>${f('onced')}</small></span><span class="pr col"><b>${f('oncep')}</b></span>`, 'row')}
    <div class="safe">${ic('lock', 16)}You approve it in your UPI app</div></div>`;
  const status = (cls, icon, h, t, rows) => `<div class="b card stat ${cls}"><div class="hd"><i>${icon}</i><span><b>${h}</b><small>${t}</small></span></div>${rows ? kv(rows) : ''}</div>`;
  const plain = () => [['Plan', cur().n], ['Amount', F.amt()], ['Paying with', pay() === 'auto' ? 'UPI AutoPay' : 'UPI, once']];
  const receipt = d => `<div class="b card paidc"><div class="join">${calm() ? `<span class="disc">${mark(44)}</span>` : '<eq-join></eq-join>'}<div class="burst" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<i style="--a:${i * 22.5}deg;--r:${92 + (i * 37) % 46}px;--s:${5 + i % 3 * 3}px"></i>`).join('')}</div></div><div class="ok"><b>${F.amt()} paid</b><span>${cur().n} is on</span></div>${kv(once() ? [['Ends on', '9 January'], ['After that', `${LIMIT} free calls a week`]] : pay() === 'once' ? [['Ends on', ends()], ['Next payment', 'None']] : [['Next payment', `${F.full()} on ${ends()}`], ['Reminder', warn()]])}</div>`;

  /* ---------- every state ----------
     from: the state before it (its messages stay above). tall: starts at the top of the screen. set: what must be true. */
  const S = {
    open: { g: 'The paywall opens', n: '17 calls', set: { why: 'both' }, note: 'Equal reports the week first, then asks. The person sees what they got before they see a price.', say: d => [day('Today'), m(`इस week मैंने आपके ${d.a} calls संभाले।`, '9:41'), report(d), m(`${d.ins} instructions भी follow किए। Pro के साथ पूरा week cover है।`, '9:41'), acts(['plans', 'See plans from ₹49', 'note', 1], ['later', 'Not now'])] },
    calls: { g: 'The paywall opens', n: '16 calls', set: { why: 'calls' }, note: 'Opened by the number of calls alone, so instructions are not mentioned.', say: d => [day('Today'), m(`Busy week है! ${d.a} calls संभाल लिए।`, '9:41'), report(d), m('Pro के साथ calls की कोई limit नहीं।', '9:41'), acts(['plans', 'See plans from ₹49', 'note', 1], ['later', 'Not now'])] },
    ins: { g: 'The paywall opens', n: '3 instructions', set: { why: 'ins' }, note: 'Opened by the third instruction. It shows the person their own instruction at work.', say: d => [day('Today'), m(`आपके ${d.ins} instructions काम कर रहे हैं।`, '9:41'), card('quote', 'Your instruction', `<p class="sub">“${d.inst}”</p>`), report(d), m('Pro में ये हर call पर लगेंगे।', '9:41'), acts(['plans', 'See plans from ₹49', 'note', 1], ['later', 'Not now'])] },
    limit: { g: 'The paywall opens', n: 'Limit reached', set: { why: 'paused' }, note: 'Says plainly what happens to calls now, and when the free ones come back.', say: d => [day('Today'), m(`इस week के ${LIMIT} free calls पूरे हो गए।`, '9:41'), report(d), m('अब calls सीधे आपको आएँगी, Monday तक। अभी वापस चाहिए, तो plan ले सकते हैं।', '9:41'), acts(['plans', 'Turn Equal back on', 'tel', 1], ['later', 'Wait till Monday'])] },
    later: { g: 'The paywall opens', n: 'Not now', from: () => ({ both: 'open', calls: 'calls', ins: 'ins', paused: 'limit' })[st.why], note: 'No second push. Equal says what happens next, and the plans stay one tap away.', say: d => [u(d.paused ? 'Monday तक रुकते हैं' : 'अभी नहीं', '9:42'), m(d.paused ? 'ठीक है। Monday को free calls वापस आ जाएँगे।' : `ठीक है। ${d.left} free calls बाकी हैं। Plans यहीं मिलेंगे।`, '9:42'), acts(['plans', 'See plans', 'note'])] },

    load: { g: 'Plans', n: 'Loading', from: 'open', tall: 1, note: 'On a slow network the shape of the list comes first, so the screen does not jump.', say: () => [u('Plans दिखाइए', '9:42'), `<div class="b card list skel" aria-label="Loading plans"><b class="cap">Choose a plan</b>${'<div class="row"><i class="c"></i><span><i></i><i class="w"></i></span><i class="p"></i></div>'.repeat(3)}</div>`], foot: () => foot('', '') },
    nolist: { g: 'Plans', n: 'Could not load', from: 'open', note: 'One line on what went wrong and one button to fix it.', say: () => [u('Plans दिखाइए', '9:42'), m('Plans load नहीं हुए। Network check करके दोबारा try कीजिए।', '9:42'), acts(['plans', 'Try again', 'loop', 1])] },
    plans: { g: 'Plans', n: 'Choose a plan', from: () => ({ both: 'open', calls: 'calls', ins: 'ins', paused: 'limit' })[st.why], tall: 1, note: 'Tap a plan and Equal answers with your own numbers. Below: questions, a real call, what you get.', say: d => [u('Plans दिखाइए', '9:42'), list(), `<div class="b" data-why><p>${why(d)}<small>9:42</small></p></div>`, asks(), note(d), gets(d), rev(d)], foot: () => `${foot('chk', f('cta'))}<p class="fine">${f('fine')}</p>` },
asked: { g: 'Plans', n: 'A question', like: 'plans', note: 'Doubts are answered in the chat, before paying. The plan list above stays open.', say: d => [u('Plans दिखाइए', '9:42'), list(), `<div class="b" data-why><p>${why(d)}<small>9:42</small></p></div>`, u(ASK[0][0], '9:43'), m(ASK[0][1], '9:43'), asks(0), note(d), gets(d), rev(d)] },

    chk: { g: 'Checkout', n: 'AutoPay', from: 'plans', tall: 1, set: { pay: 'auto', many: 1 }, note: 'The payment is a message. Today’s price, the next price and both ways to pay are in one place.', say: d => [u(`${cur().n} चाहिए`, '9:44'), bill(), m(`Payment होते ही ${insT(d)} हर call पर ${d.ins > 1 ? 'लगेंगे' : 'लगेगा'}।`, '9:44')], foot: () => foot('wait', f('paycta'), 'plans', 'Change plan') },
    chk1: { g: 'Checkout', n: 'Pay once', like: 'chk', set: { pay: 'once', many: 1 }, note: 'Costs more, and the message says so. It also says that Equal pauses after 30 days.' },
    chk10: { g: 'Checkout', n: '10 days', like: 'chk', set: { plan: 'try' }, note: 'The 10-day plan is a single payment, so AutoPay is not offered at all.' },

    wait: { g: 'Payment', n: 'Waiting for UPI', from: 'chk', live: 1, note: 'The person is in their UPI app. If they come back early, they can open it again or stop.', say: () => [u(`${F.amt()} pay कर रहे हैं`, '9:45'), status('wait', load6, 'Approve in your UPI app', 'This chat updates by itself', plain())], foot: () => foot('wait', 'Open UPI app again', 'back', 'Cancel payment') },
    slow: { g: 'Payment', n: 'Bank is slow', from: 'wait', note: 'The riskiest moment: money may have left. So there is no Pay button, only Check again.', say: () => [status('slow', load6, 'Waiting for your bank', 'This can take a few minutes', plain()), m('अगर पैसे कट गए हैं, तो दोबारा pay मत कीजिए। Bank का जवाब आते ही यहीं बता देंगे।', '9:46')], foot: () => foot('paid', 'Check again', 'open', 'I’ll come back later') },
    fail: { g: 'Payment', n: 'Payment failed', from: 'wait', note: 'What happened, what it means for their money, and one way forward.', say: () => [status('bad', ic('x', 22, 2.6), 'Payment did not go through', 'Your plan has not changed', plain()), m('Payment पूरा नहीं हुआ। अगर पैसे कटे हैं, तो bank वापस कर देगा।', '9:46')], foot: () => foot('wait', `Try ${F.amt()} again`, 'chk', 'Pay another way') },
    noauto: { g: 'Payment', n: 'AutoPay refused', from: 'wait', set: { pay: 'auto', many: 1 }, note: 'Some banks and apps do not allow AutoPay. The person can still buy one month.', say: () => [status('bad', ic('loop', 21), 'AutoPay was not set up', 'Your bank or UPI app did not allow it'), m(`कोई बात नहीं। एक month के लिए ${F.full()} एक बार pay कर सकते हैं।`, '9:46')], foot: () => foot('once', `Pay ${F.full()} once`, 'wait', 'Try AutoPay again') },
    back: { g: 'Payment', n: 'Came back', from: 'wait', note: 'They closed the UPI app. Nothing is lost: the plan and the price are still here.', say: () => [m(`Payment नहीं हुआ, कोई बात नहीं। ${cur().n} यहीं है, जब आप चाहें।`, '9:46')], foot: () => foot('wait', f('paycta'), 'chk', 'Pay another way') },
    paid: { g: 'Payment', n: 'Paid', from: 'wait', tall: 1, note: 'Loose dots join into the Equal logo, and the message becomes the receipt they can find again.', say: d => [receipt(d), m(`हो गया! अब ${insT(d)} हर call पर ${d.ins > 1 ? 'लगेंगे' : 'लगेगा'}।`, '9:46', 'aft')], foot: () => foot('open', 'Done') },

    remind: { g: 'After paying', n: '3-day reminder', set: { pay: 'auto', many: 1 }, note: 'The promise made at checkout, kept. Cancel is right here, not hidden in settings.', say: () => [day(WARN), m(`3 दिन बाद ${cur().n} का next payment है।`, '10:00'), card('', 'Next payment', kv([['Plan', cur().n], ['Amount', F.full()], ['On', NEXT], ['Paying with', 'UPI AutoPay']])), acts(['keep', `Keep ${cur().n}`, 'check', 1], ['stop', 'Cancel AutoPay'])] },
    keep: { g: 'After paying', n: 'Kept', from: 'remind', set: { pay: 'auto', many: 1 }, note: 'One short answer, so they know it was heard.', say: () => [u('चलने दीजिए', '10:01'), m(`ठीक है। ${cur().n} चलता रहेगा।`, '10:01')] },
    stop: { g: 'After paying', n: 'Cancel AutoPay?', from: 'remind', set: { pay: 'auto', many: 1 }, note: 'The second of the two taps. It says what they keep, without begging.', say: () => [u('AutoPay cancel करना है', '10:01'), m(`ठीक है। ${cur().n} ${NEXT} तक चलेगा, फिर हर week ${LIMIT} free calls।`, '10:01'), acts(['stopped', 'Yes, cancel AutoPay', 'x', 1], ['keep', `Keep ${cur().n}`])] },
    stopped: { g: 'After paying', n: 'Cancelled', from: 'stop', set: { pay: 'auto', many: 1 }, note: 'Proof that no more money will be taken.', say: () => [status('done', ic('check', 22, 2.6), 'AutoPay is cancelled', 'No more payments will be taken', [['Plan', cur().n], ['Works until', NEXT]]), m('हो गया। वापस आना हो, तो plans यहीं हैं।', '10:02')] },
    renew: { g: 'After paying', n: 'Renewal failed', set: { pay: 'auto', many: 1 }, note: 'AutoPay can fail when the balance is low. One tap pays it by hand.', say: () => [day(NEXT), status('bad', ic('loop', 21), 'AutoPay did not go through', 'Your bank did not send the payment', [['Plan', cur().n], ['Amount', F.full()]]), m(`Balance check करके दोबारा pay कीजिए। तब तक हर week ${LIMIT} free calls हैं।`, '10:00'), acts(['again', `Pay ${F.full()} now`, '', 1], ['plans', 'Change plan'])] },
    ended: { g: 'After paying', n: 'Month is over', set: { pay: 'once', many: 1 }, note: 'For people who paid once. Equal has paused, as it said it would.', say: () => [day(NEXT), m(`आपका ${cur().n} month आज पूरा हुआ।`, '10:00'), m('Equal अभी paused है, और calls सीधे आपको आएँगी।', '10:00', 'mid'), acts(['again', `Pay ${F.full()} for another month`, '', 1], ['chk', 'Use AutoPay, never pauses'])] }
  };
  ['chk1', 'chk10', 'asked'].forEach(k => S[k] = { ...S[S[k].like], ...S[k] });
  const fromOf = k => { const x = S[k].from; return typeof x === 'function' ? x() : k === 'wait' ? (once() ? 'chk10' : pay() === 'once' ? 'chk1' : 'chk') : x; };
  const need = k => { const n = S[k].set || {}; if (n.why) st.why = n.why; if (n.plan) st.plan = n.plan; if (n.many && once()) st.plan = 'pro'; if (n.pay) st.pay = n.pay; };

  /* ---------- the thread ---------- */
  const sbar = '<div class="sb"><span>9:41</span><svg width="78" height="14" viewBox="0 0 78 14" fill="currentColor"><rect y="8.500" width="3.200" height="4.500" rx="1"/><rect x="5" y="6" width="3.200" height="7" rx="1"/><rect x="10" y="3.500" width="3.200" height="9.500" rx="1"/><rect x="15" y="1" width="3.200" height="12" rx="1"/><path d="M34 2.500c2.600 0 5 1 6.800 2.700l1.300-1.400A11.700 11.700 0 0 0 34 .6c-3.100 0-6 1.200-8.100 3.200l1.300 1.400A9.800 9.800 0 0 1 34 2.500zm0 4.200c1.500 0 2.800.6 3.800 1.500l1.300-1.400a7.400 7.400 0 0 0-10.200 0l1.300 1.400c1-.9 2.300-1.500 3.800-1.500zM34 13l2.300-2.500a3.300 3.300 0 0 0-4.600 0z"/><rect x="49.500" y="1" width="23" height="12" rx="3.800" fill="none" stroke="currentColor" stroke-opacity=".4"/><rect x="51.300" y="2.800" width="19.400" height="8.400" rx="2.300"/><path d="M74.300 5v4c.9-.3 1.400-1.100 1.400-2s-.5-1.700-1.400-2z" opacity=".5"/></svg></div><i class="hi"></i>';
  const meta = s => { s.dataset.plan = st.plan; s.dataset.pay = pay(); s.dataset.once = once() ? 1 : 0; s.dataset.first = cur().first ? 1 : 0; s.dataset.who = st.who; };
  const sect = (k, old) => `<section class="sc ${S[k].tall ? 'tall' : ''}" data-s="${k}" ${old ? 'inert' : ''}>${S[k].say(D()).join('')}</section>`;
  const footer = (s, k) => { const h = S[k].foot ? S[k].foot() : ''; $('.ftr', s).innerHTML = h; s.dataset.foot = h ? 1 : 0; const c = $('.ftr .cta', s); if (off() && c && ['wait', 'paid', 'once'].includes(c.dataset.to)) { c.disabled = true; c.textContent = 'Waiting for network'; } };
  function build(k) { // a whole screen, with the messages that came before
    const chain = [...olds(k).reverse(), k];
    const s = document.createElement('div'); s.className = `scr chat m-${mode}`; meta(s);
    s.innerHTML = `<header class="hd row"><button type="button" class="ib press" data-to="up" aria-label="Back">${ic('back', 24)}</button><span class="av">${mark(23)}</span><span class="col"><b>Equal AI</b><small data-sub>${off() ? 'Waiting for network' : 'online'}</small></span></header>${off() ? '<div class="net" role="status">No network. You can still read this chat.</div>' : ''}<div class="thr"><i class="gap"></i>${chain.map((c, i) => sect(c, i < chain.length - 1)).join('')}</div><div class="ftr"></div>${sbar}`;
    footer(s, k); return s;
  }
  const phone = () => $('#ph .scr'), alive = s => s.isConnected && s === phone();
  const place = (s, k, soft) => { // tall states start under the header, the others sit at the bottom, like any chat
    const t = $('.thr', s), e = $$('.sc', s).pop(); const top = S[k].tall && $$('.sc', s).length > 1 ? e.offsetTop : t.scrollHeight; if (soft && s.goal === top) return; s.goal = top; t.scrollTo({ top, behavior: soft && !calm() ? 'smooth' : 'auto' });
  };
  let run = 0;
  function arrive(s, k, quick, fresh) { // messages come one by one, with typing in between. A tap shows them all
    const me = ++run, box = $$('.sc', s).pop(), L = [...box.children], sub = $('[data-sub]', s); let ty; after(s, k); if (calm() || quick) { place(s, k); return done(); }
    L.forEach(e => e.classList.add('hold')); ty = document.createElement('div'); ty.className = 'b typ'; ty.innerHTML = '<span class="dots3"><i></i><i></i><i></i></span>'; let i = 0;
    const all = () => { if (me !== run) return; L.forEach(e => e.classList.remove('hold')); done(); place(s, k); }; $('.thr', s).addEventListener('pointerdown', all, { once: true });
    const step = () => { if (me !== run || !alive(s)) return; ty.remove(); const e = L[i++]; if (!e) return done(); e.classList.remove('hold'); e.classList.add('got'); place(s, k, 1); if (i >= L.length) return done(); const n = L[i], q = n.matches('.b:not(.me)') && i < 4 && !off(); if (q && !S[k].tall) { n.before(ty); sub.textContent = 'typing…'; place(s, k, 1); } setTimeout(step, q ? (S[k].tall ? 260 : 720) : 170); };
    place(s, k, !fresh); step();
    function done() { ty?.remove(); if (me === run) { run++; sub.textContent = off() ? 'Waiting for network' : 'online'; } }
  }
  function after(s, k) {
    if (k === 'paid') { const c = $('.paidc', s), j = $('eq-join', c), on = () => c.classList.add('on'); if (!j || calm()) return on(); j.addEventListener('landed', on); setTimeout(on, 3400); }
    const n = $$('[data-n]', s).pop(); if (n && !calm() && ['open', 'calls', 'ins', 'limit'].includes(k)) { const to = D().a, t0 = performance.now() + 1100; const go = t => { if (!n.isConnected) return; const p = Math.max(0, Math.min(1, (t - t0) / 900)); n.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); }
  }
  const olds = k => { const L = []; for (let p = fromOf(k); p && !L.includes(p); p = fromOf(p)) L.push(p); return L; };
  // how: 'on' the thread carries on under the last message, 'back' an earlier point, already read, '' a fresh start
  function open(k, how = '') {
    const s = phone(); need(k); at = k;
    if (how === 'on' && s) { $$('.sc', s).forEach(e => e.inert = true); meta(s); $('.thr', s).insertAdjacentHTML('beforeend', sect(k)); footer(s, k); arrive(s, k); }
    else { const n = build(k); $('#ph').replaceChildren(n); arrive(n, k, how === 'back', 1); }
    if (how === 'on' && k === 'wait') answer();
    side(); if (!CLEAN) history.replaceState(null, '', `#${k}`);
  }
  let wt; // the UPI app answers after a moment. A second try always works, so the way out of each problem can be seen
  function answer() { clearTimeout(wt); const s = phone(); wt = setTimeout(() => { if (!alive(s) || at !== 'wait') return; const r = tried || (upi === 'noauto' && pay() !== 'auto') ? 'paid' : upi; tried = 1; open(r, 'on'); }, calm() ? 1400 : 3000); }
  function tap(to) {
    if (to === 'up') { const p = fromOf(at); return p ? open(p === 'wait' ? fromOf('wait') : p, 'back') : S[at].g === 'The paywall opens' ? open('later', 'on') : open('open'); }
    if (at === 'wait' && to === 'wait') { answer(); const e = $('.sc:last-child .stat small', phone()); if (e) { e.textContent = 'Opening your UPI app…'; } return; }
    if (to === 'again') { cyc = 1; st.pay = 'once'; to = 'wait'; } if (to === 'once') { st.pay = 'once'; to = 'wait'; }
    if (to === 'open') { cyc = tried = 0; st.plan = PICK[st.who]; st.pay = 'auto'; return open('open'); }
    if (to === 'chk') { if (at === 'ended') cyc = 1; if (once()) to = 'chk10'; }
    open(to, to !== 'wait' && olds(at).includes(to) ? 'back' : 'on');
  }
  function reply(b) { // a question gets its answer right here, so the plans above can still be changed
    const s = phone(), a = ASK[+b.dataset.ask], box = b.parentNode, t = $('.thr', s), see = () => { const y = box.getBoundingClientRect().bottom - $('.ftr', s).getBoundingClientRect().top; if (y > -8) t.scrollBy({ top: y / k0() + 12, behavior: calm() ? 'auto' : 'smooth' }); };
    b.remove(); box.insertAdjacentHTML('beforebegin', u(a[0], '9:43').replace('b me', 'b me got')); if (!box.children.length) box.style.minHeight = 0; const put = () => { ty.outerHTML = m(a[1], '9:43', 'got'); see(); }, ty = document.createElement('div'); ty.className = 'b typ'; ty.innerHTML = '<span class="dots3"><i></i><i></i><i></i></span>'; box.before(ty); see(); if (calm()) put(); else setTimeout(put, 750);
  }
  const k0 = () => parseFloat(getComputedStyle($('.phones .fit')).getPropertyValue('--k')) || 1;
  function sync() { // a plan or a way to pay was chosen: only what changed moves
    const s = phone(); meta(s); $$('.sc:not([inert]) [data-plan]', s).forEach(b => b.setAttribute('aria-pressed', b.dataset.plan === st.plan)); $$('.sc:not([inert]) button[data-pay]', s).forEach(b => b.setAttribute('aria-pressed', b.dataset.pay === pay()));
    $$('.sc:not([inert]) [data-f],.ftr [data-f]', s).forEach(e => { const v = F[e.dataset.f](); if (e.textContent === v) return; e.textContent = v; e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); });
    const w = $('.sc:not([inert]) [data-why]', s); if (w) { const say = () => { w.innerHTML = `<p>${why(D())}<small>9:42</small></p>`; }; clearTimeout(w.t); if (calm()) say(); else { w.innerHTML = '<span class="dots3"><i></i><i></i><i></i></span>'; w.t = setTimeout(say, 520); } }
  }
  function play(b) {
    const s = phone(), v = b.closest('.vn'), W = $$('.wv i', v), T = $('[data-t]', v), end = () => { clearInterval(v.iv); v.on = 0; b.innerHTML = ic('play', 20); b.setAttribute('aria-label', 'Play the call'); W.forEach(x => x.classList.remove('on')); T.textContent = '0:12'; };
    if (v.on) return end(); v.on = 1; let i = 0; const go = () => { b.innerHTML = ic('pause', 20); b.setAttribute('aria-label', 'Stop'); v.iv = setInterval(() => { if (!alive(s) || i >= W.length) return end(); W[i++].classList.add('on'); T.textContent = `0:${String(Math.ceil(12 - i * .375)).padStart(2, '0')}`; }, 375); };
    if (mode === 'lite' && !v.got) { T.textContent = 'Loading…'; setTimeout(() => { v.got = 1; if (v.on) go(); }, 900); } else go();
  }

  /* ---------- the page ---------- */
  const PH = { normal: 'Normal', lite: 'Lite', off: 'No signal', large: 'Large text' }, UPI = { paid: 'Paid', slow: 'Bank is slow', fail: 'Fails', noauto: 'AutoPay refused', back: 'Closed early' }, WHO = { pro: 'Professional', biz: 'Small business', flood: 'Too many calls' }, PICK = { pro: 'pro', biz: 'biz', flood: 'plus' };
  const groups = () => Object.entries(S).reduce((o, [k, v]) => ((o[v.g] ||= []).push([k, v.n]), o), {});
  const pill = (L, a, on) => L.map(([v, t]) => `<button type="button" data-${a}="${v}" aria-pressed="${v === on}">${t}</button>`).join('');
  // inside paywall.html: tell the page what the phone shows, and do what its controls say
  const tell = m => { if (parent !== window) parent.postMessage({ pw: 'chat', ...m }, '*'); };
  addEventListener('message', e => { const p = e.data && e.data.pwset; if (!p) return; cyc = tried = 0; if (p.who) st.who = p.who; if (p.upi) upi = p.upi; if (p.mode) mode = p.mode; if (p.at || p.who) { st.plan = PICK[st.who]; st.pay = 'auto'; } if (p.at && (p.at === 'later' || S[p.at].g !== 'The paywall opens')) st.why = 'both'; if (p.at || p.who || p.mode) open(p.at || at); else side(); });
  document.addEventListener('keydown', e => { if (e.key.startsWith('Arrow') || e.key === 'Escape') tell({ key: e.key }); });
  function side() {
    tell({ now: { at, who: st.who, upi, mode }, note: S[at].note, states: groups(), lists: { who: WHO, mode: PH, upi: UPI } });
    $('#title').textContent = S[at].n; $('#note').textContent = S[at].note;
    $('#groups').innerHTML = Object.entries(groups()).map(([g, L]) => `<div class="group"><h2>${g}</h2><div class="pill">${pill(L, 'st', at)}</div></div>`).join('');
    $('#who').innerHTML = pill(Object.entries(WHO), 'w', st.who); $('#upi').innerHTML = pill(Object.entries(UPI), 'u', upi); $('#mode').innerHTML = pill(Object.entries(PH), 'm', mode);
  }
  function wall(on) {
    $('#states').hidden = !on; $('#page').hidden = on; if (!on) return; scrollTo(0, 0); const keep = { ...st }, km = mode, w = $('#states'); run++;
    const add = (box, k, md, label) => { Object.assign(st, { plan: PICK[st.who], pay: 'auto', why: 'both' }); need(k); mode = md; const c = document.createElement('div'); c.innerHTML = `<div class="fit"><div class="phone still"></div><button type="button" data-st="${k}" data-md="${md}" aria-label="Open ${label}"></button></div><p>${label}</p>`; box.append(c); const s = build(k); $('.phone', c).append(s); $$('.paidc', s).forEach(p => { p.classList.add('on'); $('.join', p).innerHTML = `<span class="disc">${mark(44)}</span>`; }); place(s, k); };
    w.innerHTML = '<header><h1>Familiar chat, every state</h1><button class="all-b" type="button" data-shut="1">Back to the phone</button></header>';
    const sec = t => { const d = document.createElement('div'); d.innerHTML = `<h3>${t}</h3><div class="many"></div>`; w.append(d); return $('.many', d); };
    Object.entries(groups()).forEach(([g, L]) => { const b = sec(g); L.forEach(([k, n]) => add(b, k, 'normal', n)); });
    const b = sec('On other phones'); [['plans', 'lite', 'Lite: no motion'], ['plans', 'off', 'No signal: plans'], ['chk', 'off', 'No signal: checkout'], ['open', 'large', 'Large text: opening'], ['plans', 'large', 'Large text: plans'], ['chk', 'large', 'Large text: checkout']].forEach(a => add(b, ...a)); Object.assign(st, keep); mode = km;
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
    if (t.closest('#ph')) {
      if (d.plan) { if (d.plan !== st.plan) { st.plan = d.plan; sync(); } return; } if (d.pay) { if (!once() && d.pay !== st.pay) { st.pay = d.pay; sync(); } return; }
      if ('play' in d) return play(t); if (d.ask) return reply(t); if (d.to) return tap(d.to);
      return;
    }
    if (d.st && d.md && parent !== window) return tell({ pick: { at: d.st, mode: d.md } }); if (d.shut && parent !== window) return tell({ close: 1 });
    if (d.st) { cyc = tried = 0; if (d.md) { mode = d.md; wall(false); } st.plan = PICK[st.who]; st.pay = 'auto'; if (d.st === 'later' || S[d.st].g !== 'The paywall opens') st.why = 'both'; open(d.st); } else if (d.w) { st.who = d.w; st.plan = PICK[d.w]; st.pay = 'auto'; open(at); } else if (d.u) { upi = d.u; tried = 0; side(); } else if (d.m) { mode = d.m; open(at); } else if (t.id === 'all') wall(true); else if (d.shut) { wall(false); open(at); }
  });
  const fit = () => $('.phones .fit').style.setProperty('--k', CLEAN ? 1 : innerWidth <= 900 ? Math.min(1, (innerWidth - 76) / 393) : Math.min(1, Math.max(.6, (innerHeight - 100) / 852)));
  if (CLEAN) document.documentElement.classList.add('clean'); if (parent !== window) document.documentElement.classList.add('dark'); if (WHO[Q.get('who')]) st.who = Q.get('who'); st.plan = PICK[st.who]; if (PH[Q.get('phone')]) mode = Q.get('phone'); if (UPI[Q.get('upi')]) upi = Q.get('upi');
  const read = () => { const k = location.hash.slice(1); return S[k] ? k : 'open'; }; addEventListener('hashchange', () => open(read())); addEventListener('resize', fit); fit(); open(read()); if (Q.has('all')) wall(true);
  window.PC = { S, st, open, tap, now: () => at };
})();
