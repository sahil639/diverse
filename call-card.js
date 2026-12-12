/* Call Card · one component, two layouts (iOS Live Activity, Android card)
   The card is drawn from a "view": the scripted step plus whatever the viewer did on the card
   (a nudge tapped, the mic held, Pickup pressed). Colour comes from the state; content swaps
   with a short blur; the motion of the dots runs only while you're speaking. */

const $ = (s, r = document) => r.querySelector(s);
const pad = (n) => String(Math.max(0, Math.floor(n))).padStart(2, '0');
const mmss = (s) => `${pad(s / 60)}:${pad(s % 60)}`;
const mss = (s) => `${Math.floor(Math.max(0, s) / 60)}:${pad(Math.max(0, s) % 60)}`;
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ───────── icons ───────── */
const IC = {
  phone: '<svg class="i" viewBox="0 0 24 24"><path fill="currentColor" d="M20 15.5c-1.25 0-2.45-.2-3.57-.57a1 1 0 0 0-1.02.24l-2.2 2.2a15.07 15.07 0 0 1-6.59-6.59l2.2-2.21a.96.96 0 0 0 .25-1A11.36 11.36 0 0 1 8.5 4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3.5a1 1 0 0 0-1-1z"/></svg>',
  mic: '<svg class="i" viewBox="0 0 24 24"><path fill="currentColor" d="M12 14.5a3.5 3.5 0 0 0 3.5-3.5V5.5a3.5 3.5 0 0 0-7 0V11a3.5 3.5 0 0 0 3.5 3.5zm6-3.5a6 6 0 0 1-12 0H4.2a7.8 7.8 0 0 0 6.9 7.74V21h1.8v-2.26A7.8 7.8 0 0 0 19.8 11H18z"/></svg>',
  stop: '<svg class="i" viewBox="0 0 24 24"><rect fill="currentColor" x="7" y="7" width="10" height="10" rx="2.5"/></svg>',
  spark: '<svg class="i s" viewBox="0 0 24 24"><path d="M12 3.5l1.6 4.4 4.4 1.6-4.4 1.6L12 15.5l-1.6-4.4L6 9.5l4.4-1.6zM18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/></svg>',
  check: '<svg class="i s" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  close: '<svg class="i s" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  chev: '<svg class="i s" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  chat: '<svg class="i s" viewBox="0 0 24 24"><path d="M4 18.5V6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H8z"/></svg>',
  bell: '<svg class="i s" viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/></svg>',
  cal: '<svg class="i s" viewBox="0 0 24 24"><rect x="4" y="5.5" width="16" height="14" rx="2.5"/><path d="M4 10h16M9 3.5v4M15 3.5v4"/></svg>',
  pin: '<svg class="i s" viewBox="0 0 24 24"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',
  person: '<svg class="i s" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
  warn: '<svg class="i s" viewBox="0 0 24 24"><path d="M12 4 2.8 19.5h18.4zM12 10v4.5M12 17.2v.1"/></svg>',
};
/* Equal's six dots: the only brand mark, tinted by state */
const DOTS = '<i></i><i></i><i></i><i></i><i></i><i></i>';
/* the circles motion for the voice key: Equal's dots, many of them, moving like a level meter */
const voiceDots = (n = 18) => `<span class="cc-vdots" aria-hidden="true">${Array.from({ length: n }, (_, i) =>
  `<i style="--d:${((i * 137) % 600) / 1000}s"></i>`).join('')}</span>`;

/* ───────── content replace (short blur) ───────── */
function swap(el, html) {
  if (!el || el._html === html) return;
  el._html = html;
  const tok = (el._tok = (el._tok || 0) + 1);
  if (!el._ready) { el._ready = true; el.innerHTML = html; return; }
  el.classList.add('out');
  setTimeout(() => {
    if (tok !== el._tok) return;
    el.innerHTML = html;
    el.classList.remove('out'); el.classList.add('pre');
    void el.offsetWidth;
    el.classList.remove('pre');
  }, 170);
}

/* ───────── state ───────── */
let call = CALLS[0];
let stepI = 0;
let playing = false;
let stepT0 = performance.now();
let ui = {};               // what the viewer did on this step
const STEP_MS = 6000;

const step = () => call.steps[stepI];
function view() {
  const s = step();
  const v = { ...s, nudges: (s.nudges || []).map((n) => ({ ...n })) };
  // viewer's own actions win over the script
  if (ui.ring === 'ringing') Object.assign(v, { state: 'ringing', screen: 'incoming', noPickup: true, summary: `Answer to join. Equal will step out. ${s.summary}`, nudges: v.nudges.slice(0, 1) });
  if (ui.ring === 'picked') Object.assign(v, { state: 'picked', screen: 'incall', noPickup: true, noMic: true, nudges: [], summary: `Before you joined: ${s.summary}` });
  const voice = ui.voice ?? s.voice;
  if (voice) v.voice = voice;
  if (voice === 'rec' || voice === 'sending') v.state = 'voice';
  if (voice === 'sent') v.state = 'handling';
  if (voice === 'denied') v.state = 'error';
  v.nudges.forEach((n, i) => { const u = ui.nudge?.[i]; if (u) n.ui = u; else if (n.undo) n.ui = 'undo'; else if (n.done) n.ui = 'done'; });
  return v;
}
const elapsed = () => (performance.now() - stepT0) / 1000;

/* ───────── card ───────── */
function cardShell(p) {
  return `
    <div class="cc" data-p="${p}" data-color="lime">
      <i class="cc-glow" aria-hidden="true"></i>
      <div class="cc-head">
        <span class="cc-dots">${DOTS}</span>
        <span class="cc-who slot" data-k="who"></span>
        <span class="cc-state"><span class="cc-word slot" data-k="word"></span><span class="cc-time doto" data-live="clock"></span></span>
        ${p === 'android' ? `<button type="button" class="cc-x" data-act="close" aria-label="Close">${IC.close}</button>` : ''}
      </div>
      <p class="cc-sum slot" data-k="sum"></p>
      <div class="cc-acts slot" data-k="acts"></div>
    </div>`;
}
// icon-only next to a nudge on iOS (room is tight); labelled when it has the row to itself
const pickupBtn = (icon) => icon
  ? `<button type="button" class="cc-key cc-pick icon" data-act="pickup" aria-label="Pickup">${IC.phone}</button>`
  : `<button type="button" class="cc-key cc-pick" data-act="pickup">${IC.phone}<span>Pickup</span></button>`;
const micBtn = (v, label = 'Hold to tell Equal') => {
  if (v.noMic) return '';
  if (v.voice === 'rec') return `<button type="button" class="cc-key cc-mic on" data-act="mic" aria-label="Stop and send">${IC.stop}</button>`;
  if (v.voice === 'denied') return `<button type="button" class="cc-key cc-mic err" data-act="mic" aria-label="Allow microphone">${IC.mic}</button>`;
  // the label only shows when the mic has the row to itself (e.g. while Equal is ringing you)
  return `<button type="button" class="cc-key cc-mic" data-act="mic" aria-label="Hold to tell Equal">${IC.mic}<span class="cc-mic-l">${label}</span></button>`;
};
function nudgeBtn(n, i) {
  if (n.ui === 'confirm') return `<button type="button" class="cc-key cc-nudge confirm" data-act="nudge" data-i="${i}">${IC.warn}<span>${esc(n.confirm)}</span></button>`;
  if (n.ui === 'undo') return `<span class="cc-key cc-nudge sent" data-i="${i}">${IC.check}<span>${esc(n.text)}</span><button type="button" class="cc-undo" data-act="undo" data-i="${i}">Undo</button><i class="cc-bar" style="transform:scaleX(0)"></i></span>`;
  if (n.ui === 'done') return `<span class="cc-key cc-nudge done" data-i="${i}">${IC.check}<span>${esc(n.text)}</span></span>`;
  return `<button type="button" class="cc-key cc-nudge" data-act="nudge" data-i="${i}">${IC.spark}<span>${esc(n.text)}</span></button>`;
}
/* the voice key takes the nudge's place; Pickup stays */
function voiceKey(v) {
  switch (v.voice) {
    case 'rec': return `<span class="cc-key cc-voice rec">${voiceDots()}<span class="cc-vt" data-live="rec"></span></span>`;
    case 'sending': return `<span class="cc-key cc-voice sending"><span class="cc-vtxt">Sending in <b data-live="cd">3</b> · “${esc(call.reply)}”</span><button type="button" class="cc-undo" data-act="unsend">Undo</button><i class="cc-bar" style="transform:scaleX(0)"></i></span>`;
    case 'sent': return `<span class="cc-key cc-voice sent">${IC.check}<span>Sent to Equal</span></span>`;
    case 'denied': return `<button type="button" class="cc-key cc-voice denied" data-act="allow">${IC.warn}<span>Allow microphone to talk to Equal</span></button>`;
    default: return '';
  }
}
function actsHTML(v, p) {
  if (v.state === 'ended') {
    const post = p === 'ios' ? v.post.slice(0, 1) : v.post;
    return `<div class="cc-post">${post.map((a, i) => `<button type="button" class="cc-key ${i ? '' : 'cc-primary'}" data-act="post">${IC[a.icon] || ''}<span>${esc(a.text)}</span></button>`).join('')}
      <a class="cc-link" href="#" data-act="summary">View summary${IC.chev}</a></div>`;
  }
  if (v.state === 'picked') return `<div class="cc-row"><a class="cc-link" href="#" data-act="summary">Open the live notes${IC.chev}</a></div>`;
  const voice = voiceKey(v);
  const open = v.nudges.map((n, i) => [n, i]);
  if (p === 'ios') {
    // one nudge: the first that isn't done yet, else the last used
    const pick = open.find(([n]) => n.ui !== 'done') || open[0];
    // no nudge yet: Pickup takes the whole row; the nudge slides in beside it when the backend sends one
    const mid = voice || (pick ? nudgeBtn(pick[0], pick[1]) : '');
    return actRow(v, mid);
  }
  // Android: nudges stack, Pickup + mic below; the voice key replaces the mic row's middle
  const stack = open.length ? `<div class="cc-stack">${open.map(([n, i]) => nudgeBtn(n, i)).join('')}</div>` : '';
  return `${stack}${actRow(v, voice)}`;
}
/* Pickup + mic with nothing between them: they swap. Instruct (the mic) is the wide green key, Pickup a dark icon */
function actRow(v, mid) {
  const swap = !mid && !v.noPickup && !v.noMic && !v.voice;
  return `<div class="cc-row${swap ? ' swap' : ''}">${v.noPickup ? '' : pickupBtn(!!mid || swap)}${mid}${micBtn(v, swap ? 'Instruct via voice' : undefined)}</div>`;
}
function whoHTML(v) {
  if (v.anon) return `<b>${esc(call.caller.unknown || call.caller.number)}</b><span>Unknown caller</span>`;
  return `<b>${esc(call.caller.name)}</b><span>${esc(call.caller.number)}</span>`;
}
function drawCard(card, v, p) {
  const st = STATES[v.state];
  card.dataset.color = st.color;
  card.dataset.state = v.state;
  card.dataset.voice = v.voice || '';
  swap($('[data-k=who]', card), whoHTML(v));
  swap($('[data-k=word]', card), st.word);
  const sum = $('[data-k=sum]', card);
  if (v.voice === 'rec') { // your words, typing, in place of the summary
    if (!sum.querySelector('[data-live=said]')) { sum._html = null; swap(sum, '<span class="cc-you">You:</span> <span data-live="said"></span><span class="cc-new" data-live="saidNew"></span>'); }
  } else swap(sum, esc(v.summary));
  swap($('[data-k=acts]', card), actsHTML(v, p));
}

/* ───────── phones ───────── */
const statusIcons = `<svg viewBox="0 0 16 12" style="width:16px"><path d="M8 2.6c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .8 10.4 10.4 0 0 0 .8 3.7L2 5a8.6 8.6 0 0 1 6-2.4zm0 3.6c1.3 0 2.5.5 3.5 1.3l1.2-1.3A6.9 6.9 0 0 0 8 4.4a6.9 6.9 0 0 0-4.7 1.8l1.2 1.3c1-.8 2.2-1.3 3.5-1.3zm0 3.5L9.9 8a3 3 0 0 0-3.8 0z"/></svg>
  <svg viewBox="0 0 27 12" style="width:27px"><rect x="0.5" y="0.5" width="23" height="11" rx="3.5" fill="none" stroke="#fff" stroke-opacity=".4"/><rect x="2" y="2" width="17" height="8" rx="2"/><rect x="24.5" y="4" width="1.8" height="4" rx=".9" fill-opacity=".4"/></svg>`;
function iosPhone() {
  return `
  <div class="phone"><img class="dev-img" src="assets/mock-iphone.webp" alt="" /><div class="screen">
    <div class="wall"></div>
    <div class="status"><span class="clock">9:41</span><span class="icons">${statusIcons}</span></div>
    <div class="cc-di"><span class="cc-dots cc-sm">${DOTS}</span><span class="doto" data-live="clock"></span></div>
    <svg class="lock-icon" viewBox="0 0 14 18"><path d="M3 7V5a4 4 0 1 1 8 0v2h.5A1.5 1.5 0 0 1 13 8.5v7.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 1 16V8.5A1.5 1.5 0 0 1 2.5 7zm1.8 0h4.4V5a2.2 2.2 0 0 0-4.4 0z"/></svg>
    <div class="lock-time"><div class="date">Thursday 11 December</div><div class="time">9:41</div></div>
    <div class="la-dock">${cardShell('ios')}</div>
    <div class="lock-btns">
      <span><svg viewBox="0 0 24 24"><path d="M8 2h8v4l-2 3v12a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V9L8 6z M12 13v2"/></svg></span>
      <span><svg viewBox="0 0 24 24"><path d="M4 8.5A1.5 1.5 0 0 1 5.5 7H8l1.5-2h5L16 7h2.5A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.2"/></svg></span>
    </div>
    <div class="home-ind"></div>
  </div></div>`;
}
/* Pixel home screen: real app logos (Iconify "logos" set, saved in assets/apps); Phone, Messages and Camera are drawn */
const APP = (f) => `<img src="assets/apps/${f}.svg" alt="" />`;
const GLYPH = {
  phone: '<svg viewBox="0 0 24 24"><path fill="#0b57d0" d="M19.2 15.4c-1.1 0-2.2-.2-3.2-.5a.9.9 0 0 0-.9.2l-2 2a13.6 13.6 0 0 1-5.9-5.9l2-2a.9.9 0 0 0 .2-.9 10.2 10.2 0 0 1-.5-3.2.9.9 0 0 0-.9-.9H4.8a.9.9 0 0 0-.9.9 15.3 15.3 0 0 0 15.3 15.3.9.9 0 0 0 .9-.9V16.3a.9.9 0 0 0-.9-.9z"/></svg>',
  messages: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M5 4.5h14A1.5 1.5 0 0 1 20.5 6v9a1.5 1.5 0 0 1-1.5 1.5H8.6L5 19.8V6A1.5 1.5 0 0 1 5 4.5z"/><path fill="#1a73e8" d="M8 9h8v1.4H8zm0 2.8h5.5v1.4H8z"/></svg>',
  camera: '<svg viewBox="0 0 24 24"><rect x="3.5" y="6.5" width="17" height="12" rx="3" fill="#3c4043"/><path fill="#3c4043" d="M8.5 6.5 10 4.5h4l1.5 2z"/><circle cx="12" cy="12.5" r="3.6" fill="#e8eaed"/><circle cx="12" cy="12.5" r="2.2" fill="#3c4043"/><circle cx="17.6" cy="9" r=".9" fill="#fbbc04"/></svg>',
};
const homeApps = [
  ['Play Store', APP('google-play-icon')], ['YouTube', APP('youtube-icon')], ['Maps', APP('google-maps')],
  ['Gmail', APP('google-gmail')], ['Calendar', APP('google-calendar')],
];
const dockApps = [
  ['Phone', GLYPH.phone, 'phone'], ['Messages', GLYPH.messages, 'msg'], ['Chrome', APP('chrome')],
  ['Photos', APP('google-photos')], ['Camera', GLYPH.camera, 'cam'],
];
const appIcon = ([label, art, kind], withLabel) =>
  `<span class="cc-app"><i class="cc-ico ${kind || ''}">${art}</i>${withLabel ? `<b>${label}</b>` : ''}</span>`;
const pixelStatus = `<span class="cc-dicons">
  <svg viewBox="0 0 16 16"><path fill="currentColor" d="M8 13.5 15.2 4.3A11.6 11.6 0 0 0 8 1.8 11.6 11.6 0 0 0 .8 4.3z"/></svg>
  <svg viewBox="0 0 16 16"><path fill="currentColor" d="M14.5 1.5v13h-13z"/></svg>
  <svg viewBox="0 0 10 16" class="bat"><rect x="1" y="2" width="8" height="13" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="3.5" y=".6" width="3" height="1.6" rx=".5" fill="currentColor"/><rect x="2.4" y="6" width="5.2" height="7.6" rx=".6" fill="currentColor"/></svg>
</span>`;
function androidPhone() {
  return `
  <div class="cc-droid"><img class="cc-pixel" src="assets/mock-pixel.webp" alt="" /><div class="cc-dscreen" data-screen="home">
    <div class="cc-dwall"></div>
    <div class="cc-dstatus"><span>2:13</span><span class="cc-chip">${IC.phone}<span data-live="clock"></span></span>${pixelStatus}</div>
    <i class="cc-cam"></i>
    <div class="cc-home">
      <div class="cc-glance"><b>Thursday, Dec 11</b><span><i class="cc-wx"></i>24°C</span></div>
      <div class="cc-apps">${homeApps.map((a) => appIcon(a, true)).join('')}</div>
      <div class="cc-dock">${dockApps.map((a) => appIcon(a, false)).join('')}</div>
      <div class="cc-search">${APP('google-icon')}<span class="cc-search-r">
        <svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="#4285f4"/><path d="M6 11a6 6 0 0 0 12 0" fill="none" stroke="#34a853" stroke-width="1.8"/><path d="M12 17v3" stroke="#ea4335" stroke-width="1.8"/></svg>
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.4" fill="#4285f4"/><path d="M4 9V7a3 3 0 0 1 3-3h2" fill="none" stroke="#ea4335" stroke-width="2"/><path d="M15 4h2a3 3 0 0 1 3 3v2" fill="none" stroke="#fbbc04" stroke-width="2"/><path d="M20 15v2a3 3 0 0 1-3 3h-2" fill="none" stroke="#34a853" stroke-width="2"/><path d="M9 20H7a3 3 0 0 1-3-3v-2" fill="none" stroke="#4285f4" stroke-width="2"/></svg>
      </span></div>
    </div>
    <div class="cc-incoming">
      <div class="cc-inc-k">Incoming call</div>
      <span class="cc-inc-av"><span class="cc-dots">${DOTS}</span></span>
      <div class="cc-inc-t">Equal AI</div>
      <div class="cc-inc-s">Connecting you to <span data-k="cname"></span></div>
      <div class="cc-inc-btns"><span><i class="dec">${IC.phone}</i>Decline</span><span><i class="ans">${IC.phone}</i>Answer</span></div>
    </div>
    <div class="cc-incall">
      <span class="cc-ic-av" data-k="cinit"></span>
      <div class="cc-inc-t" data-k="cname2"></div>
      <div class="cc-inc-s" data-live="clock"></div>
      <div class="cc-pad">${['Keypad', 'Mute', 'Speaker', 'Add call', 'Hold', 'More'].map((l) => `<span><i></i>${l}</span>`).join('')}</div>
      <span class="cc-end">${IC.phone}</span>
    </div>
    <div class="cc-adock">${cardShell('android')}</div>
    <i class="cc-nav"></i>
  </div></div>`;
}

/* ───────── page ───────── */
const iosRoot = $('#ios'), droidRoot = $('#android');
iosRoot.innerHTML = iosPhone();
droidRoot.innerHTML = androidPhone();
const cards = { ios: $('.cc', iosRoot), android: $('.cc', droidRoot) };
const dscreen = $('.cc-dscreen', droidRoot);

function fit() {
  document.querySelectorAll('.cc-fit').forEach((f) => {
    const sc = f.firstElementChild;
    const W = sc.id === 'ios' ? 417 : 404, H = sc.id === 'ios' ? 876 : 841;
    const s = Math.min(f.clientWidth / W, f.clientHeight / H);
    sc.style.transform = `scale(${s})`;
    sc.style.left = `${(f.clientWidth - W * s) / 2}px`;
  });
}
const fitRO = new ResizeObserver(fit);
document.querySelectorAll('.cc-fit').forEach((f) => fitRO.observe(f));
addEventListener('resize', fit);

const callsNav = $('.cc-calls');
callsNav.innerHTML = CALLS.map((c, i) => `<button type="button" data-c="${i}" aria-pressed="${i === 0}"><b>${esc(c.title)}</b><span>${esc(c.sub)}</span></button>`).join('');
callsNav.addEventListener('click', (e) => {
  const b = e.target.closest('[data-c]'); if (!b) return;
  setCall(+b.dataset.c);
});
const stepsEl = $('.cc-steps');
stepsEl.addEventListener('click', (e) => {
  const b = e.target.closest('[data-s]'); if (!b) return;
  setPlaying(false); go(+b.dataset.s);
});

function setCall(i) {
  call = CALLS[i];
  callsNav.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.c === i)));
  stepsEl.innerHTML = call.steps.map((s, k) => `<li><button type="button" data-s="${k}" data-color="${STATES[s.state].color}"><i></i><span>${esc(s.label)}</span></button></li>`).join('');
  droidRoot.querySelectorAll('[data-k=cname]').forEach((n) => (n.textContent = call.caller.name));
  $('[data-k=cname2]', droidRoot).textContent = call.caller.name;
  $('[data-k=cinit]', droidRoot).textContent = call.caller.initial;
  go(0);
}
function go(i) {
  stepI = Math.max(0, Math.min(call.steps.length - 1, i));
  stepT0 = performance.now();
  ui = {};
  const s = step();
  if (s.voice === 'rec') ui.vt0 = performance.now();
  if (s.voice === 'sending') ui.vt0 = performance.now();
  render();
}
function render() {
  const v = view();
  drawCard(cards.ios, v, 'ios');
  drawCard(cards.android, v, 'android');
  dscreen.dataset.screen = v.screen || 'home';
  dscreen.dataset.color = STATES[v.state].color;
  document.documentElement.dataset.cc = STATES[v.state].color;
  const s = step();
  $('.cc-now-word').textContent = STATES[v.state].word;
  $('.cc-step-title').textContent = ui.ring ? (ui.ring === 'ringing' ? 'Pickup → Equal rings you' : 'You’re on the call') : s.label;
  $('.cc-step-note').textContent = ui.ring === 'ringing' ? 'Your phone rings. On Android the card sits between the caller and the system Answer / Decline.' : ui.ring === 'picked' ? 'Once you’re on the call, the card only keeps what you missed.' : s.note;
  stepsEl.querySelectorAll('[data-s]').forEach((b) => b.setAttribute('aria-current', String(+b.dataset.s === stepI)));
  lastLive.clear();
}

/* ───────── live values: call clock, recording, countdowns ───────── */
const lastLive = new Map();
function setLive(k, val) {
  if (lastLive.get(k) === val) return;
  lastLive.set(k, val);
  document.querySelectorAll(`[data-live="${k}"]`).forEach((n) => (n.textContent = val));
}
function tick(now) {
  const s = step();
  const v = view();
  const t = elapsed();
  setLive('clock', v.state === 'ended' ? mss(s.clock) : mmss(s.clock + t));
  if (v.voice === 'rec') {
    const vt = (now - (ui.vt0 || now)) / 1000;
    setLive('rec', `Listening · ${mss(vt)}`);
    const w = call.reply.split(' ');
    const k = Math.min(w.length, Math.floor(vt * 2.6) + 1);
    setLive('said', w.slice(0, Math.max(0, k - 3)).join(' ') + (k > 3 ? ' ' : ''));
    setLive('saidNew', w.slice(Math.max(0, k - 3), k).join(' '));
    // a scripted recording sends itself after a while, as if you let go
    if (s.voice === 'rec' && ui.voice === undefined && vt > 4.2) { ui.voice = 'sending'; ui.vt0 = now; render(); }
  }
  if (v.voice === 'sending') {
    const left = 3 - (now - ui.vt0) / 1000;
    setLive('cd', String(Math.max(1, Math.ceil(left))));
    document.querySelectorAll('.cc-voice.sending .cc-bar').forEach((b) => (b.style.transform = `scaleX(${Math.min(1, 1 - left / 3)})`));
    if (left <= 0) { ui.voice = 'sent'; ui.vt0 = now; render(); }
  }
  if (v.voice === 'sent' && now - ui.vt0 > 2200 && ui.voice === 'sent') { ui.voice = null; render(); }
  // nudge undo windows: 5 s, then done
  if (ui.nudgeT) for (const i in ui.nudgeT) {
    const left = 5 - (now - ui.nudgeT[i]) / 1000;
    document.querySelectorAll(`.cc-nudge.sent[data-i="${i}"] .cc-bar`).forEach((b) => (b.style.transform = `scaleX(${Math.min(1, 1 - left / 5)})`));
    if (left <= 0) { delete ui.nudgeT[i]; ui.nudge[i] = 'done'; render(); }
  }
  if (ui.ring === 'ringing' && now - ui.ringT > 4500) { ui.ring = 'picked'; render(); }
  if (playing && t * 1000 > STEP_MS && !ui.touched) {
    if (stepI < call.steps.length - 1) go(stepI + 1); else setPlaying(false);
  }
  requestAnimationFrame(tick);
}

/* ───────── what you can do on the card ───────── */
function touch() { ui.touched = true; setPlaying(false); }
function onAct(e) {
  const a = e.target.closest('[data-act]'); if (!a) return;
  const act = a.dataset.act;
  if (act === 'mic') return; // handled by pointer events
  e.preventDefault();
  touch();
  const i = a.dataset.i;
  ui.nudge ||= {}; ui.nudgeT ||= {};
  switch (act) {
    case 'nudge': {
      const n = view().nudges[i];
      if (n.confirm && ui.nudge[i] !== 'confirm') { ui.nudge[i] = 'confirm'; break; }
      ui.nudge[i] = 'undo'; ui.nudgeT[i] = performance.now(); break;
    }
    case 'undo': delete ui.nudge[i]; delete ui.nudgeT[i]; break;
    case 'unsend': ui.voice = null; break;
    case 'allow': ui.voice = null; break;
    case 'pickup': {
      const ringI = call.steps.findIndex((s) => s.state === 'ringing');
      if (ringI > stepI) { go(ringI); ui.touched = true; return; }
      ui.ring = 'ringing'; ui.ringT = performance.now(); break;
    }
    default: return; // post-call actions and links: prototype only
  }
  render();
}
document.addEventListener('click', onAct);
/* mic: hold to speak, let go to send. A short tap starts it; tap the stop button to send. */
document.addEventListener('pointerdown', (e) => {
  const b = e.target.closest('[data-act=mic]'); if (!b) return;
  e.preventDefault();
  touch();
  const v = view();
  if (v.voice === 'denied') { ui.voice = null; render(); return; }
  if (v.voice === 'rec') { ui.voice = 'sending'; ui.vt0 = performance.now(); render(); return; }
  ui.voice = 'rec'; ui.vt0 = performance.now(); ui.holdT = performance.now();
  render();
});
document.addEventListener('pointerup', () => {
  if (ui.holdT && ui.voice === 'rec' && performance.now() - ui.holdT > 450) { ui.voice = 'sending'; ui.vt0 = performance.now(); render(); }
  ui.holdT = 0;
});

/* ───────── transport ───────── */
const playBtn = $('.cc-play');
function setPlaying(on) {
  playing = on;
  playBtn.textContent = on ? '❚❚' : '▶';
  playBtn.setAttribute('aria-label', on ? 'Pause' : 'Play');
  if (on) { stepT0 = performance.now(); ui.touched = false; }
}
$('.cc-transport').addEventListener('click', (e) => {
  const b = e.target.closest('[data-t]'); if (!b) return;
  if (b.dataset.t === 'play') { if (!playing && stepI === call.steps.length - 1) go(0); setPlaying(!playing); }
  if (b.dataset.t === 'prev') { setPlaying(false); go(stepI - 1); }
  if (b.dataset.t === 'next') { setPlaying(false); go(stepI + 1); }
});
document.addEventListener('keydown', (e) => {
  if (e.target.closest('input, select, textarea')) return;
  if (e.key === 'ArrowRight') { setPlaying(false); go(stepI + 1); }
  if (e.key === 'ArrowLeft') { setPlaying(false); go(stepI - 1); }
});

/* ───────── typeface switch (shared with the concepts page) ───────── */
const fontBtns = [...document.querySelectorAll('.fontsw button')];
function syncFont() { fontBtns.forEach((b) => b.setAttribute('aria-checked', String(b.dataset.font === (document.documentElement.dataset.font === 'rounded' ? 'rounded' : 'dm')))); }
fontBtns.forEach((b) => b.addEventListener('click', () => {
  if (b.dataset.font === 'rounded') document.documentElement.dataset.font = 'rounded'; else delete document.documentElement.dataset.font;
  try { localStorage.setItem('diverse-font', b.dataset.font); } catch (e) {}
  syncFont();
}));
syncFont();

setCall(0);
fit();
setPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches);
requestAnimationFrame(tick);
