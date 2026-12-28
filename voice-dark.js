/* Option 4 · Voice glow (28 Dec). Option 2's flow in the dark, laid out like Gemini: one "Ask Equal" bar at the bottom of Home, the call and the chat. Pre-call has only Call Mom, and Edit response in the message (edit.js).
   Tap the mic and green light rises from the bottom of the bar and moves with the voice. Styles are in voice-dark.css. In the code this option is number 20 */
(() => {
  'use strict';

  /* ==================== TUNE HERE: the light ==================== */
  const GLOW = {
    REST: .62,        // how high the light stands in silence, in bar heights
    RISE: .66,        // how much higher the loudest voice pushes it
    WAVE: [.06, .17], // how uneven its top edge is: in silence, and how much the voice adds
    PACE: [.9, 3.4],  // how fast it flows: in silence, and how much the voice adds
    ATTACK: 16,       // how fast it follows a louder voice. Larger is faster
    RELEASE: 5,       // how fast it sinks again. Smaller is softer
    IN: 520, OUT: 380 // ms to rise when the mic is tapped, and to sink when it stops
  };
  const PAUSE = 1500;   // ms of silence after speaking that ends the message
  const ANSWER = 5000;  // ms from "Call Mom" until she picks up
  const M = 52;         // px of space around the bar for the light outside it

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)], c01 = v => Math.max(0, Math.min(1, v));

  /* ---------- the voice: the microphone when it is allowed, or a sample voice. Sound is only measured, never recorded or sent ---------- */
  const sample = t => c01(.5 + .3 * Math.sin(t * 9.7) + .22 * Math.sin(t * 15.3 + 1.3) + .16 * Math.sin(t * 4.3)) * (.72 + .28 * Math.sin(t * 1.5));
  const pref = { mic: true, state: '', light: false, v: 'a' }; // v: the control row on the call
  const tellPage = s => { pref.state = s; document.dispatchEvent(new Event('eq-glowbar')); };
  class Voice {
    constructor(own) {
      this.t0 = performance.now(); this.kind = 'wait'; const no = () => { if (!this.off) { this.kind = 'sample'; this.t0 = performance.now(); tellPage(own ? 'blocked' : 'sample'); } };
      const A = window.AudioContext || window.webkitAudioContext; if (!own || !A || !navigator.mediaDevices) { no(); return; }
      this.ac = new A(); this.ac.resume().catch(() => {}); tellPage('wait'); // made inside the tap, or iPhone keeps it silent
      navigator.mediaDevices.getUserMedia({ audio: true }).then(s => {
        if (this.off) { s.getTracks().forEach(t => t.stop()); return; }
        this.stream = s; this.an = this.ac.createAnalyser(); this.an.fftSize = 1024; this.buf = new Float32Array(1024); this.ac.createMediaStreamSource(s).connect(this.an); this.floor = .01; this.kind = 'mic'; tellPage('mic');
      }).catch(no);
    }
    level() {
      if (this.kind === 'wait') return 0; if (this.kind === 'sample') return sample((performance.now() - this.t0) / 1000);
      this.an.getFloatTimeDomainData(this.buf); let s = 0; for (const v of this.buf) s += v * v; const r = Math.sqrt(s / this.buf.length);
      this.floor += (r - this.floor) * (r < this.floor ? .1 : .0015); // learns the noise of the room
      return c01(Math.pow(Math.max(0, r - this.floor * 1.6) * 9, .6));
    }
    stop() { this.off = true; if (this.stream) this.stream.getTracks().forEach(t => t.stop()); if (this.ac) this.ac.close().catch(() => {}); }
  }

  /* ---------- the light. One WebGL canvas draws it, and each bar copies the picture ---------- */
  const FRAG = `precision highp float;uniform vec2 res,half_;uniform float amp,on,ph,px,lt;
  float pill(vec2 p,vec2 b){p=abs(p)-(b-b.y);return length(max(p,0.))-b.y;}
  vec3 ramp(float e){vec3 c=mix(vec3(.122,.170,.145),vec3(.110,.335,.215),smoothstep(0.,.3,e));c=mix(c,vec3(.135,.545,.320),smoothstep(.3,.5,e));c=mix(c,vec3(.205,.790,.440),smoothstep(.5,.68,e));c=mix(c,vec3(.450,.915,.560),smoothstep(.68,.82,e));return mix(c,vec3(.800,1.,.700),smoothstep(.82,1.,e));}
  vec3 rampL(float e){vec3 c=mix(vec3(.910,.937,.918),vec3(.800,.940,.840),smoothstep(0.,.3,e));c=mix(c,vec3(.600,.890,.690),smoothstep(.3,.5,e));c=mix(c,vec3(.380,.820,.530),smoothstep(.5,.68,e));c=mix(c,vec3(.260,.750,.440),smoothstep(.68,.82,e));return mix(c,vec3(.560,.900,.480),smoothstep(.82,1.,e));} // light mode: starts at the bar's own colour
  void main(){
    vec2 p=gl_FragCoord.xy/px-res*.5;float H=half_.y*2.,x=p.x/half_.x,d=pill(p,half_),up=(p.y+half_.y)/H;
    float w=.5*sin(x*3.1-ph)+.3*sin(x*5.3+ph*1.35+1.)+.2*sin(x*8.3-ph*2.1+2.);
    float reach=(${GLOW.REST}+${GLOW.RISE}*amp+w*(${GLOW.WAVE[0].toFixed(2)}+${GLOW.WAVE[1].toFixed(2)}*amp))*on+.001;
    float e=pow(clamp(1.-up/reach,0.,1.),1.6);
    float side=exp(d/(H*.07))*smoothstep(1.02,.25,up)*on;e+=side*(.16+.22*amp+.55*smoothstep(.6,.1,up))*(1.-e);
    float deep=smoothstep(.15,.95,sin(x*4.4+ph*.8+.6)*.6+sin(x*2.3-ph*.55)*.5)*smoothstep(.45,.7,e);
    float q=clamp(e-deep*.13,0.,1.);vec3 c=mix(ramp(q),rampL(q),lt);c=mix(c,mix(vec3(.150,.720,.450),vec3(.300,.780,.500),lt),deep*.42*(1.-smoothstep(.9,1.,e)));
    c+=vec3(.015,.075,.04)*smoothstep(.55,1.,up)*(1.-x*x)*on*(1.-lt);
    c+=vec3(.07,.11,.085)*smoothstep(1.6,.2,abs(d+.8))*smoothstep(.3,1.,up)*(1.-lt);
    float in_=smoothstep(.5,-.5,d),o=max(d,0.);
    float low=smoothstep(1.3,-.2,up);
    float g=(exp(-o/7.)*.10+exp(-o/20.)*.20)*(.55+.9*amp)*(.62+.6*low)*on*smoothstep(${M.toFixed(1)},${(M * .45).toFixed(1)},o);
    vec3 halo=mix(mix(vec3(.08,.50,.26),vec3(.28,.88,.48),low),mix(vec3(.50,.86,.62),vec3(.34,.82,.50),low),lt)*g;
    float n=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)/200.;
    float a=in_*min(1.,on*2.5);gl_FragColor=vec4(mix(halo,c+n,a),max(a,g*.9));
  }`;
  let gl, U; const cv = document.createElement('canvas');
  function setup() {
    if (gl !== undefined) return gl; gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false }) || null; if (!gl) return gl;
    const P = gl.createProgram(); [[gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'], [gl.FRAGMENT_SHADER, FRAG]].forEach(([k, s]) => { const h = gl.createShader(k); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(h)); gl.attachShader(P, h); });
    gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) { gl = null; return gl; } gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'a'); const at = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    U = Object.fromEntries(['res', 'half_', 'amp', 'on', 'ph', 'px', 'lt'].map(n => [n, gl.getUniformLocation(P, n)])); return gl;
  }
  class Glow extends HTMLElement {
    connectedCallback() { this.innerHTML = '<canvas aria-hidden="true"></canvas>'; this.c = this.firstChild; this.amp = 0; this.on = 0; this.ph = 1.2; }
    disconnectedCallback() { this.quit(); }
    start(own) { this.quit(); this.voice = new Voice(own); this.kick = reduce ? 0 : .55; this.last = performance.now(); this.run(); return this.voice; }
    stop() { if (this.voice) { this.voice.stop(); this.voice = null; } }
    quit() { this.stop(); cancelAnimationFrame(this.id); this.id = 0; }
    run() {
      cancelAnimationFrame(this.id);
      const f = now => {
        const dt = Math.min(.05, Math.max(0, now - this.last) / 1000), v = this.voice; this.last = now; const raw = v ? v.level() : 0; this.raw = raw;
        this.kick *= Math.exp(-dt * 4.5); const goal = reduce ? .4 : c01(raw + this.kick); // a small swell as it opens
        this.amp += (goal - this.amp) * (1 - Math.exp(-dt * (goal > this.amp ? GLOW.ATTACK : GLOW.RELEASE))); this.on = c01(this.on + (v ? dt * 1000 / GLOW.IN : -dt * 1000 / GLOW.OUT));
        if (!reduce) this.ph += dt * (GLOW.PACE[0] + GLOW.PACE[1] * this.amp); this.draw(); if (this.ontick) this.ontick(raw, dt); this.id = v || this.on > 0 ? requestAnimationFrame(f) : 0;
      }; this.id = requestAnimationFrame(f);
    }
    draw() {
      const w = this.offsetWidth, h = this.offsetHeight, o = this.on * this.on * (3 - 2 * this.on); if (!w) return; if (window.EQ_STILL || !setup()) { this.classList.add('plain'); this.style.opacity = o; return; }
      const d = Math.min(2, devicePixelRatio || 1), W = Math.round((w + 2 * M) * d), H = Math.round((h + 2 * M) * d); if (this.c.width !== W || this.c.height !== H) { this.c.width = W; this.c.height = H; } if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      gl.viewport(0, 0, W, H); gl.uniform2f(U.res, W / d, H / d); gl.uniform2f(U.half_, w / 2, h / 2); gl.uniform1f(U.amp, this.amp); gl.uniform1f(U.on, o); gl.uniform1f(U.ph, this.ph); gl.uniform1f(U.px, d); gl.uniform1f(U.lt, pref.light ? 1 : 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
      const x = this.c.getContext('2d'); x.clearRect(0, 0, W, H); x.drawImage(cv, 0, 0);
    }
  }
  customElements.define('eq-glowbar', Glow);

  window.EQ_GLOWBAR = ({ pic, mark, ic, GREET, HELLO, EXTRAS, LINES: ALL, H }) => {
    const { MOM, AFTER, WORDS } = EQ_TALK, LINES = ALL;
    // what the sample words are on each screen. A prototype cannot know the real words without sending the voice to a speech service
    const HINT = { home: 'Ask Equal', call: 'Ask Equal', chat: 'Message Mom' };

    /* ---------- shared parts ---------- */
    const btn = (n, label, attr, cls = '') => `<button class="m-ib press ${cls}" type="button" ${attr} aria-label="${label}">${ic(n, 22)}</button>`;
    const face = z => `<span class="m-eq" style="width:${z}px;height:${z}px">${mark(Math.round(z * .44))}</span>`;
    const note = (time, n = 34) => `<div class="pl m-note" data-secs="${time}" data-rest="${time}" data-pre="0"><button class="pb press" type="button" data-play aria-label="Play, ${time}">${ic('play')}</button><span class="wave" aria-hidden="true">${H.slice(0, n).map(h => `<i style="height:${h}px"></i>`).join('')}</span><span class="pt">${time}</span></div>`;
    const chips = k => k === 'home' ? `<button class="m-chip press" type="button" data-to="pre">Introduce Equal to Mom</button>` : EXTRAS.map(e => `<button class="m-chip press" type="button" data-tell="${e[2]}">${e[3]}</button>`).join('');
    // the bar. Its five places are Gemini's: plus, action, words, mic, close
    const ask = (k, open) => `<div class="m-heard" aria-live="polite"></div><div class="m-chips" role="group" aria-label="Suggestions"${open ? '' : ' hidden'}>${chips(k)}</div>${k === 'call' ? `<div class="m-ctl r-${pref.v}" role="group" aria-label="Call controls">${ctl(pref.v)}</div>` : ''}${bar(k, open)}`;
    const bar = (k, open) => `<div class="m-ask" data-k="${k}"><eq-glowbar></eq-glowbar>${btn('plus', 'Suggestions', `data-more aria-expanded="${!!open}"`, 'p1')}${btn('phone', k === 'call' ? 'Join call' : 'Call Mom', k === 'call' ? 'data-join' : 'data-to="pre"', 'p2')}<input type="text" inputmode="none" autocomplete="off" enterkeyhint="send" placeholder="${HINT[k]}" aria-label="${HINT[k]}">${btn('mic', 'Speak', 'data-mic aria-pressed="false"', 'p4')}${btn('up', 'Send', 'data-sendm', 'p5 snd')}${btn('x', 'Cancel', 'data-micx', 'p5 can')}</div>`;
    // the call's control row, in five versions. Whichever is chosen, it turns into the glowing bar while you speak or type
    const ROWS = { a: 'Ask bar', b: 'Two rows', c: 'Capsule', d: 'Circles', e: 'Big button' };
    const cb = (n, words, attr, cls, label = words) => `<button class="m-cb ${cls} press" type="button" ${attr} aria-label="${label}">${ic(n, 22)}${words ? `<span>${words}</span>` : ''}</button>`;
    const voice = w => cb('mic', w, 'data-mic', 'vo', 'Instruct via voice'), join = w => cb('phone', w, 'data-join', 'jo', 'Join call'), keys = w => cb('key', w, 'data-mkeys', 'ke', 'Keyboard'), SAY = 'Instruct via voice';
    const under = (b, w) => `<div class="m-co">${b}<small aria-hidden="true">${w}</small></div>`;
    const ctl = v => ({ a: '', b: `${join('Join call')}<div>${keys('')}${voice(SAY)}</div>`, c: keys('') + voice(SAY) + join(''), d: under(keys(''), 'Keyboard') + under(voice(''), SAY) + under(join(''), 'Join call'), e: `${voice(SAY)}<div>${keys('Keyboard')}${join('Join call')}</div>` })[v];
    const line = (who, html, extra = '') => who === 'you' ? `<div class="m-ln you"><p>${html}</p></div>` : `<div class="m-ln ${who}">${who === 'mom' ? pic(28) : face(28)}<div><b>${who === 'mom' ? 'Mom' : 'Equal AI'}</b><p>${html}</p>${extra}</div></div>`;

    /* ==================== the five screens ==================== */
    const row = c => `<button class="m-row press" type="button" data-to="pre" aria-label="${c.btn}">${EQ_CARDS.face(c, 46)}<span><b>${c.one ? 'Mom' : c.of.replace('your', 'Your')}</b><small>Introduce Equal assistant ${c.to}</small></span>${ic('phone', 20)}</button>`;
    const home = () => `<div class="m-top"><span class="m-logo">${mark(24)}equal ai</span><span class="m-days">7 Days Left</span></div>
      <div class="m-body"><h2 class="m-hello"><span>Hello, Ashish</span>Who should I call?</h2>
        <h3 style="top:236px">Never miss a call from</h3><div class="m-list" style="top:268px">${EQ_CARDS.who.map(row).join('')}</div>
        <h3 style="top:504px">Chats</h3><div class="m-list" style="top:536px"><button class="m-row press" type="button" data-to="chat">${face(46)}<span><b>Equal AI<i>12:55 PM</i></b><small>Hear how I handle your top 3 picks.<em>3</em></small></span></button></div></div>${ask('home', true)}`;
    const pre = () => `<div class="m-top">${btn('back', 'Back', 'data-to="home"')}<p><b data-callst>Mom</b><small>+91 98201 44562</small></p><i></i></div>
      <div class="g-hero m-hero"><eq-rings role="img" aria-label="Equal is calling Mom"><eq-connect still flat aria-hidden="true"></eq-connect>${'<i class="g-dot"><i></i></i>'.repeat(6)}</eq-rings></div>
      <div class="m-body"><p class="m-lead">Equal will call Mom and introduce itself.</p>
        <div class="m-card" style="top:372px"><b>What Equal will say</b><p data-greet>${GREET}</p>${note('0:10')}<button class="m-edit press" type="button" data-medit aria-pressed="false">${ic('edit', 18)}<span>Edit response</span></button><button class="m-lang press" type="button" data-lang aria-haspopup="dialog">${ic('globe')}Language<span data-langt>English, हिन्दी</span>${ic('down', 18)}</button></div></div>
      <button class="m-cta press" type="button" data-ringm style="top:756px"><span>Call Mom</span></button>`;
    const call = () => `<div class="m-top">${btn('spk', 'Speaker', 'data-spkm aria-pressed="true"')}<p><b data-status>Mom · <span data-time>00:19</span></b></p>${btn('phone', 'End call', 'data-to="yay"', 'end')}</div>
      <eq-orbit class="m-orb"${pref.light ? ' green' : ''} mode="call" who="mom" x="196.5" y="118" r="48" rings="14" top="8" bottom="222" aria-hidden="true"></eq-orbit>
      <div class="m-talk m-body" data-talk role="log" aria-label="Transcript" tabindex="0"></div>${ask('call', true)}`;
    const yay = () => `<div class="m-top">${btn('back', 'Back', 'data-to="call"')}<i></i>${btn('x', 'Close', 'data-to="home"')}</div>
      <h2 class="m-title">You introduced me to Mom. Next time she calls, she’ll know it’s me.</h2>
      <div class="m-card" style="top:284px"><p>Mom said she’s proud of you and wants you to eat properly.</p></div><div class="m-card" style="top:380px"><b>The full call</b>${note('1:10')}</div>
      <p class="m-q">How did the call with Mom go?</p><div class="faces m-faces">${['😞', '🙁', '😐', '🙂', '😍'].map((e, i) => `<button class="press" type="button" data-rate="${i + 1}" aria-label="${i + 1} out of 5">${e}</button>`).join('')}</div>
      <button class="m-cta press" type="button" data-to="chat" style="top:756px">Next</button>`;
    const chat = () => `<div class="m-top">${btn('back', 'Back to Home', 'data-to="home"')}<p><b>Mom</b><small>+91 98201 44562</small></p><i></i></div>
      <div class="m-talk m-body tall" data-talk role="log" aria-label="Chat with Mom" tabindex="0"><p class="m-day">Today</p>${line('eq', HELLO)}${line('mom', AFTER)}<p class="m-day">Call ended 7:44 PM · 1:10</p>${line('eq', `Mom’s message for you: “${MOM[1]}”`, note('0:06', 28))}</div>${ask('chat')}`;

    /* ---------- speaking: the bar lights up, the screen steps back, and the words appear above it ---------- */
    let cur = null; // the bar that is listening
    const embed = () => document.documentElement.classList.contains('embed');
    function listen(bar) {
      end(false); const scr = bar.closest('.scr'), k = bar.dataset.k, heard = $('.m-heard', scr), words = WORDS[k].split(' '), glow = $('eq-glowbar', bar), loop = embed(); let n = 0, spoke = 0, quiet = 0, next = .5;
      cur = { bar, scr, k, glow, heard, wasOpen: !$('.m-chips', scr).hidden }; bar.classList.add('held'); scr.classList.add('listening'); $('[data-mic]', bar).setAttribute('aria-pressed', 'true'); $('[data-mic]', bar).setAttribute('aria-label', 'Stop and send'); $('input', bar).blur(); heard.innerHTML = '<span class="wait">Listening…</span>';
      const v = glow.start(pref.mic && !loop);
      glow.ontick = (raw, dt) => {
        if (!cur || cur.glow !== glow) return; const loud = raw > .16; if (loud) { spoke += dt; quiet = 0; } else quiet += dt * 1000;
        if (n < words.length && spoke > next) { if (!n) heard.innerHTML = ''; const w = document.createElement('span'); w.className = 'mw'; w.textContent = words[n]; heard.append(w, ' '); next = spoke + .1 + words[n].length * .035; n++; }
        if (loop) { if (n === words.length && spoke > next + 1.6) { n = 0; spoke = 0; next = .5; heard.innerHTML = '<span class="wait">Listening…</span>'; } return; }
        if (n && (v.kind === 'sample' ? n === words.length && spoke > next + .5 : quiet > PAUSE)) end(true);
      };
    }
    function end(send) {
      if (!cur) return; const { bar, scr, k, glow, heard, } = cur; cur = null; glow.stop(); bar.classList.remove('held'); const m = $('[data-mic]', bar); m.setAttribute('aria-pressed', 'false'); m.setAttribute('aria-label', 'Speak');
      const back = () => { if (!cur) { scr.classList.remove('listening'); heard.innerHTML = ''; } }; if (!send || !scr.isConnected) { back(); return; }
      heard.textContent = WORDS[k]; setTimeout(() => { const live = scr.isConnected && scr.offsetParent; back(); if (live) told(scr, k, WORDS[k]); }, k === 'home' ? 700 : 420);
    }
    // what Equal does with the words
    const go = (scr, to) => { const t = document.createElement('button'); t.dataset.to = to; t.hidden = true; scr.append(t); t.click(); t.remove(); };
    function told(scr, k, text) {
      text = text.trim(); if (!text) return; const safe = text.replace(/[<&]/g, c => ({ '<': '&lt;', '&': '&amp;' })[c]), net = window.EQ_NET ? EQ_NET.send : f => f(), talk = $('.m-talk', scr), add = h => { talk.reading = false; talk.insertAdjacentHTML('beforeend', h); EQ_FOLLOW(talk); };
      if (k === 'home') go(scr, 'pre');
      else if (k === 'call') { add(line('you', safe)); const msg = EQ_TALK.relay(safe); net(() => setTimeout(() => { if (scr.isConnected) add(line('eq', msg)); }, 900), talk.lastElementChild); }
      else { add(line('you', safe)); net(() => {}, talk.lastElementChild); }
    }

    /* ---------- the iPhone keyboard (glass.js) comes up with the text field, and the bar moves above it ---------- */
    let typing = null; const KB = () => EQ_GLASS.kb;
    function keysOn(scr) { if (typing === scr) return; keysOff(); end(false); if (!$('.g-kb', scr)) scr.insertAdjacentHTML('beforeend', KB().html()); void scr.offsetWidth; typing = scr; scr.classList.add('m-keys'); const t = $('.m-talk', scr); if (t) EQ_FOLLOW(t); }
    function keysOff() { if (!typing) return; const s = typing; typing = null; s.classList.remove('m-keys'); $('.m-ask input', s).blur(); }
    document.addEventListener('focusin', e => { if (e.target.matches('.s20 .slot .m-ask input')) keysOn(e.target.closest('.scr')); });
    document.addEventListener('click', e => { if (e.target.matches('.s20 .slot .m-ask input')) keysOn(e.target.closest('.scr')); });
    document.addEventListener('mousedown', e => { if (typing && e.target.closest('.g-kb')) e.preventDefault(); }, true); // the cursor stays in the field
    document.addEventListener('click', e => {
      if (!typing) return; const s = typing, f = $('.m-ask input', s), k = e.target.closest('.g-kb'); if (!k) { if (!e.target.closest('.m-ask')) keysOff(); return; }
      const b = e.target.closest('[data-key]'), up = k.classList.contains('up'); if (!b) return; const c = b.dataset.key;
      if (c === 'shift') KB().shift(k, !up); else if (c === 'num') { k.classList.toggle('num'); KB().keysIn(k); } else if (c === 'send') $('[data-sendm]', s).click();
      else { f.value = c === 'del' ? [...f.value].slice(0, -1).join('') : f.value + (up ? c.toUpperCase() : c); if (up && c !== 'del') KB().shift(k, false); f.parentNode.classList.toggle('typed', !!f.value.trim()); }
      f.focus({ preventScroll: true }); f.setSelectionRange(f.value.length, f.value.length); f.scrollLeft = 1e4;
    }, true);

    let ringing = 0, draft = null; const stopRing = scr => { clearTimeout(ringing); ringing = 0; if (!scr) return; $('[data-callst]', scr).textContent = 'Mom'; $('[data-ringm] span', scr).textContent = 'Call Mom'; };
    document.addEventListener('click', e => {
      const b = e.target.closest('.s20 .slot button'); if (!b) return; const d = b.dataset, scr = b.closest('.scr'), bar = $('.m-ask', scr);
      if (d.to || 'join' in d || 'mic' in d) keysOff();
      if (d.to || 'join' in d) end(false);
      if (d.to && ringing) stopRing(b.closest('.k-pre'));
      if ('mic' in d) cur && cur.bar === bar ? end(true) : (listen(bar), $('[data-mic]', bar).focus({ preventScroll: true }));
      else if ('mkeys' in d) { keysOn(scr); $('input', bar).focus({ preventScroll: true }); }
      else if ('micx' in d) end(false);
      else if ('more' in d) { const c = $('.m-chips', scr); c.hidden = !c.hidden; b.setAttribute('aria-expanded', !c.hidden); }
      else if (d.tell) told(scr, bar.dataset.k, d.tell);
      else if ('sendm' in d) { const i = $('input', bar), t = i.value; i.value = ''; bar.classList.remove('typed'); told(scr, bar.dataset.k, t); }
      else if ('spkm' in d) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
      else if ('ringm' in d) { if (ringing) { stopRing(scr); return; } $('eq-rings', scr).now(); $('[data-callst]', scr).textContent = 'Ringing Mom…'; $('span', b).textContent = 'Cancel call'; ringing = setTimeout(() => { const live = scr.isConnected && scr.offsetParent; stopRing(scr); if (!live) return; const g = $('[data-greet]', scr).textContent.trim(); draft = g === GREET ? null : g.replace(/^“|”$/g, '').replace(/[<&]/g, c => ({ '<': '&lt;', '&': '&amp;' })[c]); go(scr, 'call'); }, ANSWER); }
      else if (d.setlang) { const p = $('[data-greet]', scr); p.textContent = EQ_TALK.greet(d.setlang); p.lang = d.setlang === 'English' ? 'en' : 'hi'; }
    }, true);
    document.addEventListener('input', e => { const b = e.target.closest('.s20 .m-ask'); if (b) b.classList.toggle('typed', !!e.target.value.trim()); });
    document.addEventListener('keydown', e => { const b = e.target.closest && e.target.closest('.s20 .slot .m-ask'); if (b && e.key === 'Enter' && e.target.matches('input') && !e.isComposing) $('[data-sendm]', b).click(); if (e.key === 'Escape') { end(false); keysOff(); } });
    document.addEventListener('visibilitychange', () => { if (document.hidden && !embed()) end(false); }); // never listens in the background

    function say(slot, i, on, later) {
      const talk = $('.m-talk', slot), LN = n => n === 0 && draft || LINES[n][1], w = LINES[i][0], t = LN(i), add = (n, h) => { talk.insertAdjacentHTML('beforeend', line(LINES[n][0], h)); return $('p', talk.lastElementChild); }, sp = (x, n) => `<span class="mw" style="animation-delay:${n * 70}ms">${x}</span>`;
      if (!on || i === 0) { talk.innerHTML = '<p class="m-day">Today</p>'; talk.reading = false; for (let n = 0; n < i; n++) add(n, LN(n)); }
      const slow = on && w === 'mom', out = add(i, slow ? '' : on ? t.split(' ').map(sp).join(' ') : t); $('.m-orb', slot).setAttribute('who', w); EQ_FOLLOW(talk); if (!slow) return t.length * 52;
      let ms = 250; t.split(' ').forEach(x => { later(() => out.insertAdjacentHTML('beforeend', `${sp(x, 0)} `), window.EQ_NET ? EQ_NET.calm(ms) : ms); ms += 130 + x.length * 45; }); return ms;
    }
    Object.assign(EQ_GLOWBAR, { pref, ROWS, row: v => v === 'a' ? bar('call', true) : `<div class="m-ctl r-${v}">${ctl(v)}</div>`,
      setRow(v) { pref.v = v; end(false); keysOff(); document.querySelectorAll('.s20 .k-call').forEach(s => { const c = $('.m-ctl', s); c.className = `m-ctl r-${v}`; c.innerHTML = ctl(v); $('.m-chips', s).hidden = false; $('[data-more]', s).setAttribute('aria-expanded', 'true'); const t = $('.m-talk', s); if (t.closest('.slot')) EQ_FOLLOW(t); }); },
      light(on) { pref.light = on; document.querySelectorAll('.s20 .m-orb').forEach(o => { o.toggleAttribute('green', on); o.still = false; }); }, // light mode: the colours are in voice-dark.css, .lit
      mic(on) { end(false); pref.mic = on; tellPage(''); } });
    return {
      name: 'Voice glow', say, bg: () => '', own: { home, pre, call, yay, chat }, stay: true,
      enter(k, prev, s) {
        keysOff(); end(false); const scr = $('.scr', s); if (ringing || k === 'pre') stopRing($('[data-ringm]', scr) ? scr : null); if (embed() && $('.m-ask', scr)) listen($('.m-ask', scr));
        if (prev && !reduce) $$('.m-hello,.m-list,h3,.m-card,.m-title,.m-hero,.m-lead,.m-faces,.m-q', s).forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 460, delay: i * 35, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
      }
    };
  };
})();
