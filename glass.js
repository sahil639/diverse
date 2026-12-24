/* Option 2 · Liquid glass (24 Dec). Its screens, its dot animation, the live call and its chat. Styles are in glass.css.
   In the code this option is number 18; the page shows it as Option 2. Familiar chat, which it replaced there, is now Option 1 */
(() => {
  'use strict';

  /* ==================== TUNE HERE: animation constants (times in ms) ==================== */
  const RING = {
    CYCLE: 2800,        // one phone ring. The whole animation loops at this pace
    DASH: 460,          // a dot shoots ahead, then stops
    STAGGER: 34,        // each dot starts this much after the one before it
    JITTER: 78,         // plus up to this much at random, different in every cycle
    FALL_AT: 830,       // when the dots drop, counted from the start of this circle's turn
    FALL: 430,          // how long the drop takes
    FALL_JITTER: 60,    // small random difference between the dots as they drop
    MOM_STOP: 350,      // where the lead dot stops on Mom's ring, in degrees (270 is the top, 360 the right)
    MOM_REST: 484,      // where it settles after the drop: Mom's lower left, by the link
    EQ_STOP: 300,       // where it stops on Equal's ring, before all six drop into the logo
    DRIFT: 5,           // how far the dots creep while they wait. 0 is a full stop
    GAP: 12,            // space between two dots
    DASH_EASE: 'cubic-bezier(.06,.84,.1,1)',   // sharp ease-out
    FALL_EASE: 'cubic-bezier(.6,0,.22,1.1)'    // fast ease-in, soft settle
  };
  const RINGS_BEFORE_ANSWER = 2;                                  // after "Call Mom", she picks up after this many rings
  const SPRING = { stiffness: 250, damping: 27 };                 // the avatar, when it is let go
  const DRAG = { distance: 380, open: .32, flick: 650 };          // px for a full drag, how far opens the chat, and the speed (px/s) that opens it anyway
  const HOLD_MIN = 350;                                           // a shorter press on the voice button shows "Hold and speak"
  /* The light around the voice button is tuned in glass.css: --aura-in, --aura-pace and --aura-strength */

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];

  /* ---------- the ring animation: the layout of "Equal connects to Mom" (connect.js) with the timing above.
     The logo's six dots leave it, go once around Mom, once around Equal, and drop back into the logo ---------- */
  class Rings extends HTMLElement {
    connectedCallback() {
      const K = EQ_TRACK; this.dots = $$('.g-dot', this); this.k = this.offsetWidth / K.W || 1.293;
      this.ways = this.dots.map((_, i) => { const pts = K.way(K.ORDER[i]), cum = [0]; for (let n = 1; n < pts.length; n++) cum.push(cum[n - 1] + Math.hypot(pts[n].x - pts[n - 1].x, pts[n].y - pts[n - 1].y)); return { pts, cum, L: cum[cum.length - 1] }; });
      this.dots.forEach((el, i) => { const { x, y } = this.ways[i].pts[0]; el.style.transform = `translate(${x * this.k}px,${y * this.k}px)`; });
      if (this.closest('.mini') || reduce) return; this.on = true; this.cycle();
    }
    disconnectedCallback() { this.on = false; clearTimeout(this.id); }
    at(w, d) { // the point at distance d. Past the end it goes a little further, which gives the soft settle
      const { pts, cum, L } = w; let lo = 0, hi = cum.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= d) lo = m; else hi = m; }
      const f = (d - cum[lo]) / (cum[hi] - cum[lo] || 1), a = pts[lo], b = pts[hi], end = Math.min(1, Math.max(0, Math.min(d, L - d)) / 22);
      return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, ang: Math.atan2(b.y - a.y, b.x - a.x), out: end * end * (3 - 2 * end) };
    }
    cycle() {
      if (!this.on) return; if (!this.offsetParent) { this.id = setTimeout(() => this.cycle(), 300); return; }
      const T = RING.CYCLE, half = T / 2, K = EQ_TRACK, bz = s => K.bezier(...s.match(/[-\d.]+/g).slice(-4).map(Number)), dash = bz(RING.DASH_EASE), fall = bz(RING.FALL_EASE), STEP = 16; let master;
      this.dots.forEach((el, i) => {
        const w = this.ways[i], far = n => w.cum[n] - i * RING.GAP, wait = () => i ? RING.STAGGER * i + Math.random() * RING.JITTER : 0, late = () => RING.FALL_AT + Math.random() * RING.FALL_JITTER;
        const A = far(K.momAt(RING.MOM_STOP)), B = far(K.momAt(RING.MOM_REST)), C = far(K.eqAt(RING.EQ_STOP)), t1 = wait(), t2 = late(), t3 = half + wait(), t4 = half + late(), D = RING.DRIFT;
        // [from, to, start distance, end distance, easing]: dash, wait, drop around Mom, then the same around Equal
        const legs = [[t1, t1 + RING.DASH, 0, A, dash], [t1 + RING.DASH, t2, A, A + D], [t2, t2 + RING.FALL, A + D, B, fall], [t3, t3 + RING.DASH, B, C, dash], [t3 + RING.DASH, t4, C, C + D], [t4, t4 + RING.FALL, C + D, w.L, fall]];
        const where = t => { let d = 0; for (const [a, b, from, to, e] of legs) { if (t < a) break; const u = Math.min(1, (t - a) / (b - a)); d = from + (to - from) * (e ? e(u) : u); } return Math.min(d, w.L + 3); };
        const N = Math.round(T / STEP), move = [], tint = []; let last = 0, turn = 0, was = null;
        for (let n = 0; n <= N; n++) {
          const d = n === N ? w.L : where(n * STEP), p = this.at(w, d), v = Math.min(1, Math.abs(d - last) / STEP / 1.6); last = d;
          if (was !== null) { let q = p.ang - was; while (q > Math.PI) q -= 2 * Math.PI; while (q < -Math.PI) q += 2 * Math.PI; turn += q; } else turn = p.ang; was = p.ang; // no sudden spin between two frames
          const z = 1 - .3 * p.out, s = p.out * v * .55; move.push({ transform: `translate(${(p.x * this.k).toFixed(2)}px,${(p.y * this.k).toFixed(2)}px) rotate(${turn.toFixed(3)}rad) scale(${(z * (1 + s)).toFixed(3)},${(z / (1 + s)).toFixed(3)})` }); tint.push({ opacity: p.out.toFixed(2) });
        }
        const an = el.animate(move, { duration: T }); el.firstChild.animate(tint, { duration: T }); master = master || an;
      });
      master.onfinish = () => this.cycle();
    }
  }
  customElements.define('eq-rings', Rings);

  /* ---------- filled icons ---------- */
  const F = {
    phone: '<path d="M6.600 3.200 9 3.700c.5.100.9.500 1 1l.7 3c.1.500 0 .9-.4 1.200L8.700 10.200a12.500 12.500 0 0 0 5.100 5.100l1.300-1.600c.3-.4.700-.5 1.200-.4l3 .7c.5.1.9.500 1 1l.5 2.400c.1.700-.2 1.300-.9 1.600-.9.500-1.900.800-2.900.800C10 19.800 4.200 14 4.200 7c0-1 .3-2 .8-2.900.3-.7.900-1 1.600-.9z"/>',
    end: '<path d="M12 8.200c-3.900 0-7.300 1.100-9.300 3-.9.900-.9 2.200-.3 3.300l.7 1.200c.4.700 1.200 1 1.900.700l2.600-1c.6-.2 1-.8 1-1.400v-1.600c1.100-.3 2.200-.5 3.400-.5s2.300.2 3.400.5V14c0 .6.400 1.200 1 1.400l2.600 1c.7.300 1.500 0 1.900-.7l.7-1.200c.6-1.100.6-2.400-.3-3.300-2-1.900-5.400-3-9.300-3z"/>',
    mic: '<rect x="8.500" y="2.500" width="7" height="12" rx="3.500"/><path class="l" d="M5.200 11.500a6.800 6.800 0 0 0 13.600 0M12 18.300v3"/>',
    mute: '<rect x="8.500" y="2.500" width="7" height="12" rx="3.500"/><path class="l" d="M5.200 11.500a6.800 6.800 0 0 0 13.600 0M12 18.300v3"/><path class="cut" d="M4 3.500l16 17"/><path class="l" d="M4 3.500l16 17"/>',
    key: '<path fill-rule="evenodd" d="M5 5.500h14A2.500 2.500 0 0 1 21.500 8v8a2.500 2.500 0 0 1-2.500 2.500H5A2.500 2.500 0 0 1 2.500 16V8A2.500 2.500 0 0 1 5 5.500zM6 8.500v1.800h1.800V8.500zm3.400 0v1.800h1.800V8.500zm3.400 0v1.800h1.800V8.500zm3.400 0v1.800H18V8.500zM7.500 13.700v1.800h9v-1.800z"/>',
    spk: '<path d="M3.500 9.800v4.400c0 .6.400 1 1 1h2.600l4 3.500c.6.500 1.400.1 1.400-.700V6c0-.8-.8-1.200-1.400-.7l-4 3.500H4.500c-.6 0-1 .4-1 1z"/><path class="l" d="M15.800 9.200a4 4 0 0 1 0 5.600M18.400 6.800a7.500 7.500 0 0 1 0 10.400"/>',
    chat: '<path d="M12 3.500c-5 0-9 3.500-9 7.900 0 2.400 1.200 4.500 3.100 5.900L5.300 20c-.1.500.3.800.7.600l3.700-1.500c.7.100 1.500.2 2.300.2 5 0 9-3.500 9-7.900s-4-7.900-9-7.900z"/>',
    edit: '<path d="M14.700 5.100l4.200 4.200L8.600 19.600l-4.300.900c-.5.100-.9-.3-.8-.8l.9-4.300zM16 3.800l.9-.9c.7-.7 1.800-.7 2.500 0l1.700 1.700c.7.7.7 1.800 0 2.500l-.9.900z"/>',
    globe: '<circle cx="12" cy="12" r="9.300"/><path class="cut thin" d="M2.700 12h18.600M12 2.700c4.800 5.200 4.800 13.400 0 18.600M12 2.700c-4.800 5.200-4.800 13.400 0 18.600"/>',
    cal: '<path fill-rule="evenodd" d="M8 2.500c.6 0 1 .4 1 1v1h6v-1a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7.500a3 3 0 0 1 3-3h1v-1c0-.6.400-1 1-1zM5 10v8c0 .6.400 1 1 1h12c.6 0 1-.4 1-1v-8z"/><rect x="7.200" y="12" width="4" height="4" rx="1"/>',
    pill: '<path d="M12.900 4.100a5 5 0 0 1 7 7l-3.500 3.500-7-7zM8.300 8.700l7 7-3.400 3.400a5 5 0 0 1-7-7z"/>',
    check: '<path fill-rule="evenodd" d="M12 2.700a9.300 9.300 0 1 0 0 18.600 9.300 9.300 0 0 0 0-18.600zm4.900 6.800-5.600 6.100c-.4.400-1 .4-1.400 0L7 12.700l1.400-1.400 2.200 2.200 4.900-5.300z"/>',
    crown: '<path d="M3.200 7.600 7.500 11 11 5.300c.5-.8 1.500-.8 2 0L16.500 11l4.300-3.400c.6-.5 1.400 0 1.200.8l-2 9.100c-.1.600-.6 1-1.200 1H5.200c-.6 0-1.100-.4-1.200-1L2 8.400c-.2-.8.600-1.300 1.200-.8z"/>',
    search: '<circle class="l" cx="10.800" cy="10.800" r="6.300"/><path class="l" d="M15.600 15.600l4.400 4.400"/>', back: '<path class="l" d="M14.800 5l-7 7 7 7"/>', x: '<path class="l" d="M6 6l12 12M18 6L6 18"/>', down: '<path class="l" d="M6 9l6 6 6-6"/>', send: '<path class="l" d="M12 19.500V5M5.500 11.300 12 4.800l6.500 6.500"/>',
    play: '<path d="M8 5.200v13.600c0 .8.900 1.300 1.600.9l10.700-6.800c.6-.4.600-1.300 0-1.700L9.600 4.300C8.900 3.900 8 4.400 8 5.200z"/>'
  };
  const fi = (n, z = 22) => `<svg class="gi" viewBox="0 0 24 24" width="${z}" height="${z}" aria-hidden="true">${F[n]}</svg>`;

  /* ==================== SCREEN 3: the row of three controls, in four variants ==================== */
  // the light that moves while the voice button is held: one part inside the glass, one part around it
  const auraIn = '<span class="g-lin" aria-hidden="true"><i></i><i></i><i></i></span>', auraOut = '<span class="g-lout" aria-hidden="true"><i></i><i></i><i></i></span>';
  const voice = label => `<button class="g-voice" type="button" data-hold>${auraIn}${fi('mic', 26)}<span data-holdtx class="${label ? '' : 'sr'}">Hold to talk</span></button>`;
  const side = (attr, icon, label, show, z) => `<button class="g-side press" type="button" ${attr}${show ? '' : ` aria-label="${label}"`}>${fi(icon, z || 22)}${show ? `<span>${label}</span>` : ''}</button>`;
  const VARIANTS = {
    // A · Capsule: all three in one glass capsule. Icons at the sides, a wide voice button with its label
    a: ['Capsule', () => `${auraOut}<div class="g-cap">${side('data-join', 'phone', 'Join call')}${voice(true)}${side('data-keys', 'key', 'Keyboard')}</div>`],
    // B · Circles: three separate round buttons, with the labels under them. Voice is the largest
    b: ['Circles', () => `${auraOut}<div class="g-col">${side('data-join', 'phone', 'Join call')}<small aria-hidden="true">Join call</small></div><div class="g-col big">${voice(false)}<small aria-hidden="true">Hold to talk</small></div><div class="g-col">${side('data-keys', 'key', 'Keyboard')}<small aria-hidden="true">Keyboard</small></div>`],
    // C · Labels: separate pills with words at the sides, and a large round voice button with only its icon
    c: ['Labels', () => `${auraOut}${side('data-join', 'phone', 'Join', true, 20)}${voice(false)}${side('data-keys', 'key', 'Type', true, 20)}`],
    // D · Raised: a slim capsule with icons only, and the voice button standing out of it
    d: ['Raised', () => `${auraOut}<div class="g-cap">${side('data-join', 'phone', 'Join call')}<b></b>${side('data-keys', 'key', 'Keyboard')}</div>${voice(false)}`]
  };
  const pref = { v: 'a', aura: false };
  const ctl = v => `<div class="g-ctl v-${v}" role="group" aria-label="Call controls">${VARIANTS[v][1]()}</div>`;

  window.EQ_GLASS = ({ at, pic, mark, GREET, HELLO, EXTRAS, LINES, H, words }) => {
    const GREET_HI = '“नमस्ते आंटी! मैं Equal हूँ, आशीष का असिस्टेंट। वो अभी काम में व्यस्त हैं, और उन्होंने मुझसे कहा कि आपको कॉल करके बताऊँ कि वो आपको याद कर रहे हैं।”';
    /* ---------- shared parts ---------- */
    const wave = (n, k = 1) => `<span class="wave" aria-hidden="true">${H.slice(0, n).map(h => `<i style="height:${Math.round(h * k)}px"></i>`).join('')}</span>`;
    // a voice note: play button, waveform, duration
    const note = (time, n = 33) => `<div class="pl g-note" data-secs="${time}" data-rest="${time}" data-pre="0"><button class="pb press" type="button" data-play aria-label="Play, ${time}">${fi('play', 18)}</button><span class="g-tr">${wave(n)}<span class="pt">${time}</span></span></div>`;
    const long = t => `0:${String(Math.max(2, Math.round(t.length / 14))).padStart(2, '0')}`;
    const icon = (n, label, attr, x = '') => `<button class="g-ib press" type="button" ${attr} aria-label="${label}" style="${x}">${fi(n)}</button>`;
    const PIC = { visit: 'cal', bp: 'pill' };
    // suggestion pills: on the live call and in the chat. Not on Ringing, to keep that screen calm
    const pills = (x = '') => `<div class="g-pills" role="group" aria-label="Suggestions" style="${x}">${EXTRAS.map(e => `<button class="g-pill press" type="button" data-extra="${e[0]}" data-say="${e[2]}">${fi(PIC[e[0]] || 'chat', 18).replace('<svg', '<svg data-off')}${fi('check', 18).replace('<svg', '<svg data-on')}<span>${e[3]}</span></button>`).join('')}</div>`;
    // the chat: Equal's messages are one bubble with the voice note on top and its words under it
    const bubble = (who, html, time = '', len = '') => who === 'eq' ? `<div class="g-msg eq"><b>Equal AI</b>${note(len || '0:07', 30)}<p>${html}</p>${time ? `<small>${time}</small>` : ''}</div>` : `<div class="g-msg ${who}"><b>${who === 'mom' ? 'Mom' : 'You to Equal'}</b><p>${html}</p>${time ? `<small>${time}</small>` : ''}</div>`;
    const field = x => `<div class="g-in" style="${x}"><input class="g-field" type="text" inputmode="none" autocomplete="off" placeholder="Tell Equal what to say" aria-label="Tell Equal what to say"><button class="g-ib press" type="button" data-send aria-label="Send">${fi('send')}</button></div>`;
    const keyboard = () => `<div class="g-kb" aria-hidden="true">${['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((r, i) => `<div>${i === 2 ? '<span class="w" data-key="hide">Hide</span>' : ''}${[...r].map(c => `<span data-key="${c}">${c}</span>`).join('')}${i === 2 ? `<span class="w" data-key="del">${fi('back', 18)}</span>` : ''}</div>`).join('')}<div><span class="w" data-key="none">123</span><span class="sp" data-key=" ">space</span><span class="w" data-key="send">Send</span></div></div>`;

    /* ==================== SCREEN 1 · Home ==================== */
    const person = c => `<button class="g-row press" type="button" data-to="pre" aria-label="${c.btn}"><span class="g-ph">${EQ_CARDS.face(c, 48)}</span><span class="g-t"><b>${c.one ? 'Mom' : c.of.replace('your', 'Your')}</b><span>Introduce Equal assistant ${c.to}</span></span><span class="g-ib">${fi('phone', 20)}</span></button>`;
    const home = () => `<div class="g-head"><span class="g-logo">${mark(24)}equal ai</span><span class="g-chip">${fi('crown', 16)}7 Days Left</span></div>
      <span class="g-search">${fi('search', 20)}Search for names</span>
      <h2 class="g-h" style="top:180px">Never miss a call from</h2><div class="g-list" style="top:210px">${EQ_CARDS.who.map(person).join('')}</div>
      <h2 class="g-h" style="top:458px">Chats</h2><div class="g-list" style="top:488px"><div class="g-row"><span class="g-eq" style="--z:48px">${mark(20)}</span><span class="g-t"><b>Equal AI<i>12:55 PM</i></b><span>Hear how I handle your top 3 picks.<em>3</em></span></span></div></div>
      <div class="g-tab g-gl"><span class="on">${fi('chat', 22)}Chats</span><span>${pic(22)}You</span></div><button class="g-ib g-fab press" type="button" data-equal aria-label="Equal">${mark(26)}</button>`;

    /* ==================== SCREEN 2 · Ringing ==================== */
    const pre = () => `<div class="g-nav">${icon('back', 'Back', 'data-to="home"')}<p><b data-callst>Mom</b><span>+91 98201 44562</span></p></div>
      <div class="g-pre"><p class="g-card one">Equal will call Mom and introduce itself.</p><div class="g-hero"><span class="g-glow"></span><eq-rings role="img" aria-label="Equal is calling Mom"><eq-connect still flat aria-hidden="true"></eq-connect>${'<i class="g-dot"><i></i></i>'.repeat(6)}</eq-rings></div>
        <div class="g-card greet"><div class="g-ch"><b data-greett>What Equal will say</b>${icon('edit', 'Change the words', 'data-edit aria-pressed="false"')}${icon('mic', 'Use my voice', 'data-ownvoice aria-pressed="false"')}</div><p data-greet>${GREET}</p>${note('0:10')}</div>
        <button class="g-btn lng press" type="button" data-lang aria-haspopup="dialog">${fi('globe', 20)}<b>Language</b><span data-langt>English, Hindi</span>${fi('down', 18)}</button>
        <button class="g-btn go press" type="button" data-ring>${fi('phone', 20)}<span>Call Mom</span></button></div>`;

    /* ==================== SCREEN 3 · Live call: voice view, and the chat behind it ==================== */
    const call = () => `<div class="g-chat" data-talk role="log" aria-label="Chat" tabindex="0"></div>
      <div class="g-bar"><span class="g-swap">${icon('spk', 'Speaker', 'data-gspk aria-pressed="true"')}${icon('mute', 'Mute', 'data-mute aria-pressed="false"')}</span><p class="g-gl" data-status>${fi('phone', 16)}Mom · <span data-time>00:19</span></p><button class="g-ib end press" type="button" data-to="yay" aria-label="End call">${fi('end', 24)}</button></div>
      <eq-orbit class="g-dust" light green mode="call" who="mom" x="196.5" y="210" r="56" rings="17" top="4" bottom="414" aria-hidden="true"></eq-orbit>
      <div class="g-say mom" aria-live="polite"><b>Mom</b><p></p></div>
      <div class="g-say eq"><b>Equal AI</b><p></p><span class="g-lis" aria-hidden="true">Listening…</span></div>
      <button class="g-av" type="button" data-av aria-label="Mom. Drag down to open the chat">${pic(112)}<span class="g-eq" style="--z:44px">${mark(19)}</span></button>
      ${pills()}<div class="g-ctls">${ctl(pref.v)}</div>${field('')}${keyboard()}`;

    /* ---------- Celebration and Mom's chat: the same content, in this option's materials ---------- */
    const yay = () => `<div class="g-nav">${icon('back', 'Back', 'data-to="call"')}<span class="g-prog"><i></i><i></i><i></i><i class="o"></i><i class="o"></i></span>${icon('x', 'Close', 'data-to="home"')}</div>
      <h2 class="g-title" style="top:128px">You introduced me to Mom. Next time she calls, she’ll know it’s me.</h2>
      <div class="g-stack" style="top:252px"><p class="g-card">Mom said she’s proud of you and wants you to eat properly.</p><div class="g-card greet"><b>The full call</b>${note('1:10')}</div></div>
      <p class="g-q" style="top:560px">How did the call with Mom go?</p><div class="faces g-faces">${['😞', '🙁', '😐', '🙂', '😍'].map((e, i) => `<button class="g-face press" type="button" data-rate="${i + 1}" aria-label="${i + 1} out of 5">${e}</button>`).join('')}</div>
      <button class="g-btn go press" type="button" data-to="chat" style="position:absolute;left:20px;width:353px;top:752px">Next</button>`;
    const chat = () => `<div class="g-chat still" data-talk role="log" aria-label="Chat with Mom" tabindex="0">${bubble('eq', HELLO, '7:43 PM')}${bubble('mom', 'Aww, my son! Tell him I’m proud of him. And to eat properly.', '7:44 PM')}<p class="g-day">Call ended 7:44 PM · 1:10</p><div class="g-msg eq"><b>Mom’s message for you</b>${note('0:06', 30)}<p>“Tell him I’m proud of him. And to eat properly.”</p></div></div>
      <div class="g-bar">${icon('back', 'Back to Home', 'data-to="home"')}<p class="g-gl two"><b>Mom</b><span>+91 98201 44562</span></p>${icon('phone', 'Call Mom', 'data-to="pre"')}</div>${pills('top:704px')}<div class="g-in own"><span class="g-field">Type a message…</span><button class="g-ib press" type="button" aria-label="Record">${fi('mic')}</button></div>`;

    /* ==================== the live call: voice view to chat, by drag or by tap ====================
       p = 0 is the voice view, p = 1 the chat. q = 1 when the keyboard is up. Everything that moves is drawn from p and q, with transforms and opacity only */
    const views = new WeakMap(), c01 = v => Math.max(0, Math.min(1, v)), mix = (a, b, t) => a + (b - a) * t;
    const AV = { x: 196.5, y: 352, z: 112 }, DOCK = { x: 42, y: 790, z: 46 }, KB = 236;
    class View {
      constructor(scr) { this.s = scr; this.p = 0; this.q = 0; this.vp = 0; this.vq = 0; this.tp = 0; this.tq = 0; this.dx = 0; this.e = Object.fromEntries(Object.entries({ av: '.g-av', dust: '.g-dust', chat: '.g-chat', mom: '.g-say.mom', eq: '.g-say.eq', pills: '.g-pills', ctl: '.g-ctls', field: '.g-in', kb: '.g-kb', spk: '[data-gspk]', mute: '[data-mute]' }).map(([k, q]) => [k, $(q, scr)])); this.draw(); this.settle(); }
      put(k, x, y, o, z) { const s = this.e[k].style; s.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)${z ? ` scale(${z.toFixed(4)})` : ''}`; if (o != null) s.opacity = c01(o).toFixed(3); }
      draw() {
        const p = this.p, q = this.q, up = -KB * q, z = mix(AV.z, DOCK.z, c01(p)) / AV.z, over = p < 0 ? p * 60 : 0;
        this.put('av', mix(AV.x, DOCK.x, c01(p) ** 1.6) + this.dx - AV.z / 2, mix(AV.y, DOCK.y + up, c01(p)) + over - AV.z / 2, null, z);
        const fade = c01(1 - p * 2.2); this.e.dust.style.display = fade ? '' : 'none'; this.put('dust', this.dx * 1, mix(AV.y, DOCK.y + up, c01(p)) + over - 210, fade); // the particles go down with the photo and fade; hidden, they cost nothing
        this.put('chat', 0, -(1 - c01(p)) * 90, (p - .22) / .6); this.put('mom', 0, -46 * c01(p), 1 - p * 2.4); this.put('eq', 0, 60 * c01(p), 1 - p * 2.8);
        this.put('pills', 0, mix(0, 116 + up, c01(p))); this.put('ctl', 0, 90 * c01(p), 1 - p * 2); this.put('field', 0, (1 - c01(p)) * 90 + up, (p - .45) / .5); this.put('kb', 0, (1 - q) * 300);
        this.put('spk', 0, 0, 1 - p * 2, mix(1, .8, c01(p))); this.put('mute', 0, 0, p * 2 - 1, mix(.8, 1, c01(p)));
      }
      settle() { const t = this.tp === 1; this.s.dataset.mode = t ? 'text' : 'voice'; ['chat', 'field', 'mute'].forEach(k => { this.e[k].inert = !t; }); ['ctl', 'spk'].forEach(k => { this.e[k].inert = t; }); this.s.classList.toggle('keys-up', this.tq === 1); this.e.av.setAttribute('aria-label', t ? 'Mom. Back to the voice view' : 'Mom. Drag down to open the chat'); if (t) requestAnimationFrame(() => EQ_FOLLOW(this.e.chat)); document.dispatchEvent(new Event('eq-glass')); }
      to(text, keys = false, v = 0) { this.tp = +text; this.tq = +(text && keys); this.vp = v; this.settle(); if (reduce) { this.p = this.tp; this.q = this.tq; this.dx = 0; this.draw(); return; } this.run(); }
      run() {
        cancelAnimationFrame(this.id); let last = performance.now();
        const f = now => { let dt = Math.min(.05, (now - last) / 1000); last = now; if (!this.s.isConnected) return;
          for (; dt > 0; dt -= 1 / 240) { const h = Math.min(dt, 1 / 240), pull = (x, t, u) => ((t - x) * SPRING.stiffness - u * SPRING.damping) * h; if (!this.grab) { this.vp += pull(this.p, this.tp, this.vp); this.p += this.vp * h; this.dx *= Math.exp(-14 * h); } this.vq += pull(this.q, this.tq, this.vq); this.q += this.vq * h; }
          const done = !this.grab && Math.abs(this.p - this.tp) + Math.abs(this.q - this.tq) < .002 && Math.abs(this.vp) + Math.abs(this.vq) < .02 && Math.abs(this.dx) < .3; if (done) { this.p = this.tp; this.q = this.tq; this.dx = this.vp = this.vq = 0; } this.draw(); if (!done) this.id = requestAnimationFrame(f); };
        this.id = requestAnimationFrame(f);
      }
    }
    const view = scr => { if (!views.has(scr)) views.set(scr, new View(scr)); return views.get(scr); }, live = el => { const s = el && el.closest('.s18 .slot .k-call'); return s && view(s); };

    // drag the avatar: it follows the finger, and the spring takes over with the finger's speed when it is let go
    let g = null, dragged = 0;
    document.addEventListener('pointerdown', e => { const a = e.target.closest('[data-av]'), v = a && live(a); if (!v || e.button) return; cancelAnimationFrame(v.id); v.q = v.tq; g = { v, x: e.clientX, y: e.clientY, from: v.p, k: a.closest('.phone').getBoundingClientRect().width / 393, t: e.timeStamp, last: v.p, sp: 0, far: 0 }; v.grab = true; a.setPointerCapture(e.pointerId); });
    document.addEventListener('pointermove', e => { if (!g) return; const { v } = g, dx = (e.clientX - g.x) / g.k, dy = (e.clientY - g.y) / g.k; g.far = Math.max(g.far, Math.hypot(dx, dy)); let p = g.from + dy / DRAG.distance; if (p < 0) p *= .35; if (p > 1) p = 1 + (p - 1) * .2; const dt = Math.max(4, e.timeStamp - g.t) / 1000; g.sp = g.sp * .6 + (p - g.last) / dt * .4; g.last = p; g.t = e.timeStamp; v.p = p; v.dx = dx * .35 * (1 - c01(p)); v.draw(); });
    const drop = e => { if (!g) return; const { v, sp, far, from } = g, still = e.timeStamp - g.t > 90; g = null; v.grab = false; if (far < 6) { v.p = from; return; } dragged = performance.now(); const s = still ? 0 : sp, fast = Math.abs(s) * DRAG.distance > DRAG.flick, open = fast ? s > 0 : from < .5 ? v.p > DRAG.open : v.p > 1 - DRAG.open; v.to(open, open && v.tq === 1, s); };
    document.addEventListener('pointerup', drop); document.addEventListener('pointercancel', drop);

    // the person tells Equal something in the chat, and Equal passes it on
    const tell = (v, t) => { t = t.trim(); if (!t) return; const add = h => { v.e.chat.insertAdjacentHTML('beforeend', h); EQ_FOLLOW(v.e.chat); }, safe = t.replace(/[<&]/g, c => ({ '<': '&lt;', '&': '&amp;' })[c]); v.e.chat.reading = false; add(bubble('you', safe)); setTimeout(() => { if (v.s.isConnected) { const m = `Aunty, Ashish says: “${safe}”`; add(bubble('eq', m, '', long(m))); } }, 900); };
    const send = v => { const f = $('.g-field', v.s); tell(v, f.value); f.value = ''; };

    let ringing = 0;
    const stopRing = scr => { clearTimeout(ringing); if (!scr) return; scr.classList.remove('ringing'); $('[data-callst]', scr).textContent = 'Mom'; $('[data-ring] span', scr).textContent = 'Call Mom'; };
    document.addEventListener('click', e => {
      const b = e.target.closest('.s18 .slot button, .s18 .slot [data-key], .s18 .slot input'); if (!b) return; const d = b.dataset, scr = b.closest('.scr'), v = live(b);
      if ('ring' in d) { // SCREEN 2: rings, then Mom picks up. A second tap cancels
        if (scr.classList.contains('ringing')) { stopRing(scr); return; }
        scr.classList.add('ringing'); $('[data-callst]', scr).textContent = 'Ringing Mom…'; $('[data-ring] span', scr).textContent = 'Cancel call';
        ringing = setTimeout(() => { if (!scr.isConnected || !scr.offsetParent) { stopRing(scr); return; } stopRing(scr); const t = document.createElement('button'); t.dataset.to = 'call'; t.hidden = true; scr.append(t); t.click(); t.remove(); }, RING.CYCLE * RINGS_BEFORE_ANSWER);
      }
      else if (d.to && scr.classList.contains('ringing')) stopRing(scr);
      else if ('edit' in d) { const p = $('[data-greet]', scr), on = !p.isContentEditable; b.setAttribute('aria-pressed', on); if (on) { p.contentEditable = 'plaintext-only'; p.focus(); } else p.removeAttribute('contenteditable'); }
      else if ('ownvoice' in d) { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); $('[data-greett]', scr).textContent = on ? 'Recording your voice…' : 'What Equal will say'; }
      else if ('gspk' in d || 'mute' in d) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
      else if (!v) return;
      else if ('av' in d) { if (performance.now() - dragged > 250) v.to(v.tp !== 1); }
      else if ('keys' in d) { v.to(true, true); $('.g-field', scr).focus({ preventScroll: true }); }
      else if ('send' in d) send(v);
      else if (b.matches('input')) v.to(true, true);
      else if (d.extra && v.tp === 1) { e.stopPropagation(); tell(v, d.say); }
      else if (d.key) { const f = $('.g-field', scr); if (d.key === 'hide') v.to(true, false); else if (d.key === 'send') send(v); else if (d.key === 'del') f.value = f.value.slice(0, -1); else if (d.key !== 'none') f.value += d.key; }
    }, true);
    document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches && e.target.matches('.s18 .slot input')) { const v = live(e.target); if (v) send(v); } });
    // a quick tap on the voice button is not a message: say what to do instead
    let down = 0; document.addEventListener('pointerdown', e => { if (e.target.closest('.s18 [data-hold]')) down = e.timeStamp; });
    document.addEventListener('pointerup', e => { const t = down; down = 0; if (!t) return; const tx = $('.s18 .slot .k-call [data-holdtx]', document), scr = tx.closest('.scr'); if (e.timeStamp - t < HOLD_MIN) setTimeout(() => { tx.textContent = 'Hold and speak'; }, 0); setTimeout(() => { scr.dataset.held = tx.textContent; setTimeout(() => { delete scr.dataset.held; }, 1700); }, 10); });
    document.addEventListener('contextmenu', e => { if (e.target.closest('.s18 [data-hold]')) e.preventDefault(); });
    // choosing Hindi shows the greeting in Hindi
    document.addEventListener('click', e => { const b = e.target.closest('.s18 [data-setlang]'), el = b && $('[data-greet]', b.closest('.scr')); if (!el) return; const hi = b.dataset.setlang === 'Hindi'; el.textContent = hi ? GREET_HI : GREET; el.lang = hi ? 'hi' : 'en'; }, true);

    // the conversation: the last thing each of them said is around the avatar, and all of it is in the chat
    const spoken = t => t.split(' ').map((w, n) => `<span class="g-w" style="--n:${n}">${w}</span>`).join(' ');
    function say(slot, i, on, later) {
      const scr = $('.scr', slot), chatEl = $('.g-chat', slot), [w, t] = LINES[i], put = (who, h) => { const b = $(`.g-say.${who}`, slot); $('p', b).innerHTML = h; b.classList.toggle('has', !!h); return $('p', b); };
      const add = (n, h) => { chatEl.insertAdjacentHTML('beforeend', bubble(LINES[n][0], h, '', long(LINES[n][1]))); return $('p', chatEl.lastElementChild); };
      if (!on || i === 0) { chatEl.innerHTML = ''; chatEl.reading = false; put('mom', ''); put('eq', ''); for (let n = 0; n < i; n++) { add(n, LINES[n][1]); put(LINES[n][0], LINES[n][1]); } }
      const slow = on && w === 'mom', outs = [put(w, slow ? '&nbsp;' : on ? spoken(t) : t), add(i, slow ? '' : t)]; scr.dataset.who = w; $('.g-dust', slot).setAttribute('who', w); if (slow) outs[0].innerHTML = ''; EQ_FOLLOW(chatEl);
      if (!slow) return t.length * 52;
      let ms = 250; t.split(' ').forEach(x => { later(() => outs.forEach(o => o.insertAdjacentHTML('beforeend', `<span class="g-w">${x}</span> `)), ms); ms += 130 + x.length * 45; }); return ms;
    }

    /* ---------- what the page's review panel uses: the variant, the light, and the view ---------- */
    const cur = () => document.querySelector('.s18 .slot .k-call');
    Object.assign(EQ_GLASS, {
      pref, VARIANTS, ctl,
      variant(v) { pref.v = v; const s = cur(); if (s) $('.g-ctls', s).innerHTML = ctl(v); },
      aura(on) { pref.aura = on; const s = cur(); if (s) s.classList.toggle('aura', on); },
      text(on) { const s = cur(); if (s) view(s).to(on); }, isText: () => { const s = cur(); return !!s && s.dataset.mode === 'text'; }
    });

    return {
      name: 'Liquid glass', say, art: '', bg: k => `<div class="g-air a-${k}"></div>`, own: { home, pre, call, yay, chat },
      stay: true, // the call goes on until someone ends or joins it, so there is time to try everything
      enter(k, prev, s) {
        const scr = $('.scr', s); if (k === 'pre') stopRing(scr); if (k === 'call') { const v = view(scr); v.to(false); scr.classList.toggle('aura', pref.aura); }
        if (prev && !reduce) $$('.g-list,.g-card,.g-hero,.g-title,.g-q,.g-faces', s).forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 40, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
      }
    };
  };
})();
