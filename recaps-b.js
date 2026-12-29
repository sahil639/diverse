/* The yearly recap in several styles, part 2: styles 5 to 8. The numbers and helpers are in recaps-a.js. */
(() => {
  'use strict';
  const R = window.RECAPS, { D, img, still, SIX, el, rng, countUp, loop, layers, mom } = R;

  /* ==================================================================================================
     5. Collector cards. Tear the pack, then turn over one foil card at a time. Drag a card to tilt it.
     ================================================================================================== */
  const CC = [
    ['#FFB9B0', 'cat-other', D.total, 'Spam calls blocked', 'The Wall'],
    ['#FFD45C', 'bell', D.months[D.best], `Calls in ${D.month}`, `Loud ${D.month}`],
    ['#BAFF29', 'cat-financial', D.kinds[0][1], 'Loan offers refused', 'No, Thank You'],
    ['#CFC3FF', 'bed', D.time, 'Back in your year', 'Deep Sleeper'],
    ['#BFE1FF', 'cat-delivery', D.deliveries, 'Deliveries answered', 'Door Keeper'],
    ['#FFC4DA', 'mom', D.mom, 'Calls from Mom, none missed', 'Mom’s Favourite'],
  ];
  const face = (k, pic) => { const [bg, art, n, l, t] = CC[k]; return `<div class="cc-f" style="--c:${bg}"><div class="cc-top"><b>${t}</b><span>${k + 1}/6</span></div><div class="cc-art ${art === 'mom' || art.startsWith('cat') ? 'round' : ''}">${art === 'mom' ? mom(pic) : img(art)}</div><div class="cc-bot"><b class="${String(n).length > 4 ? 's' : ''}">${n}</b><span>${l}</span></div><i class="foil"></i><i class="shine"></i></div>`; };
  const back = `<div class="cc-k">${SIX()}<b>${D.year}</b></div>`;
  R.styles.push({
    id: 'cards', name: 'Collector cards', bg: '#2A1F63', dark: true,
    why: 'Opening a pack is a small thrill everybody understands. Each fact becomes a foil card worth keeping, and one card is easy to send to the family group.',
    card: { bg: '#2A1F63', dark: true, art: `<div class="cc-mini"><div>${face(3)}</div><div>${face(2)}</div><div>${face(0)}</div></div>`, title: `Your ${D.year} pack is here`, sub: 'Six cards about your year. Open them.', cta: 'Open the pack' },
    steps: ['open', 'total', 'month', 'kinds', 'time', 'home', 'mom', 'sum'],
    mount(stage, api) {
      const root = el('cc'); stage.append(root); let cur = null, at = -1, tx = 0, ty = 0, px = 0, py = 0;
      const lp = loop(root, t => { if (!cur) return; const ax = px * 16 + Math.sin(t / 1300) * 7, ay = py * -14 + Math.cos(t / 1700) * 4; tx += (ax - tx) * .08; ty += (ay - ty) * .08; cur.style.setProperty('--ry', tx.toFixed(2) + 'deg'); cur.style.setProperty('--rx', ty.toFixed(2) + 'deg'); cur.style.setProperty('--sx', (50 + tx * 3.4).toFixed(1) + '%'); cur.style.setProperty('--sy', (50 - ty * 3.4).toFixed(1) + '%'); });
      const mv = e => { const b = stage.getBoundingClientRect(); px = (e.clientX - b.left) / b.width * 2 - 1; py = (e.clientY - b.top) / b.height * 2 - 1; }; stage.addEventListener('pointermove', mv);
      return { show: i => {
        const old = [...root.children], from = at; at = i; old.forEach(o => { if (o === cur && i > from && from > 0) { o.classList.add('gone'); setTimeout(() => o.remove(), still ? 0 : 520); } else if (o.classList.contains('cc-pack') && i > from) { o.classList.add('torn'); setTimeout(() => o.remove(), still ? 0 : 900); } else o.remove(); }); cur = null;
        if (i === 0) { root.append(el('cc-pack', `<div class="tearoff"></div><div class="body">${SIX()}<b>${D.year}</b><span>Six cards<br>about ${D.name}’s year</span>${img('robo')}<i class="foil"></i></div>`), el('cc-hint', 'Tap to tear it open')); return; }
        if (i === 7) { root.append(el('cc-all', `<h5>My ${D.year} collection</h5><div>${CC.map((c, k) => `<div class="cc-s" style="--i:${k}">${face(k, api.pic)}</div>`).join('')}</div>`)); return; }
        cur = el(`cc-card ${still ? '' : i === 1 ? 'rise' : 'flip'}`, `<div class="in"><div class="fr">${face(i - 1)}</div><div class="bk">${back}</div></div>`); root.prepend(cur);
      }, hold: lp.hold, end: () => { lp.end(); stage.removeEventListener('pointermove', mv); } };
    },
  });

  /* ==================================================================================================
     6. Rangoli. A rangoli starts from a grid of dots, like our logo. The year's calls draw one design.
     ================================================================================================== */
  const PW = { white: '#FFF8EC', pink: '#FF5C93', yellow: '#FFC93C', green: '#3FCB6B', orange: '#FF8A3C', blue: '#5AB8FF', lime: '#C6FF4A' };
  function rangoliDots() {
    const G = { grid: [], total: [], month: [], time: [], mom: [] }, put = (k, x, y, r, c, o) => G[k].push({ x, y, r, c, o });
    for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) { const q = Math.hypot(x, y); if (q < 9.6) put('grid', x * 19, y * 19, 1.5, PW.white, q / 10); }
    for (let k = 0; k < D.mom; k++) { const ring = k % 2, n = D.mom / 2, a = (k >> 1) / n * 6.2832; put('mom', Math.cos(a) * (42 + ring * 7), Math.sin(a) * (42 + ring * 7), 2.3, ring ? PW.pink : PW.white, k / D.mom); }
    const hrs = D.mins / 60; for (let h = 0; h < 8; h++) { const f = Math.min(1, hrs - h), a = h / 8 * 6.2832 - 1.5708; for (let s = 0; s <= 26; s++) { const u = s / 26, side = u < .5 ? 1 : -1, v = u < .5 ? u * 2 : 2 - u * 2, rr = 54 + v * 34, w = Math.sin(v * 3.1416) * 13 * side; if (v > f + .02) continue; put('time', Math.cos(a) * rr - Math.sin(a) * w, Math.sin(a) * rr + Math.cos(a) * w, 2.1, h % 2 ? PW.yellow : PW.blue, (h + u) / 8); } }
    const cs = D.kinds.flatMap(([, n], i) => Array(n).fill([PW.green, PW.orange, PW.pink, PW.yellow, PW.blue][i])); let k = 0;
    const per = D.total / 8; for (let ring = 0; ring < 8; ring++) { const n = Math.round(per * (ring + 1)) - Math.round(per * ring), q = 90 + ring * 5.8; for (let j = 0; j < n; j++, k++) { const a = (j + (ring % 2) / 2) / n * 6.2832 - 1.5708, w = Math.sin(a * 12) * 2.4; put('total', Math.cos(a) * (q + w), Math.sin(a) * (q + w), 2.6, cs[k], k / D.total); } }
    D.months.forEach((m, i) => { const a = i / 12 * 6.2832 - 1.5708, L = 16 + m * .34, on = i === D.best; for (let lay = 0; lay < (on ? 3 : 2); lay++) { const sc = 1 - lay * .32; for (let s = 0; s <= 30; s++) { const u = s / 30, side = u < .5 ? 1 : -1, v = u < .5 ? u * 2 : 2 - u * 2, rr = 140 + v * L * sc, w = Math.sin(Math.pow(v, .8) * 3.1416) * Math.min(21, L * .5) * sc * side; put('month', Math.cos(a) * rr - Math.sin(a) * w, Math.sin(a) * rr + Math.cos(a) * w, on ? 2.7 : 2.2, on ? [PW.lime, PW.yellow, PW.pink][lay] : [PW.white, PW.orange][lay], (i + u) / 12); } } });
    return G;
  }
  R.styles.push({
    id: 'rangoli', name: 'Rangoli', bg: '#8F2F20', dark: true,
    why: 'A rangoli begins as a grid of dots, just like our logo. Each fact draws the next ring, so everybody ends the year with a design nobody else has.',
    card: { bg: '#8F2F20', dark: true, art: '<canvas class="ra-mini" width="480" height="480"></canvas>', title: `Your ${D.year}, drawn in colour`, sub: 'A rangoli made only from your calls.', cta: 'Draw my rangoli' },
    steps: ['open', 'total', 'kinds', 'month', 'time', 'mom', 'sum'],
    // draws rings into any canvas; q(ring) is how far that ring has been drawn, 0 to 1
    paint(g, G, q, a, cx, cy, s, rot = 0) {
      for (const k of ['grid', 'total', 'month', 'time', 'mom']) { const p = q(k); if (p <= 0) continue; const al = a(k), turn = k === 'grid' ? 0 : rot * (k === 'time' || k === 'mom' ? -1 : 1), cs = Math.cos(turn), sn = Math.sin(turn);
        for (const d of G[k]) { const u = Math.min(1, Math.max(0, (p * 1.12 - d.o) * 12)); if (!u) continue; const drop = (1 - u) * -16; g.globalAlpha = al * u; g.fillStyle = q.color?.(k, d) || d.c; g.beginPath(); g.arc(cx + (d.x * cs - d.y * sn) * s, cy + (d.x * sn + d.y * cs) * s + drop, d.r * s * (1 + (1 - u) * .8), 0, 7); g.fill(); } } g.globalAlpha = 1;
    },
    mount(stage, api) {
      const S = this, cv = document.createElement('canvas'), px = api.pic ? 3 : Math.min(3, devicePixelRatio || 1), W = api.pic ? 480 : 393; cv.className = 'full'; cv.width = W * px; cv.height = 852 * px; if (api.pic) cv.style.cssText = 'left:-43px;width:480px'; stage.append(cv); const g = cv.getContext('2d'), G = rangoliDots();
      // the floor: red oxide with faint sweeps and specks
      const fl = document.createElement('canvas'); fl.width = W; fl.height = 852; { const f = fl.getContext('2d'), r = rng(3); f.fillStyle = '#8F2F20'; f.fillRect(0, 0, W, 852); for (let i = 0; i < 90; i++) { f.strokeStyle = `rgba(${r() > .5 ? '255,170,130' : '60,10,0'},${.02 + r() * .03})`; f.lineWidth = 10 + r() * 40; f.beginPath(); f.arc(r() * W, r() * 1500 - 300, 200 + r() * 500, 0, 7); f.stroke(); } for (let i = 0; i < 2600; i++) { f.fillStyle = `rgba(${r() > .5 ? '255,205,170' : '50,8,0'},${r() * .12})`; f.fillRect(r() * W, r() * 852, 1.2, 1.2); } }
      const need = { total: 1, kinds: 2, month: 3, time: 4, mom: 5 }, prog = { grid: 0, total: 0, kinds: 0, month: 0, time: 0, mom: 0 }, al = { grid: 1, total: 1, month: 1, time: 1, mom: 1 }; let at = 0;
      const draw = t => { g.setTransform(px, 0, 0, px, 0, 0); g.drawImage(fl, 0, 0); const q = k => prog[k]; q.color = (k, d) => k === 'total' && d.o > prog.kinds * 1.02 - .01 ? PW.white : null; S.paint(g, G, q, k => al[k], W / 2, at === 6 ? 452 : 500, at === 6 ? .9 : 1, at === 6 && !api.pic ? t / 26000 : 0); };
      const lp = loop(cv, (t, dt) => { prog.grid = Math.min(1, prog.grid + dt / 900); for (const k in need) prog[k] = Math.max(0, Math.min(1, prog[k] + (at >= need[k] ? dt : -dt * 3) / (k === 'total' ? 2600 : 1700))); const focus = ['grid', 'total', 'total', 'month', 'time', 'mom'][at]; for (const k in al) { const to = at === 6 ? (k === 'grid' ? .15 : 1) : k === focus ? 1 : k === 'grid' ? .4 : .5; al[k] += (to - al[k]) * Math.min(1, dt / 260); } draw(t); });
      const TX = [['', 'It begins with a grid of dots.', `Your calls from ${D.year} will draw the rest.`], [D.total, 'spam calls blocked.', 'One dot for each. Your phone never rang.'], [D.kinds[0][1], 'were about loans.', ''], [D.months[D.best], `came in ${D.month}.`, 'Twelve petals. The longest is your noisiest month.'], [D.time, 'back in your year.', 'One petal for every hour.'], [D.mom, 'calls from Mom.', 'She sits at the centre. You didn’t miss one.'], ['', `${D.name}’s ${D.year}`, '']];
      const lay = layers(stage, i => { const [n, a, b] = TX[i]; return `<div class="ra-tx">${n ? `<b ${typeof n === 'number' ? `data-n="${n}"` : ''}>${n}</b>` : ''}<h5 class="${n ? '' : 'xl'}">${a}</h5>${b ? `<p>${b}</p>` : ''}${i === 2 ? `<ul class="ra-key">${D.kinds.map(([k, c], x) => `<li style="--c:${[PW.green, PW.orange, PW.pink, PW.yellow, PW.blue][x]}">${k} ${c}</li>`).join('')}</ul>` : ''}</div>${i >= 5 ? `<div class="ra-mom ${i === 6 ? 'end' : ''}">${mom(api.pic)}</div>` : ''}${i === 6 ? `<div class="ra-sum"><div><b>${D.total}</b>spam calls blocked</div><div><b>${D.time}</b>saved</div><div><b>${D.mom}</b>calls from Mom</div></div>` : ''}`; });
      return { show: i => { at = i; if (still || api.pic) { for (const k in prog) prog[k] = k === 'grid' || i >= need[k] ? 1 : 0; for (const k in al) al[k] = k === 'grid' ? .15 : 1; draw(0); } lay(i); }, hold: lp.hold, end: lp.end };
    },
  });
  R.miniRangoli = cv => { const g = cv.getContext('2d'), S = R.styles.find(s => s.id === 'rangoli'); S.paint(g, rangoliDots(), k => k === 'grid' ? 0 : 1, () => 1, 240, 240, 1.18); };

  /* ==================================================================================================
     7. Cricket. Equal keeps wicket: every spam call is a ball, and every one is caught.
     ================================================================================================== */
  const tiles = n => `<div class="cr-tiles">${[...String(n)].map((c, i) => `<span style="--d:${.25 + i * .16}s"><i>${c}</i></span>`).join('')}</div>`;
  const ball = '<svg class="cr-ball" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#D8352F"/><path d="M12 3c5 5 7 11 7 17s-2 12-7 17M17 1.5c5 5 7 12 7 18.5s-2 13-7 18.5" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="2.2 2.2"/></svg>';
  const stumps = '<svg class="cr-st" viewBox="0 0 90 130" aria-hidden="true"><g fill="#F4D9A4"><rect x="10" y="12" width="12" height="118" rx="6"/><rect x="39" y="12" width="12" height="118" rx="6"/><rect x="68" y="12" width="12" height="118" rx="6"/></g><g fill="#E0B873"><rect x="12" y="6" width="34" height="8" rx="4"/><rect x="44" y="6" width="34" height="8" rx="4"/></g></svg>';
  const mh = 330, mx = 120;
  R.styles.push({
    id: 'cricket', name: 'Cricket scorecard', bg: '#17803B', dark: true,
    why: 'Millions of people here read a scorecard faster than any chart. Spam bowls all year, Equal keeps wicket, and every ball is caught.',
    card: { bg: '#17803B', dark: true, art: `<div class="cr-mini">${tiles(D.total)}<em>caught by Equal</em></div>`, title: `Equal beat Spam in ${D.year}`, sub: 'See the full scorecard.', cta: 'See the scorecard' },
    steps: ['open', 'total', 'month', 'kinds', 'repeat', 'time', 'mom', 'sum'],
    mount(stage, api) {
      stage.append(el('cr-field', '<i></i><i></i>'));
            const show = layers(stage, i => [
        () => `<div class="cr-head"><p>The ${D.year} season</p><h5><span>Equal</span><small>beat</small><span>Spam</span></h5></div><div class="cr-crease">${stumps}${img('robo', 'rb')}${ball}</div>`,
        () => `<div class="cr-c"><p class="cr-k">Equal, behind the stumps</p>${tiles(D.total)}<h5>caught.</h5><p>Every spam call this year. Your phone never rang.</p></div><div class="cr-crease two">${stumps}${img('robo', 'rb')}${ball}</div>`,
        () => `<div class="cr-t"><b data-n="${D.months[D.best]}">${D.months[D.best]}</b><h5>bowled in ${D.month}.</h5><p>The heaviest month of the season.</p></div><div class="cr-man">${[96, 64, 32].map(v => `<u style="bottom:${v / mx * mh + 24}px"><s>${v}</s></u>`).join('')}${D.months.map((n, m) => `<div class="${m === D.best ? 'on' : ''}"><i style="height:${n / mx * mh}px;--d:${.2 + m * .05}s">${m === D.best ? ball : ''}</i><em>${'JFMAMJJASOND'[m]}</em></div>`).join('')}</div>`,
        () => `<div class="cr-t"><h5 class="xl">Spam’s bowling figures</h5></div><table class="cr-tab"><thead><tr><th>Bowler</th><th>Balls</th><th>Got through</th></tr></thead><tbody>${D.kinds.map(([n, c, k], x) => `<tr style="--d:${.15 + x * .09}s"><td>${img('cat-' + k)}${n}</td><td><b>${c}</b></td><td>0</td></tr>`).join('')}<tr class="tot" style="--d:.65s"><td>Total</td><td><b>${D.total}</b></td><td>0</td></tr></tbody></table>`,
        () => `<div class="cr-t"><b data-n="${D.repeat.calls}">${D.repeat.calls}</b><h5>balls from one stubborn bowler.</h5><p>${D.repeat.number}, about ${D.repeat.about}.</p></div><div class="cr-over">${Array.from({ length: D.repeat.calls }, (_, x) => `<span style="--d:${.25 + x * .06}s">${ball}</span>`).join('')}<span class="z" style="--d:1.8s"><b>0</b>got through</span></div>`,
        () => { const a = D.mins / 60 / 12 * 360, x = 100 + 88 * Math.sin(a * Math.PI / 180), y = 100 - 88 * Math.cos(a * Math.PI / 180); return `<div class="cr-t"><b>${D.time}</b><h5>back in your year.</h5><p>That is one whole one-day match, first ball to last.</p></div><svg class="cr-clock" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="98" fill="#0C4A21"/><path d="M100 100V12A88 88 0 1 1 ${x.toFixed(1)} ${y.toFixed(1)}Z" fill="#BAFF29"/>${Array.from({ length: 12 }, (_, k) => `<path d="M100 10v${k % 3 ? 8 : 15}" transform="rotate(${k * 30} 100 100)" stroke="${k * 30 > a ? '#fff' : '#0C4A21'}" stroke-width="4" stroke-linecap="round"/>`).join('')}<path d="M100 100V34M100 100L${(100 + (x - 100) * .52).toFixed(1)} ${(100 + (y - 100) * .52).toFixed(1)}" stroke="#111" stroke-width="8" stroke-linecap="round"/><circle cx="100" cy="100" r="8" fill="#111"/></svg>`; },
        () => `<div class="cr-t"><b data-n="${D.mom}">${D.mom}</b><h5>from Mom. Not one dropped.</h5><p>The best partnership of the year.</p></div><div class="cr-mom"><span>${mom(api.pic)}</span>${ball}</div>`,
        () => `<div class="cr-card"><header>${SIX()}<div><b>Equal beat Spam</b><span>${D.name}’s ${D.year} season</span></div></header>${[['Spam calls caught', D.total], ['Got through', 0], ['Heaviest month', D.month], ['Toughest bowler', D.kinds[0][0]], ['Deliveries taken', D.deliveries], ['From Mom, none dropped', D.mom]].map(([a, b], x) => `<div class="r" style="--d:${.2 + x * .07}s"><span>${a}</span><b>${b}</b></div>`).join('')}<footer><span>Time saved</span><b>${D.time}</b></footer></div>${img('robo', 'cr-rb')}`,
      ][i]());
      return { show, hold: v => stage.getAnimations?.({ subtree: true }).forEach(a => v ? a.pause() : a.play()), end() {} };
    },
  });

  /* ==================================================================================================
     8. Big type. Only words and colour. The size of a word is its number, so nothing needs a chart.
     ================================================================================================== */
  const mc = document.createElement('canvas').getContext('2d');
  // a word stretched to fill exactly w by h, measured from its ink
  const fit = (s, w, h, x, y, c = 'currentColor', cls = '', d = 0) => { mc.font = '800 200px "DM Sans"'; if ('letterSpacing' in mc) mc.letterSpacing = '-8px'; const m = mc.measureText(s), L = -m.actualBoundingBoxLeft, W = m.actualBoundingBoxRight - L, T = m.actualBoundingBoxAscent, B = m.actualBoundingBoxDescent, sx = w / W, sy = h / (T + B); return `<g class="${cls}" style="--d:${d}s;--ox:${x}px;--oy:${y + h}px"><text transform="translate(${(x - L * sx).toFixed(2)} ${(y + T * sy).toFixed(2)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)})" fill="${c}" style="font:800 200px 'DM Sans';letter-spacing:-8px">${s}</text></g>`; };
  const TC = [['#BAFF29', '#111'], ['#E5484D', '#FFE9E4'], ['#BFE1FF', '#111'], ['#FFD45C', '#111'], ['#2A1F63', '#CFC3FF'], ['#FFC4DA', '#111'], ['#00B140', '#0B2513']];
  R.styles.push({
    id: 'type', name: 'Big type', bg: '#BAFF29',
    why: 'Only words, so it opens at once on a slow network and a low-cost phone. The size of each word is its number: more calls, a bigger word.',
    card: { bg: '#BAFF29', art: '<svg class="ty-mini" viewBox="0 0 300 150"></svg>', title: 'Your year, in very big words', sub: 'Quick to open, even on a slow network.' },
    steps: ['open', 'total', 'month', 'kinds', 'time', 'mom', 'sum'],
    mount(stage, api) {
      const G = 14, W = 393 - G * 2, top = 112, bot = 812;
      const svg = h => `<svg class="ty" viewBox="0 0 393 852">${h}</svg>`, cap = (t, y, css = '') => `<p class="ty-p" style="top:${y}px;${css}">${t}</p>`;
      const lay = layers(stage, i => { const [bg, fg] = TC[i]; const inner = [
        () => svg(fit('20', W, 300, G, top, fg, 'gy') + fit('26', W, 300, G, top + 314, fg, 'gy', .12)) + cap(`${D.name}, here is your year with Equal, in very big words.`, top + 640),
        () => `<div class="ty-no" aria-hidden="true">${'No. '.repeat(D.total)}</div>` + svg(fit(String(D.total), W, 330, G, top, fg, 'gy')) + cap('spam calls. We said no to every one.', top + 344),
        () => { const w = W / 12, max = 560; return svg(D.months.map((n, m) => { const h = n / 96 * max; return fit('JFMAMJJASOND'[m], w - 5, h, G + m * w + 2.5, bot - h, m === D.best ? '#E5484D' : fg, 'gy', .05 * m); }).join('')) + cap(`<b>${D.months[D.best]}</b> calls came in ${D.month}. It is the tall red O.`, top, 'max-width:250px'); },
        () => { const avail = bot - top - 44 - 4 * 10; let y = top + 44; return cap('More calls, taller word.', top - 2) + svg(D.kinds.map(([n, c], k) => { const h = c / D.total * avail, s = fit(n.toUpperCase(), W, h, G, y, k ? fg : '#00842F', 'gy', .08 * k); y += h + 10; return s; }).join('')); },
        () => svg(fit(D.time.split(' ')[0], W, 270, G, top, fg, 'gy') + fit(D.time.split(' ')[1], W, 200, G, top + 284, fg, 'gy', .1) + fit('z', 60, 50, 200, 676, '#BAFF29', 'zz', 0) + fit('z', 42, 34, 276, 644, '#BAFF29', 'zz', .5) + fit('z', 28, 22, 334, 622, '#BAFF29', 'zz', 1)) + cap('back in your year. About a full night’s sleep.', 752, 'max-width:300px'),
        () => `<div class="ty-mom" aria-hidden="true">${Array.from({ length: D.mom }, (_, k) => `<span style="--d:${(k * .012).toFixed(3)}s">Mom</span>`).join('')}</div>` + svg(fit(String(D.mom), W, 190, G, 596, '#B0123F', 'gy', .4)) + cap('calls from Mom. You didn’t miss one.', 802, 'font-size:20px'),
        () => { const L = [[String(D.total), 196], [D.month.slice(0, 3).toUpperCase(), 120], [D.time.replace(' ', ''), 120], [String(D.mom), 120]], T = ['spam calls blocked', 'the noisiest month', 'saved', 'calls from Mom, none missed']; let y = api.pic ? top : top - 4; return svg(L.map(([s, h], k) => { const o = fit(s, k ? 214 : W, k ? h - 14 : h, G, y, k ? '#BAFF29' : fg, 'gy', k * .08); L[k].y = y + (k ? h - 14 : h); y += h + (k ? 4 : 30); return o; }).join('')) + T.map((t, k) => cap(t, k ? L[k].y - 24 : L[k].y + 3, k ? 'left:240px;right:14px;font-size:16px;transform:translateY(-14px)' : 'font-size:18px')).join(''); },
      ][i](); return `<div class="ty-bg" style="background:${bg};color:${fg}">${inner}</div>`; });
      return { show: lay, hold: v => stage.getAnimations?.({ subtree: true }).forEach(a => v ? a.pause() : a.play()), end() {} };
    },
  });
  R.miniType = s => { s.innerHTML = fit('20', 300, 70, 0, 0, '#111') + fit('26', 300, 70, 0, 78, '#111'); };
})();
