/* Variation B of gold-flow.html: our paywall flow (paywall-flow.js: same steps, words and prices as the Gold sheet), in the design of the live Equal Gold screens in Figma. */
(() => {
  'use strict';
  const { $, ic, btn, planBtn, payBtn, rd, f, bens, revs, cur, PLANS, LIMIT, ids, SK, st, D, A } = PF, G = 'assets/paywall/gold/', W = 'assets/wrapped/', base = SK[0];
  Object.keys(SK).forEach(k => delete SK[k]); Object.defineProperty(SK, 0, { value: { name: 'Equal Gold design' }, enumerable: false }); // only this skin on this page
  const obj = { try: A + 'gcoin.webp', plus: A + 'plus.webp', pro: G + 'crown.webp', biz: G + 'crown.webp' };
  const see = `See plans ${ic('next', 18, 2.4)}`, back = to => btn(to, ic('back', 24), 'ib bk92 press', 'aria-label="Back"');
  const arcs = '<svg class="arc92" width="120" height="70" viewBox="0 0 120 70" fill="none" stroke="#fff" stroke-opacity=".28" aria-hidden="true"><circle cx="88" cy="70" r="26"/><circle cx="88" cy="70" r="36"/><circle cx="88" cy="70" r="46"/><circle cx="88" cy="70" r="56"/></svg>';
  SK[92] = {
    name: 'Our flow', idea: 'The same steps, words and prices as our Gold sheet, drawn like the live Equal Gold screens.',
    tips: { trig: ['Pull the sheet down to close it. The gold card on Home opens it again.', 'The bar fills with the calls used this week.'], pay: ['Switch plans: the price on the dark card rolls to the new one.', 'Scroll for benefits and reviews.'], chk: ['Change how to pay and watch the total.', 'Press Pay to see the end.'] },
    trig: d => `<div class="hm92"><img src="${W}home-top.webp" class="h0" style="top:0" alt=""><span class="pl92"><img src="${G}crown.webp" alt="">Upgrade</span>
      <button type="button" class="hc92" data-open><span class="col"><b>${d.paused ? 'Equal is paused till Monday' : `${d.a} of ${LIMIT} free calls used`}</b><small>${d.paused ? 'New calls ring you' : `${d.left} left this week`}</small><span class="hb92">See plans</span></span><i></i><img src="${G}crown.webp" alt=""></button>
      <img src="${W}home-search.webp" class="h0" style="top:300px" alt=""><img src="${W}home-rows.webp" class="h0" style="top:368px" alt=""><img src="${W}home-tab.webp" class="h0" style="top:743px" alt=""></div>
      <div class="dim0"></div><section class="sheet0"><i class="grab"></i><img src="${G}crown.webp" class="top92" alt=""><h2>${d.h}</h2><p class="p0">${d.p}</p>
      <div class="dk92 w"><div class="st92">${[[d.a, 'calls answered'], [d.sp, d.spamL], [d.th, 'put through']].map(([n, t]) => `<span><b data-c="${n}">${n}</b>${t}</span>`).join('')}</div><div class="m0"><i style="--v:${d.a / LIMIT}"></i></div><small class="row sp"><span>This week</span><span>${d.a} of ${LIMIT} free calls</span></small></div>
      ${btn('pay', see)}${btn('no', 'Not now', 'ctb')}</section>`,
    pay: d => `<div class="body"><i class="sun92"></i><div class="hd92"><img src="${obj[st.plan]}" class="ob92" alt=""><p>Equal handled ${d.a} calls for ${d.name} this week</p><h2>Get Equal <span data-f="short">${cur().s}</span></h2></div>
      <div class="tb92">${ids().map(p => planBtn(p, `<b>${PLANS[p].s}</b>`)).join('')}</div>
      <div class="dk92">${arcs}<span class="bd92" data-bd ${st.plan === d.pick ? '' : 'hidden'}>Picked for you</span><div class="row pr92"><s class="if-first">${f('was')}</s><b>${f('price')}</b><span>${f('per')}</span></div><p>${f('desc')}</p></div>
      ${bens()}${revs()}<div style="height:170px"></div></div>${back('trig')}<button type="button" class="fa92">FAQs</button>
      <div class="ftr">${btn('chk', f('cta'))}<p class="fine">${f('fine')}</p></div>`,
    chk: () => `<div class="body"><i class="sun92 s"></i><div class="hd92 c"><p>${f('name')}, billed by Equal</p><h2>How do you want to pay?</h2></div><div class="op92">
      ${payBtn('auto', `<span class="bd92">${f('save')}</span><div class="row sp"><span class="row" style="gap:10px">${rd()}<b>Monthly with AutoPay</b></span><b class="p">${f('autop')}</b></div><ul><li>Equal never pauses. It renews on its own</li><li>We remind you 3 days before every charge</li><li>Cancel in Equal in two taps</li></ul>`)}
      ${payBtn('once', `<div class="row sp"><span class="row" style="gap:10px">${rd()}<b>${f('oncel')}</b></span><b class="p">${f('oncep')}</b></div><ul><li>${f('onced')}</li></ul>`)}</div>
      <div class="su92"><div class="row sp"><span>${f('name')}</span><span>${f('full')}</span></div><div class="row sp gr if-first if-autopay"><span>First month with AutoPay</span><span>${f('off')}</span></div><div class="row sp t"><b>Pay today</b><b>${f('amt')}</b></div><p>${f('then')}</p></div><div style="height:160px"></div></div>${back('pay')}
      <div class="ftr">${btn('paid', f('paycta'))}${btn('no', 'Not now', 'ctb')}</div>`,
    enter(s, k, d) { if (k === 'trig') base.enter(s, k, d); },
    sync(s, k, d) { if (k !== 'pay') return; $('[data-bd]', s).hidden = st.plan !== d.pick; const o = $('.ob92', s), n = obj[st.plan]; if (o.getAttribute('src') !== n) { o.src = n; o.classList.remove('spin'); void o.offsetWidth; o.classList.add('spin'); } },
    // the dots join into the logo first (our rule), then the crowned robot of the live app takes its place
    busy(s) { if (parent !== window) parent.postMessage({ pw: 'flow', done: 1 }, '*'); const m = new MutationObserver(() => { const p = $('.paid', s); if (!p) return; m.disconnect(); $('eq-join', p).insertAdjacentHTML('afterend', `<img src="${G}robo-crown.webp" class="rb92" alt="">`); }); m.observe(s, { childList: true }); }
  };
  // "Payment done" in the list on the page
  addEventListener('message', e => { if (e.data && e.data.pwset && e.data.pwset.paid) PF.paid(); });
  st.o = 92; if (!/^#92-/.test(location.hash)) history.replaceState(null, '', '#92-trig');
  PF.start();
})();
