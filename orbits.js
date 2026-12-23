/* <eq-orbits v="even|steps|eight|halo"> — four versions of the logo's six dots circling Mom, for option 1's Pre-call.
   The same rules in all four: every dot is a true circle that never changes size or shape, the space around the photo is the same on every side,
   the gaps between dots are equal, and one loop is 12 seconds = four double rings of an Indian phone.
   even    the dots leave the logo one by one, circle Mom at one steady speed, and return
   steps   the logo opens into a ring and Mom appears inside it. Every ring of the phone moves the dots on
   eight   the dots flow around Equal and Mom in one figure of eight, passing between each other in the middle
   halo    Equal slides behind Mom and becomes a halo that carries the dots, and opens a little with every ring */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, TAU = Math.PI * 2, LOOP = 12, RINGS = [0, .6, 3, 3.6, 6, 6.6, 9, 9.6], Y = 186, MID = 196.5;
  const c01 = v => Math.max(0, Math.min(1, v)), lerp = (a, b, t) => a + (b - a) * t, soft = v => { v = c01(v); return v * v * (3 - 2 * v); }, io = v => { v = c01(v); return v * v * v * (v * (6 * v - 15) + 10); };
  const slot = (k, x, y, r) => [x + (k % 3 - 1) * 2 * r, y + (k < 3 ? -r : r)]; // the logo: six dots that touch
  // position and speed both match where two parts of a path meet, so nothing jerks
  const hermite = (p, v, q, w, d, s) => { const a = s * s * s, b = s * s; return [0, 1].map(i => (2 * a - 3 * b + 1) * p[i] + (a - 2 * b + s) * d * v[i] + (3 * b - 2 * a) * q[i] + (a - b) * d * w[i]); };

  /* ---------- the joined circles, for "even" and "eight" ---------- */
  const DOT = 6, EQ = { x: 115, y: Y, r: 58.5, photo: 38.5 }, MOM = { x: 257, y: Y, r: 78, photo: 58 }, RE = 48.5, RM = 68; // RE and RM: the exact middle of the white band
  function blob(c1, c2, RB) { // two circles joined by tangent bridge circles
    const d = c2.x - c1.x, a = (d * d + (c1.r + RB) ** 2 - (c2.r + RB) ** 2) / (2 * d), h = Math.sqrt((c1.r + RB) ** 2 - a * a), px = c1.x + a;
    const tp = (c, s) => `${(c.x + (px - c.x) * c.r / (c.r + RB)).toFixed(2)} ${(c.y + s * h * c.r / (c.r + RB)).toFixed(2)}`;
    return `M ${tp(c1, -1)} A ${RB} ${RB} 0 0 0 ${tp(c2, -1)} A ${c2.r} ${c2.r} 0 1 1 ${tp(c2, 1)} A ${RB} ${RB} 0 0 0 ${tp(c1, 1)} A ${c1.r} ${c1.r} 0 1 1 ${tp(c1, -1)} Z`;
  }
  // every dot leaves the logo, travels `len` seconds along a path, and returns; `gap` seconds apart, which keeps the spacing equal
  function travel(t, { start, gap, out, len, path, leave, back }) {
    return leave.map((s, k) => {
      const v = t - start - k * gap, a = slot(s, EQ.x, Y, DOT), b = slot(back[k], EQ.x, Y, DOT), at = u => { const p = path(u), q = path(u + .001); return [p, [(q[0] - p[0]) / .001, (q[1] - p[1]) / .001]]; };
      if (v <= 0) return [...a, 0]; if (v >= 2 * out + len) return [...b, 0];
      if (v < out) { const [p, w] = at(0); return [...hermite(a, [0, 0], p, w, out, v / out), soft(v / out * 1.5)]; }
      if (v < out + len) return [...path(v - out), 1];
      const [p, w] = at(len), q = (v - out - len) / out; return [...hermite(p, w, b, [0, 0], out, q), 1 - soft(q * 1.5 - .5)];
    });
  }
  const RIGHT = [2, 5, 1, 4, 0, 3], LEFT = [0, 3, 1, 4, 2, 5], rad = d => d * Math.PI / 180;
  const EVEN = { start: .7, gap: TAU / 6 / 2, out: 1.1, len: rad(650) / 2, leave: RIGHT, back: LEFT, path: u => { const a = rad(215) + u * 2; return [MOM.x + Math.cos(a) * RM, Y + Math.sin(a) * RM]; } };
  const D = MOM.x - EQ.x, B = Math.acos((RE + RM) / D), LINE = Math.sqrt(D * D - (RE + RM) ** 2), HALF = RE * (Math.PI - B), FULL = RM * (TAU - 2 * B), LONG = 2 * HALF + 2 * LINE + FULL, SPEED = LONG / 4.95;
  function eight(s) { // walk the figure of eight by distance, from the far left of Equal's circle
    s = ((s % LONG) + LONG) % LONG; const on = (c, r, a) => [c.x + Math.cos(a) * r, Y + Math.sin(a) * r], mix = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
    if (s < HALF) return on(EQ, RE, -Math.PI - s / RE); s -= HALF; if (s < LINE) return mix(on(EQ, RE, B), on(MOM, RM, Math.PI + B), s / LINE); s -= LINE;
    if (s < FULL) return on(MOM, RM, Math.PI + B + s / RM); s -= FULL; if (s < LINE) return mix(on(MOM, RM, Math.PI - B), on(EQ, RE, -B), s / LINE); s -= LINE; return on(EQ, RE, -B - s / RE);
  }
  const EIGHT = { start: .5, gap: 4.95 / 6, out: .85, len: 4.95, leave: LEFT, back: RIGHT, path: u => eight(u * SPEED) };

  /* ---------- the logo opening into a ring, for "steps" and "halo" ---------- */
  const AROUND = [0, 1, 2, 5, 4, 3]; // the logo's slots, clockwise. Its dots are already almost sixty degrees apart
  function open(e, turn, x, r, R, total, late) { // e: 0 = logo, 1 = ring. After whole sixths of a turn every dot has a slot to drop into
    const m = late ? Math.round(total / (TAU / 6)) : 0, th = turn - m * TAU / 6;
    return AROUND.map((_, n) => { const i = (n + m) % 6, [sx, sy] = slot(AROUND[i], 0, 0, r), hex = rad(-150 + 60 * i); let d = Math.atan2(sy, sx) - hex; d = Math.atan2(Math.sin(d), Math.cos(d)); const a = hex + d * (1 - e) + th, p = lerp(Math.hypot(sx, sy), R, e); return [x + Math.cos(a) * p, Y + Math.sin(a) * p, 0]; });
  }
  const spring = s => s <= 0 ? 0 : 1 - Math.exp(-9.8 * s) * (Math.cos(10 * s) + .98 * Math.sin(10 * s)); // one clean step with a small settle
  const pulse = t => { let v = 0; for (const at of RINGS) { const s = (t - at + LOOP) % LOOP; if (s < .55) v += Math.sin(Math.PI * s / .55) ** 2; } return v; };

  const SCENE = {
    even: t => ({ dots: travel(t, EVEN) }),
    eight: t => ({ dots: travel(t, EIGHT) }),
    steps: t => {
      const e = io((t - .15) / 1.15) * (1 - io((t - 10.6) / 1.15)), total = TAU, r = 9, R = 83;
      let turn = TAU / 6 * (io((t - .15) / 1.15) + io((t - 10.6) / 1.15)) + TAU / 6 * soft((t - 1) / 9.8); for (const at of RINGS.slice(2)) turn += TAU / 12 * spring(t - at);
      return { dots: open(e, turn, MID, r, R, total, t > 6), disc: lerp(50, 100, e), photo: Math.max(0, lerp(r, R, e) - r - 8), mx: MID };
    },
    halo: t => {
      const e = io((t - .4) / 1.6) * (1 - io((t - 10) / 1.6)), total = TAU * 8 / 6, p = pulse(t) * e, ramp = v => v <= 0 ? 0 : v < 1 ? v * v / 2 : v - .5; // speeds up, holds one speed, slows down
      const u = t - .4, span = 11.2, turn = total * (ramp(u / 1.6) - ramp((u - span + 1.6) / 1.6)) / (span / 1.6 - 1), mx = lerp(250, MID, e), ex = lerp(130, MID, e);
      return { dots: open(e, turn, ex, 8, 81.5 + 3 * p, total, t > 6), disc: lerp(46, 96, e) + 6 * p, ex, photo: 62, mx };
    }
  };

  let uid = 0; const live = new Set();
  class Orbits extends HTMLElement {
    connectedCallback() {
      const id = 'ob' + ++uid, v = this.v = SCENE[this.getAttribute('v')] ? this.getAttribute('v') : 'even', pair = v === 'even' || v === 'eight', r = pair ? DOT : v === 'steps' ? 9 : 8;
      const photo = (x, z) => `<g data-mom transform="translate(${x} ${Y})"><g data-scale>${v === 'halo' ? `<circle r="${z + 5}" fill="#fff"/>` : ''}<g clip-path="url(#${id}c)"><circle r="${z}" fill="#CDEFE0"/><image href="assets/brand/mom.webp" x="${-1.1 * z}" y="${-1.08 * z}" width="${2.2 * z}" height="${2.93 * z}" preserveAspectRatio="xMidYMid slice"/></g></g></g>`;
      const z = pair ? MOM.photo : v === 'steps' ? 66 : 62;
      this.innerHTML = `<svg viewBox="0 0 393 300" width="393" height="300" style="display:block;overflow:visible" aria-hidden="true"><defs><clipPath id="${id}c"><circle r="${z}"/></clipPath>
        <radialGradient id="${id}g" cx=".64" cy=".28" r=".8"><stop offset="0" stop-color="#E4FFB0"/><stop offset=".665" stop-color="#A6E86A"/><stop offset="1" stop-color="#4DB86A"/></radialGradient>
        <filter id="${id}s" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#0B2E1B" flood-opacity=".12"/></filter></defs>
        ${`<circle data-echo fill="none" stroke="#fff" stroke-width="2" opacity="0"/>`.repeat(2)}
        ${pair ? `<path data-shape d="${blob(EQ, MOM, 26)}" fill="#fff" filter="url(#${id}s)"/>${photo(MOM.x, z)}<circle cx="${EQ.x}" cy="${Y}" r="${EQ.photo}" fill="url(#${id}g)"/>` : `<circle data-disc cx="${MID}" cy="${Y}" fill="${v === 'halo' ? `url(#${id}g)` : '#fff'}" filter="url(#${id}s)"/>`}
        ${v === 'halo' ? '' : pair ? '' : photo(MID, z)}<g data-dots>${`<circle r="${r}"/>`.repeat(6)}</g>${v === 'halo' ? photo(MID, z) : ''}</svg>`;
      const q = s => this.querySelector(s); this.z = z; this.pair = pair; this.p = { dots: [...q('[data-dots]').children], disc: q('[data-disc]'), mom: q('[data-mom]'), scale: q('[data-scale]'), echo: [...this.querySelectorAll('[data-echo]')] };
      this.setAttribute('role', 'img'); this.setAttribute('aria-label', 'Equal’s six dots circling Mom'); this.t = 0; this.t0 = 0; this.fast = 0; this.want = 0;
      this.onpointerdown = () => { this.want = 1; };
      if (reduce || this.closest('.mini')) this.show(5.5); else { this.show(0); live.add(this); start(); }
    }
    disconnectedCallback() { live.delete(this); }
    show(t) { // draw the moment t, in seconds
      t %= LOOP; const s = SCENE[this.v](t), p = this.p, n = v => v.toFixed(3);
      s.dots.forEach(([x, y, c], i) => { const d = p.dots[i]; d.setAttribute('cx', n(x)); d.setAttribute('cy', n(y)); d.style.fill = this.v === 'steps' ? '#00B140' : c <= 0 ? '#0B2E1B' : `color-mix(in srgb,#00B140 ${Math.round(c * 100)}%,#0B2E1B)`; });
      if (s.disc) p.disc.setAttribute('r', n(s.disc)); if (s.ex) p.disc.setAttribute('cx', n(s.ex));
      if (s.mx) { p.mom.setAttribute('transform', `translate(${n(s.mx)} ${Y})`); p.scale.setAttribute('transform', `scale(${n(s.photo / this.z)})`); p.scale.setAttribute('opacity', n(soft((s.photo - 8) / 26))); }
      const base = this.pair ? MOM.r : s.disc, x = this.pair ? MOM.x : s.ex || MID; // each ring of the phone sends out one soft circle
      p.echo.forEach((el, i) => { let a = 0, R = base; for (let k = i; k < RINGS.length; k += 2) { const q = (t - RINGS[k] + LOOP) % LOOP / 1.3; if (q < 1) { a = .85 * (1 - q) * soft(q * 8); R = base + 22 * (1 - (1 - q) ** 2); } } el.setAttribute('cx', n(x)); el.setAttribute('cy', Y); el.setAttribute('r', n(R)); el.setAttribute('opacity', n(a)); });
    }
    tick(now) {
      if (!this.checkVisibility()) { this.t0 = this.t = 0; return; }
      const dt = this.t0 ? Math.min(64, now - this.t0) / 1000 : 0; this.t0 = now; this.want = Math.max(0, this.want - dt / 1.6); this.fast += (this.want - this.fast) * (1 - Math.exp(-dt * 7)); // a tap makes the dots race, then they ease back
      this.t = (this.t + dt * (1 + 2.4 * this.fast)) % LOOP; this.show(this.t);
    }
  }
  let going = false; const frame = now => { if (!live.size) { going = false; return; } live.forEach(o => o.tick(now)); requestAnimationFrame(frame); }, start = () => { if (!going) { going = true; requestAnimationFrame(frame); } };
  customElements.define('eq-orbits', Orbits);
})();
