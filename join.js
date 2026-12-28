/* <eq-join>: the "Join" celebration (connecting-dots.html) for use inside a screen. Loose dots drift, rush together,
   and land as the Equal logo. It plays once and stays on the logo; tap it to play again. It sends a "landed" event when the logo is there. "still" shows only the logo.
   Colours: --dot, --disc, --logo. */
(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // radius, distance, angle, drift, launch delay: the same measured values as connecting-dots.html
  const DOTS = [[22, 206, 233, 23, 0], [21, 158, 196, 9, 460], [12, 262, 31, 18, 40], [11.5, 234, -66, 14, 330], [11.5, 166, 152, 15, 130], [7.5, 206, 80, 17, 60], [7, 117, -1, 20, 170], [6, 152, -122, 26, 600], [3.2, 163, -42, 22, 780], [3, 144, 105, 16, 620]];
  const FLOAT = 1760, PULL = 620, LAND = FLOAT + PULL, SIZE = 90, AREA = DOTS.reduce((a, d) => a + d[0] * d[0], 0);
  const c01 = v => Math.max(0, Math.min(1, v)), back = t => { t = c01(t) - 1; return 1 + 2.7 * t * t * t + 1.7 * t * t; };
  const pos = ([, R, a, w, L], i, t) => {
    const u = t - L, q = c01((t - FLOAT - (i % 4) * 22) / (PULL - 66)); if (u <= 0 || q >= 1) return null;
    const out = 1 - Math.exp(-u / 135), k = R * out * (1 - Math.pow(q, 2.7)), th = (a + w * (t - 1920) / 1000 + 26 * (1 - out) + 22 * q * q) * Math.PI / 180;
    return [Math.cos(th) * k, Math.sin(th) * k];
  };
  let n = 0;
  class Join extends HTMLElement {
    connectedCallback() {
      const id = `join-goo${++n}`; this.innerHTML = `<svg viewBox="-285 -285 570 570" role="img" aria-label="Loose dots come together and become the Equal logo"><defs><filter id="${id}" x="-285" y="-285" width="570" height="570" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="9"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"/></filter></defs><circle class="r" fill="none" stroke="var(--disc)"/><g class="b"><circle class="c"/></g><g class="s"></g><g class="m" fill="var(--logo)"></g></svg>`;
      const $ = s => this.querySelector(s); this.goo = `url(#${id})`; this.ring = $('.r'); this.big = $('.b'); this.core = $('.c'); const mk = (t, p) => p.appendChild(document.createElementNS(NS, t));
      this.lines = DOTS.map(d => { const l = mk('line', d[0] < 8 ? $('.s') : this.big); l.setAttribute('stroke-linecap', 'round'); l.style.stroke = 'var(--dot)'; return l; }); this.logo = [0, 1, 2, 3, 4, 5].map(() => mk('circle', $('.m')));
      this.quiet = !!this.closest('.mini') || reduce || window.EQ_STILL || this.hasAttribute('still'); this.t = 0; if (this.quiet) { this.draw(9999); return; }
      this.onclick = () => { this.t = 0; }; this.draw(0); this.run = (this.run || 0) + 1; const mine = this.run; let last = performance.now();
      const go = now => { if (!this.isConnected || this.run !== mine) return; const dt = Math.min(50, now - last); last = now; if (!this.clientWidth) this.t = 0; else if (this.t < LAND + 900) { const was = this.t; this.t += dt; this.draw(this.t); if (was < LAND + 750 && this.t >= LAND + 750) this.dispatchEvent(new Event('landed')); } requestAnimationFrame(go); }; requestAnimationFrame(go);
    }
    draw(t) {
      let mass = 0;
      DOTS.forEach((d, i) => {
        const p = pos(d, i, t), l = this.lines[i]; if (t >= FLOAT && !p) mass += d[0] * d[0]; l.style.display = p ? '' : 'none'; if (!p) return;
        const o = pos(d, i, t - 8) || [0, 0], vx = p[0] - o[0], vy = p[1] - o[1], v = Math.hypot(vx, vy), len = Math.min(v * 4.25, d[0] * 3.4 + 14), k = v ? len / 2 / v : 0;
        l.setAttribute('x1', p[0] - vx * k); l.setAttribute('y1', p[1] - vy * k); l.setAttribute('x2', p[0] + vx * k + .01); l.setAttribute('y2', p[1] + vy * k); l.setAttribute('stroke-width', 2 * d[0] / Math.sqrt(1 + len / (2.6 * d[0])));
      });
      const s = t - LAND, r = s < 0 ? Math.sqrt(mass / AREA) * SIZE * .8 : SIZE * (1 + .13 * Math.sin(c01(s / 250) * Math.PI) - (.2 - .2 * c01(s / 70))), rp = c01(s / 520);
      this.core.setAttribute('r', r); this.core.style.fill = `color-mix(in srgb,var(--disc) ${Math.round(100 * c01((s + 40) / 110))}%,var(--dot))`;
      t > FLOAT && s < 120 ? this.big.setAttribute('filter', this.goo) : this.big.removeAttribute('filter');
      this.ring.style.display = s > 0 && rp < 1 ? '' : 'none'; this.ring.setAttribute('r', SIZE * (1 + 1.1 * (1 - Math.pow(1 - rp, 3)))); this.ring.setAttribute('stroke-width', 16 - 15 * rp); this.ring.setAttribute('opacity', .45 * (1 - rp));
      const u = SIZE / 58; this.logo.forEach((c, i) => { c.setAttribute('cx', (i % 3 - 1) * 14 * u); c.setAttribute('cy', ((i / 3 | 0) - .5) * 14 * u); c.setAttribute('r', s > 90 + i * 38 ? Math.max(0, 7 * u * back((s - 90 - i * 38) / 300)) : 0); });
    }
  }
  customElements.define('eq-join', Join);
  const css = document.createElement('style'); css.textContent = 'eq-join{position:absolute;display:block;cursor:pointer}eq-join svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}'; document.head.append(css);
})();
