/* <eq-orbit x y r rings mode="calm|call" who="eq|mom"> — a contact photo with rings of small particles around it.
   x, y = centre of the photo, r = its radius. top / bottom / left = where the particles fade out, so they never sit behind text.
   calm: the rings breathe. call: waves of sound run through them; outwards when Mom speaks, in towards her when Equal does.
   Press or drag and the particles move aside, then find their place again. Nothing reacts to hover. Add "light" on a light background: the same colours, deeper. "green" uses greens only.
   "meadow" (option 13): fewer, bigger dots with paper grain and light from above, in sage, lime and sky blue, and everything moves slower.
   from = the radius of the first ring, gap = the space between dots. */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, live = new Set(), GAP = 7.6;
  const c01 = v => Math.max(0, Math.min(1, v)), smooth = v => { v = c01(v); return v * v * (3 - 2 * v); }, hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  // lime, green, teal, blue, soft violet
  const STOPS = ['#D6FF5C', '#7BE38B', '#5FE0C8', '#62D0E6', '#8F9BFF'].map(hex), DEEP = ['#5E9A00', '#00A03C', '#00907A', '#0F86A8', '#4A6FE0'].map(hex), ramp = S => Array.from({ length: 48 }, (_, i) => { const p = i / 47 * 4, a = Math.min(3, Math.floor(p)); return `rgb(${S[a].map((v, k) => Math.round(v + (S[a + 1][k] - v) * (p - a)))})`; }), INK = ramp(STOPS), INKD = ramp(DEEP), INKG = ramp(['#86C440', '#3DB54A', '#00A63E', '#00853A', '#006B38'].map(hex));
  const level = t => c01(.5 + .3 * Math.sin(t * 9.700) + .22 * Math.sin(t * 15.300 + 1.300) + .16 * Math.sin(t * 4.300)) * (.75 + .25 * Math.sin(t * 1.500));

  // grainy little balls, one picture for each of 48 colours
  let balls = null; const soft = () => balls || (balls = ['#B9DB6A', '#7CC283', '#54AE86', '#5BAFBD', '#86BFE2'].map(hex), balls = ramp(balls).map(col => {
    const z = 40, v = document.createElement('canvas'), g = v.getContext('2d'), l = g.createRadialGradient(13, 10, 1, 20, 20, 21); v.width = v.height = z; l.addColorStop(0, 'rgba(255,255,255,.62)'); l.addColorStop(.55, 'rgba(255,255,255,.12)'); l.addColorStop(1, 'rgba(10,70,60,.12)');
    g.beginPath(); g.arc(20, 20, 19, 0, 6.300); g.clip(); g.fillStyle = col; g.fillRect(0, 0, z, z); g.fillStyle = l; g.fillRect(0, 0, z, z);
    for (let i = 0; i < 260; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.2)' : 'rgba(20,80,60,.11)'; g.fillRect(Math.random() * z, Math.random() * z, 2, 2); } return v;
  }));

  class Orbit extends HTMLElement {
    connectedCallback() {
      const n = (k, d) => this.hasAttribute(k) ? +this.getAttribute(k) : d; this.o = { x: n('x', 100), y: n('y', 100), r: n('r', 46), rings: n('rings', 12), top: n('top', -99), bottom: n('bottom', 9999), left: n('left', -999), from: n('from', n('r', 46) + 9), gap: n('gap', GAP) }; this.slow = this.hasAttribute('meadow') ? .5 : 1;
      const { x, y, r } = this.o; this.innerHTML = `<canvas aria-hidden="true"></canvas><span class="orb-ph" style="left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px"><img src="assets/brand/mom.webp" alt="Mom"></span>`; EQ_CARDS.ring(this, r);
      this.cv = this.firstChild; this.c = this.cv.getContext('2d'); this.mini = !!this.closest('.mini'); this.w = 0; this.t = 0; this.tone = .5; this.amp = .5; this.tight = 0; this.phase = 0; this.touch = null; this.p = [];
      for (let j = 0; j < this.o.rings; j++) { const G = this.o.gap, R = this.o.from + j * G, k = Math.floor(2 * Math.PI * R / G); for (let i = 0; i < k; i++) this.p.push({ j, R, a: (i + (j % 2) * .5) / k * 2 * Math.PI, ox: 0, oy: 0, vx: 0, vy: 0, s: Math.random() }); }
      live.add(this);
    }
    disconnectedCallback() { live.delete(this); }
    frame(dt) {
      const w = this.clientWidth, h = this.clientHeight; if (!w) { this.t = 0; return; }
      if (w !== this.w) { this.w = w; const d = this.mini ? 1 : 2; this.cv.width = w * d; this.cv.height = h * d; this.c.setTransform(d, 0, 0, d, 0, 0); this.still = false; }
      if (this.mini || reduce || window.EQ_STILL) { if (this.still) return; this.still = true; this.t = 3; this.phase = 2; } else this.t += dt * this.slow; const step = dt * this.slow; dt = Math.min(.034, dt); // time stays real when frames drop; the springs take small steps
      const t = this.t, o = this.o, c = this.c, who = this.getAttribute('who'), call = this.getAttribute('mode') === 'call' && who, held = !this.mini && this.parentNode.querySelector('.held');
      const k = 1 - Math.exp(-dt * 4), goal = held ? 0 : call ? (who === 'eq' ? .24 : .78) : .5, big = this.slow < 1 && soft(), amp = held ? .9 : call ? level(t) : .55 + .25 * Math.sin(t * 1.100);
      this.tone += (goal - this.tone) * k; this.amp += (amp - this.amp) * (1 - Math.exp(-dt * 12)); this.tight += ((held ? 1 : 0) - this.tight) * k; this.phase += step * (held ? -7 : call ? (who === 'eq' ? -5 : 5) : 1.700);
      c.clearRect(0, 0, w, h); const ink = this.hasAttribute('green') ? INKG : this.hasAttribute('light') ? INKD : INK, T = this.touch, spread = call || held ? .16 : .42;
      for (const p of this.p) {
        const q = p.j / o.rings, e = 1 - Math.pow(1 - c01((t - .1 - p.j * .045) / 1.200), 4), a = p.a + t * (.075 - .045 * q) * (p.j % 2 ? 1 : -1) * (1 + this.tight * 5) + (1 - e) * .9;
        const wave = .5 + .5 * Math.sin(p.j * .72 - this.phase + 1.100 * Math.sin(a * 3 + t * .5) + .5 * Math.sin(a * 5 - t * .8)), R = (p.R - this.tight * p.j * o.gap * .42) + wave * this.amp * 6 + (1 - e) * 110;
        const bx = o.x + Math.cos(a) * R, by = o.y + Math.sin(a) * R;
        if (T) { const dx = bx + p.ox - T.x, dy = by + p.oy - T.y, d = Math.hypot(dx, dy) || 1; if (d < 74) { const f = (1 - d / 74) * (T.hit ? 9000 : 2600) * dt; p.vx += dx / d * f; p.vy += dy / d * f; } }
        if (p.ox || p.oy || p.vx || p.vy) { p.vx += (-p.ox * 70 - p.vx * 8) * dt; p.vy += (-p.oy * 70 - p.vy * 8) * dt; p.ox += p.vx * dt; p.oy += p.vy * dt; if (Math.abs(p.ox) + Math.abs(p.oy) + Math.abs(p.vx) + Math.abs(p.vy) < .05) p.ox = p.oy = p.vx = p.vy = 0; }
        const X = bx + p.ox, Y = by + p.oy, al = e * (.14 + .86 * wave * (.45 + .55 * this.amp)) * Math.pow(1 - q, .8) * smooth((o.bottom - Y) / 22) * smooth((Y - o.top) / 26) * smooth((X - o.left) / 60); if (al < .015) continue;
        c.globalAlpha = al; const col = Math.round(47 * c01(this.tone + spread * Math.sin(a + t * .22) + (p.s - .5) * .1));
        if (big) { const z = (1.6 + 2.9 * wave * (.45 + .55 * this.amp)) * (1 - .35 * q) * (.8 + .4 * p.s); c.globalAlpha = Math.min(1, al * 1.350); c.drawImage(big[col], X - z, Y - z, 2 * z, 2 * z); continue; }
        c.fillStyle = ink[col]; c.beginPath(); c.arc(X, Y, (.75 + 1.550 * wave * (.4 + .6 * this.amp)) * (1 - .4 * q), 0, 6.300); c.fill();
      }
      if (T) T.hit = false;
    }
    at(e) { const b = this.getBoundingClientRect(), k = b.width / this.clientWidth || 1; return { x: (e.clientX - b.left) / k, y: (e.clientY - b.top) / k }; }
  }
  customElements.define('eq-orbit', Orbit);
  const css = document.createElement('style'); css.textContent = 'eq-orbit{position:absolute;display:block;pointer-events:none}eq-orbit canvas{position:absolute;inset:0;width:100%;height:100%}.orb-ph{position:absolute;border-radius:50%;overflow:hidden;background:#CDEFE0}.orb-ph img{position:absolute;width:110%;left:-5%;top:-4%}.orb-ph::after{content:"";position:absolute;inset:0;border-radius:50%;box-shadow:inset 0 0 0 1.500px rgba(255,255,255,.55),inset 0 -8px 16px rgba(0,50,50,.14)}'; document.head.append(css);
  const press = (e, down) => live.forEach(o => { if (o.mini || !o.clientWidth || (!down && !o.touch)) return; const p = o.at(e); if (down && (p.x < 0 || p.y < 0 || p.x > o.clientWidth || p.y > o.clientHeight)) return; o.touch = { ...p, hit: down }; });
  document.addEventListener('pointerdown', e => press(e, true)); document.addEventListener('pointermove', e => press(e, false)); ['pointerup', 'pointercancel'].forEach(n => document.addEventListener(n, () => setTimeout(() => live.forEach(o => { o.touch = null; }), 60)));
  let last = performance.now(); requestAnimationFrame(function tick(now) { const dt = Math.max(0, Math.min(.25, (now - last) / 1000)); last = now; live.forEach(o => o.frame(dt)); requestAnimationFrame(tick); });
})();
