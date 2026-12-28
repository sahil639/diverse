/* Option 3 · Voice in chat (28 Dec). It started as a copy of Morning sky (number 1), with ChatGPT's voice layout: the call happens inside the chat.
   The messages look like WhatsApp. Styles are in voice.css. In the code this option is number 19 */
(() => {
  'use strict';
  /* ==================== TUNE HERE (times in ms) ==================== */
  const RINGING = 4800,  // how long it rings before Mom picks up: two runs of the dots
    PACE = 52,           // Equal's speaking speed, for each letter
    HOLD_MIN = 350,      // a shorter press on the mic is a tap, not a voice message
    MOVE = 620;          // the orb and the first message travel from screen 2 into the chat

  // the sound wave inside the orb while Equal talks. All sizes are parts of the orb's width
  const WAVE = { W: .06, GAP: .098, MAX: .5, OPEN: 420 }; // width of a bar, distance between two bars, the tallest bar, and the time (ms) from the logo to the wave

  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L = { back: 'M14.800 5l-7 7 7 7', x: 'M6 6l12 12M18 6L6 18', down: 'M6 9l6 6 6-6', send: 'M12 19.500V5M5.500 11.300 12 4.800l6.500 6.500', edit: 'M4.500 19.500l1-4L16 5l3 3L8.500 18.500zM14 7l3 3', mic: 'M12 3.500a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0v-5a3 3 0 0 0-3-3zM5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3', spk: 'M4 9.500v5h3.500l4.500 4v-13l-4.500 4zM15.500 9a4 4 0 0 1 0 6M18.300 6.500a8 8 0 0 1 0 11', wait: 'M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM12 8.500V12l2.500 1.500' };
  const li = (n, z = 22) => `<svg class="v-l" viewBox="0 0 24 24" width="${z}" height="${z}" aria-hidden="true"><path d="${L[n]}"/></svg>`;
  const PHONE = 'M8.500 4H5.500A1.500 1.500 0 0 0 4 5.600C4.500 13.500 10.500 19.500 18.400 20a1.500 1.500 0 0 0 1.600-1.500v-3l-4-1.500-1.700 2a11 11 0 0 1-5.300-5.300l2-1.700z';
  const tel = (z = 20, x = '') => `<svg class="v-f" viewBox="0 0 24 24" width="${z}" height="${z}" aria-hidden="true"${x}><path d="${PHONE}"/></svg>`;
  const PLAY = '<svg class="v-f" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 4.500v15l12.500-7.500z"/></svg>';

  /* <eq-six>: the join before screen 4. Six loose dots, each in its own shade of blue or green, fly to their places and are the Equal logo. Then the sky opens behind them and they turn dark: this is the logo of the orb. The same logo moves up and stays on the screen.
     It plays once and sends "landed". "still", or a small preview, shows only the logo. The dots are always circles, and in the logo they touch */
  const SHADES = ['#2F7BEA', '#2BA3EA', '#19BCC4', '#12A594', '#1FAE5B', '#7BCB4A'], // top row, then bottom row
    LOOSE = [[28, 150, 215, 20], [20, 205, 262, 26], [13, 215, 322, 18], [17, 195, 150, 24], [25, 160, 86, 17], [11, 225, 28, 28]], // size, distance, angle, drift
    SIX = { R: 17, FLOAT: 1300, PULL: 760, EACH: 70, SKY: 520, HOLD: 1000 }; // dot size in the logo; how long they float; the flight; the delay from one dot to the next; how long the sky takes to open; how long the logo stays before it moves up
  class Six extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `<span class="v-sky"><b></b><b></b><b></b></span><svg viewBox="-285 -285 570 570" role="img" aria-label="Equal logo"><circle class="r" fill="none" stroke="${SHADES[1]}"/><circle class="r" fill="none" stroke="${SHADES[4]}"/><g>${SHADES.map(c => `<circle fill="${c}"/>`).join('')}</g></svg>`;
      this.g = $('g', this); this.c = $$('g circle', this); this.r = $$('.r', this); this.sky = $('.v-sky', this); this.end = SIX.FLOAT + SIX.EACH * 5 + SIX.PULL;
      if (reduce || window.EQ_STILL || this.hasAttribute('still') || this.closest('.mini')) { this.draw(1e5); return; }
      let t = 0, last = performance.now(), told = false; this.draw(0);
      const f = now => { if (!this.isConnected) return; t += Math.max(0, Math.min(50, now - last)); last = now; this.draw(t); if (!told && t > this.end + SIX.HOLD) { told = true; this.dispatchEvent(new Event('landed')); } if (t < this.end + 1400) requestAnimationFrame(f); }; requestAnimationFrame(f);
    }
    draw(t) {
      const c1 = v => Math.max(0, Math.min(1, v));
      this.c.forEach((c, i) => { const [r, far, a, w] = LOOSE[i], q = c1((t - SIX.FLOAT - i * SIX.EACH) / SIX.PULL), e = q < .5 ? 4 * q ** 3 : 1 - (2 - 2 * q) ** 3 / 2, out = 1 - Math.exp(-t / 190), th = (a - 40 * (1 - out) + w * t / 1000 + 50 * e) * Math.PI / 180;
        const x = Math.cos(th) * far * out * (1 - e) + (i % 3 - 1) * 2 * SIX.R * e, y = Math.sin(th) * far * out * (1 - e) + (i < 3 ? -1 : 1) * SIX.R * e; c.setAttribute('cx', x.toFixed(2)); c.setAttribute('cy', y.toFixed(2)); c.setAttribute('r', (r * out + (SIX.R - r * out) * e).toFixed(2)); });
      const s = t - this.end; this.g.setAttribute('transform', `scale(${(1 + .09 * Math.sin(c1(s / 340) * Math.PI)).toFixed(4)})`); // a small beat when the last one lands
      const o = c1((s - 90) / SIX.SKY), b = o - 1; this.sky.style.transform = `scale(${o ? (1 + 2.2 * b ** 3 + 1.2 * b ** 2).toFixed(4) : 0})`; this.c.forEach((c, i) => { c.style.fill = `color-mix(in srgb,#0B2E1B ${Math.round(100 * c1((s - 120) / 380))}%,${SHADES[i]})`; });
      this.r.forEach((c, i) => { const p = c1((s - 260 - i * 110) / 620); c.setAttribute('r', 146 + 90 * (1 - (1 - p) ** 3)); c.setAttribute('stroke-width', 9 - 8 * p); c.setAttribute('opacity', p > 0 && p < 1 ? (.4 * (1 - p)).toFixed(3) : 0); });
    }
  }
  customElements.define('eq-six', Six);

  // Mom's photo, small and inside this file, so it is there as soon as the screen is
  const MOM_PIC = 'data:image/webp;base64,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', pic = z => `<span class="pic v-pic" style="width:${z}px;height:${z}px"><img src="${MOM_PIC}" alt=""></span>`;

  window.EQ_VOICE = ({ mark, GREET, EXTRAS, LINES: ALL, H }) => {
    const MOM = ['Aww, mera beta! But aap kaun bol rahe ho?', 'Usko bolna I’m so proud of him. Aur khana time pe khaye.'];
    let said = 0; const bare = t => t.trim().replace(/^“|”$/g, ''), LINES = ALL.map(([w, t], i) => [w, w === 'mom' ? MOM[said++] || t : i === 0 ? bare(GREET) : t]); // the first line is exactly what screen 2 shows
    const GREET_HI = '“नमस्ते आंटी! मैं Equal हूँ, आशीष का असिस्टेंट। वो अभी काम में व्यस्त हैं, और उन्होंने मुझसे कहा कि आपको कॉल करके बताऊँ कि वो आपको याद कर रहे हैं।”';
    const KB = window.EQ_GLASS.kb; // the iPhone keyboard of Option 2

    /* ---------- the orb: Morning sky's sky, in ChatGPT's place for the voice. It shows who is talking: Equal's six dots, or Mom's photo ---------- */
    const DOT = .115, RIM = .63, ANG = [210, 270, 330, 150, 90, 30]; // in orb widths. When it rings, the dots leave the logo, run once around the orb, and land as the logo again
    const dots = ANG.map((a, i) => { const x = (i % 3 - 1) * DOT, y = (i < 3 ? -.5 : .5) * DOT, r = a * Math.PI / 180; return `<i style="--x:${(Math.cos(r) * RIM - x).toFixed(4)};--y:${(Math.sin(r) * RIM - y).toFixed(4)};"><u></u></i>`; }).join('');
    const orb = (x, y, z) => `<div class="v-orb" style="--z:${z}px;left:${x - z / 2}px;top:${y - z / 2}px" aria-hidden="true"><i class="v-ring"></i><i class="v-ring"></i><span class="v-sky"><b></b><b></b><b></b></span><span class="v-face"><img src="${MOM_PIC}" alt=""></span><span class="v-dots">${dots}</span></div>`;
    const PRE = [155.5, 216, 88], DOCK = [196.5, 706, 96];

    /* the logo becomes a sound wave: the six dots glide into one row and each grows into a bar. Only width and height change, never the scale, so the ends always stay perfect half circles */
    const smooth = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }, SHAPE = [.5, .82, 1, .9, .74, .46];
    const level = (t, k) => { const syl = .62 + .38 * Math.sin(t * 6.1) * Math.sin(t * 2.3 + 1), own = .5 + .3 * Math.sin(t * 9.2 + k * 1.9) + .2 * Math.sin(t * 13.7 - k * 2.6); return Math.max(.12, syl * own); };
    function draw(o, z) { // o.m = 0 is the logo, 1 is the wave
      const go = smooth(o.m / .62), grow = smooth((o.m - .4) / .6), w = DOT + (WAVE.W - DOT) * go;
      o.u.forEach((u, i) => { const c = i % 3, top = i < 3, k = c * 2 + (top ? 0 : 1), x = ((k - 2.5) * WAVE.GAP - (c - 1) * DOT) * go, y = (top ? .5 : -.5) * DOT * go, h = w + Math.max(0, WAVE.MAX * SHAPE[k] * o.l[k] - w) * grow;
        u.style.width = `${(w * z).toFixed(2)}px`; u.style.height = `${(h * z).toFixed(2)}px`; u.style.transform = `translate(calc(-50% + ${(x * z).toFixed(2)}px),calc(-50% + ${(y * z).toFixed(2)}px))`; });
    }
    function wave(scr) { // runs while Equal talks, and until the dots are the logo again
      const el = $('.v-orb', scr); if (!el || !scr.closest('.slot')) return; let z = el.offsetWidth || 96; const o = el.wave || (el.wave = { m: 0, t: 0, u: $$('.v-dots u', el), l: SHAPE.map(() => .3) }), on = () => scr.dataset.who === 'eq';
      if (reduce || window.EQ_STILL) { o.m = +on(); o.l = [.6, .9, .7, 1, .6, .8]; draw(o, z); return; }
      if (o.run) return; o.run = true; let last = performance.now();
      const f = now => { if (!el.isConnected) { o.run = false; return; } const dt = Math.max(0, Math.min(50, now - last)); last = now; z = el.offsetWidth || z; o.t += dt / 1000; o.m = Math.max(0, Math.min(1, o.m + (on() ? 1 : -1) * dt / WAVE.OPEN)); const e = 1 - Math.exp(-dt / 55); o.l = o.l.map((v, k) => v + (level(o.t, k) - v) * e); draw(o, z);
        if (o.m > 0 || on()) requestAnimationFrame(f); else o.run = false; };
      requestAnimationFrame(f);
    }

    /* ---------- parts ---------- */
    const round = (html, label, attr, c = '') => `<button class="v-ib press ${c}" type="button" ${attr} aria-label="${label}">${html}</button>`;
    const note = (time, n = 30) => `<div class="pl v-note" data-secs="${time}" data-rest="${time}" data-pre="0"><button class="pb press" type="button" data-play aria-label="Play, ${time}">${PLAY}</button><span class="wave" aria-hidden="true">${H.slice(0, n).map(h => `<i style="height:${h}px"></i>`).join('')}</span><span class="pt">${time}</span></div>`;
    // WhatsApp's marks: a clock while it waits, one tick while Equal says it, two blue ticks when Mom has heard it
    const TICK = { wait: ['Not said yet', li('wait', 16)], one: ['Being said', '<svg class="v-l" viewBox="0 0 20 14" width="18" height="13" aria-hidden="true"><path d="M4 7.500l3.500 3.500L14 3.500"/></svg>'], two: ['Mom heard this', '<svg class="v-l" viewBox="0 0 20 14" width="18" height="13" aria-hidden="true"><path d="M1.500 7.500L5 11l6.500-7.500M9 10.300l.8.700L16.300 3.500"/></svg>'] };
    const ticks = k => `<span class="v-tk ${k}" role="img" aria-label="${TICK[k][0]}">${TICK[k][1]}</span>`;
    const NAME = { eq: 'Equal AI', mom: 'Mom', you: 'You to Equal' };
    const msg = (who, html, { time = '7:43 PM', tick = '', extra = '', name = NAME[who] } = {}) => `<div class="v-msg ${who}"><b>${name}</b>${extra}<p>${html}</p><small>${time}${tick ? ticks(tick) : ''}</small></div>`;
    const sys = (t, x = '') => `<p class="v-sys"${x}>${t}</p>`;
    const head = (sub, left, right) => `<div class="v-head">${left}<span class="v-who">${pic(40)}<span><b>Mom</b><span class="v-sub">${sub}</span></span></span>${right}</div>`;
    const bar = hint => `<div class="v-bar"><input class="v-field" type="text" inputmode="none" autocomplete="off" placeholder="${hint}" aria-label="${hint}">${round(li('mic', 24), 'Hold to record a voice message', 'data-vrec')}${round(li('send'), 'Send', 'data-vsend', 'dark')}</div>`;
    const KEYS = '<svg class="v-l" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="2.500" y="5.500" width="19" height="13" rx="3"/><path d="M6.500 9.500h.01M10.200 9.500h.01M13.800 9.500h.01M17.500 9.500h.01M8.500 14.500h7"/></svg>';
    const CHIP = { visit: 'I’ll visit Sunday', bp: 'Ask about BP tablet' };

    /* ==================== SCREEN 1 · Home ==================== */
    const home = () => `<div class="v-top"><span class="v-logo">${mark(24)}equal ai</span><span class="v-days">7 Days Left</span>${pic(40)}</div>
      ${orb(196.5, 182, 92)}<h2 class="v-h" style="top:246px">Never miss a call from</h2>
      <div class="v-list">${EQ_CARDS.who.map(c => `<button class="v-row press" type="button" data-to="pre" aria-label="${c.btn}"><span class="v-ph">${EQ_CARDS.face(c, 48)}</span><span class="v-t"><b>${c.one ? 'Mom' : c.of.replace('your', 'Your')}</b><span>Introduce Equal assistant ${c.to}</span></span><span class="v-tel">${tel()}</span></button>`).join('')}</div>
      <h3 class="v-h3">Chats</h3><div class="v-row plain"><span class="v-ph eq">${mark(20)}</span><span class="v-t"><b>Equal AI<i>12:55 PM</i></b><span>Hear how I handle your top 3 picks.<em>3</em></span></span></div>
      <div class="v-bar home"><span>Ask Equal</span><button class="v-ib dark press" type="button" data-equal aria-label="Equal">${mark(20)}</button></div>`;

    /* ==================== SCREEN 2 · Before the call: Mom's chat, with the first message ready ==================== */
    const pre = () => `${head('+91 98201 44562', round(li('back'), 'Back to Home', 'data-to="home"'), '')}${orb(...PRE)}<span class="v-mom">${pic(88)}</span>
      <h2 class="v-h" style="top:290px">Introduce Equal to Mom, so she knows it’s me when I pick up</h2>
      <div class="v-draft">${msg('eq', GREET, { name: 'What Equal will say', time: 'Not said yet', tick: 'wait', extra: note('0:10') }).replace('<p>', '<p data-greet>').replace('<b>', '<b data-greett>').replace(/<\/div>$/, `<button class="v-edit press" type="button" data-vedit aria-pressed="false">${li('edit', 18)}<span>Edit response</span></button></div>`)}
      </div><button class="v-lang press" type="button" data-lang aria-haspopup="dialog"><b>Language</b><span data-langt>English, हिन्दी</span>${li('down', 18)}</button>
      <button class="v-go press" type="button" data-to="call" data-dial>${tel()}Call Mom</button>`;

    /* the control row: the same five parts in four layouts (voice.css, .r-a to .r-d). The orb shows who is talking */
    const VARIANTS = { a: 'Two rows', b: 'Capsule', c: 'Circles', d: 'Big button' }, pref = { v: 'a' };
    const row = v => `<div class="v-talk r-${v}"><button class="v-side end press" type="button" data-to="yay">${tel(20, ' style="transform:rotate(135deg)"')}<span>End</span></button><button class="v-side join press" type="button" data-join>${tel(20)}<span>Join call</span></button><button class="v-side kbd press" type="button" data-vkeys>${KEYS}<span>Keyboard</span></button><button class="v-side ins press" type="button" data-vrec>${li('mic', 22)}<span>Instruct via voice</span></button>${orb(...DOCK)}</div>`;
    window.EQ_VROW = { VARIANTS, pref, row, set(v) { pref.v = v; const scr = document.querySelector('.s19 .slot .k-call'); if (!scr) return; keys(scr, false); $('.v-talk', scr).className = `v-talk r-${v}`; const el = $('.v-orb', scr); if (el.wave) draw(el.wave, el.offsetWidth); EQ_FOLLOW($('.v-chat', scr)); } };

    /* ==================== SCREEN 3 · The call, inside the chat ==================== */
    const call = () => `<div class="v-chat" data-talk role="log" aria-label="Chat with Mom, live" tabindex="0"></div><i class="v-fade"></i>
      ${head('<span data-status><span data-vs>On call</span><span data-clk> · 00:19</span></span><span data-time hidden></span>', round(li('back'), 'Back', 'data-to="pre"'), round(li('spk'), 'Speaker', 'data-spk aria-pressed="true"'))}
      ${row(pref.v)}
      <div class="v-chips" role="group" aria-label="Suggestions">${EXTRAS.map(e => `<button class="v-chip press" type="button" data-vsay="${e[2]}">${CHIP[e[0]] || e[3]}</button>`).join('')}</div>
      ${bar('Tell Equal what to say').replace(/<button[^>]*data-vrec[^]*?<\/button>/, '')}${KB.html()}`;

    /* ---------- Celebration, and Mom's chat after the call ---------- */
    const yay = () => `<div class="v-top end">${round(li('x'), 'Close', 'data-to="home"')}</div><eq-six still></eq-six>
      <h2 class="v-h" style="top:210px">You introduced me to Mom. Next time she calls, she’ll know it’s me.</h2>
      <div class="v-stack">${msg('mom', 'Mom said she’s proud of you and wants you to eat properly.', { name: 'Equal AI', time: '7:44 PM' })}${msg('mom', '', { name: 'The full call', time: '7:44 PM', extra: note('1:10') }).replace('<p></p>', '')}</div>
      <p class="v-q">How did the call with Mom go?</p><div class="faces v-faces">${['😞', '🙁', '😐', '🙂', '😍'].map((e, i) => `<button class="v-face5 press" type="button" data-rate="${i + 1}" aria-label="${i + 1} out of 5">${e}</button>`).join('')}</div>
      <button class="v-go press" type="button" data-to="chat">Next</button>`;
    const chat = () => `<div class="v-chat" data-talk role="log" aria-label="Chat with Mom" tabindex="0">${sys('Today')}${msg('eq', LINES[0][1], { tick: 'two' })}${msg('mom', MOM[0])}${sys('Call ended 7:44 PM · 1:10')}${msg('mom', `“${MOM[1]}”`, { name: 'Mom’s message for you', time: '7:44 PM', extra: note('0:06') })}</div><i class="v-fade"></i>
      ${head('+91 98201 44562', round(li('back'), 'Back to Home', 'data-to="home"'), round(tel(), 'Call Mom', 'data-to="pre"'))}${bar('Message')}${KB.html()}`;

    /* ==================== the call ==================== */
    const STATUS = { ring: 'Ringing…', eq: 'Equal is talking', mom: 'Mom is talking', idle: 'On call', you: 'Listening to you' };
    let dialled = -1e9, draft = null;
    const who = (scr, w) => { scr.dataset.who = w; const s = $('[data-vs]', scr); if (s) s.textContent = STATUS[w]; wave(scr); };
    const words = t => { let n = 0; return t.split(' ').map(w => { const d = n * PACE; n += w.length + 1; return `<span class="v-w" style="--d:${d}ms">${w}</span>`; }).join(' '); };
    const mark2 = (el, k) => { const t = $('.v-tk', el); if (t) t.outerHTML = ticks(k); };
    const put = (c, h) => { c.insertAdjacentHTML('beforeend', h); EQ_FOLLOW(c); return c.lastElementChild; };
    function say(slot, i, on, later) {
      const scr = $('.scr', slot), c = $('.v-chat', slot), clk = $('[data-clk]', slot), w = LINES[i][0], t = i === 0 && draft || LINES[i][1];
      const done = n => msg(LINES[n][0], n === 0 && draft || LINES[n][1], { tick: LINES[n][0] === 'eq' ? 'two' : '' });
      if (!on || i === 0) { c.innerHTML = sys('Today'); c.reading = false; c.removeAttribute('data-reading'); for (let n = 0; n < i; n++) c.insertAdjacentHTML('beforeend', done(n)); $$('.v-chips .v-chip', slot).forEach(b => { b.hidden = false; }); }
      if (!on) { put(c, done(i)); who(scr, w); return 0; }
      if (w === 'mom') { // her words can't be known ahead, so they arrive as she says them
        who(scr, 'mom'); const p = $('p', put(c, msg('mom', ''))); let ms = 250;
        t.split(' ').forEach(x => { later(() => { p.insertAdjacentHTML('beforeend', `<span class="v-in">${x}</span> `); EQ_FOLLOW(c); }, window.EQ_NET ? EQ_NET.calm(ms) : ms); ms += 130 + x.length * 45; });
        later(() => who(scr, 'idle'), ms + 200); return ms;
      }
      const ring = i === 0 && performance.now() - dialled < 900 ? RINGING : 0, s = ring && put(c, sys('Ringing Mom…')), el = put(c, msg('eq', words(t), { tick: 'wait' })), ms = t.length * PACE;
      el.classList.add('todo');
      const speak = () => { if (i === 0) { // she picked up: the clock starts now
          const t0 = performance.now(), tick = () => { const n = Math.floor((performance.now() - t0) / 1000); clk.textContent = ` · ${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`; later(tick, 500); }; tick(); }
        who(scr, 'eq'); el.classList.add('saying'); mark2(el, 'one'); later(() => { el.classList.remove('todo', 'saying'); mark2(el, 'two'); who(scr, 'idle'); }, ms + 200); };
      if (ring) { who(scr, 'ring'); clk.textContent = ''; later(() => { s.textContent = 'Mom picked up'; speak(); }, ring); } else speak();
      return ring + ms;
    }

    /* the person tells Equal something: Equal waits for a pause, then says it to Mom */
    const safe = t => t.replace(/[<&]/g, c => ({ '<': '&lt;', '&': '&amp;' })[c]);
    function tell(scr, t, len) {
      t = t.trim(); if (!t) return; const c = $('.v-chat', scr), own = scr.matches('.k-chat'); c.reading = false;
      const mine = put(c, msg('you', safe(t), { name: own ? 'You' : NAME.you, time: 'Now', tick: own ? 'one' : 'wait', extra: len ? note(len, 24) : '' })), net = window.EQ_NET ? EQ_NET.send : f => f(); if (own) { net(() => mark2(mine, 'two'), mine); return; }
      let from = performance.now(); const go = () => { if (!scr.isConnected || !mine.isConnected || !scr.offsetParent) return; const w = scr.dataset.who; if (w === 'ring' || w === 'you' || w !== 'idle' && performance.now() - from < 9000) { setTimeout(go, 150); return; }
        const m = `Aunty, Ashish says: “${t}”`, el = put(c, msg('eq', words(m).replace(/>([^<]*)</g, (a, x) => `>${safe(x)}<`), { tick: 'one' })), ms = m.length * PACE; mark2(mine, 'one'); el.classList.add('todo', 'saying'); who(scr, 'eq');
        setTimeout(() => { if (!el.isConnected) return; el.classList.remove('todo', 'saying'); mark2(el, 'two'); mark2(mine, 'two'); if (scr.dataset.who === 'eq') who(scr, 'idle'); }, ms + 200); };
      net(() => { from = performance.now(); setTimeout(go, 700); }, mine);
    }
    const keys = (scr, on) => { scr.classList.toggle('keys', on); $$('.v-talk,.v-chips', scr).forEach(e => { e.inert = on; }); requestAnimationFrame(() => EQ_FOLLOW($('.v-chat', scr))); };
    const typed = scr => { const f = $('.v-field', scr); f.parentNode.classList.toggle('typed', !!f.value.trim()); if (!f.value) KB.shift($('.g-kb', scr), true); };
    const send = scr => { const f = $('.v-field', scr); tell(scr, f.value); f.value = ''; typed(scr); };
    const mine = (e, q) => e.target.closest && e.target.closest(q.split(',').map(s => `.s19 .slot ${s}`).join(','));

    document.addEventListener('click', e => {
      const b = mine(e, 'button,[data-key],.v-field,.v-chat'); if (!b) return; const d = b.dataset, scr = b.closest('.scr');
      if ('dial' in d) { dialled = performance.now(); const t = $('[data-greet]', scr).textContent.trim(); draft = t === GREET ? null : bare(t); }
      else if ('vedit' in d) { const p = $('[data-greet]', scr), on = !p.isContentEditable; b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? 'Save response' : 'Edit response'; if (on) { p.contentEditable = 'plaintext-only'; p.focus(); } else p.removeAttribute('contenteditable'); }
      else if ('vkeys' in d) { keys(scr, true); typed(scr); $('.v-field', scr).focus({ preventScroll: true }); }
      else if (d.setlang) { const p = $('[data-greet]', scr), hi = d.setlang === 'Hindi'; if (p) { p.textContent = hi ? GREET_HI : GREET; p.lang = hi ? 'hi' : 'en'; } }
      else if (d.vsay) { b.hidden = true; tell(scr, d.vsay); }
      else if ('vsend' in d) send(scr);
      else if (b.matches('.v-field')) { keys(scr, true); typed(scr); }
      else if (b.matches('.v-chat')) { if (scr.classList.contains('keys')) { keys(scr, false); $('.v-field', scr).blur(); } }
      else if (d.key) {
        const f = $('.v-field', scr), k = b.closest('.g-kb'), up = k.classList.contains('up');
        if (d.key === 'shift') KB.shift(k, !up); else if (d.key === 'num') { k.classList.toggle('num'); KB.keysIn(k); } else if (d.key === 'send') send(scr);
        else { f.value = d.key === 'del' ? [...f.value].slice(0, -1).join('') : f.value + (up ? d.key.toUpperCase() : d.key); if (up && d.key !== 'del') KB.shift(k, false); typed(scr); }
        f.focus({ preventScroll: true }); f.setSelectionRange(f.value.length, f.value.length); f.scrollLeft = 1e4;
      }
    }, true);
    document.addEventListener('input', e => { const f = mine(e, '.v-field'); if (f) { typed(f.closest('.scr')); if (f.value) KB.shift($('.g-kb', f.closest('.scr')), false); } });
    document.addEventListener('keydown', e => { const f = e.key === 'Enter' && mine(e, '.v-field'); if (f) send(f.closest('.scr')); });
    // the mic: hold it and speak. A quick tap says what to do
    let rec = null; const hint = (f, t) => { if (f.say) f.say.textContent = t; else f.box.placeholder = t; };
    document.addEventListener('pointerdown', e => { const b = mine(e, '[data-vrec]'); if (!b || e.button) return; const scr = b.closest('.scr'), f = b.matches('.ins') ? { say: $('span', b), hint: 'Instruct via voice' } : { box: $('.v-field', scr), hint: 'Message' }; rec = { b, scr, f, t: e.timeStamp }; hint(f, 'Listening…'); b.classList.add('on'); if (scr.dataset.who === 'idle') who(scr, 'you'); });
    const end = e => { if (!rec) return; const { b, scr, f, t } = rec, ms = e.timeStamp - t; rec = null; b.classList.remove('on'); if (scr.dataset.who === 'you') who(scr, 'idle');
      if (e.type === 'pointerup' && ms >= HOLD_MIN) { hint(f, f.hint); tell(scr, 'I’ll call you tonight', `0:${String(Math.min(59, Math.max(1, Math.round(ms / 1000)))).padStart(2, '0')}`); } else { hint(f, 'Hold and speak'); setTimeout(() => { if (!rec) hint(f, f.hint); }, 1500); } };
    document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end);
    document.addEventListener('contextmenu', e => { if (mine(e, '[data-vrec]')) e.preventDefault(); });

    return {
      name: 'Voice in chat', say, art: '', bg: () => '', own: { home, pre, call, yay, chat },
      stay: true, // the call goes on until someone ends or joins it
      enter(k, prev, s) {
        if (reduce || !prev && k !== 'yay') return; const scr = $('.scr', s), ease = 'cubic-bezier(.3,.7,.15,1)', up = (els, d = 0) => els.forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: d + i * 45, easing: ease, fill: 'backwards' }));
        if (k === 'call' && prev === 'pre') { // one move: the orb goes down to the message bar, and the draft becomes the first message
          const ob = $('.v-orb', scr), oz = ob.offsetWidth; ob.animate([{ transform: `translate(${PRE[0] - ob.offsetLeft - oz / 2}px,${PRE[1] - ob.offsetTop - oz / 2}px) scale(${PRE[2] / oz})` }, { transform: 'none' }], { duration: MOVE, easing: ease });
          const m = $('.v-msg', scr), k1 = scr.getBoundingClientRect().width / 393; if (m) { const y = (m.getBoundingClientRect().top - scr.getBoundingClientRect().top) / k1; m.animate([{ transform: `translateY(${370 - y}px)` }, { transform: 'none' }], { duration: MOVE, easing: ease }); }
          up($$('.v-side,.v-chips', scr), 220);
        } else up($$(k === 'call' ? '.v-talk,.v-chips' : '.v-orb,.v-mom,.v-h,.v-row,.v-draft>*,.v-lang,.v-stack>*,.v-q,.v-faces', scr));
      }
    };
  };
})();
