/* The Equal button's tap. The six logo dots do something different in each option, then come back and touch again.
   1 a smile that winks · 2 an orbit with ripples of light · 4 rings of particles · 8 rising bubbles · 9 a voice beat · 10 a coin flip with a glow.
   Options 6 and 7 fill the whole screen with dots instead (EQ_SPLASH in dots.js). */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, rad = d => d * Math.PI / 180, OUT = 'cubic-bezier(.2,.8,.2,1)', SOFT = 'cubic-bezier(.45,0,.25,1)';
  const REST = [-.5, .5].flatMap(y => [-1, 0, 1].map(x => [x, y])), busy = new WeakMap();
  const smooth = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };

  // one dot through a list of places, in dot widths from the logo's centre: [time, x, y, scaleX, scaleY, opacity]
  const go = (run, el, i, z, list, ms, easing = SOFT, delay = 0) => run.push(el.animate(list.map(([offset, x, y, sx = 1, sy = sx, opacity = 1]) => ({ offset, opacity, easing, transform: `translate(${((x - REST[i][0]) * z).toFixed(2)}px,${((y - REST[i][1]) * z).toFixed(2)}px) scale(${sx},${sy})` })), { duration: ms, delay }));
  // something that leaves the button, drawn behind it
  const spark = (box, css, frames, o) => { const i = document.createElement('i'); i.style.cssText = `position:absolute;border-radius:50%;${css}`; box.append(i); i.animate(frames, { fill: 'both', ...o }); };

  const TAPS = {
    1(run, dots, z, box, b) {
      const face = [[-1.05, -.95], [.42, 1], [1.05, -.95], [-1.25, .45], [-.42, 1], [1.25, .45]];
      dots.forEach((d, i) => { const [x, y] = face[i], [rx, ry] = REST[i], w = i === 2 ? .18 : 1; go(run, d, i, z, [[0, rx, ry], [.2, x, y], [.44, x, y], [.5, x, y, 1, w], [.57, x, y, 1, w], [.63, x, y], [.8, x, y], [1, rx, ry]], 1700); });
      run.push(b.animate([{ rotate: '0deg' }, { rotate: '-10deg', offset: .25 }, { rotate: '8deg', offset: .5 }, { rotate: '-4deg', offset: .72 }, { rotate: '0deg' }], { duration: 1700, easing: 'ease-in-out' }));
    },
    2(run, dots, z, box, b, R) {
      [0, 1, 2, 5, 4, 3].forEach((i, k) => { const [x, y] = REST[i], a = rad(-150 + k * 60), list = Array.from({ length: 41 }, (_, n) => { const t = n / 40, e = smooth(t / .3) * smooth((1 - t) / .32), s = rad(360 * smooth(t)), X = x + (Math.cos(a) * 1.7 - x) * e, Y = y + (Math.sin(a) * 1.7 - y) * e; return [t, X * Math.cos(s) - Y * Math.sin(s), X * Math.sin(s) + Y * Math.cos(s), 1 - .12 * e]; }); go(run, dots[i], i, z, list, 1500, 'linear'); });
      ['#D3FF7A', '#4CC77A', '#2BA9AE'].forEach((c, k) => spark(box, `left:${-R}px;top:${-R}px;width:${2 * R}px;height:${2 * R}px;background:radial-gradient(circle,transparent 52%,${c} 78%,transparent 100%)`, [{ transform: 'scale(.8)', opacity: .8 }, { transform: 'scale(2.5)', opacity: 0 }], { duration: 1300, delay: k * 190, easing: OUT }));
    },
    4(run, dots, z, box, b, R) {
      dots.forEach((d, i) => { const [x, y] = REST[i]; go(run, d, i, z, [[0, x, y], [.18, x * .5, y * .5, .7], [.5, x * 1.35, y * 1.5, 1.05], [1, x, y]], 1200); });
      const C = ['#5E9A00', '#00A03C', '#00907A', '#0F86A8', '#4A6FE0'];
      for (let j = 0; j < 4; j++) for (let n = 0, N = 16 + j * 4; n < N; n++) { const a = (n + (j % 2) * .5) / N * 2 * Math.PI, far = R + 9 + j * 11, at = (r, w) => `translate(${Math.cos(a + w) * r}px,${Math.sin(a + w) * r}px)`; spark(box, `left:-2px;top:-2px;width:${4 - j * .5}px;height:${4 - j * .5}px;background:${C[(j + Math.floor(n / N * 5)) % 5]}`, [{ transform: at(R - 8, 0), opacity: 0 }, { transform: at(far, .35), opacity: 1 - j * .16, offset: .38 }, { transform: at(far + 5, .6), opacity: .8 - j * .16, offset: .62 }, { transform: at(R - 10, 1.1), opacity: 0 }], { duration: 1500, delay: j * 70, easing: SOFT }); }
    },
    8(run, dots, z, box, b, R) {
      dots.forEach((d, i) => { const [x, y] = REST[i]; go(run, d, i, z, [[0, x, y], [.36, x * 1.1, y - 2.2, .5, .5, 0], [.37, x, y + 2.4, .4, .4, 0], [.8, x, y - .22, 1.06], [1, x, y]], 1250, SOFT, [90, 0, 140, 210, 60, 170][i]); });
      [[-20, 11, 92, 0], [8, 16, 118, 90], [24, 9, 84, 180], [-7, 8, 132, 250], [15, 12, 104, 340]].forEach(([x, s, h, delay]) => spark(box, `left:${x - s / 2}px;top:${-R * .5}px;width:${s}px;height:${s}px;background:radial-gradient(circle at 32% 26%,#fff 0 9%,rgba(190,215,255,.75) 34%,rgba(84,126,240,.8));box-shadow:inset -1px -2px 3px rgba(40,60,190,.35)`, [{ transform: 'translate(0,0) scale(.3)', opacity: 0 }, { transform: `translate(${x > 0 ? -5 : 5}px,${-h * .35}px) scale(1)`, opacity: 1, offset: .3 }, { transform: `translate(${x > 0 ? 6 : -6}px,${-h * .85}px) scale(1.05)`, opacity: 1, offset: .85 }, { transform: `translate(0,${-h}px) scale(1.7)`, opacity: 0 }], { duration: 1500, delay, easing: 'ease-out' }));
    },
    9(run, dots, z) {
      const beat = [[.2, .9, .35, .75, .15], [.8, .25, 1, .4, .55], [.35, .7, .2, .95, .3]];
      dots.forEach((d, i) => { const [x, y] = REST[i], s = Math.sign(y); go(run, d, i, z, [[0, x, y], ...beat[i % 3].map((v, n) => [(n + 1) / 6.500, x * 1.14, y + s * v * .8, 1, 1 + v * .5]), [1, x, y]], 1450); });
    },
    10(run, dots, z, box, b, R) {
      run.push(b.animate([{ transform: 'perspective(420px) rotateY(0) scale(1)' }, { transform: 'perspective(420px) rotateY(200deg) scale(1.1)', offset: .45 }, { transform: 'perspective(420px) rotateY(372deg) scale(1.03)', offset: .78 }, { transform: 'perspective(420px) rotateY(360deg) scale(1)' }], { duration: 1200, easing: SOFT }));
      ['#8E9BFF', '#A9DDFB'].forEach((c, k) => spark(box, `left:${-R}px;top:${-R}px;width:${2 * R}px;height:${2 * R}px;background:${c};filter:blur(12px)`, [{ transform: 'scale(.7)', opacity: 0 }, { transform: `scale(${1.5 + k * .35})`, opacity: .8 - k * .25, offset: .4 }, { transform: 'scale(1)', opacity: 0 }], { duration: 1300, delay: k * 120, easing: 'ease-in-out' }));
    }
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('.slot [data-equal]'); if (!b || b.dataset.flick) return;
    const n = (b.closest('.page').className.match(/\bs(\d+)/) || [])[1], mark = b.querySelector('.mark'), old = busy.get(b); if (!TAPS[n] || !mark) return;
    if (old) { old.run.forEach(a => a.cancel()); old.box.remove(); }
    if (reduce) { mark.animate([{ opacity: 1 }, { opacity: .4 }, { opacity: 1 }], { duration: 300 }); return; }
    const box = document.createElement('div'), run = [], dots = [...mark.children]; box.setAttribute('aria-hidden', 'true');
    box.style.cssText = `position:absolute;width:0;height:0;pointer-events:none;left:${b.offsetLeft + b.offsetWidth / 2}px;top:${b.offsetTop + b.offsetHeight / 2}px`; b.before(box);
    TAPS[n](run, dots, mark.offsetWidth / 3, box, b, b.offsetWidth / 2); const me = { run, box }; busy.set(b, me);
    setTimeout(() => { box.remove(); if (busy.get(b) === me) busy.delete(b); }, 2200);
  });
})();
