/* diverse — Equal AI call Live Activity prototypes
   Each prototype is a list of call states played on one iPhone. A "camera" zooms the
   phone to each presentation (Compact, Minimal & limited width, Lock Screen, In context).
   Content swaps use a short blur/opacity "content replace", well under Apple's 2 s limit. */

const GLYPH = 'assets/equal-glyph.svg';
const LOGO_DARK = 'assets/equal-logo-dark.svg';

/* ───────── icons ───────── */
const ic = {
  mic: `<svg class="ic f" viewBox="0 0 24 24"><path d="M12 14.5a3.5 3.5 0 0 0 3.5-3.5V5.5a3.5 3.5 0 0 0-7 0V11a3.5 3.5 0 0 0 3.5 3.5zm6-3.5a6 6 0 0 1-12 0H4.2a7.8 7.8 0 0 0 6.9 7.74V21h1.8v-2.26A7.8 7.8 0 0 0 19.8 11H18z"/></svg>`,
  phone: `<svg class="ic s" viewBox="0 0 24 24"><path d="M21 16.4v2.9a1.9 1.9 0 0 1-2.1 1.9 18.9 18.9 0 0 1-8.2-2.9 18.6 18.6 0 0 1-5.7-5.7A18.9 18.9 0 0 1 2.1 4.3 1.9 1.9 0 0 1 4 2.2h2.9a1.9 1.9 0 0 1 1.9 1.6c.12.9.34 1.8.66 2.68a1.9 1.9 0 0 1-.43 2L7.8 9.7a15.2 15.2 0 0 0 5.7 5.7l1.2-1.2a1.9 1.9 0 0 1 2-.43c.87.32 1.77.54 2.68.66A1.9 1.9 0 0 1 21 16.4z"/></svg>`,
  trash: `<svg class="ic s" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4.5h6V7M18 7l-.8 12.2a1.5 1.5 0 0 1-1.5 1.3H8.3a1.5 1.5 0 0 1-1.5-1.3L6 7"/></svg>`,
  arrow: `<svg class="ic s" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  check: `<svg class="ic s" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
  bolt: `<svg class="ic f" viewBox="0 0 24 24"><path d="M13.2 2.5 4.8 13.4h6.1l-1 8.1 8.4-10.9h-6.1z"/></svg>`,
  stop: `<svg class="ic f" viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="2.2"/></svg>`,
  send: `<svg class="ic s" viewBox="0 0 24 24"><path d="M21 3 10 14M21 3l-6.5 18-4.5-7-7-4.5z"/></svg>`,
  close: `<svg class="ic s" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
};

const glyph = (w = 14, h = 10) => `<img src="${GLYPH}" alt="" style="width:${w}px;height:${h}px" />`;
const wave = (n = 14) =>
  `<span class="wave">${Array.from({ length: n }, (_, i) => `<i style="animation-delay:${(-(i * 137) % 900) / 1000}s"></i>`).join('')}</span>`;
const words = (text, step = 55, start = 0) =>
  text.split(' ').map((w, i) => `<span class="w" style="animation-delay:${start + i * step}ms">${w} </span>`).join('');

const pad = (n) => String(Math.max(0, Math.floor(n))).padStart(2, '0');
const mmss = (s) => `${pad(s / 60)}:${pad(s % 60)}`;
const mss = (s) => `${Math.floor(Math.max(0, s) / 60)}:${pad(Math.max(0, s) % 60)}`;

/* state glyphs for minimal / limited width — live data, not just the logo */
const SG = {
  dots: `<span class="sg-dots">${'<i></i>'.repeat(6)}</span>`,
  needs: `<span class="sg-needs">!</span>`,
  rec: `<span class="sg-rec"></span>`,
  send: `<span class="sg-send"><svg viewBox="0 0 12 12"><path d="M2 6h7M6.5 3 9.5 6l-3 3"/></svg></span>`,
  done: `<span class="sg-done"><svg viewBox="0 0 12 12"><path d="M2.5 6.2 5 8.6l4.5-5"/></svg></span>`,
};

/* ───────── content replace ───────── */
function swap(el, html, after) {
  if (!el) return;
  if (el._html === html) { after && after(el); return; }
  el._html = html;
  const tok = (el._tok = (el._tok || 0) + 1);
  if (!el._ready) { el._ready = true; el.innerHTML = html; after && after(el); return; }
  el.classList.add('out');
  setTimeout(() => {
    if (tok !== el._tok) return;
    el.innerHTML = html;
    el.classList.remove('out');
    el.classList.add('pre');
    void el.offsetWidth;
    el.classList.remove('pre');
    after && after(el);
  }, 190);
}

/* ───────── phone shell ───────── */
const statusIcons = `
  <svg viewBox="0 0 16 12" style="width:16px"><path d="M8 2.6c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .8 10.4 10.4 0 0 0 .8 3.7L2 5a8.6 8.6 0 0 1 6-2.4zm0 3.6c1.3 0 2.5.5 3.5 1.3l1.2-1.3A6.9 6.9 0 0 0 8 4.4a6.9 6.9 0 0 0-4.7 1.8l1.2 1.3c1-.8 2.2-1.3 3.5-1.3zm0 3.5L9.9 8a3 3 0 0 0-3.8 0z"/></svg>
  <svg viewBox="0 0 27 12" style="width:27px"><rect x="0.5" y="0.5" width="23" height="11" rx="3.5" fill="none" stroke="#fff" stroke-opacity=".4"/><rect x="2" y="2" width="17" height="8" rx="2"/><rect x="24.5" y="4" width="1.8" height="4" rx=".9" fill-opacity=".4"/></svg>`;

function phoneShell(card, expandedInner = '') {
  return `
  <div class="phone"><img class="dev-img" src="assets/mock-iphone.webp" alt="" /><div class="screen">
    <div class="wall"><i class="arc top"></i><i class="arc bot"></i></div>
    <div class="status"><span class="clock">9:41</span><span class="icons">${statusIcons}</span></div>
    <div class="isl-wrap">
      <div class="di">
        <div class="di-compact">${glyph()}<span class="tr slot"></span></div>
        <div class="di-exp">${expandedInner}</div>
      </div>
      <div class="di-other">
        <svg viewBox="0 0 36.67 36.67" aria-hidden="true"><circle cx="18.33" cy="18.33" r="11" fill="none" stroke="rgba(255,181,71,0.25)" stroke-width="2.6"/><circle class="other-ring" cx="18.33" cy="18.33" r="11" fill="none" stroke="#ffb547" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="69.1" stroke-dashoffset="0" transform="rotate(-90 18.33 18.33)"/><path d="M18.33 13.5v5l3 2" fill="none" stroke="#ffb547" stroke-width="2" stroke-linecap="round"/></svg>
        <span data-live="other">4:59</span>
      </div>
      <div class="di-min"><span class="slot" data-k="mg"></span></div>
    </div>
    <svg class="lock-icon" viewBox="0 0 14 18"><path d="M3 7V5a4 4 0 1 1 8 0v2h.5A1.5 1.5 0 0 1 13 8.5v7.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 1 16V8.5A1.5 1.5 0 0 1 2.5 7zm1.8 0h4.4V5a2.2 2.2 0 0 0-4.4 0z"/></svg>
    <div class="lock-time"><div class="date">Wednesday 9 December</div><div class="time">9:41</div></div>
    <div class="la-dock">${card}</div>
    <div class="lock-btns">
      <span><svg viewBox="0 0 24 24"><path d="M8 2h8v4l-2 3v12a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V9L8 6z M12 13v2"/></svg></span>
      <span><svg viewBox="0 0 24 24"><path d="M4 8.5A1.5 1.5 0 0 1 5.5 7H8l1.5-2h5L16 7h2.5A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.2"/></svg></span>
    </div>
    <div class="home-ind"></div>
  </div></div>
  ${otherDevices()}
  ${androidPhone()}`;
}

/* ───────── Android (Pixel, 360 × 800 dp) ─────────
   The four Green Card moments from the Figma "Green Card · AI actions" frame. The card stands on its own,
   straight on the system call screen (no notification around it), in the Android Green Card layout:
   caller row with the equal ai mark, one line of what matters, up to two action chips, "View in app".
   Each prototype only lends the card its own surface, type and colour. */
const anIc = {
  phone: (s = 14, c = '#fff') => `<svg viewBox="0 0 24 24" style="width:${s}px;height:${s}px;fill:${c}"><path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57a1 1 0 0 0-1.02.24l-2.2 2.2a15.07 15.07 0 0 1-6.59-6.59l2.2-2.21a.96.96 0 0 0 .25-1A11.36 11.36 0 0 1 8.5 4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3.5a1 1 0 0 0-1-1z"/></svg>`,
  end: (s = 24, c = '#fff') => `<svg viewBox="0 0 24 24" style="width:${s}px;height:${s}px;fill:${c}"><path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85a1 1 0 0 1-.7.28 1 1 0 0 1-.71-.29L.29 13.08A1 1 0 0 1 0 12.37c0-.28.11-.53.29-.71A16.92 16.92 0 0 1 12 7c4.57 0 8.72 1.8 11.71 4.67.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48a1 1 0 0 1-.71.29 1 1 0 0 1-.7-.28 11.3 11.3 0 0 0-2.67-1.85 1 1 0 0 1-.56-.9v-3.1A15.3 15.3 0 0 0 12 9z"/></svg>`,
  status: `<svg viewBox="0 0 14 14" style="width:13px"><path d="M13 1v12H1z" fill="#fff"/></svg>
    <svg viewBox="0 0 16 13" style="width:15px"><path d="M8 12.5 15.6 3.2A11.8 11.8 0 0 0 8 .5 11.8 11.8 0 0 0 .4 3.2z" fill="#fff"/></svg>
    <svg viewBox="0 0 9 15" style="width:8px"><rect x="2.5" y="0" width="4" height="2" rx=".5" fill="#fff"/><rect x="0" y="1.5" width="9" height="13.5" rx="1.6" fill="#fff"/></svg>`,
};
const AVATAR = {
  rahul: `<span class="gc-av"><span class="gc-face">R</span><i class="gc-badge"><img src="${GLYPH}" alt="" /></i></span>`,
  equal: `<span class="gc-av gc-eq"><img src="${GLYPH}" alt="" /></span>`,
};
/* by moment: Ringing · saved contact, Equal is connecting you (after Takeover), Outgoing · connecting you, On the call */
const MOMENTS = {
  'an-ring': { label: 'Ringing · saved contact', screen: 'ring', sub: 'Connecting you to Rahul', av: 'rahul', name: 'Rahul', msg: 'Rahul asked for you. Answer to join.' },
  'an-takeover': { label: 'Equal is connecting you', screen: 'ring', sub: 'Connecting you to +91 92182 98120', av: 'equal', name: '+91 92182 98120', msg: 'Answer to take over. Equal will step out.' },
  'an-out': { label: 'Outgoing · connecting you', screen: 'ring', sub: 'Connecting you to Dr. Mehta’s Clinic', av: 'equal', name: 'Dr. Mehta’s Clinic', msg: 'They need your OK. Answer to join.' },
  'an-call': { label: 'On the call', screen: 'call', av: 'rahul', name: 'Rahul', msg: 'Lunch tomorrow, 1 PM, at the café near your office.', chips: ['Add to calendar', 'Remind me 12:30'] },
};
let gcId = 0;
const GC_FX = {
  glow: () => `<i class="d-glow"></i>`,
  aura: () => {
    const id = `gcflow${++gcId}`;
    return `<div class="gc-aura">${flowSvg('base', id + 'a').replace('<path ', `<path d="${flowPath(1.2, 150)}" `)}${flowSvg('top', id + 'b').replace('<path ', `<path d="${flowPath(1.2, 150)}" `)}</div><div class="e-shade"></div>`;
  },
  pulse: () => `<canvas class="wv-glow gc-wv" width="344" height="${PULSE.H}" aria-hidden="true"></canvas><canvas class="wv gc-wv" data-wave="pulse" width="${344 * PULSE.res}" height="${PULSE.H * PULSE.res}" aria-hidden="true"></canvas>`,
  halftone: () => `<canvas class="wv-glow gc-wv" width="344" height="${HT.H}" aria-hidden="true"></canvas><canvas class="wv gc-wv" data-wave="dots" width="${344 * HT.res}" height="${HT.H * HT.res}" aria-hidden="true"></canvas>`,
};
function greenCard(skin, m) {
  return `
    <div class="gc" data-skin="${skin}"><div class="gc-in">
      <div class="gc-main">
        <div class="gc-fx" aria-hidden="true">${GC_FX[skin] ? GC_FX[skin]() : ''}</div>
        <div class="gc-panel">
          <div class="gc-head">
            <span class="gc-who">${AVATAR[m.av]}<span>${m.name}</span></span>
            <span class="gc-brand">${glyph(15, 11)}<span>equal ai</span></span>
          </div>
          <p class="gc-msg">${m.msg}</p>
        </div>
        ${m.chips ? `<div class="gc-chips">${m.chips.map((c, i) => `<span class="gc-chip${i ? '' : ' p'}">${c}</span>`).join('')}</div>` : ''}
      </div>
      <div class="gc-foot">View in app <svg viewBox="0 0 16 16"><path d="M6 3.5 10.5 8 6 12.5"/></svg></div>
    </div></div>`;
}
function androidPhone() {
  return `
  <div class="dev droid"><div class="droid-screen" data-screen="ring">
    <div class="an-wall"></div>
    <div class="an-status"><span class="an-clock">2:13</span><span class="an-icons">${anIc.status}</span></div>
    <i class="an-cam"></i>
    <div class="an-ring">
      <div class="an-k">Incoming call</div>
      <span class="an-big"><img src="${GLYPH}" alt="" /></span>
      <div class="an-title">Equal AI</div>
      <div class="an-sub" data-k="ansub"></div>
      <div class="an-answer">
        <span><i class="an-btn dec">${anIc.end(26, '#5c1a14')}</i>Decline</span>
        <span><i class="an-btn ans">${anIc.phone(26, '#0d3d1f')}</i>Answer</span>
      </div>
    </div>
    <div class="an-incall">
      <span class="an-face">R</span>
      <div class="an-title">Rahul</div>
      <div class="an-timer" data-live="ctimer"></div>
      <div class="an-pad">${['Keypad', 'Mute', 'Speaker', 'Add call', 'Hold', 'More'].map((l) => `<span><i></i>${l}</span>`).join('')}</div>
      <span class="an-end">${anIc.end(24, '#5c1a14')}</span>
    </div>
    <div class="gc-dock slot"></div>
    <i class="an-nav"></i>
  </div></div>`;
}

/* ───────── iPad, Apple Watch and CarPlay (placed far from the phone; the camera cuts between them) ───────── */
/* Watch and CarPlay share one custom layout, as Apple requires; CarPlay shows no controls. */
const smallLA = (where) => `
  <div class="sm sm-${where}">
    <div class="sm-fx" aria-hidden="true">${'<i></i>'.repeat(28)}</div>
    <div class="sm-top">
      <span class="sm-g slot" data-k="smg"></span>
      <span class="sm-label slot" data-k="sml"></span>
      <span class="sm-trail slot" data-k="smt"></span>
    </div>
    <p class="sm-text"></p>
  </div>`;
function otherDevices() {
  return `
  <div class="dev ipad"><img class="dev-img" src="assets/mock-ipad.webp" alt="" /><div class="ipad-screen">
    <div class="wall"></div>
    <div class="ipad-status"><span>9:41 Wed 9 Dec</span><span class="icons">${statusIcons}</span></div>
    <svg class="lock-icon" viewBox="0 0 14 18"><path d="M3 7V5a4 4 0 1 1 8 0v2h.5A1.5 1.5 0 0 1 13 8.5v7.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 1 16V8.5A1.5 1.5 0 0 1 2.5 7zm1.8 0h4.4V5a2.2 2.2 0 0 0-4.4 0z"/></svg>
    <div class="lock-time ipad-time"><div class="date">Wednesday 9 December</div><div class="time">9:41</div></div>
    <div class="ipad-dock"></div>
    <div class="home-ind"></div>
  </div></div>

  <div class="dev watch"><img class="dev-img" src="assets/mock-watch.webp" alt="" />
    <div class="watch-screen">
      <div class="watch-time">10:09</div>
      <div class="watch-la">${smallLA('watch')}</div>
      <div class="watch-card"><span class="wc-k">Weather</span><span class="wc-v">24°</span><span class="wc-s">Clear · H 29° L 18°</span></div>
      <div class="watch-card peek"></div>
    </div>
  </div>

  <div class="dev car"><div class="car-screen">
    <div class="car-side">
      <span class="car-clock">9:41</span>
      <span class="car-sig">5G</span>
      <span class="car-app" style="background:linear-gradient(160deg,#5fd36b,#2c9b3c)"></span>
      <span class="car-app" style="background:linear-gradient(160deg,#ff6a7a,#e0303f)"></span>
      <span class="car-app equal"><img src="${GLYPH}" alt="" /></span>
      <span class="car-dash"><i></i><i></i><i></i><i></i></span>
    </div>
    <div class="car-map"><i class="car-route"></i><i class="car-me"></i><span class="car-eta"><b>12 min</b> · 4.2 km</span></div>
    <div class="car-la">${smallLA('car')}</div>
    <div class="car-tile"><span class="ct-art"></span><span><b>Nights</b><br>Frank Ocean</span></div>
    <div class="car-tile tall"><span class="ct-k">Up next</span><b>Design review</b><span class="ct-s">11:30 · Studio</span></div>
  </div></div>`;
}

/* ───────── 01 · Ledge ───────── */
const ledge = {
  card: `
    <div class="la-a" data-state="handling">
      <div class="a-ledge"><span class="slot" data-k="ledge"></span></div>
      <div class="a-card">
        <div class="a-panel">
          <div class="row">
            <div class="who slot" data-k="who"></div>
            <span class="a-timer doto" data-live="timer"></span>
          </div>
          <p class="a-body slot" data-k="body"></p>
        </div>
        <div class="keys slot" data-k="keys"></div>
      </div>
    </div>`,
  states: [
    {
      key: 'handling', label: 'Equal handling', dur: 3600, g: 'dots',
      who: `<img src="${GLYPH}" alt="" style="width:12px;height:9px" />+91 75423 73432`,
      body: 'Courier has a parcel for you and wants to book a redelivery slot.',
      keys: `<span class="key lime">${ic.mic}Instruct</span><span class="key">${ic.phone}Take over</span>`,
      ledge: `${ic.bolt}Equal is handling it`,
      di: `<span class="doto" style="color:#c9f955" data-live="timer"></span>`,
      live: { timer: (t) => mmss(24 + t) },
    },
    {
      key: 'needs', label: 'Needs you', dur: 3800, g: 'needs',
      who: `<span class="mark">${glyph(12, 9)}</span>Blue Dart courier`,
      body: 'Today after 7 PM, or tomorrow morning? Equal is holding the line.',
      keys: `<span class="key">Today, 7 PM</span><span class="key">Tomorrow AM</span><span class="key lime sq">${ic.mic}</span>`,
      ledge: `Needs your answer · picks tomorrow in <span data-live="cd" style="font-variant-numeric:tabular-nums"></span>`,
      di: `<span class="doto" style="color:#c9f955" data-live="cd"></span>`,
      live: { timer: (t) => mmss(41 + t), cd: (t) => mss(20 - t) },
    },
    {
      key: 'rec', label: 'Recording', dur: 3800, g: 'rec',
      who: `<span class="mark">${glyph(12, 9)}</span>Blue Dart courier`,
      body: 'Today after 7 PM, or tomorrow morning? Equal is holding the line.',
      keys: `<span class="key sq">${ic.trash}</span><span class="key wave-key"><span class="doto" data-live="rec"></span>${wave(22)}</span><span class="key lime sq">${ic.arrow}</span>`,
      ledge: `Recording your instruction · caller on hold`,
      di: `<span class="reddot"></span><span class="doto" style="color:#ff7a6e" data-live="rec"></span>`,
      live: { timer: (t) => mmss(47 + t), rec: (t) => mss(2 + t) },
    },
    {
      key: 'relay', label: 'Passing it on', dur: 3600, g: 'send',
      who: `<span class="mark">${glyph(12, 9)}</span>You → Blue Dart courier`,
      body: '“Tomorrow morning, before 11 please.”',
      keys: `<div class="track"><span class="rest">Caller confirms</span><div class="fill">Relaying</div></div>`,
      ledge: `Equal is passing it on, in its own voice`,
      di: `<span style="color:#eceef2">Sending</span>`, diTxt: true,
      live: { timer: (t) => mmss(52 + t) },
      after(root) { const f = root.querySelector('.fill'); if (f) requestAnimationFrame(() => (f.style.width = '74%')); },
    },
    {
      key: 'done', label: 'Done', dur: 3800, g: 'done',
      who: `<span class="mark">${glyph(12, 9)}</span>Blue Dart courier`,
      body: 'Redelivery booked for tomorrow, 9–11 AM. Courier confirmed.',
      keys: `<span class="key">See summary</span><span class="key sq">${ic.mic}</span>`,
      ledge: `${ic.check}Done as you asked · “Tomorrow, before 11”`,
      di: `<span style="color:#c9f955">Done ✓</span>`, diTxt: true,
      live: { timer: () => '01:05' },
    },
  ],
  apply(root, s) {
    root.querySelector('.la-a').dataset.state = s.key;
    swap(root.querySelector('[data-k=who]'), s.who);
    swap(root.querySelector('[data-k=body]'), s.body);
    swap(root.querySelector('[data-k=keys]'), s.keys, () => s.after && s.after(root));
    swap(root.querySelector('[data-k=ledge]'), s.ledge);
  },
};

/* ───────── 02 · Live caption ───────── */
const caption = {
  card: `
    <div class="la-b" data-state="handling"><div class="b-surface">
      <div class="b-content">
        <div class="row" style="height:20px">
          <div class="b-name slot" data-k="name"></div>
          <span class="pill slot" data-k="pill"></span>
        </div>
        <p class="b-faded slot" data-k="faded"></p>
        <p class="b-main slot" data-k="main"></p>
      </div>
      <div class="b-actions"><div class="slot" data-k="act"></div></div>
    </div></div>`,
  states: [
    {
      key: 'handling', label: 'Handling', dur: 3600, g: 'dots',
      name: `${glyph()}Blue Dart courier`,
      pill: `Handling · <span data-live="t"></span>`,
      faded: 'Equal asked if anyone’s home to receive it.',
      main: words('Courier has your parcel and wants to book a redelivery slot.'),
      act: `<span class="ghost">${ic.phone}Take over</span><span class="orb">${ic.mic}</span>`,
      di: `<span class="di-num" style="color:#c9f955" data-live="t"></span>`,
      live: { t: (t) => mmss(24 + t) },
    },
    {
      key: 'needs', label: 'Needs you', dur: 3800, g: 'needs',
      name: `${glyph()}Blue Dart courier`,
      pill: `Needs you · <span data-live="cd"></span>`,
      faded: '“Today after 7, or tomorrow morning.”',
      main: words('Which works for you? Equal picks tomorrow if you don’t reply.'),
      act: `<span class="b-left"><span class="chip">Today 7 PM</span><span class="chip">Tomorrow AM</span></span><span class="orb hot">${ic.mic}</span>`,
      di: `<span style="color:#ffb547">Needs you</span>`, diTxt: true,
      live: { cd: (t) => mss(20 - t) },
    },
    {
      key: 'listen', label: 'Listening', dur: 4000, g: 'rec',
      name: `${glyph()}Caller on hold`,
      pill: `<span class="dot"></span>Listening · <span data-live="r"></span>`,
      faded: 'Equal is holding the line…',
      main: `<span data-live="typed"></span><span class="caret"></span>`,
      act: `<span class="ghost">Discard</span><span class="b-left"><span class="chip solid">Send to Equal</span><span class="orb hot">${ic.stop}</span></span>`,
      di: `<span class="reddot"></span><span class="di-num" style="color:#ff7a6e" data-live="r"></span>`,
      live: {
        r: (t) => mss(1 + t),
        typed: (t) => {
          const w = 'Tomorrow morning, before 11 please'.split(' ');
          return w.slice(0, Math.min(w.length, Math.floor(t * 2.4))).join(' ');
        },
      },
    },
    {
      key: 'pass', label: 'Passing it on', dur: 3800, g: 'send',
      name: `${glyph()}Blue Dart courier`,
      pill: `Passing it on`,
      faded: 'You: “Tomorrow morning, before 11 please.”',
      main: `<span class="w accent" style="animation-delay:0ms">Equal: </span>` + words('“Could you come tomorrow, any time before 11?”', 70, 80),
      act: `<span class="ghost">Your words, in Equal’s voice</span><span class="ghost" style="color:#eceef2">${ic.phone}Take over</span>`,
      di: `<span style="color:#eceef2">Sending</span>`, diTxt: true,
      live: {},
    },
    {
      key: 'done', label: 'Done', dur: 3800, g: 'done',
      name: `${glyph()}Blue Dart courier`,
      pill: `${ic.check.replace('class="ic s"', 'class="ic s" style="width:11px;height:11px"')}Done as you asked`,
      faded: '“Tomorrow, 9 to 11. That’s booked.”',
      main: words('Redelivery booked for tomorrow, 9–11 AM, just as you asked.'),
      act: `<span class="ghost">Instruct again</span><span class="chip solid">See summary</span>`,
      di: `<span style="color:#c9f955">Done ✓</span>`, diTxt: true,
      live: {},
    },
  ],
  apply(root, s) {
    root.querySelector('.la-b').dataset.state = s.key;
    swap(root.querySelector('[data-k=name]'), s.name);
    swap(root.querySelector('[data-k=pill]'), s.pill);
    swap(root.querySelector('[data-k=faded]'), s.faded);
    const main = root.querySelector('[data-k=main]');
    main._html = null; // always replay the caption
    swap(main, s.main);
    swap(root.querySelector('[data-k=act]'), s.act);
  },
};

/* ───────── 03 · Lime base ───────── */
const base = {
  card: `
    <div class="la-c" data-state="ident">
      <div class="c-top">
        <div class="c-head">
          <div class="c-who slot" data-k="who"></div>
          <div class="c-meta slot" data-k="meta"></div>
        </div>
        <p class="c-body slot" data-k="body"></p>
      </div>
      <div class="c-base"><div class="slot" data-k="base"></div></div>
    </div>`,
  expanded: `
    <div style="display:flex;justify-content:space-between;align-items:center;height:24px">
      <span style="display:flex;align-items:center;gap:8px">
        <span class="c-avatar" style="width:24px;height:24px;font-size:10px">R</span>
        <span style="font-size:13px;font-weight:600;color:#fff">Rahul</span>
        <span style="display:flex;align-items:center;gap:5px;font-size:12px;color:rgba(255,255,255,.6);font-variant-numeric:tabular-nums"><span class="reddot" style="background:#baff29"></span><span data-live="t"></span></span>
      </span>
      <span style="display:flex;align-items:center;gap:5px;font-size:13px;font-weight:600;color:#baff29">${glyph(13, 9)}equal</span>
    </div>
    <p style="margin:12px 0 0;font-size:15px;line-height:20px;font-weight:600;color:#f4f6fa">Rahul is asking about a ₹300 rescheduling fee. Open to decide.</p>
    <div style="position:absolute;left:16px;right:16px;bottom:14px;display:flex;gap:8px">
      <span style="display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 14px;border-radius:15px;background:#baff29;color:#000;font-size:12.5px;font-weight:600">${ic.phone}Take over</span>
      <span style="display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 14px;border-radius:15px;background:#1d1f23;color:#eceef2;font-size:12.5px;font-weight:600">${ic.mic}Instruct</span>
    </div>`,
  states: [
    {
      key: 'ident', label: 'Identifying', dur: 3400, g: 'dots',
      who: `<span class="c-logo"><img src="${LOGO_DARK}" alt="" /></span>+91 98765 43210`,
      meta: `<span class="sig"><i></i><i style="animation-delay:-.3s"></i><i style="animation-delay:-.6s"></i></span><span data-live="t"></span>`,
      body: 'Equal is identifying who the caller is…', shimmer: true,
      base: `<span class="c-act">${ic.phone}Take over</span><span class="c-act">${ic.mic}Send audio instruction</span>`,
      di: `<span class="di-num" style="color:#c9f955" data-live="t"></span>`,
      live: { t: (t) => mmss(1 + t) },
    },
    {
      key: 'reason', label: 'Needs you · alert', dur: 4400, expand: true, g: 'needs',
      who: `<span class="c-avatar">R</span>Rahul <span class="c-tag">Saved contact</span>`,
      meta: `<span class="sig"><i></i><i style="animation-delay:-.3s"></i><i style="animation-delay:-.6s"></i></span><span data-live="t"></span>`,
      body: 'Rahul is asking about a ₹300 rescheduling fee. Open to decide.',
      base: `<span class="c-act">${ic.phone}Take over</span><span class="c-act">${ic.mic}Send audio instruction</span>`,
      di: `<span class="di-num" style="color:#c9f955" data-live="t"></span>`,
      live: { t: (t) => mmss(6 + t) },
    },
    {
      key: 'rec', label: 'Recording', dur: 3800, g: 'rec',
      who: `<span class="c-avatar">R</span>Rahul <span class="c-tag">On hold</span>`,
      meta: `<span data-live="t"></span>`,
      body: 'Rahul is asking about a ₹300 rescheduling fee. Open to decide.',
      base: `<span class="c-rec"><span class="dot"></span><span data-live="r" style="font-variant-numeric:tabular-nums"></span>${wave(26)}</span><span class="c-act">${ic.trash}</span><span class="c-send">Send to Equal ${ic.send}</span>`,
      di: `<span class="reddot"></span><span class="di-num" style="color:#ff7a6e" data-live="r"></span>`,
      live: { t: (t) => mmss(11 + t), r: (t) => mmss(2 + t) },
    },
    {
      key: 'sent', label: 'Instruction sent', dur: 3600, g: 'send',
      who: `<span class="c-avatar">R</span>Rahul`,
      meta: `<span class="sig"><i></i><i style="animation-delay:-.3s"></i><i style="animation-delay:-.6s"></i></span><span data-live="t"></span>`,
      body: 'Equal is telling Rahul: “Please waive it, I’ll reschedule.”',
      base: `<span class="c-act">${ic.check}Instruction sent</span><span class="c-act">${ic.phone}Take over</span>`,
      di: `<span style="color:#eceef2">Sending</span>`, diTxt: true,
      live: { t: (t) => mmss(16 + t) },
    },
    {
      key: 'done', label: 'Done', dur: 3800, g: 'done',
      who: `<span class="c-avatar">R</span>Rahul`,
      meta: `Ended · 01:12`,
      body: 'Fee waived. Rahul moved you to Friday,&nbsp;4&nbsp;PM.',
      base: `<span class="c-act" style="opacity:.6;font-weight:500">Equal handled this call</span><span class="c-send">See summary</span>`,
      di: `<span style="color:#c9f955">Done ✓</span>`, diTxt: true,
      live: {},
    },
  ],
  apply(root, s) {
    root.querySelector('.la-c').dataset.state = s.key;
    swap(root.querySelector('[data-k=who]'), s.who);
    swap(root.querySelector('[data-k=meta]'), s.meta);
    const body = root.querySelector('[data-k=body]');
    swap(body, s.body, () => body.classList.toggle('shimmer', !!s.shimmer));
    swap(root.querySelector('[data-k=base]'), s.base);
  },
};

/* ───────── 04 · Glow ───────── */
const glow = {
  card: `
    <div class="la-d" data-state="handling">
      <i class="d-glow"></i>
      <div class="d-panel">
        <div class="row">
          <div class="who slot" data-k="who" style="font-weight:400"></div>
          <span class="d-timer doto" data-live="timer"></span>
        </div>
        <p class="d-body slot" data-k="body"></p>
      </div>
      <div class="keys slot" data-k="keys"></div>
    </div>`,
  states: [
    {
      key: 'handling', label: 'Equal handling', dur: 3600, g: 'dots',
      who: `<img src="${GLYPH}" alt="" style="width:12px;height:9px" />+91 75423 73432`,
      body: 'Courier has a parcel for you and wants to book a redelivery slot.',
      keys: `<span class="key sq">${ic.phone}</span><span class="key lime">${ic.mic}Instruct via voice</span>`,
      di: `<span class="doto" style="color:#c9f955" data-live="timer"></span>`,
      live: { timer: (t) => mmss(24 + t) },
    },
    {
      key: 'needs', label: 'Needs you', dur: 3800, g: 'needs',
      who: `<img src="${GLYPH}" alt="" style="width:12px;height:9px" />Blue Dart courier`,
      body: 'Today 7 PM or tomorrow 7 AM? Equal picks tomorrow in <span data-live="cd" style="color:#ffc97a;font-variant-numeric:tabular-nums"></span>',
      keys: `<span class="key">Today, 7 PM</span><span class="key">Tomorrow, 7 AM</span><span class="key lime sq">${ic.mic}</span>`,
      di: `<span class="doto" style="color:#ffb547" data-live="cd"></span>`,
      live: { timer: (t) => mmss(41 + t), cd: (t) => mss(20 - t) },
    },
    {
      key: 'rec', label: 'Recording', dur: 3800, g: 'rec',
      who: `<img src="${GLYPH}" alt="" style="width:12px;height:9px" />Recording · caller on hold`,
      body: 'Speak your answer. Equal will say it for you, in its own voice.',
      keys: `<span class="key sq">${ic.trash}</span><span class="key wave-key"><span class="doto" data-live="rec"></span>${wave(22)}</span><span class="key lime sq">${ic.arrow}</span>`,
      di: `<span class="reddot"></span><span class="doto" style="color:#ff7a6e" data-live="rec"></span>`,
      live: { timer: (t) => mmss(47 + t), rec: (t) => mss(2 + t) },
    },
    {
      key: 'relay', label: 'Passing it on', dur: 3600, g: 'send',
      who: `<img src="${GLYPH}" alt="" style="width:12px;height:9px" />You → Blue Dart courier`,
      body: '“Tomorrow at 7 AM works.” Equal is passing it on.',
      keys: `<div class="track"><span class="rest">Caller confirms</span><div class="fill">Relaying</div></div>`,
      di: `<span style="color:#eceef2">Sending</span>`, diTxt: true,
      live: { timer: (t) => mmss(52 + t) },
      after(root) { const f = root.querySelector('.fill'); if (f) requestAnimationFrame(() => (f.style.width = '74%')); },
    },
    {
      key: 'done', label: 'Done', dur: 3800, g: 'done',
      who: `<img src="${GLYPH}" alt="" style="width:12px;height:9px" />Blue Dart courier · done`,
      body: 'Redelivery booked for tomorrow, 7–9 AM, just as you asked.',
      keys: `<span class="key">See summary</span><span class="key sq">${ic.mic}</span>`,
      di: `<span style="color:#c9f955">Done ✓</span>`, diTxt: true,
      live: { timer: () => '01:05' },
    },
  ],
  apply(root, s) {
    root.querySelector('.la-d').dataset.state = s.key;
    swap(root.querySelector('[data-k=who]'), s.who);
    swap(root.querySelector('[data-k=body]'), s.body);
    swap(root.querySelector('[data-k=keys]'), s.keys, () => s.after && s.after(root));
  },
};

/* ───────── 05 · Aura ───────── */
/* The transcript types word by word; every new word kicks the aura's energy,
   and the aura leans toward where the sentence is being written. */
const typer = (text, wps, delay = 0.25) => {
  const w = text.split(' ');
  return {
    total: w.length,
    count: (t) => Math.max(0, Math.min(w.length, Math.floor((t - delay) * wps) + 1)),
    text(t) { return w.slice(0, this.count(t)).join(' '); },
  };
};
/* One flowing shape: a long ribbon whose top edge is a slow wave, filled with a
   repeating gradient. It slides left to right and loops on a 371 pt period, so the seam never shows.
   A second copy with less blur sits on top in plus-lighter to brighten it. */
const FLOW_W = 371;
function flowPath(now, base) {
  const pts = [];
  for (let x = 0; x <= FLOW_W * 3; x += 12) {
    const k = (x / FLOW_W) * Math.PI * 2;
    const y = base - 13 * Math.sin(k + now * 0.7) - 7 * Math.sin(2 * k - now * 1.1 + 1.3) - 4 * Math.sin(3 * k + now * 1.6 + 2.1);
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return `M0,220 L${pts.join(' L')} L${FLOW_W * 3},220 Z`;
}
const flowSvg = (cls, id) => `
  <svg class="e-flow ${cls}" width="${FLOW_W * 3}" height="220" viewBox="0 0 ${FLOW_W * 3} 220" aria-hidden="true">
    <defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${FLOW_W}" y2="0" spreadMethod="repeat">
      <stop offset="0" style="stop-color:var(--a3)"/><stop offset=".33" style="stop-color:var(--a1)"/>
      <stop offset=".66" style="stop-color:var(--a2)"/><stop offset="1" style="stop-color:var(--a3)"/>
    </linearGradient></defs>
    <path fill="url(#${id})"/>
  </svg>`;
const aura = {
  card: `
    <div class="la-e" data-state="ident">
      <div class="e-aura">${flowSvg('base', 'eflowA')}${flowSvg('top', 'eflowB')}</div>
      <div class="e-shade"></div>
      <div class="e-head">
        <div class="e-who slot" data-k="who"></div>
        <div class="e-meta"><span class="sig"><i></i><i style="animation-delay:-.3s"></i><i style="animation-delay:-.6s"></i></span><span data-live="timer"></span></div>
      </div>
      <p class="e-body"><span data-live="typed"></span><span class="e-caret"></span></p>
      <div class="e-pills slot" data-k="pills"></div>
    </div>`,
  states: [
    {
      key: 'ident', label: 'Identifying', dur: 3600, g: 'dots',
      who: `<span class="e-logo">${glyph(12, 9)}</span>+91 98765 43210`,
      say: typer('Equal is identifying who the caller is...', 3.2),
      pills: `<span class="e-pill">${ic.phone}Takeover</span><span class="e-pill">${ic.mic}Send audio instruction</span>`,
      di: `<span class="di-num" style="color:#c9f955" data-live="timer"></span>`,
      live: { timer: (t) => mmss(1 + t) },
    },
    {
      key: 'caller', label: 'Caller speaking', dur: 4600, g: 'dots',
      who: `<span class="e-logo">${glyph(12, 9)}</span>Blue Dart courier`,
      say: typer('“Hi, I have a parcel for you. Can I come by after 7 PM today?”', 3.4),
      pills: `<span class="e-pill">${ic.phone}Takeover</span><span class="e-pill">${ic.mic}Send audio instruction</span>`,
      di: `<span class="di-num" style="color:#c9f955" data-live="timer"></span>`,
      live: { timer: (t) => mmss(6 + t) },
    },
    {
      key: 'needs', label: 'Needs you', dur: 4200, g: 'needs',
      who: `<span class="e-logo">${glyph(12, 9)}</span>Blue Dart courier`,
      say: typer('Today after 7 PM, or tomorrow morning? Equal picks tomorrow if you’re busy.', 4),
      pills: `<span class="e-pill">Today, 7 PM</span><span class="e-pill">Tomorrow AM</span><span class="e-pill e-mic">${ic.mic}</span>`,
      di: `<span class="di-num" style="color:#ffb547" data-live="cd"></span>`,
      live: { timer: (t) => mmss(11 + t), cd: (t) => mss(20 - t) },
    },
    {
      key: 'you', label: 'You speaking', dur: 4200, g: 'rec',
      who: `<span class="e-logo">${glyph(12, 9)}</span>You · caller on hold`,
      say: typer('“Tomorrow morning please, any time before 11.”', 2.8, 0.4),
      pills: `<span class="e-pill">${ic.trash}Discard</span><span class="e-pill e-solid">Send to Equal ${ic.send}</span>`,
      di: `<span class="reddot"></span><span class="di-num" style="color:#ff7a6e" data-live="rec"></span>`,
      live: { timer: (t) => mmss(16 + t), rec: (t) => mss(1 + t) },
    },
    {
      key: 'done', label: 'Done', dur: 4000, g: 'done',
      who: `<span class="e-logo">${glyph(12, 9)}</span>Blue Dart courier`,
      say: typer('Redelivery booked for tomorrow, 9–11 AM. Courier confirmed.', 4),
      pills: `<span class="e-pill">${ic.mic}Instruct again</span><span class="e-pill e-solid">See summary</span>`,
      di: `<span style="color:#c9f955">Done ✓</span>`, diTxt: true,
      live: { timer: () => '01:05' },
    },
  ],
  apply(root, s, player) {
    root.querySelector('.la-e').dataset.state = s.key;
    swap(root.querySelector('[data-k=who]'), s.who);
    swap(root.querySelector('[data-k=pills]'), s.pills);
    s.live.typed = (t) => s.say.text(t);
  },
  frame(root, s, t, player) {
    const card = root.querySelector('.la-e');
    if (!card._flow) card._flow = [...card.querySelectorAll('.e-flow')].map((svg) => ({ svg, path: svg.querySelector('path') }));
    // One shape glides left to right. Typing eases the current a little faster; nothing jumps.
    const now = performance.now() / 1000;
    const dt = Math.min(0.05, now - (player.auraT || now));
    player.auraT = now;
    const typing = s.say.count(t) < s.say.total;
    const target = s.key === 'done' ? 0.035 : typing ? 0.11 : 0.07;
    player.auraV = (player.auraV ?? target) + (target - (player.auraV ?? target)) * Math.min(1, dt * 1.5);
    player.auraP = (player.auraP || 0) + player.auraV * dt;
    const calmT = s.key === 'done' ? 1 : 0;
    player.auraC = (player.auraC ?? calmT) + (calmT - (player.auraC ?? calmT)) * Math.min(1, dt * 1.2);
    const d = flowPath(now, 140 + player.auraC * 10);           // settles lower when the call is done
    const tx = ((player.auraP * FLOW_W) % FLOW_W) - FLOW_W;       // -371 → 0, then loops
    card._flow.forEach(({ svg, path }) => {
      path.setAttribute('d', d);
      svg.style.transform = `translateX(${tx.toFixed(1)}px)`;
    });
  },

};

/* ───────── 06 · Pulse ───────── */
/* Same call as Aura, but the card ends in a halftone audio waveform in brand lime.
   It loops on its own clock and never reacts to the words. */
const PULSE = { W: 371, H: 96, gap: 4.4, r: 1.45, res: 3 };
function pulseAmp(x, T, W = PULSE.W) {
  const u = x / W;
  const env = Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, u))), 0.7); // fades at both ends
  const swell = 0.7 + 0.3 * Math.sin(T * 0.9 - u * 5.2);                  // slow travelling crest
  const v = 0.5 * Math.sin(x * 0.085 - T * 2.4)
          + 0.32 * Math.sin(x * 0.19 + T * 3.7)
          + 0.18 * Math.sin(x * 0.41 - T * 5.3);
  return Math.min(1, env * swell * (0.12 + 1.15 * Math.abs(v)));
}
function drawPulse(cv, T) {
  const { H, gap, r, res } = PULSE;
  const W = cv.width / res;
  const ctx = cv._ctx || (cv._ctx = cv.getContext('2d'));
  ctx.setTransform(res, 0, 0, res, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const mid = H / 2, half = mid - 1;
  for (let x = gap; x < W - gap / 2; x += gap) {
    const a = pulseAmp(x, T, W) * half;
    for (let d = 0; d <= half; d += gap) {
      const k = 1 - d / (a + 0.001);             // 1 at the centre line, 0 at the wave's edge
      if (k <= -0.25) break;
      const size = r * Math.max(0.35, Math.min(1, 0.45 + k));
      const alpha = Math.max(0.12, Math.min(1, 0.25 + k * 0.85));
      ctx.fillStyle = `rgba(201,249,85,${alpha})`;
      ctx.beginPath(); ctx.arc(x, mid - d, size, 0, 6.283); ctx.fill();
      if (d) { ctx.beginPath(); ctx.arc(x, mid + d, size, 0, 6.283); ctx.fill(); }
    }
  }
}
const pulse = {
  card: `
    <div class="la-e la-f" data-state="ident">
      <div class="e-head">
        <div class="e-who slot" data-k="who"></div>
        <div class="e-meta"><span class="sig"><i></i><i style="animation-delay:-.3s"></i><i style="animation-delay:-.6s"></i></span><span data-live="timer"></span></div>
      </div>
      <p class="e-body"><span data-live="typed"></span><span class="e-caret"></span></p>
      <canvas class="f-glow" width="${PULSE.W}" height="${PULSE.H}" aria-hidden="true"></canvas>
      <canvas class="f-wave" width="${PULSE.W * PULSE.res}" height="${PULSE.H * PULSE.res}" aria-hidden="true"></canvas>
      <div class="e-pills slot" data-k="pills"></div>
    </div>`,
  states: aura.states.map((s) => ({ ...s, live: { ...s.live } })),
  apply(root, s) {
    root.querySelector('.la-f').dataset.state = s.key;
    swap(root.querySelector('[data-k=who]'), s.who);
    swap(root.querySelector('[data-k=pills]'), s.pills);
    s.live.typed = (t) => s.say.text(t);
  },
  frame(root) {
    const cv = root.querySelector('.f-wave');
    const w = cv.parentElement.offsetWidth || PULSE.W;
    if (cv.width !== w * PULSE.res) {
      cv.width = w * PULSE.res; cv._still = false;
      root.querySelector('.f-glow').width = w;
    }
    if (cv._still) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    drawPulse(cv, still ? 1.2 : performance.now() / 1000);
    const glow = root.querySelector('.f-glow');
    const g = glow._ctx || (glow._ctx = glow.getContext('2d'));
    g.clearRect(0, 0, glow.width, glow.height);
    g.drawImage(cv, 0, 0, glow.width, glow.height); // blurred copy in CSS = a glow that follows the wave
    cv._still = still;
  },
};

/* ───────── 07 · Halftone ───────── */
/* A black card whose top half ends in a dotted equaliser that stands on a lit baseline,
   tall at both ends and quiet under the words. Lime while Equal works, blue while you speak.
   The footer is a separate dark strip: Takeover on the left, the main action on the right. */
const HT = { H: 50, gap: 4.6, r: 1.35, res: 3 };
function htAmp(x, T, W, calm) {
  const u = Math.min(1, Math.max(0, x / W));
  const edge = Math.pow(Math.abs(2 * u - 1), 1.3);                      // tall at both ends, low in the middle
  const env = (0.1 + 0.9 * edge) * Math.pow(Math.sin(Math.PI * u), 0.22); // and a soft fade at the very edges
  const v = 0.5 * Math.sin(x * 0.11 - T * 2.6) + 0.3 * Math.sin(x * 0.27 + T * 3.9) + 0.2 * Math.sin(x * 0.53 - T * 5.7);
  return Math.min(1, env * (0.25 + 1.45 * Math.abs(v)) * (calm ? 0.4 : 1));
}
function drawHalftone(cv, T, rgb, calm) {
  const { H, gap, r, res } = HT;
  const W = cv.width / res;
  const ctx = cv._ctx || (cv._ctx = cv.getContext('2d'));
  ctx.setTransform(res, 0, 0, res, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const base = H - 2.5;
  for (let x = gap / 2; x < W; x += gap) {
    const h = htAmp(x, T, W, calm) * (H - 6);
    for (let d = 0; d <= h + 0.01; d += gap) {
      const k = 1 - d / (h + 0.001);                                      // 1 on the baseline, 0 at the top of the bar
      ctx.fillStyle = `rgba(${rgb},${d === 0 ? 0.95 : Math.max(0.12, 0.12 + 0.7 * k)})`;
      ctx.beginPath(); ctx.arc(x, base - d, r * (0.7 + 0.3 * Math.max(0, k)), 0, 6.283); ctx.fill();
    }
  }
}
/* Draws every dotted wave inside `wrap` (a card), with its blurred copy as the glow. */
function paintWaves(wrap, T) {
  if (!wrap) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still) T = 1.2;
  wrap.querySelectorAll('canvas.wv').forEach((cv) => {
    const kind = cv.dataset.wave;
    const P = kind === 'pulse' ? PULSE : HT;
    const w = cv.parentElement.offsetWidth || 344;
    const glow = cv.previousElementSibling;
    if (cv.width !== Math.round(w * P.res)) { cv.width = Math.round(w * P.res); cv._still = false; if (glow) glow.width = w; }
    if (cv._still) return;
    const rgb = getComputedStyle(cv).getPropertyValue('--wv').trim() || '201,249,85';
    if (kind === 'pulse') drawPulse(cv, T); else drawHalftone(cv, T, rgb, cv.dataset.calm === '1');
    if (glow && glow.classList.contains('wv-glow')) {
      const g = glow._ctx || (glow._ctx = glow.getContext('2d'));
      g.clearRect(0, 0, glow.width, glow.height);
      g.drawImage(cv, 0, 0, glow.width, glow.height);
    }
    cv._still = still;
  });
}
const htIc = {
  bars: `<svg class="h-bars" viewBox="0 0 12 14"><path d="M2 4v6M6 1v12M10 4v6"/></svg>`,
  audio: `<svg class="h-audio" viewBox="0 0 24 20"><path d="M1.5 7v6M4.5 4v12M7.5 1.5v17M10.5 5v10"/><rect x="15" y="2" width="5" height="9.5" rx="2.5"/><path d="M13 9.5a4.5 4.5 0 0 0 9 0M17.5 14v4"/></svg>`,
  phone: `<svg class="h-phone" viewBox="0 0 24 24"><path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57a1 1 0 0 0-1.02.24l-2.2 2.2a15.07 15.07 0 0 1-6.59-6.59l2.2-2.21a.96.96 0 0 0 .25-1A11.36 11.36 0 0 1 8.5 4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3.5a1 1 0 0 0-1-1z"/></svg>`,
};
/* the newest words of a transcript stay in the accent colour until more arrive */
const htTyper = (text, wps, delay = 0.2, tail = 3) => {
  const w = text.split(' ');
  const n = (t) => Math.max(0, Math.min(w.length, Math.floor((t - delay) * wps) + 1));
  return {
    head: (t) => { const k = n(t); return w.slice(0, Math.max(0, k - tail)).join(' ') + (k > tail ? ' ' : ''); },
    tail: (t) => { const k = n(t); return w.slice(Math.max(0, k - tail), k).join(' '); },
  };
};
const htTakeover = `<span class="h-act">${htIc.phone}Takeover</span>`;
const halftone = {
  card: `
    <div class="la-h" data-state="ident">
      <div class="h-top">
        <canvas class="wv-glow h-wv" width="371" height="${HT.H}" aria-hidden="true"></canvas>
        <canvas class="wv h-wv" data-wave="dots" width="${371 * HT.res}" height="${HT.H * HT.res}" aria-hidden="true"></canvas>
        <div class="h-head">
          <div class="h-who slot" data-k="who"></div>
          <div class="h-meta slot" data-k="meta"></div>
        </div>
        <p class="h-body"><span data-live="hA"></span><span class="h-new" data-live="hB"></span></p>
      </div>
      <div class="h-foot"><div class="slot" data-k="foot"></div></div>
    </div>`,
  states: [
    {
      key: 'ident', label: 'Identifying', dur: 3600, g: 'dots',
      who: `<span class="h-ic"></span><span class="h-title">Promotional call</span>`,
      meta: `${htIc.bars}<span data-live="timer"></span>`,
      say: htTyper('Equal is identifying who the caller is...', 3.2, 0.2, 0),
      foot: `${htTakeover}<span class="h-btn">${htIc.audio}Send audio instruction</span>`,
      di: `<span class="di-num" style="color:#c9f955" data-live="timer"></span>`,
      live: { timer: (t) => mmss(1 + t) },
    },
    {
      key: 'quiet', label: 'Identifying · text actions', dur: 3600, g: 'dots',
      who: `<span class="h-ic"></span><span class="h-title">Promotional call</span>`,
      meta: `${htIc.bars}<span data-live="timer"></span>`,
      say: htTyper('Equal is identifying who the caller is...', 3.2, 0.2, 0),
      foot: `${htTakeover}<span class="h-btn">${htIc.audio}Send audio instruction</span>`,
      di: `<span class="di-num" style="color:#c9f955" data-live="timer"></span>`,
      live: { timer: (t) => mmss(1 + t) },
    },
    {
      key: 'listen', label: 'Listening', dur: 4200, g: 'rec',
      who: `<span class="h-ic"></span><span class="h-title"><b>Caller on hold.</b> Equal is holding the line…</span>`,
      meta: `<span class="h-dot"></span>Listening · <span data-live="r"></span>`,
      say: htTyper('Tomorrow morning, before 11 please', 2.6, 0.3, 3),
      foot: `<span class="h-act">Discard</span><span class="h-right"><span class="h-btn">Send to Equal</span><span class="h-stop"><i></i></span></span>`,
      di: `<span class="reddot"></span><span class="di-num" style="color:#ff7a6e" data-live="r"></span>`,
      live: { r: (t) => mss(6 + t) },
    },
    {
      key: 'pass', label: 'Passing it on', dur: 3800, g: 'send',
      who: `<span class="h-ic"></span><span class="h-title">Blue Dart courier</span>`,
      meta: `${htIc.bars}<span data-live="timer"></span>`,
      say: htTyper('Equal: “Could you come tomorrow, any time before 11?”', 3.4, 0.2, 0),
      foot: `<span class="h-act h-dim">Your words, in Equal’s voice</span>${htTakeover}`,
      di: `<span style="color:#eceef2">Sending</span>`, diTxt: true,
      live: { timer: (t) => mmss(18 + t) },
    },
    {
      key: 'done', label: 'Done', dur: 3800, g: 'done',
      who: `<span class="h-ic"></span><span class="h-title">Blue Dart courier</span>`,
      meta: `Done · 01:05`,
      say: htTyper('Redelivery booked for tomorrow, 9–11 AM, as you asked.', 4, 0.2, 0),
      foot: `<span class="h-act">${htIc.audio}Instruct again</span><span class="h-btn">See summary</span>`,
      di: `<span style="color:#c9f955">Done ✓</span>`, diTxt: true,
      live: {},
    },
  ],
  apply(root, s) {
    const card = root.querySelector('.la-h');
    card.dataset.state = s.key;
    card.querySelector('.wv').dataset.calm = s.key === 'done' ? '1' : '0';
    swap(root.querySelector('[data-k=who]'), s.who);
    swap(root.querySelector('[data-k=meta]'), s.meta);
    swap(root.querySelector('[data-k=foot]'), s.foot);
    s.live.hA = (t) => s.say.head(t);
    s.live.hB = (t) => s.say.tail(t);
  },
  frame(root) { paintWaves(root.querySelector('.la-h'), performance.now() / 1000); },
};

/* ───────── views (camera framing in phone coordinates; phone is 417 × 876 incl. 12 pt bezel) ───────── */
const VIEWS = [
  { key: 'compact', label: 'Compact' },
  { key: 'minimal', label: 'Minimal & limited width' },
  { key: 'lock', label: 'Lock Screen' },
  { key: 'context', label: 'In context' },
  { key: 'ipad', label: 'iPad' },
  { key: 'watch', label: 'Apple Watch' },
  { key: 'car', label: 'CarPlay' },
];
const VIEWS_ANDROID = Object.entries(MOMENTS).map(([key, m]) => ({ key, label: m.label }));
const DEVICE = { ipad: { x: 3000, y: 0 }, watch: { x: 5000, y: 0 }, car: { x: 7000, y: 0 } };
const DROID = { x: 9000, y: 0 }; // 384 × 824 incl. 12 dp bezel; screen at +12
const isAndroid = (v) => v.startsWith('an-');
const groupOf = (v) => (isAndroid(v) ? 'android' : DEVICE[v] ? v : 'phone');
/* matching view when switching platform */
const AN_DEFAULT = 'an-ring';
const TO_ANDROID = (v) => (isAndroid(v) ? v : AN_DEFAULT);
const TO_IOS = (v) => (isAndroid(v) ? 'lock' : v);
let platform = localStorage.getItem('diverse-platform') === 'android' ? 'android' : 'ios';
const viewOptions = () => {
  const opt = (v) => `<option value="${v.key}">${v.label}</option>`;
  if (platform === 'android') return `<optgroup label="Android · Green Card">${VIEWS_ANDROID.map(opt).join('')}</optgroup>`;
  return `<optgroup label="iPhone">${VIEWS.filter((v) => !DEVICE[v.key]).map(opt).join('')}</optgroup>
    <optgroup label="Other devices">${VIEWS.filter((v) => DEVICE[v.key]).map(opt).join('')}</optgroup>`;
};
function frame(view, W, H, expanded) {
  switch (view) {
    case 'compact':
      return expanded
        ? { cx: 208.5, cy: 103, ay: 0.44, s: Math.min(W * 0.86 / 371, H * 0.7 / 160) }
        : { cx: 208.5, cy: 41, ay: 0.36, s: Math.min(W * 0.64 / 230, 4) };
    case 'minimal':
      return { cx: 208.5, cy: 41, ay: 0.36, s: Math.min(W * 0.7 / 250, 3.6) };
    case 'lock':
      return { cx: 208.5, cy: 664, s: Math.min(W * 0.74 / 371, H * 0.62 / 160) };
    case 'ipad': // iPad Pro 11" (834 × 1210), 20 pt inset; frame its lower half so the 425 pt card reads
      return { cx: DEVICE.ipad.x + 437, cy: 1262, ay: 0.97, s: Math.min(W * 0.94 / 874, H * 0.9 / 560) };
    case 'watch': // Ultra 49 mm, 205 × 256 screen
      return { cx: DEVICE.watch.x + 121.5, cy: 152, s: Math.min(W * 0.62 / 300, H * 0.8 / 304) };
    case 'car': // 800 × 480 Standard CarPlay display, 20 pt bezel
      return { cx: DEVICE.car.x + 420, cy: 260, s: Math.min(W * 0.95 / 840, H * 0.92 / 520) };
    case 'an-ring': case 'an-takeover': case 'an-out': // caller block + Green Card on the full-screen ring
      return { cx: DROID.x + 192, cy: 12 + 300, s: Math.min(W * 0.9 / 360, H * 0.94 / 330) };
    case 'an-call': // in-call screen: caller, timer, Green Card with chips
      return { cx: DROID.x + 192, cy: 12 + 240, s: Math.min(W * 0.9 / 360, H * 0.94 / 400) };
    default:
      return { cx: 208.5, cy: 438, s: Math.min(W * 0.92 / 417, H * 0.94 / 876) };
  }
}

/* ───────── player engine ───────── */
const DEFS = { ledge, caption, base, glow, aura, pulse, halftone };
const players = [];
let playing = true;
let pausedAt = 0;

const pickers = (def) => {
  return `
    <label class="pick"><span class="pick-k">View</span>
      <select class="pick-view">${viewOptions()}</select></label>
    <label class="pick"><span class="pick-k">State</span>
      <select class="pick-state">${def.states.map((st, i) => `<option value="${i}">${st.label}</option>`).join('')}</select></label>`;
};
const SM_TEXT = { ledge: '.a-body', caption: '.b-main', base: '.c-body', glow: '.d-body', aura: '.e-body', pulse: '.e-body', halftone: '.h-body' };
let uid = 0;
class Player {
  constructor(article, def) {
    this.article = article;
    this.def = def;
    this.view = 'lock';
    this.vp = article.querySelector('.viewport');
    this.root = article.querySelector('.device-scale');
    this.root.innerHTML = phoneShell(def.card, def.expanded || '');
    this.root.querySelectorAll('[id]').forEach((n) => {
      const id = `${n.id}-${++uid}`;
      this.root.querySelectorAll(`[fill="url(#${n.id})"]`).forEach((r) => r.setAttribute('fill', `url(#${id})`));
      n.id = id;
    });
    this.screen = this.root.querySelector('.screen');
    this.card = this.root.querySelector('.la-dock').firstElementChild;
    this.key = article.dataset.proto;
    this.smText = [...this.root.querySelectorAll('.sm-text')];
    this.root.querySelectorAll('.sm').forEach((n) => (n.dataset.proto = this.key));
    this.lw = article.querySelector('.lw-glyph');

    // Controls: two pickers (view, call state). Nothing advances on its own.
    this.views = article.querySelector('.views');
    this.views.innerHTML = pickers(def);
    this.pickView = this.views.querySelector('.pick-view');
    this.pickState = this.views.querySelector('.pick-state');
    this.pickView.addEventListener('change', () => this.setView(this.pickView.value));
    this.pickState.addEventListener('change', () => this.go(+this.pickState.value));

    this.droid = this.root.querySelector('.droid-screen');
    this.liveCache = new Map();
    new ResizeObserver(() => this.camera(false)).observe(this.vp);
    this.go(0);
    this.setView(platform === 'android' ? AN_DEFAULT : 'lock', false);
  }
  setPlatform() {
    this.pickView.innerHTML = viewOptions();
    this.setView(platform === 'android' ? TO_ANDROID(this.view) : TO_IOS(this.view));
  }
  setView(v, animate = true) {
    const cut = animate && this.view && groupOf(this.view) !== groupOf(v);
    this.view = v;
    const dock = this.root.querySelector(v === 'ipad' ? '.ipad-dock' : '.la-dock');
    if (this.card.parentElement !== dock) dock.appendChild(this.card);
    if (isAndroid(v)) this.moment(MOMENTS[v]);
    this.article.dataset.view = v;
    this.article.dataset.platform = isAndroid(v) ? 'android' : 'ios';
    this.screen.dataset.view = v;
    this.pickView.value = v;
    if (cut) { // another device: cut, don't fly across the canvas
      this.camera(false);
      this.root.animate([{ opacity: 0, filter: 'blur(6px)' }, { opacity: 1, filter: 'blur(0)' }], { duration: 420, easing: 'ease-out' });
    } else this.camera(animate);
  }
  moment(m) {
    this.droid.dataset.screen = m.screen;
    if (m.sub) this.droid.querySelector('[data-k=ansub]').textContent = m.sub;
    swap(this.droid.querySelector('.gc-dock'), greenCard(this.key, m));
  }
  camera(animate = true) {
    const W = this.vp.clientWidth, H = this.vp.clientHeight;
    if (!W) return;
    const f = frame(this.view, W, H, !!this.state.expand && this.view === 'compact');
    this.root.style.transition = animate ? '' : 'none';
    this.root.style.transform = `translate(${W / 2 - f.cx * f.s}px, ${H * (f.ay ?? 0.5) - f.cy * f.s}px) scale(${f.s})`;
    if (!animate) { void this.root.offsetWidth; this.root.style.transition = ''; }
  }
  go(i) {
    this.i = (i + this.def.states.length) % this.def.states.length;
    this.start = playing ? performance.now() : pausedAt;
    this.state = this.def.states[this.i];
    this.liveCache.clear();
    this.def.apply(this.root, this.state, this);

    // Dynamic Island (shared by every prototype)
    const di = this.root.querySelector('.di');
    di.classList.toggle('expanded', !!this.state.expand);
    const tr = di.querySelector('.tr');
    tr.classList.toggle('txt', !!this.state.diTxt);
    swap(tr, this.state.di);
    swap(this.root.querySelector('[data-k=mg]'), SG[this.state.g]);
    swap(this.lw, SG[this.state.g]);
    // Watch + CarPlay layout: state glyph, state, the compact trailing value, and the live line
    this.root.querySelectorAll('.sm').forEach((n) => (n.dataset.g = this.state.g));
    this.root.querySelectorAll('[data-k=smg]').forEach((n) => swap(n, SG[this.state.g]));
    this.root.querySelectorAll('[data-k=sml]').forEach((n) => swap(n, this.state.label.replace(/^Equal /, '').replace(/^./, (c) => c.toUpperCase())));
    this.root.querySelectorAll('[data-k=smt]').forEach((n) => swap(n, this.state.diTxt ? '' : this.state.di));
    if (this.view === 'compact') this.camera();

    this.pickState.value = String(this.i);
    this.tick(this.start);
    setTimeout(() => { this.liveCache.clear(); this.tick(playing ? performance.now() : pausedAt); }, 220);
  }
  tick(now) {
    const el = now - this.start;
    const t = el / 1000;
    (this.ring ||= this.root.querySelector('.other-ring'))?.setAttribute('stroke-dashoffset', (69.1 * (1 - (299 - t) / 300)).toFixed(2)); // timer minimal: ring runs down
    const live = {
      ...(this.state.live || {}), other: (x) => mss(299 - x),
      ctimer: (x) => mmss(194 + x), // Android in-call timer
    };
    for (const k in live) {
      const v = live[k](t);
      if (this.liveCache.get(k) === v) continue;
      this.liveCache.set(k, v);
      this.root.querySelectorAll(`[data-live="${k}"]`).forEach((n) => (n.textContent = v));
    }
    if (isAndroid(this.view)) paintWaves(this.droid.querySelector('.gc-dock'), now / 1000);
    else if (this.def.frame) this.def.frame(this.root, this.state, t, this);
    if (this.view === 'watch' || this.view === 'car') {
      const txt = (this.card.querySelector(SM_TEXT[this.key])?.textContent || '').replace(/\s+/g, ' ').trim();
      if (txt !== this.smLast) { this.smLast = txt; this.smText.forEach((n) => (n.textContent = txt)); }
    }
  }
}

document.querySelectorAll('.proto').forEach((a) => players.push(new Player(a, DEFS[a.dataset.proto])));

function loop(now) {
  if (playing) players.forEach((p) => p.tick(now));
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* pause / resume (used when the tab is hidden so timers don't jump) */
function setPlaying(on) {
  const now = performance.now();
  if (on === playing) return;
  if (!on) pausedAt = now;
  else players.forEach((p) => (p.start += now - pausedAt));
  playing = on;
}
const allPick = document.querySelector('.all-view');
allPick.innerHTML = viewOptions();
allPick.value = platform === 'android' ? AN_DEFAULT : 'lock';
allPick.addEventListener('change', () => players.forEach((p) => p.setView(allPick.value)));

/* platform switcher: iOS ↔ Android */
const platBtns = [...document.querySelectorAll('.plat:not(.fontsw) button')];
function setPlatform(p) {
  platform = p;
  localStorage.setItem('diverse-platform', p);
  document.documentElement.dataset.platform = p;
  platBtns.forEach((b) => b.setAttribute('aria-checked', String(b.dataset.platform === p)));
  const was = allPick.value;
  allPick.innerHTML = viewOptions();
  allPick.value = p === 'android' ? TO_ANDROID(was) : TO_IOS(was);
  players.forEach((pl) => pl.setPlatform());
}
platBtns.forEach((b) => b.addEventListener('click', () => b.dataset.platform !== platform && setPlatform(b.dataset.platform)));
document.querySelector('.plat:not(.fontsw)').addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  const next = platform === 'ios' ? 'android' : 'ios';
  setPlatform(next);
  platBtns.find((b) => b.dataset.platform === next).focus();
});
document.documentElement.dataset.platform = platform;
platBtns.forEach((b) => b.setAttribute('aria-checked', String(b.dataset.platform === platform)));

/* typeface switcher: DM Sans ↔ SF Pro Rounded (Doto is untouched) */
const fontBtns = [...document.querySelectorAll('.fontsw button')];
function setFont(f) {
  if (f === 'rounded') document.documentElement.dataset.font = 'rounded';
  else delete document.documentElement.dataset.font;
  try { localStorage.setItem('diverse-font', f); } catch (e) {}
  fontBtns.forEach((b) => b.setAttribute('aria-checked', String(b.dataset.font === f)));
  players.forEach((p) => p.camera(false));
}
fontBtns.forEach((b) => b.addEventListener('click', () => setFont(b.dataset.font)));
document.querySelector('.fontsw').addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  const next = document.documentElement.dataset.font === 'rounded' ? 'dm' : 'rounded';
  setFont(next);
  fontBtns.find((b) => b.dataset.font === next).focus();
});
fontBtns.forEach((b) => b.setAttribute('aria-checked', String(b.dataset.font === (document.documentElement.dataset.font === 'rounded' ? 'rounded' : 'dm'))));

/* pause when the tab is hidden so timers don't jump */
document.addEventListener('visibilitychange', () => setPlaying(!document.hidden));

/* ───────── detail drawer: click a card to open the same prototype, larger ───────── */
const drawer = document.getElementById('drawer');
const drawerBody = drawer.querySelector('.drawer-body');
let detail = null, opener = null;

function openDetail(card) {
  const src = players.find((p) => p.article === card);
  if (!src) return;
  if (detail) closeDetail(false);
  opener = document.activeElement;
  const head = card.querySelector('.proto-head');
  drawerBody.innerHTML = `
    <article class="proto proto-detail" data-proto="${card.dataset.proto}">
      <header class="drawer-head">
        <div class="proto-head">${head.innerHTML}</div>
        <button class="drawer-close" type="button" aria-label="Close details">${ic.close}</button>
      </header>
      <div class="viewport">
        <div class="device-scale"></div>
        <div class="lw" aria-hidden="true"><span class="g28"><span class="slot lw-glyph"></span></span><span>Limited width · 28 pt</span></div>
      </div>
      <div class="views" role="group" aria-label="Presentation and call state"></div>
    </article>`;
  drawer.querySelector('.drawer-panel').setAttribute('aria-label', `${head.querySelector('h2').textContent} in detail`);
  const article = drawerBody.querySelector('.proto');
  detail = new Player(article, DEFS[card.dataset.proto]);
  detail.setView(src.view, false);
  detail.go(src.i);
  players.push(detail);
  drawer.hidden = false;
  document.documentElement.classList.add('drawer-open');
  requestAnimationFrame(() => { drawer.classList.add('open'); detail?.camera(false); });
  article.querySelector('.drawer-close').addEventListener('click', () => closeDetail());
  article.querySelector('.drawer-close').focus({ preventScroll: true });
}
function closeDetail(restore = true) {
  if (!detail) return;
  players.splice(players.indexOf(detail), 1);
  detail = null;
  drawer.classList.remove('open');
  document.documentElement.classList.remove('drawer-open');
  const done = () => { if (!detail) { drawer.hidden = true; drawerBody.innerHTML = ''; } };
  if (restore) { setTimeout(done, 450); opener?.focus?.({ preventScroll: true }); } else done();
}

document.querySelectorAll('.stage .proto').forEach((card) => {
  const vp = card.querySelector('.viewport');
  vp.tabIndex = 0;
  vp.setAttribute('role', 'button');
  vp.setAttribute('aria-label', `Open ${card.querySelector('h2').textContent} in detail`);
  vp.insertAdjacentHTML('beforeend', '<span class="vp-open" aria-hidden="true">Open details</span>');
  card.addEventListener('click', (e) => {
    if (e.target.closest('.views, button')) return; // the card's own controls keep working
    openDetail(card);
  });
  vp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(card); }
  });
});
drawer.querySelector('.drawer-scrim').addEventListener('click', () => closeDetail());
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && detail) closeDetail(); });
