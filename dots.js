/* <eq-dots mode skin> — the dots as one language, for options 6 and 7.
   mode  home    dots around the contact's photo
         ring    calling: the logo's dots leave, circle the photo and come back. 12 s = four double rings of an Indian phone
         wave    live call: the dots lengthen into the voice. who="eq|mom" says who is speaking
         smile   the logo becomes a face: Equal is listening, while the voice note button is held
         splash  the dots scatter and gather into the logo
         tex     a still texture
   pace  1 is normal speed, .45 is less than half
   skin  solid   every dot is drawn as it is, always a true circle or a circle made longer
         grid    a fixed grid; its dots grow and shrink in place to show the same movement
   Each scene is a list of capsules [x1, y1, x2, y2, radius]. A capsule with no length is a circle. Both skins draw the same list. */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, live = new Set(), TAU = Math.PI * 2, U = 14;
  const c01 = v => Math.max(0, Math.min(1, v)), lerp = (a, b, t) => a + (b - a) * t, soft = v => { v = c01(v); return v * v * (3 - 2 * v); }, io = v => { v = c01(v); return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };
  const rnd = i => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
  const slot = (k, x, y, u) => [x + (k % 3 - 1) * u, y + (k < 3 ? -.5 : .5) * u], dot = (x, y, r) => [x, y, x, y, r];
  // a double ring, twice 0.4 s, every 3 seconds
  const RING = 3, beat = t => { const s = t % RING; return s < .4 ? Math.sin(Math.PI * s / .4) : s > .6 && s < 1 ? Math.sin(Math.PI * (s - .6) / .4) : 0; };
  // position and speed both match where two parts of the path meet, so nothing jerks
  const hermite = (p, v, q, w, d, s) => { const a = s * s * s, b = s * s; return [0, 1].map(i => (2 * a - 3 * b + 1) * p[i] + (a - 2 * b + s) * d * v[i] + (3 * b - 2 * a) * q[i] + (a - b) * d * w[i]); };

  const SKIN = { solid: { eq: '#00A63E', mom: '#123D28' }, grid: { eq: '#5BE07A', mom: '#FFFFFF' } };
  const CALL = { x: 238, y: 180, r: 54, R: 74, lx: 84.500, start: .9, out: 1.100, w: 2, from: -120 * Math.PI / 180, turn: 600 * Math.PI / 180 }, OUT = [2, 5, 1, 4, 0, 3], BACK = [0, 3, 1, 4, 2, 5];
  const PHOTO = { home: { solid: [272, 100, 45], grid: [268, 100, 43] }, ring: { solid: [CALL.x, CALL.y, CALL.r], grid: [CALL.x, CALL.y, CALL.r] }, wave: { solid: [196.500, 126, 42], grid: [196.500, 164, 46] } };
  const MOUTH = [-1.600, -.8, .02, 1.500, 2.500]; // how far the mouth bends for each rating

  const scenes = {
    home(o, t) { const [x, y, r] = o.ph; return Array.from({ length: 6 }, (_, i) => { const a = i / 6 * TAU + t * .17 - .5; return dot(x + Math.cos(a) * (r + 21), y + Math.sin(a) * (r + 21), 6.500 + 1.500 * Math.pow(Math.max(0, Math.sin(t * 1.100 - i * TAU / 6)), 3)); }); },
    ring(o, t) {
      const C = { ...CALL, x: CALL.x + o.dx, lx: CALL.lx + o.dx }, u = o.solid ? 18 : U, on = c => [C.x + Math.cos(c) * C.R, C.y + Math.sin(c) * C.R], go = c => [-Math.sin(c) * C.R * C.w, Math.cos(c) * C.R * C.w], lap = C.turn / C.w, end = C.from + C.turn, T = t % 12, b = beat(t);
      return OUT.map((s, k) => {
        const v = T - C.start - k * (TAU / 6 / C.w), home = slot(s, C.lx, C.y, u), back = slot(BACK[k], C.lx, C.y, u); let p, fly = 1; // each dot leaves one sixth of a turn after the last, so the gaps on the circle are equal
        if (v <= 0) { p = home; fly = 0; } else if (v < C.out) { p = hermite(home, [0, 0], on(C.from), go(C.from), C.out, v / C.out); fly = soft(v / C.out); } else if (v < C.out + lap) p = on(C.from + (v - C.out) * C.w); else if (v < 2 * C.out + lap) { const q = (v - C.out - lap) / C.out; p = hermite(on(end), go(end), back, [0, 0], C.out, q); fly = 1 - soft(q); } else { p = back; fly = 0; }
        return dot(p[0], p[1], u / 2 * (1 + .14 * b * fly) + .15 + (o.solid ? 0 : 3.500 * fly));
      });
    },
    wave(o, t) {
      const [x, y, r] = o.ph, n = o.solid ? 37 : 29, gap = o.solid ? 8 : U, line = o.solid ? 208 : y, tall = o.solid ? 17 : 47, dir = o.getAttribute('who') === 'mom' && !o.held ? -1 : 1, open = o.calm ? 1 : io((o.t - .15) / .9);
      return Array.from({ length: n }, (_, i) => {
        const d = Math.abs(i - (n - 1) / 2), f = t * 5.200 + dir * d * (o.solid ? .42 : .75), say = c01(.42 + .4 * Math.sin(f) + .26 * Math.sin(f * 1.730 + 1.200) + .12 * Math.sin(t * 9.100 + i * 2.100)), env = o.solid ? 1 - .72 * Math.pow(d / 19, 2) : .35 + .65 * Math.sin(Math.PI * c01((d - 1) / 14)), h = tall * say * env * o.loud * open;
        if (!o.solid) return [x + (i - 14) * gap, line - h, x + (i - 14) * gap, line + h, 3 + 4 * c01(h / 16)];
        const a = i / n * TAU - Math.PI / 2, px = lerp(x + Math.cos(a) * (r + 13), x + (i - (n - 1) / 2) * gap, open), py = lerp(y + Math.sin(a) * (r + 13), line, open); return [px, py - h, px, py + h, 2];
      });
    },
    smile(o, t) {
      const x = 176.500, y = o.solid ? 104 : 98, u = o.solid ? 20 : U, p = Math.max(o.p || 0, c01((t - (o.rated || 0)) / 1.100)); o.p = p;
      const go = io(p / .62), grow = io((p - .5) / .5), blink = p === 1 && !o.calm ? Math.sin(Math.PI * c01((t % 3.300 - 2.900) / .3)) : 0, W = 3.500 * u, c = o.bend * u, curve = X => y + 1.500 * u - c / 2 + c * (1 - X * X / W / W), r0 = u / 2 + .1, list = [];
      [0, 2].forEach(k => { const [a, b] = slot(k, x, y, u), X = lerp(a, x + (k - 1) * 2 * u, go), Y = lerp(b, y - 2 * u, go), h = .5 * u * grow * (1 - blink); list.push([X, Y - h, X, Y + h, lerp(r0, u * .46, go)]); }); // a blink is the eye becoming a dot again
      [3, 4, 1, 5].forEach((k, j) => { const [a, b] = slot(k, x, y, u), mid = -W + (j + .5) * W / 2, r = lerp(r0, u * (o.solid ? .36 : .56), go), half = W / 4 * grow; if (half < .1) { list.push(dot(lerp(a, x + mid, go), lerp(b, curve(mid), go), r)); return; } for (let i = 0; i < 6; i++) { const A = mid - half + i * half / 3, B = A + half / 3; list.push([x + A, curve(A), x + B, curve(B), r]); } });
      return list;
    },
    splash(o, t) {
      const u = o.solid ? 28 : U, fly = o.solid ? io((t - 1.500) / .6) : 0, H = o.head || [29, 84, 8.670];
      return Array.from({ length: 18 }, (_, i) => { const g = io((t - .3 - rnd(i + 40) * .25) / .8), [a, b] = slot(i % 6, lerp(196.500, H[0], fly), lerp(400, H[1], fly), lerp(u, H[2], fly)), s = rnd(i) * TAU + t * .5; return dot(lerp(30 + rnd(i + 7) * 333 + Math.cos(s) * 14, a, g), lerp(70 + rnd(i + 21) * 700 + Math.sin(s) * 14, b, g), lerp(o.solid ? 5 + rnd(i + 3) * 9 : 6, lerp(u, H[2], fly) / 2 + .1, g) * soft(t / .25)); });
    }
  };

  class Dots extends HTMLElement {
    connectedCallback() {
      this.mode = this.getAttribute('mode'); this.skin = this.getAttribute('skin') || 'solid'; this.solid = this.skin === 'solid'; const p = (PHOTO[this.mode] || {})[this.skin]; this.ph = p;
      this.innerHTML = `<canvas aria-hidden="true"></canvas>${p ? `<span class="orb-ph" style="left:${p[0] - p[2]}px;top:${p[1] - p[2]}px;width:${2 * p[2]}px;height:${2 * p[2]}px"><img src="assets/brand/mom.webp" alt="Mom"></span>` : ''}`; if (p) EQ_CARDS.ring(this, p[2]);
      this.cv = this.firstChild; this.c = this.cv.getContext('2d'); this.mini = !!this.closest('.mini'); this.calm = this.mini || reduce; this.t = 0; this.w = 0; this.loud = .7; this.bend = 2; this.mix = 0; this.rate = 0; this.key = ''; live.add(this);
    }
    disconnectedCallback() { live.delete(this); }
    frame(dt) {
      const w = this.clientWidth, h = this.clientHeight; if (!w) { this.t = 0; this.p = 0; return; }
      if (w !== this.w) { this.w = w; const d = this.mini ? 1 : 2; this.cv.width = w * d; this.cv.height = h * d; this.c.setTransform(d, 0, 0, d, 0, 0); this.key = ''; }
      const scr = this.closest('.scr'), who = this.getAttribute('who'), on = this.mode === 'smile' && scr.querySelector('[data-rate][aria-pressed=true]'), rate = on ? +on.dataset.rate : 0; this.held = this.mode === 'wave' && !this.mini && !!scr.querySelector('.held');
      if (rate !== this.rate) { if (rate && !this.rate) this.rated = this.t - (this.p || 0) * 1.100; if (!rate) this.t = 2; this.rate = rate; }
      const bend = rate ? MOUTH[rate - 1] : 2, mix = who === 'mom' && !this.held && this.mode !== 'smile' ? 1 : 0;
      if (this.calm || this.mode === 'tex') { const key = [who, rate, this.held].join(); if (key === this.key) return; this.key = key; this.t = { ring: 5.400, wave: 2.300, smile: 4, home: 1 }[this.mode] || 0; this.bend = bend; this.mix = mix; }
      else { this.t += dt * (+this.getAttribute('pace') || 1); const k = 1 - Math.exp(-dt * 9); this.bend += (bend - this.bend) * k; this.mix += (mix - this.mix) * k; this.loud += ((this.held ? 1 : .78 + .22 * Math.sin(this.t * 1.900)) - this.loud) * k; }
      if (this.mode === 'ring') { const T = this.t % 12, away = soft((T - 1.100) / 2.600) * (1 - soft((T - 6.400) / 3.200)); this.dx = -41.500 * away; this.lastElementChild.style.transform = `translateX(${this.dx.toFixed(2)}px)`; } // Mom sits in the middle while the dots circle her, and makes room for the logo when they return
      const c = this.c; c.clearRect(0, 0, w, h); this.lit = this.tone(); if (this.mode === 'tex') this.texture(w, h); else if (this.mode === 'home' && !this.solid) this.rings(this.t); else this.draw(scenes[this.mode](this, this.t), w, h);
    }
    tone() { const [a, b] = ['eq', 'mom'].map(k => [1, 3, 5].map(i => parseInt(SKIN[this.skin][k].slice(i, i + 2), 16))); return a.map((v, i) => Math.round(lerp(v, b[i], this.mix))); }
    draw(list, w, h) {
      const c = this.c, L = this.lit;
      if (this.solid) { c.strokeStyle = c.fillStyle = `rgb(${L})`; c.lineCap = 'round'; for (const [a, b, x, y, r] of list) { c.beginPath(); if (a === x && b === y) { c.arc(a, b, r, 0, TAU); c.fill(); } else { c.lineWidth = r * 2; c.moveTo(a, b); c.lineTo(x, y); c.stroke(); } } return; }
      // the grid: each dot grows by how near the movement is. A dot at full size touches its neighbours, so six of them are the logo
      const m = this.mode, p = this.ph, x0 = (m === 'smile' ? 176.500 : 196.500) % U, y0 = (m === 'ring' ? CALL.y - 7 : m === 'wave' ? p[1] : m === 'smile' ? 91 : 393) % U, top = m === 'ring' ? 60 : m === 'wave' ? 100 : 0, bottom = m === 'ring' ? 284 : m === 'wave' ? 230 : h, T = this.t;
      for (let y = y0; y < h; y += U) { if (y < top || y > bottom) continue; for (let x = x0; x < w; x += U) {
        const far = p ? Math.hypot(x - p[0] - (this.dx || 0), y - p[1]) - p[2] : 99; if (far < 7) continue; let sd = 99;
        for (const [a, b, e, f, r] of list) { const dx = e - a, dy = f - b, q = dx || dy ? c01(((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy)) : 0, d = Math.hypot(x - a - dx * q, y - b - dy * q) - r; if (d < sd) sd = d; }
        let g = soft((5 - sd) / 12), hum = 0; if (m === 'ring' && !this.calm) for (const at of [0, .6]) { const s = T % RING - at; if (s > 0 && s < 1.600) hum += Math.exp(-Math.pow((far - s * 170) / 15, 2)) * (1 - s / 1.600) * .3; }
        const edge = Math.min(soft((y - top + 8) / 34), soft((bottom - y + 8) / 34)), faint = m === 'smile' ? soft(1.250 - Math.hypot((x - 176.500) / 176, (y - 98) / 104)) : edge; g = Math.max(g, hum); const r = lerp(1, U / 2 + .1, g);
        c.fillStyle = g > .02 ? `rgba(${L.map(v => Math.round(lerp(255, v, c01(g * 3))))},${Math.max(.17 * faint, c01(g * 1.900 + .1) * (g > .3 ? 1 : faint)).toFixed(3)})` : `rgba(255,255,255,${(.17 * faint).toFixed(3)})`; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
      } }
    }
    rings(t) { // three clean circles of dots. They stay in place; light walks around them
      const [x, y, r] = this.ph, c = this.c; for (let j = 0; j < 3; j++) { const R = r + 12 + j * 11.500, n = 36; for (let i = 0; i < n; i++) { const a = i / n * TAU, g = Math.pow(.5 + .5 * Math.cos(a - t * .7 + j * .55), 4); c.fillStyle = g > .06 ? `rgba(${this.lit},${(.3 + .7 * g).toFixed(3)})` : 'rgba(255,255,255,.24)'; c.beginPath(); c.arc(x + Math.cos(a) * R, y + Math.sin(a) * R, 1.200 + (2.300 + j * .5) * g, 0, TAU); c.fill(); } }
    }
    texture(w, h) { // quiet, and strongest at the edges, so messages stay easy to read
      const c = this.c, u = this.solid ? 22 : U; for (let y = u / 2; y < h; y += u) for (let x = (w % u) / 2 + u / 2 - (this.solid ? 0 : 7); x < w + 4; x += u) {
        const side = Math.abs(x / w - .5) * 2, g = this.solid ? soft((330 - y) / 330) : Math.max(soft((side - .72) / .28), soft((90 - y) / 120), soft((y - h + 130) / 150)) * (.55 + .45 * Math.sin(y * .016 + side * 2)); if (g < .03) continue;
        c.fillStyle = this.solid ? `rgba(255,255,255,${(.75 * g).toFixed(3)})` : `rgba(${this.lit},${(.34 * g).toFixed(3)})`; c.beginPath(); c.arc(x, y, (this.solid ? 5.500 : 5) * g + .6, 0, TAU); c.fill(); }
    }
  }
  customElements.define('eq-dots', Dots);
  const css = document.createElement('style'); css.textContent = 'eq-dots{position:absolute;display:block;pointer-events:none}eq-dots canvas{position:absolute;inset:0;width:100%;height:100%}'; document.head.append(css);

  // the opening: plays over Home, and again when the Equal button is tapped
  // it is the Join animation (join.js): loose dots come together as the Equal logo, which then flies to its place in the header
  window.EQ_SPLASH = scr => {
    if (reduce || scr.querySelector('.splash') || scr.querySelector('.joinin')) return; const el = document.createElement('div'); el.className = 'splash'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = '<i></i><eq-join style="left:46.500px;top:276px;width:300px;height:300px"></eq-join>'; scr.append(el);
    const m = scr.querySelector('.logo .mark'), a = m.getBoundingClientRect(), b = scr.getBoundingClientRect(), k = b.width / 393, x = (a.left + a.width / 2 - b.left) / k - 196.500, y = (a.top + a.height / 2 - b.top) / k - 426, z = a.width / k / 34.300, j = el.lastChild, o = { duration: 620, easing: 'cubic-bezier(.5,0,.15,1)', fill: 'forwards' }; let done = false;
    const end = () => { if (done || !el.isConnected) return; done = true; j.querySelector('.b').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, fill: 'forwards' }); j.querySelector('.m').animate([{ fill: getComputedStyle(m).color }], { duration: 420, fill: 'forwards' });
      el.firstChild.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, delay: 240, fill: 'both', easing: 'ease-out' }); j.animate([{ transform: 'none' }, { transform: `translate(${x}px,${y}px) scale(${z})` }], o).onfinish = () => el.remove(); };
    j.addEventListener('landed', end); setTimeout(end, 9000); // the timer is only a safety net
  };
  let last = performance.now(); requestAnimationFrame(function tick(now) { const dt = c01((now - last) / 1000) * 1; last = now; live.forEach(o => o.frame(Math.min(.25, dt))); requestAnimationFrame(tick); });
})();
