/* <eq-smile> — the Equal logo melts into a smile, winks, and melts back.
   Logo: six dots, 24 wide, each touching the next, across and down. Smile: two eyes and one exact arc.
   The mouth is three strokes that share their end points on the same circle, so together they are a single clean curve. */
(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', D = 24, CYCLE = 6800, N = 16, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, live = new Set(); let uid = 0;
  const c01 = v => Math.max(0, Math.min(1, v)), lerp = (a, b, t) => a + (b - a) * t, io = t => { t = c01(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }, back = t => { t = c01(t); const u = t - 1; return 1 + 2.200 * u * u * u + 1.200 * u * u; };
  const EYE = { x: 20, top: -25, bottom: -14, w: 11.5 }, MOUTH = { y: -11, r: 33, from: 26, to: 154, w: 8.500 };
  // which dot becomes what: [column, row, part]. The two outer top dots are the eyes; the rest pour into the mouth
  const DOTS = [[-1, -1, 'eye'], [1, -1, 'eye'], [-1, 1, 0], [0, 1, 1], [0, -1, 1], [1, 1, 2]];
  const spot = ([c, r]) => [c * D, r * D / 2];
  function shape(d, bend) { // the points of one part of the finished smile
    const [c, , part] = d; if (part === 'eye') return i => [c * EYE.x, lerp(EYE.top, EYE.bottom, i / N)];
    const span = (MOUTH.to - MOUTH.from) / 3, a1 = MOUTH.to - span * part, a0 = a1 - span; return i => { const a = lerp(a1, a0, i / N) * Math.PI / 180; return [Math.cos(a) * MOUTH.r, MOUTH.y + Math.sin(a) * MOUTH.r * bend]; };
  }
  class Smile extends HTMLElement {
    connectedCallback() {
      const id = 'sm' + ++uid; this.innerHTML = `<svg viewBox="-54 -38 108 76" width="100%" height="100%" style="display:block;overflow:visible" aria-hidden="true"><defs><filter id="${id}" x="-60" y="-50" width="120" height="100" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="0"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"/></filter></defs><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${'<path/>'.repeat(6)}</g></svg>`;
      this.g = this.querySelector('g'); this.paths = [...this.g.children]; this.blur = this.querySelector('feGaussianBlur'); this.url = `url(#${id})`; this.t0 = 0;
      if (reduce || this.closest('.mini')) this.draw(3000); else { live.add(this); start(); }
    }
    disconnectedCallback() { live.delete(this); }
    draw(t) {
      // 0–900 logo · 900–2000 melt · smile, wink at 3400 · 5000–6100 melt back · logo
      const opening = t < 3600, base = opening ? (t - 900) / 1100 : 1 - (t - 5000) / 1100, wink = Math.sin(Math.PI * c01((t - 3400) / 260)), bend = 1 + (opening ? .16 * Math.sin(Math.PI * c01((t - 1800) / 520)) * Math.exp(-c01((t - 1800) / 520)) : 0);
      DOTS.forEach((d, k) => {
        const late = [.02, .02, .1, 0, .16, .1][k], m = io((base - late) / .84), eye = d[2] === 'eye', [x, y] = spot(d), to = shape(d, bend), spread = io((base - late - .12) / .72); let s = '';
        for (let i = 0; i <= N; i++) {
          let [X, Y] = to(i); const mid = to(N / 2); X = mid[0] + (X - mid[0]) * spread; Y = mid[1] + (Y - mid[1]) * spread; // it travels as a drop first, then stretches along the curve
          if (eye && d[0] === 1) Y = lerp(Y, (EYE.top + EYE.bottom) / 2 + 2, wink);
          s += (i ? 'L' : 'M') + lerp(x, X, m).toFixed(2) + ' ' + (lerp(y, Y, m) + (i === 0 ? .01 : 0)).toFixed(2);
        }
        const w = lerp(D + .2, eye ? EYE.w : MOUTH.w, io((base - late - .06) / .84)); this.paths[k].setAttribute('d', s); this.paths[k].setAttribute('stroke-width', (eye && d[0] === 1 ? lerp(w, 7, wink * m) : w).toFixed(2));
      });
      const goo = 4.600 * Math.pow(Math.sin(Math.PI * c01(base)), .7); if (goo > .25) { this.blur.setAttribute('stdDeviation', goo.toFixed(2)); this.g.setAttribute('filter', this.url); } else this.g.removeAttribute('filter'); // sticky only while it moves, exact at rest
    }
    tick(now) { if (!this.checkVisibility()) { this.t0 = 0; return; } if (!this.t0) this.t0 = now; this.draw((now - this.t0) % CYCLE); }
  }
  let going = false; const frame = now => { if (!live.size) { going = false; return; } live.forEach(s => s.tick(now)); requestAnimationFrame(frame); }, start = () => { if (!going) { going = true; requestAnimationFrame(frame); } };
  customElements.define('eq-smile', Smile);
})();
