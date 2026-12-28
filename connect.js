/* <eq-connect> — "Equal connects to Mom" as one reusable piece. Same drawing, path and timing as precall-connect.html.
   mode="loop"   the six dots run around Mom, then around Equal, and drop back
   mode="badge"  joined for a moment, then Equal shrinks and swings under Mom to become her badge (the call has started)
   mode="voice"  gradients revolve around both circles and melt together in the link; who="eq" or who="mom" says who is speaking
   Colours come from CSS: --cx-ring, --cx-dot, --cx-run, --cx-a / --cx-b / --cx-c (Equal's circle), --cx-mom. Add "flat" for no shading, "still" for no motion, out="7" to push the badge further down and to the right. */
(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', W = 232, H = 136, RB = 26, DOT = 4.4737;
  const MOM = { x: 164, y: 68, r: 66 }, EQ = { x: 48, y: 68, r: 46 }, MI = { x: 164, y: 68, r: 58 }, EI = { x: 48, y: 68, r: 38 };
  const SLOTS = [-1, 1].flatMap(v => [-1, 0, 1].map(h => [EI.x + h * 2 * DOT, EI.y + v * DOT])), ORDER = [0, 3, 1, 4, 2, 5];
  const S = { stagger: 85, pop: 560, travel: 3900, ret: 680, hold: 1100, morph: 950, bounce: 1.6, stretch: .28, dsize: .7, jelly: .04 }, LEAD = 120;
  const TOTAL = LEAD + 5 * S.stagger + S.pop + S.travel + S.ret + S.hold;
  const lerp = (a, b, t) => a + (b - a) * t, c01 = v => Math.max(0, Math.min(1, v)), smooth = t => t * t * (3 - 2 * t), rad = d => d * Math.PI / 180;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // the middle of the dark ring, at an angle around an inner circle
  function band(inn, lobe, deg) {
    const ux = Math.cos(rad(deg)), uy = Math.sin(rad(deg)), wx = inn.x - lobe.x, wy = inn.y - lobe.y, b = wx * ux + wy * uy;
    const m = (inn.r - b + Math.sqrt(b * b - (wx * wx + wy * wy - lobe.r * lobe.r))) / 2;
    return { x: inn.x + ux * m, y: inn.y + uy * m };
  }
  function polyline(pts) { // a path you can walk along by distance, 0 to 1
    const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    const L = cum[cum.length - 1];
    return u => { const s = c01(u) * L; let lo = 0, hi = cum.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= s) lo = m; else hi = m; }
      const f = (s - cum[lo]) / (cum[hi] - cum[lo] || 1), a = pts[lo], b = pts[hi]; return { x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f), ang: Math.atan2(b.y - a.y, b.x - a.x) }; };
  }
  const norm = (x, y) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
  const ring = (inn, lobe, a, b) => { const o = [], st = a < b ? .5 : -.5; for (let d = a; st > 0 ? d <= b : d >= b; d += st) o.push(band(inn, lobe, d)); return o; };
  function join(pts, next, k = 11) { // through the link, keeping the direction of travel at both ends
    const p0 = pts[pts.length - 1], pm = pts[pts.length - 3], q3 = next[0], q4 = next[2], [ax, ay] = norm(p0.x - pm.x, p0.y - pm.y), [bx, by] = norm(q4.x - q3.x, q4.y - q3.y);
    const P1 = { x: p0.x + ax * k, y: p0.y + ay * k }, P2 = { x: q3.x - bx * k, y: q3.y - by * k };
    for (let i = 1; i < 60; i++) { const t = i / 60, u = 1 - t; pts.push({ x: u * u * u * p0.x + 3 * u * u * t * P1.x + 3 * u * t * t * P2.x + t * t * t * q3.x, y: u * u * u * p0.y + 3 * u * u * t * P1.y + 3 * u * t * t * P2.y + t * t * t * q3.y }); }
    pts.push(...next); return pts;
  }
  const TP = join(join(ring(EI, EQ, 205, 330), ring(MI, MOM, 205, 515)), ring(EI, EQ, 30, 390)), track = polyline(TP);
  const START = TP[0], END = TP[TP.length - 1], ENDDIR = norm(END.x - TP[TP.length - 3].x, END.y - TP[TP.length - 3].y);
  // voice: the colours that revolve around each side, from dark to light and back, and the room left for their glow
  const PAD = 34, HUES = { mom: [[0, '#0E3A2A'], [.16, '#1493B8'], [.34, '#62D0E6'], [.46, '#C9FBF0'], [.5, '#8CF5C0'], [.62, '#12735A'], [.76, '#3F8BFF'], [.88, '#7FB4FF'], [1, '#0E3A2A']], eq: [[0, '#0E3A2A'], [.2, '#12A150'], [.4, '#7BE38B'], [.52, '#EEFFB0'], [.6, '#BAFF29'], [.76, '#12735A'], [.88, '#22C7A0'], [1, '#0E3A2A']] };

  function bezier(x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by, sx = t => ((ax * t + bx) * t + cx) * t;
    return x => { if (x <= 0) return 0; if (x >= 1) return 1; let lo = 0, hi = 1, t = x; for (let i = 0; i < 22; i++) { if (sx(t) < x) lo = t; else hi = t; t = (lo + hi) / 2; } return ((ay * t + by) * t + cy) * t; };
  }
  const run = bezier(.4, .25, .65, .8), hop = bezier(.2, .7, .25, 1), swing = bezier(.65, 0, .3, 1), back = (t, s) => { const u = t - 1; return 1 + (s + 1) * u * u * u + s * u * u; };

  function blob(c1, r1, c2, r2, RB) { // two circles joined by tangent bridge circles, at any angle
    const dx = c2.x - c1.x, dy = c2.y - c1.y, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, a = (d * d + (r1 + RB) ** 2 - (r2 + RB) ** 2) / (2 * d), h = Math.sqrt(Math.max(0, (r1 + RB) ** 2 - a * a));
    const Pt = { x: c1.x + ux * a - uy * h, y: c1.y + uy * a + ux * h }, Pb = { x: c1.x + ux * a + uy * h, y: c1.y + uy * a - ux * h };
    const tp = (c, r, P) => ({ x: c.x + (P.x - c.x) * r / (r + RB), y: c.y + (P.y - c.y) * r / (r + RB) }), T1 = tp(c1, r1, Pt), T2 = tp(c2, r2, Pt), T3 = tp(c2, r2, Pb), T4 = tp(c1, r1, Pb);
    const inner = (c, p, q) => { const x = Math.abs(Math.atan2(p.y - c.y, p.x - c.x) - Math.atan2(q.y - c.y, q.x - c.x)); return x > Math.PI ? 2 * Math.PI - x : x; };
    const f = p => p.x.toFixed(2) + ' ' + p.y.toFixed(2), R = n => n.toFixed(2);
    return `M ${f(T1)} A ${R(RB)} ${R(RB)} 0 0 1 ${f(T2)} A ${R(r2)} ${R(r2)} 0 ${inner(c2, T2, T3) < Math.PI ? 1 : 0} 0 ${f(T3)} A ${R(RB)} ${R(RB)} 0 0 1 ${f(T4)} A ${R(r1)} ${R(r1)} 0 ${inner(c1, T4, T1) < Math.PI ? 1 : 0} 0 ${f(T1)} Z`;
  }
  const JOINED = blob(MOM, MOM.r, EQ, EQ.r, RB);

  function dot(k, t) { // where dot k is at time t: hop out, run, drop back
    const [sx, sy] = SLOTS[ORDER[k]], t0 = LEAD + k * S.stagger, t1 = t0 + S.pop, t2 = t1 + S.travel, t3 = t2 + S.ret, ds = S.dsize;
    if (t <= t0 || t >= t3) return { x: sx, y: sy, sx: 1, sy: 1, rot: 0, c: 0 };
    const quad = (A, C, B, e) => ({ x: (1 - e) ** 2 * A.x + 2 * (1 - e) * e * C.x + e * e * B.x, y: (1 - e) ** 2 * A.y + 2 * (1 - e) * e * C.y + e * e * B.y, rot: Math.atan2(2 * (1 - e) * (C.y - A.y) + 2 * e * (B.y - C.y), 2 * (1 - e) * (C.x - A.x) + 2 * e * (B.x - C.x)) });
    if (t < t1) { const u = c01((t - t0) / S.pop), v = Math.sin(Math.PI * u), s = lerp(1, ds, smooth(u)) * (u < .12 ? 1 - .18 * Math.sin(u / .12 * Math.PI) : 1);
      return { ...quad({ x: sx, y: sy }, { x: (sx + START.x) / 2 - 6, y: Math.min(sy, START.y) - 16 }, START, hop(u)), sx: s * (1 + S.stretch * v), sy: s / (1 + S.stretch * v), c: smooth(c01(u * 1.6)) }; }
    if (t < t2) { const u = (t - t1) / S.travel, e = run(u), p = track(e), st = Math.min(S.stretch, S.stretch * (run(Math.min(1, u + .004)) - e) / .004 / 2.2); return { x: p.x, y: p.y, rot: p.ang, sx: ds * (1 + st), sy: ds / (1 + st), c: 1 }; }
    const u = c01((t - t2) / S.ret), v = Math.sin(Math.PI * Math.min(1, u * 1.15)), s = lerp(ds, 1, smooth(c01(u * 1.4)));
    return { ...quad(END, { x: END.x + ENDDIR[0] * 12, y: END.y + ENDDIR[1] * 12 }, { x: sx, y: sy }, back(hop(u), S.bounce * .55)), sx: s * (1 + S.stretch * v), sy: s / (1 + S.stretch * v), c: 1 - smooth(c01((u - .35) / .45)) };
  }
  function give(t) { let s = 1; for (let k = 0; k < 6; k++) for (const [at, amp] of [[LEAD + k * S.stagger + S.pop * .12, -.6], [LEAD + k * S.stagger + S.pop + S.travel + S.ret * .62, 1]]) { const q = (t - at) / 1000; if (q > 0) s += S.jelly * amp * Math.sin(q * 22) * Math.exp(-q * 7.5); } return s; }
  const level = t => c01(.45 + .3 * Math.sin(t / 97) + .22 * Math.sin(t / 61 + 1.3) + .16 * Math.sin(t / 223)) * (.72 + .28 * Math.sin(t / 640));

  // the same track for other timings (glass.js): each dot's whole way as points, out of the logo, around Mom, around Equal and back in. momAt and eqAt turn a degree into a point's index
  const HOPS = 24, curve = (A, C, B) => Array.from({ length: HOPS }, (_, i) => { const e = i / HOPS; return { x: (1 - e) ** 2 * A.x + 2 * (1 - e) * e * C.x + e * e * B.x, y: (1 - e) ** 2 * A.y + 2 * (1 - e) * e * C.y + e * e * B.y }; });
  window.EQ_TRACK = { W, H, DOT, SLOTS, ORDER, bezier, momAt: d => HOPS + 310 + Math.round((d - 205) * 2), eqAt: d => HOPS + 990 + Math.round((d - 30) * 2),
    way(i) { const [x, y] = SLOTS[i], s = { x, y }, back = curve(END, { x: END.x + ENDDIR[0] * 12, y: END.y + ENDDIR[1] * 12 }, s).slice(1); return [...curve(s, { x: (x + START.x) / 2 - 6, y: Math.min(y, START.y) - 16 }, START), ...TP, ...back, s]; } };

  let uid = 0; const live = new Set();
  class Connect extends HTMLElement {
    connectedCallback() {
      const id = 'cx' + ++uid, flat = this.hasAttribute('flat');
      this.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" style="overflow:visible;display:block" aria-hidden="true"><defs>
        <radialGradient id="${id}g" cx=".64" cy=".28" r=".8"><stop offset="0" style="stop-color:var(--cx-a,#DEFF9A)"/><stop offset=".665" style="stop-color:var(--cx-b,#BAFF29)"/><stop offset="1" style="stop-color:var(--cx-c,#86C00C)"/></radialGradient>
        <filter id="${id}s" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#00180C" flood-opacity=".22"/></filter><clipPath id="${id}c"><circle cx="${MI.x}" cy="${MI.y}" r="${MI.r}"/></clipPath></defs>
        <g><path d="${JOINED}" style="fill:var(--cx-ring,#0E2A1C)"${flat ? '' : ` filter="url(#${id}s)"`}/><g clip-path="url(#${id}c)"><circle cx="${MI.x}" cy="${MI.y}" r="${MI.r}" style="fill:var(--cx-mom,#CDEFE0)"/><image href="assets/brand/mom.webp" x="${MI.x - MI.r - 5.65}" y="${MI.y - MI.r - 4.6}" width="127.3" height="169.7" preserveAspectRatio="xMidYMid slice"/></g>
        <circle cx="${EI.x}" cy="${EI.y}" r="${EI.r}" fill="url(#${id}g)"/><g>${`<ellipse rx="${DOT}" ry="${DOT}"/>`.repeat(6)}</g></g></svg>`;
      const root = this.querySelector('svg>g'); this.p = { root, blob: root.children[0], eq: root.children[2], dots: [...root.children[3].children] };
      if (!this.hasAttribute('role')) { this.setAttribute('role', 'img'); this.setAttribute('aria-label', 'Equal connecting to Mom'); }
      this.t0 = 0; this.t = 0; this.boost = 0; this.mix = 0; this.onpointerdown = () => { if (reduce || window.EQ_STILL) return; this.boost = 1; this.p.root.animate([{ scale: 1 }, { scale: .93 }, { scale: 1.05 }, { scale: 1 }], { duration: 520, easing: 'ease-out' }); this.p.root.style.transformOrigin = '116px 68px'; }; const mode = this.getAttribute('mode') || 'loop';
      if (mode === 'voice') {
        const svg = this.firstElementChild, box = `position:absolute;left:${-PAD / W * 100}%;top:${-PAD / H * 100}%;width:${(W + 2 * PAD) / W * 100}%;height:${(H + 2 * PAD) / H * 100}%;pointer-events:none`; if (getComputedStyle(this).position === 'static') this.style.position = 'relative';
        this.cvs = [0, 1].map(i => { const c = document.createElement('canvas'); c.style.cssText = box + (i ? `;filter:blur(${Math.max(8, this.clientWidth / 17).toFixed(0)}px)` : ''); svg.before(c); return c; }); this.prepend(this.cvs[1]); svg.style.position = 'relative'; this.p.blob.style.fill = 'none'; this.p.blob.removeAttribute('filter');
      }
      if (this.closest('.mini') || reduce || window.EQ_STILL || this.hasAttribute('still')) { if (mode === 'badge') this.badge(1); else if (mode === 'voice') this.voice(700); else this.loop(reduce ? 0 : 2300); }
      else { if (mode !== 'voice') this.loop(0); live.add(this); start(); }
    }
    disconnectedCallback() { live.delete(this); }
    put(el, x, y, r, sx, sy) { el.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(r * 57.2958).toFixed(1)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})`); }
    tint(el, c) { el.style.fill = c <= 0 ? 'var(--cx-dot,#050F08)' : `color-mix(in srgb,var(--cx-run,#17C45A) ${Math.round(c * 100)}%,var(--cx-dot,#050F08))`; }
    loop(t) { const s = give(t); this.p.eq.setAttribute('r', (EI.r * s).toFixed(2)); for (let k = 0; k < 6; k++) { const d = dot(k, t), el = this.p.dots[ORDER[k]]; this.put(el, d.x, d.y, d.rot, d.sx, d.sy); this.tint(el, d.c); } }
    badge(m) {
      const q = (1 - m) * (1 - m), ang = lerp(Math.PI, Math.PI / 4, m), far = 63.6 + (+this.getAttribute('out') || 0), rd = far + (MOM.x - EQ.x - far) * q, r = 22 + (EQ.r - 22) * q, L = { x: MOM.x + Math.cos(ang) * rd, y: MOM.y + Math.sin(ang) * rd };
      const I = { x: L.x + (EI.x - EQ.x) * (1 - m), y: L.y + (EI.y - EQ.y) * (1 - m), r: r - 8 }, k = I.r / EI.r * lerp(1, 1.3, smooth(m)), p = this.p;
      p.root.setAttribute('transform', `translate(${((W / 2 - MI.x) * m).toFixed(2)} 0)`); p.blob.setAttribute('d', blob(MOM, MOM.r, L, r, lerp(26, 4, smooth(m))));
      p.eq.setAttribute('cx', I.x.toFixed(2)); p.eq.setAttribute('cy', I.y.toFixed(2)); p.eq.setAttribute('r', I.r.toFixed(2));
      SLOTS.forEach(([x, y], i) => { this.put(p.dots[i], I.x + (x - EI.x) * k, I.y + (y - EI.y) * k, 0, k, k); this.tint(p.dots[i], 0); });
    }
    voice(t) { // colour revolves around both circles. The speaker's side swells, brightens and turns faster
      const who = this.getAttribute('who'), goal = who === 'mom' ? 1 : who === 'eq' ? -1 : 0, l = level(t), p = this.p, set = reduce || this.closest('.mini'); this.mix += (goal - this.mix) * (set ? 1 : .07);
      const mom = Math.max(0, this.mix), eq = Math.max(0, -this.mix), on = Math.max(mom, eq), dt = Math.min(.07, (t - (this.vt || t)) / 1000); this.vt = t;
      this.am = (this.am || 0) + dt * (.32 + .72 * mom); this.ae = (this.ae || 2) + dt * (.32 + .72 * eq);
      p.eq.setAttribute('r', (EI.r + 2 * l * eq).toFixed(2)); const b = 1 + eq * .3 * level(t * 1.100);
      SLOTS.forEach(([x, y], i) => { this.put(p.dots[i], EI.x + (x - EI.x) * b, EI.y + (y - EI.y) * b, 0, b, b); this.tint(p.dots[i], 0); }); // the logo grows as one, its dots stay together
      const [cv, glow] = this.cvs, w = this.clientWidth; if (!w) return; const k = Math.min(4, w / W * 2), cw = Math.round((W + 2 * PAD) * k), ch = Math.round((H + 2 * PAD) * k); if (cv.width !== cw) [cv, glow].forEach(c => { c.width = cw; c.height = ch; });
      const c = cv.getContext('2d'), side = this.side || (this.side = document.createElement('canvas')), sc = side.getContext('2d'); if (side.width !== cw) { side.width = cw; side.height = ch; }
      const shape = new Path2D(blob(MOM, MOM.r + 1 + 9 * l * mom, EQ, EQ.r + 1 + 9 * l * eq, 26 + 16 * l * on)), ready = x => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, cw, ch); x.setTransform(k, 0, 0, k, PAD * k, PAD * k); };
      const turn = (x, a, at, stops, lit) => { const g = x.createConicGradient(a, at.x, at.y); stops.forEach(([o, col]) => g.addColorStop(o, col)); x.globalAlpha = lit; x.fillStyle = g; x.fill(shape); x.globalAlpha = 1; };
      ready(c); c.fillStyle = '#0E3A2A'; c.fill(shape); turn(c, this.am, MOM, HUES.mom, .5 + .5 * mom);
      ready(sc); sc.fillStyle = '#0E3A2A'; sc.fill(shape); turn(sc, -this.ae, EQ, HUES.eq, .5 + .5 * eq);
      const m = sc.createLinearGradient(78, 0, 116, 0); m.addColorStop(0, '#000'); m.addColorStop(1, 'rgba(0,0,0,0)'); sc.globalCompositeOperation = 'destination-in'; sc.fillStyle = m; sc.fillRect(-PAD, -PAD, W + 2 * PAD, H + 2 * PAD); // the two melt together in the link
      c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(side, 0, 0); const g = glow.getContext('2d'); g.clearRect(0, 0, cw, ch); g.drawImage(cv, 0, 0); glow.style.opacity = (.35 + .6 * on * (.5 + .5 * l)).toFixed(2);
    }
    tick(now) {
      if (!this.checkVisibility()) { this.t0 = this.t = 0; return; }
      const dt = this.t0 ? Math.min(64, now - this.t0) : 0; this.t0 = now; this.t += dt * (1 + 2.6 * this.boost); this.boost = Math.max(0, this.boost - dt / 1600); const t = this.t, mode = this.getAttribute('mode') || 'loop';
      if (mode === 'badge') { const m = c01((t - 850) / S.morph); if (m !== this.m || m === 0) this.badge(swing(m)); this.m = m; } else if (mode === 'voice') this.voice(t + 400); else this.loop(t % TOTAL);
    }
  }
  let going = false; const frame = now => { if (!live.size) { going = false; return; } live.forEach(c => c.tick(now)); requestAnimationFrame(frame); }, start = () => { if (!going) { going = true; requestAnimationFrame(frame); } };
  customElements.define('eq-connect', Connect);
})();
