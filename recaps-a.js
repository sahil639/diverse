/* The yearly recap in several styles, part 1: the numbers, shared helpers, and styles 1 to 4.
   A style is { id, name, why, card, steps, mount(stage, api) }. mount returns { show(i, from), hold(v), end() }. */
(() => {
  'use strict';
  /* ===== One person's year. SAMPLE NUMBERS, the same as in wrapped.js. ===== */
  const D = {
    name: 'Arjun', year: 2026,
    months: [38, 34, 52, 40, 44, 36, 42, 48, 64, 96, 70, 48],
    kinds: [['Loans', 214, 'financial'], ['Property', 138, 'real-estate'], ['Jobs', 104, 'career'], ['Courses', 92, 'education'], ['Politics', 64, 'political']],
    secondsPerCall: 45, repeat: { calls: 23, number: '+91 80••• ••117', about: 'a loan' }, deliveries: 86, mom: 118,
  };
  D.total = D.months.reduce((a, b) => a + b, 0);
  D.mins = Math.round(D.total * D.secondsPerCall / 60);
  D.time = `${Math.floor(D.mins / 60)}h ${D.mins % 60}m`;
  D.best = D.months.indexOf(Math.max(...D.months));
  D.month = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][D.best];

  const A = 'assets/wrapped/', img = (n, c = '', s = '') => `<img src="${A}${n}.webp" class="${c}" style="${s}" alt="" draggable="false">`;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LOGO_MARK = '<path d="M61.55,0c-6.17,0-11.28,4.6-12.27,10.63-.99-6.03-6.1-10.63-12.27-10.63s-11.28,4.6-12.27,10.63C23.74,4.6,18.63,0,12.46,0,5.58,0,0,5.71,0,12.76s5.58,12.76,12.46,12.76c6.17,0,11.28-4.6,12.27-10.63.99,6.03,6.1,10.63,12.27,10.63s11.28-4.6,12.27-10.63c.99,6.03,6.1,10.63,12.27,10.63,6.88,0,12.46-5.71,12.46-12.76S68.43,0,61.55,0Z"/><path d="M61.55,38.34c-6.17,0-11.28,4.6-12.27,10.63-.99-6.03-6.1-10.63-12.27-10.63s-11.28,4.6-12.27,10.63c-.99-6.03-6.1-10.63-12.27-10.63-6.88,0-12.46,5.71-12.46,12.76s5.58,12.76,12.46,12.76c6.17,0,11.28-4.6,12.27-10.63.99,6.03,6.1,10.63,12.27,10.63s11.28-4.6,12.27-10.63c.99,6.03,6.1,10.63,12.27,10.63,6.88,0,12.46-5.71,12.46-12.76s-5.58-12.76-12.46-12.76Z"/>';
  // The app's mark as six true dots that touch, for places where each dot has its own state.
  const SIX = c => `<svg class="six ${c || ''}" viewBox="0 0 60 40" aria-hidden="true">${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${10 + i % 3 * 20}" cy="${10 + (i / 3 | 0) * 20}" r="10" style="--i:${i}"/>`).join('')}</svg>`;
  const el = (cls, html = '', css = '') => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; e.style.cssText = css; return e; };
  const rng = (s = 7) => () => (s = s * 16807 % 2147483647) / 2147483647;
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  // Count a number up from 0 in place.
  const countUp = (root, ms = 1100, wait = 200) => root.querySelectorAll('[data-n]').forEach(e => { const to = +e.dataset.n; if (still) return; const t0 = performance.now() + wait; e.textContent = 0; const go = t => { const q = Math.max(0, Math.min(1, (t - t0) / ms)); e.textContent = Math.round(to * (1 - Math.pow(1 - q, 3))); if (q < 1 && e.isConnected) requestAnimationFrame(go); }; requestAnimationFrame(go); });
  // Run a frame loop while the element is on the page.
  const loop = (node, fn) => { let on = true, held = false, last = performance.now(), t = 0; const go = now => { if (!on) return; const dt = Math.min(50, now - last); last = now; if (!held && node.isConnected) { t += dt; fn(t, dt); } if (!still || t < 50) requestAnimationFrame(go); }; requestAnimationFrame(go); return { hold: v => { held = v; }, end: () => { on = false; } }; };
  // Most styles swap one layer for the next.
  const layers = (stage, make, after) => { let cur; return i => { const n = el(`ly ly-${i}`, make(i)); stage.append(n); if (cur) { const o = cur; o.classList.add('out'); setTimeout(() => o.remove(), still ? 0 : 320); } cur = n; if (!still) n.classList.add('in'); countUp(n); after?.(i, n); return n; }; };
  const mom = pic => pic ? img('heart') : '<img src="assets/people/mom.jpg" alt="Mom">';
  const say = { open: `${D.name}, your ${D.year} with Equal.`, total: `${D.total} spam calls blocked. Your phone never rang.`, month: `${D.months[D.best]} of them came in ${D.month}, your noisiest month.`, kinds: D.kinds.map(k => `${k[0]} ${k[1]}`).join(', ') + '.', repeat: `One number tried ${D.repeat.calls} times. It never got through.`, time: `${D.time} back in your year.`, home: `${D.deliveries} deliveries answered for you.`, mom: `Mom called ${D.mom} times. You did not miss one.`, sum: `Your ${D.year}: ${D.total} spam calls blocked, ${D.time} saved, ${D.month} the noisiest month, ${D.deliveries} deliveries, ${D.mom} calls from Mom.` };

  const R = window.RECAPS = { D, A, img, still, LOGO_MARK, SIX, el, rng, hex, countUp, loop, layers, mom, say, styles: [] };

  /* ==================================================================================================
     1. Living gradient. The gift card from Home, with a slow moving silk of colour behind everything.
     ================================================================================================== */
  const FRAG = `precision highp float;uniform vec2 r;uniform float t,g;uniform vec3 a,b,c,d;
    float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float f(vec2 p){return .62*n(p)+.27*n(p*2.03+7.1)+.11*n(p*4.1+3.7);}
    void main(){vec2 u=gl_FragCoord.xy/r;vec2 p=u*vec2(r.x/r.y,1.)*1.9;
      vec2 q=vec2(f(p+vec2(t*.10,t*.03)),f(p+vec2(5.2-t*.04,1.3+t*.09)));
      float m=f(p+1.9*q+vec2(-t*.05,t*.07));
      vec3 k=mix(a,b,smoothstep(.22,.62,m));k=mix(k,c,smoothstep(.46,.78,q.x)*.9);k=mix(k,d,smoothstep(.5,.8,q.y)*smoothstep(.3,.7,m));
      float s=sin((m*5.+q.x*3.+u.x*.6)*6.283);k+=.045*s*smoothstep(.2,.6,m);
      k+=(h(gl_FragCoord.xy+fract(t)*61.)-.5)*g;gl_FragColor=vec4(k,1.);}`;
  R.silk = (cv, w, h, pal, scale = 1) => {
    cv.width = w * scale; cv.height = h * scale; const gl = cv.getContext('webgl', { antialias: false, preserveDrawingBuffer: true });
    if (!gl) { cv.style.background = `linear-gradient(170deg,${pal[0]},${pal[1]})`; return { to() {}, hold() {}, end() {} }; }
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; }, pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(pr, n), us = 'abcd'.split('').map(U), ut = U('t'); gl.uniform2f(U('r'), cv.width, cv.height); gl.uniform1f(U('g'), .055); gl.viewport(0, 0, cv.width, cv.height);
    let cur = pal.map(hex), goal = cur, seen = true; const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; }); io.observe(cv);
    const paint = t => { gl.uniform1f(ut, 20 + t / 1000); cur.forEach((c, i) => gl.uniform3fv(us[i], c)); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    paint(0); const lp = loop(cv, t => { if (!seen || document.hidden) return; cur = cur.map((c, i) => c.map((v, k) => v + (goal[i][k] - v) * .05)); paint(t); });
    return { to: (p, now) => { goal = p.map(hex); if (now || still) { cur = goal; paint(0); } }, hold: lp.hold, end: () => { lp.end(); io.disconnect(); gl.getExtension('WEBGL_lose_context')?.loseContext(); } };
  };
  const SILK = [['#F9FFE8', '#D9F78F', '#B4F53C', '#7BE495'], ['#FFF6E0', '#FFD98A', '#C8F560', '#FF9E7A'], ['#EAF6FF', '#A9DBFF', '#C6F6C0', '#6FC7FF'], ['#FFF7D6', '#FFE07A', '#D2F56A', '#FFB65C'], ['#F1ECFF', '#C9BBFF', '#BFE6FF', '#9C8BF5'], ['#FFF0F5', '#FFC1D8', '#FFD9A8', '#FF96B6'], ['#F9FFE8', '#C9F56B', '#8BEA8E', '#4FD67A']];
  const gift = `<div class="gift">${img('box', 'bx')}${img('robo', 'rb')}${img('box-front', 'bf')}</div>`;
  R.styles.push({
    id: 'light', name: 'Living gradient', bg: '#D9F78F',
    why: 'Your gift card, brought to life. The green gradient flows like silk with a fine paper grain, and changes colour with each card.',
    card: { bg: '#D9F78F', art: gift, title: `Your ${D.year} with Equal, wrapped`, sub: `${D.total} spam calls blocked, and more.`, silk: true },
    steps: ['open', 'total', 'month', 'kinds', 'time', 'mom', 'sum'],
    mount(stage, api) {
      const cv = document.createElement('canvas'); cv.className = 'silk'; stage.append(cv); const W = api.pic ? 480 : 393; if (api.pic) cv.style.cssText = 'left:-43px;width:480px';
      const silk = R.silk(cv, W, 852, SILK[0], api.pic ? 2.25 : 1);
      const T = (art, big, head, sub) => `<div class="li-art">${art}</div><div class="li-tx">${big ? `<b class="li-num ${String(big).length > 4 ? 's' : ''}" ${typeof big === 'number' ? `data-n="${big}"` : ''}>${big}</b>` : ''}<h5>${head}</h5>${sub ? `<p>${sub}</p>` : ''}</div>`;
      const show = layers(stage, i => [
        () => T(gift, 0, `${D.name}, your ${D.year} with Equal, wrapped`, 'Tap to unwrap it.'),
        () => T(img('robo', 'li-robo'), D.total, 'spam calls blocked', 'Your phone never rang.'),
        () => T(img('bell', 'li-bell'), D.months[D.best], `of them came in ${D.month}`, 'Your noisiest month of the year.'),
        () => T(`<div class="li-orbit">${D.kinds.map(([n, c, k], x) => `<span style="--a:${x * 72 - 90}deg;--s:${Math.sqrt(c / 214)}">${img('cat-' + k)}</span>`).join('')}</div>`, D.kinds[0][1], 'wanted to give you a loan', D.kinds.slice(1).map(k => `${k[0]} ${k[1]}`).join(' · ')),
        () => T(img('bed', 'li-bed'), D.time, 'back in your year', 'About a full night’s sleep.'),
        () => T(`<div class="li-mom"><i></i><i></i><i></i><span>${mom(api.pic)}</span></div>`, D.mom, 'calls from Mom', 'You didn’t miss one.'),
        () => `<div class="li-sum"><h5>My ${D.year}<br>without spam</h5><div class="li-mark">${[[D.total, 'spam calls<br>blocked'], [D.time, 'saved'], [D.month.slice(0, 3), 'noisiest<br>month'], [D.kinds[0][1], 'loan calls<br>blocked'], [D.deliveries, 'deliveries<br>answered'], [D.mom, 'calls<br>from Mom']].map(([n, l], x) => `<div style="--i:${x}"><b class="${String(n).length > 4 ? 's' : ''}">${n}</b><span>${l}</span></div>`).join('')}</div></div>`,
      ][i]());
      return { show: i => { silk.to(SILK[i], api.pic); show(i); }, hold: silk.hold, end: silk.end };
    },
  });

  /* ==================================================================================================
     2. Six dots. One sheet of dots, like the ones in the logo. The same 612 dots keep regrouping.
     ================================================================================================== */
  const COLS = 30, ROWS = 65, P = 393 / COLS, cellsBy = (n, f, ok = () => true) => { const a = []; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (ok(x, y)) a.push([f(x + .5, y + .5), y * COLS + x]); a.sort((p, q) => p[0] - q[0]); return a.slice(0, n).map(p => p[1]); };
  const DOTC = { green: '#00B140', lime: '#BAFF29', red: '#E5484D', ink: '#111111', sun: '#FFC531', violet: '#8E7BEF', sky: '#4DB1F5', base: '#DDE2D9' };
  const KC = ['green', 'red', 'violet', 'sun', 'sky'], KAT = [[8.8, 29.5], [22.8, 34.4], [8.4, 45], [20.8, 47.6], [10.3, 56.2]];
  R.styles.push({
    id: 'dots', name: 'Six dots', bg: '#F7F7F7',
    why: 'Our logo is dots, so the whole recap is dots. Every one of the 612 is one call, and the same dots move from picture to picture.',
    card: { bg: '#EFF3EA', art: `<div class="do-art">${SIX('beat')}</div>`, title: `Your ${D.year}, dot by dot`, sub: 'Every dot is one call we blocked.' },
    steps: ['open', 'total', 'kinds', 'month', 'time', 'mom', 'sum'],
    mount(stage, api) {
      const cv = document.createElement('canvas'), N = COLS * ROWS, px = api.pic ? 3 : Math.min(3, devicePixelRatio || 1); cv.className = 'full'; cv.width = 393 * px; cv.height = 852 * px; stage.append(cv); const g = cv.getContext('2d');
      const rad = new Float32Array(N), col = Array.from({ length: N }, () => hex(DOTC.base)), wait = new Float32Array(N); let gr = new Float32Array(N), gc = Array(N).fill(DOTC.base), big = false, wave = 0; const rnd = rng(9), jig = Float32Array.from({ length: N }, rnd);
      const base = 1.5, full = P * .47, top = 20;   // the words sit above row 20, so that part stays clear
      const plan = i => {
        const r = new Float32Array(N), c = Array(N).fill(DOTC.base); for (let y = top; y < ROWS; y++) for (let x = 0; x < COLS; x++) r[y * COLS + x] = api.pic ? 0 : base;
        const put = (ids, k, s = full) => ids.forEach(q => { r[q] = s; c[q] = DOTC[k]; }); big = false; wave = .06;
        if (i === 0 || i === 6) { for (let k = 0; k < 6; k++) { const cx = 5 + k % 3 * 10, cy = (i ? 33 : 37) + (k / 3 | 0) * 10; put(cellsBy(i ? 60 : 80, (x, y) => Math.hypot(x - cx, y - cy)), i ? 'lime' : 'green', full); } wave = i ? 0 : .22; big = !!i; }
        if (i === 1) put(cellsBy(D.total, (x, y) => -y * 100 + Math.abs(x - 15) * 6 + 30 * Math.sin(x * .8), (x, y) => y < 63), 'red');
        if (i === 2) { const used = new Set(); D.kinds.forEach(([, n], k) => { const ids = cellsBy(n, (x, y) => Math.hypot(x - KAT[k][0], y - KAT[k][1]), (x, y) => !used.has(y * COLS + x) && y >= top); ids.forEach(q => used.add(q)); put(ids, KC[k]); }); }
        if (i === 3) D.months.forEach((n, m) => { for (let k = 0; k < n / 2; k++) { const x = 3 + m * 2 + k % 2, y = 59 - (k >> 1); r[y * COLS + x] = P * .43; c[y * COLS + x] = DOTC[m === D.best ? 'red' : m % 2 ? 'ink' : 'green']; } });
        if (i === 4) put(cellsBy(D.mins, (x, y) => Math.max(Math.hypot(x - 14, y - 42) - 14, 11.5 - Math.hypot(x - 19.5, y - 38))), 'violet');
        if (i === 5) { const H = ['01111000011110', '11111100111111', ...Array(4).fill('1'.repeat(14)), ...[1, 2, 3, 4, 5, 6].map(k => '0'.repeat(k) + '1'.repeat(14 - 2 * k) + '0'.repeat(k))], ids = []; H.forEach((row, y) => [...row].forEach((v, x) => { if (+v) ids.push((36 + y) * COLS + 8 + x); })); put(ids, 'red', P * .5); wave = .2; }   // 118 dots
        return [r, c];
      };
      const draw = t => { g.setTransform(px, 0, 0, px, 0, 0); g.clearRect(0, 0, 393, 852); for (let q = 0; q < N; q++) { if (rad[q] < .2) continue; const x = q % COLS, y = q / COLS | 0, on = gr[q] > 3, s = on && !still ? 1 - wave * (.5 + .5 * Math.sin(t / 420 - x * .35 - y * .28)) : 1; g.fillStyle = `rgb(${col[q].map(v => v * 255 | 0)})`; g.beginPath(); g.arc((x + .5) * P, (y + .5) * P, rad[q] * s, 0, 7); g.fill(); } };
      const step = dt => { for (let q = 0; q < N; q++) { if ((wait[q] -= dt) > 0) continue; const k = Math.min(1, dt / 95); rad[q] += (gr[q] - rad[q]) * k; const c = R.hexc[gc[q]]; for (let j = 0; j < 3; j++) col[q][j] += (c[j] - col[q][j]) * k; } };
      R.hexc = Object.fromEntries(Object.values(DOTC).map(h => [h, hex(h)]));
      const lp = loop(cv, (t, dt) => { step(dt); draw(t); });
      const TX = [['', `${D.name}, your ${D.year} in dots.`, 'Every dot is one call.'], [D.total, 'spam calls, blocked.', 'One red dot each. Your phone never rang.'], [0, 'What they wanted.', 'The same dots, sorted.'], [D.months[D.best], `came in ${D.month}.`, 'One dot is two calls.'], [D.time, 'back in your year.', `One dot is one minute. All ${D.mins} of them.`], [D.mom, 'calls from Mom.', 'You didn’t miss one.'], ['', `My ${D.year}, in six dots.`, '']];
      const show = layers(stage, i => { const [n, a, b] = TX[i];
        return `<div class="do-tx">${n ? `<b ${typeof n === 'number' ? `data-n="${n}"` : ''}>${n}</b>` : ''}<h5 class="${n ? '' : 'xl'}">${a}</h5>${b ? `<p>${b}</p>` : ''}</div>${i === 2 ? D.kinds.map((k, x) => `<span class="do-tag" style="left:${KAT[x][0] * P}px;top:${KAT[x][1] * P}px;--d:${.5 + x * .1}s">${k[0]} <b>${k[1]}</b></span>`).join('') : ''}${i === 3 ? `<div class="do-mon">${[...'JFMAMJJASOND'].map((m, x) => `<i class="${x === D.best ? 'on' : ''}">${m}</i>`).join('')}</div>` : ''}${i === 6 ? [[D.total, 'spam calls<br>blocked'], [D.time.replace(' ', '<br>'), ''], [D.month.slice(0, 3), 'noisiest<br>month'], [D.kinds[0][1], 'loan calls<br>blocked'], [D.deliveries, 'deliveries<br>answered'], [D.mom, 'calls<br>from Mom']].map(([v, l], k) => `<span class="do-stat" style="left:${(5 + k % 3 * 10) * P}px;top:${(33 + (k / 3 | 0) * 10) * P}px"><b class="${l ? '' : 's'}">${v}</b>${l || 'saved'}</span>`).join('') : ''}`; });
      return { show: (i, from) => { const o = from || [196, 470]; [gr, gc] = plan(i); for (let q = 0; q < N; q++) wait[q] = Math.hypot((q % COLS + .5) * P - o[0], ((q / COLS | 0) + .5) * P - o[1]) * .75 + jig[q] * 130; if (still || api.pic) { wait.fill(0); step(1e4); draw(0); } show(i); }, hold: lp.hold, end: lp.end };
    },
  });

  /* ==================================================================================================
     3. Chat. Equal tells the year in messages. The person answers, so nothing runs away from them.
     ================================================================================================== */
  const bars = `<div class="ch-bars">${D.months.map((n, m) => `<div class="${m === D.best ? 'on' : ''}"><i style="height:${n}px;--d:${m * .04}s"></i><em>${'JFMAMJJASOND'[m]}</em></div>`).join('')}</div>`;
  const CHAT = [
    { m: [`Hi ${D.name}! I looked back at all your calls from ${D.year}.`, 'It was a busy year. Want to see it?'], r: ['Yes, show me'] },
    { m: [`<b class="ch-big">${D.total}</b>spam calls blocked. Your phone never rang for any of them.`], r: ['That many?', 'When was the worst?'] },
    { m: [`${D.month} was the noisiest, with ${D.months[D.best]} calls.${bars}`], r: ['What did they want?'] },
    { m: [`<div class="ch-poll"><b>What did they want from you?</b>${D.kinds.map(([n, c]) => `<div><span>${n}</span><span>${c}</span><i style="width:${c / 2.14}%"></i></div>`).join('')}</div>`], r: ['Anyone who kept trying?'] },
    { m: [`<div class="ch-num"><span>${img('cat-other')}</span><div><b>${D.repeat.number}</b><small>Called ${D.repeat.calls} times about ${D.repeat.about}</small></div></div><div class="ch-act">Blocked</div>`, 'Never got through. Not once.'], r: ['Nice work'] },
    { m: [`<div class="ch-voice"><span class="pl"><svg viewBox="0 0 11 12"><path d="M1 1.2v9.6L10 6z"/></svg></span><span class="wv">${Array.from({ length: 34 }, (_, i) => `<i style="height:${5 + Math.abs(Math.sin(i * 1.7) + Math.sin(i * .6)) * 9}px"></i>`).join('')}</span><small>0:07</small></div>`, `That gave you <b>${D.time}</b> back. About a full night’s sleep.`], r: ['And the good calls?'] },
    { m: [`<div class="ch-num"><span><img src="assets/people/mom.jpg" alt="Mom"></span><div><b>Mom</b><small>${D.mom} calls, none missed</small></div></div>`, `And I answered ${D.deliveries} delivery calls so you didn’t have to.`], r: ['Thank you, Equal'] },
    { m: [`<div class="ch-final">${SIX()}<b>My ${D.year} with Equal</b><ul><li><b>${D.total}</b> spam calls blocked</li><li><b>${D.time}</b> saved</li><li><b>${D.mom}</b> calls from Mom, none missed</li></ul></div>`, 'Here’s your year in one picture. See you in 2027!'], end: 1 },
  ];
  R.styles.push({
    id: 'chat', name: 'Chat with Equal', bg: '#EFEAE2', own: true,
    why: 'Everyone here already knows how to read a chat. Equal tells the year in messages and waits for an answer, so nobody has to learn story taps.',
    card: { bg: '#DDF5D6', art: `<div class="ch-art"><span>${D.total} spam calls<br>blocked this year</span><span class="me">That many?</span>${img('robo')}</div>`, title: 'Equal has something to tell you', sub: `Your ${D.year}, in a chat.`, cta: 'Open the chat' },
    steps: ['open', 'total', 'month', 'kinds', 'repeat', 'time', 'mom', 'sum'],
    mount(stage, api) {
      stage.innerHTML = `<div class="ch"><header><button class="ch-back" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><span class="av">${SIX()}</span><div><b>Equal AI</b><small>Your ${D.year}</small></div></header><div class="ch-log" role="log"><div class="ch-day">Today</div></div><div class="ch-re"></div></div>`;
      const log = stage.querySelector('.ch-log'), re = stage.querySelector('.ch-re'); let run = 0; stage.querySelector('.ch-back').onclick = api.close;
      const wait = ms => new Promise(r => setTimeout(r, still ? 0 : ms)), down = () => log.scrollTo({ top: 1e6, behavior: still || api.pic ? 'auto' : 'smooth' });
      const bub = (h, me) => { const b = el(`ch-b ${me ? 'me' : ''} ${still ? '' : 'in'}`, `${h}<time>9:41</time>`); log.append(b); down(); };
      const play = async i => { const id = ++run, s = CHAT[i]; re.innerHTML = '';
        for (const m of s.m) { const t = el('ch-b typing', SIX('beat')); if (!still) { log.append(t); down(); await wait(750); t.remove(); if (id !== run) return; } bub(m); await wait(420); if (id !== run) return; }
        re.innerHTML = s.end ? '<button class="go">Share my year</button>' : s.r.map(x => `<button>${x}</button>`).join(''); down();
        re.querySelectorAll('button').forEach(b => { b.onclick = () => { if (s.end) return api.share(); bub(b.textContent, 1); play(i + 1); }; }); api.step(i); };
      const jump = i => { for (let k = 0; k < i; k++) { CHAT[k].m.forEach(m => bub(m)); bub(CHAT[k].r[0], 1); } play(i); };
      return { show: i => { if (api.pic) { stage.querySelector('.ch-log').innerHTML = ''; [1, 6, 7].forEach(k => bub(CHAT[k].m[0].replace('<img src="assets/people/mom.jpg" alt="Mom">', img('heart')))); log.classList.add('pic'); re.remove(); } else jump(i); }, hold() {}, end() { run++; } };
    },
  });

  /* ==================================================================================================
     4. Phone bill. The one bill of the year with good news, printed line by line.
     ================================================================================================== */
  const line = (a, b, c = '') => `<div class="bi-l ${c}"><span>${a}</span><i></i><b>${b}</b></div>`;
  const BILL = [
    `<div class="bi-h">${SIX()}<b>equal ai</b><p>Call statement<br>1 January to 31 December ${D.year}</p></div>${line('Name', D.name)}`,
    `<h6>Spam calls</h6><div class="bi-big" data-n="${D.total}">${D.total}</div>${line('Rang on your phone', 0)}${line('Blocked by Equal', D.total)}`,
    `<h6>Calls by month</h6><div class="bi-m">${D.months.map((n, m) => `<div class="${m === D.best ? 'on' : ''}"><span>${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m]}</span><i style="width:${n * 1.9}px"></i><b>${n}</b></div>`).join('')}</div>`,
    `<h6>What they were selling</h6>${D.kinds.map(k => line(k[0], k[1])).join('')}${line('Total', D.total, 'st')}`,
    `<h6>Refund</h6><div class="bi-big sm">${D.time}</div><p>${D.total} calls at ${D.secondsPerCall} seconds each, returned to you.</p>`,
    `<h6>Calls that mattered</h6>${line('Mom, none missed', D.mom)}${line('Deliveries answered', D.deliveries)}`,
    `<div class="bi-code">${(() => { const r = rng(26); return Array.from({ length: 46 }, () => `<i style="width:${1 + (r() * 4 | 0)}px"></i>`).join(''); })()}</div><p class="c">Thank you. See you in ${D.year + 1}.</p>`,
  ];
  const SHORT = `<div class="bi-big">${D.total}</div><p>spam calls blocked</p><div style="height:14px"></div>${line('Rang on your phone', 0)}${line('Time refunded', D.time)}${line('Noisiest month', D.month)}${line('Most calls about', D.kinds[0][0])}${line('Deliveries answered', D.deliveries)}${line('Mom, none missed', D.mom)}`;
  R.styles.push({
    id: 'bill', name: 'Phone bill', bg: '#1FD661',
    why: 'A bill is the most familiar piece of paper about calls. This one lists what you did not have to pay for: noise, time and patience.',
    card: { bg: '#1FD661', art: `<div class="bi-art"><div>${SIX()}<b>${D.total}</b><i></i><i></i><i></i></div></div>`, title: `Your ${D.year} call statement`, sub: 'The one bill with good news.', cta: 'Print my statement' },
    steps: ['open', 'total', 'month', 'kinds', 'time', 'mom', 'sum'],
    mount(stage, api) {
      stage.innerHTML = `<div class="bi"><div class="bi-wrap"><div class="bi-paper"></div></div><div class="bi-pr"><span></span>${SIX('beat')}</div></div>`;
      const root = stage.firstChild, paper = root.querySelector('.bi-paper'); let n = -1;
      const last = BILL.length - 1;
      return { show: i => {
        const was = n; n = i; root.classList.toggle('done', i === last);
        // the last card is a short copy of the statement, torn off, so it is readable when it is shared
        paper.replaceChildren(...(i === last ? [BILL[0], SHORT, BILL[last]] : BILL.slice(0, i + 1)).map(h => el('bi-s', h)));
        if (i > was && i < last) countUp(paper.lastChild, 1200, 300); const h = i === last ? paper.offsetHeight : paper.lastChild.offsetHeight;
        if (!still && !api.pic && i > was) paper.animate([{ transform: `translateY(${h}px)` }, { transform: 'none' }], { duration: 900 + h * 1.6, easing: `steps(${Math.max(8, Math.round(h / 9))}, end)` });
      }, hold: v => paper.getAnimations().forEach(a => v ? a.pause() : a.play()), end() {} };
    },
  });
})();
