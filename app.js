/* diverse — Equal AI call Live Activity prototypes
   Each prototype is a list of states. A single rAF loop advances them;
   content swaps use a short blur/opacity "content replace" (well under Apple's 2 s limit). */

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
};

const glyph = (w = 14, h = 10) => `<img src="${GLYPH}" alt="" style="width:${w}px;height:${h}px" />`;
const wave = (n = 14) =>
  `<span class="wave">${Array.from({ length: n }, (_, i) => `<i style="animation-delay:${(-(i * 137) % 900) / 1000}s"></i>`).join('')}</span>`;
const words = (text, step = 55, start = 0) =>
  text.split(' ').map((w, i) => `<span class="w" style="animation-delay:${start + i * step}ms">${w} </span>`).join('');

const pad = (n) => String(Math.max(0, Math.floor(n))).padStart(2, '0');
const mmss = (s) => `${pad(s / 60)}:${pad(s % 60)}`;
const mss = (s) => `${Math.floor(Math.max(0, s) / 60)}:${pad(Math.max(0, s) % 60)}`;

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

/* ───────── device shells ───────── */
const statusIcons = `
  <svg viewBox="0 0 18 12" style="width:18px"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
  <svg viewBox="0 0 16 12" style="width:16px"><path d="M8 2.6c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .8 10.4 10.4 0 0 0 .8 3.7L2 5a8.6 8.6 0 0 1 6-2.4zm0 3.6c1.3 0 2.5.5 3.5 1.3l1.2-1.3A6.9 6.9 0 0 0 8 4.4a6.9 6.9 0 0 0-4.7 1.8l1.2 1.3c1-.8 2.2-1.3 3.5-1.3zm0 3.5L9.9 8a3 3 0 0 0-3.8 0z"/></svg>
  <svg viewBox="0 0 27 12" style="width:27px"><rect x="0.5" y="0.5" width="23" height="11" rx="3.5" fill="none" stroke="#fff" stroke-opacity=".4"/><rect x="2" y="2" width="17" height="8" rx="2"/><rect x="24.5" y="4" width="1.8" height="4" rx=".9" fill-opacity=".4"/></svg>`;

function lockPhone(card, dock) {
  return `
  <div class="rig">
    <div class="phone"><div class="screen">
      <div class="wall"></div>
      <div class="island-rest"></div>
      <div class="status locked"><span class="clock">9:41</span><span class="icons">${statusIcons}</span></div>
      <svg class="lock-icon" viewBox="0 0 14 18"><path d="M3 7V5a4 4 0 1 1 8 0v2h.5A1.5 1.5 0 0 1 13 8.5v7.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 1 16V8.5A1.5 1.5 0 0 1 2.5 7zm1.8 0h4.4V5a2.2 2.2 0 0 0-4.4 0z"/></svg>
      <div class="lock-time"><div class="date">Wednesday 9 December</div><div class="time">9:41</div></div>
      <div class="la-dock">${card}</div>
      <div class="lock-btns">
        <span><svg viewBox="0 0 24 24"><path d="M8 2h8v4l-2 3v12a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V9L8 6z M12 13v2"/></svg></span>
        <span><svg viewBox="0 0 24 24"><path d="M4 8.5A1.5 1.5 0 0 1 5.5 7H8l1.5-2h5L16 7h2.5A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.2"/></svg></span>
      </div>
      <div class="home-ind"></div>
    </div></div>
    ${dock}
  </div>`;
}

function diDock(expandedInner = '') {
  return `
  <div class="di-dock">
    <div class="di-label">Dynamic Island · unlocked</div>
    <div class="di">
      <div class="di-compact">${glyph()}<span class="tr slot"></span></div>
      <div class="di-exp">${expandedInner}</div>
    </div>
  </div>`;
}

const appColors = ['#3b4a5e','#5a4a3a','#2f5245','#4c3d5e','#5e3b44','#3a5560','#56562f','#3d3f63','#5a3f30','#2e4f5a','#4d5a39','#593a58','#3c5a4a','#5f4b2e','#36465f','#4f3a3a','#2f3e4f','#4a4f5c','#3f5546','#5a4a55'];
function homePhone() {
  const apps = appColors.slice(0, 16).map((c) => `<i style="background:linear-gradient(160deg, ${c}, #15171a)"></i>`).join('');
  return `
  <div class="rig">
    <div class="phone"><div class="screen">
      <div class="wall home"></div>
      <div class="status" style="padding:6px 30px 0 40px"><span class="clock">9:41</span><span class="icons">${statusIcons.split('</svg>').slice(2).join('</svg>')}</span></div>
      <div class="isl-wrap" data-mode="compact">
        <div class="isl" data-mode="compact">
          <div class="isl-in m-compact"><span class="lead slot"></span><span class="trail doto" data-live="trail"></span></div>
          <div class="isl-in m-other">
            <svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:none;stroke:#ffb547;stroke-width:2.2;stroke-linecap:round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/></svg>
            <span class="tm" data-live="other"></span>
          </div>
          <div class="isl-in m-expanded">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;height:46px">
              <div style="display:flex;gap:9px;align-items:center;width:110px">
                <span class="mark" style="width:30px;height:30px;border-radius:10px">${glyph(15, 11)}</span>
                <div style="line-height:1.2"><div style="font-size:13px;font-weight:600;color:#eceef2">Blue Dart</div><div style="font-size:11.5px;color:#c9f955;font-weight:600">Handling</div></div>
              </div>
              <span class="doto" style="font-size:22px;color:#c9f955;line-height:30px" data-live="trailx"></span>
            </div>
            <p style="margin:10px 2px 0;font-size:14.5px;line-height:19px;font-weight:600;color:#f4f6fa">Courier has your parcel and wants to book a redelivery slot.</p>
            <div style="margin-top:auto;display:flex;gap:8px">
              <span class="key" style="flex:1">${ic.phone}Take over</span>
              <span class="key lime sq">${ic.mic}</span>
            </div>
          </div>
        </div>
        <div class="isl-min">
          <svg class="ring" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" stroke="rgba(201,249,85,.18)"/><circle class="ring-p" cx="16" cy="16" r="14" stroke="#c9f955" stroke-dasharray="88" stroke-dashoffset="30" stroke-linecap="round" transform="rotate(-90 16 16)"/></svg>
          <span class="sg-dots">${'<i></i>'.repeat(6)}</span>
        </div>
        <div class="touch"></div>
      </div>
      <div class="apps">${apps}</div>
      <div class="isl-caption-panel"><div class="isl-caption" style="position:static">
        <div class="t slot" data-k="t"></div>
        <div class="d slot" data-k="d"></div>
        <span class="spec slot" data-k="spec"></span>
      </div></div>
      <div class="dockbar">${appColors.slice(0, 4).map((c) => `<i style="background:linear-gradient(160deg, ${c}, #15171a)"></i>`).join('')}</div>
      <div class="home-ind"></div>
    </div></div>
    <div class="di-dock">
      <div class="di-label">Limited width · 28 pt glyphs</div>
      <div class="glyphs">
        <div class="glyph-item"><span class="g28"><span class="sg-dots" style="transform:scale(.8)">${'<i></i>'.repeat(6)}</span></span>Handling</div>
        <div class="glyph-item"><span class="g28"><span class="sg-needs" style="transform:scale(.85)">!</span></span>Needs you</div>
        <div class="glyph-item"><span class="g28"><span class="sg-done" style="transform:scale(.85)"><svg viewBox="0 0 12 12"><path d="M2.5 6.2 5 8.6l4.5-5"/></svg></span></span>Done</div>
      </div>
    </div>
  </div>`;
}

/* ───────── 01 · Ledge ───────── */
const ledge = {
  build() {
    const card = `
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
      </div>`;
    return lockPhone(card, diDock());
  },
  states: [
    {
      key: 'handling', label: 'Equal handling', dur: 3600,
      who: `<img src="${GLYPH}" alt="" style="width:12px;height:9px" />+91 75423 73432`,
      body: 'Courier has a parcel for you and wants to book a redelivery slot.',
      keys: `<span class="key lime">${ic.mic}Instruct</span><span class="key">${ic.phone}Take over</span>`,
      ledge: `${ic.bolt}Equal is handling it`,
      di: `<span class="doto" style="color:#c9f955" data-live="timer"></span>`,
      live: { timer: (t) => mmss(24 + t) },
    },
    {
      key: 'needs', label: 'Needs you', dur: 3800,
      who: `<span class="mark">${glyph(12, 9)}</span>Blue Dart courier`,
      body: 'Today after 7 PM, or tomorrow morning? Equal is holding the line.',
      keys: `<span class="key">Today, 7 PM</span><span class="key">Tomorrow AM</span><span class="key lime sq">${ic.mic}</span>`,
      ledge: `Needs your answer · picks tomorrow in <span data-live="cd" style="font-variant-numeric:tabular-nums"></span>`,
      di: `<span class="doto" style="color:#c9f955" data-live="cd"></span>`,
      live: { timer: (t) => mmss(41 + t), cd: (t) => mss(20 - t) },
    },
    {
      key: 'rec', label: 'Recording', dur: 3800,
      who: `<span class="mark">${glyph(12, 9)}</span>Blue Dart courier`,
      body: 'Today after 7 PM, or tomorrow morning? Equal is holding the line.',
      keys: `<span class="key sq">${ic.trash}</span><span class="key wave-key"><span class="doto" data-live="rec"></span>${wave(22)}</span><span class="key lime sq">${ic.arrow}</span>`,
      ledge: `Recording your instruction · caller on hold`,
      di: `<span class="reddot"></span><span class="doto" style="color:#ff7a6e" data-live="rec"></span>`,
      live: { timer: (t) => mmss(47 + t), rec: (t) => mss(2 + t) },
    },
    {
      key: 'relay', label: 'Passing it on', dur: 3600,
      who: `<span class="mark">${glyph(12, 9)}</span>You → Blue Dart courier`,
      body: '“Tomorrow morning, before 11 please.”',
      keys: `<div class="track"><span class="rest">Caller confirms</span><div class="fill">Relaying</div></div>`,
      ledge: `Equal is passing it on, in its own voice`,
      di: `<span style="color:#eceef2">Sending</span>`,
      diTxt: true,
      live: { timer: (t) => mmss(52 + t) },
      after(root) { const f = root.querySelector('.fill'); if (f) requestAnimationFrame(() => (f.style.width = '74%')); },
    },
    {
      key: 'done', label: 'Done', dur: 3800,
      who: `<span class="mark">${glyph(12, 9)}</span>Blue Dart courier`,
      body: 'Redelivery booked for tomorrow, 9–11 AM. Courier confirmed.',
      keys: `<span class="key">See summary</span><span class="key sq">${ic.mic}</span>`,
      ledge: `${ic.check}Done as you asked · “Tomorrow, before 11”`,
      di: `<span style="color:#c9f955">Done ✓</span>`,
      diTxt: true,
      live: { timer: () => '01:05' },
    },
  ],
  apply(root, s) {
    root.querySelector('.la-a').dataset.state = s.key;
    swap(root.querySelector('[data-k=who]'), s.who);
    swap(root.querySelector('[data-k=body]'), s.body);
    swap(root.querySelector('[data-k=keys]'), s.keys, () => s.after && s.after(root));
    swap(root.querySelector('[data-k=ledge]'), s.ledge);
    const tr = root.querySelector('.di .tr');
    tr.classList.toggle('txt', !!s.diTxt);
    swap(tr, s.di);
  },
};

/* ───────── 02 · Live caption ───────── */
const caption = {
  build() {
    const card = `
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
      </div></div>`;
    return lockPhone(card, diDock());
  },
  states: [
    {
      key: 'handling', label: 'Handling', dur: 3600,
      name: `${glyph()}Blue Dart courier`,
      pill: `Handling · <span data-live="t"></span>`,
      faded: 'Equal asked if anyone’s home to receive it.',
      main: words('Courier has your parcel and wants to book a redelivery slot.'),
      act: `<span class="ghost">${ic.phone}Take over</span><span class="orb">${ic.mic}</span>`,
      di: `<span class="doto" style="color:#c9f955" data-live="t"></span>`,
      live: { t: (t) => mmss(24 + t) },
    },
    {
      key: 'needs', label: 'Needs you', dur: 3800,
      name: `${glyph()}Blue Dart courier`,
      pill: `Needs you · <span data-live="cd"></span>`,
      faded: '“Today after 7, or tomorrow morning.”',
      main: words('Which works for you? Equal picks tomorrow if you don’t reply.'),
      act: `<span class="b-left"><span class="chip">Today 7 PM</span><span class="chip">Tomorrow AM</span></span><span class="orb hot">${ic.mic}</span>`,
      di: `<span style="color:#ffb547">Needs you</span>`, diTxt: true,
      live: { cd: (t) => mss(20 - t) },
    },
    {
      key: 'listen', label: 'Listening', dur: 4000,
      name: `${glyph()}Caller on hold`,
      pill: `<span class="dot"></span>Listening · <span data-live="r"></span>`,
      faded: 'Equal is holding the line…',
      main: `<span data-live="typed"></span><span class="caret"></span>`,
      act: `<span class="ghost">Discard</span><span class="b-left"><span class="chip solid">Send to Equal</span><span class="orb hot">${ic.stop}</span></span>`,
      di: `<span class="reddot"></span><span class="doto" style="color:#ff7a6e" data-live="r"></span>`,
      live: {
        r: (t) => mss(1 + t),
        typed: (t) => {
          const w = 'Tomorrow morning, before 11 please'.split(' ');
          return w.slice(0, Math.min(w.length, Math.floor(t * 2.4))).join(' ');
        },
      },
    },
    {
      key: 'pass', label: 'Passing it on', dur: 3800,
      name: `${glyph()}Blue Dart courier`,
      pill: `Passing it on`,
      faded: 'You: “Tomorrow morning, before 11 please.”',
      main: `<span class="w accent" style="animation-delay:0ms">Equal: </span>` + words('“Could you come tomorrow, any time before 11?”', 70, 80),
      act: `<span class="ghost">Your words, in Equal’s voice</span><span class="ghost" style="color:#eceef2">${ic.phone}Take over</span>`,
      di: `<span style="color:#eceef2">Sending</span>`, diTxt: true,
      live: {},
    },
    {
      key: 'done', label: 'Done', dur: 3800,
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
    const tr = root.querySelector('.di .tr');
    tr.classList.toggle('txt', !!s.diTxt);
    swap(tr, s.di);
  },
};

/* ───────── 03 · Lime base ───────── */
const expandedC = `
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
  </div>`;

const base = {
  build() {
    const card = `
      <div class="la-c" data-state="ident">
        <div class="c-top">
          <div class="c-head">
            <div class="c-who slot" data-k="who"></div>
            <div class="c-meta slot" data-k="meta"></div>
          </div>
          <p class="c-body slot" data-k="body"></p>
        </div>
        <div class="c-base"><div class="slot" data-k="base"></div></div>
      </div>`;
    return lockPhone(card, diDock(expandedC));
  },
  states: [
    {
      key: 'ident', label: 'Identifying', dur: 3400,
      who: `<span class="c-logo"><img src="${LOGO_DARK}" alt="" /></span>+91 98765 43210`,
      meta: `<span class="sig"><i></i><i style="animation-delay:-.3s"></i><i style="animation-delay:-.6s"></i></span><span data-live="t"></span>`,
      body: 'Equal is identifying who the caller is…', shimmer: true,
      base: `<span class="c-act">${ic.phone}Take over</span><span class="c-act">${ic.mic}Send audio instruction</span>`,
      di: `<span class="doto" style="color:#c9f955" data-live="t"></span>`,
      live: { t: (t) => mmss(1 + t) },
    },
    {
      key: 'reason', label: 'Needs you · alert', dur: 4200, expand: true,
      who: `<span class="c-avatar">R</span>Rahul <span class="c-tag">Saved contact</span>`,
      meta: `<span class="sig"><i></i><i style="animation-delay:-.3s"></i><i style="animation-delay:-.6s"></i></span><span data-live="t"></span>`,
      body: 'Rahul is asking about a ₹300 rescheduling fee. Open to decide.',
      base: `<span class="c-act">${ic.phone}Take over</span><span class="c-act">${ic.mic}Send audio instruction</span>`,
      di: `<span class="doto" style="color:#c9f955" data-live="t"></span>`,
      live: { t: (t) => mmss(6 + t) },
    },
    {
      key: 'rec', label: 'Recording', dur: 3800,
      who: `<span class="c-avatar">R</span>Rahul <span class="c-tag">On hold</span>`,
      meta: `<span data-live="t"></span>`,
      body: 'Rahul is asking about a ₹300 rescheduling fee. Open to decide.',
      base: `<span class="c-rec"><span class="dot"></span><span data-live="r" style="font-variant-numeric:tabular-nums"></span>${wave(26)}</span><span class="c-act">${ic.trash}</span><span class="c-send">Send to Equal ${ic.send}</span>`,
      di: `<span class="reddot"></span><span class="doto" style="color:#ff7a6e" data-live="r"></span>`,
      live: { t: (t) => mmss(11 + t), r: (t) => mmss(2 + t) },
    },
    {
      key: 'sent', label: 'Instruction sent', dur: 3600,
      who: `<span class="c-avatar">R</span>Rahul`,
      meta: `<span class="sig"><i></i><i style="animation-delay:-.3s"></i><i style="animation-delay:-.6s"></i></span><span data-live="t"></span>`,
      body: 'Equal is telling Rahul: “Please waive it, I’ll reschedule.”',
      base: `<span class="c-act">${ic.check}Instruction sent</span><span class="c-act">${ic.phone}Take over</span>`,
      di: `<span style="color:#eceef2">Sending</span>`, diTxt: true,
      live: { t: (t) => mmss(16 + t) },
    },
    {
      key: 'done', label: 'Done', dur: 3800,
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
    const di = root.querySelector('.di');
    di.classList.toggle('expanded', !!s.expand);
    const tr = root.querySelector('.di .tr');
    tr.classList.toggle('txt', !!s.diTxt);
    swap(tr, s.di);
  },
};

/* ───────── 04 · Island presentations ───────── */
const island = {
  build: homePhone,
  states: [
    {
      key: 'compact', label: 'Compact', dur: 3600, mode: 'compact',
      lead: `<span class="sg-dots">${'<i></i>'.repeat(6)}</span>`, color: '#c9f955',
      t: 'Compact', d: 'The state glyph and the timer read as one unit, either side of the camera.', spec: '52.33 × 36.67 pt per side',
      live: { trail: (t) => mmss(24 + t) },
    },
    {
      key: 'compact-needs', label: 'Compact · needs you', dur: 3600, mode: 'compact',
      lead: `<span class="sg-needs">!</span>`, color: '#ffb547',
      t: 'Compact · needs you', d: 'The glyph turns amber and the timer counts down to the answer Equal will give if you don’t reply.', spec: 'Alerts only in this state',
      live: { trail: (t) => mss(20 - t) },
    },
    {
      key: 'minimal', label: 'Minimal', dur: 3800, mode: 'minimal',
      t: 'Minimal', d: 'When another app’s activity takes the Island, Equal shrinks to a live glyph with a progress ring.', spec: '36.67–45 × 36.67 pt',
      live: { other: (t) => mss(299 - t) },
    },
    {
      key: 'expanded', label: 'Expanded', dur: 4400, mode: 'expanded', press: true,
      t: 'Expanded', d: 'Touch and hold to expand. Everything stays where it was in compact and wraps around the camera.', spec: '371 × 84–160 pt',
      live: { trailx: (t) => mmss(31 + t) },
    },
  ],
  apply(root, s, player) {
    const wrap = root.querySelector('.isl-wrap');
    const isl = root.querySelector('.isl');
    const touch = root.querySelector('.touch');
    const tok = (player._islTok = (player._islTok || 0) + 1);
    const setMode = (m) => { wrap.dataset.mode = m; isl.dataset.mode = m; };
    touch.classList.remove('on');
    if (s.press) {
      if (isl.dataset.mode !== 'compact') setMode('compact');
      void touch.offsetWidth;
      touch.classList.add('on');
      setTimeout(() => { if (player._islTok === tok) setMode('expanded'); }, 520);
    } else {
      setMode(s.mode);
    }
    if (s.lead) swap(root.querySelector('.m-compact .lead'), s.lead);
    if (s.color) root.querySelector('.m-compact .trail').style.color = s.color;
    swap(root.querySelector('[data-k=t]'), s.t);
    swap(root.querySelector('[data-k=d]'), s.d);
    swap(root.querySelector('[data-k=spec]'), s.spec);
  },
};

/* ───────── player engine ───────── */
const DEFS = { ledge, caption, base, island };
const players = [];
let playing = true;
let pausedAt = 0;

class Player {
  constructor(article, def) {
    this.article = article;
    this.def = def;
    this.root = article.querySelector('.device-scale');
    this.root.innerHTML = def.build();
    this.slot = article.querySelector('.device-slot');
    this.steps = article.querySelector('.steps');
    this.steps.innerHTML = def.states
      .map((s, i) => `<li><button class="step" type="button" data-i="${i}"><span>${s.label}</span><i class="bar"></i></button></li>`)
      .join('');
    this.stepBtns = [...this.steps.querySelectorAll('.step')];
    this.steps.addEventListener('click', (e) => {
      const b = e.target.closest('.step');
      if (b) this.go(+b.dataset.i);
    });
    this.liveCache = new Map();
    new ResizeObserver(() => this.fit()).observe(this.slot);
    this.go(0);
  }
  fit() {
    const rig = this.root.firstElementChild;
    const s = Math.min(1, this.slot.clientWidth / rig.offsetWidth);
    this.root.style.transform = `translateX(-50%) scale(${s})`;
    this.slot.style.height = `${rig.offsetHeight * s}px`;
  }
  go(i) {
    this.i = (i + this.def.states.length) % this.def.states.length;
    this.start = playing ? performance.now() : pausedAt;
    this.state = this.def.states[this.i];
    this.liveCache.clear();
    this.def.apply(this.root, this.state, this);
    this.stepBtns.forEach((b, j) => {
      b.toggleAttribute('aria-current', false);
      if (j === this.i) b.setAttribute('aria-current', 'step');
      b.querySelector('.bar').style.width = '0';
    });
    // fill live values immediately, also after swaps land
    this.tick(this.start);
    setTimeout(() => { this.liveCache.clear(); this.tick(playing ? performance.now() : pausedAt); }, 220);
  }
  tick(now) {
    const el = now - this.start;
    if (playing && el >= this.state.dur) { this.go(this.i + 1); return; }
    const bar = this.stepBtns[this.i].querySelector('.bar');
    bar.style.width = `${Math.min(100, (el / this.state.dur) * 100)}%`;
    const t = el / 1000;
    const live = this.state.live || {};
    for (const k in live) {
      const v = live[k](t);
      if (this.liveCache.get(k) === v) continue;
      this.liveCache.set(k, v);
      this.root.querySelectorAll(`[data-live="${k}"]`).forEach((n) => (n.textContent = v));
    }
  }
}

document.querySelectorAll('.proto').forEach((a) => players.push(new Player(a, DEFS[a.dataset.proto])));

function loop(now) {
  if (playing) players.forEach((p) => p.tick(now));
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* global controls */
const toggle = document.getElementById('toggleAll');
toggle.addEventListener('click', () => {
  const now = performance.now();
  if (playing) {
    playing = false;
    pausedAt = now;
  } else {
    const d = now - pausedAt;
    players.forEach((p) => (p.start += d));
    playing = true;
  }
  toggle.setAttribute('aria-pressed', String(playing));
  toggle.querySelector('span').textContent = playing ? 'Pause all' : 'Play all';
});
document.getElementById('restartAll').addEventListener('click', () => {
  if (!playing) toggle.click();
  players.forEach((p) => p.go(0));
});

/* pause when the tab is hidden so timers don't jump */
document.addEventListener('visibilitychange', () => {
  if (document.hidden && playing) { toggle.click(); toggle.dataset.auto = '1'; }
  else if (!document.hidden && toggle.dataset.auto) { delete toggle.dataset.auto; if (!playing) toggle.click(); }
});
