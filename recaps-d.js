/* The yearly recap, style 10: contours, after Spotify Wrapped 2026. Map contour lines in glowing colour on black,
   wide type, one guess to make. Also the small WebGL helpers (R.gl) that style 11 uses. */
(() => {
  'use strict';
  const R = window.RECAPS, { D, img, still, hex, countUp, loop, layers, mom } = R;
  const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}';
  const program = (gl, frag) => { const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(gl.getShaderInfoLog(o)); return o; }; const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, frag)); gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); const c = {}; return { p, u: n => n in c ? c[n] : (c[n] = gl.getUniformLocation(p, n)) }; };
  const context = cv => { const gl = cv.getContext('webgl', { antialias: false, preserveDrawingBuffer: true }); if (!gl) return null; gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); return gl; };
  const watch = (cv, fn) => { let seen = true; const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; }); io.observe(cv); const lp = loop(cv, (t, dt) => { if (seen && !document.hidden) fn(t, dt); }); return { hold: lp.hold, end: () => { lp.end(); io.disconnect(); } }; };
  R.gl = { program, context, watch };

  /* ==================================================================================================
     10. Contours
     ================================================================================================== */
  const CONTOUR = `precision highp float;uniform vec2 r;uniform float t,k,sa,sb,beat;uniform vec3 g,c1,c2,c3,c4,c5;
    float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
    float n3(vec3 p){float z=floor(p.z),f=fract(p.z);f=f*f*(3.-2.*f);return mix(n(p.xy+z*17.3),n(p.xy+(z+1.)*17.3),f);}
    mat2 ro(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
    float flow(vec2 p){vec2 q=ro(.62)*p*vec2(.95,2.7);q+=.55*vec2(n(p*1.5+t*.13),n(p*1.5+9.-t*.1));float a=n(q+vec2(t*.10,-t*.05)),b=n(q*1.9+4.+a*1.6);return clamp((a*.68+b*.42-.20)*1.45,0.,1.);}
    float field(float s,vec2 p){float y=abs(p.y);
      if(s<.5)return max(flow(p),.50*smoothstep(.46,.16,abs(p.y-.02+.10*n(p*2.+t*.1))));
      if(s<1.5){float d=length(vec2(p.x*.62,(.92-y)*1.15));float w=.5+.5*sin(d*25.-t*1.7-beat*1.2);return w*smoothstep(.74,.30,d)*(1.-.35*d);}
      if(s<2.5){float a=atan(p.y,p.x)*4.8,i=floor(a),f=abs(fract(a)-.5),q=h1(vec2(i,3.)),l=length(p),z=fract(q*7.+t*(.16+.2*q)),c=z*z*1.25+.12,w=.10+.26*z;return step(.28,q)*smoothstep(.36,.0,f)*smoothstep(w,0.,abs(l-c))*smoothstep(.46,.72,l);}
      if(s<3.5){vec2 q=(p-vec2(0.,.24))/.62;float d=dot(q,q);if(d>1.)return 0.;vec3 v=vec3(q,sqrt(1.-d));v.xz=ro(t*.28)*v.xz;float a=n3(v*2.1+4.)*.65+n3(v*4.6+1.)*.35;return smoothstep(.40,.74,a)*smoothstep(1.,.88,d)+.30*smoothstep(.80,1.,d)*smoothstep(1.,.97,d);}
      float e=s<4.5?.30:.56,q=y+.05*sin(p.x*3.+t*.3);return min(1.,flow(p*.8+3.)*.9+(s<4.5?.10:.24))*smoothstep(e,e+.34,q);}
    void main(){vec2 u=gl_FragCoord.xy/r;vec2 p=(u*2.-1.)*vec2(r.x/r.y,1.);
      float v=mix(field(sa,p),field(sb,p),k);v=clamp(v*(1.+beat*.10),0.,1.);
      vec3 b=vec3(.085)+g*.20*smoothstep(1.35,.2,length(p-vec2(-.6,-1.)))+g*.13*smoothstep(1.2,.1,length(p-vec2(.7,1.)));
      vec3 c=mix(b,c1,smoothstep(.10,.27,v));c=mix(c,c2,smoothstep(.28,.42,v));c=mix(c,c3,smoothstep(.43,.54,v));c=mix(c,c4,smoothstep(.56,.68,v));c=mix(c,c5,smoothstep(.70,.86,v));
      c+=(h1(gl_FragCoord.xy+fract(t)*61.)-.5)*.10;gl_FragColor=vec4(c,1);}`;
  const PAL = {   // glow, then the five contour colours from the edge of a shape to its middle
    lilac: ['#4A3BC4', '#3A2FB0', '#8FA2FF', '#D8F6E8', '#5F8A1E', '#FFC45C'], coral: ['#B4453C', '#A8423F', '#1FD66A', '#3F7DF5', '#BFE9FF', '#B9A5FF'], lime: ['#5C7D1C', '#55761C', '#FF6A5E', '#9A8BFF', '#D9F4FF', '#4FD6CF'],
  };
  const TEXT = { lilac: '#B4AEFF', coral: '#FF9F90', lime: '#D6F45E' };
  const contour = (cv, w, h, scale) => {
    cv.width = w * scale; cv.height = h * scale; const gl = context(cv); if (!gl) { cv.style.background = 'radial-gradient(at 20% 0,#8FA2FF,#3A2FB0 30%,#161616 60%)'; return { to() {}, hold() {}, end() {} }; }
    const pr = program(gl, CONTOUR); gl.useProgram(pr.p); gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(pr.u('r'), cv.width, cv.height);
    let a = 0, b = 0, k = 1, cur = PAL.lilac.map(hex), goal = cur;
    // the shapes beat like a phone that rings: two short pulses, then a rest
    const ring = t => { const x = t % 3; return Math.exp(-x * 5) + (x > .4 ? Math.exp(-(x - .4) * 5) : 0); };
    const paint = t => { gl.uniform1f(pr.u('t'), 14 + t / 1000); gl.uniform1f(pr.u('beat'), still ? 0 : ring(t / 1000)); gl.uniform1f(pr.u('sa'), a); gl.uniform1f(pr.u('sb'), b); gl.uniform1f(pr.u('k'), k * k * (3 - 2 * k)); 'g c1 c2 c3 c4 c5'.split(' ').forEach((n, i) => gl.uniform3fv(pr.u(n), cur[i])); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    paint(0); const lp = watch(cv, (t, dt) => { k = Math.min(1, k + dt / 800); cur = cur.map((c, i) => c.map((v, j) => v + (goal[i][j] - v) * Math.min(1, dt / 190))); paint(t); });
    return { to: (scene, pal, now) => { a = b; b = scene; k = 0; goal = PAL[pal].map(hex); if (now || still) { a = b; k = 1; cur = goal; paint(0); } }, hold: lp.hold, end: () => { lp.end(); gl.getExtension('WEBGL_lose_context')?.loseContext(); } };
  };
  R.contour = contour;
  const SC = [[0, 'lilac'], [1, 'lilac'], [4, 'coral'], [5, 'coral'], [1, 'lime'], [2, 'lilac'], [3, 'lime'], [5, 'lilac']];
  R.styles.push({
    id: 'contour', name: 'Contours, after Spotify 2026', bg: '#161616', dark: true,
    why: 'Follows this year’s Spotify Wrapped: map contour lines glowing on black, wide letters, and a question to guess. Here the shapes beat like a ringing phone.',
    card: { bg: '#161616', dark: true, art: '<canvas class="co-cv"></canvas><div class="co-lock"><b>2026</b><span>with Equal</span></div>', title: 'Your 2026 is ready', sub: 'One question to guess, and a year of calls.' },
    steps: ['open', 'total', 'month', 'kinds', 'repeat', 'time', 'mom', 'sum'], time: { 2: 11000 },
    mount(stage, api) {
      const cv = document.createElement('canvas'); cv.className = 'full'; if (api.pic) cv.style.cssText = 'left:-43px;width:480px'; stage.append(cv); const co = contour(cv, api.pic ? 480 : 393, 852, api.pic ? 2.25 : 1); let timer;
      const top5 = D.kinds.map(([n, c, k], i) => `<li style="--i:${i}"><b>${i + 1}</b>${img('cat-' + k)}<div><strong>${n}</strong><span>${c} calls</span></div></li>`).join('');
      const show = layers(stage, i => `<div class="co" style="--t:${TEXT[SC[i][1]]}">${[
        () => `<div class="co-open"><h5>2026</h5><p>${D.name}, here is your year of calls with Equal.</p></div>`,
        () => `<div class="co-mid"><p>Spam called you</p><b class="n" data-n="${D.total}">${D.total}</b><p class="s">times. Equal stopped every one, and your phone never rang.</p></div>`,
        () => `<div class="co-mid ask"><h6>Which month was the noisiest?</h6><p class="s">Have a guess.</p><div class="co-q">${['March', D.month, 'November'].map(m => `<button data-m="${m}">${m}</button>`).join('')}</div></div>`,
        () => `<div class="co-list"><h6>Your top 5 callers</h6><ol>${top5}</ol></div>`,
        () => `<div class="co-mid"><p>Your most loyal caller</p><b class="n" data-n="${D.repeat.calls}">${D.repeat.calls}</b><p class="s">calls from ${D.repeat.number}, always about ${D.repeat.about}. It never got through.</p></div>`,
        () => `<div class="co-mid"><p>You got back</p><b class="n t">${D.time}</b><p class="s">from ${D.total} calls you didn’t have to answer. That is about a full night’s sleep.</p></div>`,
        () => `<div class="co-mom">${mom(api.pic)}</div><div class="co-low"><p>One caller always got through</p><h6><em data-n="${D.mom}">${D.mom}</em> calls from Mom</h6><p class="s">You didn’t miss one.</p></div>`,
        () => `<div class="co-sum"><h5>2026</h5><div class="g"><div><p>Top callers blocked</p><ol>${D.kinds.map(([n], j) => `<li>${j + 1} <b>${n}</b></li>`).join('')}</ol></div><div><p>Spam calls blocked</p><b>${D.total}</b><p>Time back</p><b>${D.time}</b><p>Calls from Mom</p><b>${D.mom}</b></div></div></div>`,
      ][i]()}</div>`, (i, n) => { clearTimeout(timer); if (i !== 2) return; const box = n.querySelector('.ask');
        const tell = m => { clearTimeout(timer); if (!box.isConnected || box.classList.contains('told')) return; box.classList.add('told'); box.innerHTML = `<p>${m === D.month ? 'You got it' : m ? `Not ${m}` : 'It was'}</p><h6 class="xl">${D.month}</h6><b class="n" data-n="${D.months[D.best]}">${D.months[D.best]}</b><p class="s">spam calls in one month. Equal stopped them all.</p>`; countUp(box, 800, 0); co.to(1, 'coral'); };
        box.querySelectorAll('button').forEach(b => { ['pointerdown', 'pointerup'].forEach(e => b.addEventListener(e, x => x.stopPropagation())); b.onclick = () => tell(b.dataset.m); }); timer = setTimeout(() => tell(''), 6000); });
      return { show: i => { co.to(...SC[i], api.pic); show(i); }, hold: co.hold, end: () => { clearTimeout(timer); co.end(); } };
    },
  });
})();
