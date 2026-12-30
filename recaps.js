/* The yearly recap in several styles: Home with the logo as the way in, and the story player they all share.
   recaps.html            the page
   recaps.html#dots       opens that style; #dots-3 opens its third card
   recaps.html?pic=dots   only the 9:16 picture of its last card (used to make assets/recaps/*.jpg) */
(() => {
  'use strict';
  const R = window.RECAPS, { D, A, img, still, SIX, say, styles } = R, WORD = window.EQUAL_LOGO;

  function player(screen, from, S, start = 0) {
    if (screen.querySelector('.story')) return;
    const back = document.activeElement, s = document.createElement('div'), L = S.steps.length; s.className = `story rc rc-${S.id}`; s.tabIndex = -1; s.style.background = S.bg; s.setAttribute('role', 'dialog'); s.setAttribute('aria-label', `Your ${D.year} recap`);
    s.style.setProperty('--x', from[0] + 'px'); s.style.setProperty('--y', from[1] + 'px');
    s.innerHTML = `<div class="stage"></div><div class="ui ${S.dark ? 'dark' : ''}"><span class="time">9:41</span>${S.own ? '' : `<div class="bars">${S.steps.map(() => '<span><i></i></span>').join('')}</div><div class="logo">${WORD}</div><button class="x" aria-label="Close"><svg viewBox="0 0 20 20"><path d="M4 4l12 12M16 4 4 16"/></svg></button><div class="act" hidden><button class="again">Replay</button><button class="share"><svg viewBox="0 0 24 24"><path d="M12 15V4M7.5 8 12 3.5 16.5 8M5 13v6h14v-6"/></svg><span>Share my ${D.year}</span></button></div>`}<div class="bar-home"></div></div><p class="sr" aria-live="polite"></p>`;
    const kids = [...screen.children]; kids.forEach(c => { c.inert = true; }); screen.append(s);
    const $ = q => s.querySelector(q), stage = $('.stage'), ui = $('.ui'), fills = [...s.querySelectorAll('.bars i')]; let cur = -1, t = 0, last = performance.now(), hold = false, sheet = null;
    const close = () => { s.classList.remove('open'); kids.forEach(c => { c.inert = false; }); setTimeout(() => { inst.end(); s.remove(); }, still ? 0 : 390); back?.focus?.({ preventScroll: true }); };
    const speak = i => { $('.sr').textContent = `${i + 1} of ${L}. ${say[S.steps[i]]}`; };
    const setHold = v => { hold = v; inst.hold(v); };
    /* share sheet: the picture is ready made, so it works the same on every phone */
    const shut = () => { const b = sheet; sheet = null; b.classList.remove('on'); setHold(false); setTimeout(() => b.remove(), 320); s.focus({ preventScroll: true }); };
    const share = () => {
      const url = `assets/recaps/${S.id}.jpg`; setHold(true); sheet = document.createElement('div'); sheet.className = 'sheet';
      sheet.innerHTML = `<div class="pane"><img class="pv" src="${url}" alt="The picture you will share"><h4>Share your ${D.year}</h4><p>${['rangoli', 'cards', 'chat'].includes(S.id) ? 'Mom’s photo is left out of the picture.' : 'Fits WhatsApp Status and Instagram Stories.'}</p><div class="to">
        <button data-a="WhatsApp"><i><img src="assets/apps/whatsapp-icon.svg" alt=""></i>WhatsApp</button><button data-a="Instagram"><i><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M16.8 7.200h.01"/></svg></i>Instagram</button>
        <button data-a="save"><i><svg viewBox="0 0 24 24"><path d="M12 4v11M7.5 11 12 15.5 16.5 11M5 19.500h14"/></svg></i>Save</button><button data-a="more"><i><svg viewBox="0 0 24 24"><path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3"/></svg></i>More</button></div></div>`;
      s.append(sheet); sheet.offsetWidth; sheet.classList.add('on'); const box = sheet, msg = box.querySelector('p'); box.querySelector('button').focus({ preventScroll: true });
      const file = fetch(url).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => new File([b], `equal-${D.year}-${S.id}.jpg`, { type: 'image/jpeg' })).catch(() => null);
      box.onclick = async e => { if (e.target === box) return shut(); const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return; const f = await file; if (!f) { msg.textContent = 'The picture didn’t load. Check your connection and try again.'; return; }
        if (a !== 'save' && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (x) { if (x.name === 'AbortError') return; } }
        const l = document.createElement('a'), u = URL.createObjectURL(f); l.href = u; l.download = f.name; l.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); msg.textContent = a === 'save' || a === 'more' ? 'Picture saved.' : `Picture saved. Open ${a} to post it.`; };
    };
    const inst = S.mount(stage, { close, share, hold: setHold, tap: e => { const b = screen.getBoundingClientRect(); go(cur + ((e.clientX - b.left) * 393 / b.width < 120 ? -1 : 1)); }, step: i => { cur = i; speak(i); } });
    const go = (i, p) => { i = Math.max(0, Math.min(L - 1, i)); if (i === cur) { t = 0; return; } cur = i; t = 0; inst.show(i, p); speak(i); if (!S.own) $('.act').hidden = i < L - 1; ui.classList.toggle('dark', S.id === 'type' ? i === 1 || i === 4 : S.light?.includes(i) ? false : !!S.dark); };
    let MS = 6500; const tick = now => { MS = S.time?.[cur] || 6500; if (!s.isConnected) return; const dt = Math.min(64, now - last); last = now; if (!hold && !sheet && !document.hidden) t += dt; if (t >= MS) { if (cur < L - 1) go(cur + 1); else t = MS; } fills.forEach((f, k) => { f.style.width = (k < cur ? 100 : k > cur ? 0 : t / MS * 100) + '%'; }); requestAnimationFrame(tick); };
    if (!S.own) { // tap right: next, tap left: back, press and hold: pause
      let timer, held = false, down = false, t0 = 0; const pt = e => { const b = screen.getBoundingClientRect(), k = 393 / b.width; return [(e.clientX - b.left) * k, (e.clientY - b.top) * k]; };
      stage.addEventListener('pointerdown', e => { down = true; t0 = e.timeStamp; held = false; timer = setTimeout(() => { held = true; setHold(true); }, 260); });
      stage.addEventListener('pointerup', e => { if (!down) return; down = false; clearTimeout(timer); if (held) { setHold(false); if (e.timeStamp - t0 > 260) return; } const p = pt(e); go(cur + (p[0] < 120 ? -1 : 1), p); });
      ['pointerleave', 'pointercancel'].forEach(n => stage.addEventListener(n, () => { down = false; clearTimeout(timer); if (held) { held = false; setHold(false); } }));
      $('.x').onclick = close; $('.again').onclick = () => go(0, [80, 780]); $('.share').onclick = share;
    }
    s.addEventListener('contextmenu', e => e.preventDefault());
    s.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); sheet ? shut() : close(); } else if (sheet || S.own) return; else if (e.key === 'ArrowRight') go(cur + 1, [340, 430]); else if (e.key === 'ArrowLeft') go(cur - 1, [50, 430]); else if (e.key === ' ' && e.target === s) { e.preventDefault(); setHold(!hold); } });
    go(start); requestAnimationFrame(() => requestAnimationFrame(() => s.classList.add('open'))); s.focus({ preventScroll: true }); if (!S.own) requestAnimationFrame(tick);
  }

  /* ===== Picture mode ===== */
  const pic = new URLSearchParams(location.search).get('pic'), PS = styles.find(s => s.id === pic);
  const WEB = { contour: ['500 100px Archivo', '900 100px Archivo'], callback: ['800 100px Archivo', '400 100px Anton'], charms: ['800 100px "Source Serif 4"'] };   // styles with letters from Google Fonts
  if (+pic) return;   // a picture of Equal Wrapped, made by wrapped.js
  if (PS) {
    document.body.style.background = 'none'; const box = document.createElement('div'); box.className = `rpic rc rc-${PS.id}`; box.style.background = PS.id === 'type' ? '#00B140' : PS.bg; box.innerHTML = '<div class="stage"></div>'; document.body.replaceChildren(box);
    Promise.all([document.fonts.load('800 100px "DM Sans"'), WEB[PS.id] && document.querySelector('link[href*=Archivo]').sheet === null ? new Promise(r => setTimeout(r, 1500)) : 0]).then(() => Promise.all((WEB[PS.id] || []).map(f => document.fonts.load(f)))).then(() => { const inst = PS.mount(box.firstChild, { pic: true, step() {}, close() {}, share() {} }); for (let i = PS.id === 'bill' ? 0 : PS.steps.length - 1; i < PS.steps.length; i++) inst.show(i); if (PS.id !== 'chat' && PS.id !== 'cricket') box.insertAdjacentHTML('beforeend', `<div class="logo plogo" style="color:${PS.dark ? '#BAFF29' : '#111'}">${WORD}</div>`); return Promise.all([...box.querySelectorAll('img')].map(i => i.decode())); }).then(() => setTimeout(() => { document.body.dataset.ready = '1'; }, 900));
    return;
  }

  /* ===== Home. The logo in the top bar opens the recap; so does the card in the stack. ===== */
  const NEXT = [['mom', 'Never miss a call from your mom. Call Mom.', '#CDE8F0'], ['friends', 'Never miss a call from your friends. Select contact to call.', '#E6CDF0'], ['fav', 'Never miss a call from your favourites. Select contact to call.', '#CDE8F0']];
  const play = '<svg width="13" height="14" viewBox="0 0 11 12"><path d="M1 1.200v9.600L10 6z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  const recapCard = S => `<div class="big r-card r-${S.id} ${S.card.dark ? 'dk' : ''}" style="background:${S.card.bg}">${S.card.silk ? '<canvas class="silk"></canvas>' : ''}<div class="r-art">${S.card.art}</div><h4>${S.card.title}</h4><p>${S.card.sub}</p><button class="cta" data-open>${play}${S.card.cta || `Play my ${D.year}`}</button><button class="no" data-no>Not Now</button></div>`;
  const oldCard = ([k, alt]) => `<div class="big"><img src="${A}home-${k}.webp" alt="${alt}" draggable="false"><button class="hit no" data-no aria-label="Not Now"></button></div>`;
  const list = document.querySelector('.styles');
  list.innerHTML = styles.map((S, i) => `<li id="s-${S.id}"><div class="phone"><div class="screen home"></div></div><h2>${i + 1}. ${S.name}</h2><p>${S.why}</p></li>`).join('');
  const open = (i, from, start) => player(list.children[i].querySelector('.screen'), from, styles[i], start);
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('seen', e.isIntersecting)), { threshold: .3 });
  styles.forEach((S, i) => {
    const ph = list.children[i].querySelector('.phone'), sc = ph.firstChild; io.observe(ph);
    sc.innerHTML = `<div class="h-top"><img src="${A}home-top.webp" alt="7 days left" draggable="false">${window.EQUAL_NAV()}</div><div class="track"><div class="slide"><img src="${A}home-banner.webp" alt="Meet Your Assistant. Call me." draggable="false"></div></div><div class="stack"></div><div class="h-tab"><img src="${A}home-tab.webp" alt="Chats, You, Equal" draggable="false"></div>`;
    const st = sc.querySelector('.stack'); let n = 0;
    const draw = () => { const k = n % 4, tint = j => NEXT[(j + 2) % 4]?.[2] || '#D6CEF7'; st.innerHTML = `<div class="peek b" style="background:${k === 0 ? '#CDE8F0' : tint(k + 1)}"></div><div class="peek" style="background:${k === 0 ? '#D6CEF7' : tint(k)}"></div>${k ? oldCard(NEXT[k - 1]) : recapCard(S)}`;
      const cv = st.querySelector('.silk'); if (cv) R.silk(cv, 340, 396, ['#FAFFE6', '#DCF88F', '#B9F23F', '#86E38F']); const cc = st.querySelector('.co-cv'); if (cc) R.contour(cc, 340, 396, 1); const sv = st.querySelector('.sc-cv'); if (sv) R.scanner(sv, 340, 176, Math.min(2, Math.max(1, devicePixelRatio || 1)), 113).to('telephone', ['#B8FF3C', '#FF6A58']); const r = st.querySelector('.ra-mini'); if (r) R.miniRangoli(r); const ty = st.querySelector('.ty-mini'); if (ty) document.fonts.load('800 100px "DM Sans"').then(() => R.miniType(ty)); };
    st.addEventListener('click', e => { if (!e.target.closest('[data-no]')) return; const old = st.querySelector('.big:not(.away)'); n++; draw(); st.append(old); old.offsetWidth; old.classList.add('away'); setTimeout(() => old.remove(), still ? 0 : 430); }); draw();
    const size = () => { sc.style.transform = `scale(${ph.clientWidth / 393})`; }; new ResizeObserver(size).observe(ph); size();
    ph.addEventListener('click', e => { const o = e.target.closest('[data-open]'); if (!o) return; const b = sc.getBoundingClientRect(), r = o.getBoundingClientRect(), k = 393 / b.width; open(i, [(r.left + r.width / 2 - b.left) * k, (r.top + r.height / 2 - b.top) * k]); });
  });
  const m = location.hash.match(/^#([a-z]+)(?:-(\d))?$/), at = m ? styles.findIndex(s => s.id === m[1]) : -1;
  if (at >= 0) document.fonts.load('800 100px "DM Sans"').then(() => { list.children[at].scrollIntoView({ block: 'start' }); open(at, [80, 86], (+m[2] || 1) - 1); });
})();
