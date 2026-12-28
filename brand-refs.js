/* Brand options 8–10, each built from one reference: bubbles (Wabi), big flat cards edge to edge (Doco),
   deep green with soft light. Option 11 is white and grey with soft gradients.
   Option 12 is a warm glow turned dark green, with a dial of green dots (<eq-dial>) and numbers in Doto.
   Option 13 is a soft grainy meadow with a serif, option 14 dark glass over blurred leaves; both backgrounds were made in Gemini. The contents are always the app's own; only layout, style and motion change.
   <eq-bubbles> moves here: things in circles you can push. */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, live = new Set(), TAU = Math.PI * 2;
  const c01 = v => Math.max(0, Math.min(1, v)), soft = v => { v = c01(v); return v * v * (3 - 2 * v); }, rnd = i => { const s = Math.sin(i * 91.7 + 4.3) * 43758.5453; return s - Math.floor(s); };
  const level = t => c01(.5 + .3 * Math.sin(t * 9.700) + .22 * Math.sin(t * 15.300 + 1.300) + .16 * Math.sin(t * 4.300));
  const SETS = {}; window.EQ_SETS = SETS;

  /* mode  voice   small bubbles leave the contact as they speak, and come in when Equal speaks
           float   they rest in place, and can be pushed around */
  class Bubbles extends HTMLElement {
    connectedCallback() {
      this.mode = this.getAttribute('mode'); this.mini = !!this.closest('.mini'); this.calm = this.mini || reduce; this.t = 0; this.rate = 0; this.set = SETS[this.getAttribute('set')] || []; this.innerHTML = ''; this.b = this.set.map((s, i) => this.add(s, i)); this.grab = null; this.done = false; live.add(this);
    }
    disconnectedCallback() { live.delete(this); }
    add([html, r, x = 0, y = 0], i) { const el = document.createElement('span'); el.className = this.hasAttribute('flat') ? 'fd' : 'gb'; el.style.cssText = `font-size:${r * 2}px`; el.innerHTML = html; this.append(el); return { el, r, x, y, hx: x, hy: y, vx: 0, vy: 0, a: 0, i, pop: 9 }; }
    put(b, s = 1, o = 1) { b.el.style.transform = `translate(${(b.x - b.r).toFixed(2)}px,${(b.y - b.r).toFixed(2)}px) rotate(${b.a.toFixed(2)}deg) scale(${s.toFixed(3)})`; b.el.style.opacity = o.toFixed(2); }
    frame(dt) {
      if (!this.clientWidth) { this.t = 0; return; } if (this.calm) { const key = `${this.getAttribute('who')}${this.rate}`; if (this.done === key) return; this.done = key; this.t = 6; } else this.t += dt; this[this.mode](dt, this.t);
    }
    voice(dt, t) {
      const mom = this.getAttribute('who') === 'mom', held = !this.mini && this.closest('.scr').querySelector('.held'), l = this.calm ? .6 : level(t), ph = this.parentNode.querySelector('.voice-ph'); this.out = (this.out ?? (mom ? 1 : 0)) + ((mom && !held ? 1 : 0) - (this.out ?? 0)) * Math.min(1, dt * 3);
      this.ph = (this.ph || 0) + dt * (mom && !held ? .24 : -.24); if (ph) ph.style.transform = `scale(${(1 + .05 * l * this.out).toFixed(3)})`; this.classList.toggle('by-mom', mom && !held);
      for (const b of this.b) { const u = ((this.ph + (this.calm ? .3 : 0) + b.i / this.b.length) % 1 + 1) % 1, a = (b.i * 137.500 + 20) * Math.PI / 180, R = 40 + 104 * u; b.x = 196.500 + Math.cos(a) * R * 1.250; b.y = 160 + Math.sin(a) * R * .62 + Math.sin(t * 1.300 + b.i) * 3; this.put(b, (.55 + .6 * l) * (1.100 - .5 * u), soft(u / .16) * soft((1 - u) / .35)); }
    }
    float(dt, t) { this.move(dt, 0, b => { b.vx += ((b.hx + Math.sin(t * .6 + b.i * 2) * 5 - b.x) * 22 - b.vx * 2.600) * dt; b.vy += ((b.hy + Math.cos(t * .5 + b.i * 1.700) * 6 - b.y) * 22 - b.vy * 2.600) * dt; }); }
    move(dt, g, pull) {
      const w = this.clientWidth, h = this.clientHeight, steps = Math.min(4, Math.max(1, Math.ceil(dt / .009))), d = Math.min(.06, dt) / steps;
      for (let s = 0; s < steps; s++) {
        for (const b of this.b) { if (this.grab && this.grab.b === b) { b.vx = (this.grab.x - b.x) * 18; b.vy = (this.grab.y - b.y) * 18; } else if (pull) { const k = dt; dt = d; pull(b); dt = k; } b.vy += g * d; b.x += b.vx * d; b.y += b.vy * d;
          if (g) { if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * .4; } if (b.x > w - b.r) { b.x = w - b.r; b.vx = -Math.abs(b.vx) * .4; } if (b.y > h - b.r) { b.y = h - b.r; b.vy = Math.abs(b.vy) < 60 ? 0 : -Math.abs(b.vy) * .32; b.vx *= .985; } b.a += b.vx * d / b.r * 57; if (Math.abs(b.a) > 720) b.a %= 360; } }
        for (let i = 0; i < this.b.length; i++) for (let j = i + 1; j < this.b.length; j++) { const p = this.b[i], q = this.b[j], dx = q.x - p.x, dy = q.y - p.y, m = Math.hypot(dx, dy) || 1, gap = p.r + q.r - m; if (gap <= 0) continue; const nx = dx / m, ny = dy / m, P = q.r * q.r / (p.r * p.r + q.r * q.r), v = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny; p.x -= nx * gap * P; p.y -= ny * gap * P; q.x += nx * gap * (1 - P); q.y += ny * gap * (1 - P); if (v < 0) { const J = v * (v < -60 ? 1.250 : 1); p.vx += J * nx * P; p.vy += J * ny * P; q.vx -= J * nx * (1 - P); q.vy -= J * ny * (1 - P); } }
        if (g) for (const b of this.b) { b.vx *= .998; if (b.y > h - b.r) b.y = h - b.r; b.x = Math.max(b.r, Math.min(w - b.r, b.x)); }
      }
      for (const b of this.b) this.put(b);
    }
  }
  customElements.define('eq-bubbles', Bubbles);
  const find = el => { for (const o of live) for (const b of o.b || []) if (b.el === el) return [o, b]; };
  let grab = null; const point = (o, e) => { const r = o.getBoundingClientRect(), k = r.width / o.clientWidth || 1; return [(e.clientX - r.left) / k, (e.clientY - r.top) / k]; };
  document.addEventListener('pointerdown', e => { const el = e.target.closest('eq-bubbles>span'), f = el && find(el); if (!f || f[0].calm) return; const [o, b] = f; if (o.mode === 'voice') return; const [x, y] = point(o, e); grab = o; o.grab = { b, x, y }; });
  document.addEventListener('pointermove', e => { if (grab) [grab.grab.x, grab.grab.y] = point(grab, e); }); ['pointerup', 'pointercancel'].forEach(n => document.addEventListener(n, () => { if (grab) { grab.grab = null; grab = null; } }));

  let last = performance.now(); requestAnimationFrame(function tick(now) { const dt = Math.max(0, Math.min(.1, (now - last) / 1000)); last = now; live.forEach(o => o.frame(dt)); requestAnimationFrame(tick); });

  // the slide button: tap it, or slide the circle across
  let sl = null, block = false;
  document.addEventListener('pointerdown', e => { block = false; const b = e.target.closest('.slot .slide'); if (b) sl = { b, x: e.clientX, k: b.getBoundingClientRect().width / b.offsetWidth, max: b.offsetWidth - 56, d: 0 }; });
  const knob = v => { sl.b.style.setProperty('--dx', `${v}px`); sl.b.style.setProperty('--p', v / sl.max); };
  document.addEventListener('pointermove', e => { if (!sl) return; sl.d = Math.max(0, Math.min(sl.max, (e.clientX - sl.x) / sl.k)); sl.b.classList.add('drag'); knob(sl.d); });
  const end = () => { if (!sl) return; const s = sl; s.b.classList.remove('drag'); if (s.d > s.max * .55) { knob(s.max); block = true; setTimeout(() => { block = false; s.b.click(); }, 180); } else { knob(0); block = s.d > 8; } sl = null; };
  document.addEventListener('pointerup', end); document.addEventListener('pointercancel', () => { if (sl) { knob(0); sl = null; } });
  document.addEventListener('click', e => { if (block && e.target.closest('.slide')) { e.stopPropagation(); e.preventDefault(); block = false; } }, true);

  /* <eq-dial>: short columns of green dots around the contact. mode ring: two short rings, then a pause, like a phone.
     call: the dots follow the voice, green for Equal and lime for Mom. still: at rest, with a slow light going round */
  class Dial extends HTMLElement {
    connectedCallback() {
      if (this.c) return; this.c = document.createElement('canvas'); this.c.setAttribute('aria-hidden', 'true'); this.replaceChildren(this.c);
      const w = this.w = parseFloat(this.style.width); this.c.width = this.c.height = w * 3; this.x = this.c.getContext('2d'); this.x.scale(3, 3); this.t = 0; this.l = 0; this.m = 0;
      this.day = !!this.closest('.s16'); this.quiet = !!this.closest('.mini') || reduce; this.draw(this.quiet ? .9 : 0);
      if (this.quiet) return; let last = performance.now(); const go = now => { if (!this.isConnected) return; const dt = Math.min(.05, (now - last) / 1000); last = now; if (this.offsetParent) { this.t += dt; this.draw(this.t); } requestAnimationFrame(go); }; requestAnimationFrame(go);
    }
    draw(t) {
      const { x, w } = this, mode = this.getAttribute('mode'), R = w / 2, mom = this.getAttribute('who') === 'mom', p = t % 4;
      const want = mode === 'ring' ? (p < .55 || (p > .8 && p < 1.35) ? 1 : 0) : mode === 'call' ? .35 + .65 * Math.abs(Math.sin(t * 2.3) * Math.sin(t * 5.1 + 1)) : 0;
      this.l += (want - this.l) * .14; this.m += ((mom ? 1 : 0) - this.m) * .08; x.clearRect(0, 0, w, w); const N = Math.round(2 * Math.PI * (R - 25) / 6.400), [C, D] = this.day ? [[24, 140, 74], [104, 172, 30]] : [[110, 226, 120], [214, 255, 96]], ink = C.map((v, k) => Math.round(v + (D[k] - v) * this.m));
      for (let i = 0; i < N; i++) {
        const a = i / N * 2 * Math.PI - Math.PI / 2, side = Math.abs(1 - 2 * ((i / N + .5) % 1)), sweep = Math.pow(.5 + .5 * Math.cos(a - t * (mode === 'ring' ? 1.5 : .9)), 1.6);
        const v = this.l * (mode === 'call' ? .25 + .75 * Math.abs(Math.sin(side * 9 - t * 4.2) * Math.sin(side * 4 + t * 2.7)) : .75 + .25 * Math.sin(i * 1.7 + t * 22));
        const lit = .38 + .62 * Math.max(sweep, this.l * .9);
        for (let j = 0; j < 3; j++) { const on = c01(1 - j * .34 + v * 1.100 - .1 * j), d = R - 24 + j * (5.600 + v * 2.200), z = (1.900 - .3 * j) * (.55 + .6 * on); x.fillStyle = `rgba(${ink},${(lit * (.25 + .75 * on)).toFixed(3)})`; x.beginPath(); x.arc(R + Math.cos(a) * d, R + Math.sin(a) * d, z, 0, 6.300); x.fill(); }
      }
    }
  }
  customElements.define('eq-dial', Dial);

  /* <eq-reach>: option 11's Pre-call. Equal's voice runs along a ribbon of dots to Mom and lights the rings around her, in green.
     Then her answer runs back to Equal, in blue. The photo and the logo give a little as it lands. Tap the card to send it again */
  class Reach extends HTMLElement {
    connectedCallback() {
      if (this.c) return; const c = this.c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); this.replaceChildren(c); c.width = 369 * 3; c.height = 214 * 3; this.x = c.getContext('2d'); this.x.scale(3, 3);
      const P = this.p = [], X = 275, Y = 94, A = 96, B = 196, n = 14; // d = how far the voice has gone when it reaches this dot, and back = the same for her answer
      for (let i = 0; i < n; i++) for (let j = -2; j <= 2; j++) { const u = i / (n - 1); P.push({ x: A + (B - A) * u, y: Y, j, u, d: u * 100 + Math.abs(j) * 5, back: 330 + (1 - u) * 100 + Math.abs(j) * 5 }); }
      [64, 72, 80].forEach((R, k) => { const m = Math.round(Math.PI * 2 * R / 8); for (let i = 0; i < m; i++) { const a = i / m * Math.PI * 2 - Math.PI, v = Math.abs(a) / Math.PI; P.push({ x: X, y: Y, R, k, a, d: 104 + (1 - v) * 150 + k * 16, back: 104 + v * 215 + k * 10 }); } });
      this.quiet = !!this.closest('.mini') || reduce; this.T = 0; this.draw(this.quiet ? .86 : 0); if (this.quiet) return;
      const box = this.parentNode; box.addEventListener('pointerdown', () => { this.T = 0; });
      let last = performance.now(); const go = now => { if (!this.isConnected) return; const dt = Math.min(.05, (now - last) / 1000); last = now; if (this.offsetParent) { this.T = (this.T + dt) % 5.200; this.draw(this.T); } requestAnimationFrame(go); }; requestAnimationFrame(go);
    }
    draw(T) {
      const x = this.x, G = [76, 122, 56], B = [47, 111, 173], t = performance.now() / 1000, out = (T - .25) * 235, ans = (T - 2.500) * 250;
      // a bright front with a soft tail behind it
      const hit = (h, d) => { const g = h - d; return g < 0 ? Math.exp(-g * g / 130) : Math.exp(-g / 62); };
      x.clearRect(0, 0, 369, 214);
      for (const p of this.p) {
        const e = T > .2 ? hit(out, p.d) : 0, w = T > 2.300 ? hit(ans, p.back) : 0, f = Math.min(1, e + w), m = w / (e + w + .001), col = G.map((v, i) => Math.round(v + (B[i] - v) * m)); let X, Y, edge = 1;
        if (p.R) { const R = p.R + f * 3.500 + Math.sin(t * 1.300 + p.k) * .7, a = p.a + t * .05 * (p.k % 2 ? -1 : 1); X = p.x + Math.cos(a) * R; Y = p.y + Math.sin(a) * R; edge = 1 - p.k * .24; }
        else { const open = .35 + .65 * Math.pow(p.u, 1.500); X = p.x; Y = p.y + p.j * 8 * open + Math.sin(p.u * 5.500 - t * 1.700 + p.j * .35) * (5 - 3 * p.u) + Math.sin(p.u * 9 - T * 7) * f * 3; edge = 1 - Math.abs(p.j) * .2; }
        x.fillStyle = `rgba(${col},${((.2 + .8 * f) * (.35 + .65 * edge)).toFixed(3)})`; x.beginPath(); x.arc(X, Y, (1.250 + 1.900 * f) * (.7 + .3 * edge), 0, 6.300); x.fill();
      }
      const bump = v => 1 + .05 * Math.exp(-Math.pow(v / .2, 2)), s = this.parentNode.style; s.setProperty('--mom', bump(T - .8).toFixed(4)); s.setProperty('--eq', Math.max(bump(T - .2), bump(T - 4.250)).toFixed(4));
    }
  }
  customElements.define('eq-reach', Reach);

  window.BRAND_REFS = ({ $, $$, at, ty, ic, mark, pic, photo, audio, move, SPRING, GREET, HELLO, EXTRAS, RATE, momCard }) => {
    const img = (n, bg) => n === 'mom' ? '<img src="assets/brand/mom.webp" class="m" alt="" draggable="false">' : `<u style="background:${bg}"><img src="assets/people/${n}.webp" class="p" alt="" draggable="false"></u>`, go = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>', chev = (z, x = '') => go.replace('class="i"', `class="i" style="width:${z}px;height:${z}px;${x}"`), arrow = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    const flat = (bg, h = '') => `<u style="background:${bg}">${h}</u>`;
    const face = EQ_CARDS.face, car = EQ_CARDS.car, ph = (c, cls, x, y, z, g = z) => c.one ? `<span class="a ${cls}" style="${at(x, y, z, z)}">${pic(z)}</span>` : `<span class="a" style="${at(x - (g - z) / 2, y - (g - z) / 2, g, g)}">${face(c, g)}</span>`; // a photo in its frame, or a group in a box of its own size
    // parts of the real app, placed by each option
    const P = {
      logo: (x, y) => `<div class="a logo f" style="${at(x, y)}gap:6px;${ty(25, 28, 500)}">${mark(26)}equal ai</div>`,
      trial: (x, y, w, h) => `<span class="a trial" style="${at(x, y, w, h)}line-height:${h}px"><span style="margin-right:7px">👑</span>7 Days Left</span>`,
      pager: y => `<span class="a f pg3" style="${at(181, y)}gap:6px">${EQ_CARDS.pager}</span>`,
      search: (x, y, w, h) => `<span class="a f srch" style="${at(x, y, w, h)}gap:12px;padding-left:18px;${ty(17, 22)}">${ic('search', 18)}Search for names</span>`,
      more: (x, y, w, h) => `<span class="a f c srch rd" style="${at(x, y, w, h)}"><svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><circle cx="9" cy="3.500" r="1.500"/><circle cx="9" cy="9" r="1.500"/><circle cx="9" cy="14.500" r="1.500"/></svg></span>`,
      row: (x, y, w, h, av = `<span class="a f c av" style="${at(14, (h - 44) / 2, 44, 44)}">${mark(18)}</span>`) => `<div class="a row" style="${at(x, y, w, h)}">${av}<b class="a" style="${at(70, h / 2 - 22)}${ty(17, 22, 600)}">Equal AI</b><span class="a mu" style="${at(70, h / 2 + 2)}${ty(14, 20)}white-space:nowrap">Hear how I handle your top 3 picks.</span><span class="a mu" style="left:auto;right:16px;top:${h / 2 - 22}px;${ty(13, 18)}">12:55 PM</span><b class="a cnt" style="left:auto;right:16px;top:${h / 2 + 2}px">3</b></div>`,
      tab: (x, y, w, h) => { const s = (w - 10) / 2, p = (h - 10 - 40) / 2; return `<div class="a tab" style="${at(x, y, w, h)}"><i class="a sel" style="${at(5, 5, s, h - 10)}"></i>${[['on', ic('chat', 24), 'Chats'], ['', pic(24), 'You']].map(([c, i, l], n) => `<span class="a ${c}" style="${at(5 + n * s, 5, s, h - 10)}padding-top:${p}px"><span class="f c">${i}</span>${l}</span>`).join('')}</div>`; },
      equal: (x, y, z) => `<button class="a eqb f c press" type="button" data-equal aria-label="Equal" style="${at(x, y, z, z)}">${mark(z * .4)}</button>`,
      head: (c, p, wide, [s, l, w], x = 21, y = 22) => `<h2 class="a" style="${at(x, y, wide)}${ty(s, l, w)}">Never miss a call from ${c.of}</h2><p class="a" style="${at(x, p, wide)}">Introduce Equal assistant ${c.to}.</p>`,
      call: (x, y, w, h, tail = '', t = 'Call Mom') => `<button class="a bcta press f c" type="button" data-to="pre" style="${at(x, y, w, h)}gap:8px;">${ic('phone', 16)}${t}${tail}</button>`,
      x: (to = 'home', c = 'tb') => `<button class="a ${c} press" type="button" data-to="${to}" aria-label="Close" style="${at(333, 58, 44, 44)}">${ic('x', 22)}</button>`,
      back: (to, c = 'tb') => `<button class="a ${c} press" type="button" data-to="${to}" aria-label="Back" style="${at(16, 58, 44, 44)}">${ic('back', 22)}</button>`,
      lang: (x, y, w) => `<button class="a lang f" type="button" data-lang aria-haspopup="dialog" style="${at(x, y, w, 48)}justify-content:space-between;padding:0 16px;${ty(14, 18)}">Language<span class="f" style="gap:8px"><span data-langt>English, Hindi</span>${ic('down', 16)}</span></button>`,
      prog: `<span class="a f prog" style="${at(72, 78, 249)}gap:6px"><i class="d"></i><i class="d"></i><i class="d"></i><i></i><i></i></span>`,
      rate: (qy, y) => `<p class="a mu" data-ratet style="${at(20, qy, 353)}${ty(16, 21)}text-align:center">How did the call with Mom go?</p><div class="faces">${RATE.map((e, i) => `<button class="a face press" type="button" data-rate="${i + 1}" data-em="${e}" aria-label="${i + 1} out of 5" style="${at(33 + 68 * i, y, 56, 56)}"><span>${e}</span></button>`).join('')}</div>`,
      TITLE: 'Introduce Equal to Mom, so she knows it’s me when I pick up', DONE: 'You introduced me to Mom. Next time she calls, she’ll know it’s me.', SAID: 'Mom said she’s proud of you and wants you to eat properly.'
    };
    const bubbles = (mode, set, x, y, w, h, o = '') => `<eq-bubbles class="a" mode="${mode}" set="${set}" ${o} style="${at(x, y, w, h)}"></eq-bubbles>`, sphere = (html, x, y, r, c = '') => `<span class="a gb ${c}" style="${at(x - r, y - r)}font-size:${2 * r}px">${html}</span>`;

    /* ---------- 8 · Flat bubbles ---------- */
    SETS.voice8 = Array.from({ length: 14 }, (_, i) => ['<u class="v"></u>', 7 + 9 * rnd(i + 5)]);
    const glass = {
      name: 'Flat bubbles', cx: 'flat', bg: () => '', message: momCard(16, 561, 361),
      own: {
        home: () => `${P.logo(20, 70)}${P.trial(261, 64, 116, 38)}${car(122, 226, c => `${P.head(c, 106, 160, [21, 26, 600], 22, 24)}${P.call(22, 162, c.one ? 124 : 208, 44, '', c.btn)}${c.one ? `${sphere(flat('#8CCBF2'), 341, 34, 15)}${sphere(flat('#A9B6F7'), 192, 196, 11)}${sphere(img('mom'), 270, 113, 78)}` : `${['a', 'b', 'c'].map((l, i) => sphere(img(`${c.k}-${l}`, c.bg[i]), ...[[225, 66, 40], [312, 78, 44], [288, 172, 44]][i])).join('')}${sphere(flat(c.k === 'loved' ? '#8CCBF2' : '#A9B6F7'), 270, 20, 10)}`}`, { pad: 12 })}${P.pager(364)}${P.search(12, 386, 305, 54)}${P.more(327, 386, 54, 54)}${P.row(4, 452, 385, 72, `<span class="a gb" style="${at(12, 14)}font-size:44px">${flat('#19A152', mark(1))}</span>`)}${P.tab(12, 750, 288, 68)}${P.equal(312, 750, 68)}`
      },
      orbit: { pre: `<eq-connect class="a" mode="loop" flat style="${at(70, 118, 253, 148.3)}"></eq-connect>`, call: `${bubbles('voice', 'voice8', 0, 0, 393, 250)}${sphere(img('mom'), 196.500, 160, 56, 'voice-ph')}` },
      art: '', open: true,
      enter(k, prev, s) { if (!prev) return; $$('.ttl,.card,.fullc,.ban,.bub', s).forEach((el, i) => move(el, [{ opacity: 0, transform: 'scale(.92)' }, { opacity: 1, transform: 'none' }], { duration: 640, delay: 40 + i * 50, easing: SPRING })); }
    };

    /* ---------- 9 · Big cards ---------- */
    const smile = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"><path d="M8.500 8v2M15.500 8v2M6.500 14c2.600 4.300 8.400 4.300 11 0"/></svg>', heart = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.300C5.500 15.900 3 12.700 3 9.200 3 6.500 5 4.500 7.500 4.500c1.800 0 3.500 1 4.500 2.800 1-1.800 2.700-2.800 4.500-2.800C19 4.500 21 6.500 21 9.200c0 3.500-2.500 6.700-9 11.100z"/></svg>', f = h => `<u>${h}</u>`;
    // Home: the circles on each of the three cards
    const NINE = {
      mom: [[f(heart), 30, 28, 82], [f(smile), 32, 96, 46], [img('mom'), 50, 178, 64], [f(ic('phone')), 30, 262, 40], [f(mark(1)), 32, 312, 90]],
      friend: [[img('friend-a', '#BFE3D0'), 42, 56, 68], [img('friend-b', '#C9E4F0'), 50, 152, 60], [img('friend-c', '#D5E8B4'), 42, 248, 68], [f(ic('chat')), 26, 316, 34], [f(smile), 24, 332, 96]],
      loved: [[img('loved-a', '#C9E4F0'), 42, 98, 68], [img('loved-b', '#D5E8B4'), 50, 194, 60], [img('loved-c', '#BFE3D0'), 42, 290, 68], [f(heart), 26, 30, 34], [f(ic('phone')), 24, 16, 96]]
    };
    Object.entries(NINE).forEach(([k, v]) => { SETS['nine-' + k] = v; });
    const card9 = c => `<h2 class="a" style="${at(20, 20, 300)}${ty(29, 33, 700)}">Never miss a call from ${c.of}</h2><p class="a" style="${at(20, 92, 300)}">Introduce Equal assistant ${c.to}.</p>${P.call(20, 124, c.one ? 128 : 214, 44, '', c.btn)}${bubbles('float', 'nine-' + c.k, 0, 178, 361, 126, 'flat')}`;
    SETS.flat9b = [[f(smile), 40, 70, 50], [img('mom'), 46, 164, 62], [f(heart), 33, 252, 44], [f(mark(1)), 38, 330, 66], [f(ic('phone')), 30, 8, 100]];
    const cards = {
      name: 'Big cards', bg: () => '', message: momCard(16, 561, 361), dock: '<i class="a dock9"></i>',
      own: {
        home: () => `${P.logo(20, 72)}${P.trial(249, 62, 136, 48)}${car(124, 304, card9)}${P.pager(440)}${P.search(8, 460, 313, 60)}${P.more(329, 460, 56, 60)}${P.row(8, 528, 377, 76)}${P.tab(57, 750, 196, 68)}${P.equal(267, 750, 68)}`,
        pre: () => `${P.x('home', 'fb')}<h2 class="a ttl" style="${at(20, 62, 300)}${ty(29, 33, 700)}">${P.TITLE}</h2><div class="a card" style="${at(8, 218, 377, 520)}"><span class="a photo" style="${at(16, 16, 96, 96)}"><img src="assets/brand/mom.webp" alt="Mom"></span><b class="a" style="${at(128, 34)}${ty(24, 30, 700)}letter-spacing:-.5px">Mom</b><span class="a mu" style="${at(128, 66)}${ty(16, 22)}">+91 98201 44562</span><p class="a" style="${at(20, 128, 337)}${ty(24, 33)}letter-spacing:-.5px">${GREET}</p><span class="a f mu" style="right:22px;top:336px;gap:16px">${ic('edit', 20)}${ic('mic', 20)}</span>${audio('0:10', `${at(12, 372, 353, 76)}position:absolute`)}${P.lang(12, 456, 353)}</div><button class="a cta press" type="button" data-to="call" style="${at(8, 746, 377, 68)}">Call Mom</button>`,
        yay: () => `${P.back('call', 'fb')}${P.prog}${P.x('home', 'fb')}<div class="a ban" style="${at(8, 114, 377, 366)}"><h2 class="a" style="${at(20, 20, 330)}${ty(25, 30, 700)}">${P.DONE}</h2><p class="a" style="${at(20, 122, 330)}${ty(16, 22)}">${P.SAID}</p>${bubbles('float', 'flat9b', 0, 208, 377, 138, 'flat')}</div>${audio('1:10', `${at(8, 488, 377, 104)}position:absolute`, 'The full call').replace('pl au', 'pl au fullc')}<div class="a card" style="${at(8, 600, 377, 138)}"></div><p class="a mu" style="${at(20, 616, 353)}${ty(16, 21)}text-align:center">How did the call with Mom go?</p><eq-rate look="flat" style="${at(66.500, 656, 260, 44)}"></eq-rate><button class="a cta press" type="button" data-to="chat" style="${at(8, 746, 377, 68)}">Next</button>`
      },
      orbit: { pre: '', call: `<span class="a sq9" style="${at(140.5, 112, 112, 112)}"><i></i><i></i><i></i></span>${photo(140.5, 112, 112, 112)}` }, blocks: `<div class="a talk" data-talk role="log" aria-label="Conversation" tabindex="0" style="${at(8, 320, 377, 298)}"></div><button class="a late press f c" type="button" data-latest style="${at(144.5, 574, 104, 36)}">Latest${ic('down', 16)}</button>`, art: '',
      enter(k, prev, s) { if (prev) $$('.ban,.card,.fullc,.srch,.row,.bub', s).forEach((el, i) => move(el, [{ transform: 'translateY(60px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 620, delay: i * 60, easing: 'cubic-bezier(.2,.9,.2,1)' })); }
    };

    /* ---------- 10 · Green light ---------- */
    const lav = {
      name: 'Green light', cx: 'flat', av: 30, message: momCard(16, 561, 361), bg: k => k === 'pre' ? '<div class="deep"></div>' : '',
      own: {
        home: () => `<span class="a f c lorb" style="${at(16, 60, 52, 52)}">${mark(24)}</span><b class="a" style="${at(80, 71)}${ty(23, 30, 600)}letter-spacing:-.5px">equal ai</b>${P.trial(253, 64, 124, 44)}${car(130, 204, c => `<span class="a b10" aria-hidden="true" style="inset:0"><i></i><i></i><i></i><i></i></span>${P.head(c, 86, c.one ? 190 : 210, [c.k === 'loved' ? 20 : 25, 30, 600], 22, 18)}${P.call(22, 142, c.one ? 140 : 218, 46, chev(15), c.btn)}${ph(c, 'halo10', 228, c.one ? 44 : 34, 116)}`)}${P.pager(348)}${P.search(16, 374, 299, 54)}${P.more(323, 374, 54, 54)}${P.row(16, 440, 361, 80)}<div class="a dock" style="${at(16, 744, 361, 76)}"></div>${P.tab(20, 748, 270, 68)}${P.equal(309, 752, 60)}`,
        pre: () => `${P.x()}<h2 class="a ttl" style="${at(20, 108, 353)}${ty(32, 37, 600)}">${P.TITLE}</h2><span class="a halo10" style="${at(144.5, 292, 104, 104)}">${pic(104)}</span><div class="a card" style="${at(16, 440, 361, 288)}"><b class="a" style="${at(18, 14)}${ty(14, 18, 600)}">How I’ll greet her</b><span class="a f mu" style="right:18px;top:14px;gap:12px">${ic('edit', 18)}${ic('mic', 18)}</span><p class="a" style="${at(18, 44, 325)}${ty(16, 23)}">${GREET}</p>${audio('0:10', `${at(12, 148, 337, 72)}position:absolute`)}${P.lang(12, 230, 337)}</div><button class="a cta slide" type="button" data-to="call" style="${at(16, 744, 361, 64)}"><i>${arrow}</i>Call Mom</button>`
      },
      orbit: { pre: '', call: `<eq-orbit mode="call" light green style="${at(0, 0, 393, 250)}" x="196.500" y="154" r="46" rings="17" top="34" bottom="240"></eq-orbit>` },
      art: '', open: true,
      enter(k, prev, s) { if (!prev) return; $$('.ttl,.card,.fullc,.ban,.bub,.row', s).forEach((el, i) => move(el, [{ opacity: 0, transform: 'translateY(14px)', filter: 'blur(8px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 560, delay: 40 + i * 60 })); }
    };

    /* ---------- 11 · Soft sky ---------- */
    // dots in a wave that runs from Equal to Mom; the call sits in the middle
    const paint = {
      name: 'Soft sky', bg: () => '', message: momCard(16, 561, 361),
      own: {
        home: () => `${P.logo(20, 66)}${P.trial(265, 64, 112, 36)}${car(116, 184, c => `${P.head(c, 80, 216, [c.k === 'loved' ? 21 : 22, 27, 600], 20, 20)}${P.call(20, 122, c.one ? 126 : 206, 44, '', c.btn)}${ph(c, 'ph11', 247, 44, 96, 108)}`, { pad: 12 })}${P.pager(312)}${P.search(12, 334, 309, 52)}${P.more(329, 334, 52, 52)}${P.row(12, 398, 369, 72)}<div class="a nav11" style="${at(0, 740, 393, 112)}"></div>${P.tab(36, 748, 220, 64)}${P.equal(286, 750, 60)}`,
        pre: () => `${P.x()}<h2 class="a ttl" style="${at(20, 62, 300)}${ty(26, 32, 600)}">${P.TITLE}</h2>
          <div class="a trip" style="${at(12, 176, 369, 214)}" role="img" aria-label="Equal connects to Mom"><eq-reach style="${at(0, 0, 369, 214)}"></eq-reach><span class="a f c eq11" style="${at(26, 62, 64, 64)}">${mark(28)}</span><span class="a ph11" style="${at(221, 40, 108, 108)}">${pic(108)}</span><b class="a" style="${at(18, 176, 80)}${ty(18, 24, 600)}text-align:center">Equal</b><b class="a" style="${at(215, 176, 120)}${ty(18, 24, 600)}text-align:center">Mom</b></div>
          <div class="a card" style="${at(12, 402, 369, 326)}"><b class="a mu" style="${at(18, 16)}${ty(14, 20, 500)}">How I’ll greet her</b><span class="a f mu" style="right:18px;top:16px;gap:14px">${ic('edit', 18)}${ic('mic', 18)}</span><p class="a" style="${at(18, 46, 333)}${ty(18, 26)}">${GREET}</p>${audio('0:10', `${at(12, 178, 345, 76)}position:absolute`)}${P.lang(12, 266, 345)}</div>
          <button class="a cta press" type="button" data-to="call" style="${at(12, 754, 369, 56)}">Call Mom</button>`,
        yay: () => `<div class="a ban" style="${at(12, 116, 369, 206)}"><span class="a f c eq11" style="${at(130, 24, 60, 60)}">${mark(26)}</span><span class="a ph11" style="${at(180, 24, 60, 60)}">${pic(60)}</span><h2 class="a ttl" style="${at(14, 100, 341)}${ty(23, 29, 600)}">${P.DONE}</h2></div>${P.back('call')}${P.prog}${P.x()}<p class="a card said" style="${at(12, 332, 369, 76)}padding:16px 18px;${ty(17, 22)}">${P.SAID}</p>${audio('1:10', `${at(12, 418, 369, 128)}position:absolute`, 'The full call').replace('pl au', 'pl au fullc')}${P.rate(588, 634)}<button class="a cta press" type="button" data-to="chat" style="${at(12, 754, 369, 56)}">Next</button>`
      },
      orbit: { pre: '', call: `<span class="a sky11" style="${at(0, 0, 393, 300)}"></span><span class="a rg11" style="${at(146.500, 122, 100, 100)}"><i></i><i></i></span><span class="a ph11" style="${at(146.500, 122, 100, 100)}">${pic(100)}</span>` },
      art: '',
      enter(k, prev, s) { if (prev) $$('.ttl,.card,.fullc,.ban,.trip,.srch,.row,.bub', s).forEach((el, i) => move(el, [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 560, delay: 40 + i * 50 })); }
    };

    /* ---------- 12 · Dot clock ---------- */
    // a dial of width w, centred at x, y, with Mom's photo of width z in it
    const dial = (mode, x, y, w, z, c = EQ_CARDS.who[0]) => `<eq-dial class="a" mode="${mode}" style="${at(x - w / 2, y - w / 2, w, w)}"></eq-dial>${ph(c, 'ph12', x - z / 2, y - z / 2, z, z + 18)}`;
    const clock = {
      name: 'Dot clock', lyrics: true, bg: () => '<div class="heat"></div>', message: momCard(16, 561, 361),
      own: {
        home: () => `${P.logo(20, 66)}${P.trial(261, 62, 116, 40).replace('7 Days', '<b class="dt">7</b> Days')}${car(122, 186, c => `<h2 class="a" style="${at(20, 20, 196)}${ty(c.k === 'loved' ? 20 : 21, 26, 600)}letter-spacing:-.4px">Never miss a call from ${c.of}</h2><p class="a mu" style="${at(20, 78, 176)}${ty(14, 19)}">Introduce Equal assistant ${c.to}.</p>${dial('still', 283, 88, 146, 74, c)}${P.call(20, 130, c.one ? 118 : 192, 40, '', c.btn)}`)}${P.pager(322)}${P.search(16, 346, 299, 54)}${P.more(323, 346, 54, 54)}${P.row(16, 412, 361, 78).replace('12:55 PM', '<b class="dt">12:55 PM</b>')}${P.tab(16, 748, 284, 68)}${P.equal(309, 748, 68)}`,
        pre: () => `${P.x('home', 'fb').replace('left:333px', 'left:16px')}<button class="a lang f c" type="button" data-lang aria-haspopup="dialog" aria-label="Language" style="${at(205, 58, 172, 44)}gap:8px;${ty(15, 20, 500)}"><span data-langt>English, Hindi</span>${ic('down', 16)}</button><h2 class="a ttl" style="${at(20, 118, 353)}${ty(27, 33, 700)}">${P.TITLE}</h2>${dial('ring', 196.500, 340, 210, 108)}
          <div class="a card" style="${at(12, 462, 369, 278)}"><b class="a mu" style="${at(18, 16)}${ty(15, 20, 500)}">How I’ll greet her</b><span class="a f" style="right:18px;top:16px;gap:14px">${ic('edit', 18)}${ic('mic', 18)}</span><p class="a" style="${at(18, 44, 333)}${ty(19, 26, 600)}">${GREET}</p>${audio('0:10', `${at(12, 188, 345, 78)}position:absolute`)}</div><button class="a cta press" type="button" data-to="call" style="${at(12, 752, 369, 58)}">Call Mom</button>`,
        yay: () => `${P.back('call')}${P.prog}${P.x()}<eq-join still style="${at(96.500, 78, 200, 200)}"></eq-join><h2 class="a ttl" style="${at(20, 238, 353)}${ty(25, 31, 700)}">${P.DONE}</h2><p class="a card said" style="${at(12, 352, 369, 76)}padding:16px 18px;${ty(17, 22, 500)}">${P.SAID}</p>${audio('1:10', `${at(12, 438, 369, 148)}position:absolute`, 'The full call').replace('pl au', 'pl au fullc')}${P.rate(606, 652)}<button class="a cta press" type="button" data-to="chat" style="${at(12, 752, 369, 58)}">Next</button>`
      },
      sep: ' ', orbit: { pre: '', call: dial('call', 196.500, 158, 152, 78) }, art: '',
      enter(k, prev, s) { if (!prev) return; $$('.ttl,.ban,.card,.fullc,.srch,.row,.bub,.mcard', s).forEach((el, i) => move(el, [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 40 + i * 50 })); }
    };

    /* ---------- 13 · Soft meadow ---------- */
    // everything is a circle or a dot: a round grainy halo, the contact in it, and option 4's particles around it, in this option's colours and pace
    // x, y = centre, z = the halo, w = the photo, then the height of the dots' area, where they fade out at the top and bottom, and the number of rings
    const halo = (x, y, z, w, [h, top, bottom, rings], attr = '', k = 'g') => `<span class="a hl13 ${k}" style="${at(x - z / 2, y - z / 2, z, z)}"></span><eq-orbit meadow gap="11" ${attr} style="${at(0, 0, 393, h)}" x="${x}" y="${y}" r="${w / 2}" from="${z / 2 + 10}" rings="${rings}" top="${top}" bottom="${bottom}"></eq-orbit>`;
    const it = s => s.replace('your mom', '<em>your mom</em>').replace('Equal to Mom', 'Equal to <em>Mom</em>').replace('me to Mom', 'me to <em>Mom</em>');
    const mead = {
      name: 'Soft meadow', sep: ' ', message: momCard(16, 561, 361),
      bg: k => k === 'home' ? '<div class="sky13"></div>' : `<div class="mist m-${k}"><i></i><i></i><i></i></div>`,
      own: {
        home: () => `${P.logo(20, 66)}${P.trial(265, 64, 112, 36)}${car(112, 356, c => `<h2 class="a sf" style="${at(20, 10, 353)}${ty(c.k === 'loved' ? 30 : 32, 41, 400)}">Never miss a call from <em>${c.of}</em></h2><p class="a mu ce" style="${at(20, 100, 353)}${ty(16, 22)}">Introduce Equal assistant ${c.to}.</p>${halo(196.500, 212, c.one ? 124 : 136, c.one ? 92 : 104, [320, 122, 302, 5], c.one ? '' : `group="${c.k}"`, c.k === 'loved' ? 'b' : 'g')}${P.call(c.one ? 121.500 : 81.500, 302, c.one ? 150 : 230, 50, '', c.btn)}`, { pad: 0, gap: 0, cls: 'pg' })}${P.pager(478)}
          <div class="a gl13" style="${at(12, 500, 369, 172)}">${P.search(12, 12, 281, 52)}${P.more(305, 12, 52, 52)}${P.row(12, 76, 345, 84)}</div><div class="a nav13" style="${at(0, 742, 393, 110)}"></div>${P.tab(36, 750, 220, 62)}${P.equal(290, 752, 58)}`,
        pre: () => `${P.x('home', 'fb')}<h2 class="a sf" style="${at(20, 112, 353)}${ty(27, 36, 400)}">${it(P.TITLE)}</h2>${halo(196.500, 336, 136, 104, [460, 228, 444, 9])}<span class="a f c eq13" style="${at(82, 348, 56, 56)}">${mark(24)}</span>
          <b class="a mu ce" style="${at(20, 446, 353)}${ty(14, 20, 500)}">How I’ll greet her</b><p class="a ce" style="${at(28, 470, 337)}${ty(16, 23)}">${GREET}</p>
          ${audio('0:10', `${at(20, 572, 353, 76)}position:absolute`).replace(/height:([\d.]+)px"/g, (m, h) => `height:${Math.round(h * 1.250)}px"`).replace('height:95px', 'height:76px')}
          <span class="a pi13 f c" style="${at(20, 664, 44, 44)}">${ic('edit', 18)}</span><span class="a pi13 f c" style="${at(72, 664, 44, 44)}">${ic('mic', 18)}</span><button class="a pi13 f c" type="button" data-lang aria-haspopup="dialog" aria-label="Language" style="${at(230, 664, 143, 44)}gap:6px;${ty(14, 18, 500)}"><span data-langt>English, Hindi</span>${ic('down', 15)}</button>
          <button class="a cta press" type="button" data-to="call" style="${at(20, 752, 353, 58)}">Call Mom</button>`,
        yay: () => `${P.back('call', 'fb')}${P.prog}${P.x('home', 'fb')}<h2 class="a sf" style="${at(20, 122, 353)}${ty(25, 34, 400)}">${it(P.DONE)}</h2><p class="a card said ce" style="${at(20, 238, 353, 76)}padding:16px 18px;${ty(16, 22)}">${P.SAID}</p>
          <div class="pl disc" data-secs="1:10" data-rest="0:00" data-pre="0" data-keep style="${at(83.500, 348, 226, 226)}position:absolute"><span class="wave" aria-hidden="true">${Array.from({ length: 60 }, (_, i) => `<i style="transform:rotate(${i * 6}deg) translateY(-100px)"></i>`).join('')}</span><b>The full call</b><button class="pb press" type="button" data-play aria-label="Play, 1:10">${ic('play')}</button><span class="ts"><span class="pt">0:00</span><s>/</s><span>1:10</span></span></div>
          ${P.rate(610, 650)}<button class="a cta press" type="button" data-to="chat" style="${at(20, 752, 353, 58)}">Next</button>`
      },
      orbit: { pre: '', call: halo(196.500, 164, 124, 88, [262, 48, 254, 9], 'mode="call"') }, art: '',
      enter(k, prev, s) { if (!prev) return; $$('.sf,.ce,.card,.gl13,.au,.pi13,.disc,.bub,.mcard', s).forEach((el, i) => move(el, [{ opacity: 0, filter: 'blur(8px)', transform: 'translateY(12px)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }], { duration: 700, delay: 40 + i * 60 })); $$('.hl13,.eq13', s).forEach((el, i) => move(el, [{ scale: .5, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 900, delay: 60 + i * 120, easing: SPRING })); }
    };

    /* ---------- 14 · Night glass ---------- */
    const go14 = `<i class="f c">${arrow}</i>`;
    const nite = {
      name: 'Night glass', message: momCard(16, 561, 361), bg: k => `<div class="leaf l-${k}"></div>`,
      own: {
        home: () => `<div class="a gs14" style="${at(16, 62, 361, 56)}"></div>${P.logo(34, 76)}${P.trial(249, 73, 116, 34)}${car(140, 356, c => `<h2 class="a hv" style="${at(22, 8, 360)}${ty(c.k === 'loved' ? 35 : 41, 43, 800)}">Never miss a call from ${c.of}</h2><p class="a mu" style="${at(22, 104, 340)}${ty(18, 25)}">Introduce Equal assistant ${c.to}.</p>
          <div class="a gs14 big" style="${at(16, 156, 361, 200)}"><eq-glow mode="home" style="${at(0, 0, 361, 146)}" x="180.500" y="70" r="${c.one ? 48 : 54}" out="168" top="-14" bottom="140"></eq-glow>${ph(c, 'ph14', 142.500, 32, 76, 88)}${c.one ? `<b class="a" style="${at(26, 135)}${ty(23, 48, 700)}">Mom</b>` : ''}${P.call(c.one ? 209 : 16, 134, c.one ? 136 : 329, 50, '', c.btn)}</div>`, { pad: 0, gap: 0, cls: 'pg' })}${P.pager(512)}${P.search(16, 536, 291, 60)}${P.more(317, 536, 60, 60)}${P.row(16, 606, 361, 92)}<div class="a nav14" style="${at(0, 742, 393, 110)}"></div>${P.tab(36, 750, 220, 62)}${P.equal(290, 752, 58)}`,
        pre: () => `${P.x('home', 'fb')}<h2 class="a hv" style="${at(22, 62, 300)}${ty(32, 35, 800)}">${P.TITLE}</h2>
          <div class="a card" style="${at(16, 222, 361, 452)}"><eq-glow mode="line" style="${at(18, 22, 60, 330)}"></eq-glow><span class="a f c c14" style="${at(20, 22, 56, 56)}">${mark(26)}</span><span class="a f c c14 lo" style="${at(22, 176, 52, 52)}">${ic('spk', 22)}</span><span class="a ph14" style="${at(23, 289, 50, 50)}">${pic(50)}</span>
            <b class="a" style="${at(96, 22)}${ty(19, 26, 700)}">How I’ll greet her</b><span class="a f mu" style="right:20px;top:26px;gap:14px">${ic('edit', 18)}${ic('mic', 18)}</span><p class="a mu" style="${at(96, 52, 246)}${ty(15, 21)}">${GREET}</p>${audio('0:10', `${at(92, 170, 253, 72)}position:absolute`)}<b class="a" style="${at(96, 290)}${ty(21, 26, 700)}">Mom</b><span class="a mu" style="${at(96, 317)}${ty(15, 20)}">+91 98201 44562</span>${P.lang(16, 386, 329)}<i class="a sp14"></i></div>
          <button class="a cta press" type="button" data-to="call" style="${at(16, 748, 361, 62)}">Call Mom${go14}</button>`,
        yay: () => `${P.back('call', 'fb')}${P.prog}${P.x('home', 'fb')}<span class="a ti14" style="${at(156.500, 120, 80, 80)}"></span><eq-glow mode="yay" style="${at(0, 84, 393, 134)}" x="196.500" y="76" r="52" out="186" top="4" bottom="132"></eq-glow><h2 class="a hv ce" style="${at(16, 220, 361)}${ty(30, 34, 800)}">${P.DONE}</h2><p class="a card said" style="${at(16, 342, 361, 80)}padding:18px 26px;${ty(17, 22)}">${P.SAID}</p>${audio('1:10', `${at(16, 432, 361, 128)}position:absolute`, 'The full call').replace('pl au', 'pl au fullc')}${P.rate(586, 626)}<button class="a cta press" type="button" data-to="chat" style="${at(16, 748, 361, 62)}">Next${go14}</button>`
      },
      orbit: { pre: '', call: `<eq-glow mode="call" style="${at(0, 0, 393, 262)}" x="196.500" y="169" r="66" out="178" top="52" bottom="244"></eq-glow><span class="a ph14 lg" style="${at(141.500, 114, 110, 110)}">${pic(110)}</span>` }, dock: '<i class="a dock14"></i>', art: '',
      enter(k, prev, s) { if (!prev) return; $$('.hv,.gs14,.card,.fullc,.srch,.row,.bub,.mcard,.ti14', s).forEach((el, i) => move(el, [{ opacity: 0, transform: 'perspective(900px) translate3d(0,24px,-90px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: 40 + i * 55, easing: 'cubic-bezier(.2,.8,.2,1)' })); }
    };

    /* ---------- 17 · Familiar chat ----------
       From the audience research of 24 Dec: people in smaller cities already know the patterns of chat apps (a list of people, voice notes, bubbles, a round button),
       so this option uses those and adds nothing to learn. Large text, light screens, one main action. The brand is in the dots and the green. */
    const GREET_HI = '“नमस्ते आंटी! मैं Equal हूँ, आशीष का असिस्टेंट। वो अभी काम में व्यस्त हैं, और उन्होंने मुझसे कहा कि आपको कॉल करके बताऊँ कि वो आपको याद कर रहे हैं।”';
    const person = (c, i) => `<button class="a ppl press" type="button" data-to="pre" aria-label="${c.btn}" style="${at(0, 204 + i * 80, 393, 80)}"><span class="a" style="${at(16, 12)}">${face(c, 56)}</span><b class="a" style="${at(86, 15)}${ty(18, 24, 600)}">${c.one ? 'Mom' : c.of.replace('your', 'Your')}</b><span class="a mu" style="${at(86, 41)}${ty(15, 20)}white-space:nowrap">Introduce Equal assistant ${c.to}</span><span class="a f c pc17" style="${at(333, 18, 44, 44)}">${ic('phone', 20)}</span></button>`;
    const chatty = {
      name: 'Familiar chat', reply: true, stay: true, bg: k => k === 'pre' || k === 'chat' ? '<div class="bar17"></div>' : '',
      own: {
        home: () => `${P.logo(16, 66)}${P.trial(265, 62, 112, 36)}${P.search(16, 110, 361, 48)}<h2 class="a" style="${at(16, 174)}${ty(17, 24, 600)}">Never miss a call from</h2>${EQ_CARDS.who.map(person).join('')}
          <h2 class="a" style="${at(16, 462)}${ty(17, 24, 600)}">Chats</h2>${P.row(0, 490, 393, 80, `<span class="a f c av" style="${at(16, 12, 56, 56)}">${mark(24)}</span>`)}<div class="a nav17" style="${at(0, 748, 393, 104)}"></div>${P.tab(50, 752, 293, 62)}${P.equal(317, 672, 60)}`,
        pre: () => `${P.back('home', 'fb')}<span class="a" style="${at(66, 59)}">${pic(42)}</span><b class="a" style="${at(120, 58)}${ty(17, 22, 600)}">Mom</b><span class="a mu" style="${at(120, 81)}${ty(14, 18)}">+91 98201 44562</span>
          <eq-connect class="a" mode="loop" flat style="${at(94, 124, 205, 120.2)}"></eq-connect><h2 class="a ttl" style="${at(20, 254, 353)}${ty(22, 28, 700)}">${P.TITLE}</h2>
          <div class="a bub me vn17" style="${at(45, 334, 332)}"><b>How I’ll greet her</b>${audio('0:10', 'height:64px;margin:6px 0 8px')}<p data-greet>${GREET}</p><button class="ed17 press" type="button" data-edit17 aria-pressed="false">${ic('edit', 18)}<span>Edit response</span></button></div>
          <button class="a srch f" type="button" data-lang aria-haspopup="dialog" style="${at(16, 680, 361, 52)}justify-content:space-between;padding:0 18px;${ty(16, 22)}"><span>Language</span><span class="f" style="gap:10px"><span class="mu" data-langt>English, Hindi</span>${ic('down', 18)}</span></button>
          <button class="a cta press f c" type="button" data-to="call" style="${at(16, 748, 361, 60)}gap:10px">${ic('phone', 20)}Call Mom</button>`,
        yay: () => `${P.back('call', 'fb')}${P.prog}${P.x('home', 'fb')}<h2 class="a ttl" style="${at(20, 134, 353)}${ty(25, 32, 700)}">${P.DONE}</h2>
          <span class="a f c av2" style="${at(16, 262, 40, 40)}">${mark(17)}</span><div class="a bub vn17" style="${at(64, 262, 313)}"><b class="g">Equal AI</b><p>${P.SAID}</p></div>
          <span class="a f c av2" style="${at(16, 372, 40, 40)}">${mark(17)}</span><div class="a bub vn17" style="${at(64, 372, 313)}"><b class="g">The full call</b>${audio('1:10', 'height:68px;margin-top:6px')}</div>${P.rate(566, 602)}<button class="a cta press" type="button" data-to="chat" style="${at(16, 748, 361, 60)}">Next</button>`
      },
      orbit: { pre: '', call: `<eq-orbit light green mode="call" style="${at(0, 0, 393, 250)}" x="196.500" y="166" r="50" rings="17" top="48" bottom="244"></eq-orbit>` }, art: '',
      enter(k, prev, s) { if (!prev) return; $$('.ppl,.bub,.cta', s).forEach((el, i) => move(el, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: i * 45 })); }
    };
    // choosing Hindi shows the greeting in Hindi, so people can read what Mom will hear
    document.addEventListener('click', e => { const b = e.target.closest('.s17 [data-setlang]'), g = b && b.closest('.scr').querySelector('[data-greet]'); if (!g) return; const hi = b.dataset.setlang === 'Hindi'; g.textContent = hi ? GREET_HI : GREET; g.lang = hi ? 'hi' : 'en'; }, true);
    // Edit response: the words in the green message can be changed in place
    document.addEventListener('click', e => { const b = e.target.closest('.s17 [data-edit17]'); if (!b) return; const p = b.parentNode.querySelector('[data-greet]'), on = !p.isContentEditable; b.setAttribute('aria-pressed', on); b.querySelector('span').textContent = on ? 'Save response' : 'Edit response'; if (on) { p.contentEditable = 'plaintext-only'; p.focus(); } else p.removeAttribute('contenteditable'); });

    return { 8: glass, 9: cards, 10: lav, 11: paint, 12: clock, 13: mead, 14: nite, 15: { ...nite, name: 'Morning glass' }, 16: { ...clock, name: 'Day clock' }, 17: chatty };
  };
})();
