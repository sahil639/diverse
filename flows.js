/* Call and message flows: renders each Figma state on two iPhones (Locked · Lock Screen, Unlocked) from flows-data.js */
(() => {
  const FLOWS = window.FLOWS;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const TIER = { silent: 'Silent', soft: 'Soft sound', alert: 'Alert', new: 'New design', notification: 'Notification', 'live-activity': 'Live Activity' };
  const TIER_NOTE = { silent: 'no sound', soft: 'one soft sound', alert: 'full sound', new: 'new frame', notification: 'without a Live Activity', 'live-activity': 'with a Live Activity' };

  const IMG = {
    phone: 'assets/flows/phone-avatar.webp',
    logoIc: 'assets/flows/logo-icon.svg',
    logoLime: 'assets/flows/logo-icon-lime.svg',
    logoWd: 'assets/flows/logo-word.svg',
    glow: 'assets/flows/glow.svg',
    call: 'assets/flows/phone-enabled.svg',
    app: 'assets/flows/equal-app.svg',
  };
  const photo = (name) => (FLOWS.photos && FLOWS.photos[name]) || null;

  const statusIcons = `<svg viewBox="0 0 16 12" style="width:16px"><path d="M8 2.6c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .8 10.4 10.4 0 0 0 .8 3.7L2 5a8.6 8.6 0 0 1 6-2.4zm0 3.6c1.3 0 2.5.5 3.5 1.3l1.2-1.3A6.9 6.9 0 0 0 8 4.4a6.9 6.9 0 0 0-4.7 1.8l1.2 1.3c1-.8 2.2-1.3 3.5-1.3zm0 3.5L9.9 8a3 3 0 0 0-3.8 0z"/></svg>
    <svg viewBox="0 0 27 12" style="width:27px"><rect x="0.5" y="0.5" width="23" height="11" rx="3.5" fill="none" stroke="#fff" stroke-opacity=".4"/><rect x="2" y="2" width="17" height="8" rx="2"/><rect x="24.5" y="4" width="1.8" height="4" rx=".9" fill-opacity=".4"/></svg>`;
  const darkIcons = statusIcons.replace(/#fff/g, '#111').replace('<svg viewBox="0 0 16 12" style="width:16px">', '<svg viewBox="0 0 16 12" style="width:16px;fill:#111">').replace('<svg viewBox="0 0 27 12" style="width:27px">', '<svg viewBox="0 0 27 12" style="width:27px;fill:#111">');

  /* ── pieces ── */
  function avatar(a, cls = 'la-av') {
    a = a || '';
    if (a.startsWith('photo:')) {
      const src = photo(a.slice(6));
      if (src) return `<span class="${cls} photo${/gradcap/.test(src) ? ' art' : ''}"><img src="${src}" alt="" />${a === 'photo:rahul' ? '<i class="bd"></i>' : ''}</span>`;
      return `<span class="${cls} ini">${esc(a.slice(6, 7).toUpperCase())}</span>`;
    }
    if (a.startsWith('initials:')) return `<span class="${cls} ini">${esc(a.slice(9))}</span>`;
    if (a === 'equal') return `<span class="${cls} eq"><img src="${IMG.logoLime}" alt="" /></span>`;
    return `<span class="${cls}"><img src="${IMG.phone}" alt="" /></span>`;
  }
  const tone = (t) => (/amber|orange|yellow/i.test(t || '') ? 'amber' : /red/i.test(t || '') ? 'red' : /grey|gray|muted|dim/i.test(t || '') ? 'grey' : /lime|green/i.test(t || '') ? 'lime' : /white/i.test(t || '') ? 'white' : '');
  const icon = (name) => (/refresh/i.test(name || '') ? '<img src="assets/flows/refresh.svg" alt="" />' : /phone|call|takeover|pick/i.test(name || '') ? `<img src="${IMG.call}" alt="" />` : '');

  const SVG = {
    phone: '<svg class="gi" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    mic: '<svg class="gi" viewBox="0 0 24 24"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/></svg>',
    refresh: '<svg class="gi" viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-2.6-6.4M21 3v6h-6"/></svg>',
  };
  SVG.spark = '<svg class="gi" viewBox="0 0 24 24"><path d="M12 3.5l1.6 4.4 4.4 1.6-4.4 1.6L12 15.5l-1.6-4.4L6 9.5l4.4-1.6z"/></svg>';
  SVG.check = '<svg class="gi" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  SVG.stop = '<svg class="gi" viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="2.5" fill="currentColor" stroke="none"/></svg>';
  /* contextual actions: what Equal suggests you tell the caller right now, from the call so far. iOS shows the first; Android stacks them */
  const NUDGES = {
    'incoming:picks-up-unknown-memory': ['Ask them to text me instead'],
    'incoming:picks-up-saved-declined': ['I’ll call back in 10 minutes', 'Ask what it’s about'],
    'incoming:in-progress-reason-found': ['Not interested, thanks', 'Remove my number'],
    'incoming:patch-rejected-failed': ['Ask them to email the details', 'Not interested, thanks'],
    'incoming:muted': ['Not interested, thanks', 'Unmute this caller'],
    'incoming:picks-up-urgent': ['Tell her I’ll call right back', 'Ask which appointment'],
    'incoming:instruction-applied': ['Ask for a photo of the parcel', { text: 'Leave it with the watchman', done: true }],
    'outgoing:needs-decision': ['Okay to pay the ₹300 fee', 'Ask them to waive the fee'],
    'outgoing:in-progress-answered': ['Ask for an earlier slot'],
    'outgoing:patch-rejected-or-failed': ['Keep looking for a slot'],
  };
  const nudgesFor = (st) => (NUDGES[`${flowKey}:${st && st.id}`] || []).map((n) => (typeof n === 'string' ? { text: n } : n));
  let plat = 'ios';
  const gicon = (name) => (/refresh|retry/i.test(name || '') ? SVG.refresh : /voice|instruct|mic|speak/i.test(name || '') ? SVG.mic : /phone|call|takeover|pick/i.test(name || '') ? SVG.phone : '');
  function btn(b, st, only) {
    const to = linkFor(st, b.label);
    const s = b.style || '';
    const kind = /link|text/i.test(s) ? ' l' : /red/i.test(s) ? ' r' : /dark|grey|secondary|ghost|outline-white/i.test(s) ? '' : ' p';
    return `<button type="button" class="gl-key${kind}${only || kind === ' p' ? ' grow' : ''}"${to ? ` data-to="${to}"` : ''}>${gicon(b.icon || b.label)}<span>${esc(b.label)}</span></button>`;
  }

  function card(v, st) {
    const g = tone(v.glow || v.statusTone || v.badgeTone);
    const dots = '<span class="gl-dots"><i></i><i></i><i></i><i></i><i></i><i></i></span>';
    const chip = v.chip ? `<span class="gl-chip ${tone(v.chipTone)}">${esc(v.chip)}</span>` : '';
    const badge = v.badge ? `<span class="gl-tag ${tone(v.badgeTone || v.statusTone)}">${esc(v.badge)}</span>` : '';
    const timer = v.timer ? `<span class="gl-time">${esc(v.timer)}</span>` : '';
    const bs = v.buttons || [];
    const live = bs.some((b) => /takeover|pick ?up/i.test(b.label || '')), stale = bs.some((b) => /refresh/i.test(b.label || ''));
    const acts = live || stale ? liveActs(st, stale) : (bs.length ? `<div class="gl-row">${bs.map((b) => btn(b, st, bs.length === 1)).join('')}</div>` : '');
    return `<div class="la gl${plat === 'android' ? ' gl-a' : ''}" data-tone="${g}">
      <span class="gl-glow"></span>
      <div class="gl-head">${dots}<span class="gl-name">${esc(v.name || '')}</span>${chip}<span class="gl-right">${badge}${timer}</span></div>
      ${v.status ? `<p class="gl-sum ${tone(v.statusTone)}">${esc(v.status)}</p>` : ''}
      ${v.body ? `<p class="gl-body">${esc(v.body)}</p>` : ''}
      ${acts}
      ${foot(v.footer || v.foot)}
    </div>`;
  }

  /* every live call card carries the same three things: Pick up (join the call), Instruct via voice (hold the mic and tell Equal),
     and the contextual action Equal suggests. Stale cards add Refresh. Pick up is a dark key, the mic the green one */
  function liveActs(st, stale) {
    const to = linkFor(st, 'takeover') || linkFor(st, 'pick');
    const nudges = nudgesFor(st);
    const pick = (label) => `<button type="button" class="gl-key pk${label ? '' : ' ic'}" data-act="pickup"${to ? ` data-to="${to}"` : ''} aria-label="Pick up">${SVG.phone}${label ? '<span>Pick up</span>' : ''}</button>`;
    const mic = (label) => `<button type="button" class="gl-key p mic${label ? ' grow' : ' ic'}" data-act="mic" aria-label="Instruct via voice">${SVG.mic}${label ? '<span>Instruct via voice</span>' : ''}</button>`;
    const nudge = (n, i) => `<button type="button" class="gl-key nudge${n.done ? ' done' : ''}" data-act="nudge" data-i="${i}">${n.done ? SVG.check : SVG.spark}<span>${esc(n.text)}</span></button>`;
    const refresh = `<button type="button" class="gl-key grow" data-act="refresh"${linkFor(st, 'refresh') ? ` data-to="${linkFor(st, 'refresh')}"` : ''}>${SVG.refresh}<span>Refresh</span></button>`;
    if (plat === 'android') {
      const stack = nudges.length ? `<div class="gl-stack">${nudges.map(nudge).join('')}</div>` : '';
      return `${stack}<div class="gl-row">${stale ? refresh + pick() + mic() : pick(true) + mic(true)}</div>`;
    }
    const i = Math.max(0, nudges.findIndex((n) => !n.done));
    const mid = stale ? refresh : nudges.length ? nudge(nudges[i], i).replace('gl-key nudge', 'gl-key nudge grow') : '';
    return `<div class="gl-row">${mid ? pick() + mid + mic() : pick() + mic(true)}</div>`;
  }

  function foot(f) {
    if (!f) return '';
    const text = typeof f === 'string' ? f : f.text;
    if (!text) return '';
    const on = /ongoing|lime/i.test(typeof f === 'string' ? f : `${f.color || ''} ${text}`);
    return `<div class="la-foot gl-foot${on ? ' on' : ''}"><span>${esc(text)}</span><img src="assets/flows/indicator-${on ? 'ongoing' : 'pending'}.svg" alt="" /></div>`;
  }
  function island(v, st) {
    const t = tone(v.tone);
    if (v.mode === 'expanded') return `<div class="fl-isl expanded" data-tone="${t}">${card({ ...v, ...(v.card || {}) }, st)}</div>`;
    if (v.mode === 'minimal') return `<div class="fl-isl minimal compact" data-tone="${t}"></div>`;
    const lead = v.leading && !/logo|equal/i.test(v.leading) ? `<span class="tr" style="color:#fff">${esc(v.leading)}</span>` : `<img class="ic" src="${IMG.logoLime}" alt="" />`;
    return `<div class="fl-isl compact" data-tone="${t}">${lead}<span class="tr">${esc(v.trailing || '')}</span></div>`;
  }

  function notification(v, light) {
    const a = v.avatar || '';
    const src = a.startsWith('photo:') ? photo(a.slice(6)) : null;
    const face = src ? `<img src="${src}" alt="" />` : a.startsWith('initials:') ? `<span>${esc(a.slice(9))}</span>` : a === 'group' ? '<span></span>' : null;
    const av = face ? `<span class="nt-av">${face}${v.badge === 'none' ? '' : '<i class="bdg"></i>'}</span>` : `<span class="nt-av"><img class="app" src="${IMG.app}" alt="" /></span>`;
    const acts = (v.actions || []).length ? `<div class="nt-acts">${v.actions.map((a) => `<span class="nt-act">${esc(a)}</span>`).join('')}</div>` : '';
    return `<div class="${v.stackCount ? 'nt-stack' : ''}"><div class="nt${light ? ' light' : ''}${v.muted ? ' muted' : ''}">${av}
      <div class="nt-main"><div class="nt-row"><span class="nt-t">${esc(v.title || v.app || 'Equal AI')}</span><span class="nt-time">${esc(v.time || 'now')}</span></div>
      <div class="nt-b">${esc(v.body)}</div>${acts}</div>${v.thumbnail && photo(v.thumbnail) ? `<img class="nt-thumb" src="${photo(v.thumbnail)}" alt="" />` : ''}</div></div>`;
  }

  function menu(v) {
    const sug = (v.suggestions || []).length ? `<div class="sg"><span class="sg-k">${esc(v.suggestionsLabel || 'Equal suggests')}</span><div class="sg-row">${v.suggestions.map((s) => `<span class="sg-pill">${esc(s)}</span>`).join('')}</div></div>` : '';
    return `${sug}${(v.items || []).length ? `<div class="mn">${v.items.map((i) => `<div>${esc(i)}</div>`).join('')}</div>` : ''}`;
  }
  function reply(v) {
    const sug = (v.suggestions || []).length ? `<div class="sg-row">${v.suggestions.map((s) => `<span class="sg-pill">${esc(s)}</span>`).join('')}</div>` : '';
    return `${sug}<div class="rp"><span>${esc(v.text || '')}</span><i>↑</i></div>`;
  }
  const KB = `<div class="kb"><div>${'qwertyuiop'.split('').map((k) => `<span>${k}</span>`).join('')}</div><div>${'asdfghjkl'.split('').map((k) => `<span>${k}</span>`).join('')}</div><div><span class="m">⇧</span>${'zxcvbnm'.split('').map((k) => `<span>${k}</span>`).join('')}<span class="m">⌫</span></div><div><span class="m">123</span><span class="w">space</span><span class="m">return</span></div></div>`;
  const APKB = `<div class="ap-kb"><div>${'qwertyuiop'.split('').map(() => '<span></span>').join('')}</div><div>${'asdfghjkl'.split('').map(() => '<span></span>').join('')}</div><div>${'zxcvbnm'.split('').map(() => '<span></span>').join('')}</div><div><span class="w"></span></div></div>`;

  function screen(v) {
    const els = v.elements || [];
    const head = els.find((e) => e.type === 'header');
    const h1 = els.find((e) => e.type === 'title');
    const overlay = [];
    let body = '', bottom = '';
    for (const e of els) {
      if (e.type === 'bubble') body += `<div class="ap-bub${e.side === 'out' ? ' out' : ''}">${esc(e.text)}</div>`;
      else if (e.type === 'chip') body += `<div class="ap-chip${/new|green/i.test(e.style || '') ? ' green' : ''}">${esc(e.text)}</div>`;
      else if (e.type === 'newmsg') body += `<div class="ap-newmsg">${esc(e.text)}</div>`;
      else if (e.type === 'row') body += `<div class="ap-row${e.unread ? ' unread' : ''}"><span class="av">${e.photo && photo(e.photo) ? `<img src="${photo(e.photo)}" alt="" /><i class="bd"></i>` : ''}</span><span class="tx"><b>${esc(e.title)}</b><span>${esc(e.body)}</span></span><span class="mt">${esc(e.time || '')}${e.unread ? `<i>${esc(e.unread)}</i>` : '<i style="visibility:hidden">0</i>'}</span></div>`;
      else if (e.type === 'suggestions') bottom += `<div class="ap-sugg"><span class="k">${esc(e.label || 'Equal suggests')}</span>${(e.items || []).map((s, i) => `<span class="${i ? '' : 'hi'}">${esc(s)}</span>`).join('')}</div>`;
      else if (e.type === 'input') bottom += `<div class="ap-input">${esc(e.placeholder || e.text || 'Message')}</div>`;
      else if (e.type === 'keyboard') bottom += APKB;
      else if (e.type === 'banner') overlay.push(`<div class="ap-banner${e.expanded ? ' open' : ''}"><span class="av">${e.photo && photo(e.photo) ? `<img src="${photo(e.photo)}" alt="" /><i class="bd"></i>` : ''}</span><span class="tx"><b>${esc(e.title)}</b><span>${esc(e.body)}</span></span>${e.action ? `<span class="ac">${esc(e.action)}</span>` : ''}</div>`);
      else if (e.type === 'sheet') overlay.push(`<div class="ap-scrim"></div><div class="ap-sheet"><b>${esc(e.title)}</b><p>${esc(e.body)}</p><span class="pri">${esc(e.primary)}</span>${e.secondary ? `<span class="sec">${esc(e.secondary)}</span>` : ''}</div>`);
      else if (e.type === 'text') body += `<div class="ap-chip">${esc(e.text)}</div>`;
    }
    const dark = v.theme === 'dark';
    const headHTML = head ? `<div class="ap-head"><span class="back">‹</span><span class="av">${head.photo && photo(head.photo) ? `<img src="${photo(head.photo)}" alt="" />${head.badge ? '<i class="bd"></i>' : ''}` : ''}</span><b>${esc(head.text)}</b></div>` : '';
    return `<div class="ap${dark ? ' dark' : ''}"><div class="ap-status"><span>${esc(v.time || '9:41')}</span><span class="icons" style="display:flex;gap:6px">${dark ? statusIcons : darkIcons}</span></div>
      ${headHTML}${h1 ? `<div class="ap-h1">${esc(h1.text)}</div>` : ''}<div class="ap-body">${body}</div>${bottom}${overlay.join('')}</div>`;
  }

  function visualHTML(v, st, ctx) {
    switch (v.kind) {
      case 'card': return card(v, st);
      case 'notification': return notification(v, ctx === 'light');
      case 'menu': return menu(v);
      case 'reply': return reply(v);
      case 'other': return '';
      default: return '';
    }
  }

  /* ── phones ── */
  const HOME_APPS = [['Messages', 'apps/whatsapp-icon.svg'], ['Maps', 'apps/google-maps.svg'], ['Photos', 'apps/google-photos.svg'], ['Calendar', 'apps/google-calendar.svg'],
    ['Gmail', 'apps/gmail.svg'], ['YouTube', 'apps/youtube-icon.svg'], ['Spotify', 'apps/spotify-icon.svg'], ['Equal AI', 'equal']];
  function homeScreen(badge) {
    const ico = ([n, s]) => `<span class="hs-app"><span class="hs-ico${s === 'equal' ? ' eq' : ''}"><img src="${s === 'equal' ? IMG.app : 'assets/' + s.replace('gmail', 'google-gmail')}" alt="" />${s === 'equal' && badge ? `<b>${esc(badge)}</b>` : ''}</span>${esc(n)}</span>`;
    return `<div class="hs"><div class="hs-grid">${HOME_APPS.map(ico).join('')}</div></div>
      <div class="hs-dock">${[['', 'apps/google-icon.svg'], ['', 'apps/chrome.svg'], ['', 'apps/google-play-icon.svg'], ['', 'equal']].map(([, s]) => `<span class="hs-ico${s === 'equal' ? ' eq' : ''}"><img src="${s === 'equal' ? IMG.app : 'assets/' + s}" alt="" /></span>`).join('')}</div>`;
  }
  const shell = (inner) => `<div class="phone"><img class="dev-img" src="assets/mock-iphone.webp" alt="" /><div class="screen">${inner}<div class="home-ind"></div></div></div>`;
  const status = (t = '9:41') => `<div class="status"><span class="clock">${esc(t)}</span><span class="icons">${statusIcons}</span></div>`;

  function lockPhone(vs, st, empty) {
    const parts = vs.map((v) => visualHTML(v, st));
    const kb = vs.some((v) => v.kind === 'reply' && v.keyboard);
    const joined = parts.map((h, i) => (i && vs[i].kind === 'card' && vs[i - 1].kind === 'card' ? (vs[i].seq ? '<span class="fl-or">then ↓</span>' : '<span class="fl-or">or</span>') : '') + h).join('');
    const stack = parts.length ? `<div class="fl-stack${kb ? ' top' : ''}${vs.filter((v) => v.kind === 'card').length > 1 ? ' two' : ''}" ${kb ? 'style="top:300px"' : ''}>${joined}</div>` : (empty ? `<div class="fl-empty">${esc(empty)}</div>` : '');
    const blur = vs.some((v) => v.kind === 'menu' || v.kind === 'reply');
    return shell(`<div class="wall"></div>${status()}${blur ? '' : `<svg class="lock-icon" viewBox="0 0 14 18"><path d="M3 7V5a4 4 0 1 1 8 0v2h.5A1.5 1.5 0 0 1 13 8.5v7.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 1 16V8.5A1.5 1.5 0 0 1 2.5 7zm1.8 0h4.4V5a2.2 2.2 0 0 0-4.4 0z"/></svg>
      <div class="lock-time"><div class="date">Thursday 11 December</div><div class="time">9:41</div></div>`}
      ${stack}${kb ? KB : `<div class="lock-btns"><span><svg viewBox="0 0 24 24"><path d="M8 2h8v4l-2 3v12a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V9L8 6z M12 13v2"/></svg></span><span><svg viewBox="0 0 24 24"><path d="M4 8.5A1.5 1.5 0 0 1 5.5 7H8l1.5-2h5L16 7h2.5A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.2"/></svg></span></div>`}`)
      .replace('<div class="screen">', `<div class="screen${blur ? ' fl-blur' : ''}">`);
  }

  function openPhone(vs, st, empty, badge) {
    const scr = vs.find((v) => v.kind === 'screen');
    if (scr) return shell(screen(scr));
    const isls = vs.filter((v) => v.kind === 'island');
    const isl = isls.filter((v) => v.mode === 'expanded').slice(0, 1).concat(isls.some((v) => v.mode === 'expanded') ? [] : isls.slice(0, 1));
    const rest = vs.filter((v) => v.kind !== 'island' && v.kind !== 'badge');
    const kb = rest.some((v) => v.kind === 'reply' && v.keyboard);
    const top = rest.length ? `<div class="fl-stack top">${rest.map((v) => visualHTML(v, st)).join(rest.length > 1 && rest.every((v) => v.kind === 'card') ? '<span class="fl-or">or</span>' : '')}</div>` : '';
    const note = !isl.length && !rest.length && empty ? `<div class="fl-empty">${esc(empty)}</div>` : '';
    return shell(`<div class="wall"></div>${isl.length ? '' : status()}${homeScreen(badge)}${isl.map((v) => island(v, st)).join('')}${top}${note}${kb ? KB : ''}`);
  }

  /* ── Android (Pixel): the Live Activity becomes a Live Update. Lock screen: the card pinned on top of the notifications.
     Unlocked: the compact island becomes a status-bar chip; the expanded island and banners drop in as heads-up cards. ── */
  const DROID_APPS = [['Play Store', 'google-play-icon'], ['YouTube', 'youtube-icon'], ['Maps', 'google-maps'], ['Gmail', 'google-gmail'], ['Calendar', 'google-calendar']];
  const DROID_DOCK = ['whatsapp-icon', 'chrome', 'google-photos', 'spotify-icon', 'equal'];
  const dIcons = `<span class="fd-icons"><svg viewBox="0 0 16 16"><path fill="currentColor" d="M8 13.5 15.2 4.3A11.6 11.6 0 0 0 8 1.8 11.6 11.6 0 0 0 .8 4.3z"/></svg><svg viewBox="0 0 16 16"><path fill="currentColor" d="M14.5 1.5v13h-13z"/></svg><svg viewBox="0 0 10 16" class="bat"><rect x="1" y="2" width="8" height="13" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="2.4" y="6" width="5.2" height="7.6" rx=".6" fill="currentColor"/></svg></span>`;
  const dShell = (inner, cls = '') => `<div class="fd"><img class="fd-frame" src="assets/mock-pixel.webp" alt="" /><div class="fd-scr ${cls}"><div class="fd-wall"></div>${inner}<i class="fd-cam"></i><i class="fd-nav"></i></div></div>`;
  const dStatus = (chip = '') => `<div class="fd-st"><span>9:41</span>${chip}${dIcons}</div>`;
  function dChip(v) {
    if (!v) return '';
    const t = tone(v.tone);
    if (v.mode === 'minimal') return `<span class="fd-chip" data-tone="${t}"><img src="${IMG.logoLime}" alt="" /></span>`;
    const text = /logo|equal/i.test(v.trailing || '') ? '' : (v.trailing || '');
    return `<span class="fd-chip" data-tone="${t}"><img src="${IMG.logoLime}" alt="" />${text ? `<b>${esc(text)}</b>` : ''}</span>`;
  }
  function droidLock(vs, st, empty) {
    const parts = vs.map((v, i) => (i && v.kind === 'card' && vs[i - 1].kind === 'card' ? `<span class="fl-or">${v.seq ? 'then ↓' : 'or'}</span>` : '') + visualHTML(v, st));
    const kb = vs.some((v) => v.kind === 'reply' && v.keyboard);
    const body = parts.length ? `<div class="fd-stack">${parts.join('')}</div>` : (empty ? `<div class="fl-empty">${esc(empty)}</div>` : '');
    return dShell(`${dStatus()}<div class="fd-lock"><div class="fd-date">Thu, 11 Dec</div><div class="fd-time">9:41</div></div>${body}${kb ? KB : '<div class="fd-lockb"><span></span><span></span></div>'}`, 'lock');
  }
  function droidOpen(vs, st, empty, badge) {
    const scr = vs.find((v) => v.kind === 'screen');
    if (scr) return dShell(screen(scr), 'app');
    const isls = vs.filter((v) => v.kind === 'island');
    const exp = isls.find((v) => v.mode === 'expanded');
    const chipV = isls.find((v) => v.mode !== 'expanded') || exp;
    const rest = vs.filter((v) => v.kind !== 'island' && v.kind !== 'badge');
    const heads = (exp ? [{ ...exp, ...(exp.card || {}), kind: 'card' }] : []).concat(rest);
    const kb = rest.some((v) => v.kind === 'reply' && v.keyboard);
    const top = heads.length ? `<div class="fd-stack top">${heads.map((v) => visualHTML(v, st)).join('')}</div>` : '';
    const note = !chipV && !heads.length && empty ? `<div class="fl-empty">${esc(empty)}</div>` : '';
    const home = `<div class="fd-home"><div class="fd-glance"><b>Thursday, Dec 11</b><span>24°C</span></div>
      <div class="fd-apps">${DROID_APPS.map(([n, f]) => `<span class="fd-app"><i><img src="assets/apps/${f}.svg" alt="" /></i><b>${n}</b></span>`).join('')}</div>
      <div class="fd-dock">${DROID_DOCK.map((f) => `<span class="fd-app"><i${f === 'equal' ? ' class="eq"' : ''}><img src="${f === 'equal' ? IMG.app : `assets/apps/${f}.svg`}" alt="" />${f === 'equal' && badge ? `<em>${esc(badge)}</em>` : ''}</i></span>`).join('')}</div>
      <div class="fd-search"><img src="assets/apps/google-icon.svg" alt="" /></div></div>`;
    return dShell(`${dStatus(dChip(chipV))}${home}${top}${note}${kb ? KB : ''}`);
  }

  /* where each visual goes: the Locked phone or the Unlocked one */
  function split(st) {
    const lock = [], open = [];
    let lockNote = '', openNote = '', badge = null;
    for (const v of st.visuals || []) {
      const l = (v.label || '').toLowerCase();
      if (v.kind === 'badge') { badge = (v.apps || []).find((a) => /equal/i.test(a.name))?.badge ?? (v.apps || [])[0]?.badge; open.push(v); continue; }
      if (v.kind === 'other') { if (/unlock|island|app/.test(l)) openNote = v.description; else lockNote = v.description; continue; }
      if (v.kind === 'island' || v.kind === 'screen' || /unlock|dynamic island|in the app|inside/.test(l)) open.push(v);
      else lock.push(v);
    }
    // a notification with no unlocked visual shows as a banner there too, unless the captions say it doesn't
    const caps = (st.captions || []).join(' ').toLowerCase();
    const quietOpen = /unlocked:\s*(nothing|no banner|stays|straight to notification)/.test(caps);
    if (!open.length && !quietOpen) lock.filter((v) => v.kind === 'notification').slice(0, 1).forEach((v) => open.push(v));
    if (!open.length && !openNote) openNote = quietOpen ? (st.captions.find((c) => /^unlocked/i.test(c)) || 'Nothing while unlocked') : 'Nothing while unlocked';
    if (!lock.length && !lockNote) lockNote = (st.captions || []).find((c) => /^locked/i.test(c)) || 'Nothing on the Lock Screen';
    return { lock, open, lockNote, openNote, badge };
  }

  /* ── navigation ── */
  let flowKey = 'incoming', flow, order = [], idx = 0;
  const byId = () => Object.fromEntries(order.map((s) => [s.id, s]));
  function linkFor(st, label) {
    if (!label) return null;
    const lab = label.toLowerCase();
    if (!st) return null;
    const t = (flow.transitions || []).find((x) => x.from === st.id && (x.label || '').toLowerCase().includes(lab));
    return t ? t.to : null;
  }

  function setFlow(k) {
    flowKey = FLOWS[k] ? k : ['incoming', 'outgoing', 'messages'].find((f) => FLOWS[f]); flow = FLOWS[flowKey];
    order = flow.groups.flatMap((g) => g.states.map((s) => ({ ...s, group: g.title })));
    $('#flowSel').value = flowKey;
    [...$('#flowSel').options].forEach((o) => (o.disabled = !FLOWS[o.value]));
    $('#flowIntro').textContent = flow.intro || '';
    $('#flowNav').innerHTML = flow.groups.map((g) => `<section class="fl-grp"><h3>${esc(g.title)}</h3><ol>${g.states.map((s) => `<li><button type="button" class="fl-st" data-id="${s.id}"><i class="fl-tdot ${esc((s.tiers || [])[0] || '')}"></i>${esc(s.title)}</button></li>`).join('')}</ol></section>`).join('');
    const isMsg = flowKey === 'messages';
    const droid = plat === 'android';
    $('#capLock').textContent = isMsg ? 'Locked' : droid ? 'Locked · Live Update on the lock screen' : 'Locked · Lock Screen';
    $('#capOpen').textContent = isMsg ? 'Unlocked' : droid ? 'Unlocked · status-bar chip and heads-up' : 'Unlocked · Dynamic Island';
    document.querySelectorAll('.fl-plat button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.plat === plat)));
  }

  /* a phone only ever shows one card: states with two versions (later in time, or two outcomes) show one, with a switch in the side panel */
  let cv = 0, cvFor = null;
  const cardLabel = (v, i) => v.badge || v.body || (v.timer ? `During the call · ${v.timer}` : `Version ${i + 1}`);
  function show(i) {
    idx = Math.max(0, Math.min(order.length - 1, i));
    const st0 = order[idx];
    if (cvFor !== st0.id) { cv = 0; cvFor = st0.id; }
    const cardsAll = (st0.visuals || []).filter((v) => v.kind === 'card');
    const keep = cardsAll[Math.min(cv, cardsAll.length - 1)];
    const st = cardsAll.length > 1 ? { ...st0, visuals: st0.visuals.filter((v) => v.kind !== 'card' || v === keep) } : st0;
    const { lock, open, lockNote, openNote, badge } = split(st);
    const droid = plat === 'android';
    $('#lockPhone').innerHTML = droid ? droidLock(lock, st, lockNote) : lockPhone(lock, st, lockNote);
    $('#openPhone').innerHTML = droid ? droidOpen(open, st, openNote, badge) : openPhone(open, st, openNote, badge);
    const liveCard = (st.visuals || []).some((v) => (v.kind === 'card' || (v.kind === 'island' && v.mode === 'expanded')) && [...(v.buttons || []), ...((v.card || {}).buttons || [])].some((b) => /takeover|refresh/i.test(b.label || '')));
    const ns = nudgesFor(st);
    document.querySelectorAll('.fl-st').forEach((b) => b.setAttribute('aria-current', b.dataset.id === st.id ? 'true' : 'false'));
    const cur = document.querySelector('.fl-st[aria-current="true"]'); if (cur) cur.scrollIntoView({ block: 'nearest' });
    const map = byId();
    const nexts = (flow.transitions || []).filter((t) => t.from === st.id && map[t.to]);
    const prevs = (flow.transitions || []).filter((t) => t.to === st.id && map[t.from]);
    $('#detail').innerHTML = `
      <span class="fl-grpname">${esc(st.group)}</span>
      <h2 class="fl-title">${esc(st.title)}</h2>
      ${(st.tiers || []).length ? `<div class="fl-tiers">${st.tiers.map((t) => `<span class="tier ${t}">${TIER[t] || t}</span>`).join('')}</div>` : ''}
      ${st.desc ? `<p class="fl-desc">${esc(st.desc)}</p>` : ''}
      ${cardsAll.length > 1 ? `<span class="fx-k">${cardsAll.some((v) => v.seq) ? 'The card, over time' : 'The card, two possible outcomes'}</span><div class="fl-cv">${cardsAll.map((v, n) => `<button type="button" data-cv="${n}" aria-pressed="${n === cardsAll.indexOf(keep)}">${esc(cardLabel(v, n))}</button>`).join('')}</div>` : ''}
      ${liveCard ? `<span class="fx-k">On the card</span><ul class="fl-acts">
        <li><b>Pick up</b> joins you to the call; Equal steps out.</li>
        <li><b>Instruct via voice</b>: tap the mic and tell Equal what to say. The card turns blue while it listens, then confirms it was sent.</li>
        ${ns.length ? `<li><b>Equal suggests</b> ${ns.map((n) => `“${esc(n.text)}”${n.done ? ' (used)' : ''}`).join(', ')}. ${droid ? 'Android stacks every suggestion.' : 'iOS has room for one; the rest wait their turn.'}</li>` : '<li><b>No suggestion yet</b>: Equal adds one as soon as it knows what the call is about.</li>'}
      </ul>` : ''}
      ${(st.captions || []).length ? `<ul class="fl-capts">${st.captions.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
      ${nexts.length ? `<span class="fx-k">What happens next</span><div class="fl-next">${nexts.map((t) => `<button type="button" class="fx-go" data-to="${t.to}"><small>${esc(t.label || 'Then')}</small><span>${esc(map[t.to].title)}</span></button>`).join('')}</div>` : ''}
      ${prevs.length ? `<span class="fx-k">Comes from</span><div class="fl-next">${prevs.map((t) => `<button type="button" class="fx-go" data-to="${t.from}"><small>${esc(t.label || '')}</small><span>${esc(map[t.from].title)}</span></button>`).join('')}</div>` : ''}
      <div class="fl-legend">${['silent', 'soft', 'alert', 'new'].map((t) => `<span><i class="fl-tdot ${t}"></i>${TIER[t]} · ${TIER_NOTE[t]}</span>`).join('')}</div>
      ${flow.legendNote ? `<p class="fl-note">${esc(flow.legendNote)}</p>` : ''}`;
    $('#stateCount').textContent = `${idx + 1} / ${order.length}`;
    $('#prevBtn').disabled = idx === 0; $('#nextBtn').disabled = idx === order.length - 1;
    try { history.replaceState(null, '', `#${flowKey}/${st.id}${plat === 'android' ? '/android' : ''}`); } catch (e) { /* ignore */ }
    fit();
  }
  const goId = (id) => { const i = order.findIndex((s) => s.id === id); if (i >= 0) show(i); };

  function fit() {
    document.querySelectorAll('.fl-scale').forEach((sc) => {
      const f = sc.parentElement; const s = Math.min(f.clientHeight / 876, f.clientWidth / 417, 1);
      sc.style.transform = `translateX(-50%) scale(${s})`;
    });
  }

  /* the card responds: a suggestion you tap is sent and stays ticked; the mic listens (blue), then confirms */
  function onAct(k) {
    const card = k.closest('.la.gl'); if (!card) return false;
    const act = k.dataset.act;
    if (act === 'nudge' && !k.classList.contains('done')) { k.classList.add('done'); k.querySelector('.gi').outerHTML = SVG.check; k.insertAdjacentHTML('beforeend', '<em>Sent</em>'); return true; }
    if (act === 'mic') {
      const sum = card.querySelector('.gl-sum');
      if (!card.classList.contains('rec')) {
        card.classList.add('rec'); card._tone = card.dataset.tone; card.dataset.tone = 'blue';
        if (sum) { sum._t = sum.textContent; sum.innerHTML = '<span class="gl-you">You:</span> Tell them to leave it with the watchman<i class="gl-caret"></i>'; }
        k.querySelector('.gi').outerHTML = SVG.stop; const l = k.querySelector('span'); if (l) l.textContent = 'Stop and send';
      } else {
        card.classList.remove('rec'); card.dataset.tone = card._tone || '';
        if (sum) sum.innerHTML = `${SVG.check}<span>Sent to Equal. It’ll pass it on.</span>`;
        k.querySelector('.gi').outerHTML = SVG.mic; const l = k.querySelector('span'); if (l) l.textContent = 'Instruct via voice';
        setTimeout(() => { if (sum && sum._t && !card.classList.contains('rec')) sum.textContent = sum._t; }, 2600);
      }
      return true;
    }
    return false;
  }
  document.addEventListener('click', (e) => {
    const k = e.target.closest('[data-act]'); if (k && !k.dataset.to && onAct(k)) return;
    const c = e.target.closest('[data-cv]'); if (c) { cv = +c.dataset.cv; show(idx); return; }
    const pl = e.target.closest('.fl-plat button'); if (pl) { plat = pl.dataset.plat; setFlow(flowKey); show(idx); return; }
    const t = e.target.closest('[data-to]'); if (t) { goId(t.dataset.to); return; }
    const s = e.target.closest('.fl-st'); if (s) goId(s.dataset.id);
  });
  $('#prevBtn').addEventListener('click', () => show(idx - 1));
  $('#nextBtn').addEventListener('click', () => show(idx + 1));
  $('#flowSel').addEventListener('change', (e) => { setFlow(e.target.value); show(0); });
  addEventListener('keydown', (e) => { if (e.target.closest('select')) return; if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); show(idx + 1); } if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); show(idx - 1); } });
  const ro = new ResizeObserver(fit); document.querySelectorAll('.fl-fit').forEach((f) => ro.observe(f)); addEventListener('resize', fit);

  const [hk, hs, hp] = decodeURIComponent(location.hash.slice(1)).split('/');
  if (hp === 'android') plat = 'android';
  setFlow(hk || 'incoming');
  const start = order.findIndex((s) => s.id === hs);
  show(start >= 0 ? start : 0);
  window.__flows = { show, goId, setFlow };
})();
