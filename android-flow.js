/* Android call flow — clickable prototype.
   Source of truth: Figma "Green card on Android" (Incoming call · Android notification flow,
   Outgoing AI call · Android notification flow, Green Card · AI actions). No build step. */
(function () {
  'use strict';

  /* ---------- assets ---------- */
  var AV_RAHUL = 'data:image/png;base64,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';

  var ICON = {
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>',
    hangup: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 9c-1.6 0-3.2.3-4.6.7v3.1c0 .4-.2.7-.6.9-1 .5-1.9 1.1-2.7 1.8-.2.2-.4.3-.7.3s-.5-.1-.7-.3L.3 13.1A1 1 0 0 1 0 12.4c0-.3.1-.5.3-.7A16.9 16.9 0 0 1 12 7c4.5 0 8.6 1.7 11.7 4.7.2.2.3.4.3.7s-.1.5-.3.7l-2.5 2.4c-.2.2-.4.3-.7.3s-.5-.1-.7-.3c-.8-.7-1.7-1.3-2.7-1.8-.3-.2-.6-.5-.6-.9V9.7C15.2 9.3 13.6 9 12 9z"/></svg>',
    chevUp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M6 15l6-6 6 6"/></svg>',
    chevRight: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18 8h-1V6A5 5 0 0 0 7 6v2H6a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM9 6a3 3 0 0 1 6 0v2H9V6z"/></svg>',
    signal: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M2 22h20V2z"/></svg>',
    wifi: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21l11.6-14.5A18.7 18.7 0 0 0 12 2.5 18.7 18.7 0 0 0 .4 6.5L12 21z"/></svg>',
    battery: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="6" width="18" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><rect x="5" y="9" width="12" height="6" rx="1" fill="currentColor"/><rect x="21" y="10" width="2" height="4" rx="1" fill="currentColor"/></svg>',
    torch: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 2h8v4l-2 4v12h-4V10L8 6z"/></svg>',
    finger: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M7 19c1.3-2 2-4.3 2-7a3 3 0 0 1 6 0c0 1 0 2-.2 3"/><path d="M12 12c0 3-.8 5.7-2.3 8"/><path d="M4.9 16.5C5.6 15 6 13.6 6 12a6 6 0 0 1 12 0c0 1.8-.2 3.6-.6 5.2"/><path d="M14.6 20c.3-.7.6-1.5.8-2.3"/></g></svg>',
    camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 3L7.2 5H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.2L15 3H9zm3 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M6 12.5l4 4 8-9"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></g></svg>',
    bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></g></svg>',
    keypad: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><circle cx="6" cy="5" r="1.7"/><circle cx="12" cy="5" r="1.7"/><circle cx="18" cy="5" r="1.7"/><circle cx="6" cy="11" r="1.7"/><circle cx="12" cy="11" r="1.7"/><circle cx="18" cy="11" r="1.7"/><circle cx="6" cy="17" r="1.7"/><circle cx="12" cy="17" r="1.7"/><circle cx="18" cy="17" r="1.7"/><circle cx="12" cy="22" r="1.4"/></g></svg>',
    mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></g></svg>',
    speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>',
    addcall: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="4"/><path d="M2 20c0-3.3 3.1-6 7-6s7 2.7 7 6M19 8v6M16 11h6"/></g></svg>',
    hold: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 5h3v14H7zM14 5h3v14h-3z"/></svg>',
    more: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></g></svg>',
    cloud: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 19a5 5 0 0 1-.6-10A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 10H7z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 7h12l1 14H5L6 7zm3 0a3 3 0 0 1 6 0h-2a1 1 0 0 0-2 0H9z"/></svg>'
  };

  var GLYPH_D = 'M14.56 4C13.1 4 11.89 5.08 11.65 6.51C11.42 5.08 10.21 4 8.75 4C7.29 4 6.08 5.08 5.85 6.51C5.61 5.08 4.4 4 2.94 4C1.31 4 0 5.35 0 7.01C0 8.68 1.31 10.03 2.94 10.03C4.4 10.03 5.61 8.94 5.85 7.52C6.08 8.94 7.29 10.03 8.75 10.03C10.21 10.03 11.42 8.94 11.65 7.52C11.89 8.94 13.1 10.03 14.56 10.03C16.19 10.03 17.5 8.68 17.5 7.01C17.5 5.35 16.19 4 14.56 4Z' +
    'M14.56 13.06C13.1 13.06 11.89 14.15 11.65 15.58C11.42 14.15 10.21 13.06 8.75 13.06C7.29 13.06 6.08 14.15 5.85 15.58C5.61 14.15 4.4 13.06 2.94 13.06C1.31 13.06 0 14.42 0 16.08C0 17.75 1.31 19.1 2.94 19.1C4.4 19.1 5.61 18.01 5.85 16.59C6.08 18.01 7.29 19.1 8.75 19.1C10.21 19.1 11.42 18.01 11.65 16.59C11.89 18.01 13.1 19.1 14.56 19.1C16.19 19.1 17.5 17.75 17.5 16.08C17.5 14.42 16.19 13.06 14.56 13.06Z';
  // Equal glyph: two rows of three joined dots (same shape as the lime logo mark)
  function glyph(cls) {
    return '<svg class="' + (cls || 'glyph') + '" viewBox="0 4 17.5 15.1" aria-hidden="true"><path fill="currentColor" d="' + GLYPH_D + '"/></svg>';
  }

  var LOGO_LIME = '<svg class="eq-logo" viewBox="0 0 72 24" aria-label="equal ai" role="img"><g fill="#BAFF29">' +
    '<path d="M14.56 4C13.1 4 11.89 5.08 11.65 6.51C11.42 5.08 10.21 4 8.75 4C7.29 4 6.08 5.08 5.85 6.51C5.61 5.08 4.4 4 2.94 4C1.31 4 0 5.35 0 7.01C0 8.68 1.31 10.03 2.94 10.03C4.4 10.03 5.61 8.94 5.85 7.52C6.08 8.94 7.29 10.03 8.75 10.03C10.21 10.03 11.42 8.94 11.65 7.52C11.89 8.94 13.1 10.03 14.56 10.03C16.19 10.03 17.5 8.68 17.5 7.01C17.5 5.35 16.19 4 14.56 4Z"/>' +
    '<path d="M14.56 13.06C13.1 13.06 11.89 14.15 11.65 15.58C11.42 14.15 10.21 13.06 8.75 13.06C7.29 13.06 6.08 14.15 5.85 15.58C5.61 14.15 4.4 13.06 2.94 13.06C1.31 13.06 0 14.42 0 16.08C0 17.75 1.31 19.1 2.94 19.1C4.4 19.1 5.61 18.01 5.85 16.59C6.08 18.01 7.29 19.1 8.75 19.1C10.21 19.1 11.42 18.01 11.65 16.59C11.89 18.01 13.1 19.1 14.56 19.1C16.19 19.1 17.5 17.75 17.5 16.08C17.5 14.42 16.19 13.06 14.56 13.06Z"/>' +
    '<path d="M34.92 7.24C32.77 7.24 31.02 9.04 31.02 11.24C31.02 13.44 32.77 15.23 34.92 15.23C36.01 15.23 37 14.77 37.71 14.03V17.94H38.82V11.24C38.82 9.04 37.07 7.24 34.92 7.24ZM34.92 14.09C33.38 14.09 32.13 12.81 32.13 11.24C32.13 9.66 33.38 8.38 34.92 8.38C36.46 8.38 37.71 9.66 37.71 11.24C37.71 12.81 36.46 14.09 34.92 14.09Z"/>' +
    '<path d="M52.1 7.24C49.95 7.24 48.2 9.03 48.2 11.24C48.2 13.44 49.95 15.23 52.1 15.23C53.19 15.23 54.18 14.77 54.89 14.03V15.23H56V11.24C56 9.03 54.25 7.24 52.1 7.24ZM52.1 14.09C50.56 14.09 49.31 12.81 49.31 11.24C49.31 9.66 50.56 8.38 52.1 8.38C53.64 8.38 54.89 9.66 54.89 11.24C54.89 12.81 53.64 14.09 52.1 14.09Z"/>' +
    '<path d="M26.41 7.24C24.26 7.24 22.5 9.04 22.5 11.24C22.5 13.44 24.26 15.23 26.41 15.23C27.45 15.23 28.43 14.82 29.17 14.06L29.56 13.66L28.77 12.85L28.38 13.26C27.85 13.8 27.15 14.09 26.41 14.09C25.06 14.09 23.93 13.11 23.67 11.81H30.31V11.24C30.31 9.04 28.56 7.24 26.41 7.24ZM23.67 10.67C23.93 9.37 25.06 8.38 26.41 8.38C27.75 8.38 28.88 9.37 29.14 10.67H23.67Z"/>' +
    '<path d="M58.49 5.16H57.37V15.23H58.49V5.16Z"/>' +
    '<path d="M46.29 11.24C46.29 12.81 45.04 14.09 43.5 14.09C41.96 14.09 40.71 12.81 40.71 11.24V7.56H39.6V11.24C39.6 13.44 41.35 15.23 43.5 15.23C45.65 15.23 47.4 13.44 47.4 11.24V7.56H46.29V11.24Z"/>' +
    '<path d="M65.37 7.42C63.21 7.42 61.45 9.18 61.45 11.35C61.45 13.51 63.21 15.27 65.37 15.27C66.47 15.27 67.46 14.81 68.17 14.09V15.27H69.29V11.35C69.29 9.18 67.53 7.42 65.37 7.42ZM65.37 14.15C63.82 14.15 62.57 12.89 62.57 11.35C62.57 9.8 63.82 8.54 65.37 8.54C66.92 8.54 68.17 9.8 68.17 11.35C68.17 12.89 66.92 14.15 65.37 14.15Z"/>' +
    '<path d="M71.64 7.76H70.62V15.24H71.64V7.76Z"/>' +
    '<path d="M71.12 7.08C70.94 7.08 70.78 7.02 70.64 6.88C70.51 6.75 70.45 6.59 70.45 6.4C70.45 6.21 70.51 6.05 70.64 5.92C70.78 5.79 70.94 5.72 71.12 5.72C71.32 5.72 71.48 5.79 71.61 5.92C71.74 6.05 71.81 6.21 71.81 6.4C71.81 6.59 71.74 6.75 71.61 6.88C71.48 7.02 71.32 7.08 71.12 7.08Z"/>' +
    '</g></svg>';

  /* ---------- people ---------- */
  var PEOPLE = {
    rahul: { name: 'Rahul', av: 'rahul' },
    unknown: { name: '+91 92182 98120', av: 'equal' },
    mom: { name: 'Mom', av: 'mom' },
    delivery: { name: 'Delivery partner', av: 'delivery' },
    mehta: { name: 'Dr. Mehta’s Clinic', av: 'equal' },
    equal: { name: 'Equal AI', av: 'equal' }
  };

  function avatar(key, size) {
    var p = PEOPLE[key] || PEOPLE.equal;
    var s = 'width:' + size + 'px;height:' + size + 'px';
    if (p.av === 'rahul') {
      return '<span class="av" style="' + s + '"><img src="' + AV_RAHUL + '" alt="" width="' + size + '" height="' + size + '"/>' +
        '<span class="av-badge">' + glyph('glyph') + '</span></span>';
    }
    if (p.av === 'mom') return '<span class="av av-letter" style="' + s + ';background:#c2185b">M</span>';
    if (p.av === 'delivery') return '<span class="av av-letter" style="' + s + ';background:#e8590c">' + ICON.bag + '</span>';
    return '<span class="av av-eq" style="' + s + '">' + glyph('glyph') + '</span>';
  }

  /* ---------- helpers ---------- */
  function fmt(sec) {
    sec = Math.max(0, Math.floor(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function $(id) { return document.getElementById(id); }

  /* ---------- flow data (copy from Figma) ---------- */
  var TK = { t: 'Takeover', primary: true, icon: 'phone', go: 'takeover' }; // resolved per flow

  var STEPS = [
    /* ===== Incoming ===== */
    { id: 'in-before', flow: 'in', col: 'Before call', title: 'Equal answers directly', tags: [],
      desc: 'Unknown numbers, and saved contacts (the default). The phone never rings, so nothing shows yet.',
      lockedCap: 'Nothing on screen. The flow starts at During call.', unlockedCap: 'Nothing on screen. The flow starts at During call.',
      view: 'idle',
      events: [
        { label: 'Equal picks up', sub: 'unknown number', go: 'in-pick-unknown' },
        { label: 'Equal picks up', sub: 'saved contact', go: 'in-pick-saved' },
        { label: 'Equal picks up', sub: 'likely spam or promotional', go: 'in-spam' },
        { label: 'Equal picks up', sub: 'urgent caller', go: 'in-urgent' },
        { label: 'Equal couldn’t answer', sub: 'missed · unknown number', go: 'in-missed-unknown' }
      ] },

    { id: 'in-pick-unknown', flow: 'in', col: 'During call', title: 'Equal picks up · unknown number', tags: ['Silent', 'Notification', 'Live Update'],
      desc: 'First post only: a heads-up with no sound when unlocked; the locked screen lights up with no sound.',
      lockedCap: 'Locked', unlockedCap: 'Unlocked · heads-up, no sound', view: 'notif', unlocked: 'headsup', chip: true, t0: 4, caller: 'unknown', wake: true,
      n: { state: 'Answering', who: 'unknown', text: 'Assistant is handling this call.', timer: true, actions: [TK] },
      events: [{ label: 'Reason found', go: 'in-progress' }, { label: 'Any state, if updates stop', go: 'in-stale' }] },

    { id: 'in-pick-saved', flow: 'in', col: 'During call', title: 'Equal picks up · saved contact', tags: ['Silent', 'Notification', 'Live Update'],
      desc: 'Picked up directly, or after the user declines a contact set to ring first. Same first post as any call: “Assistant is handling this call.”',
      lockedCap: 'Locked', unlockedCap: 'Unlocked · heads-up, no sound', view: 'notif', unlocked: 'headsup', chip: true, t0: 3, caller: 'rahul', wake: true,
      n: { state: 'Answering', who: 'rahul', text: 'Assistant is handling this call.', timer: true, actions: [TK] },
      events: [{ label: 'Reason found', go: 'in-progress' }, { label: 'Any state, if updates stop', go: 'in-stale' }] },

    { id: 'in-progress', flow: 'in', col: 'During call', title: 'In progress · reason found', tags: ['Silent', 'Live Update'],
      desc: 'Every update rewrites the same notification, alert-once: no heads-up, no sound. Takeover and Reply are one pull away.',
      lockedCap: 'Locked', unlockedCap: 'Unlocked · heads-up', view: 'notif', unlocked: 'headsup', chip: true, t0: 18, caller: 'rahul',
      n: { state: 'Ongoing', who: 'rahul', text: 'Rahul is asking about lunch tomorrow.', timer: true,
        actions: [TK, { t: 'Update timing', note: 'Update timing: a reply action. It hands the answer to Equal, and the call stays In progress.' }] },
      events: [
        { label: 'Caller asks for you', go: 'in-asks' },
        { label: 'Promotional', go: 'in-muted' },
        { label: 'Call ends', go: 'in-outcome' },
        { label: 'Call ends', sub: 'outcome needs you', go: 'in-outcome-needs' },
        { label: 'Any state, if updates stop', go: 'in-stale' }
      ] },

    { id: 'in-muted', flow: 'in', col: 'During call', title: 'Muted', tags: ['Silent', 'Notification'],
      desc: 'Matches the user’s rule. Updated in place, no heads-up.',
      lockedCap: 'Locked', unlockedCap: 'Unlocked · in the shade', view: 'notif', unlocked: 'shade', chip: true, t0: 22, caller: 'unknown',
      n: { state: 'Muted', who: 'unknown', text: 'Likely promotional. Call muted based on your preference.', timer: true,
        actions: [TK, { t: 'Unmute', note: 'Unmute: the call keeps running with Equal; only the mute rule is lifted.' }] },
      events: [{ label: 'Any state, if updates stop', go: 'in-stale' }] },

    { id: 'in-asks', flow: 'in', col: 'During call', title: 'Caller asks for you · Equal rings you', tags: ['Ring', 'Green Card'],
      desc: 'The notification updates to “Connecting you…”, then the phone rings. The Green Card says who and why. The ring is the alert.',
      lockedCap: 'Locked · full-screen ring', unlockedCap: 'Unlocked · call heads-up', view: 'ring', t0: 30, caller: 'rahul', alert: 'ring',
      ring: { to: 'rahul', gc: 'Rahul asked for you. Answer to join.', answer: 'in-oncall', decline: 'in-declined' },
      events: [{ label: 'Decline or no answer', go: 'in-declined' }] },

    { id: 'in-takeover', flow: 'in', col: 'During call', title: 'You tap Takeover · Equal rings you', tags: ['Ring', 'Green Card'],
      desc: 'From the notification, the chip or the app. The phone rings and the Green Card confirms what answering does: you take over and Equal steps out.',
      lockedCap: 'Locked · full-screen ring', unlockedCap: 'Unlocked · call heads-up', view: 'ring', t0: 30, jumpCaller: 'unknown', alert: 'ring',
      ring: { to: 'ctx', gc: 'Answer to take over. Equal will step out.', answer: 'in-oncall', decline: 'in-declined' },
      events: [{ label: 'Decline or no answer', go: 'in-declined' }] },

    { id: 'in-declined', flow: 'in', col: 'During call', title: 'You declined, or it couldn’t connect', tags: ['Silent', 'Notification'],
      desc: 'Back to Equal, then back to In progress. Same notification, updated in place, with Takeover to try again.',
      lockedCap: 'Locked', unlockedCap: 'Unlocked · in the shade', view: 'notif', unlocked: 'shade', chip: true, t0: 80, caller: 'rahul',
      n: { state: 'Ongoing', who: 'rahul', text: 'Rahul is asking about lunch tomorrow.', timer: true,
        actions: [TK, { t: 'Say yes to 1 PM', note: 'Say yes to 1 PM: a reply action. Equal answers Rahul; you stay off the call.' },
          { t: 'Ask for 2 PM', note: 'Ask for 2 PM: a reply action. Equal asks Rahul; you stay off the call.' }] },
      events: [{ label: 'Back to In progress ↑', go: 'in-progress' }] },

    { id: 'in-oncall', flow: 'in', col: 'During call', title: 'You’re on the call', tags: ['Green Card'],
      desc: 'The compact Green Card on the in-call screen: what you missed before you joined. The notification reads “You’re on the call now.”',
      lockedCap: 'Locked or unlocked', unlockedCap: 'Locked or unlocked', view: 'incall', t0: 74, jumpCaller: 'rahul', group: 'lunch', gstep: '1 · On the call',
      incall: { end: 'in-ended' },
      events: [{ label: 'Call ends', go: 'in-ended' }] },

    { id: 'in-ended', flow: 'in', col: 'During call', title: 'Call ends · Green Card stays', tags: ['Green Card'],
      desc: 'The card stays ~8 s on the call-ended screen with the full set. Swipe or ✕ to close. Tapping an action does it in place, with Undo. No app, no extra notification.',
      lockedCap: 'Locked or unlocked', unlockedCap: 'Locked or unlocked', view: 'ended', t0: 222, group: 'lunch', gstep: '2 · Call ends → 3 · Tap Add to calendar',
      events: [{ label: 'Card closes', sub: 'after ~8 s', go: 'in-outcome' }] },

    { id: 'in-stale', flow: 'in', col: 'During call', title: 'Updates stop', tags: ['Silent', 'Notification'],
      desc: 'A neutral line instead of a wrong one. At the ttl the notification stops claiming a live call.',
      lockedCap: 'Locked', unlockedCap: 'Unlocked · in the shade', view: 'notif', unlocked: 'shade', chip: true, t0: 160, caller: 'rahul',
      n: { state: 'Ongoing', who: 'rahul', text: 'Assistant is handling this call.', timer: true,
        actions: [TK, { t: 'Refresh', go: 'in-progress' }] },
      events: [{ label: 'Call ends', go: 'in-outcome' }] },

    { id: 'in-spam', flow: 'in', col: 'During call', variant: true, title: 'Equal picks up · likely spam or promotional', tags: ['Silent', 'Notification'],
      desc: 'No heads-up and no wake: it posts on the Updates channel straight to the shade, with no Live Update chip. The outcome lands in chat.',
      lockedCap: 'Locked · the screen stays dark', unlockedCap: 'Unlocked · straight to the shade', view: 'notif', unlocked: 'shade', chip: false, t0: 22, caller: 'unknown',
      n: { state: 'Answering', who: 'unknown', text: 'Likely promotional. Assistant is handling this call.', timer: true,
        actions: [TK, { t: 'Unmute', note: 'Unmute: the call keeps running with Equal; only the mute rule is lifted.' }] },
      events: [] },

    { id: 'in-urgent', flow: 'in', col: 'During call', variant: true, title: 'Equal picks up · urgent caller', tags: ['Alert', 'Notification', 'Live Update'],
      desc: 'The caller says it’s urgent: heads-up with sound, and the locked screen lights up. It breaks through Do Not Disturb only if the user allowed it.',
      lockedCap: 'Locked · lights up with sound', unlockedCap: 'Unlocked · heads-up with sound', view: 'notif', unlocked: 'headsup', chip: true, t0: 4, caller: 'mom', alert: 'alert', wake: true,
      n: { state: 'Urgent', who: 'mom', text: 'Says it’s urgent: about Papa’s appointment.', timer: true, actions: [TK] },
      events: [] },

    { id: 'in-instruction', flow: 'in', col: 'During call', variant: true, title: 'Instruction applied', tags: ['Silent', 'Live Update'],
      desc: 'Equal acted on one of the user’s instructions. Like every update, the line reports what happened on the call, then credits the instruction (“as you asked”). Silent, in place. Takeover stays primary; Edit instruction is the contextual secondary.',
      lockedCap: 'Locked', unlockedCap: 'Unlocked · in the shade, no heads-up', view: 'notif', unlocked: 'shade', chip: true, t0: 18, caller: 'delivery',
      n: { state: 'Ongoing', who: 'delivery', text: 'Order’s at the gate. Equal told them to leave it with the watchman, as you asked.', timer: true,
        actions: [TK, { t: 'Edit instruction', note: 'Edit instruction opens the app.' }] },
      events: [] },

    { id: 'in-outcome', flow: 'in', col: 'After call', title: 'Call ends · outcome', tags: ['Silent', 'Notification'],
      desc: 'Rewritten in place, no heads-up. Actions come from the call: the lunch plan gives Add to calendar and Remind me, then Call back.',
      lockedCap: 'Locked', unlockedCap: 'Unlocked · notification shade', view: 'notif', unlocked: 'shade', chip: false,
      n: { state: 'Call ended', who: 'rahul', text: 'Lunch tomorrow, 1 PM, at the café near your office.', timer: false,
        actions: [{ t: 'Add to calendar', done: 'Added to calendar' }, { t: 'Remind me 12:30', done: 'Reminder set' }, { t: 'Call back', note: 'Call back: you call Rahul yourself.' }] },
      events: [{ label: 'Next day', sub: 'if you tapped Remind me', go: 'in-reminder' }] },

    { id: 'in-outcome-needs', flow: 'in', col: 'After call', title: 'Call ends · outcome needs you', tags: ['Soft', 'Notification'],
      desc: 'When the outcome needs the user (a callback request, time-bound info, or something Equal agreed to), it posts with one soft sound: heads-up when unlocked, the locked screen lights up.',
      lockedCap: 'Locked · lights up, soft sound', unlockedCap: 'Unlocked · heads-up, soft sound', view: 'notif', unlocked: 'headsup', chip: false, alert: 'soft', wake: true,
      n: { state: 'Call ended', who: 'rahul', text: 'Wants a call back before 6 PM.', timer: false,
        actions: [{ t: 'Call back', note: 'Call back: you call Rahul yourself.' }, { t: 'Remind me 5:45', done: 'Reminder set' }, { t: 'Message', note: 'Message opens the app.' }] },
      events: [] },

    { id: 'in-missed-unknown', flow: 'in', col: 'After call', title: 'Missed · unknown number', tags: ['Silent', 'Notification'],
      desc: 'Equal couldn’t answer: no rings left, or the assistant is off. Heads-up with no sound when unlocked.',
      lockedCap: 'Locked', unlockedCap: 'Unlocked · heads-up, no sound', view: 'notif', unlocked: 'headsup', chip: false, wake: true,
      n: { state: 'Missed call', who: 'unknown', text: 'Call ended before assistant could answer.', timer: false,
        actions: [{ t: 'Call back', note: 'Call back: you call the number yourself.' }, { t: 'Message', note: 'Message opens the app.' }, { t: 'Mute caller', done: 'Caller muted' }] },
      events: [] },

    { id: 'in-missed-declined', flow: 'in', col: 'After call', title: 'Missed · the saved contact you declined', tags: ['Alert', 'Notification'],
      desc: 'The user expected Equal to take it, so this alerts: heads-up with sound, and the locked screen lights up.',
      lockedCap: 'Locked · lights up with sound', unlockedCap: 'Unlocked · heads-up with sound', view: 'notif', unlocked: 'headsup', chip: false, alert: 'alert', wake: true,
      n: { state: 'Missed call', who: 'rahul', text: 'You declined, but Equal couldn’t take this call.', timer: false,
        actions: [{ t: 'Call back', note: 'Call back: you call Rahul yourself.' }, { t: 'Message', note: 'Message opens the app.' }] },
      events: [] },

    { id: 'in-reminder', flow: 'in', col: 'After call', title: 'Later · Equal’s reminder', tags: ['Notification'], group: 'lunch', gstep: '4 · Later',
      desc: 'If the user also tapped Remind me, Equal’s reminder arrives as a normal notification with Directions. The chat keeps the record.',
      lockedCap: 'Locked', unlockedCap: 'Unlocked · heads-up', view: 'notif', unlocked: 'headsup', chip: false, wake: true,
      n: { state: 'Reminder', who: 'rahul', title: 'Lunch with Rahul', text: 'Today, 1 PM · café near your office. Leave in 10 minutes.', timer: false,
        actions: [{ t: 'Directions', primary: true, note: 'Directions opens Maps.' }, { t: 'Snooze', note: 'Snooze: the reminder comes back later.' }] },
      events: [] },

    /* ===== Outgoing ===== */
    { id: 'out-scheduled', flow: 'out', col: 'Before call', title: 'Scheduled · 10 minutes out', tags: ['Soft', 'Notification'],
      desc: 'The last easy moment to stop a call going out in the user’s name. Cancel runs in the background; Change time opens the app.',
      lockedCap: 'Locked · lights up, soft sound', unlockedCap: 'Unlocked · heads-up, soft sound', view: 'notif', unlocked: 'headsup', chip: false, alert: 'soft', wake: true,
      n: { state: 'Scheduled', who: 'mehta', text: 'Calling at 11:00 about moving Saturday’s appointment.', timer: false,
        actions: [{ t: 'Cancel call', primary: true, done: 'Call cancelled' }, { t: 'Change time', note: 'Change time opens the app.' }] },
      events: [{ label: 'Equal dials', go: 'out-starting' }, { label: 'Limit reached', sub: 'checked at the reminder', go: 'out-limit' }] },

    { id: 'out-limit', flow: 'out', col: 'Before call', title: 'Limit reached · scheduled calls only', tags: ['Soft', 'Notification'],
      desc: 'Checked when the call is scheduled and again at the reminder, so there’s time to act. Soft, not Alert: it isn’t urgent, and it sits close to an upsell.',
      lockedCap: 'Locked · lights up, soft sound', unlockedCap: 'Unlocked · heads-up, soft sound', view: 'notif', unlocked: 'headsup', chip: false, alert: 'soft', wake: true,
      n: { state: 'Limit reached', who: 'equal', text: 'AI calls used up. Your 30 calls reset on 1 December.', timer: false,
        actions: [{ t: 'See plans', primary: true, note: 'See plans opens the app.' }, { t: 'Call myself', note: 'Call myself opens the dialer.' }] },
      events: [] },

    { id: 'out-immediate', flow: 'out', col: 'Before call', title: 'Immediate call', tags: [],
      desc: 'Started in the app. Nothing shows outside the app while its call screen is open; the notification and chip appear when the user leaves.',
      lockedCap: 'The in-app call screen.', unlockedCap: 'The in-app call screen.', view: 'inapp',
      events: [{ label: 'Equal dials', sub: 'user leaves the app', go: 'out-dialling' }] },

    { id: 'out-starting', flow: 'out', col: 'During call', title: 'Starting now · scheduled', tags: ['Silent', 'Notification', 'Live Update'],
      desc: 'The reminder’s notification turns into the live call. First post shows as a heads-up with no sound.',
      lockedCap: 'Locked', unlockedCap: 'Unlocked · heads-up, no sound', view: 'notif', unlocked: 'headsup', chip: true, t0: 0,
      n: { state: 'Calling', who: 'mehta', text: 'Calling now. Tap to follow the call.', timer: true, actions: [TK] },
      events: [{ label: 'Equal dials', go: 'out-dialling' }] },

    { id: 'out-dialling', flow: 'out', col: 'During call', title: 'Dialling', tags: ['Silent', 'Live Update'],
      desc: 'Silent. For an immediate call the user just tapped Call, so there’s no heads-up; the chip appears when they leave the app.',
      lockedCap: 'Locked', unlockedCap: 'Unlocked · chip only · No heads-up. The chip carries the call.', view: 'notif', unlocked: 'chip', chip: true, t0: 2,
      n: { state: 'Dialling', who: 'mehta', text: 'Calling Dr. Mehta’s Clinic…', timer: true, actions: [TK] },
      events: [{ label: 'Answered', go: 'out-progress' }, { label: 'No answer · busy', go: 'out-noanswer', sub: 'Didn’t connect' }] },

    { id: 'out-progress', flow: 'out', col: 'During call', title: 'In progress · answered', tags: ['Silent', 'Live Update'],
      desc: 'Silent: answering is progress the user doesn’t act on. The outcome is this call’s one soft sound.',
      lockedCap: 'Locked', unlockedCap: 'Unlocked · in the shade', view: 'notif', unlocked: 'shade', chip: true, t0: 24,
      n: { state: 'Ongoing', who: 'mehta', text: 'Confirming your appointment with Dr. Mehta…', timer: true,
        actions: [TK, { t: 'Ask for Monday', note: 'Ask for Monday: Equal asks the clinic; the call stays In progress.' }] },
      events: [
        { label: 'Needs a decision', go: 'out-decision' },
        { label: 'Equal connects you', go: 'out-connects' },
        { label: 'Call ends', go: 'out-wrapping' }
      ] },

    { id: 'out-decision', flow: 'out', col: 'During call', title: 'Needs your decision', tags: ['Alert', 'Notification'],
      desc: 'The only mid-call alert: heads-up with full sound, and the locked screen lights up. Anything consequential shows Open, not Apply.',
      lockedCap: 'Locked · lights up with sound', unlockedCap: 'Unlocked · heads-up with sound', view: 'notif', unlocked: 'headsup', chip: true, t0: 72, alert: 'alert', wake: true,
      n: { state: 'Needs you', who: 'mehta', text: 'The clinic is asking about a ₹300 rescheduling fee. Open to decide.', timer: true,
        actions: [TK, { t: 'Decline fee', go: 'out-progress', note: 'You decide: fee declined. Back to In progress.' },
          { t: 'Open', go: 'out-progress', note: 'Open: you decide in the app, then back to In progress.' }] },
      events: [{ label: 'You decide', go: 'out-progress' }, { label: 'No reply → After call', go: 'out-notcompleted' }] },

    { id: 'out-takeover', flow: 'out', col: 'During call', title: 'You tap Takeover · Equal rings you', tags: ['Ring', 'Green Card'],
      desc: 'The phone rings; the Green Card confirms what answering does: you take over and Equal steps out.',
      lockedCap: 'Locked · full-screen ring', unlockedCap: 'Unlocked · call heads-up', view: 'ring', t0: 60, alert: 'ring',
      ring: { to: 'mehta', gc: 'Answer to take over. Equal will step out.', answer: 'out-oncall', decline: 'out-progress' },
      events: [{ label: 'Decline or no answer', sub: 'back to In progress', go: 'out-progress' }] },

    { id: 'out-connects', flow: 'out', col: 'During call', title: 'Equal connects you', tags: ['Ring', 'Green Card'],
      desc: 'Equal needs the user on the line. The ring is the alert; the Green Card says what to confirm.',
      lockedCap: 'Locked · full-screen ring', unlockedCap: 'Unlocked · call heads-up', view: 'ring', t0: 90, alert: 'ring',
      ring: { to: 'mehta', gc: 'They need your OK. Answer to join.', answer: 'out-oncall', decline: 'out-progress' },
      events: [{ label: 'Decline or no answer', sub: 'back to In progress', go: 'out-progress' }] },

    { id: 'out-oncall', flow: 'out', col: 'During call', title: 'You’re on the call', tags: ['Green Card'],
      desc: 'The compact Green Card on the in-call screen: what Equal agreed before you joined.',
      lockedCap: 'Locked or unlocked', unlockedCap: 'Locked or unlocked', view: 'incall', t0: 125,
      incall: { end: 'out-wrapping' },
      events: [{ label: 'Call ends', go: 'out-wrapping' }] },

    { id: 'out-wrapping', flow: 'out', col: 'During call', title: 'Wrapping up', tags: ['Silent', 'Notification'],
      desc: 'Held until the outcome is ready, instead of a bare “Call ended”. The timer stops.',
      lockedCap: 'Locked', unlockedCap: 'Unlocked · in the shade', view: 'notif', unlocked: 'shade', chip: true, t0: 151, frozen: true,
      n: { state: 'Wrapping up', who: 'mehta', text: 'Wrapping up…', timer: true, actions: [] },
      events: [{ label: 'Outcome ready → After call', go: 'out-completed' }, { label: 'Outcome ready → After call', sub: 'not completed', go: 'out-notcompleted' }] },

    { id: 'out-completed', flow: 'out', col: 'After call', title: 'Completed · outcome', tags: ['Soft', 'Notification'],
      desc: 'Heads-up with a soft sound when unlocked; the locked screen lights up.',
      lockedCap: 'Locked · lights up, soft sound', unlockedCap: 'Unlocked · heads-up, soft sound', view: 'notif', unlocked: 'headsup', chip: false, alert: 'soft', wake: true,
      n: { state: 'Completed', who: 'mehta', text: 'Appointment confirmed for 10:30 am tomorrow at Dr. Mehta’s clinic.', timer: false,
        actions: [{ t: 'Add to calendar', done: 'Added to calendar' }, { t: 'Directions', note: 'Directions opens Maps.' }, { t: 'Call myself', note: 'Call myself opens the dialer.' }] },
      events: [] },

    { id: 'out-notcompleted', flow: 'out', col: 'After call', title: 'Not completed', tags: ['Soft', 'Notification'],
      desc: 'Same surface, with the reason and Call back.',
      lockedCap: 'Locked', unlockedCap: 'Unlocked · heads-up, soft sound', view: 'notif', unlocked: 'headsup', chip: false, alert: 'soft', wake: true,
      n: { state: 'Not completed', who: 'mehta', text: 'Could not confirm appointment with Dr. Mehta at the slot you wanted.', timer: false,
        actions: [{ t: 'Try Monday', note: 'Try Monday: Equal schedules a new call in the background.' }, { t: 'Try again', go: 'out-dialling' }, { t: 'Call myself', note: 'Call myself opens the dialer.' }] },
      events: [] },

    { id: 'out-noanswer', flow: 'out', col: 'After call', title: 'No answer · voicemail · busy', tags: ['Soft', 'Notification'],
      desc: 'Didn’t connect: no answer, voicemail or busy. The ongoing notification ends and the cause posts as a notification. The cause gets its own action. Try again runs in the background; Leave a message opens the app.',
      lockedCap: 'Locked', unlockedCap: 'Unlocked · heads-up, soft sound', view: 'notif', unlocked: 'headsup', chip: false, alert: 'soft', wake: true,
      n: { state: 'No answer', who: 'mehta', text: 'Rang for 45 seconds, no answer. Do you want Equal to try again?', timer: false,
        actions: [{ t: 'Try again', go: 'out-dialling' }, { t: 'Try in 1 hour', done: 'Scheduled' }, { t: 'Call myself', note: 'Call myself opens the dialer.' }] },
      events: [] }
  ];

  var BY_ID = {};
  STEPS.forEach(function (s) { BY_ID[s.id] = s; });

  var FLOW_START = { in: 'in-before', out: 'out-scheduled' };
  var TAKEOVER_TARGET = { in: 'in-takeover', out: 'out-takeover' };
  var COLS = ['Before call', 'During call', 'After call'];

  /* Green Card content per in-call context */
  var INCALL_GC = {
    rahul: {
      who: 'rahul', msg: 'Lunch tomorrow, 1 PM, at the café near your office.',
      chips: [
        { t: 'Add to calendar', primary: true, done: 'Added to calendar · Fri, 1 PM lunch with Rahul.' },
        { t: 'Remind me 12:30', done: 'Reminder set · 12:30 for lunch with Rahul.', remind: true }
      ]
    },
    mehta: {
      who: 'mehta', msg: 'Appointment confirmed for 9-10 am tomorrow morning',
      chips: [
        { t: 'Add to calendar', primary: true, done: 'Added to calendar · Tomorrow, 9-10 am at Dr. Mehta’s Clinic.' },
        { t: 'Get directions', note: 'Get directions opens Maps.' }
      ]
    }
  };

  /* ---------- state ---------- */
  var S = {
    flow: 'in',
    locked: true,
    step: null,
    caller: 'rahul',
    timer: 0,
    running: false,
    gcDone: null,     // index of chip done on compact card
    endedDone: false, // lunch card: Add to calendar done
    remindSet: false,
    notifDone: {},    // after-call notification actions marked done
    incall: { mute: false, speaker: false, hold: false }
  };
  var timers = { tick: null, ended: null, undo: null, note: null };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- DOM skeleton ---------- */
  var screen = $('screen');
  function buildScreen() {
    var grid = [
      ['Gmail', '#f1f1f1'], ['Photos', '#fbbc04'], ['Equal AI', 'eq'], ['Maps', '#4285f4'],
      ['YouTube', '#ea4335'], ['Podcasts', '#a142f4'], ['Meet', '#24c1e0'], ['Files', '#ff7043'],
      ['Settings', '#5f6368'], ['Sheets', '#1e8e3e'], ['Fit', '#f538a0'], ['Calendar', '#ffffff']
    ].map(function (a) {
      var ic = a[1] === 'eq' ? '<span class="app-ic app-eq">' + glyph('glyph') + '</span>' : '<span class="app-ic" style="background:' + a[1] + '"></span>';
      return '<span class="app">' + ic + '<span class="app-l">' + a[0] + '</span></span>';
    }).join('');

    screen.innerHTML =
      '<div class="ph-wall ph-wall-lock"></div>' +
      '<div class="ph-wall ph-wall-home"></div>' +
      '<div class="ph-lock">' +
        '<span class="lk-icon">' + ICON.lock + '</span>' +
        '<div class="lk-clock">2:13</div><div class="lk-date">Thu, 26 Nov</div>' +
        '<div class="lk-short"><span class="lk-btn">' + ICON.torch + '</span><span class="lk-fp">' + ICON.finger + '</span><span class="lk-btn">' + ICON.camera + '</span></div>' +
      '</div>' +
      '<div class="ph-home">' +
        '<div class="hm-glance"><div class="hm-g1">Thursday, Nov 26</div><div class="hm-g2">' + ICON.cloud + '24°C</div></div>' +
        '<div class="hm-grid">' + grid + '</div>' +
        '<div class="hm-search"><span class="hm-g">G</span></div>' +
        '<div class="hm-nav"></div>' +
      '</div>' +
      '<div class="ph-shade"></div>' +
      '<div class="ph-notif" id="notif"><div class="nt" id="ntCard"></div></div>' +
      '<div class="ph-callhu" id="callhu"></div>' +
      '<div class="ph-full" id="full"></div>' +
      '<div class="ph-status">' +
        '<span class="sb-time">2:13</span>' +
        '<button type="button" class="sb-chip" id="sbChip" aria-label="Live Update chip: call in progress">' + ICON.phone + '<span data-timer></span></button>' +
        '<span class="sb-right">' + ICON.signal + ICON.wifi + ICON.battery + '</span>' +
      '</div>' +
      '<div class="ph-flash"></div>' +
      '<div class="ph-punch"></div>';
  }

  /* ---------- builders ---------- */
  function notifHTML(st) {
    var n = st.n, p = PEOPLE[n.who];
    var acts = n.actions.map(function (a, i) {
      var isTk = a === TK;
      var doneLabel = S.notifDone[st.id + ':' + i];
      var cls = 'nt-act' + ((isTk || a.primary) ? ' is-primary' : '') + (doneLabel ? ' is-done' : '');
      var label = doneLabel ? ICON.check + esc(doneLabel) : ((isTk ? ICON.phone : '') + esc(a.t));
      return '<button type="button" class="' + cls + '" data-act="' + i + '">' + label + '</button>';
    }).join('');
    return '<div class="nt-head">' +
        '<span class="nt-app">' + glyph('glyph') + '</span><span>Equal AI</span><span class="nt-dot">•</span>' +
        '<span class="nt-state">' + esc(n.state) + '</span>' +
        (n.timer ? '<span class="nt-timer">' + ICON.phone + '<span data-timer></span></span>' : '') +
        '<span class="nt-sp"></span><span class="nt-chev">' + ICON.chevUp + '</span>' +
      '</div>' +
      '<div class="nt-body">' + avatar(n.who, 40) +
        '<div class="nt-txt"><div class="nt-title">' + esc(n.title || p.name) + '</div><div class="nt-text">' + esc(n.text) + '</div></div>' +
      '</div>' +
      (acts ? '<div class="nt-acts">' + acts + '</div>' : '');
  }

  function gcCompact(o) {
    // o: {who, msg, chips?, doneIdx?}
    var p = PEOPLE[o.who];
    var done = (o.doneIdx != null && o.chips) ? o.chips[o.doneIdx] : null;
    var chips = '';
    if (!done && o.chips) {
      chips = '<div class="gc-chips">' + o.chips.map(function (c, i) {
        return '<button type="button" class="gc-chip' + (c.primary ? ' is-primary' : '') + '" data-gc="' + i + '">' + esc(c.t) + '</button>';
      }).join('') + '</div>';
    }
    var msg = done
      ? '<div class="gc-msg gc-msg-done"><span>' + esc(done.done) + '</span><span class="gc-check">' + ICON.check + '</span></div>'
      : '<div class="gc-msg">' + esc(o.msg) + '</div>';
    var foot = done
      ? '<button type="button" class="gc-foot" data-gc-undo>Undo</button>'
      : '<button type="button" class="gc-foot" data-gc-view>View in app <span class="gc-chev">' + ICON.chevRight + '</span></button>';
    return '<div class="gc">' +
        '<div class="gc-card"><span class="gc-glow"></span>' +
          '<div class="gc-head">' + avatar(o.who, 32) + '<span class="gc-name">' + esc(p.name) + '</span>' + LOGO_LIME + '</div>' +
          msg + chips +
        '</div>' + foot +
      '</div>';
  }

  function gcEnded() {
    var done = S.endedDone;
    var sub = '<div class="ge-sub">Rahul · +91 9723491327</div>';
    var title = done ? 'Added to calendar · Fri, 1 PM lunch with Rahul.' : 'Lunch tomorrow, 1 PM, at the café near your office.';
    var right = done
      ? '<span class="ge-check">' + ICON.check + '</span>'
      : '<button type="button" class="ge-x" data-ended-close aria-label="Close">' + ICON.close + '</button>';
    var label = done ? 'More from this call' : 'Suggested from this call';
    var chips = done
      ? '<button type="button" class="ge-chip" data-ended-note="Remind me 12:30: Equal sets the reminder, with Undo.">' + ICON.bell + 'Remind me 12:30</button>' +
        '<button type="button" class="ge-chip" data-ended-note="Share location asks for location permission the first time, inside the card.">' + ICON.pin + 'Share location</button>'
      : '<button type="button" class="ge-chip is-primary" data-ended-add>' + ICON.cal + 'Add to calendar</button>' +
        '<button type="button" class="ge-chip" data-ended-note="Remind me 12:30: Equal sets the reminder, with Undo.">' + ICON.bell + 'Remind me 12:30</button>' +
        '<button type="button" class="ge-chip ge-chip-ic" aria-label="Share location" data-ended-note="Share location asks for location permission the first time, inside the card.">' + ICON.pin + '</button>';
    var foot = done
      ? '<button type="button" class="ge-link" data-ended-undo>Undo</button>'
      : '<button type="button" class="ge-link" data-gc-view>View in app</button>';
    return '<div class="ge">' +
        '<div class="ge-top"><span class="ge-dot"></span>Call ended · <span data-timer></span></div>' +
        '<div class="ge-lime">' +
          '<div class="ge-row">' + avatar('rahul', 40) + '<div class="ge-txt">' + sub + '<div class="ge-title">' + esc(title) + '</div></div>' + right + '</div>' +
          '<div class="ge-label">' + ICON.sparkle + label + '</div>' +
          '<div class="ge-chips">' + chips + '</div>' +
        '</div>' +
        '<div class="ge-foot">' + LOGO_LIME + foot + '</div>' +
      '</div>';
  }

  function ringCaller(st) {
    return st.ring.to === 'ctx' ? S.caller : st.ring.to;
  }

  function ringFullHTML(st) {
    var who = ringCaller(st);
    return '<div class="rg">' +
        '<div class="rg-k">Incoming call</div>' +
        '<span class="rg-av">' + glyph('glyph') + '</span>' +
        '<div class="rg-name">Equal AI</div>' +
        '<div class="rg-sub">Connecting you to ' + esc(PEOPLE[who].name) + '</div>' +
        '<div class="rg-gc">' + gcCompact({ who: who, msg: st.ring.gc }) + '</div>' +
        '<div class="rg-btns">' +
          '<button type="button" class="rg-b rg-decline" data-ring="decline"><span class="rg-c">' + ICON.hangup + '</span>Decline</button>' +
          '<button type="button" class="rg-b rg-answer" data-ring="answer"><span class="rg-c">' + ICON.phone + '</span>Answer</button>' +
        '</div>' +
      '</div>';
  }

  function callHuHTML(st) {
    var who = ringCaller(st);
    return '<div class="chu">' +
        '<div class="chu-top"><span class="chu-av">' + glyph('glyph') + '</span><div><div class="chu-name">Equal AI</div><div class="chu-sub">Connecting you to ' + esc(PEOPLE[who].name) + '</div></div></div>' +
        '<div class="chu-btns"><button type="button" class="chu-b chu-decline" data-ring="decline">Decline</button><button type="button" class="chu-b chu-answer" data-ring="answer">Answer</button></div>' +
      '</div>' +
      '<div class="chu-gc">' + gcCompact({ who: who, msg: st.ring.gc }) + '</div>';
  }

  function incallWho(st) {
    if (st.flow === 'out') return 'mehta';
    return S.caller || 'rahul';
  }

  function incallHTML(st, ended) {
    var who = ended ? 'rahul' : incallWho(st);
    var gcData = INCALL_GC[who];
    var gc = '';
    if (ended) gc = gcEnded();
    else if (gcData) gc = gcCompact({ who: who, msg: gcData.msg, chips: gcData.chips, doneIdx: S.gcDone });
    function b(key, icon, label) {
      var on = S.incall[key] ? ' is-on' : '';
      return '<button type="button" class="ic-b' + on + '" data-ic="' + key + '"' + (ended ? ' disabled' : '') + '><span class="ic-c">' + icon + '</span>' + label + '</button>';
    }
    return '<div class="ic' + (ended ? ' is-ended' : '') + '">' +
        '<div class="ic-av">' + avatar(who, 40) + '</div>' +
        '<div class="ic-name">' + esc(PEOPLE[who].name) + '</div>' +
        '<div class="ic-time">' + (ended ? 'Call ended · ' : '') + '<span data-timer></span></div>' +
        '<div class="ic-gc">' + gc + '</div>' +
        '<div class="ic-grid">' +
          b('keypad', ICON.keypad, 'Keypad') + b('mute', ICON.mic, 'Mute') + b('speaker', ICON.speaker, 'Speaker') +
          b('add', ICON.addcall, 'Add call') + b('hold', ICON.hold, 'Hold') + b('more', ICON.more, 'More') +
        '</div>' +
        '<button type="button" class="ic-end" data-end aria-label="End call"' + (ended ? ' disabled' : '') + '>' + ICON.hangup + '</button>' +
      '</div>';
  }

  function inappHTML() {
    return '<div class="ia"><div class="ia-box">The in-app call screen.</div></div>';
  }

  /* ---------- render ---------- */
  var last = { notifKey: null, notifShown: false, fullKey: null, huKey: null };

  function render(prev) {
    var st = S.step;
    var locked = S.locked;
    var v = st.view;
    var c = screen.classList;

    var showNotif = v === 'notif' && (locked || st.unlocked !== 'chip');
    var mode = locked ? 'lock' : (st.unlocked === 'shade' ? 'shade' : 'headsup');
    var showFull = v === 'incall' || v === 'ended' || v === 'inapp' || (v === 'ring' && locked);
    var showHu = v === 'ring' && !locked;
    var showChip = !!st.chip && v === 'notif';

    c.toggle('is-locked', locked);
    c.toggle('is-unlocked', !locked);
    c.toggle('show-glance', !locked && v === 'notif' && st.unlocked === 'chip');
    c.toggle('shade-on', !locked && showNotif && mode === 'shade');
    c.toggle('show-chip', showChip);
    c.toggle('full-on', showFull);
    c.toggle('status-light', !showFull);

    /* notification */
    var notif = $('notif'), card = $('ntCard');
    var nKey = showNotif ? (st.id + '|' + JSON.stringify(S.notifDone)) : null;
    notif.setAttribute('data-mode', mode);
    if (showNotif) {
      if (nKey !== last.notifKey) {
        card.innerHTML = notifHTML(st);
        if (last.notifShown && prev && prev.view === 'notif') {
          // updated in place
          card.classList.remove('nt-upd'); void card.offsetWidth; card.classList.add('nt-upd');
        }
      }
      if (!last.notifShown) {
        notif.classList.remove('is-in'); void notif.offsetWidth; notif.classList.add('is-in');
      }
      notif.classList.add('is-shown');
    } else {
      notif.classList.remove('is-shown', 'is-in');
    }
    last.notifKey = nKey; last.notifShown = showNotif;

    /* call heads-up */
    var hu = $('callhu');
    var huKey = showHu ? st.id + '|' + ringCaller(st) : null;
    if (showHu && huKey !== last.huKey) hu.innerHTML = callHuHTML(st);
    hu.classList.toggle('is-shown', showHu);
    last.huKey = huKey;

    /* full screen */
    var full = $('full');
    var fKey = null, fHTML = '';
    if (showFull) {
      if (v === 'ring') { fKey = 'ring|' + st.id + '|' + ringCaller(st); }
      else if (v === 'incall') { fKey = 'incall|' + st.id + '|' + S.gcDone + '|' + JSON.stringify(S.incall) + '|' + incallWho(st); }
      else if (v === 'ended') { fKey = 'ended|' + S.endedDone; }
      else fKey = 'inapp';
    }
    if (showFull && fKey !== last.fullKey) {
      if (v === 'ring') fHTML = ringFullHTML(st);
      else if (v === 'incall') fHTML = incallHTML(st, false);
      else if (v === 'ended') fHTML = incallHTML(st, true);
      else fHTML = inappHTML();
      var wasKind = full.getAttribute('data-kind');
      full.innerHTML = fHTML;
      full.setAttribute('data-kind', v);
      if (full.classList.contains('is-shown') && wasKind !== v) {
        full.classList.remove('xfade'); void full.offsetWidth; full.classList.add('xfade');
      }
    }
    full.classList.toggle('is-shown', showFull);
    last.fullKey = fKey;

    /* wake / alerts */
    if (prev !== st) {
      if (locked && st.wake) flash();
      if (st.alert === 'ring') ring(true); else ring(false);
    }

    updateTimers();
  }

  function flash() {
    if (reduceMotion) return;
    var f = screen.querySelector('.ph-flash');
    f.classList.remove('go'); void f.offsetWidth; f.classList.add('go');
  }
  function ring(on) {
    var d = $('device');
    d.classList.toggle('is-ringing', !!on && !reduceMotion);
  }

  function updateTimers() {
    var t = fmt(S.timer);
    var els = document.querySelectorAll('[data-timer]');
    for (var i = 0; i < els.length; i++) els[i].textContent = t;
  }

  /* ---------- panel ---------- */
  var TAG_CLASS = { 'Silent': 'tg-silent', 'Notification': 'tg-notif', 'Live Update': 'tg-live', 'Ring': 'tg-ring', 'Green Card': 'tg-gc', 'Alert': 'tg-alert', 'Soft': 'tg-soft' };

  function renderPanel() {
    var st = S.step;
    $('stepCol').textContent = (st.flow === 'in' ? 'Incoming call' : 'Outgoing AI call') + ' · ' + st.col + (st.variant ? ' · caller-type variant' : '');
    $('stepTitle').textContent = st.title;
    $('stepTags').innerHTML = st.tags.map(function (t) { return '<span class="tag ' + TAG_CLASS[t] + '">' + t + '</span>'; }).join('');
    $('stepDesc').textContent = st.desc;
    $('stepVariant').textContent = S.locked ? st.lockedCap : st.unlockedCap;

    var ev = st.events || [];
    var html = '';
    if (ev.length) {
      html += '<div class="ev-h">Next event <span>not a tap on the phone</span></div>';
      html += ev.map(function (e, i) {
        return '<button type="button" class="ev" data-ev="' + i + '"><span class="ev-arrow">→</span><span class="ev-l">' + esc(e.label) + '</span>' + (e.sub ? '<span class="ev-sub">' + esc(e.sub) + '</span>' : '') + '</button>';
      }).join('');
    }
    $('events').innerHTML = html;
    $('phoneHint').innerHTML = hintFor(st);

    var list = '';
    var flowSteps = STEPS.filter(function (s) { return s.flow === S.flow; });
    COLS.forEach(function (col) {
      var inCol = flowSteps.filter(function (s) { return s.col === col; });
      if (!inCol.length) return;
      list += '<div class="sl-col">' + col + '</div>';
      inCol.forEach(function (s) {
        list += '<button type="button" class="sl' + (s === st ? ' is-active' : '') + (s.variant ? ' is-variant' : '') + '" data-jump="' + s.id + '"' + (s === st ? ' aria-current="step"' : '') + '>' +
          '<span class="sl-t">' + esc(s.title) + '</span>' + (s.gstep ? '<span class="sl-g">Lunch plan · ' + esc(s.gstep) + '</span>' : '') + '</button>';
      });
    });
    $('stepList').innerHTML = list;
  }

  function hintFor(st) {
    var taps = [];
    if (st.view === 'notif' && (S.locked || st.unlocked !== 'chip')) st.n.actions.forEach(function (a) { taps.push(a.t); });
    if (st.view === 'notif' && !S.locked && st.unlocked === 'chip') taps.push('the Live Update chip');
    if (st.view === 'ring') { taps.push('Answer'); taps.push('Decline'); }
    if (st.view === 'incall') {
      var g = INCALL_GC[incallWho(st)];
      if (g && S.gcDone == null) g.chips.forEach(function (c) { taps.push(c.t); });
      taps.push('the red end button');
    }
    if (st.view === 'ended') taps.push(S.endedDone ? 'Undo' : 'Add to calendar', '✕');
    if (!taps.length) return st.view === 'idle' ? 'Nothing on screen yet. Use the event on the right.' : '';
    return 'Tap on the phone: ' + taps.map(function (t) { return '<b>' + esc(t) + '</b>'; }).join(' · ');
  }

  /* ---------- navigation ---------- */
  function go(id, opts) {
    opts = opts || {};
    var st = BY_ID[id];
    if (!st) return;
    var prev = S.step;
    clearTimeout(timers.ended);

    if (opts.jump) {
      if (st.jumpCaller) S.caller = st.jumpCaller;
      S.gcDone = null; S.endedDone = false; S.incall = { mute: false, speaker: false, hold: false };
    }
    if (st.caller) S.caller = st.caller;
    if (st.flow !== S.flow) { S.flow = st.flow; syncFlowSeg(); }

    // timer: carry on through a live call, otherwise start at the Figma value
    var prevLive = prev && isLive(prev);
    if (opts.jump || !prevLive || st.t0 == null) S.timer = st.t0 != null ? st.t0 : 0;
    if (st.id === 'in-ended' && opts.jump) S.timer = 222;
    S.running = isLive(st) && !st.frozen && st.view !== 'ended';

    if (st.view === 'incall' && prev && prev.view !== 'incall') { S.gcDone = null; S.incall = { mute: false, speaker: false, hold: false }; }
    if (st.view === 'ended' && (!prev || prev.view !== 'ended')) S.endedDone = false;

    S.step = st;
    render(prev);
    renderPanel();
    hideNote();

    if (st.view === 'ended') armEndedClose();
  }

  function isLive(st) {
    return (st.view === 'notif' && st.n && st.n.timer) || st.view === 'ring' || st.view === 'incall' || st.view === 'ended';
  }

  function armEndedClose() {
    clearTimeout(timers.ended);
    timers.ended = setTimeout(function () {
      if (S.step && S.step.view === 'ended') go('in-outcome');
    }, 8000);
  }

  function note(text) {
    var n = $('afNote');
    n.textContent = text;
    n.classList.add('is-shown');
    clearTimeout(timers.note);
    timers.note = setTimeout(hideNote, 3600);
  }
  function hideNote() { var n = $('afNote'); if (n) n.classList.remove('is-shown'); }

  /* ---------- events ---------- */
  screen.addEventListener('click', function (e) {
    var t = e.target.closest('button');
    if (!t || t.disabled) return;
    var st = S.step;

    if (t.hasAttribute('data-act')) {
      var a = st.n.actions[+t.getAttribute('data-act')];
      if (a === TK) return go(TAKEOVER_TARGET[st.flow]);
      if (a.done) {
        var k = st.id + ':' + t.getAttribute('data-act');
        if (S.notifDone[k]) { delete S.notifDone[k]; } else { S.notifDone[k] = a.done; if (/Remind/.test(a.t)) S.remindSet = true; }
        render(st);
        renderPanel();
        return;
      }
      if (a.go) { go(a.go); if (a.note) note(a.note); }
      else if (a.note) note(a.note);
      return;
    }
    if (t.hasAttribute('data-ring')) {
      var which = t.getAttribute('data-ring');
      return go(st.ring[which]);
    }
    if (t.hasAttribute('data-gc')) {
      var who = incallWho(st);
      var chip = INCALL_GC[who] && INCALL_GC[who].chips[+t.getAttribute('data-gc')];
      if (!chip) return;
      if (chip.note) return note(chip.note);
      S.gcDone = +t.getAttribute('data-gc');
      if (chip.remind) S.remindSet = true;
      render(st); renderPanel();
      clearTimeout(timers.undo);
      return;
    }
    if (t.hasAttribute('data-gc-undo')) { S.gcDone = null; render(st); renderPanel(); return; }
    if (t.hasAttribute('data-gc-view')) return note('View in app opens the contact’s chat in Equal AI.');
    if (t.hasAttribute('data-ic')) {
      var key = t.getAttribute('data-ic');
      if (key in S.incall) { S.incall[key] = !S.incall[key]; render(st); }
      return;
    }
    if (t.hasAttribute('data-end')) return go(st.incall.end);
    if (t.hasAttribute('data-ended-add')) { S.endedDone = true; render(st); renderPanel(); armEndedClose(); return; }
    if (t.hasAttribute('data-ended-undo')) { S.endedDone = false; render(st); renderPanel(); armEndedClose(); return; }
    if (t.hasAttribute('data-ended-close')) return go('in-outcome');
    if (t.hasAttribute('data-ended-note')) { note(t.getAttribute('data-ended-note')); armEndedClose(); return; }
    if (t.id === 'sbChip') {
      // Tapping the Live Update chip opens the call (shade view of the notification).
      if (!S.locked && st.view === 'notif' && st.unlocked === 'chip') note('Tapping the chip opens the call in Equal AI.');
      return;
    }
  });

  $('events').addEventListener('click', function (e) {
    var b = e.target.closest('[data-ev]');
    if (!b) return;
    var ev = S.step.events[+b.getAttribute('data-ev')];
    go(ev.go);
  });

  $('stepList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-jump]');
    if (b) go(b.getAttribute('data-jump'), { jump: true });
  });

  $('restart').addEventListener('click', function () { S.notifDone = {}; S.remindSet = false; go(FLOW_START[S.flow], { jump: true }); });

  function syncFlowSeg() {
    var bs = document.querySelectorAll('[data-flow]');
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-checked', String(bs[i].getAttribute('data-flow') === S.flow));
  }
  function syncLockSeg() {
    var bs = document.querySelectorAll('[data-lock]');
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-checked', String((bs[i].getAttribute('data-lock') === '1') === S.locked));
  }
  document.querySelector('.af-controls').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-flow')) {
      var f = b.getAttribute('data-flow');
      if (f !== S.flow) { S.flow = f; syncFlowSeg(); S.notifDone = {}; go(FLOW_START[f], { jump: true }); }
    } else if (b.hasAttribute('data-lock')) {
      var l = b.getAttribute('data-lock') === '1';
      if (l !== S.locked) {
        S.locked = l; syncLockSeg();
        // switching lock state re-presents the current moment
        last.notifShown = false; last.notifKey = null; last.huKey = null; last.fullKey = null;
        render(null); renderPanel();
      }
    }
  });
  // keyboard: arrow keys on radio groups
  document.querySelectorAll('.af-seg').forEach(function (g) {
    g.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      var bs = g.querySelectorAll('button');
      var idx = Array.prototype.indexOf.call(bs, document.activeElement);
      if (idx < 0) return;
      var n = bs[(idx + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length];
      n.focus(); n.click(); e.preventDefault();
    });
  });

  /* ---------- clock ---------- */
  timers.tick = setInterval(function () {
    if (S.running) { S.timer += 1; updateTimers(); }
  }, 1000);

  /* ---------- device fit ---------- */
  var DEV_W = 380, DEV_H = 820;
  function fit() {
    var wrap = $('deviceFit');
    var col = wrap.parentElement;
    var availW = col.clientWidth;
    var mobile = window.innerWidth < 900;
    var availH = mobile ? window.innerHeight * 0.74 : window.innerHeight - wrap.getBoundingClientRect().top - window.scrollY - 64;
    var s = Math.min(1, availW / DEV_W, availH / DEV_H);
    s = Math.max(0.45, s);
    $('device').style.transform = 'scale(' + s + ')';
    wrap.style.width = Math.floor(DEV_W * s) + 'px';
    wrap.style.height = Math.floor(DEV_H * s) + 'px';
  }
  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

  /* ---------- boot ---------- */
  buildScreen();
  var noteEl = document.createElement('div');
  noteEl.className = 'af-note';
  noteEl.id = 'afNote';
  noteEl.setAttribute('role', 'status');
  $('deviceFit').appendChild(noteEl);
  fit();
  go(FLOW_START.in, { jump: true });
})();
