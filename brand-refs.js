/* Brand options 8–10, each built from one reference: bubbles (Wabi), big flat cards edge to edge (Doco),
   deep green with soft light. Option 11 is white and grey with painted places (Cesta); its paintings are in assets/scenes.
   Option 12 is a warm glow turned green, with a dial of fine lines (<eq-dial>) and numbers in Doto.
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

  // the cards on Home: swipe, or drag with a mouse. The dots follow
  let car = null, moved = false; const near = c => Math.round(c.scrollLeft / 353);
  document.addEventListener('scroll', e => { const c = e.target; if (!c.matches || !c.matches('[data-car]')) return; const at = c.scrollLeft > c.scrollWidth - c.clientWidth - 4 ? 2 : near(c); c.nextElementSibling.querySelectorAll('i').forEach((d, i) => d.classList.toggle('on', i === at)); }, true);
  document.addEventListener('pointerdown', e => { moved = false; const c = e.pointerType === 'mouse' && e.target.closest('.slot [data-car]'); if (c) car = { c, x: e.clientX, from: c.scrollLeft, k: c.getBoundingClientRect().width / c.offsetWidth }; });
  document.addEventListener('pointermove', e => { if (!car) return; const d = (car.x - e.clientX) / car.k; if (Math.abs(d) > 6) moved = true; if (moved) { car.c.style.scrollSnapType = 'none'; car.c.scrollLeft = car.from + d; } });
  const letGo = () => { if (!car) return; const { c, from } = car, d = c.scrollLeft - from; car = null; if (!moved) return; const to = Math.max(0, Math.min(2, Math.round(from / 353) + (Math.abs(d) > 50 ? Math.sign(d) : 0))); c.scrollTo({ left: to * 353, behavior: reduce ? 'auto' : 'smooth' }); setTimeout(() => { c.style.scrollSnapType = ''; }, 500); };
  document.addEventListener('pointerup', letGo); document.addEventListener('pointercancel', letGo);
  document.addEventListener('click', e => { if (moved && e.target.closest('[data-car]')) { e.stopPropagation(); e.preventDefault(); } moved = false; }, true);

  // the slide button: tap it, or slide the circle across
  let sl = null, block = false;
  document.addEventListener('pointerdown', e => { block = false; const b = e.target.closest('.slot .slide'); if (b) sl = { b, x: e.clientX, k: b.getBoundingClientRect().width / b.offsetWidth, max: b.offsetWidth - 56, d: 0 }; });
  const knob = v => { sl.b.style.setProperty('--dx', `${v}px`); sl.b.style.setProperty('--p', v / sl.max); };
  document.addEventListener('pointermove', e => { if (!sl) return; sl.d = Math.max(0, Math.min(sl.max, (e.clientX - sl.x) / sl.k)); sl.b.classList.add('drag'); knob(sl.d); });
  const end = () => { if (!sl) return; const s = sl; s.b.classList.remove('drag'); if (s.d > s.max * .55) { knob(s.max); block = true; setTimeout(() => { block = false; s.b.click(); }, 180); } else { knob(0); block = s.d > 8; } sl = null; };
  document.addEventListener('pointerup', end); document.addEventListener('pointercancel', () => { if (sl) { knob(0); sl = null; } });
  document.addEventListener('click', e => { if (block && e.target.closest('.slide')) { e.stopPropagation(); e.preventDefault(); block = false; } }, true);

  /* <eq-dial>: 72 fine lines around the contact. mode ring: two short rings, then a pause, like a phone.
     call: the lines follow the voice, white for Equal and pale lime for Mom. still: at rest, with a slow light going round */
  class Dial extends HTMLElement {
    connectedCallback() {
      if (this.c) return; this.c = document.createElement('canvas'); this.c.setAttribute('aria-hidden', 'true'); this.replaceChildren(this.c);
      const w = this.w = parseFloat(this.style.width); this.c.width = this.c.height = w * 3; this.x = this.c.getContext('2d'); this.x.scale(3, 3); this.t = 0; this.l = 0; this.m = 0;
      this.quiet = !!this.closest('.mini') || reduce; this.draw(this.quiet ? .9 : 0);
      if (this.quiet) return; let last = performance.now(); const go = now => { if (!this.isConnected) return; const dt = Math.min(.05, (now - last) / 1000); last = now; if (this.offsetParent) { this.t += dt; this.draw(this.t); } requestAnimationFrame(go); }; requestAnimationFrame(go);
    }
    draw(t) {
      const { x, w } = this, mode = this.getAttribute('mode'), R = w / 2, mom = this.getAttribute('who') === 'mom', p = t % 4;
      const want = mode === 'ring' ? (p < .55 || (p > .8 && p < 1.35) ? 1 : 0) : mode === 'call' ? .35 + .65 * Math.abs(Math.sin(t * 2.3) * Math.sin(t * 5.1 + 1)) : 0;
      this.l += (want - this.l) * .14; this.m += ((mom ? 1 : 0) - this.m) * .08; x.clearRect(0, 0, w, w); x.lineWidth = 1.8; x.lineCap = 'round';
      for (let i = 0; i < 72; i++) {
        const a = i / 72 * 2 * Math.PI - Math.PI / 2, side = Math.abs(((i + 36) % 72) - 36) / 36, sweep = Math.pow(.5 + .5 * Math.cos(a - t * (mode === 'ring' ? 1.5 : .9)), 1.6);
        const v = this.l * (mode === 'call' ? .25 + .75 * Math.abs(Math.sin(side * 9 - t * 4.2) * Math.sin(side * 4 + t * 2.7)) : .75 + .25 * Math.sin(i * 1.7 + t * 22)), out = R - 15 + v * 13, inn = R - 27 - v * (mode === 'call' ? 4 : 0);
        x.strokeStyle = `rgba(255,255,${Math.round(255 - 110 * this.m)},${(.38 + .62 * Math.max(sweep, this.l * .9)).toFixed(3)})`;
        x.beginPath(); x.moveTo(R + Math.cos(a) * inn, R + Math.sin(a) * inn); x.lineTo(R + Math.cos(a) * out, R + Math.sin(a) * out); x.stroke();
      }
    }
  }
  customElements.define('eq-dial', Dial);

  window.BRAND_REFS = ({ $, $$, at, ty, ic, mark, pic, photo, audio, move, SPRING, GREET, HELLO, EXTRAS, RATE, momCard }) => {
    const img = (n, bg) => n === 'mom' ? '<img src="assets/brand/mom.webp" class="m" alt="" draggable="false">' : `<u style="background:${bg}"><img src="assets/people/${n}.webp" class="p" alt="" draggable="false"></u>`, go = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>', chev = (z, x = '') => go.replace('class="i"', `class="i" style="width:${z}px;height:${z}px;${x}"`), arrow = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    const flat = (bg, h = '') => `<u style="background:${bg}">${h}</u>`;
    // parts of the real app, placed by each option
    const P = {
      logo: (x, y) => `<div class="a logo f" style="${at(x, y)}gap:6px;${ty(25, 28, 500)}">${mark(26)}equal ai</div>`,
      trial: (x, y, w, h) => `<span class="a trial" style="${at(x, y, w, h)}line-height:${h}px"><span style="margin-right:7px">👑</span>7 Days Left</span>`,
      pager: y => `<span class="a f pg3" style="${at(181, y)}gap:6px"><i></i><i></i><i></i></span>`,
      search: (x, y, w, h) => `<span class="a f srch" style="${at(x, y, w, h)}gap:12px;padding-left:18px;${ty(17, 22)}">${ic('search', 18)}Search for names</span>`,
      more: (x, y, w, h) => `<span class="a f c srch rd" style="${at(x, y, w, h)}"><svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><circle cx="9" cy="3.500" r="1.500"/><circle cx="9" cy="9" r="1.500"/><circle cx="9" cy="14.500" r="1.500"/></svg></span>`,
      row: (x, y, w, h, av = `<span class="a f c av" style="${at(14, (h - 44) / 2, 44, 44)}">${mark(18)}</span>`) => `<div class="a row" style="${at(x, y, w, h)}">${av}<b class="a" style="${at(70, h / 2 - 22)}${ty(17, 22, 600)}">Equal AI</b><span class="a mu" style="${at(70, h / 2 + 2)}${ty(14, 20)}white-space:nowrap">Hear how I handle your top 3 picks.</span><span class="a mu" style="left:auto;right:16px;top:${h / 2 - 22}px;${ty(13, 18)}">12:55 PM</span><b class="a cnt" style="left:auto;right:16px;top:${h / 2 + 2}px">3</b></div>`,
      tab: (x, y, w, h) => { const s = (w - 10) / 2, p = (h - 10 - 40) / 2; return `<div class="a tab" style="${at(x, y, w, h)}"><i class="a sel" style="${at(5, 5, s, h - 10)}"></i>${[['on', ic('chat', 24), 'Chats'], ['', pic(24), 'You']].map(([c, i, l], n) => `<span class="a ${c}" style="${at(5 + n * s, 5, s, h - 10)}padding-top:${p}px"><span class="f c">${i}</span>${l}</span>`).join('')}</div>`; },
      equal: (x, y, z) => `<button class="a eqb f c press" type="button" data-equal aria-label="Equal" style="${at(x, y, z, z)}">${mark(z * .4)}</button>`,
      head: (h, p, wide, [s, l, w], x = 21, y = 22) => `<h2 class="a" style="${at(x, y, wide)}${ty(s, l, w)}">Never miss a call from your mom</h2><p class="a" style="${at(x, p, wide)}">Introduce Equal assistant to her.</p>`,
      call: (x, y, w, h, tail = '') => `<button class="a bcta press f c" type="button" data-to="pre" style="${at(x, y, w, h)}gap:8px;">${ic('phone', 16)}Call Mom${tail}</button>`,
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
        home: () => `${P.logo(20, 70)}${P.trial(261, 64, 116, 38)}<div class="a ban" style="${at(12, 122, 369, 226)}">${P.head(0, 102, 160, [21, 26, 600], 22, 28)}${P.call(22, 158, 124, 44)}${sphere(flat('#8CCBF2'), 341, 34, 15)}${sphere(flat('#A9B6F7'), 192, 196, 11)}${sphere(img('mom'), 270, 113, 78)}</div>${P.pager(364)}${P.search(12, 386, 305, 54)}${P.more(327, 386, 54, 54)}${P.row(4, 452, 385, 72, `<span class="a gb" style="${at(12, 14)}font-size:44px">${flat('#19A152', mark(1))}</span>`)}${P.tab(12, 750, 288, 68)}${P.equal(312, 750, 68)}`
      },
      orbit: { pre: `<eq-connect class="a" mode="loop" flat style="${at(70, 118, 253, 148.3)}"></eq-connect>`, call: `${bubbles('voice', 'voice8', 0, 0, 393, 250)}${sphere(img('mom'), 196.500, 160, 56, 'voice-ph')}` },
      art: '', open: true,
      enter(k, prev, s) { if (!prev) return; $$('.ttl,.card,.fullc,.ban,.bub', s).forEach((el, i) => move(el, [{ opacity: 0, transform: 'scale(.92)' }, { opacity: 1, transform: 'none' }], { duration: 640, delay: 40 + i * 50, easing: SPRING })); }
    };

    /* ---------- 9 · Big cards ---------- */
    const smile = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"><path d="M8.500 8v2M15.500 8v2M6.500 14c2.600 4.300 8.400 4.300 11 0"/></svg>', heart = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.300C5.500 15.900 3 12.700 3 9.200 3 6.500 5 4.500 7.500 4.500c1.800 0 3.500 1 4.500 2.800 1-1.800 2.700-2.800 4.500-2.800C19 4.500 21 6.500 21 9.200c0 3.500-2.500 6.700-9 11.100z"/></svg>', f = h => `<u>${h}</u>`;
    // Home has one card for each group of people: [who, line, button, its width, circles]
    const WHO = [
      ['mom', 'your mom', 'to her', 'Call Mom', 128, [[f(heart), 30, 28, 82], [f(smile), 32, 96, 46], [img('mom'), 50, 178, 64], [f(ic('phone')), 30, 262, 40], [f(mark(1)), 32, 312, 90]]],
      ['friends', 'your friends', 'to them', 'Select contact to call', 214, [[img('friend-a', '#BFE3D0'), 42, 56, 68], [img('friend-b', '#C9E4F0'), 50, 152, 60], [img('friend-c', '#D5E8B4'), 42, 248, 68], [f(ic('chat')), 26, 316, 34], [f(smile), 24, 332, 96]]],
      ['loved', 'your loved ones', 'to them', 'Select contact to call', 214, [[img('loved-a', '#C9E4F0'), 42, 98, 68], [img('loved-b', '#D5E8B4'), 50, 194, 60], [img('loved-c', '#BFE3D0'), 42, 290, 68], [f(heart), 26, 30, 34], [f(ic('phone')), 24, 16, 96]]]
    ];
    WHO.forEach(w => { SETS['nine-' + w[0]] = w[5]; });
    const card9 = ([k, who, to, btn, w]) => `<div class="ban"><h2 class="a" style="${at(20, 20, 300)}${ty(29, 33, 700)}">Never miss a call from ${who}</h2><p class="a" style="${at(20, 92, 300)}">Introduce Equal assistant ${to}.</p>${P.call(20, 124, w, 44).replace('Call Mom', btn)}${bubbles('float', 'nine-' + k, 0, 178, 345, 126, 'flat')}</div>`;
    SETS.flat9b = [[f(smile), 40, 70, 50], [img('mom'), 46, 164, 62], [f(heart), 33, 252, 44], [f(mark(1)), 38, 330, 66], [f(ic('phone')), 30, 8, 100]];
    const cards = {
      name: 'Big cards', bg: () => '', message: momCard(16, 561, 361), dock: '<i class="a dock9"></i>',
      own: {
        home: () => `${P.logo(20, 72)}${P.trial(249, 62, 136, 48)}<div class="a car9" data-car role="group" aria-label="Cards: Mom, friends, loved ones. Swipe to see the next" tabindex="0" style="${at(0, 124, 393, 304)}">${WHO.map(card9).join('')}</div>${P.pager(440).replace('<i>', '<i class="on">')}${P.search(8, 460, 313, 60)}${P.more(329, 460, 56, 60)}${P.row(8, 528, 377, 76)}${P.tab(57, 750, 196, 68)}${P.equal(267, 750, 68)}`,
        pre: () => `${P.x('home', 'fb')}<h2 class="a ttl" style="${at(20, 62, 300)}${ty(29, 33, 700)}">${P.TITLE}</h2><div class="a card" style="${at(8, 218, 377, 520)}"><span class="a photo" style="${at(16, 16, 96, 96)}"><img src="assets/brand/mom.webp" alt="Mom"></span><b class="a" style="${at(128, 34)}${ty(24, 30, 700)}letter-spacing:-.5px">Mom</b><span class="a mu" style="${at(128, 66)}${ty(16, 22)}">+91 98201 44562</span><p class="a" style="${at(20, 128, 337)}${ty(24, 33)}letter-spacing:-.5px">${GREET}</p><span class="a f mu" style="right:22px;top:336px;gap:16px">${ic('edit', 20)}${ic('mic', 20)}</span>${audio('0:10', `${at(12, 372, 353, 76)}position:absolute`)}${P.lang(12, 456, 353)}</div><button class="a cta press" type="button" data-to="call" style="${at(8, 746, 377, 68)}">Call Mom</button>`,
        yay: () => `${P.back('call', 'fb')}${P.prog}${P.x('home', 'fb')}<div class="a ban" style="${at(8, 114, 377, 326)}"><h2 class="a" style="${at(20, 20, 330)}${ty(25, 30, 700)}">${P.DONE}</h2><p class="a" style="${at(20, 122, 330)}${ty(16, 22)}">${P.SAID}</p>${bubbles('float', 'flat9b', 0, 188, 377, 138, 'flat')}</div>${audio('1:10', `${at(8, 448, 377, 104)}position:absolute`, 'The full call').replace('pl au', 'pl au fullc')}<div class="a card" style="${at(8, 560, 377, 178)}"></div><p class="a mu" style="${at(20, 578, 353)}${ty(16, 21)}text-align:center">How did the call with Mom go?</p><eq-rate style="${at(24, 638, 345, 58)}"></eq-rate><button class="a cta press" type="button" data-to="chat" style="${at(8, 746, 377, 68)}">Next</button>`
      },
      orbit: { pre: '', call: `<span class="a sq9" style="${at(140.5, 112, 112, 112)}"><i></i><i></i><i></i></span>${photo(140.5, 112, 112, 112)}` }, blocks: `<div class="a talk" data-talk role="log" aria-label="Conversation" tabindex="0" style="${at(8, 320, 377, 298)}"></div><button class="a late press f c" type="button" data-latest style="${at(144.5, 574, 104, 36)}">Latest${ic('down', 16)}</button>`, art: '',
      enter(k, prev, s) { if (prev) $$('.ban,.card,.fullc,.srch,.row,.bub', s).forEach((el, i) => move(el, [{ transform: 'translateY(60px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 620, delay: i * 60, easing: 'cubic-bezier(.2,.9,.2,1)' })); }
    };

    /* ---------- 10 · Green light ---------- */
    const lav = {
      name: 'Green light', cx: 'flat', bg: k => k === 'pre' ? '<div class="deep"></div>' : '',
      own: {
        home: () => `<span class="a f c lorb" style="${at(16, 60, 52, 52)}">${mark(24)}</span><b class="a" style="${at(80, 71)}${ty(23, 30, 600)}letter-spacing:-.5px">equal ai</b>${P.trial(253, 64, 124, 44)}<div class="a ban" style="${at(16, 130, 361, 204)}"><span class="a b10" aria-hidden="true" style="inset:0"><i></i><i></i><i></i><i></i></span>${P.head(0, 86, 190, [25, 30, 600], 22, 18)}${P.call(22, 142, 140, 46, chev(15))}<span class="a halo10" style="${at(228, 44, 116, 116)}">${pic(116)}</span></div>${P.pager(348)}${P.search(16, 374, 299, 54)}${P.more(323, 374, 54, 54)}${P.row(16, 440, 361, 80)}<div class="a dock" style="${at(16, 744, 361, 76)}"></div>${P.tab(20, 748, 270, 68)}${P.equal(309, 752, 60)}`,
        pre: () => `${P.x()}<h2 class="a ttl" style="${at(20, 108, 353)}${ty(32, 37, 600)}">${P.TITLE}</h2><span class="a halo10" style="${at(144.5, 292, 104, 104)}">${pic(104)}</span><div class="a card" style="${at(16, 440, 361, 288)}"><b class="a" style="${at(18, 14)}${ty(14, 18, 600)}">How I’ll greet her</b><span class="a f mu" style="right:18px;top:14px;gap:12px">${ic('edit', 18)}${ic('mic', 18)}</span><p class="a" style="${at(18, 44, 325)}${ty(16, 23)}">${GREET}</p>${audio('0:10', `${at(12, 148, 337, 72)}position:absolute`)}${P.lang(12, 230, 337)}</div><button class="a cta slide" type="button" data-to="call" style="${at(16, 744, 361, 64)}"><i>${arrow}</i>Call Mom</button>`
      },
      orbit: { pre: '', call: `<eq-orbit mode="call" light green style="${at(0, 0, 393, 250)}" x="196.500" y="154" r="46" rings="17" top="34" bottom="240"></eq-orbit>` },
      art: '', open: true,
      enter(k, prev, s) { if (!prev) return; $$('.ttl,.card,.fullc,.ban,.bub,.row', s).forEach((el, i) => move(el, [{ opacity: 0, transform: 'translateY(14px)', filter: 'blur(8px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 560, delay: 40 + i * 60 })); }
    };

    /* ---------- 11 · Painted places ---------- */
    const scene = (n, x, y, w) => `<img class="a pt11" src="assets/scenes/${n}.webp" alt="" draggable="false" style="${at(x, y, w)}">`;
    const paint = {
      name: 'Painted places', bg: () => '', message: momCard(16, 561, 361),
      own: {
        home: () => `${P.logo(20, 66)}${P.trial(265, 64, 112, 36)}<div class="a ban" style="${at(12, 116, 369, 392)}">${scene('house', 0, -14, 369)}<span class="a ph11" style="${at(146.5, 190, 76, 76)}">${pic(76)}</span><h2 class="a" style="${at(12, 276, 345)}${ty(22, 28, 600)}">Never miss a call from your mom</h2><p class="a" style="${at(12, 305, 345)}${ty(16, 22)}">Introduce Equal assistant to her.</p>${P.call(119.500, 336, 130, 44)}</div>${P.pager(520)}${P.search(12, 540, 309, 52)}${P.more(329, 540, 52, 52)}${P.row(12, 604, 369, 72)}<div class="a nav11" style="${at(0, 740, 393, 112)}"></div>${P.tab(36, 748, 220, 64)}${P.equal(286, 750, 60)}`,
        pre: () => `${P.x()}<h2 class="a ttl" style="${at(20, 62, 300)}${ty(26, 32, 600)}">${P.TITLE}</h2>
          <div class="a trip" style="${at(12, 178, 369, 192)}" role="img" aria-label="Equal connects to Mom"><i class="l11">${scene('city', -26, -58, 262)}</i><i class="r11">${scene('house', 150, -26, 262)}</i><s></s><span class="a f c eq11" style="${at(22, 28, 56, 56)}">${mark(24)}</span><span class="a ph11" style="${at(291, 28, 56, 56)}">${pic(56)}</span><span class="a f c go11" style="${at(163.500, 35, 42, 42)}">${ic('phone', 18)}</span><b class="a" style="${at(22, 142)}${ty(25, 32, 600)}">Equal</b><b class="a" style="left:auto;right:22px;top:142px;${ty(25, 32, 600)}">Mom</b></div>
          <div class="a card" style="${at(12, 380, 369, 326)}"><b class="a mu" style="${at(18, 16)}${ty(14, 20, 500)}">How I’ll greet her</b><span class="a f mu" style="right:18px;top:16px;gap:14px">${ic('edit', 18)}${ic('mic', 18)}</span><p class="a" style="${at(18, 46, 333)}${ty(18, 26)}">${GREET}</p>${audio('0:10', `${at(12, 178, 345, 76)}position:absolute`)}${P.lang(12, 266, 345)}</div>
          <button class="a cta press" type="button" data-to="call" style="${at(12, 754, 369, 56)}">Call Mom</button>`,
        yay: () => `<div class="a ban" style="${at(12, 112, 369, 300)}"><span class="a kt11" style="inset:0">${scene('kites', 14, -44, 341)}</span><h2 class="a ttl" style="${at(14, 198, 341)}${ty(23, 29, 600)}">${P.DONE}</h2></div>${P.back('call')}${P.prog}${P.x()}<p class="a card said" style="${at(12, 420, 369, 76)}padding:16px 18px;${ty(17, 22)}">${P.SAID}</p>${audio('1:10', `${at(12, 504, 369, 100)}position:absolute`, 'The full call').replace('pl au', 'pl au fullc')}${P.rate(620, 662)}<button class="a cta press" type="button" data-to="chat" style="${at(12, 754, 369, 56)}">Next</button>`
      },
      orbit: { pre: '', call: `<span class="a sky11" style="${at(0, 0, 393, 260)}">${scene('bridge', -14, -92, 421)}</span><span class="a rg11" style="${at(146.500, 122, 100, 100)}"><i></i><i></i></span><span class="a ph11" style="${at(146.500, 122, 100, 100)}">${pic(100)}</span>` },
      art: '',
      enter(k, prev, s) { if (!prev) return; $$('.pt11', s).forEach(el => move(el, [{ opacity: 0, filter: 'blur(10px)' }, { opacity: 1, filter: 'blur(0)' }], { duration: 1100 })); $$('.ttl,.card,.fullc,.srch,.row,.bub', s).forEach((el, i) => move(el, [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 560, delay: 80 + i * 50 })); }
    };

    /* ---------- 12 · Dot clock ---------- */
    // a dial of width w, centred at x, y, with Mom's photo of width z in it
    const dial = (mode, x, y, w, z) => `<eq-dial class="a" mode="${mode}" style="${at(x - w / 2, y - w / 2, w, w)}"></eq-dial><span class="a ph12" style="${at(x - z / 2, y - z / 2, z, z)}">${pic(z)}</span>`;
    // paper that has landed: the same places every time
    const paper = `<div class="a conf" aria-hidden="true" style="inset:0">${Array.from({ length: 90 }, (_, i) => { const u = rnd(i * 3 + 1), v = rnd(i * 5 + 2), X = u * 385, Y = 104 + v * 236; if ((Y > 222 && X > 40 && X < 350) || (Y < 212 && X > 128 && X < 262)) return ''; const k = Math.floor(rnd(i * 7 + 3) * 4), z = 5 + 5 * rnd(i + 9); return `<i class="c${k}" style="left:${(u * 385).toFixed(0)}px;top:${Y.toFixed(0)}px;width:${(k === 1 ? 2 : z).toFixed(1)}px;height:${(k === 1 ? z * 2.4 : z).toFixed(1)}px;rotate:${Math.round(rnd(i + 20) * 180)}deg;background:${['#0E7A3B', '#0B1F14', '#fff', '#E9FF6B', '#12A455'][i % 5]};--dl:${(rnd(i + 40) * .7).toFixed(2)}s;--dx:${Math.round(rnd(i + 60) * 60 - 30)}px"></i>`; }).join('')}</div>`;
    const clock = {
      name: 'Dot clock', bg: () => '<div class="heat"></div>', message: momCard(16, 561, 361),
      own: {
        home: () => `${P.logo(20, 66)}${P.trial(261, 62, 116, 40).replace('7 Days', '<b class="dt">7</b> Days')}${dial('still', 196.500, 224, 214, 112)}<h2 class="a hero" style="${at(24, 340, 345)}${ty(29, 34, 700)}">Never miss a call from your mom</h2><p class="a hero" style="${at(24, 414, 345)}${ty(17, 22)}">Introduce Equal assistant to her.</p>${P.call(116.500, 450, 160, 52)}${P.pager(518)}${P.search(16, 542, 299, 54)}${P.more(323, 542, 54, 54)}${P.row(16, 606, 361, 78).replace('12:55 PM', '<b class="dt">12:55 PM</b>')}${P.tab(16, 748, 284, 68)}${P.equal(309, 748, 68)}`,
        pre: () => `${P.x('home', 'fb').replace('left:333px', 'left:16px')}<button class="a lang f c" type="button" data-lang aria-haspopup="dialog" aria-label="Language" style="${at(205, 58, 172, 44)}gap:8px;${ty(15, 20, 500)}"><span data-langt>English, Hindi</span>${ic('down', 16)}</button><h2 class="a ttl" style="${at(20, 118, 353)}${ty(27, 33, 700)}">${P.TITLE}</h2>${dial('ring', 196.500, 340, 210, 108)}
          <div class="a card" style="${at(12, 462, 369, 278)}"><b class="a mu" style="${at(18, 16)}${ty(15, 20, 500)}">How I’ll greet her</b><span class="a f" style="right:18px;top:16px;gap:14px">${ic('edit', 18)}${ic('mic', 18)}</span><p class="a" style="${at(18, 44, 333)}${ty(19, 26, 600)}">${GREET}</p>${audio('0:10', `${at(12, 188, 345, 78)}position:absolute`)}</div><button class="a cta press" type="button" data-to="call" style="${at(12, 752, 369, 58)}">Call Mom</button>`,
        yay: () => `${paper}${P.back('call')}${P.prog}${P.x()}<span class="a f c ok12" style="${at(160.500, 134, 72, 72)}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4.500 4.500L19 7"/></svg></span><h2 class="a ttl" style="${at(20, 238, 353)}${ty(25, 31, 700)}">${P.DONE}</h2><p class="a card said" style="${at(12, 352, 369, 76)}padding:16px 18px;${ty(17, 22, 500)}">${P.SAID}</p>${audio('1:10', `${at(12, 438, 369, 148)}position:absolute`, 'The full call').replace('pl au', 'pl au fullc')}${P.rate(606, 652)}<button class="a cta press" type="button" data-to="chat" style="${at(12, 752, 369, 58)}">Next</button>`
      },
      sep: ' ', orbit: { pre: '', call: dial('call', 196.500, 146, 176, 92) }, dock: '<i class="a dock12"></i>', art: '',
      enter(k, prev, s) { if (!prev) return; $$('.ttl,.hero,.card,.fullc,.srch,.row,.bub,.mcard', s).forEach((el, i) => move(el, [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 40 + i * 50 })); }
    };

    /* ---------- 13 · Soft meadow ---------- */
    // a five-petal flower with paper grain, in two colours; the contact or the logo sits in the middle
    // colours and grain live in one drawing on the page, so hidden screens and thumbnails can use them too
    const lg = (id, a, b, c = '') => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="40" y1="20" x2="160" y2="185"><stop stop-color="${a}"/>${c}<stop offset="1" stop-color="${b}"/></linearGradient>`;
    document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>${lg('fl-g', '#D9F2B8', '#6FBE86')}${lg('fl-b', '#D5EBF7', '#83BCD9')}<linearGradient id="ln14" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#E9FFC9" stop-opacity=".95"/><stop offset=".5" stop-color="#6FD08A" stop-opacity=".75"/><stop offset="1" stop-color="#2E9C5C" stop-opacity=".8"/></linearGradient><filter id="grain13" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.6 1.05"/><feComposite in2="SourceGraphic" operator="in" result="n"/><feBlend in="n" in2="SourceGraphic" mode="soft-light"/></filter></defs></svg>`);
    const flower = (z, c) => `<svg viewBox="0 0 200 200" width="${z}" height="${z}" aria-hidden="true"><g fill="url(#fl-${c})" filter="url(#grain13)"><circle cx="100" cy="100" r="56"/>${[0, 1, 2, 3, 4].map(i => { const t = (i * 72 - 90) * Math.PI / 180; return `<circle cx="${(100 + 52 * Math.cos(t)).toFixed(1)}" cy="${(100 + 52 * Math.sin(t)).toFixed(1)}" r="45"/>`; }).join('')}</g></svg>`;
    const bloom = (x, y, z, k, mid, w, c = '') => `<span class="a bl13 ${c}" style="${at(x - z / 2, y - z / 2, z, z)}"><i>${flower(z, k)}</i><span class="a f c" style="${at((z - w) / 2, (z - w) / 2, w, w)}">${mid}</span></span>`;
    const it = s => s.replace('your mom', '<em>your mom</em>').replace('Equal to Mom', 'Equal to <em>Mom</em>').replace('me to Mom', 'me to <em>Mom</em>');
    const mead = {
      name: 'Soft meadow', sep: ' ', message: momCard(16, 561, 361),
      bg: k => k === 'home' ? '<div class="sky13"></div>' : `<div class="mist m-${k}"><i></i><i></i><i></i></div>`,
      own: {
        home: () => `${P.logo(20, 66)}${P.trial(265, 64, 112, 36)}<h2 class="a sf" style="${at(20, 122, 353)}${ty(32, 41, 400)}">${it('Never miss a call from your mom')}</h2><p class="a mu ce" style="${at(20, 212, 353)}${ty(16, 22)}">Introduce Equal assistant to her.</p>${bloom(196.500, 324, 168, 'g', pic(92), 92)}${P.call(121.500, 414, 150, 50)}${P.pager(478)}
          <div class="a gl13" style="${at(12, 500, 369, 172)}">${P.search(12, 12, 281, 52)}${P.more(305, 12, 52, 52)}${P.row(12, 76, 345, 84)}</div><div class="a nav13" style="${at(0, 742, 393, 110)}"></div>${P.tab(36, 750, 220, 62)}${P.equal(290, 752, 58)}`,
        pre: () => `${P.x('home', 'fb')}<h2 class="a sf" style="${at(20, 112, 353)}${ty(27, 36, 400)}">${it(P.TITLE)}</h2>${bloom(242, 334, 190, 'g', pic(104), 104, 'mo')}${bloom(116, 352, 120, 'b', mark(28), 60, 'eq')}
          <b class="a mu ce" style="${at(20, 446, 353)}${ty(14, 20, 500)}">How I’ll greet her</b><p class="a ce" style="${at(28, 470, 337)}${ty(16, 23)}">${GREET}</p>
          <div class="pl bell" data-secs="0:10" data-rest="0:00" data-pre="0" style="${at(20, 574, 353, 158)}position:absolute"><span class="wave" aria-hidden="true">${Array.from({ length: 33 }, (_, i) => `<i style="height:${Math.round(10 + 66 * Math.exp(-Math.pow((i - 16) / 7.2, 2)))}px"></i>`).join('')}</span><span class="ts"><span class="pt">0:00</span><span>0:10</span></span><button class="pb press" type="button" data-play aria-label="Play, 0:10">${ic('play')}</button><span class="a f c pi13" style="${at(8, 104, 108, 44)}gap:18px">${ic('edit', 18)}${ic('mic', 18)}</span><button class="a pi13 f c" type="button" data-lang aria-haspopup="dialog" aria-label="Language" style="${at(218, 104, 135, 44)}gap:6px;${ty(14, 18, 500)}"><span data-langt>English, Hindi</span>${ic('down', 15)}</button></div>
          <button class="a cta press" type="button" data-to="call" style="${at(20, 752, 353, 58)}">Call Mom</button>`,
        yay: () => `${P.back('call', 'fb')}${P.prog}${P.x('home', 'fb')}<h2 class="a sf" style="${at(20, 122, 353)}${ty(25, 34, 400)}">${it(P.DONE)}</h2><p class="a card said ce" style="${at(20, 238, 353, 76)}padding:16px 18px;${ty(16, 22)}">${P.SAID}</p>
          <div class="pl disc" data-secs="1:10" data-rest="0:00" data-pre="0" data-keep style="${at(83.500, 330, 226, 226)}position:absolute"><span class="wave" aria-hidden="true">${Array.from({ length: 60 }, (_, i) => `<i style="transform:rotate(${i * 6}deg) translateY(-99px)"></i>`).join('')}</span><b>The full call</b><button class="pb press" type="button" data-play aria-label="Play, 1:10">${ic('play')}</button><span class="ts"><span class="pt">0:00</span><s>/</s><span>1:10</span></span></div>
          ${P.rate(584, 624)}<button class="a cta press" type="button" data-to="chat" style="${at(20, 752, 353, 58)}">Next</button>`
      },
      orbit: { pre: '', call: bloom(196.500, 180, 150, 'g', pic(84), 84) }, art: '',
      enter(k, prev, s) { if (!prev) return; $$('.sf,.ce,.card,.gl13,.bell,.disc,.bub,.mcard', s).forEach((el, i) => move(el, [{ opacity: 0, filter: 'blur(8px)', transform: 'translateY(12px)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }], { duration: 700, delay: 40 + i * 60 })); $$('.bl13', s).forEach((el, i) => move(el, [{ scale: .5, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 900, delay: 60 + i * 120, easing: SPRING })); }
    };

    /* ---------- 14 · Night glass ---------- */
    const go14 = `<i class="f c">${arrow}</i>`;
    const nite = {
      name: 'Night glass', message: momCard(16, 561, 361), bg: k => `<div class="leaf l-${k}"></div>`,
      own: {
        home: () => `<div class="a gs14" style="${at(16, 62, 361, 56)}"></div>${P.logo(34, 76)}${P.trial(249, 73, 116, 34)}<h2 class="a hv" style="${at(22, 148, 350)}${ty(41, 43, 800)}">Never miss a call from your mom</h2><p class="a mu" style="${at(22, 244, 340)}${ty(18, 25)}">Introduce Equal assistant to her.</p>
          <div class="a gs14 big" style="${at(16, 296, 361, 112)}"><span class="a ph14" style="${at(18, 18, 76, 76)}">${pic(76)}</span><b class="a" style="${at(112, 34)}${ty(25, 44, 700)}">Mom</b>${P.call(205, 30, 134, 52)}</div>${P.pager(424)}${P.search(16, 448, 291, 60)}${P.more(317, 448, 60, 60)}${P.row(16, 518, 361, 92)}<div class="a nav14" style="${at(0, 742, 393, 110)}"></div>${P.tab(36, 750, 220, 62)}${P.equal(290, 752, 58)}`,
        pre: () => `${P.x('home', 'fb')}<h2 class="a hv" style="${at(22, 62, 300)}${ty(32, 35, 800)}">${P.TITLE}</h2>
          <div class="a card" style="${at(16, 222, 361, 452)}"><svg class="a ln14" width="60" height="330" viewBox="0 0 60 330" aria-hidden="true" style="left:18px;top:22px"><path fill="url(#ln14)" d="M30 0a30 30 0 0 1 14 56.500c-7 4-10 10-10 20v64c0 10 3 15 9 19a26 26 0 0 1 0 43c-6 4-9 9-9 19v26c0 10 3 16 10 20a30 30 0 1 1-28 0c7-4 10-10 10-20v-26c0-10-3-15-9-19a26 26 0 0 1 0-43c6-4 9-9 9-19v-64c0-10-3-16-10-20A30 30 0 0 1 30 0z"/></svg><i class="a dr14"></i><span class="a f c" style="${at(18, 22, 60, 60)}color:#0C2417">${mark(26)}</span><span class="a f c" style="${at(18, 172, 60, 60)}color:#0C2417">${ic('spk', 22)}</span><span class="a ph14" style="${at(23, 289, 50, 50)}">${pic(50)}</span>
            <b class="a" style="${at(96, 22)}${ty(19, 26, 700)}">How I’ll greet her</b><span class="a f mu" style="right:20px;top:26px;gap:14px">${ic('edit', 18)}${ic('mic', 18)}</span><p class="a mu" style="${at(96, 52, 246)}${ty(15, 21)}">${GREET}</p>${audio('0:10', `${at(92, 170, 253, 72)}position:absolute`)}<b class="a" style="${at(96, 290)}${ty(21, 26, 700)}">Mom</b><span class="a mu" style="${at(96, 317)}${ty(15, 20)}">+91 98201 44562</span>${P.lang(16, 386, 329)}<i class="a sp14"></i></div>
          <button class="a cta press" type="button" data-to="call" style="${at(16, 748, 361, 62)}">Call Mom${go14}</button>`,
        yay: () => `${P.back('call', 'fb')}${P.prog}${P.x('home', 'fb')}<span class="a f c ti14" style="${at(156.500, 120, 80, 80)}"><i class="f c"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.500 12.500l4 4L18.500 8"/></svg></i></span><h2 class="a hv ce" style="${at(16, 220, 361)}${ty(30, 34, 800)}">${P.DONE}</h2><p class="a card said" style="${at(16, 342, 361, 80)}padding:18px 26px;${ty(17, 22)}">${P.SAID}</p>${audio('1:10', `${at(16, 432, 361, 128)}position:absolute`, 'The full call').replace('pl au', 'pl au fullc')}${P.rate(586, 626)}<button class="a cta press" type="button" data-to="chat" style="${at(16, 748, 361, 62)}">Next${go14}</button>`
      },
      orbit: { pre: '', call: `<span class="a gw14" style="${at(116.500, 88, 160, 160)}"><i></i><i></i></span><span class="a ph14 lg" style="${at(141.500, 114, 110, 110)}">${pic(110)}</span>` }, dock: '<i class="a dock14"></i>', art: '',
      enter(k, prev, s) { if (!prev) return; $$('.hv,.gs14,.card,.fullc,.srch,.row,.bub,.mcard,.ti14', s).forEach((el, i) => move(el, [{ opacity: 0, transform: 'perspective(900px) translate3d(0,24px,-90px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: 40 + i * 55, easing: 'cubic-bezier(.2,.8,.2,1)' })); }
    };
    return { 8: glass, 9: cards, 10: lav, 11: paint, 12: clock, 13: mead, 14: nite };
  };
})();
