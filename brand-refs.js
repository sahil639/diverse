/* Brand options 8–10, each built from one reference: glass bubbles (Wabi), big flat cards edge to edge (Doco),
   lavender with a glowing shape. The contents are always the app's own; only layout, style and motion change.
   Two parts move here: <eq-bubbles> (things in circles you can push) and <eq-glow> (a stack of light that follows the voice). */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, live = new Set(), TAU = Math.PI * 2;
  const c01 = v => Math.max(0, Math.min(1, v)), soft = v => { v = c01(v); return v * v * (3 - 2 * v); }, rnd = i => { const s = Math.sin(i * 91.7 + 4.3) * 43758.5453; return s - Math.floor(s); };
  const level = t => c01(.5 + .3 * Math.sin(t * 9.700) + .22 * Math.sin(t * 15.300 + 1.300) + .16 * Math.sin(t * 4.300));
  const SETS = {}; window.EQ_SETS = SETS;

  /* mode  stream  bubbles rise from the Equal orb, around the contact
           voice   small bubbles leave the contact as they speak, and come in when Equal speaks
           pile    they fall, stack up, and can be thrown. A rating drops in its own bubble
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
    stream(dt, t) {
      const n = this.b.length, L = 15; for (const b of this.b) {
        const q = t / L + b.i / n + .5, u = q % 1, turn = Math.floor(q), k = turn * 31 + b.i, side = (rnd(k) * 2 - 1), grow = soft(u / .4); b.pop += dt; if (b.turn !== turn) { b.turn = turn; b.pop = 9; }
        b.x = 196.500 + side * (24 + 190 * Math.pow(u, .85)) + Math.sin(t * .7 + k) * 7; b.y = 236 - 290 * Math.pow(u, 1.080) + Math.cos(t * .9 + k) * 4; const gone = c01(b.pop / .25); this.put(b, (.16 + .84 * grow) * (b.pop < 1 ? 1 + gone * .35 : 1), soft(u / .06) * (b.pop < 9 ? 1 - gone : 1)); if (b.pop >= 9) b.pop = 9; else b.pop = Math.min(b.pop, 8);
      }
    }
    voice(dt, t) {
      const mom = this.getAttribute('who') === 'mom', held = !this.mini && this.closest('.scr').querySelector('.held'), l = this.calm ? .6 : level(t), ph = this.parentNode.querySelector('.voice-ph'); this.out = (this.out ?? (mom ? 1 : 0)) + ((mom && !held ? 1 : 0) - (this.out ?? 0)) * Math.min(1, dt * 3);
      this.ph = (this.ph || 0) + dt * (mom && !held ? .24 : -.24); if (ph) ph.style.transform = `scale(${(1 + .05 * l * this.out).toFixed(3)})`; this.classList.toggle('by-mom', mom && !held);
      for (const b of this.b) { const u = ((this.ph + (this.calm ? .3 : 0) + b.i / this.b.length) % 1 + 1) % 1, a = (b.i * 137.500 + 20) * Math.PI / 180, R = 40 + 104 * u; b.x = 196.500 + Math.cos(a) * R * 1.250; b.y = 160 + Math.sin(a) * R * .62 + Math.sin(t * 1.300 + b.i) * 3; this.put(b, (.55 + .6 * l) * (1.100 - .5 * u), soft(u / .16) * soft((1 - u) / .35)); }
    }
    float(dt, t) { this.move(dt, 0, b => { b.vx += ((b.hx + Math.sin(t * .6 + b.i * 2) * 5 - b.x) * 22 - b.vx * 2.600) * dt; b.vy += ((b.hy + Math.cos(t * .5 + b.i * 1.700) * 6 - b.y) * 22 - b.vy * 2.600) * dt; }); }
    pile(dt) {
      const on = this.closest('.scr').querySelector('[data-rate][aria-pressed=true]'), rate = on ? +on.dataset.rate : 0; if (rate !== this.rate) { this.rate = rate; if (this.x) { this.x.el.remove(); this.b = this.b.filter(b => b !== this.x); this.x = null; } if (rate) { this.x = this.add([`<em>${on.dataset.em || on.textContent}</em>`, 34, 40 + rate * 46, -60], this.b.length); this.b.push(this.x); } this.fresh = false; }
      if (this.calm) { if (!this.fresh) { for (let i = 0; i < 260; i++) this.move(.016, 1500); this.fresh = true; } return; } this.move(dt, 1500);
    }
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
  document.addEventListener('pointerdown', e => { const el = e.target.closest('eq-bubbles>span'), f = el && find(el); if (!f || f[0].calm) return; const [o, b] = f; if (o.mode === 'stream') { if (b.pop >= 9) b.pop = 0; return; } if (o.mode === 'voice') return; const [x, y] = point(o, e); grab = o; o.grab = { b, x, y }; });
  document.addEventListener('pointermove', e => { if (grab) [grab.grab.x, grab.grab.y] = point(grab, e); }); ['pointerup', 'pointercancel'].forEach(n => document.addEventListener(n, () => { if (grab) { grab.grab = null; grab = null; } }));

  /* a stack of light: rings that join into one body. It follows who is speaking */
  class Glow extends HTMLElement {
    connectedCallback() { this.mode = this.getAttribute('mode'); this.mini = !!this.closest('.mini'); this.calm = this.mini || reduce; this.t = this.calm ? 4 : 0; this.w = 0; this.amp = .6; this.mix = 0; this.ph = 1; this.innerHTML = '<canvas class="gs"></canvas><canvas class="gc"></canvas>'; this.cv = [...this.children]; this.setAttribute('aria-hidden', 'true'); live.add(this); }
    disconnectedCallback() { live.delete(this); }
    frame(dt) {
      const w = this.clientWidth, h = this.clientHeight, who = this.getAttribute('who'), held = !this.mini && this.mode === 'voice' && this.closest('.scr').querySelector('.held'); if (!w) return; if (this.calm && this.key === who && this.w === w) return; this.key = who; const D = this.mini ? .5 : 1; if (w !== this.w) { this.w = w; this.cv.forEach((c, i) => { c.width = w * D * (i ? 2 : 1); c.height = h * D * (i ? 2 : 1); }); }
      if (!this.calm) this.t += dt; const t = this.t, talk = this.mode === 'voice', k = this.calm ? 1 : Math.min(1, dt * 4), goal = held ? 1 : talk ? .35 + .65 * level(t) : .6 + .2 * Math.sin(t * .9); this.amp += (goal - this.amp) * (this.calm ? 1 : Math.min(1, dt * 10)); this.mix += ((who === 'mom' && !held ? 1 : 0) - this.mix) * k; this.ph += dt * (talk ? (who === 'mom' && !held ? 3.200 : -3.200) : .9);
      const half = u => { const rise = this.mode === 'rise', body = rise ? -.34 + 1.340 * Math.pow(u, .55) : .98 * Math.pow(1 - Math.pow(Math.abs(2 * u - 1), 1.700), .8) - .1, d = rise ? u : Math.abs(u - .5) * 1.500, s = Math.sin(d * (rise ? 30 : 23) - this.ph), rip = (s > 0 ? Math.pow(s, .7) : -Math.pow(-s, 1.400)) * (rise ? .34 * (1 - .45 * u) : .3); return Math.max(0, body * (talk ? .5 + .55 * this.amp : .92) + rip * (.45 + .75 * this.amp)) * w / 2 * .84; };
      const mixc = (a, b) => { const f = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)), A = f(a), B = f(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * this.mix))})`; };
      this.cv.forEach((cv, n) => {
        const c = cv.getContext('2d'), q = D * (n ? 2 : 1); c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, w, h); const g = c.createLinearGradient(0, 0, w, 0), core = mixc('#D9FFE9', '#E4F4FF'), in1 = mixc('#4BE3B0', '#5CC8FF'), in2 = mixc('#3FA9F5', '#4F7BFF'), edge = '#6A3FE8';
        [[0, edge], [.14, edge], [.27, in2], [.4, in1], [.5, core], [.6, in1], [.73, in2], [.86, edge], [1, edge]].forEach(([o, x]) => g.addColorStop(o, x)); c.fillStyle = g; c.beginPath(); const N = Math.round(h / 3); for (let i = 0; i <= N; i++) c.lineTo(w / 2 - half(i / N), i / N * h); for (let i = N; i >= 0; i--) c.lineTo(w / 2 + half(i / N), i / N * h); c.closePath(); c.fill();
      });
    }
  }
  customElements.define('eq-glow', Glow);
  let last = performance.now(); requestAnimationFrame(function tick(now) { const dt = Math.max(0, Math.min(.1, (now - last) / 1000)); last = now; live.forEach(o => o.frame(dt)); requestAnimationFrame(tick); });

  // the slide button: tap it, or slide the circle across
  let sl = null, block = false;
  document.addEventListener('pointerdown', e => { block = false; const b = e.target.closest('.slot .slide'); if (b) sl = { b, x: e.clientX, k: b.getBoundingClientRect().width / b.offsetWidth, max: b.offsetWidth - 56, d: 0 }; });
  const knob = v => { sl.b.style.setProperty('--dx', `${v}px`); sl.b.style.setProperty('--p', v / sl.max); };
  document.addEventListener('pointermove', e => { if (!sl) return; sl.d = Math.max(0, Math.min(sl.max, (e.clientX - sl.x) / sl.k)); sl.b.classList.add('drag'); knob(sl.d); });
  const end = () => { if (!sl) return; const s = sl; s.b.classList.remove('drag'); if (s.d > s.max * .55) { knob(s.max); block = true; setTimeout(() => { block = false; s.b.click(); }, 180); } else { knob(0); block = s.d > 8; } sl = null; };
  document.addEventListener('pointerup', end); document.addEventListener('pointercancel', () => { if (sl) { knob(0); sl = null; } });
  document.addEventListener('click', e => { if (block && e.target.closest('.slide')) { e.stopPropagation(); e.preventDefault(); block = false; } }, true);

  window.BRAND_REFS = ({ $, $$, at, ty, ic, mark, pic, photo, audio, move, SPRING, GREET, HELLO, EXTRAS, RATE }) => {
    const img = (n, bg = '') => `<img src="${n === 'mom' ? 'assets/brand/mom.webp' : `assets/people/${n}.jpg`}" class="${n === 'mom' ? 'm' : ''}" alt="" draggable="false" style="${bg}">`, go = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>', chev = (z, x = '') => go.replace('class="i"', `class="i" style="width:${z}px;height:${z}px;${x}"`), arrow = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    const icon = (n, bg) => `<u style="background:${bg}">${ic(n)}</u>`, logo = bg => `<u style="background:${bg}">${mark(1)}</u>`, tint = (a, b, c) => `<u style="background:radial-gradient(circle at 30% 25%,${a},transparent 60%),radial-gradient(circle at 75% 70%,${b},transparent 60%),${c}"></u>`;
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
    const bubbles = (mode, set, x, y, w, h, o = '') => `<eq-bubbles class="a" mode="${mode}" set="${set}" ${o} style="${at(x, y, w, h)}"></eq-bubbles>`, sphere = (html, x, y, r, c = '') => `<span class="a gb ${c}" style="${at(x - r, y - r)}font-size:${2 * r}px">${html}</span>`, tag = (x, y, w) => `<span class="a f gtag" style="${at(x, y, w, 34)}">${pic(24)}Mom</span>`;

    /* ---------- 8 · Glass bubbles ---------- */
    const S = [img('loved-1'), icon('phone', 'linear-gradient(#6FB6FF,#2A63E8)'), tint('#B9F6E4', '#8FA4FF', '#5CC2F2'), img('friend-1'), logo('linear-gradient(#5CE08C,#00903A)'), img('loved-2'), tint('#E3D6FF', '#7FE0E8', '#8D8BF5'), icon('chat', 'linear-gradient(#59D9C9,#0B7F92)'), img('friend-2'), tint('#C9FFD6', '#4FC3F7', '#42B88A'), icon('mic', 'linear-gradient(#8B8CFF,#3E33B8)')];
    SETS.stream8 = S.concat(S.slice(1, 7)).map((h, i) => [h, 15 + 23 * rnd(i * 3 + 2)]);
    SETS.voice8 = Array.from({ length: 14 }, (_, i) => ['<u class="v"></u>', 7 + 9 * rnd(i + 5)]);
    SETS.pile8 = [[img('mom'), 47, 180, 40], [S[4], 37, 80, 20], [`<u style="background:linear-gradient(#7CC8FF,#3E6DF0)">${'<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 20.300C5.500 15.900 3 12.700 3 9.200 3 6.500 5 4.500 7.500 4.500c1.800 0 3.500 1 4.500 2.800 1-1.800 2.700-2.800 4.500-2.800C19 4.500 21 6.500 21 9.200c0 3.500-2.500 6.700-9 11.100z"/></svg>'}</u>`, 31, 270, 10], [S[1], 29, 310, -60], [S[6], 25, 130, -70], [S[7], 27, 40, -80], [S[2], 20, 230, -90], [S[9], 17, 150, -120]];
    const glass = {
      name: 'Glass bubbles', cx: 'flat', bg: () => '',
      own: {
        home: () => `${P.logo(20, 70)}${P.trial(261, 64, 116, 38)}<div class="a ban" style="${at(12, 122, 369, 226)}">${P.head(0, 118, 168, [25, 30, 600], 22, 20)}${P.call(22, 166, 124, 44)}${sphere(S[2], 341, 34, 15)}${sphere(S[6], 192, 190, 11)}${sphere(img('mom'), 270, 104, 76)}${tag(227, 164, 86)}</div>${P.pager(364)}${P.search(12, 386, 305, 54)}${P.more(327, 386, 54, 54)}${P.row(4, 452, 385, 72, `<span class="a gb" style="${at(12, 14)}font-size:44px">${S[4]}</span>`)}${P.tab(12, 750, 288, 68)}${P.equal(312, 750, 68)}`
      },
      orbit: { pre: `${bubbles('stream', 'stream8', 0, 0, 393, 290)}${sphere(img('mom'), 196.500, 138, 58, 'top')}${sphere(logo('radial-gradient(circle at 50% 20%,#fff,#DDF8E8 55%,#9FE8C4)'), 196.500, 236, 34, 'top eqo')}`, call: `${bubbles('voice', 'voice8', 0, 0, 393, 250)}${sphere(img('mom'), 196.500, 160, 56, 'voice-ph')}` },
      art: bubbles('pile', 'pile8', 0, 0, 353, 204),
      enter(k, prev, s) { if (!prev) return; $$('.ttl,.card,.fullc,.ban,.bub', s).forEach((el, i) => move(el, [{ opacity: 0, transform: 'scale(.92)' }, { opacity: 1, transform: 'none' }], { duration: 640, delay: 40 + i * 50, easing: SPRING })); $$('.gb.top', s).forEach((el, i) => move(el, [{ scale: 0 }, { scale: 1 }], { duration: 800, delay: 120 + i * 140, easing: SPRING })); },
      diff: ['Off-white and very clean, with bold black type. All the colour lives inside glass bubbles.', 'One large card, with Mom inside a big glass bubble and her name on a small glass label.', 'On Pre-call, bubbles rise out of the Equal orb. On the call, small bubbles leave Mom as she speaks and come in as Equal speaks.', 'Tap a rising bubble to pop it. Throw the bubbles on the Celebration screen. Rate the call and that face drops into the pile.']
    };

    /* ---------- 9 · Big cards ---------- */
    const smile = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"><path d="M8.500 8v2M15.500 8v2M6.500 14c2.600 4.300 8.400 4.300 11 0"/></svg>', heart = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.300C5.500 15.900 3 12.700 3 9.200 3 6.500 5 4.500 7.500 4.500c1.800 0 3.500 1 4.500 2.800 1-1.800 2.700-2.800 4.500-2.800C19 4.500 21 6.500 21 9.200c0 3.500-2.500 6.700-9 11.100z"/></svg>', f = h => `<u>${h}</u>`;
    SETS.flat9 = [[img('mom'), 54, 142, 72], [f(smile), 43, 246, 50], [f(ic('phone')), 36, 336, 34], [f(heart), 36, 36, 96], [f(mark(1)), 43, 82, 170], [f(ic('chat')), 40, 184, 172], [f(ic('mic')), 36, 270, 134], [f(ic('spk')), 40, 350, 122]];
    SETS.flat9b = [[f(smile), 40, 70, 50], [img('mom'), 46, 164, 62], [f(heart), 33, 252, 44], [f(mark(1)), 38, 330, 66], [f(ic('phone')), 30, 8, 100]];
    const cards = {
      name: 'Big cards', bg: () => '',
      own: {
        home: () => `${P.logo(20, 72)}${P.trial(249, 62, 136, 48)}<div class="a ban" style="${at(8, 124, 377, 398)}">${P.head(0, 104, 310, [33, 37, 700], 20, 22)}${P.call(20, 140, 128, 44)}${bubbles('float', 'flat9', 0, 190, 377, 208, 'flat')}${P.pager(0).replace('left:181px;top:0px', 'left:auto;right:22px;top:30px')}</div>${P.search(8, 530, 313, 60)}${P.more(329, 530, 56, 60)}${P.row(8, 598, 377, 76)}${P.tab(57, 750, 196, 68)}${P.equal(267, 750, 68)}`,
        pre: () => `${P.x('home', 'fb')}<h2 class="a ttl" style="${at(20, 62, 300)}${ty(29, 33, 700)}">${P.TITLE}</h2><div class="a card" style="${at(8, 218, 377, 520)}"><span class="a chipx" style="${at(16, 16, 148, 40)}">How I’ll greet her</span>${photo(237, 16, 124, 124)}<span class="a f mu" style="left:20px;top:78px;gap:14px">${ic('edit', 20)}${ic('mic', 20)}</span><p class="a" style="${at(20, 166, 337)}${ty(24, 33)}letter-spacing:-.5px">${GREET}</p>${audio('0:10', `${at(12, 372, 353, 76)}position:absolute`)}${P.lang(12, 456, 353)}</div><button class="a cta press" type="button" data-to="call" style="${at(8, 746, 377, 68)}">Call Mom</button>`,
        yay: () => `${P.back('call', 'fb')}${P.prog}${P.x('home', 'fb')}<div class="a ban" style="${at(8, 114, 377, 326)}"><h2 class="a" style="${at(20, 20, 330)}${ty(25, 30, 700)}">${P.DONE}</h2><p class="a" style="${at(20, 122, 330)}${ty(16, 22)}">${P.SAID}</p>${bubbles('float', 'flat9b', 0, 188, 377, 138, 'flat')}</div>${audio('1:10', `${at(8, 448, 377, 104)}position:absolute`, 'The full call').replace('pl au', 'pl au fullc')}<div class="a card" style="${at(8, 560, 377, 178)}"></div>${P.rate(588, 636)}<button class="a cta press" type="button" data-to="chat" style="${at(8, 746, 377, 68)}">Next</button>`
      },
      orbit: { pre: '', call: `<span class="a sq9" style="${at(140.5, 112, 112, 112)}"><i></i><i></i><i></i></span>${photo(140.5, 112, 112, 112)}` }, blocks: `<div class="a talk" data-talk role="log" aria-label="Conversation" tabindex="0" style="${at(8, 320, 377, 298)}"></div><button class="a late press f c" type="button" data-latest style="${at(144.5, 574, 104, 36)}">Latest${ic('down', 16)}</button>`, art: '',
      enter(k, prev, s) { if (prev) $$('.ban,.card,.fullc,.srch,.row,.bub', s).forEach((el, i) => move(el, [{ transform: 'translateY(60px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 620, delay: i * 60, easing: 'cubic-bezier(.2,.9,.2,1)' })); },
      diff: ['Warm grey page, white cards and one flat green. Cards run almost edge to edge, with thin gaps and very round corners.', 'A banner twice as tall, with a large tight headline and a field of soft discs around Mom.', 'On the call, every turn adds a new card. The one speaking opens up, green for Equal and white for Mom, then folds down as the next one arrives.', 'Scroll back through the conversation while the call goes on. Push or throw the discs in the banner and they drift back.']
    };

    /* ---------- 10 · Lavender light ---------- */
    const glow = (mode, x, y, w, h) => `<eq-glow class="a g-${mode}" mode="${mode}" style="${at(x, y, w, h)}"></eq-glow>`;
    const lav = {
      name: 'Lavender light', cx: 'flat', bg: k => k === 'pre' ? `<div class="deep"></div>${glow('rise', 0, 226, 393, 600)}` : '',
      own: {
        home: () => `<span class="a f c lorb" style="${at(16, 60, 52, 52)}">${mark(24)}</span><b class="a" style="${at(80, 71)}${ty(23, 30, 600)}letter-spacing:-.5px">equal ai</b>${P.trial(253, 64, 124, 44)}<div class="a ban" style="${at(16, 130, 361, 204)}"><span class="a b10" aria-hidden="true" style="inset:0"><i></i><i></i><i></i><i></i></span>${P.head(0, 86, 190, [25, 30, 600], 22, 18)}${P.call(22, 142, 140, 46, chev(15))}<span class="a halo10" style="${at(228, 44, 116, 116)}">${pic(116)}</span></div>${P.pager(348)}${P.search(16, 374, 299, 54)}${P.more(323, 374, 54, 54)}${P.row(16, 440, 361, 80)}<div class="a dock" style="${at(16, 744, 361, 76)}"></div>${P.tab(20, 748, 270, 68)}${P.equal(309, 752, 60)}`,
        pre: () => `${P.x()}<h2 class="a ttl" style="${at(20, 108, 353)}${ty(32, 37, 600)}">${P.TITLE}</h2><span class="a halo10" style="${at(144.5, 292, 104, 104)}">${pic(104)}</span><div class="a card" style="${at(16, 440, 361, 288)}"><b class="a" style="${at(18, 14)}${ty(14, 18, 600)}">How I’ll greet her</b><span class="a f mu" style="right:18px;top:14px;gap:12px">${ic('edit', 18)}${ic('mic', 18)}</span><p class="a" style="${at(18, 44, 325)}${ty(16, 23)}">${GREET}</p>${audio('0:10', `${at(12, 148, 337, 72)}position:absolute`)}${P.lang(12, 230, 337)}</div><button class="a cta slide" type="button" data-to="call" style="${at(16, 744, 361, 64)}"><i>${arrow}</i>Call Mom</button>`
      },
      orbit: { pre: '', call: `${glow('voice', 26, 98, 341, 150)}<span class="a halo10" style="${at(152.5, 129, 88, 88)}">${pic(88)}</span>` },
      art: `${glow('still', 40, 4, 273, 196)}<span class="a mk10" style="${at(131.5, 71)}">${mark(90)}</span>`,
      enter(k, prev, s) { if (!prev) return; $$('.ttl,.card,.fullc,.ban,.bub,.row', s).forEach((el, i) => move(el, [{ opacity: 0, transform: 'translateY(14px)', filter: 'blur(8px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 560, delay: 40 + i * 60 })); $$('eq-glow', s).forEach(el => move(el, [{ opacity: 0, transform: 'translateY(80px) scaleY(.6)' }, { opacity: 1, transform: 'none' }], { duration: 1100 })); },
      diff: ['Pale lavender with dark ink. Your messages are dark, replies are white, and everything is softly rounded.', 'A dark banner of blurred light in blue, violet and mint, with a white button and Mom’s photo glowing.', 'One shape of stacked light runs through the app. It rises on Pre-call, and on the call it moves with the voice: blue for Mom, mint for Equal.', 'Slide the circle to call Mom, or just tap it. Hold the voice note and the light opens fully.']
    };
    return { 8: glass, 9: cards, 10: lav };
  };
})();
