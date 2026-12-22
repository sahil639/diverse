/* Brand options 2–5. All four use one template with the positions of the real app screens (Figma, 21 Dec page),
   so the layout is always the app's own. An option only changes style and motion.
   References: github.com/21ar/open-ui — Arc Search, Family, How We Feel, Honk. */
window.BRAND_APPS = ({ at, ty, pic, mark, ic, sb, GREET, HELLO, EXTRAS, LINES, H, reduce }) => {
  const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
  const SPRING = 'linear(0,.2 7%,.62 18%,.93 29%,1.05 39%,1.045 48%,1.01 62%,.996 76%,1)', OUT = 'cubic-bezier(.2,.8,.2,1)';
  const move = (el, frames, o) => { if (el && !reduce) return el.animate(frames, { duration: 600, easing: OUT, fill: 'backwards', ...o }); };

  /* ---------- the real screens ---------- */
  const audio = (time, x = '', title = '') => `<div class="pl au" data-secs="${time}" data-rest="0:00" data-pre="0" style="${x}"><button class="pb press" type="button" data-play aria-label="Play, ${time}">${ic('play')}</button><span class="tr">${title ? `<b>${title}</b>` : ''}<span class="wave" aria-hidden="true">${H.map(h => `<i style="height:${h}px"></i>`).join('')}</span><span class="ts"><span class="pt">0:00</span><span>${time}</span></span></span></div>`;
  const joined = `<div class="a duo" style="${at(81, 126, 232, 136)}"><svg class="a ring" viewBox="0 0 232 136" width="232" height="136" aria-hidden="true"><circle cx="49.5" cy="66" r="46"/><circle cx="166" cy="66" r="66"/><path d="M82 33.500Q97 56 112 28V104Q97 76 82 98.500Z"/></svg><span class="a eq f c" style="${at(11.5, 28, 76, 76)}">${mark(27)}</span><span class="a mo" style="${at(108, 8)}">${pic(116)}</span></div>`;
  const RATE = ['😞', '🙁', '😐', '🙂', '😍'];
  const CONTENT = {
    home: t => `<div class="a hd" style="${at(0, 0, 393, 114)}"></div><div class="a logo f" style="${at(16, 70)}gap:6px;${ty(25, 28, 500)}">${mark(26)}equal ai</div><span class="a trial" style="${at(265, 67, 112, 34)}">👑&nbsp;7 Days Left</span>
      <div class="a ban" style="${at(16, 126, 361, 200)}"><i class="acc"></i><h2 class="a" style="${at(21, 42, 205)}${ty(17, 22, 700)}">Never miss a call from your mom</h2><p class="a" style="${at(21, 92, 205)}${ty(13, 18)}">Introduce Equal assistant to her.</p><button class="a bcta press f c" type="button" data-to="pre" style="${at(21, 122, 109, 36)}gap:7px;${ty(12, 16, 600)}">${ic('phone', 14)}Call Mom</button><span class="a bp" style="${at(240, 50)}">${pic(100)}</span></div>
      <span class="a f pg3" style="${at(181, 338)}gap:6px"><i></i><i></i><i></i></span>
      <span class="a f srch" style="${at(24, 358, 287, 52)}gap:12px;padding-left:18px;${ty(17, 22)}">${ic('search', 18)}Search for names</span><span class="a f c srch rd" style="${at(327, 363, 42, 42)}"><svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><circle cx="9" cy="3.500" r="1.500"/><circle cx="9" cy="9" r="1.500"/><circle cx="9" cy="14.500" r="1.500"/></svg></span>
      <div class="a row" style="${at(0, 418, 393, 68)}"><span class="a f c av" style="${at(12, 13, 42, 42)}">${mark(17)}</span><b class="a" style="${at(66, 12)}${ty(17, 22, 600)}">Equal AI</b><span class="a mu" style="${at(66, 36)}${ty(15, 20)}">Hear how I handle your top 3 picks.</span><span class="a mu" style="left:auto;right:12px;top:12px;${ty(13, 18)}">12:55 PM</span><b class="a cnt" style="left:auto;right:12px;top:35px">3</b></div>
      <div class="a tab" style="${at(59, 751, 190, 64)}"><i class="a sel" style="${at(5, 5, 88, 54)}"></i><span class="a on" style="${at(5, 5, 88, 54)}"><span class="f c">${ic('chat', 24)}</span>Chats</span><span class="a" style="${at(97, 5, 88, 54)}"><span class="f c">${pic(24)}</span>You</span></div>
      <button class="a eqb f c press" type="button" data-equal aria-label="Equal" style="${at(265, 748, 70, 70)}">${mark(28)}</button>`,
    pre: t => `<button class="a tb press" type="button" data-to="home" aria-label="Close" style="${at(339, 54, 44, 44)}">${ic('x', 24)}</button>${t.duo || joined}
      <h2 class="a ttl" style="${at(20, 286, 353)}${ty(28, 34, 700)}">${t.title || 'Introduce Equal to Mom, so she knows it’s me when I pick up'}</h2>
      <div class="a card" style="${at(20, 412, 353, 299)}"><b class="a" style="${at(16, 16)}${ty(12, 16, 600)}">How I’ll greet her</b><div class="a quote" style="${at(16, 42, 321, 124)}"><p style="${ty(15, 20)}font-style:italic">${GREET}</p><span class="a f mu" style="right:13px;bottom:9px;gap:9px">${ic('edit', 16)}${ic('mic', 16)}</span></div>${audio('0:10', at(16, 176, 321, 71) + 'position:absolute')}
        <button class="a lang f" type="button" data-lang aria-haspopup="dialog" style="${at(0, 255, 353, 44)}justify-content:space-between;padding:0 16px;${ty(12, 16)}">Language<span class="f" style="gap:10px"><span data-langt>English, Hindi</span>${ic('down', 16)}</span></button></div>
      <button class="a cta press" type="button" data-to="call" style="${at(20, 754, 353, 56)}">Call Mom</button>`,
    call: t => `<button class="a tb press" type="button" data-to="pre" aria-label="Back" style="${at(10, 54, 44, 44)}">${ic('back', 24)}</button><button class="a tb press" type="button" data-to="home" aria-label="Close" style="${at(339, 54, 44, 44)}">${ic('x', 24)}</button>
      <div class="a who" style="${at(142, 126, 98, 98)}">${t.halo || ''}<span class="phw">${pic(98)}</span><span class="a f c bdg" style="${at(65, 64, 44, 44)}">${mark(21)}</span></div>
      <p class="a mu" data-status style="${at(0, 242, 393)}${ty(17, 22)}text-align:center">On call with Mom · <span data-time>00:19</span></p>
      <button class="a spk press f c" type="button" data-spk aria-pressed="true" style="${at(139, 278, 115, 34)}gap:7px;${ty(13, 18, 600)}">${ic('spk', 16)}<span data-spkt>Speaker on</span></button>
      ${t.blocks || ''}<div class="a tx" data-tx role="log" aria-label="Transcript" tabindex="-1"></div><button class="a link" type="button" data-full>View full transcript</button>
      <div class="a f" style="${at(20, 626)}gap:8px">${EXTRAS.map(e => `<button class="chip press" type="button" data-extra="${e[0]}" data-em="${e[1]}">${e[2]}</button>`).join('')}</div>
      <span class="a f c kb" style="${at(16, 682, 52, 52)}">${ic('key', 24)}</span><button class="a hold press f c" type="button" data-hold style="${at(80, 682, 297, 52)}gap:12px;${ty(17, 22)}">${ic('mic')}<span>Voice note to Equal</span></button>
      <button class="a cta press" type="button" data-join style="${at(20, 754, 353, 56)}">Join call</button>${t.rise || ''}`,
    yay: t => `<button class="a tb press" type="button" data-to="call" aria-label="Back" style="${at(10, 54, 44, 44)}">${ic('back', 24)}</button><span class="a f prog" style="${at(60, 74, 273)}gap:6px"><i class="d"></i><i class="d"></i><i class="d"></i><i></i><i></i></span><button class="a tb press" type="button" data-to="home" aria-label="Close" style="${at(339, 54, 44, 44)}">${ic('x', 24)}</button>
      <h2 class="a ttl" style="${at(20, 122, 353)}${ty(20, 25, 600)}">You introduced me to Mom. Next time she calls, she’ll know it’s me.</h2>
      <p class="a card said" style="${at(20, 208, 353, 76)}padding:16px;${ty(17, 22)}">Mom said she’s proud of you and wants you to eat properly.</p>
      ${audio('1:10', at(20, 300, 353, 101) + 'position:absolute', 'The full call').replace('pl au', 'pl au fullc')}
      <div class="a art" style="${at(20, 417, 353, 204)}">${t.art}</div>
      <p class="a mu" data-ratet style="${at(20, 635, 353)}${ty(16, 21)}text-align:center">How did the call with Mom go?</p><div class="faces">${RATE.map((e, i) => `<button class="a face press" type="button" data-rate="${i + 1}" data-em="${e}" aria-label="${i + 1} out of 5" style="${at(33 + 68 * i, 672, 56, 56)}"><span>${e}</span></button>`).join('')}</div>
      <button class="a cta press" type="button" data-to="chat" style="${at(20, 754, 353, 56)}">Next</button>`,
    chat: t => `<button class="a fb press" type="button" data-to="home" aria-label="Back to Home" style="${at(16, 62, 44, 44)}">${ic('back', 24)}</button><div class="a fb tp" style="${at(116, 58, 161, 52)}"><span class="a" style="${at(7, 10)}">${pic(32)}</span><b class="a" style="${at(47, 7)}${ty(15, 20, 600)}">Mom</b><span class="a mu" style="${at(47, 27)}${ty(13, 18)}white-space:nowrap">+91 98201 44562</span></div><button class="a fb press" type="button" data-to="pre" aria-label="Call Mom" style="${at(333, 62, 44, 44)}">${ic('phone', 22)}</button>
      <span class="a day" style="${at(164, 122, 65, 30)}">Today</span>
      <div class="a bub me" style="${at(99, 164, 278, 113)}"><b>Equal AI</b><p>${HELLO}</p><small>7:43 PM</small></div>
      <span class="a" style="${at(16, 289)}">${pic(24)}</span><div class="a bub mom" style="${at(52, 289, 278, 93)}"><b>Mom</b><p>Aww, my son! Tell him I’m proud of him. And to eat properly.</p><small>7:44 PM</small></div>
      <span class="a day" style="${at(105, 394, 183, 30)}font-weight:400">Call ended 7:44 PM · 1:10</span>
      <span class="a f c av2" style="${at(16, 436, 24, 24)}">${mark(10)}</span><div class="a bub" style="${at(48, 436, 300, 115)}"><b class="g">Equal AI</b>${audio('1:10', 'width:276px;height:71px;margin-top:8px')}</div>
      <span class="a f c av2" style="${at(16, 563, 24, 24)}">${mark(10)}</span><div class="a bub mom2" style="${at(48, 563, 300, 163)}"><b>Mom’s message for you</b>${audio('0:06', 'width:276px;height:71px;margin:8px 0')}<p>“Tell him I’m proud of him. And to eat properly.”</p></div>
      <span class="a srch" style="${at(16, 758, 297, 52)}padding-left:21px;${ty(17, 52)}">Type a message…</span><span class="a f c orb" style="${at(325, 758, 52, 52)}">${ic('mic', 22)}</span>`
  };

  /* ---------- 2 · Arc: colour that flows from screen to screen ---------- */
  // four soft colours per screen: x, y, size, colour
  const AIR = {
    home: ['#F3FAF1', [[-120, -90, 380, '#C9F3D3'], [190, 60, 330, '#FFDCCF'], [-90, 430, 360, '#EEFFC9'], [170, 560, 380, '#CDF1E2']]],
    pre: ['#FFFFFF', [[-130, -170, 430, '#00863A'], [150, -190, 420, '#FF6242'], [210, 60, 210, '#FFC2A3'], [-90, 90, 220, '#BAFF29']]],
    call: ['#04291A', [[-150, 380, 420, '#006F31'], [170, 250, 380, '#0A4A2B'], [230, -140, 300, '#C23A1D'], [-130, -150, 300, '#0E9A48']]],
    yay: ['#005F2B', [[-120, -120, 380, '#007A38'], [230, 350, 250, '#FF6242'], [-60, 360, 250, '#A6EE1C'], [120, 640, 380, '#00461F']]],
    chat: ['#F6FAF4', [[-140, -120, 330, '#D2F4DA'], [200, -60, 290, '#FFE4D9'], [170, 480, 330, '#EFFFD0'], [-140, 600, 330, '#D5F2E6']]]
  };
  const face = `<span class="wink" aria-hidden="true">${'<i></i>'.repeat(6)}</span>`;
  const bars = n => `<span class="lv f" aria-hidden="true">${H.slice(0, n).map((h, i) => `<i style="height:${h + 6}px;animation-delay:${-i * .13}s"></i>`).join('')}</span>`;
  const arc = {
    name: 'Arc', title: 'Introduce Equal to Mom, so she <em>knows</em> it’s me when I pick up', art: face,
    rise: `<div class="a rise" aria-hidden="true"><i></i><i></i><i></i><div>${face}<b>I’m listening</b>${bars(17)}</div></div>`,
    bg: k => `<div class="air2 a-${k}" style="background:${AIR[k][0]}">${AIR[k][1].map(([x, y, z, c]) => `<i style="${at(x, y, z, z)}background:${c}"></i>`).join('')}</div>`,
    enter(k, prev, s) {
      if (!prev) return; const from = AIR[prev];
      const box = $('.air2', s); move(box, [{ backgroundColor: from[0] }, { backgroundColor: AIR[k][0] }], { duration: 900 });
      $$('.air2>i', s).forEach((el, i) => { const [x, y, z, c] = from[1][i], [X, Y, Z, C] = AIR[k][1][i]; move(el, [{ transform: `translate(${x - X + (z - Z) / 2}px,${y - Y + (z - Z) / 2}px) scale(${z / Z})`, background: c }, { transform: 'none', background: C }], { duration: 1100, easing: 'cubic-bezier(.3,.1,.1,1)' }); });
      $$('.ttl,.card,.fullc,.ban', s).forEach((el, i) => move(el, [{ opacity: 0, filter: 'blur(12px)', transform: 'translateY(18px)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }], { duration: 620, delay: 120 + i * 70 }));
      if (k === 'yay') move($('.said', s), [{ rotate: '0deg' }, { rotate: '-2deg' }, { rotate: '1.600deg' }, { rotate: '-.8deg' }, { rotate: '0deg' }], { duration: 900, delay: 700, fill: 'none' });
    }
  };

  /* ---------- 3 · Family: white, calm, everything turns into the next thing ---------- */
  const letters = (b, d = 0) => { if (reduce) return; const t = b.textContent; b.setAttribute('aria-label', t); b.innerHTML = [...t].map(c => `<span class="lt" aria-hidden="true">${c === ' ' ? '&nbsp;' : c}</span>`).join(''); $$('.lt', b).forEach((l, i) => move(l, [{ transform: 'translateY(60%) scale(.7)', opacity: 0, filter: 'blur(3px)' }, { transform: 'none', opacity: 1, filter: 'none' }], { duration: 520, delay: d + i * 26, easing: SPRING })); };
  const TILE = 'inset(126px 16px 526px 16px round 28px)', FULL = 'inset(0px 0px 0px 0px round 48px)';
  const family = {
    name: 'Family', bg: () => '', art: `<span class="fan"><span style="--r:-13deg;--x:-84px;--d:.1s" class="f c t1">${mark(44)}</span><span style="--r:12deg;--x:84px;--d:.2s" class="f c t3">❤️</span><span style="--r:-2deg;--x:0px;--d:0s" class="t2">${pic(104)}</span></span>`,
    enter(k, prev, s) {
      const scr = $('.scr', s);
      if (prev === 'home' && k === 'pre') { // the card grows into the screen
        const c = document.createElement('i'); c.className = 'a sheet'; scr.append(c);
        const home = $('[data-scr=home] .scr', s.parentNode).cloneNode(true); home.inert = true; if (!reduce) scr.before(home); // Home stays behind it
        const a = move(scr, [{ clipPath: TILE }, { clipPath: FULL }], { duration: 620, easing: 'cubic-bezier(.3,1.12,.4,1)' });
        const o = move(c, [{ opacity: 1 }, { opacity: 0 }], { duration: 340, delay: 90, fill: 'both' }); if (!a) c.remove(); else { o.onfinish = () => c.remove(); a.onfinish = a.oncancel = () => home.remove(); }
      } else if (k === 'home' && (prev === 'pre' || prev === 'call')) { // and goes back into the card
        const c = document.createElement('i'); c.className = 'a sheet'; scr.append(c);
        const a = move(c, [{ clipPath: FULL, opacity: 1 }, { clipPath: TILE, opacity: 1, offset: .8 }, { clipPath: TILE, opacity: 0 }], { duration: 560, easing: 'cubic-bezier(.3,1,.4,1)', fill: 'both' }); if (!a) c.remove(); else a.onfinish = () => c.remove();
      }
      const b = $('.cta', s); if (b && prev && prev !== 'home') letters(b, 60);
      if (prev) $$('.card,.fullc,.bub,.chip', s).forEach((el, i) => move(el, [{ transform: 'translateY(26px) scale(.96)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 620, delay: 60 + i * 45, easing: SPRING }));
    }
  };

  /* ---------- 4 · How We Feel: dark, with colours that breathe ---------- */
  const MOOD = [['#FF7A6B', 'That was a hard one'], ['#FFA552', 'It could be better'], ['#8FB4FF', 'It was okay'], ['#7BE38B', 'It went well'], ['#FFD54A', 'You loved it']];
  const BL = [[128, 60, 92, 0], [70, 34, 62, 1], [206, 30, 70, 2], [36, 98, 74, 3], [222, 104, 82, 1], [102, 130, 58, 4], [172, 138, 54, 0], [10, 60, 38, 4], [290, 74, 44, 3], [166, 8, 44, 4], [116, 8, 32, 3], [280, 150, 34, 0], [70, 166, 30, 2]];
  const feel = {
    name: 'How We Feel', bg: () => '<div class="mood" aria-hidden="true"></div>', halo: '<i class="blob b1"></i><i class="blob b2"></i>',
    duo: `<div class="a duo" style="${at(81, 126, 232, 136)}"><i class="blob" style="${at(94, -8, 146, 146)}background:#FFD54A"></i><i class="blob rev" style="${at(0, 16, 104, 104)}background:#7BE38B"></i><span class="a eq f c" style="${at(11.5, 28, 76, 76)}">${mark(32)}</span><span class="a mo" style="${at(108, 8)}">${pic(116)}</span></div>`,
    art: BL.map(([x, y, z, c], i) => `<i class="blob bloom" style="${at(x, y, z, z)}background:${MOOD[c][0]};--i:${i}"></i>`).join(''),
    enter(k, prev, s) { if (prev) $$('.ttl,.card,.fullc,.ban,.bub', s).forEach((el, i) => move(el, [{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: 60 + i * 70 })); }
  };

  /* ---------- 5 · Honk: big blocks of colour, loud and live ---------- */
  const honk = {
    name: 'Honk', bg: () => '', halo: '<i class="pulse"></i><i class="pulse"></i><i class="pulse"></i>',
    blocks: `<div class="a blocks" aria-hidden="true"><div class="hb mom"><b>Mom</b><p></p></div><div class="hb eq"><b>Equal AI</b><p></p></div></div>`,
    art: `<button class="stk" type="button" data-pop aria-label="Celebrate">${[['📞', 16, 40, -14], ['🥰', 126, 22, 4], ['💚', 246, 46, 12]].map(([e, x, y, r], i) => `<span style="${at(x, y)}--r:${r}deg;--d:${i * .09}s">${e}</span>`).join('')}</button>`,
    enter(k, prev, s) { if (prev) $$('.ttl,.card,.fullc,.ban,.bub,.cta', s).forEach((el, i) => move(el, [{ transform: 'scale(.86)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, delay: i * 45, easing: SPRING })); }
  };
  const burst = (scr, x, y, e, n = 9) => { if (reduce) return; for (let i = 0; i < n; i++) { const s = document.createElement('span'); s.className = 'a pop'; s.textContent = e; s.style.cssText = `left:${x - 18}px;top:${y - 22}px`; scr.append(s); const a = (i / n - .5) * 2.300, d = 90 + Math.random() * 170, r = (Math.random() - .5) * 90;
    s.animate([{ transform: 'scale(.3)', opacity: 1 }, { transform: `translate(${Math.sin(a) * d}px,${-Math.cos(a) * d}px) rotate(${r}deg) scale(${.8 + Math.random() * .7})`, opacity: 1, offset: .45, easing: 'cubic-bezier(.4,0,.9,.6)' }, { transform: `translate(${Math.sin(a) * d * 1.300}px,${120 + Math.random() * 120}px) rotate(${r * 2}deg) scale(.8)`, opacity: 0 }], { duration: 1100 + Math.random() * 400, easing: 'cubic-bezier(.1,.8,.3,1)' }).onfinish = () => s.remove(); } };

  /* ---------- the live transcript ---------- */
  const words = t => t.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
  function say(slot, i, live, later) {
    const tx = $('[data-tx]', slot), [w, t] = LINES[i], add = (n, html) => { const d = document.createElement('div'); d.className = `ln ${LINES[n][0]}`; d.innerHTML = `<p>${html}</p><small>${LINES[n][0] === 'mom' ? 'Mom' : 'Equal AI'}</small>`; tx.append(d); return $('p', d); };
    if (!live || i === 0) { tx.innerHTML = ''; for (let n = 0; n < i; n++) add(n, LINES[n][1]); }
    // Mom's words can't be known ahead, so they arrive as she says them
    const slow = live && w === 'mom', outs = [add(i, slow ? '' : live ? words(t) : t)];
    slot.dataset.who = w; tx.scrollTop = 1e5;
    const bl = $('.blocks', slot);
    if (bl) { if (!live || i === 0) $$('.hb p', bl).forEach(p => p.textContent = ''); if (!live && i) $(`.hb.${LINES[i - 1][0]} p`, bl).textContent = LINES[i - 1][1]; $$('.hb', bl).forEach(b => b.classList.toggle('now', b.classList.contains(w))); const p = $(`.hb.${w} p`, bl); p.innerHTML = slow ? '' : live ? words(t) : t; outs.push(p); }
    if (!slow) return t.length * 52;
    let ms = 250; t.split(' ').forEach(x => { later(() => { outs.forEach(o => o.insertAdjacentHTML('beforeend', `<span class="w">${x}</span> `)); tx.scrollTop = 1e5; }, ms); ms += 130 + x.length * 45; }); return ms;
  }

  /* ---------- touch ---------- */
  const styleOf = el => (el.closest('.page').className.match(/s(\d)/) || [])[1];
  const where = (el, scr) => { const a = el.getBoundingClientRect(), b = scr.getBoundingClientRect(), k = b.width / 393; return [(a.left + a.width / 2 - b.left) / k, (a.top + a.height / 2 - b.top) / k]; };
  // the Equal button: flick it and the logo spins, then settles upright
  let spin = null;
  const settle = m => { let v = m.v, r = m.r, last = performance.now(); cancelAnimationFrame(m.id); const f = now => { const dt = Math.min(.04, (now - last) / 1000); last = now; if (Math.abs(v) > 260) { v *= Math.pow(.32, dt); r += v * dt; } else { const goal = Math.round(r / 180) * 180; v += ((goal - r) * 90 - v * 9) * dt; r += v * dt; if (Math.abs(goal - r) < .2 && Math.abs(v) < 2) { m.r = 0; m.el.style.transform = ''; return; } } m.r = r; m.v = v; m.el.style.transform = `rotate(${r}deg)`; m.id = requestAnimationFrame(f); }; m.id = requestAnimationFrame(f); };
  const mem = new WeakMap(), logo = b => { const el = $('.mark', b); if (!mem.has(el)) mem.set(el, { el, r: 0, v: 0, id: 0 }); return mem.get(el); };
  document.addEventListener('pointerdown', e => { const b = e.target.closest('.s2 .slot [data-equal]'); if (!b) return; const m = logo(b); cancelAnimationFrame(m.id); m.v = 0; spin = { m, b, x: e.clientX, y: e.clientY, t: e.timeStamp, far: 0 }; b.setPointerCapture(e.pointerId); });
  document.addEventListener('pointermove', e => { if (!spin) return; const c = spin.b.getBoundingClientRect(), cx = c.left + c.width / 2, cy = c.top + c.height / 2, dx = e.clientX - spin.x, dy = e.clientY - spin.y, rx = spin.x - cx, ry = spin.y - cy, len = Math.max(18, Math.hypot(rx, ry)), d = (rx * dy - ry * dx) / len * 2.200 || dx * 2, dt = Math.max(8, e.timeStamp - spin.t); spin.m.r += d; spin.m.v = spin.m.v * .5 + d / dt * 500; spin.m.el.style.transform = `rotate(${spin.m.r}deg)`; spin.far += Math.hypot(dx, dy); spin.x = e.clientX; spin.y = e.clientY; spin.t = e.timeStamp; });
  const drop = () => { if (!spin) return; const s = spin; spin = null; if (s.far > 6) { s.b.dataset.flick = 1; setTimeout(() => delete s.b.dataset.flick, 60); if (reduce) s.m.el.style.transform = ''; else settle(s.m); } };
  document.addEventListener('pointerup', drop); document.addEventListener('pointercancel', drop);

  // the language tray
  const LANGS = ['English, Hindi', 'English', 'Hindi']; let tray = null;
  function closeTray() { if (!tray) return; const { el, from } = tray; tray = null; const a = move($('.tray', el), [{ transform: 'none' }, { transform: 'translateY(110%)' }], { duration: 240, easing: 'ease-in', fill: 'both' }); el.classList.add('out'); if (a) a.onfinish = () => el.remove(); else el.remove(); if (from.isConnected) from.focus({ preventScroll: true }); }
  function openTray(b) {
    const scr = b.closest('.scr'), cur = $('[data-langt]', b).textContent, el = document.createElement('div'); el.className = 'scrim';
    el.innerHTML = `<div class="tray" role="dialog" aria-modal="true" aria-label="Language"><div class="f" style="justify-content:space-between"><b style="${ty(20, 26, 700)}">Language</b><button class="tx-x press" type="button" data-trayx aria-label="Close">${ic('x', 18)}</button></div>${LANGS.map(l => `<button type="button" class="opt f press" data-setlang="${l}" aria-pressed="${l === cur}">${l}${ic('check', 20)}</button>`).join('')}</div>`;
    scr.append(el); tray = { el, from: b }; move($('.tray', el), [{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 620, easing: SPRING }); $('[aria-pressed=true]', el).focus({ preventScroll: true });
  }
  document.addEventListener('keydown', e => { if (!tray) return; if (e.key === 'Escape') closeTray(); if (e.key === 'Tab') { const f = $$('button', tray.el), i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); } });

  document.addEventListener('click', e => {
    if (tray && e.target === tray.el) { closeTray(); return; }
    const b = e.target.closest('.slot button'); if (!b || !b.closest('.ap')) return; const d = b.dataset, scr = b.closest('.scr'), n = styleOf(b);
    if ('equal' in d) { if (n === '2' && !d.flick && !reduce) { const m = logo(b); m.v = 1400; settle(m); } if (n === '5') burst(scr, ...where(b, scr), '💚'); }
    else if ('lang' in d) openTray(b);
    else if ('trayx' in d) closeTray();
    else if (d.setlang) { $('[data-langt]', scr).textContent = d.setlang; closeTray(); }
    else if ('full' in d) { const on = b.closest('.slot').classList.toggle('full'); b.textContent = on ? 'Hide full transcript' : 'View full transcript'; const tx = $('[data-tx]', scr); tx.tabIndex = on ? 0 : -1; tx.scrollTop = 1e5; }
    else if (d.speed) { d.speed = { 1: 1.5, 1.5: 2, 2: 1 }[d.speed]; }
    else if (d.rate) {
      if (n === '5') burst(scr, ...where(b, scr), d.em);
      if (n === '4') { const [c, t] = MOOD[+d.rate - 1], [x, y] = where(b, scr), m = $('.mood', scr); m.style.background = c; m.style.opacity = .3; $('[data-ratet]', scr).textContent = t; move(m, [{ clipPath: `circle(20px at ${x}px ${y}px)`, opacity: 1 }, { clipPath: `circle(900px at ${x}px ${y}px)`, opacity: .3 }], { duration: 1100 }); }
    }
    else if (d.extra && n === '5' && b.getAttribute('aria-pressed') !== 'true') burst(scr, ...where(b, scr), d.em, 7);
    else if ('pop' in d) ['📞', '🥰', '💚'].forEach((x, i) => burst(scr, 90 + i * 107, 510, x, 5));
  });

  const DARK = { 2: ['pre', 'call', 'yay'], 3: [], 4: ['home', 'pre', 'call', 'yay', 'chat'], 5: [] };
  const build = (n, t) => ({ name: t.name, say, enter: t.enter, S: Object.fromEntries(Object.entries(CONTENT).map(([k, f]) => [k, () => `<div class="scr k-${k}${DARK[n].includes(k) ? ' dkk' : ''}">${t.bg(k)}${f(t)}${sb('currentColor')}</div>`])) });
  return { 2: build(2, arc), 3: build(3, family), 4: build(4, feel), 5: build(5, honk) };
};
