/* <eq-glow mode x y r out top bottom who>: points of light for option 14, placed like the seeds of a sunflower.
   x, y = centre, r = where the dots start, out = where they end. top and bottom = where they fade, so they never sit behind text.
   home  light breathes out from the contact
   call  the voice runs through the dots: outwards and blue when Mom speaks, inwards and green when Equal does
   yay   the dots fly in, and some of them become a tick. Plays once, then the rest keep breathing
   line  two strings of dots twist from Equal down to Mom, and light travels along them
   Press anywhere on them and a ring of light spreads from your finger. Nothing reacts to hover. */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, live = new Set(), TAU = Math.PI * 2, GOLD = 2.399963, STEP = 6.4;
  const c01 = v => Math.max(0, Math.min(1, v)), soft = v => { v = c01(v); return v * v * (3 - 2 * v); }, out3 = v => 1 - Math.pow(1 - c01(v), 3), lerp = (a, b, t) => a + (b - a) * t;
  const voice = t => c01(.5 + .3 * Math.sin(t * 8.300) + .24 * Math.sin(t * 13.700 + 1) + .16 * Math.sin(t * 3.900)) * (.78 + .22 * Math.sin(t * 1.300));
  // one light, drawn once for each of 16 colours from lime to blue: a bright middle and a soft edge
  const A = [214, 255, 150], M = [126, 232, 160], B = [150, 226, 245]; const sets = {};
  // by day they are small inked dots, from green to blue, with no glow
  const DAY = [[34, 122, 62], [30, 140, 110], [44, 122, 170]];
  const lights = day => sets[day] || (sets[day] = Array.from({ length: 16 }, (_, i) => {
    const p = i / 15, [A1, M1, B1] = day ? DAY : [A, M, B], col = A1.map((v, k) => Math.round(p < .5 ? lerp(v, M1[k], p * 2) : lerp(M1[k], B1[k], p * 2 - 1))), c = document.createElement('canvas'), g = c.getContext('2d'), l = g.createRadialGradient(24, 24, 0, 24, 24, 24); c.width = c.height = 48;
    if (day) { l.addColorStop(0, `rgb(${col})`); l.addColorStop(.36, `rgb(${col})`); l.addColorStop(.42, `rgba(${col},0)`); } else { l.addColorStop(0, '#fff'); l.addColorStop(.2, `rgb(${col.map(v => Math.round(v + (255 - v) * .35))})`); l.addColorStop(.34, `rgba(${col},.95)`); l.addColorStop(.42, `rgba(${col},.3)`); l.addColorStop(1, `rgba(${col},0)`); } g.fillStyle = l; g.fillRect(0, 0, 48, 48); return c;
  }));
  const TICK = [[-15, 1], [-10, 6], [-5, 11], [0, 6], [5, 1], [10, -4], [15, -9]];

  class Glow extends HTMLElement {
    connectedCallback() {
      const n = (k, d) => this.hasAttribute(k) ? +this.getAttribute(k) : d; this.o = { x: n('x', 100), y: n('y', 100), r: n('r', 50), out: n('out', 150), top: n('top', -99), bottom: n('bottom', 9999) }; this.mode = this.getAttribute('mode') || 'home';
      this.innerHTML = '<canvas aria-hidden="true"></canvas>'; this.cv = this.firstChild; this.c = this.cv.getContext('2d'); this.mini = !!this.closest('.mini'); this.day = +!!this.closest('.s15'); this.w = this.t = this.ph = 0; this.tone = .35; this.amp = .5; this.hold = 0; this.rip = [];
      const { r, out } = this.o, N = this.mode === 'line' ? 0 : Math.floor((out * out - r * r) / STEP / STEP); this.p = Array.from({ length: N }, (_, i) => ({ R: Math.sqrt(r * r + i * STEP * STEP), a: i * GOLD, s: (i * 7919 % 101) / 101 })); live.add(this);
    }
    disconnectedCallback() { live.delete(this); }
    dot(x, y, r, al, tone) { if (al < .02) return; const z = r * 2.900; this.c.globalAlpha = Math.min(1, al); this.c.drawImage(lights(this.day)[Math.round(15 * c01(tone))], x - z, y - z, 2 * z, 2 * z); }
    push(x, y) { let px = 0, py = 0, li = 0; for (const q of this.rip) { const dx = x - q.x, dy = y - q.y, d = Math.hypot(dx, dy) || 1, e = Math.exp(-Math.pow((d - q.t * 210) / 20, 2)) * (1 - q.t / 1.200); px += dx / d * e * 11; py += dy / d * e * 11; li += e; } return [px, py, li]; }
    frame(dt) {
      const w = this.clientWidth, h = this.clientHeight; if (!w || this.closest('.joining')) { this.t = 0; this.rip = []; return; }
      if (w !== this.w) { this.w = w; const d = this.mini ? 1 : 2; this.cv.width = w * d; this.cv.height = h * d; this.c.setTransform(d, 0, 0, d, 0, 0); this.still = false; }
      if (this.mini || reduce) { if (this.still) return; this.still = true; this.t = 5; this.ph = 2.400; } else this.t += dt;
      const { c, o, t, mode } = this, who = this.getAttribute('who'), call = mode === 'call' && who, eq = who === 'eq', held = !this.mini && !!this.parentNode.querySelector('.held');
      const near = (k, v, s) => { this[k] += (v - this[k]) * (1 - Math.exp(-dt * s)); }; near('tone', held ? 0 : call ? (eq ? .12 : .95) : .35, 3); near('amp', held ? .85 : call ? voice(t) : .5 + .22 * Math.sin(t * .9), 9); near('hold', held ? 1 : 0, 5);
      this.ph += dt * (held ? -6 : call ? (eq ? -5.200 : 5.200) : 1.500); this.rip = this.rip.filter(q => (q.t += dt) < 1.200);
      c.clearRect(0, 0, w, h); c.globalCompositeOperation = this.day ? 'source-over' : 'lighter';
      if (mode === 'line') { this.line(t); return; }
      const inn = mode === 'yay' ? 1.300 : 1.100, flash = mode === 'yay' ? t - 1.750 : 9;
      for (const p of this.p) {
        const q = (p.R - o.r) / (o.out - o.r), e = out3((t - .05 - (mode === 'yay' ? p.s * .5 : q * .6)) / inn), a = p.a + t * .035 + (1 - e) * (mode === 'yay' ? 1.500 : .7);
        const wv = Math.pow(.5 + .5 * Math.sin(p.R * .098 - this.ph + .8 * Math.sin(p.a * 2 + t * .35)), 1.700), fl = flash > 0 && flash < 1.200 ? Math.exp(-Math.pow((p.R - o.r + 20 - flash * 190) / 22, 2)) : 0;
        const R = lerp(p.R, o.r + (p.R - o.r) * .5, this.hold) + wv * this.amp * 7 + fl * 8 + (1 - e) * (mode === 'yay' ? 150 : -p.R * .6), bx = o.x + Math.cos(a) * R, by = o.y + Math.sin(a) * R, [px, py, li] = this.rip.length ? this.push(bx, by) : [0, 0, 0], X = bx + px, Y = by + py;
        const fade = Math.pow(1 - q, .7) * soft((o.bottom - Y) / 24) * soft((Y - o.top) / 24) * soft(X / 24) * soft((w - X) / 24);
        this.dot(X, Y, 1.050 + 2 * wv * (.35 + .65 * this.amp) + fl * 1.400 + li * 1.200, e * fade * (.2 + .8 * wv * (.4 + .6 * this.amp) + fl + li), this.tone + .22 * Math.sin(a + t * .2) + (p.s - .5) * .2);
      }
      if (mode === 'yay') TICK.forEach(([x, y], i) => { const e = out3((t - .75 - i * .09) / .8), a = i * GOLD + 2, f = 150 * (1 - e), g = c01((t - 1.500 - i * .05) / .3); this.dot(o.x + x + Math.cos(a + e) * f, o.y + y + Math.sin(a + e) * f, 2.900 + 1.300 * Math.sin(g * Math.PI), e, .1); });
    }
    line(t) {
      const L = 330, head = this.mini || reduce ? 110 : (t * 105) % (L + 60);
      for (const [y0, y1] of [[66, 146], [214, 264]]) for (let y = y0; y <= y1; y += 6.600) for (const s of [0, Math.PI]) {
        const a = y * .082 - t * 1.700 + s, z = .5 + .5 * Math.cos(a), hit = Math.exp(-Math.pow((y - head) / 26, 2)), e = c01((t - y / 420) / .4), [px, py, li] = this.push(30 + 10 * Math.sin(a), y); this.dot(30 + 10 * Math.sin(a) + px, y + py, 1.050 + 1.100 * z + 1.200 * hit + li, e * (.2 + .45 * z + .7 * hit + li), y / L * .9);
      }
    }
  }
  customElements.define('eq-glow', Glow);
  const css = document.createElement('style'); css.textContent = 'eq-glow{position:absolute;display:block;pointer-events:none}eq-glow canvas{position:absolute;inset:0;width:100%;height:100%}'; document.head.append(css);
  document.addEventListener('pointerdown', e => live.forEach(g => { if (g.mini || reduce || !g.clientWidth) return; const b = g.getBoundingClientRect(), k = b.width / g.clientWidth || 1, x = (e.clientX - b.left) / k, y = (e.clientY - b.top) / k; if (x < 0 || y < 0 || x > g.clientWidth || y > g.clientHeight) return; g.rip.push({ x, y, t: 0 }); if (g.rip.length > 4) g.rip.shift(); }));
  let last = performance.now(); requestAnimationFrame(function tick(now) { const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = now; live.forEach(g => g.frame(dt)); requestAnimationFrame(tick); });
})();
