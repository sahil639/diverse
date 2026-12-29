/* The yearly recap, style 13: "Year on a keychain", after Tinder Year in Swipe 2026. Every card earns one charm, and the
   charms hang together on one keychain that swings when you drag it. The numbers are in recaps-a.js.
   Each charm is a real 3D shape: live on its own card, and as a ready picture (assets/recaps/charms) on the keychain. */
(() => {
  'use strict';
  const R = window.RECAPS, { D, still, hex, loop, layers } = R, { program, context, watch } = R.gl, DIR = 'assets/recaps/charms/';
  const LOOP = 'U(a,length(vec2(length(p.xy-vec2(0,1.04))-.105,p.z))-.036,0.,0.);';
  // map(p): (distance, material, unused). Material 0 chrome, 1 coloured glass, 2 enamel, 3 dark
  const CH = {
    bell: `vec3 map(vec3 p){vec3 a=vec3(1e3);${LOOP}U(a,length(p-vec3(0,.84,0))-.12,0.,0.);vec3 q=p;q.y-=.0;float r=length(q.xz),k=clamp((q.y+.58)/1.40,0.,1.);float R=.44*sqrt(max(0.,1.-pow(k,2.6)))+.30*exp(-k*7.);
      float b=max((r-R)*.62,max(-q.y-.58,q.y-.80));U(a,b,0.,0.);U(a,length(vec2(r-.735,q.y+.585))-.055,0.,0.);U(a,length(vec2(r-.475,q.y+.16))-.030,2.,0.);U(a,length(vec2(r-.462,q.y+.06))-.012,0.,0.);U(a,length(p-vec3(0,-.74,0))-.155,2.,0.);return a;}`,
    diya: `vec3 map(vec3 p){vec3 a=vec3(1e3);${LOOP}U(a,length(vec2(length(p.xy-vec2(0,.05))-.90,p.z))-.036,0.,0.);
      vec3 q=p-vec3(0,-.40,0);q.xz=ro(.55)*q.xz;float an=atan(q.z,q.x),r=length(q.xz),sp=pow(max(cos(an),0.),7.)*.20;float pl=.60+sp;float y=clamp(q.y/-.42,0.,1.);float R=pl*sqrt(max(0.,1.-y*y))+.010*cos(an*16.)*(1.-y);
      float o=max((r-R)*.6,max(q.y,-q.y-.42));float in1=max((r-(R-.075))*.6,-q.y-.10);o=max(o,-in1);U(a,o-.012,0.,0.);U(a,max((r-(pl-.07))*.7,abs(q.y+.10)-.03),2.,0.);U(a,cyl(q+vec3(0,.43,0),.26,.05,.03),0.,0.);
      vec3 f=q-vec3(.50,.02,0);f/=1.18;float h=clamp(f.y/.78,0.,1.);float w=.25*sqrt(h+.02)*pow(1.-h,.72)*1.9;f.x+=.05*sin(f.y*5.);U(a,max((length(f.xz)-w)*.5,max(-f.y,f.y-.78)),1.,0.);return a;}`,
    coin: `float rupee(vec2 p){float d=min(rr(p-vec2(0,.27),vec2(.21,.034),.012),rr(p-vec2(0,.135),vec2(.21,.034),.012));vec2 q=p-vec2(-.045,.135);d=min(d,max(abs(length(q)-.135)-.034,-q.x));d=min(d,rr(p-vec2(-.125,0.),vec2(.085,.034),.012));return min(d,seg(p,vec2(-.15,-.01),vec2(.10,-.30),.038));}
      vec3 map(vec3 p){vec3 a=vec3(1e3);${LOOP}vec3 q=p-vec3(0,.02,0);float r=length(q.xy),z=abs(q.z),e=.88+.010*cos(atan(q.y,q.x)*70.);U(a,ext(r-e,q.z,.085,.030),0.,0.);U(a,length(vec2(r-.80,z-.085))-.045,0.,0.);U(a,length(vec2(r-.60,z-.085))-.016,0.,0.);
      vec2 f=fan(q.xy,30.)-vec2(.70,0);U(a,length(vec3(f,z-.085))-.030,0.,0.);U(a,ext(rupee(q.xy/1.42)*1.42,q.z-.085,.060,.026),2.,0.);return a;}`,
    handset: `vec3 map(vec3 p){vec3 a=vec3(1e3);${LOOP}U(a,cap(p,vec3(0,.94,0),vec3(0,.50,0),.045),0.,0.);U(a,length(vec2(length((p-vec3(0,.36,0)).yz)-.205,p.x+(p.y-.36)*.9))-.045,0.,0.);vec3 e=p-vec3(.07,-.06,0);e.xy=ro(.72)*e.xy;e/=1.30;e.y-=.12;
      float arc=length(vec2(length(e.xy+vec2(0,.92))-1.02,e.z))-.125;arc=max(arc,abs(e.x)-.56);arc=max(arc,-e.y-.4);vec3 u=vec3(abs(e.x)-.56,e.y+.16,e.z);u.xy=ro(-.22)*u.xy;float ear=cyl(u,.235-.10*clamp(u.y,-.02,.2),.135,.075);
      U(a,smin(arc,ear,.12)*1.25,1.,0.);U(a,tor(u+vec3(0,.105,0),.225,.030)*1.25,0.,0.);U(a,cyl(u+vec3(0,.150,0),.190,.030,.014)*1.25,0.,0.);vec2 h=fan(u.xz,6.)-vec2(.10,0);U(a,length(vec3(h,u.y+.182).xzy)-.026,3.,0.);return a;}`,
    hourglass: `float R(float y){y=abs(y);return .06+.40*smoothstep(0.,.40,y)*(1.-.30*smoothstep(.36,.62,y));}
      vec3 map(vec3 p){vec3 a=vec3(1e3);${LOOP}p.y+=.02;U(a,max(length(p.xz)-R(p.y),abs(p.y)-.60)*.6,1.,0.);U(a,tor(p,.085,.030),0.,0.);vec3 q=vec3(p.x,abs(p.y)-.70,p.z);U(a,cyl(q,.58,.075,.050),0.,0.);U(a,cyl(q-vec3(0,.095,0),.44,.040,.03),0.,0.);U(a,length(vec3(q.x,(q.y-.13)*1.4,q.z))-.20,0.,0.);
      vec3 s=p;s.xz=ro(.5)*s.xz;s.xz=abs(s.xz)-.335;float y=abs(p.y),t=.040+.032*exp(-y*y*90.)+.022*exp(-(y-.42)*(y-.42)*260.);U(a,max(length(s.xz)-t,y-.68)*.8,0.,0.);return a;}`,
    heart: `float rc(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 ba=b-a;float l2=dot(ba,ba),rr=r1-r2,a2=l2-rr*rr,il=1./l2;vec3 pa=p-a;float y=dot(pa,ba),z=y-l2;vec3 xv=pa*l2-ba*y;float x2=dot(xv,xv),y2=y*y*l2,z2=z*z*l2,k=sign(rr)*rr*rr*x2;if(sign(z)*a2*z2>k)return sqrt(x2+z2)*il-r2;if(sign(y)*a2*y2<k)return sqrt(x2+y2)*il-r1;return (sqrt(x2*a2*il)+y*rr)*il-r1;}
      vec3 map(vec3 p){vec3 a=vec3(1e3);${LOOP}U(a,length(vec2(length(p.xy-vec2(0,.78))-.17,p.z*.8))-.080,0.,0.);vec3 q=p;q.z*=1.18;vec3 A=vec3(.43,.20,0),B=vec3(.0,-.72,0);float d=smin(rc(q,A,B,.47,.15),rc(q*vec3(-1,1,1),A,B,.47,.15),.10);U(a,d*.78,0.,0.);return a;}`,
    plate: `vec3 map(vec3 p){vec3 a=vec3(1e3);${LOOP}U(a,length(vec2(length(p.xy-vec2(0,.72))-.16,p.z))-.045,0.,0.);vec3 q=p-vec3(0,.02,0);U(a,ext(rr(q.xy,vec2(.98,.64),.10),q.z,.10,.035),0.,0.);
      vec2 id=vec2(clamp(floor(q.x/.46+.5),-1.,1.),q.y>0.?.5:-.5);U(a,ext(length(q.xy-id*.46)-.231,q.z-.10,.035,.016),2.,0.);return a;}`,
    clip: `float uc(vec2 p,float r1,float r2,float h){p.x=abs(p.x);float b=(r1-r2)/h,a=sqrt(1.-b*b),k=dot(p,vec2(-b,a));if(k<0.)return length(p)-r1;if(k>a*h)return length(p-vec2(0,h))-r2;return dot(p,vec2(a,b))-r1;}
      vec3 map(vec3 p){vec3 a=vec3(1e3);float d=uc(p.xy+vec2(0,.86),.20,.46,1.52);float s=length(vec2(d,p.z));U(a,s-.088,0.,0.);if(p.x<0.){float y=p.y;U(a,max(s-.108,abs(y-.44)-.035),0.,0.);U(a,max(s-.112,abs(y+.42)-.10),0.,0.);U(a,max(s-.0895,abs(y-.38)-.008),3.,0.);}U(a,length(vec2(length((p.xy+vec2(0,.99)))-.22,p.z))-.050,0.,0.);return a;}`,
    chain: `vec3 map(vec3 p){vec3 a=vec3(1e3);float L=.335,i=clamp(floor(p.y/L+.5),-3.,3.);for(int k=-1;k<=1;k++){float j=clamp(i+float(k),-3.,3.);vec3 q=p-vec3(0,j*L,0);if(mod(j,2.)!=0.)q.xz=q.zx;q.y-=clamp(q.y,-.10,.10);U(a,length(vec2(length(q.xy)-.125,q.z))-.045,0.,0.);}return a;}`,
  };
  const FRAG = (o, aa) => `${R.KIT}uniform vec2 res;uniform float yaw,pitch;uniform vec3 col;${CH[o]}
    float env(vec3 d){float y=d.y,v=mix(.10,.36,smoothstep(-.9,.35,y));v+=1.05*smoothstep(.62,.90,dot(d,normalize(vec3(-.55,.72,.48))));v+=.62*smoothstep(.10,.0,abs(d.x-.74+.12*y)-.09)*smoothstep(-.85,-.1,y);v+=.42*smoothstep(.10,.80,-y);v+=.52*smoothstep(.55,.99,d.z)*(.75+.9*y);v-=.20*smoothstep(.16,.0,abs(y+.12));v+=.35*smoothstep(.90,.98,-d.x);return max(v,.03);}
    vec3 nor(vec3 p){vec2 e=vec2(.0022,-.0022);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
    vec4 shot(vec2 f){vec2 uv=(f-.5*res)/res.y;vec3 O=vec3(0,0,6.2),V=normalize(vec3(uv*2.62,-6.2));mat2 A=ro(yaw),B=ro(pitch);O.yz=O.yz*B;V.yz=V.yz*B;O.xz=O.xz*A;V.xz=V.xz*A;mat2 A2=ro(-yaw),B2=ro(-pitch);
      float t=4.6,near=1.;vec3 h=vec3(1.);bool hit=false;for(int i=0;i<90;i++){h=map(O+V*t);near=min(near,h.x);if(h.x<.0016){hit=true;break;}t+=h.x*.88;if(t>8.)break;}
      if(!hit)return vec4(0.);vec3 p=O+V*t,n=nor(p),r=reflect(V,n);float sh=1.,q=.05;for(int i=0;i<16;i++){float d=map(p+n*.02+r*q).x;sh=min(sh,8.*d/q);q+=clamp(d,.03,.18);}sh=.30+.70*clamp(sh,0.,1.);
      float ao=clamp(1.-1.9*((.06-map(p+n*.06).x)+.6*(.18-map(p+n*.18).x)),.15,1.);
      vec3 wr=r,wn=n;wr.xz=wr.xz*A2;wr.yz=wr.yz*B2;wn.xz=wn.xz*A2;wn.yz=wn.yz*B2;float fr=pow(1.-max(dot(n,-V),0.),4.);float e=env(wr);vec3 c;
      if(h.y<.5){c=vec3(.93,.95,.965)*e*sh*(.45+.55*ao);c+=fr*.18*sh;}
      else if(h.y<1.5){vec3 rf=refract(V,n,.72);rf.xz=rf.xz*A2;rf.yz=rf.yz*B2;float th=max(dot(n,-V),0.);float g=env(vec3(-rf.x,-rf.y,rf.z)*vec3(1,1,-1));float core=smoothstep(.25,1.,th);c=mix(col*col*.55,col*1.12+.10*core,core)*(.72+.60*g);c+=(col*.7+.22)*.55*smoothstep(-.25,-.95,wn.y+.35*wn.x);c+=vec3(1)*smoothstep(.72,1.15,e)*.95*sh;c+=(col*.4+.6)*fr*.45;c*=.55+.45*ao;}
      else if(h.y<2.5){float df=.55+.62*max(dot(wn,normalize(vec3(-.4,.7,.6))),0.);c=col*df*(.4+.6*ao)*(.6+.4*sh)+vec3(1)*(smoothstep(.8,1.3,e)*.40+fr*.15)*sh;}
      else c=vec3(.03);c=c/(1.+.16*c);return vec4(pow(clamp(c,0.,1.),vec3(.80)),1.);}
    void main(){vec4 s=vec4(0.);${Array.from({ length: aa * aa }, (_, i) => `s+=shot(gl_FragCoord.xy+vec2(${((i % aa + .5) / aa - .5).toFixed(3)},${(((i / aa | 0) + .5) / aa - .5).toFixed(3)}));`).join('')}gl_FragColor=s/${aa * aa}.;}`;
  const GLASS = { bell: '#00C04B', diya: '#FF9A1F', coin: '#12B84C', handset: '#F0121E', hourglass: '#F23FD0', heart: '#FFFFFF', plate: '#00B443', clip: '#FFFFFF', chain: '#FFFFFF' };
  const TIP = { diya: .30, coin: .06, handset: .10, hourglass: .16, bell: .04, heart: .08, plate: .06 };
  // one charm, live. aim(yaw) turns it
  const charm = (cv, w, h, dpr, o, aa = 1) => {
    cv.width = w * dpr; cv.height = h * dpr; const gl = context(cv); if (!gl) return null; const pr = program(gl, FRAG(o, aa)); gl.useProgram(pr.p); gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(pr.u('res'), cv.width, cv.height); gl.uniform3fv(pr.u('col'), hex(GLASS[o]).map(v => Math.pow(v, 1.25))); gl.uniform1f(pr.u('pitch'), -(TIP[o] || 0));
    return { draw: yaw => { gl.uniform1f(pr.u('yaw'), yaw); gl.drawArrays(gl.TRIANGLES, 0, 3); }, end: () => gl.getExtension('WEBGL_lose_context')?.loseContext() };
  };
  R.charm = charm;
  R.charms = Object.keys(CH);

  /* The keychain: every charm is a small pendulum. [charm, resting angle, chain length, size]; the last ones are in front */
  const HANG = [['coin', 60, 62, .96], ['diya', -60, 62, 1], ['hourglass', 33, 122, .92], ['bell', -31, 122, 1], ['heart', 2, 134, .92], ['handset', 20, 52, .92], ['plate', -20, 40, .88]];
  const keychain = `<div class="ky"><div class="ky-in"><img class="ky-c" src="${DIR}clip.webp" alt="">${HANG.map(([n, a, l, k]) => `<div class="ky-h" style="rotate:${a}deg"><img class="ky-l" src="${DIR}chain.webp" alt="" style="height:${l * 1.13}px"><img class="ky-m" src="${DIR}${n}.webp" alt="" style="top:${l - 20 * k}px;height:${168 * k}px;rotate:${-a * .55}deg"></div>`).join('')}</div></div>`;
  /* a finger on the keychain or on a charm moves it; the story waits while it is held, and a tap still goes on or back */
  const grab = (node, move, api) => {
    let x, far = 0, on = false, t0 = 0;
    node.addEventListener('pointerdown', e => { if (!api.tap) return; e.stopPropagation(); on = true; far = 0; t0 = e.timeStamp; api.hold(true); x = e.clientX; node.setPointerCapture?.(e.pointerId); });
    node.addEventListener('pointermove', e => { if (!on) return; const d = e.clientX - x; x = e.clientX; far += Math.abs(d); move(d); });
    node.addEventListener('pointerup', e => { if (!on) return; e.stopPropagation(); on = false; api.hold(false); if (far < 8 && e.timeStamp - t0 <= 260) api.tap(e); });
    node.addEventListener('pointercancel', () => { if (on) api.hold(false); on = false; });
  };
  const swing = (root, api, push = 0) => {
    const all = [...root.querySelectorAll('.ky-h')].map((n, i) => ({ n, m: n.lastChild, a: HANG[i][1], k: 9000 / (HANG[i][2] + 80), x: 0, v: push * (1 + i % 3 * .3), y: 0, w: 0 })), top = root.querySelector('.ky-in'); let X = 0, V = push * .3;
    grab(root, d => { const f = d * 2.2; V += f * .5; all.forEach((c, i) => { c.v -= f * (1 + i % 3 * .25); }); }, api);
    return loop(root, (t, dt) => { const s = Math.min(.032, dt / 1000), lim = v => Math.max(-48, Math.min(48, v)); V += (-38 * X - 2.2 * V) * s; X = lim(X + V * s); if (!still) top.style.rotate = `${X * .35}deg`;
      all.forEach((c, i) => { c.v += (-c.k * c.x - 1.7 * c.v + Math.sin(t / 900 + i) * 16) * s; c.x = lim(c.x + c.v * s); c.w += (-120 * (c.y - c.x * .5) - 4 * c.w) * s; c.y += c.w * s; if (still) return; c.n.style.rotate = `${c.a + c.x}deg`; c.m.style.rotate = `${-c.a * .55 + c.y}deg`; }); });
  };
  // charm, card, page behind it, letters on the card, caption on the card, title, line
  const CARDS = [
    ['bell', '#F5B5EC', '#2A1A2C', '#2A1A2C', 'Spam calls blocked', `${D.total} calls`, 'That is how often spam called this year. Your bell never rang.'],
    ['diya', '#2A2F86', '#0E1140', '#fff', 'Your noisiest month', D.month, `${D.months[D.best]} spam calls, just before Diwali. Equal took every one.`],
    ['coin', '#FFCB3D', '#3A2604', '#3A2604', 'Your most common caller', D.kinds[0][0], `${D.kinds[0][1]} callers offered you one. ${D.kinds[1][0]} came next, with ${D.kinds[1][1]}.`],
    ['handset', '#FFD0CB', '#5A0710', '#5A0710', 'Who tried the hardest', `${D.repeat.calls} times`, `${D.repeat.number} kept calling about ${D.repeat.about}. It never got through.`],
    ['hourglass', '#CDBBFF', '#22143F', '#22143F', 'Time you got back', D.time, `From ${D.total} calls you didn’t have to answer.`],
    ['heart', '#7D0716', '#33030A', '#fff', 'Who always got through', 'Mom', `${D.mom} calls, and you didn’t miss one.`],
  ];
  const hand = t => `<div class="ky-tip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11.500V5a1.700 1.700 0 0 1 3.400 0v5l5 1.200a2.200 2.200 0 0 1 1.700 2.500l-.8 4.300a3 3 0 0 1-3 2.500h-3a4 4 0 0 1-3-1.300L5 14.800a1.500 1.500 0 0 1 2.200-2zM4 7l-2 2 2 2M17 5l2-2 2 2"/></svg>${t}</div>`;
  const list = D.kinds.map(([n], i) => `<li><span>${i + 1}.</span>${n}</li>`).join('');
  R.styles.push({
    id: 'charms', name: 'Keychain, after Tinder Year in Swipe', bg: '#F1EFF1', dark: true, light: [0],
    why: 'Follows this year’s Tinder Year in Swipe: each card earns a chrome charm, and they all hang on one keychain you can swing. Ours has a diya, a ₹ coin and a red phone.',
    card: { bg: '#F1EFF1', art: `<div class="ky-mini">${keychain}</div>`, title: 'Your Year in Calls is here', sub: 'Six charms, one for each thing Equal did.', cta: 'See my keychain' },
    steps: ['open', 'total', 'month', 'kinds', 'repeat', 'time', 'mom', 'sum'],
    mount(stage, api) {
      let live = [], timer; const stop = l => l.forEach(x => x.end());
      const show = layers(stage, i => {
        if (i === 0) return `<div class="kc-o">${keychain}<div class="kc-t"><h5>Your Year in Calls</h5><p>${D.name}, each charm is something Equal did for you.</p>${hand('Drag to swing it')}</div></div>`;
        if (i === 7) return `<div class="kc-s"><div class="kc-pan"><div class="kc-top">${keychain}</div><div class="kc-g"><div><p>Top callers blocked</p><ol>${list}</ol></div><div><p>Spam calls blocked</p><b>${D.total}</b><p>Time back</p><b>${D.time}</b><p>Calls from Mom</p><b>${D.mom}</b></div></div></div></div>`;
        const [o, bg, page, ink, cap, h, p] = CARDS[i - 1], old = k => CARDS[(i - 1 + k) % 6][1];
        return `<div class="kc-c" style="background:${page}"><div class="kc-pk b" style="background:${old(2)}"></div><div class="kc-pk" style="background:${old(1)}"></div><div class="kc-card" style="background:${bg};color:${ink}"><span>0${i}</span><span>${D.year}</span><div class="kc-cv"><canvas></canvas><img src="${DIR}${o}.webp" alt=""></div><p>${cap}</p></div><div class="kc-t"><h5>${h}</h5><p>${p}</p>${hand('Drag to turn it')}</div></div>`;
      }, (i, n) => {
        const was = live; live = []; clearTimeout(timer); setTimeout(() => stop(was), still ? 0 : 300); const kc = n.querySelector('.ky');
        if (kc) { live.push(swing(kc, api, api.pic || still ? 0 : 150)); return; }
        const box = n.querySelector('.kc-cv'), cv = box.firstChild, c = charm(cv, 300, 350, Math.min(2, Math.max(1.75, devicePixelRatio || 1)), CARDS[i - 1][0]); if (!c) return; box.classList.add('live');
        let turn = still ? .3 : 4.2, spin = 0, slow = 16, f = 0; grab(box, d => { spin += d * .10; }, api); c.draw(turn);   // it arrives turning, then sways
        const lp = watch(cv, (t, dt) => { const s = Math.min(.05, dt / 1000), rest = Math.round(turn / 6.2832) * 6.2832 + .42 * Math.sin(t / 1300); spin += ((rest - turn) * 9 - spin * 3.2) * s; turn += spin * s; slow += (dt - slow) * .05; if (f++ % (slow > 45 ? 3 : slow > 28 ? 2 : 1) === 0) c.draw(turn); }); live.push(lp, c);
      });
      return { show, hold() {}, end: () => stop(live) };
    },
  });
})();
