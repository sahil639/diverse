/* <eq-rate> — "How did the call go?" as one slider with five moods.
   Tap a face or drag along the pill: a ball rolls there, and its colour, eyes and mouth change on the way.
   It holds five real buttons (data-rate 1 to 5), so the page keeps the answer, and the keyboard and screen readers work.
   Nothing is chosen at the start: the ball rolls through the moods once to show how it works, then leaves.
   look  soft  rounded balls with light from above (option 1) · glow  two-colour gradients on glass (option 2)
         dots  faces made of dots, flat (option 6) · flat  one flat colour, white face, no shadow (option 9) */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, c01 = v => Math.max(0, Math.min(1, v)), lerp = (a, b, t) => a + (b - a) * t, smooth = v => { v = c01(v); return v * v * (3 - 2 * v); };
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  // eye: half width, end height, bend, thickness. mouth: half width, top edge height and bend, bottom edge height and bend, thickness
  // dots: how high the ends and the middle of the row of dots are
  const MOODS = [
    { name: 'Very bad', eye: [7, -10.5, -1, 6.6], mouth: [15, 13.5, -2, 14, 14, 5.5], row: [18, -2] },
    { name: 'Bad', eye: [.01, -8.6, -8.6, 12.4], mouth: [14.6, 14.4, 1.6, 14.4, 1.6, 9], row: [16, 5] },
    { name: 'Okay', eye: [.01, -8.6, -8.6, 12.4], mouth: [12.6, 10.5, 10.5, 10.5, 10.5, 9], row: [12, 12] },
    { name: 'Good', eye: [.01, -8.6, -8.6, 12.4], mouth: [14.6, 8.6, 21, 8.6, 21, 9], row: [8, 19] },
    { name: 'Great', eye: [7, -6, -15, 6.6], mouth: [15.5, 7.5, 7.5, 8, 25, 5.5], row: [5, 27] }
  ];
  // the ball from Very bad to Great: colour at the top, colour at the bottom, face
  const LOOKS = {
    soft: { shadow: '.16', c: [['#C9D6F2', '#8FA6DA', '#2B3A66'], ['#BFE2F2', '#79B7D8', '#1D4A63'], ['#C2EDE4', '#74CDB9', '#14503F'], ['#C4F0C4', '#5CC47B', '#0E4A26'], ['#E6F9A8', '#9BD64A', '#2F4A0A']] },
    glow: { shadow: '.3', c: [['#8FA2FF', '#3F4FB8', '#FFFFFF'], ['#62C4F0', '#1B6FA8', '#FFFFFF'], ['#4FDCD0', '#0B7F86', '#FFFFFF'], ['#5FE08C', '#0E8F52', '#FFFFFF'], ['#DDFF6B', '#3FC46A', '#03231F']] },
    dots: { dots: true, c: [['#123D28', '#123D28', '#FFFFFF'], ['#1C5A3A', '#1C5A3A', '#FFFFFF'], ['#007A3A', '#007A3A', '#FFFFFF'], ['#00963E', '#00963E', '#FFFFFF'], ['#00A63E', '#00A63E', '#FFFFFF']] },
    flat: { c: [['#2C6A86', '#2C6A86', '#FFFFFF'], ['#2B6E78', '#2B6E78', '#FFFFFF'], ['#2A7268', '#2A7268', '#FFFFFF'], ['#2A745C', '#2A745C', '#FFFFFF'], ['#2A7650', '#2A7650', '#FFFFFF']] }
  };
  for (const k in LOOKS) LOOKS[k].c = LOOKS[k].c.map(x => x.map(hex));
  const at = (p, L) => { p = Math.max(0, Math.min(4, p)); const i = Math.min(3, Math.floor(p)), t = smooth(p - i), a = MOODS[i], b = MOODS[i + 1], mix = (x, y) => x.map((v, n) => lerp(v, y[n], t)), col = j => mix(L.c[i][j], L.c[i + 1][j]); return { eye: mix(a.eye, b.eye), mouth: mix(a.mouth, b.mouth), row: mix(a.row, b.row), top: col(0), ball: col(1), ink: col(2) }; };
  const n = v => v.toFixed(2), rgb = c => `rgb(${c.map(Math.round)})`, NS = 'http://www.w3.org/2000/svg';
  const make = (tag, o, to) => { const e = document.createElementNS(NS, tag); for (const k in o) e.setAttribute(k, o[k]); to.append(e); return e; };
  function face(to) { const g = make('g', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, to); return { g, eyes: [0, 1].map(() => make('path', { fill: 'none', stroke: 'currentColor' }, g)), mouth: make('path', { fill: 'currentColor', stroke: 'currentColor' }, g) }; }
  function draw(f, m, shut = 1, dots) {
    if (dots) { // two dots for the eyes, a row of five for the mouth
      f.eyes.forEach((e, i) => { e.setAttribute('d', `M${i ? 13 : -13} -9h.01`); e.setAttribute('stroke-width', 11); e.setAttribute('transform', `translate(0 ${n(-9 * (1 - shut))}) scale(1 ${n(shut)})`); });
      const [y, b] = m.row, o = f.mouth; o.setAttribute('d', `M-19 ${n(y)}Q0 ${n(b)} 19 ${n(y)}`); o.setAttribute('pathLength', 4); o.setAttribute('stroke-dasharray', '0 1'); o.setAttribute('stroke-width', 7.4); o.setAttribute('fill', 'none'); return;
    }
    const [w, y, b, s] = m.eye, [mw, ty, tb, by, bb, ms] = m.mouth;
    f.eyes.forEach((e, i) => { const x = i ? 13.7 : -13.7; e.setAttribute('d', `M${n(x - w)} ${n(y)}Q${n(x)} ${n(b)} ${n(x + w)} ${n(y)}`); e.setAttribute('stroke-width', n(s)); e.setAttribute('transform', `translate(0 ${n(y * (1 - shut))}) scale(1 ${n(shut)})`); });
    f.mouth.setAttribute('d', `M${n(-mw)} ${n(ty)}Q0 ${n(tb)} ${n(mw)} ${n(ty)}L${n(mw)} ${n(by)}Q0 ${n(bb)} ${n(-mw)} ${n(by)}Z`); f.mouth.setAttribute('stroke-width', n(ms));
  }

  let uid = 0; const live = new Set();
  class Rate extends HTMLElement {
    connectedCallback() {
      this.classList.add('faces'); this.setAttribute('role', 'group'); this.setAttribute('aria-label', 'How did the call with Mom go?'); this.mini = !!this.closest('.mini');
      const w = this.w = parseFloat(this.style.width) || 353, h = this.h = parseFloat(this.style.height) || 58, R = this.R = h * .62, L = this.look = LOOKS[this.getAttribute('look')] || LOOKS.soft; this.x0 = R; this.step = (w - 2 * R) / 4;
      this.innerHTML = MOODS.map((m, i) => `<button type="button" data-rate="${i + 1}" aria-label="${m.name}" aria-pressed="false" style="left:${n(R + this.step * (i - .5))}px;width:${n(this.step)}px"></button>`).join('');
      const id = 'rt' + ++uid, svg = make('svg', { viewBox: `0 0 ${w} ${h}`, width: w, height: h, 'aria-hidden': 'true' }, this);
      svg.innerHTML = `<defs><filter id="${id}" x="-50%" y="-50%" width="200%" height="220%"><feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#141E19" flood-opacity="${L.shadow || 0}"/></filter><linearGradient id="${id}g" x1=".2" y1="0" x2=".7" y2="1"><stop/><stop offset="1"/></linearGradient></defs>`; this.stops = svg.querySelectorAll('stop');
      this.lines = [0, 1, 2, 3].map(i => make('rect', { x: n(R + this.step * (i + .5) - 1), y: n(h * .29), width: 2, height: n(h * .42), rx: 1, class: 'ln5' }, svg));
      this.small = MOODS.map(m => { const f = face(svg); f.g.setAttribute('class', 'sm5'); draw(f, m, 1, L.dots); return f; });
      this.ball = make('g', {}, svg); this.disc = make('circle', { r: n(R), fill: `url(#${id}g)`, ...(L.shadow ? { filter: `url(#${id})` } : {}) }, this.ball); this.big = face(this.ball);
      this.p = 3; this.v = 0; this.goal = 3; this.size = 0; this.sv = 0; this.on = false; this.t = 0; this.t0 = 0; this.demo = !this.mini && !reduce; this.drag = null;
      const read = () => { const b = this.querySelector('[aria-pressed=true]'), i = b ? +b.dataset.rate - 1 : -1; if (this.drag) return; if (i >= 0) { this.demo = false; if (!this.on || this.mini || reduce) this.p = i; this.goal = i; this.on = true; } else if (!this.demo) this.on = false; if (this.mini || reduce) this.rest(); };
      this.see = new MutationObserver(read); this.see.observe(this, { subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
      if (this.mini) this.on = true; read(); this.paint();
      if (!this.mini) {
        this.onpointerdown = e => { if (e.button) return; e.preventDefault(); this.setPointerCapture(e.pointerId); this.demo = false; const q = this.where(e); if (!this.on) { this.p = Math.round(q); this.v = 0; } this.on = true; this.drag = { x: e.clientX, far: false }; this.goal = Math.round(q); };
        this.onpointermove = e => { if (!this.drag) return; if (Math.abs(e.clientX - this.drag.x) > 5) this.drag.far = true; if (!this.drag.far) return; const q = this.where(e); if (Math.round(q) !== Math.round(this.goal) && navigator.vibrate) navigator.vibrate(8); this.goal = q; };
        this.onpointerup = () => this.drop(true); this.onpointercancel = () => this.drop(false);
        if (!reduce) { live.add(this); start(); }
      }
    }
    disconnectedCallback() { live.delete(this); this.see && this.see.disconnect(); }
    where(e) { const b = this.getBoundingClientRect(); return Math.max(0, Math.min(4, ((e.clientX - b.left) / b.width * this.w - this.x0) / this.step)); }
    drop(keep) { if (!this.drag) return; this.drag = null; const i = Math.round(this.goal); if (keep) { this.goal = i; this.querySelector(`[data-rate="${i + 1}"]`).click(); } else { const b = this.querySelector('[aria-pressed=true]'); if (b) this.goal = +b.dataset.rate - 1; else this.on = false; } if (reduce) this.rest(); }
    rest() { const b = this.querySelector('[aria-pressed=true]'); if (b) this.p = +b.dataset.rate - 1; else if (this.mini) this.p = 3; this.v = 0; this.size = this.on ? 1 : 0; this.paint(); }
    paint() {
      const { p, h, step, x0 } = this, z = Math.max(0, this.size), m = at(p, this.look), rush = Math.max(-1, Math.min(1, this.v / 9)), x = x0 + step * p, U = this.R / 50, blink = this.t % 3.6, shut = m.eye[0] < 1 && !this.drag && Math.abs(this.v) < .1 && blink > 3.44 ? Math.max(.12, Math.abs(blink - 3.52) / .08) : 1;
      this.small.forEach((f, i) => { const near = 1 - (1 - c01((Math.abs(i - p) - .42) / .4)) * c01(z); f.g.setAttribute('transform', `translate(${n(x0 + step * i)} ${n(h / 2 - 1)}) scale(${n(U * .74 * (.6 + .4 * near))})`); f.g.style.opacity = n(near); });
      this.lines.forEach((l, i) => { l.style.opacity = n(1 - (1 - c01((Math.abs(i + .5 - p) - .62) / .3)) * c01(z)); });
      this.ball.style.display = z < .01 ? 'none' : ''; this.ball.setAttribute('transform', `translate(${n(x)} ${n(h / 2)}) scale(${n(z * (1 + .05 * Math.abs(rush)))} ${n(z * (1 - .05 * Math.abs(rush)))})`);
      this.stops[0].style.stopColor = rgb(m.top); this.stops[1].style.stopColor = rgb(m.ball); this.big.g.style.color = rgb(m.ink); this.big.g.setAttribute('transform', `translate(${n(rush * 7)} -1) rotate(${n(rush * 14)}) scale(${n(U)})`); draw(this.big, m, shut, this.look.dots);
    }
    tick(now) {
      if (!this.checkVisibility() || this.closest('.joining')) { this.t0 = this.t = 0; return; }
      let dt = this.t0 ? Math.min(.05, (now - this.t0) / 1000) : 0; this.t0 = now; this.t += dt;
      if (this.demo) { const u = this.t - .7; if (u > 0 && u < 2.9) { if (!this.on) { this.on = true; this.p = 0; this.v = 0; } this.goal = Math.min(4, Math.floor(u / .5)); } else if (u >= 2.9) { this.demo = false; this.on = false; } }
      const K = this.drag && this.drag.far ? 900 : 210, D = this.drag && this.drag.far ? 52 : 21; // follows the finger closely, then settles with a small roll
      for (; dt > 0; dt -= .008) { const s = Math.min(.008, dt); this.v += ((this.goal - this.p) * K - this.v * D) * s; this.p += this.v * s; this.sv += (((this.on ? this.drag ? 1.06 : 1 : 0) - this.size) * 320 - this.sv * 24) * s; this.size += this.sv * s; }
      this.paint();
    }
  }
  customElements.define('eq-rate', Rate);
  const css = document.createElement('style'); css.textContent = 'eq-rate{position:absolute;display:block;border-radius:99px;background:var(--rt-bg,#fff);box-shadow:var(--rt-sh,none);touch-action:pan-y;cursor:pointer;user-select:none;-webkit-user-select:none}eq-rate button{position:absolute;top:0;height:100%;border-radius:20px;pointer-events:none}eq-rate button:focus-visible{outline:3px solid var(--rt-focus,#00733B);outline-offset:2px;z-index:1}eq-rate svg{position:absolute;inset:0;overflow:visible;pointer-events:none}eq-rate .sm5{color:var(--rt-ink,#8E9692)}eq-rate .ln5{fill:var(--rt-line,#E6EAE7)}'; document.head.append(css);
  let going = false; const frame = now => { if (!live.size) { going = false; return; } live.forEach(o => o.tick(now)); requestAnimationFrame(frame); }, start = () => { if (!going) { going = true; requestAnimationFrame(frame); } };
})();
