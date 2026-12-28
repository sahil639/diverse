/* Brand options 2–14. 8–14 live in brand-refs.js. All use one template with the positions of the real app screens (Figma, 21 Dec page),
   so the layout is always the app's own. An option only changes style and motion.
   References: github.com/21ar/open-ui — Arc Search, Airbnb, How We Feel, Honk. */
window.BRAND_APPS = ({ at, ty, pic, mark, ic, sb, GREET, HELLO, EXTRAS, LINES, H, reduce, momCard }) => {
  const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
  const SPRING = 'linear(0,.2 7%,.62 18%,.93 29%,1.05 39%,1.045 48%,1.01 62%,.996 76%,1)', OUT = 'cubic-bezier(.2,.8,.2,1)';
  const move = (el, frames, o) => { if (el && !reduce && !window.EQ_STILL) return el.animate(frames, { duration: 600, easing: OUT, fill: 'backwards', ...o }); };

  /* ---------- the real screens ---------- */
  const audio = (time, x = '', title = '') => `<div class="pl au" data-secs="${time}" data-rest="0:00" data-pre="0" style="${x}"><button class="pb press" type="button" data-play aria-label="Play, ${time}">${ic('play')}</button><span class="tr">${title ? `<b>${title}</b>` : ''}<span class="wave" aria-hidden="true">${H.map(h => `<i style="height:${h}px"></i>`).join('')}</span><span class="ts"><span class="pt">0:00</span><span>${time}</span></span></span></div>`;
  // "Equal connects to Mom" (connect.js) runs on the pre-call screen only. Elsewhere Mom is her photo, still
  const cx = (x, y, w, mode = 'loop', o = '') => `<eq-connect class="a" mode="${mode}" ${o} style="${at(x, y, w, +(w * 136 / 232).toFixed(1))}"></eq-connect>`;
  const cut = (x, y, w, c = '') => `<img class="a cut ${c}" style="${at(x, y, w)}" src="assets/brand/mom.webp" alt="Mom">`;
  const photo = (x, y, w, h, c = '') => `<span class="a photo ${c}" style="${at(x, y, w, h)}"><img src="assets/brand/mom.webp" alt="Mom"></span>`;
  const RATE = ['😞', '🙁', '😐', '🙂', '😍'];
  const CONTENT = {
    home: t => `<div class="a hd" style="${at(0, 0, 393, 114)}"></div><div class="a logo f" style="${at(16, 70)}gap:6px;${ty(25, 28, 500)}">${mark(26)}equal ai</div><span class="a trial" style="${at(265, 67, 112, 34)}"><span style="margin-right:7px">👑</span>7 Days Left</span>
      ${EQ_CARDS.car(126, 200, t.ban)}<span class="a f pg3" style="${at(181, 338)}gap:6px">${EQ_CARDS.pager}</span>
      <span class="a f srch" style="${at(24, 358, 287, 52)}gap:12px;padding-left:18px;${ty(17, 22)}">${ic('search', 18)}Search for names</span><span class="a f c srch rd" style="${at(327, 363, 42, 42)}"><svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><circle cx="9" cy="3.500" r="1.500"/><circle cx="9" cy="9" r="1.500"/><circle cx="9" cy="14.500" r="1.500"/></svg></span>
      <div class="a row" style="${at(0, 418, 393, 68)}"><span class="a f c av" style="${at(12, 13, 42, 42)}">${mark(17)}</span><b class="a" style="${at(66, 12)}${ty(17, 22, 600)}">Equal AI</b><span class="a mu" style="${at(66, 36)}${ty(15, 20)}">Hear how I handle your top 3 picks.</span><span class="a mu" style="left:auto;right:12px;top:12px;${ty(13, 18)}">12:55 PM</span><b class="a cnt" style="left:auto;right:12px;top:35px">3</b></div>
      <div class="a tab" style="${at(59, 751, 190, 64)}"><i class="a sel" style="${at(5, 5, 88, 54)}"></i><span class="a on" style="${at(5, 5, 88, 54)}"><span class="f c">${t.chatIcon || ic('chat', 24)}</span>Chats</span><span class="a" style="${at(97, 5, 88, 54)}"><span class="f c">${pic(24)}</span>You</span></div>
      <button class="a eqb f c press" type="button" data-equal aria-label="Equal" style="${at(265, 748, 70, 70)}">${mark(28)}</button>`,
    pre: t => `<button class="a tb press" type="button" data-to="home" aria-label="Close" style="${at(339, 54, 44, 44)}">${ic('x', 24)}</button>${t.orbit ? t.orbit.pre : cx(81, 126, 232, 'loop', t.cx)}
      <h2 class="a ttl" style="${at(20, 286, 353)}${ty(28, 34, 700)}">${t.title || 'Introduce Equal to Mom, so she knows it’s me when I pick up'}</h2>
      <div class="a card" style="${at(20, 412, 353, 299)}"><b class="a" style="${at(16, 16)}${ty(12, 16, 600)}">How I’ll greet her</b><div class="a quote" style="${at(16, 42, 321, 124)}"><p style="${ty(15, 20)}font-style:italic">${GREET}</p><span class="a f mu" style="right:13px;bottom:9px;gap:9px">${ic('edit', 16)}${ic('mic', 16)}</span></div>${audio('0:10', at(16, 176, 321, 71) + 'position:absolute')}
        <button class="a lang f" type="button" data-lang aria-haspopup="dialog" style="${at(0, 255, 353, 44)}justify-content:space-between;padding:0 16px;${ty(12, 16)}">Language<span class="f" style="gap:10px"><span data-langt>English, Hindi</span>${ic('down', 16)}</span></button></div>
      <button class="a cta press" type="button" data-to="call" style="${at(20, 754, 353, 56)}">Call Mom</button>`,
    call: t => `<button class="a tb press" type="button" data-to="pre" aria-label="Back" style="${at(10, 54, 44, 44)}">${ic('back', 24)}</button><button class="a tb press" type="button" data-to="home" aria-label="Close" style="${at(339, 54, 44, 44)}">${ic('x', 24)}</button>
      ${t.orbit ? t.orbit.call : `<div class="a who" style="${at(142, 126, 98, 98)}">${t.halo || ''}</div>${cx(93, 119, 196, 'badge', (t.cx || '') + ' still')}`}
      <p class="a mu" data-status style="${at(0, 242, 393)}${ty(17, 22)}text-align:center">On call with Mom${t.sep || ' · '}<span data-time>00:19</span></p>
      <button class="a spk press f c" type="button" data-spk aria-pressed="true" style="${at(139, 278, 115, 34)}gap:7px;${ty(13, 18, 600)}">${ic('spk', 16)}<span data-spkt>Speaker on</span></button>
      ${t.blocks || ''}<div class="a tx${t.lyrics ? ' lyr' : ''}" data-tx data-talk role="log" aria-label="Transcript" tabindex="0"></div><button class="a late press f c" type="button" data-latest>Latest${ic('down', 16)}</button>
      <div class="a f exs" style="${at(20, 626)}gap:8px">${EXTRAS.map(e => `<button class="chip press" type="button" data-extra="${e[0]}" data-em="${e[1]}">${e[2]}</button>`).join('')}</div>
      ${t.dock || ''}${t.reply ? `<button class="a f c kb press" type="button" data-kb17 aria-label="Type a message to Equal" style="${at(16, 682, 52, 52)}">${ic('key', 24)}</button><div class="a in17" style="${at(16, 494, 361)}"><input type="text" inputmode="none" autocomplete="off" placeholder="Tell Equal what to say" aria-label="Tell Equal what to say"><button class="press" type="button" data-send17 aria-label="Send">${ic('up', 22)}</button></div>${EQ_GLASS.kb.html()}` : `<span class="a f c kb" style="${at(16, 682, 52, 52)}">${ic('key', 24)}</span>`}<button class="a hold press f c" type="button" data-hold style="${at(80, 682, 297, 52)}gap:12px;${ty(17, 22)}">${ic('mic')}<span>Voice note to Equal</span></button>
      <button class="a cta press" type="button" data-join style="${at(20, 754, 353, 56)}">Join call</button>${t.rise || ''}`,
    yay: t => `<button class="a tb press" type="button" data-to="call" aria-label="Back" style="${at(10, 54, 44, 44)}">${ic('back', 24)}</button><span class="a f prog" style="${at(60, 74, 273)}gap:6px"><i class="d"></i><i class="d"></i><i class="d"></i><i></i><i></i></span><button class="a tb press" type="button" data-to="home" aria-label="Close" style="${at(339, 54, 44, 44)}">${ic('x', 24)}</button>
      <h2 class="a ttl" style="${t.open ? at(20, 130, 353) + ty(29, 35, 600) : at(20, 122, 353) + ty(20, 25, 600)}">You introduced me to Mom. Next time she calls, she’ll know it’s me.</h2>
      <p class="a card said" style="${at(20, t.open ? 270 : 208, 353, 76)}padding:16px;${ty(17, 22)}">Mom said she’s proud of you and wants you to eat properly.</p>
      ${t.full || audio('1:10', (t.open ? at(20, 362, 353, 142) : at(20, 300, 353, 101)) + 'position:absolute', 'The full call').replace('pl au', 'pl au fullc')}
      ${t.art ? `<div class="a art" style="${at(20, 417, 353, 204)}">${t.art}</div>` : ''}
      <p class="a mu" data-ratet style="${at(20, t.slider ? 624 : 635, 353)}${ty(16, 21)}text-align:center">How did the call with Mom go?</p>${t.slider ? `<eq-rate look="${t.slider}" style="${at(66.500, 660, 260, 44)}"></eq-rate>` : `<div class="faces">${RATE.map((e, i) => `<button class="a face press" type="button" data-rate="${i + 1}" data-em="${e}" aria-label="${i + 1} out of 5" style="${at(33 + 68 * i, 672, 56, 56)}"><span>${e}</span></button>`).join('')}</div>`}
      <button class="a cta press" type="button" data-to="chat" style="${at(20, 754, 353, 56)}">Next</button>`,
    chat: t => `<button class="a fb press" type="button" data-to="home" aria-label="Back to Home" style="${at(16, 62, 44, 44)}">${ic('back', 24)}</button><div class="a fb tp" style="${at(116, 58, 161, 52)}">${cx(-9, 8, 64, 'badge', 'flat still')}<b class="a" style="${at(47, 7)}${ty(15, 20, 600)}">Mom</b><span class="a mu" style="${at(47, 27)}${ty(13, 18)}white-space:nowrap">+91 98201 44562</span></div><button class="a fb press" type="button" data-to="pre" aria-label="Call Mom" style="${at(333, 62, 44, 44)}">${ic('phone', 22)}</button>
      <span class="a day" style="${at(164, 122, 65, 30)}">Today</span>
      <div class="a bub me" style="${at(99, 164, 278, 113)}"><b>Equal AI</b><p>${HELLO}</p><small>7:43 PM</small></div>
      <span class="a" style="${at(28 - (t.av || 24) / 2, 289)}">${pic(t.av || 24)}</span><div class="a bub mom" style="${at(52, 289, 278, 93)}"><b>Mom</b><p>${EQ_TALK.AFTER}</p><small>7:44 PM</small></div>
      <span class="a day" style="${at(105, 394, 183, 30)}font-weight:400">Call ended 7:44 PM · 1:10</span>
      <span class="a f c av2" style="${at(28 - (t.av || 24) / 2, 436, t.av || 24, t.av || 24)}">${mark((t.av || 24) * .42)}</span><div class="a bub" style="${at(48, 436, 300, 115)}"><b class="g">Equal AI</b>${audio('1:10', 'width:276px;height:71px;margin-top:8px')}</div>
      ${t.message || `<span class="a f c av2" style="${at(28 - (t.av || 24) / 2, 563, t.av || 24, t.av || 24)}">${mark((t.av || 24) * .42)}</span><div class="a bub mom2" style="${at(48, 563, 300, 163)}"><b>Mom’s message for you</b>${t.heart || ''}${audio('0:06', 'width:276px;height:71px;margin:8px 0')}<p>“${EQ_TALK.MOM[1]}”</p></div>`}
      <span class="a srch" style="${at(16, 758, 297, 52)}padding-left:21px;${ty(17, 52)}">Type a message…</span><span class="a f c orb" style="${at(325, 758, 52, 52)}">${ic('mic', 22)}</span>`
  };

  const who3 = EQ_CARDS.face, grp = c => c.one ? '' : ` group="${c.k}"`;
  const text = (c, w, s, l, wt, y = 22, by = 146) => `<h2 class="a" style="${at(21, y, w)}${ty(s, l, wt)}">Never miss a call from ${c.of}</h2><p class="a" style="${at(21, by - 50, w)}${ty(13, 18)}">Introduce Equal assistant ${c.to}.</p><button class="a bcta press f c" type="button" data-to="pre" style="${at(21, by, c.one ? 109 : 172, 36)}gap:7px;${ty(12, 16, 600)}">${ic('phone', 14)}${c.btn}</button>`;

  /* ---------- 2 · Flowing light: cool colour that never stops moving, and flows from screen to screen ---------- */
  // the live call's deep green and teal, on every screen that has a gradient: x, y, size, colour. Home and the chat are plain, so their colours are only where the flow starts from
  const AIR = {
    home: ['#F3F6F4', [[-150, 300, 420, '#DCEBE3'], [170, 200, 380, '#DCEBE3'], [210, -130, 310, '#DCEBE3'], [-130, -150, 310, '#DCEBE3']], 'plain'],
    pre: ['#03231F', [[-170, 420, 420, '#006F4A'], [190, 330, 380, '#07565E'], [190, -150, 330, '#0E9AA0'], [-140, -130, 330, '#0E9A48']]],
    call: ['#03231F', [[-150, 380, 420, '#006F4A'], [170, 250, 380, '#07565E'], [210, -130, 310, '#0E9AA0'], [-130, -150, 310, '#0E9A48']]],
    yay: ['#03231F', [[-160, 330, 420, '#006F4A'], [180, 480, 380, '#07565E'], [-150, -140, 320, '#0E9AA0'], [200, -130, 320, '#0E9A48']]],
    chat: ['#E3EAE5', [[-150, 380, 420, '#D5E3DA'], [170, 250, 380, '#D5E3DA'], [210, -130, 310, '#D5E3DA'], [-130, -150, 310, '#D5E3DA']], 'plain']
  };
  // the recording is the hero of Celebration: one tall waveform, lime while Equal speaks and white while Mom does
  const TALK = [[0, 'eq'], [.24, 'mom'], [.38, 'eq'], [.64, 'mom']], N2 = 48;
  const record = `<div class="pl rec" data-secs="1:10" data-rest="0:00" data-pre="0" data-keep style="${at(20, 300, 353, 289)}position:absolute"><b>The full call</b><span class="who2"><i class="eq"></i>Equal<i class="mom"></i>Mom</span><span class="wave" data-seek role="slider" tabindex="0" aria-label="Position in the call" aria-valuemin="0" aria-valuemax="70" aria-valuenow="0">${Array.from({ length: N2 }, (_, i) => { const u = i / N2, w = TALK.filter(t => t[0] <= u).pop()[1], near = Math.min(...TALK.slice(1).map(t => Math.abs(t[0] - u))), e = Math.abs(Math.sin(i * .62 + .4) * .6 + Math.sin(i * .27 + 1.900) * .5) * (.55 + .45 * Math.abs(Math.sin(i * 2.390))); return `<i class="${w}" style="height:${Math.round(7 + 89 * Math.min(1, e) * Math.min(1, .25 + near * 14))}px"></i>`; }).join('')}</span><span class="pt">0:00</span><button class="pb press" type="button" data-play aria-label="Play, 1:10">${ic('play')}</button><span class="end">1:10</span></div>`;
  const face = '<eq-smile class="wink" aria-hidden="true"></eq-smile>';
  const bars = n => `<span class="lv f" aria-hidden="true">${H.slice(0, n).map((h, i) => `<i style="height:${h + 6}px;animation-delay:${-i * .13}s"></i>`).join('')}</span>`;
  const arc = {
    name: 'Flowing light', lyrics: true, title: 'Introduce Equal to Mom, so she <em>knows</em> it’s me when I pick up',
    ban: c => `<span class="air3" aria-hidden="true"><i></i><i></i><i></i><i></i></span><h2 class="a" style="${at(22, 27, 212)}${ty(c.k === 'loved' ? 20 : 23, 28, 800)}white-space:nowrap">Never miss a call<br>from ${c.of}</h2><p class="a" style="${at(22, 91, 190)}${ty(14, 19)}">Introduce Equal<br>assistant ${c.to}.</p><button class="a bcta press f c" type="button" data-to="pre" style="${at(22, 139, c.one ? 122 : 194, 40)}gap:7px;${ty(14, 18, 600)}">${ic('phone', 15)}${c.btn}</button><span class="a${c.one ? ' cph' : ''}" style="${c.one ? at(226, 43, 114, 114) : at(232, 38)}">${who3(c, c.one ? 106 : 112)}</span>`,
    art: '', full: record, av: 30, message: momCard(16, 561, 361), slider: 'glow', dock: '<i class="a dock2"></i>',
    rise: `<div class="a rise" aria-hidden="true"><i></i><i></i><i></i><div>${face}<b>I’m listening</b>${bars(17)}</div></div>`,
    bg: k => `<div class="air2 a-${k}" style="background:${AIR[k][0]}">${(AIR[k][2] ? [] : AIR[k][1]).map(([x, y, z, c]) => `<i style="${at(x, y, z, z)}background:${c}"></i>`).join('')}</div>`,
    enter(k, prev, s) {
      if (!prev) return; const from = AIR[prev];
      const box = $('.air2', s); move(box, [{ backgroundColor: from[0] }, { backgroundColor: AIR[k][0] }], { duration: 900 });
      $$('.air2>i', s).forEach((el, i) => { const [x, y, z, c] = from[1][i], [X, Y, Z, C] = AIR[k][1][i]; move(el, [{ transform: `translate(${x - X + (z - Z) / 2}px,${y - Y + (z - Z) / 2}px) scale(${z / Z})`, background: c }, { transform: 'none', background: C }], { duration: 1100, easing: 'cubic-bezier(.3,.1,.1,1)' }); });
      $$('.ttl,.card,.fullc,.ban', s).forEach((el, i) => move(el, [{ opacity: 0, filter: 'blur(12px)', transform: 'translateY(18px)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }], { duration: 620, delay: 120 + i * 70 }));
    }
  };

  /* ---------- 3 · Soft cards: photos, white cards, soft depth ---------- */
  const heart = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 20.300C5.500 15.900 3 12.700 3 9.200 3 6.500 5 4.500 7.500 4.500c1.800 0 3.500 1 4.500 2.800 1-1.800 2.700-2.800 4.500-2.800C19 4.500 21 6.500 21 9.200c0 3.500-2.500 6.700-9 11.100z"/></svg>';
  const bub3d = `<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><defs><linearGradient id="b3a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7BE8A2"/><stop offset=".55" stop-color="#1DB457"/><stop offset="1" stop-color="#007A34"/></linearGradient><linearGradient id="b3b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path d="M16 4C8.800 4 3 8.700 3 14.800c0 3.300 1.700 6.200 4.400 8.200L6 28l5.800-2.800c1.300.3 2.700.5 4.200.5 7.200 0 13-4.800 13-10.900S23.200 4 16 4z" fill="url(#b3a)"/><path d="M16 5.200c-5.600 0-10.400 3-11.300 7.400C8 10.300 24 10.300 27.300 12.600 26.400 8.200 21.600 5.200 16 5.200z" fill="url(#b3b)"/><g fill="#fff"><circle cx="10.500" cy="15.500" r="1.900"/><circle cx="16" cy="15.500" r="1.900"/><circle cx="21.500" cy="15.500" r="1.900"/></g></svg>`;
  const air = {
    name: 'Soft cards', bg: () => '', chatIcon: bub3d,
    ban: c => `${text(c, 172, 18, 23, 600)}${photo(204, 14, 143, 172)}`,
    art: '',
    heart: `<button class="a hrt press" type="button" data-heart aria-pressed="false" aria-label="Save Mom’s message">${heart}</button>`,
    enter(k, prev, s) {
      const scr = $('.scr', s);
      if (prev === 'home' && k === 'pre' && !reduce) { // Mom's photo leaves the banner and becomes her circle
        const c = document.createElement('div'), con = $('eq-connect', scr); c.innerHTML = photo(0, 0, 143, 172, 'fly'); const f = c.firstChild; scr.append(f);
        move(con, [{ opacity: 0 }, { opacity: 0, offset: .7 }, { opacity: 1 }], { duration: 640 });
        move(f, [{ left: '220px', top: '140px', width: '143px', height: '172px', borderRadius: '20px' }, { left: '189.500px', top: '134px', width: '116px', height: '116px', borderRadius: '58px' }], { duration: 620, easing: 'cubic-bezier(.3,1.25,.4,1)', fill: 'both' }).onfinish = () => f.remove();
      }
      if (prev) $$('.card,.fullc,.bub,.chip,.ban', s).forEach((el, i) => move(el, [{ transform: 'translateY(34px) scale(.95)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 640, delay: 50 + i * 55, easing: SPRING }));
      $$('.tab .f', s).forEach((el, i) => move(el, [{ transform: 'translateY(14px) scale(.3) rotate(-14deg)' }, { transform: 'none' }], { duration: 760, delay: 220 + i * 110, easing: SPRING }));
    }
  };

  /* ---------- 4 · Night glow: dark, with rings of particles around the contact ---------- */
  // the full call: a tall waveform you can drag through, like a podcast player
  const wave4 = () => { const N = 60, bars = Array.from({ length: N }, (_, i) => { const e = Math.pow(Math.abs(Math.sin(i * .21 + .5) * .75 + Math.sin(i * .083 + 1.900) * .45), .8), j = .62 + .38 * Math.abs(Math.sin(i * 2.390) * Math.cos(i * 1.170)); return Math.round(5 + 59 * Math.min(1, e * j)); });
    return `<div class="pl fullc wf" data-secs="1:10" data-rest="0:00" data-pre="0" data-keep style="${at(20, 300, 353, 208)}position:absolute"><span class="a mono" style="${at(18, 18)}">Call with Mom</span><span class="a mono" style="left:auto;right:18px;top:18px">7:43 PM</span><b class="a" style="${at(18, 36)}${ty(24, 30, 500)}letter-spacing:-.4px">The full call</b>
      <button class="a pb press" type="button" data-play aria-label="Play, 1:10" style="${at(18, 91, 66, 44)}">${ic('play')}</button><span class="a wave" data-seek role="slider" tabindex="0" aria-label="Position in the call" aria-valuemin="0" aria-valuemax="70" aria-valuenow="0" style="${at(100, 79, 235, 68)}">${bars.map((h, i) => `<i style="height:${h}px;--p:${(i / N).toFixed(2)}"></i>`).join('')}</span>
      <span class="a rule" style="${at(18, 161, 317, 1)}"></span><span class="a mono" style="${at(18, 176)}"><span class="pt">0:00</span> / 1:10</span><span class="a mono" data-left style="left:auto;right:18px;top:176px">70 sec left</span></div>`; };
  const MOOD = [['#8F9BFF', 'That was a hard one'], ['#6FA8FF', 'It could be better'], ['#62D0E6', 'It was okay'], ['#5FE0A8', 'It went well'], ['#D6FF5C', 'You loved it']];
  const feel = {
    name: 'Night glow', cx: 'flat', bg: k => `${k === 'chat' ? '<img class="night" src="assets/brand/chat-night.webp" alt="">' : ''}<div class="mood" aria-hidden="true"></div>`,
    ban: c => `<eq-orbit${grp(c)} style="${at(0, 0, 361, 200)}" x="268" y="${c.one ? 100 : 94}" r="${c.one ? 47 : 52}" rings="15" left="142"></eq-orbit>${text(c, 150, 18, 23, 500)}`,
    orbit: { pre: `<eq-orbit style="${at(0, 0, 393, 290)}" x="196.500" y="166" r="56" rings="17" top="34" bottom="280"></eq-orbit>`, call: `<eq-orbit mode="call" style="${at(0, 0, 393, 250)}" x="196.500" y="154" r="46" rings="17" top="34" bottom="240"></eq-orbit>` },
    full: wave4(),
    art: '',
    enter(k, prev, s) { if (prev) $$('.ttl,.card,.fullc,.ban,.bub', s).forEach((el, i) => move(el, [{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: 60 + i * 70 })); }
  };

  /* the same idea by day: a light page, the particles in deeper colours, and Pre-call laid out with the title first */
  const light = html => html.replace('<eq-orbit', '<eq-orbit light');
  const day = {
    ...feel, name: 'Day glow', bg: k => `${k === 'chat' ? '<img class="night" src="assets/brand/chat-day.webp" alt="">' : ''}<div class="mood" aria-hidden="true"></div>`,
    ban: c => light(feel.ban(c)), orbit: { pre: '', call: light(feel.orbit.call) },
    own: {
      pre: () => `<eq-orbit light style="${at(0, 0, 393, 460)}" x="196.500" y="334" r="54" rings="17" top="214" bottom="446"></eq-orbit><button class="a tb press" type="button" data-to="home" aria-label="Close" style="${at(333, 58, 44, 44)}">${ic('x', 22)}</button><h2 class="a ttl" style="${at(20, 108, 353)}${ty(32, 37, 600)}">Introduce Equal to Mom, so she knows it’s me when I pick up</h2>
        <div class="a card" style="${at(16, 440, 361, 288)}"><b class="a" style="${at(18, 14)}${ty(14, 18, 600)}">How I’ll greet her</b><span class="a f mu" style="right:18px;top:14px;gap:12px">${ic('edit', 18)}${ic('mic', 18)}</span><p class="a" style="${at(18, 44, 325)}${ty(16, 23)}">${GREET}</p>${audio('0:10', `${at(12, 148, 337, 72)}position:absolute`)}<button class="a lang f" type="button" data-lang aria-haspopup="dialog" style="${at(12, 230, 337, 48)}justify-content:space-between;padding:0 16px;${ty(14, 18)}">Language<span class="f" style="gap:8px"><span data-langt>English, Hindi</span>${ic('down', 16)}</span></button></div>
        <button class="a cta slide" type="button" data-to="call" style="${at(16, 744, 361, 64)}"><i><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></i>Call Mom</button>`
    }
  };

  /* ---------- 5 · Bold blocks: big blocks of colour, loud and live ---------- */
  const honk = {
    name: 'Bold blocks', cx: 'flat', bg: () => '',
    ban: c => `${text(c, 240, 27, 27, 800, 18, 146).replace(/<p class="a".*?<\/p>/, '')}${cut(206, 14, 146, 'stick')}`,
    halo: '<i class="pulse"></i><i class="pulse"></i><i class="pulse"></i><button class="a honkb" type="button" data-honk aria-label="Nudge Mom"></button>',
    art: `${cut(104, 4, 146, 'stick')}<button class="stk" type="button" data-pop aria-label="Celebrate">${[['📞', 4, 92, -14], ['💚', 268, 6, 12]].map(([e, x, y, r], i) => `<span style="${at(x, y)}--r:${r}deg;--d:${i * .09}s">${e}</span>`).join('')}</button>`,
    enter(k, prev, s) { if (prev) $$('.ttl,.card,.fullc,.ban,.bub,.cta', s).forEach((el, i) => move(el, [{ transform: 'scale(.86)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, delay: i * 45, easing: SPRING })); }
  };

  /* ---------- 6 and 7: the same dots (dots.js), drawn in two ways ---------- */
  const dots = (mode, skin, x, y, w, h, o = '') => `<eq-dots mode="${mode}" skin="${skin}" ${o} style="${at(x, y, w, h)}"></eq-dots>`;
  // while the voice note button is held, the logo becomes a face in place of the transcript
  const hear = skin => `<div class="a hear" aria-hidden="true">${dots('smile', skin, 20, 30, 353, 204)}</div>`;
  // the full call: n columns, each a multiple of one dot. Tap or drag to move through it
  const full6 = (n, u, max) => `<div class="pl au fullc" data-secs="1:10" data-rest="0:00" data-pre="0" data-keep style="${at(20, 362, 353, 142)}position:absolute"><button class="pb press" type="button" data-play aria-label="Play, 1:10">${ic('play')}</button><span class="tr"><b>The full call</b><span class="wave" data-seek role="slider" tabindex="0" aria-label="Position in the call" aria-valuemin="0" aria-valuemax="70" aria-valuenow="0">${Array.from({ length: n }, (_, i) => { const s = i / n * 60, e = Math.abs(Math.sin(s * .21 + .5) * .75 + Math.sin(s * .083 + 1.900) * .45) * (.55 + .45 * Math.abs(Math.sin(i * 2.390))); return `<i style="height:${u * (1 + 2 * Math.round(Math.min(1, e) * (max - 1) / 2))}px"></i>`; }).join('')}</span><span class="ts"><span class="pt">0:00</span><span>1:10</span></span></span></div>`;
  const morning = {
    name: 'Morning dots', lyrics: true, bg: k => `<div class="sky6"></div>${k === 'chat' ? dots('tex', 'solid', 0, 0, 393, 852) : ''}`,
    ban: c => `${text(c, 184, 20, 25, 700, 20, 148)}<span class="a${c.one ? ' ph6' : ''}" style="${at(c.one ? 219 : 214, c.one ? 40 : 30)}">${who3(c, c.one ? 120 : 130)}</span>`,
    orbit: { pre: `<eq-orbit light green style="${at(0, 0, 393, 290)}" x="196.500" y="166" r="56" rings="17" top="34" bottom="280"></eq-orbit>`, call: dots('wave', 'solid', 0, 0, 393, 240) }, slider: 'dots', full: full6(30, 5, 7), art: '', open: true, rise: hear('solid'),
    enter(k, prev, s) { if (!prev) { if (k === 'home') EQ_SPLASH($('.scr', s), 'solid'); return; } $$('.ttl,.card,.fullc,.ban,.bub', s).forEach((el, i) => move(el, [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay: i * 55 })); }
  };
  const night = {
    name: 'Night signal', cx: 'flat', bg: () => '',
    ban: c => `${dots('home', 'grid', 0, 0, 361, 200, grp(c))}${text(c, 152, 20, 25, 500, 20, 148)}`,
    orbit: { pre: dots('ring', 'grid', 0, 0, 393, 290, 'pace=".45"'), call: dots('wave', 'grid', 0, 0, 393, 240) }, full: full6(52, 5, 7), art: '', open: true, rise: hear('grid'),
    enter(k, prev, s) { if (!prev) { if (k === 'home') EQ_SPLASH($('.scr', s), 'grid'); return; } $$('.ttl,.card,.fullc,.ban,.bub', s).forEach((el, i) => move(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: i * 60, easing: 'linear' })); }
  };

  const burst = (scr, x, y, e, n = 9) => { if (reduce) return; for (let i = 0; i < n; i++) { const s = document.createElement('span'); s.className = 'a pop'; s.textContent = e; s.style.cssText = `left:${x - 18}px;top:${y - 22}px`; scr.append(s); const a = (i / n - .5) * 2.300, d = 90 + Math.random() * 170, r = (Math.random() - .5) * 90;
    s.animate([{ transform: 'scale(.3)', opacity: 1 }, { transform: `translate(${Math.sin(a) * d}px,${-Math.cos(a) * d}px) rotate(${r}deg) scale(${.8 + Math.random() * .7})`, opacity: 1, offset: .45, easing: 'cubic-bezier(.4,0,.9,.6)' }, { transform: `translate(${Math.sin(a) * d * 1.300}px,${120 + Math.random() * 120}px) rotate(${r * 2}deg) scale(.8)`, opacity: 0 }], { duration: 1100 + Math.random() * 400, easing: 'cubic-bezier(.1,.8,.3,1)' }).onfinish = () => s.remove(); } };

  /* ---------- the live transcript ---------- */
  const words = t => t.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
  /* the conversation as a stack of cards: every turn adds one, the one speaking is the largest, and all of them can be scrolled */
  function turn(box, i, live, html) {
    const add = (n, h) => { const [w, t] = LINES[n], d = document.createElement('div'); d.className = `tk ${w}`; d.innerHTML = `<b>${w === 'mom' ? 'Mom' : 'Equal AI'}</b>${w === 'mom' ? pic(44) : `<span class="tkm f c">${mark(20)}</span>`}<p>${h ?? t}</p>`; box.append(d); return d; };
    if (!live || i === 0) { box.innerHTML = ''; box.reading = false; box.removeAttribute('data-reading'); for (let n = 0; n < i; n++) add(n); }
    const old = $$('.tk', box).map(d => [d, d.offsetHeight]); old.forEach(([d]) => d.classList.remove('now')); const now = add(i, html); now.classList.add('now');
    if (live && !reduce && !(window.EQ_NET && EQ_NET.still)) [...old, [now, 0]].forEach(([d, h]) => { const to = d.offsetHeight; if (Math.abs(to - h) > 1) d.animate([{ height: `${h}px`, minHeight: '0px', flexGrow: 0 }, { height: `${to}px`, minHeight: '0px', flexGrow: 0 }], { duration: 520, easing: 'cubic-bezier(.25,.9,.25,1)' }); });
    follow(box); return $('p', now);
  }
  // keep the newest card in view, unless the person has scrolled up to read
  function follow(box) {
    cancelAnimationFrame(box.raf); box.last = box.scrollTop;
    const step = () => { if (!box.isConnected) return; const max = box.scrollHeight - box.clientHeight; if (!box.reading && max - box.scrollTop > .5) box.scrollTop = reduce || window.EQ_STILL ? max : box.scrollTop + Math.max(1, (max - box.scrollTop) * .16); box.raf = requestAnimationFrame(step); }; step();
  }
  window.EQ_FOLLOW = follow; // option 1 uses it too
  document.addEventListener('click', e => { const b = e.target.closest('[data-latest]'); if (!b) return; const t = b.previousElementSibling; t.reading = false; t.removeAttribute('data-reading'); follow(t); });
  // with a mouse, the conversation can be dragged like on a phone
  let drag = null; document.addEventListener('pointerdown', e => { const b = e.pointerType === 'mouse' && e.target.closest('[data-talk]'); if (b) drag = { b, y: e.clientY, k: b.getBoundingClientRect().height / b.offsetHeight }; });
  document.addEventListener('pointermove', e => { if (!drag) return; if (!e.buttons) { drag = null; return; } const d = (drag.y - e.clientY) / drag.k; if (Math.abs(d) < 1) return; if (d < 0 && drag.b.scrollTop > 0) drag.b.reading = true; drag.b.scrollTop += d; drag.y = e.clientY; }); document.addEventListener('pointerup', () => { drag = null; });
  document.addEventListener('scroll', e => { const b = e.target; if (!b.matches || !b.matches('[data-talk]')) return; const left = b.scrollHeight - b.clientHeight - b.scrollTop; if (left < 12) b.reading = false; else if (b.scrollTop < (b.last || 0) - 1) b.reading = true; b.last = b.scrollTop; b.toggleAttribute('data-reading', !!b.reading); }, true);

  // the Live transcript animation (animations.html, f-lyrics): Equal's words light up as it says them, and earlier lines blur as they rise
  const sing = t => { let n = 0; return t.split(' ').map(w => { const h = `<span class="w" style="--at:${n * 52}ms;--t:${Math.max(180, w.length * 62)}ms">${w}</span>`; n += w.length + 1; return h; }).join(' '); };
  const depth = tx => { const a = $$('.ln', tx); a.forEach((el, i) => { const d = a.length - 1 - i; el.style.setProperty('--d', Math.min(3, Math.max(0, d - 1))); el.classList.toggle('now', !d); }); };

  /* Option 1: the person tells Equal something. It goes into the chat, and Equal passes it on to Mom */
  let draft17 = null;
  function tell17(scr, t, note = '') {
    t = t.trim(); if (!t) return; const tx = $('[data-tx]', scr), safe = x => x.replace(/[<&]/g, c => ({ '<': '&lt;', '&': '&amp;' })[c]);
    const put = (w, html, who) => { const d = document.createElement('div'); d.className = `ln ${w}`; d.innerHTML = `<p>${html}</p><small>${who}</small>`; tx.append(d); tx.reading = false; follow(tx); return d; };
    const mine = put('you', note + safe(t), 'You to Equal'), send = window.EQ_NET ? EQ_NET.send : f => f();
    send(() => setTimeout(() => { if (mine.isConnected) put('eq', EQ_TALK.relay(safe(t)), 'Equal AI'); }, 900), mine);
  }
  document.addEventListener('click', e => {
    const pre = e.target.closest('.s17 .slot .k-pre [data-to=call]'); if (pre) { const v = $('[data-greet]', pre.closest('.scr')).textContent.trim(); draft17 = v === GREET ? null : v.replace(/^“|”$/g, '').replace(/[<&]/g, c => ({ '<': '&lt;', '&': '&amp;' })[c]); return; }
    const b = e.target.closest('.s17 .slot .k-call :is([data-extra],[data-kb17],[data-send17],[data-key],[data-tx],.in17 input)'); if (!b) return; const scr = b.closest('.scr'), f = $('.in17 input', scr), d = b.dataset, K = EQ_GLASS.kb, k = $('.g-kb', scr);
    const send = () => { tell17(scr, f.value); f.value = ''; K.shift(k, true); }, open = on => { scr.classList.toggle('typing', on); if (on) f.focus({ preventScroll: true }); else f.blur(); follow($('[data-tx]', scr)); };
    if (d.extra) { e.stopImmediatePropagation(); b.hidden = true; tell17(scr, b.textContent); }
    else if ('kb17' in d) open(true); else if ('send17' in d) send();
    else if ('tx' in d) { if (scr.classList.contains('typing')) open(false); }
    else if (d.key) { const up = k.classList.contains('up'); if (d.key === 'shift') K.shift(k, !up); else if (d.key === 'num') { k.classList.toggle('num'); K.keysIn(k); } else if (d.key === 'send') send(); else { f.value = d.key === 'del' ? [...f.value].slice(0, -1).join('') : f.value + (up ? d.key.toUpperCase() : d.key); if (up && d.key !== 'del') K.shift(k, false); } f.focus({ preventScroll: true }); f.setSelectionRange(f.value.length, f.value.length); f.scrollLeft = 1e4; }
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches && e.target.matches('.s17 .slot .in17 input')) { tell17(e.target.closest('.scr'), e.target.value); e.target.value = ''; } });
  // hold the voice button and speak. Letting go sends it, and a quick tap says what to do
  let held17 = null; document.addEventListener('pointerdown', e => { const h = e.target.closest('.s17 .slot .k-call [data-hold]'); if (h && !e.button) held17 = { h, t: e.timeStamp }; });
  document.addEventListener('pointerup', e => { if (!held17) return; const { h, t } = held17, ms = e.timeStamp - t; held17 = null; if (ms < 350) setTimeout(() => { $('span', h).textContent = 'Hold and speak'; }, 0); else tell17(h.closest('.scr'), EQ_TALK.TONIGHT, `${ic('mic', 16)}0:${String(Math.min(59, Math.max(1, Math.round(ms / 1000)))).padStart(2, '0')} · `); });
  document.addEventListener('contextmenu', e => { if (e.target.closest('.s17 [data-hold]')) e.preventDefault(); });

  function say(slot, i, live, later) {
    const own = !!slot.closest('.s17'), LN = n => own && n === 0 && draft17 || LINES[n][1], tx = $('[data-tx]', slot), w = LINES[i][0], t = LN(i), add = (n, html) => { const d = document.createElement('div'); d.className = `ln ${LINES[n][0]}`; d.innerHTML = `<p>${html}</p><small>${LINES[n][0] === 'mom' ? 'Mom' : 'Equal AI'}</small>`; tx.append(d); return $('p', d); };
    if (!live || i === 0) { tx.innerHTML = own ? '<p class="day17">Today</p>' : ''; tx.reading = false; tx.removeAttribute('data-reading'); for (let n = 0; n < i; n++) add(n, LN(n)); if (own) $$('.exs .chip', slot).forEach(c => { c.hidden = false; }); }
    // Mom's words can't be known ahead, so they arrive as she says them
    const slow = live && w === 'mom', lyr = tx.classList.contains('lyr'), outs = [add(i, slow ? '' : live ? (lyr ? sing : words)(t) : t)];
    if (lyr) { if (live && !slow) tx.lastChild.classList.add('sing'); void tx.offsetHeight; depth(tx); }
    slot.dataset.who = w; if (!live) tx.scrollTop = 1e5; follow(tx); $$('eq-connect, eq-orbit, eq-dots, eq-bubbles, eq-dial, eq-glow', slot).forEach(el => el.setAttribute('who', w));
    const talk = $('.talk', slot); if (talk) outs.push(turn(talk, i, live, slow ? '' : live ? words(t) : t));
    if (!slow) return t.length * 52;
    let ms = 250; t.split(' ').forEach(x => { later(() => { outs.forEach(o => o.insertAdjacentHTML('beforeend', `<span class="w">${x}</span> `)); }, window.EQ_NET ? EQ_NET.calm(ms) : ms); ms += 130 + x.length * 45; }); return ms;
  }

  /* ---------- touch ---------- */
  const styleOf = el => (el.closest('.page').className.match(/\bs(\d+)/) || [])[1];
  const where = (el, scr) => { const a = el.getBoundingClientRect(), b = scr.getBoundingClientRect(), k = b.width / 393; return [(a.left + a.width / 2 - b.left) / k, (a.top + a.height / 2 - b.top) / k]; };
  // the Equal button: flick it and the logo spins, then settles upright. A tap plays tap.js
  let spin = null;
  const settle = m => { let v = m.v, r = m.r, last = performance.now(); cancelAnimationFrame(m.id); const f = now => { const dt = Math.min(.04, (now - last) / 1000); last = now; if (Math.abs(v) > 260) { v *= Math.pow(.32, dt); r += v * dt; } else { const goal = Math.round(r / 180) * 180; v += ((goal - r) * 90 - v * 9) * dt; r += v * dt; if (Math.abs(goal - r) < .2 && Math.abs(v) < 2) { m.r = 0; m.el.style.transform = ''; return; } } m.r = r; m.v = v; m.el.style.transform = `rotate(${r}deg)`; m.id = requestAnimationFrame(f); }; m.id = requestAnimationFrame(f); };
  const mem = new WeakMap(), logo = b => { const el = $('.mark', b); if (!mem.has(el)) mem.set(el, { el, r: 0, v: 0, id: 0 }); return mem.get(el); };
  document.addEventListener('pointerdown', e => { const b = e.target.closest('.s2 .slot [data-equal]'); if (!b) return; const m = logo(b); cancelAnimationFrame(m.id); m.v = 0; spin = { m, b, x: e.clientX, y: e.clientY, t: e.timeStamp, far: 0 }; b.setPointerCapture(e.pointerId); });
  document.addEventListener('pointermove', e => { if (!spin) return; const c = spin.b.getBoundingClientRect(), cx = c.left + c.width / 2, cy = c.top + c.height / 2, dx = e.clientX - spin.x, dy = e.clientY - spin.y, rx = spin.x - cx, ry = spin.y - cy, len = Math.max(18, Math.hypot(rx, ry)), d = (rx * dy - ry * dx) / len * 2.200 || dx * 2, dt = Math.max(8, e.timeStamp - spin.t); spin.m.r += d; spin.m.v = spin.m.v * .5 + d / dt * 500; spin.m.el.style.transform = `rotate(${spin.m.r}deg)`; spin.far += Math.hypot(dx, dy); spin.x = e.clientX; spin.y = e.clientY; spin.t = e.timeStamp; });
  const drop = () => { if (!spin) return; const s = spin; spin = null; if (s.far > 6) { s.b.dataset.flick = 1; setTimeout(() => delete s.b.dataset.flick, 60); if (reduce) s.m.el.style.transform = ''; else settle(s.m); } };
  document.addEventListener('pointerup', drop); document.addEventListener('pointercancel', drop);

  // the language tray: tick one language or both. Nothing changes until Done. The close button and a tap outside leave it as it was
  const LANGS = ['English', 'Hindi']; let tray = null; const inHindi = (el, l) => el.closest('.s17,.s18,.s19,.s20') ? l.replace('Hindi', 'हिन्दी') : l; // the four options write Hindi in Hindi
  function closeTray() { if (!tray) return; const { el, from } = tray; tray = null; const a = move($('.tray', el), [{ transform: 'none' }, { transform: 'translateY(110%)' }], { duration: 240, easing: 'ease-in', fill: 'both' }); el.classList.add('out'); if (a) a.onfinish = () => el.remove(); else el.remove(); if (from.isConnected) from.focus({ preventScroll: true }); }
  function openTray(b) {
    const scr = b.closest('.scr'), cur = $('[data-langt]', b).textContent, el = document.createElement('div'); el.className = 'scrim';
    el.innerHTML = `<div class="tray" role="dialog" aria-modal="true" aria-label="Language"><div class="f" style="justify-content:space-between"><b style="${ty(20, 26, 700)}">Language</b><button class="tx-x press" type="button" data-trayx aria-label="Close">${ic('x', 18)}</button></div>${LANGS.map(l => `<button type="button" class="opt f press" data-lopt="${l}" role="checkbox" aria-checked="${cur.includes(inHindi(b, l))}">${inHindi(b, l)}<i class="ck">${ic('check', 18)}</i></button>`).join('')}<button type="button" class="tray-ok press" data-trayx>Done</button></div>`;
    scr.append(el); tray = { el, from: b }; move($('.tray', el), [{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 620, easing: SPRING }); $('[aria-checked=true]', el).focus({ preventScroll: true });
  }
  function tick(b) { // Done carries the choice, and each option's own code then changes the greeting. The same choice as before changes nothing, so edited words stay
    b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true'); const ok = $('.tray-ok', tray.el), l = $$('[aria-checked=true]', tray.el).map(x => x.dataset.lopt).join(', ');
    ok.disabled = !l; delete ok.dataset.setlang; delete ok.dataset.trayx; if (inHindi(b, l) === $('[data-langt]', tray.from).textContent) ok.dataset.trayx = ''; else if (l) ok.dataset.setlang = l;
  }
  document.addEventListener('keydown', e => { if (!tray) return; if (e.key === 'Escape') closeTray(); if (e.key === 'Tab') { const f = $$('button:not(:disabled)', tray.el), i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); } });

  document.addEventListener('click', e => {
    if (tray && e.target === tray.el) { closeTray(); return; }
    const b = e.target.closest('.slot button'); if (!b || !b.closest('.ap')) return; const d = b.dataset, scr = b.closest('.scr'), n = styleOf(b);
    if ('equal' in d) { if (n === '5') burst(scr, ...where(b, scr), '💚'); if (n === '6' || n === '7') EQ_SPLASH(scr, n === '6' ? 'solid' : 'grid'); }
    else if ('lang' in d) openTray(b);
    else if ('trayx' in d) closeTray();
    else if (d.lopt) tick(b);
    else if (d.setlang) {
      const t = $('[data-langt]', scr), set = () => { t.textContent = inHindi(scr, d.setlang); }, card = $('.card', scr); closeTray();
      const a = n === '3' && move(card, [{ transform: 'perspective(900px)' }, { transform: 'perspective(900px) rotateY(90deg)' }], { duration: 230, delay: 160, easing: 'ease-in' });
      if (a) a.onfinish = () => { set(); move(card, [{ transform: 'perspective(900px) rotateY(-90deg)' }, { transform: 'perspective(900px)' }], { duration: 620, easing: SPRING }); }; else set();
    }
    else if ('heart' in d) { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); move($('svg', b), [{ transform: 'scale(.4)' }, { transform: 'none' }], { duration: 620, easing: SPRING }); }
    else if ('honk' in d) { burst(scr, ...where(b, scr), '💚', 8); move(b.closest('.phone'), [0, -7, 7, -6, 5, -3, 2, 0].map((x, i) => ({ translate: `${x}px 0`, rotate: `${(i % 2 ? .7 : -.7) * (i && i < 7)}deg` })), { duration: 460, easing: 'linear' }); }
    else if (d.speed) { d.speed = { 1: 1.5, 1.5: 2, 2: 1 }[d.speed]; }
    else if (d.rate) {
      if (n === '5') burst(scr, ...where(b, scr), d.em);
      if (n === '4') { const [c, t] = MOOD[+d.rate - 1], [x, y] = where(b, scr), m = $('.mood', scr); m.style.background = c; m.style.opacity = .34; $('[data-ratet]', scr).textContent = t; move(m, [{ clipPath: `circle(20px at ${x}px ${y}px)`, opacity: 1 }, { clipPath: `circle(900px at ${x}px ${y}px)`, opacity: .3 }], { duration: 1100 }); }
    }
    else if (d.extra && n === '5' && b.getAttribute('aria-pressed') !== 'true') burst(scr, ...where(b, scr), d.em, 7);
    else if ('pop' in d) ['📞', '💙', '💚'].forEach((x, i) => burst(scr, 90 + i * 107, 510, x, 5));
  });

  const DARK = { 2: ['pre', 'call', 'yay'], 3: [], 4: [], 40: ['home', 'pre', 'call', 'yay', 'chat'], 5: [], 6: [], 7: ['home', 'pre', 'call', 'yay', 'chat'], 8: [], 9: [], 10: ['pre'], 11: [], 12: ['home', 'pre', 'call', 'yay', 'chat'], 13: [], 14: ['home', 'pre', 'call', 'yay', 'chat'], 15: [], 16: [], 17: [], 18: [], 19: [], 20: [] };
  const REFS = BRAND_REFS({ $, $$, at, ty, ic, mark, pic, photo, audio, move, SPRING, GREET, HELLO, EXTRAS, RATE, momCard }); REFS[18] = EQ_GLASS({ at, pic, mark, GREET, HELLO, EXTRAS, LINES, H }); REFS[19] = EQ_VOICE({ at, pic, mark, GREET, HELLO, EXTRAS, LINES, H }); REFS[20] = EQ_GLOWBAR({ pic, mark, ic, GREET, HELLO, EXTRAS, LINES, H });
  const build = (n, t) => ({ name: t.name, say: t.say || say, enter: t.enter, stay: t.stay, S: Object.fromEntries(Object.entries({ ...CONTENT, ...t.own }).map(([k, f]) => [k, () => `<div class="scr k-${k}${DARK[n].includes(k) ? ' dkk' : ''}">${t.bg(k)}${k === 'yay' ? `<div class="yy">${f(t)}</div>` : f(t)}${sb('currentColor')}</div>`])) });
  // archived 23 Dec: option 3, Soft cards, and option 5, Bold blocks. To bring one back, add  3: build(3, air),  or  5: build(5, honk),  below. Also option 4 in the dark, Night glow: add  40: build(40, feel).  The other options keep their numbers
  return { 2: build(2, arc), 4: build(4, day), 6: build(6, morning), 7: build(7, night), ...Object.fromEntries(Object.entries(REFS).map(([n, t]) => [n, build(n, t)])) };
};
