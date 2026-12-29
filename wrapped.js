/* Equal Wrapped: three ways in from Home, nine story cards, and a 9:16 picture of each card.
   wrapped.html            the page
   wrapped.html#card-3     opens card 3 in the first phone
   wrapped.html?pic=3      only the 9:16 picture of card 3 (used to make assets/wrapped/share/*.jpg) */
(() => {
  'use strict';
  /* ===== One person's year. SAMPLE NUMBERS: replace with real ones. Everything on the cards comes from here. ===== */
  const D = {
    name: 'Arjun', year: 2026,
    months: [38, 34, 52, 40, 44, 36, 42, 48, 64, 96, 70, 48],                 // blocked spam calls, January to December
    kinds: [['Loans', 214, 'financial'], ['Property', 138, 'real-estate'], ['Jobs', 104, 'career'], ['Courses', 92, 'education'], ['Politics', 64, 'political']],
    secondsPerCall: 45,
    repeat: { calls: 23, number: '+91 80••• ••117', about: 'a loan' },
    deliveries: 86, mom: 118,
  };
  const total = D.months.reduce((a, b) => a + b, 0), mins = Math.round(total * D.secondsPerCall / 60);
  const time = `${Math.floor(mins / 60)}h ${mins % 60}m`;
  const best = D.months.indexOf(Math.max(...D.months));
  const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][best];
  if (D.kinds.reduce((a, k) => a + k[1], 0) !== total) console.error('The kinds of spam do not add up to the total.');

  const A = 'assets/wrapped/', img = (n, c = '', s = '') => `<img src="${A}${n}.webp" class="${c}" style="${s}" alt="" draggable="false">`;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LOGO = `<svg viewBox="0 0 304 64" fill="currentColor" role="img" aria-label="Equal AI"><path d="M61.55,0c-6.17,0-11.28,4.6-12.27,10.63-.99-6.03-6.1-10.63-12.27-10.63s-11.28,4.6-12.27,10.63C23.74,4.6,18.63,0,12.46,0,5.58,0,0,5.71,0,12.76s5.58,12.76,12.46,12.76c6.17,0,11.28-4.6,12.27-10.63.99,6.03,6.1,10.63,12.27,10.63s11.28-4.6,12.27-10.63c.99,6.03,6.1,10.63,12.27,10.63,6.88,0,12.46-5.71,12.46-12.76S68.43,0,61.55,0Z"/><path d="M61.55,38.34c-6.17,0-11.28,4.6-12.27,10.63-.99-6.03-6.1-10.63-12.27-10.63s-11.28,4.6-12.27,10.63c-.99-6.03-6.1-10.63-12.27-10.63-6.88,0-12.46,5.71-12.46,12.76s5.58,12.76,12.46,12.76c6.17,0,11.28-4.6,12.27-10.63.99,6.03,6.1,10.63,12.27,10.63s11.28-4.6,12.27-10.63c.99,6.03,6.1,10.63,12.27,10.63,6.88,0,12.46-5.71,12.46-12.76s-5.58-12.76-12.46-12.76Z"/><path d="M147.27,13.73c-9.09,0-16.49,7.57-16.49,16.89s7.4,16.89,16.49,16.89c4.61,0,8.78-1.96,11.78-5.09v16.51h4.71v-28.31c0-9.31-7.4-16.89-16.49-16.89ZM147.27,42.68c-6.5,0-11.78-5.41-11.78-12.06s5.29-12.06,11.78-12.06,11.78,5.41,11.78,12.06-5.29,12.06-11.78,12.06Z"/><path d="M219.88,13.73c-9.09,0-16.49,7.57-16.49,16.89s7.4,16.89,16.49,16.89c4.61,0,8.79-1.96,11.78-5.09v5.09h4.71v-16.89c0-9.31-7.4-16.89-16.49-16.89ZM219.88,42.68c-6.5,0-11.78-5.41-11.78-12.06s5.29-12.06,11.78-12.06,11.78,5.41,11.78,12.06-5.28,12.06-11.78,12.06Z"/><path d="M111.29,13.73c-9.09,0-16.49,7.57-16.49,16.89s7.4,16.89,16.49,16.89c4.4,0,8.55-1.76,11.66-4.95l1.67-1.71-3.33-3.41-1.67,1.71c-2.22,2.28-5.18,3.53-8.33,3.53-5.69,0-10.45-4.15-11.55-9.65h28.04v-2.41c0-9.31-7.4-16.89-16.49-16.89ZM99.74,28.2c1.1-5.5,5.86-9.65,11.55-9.65s10.45,4.15,11.54,9.65h-23.09Z"/><path d="M246.89,4.93h-4.71v42.57h4.71V4.93Z"/><path d="M195.32,30.61c0,6.65-5.29,12.06-11.78,12.06s-11.78-5.41-11.78-12.06v-15.53h-4.71v15.53c0,9.31,7.4,16.89,16.49,16.89s16.49-7.57,16.49-16.89v-15.53h-4.71v15.53Z"/><path d="M275.98,14.49c-9.14,0-16.58,7.44-16.58,16.58s7.44,16.58,16.58,16.58c4.64,0,8.83-1.92,11.85-5v5h4.74v-16.58c0-9.14-7.44-16.58-16.58-16.58ZM275.98,42.92c-6.53,0-11.85-5.31-11.85-11.85s5.32-11.85,11.85-11.85,11.85,5.31,11.85,11.85-5.32,11.85-11.85,11.85Z"/><path d="M302.46,15.93h-4.31v31.58h4.31V15.93Z"/><path d="M300.3,13.06c-.8,0-1.48-.28-2.03-.84-.55-.56-.83-1.24-.83-2.03s.28-1.48.83-2.03c.55-.56,1.23-.84,2.03-.84s1.5.28,2.05.84c.55.55.83,1.22.83,2.03s-.28,1.46-.83,2.03c-.55.56-1.24.84-2.05.84Z"/></svg>`;
  const text = (num, line, small, wide) => `<div class="tx">${num === null ? '' : `<span class="num up ${wide ? 'w' : ''}" ${typeof num === 'number' ? `data-n="${num}"` : ''}>${num}</span>`}<p class="line up" style="--d:.12s">${line}</p>${small ? `<p class="small up" style="--d:.24s">${small}</p>` : ''}</div>`;
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;

  /* ===== The nine cards ===== */
  const CARDS = [
    { id: 'intro', name: 'Opening', bg: 'var(--lime)', ms: 5000, make: () => {
      const sp = [[30, 250, 26, 'green'], [318, 300, 34, 'green'], [62, 330, 16, 'ink'], [345, 392, 18, 'ink'], [22, 420, 20, 'green'], [290, 236, 15, 'ink'], [352, 212, 13, 'green']];
      return `${text(null, `${D.name}, your ${D.year}, wrapped.`)}
        ${sp.map(([x, y, w, c]) => img('ball-' + c, 'spark', `left:${x}px;bottom:calc(var(--floor) + ${y - 116}px * var(--k));width:${w}px;height:${w}px;--fx:${190 - x}px;--fy:${y - 210}px`)).join('')}
        <div class="gift art">${img('box', 'bx')}${img('robo', 'rb')}${img('lid', 'lid')}${img('box-front', 'bf')}</div>`; } },
    { id: 'total', name: 'Spam calls blocked', bg: 'var(--deep)', dark: 1, ms: 8000, css: '--fg:#fff;--hot:var(--lime)', make: () => `<canvas></canvas>${text(total, 'spam calls blocked. Your phone never rang.', 'One ball is one call.')}`, run: pile },
    { id: 'month', name: 'Busiest month', bg: 'var(--sky)', ms: 7000, make: () => `<div class="cols art">${D.months.map((n, m) => `<div><em>${MONTH && 'JFMAMJJASOND'[m]}</em>${Array.from({ length: Math.round(n / 8) }, (_, k) => img(m === best ? 'ball-red' : 'ball-ink', 'b', `--d:${(.3 + k * .12 + m * .035).toFixed(2)}s`)).join('')}${m === best ? img('bell', 'bell') : ''}</div>`).join('')}</div>
      <div class="tx" style="right:112px"><span class="num up" data-n="${D.months[best]}">${D.months[best]}</span><p class="line up" style="--d:.12s">of them came in ${MONTH}, your noisiest month.</p><p class="small up" style="--d:.24s">One ball is 8 calls.</p></div>` },
    { id: 'kinds', name: 'Top kinds of spam', bg: 'var(--sun)', ms: 7000, make: () => {
      const at = [[130, 112], [305, 104], [74, 276], [214, 279], [331, 239]], k = 100 / Math.sqrt(D.kinds[0][1]);
      return `${text(D.kinds[0][1], 'of them wanted to give you a loan.', 'The bigger the circle, the more they called.')}<div class="bub art">${D.kinds.map(([n, c, i], x) => { const r = k * Math.sqrt(c) - 1.5; return `<div class="popin" style="--d:${.4 + x * .16}s;left:${at[x][0] - r}px;top:${at[x][1] - r}px;width:${2 * r}px;height:${2 * r}px">${img('cat-' + i)}<span>${n}<b>${c}</b></span></div>`; }).join('')}</div>`; } },
    { id: 'repeat', name: 'The one who kept trying', bg: 'var(--pink)', ms: 7000, make: () => `${text(D.repeat.calls, 'times, one number tried you. It never got through.', `${D.repeat.number}, about ${D.repeat.about}.`)}<div class="grid art">${Array.from({ length: D.repeat.calls }, (_, i) => img('cat-other', 'ph', `--d:${(.4 + i * .09).toFixed(2)}s`)).join('')}${img('robo-flat', 'rb popin', '--d:2.7s')}</div>` },
    { id: 'time', name: 'Time saved', bg: 'var(--night)', dark: 1, ms: 7000, css: '--fg:#fff;--hot:var(--sun)', make: () => `${text(time, 'back in your year. That’s a full night’s sleep.', `Counted at ${D.secondsPerCall} seconds a spam call.`, 1)}${img('bed', 'bed art')}<span class="z" style="--d:1.2s">Z</span><span class="z" style="--d:.7s">z</span>` },
    { id: 'home', name: 'Deliveries', bg: 'var(--bright)', ms: 7000, make: () => `${text(D.deliveries, 'deliveries reached your door. Equal took the calls.', 'One box is one delivery.')}${img('parcels', 'pile art')}${img('cat-delivery', 'sc art')}` },
    { id: 'mom', name: 'Calls from Mom', bg: 'var(--lilac)', ms: 7000, make: pic => {
      const R = [108, 140, 172], sum = R.reduce((a, b) => a + b); let left = D.mom;
      const rings = R.map((r, j) => { const n = j === 2 ? left : Math.round(D.mom * r / sum); left -= n; return `<div class="ringg">${Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return img('ball-green', '', `left:${(180 + Math.cos(a) * r).toFixed(1)}px;top:${(180 + Math.sin(a) * r).toFixed(1)}px`); }).join('')}</div>`; }).join('');
      return `${text(D.mom, 'times Mom called. You didn’t miss one.', 'One ball is one call from her.')}<div class="orbit art">${rings}<div class="who popin" style="--d:.3s">${pic ? img('heart') : '<img src="assets/people/mom.jpg" alt="Mom">'}</div></div>`; } },
    { id: 'sum', name: 'Your year in six dots', bg: 'var(--deep)', dark: 1, ms: 12000, css: '--fg:#fff', make: () => {
      const s = [[total, 'spam calls<br>blocked'], [time, 'saved', 1], [MONTH.slice(0, 3), 'noisiest<br>month'], [D.kinds[0][1], 'loan calls<br>blocked'], [D.deliveries, 'deliveries<br>handled'], [D.mom, 'calls<br>from Mom']];
      const from = [[-150, -330], [20, -420], [180, -280], [-190, 210], [10, 330], [170, 240]];
      seed = 11; const cf = Array.from({ length: 34 }, (_, i) => { const x = rnd() * 380, y = 270 + rnd() * 420, w = 5 + rnd() * 9; return `<i class="conf" style="left:${x.toFixed()}px;top:${(y / 852 * 100).toFixed(1)}%;width:${w.toFixed(1)}px;height:${w.toFixed(1)}px;background:${['#BAFF29', '#00B140', '#FFD45C', '#BFE1FF', '#E0D8FB'][i % 5]};--fx:${(196 - x).toFixed()}px;--fy:${(500 - y).toFixed()}px"></i>`; }).join('');
      return `${cf}<div class="tx"><p class="line up">My ${D.year}<br>without spam.</p></div>${img('robo', 'rb art')}<div class="mark art">${s.map(([n, l, w], i) => `<div style="--fx:${from[i][0]}px;--fy:${from[i][1]}px;--d:${.15 + i * .06}s"><b class="${w ? 's' : ''}">${n}</b><span>${l}</span></div>`).join('')}</div>`; } },
  ];
  const cardEl = (i, pic) => { const c = CARDS[i], el = document.createElement('div'); el.className = `card c-${c.id}`; el.style.cssText = `--bg:${c.bg};${c.css || ''}`; el.innerHTML = c.make(pic); return el; };

  /* ===== Card 2: every blocked call falls as one ball. Simple circle physics; the number counts the balls. ===== */
  const load = n => { const i = new Image(); i.src = A + n + '.webp'; return i; };
  const BALL = load('ball-red'), ROBO = load('robo');
  function pile(card, quick) {
    const cv = card.querySelector('canvas'), out = card.querySelector('.num'), W = 393, H = card.offsetHeight, g = cv.getContext('2d'), N = total;
    const px = quick ? 3 : Math.min(3, devicePixelRatio || 1); cv.width = W * px; cv.height = H * px;
    const r = Math.sqrt(W * H * (quick ? .37 : .43) * .84 / (N * Math.PI)), RB = quick ? 40 : 52;
    const x = new Float32Array(N + 1), y = new Float32Array(N + 1), ox = new Float32Array(N + 1), oy = new Float32Array(N + 1), rad = new Float32Array(N + 1).fill(r); rad[N] = RB;
    const cell = 2 * r + .5, gw = Math.ceil(W / cell) + 1, gh = Math.ceil((H + 700) / cell) + 2; let live = 0, robo = false, f = 0; seed = 5;
    const RATE = N / 150, END = 520;
    const put = i => { x[i] = r + rnd() * (W - 2 * r); y[i] = -20 - rnd() * 120; ox[i] = x[i] + (rnd() - .5) * 1.5; oy[i] = y[i] - 7; };
    const hit = (a, b, wa) => { const dx = x[b] - x[a], dy = y[b] - y[a], m = rad[a] + rad[b], q = dx * dx + dy * dy; if (q >= m * m || !q) return; const d = Math.sqrt(q), k = (m - d) / d; x[a] -= dx * k * wa; y[a] -= dy * k * wa; x[b] += dx * k * (1 - wa); y[b] += dy * k * (1 - wa); };
    const step = () => {
      f++; const want = Math.min(N, Math.round(f * RATE)); while (live < want) put(live++);
      if (!robo && f > 215) { robo = true; x[N] = ox[N] = W * .66; y[N] = -80; oy[N] = -88; }
      const ids = live + (robo ? 1 : 0);
      for (let j = 0; j < ids; j++) { const i = j < live ? j : N, vx = (x[i] - ox[i]) * .985, vy = Math.min(15, (y[i] - oy[i]) * .985 + .42); ox[i] = x[i]; oy[i] = y[i]; x[i] += vx; y[i] += vy; }
      for (let it = 0; it < 5; it++) {
        const map = new Int32Array(gw * gh).fill(-1), nx = new Int32Array(N).fill(-1);
        for (let i = 0; i < live; i++) { const c = Math.max(0, Math.min(gw - 1, x[i] / cell | 0)) + gw * Math.max(0, Math.min(gh - 1, (y[i] + 300) / cell | 0)); nx[i] = map[c]; map[c] = i; }
        for (let i = 0; i < live; i++) { const cx = Math.max(0, Math.min(gw - 1, x[i] / cell | 0)), cy = Math.max(0, Math.min(gh - 1, (y[i] + 300) / cell | 0));
          for (let v = cy; v <= Math.min(gh - 1, cy + 1); v++) for (let u = Math.max(0, cx - 1); u <= Math.min(gw - 1, cx + 1); u++) for (let k = map[u + gw * v]; k >= 0; k = nx[k]) if (k !== i && (v > cy || u > cx || (u === cx && k < i))) hit(i, k, .5); }
        if (robo) for (let i = 0; i < live; i++) hit(N, i, .06);
        for (let j = 0; j < ids; j++) { const i = j < live ? j : N, R = rad[i]; if (x[i] < R) x[i] = R; else if (x[i] > W - R) x[i] = W - R; if (y[i] > H - R) y[i] = H - R; }
      }
    };
    const draw = () => { g.setTransform(px, 0, 0, px, 0, 0); g.clearRect(0, 0, W, H); if (robo) g.drawImage(ROBO, x[N] - RB * 1.12, y[N] - RB * 1.24, RB * 2.24, RB * 2.22); for (let i = 0; i < live; i++) g.drawImage(BALL, x[i] - r, y[i] - r, 2 * r, 2 * r); };
    if (quick) return Promise.all([BALL.decode(), ROBO.decode()]).then(() => { while (f < END) step(); draw(); });
    out.textContent = '0'; let last = performance.now(), acc = 0;
    const go = now => { if (!cv.isConnected) return; const paused = card.closest('.story')?.classList.contains('hold'); acc = paused ? 0 : Math.min(50, acc + now - last); last = now; let n = 0; while (acc >= 16.6 && n++ < 3) { step(); acc -= 16.6; } if (n) { draw(); out.textContent = live; } if (f < END) requestAnimationFrame(go); };
    requestAnimationFrame(go);
  }
  const count = card => card.querySelectorAll('.num[data-n]').forEach(el => { if (card.classList.contains('c-total')) return; const to = +el.dataset.n, t0 = performance.now(); const go = t => { const q = Math.min(1, (t - t0) / 1100); el.textContent = Math.round(to * (1 - Math.pow(1 - q, 3))); if (q < 1 && el.isConnected) requestAnimationFrame(go); }; el.textContent = 0; requestAnimationFrame(go); });

  /* ===== Picture mode ===== */
  const pic = new URLSearchParams(location.search).get('pic');
  if (pic) {
    const i = Math.max(1, Math.min(CARDS.length, +pic)) - 1, el = cardEl(i, true), box = document.createElement('div');
    box.className = 'pic'; box.append(el); document.body.replaceChildren(box); document.body.style.background = 'none';
    el.insertAdjacentHTML('beforeend', `<div class="logo plogo" style="color:${CARDS[i].dark ? 'var(--lime)' : 'var(--ink)'}">${LOGO}</div>`);
    Promise.all([document.fonts.load('800 100px "DM Sans"'), ...[...box.querySelectorAll('img')].map(im => im.decode()), CARDS[i].run ? CARDS[i].run(el, true) : 0]).then(() => { document.body.dataset.ready = '1'; });
    return;
  }

  /* ===== Story ===== */
  const share = i => `${A}share/${i + 1}-${CARDS[i].id}.jpg`;
  const warm = () => ['lid', 'ball-ink', 'ball-red', 'ball-green', 'bell', 'bed', 'parcels', 'cat-delivery', 'cat-other', 'robo-flat', ...D.kinds.map(k => 'cat-' + k[2])].forEach(load);
  function openStory(screen, from, start = 0) {
    if (screen.querySelector('.story')) return; warm();
    const back = document.activeElement, s = document.createElement('div'); s.className = 'story'; s.tabIndex = -1; s.setAttribute('role', 'dialog'); s.setAttribute('aria-label', `Your ${D.year} Wrapped`);
    const at = p => { s.style.setProperty('--x', p[0] + 'px'); s.style.setProperty('--y', p[1] + 'px'); }; at(from);
    s.innerHTML = `<div class="stage"></div><div class="ui"><span class="time">9:41</span><div class="bars">${CARDS.map(() => '<span><i></i></span>').join('')}</div><div class="logo">${LOGO}</div>
      <button class="x" aria-label="Close"><svg viewBox="0 0 20 20"><path d="M4 4l12 12M16 4 4 16"/></svg></button>
      <div class="act"><button class="again" hidden>Replay</button><button class="share"><svg viewBox="0 0 24 24"><path d="M12 15V4M7.5 8 12 3.5 16.5 8M5 13v6h14v-6"/></svg><span>Share</span></button></div><div class="bar-home"></div></div><p class="sr" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></p>`;
    [...screen.children].forEach(c => { c.inert = true; }); screen.append(s);
    const $ = q => s.querySelector(q), stage = $('.stage'), ui = $('.ui'), fills = [...s.querySelectorAll('.bars i')]; let cur = -1, t = 0, last = performance.now(), hold = false, sheet = null;
    const setHold = v => { hold = v; s.classList.toggle('hold', v); s.getAnimations({ subtree: true }).forEach(a => { if (a.effect.target?.closest?.('.card')) v ? a.pause() : a.play(); }); };
    const go = (i, p) => {
      if (i < 0) i = 0; if (i >= CARDS.length) return close(); if (i === cur && p) { t = 0; }
      const old = [...stage.children], el = cardEl(i); if (p) at(p); if (!still) el.classList.add('play'); if (old.length && !still) el.classList.add('wipe');
      stage.append(el); setTimeout(() => old.forEach(o => o.remove()), still ? 0 : 640); cur = i; t = 0;
      if (!still) { count(el); CARDS[i].run?.(el); } else CARDS[i].run?.(el, true);
      ui.classList.toggle('dark', !!CARDS[i].dark); $('.again').hidden = i < CARDS.length - 1; $('.share span').textContent = i < CARDS.length - 1 ? 'Share' : `Share my ${D.year}`;
      $('.sr').textContent = `${i + 1} of ${CARDS.length}. ` + [...cardEl(i).querySelectorAll('.num,.line,.small,.mark div')].map(e => e.innerHTML.replace(/<[^>]+>/g, ' ')).join(' ');
    };
    const close = () => { s.classList.remove('open'); [...screen.children].forEach(c => { c.inert = false; }); setTimeout(() => s.remove(), still ? 0 : 390); back?.focus?.({ preventScroll: true }); };
    const tick = now => { if (!s.isConnected) return; const dt = Math.min(64, now - last); last = now; if (!hold && !sheet && !document.hidden) t += dt; const ms = CARDS[cur].ms; if (t >= ms) { if (cur < CARDS.length - 1) go(cur + 1, [196, 560]); else t = ms; } fills.forEach((f, k) => { f.style.width = (k < cur ? 100 : k > cur ? 0 : Math.min(100, t / CARDS[cur].ms * 100)) + '%'; }); requestAnimationFrame(tick); };
    // tap right: next, tap left: back, press and hold: pause
    let timer, held = false, down = false; const pt = e => { const b = screen.getBoundingClientRect(), k = 393 / b.width; return [(e.clientX - b.left) * k, (e.clientY - b.top) * k]; };
    stage.addEventListener('pointerdown', () => { down = true; held = false; timer = setTimeout(() => { held = true; setHold(true); }, 220); });
    stage.addEventListener('pointerup', e => { if (!down) return; down = false; clearTimeout(timer); if (held) return setHold(false); const p = pt(e); p[0] < 120 ? go(cur - 1, p) : cur < CARDS.length - 1 && go(cur + 1, p); });
    ['pointerleave', 'pointercancel'].forEach(n => stage.addEventListener(n, () => { down = false; clearTimeout(timer); if (held) { held = false; setHold(false); } }));
    s.addEventListener('contextmenu', e => e.preventDefault());
    s.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); sheet ? shut() : close(); } else if (sheet) return; else if (e.key === 'ArrowRight') cur < CARDS.length - 1 && go(cur + 1, [340, 430]); else if (e.key === 'ArrowLeft') go(cur - 1, [50, 430]); else if (e.key === ' ' && e.target === s) { e.preventDefault(); setHold(!hold); } });
    $('.x').onclick = close; $('.again').onclick = () => go(0, [80, 780]);
    /* share sheet: the picture is ready made, so it works the same on every phone */
    const shut = () => { const b = sheet; sheet = null; b.classList.remove('on'); setHold(false); setTimeout(() => b.remove(), 320); $('.share').focus({ preventScroll: true }); };
    $('.share').onclick = async () => {
      const c = CARDS[cur], url = share(cur); setHold(true); sheet = document.createElement('div'); sheet.className = 'sheet';
      sheet.innerHTML = `<div class="pane"><img class="pv" src="${url}" alt="The picture you will share"><h4>Share this card</h4><p>${c.id === 'mom' ? 'Mom’s photo is left out of the picture.' : 'Fits WhatsApp Status and Instagram Stories.'}</p><div class="to">
        <button data-a="WhatsApp"><i><img src="assets/apps/whatsapp-icon.svg" alt=""></i>WhatsApp</button><button data-a="Instagram"><i><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M16.8 7.2h.01"/></svg></i>Instagram</button>
        <button data-a="save"><i><svg viewBox="0 0 24 24"><path d="M12 4v11M7.5 11 12 15.5 16.5 11M5 19.5h14"/></svg></i>Save</button><button data-a="more"><i><svg viewBox="0 0 24 24"><path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3"/></svg></i>More</button></div></div>`;
      s.append(sheet); sheet.offsetWidth; sheet.classList.add('on'); const box = sheet, msg = box.querySelector('p'); box.querySelector('button').focus({ preventScroll: true });
      const file = fetch(url).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => new File([b], `equal-wrapped-${D.year}-${cur + 1}.jpg`, { type: 'image/jpeg' })).catch(() => null);
      box.onclick = async e => { if (e.target === box) return shut(); const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return; const f = await file; if (!f) { msg.textContent = 'The picture didn’t load. Check your connection and try again.'; return; }
        if (a !== 'save' && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (x) { if (x.name === 'AbortError') return; } }
        const l = document.createElement('a'), u = URL.createObjectURL(f); l.href = u; l.download = f.name; l.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); msg.textContent = a === 'save' || a === 'more' ? 'Picture saved.' : `Picture saved. Open ${a} to post it.`; };
    };
    go(start); requestAnimationFrame(() => requestAnimationFrame(() => s.classList.add('open'))); s.focus({ preventScroll: true }); requestAnimationFrame(tick);
  }

  /* ===== Home ===== */
  const gift = `${img('box', 'bx')}${img('robo', 'rb')}${img('box-front', 'bf')}`;
  const ring = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" fill="none" stroke="#00B140" stroke-width="5" pathLength="${CARDS.length * 10}" stroke-dasharray="8 2" transform="rotate(-88 50 50)"/></svg>`;
  const pic3 = (n, alt, c) => `<div class="${c}"><img src="${A}${n}.webp" alt="${alt}" draggable="false"></div>`;
  const top = pic3('home-top', 'Equal AI. 7 days left.', 'h-top'), tab = pic3('home-tab', 'Chats, You, Equal', 'h-tab');
  const assistant = `<div class="slide"><img src="${A}home-banner.webp" alt="Meet Your Assistant. Call me." draggable="false"></div>`;
  const banner = `<button class="slide w-ban" data-open><h4>Your ${D.year} Wrapped<br>is here</h4><p>${total} spam calls blocked. See the rest of your year.</p><span class="pill"><svg width="11" height="12" viewBox="0 0 11 12"><path d="M1 1.2v9.6L10 6z" fill="#fff" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>Play</span><div class="gift art">${gift}</div></button>`;
  const STACK = { wrapped: ['#D6CEF7'], mom: ['#CDE8F0', 'home-mom', 'Never miss a call from your mom. Call Mom.'], friends: ['#E6CDF0', 'home-friends', 'Never miss a call from your friends. Select contact to call.'], fav: ['', 'home-fav', 'Never miss a call from your favourites. Select contact to call.'] };
  const bigCard = k => k === 'wrapped'
    ? `<div class="big w-card" data-k="wrapped"><div class="gift art">${gift}</div><h4>Your ${D.year} with Equal, wrapped</h4><p>${total} spam calls blocked, and more.</p><button class="cta" data-open><svg width="13" height="14" viewBox="0 0 11 12"><path d="M1 1.2v9.6L10 6z" fill="#fff" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>Play my ${D.year}</button><button class="no" data-no>Not Now</button></div>`
    : `<div class="big" data-k="${k}"><img src="${A}${STACK[k][1]}.webp" alt="${STACK[k][2]}" draggable="false"><button class="hit no" data-no aria-label="Not Now"></button></div>`;
  function stack(host, order) {
    let i = 0; const draw = () => { const a = order[i % order.length], rest = order.slice(i % order.length + 1); host.innerHTML = `${rest[1] ? `<div class="peek b" style="background:${STACK[rest[0]][0]}"></div>` : ''}${rest[0] ? `<div class="peek" style="background:${STACK[a][0]}"></div>` : ''}${bigCard(a)}`; };
    host.addEventListener('click', e => { if (!e.target.closest('[data-no]')) return; const old = host.querySelector('.big:not(.away)'); i++; draw(); host.append(old); old.offsetWidth; old.classList.add('away'); setTimeout(() => old.remove(), still ? 0 : 430); }); draw();
  }
  const bubble = (x, y, w, label) => `<button class="w-ring" data-open aria-label="${label}" style="left:${x - w / 2}px;top:${y - w / 2}px;width:${w}px;height:${w}px">${ring}<span class="in">${img('robo')}</span></button>`;
  const home = (screen, html, cls = '') => { screen.className = `screen home ${cls}`; screen.innerHTML = html; const st = screen.querySelector('.stack'); if (st) stack(st, st.dataset.order.split(',')); const tr = screen.querySelector('.track'), ds = [...screen.querySelectorAll('.dots i')]; if (tr && ds.length) tr.addEventListener('scroll', () => { const n = Math.round(tr.scrollLeft / 377); ds.forEach((d, k) => d.classList.toggle('on', k === n)); }); };
  const dots = (n, y) => `<div class="dots" style="top:${y}px">${Array.from({ length: n }, (_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>`;
  const [p1, p2, p3] = document.querySelectorAll('.screen');
  home(p1, `${top}<div class="track">${assistant}</div><div class="stack" data-order="wrapped,mom,friends,fav"></div>${tab}`);
  home(p2, `${top}<div class="track" tabindex="0" aria-label="What’s new">${banner}${assistant}</div>${dots(2, 311)}<div class="stack" data-order="mom,friends,fav"></div>${tab}`);
  const third = chats => chats
    ? home(p3, `${top}<div class="track"><div class="slide"><img src="${A}home-small.webp" alt="Never miss a call from your mom. Call Mom." draggable="false"></div></div>${dots(3, 338)}${pic3('home-search', 'Search for names', 'h-row" style="top:362px;height:58px')}${pic3('home-rows', 'Mom: call ended, see how it went. Equal AI.', 'h-row" style="top:420px;height:152px')}<div class="w-row" style="left:66px;top:537px;width:250px;height:22px">Your ${D.year} Wrapped is here.</div>${bubble(33, 535, 50, `Play your ${D.year} Wrapped`)}${tab}`, 'chats')
    : home(p3, `${top}${bubble(232, 84, 48, `Play your ${D.year} Wrapped`)}<div class="track">${assistant}</div><div class="stack" data-order="mom,friends,fav"></div>${tab}`);
  third(false);
  document.querySelectorAll('.seg button').forEach(b => { b.onclick = () => { document.querySelectorAll('.seg button').forEach(o => o.setAttribute('aria-pressed', o === b)); third(b.dataset.v === 'chats'); }; });
  document.querySelectorAll('.phone').forEach(ph => { const sc = ph.querySelector('.screen'), fit = () => { sc.style.transform = `scale(${ph.clientWidth / 393})`; }; new ResizeObserver(fit).observe(ph); fit();
    ph.addEventListener('click', e => { const o = e.target.closest('[data-open]'); if (!o) return; const b = sc.getBoundingClientRect(), r = o.getBoundingClientRect(), k = 393 / b.width; openStory(sc, [(r.left + r.width / 2 - b.left) * k, (r.top + r.height / 2 - b.top) * k]); }); });

  /* ===== The pictures, under the phones ===== */
  document.querySelector('.shares').innerHTML = CARDS.map((c, i) => `<li><button data-i="${i}" aria-label="Play from ${c.name}"><img src="${share(i)}" width="1080" height="1920" loading="lazy" alt="${c.name}"></button><div class="row"><b>${c.name}</b><a href="${share(i)}" download="equal-wrapped-${D.year}-${i + 1}.jpg">Save</a></div></li>`).join('');
  const jump = i => { document.querySelector('.phone').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' }); p1.querySelector('.story')?.remove(); openStory(p1, [196, 430], i); };
  document.querySelector('.shares').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) jump(+b.dataset.i); });
  const m = location.hash.match(/^#card-(\d)$/); if (m) jump(Math.min(CARDS.length, Math.max(1, +m[1])) - 1);
})();
