/* The yearly recap, style 11: scan lines, after Spamify Wrapped v4. One detailed 3D object per card, drawn only with
   vertical lines. The numbers are in recaps-a.js, the WebGL helpers in recaps-d.js. */
(() => {
  'use strict';
  const R = window.RECAPS, { D, still, hex, el, layers, mom } = R, { program, context, watch } = R.gl;

  /* ==================================================================================================
     11. Scan lines. Every object is a real 3D shape (a distance field) with its own small shader.
         Pass 1 looks at the object once per line; pass 2 draws the lines, thicker where it is brighter.
     ================================================================================================== */
  const KIT = `precision highp float;uniform float T,asp;uniform vec2 tilt;
    mat2 ro(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
    float rr(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
    float ext(float d,float z,float h,float b){vec2 w=vec2(d+b,abs(z)-h+b);return min(max(w.x,w.y),0.)+length(max(w,0.))-b;}
    float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
    float cyl(vec3 p,float r,float h,float b){return ext(length(p.xz)-r,p.y,h,b);}
    float tor(vec3 p,float R,float r){return length(vec2(length(p.xz)-R,p.y))-r;}
    float cap(vec3 p,vec3 a,vec3 b,float r){vec3 u=p-a,v=b-a;return length(u-v*clamp(dot(u,v)/dot(v,v),0.,1.))-r;}
    float seg(vec2 p,vec2 a,vec2 b,float r){vec2 u=p-a,v=b-a;return length(u-v*clamp(dot(u,v)/dot(v,v),0.,1.))-r;}
    float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
    vec2 fan(vec2 p,float n){float s=6.28318/n,a=atan(p.y,p.x);a=mod(a+s*.5,s)-s*.5;return length(p)*vec2(cos(a),sin(a));}
    // a handset seen from the front, as a flat shape about 1 wide
    float hand(vec2 p){p.y+=.52;float a=abs(length(p)-.58)-.085;a=max(a,dot(vec2(abs(p.x),p.y),vec2(.77,-.64)));vec2 e=vec2(abs(p.x)-.42,p.y-.36);e=ro(.66)*e;return min(a,rr(e,vec2(.125,.115),.04));}
    void U(inout vec3 a,float d,float m,float t){if(d<a.x)a=vec3(d,m,t);}
  `;
  // each object: map(p) gives (distance, brightness, second colour 0 to 1); glass(p), where there is any, is see-through
  const OBJ = {
    phone: `vec3 map(vec3 p){p.y-=.02*sin(T*1.3);vec3 a=vec3(1e3);float o=ext(rr(p.xy,vec2(.45,.92),.14),p.z,.062,.022);o=max(o,-ext(rr(p.xy,vec2(.408,.878),.105),p.z-.075,.03,.002));U(a,o,p.z>.03&&rr(p.xy,vec2(.40,.87),.1)<0.?.16:.62,0.);
      vec3 s=p;s.z-=.05;if(s.z>-.05){U(a,ext(rr(s.xy-vec2(0,.77),vec2(.105,.03),.03),s.z,.012,.004),1.,0.);
      vec2 v=s.xy-vec2(0,.32);U(a,ext(length(v)-.155,s.z,.016,.005),.95,0.);U(a,ext(min(length(v-vec2(0,.04))-.052,max(length(v+vec2(0,.135))-.105,length(v)-.14)),s.z-.014,.02,.004),.10,0.);
      float w=fract(T*.5);U(a,ext(abs(length(v)-.17-.13*w)-.007,s.z,.008,.002),1.1*(1.-w),1.);
      U(a,ext(rr(s.xy-vec2(0,.02),vec2(.2,.026),.026),s.z,.012,.004),.9,0.);U(a,ext(rr(s.xy-vec2(0,-.07),vec2(.125,.015),.015),s.z,.01,.003),.5,0.);
      vec2 m=vec2(abs(s.x)-.19,s.y+.27);U(a,ext(length(m)-.036,s.z,.012,.004),.45,0.);
      vec2 b=vec2(abs(s.x)-.19,s.y+.52);float side=step(0.,s.x),j=.012*max(0.,sin(T*20.))*step(fract(T*.5),.45);U(a,ext(length(b)-.108-j*side,s.z,.03,.010),.95,1.-side);
      vec2 gl=b;gl=side>.5?ro(.8)*gl:gl;U(a,ext(hand(gl/.115)*.115,s.z-.03,.014,.003),.04,1.-side);U(a,ext(rr(s.xy+vec2(0,.80),vec2(.12,.011),.011),s.z,.01,.002),.9,0.);}
      U(a,box(p-vec3(.458,.30,0),vec3(.012,.10,.022),.008),.9,0.);U(a,box(vec3(p.x+.458,abs(p.y-.34)-.075,p.z),vec3(.012,.055,.022),.008),.9,0.);U(a,box(p-vec3(-.458,.56,0),vec3(.012,.03,.022),.008),1.,1.);
      vec3 c=p-vec3(-.19,.63,-.075);U(a,ext(rr(c.xy,vec2(.19,.2),.07),c.z,.022,.01),.5,0.);c.z+=.03;U(a,ext(abs(length(vec2(c.x,abs(c.y)-.095)-vec2(-.08,0))-.06)-.018,c.z,.02,.005),1.,0.);U(a,ext(abs(length(c.xy-vec2(.09,0))-.06)-.018,c.z,.02,.005),1.,0.);return a;}`,
    telephone: `vec3 map(vec3 p){p*=1.02;p.y+=.05;float bz=step(fract(T*.33),.36);p.xy=ro(bz*sin(T*70.)*.012)*p.xy;vec3 a=vec3(1e3);
      float s=smoothstep(-.52,.16,p.y);vec3 b=p-vec3(0,-.2,-.03*s);float o=box(b,vec3(mix(.70,.36,s),.34,mix(.54,.25,s)),.09)*.62;U(a,o,.55,0.);
      U(a,box(p-vec3(0,-.555,0),vec3(.72,.032,.56),.03),.95,0.);vec3 f=vec3(abs(p.x)-.55,p.y+.62,abs(p.z)-.4);U(a,cyl(f,.07,.03,.01),.4,0.);
      vec3 c=p-vec3(0,-.17,.40);c.yz=ro(-.62)*c.yz;                                             // the dial, tilted back
      U(a,ext(length(c.xy)-.345,c.z,.035,.012),.35,0.);U(a,length(vec2(length(c.xy)-.345,c.z-.03))-.018,1.,0.);
      float turn=2.6*smoothstep(0.,.45,fract(T*.2))*(1.-smoothstep(.5,.8,fract(T*.2)));vec2 q=ro(turn)*c.xy;float an=atan(q.y,q.x),st=.5236,id=floor((an+3.14159)/st);vec2 h=ro(-(id+.5)*st+3.14159)*q;
      h=length(q)*vec2(cos(mod(an+3.14159,st)-st*.5),sin(mod(an+3.14159,st)-st*.5));float pl=ext(length(q)-.305,c.z-.062,.016,.006);if(id<10.)pl=max(pl,-(length(h-vec2(.228,0.))-.050));U(a,pl,.95,0.);
      if(id<10.)U(a,ext(length(h-vec2(.228,0.))-.020,c.z-.036,.008,.002),.95,1.);U(a,ext(length(c.xy)-.115,c.z-.078,.018,.008),.6,1.);U(a,ext(abs(length(c.xy)-.075)-.007,c.z-.098,.008,.002),1.,0.);
      U(a,cap(c,vec3(.21,-.20,.09),vec3(.31,-.27,.07),.018),1.,1.);
      vec3 k=vec3(abs(p.x)-.25,p.y-.2,abs(p.z)-.14);U(a,box(k,vec3(.045,.13,.045),.02),.8,0.);U(a,box(vec3(abs(p.x)-.25,p.y-.14,p.z),vec3(.06,.05,.18),.03),.6,0.);
      vec3 e=p-vec3(0,.40+bz*.012*sin(T*50.),0);float arc=length(vec2(length(e.xy+vec2(0,1.12))-1.22,e.z))-.068;arc=max(arc,abs(e.x)-.52);arc=max(arc,-e.y-.3);
      vec3 u=vec3(abs(e.x)-.565,e.y+.075,e.z);float ear=cyl(u,.165-.16*clamp(u.y,-.02,.12),.085,.035);U(a,smin(arc,ear,.09),.72,0.);
      U(a,tor(u+vec3(0,.058,0),.158,.017),1.,0.);U(a,tor(u+vec3(0,.018,0),.160,.007),.2,0.);U(a,cyl(u+vec3(0,.098,0),.135,.016,.005),.9,1.);
      vec3 w=p-vec3(-.80+.05*sin(p.y*4.+1.),-.12,.02);float A=atan(w.z,w.x)/6.28318,P=.062,y=mod(w.y-A*P,P)-P*.5;float co=length(vec2(length(w.xz)-.05,y))-.017;co=max(co,abs(w.y)-.37)*.6;U(a,co,.85,1.);
      U(a,cap(p,vec3(-.76,.26,.02),vec3(-.62,.30,.0),.016),.85,1.);U(a,cap(p,vec3(-.80,-.49,.02),vec3(-.66,-.53,.0),.016),.85,1.);return a;}`,
    calendar: `float hs(float n){return fract(sin(n*91.7)*4375.5);}
      vec3 map(vec3 p){p.y+=.03;vec3 a=vec3(1e3);vec3 q=p;q.yz=ro(.16)*q.yz;q.z-=.10;
      vec3 b=p;b.yz=ro(-.24)*b.yz;b.z+=.16;U(a,ext(rr(b.xy+vec2(0,.02),vec2(.70,.72),.05),b.z,.022,.008),.28,0.);
      for(int i=0;i<3;i++){float f=float(i);U(a,ext(rr(q.xy-vec2(.008*f,-.006*f),vec2(.70,.72),.05),q.z+.022*f,.009,.003),f<.5?.36:.8,0.);}
      vec3 s=q;s.z-=.012;float hd=rr(s.xy-vec2(0,.46),vec2(.70,.20),.05);U(a,ext(hd,s.z,.014,.005),.92,1.);
      vec2 o=s.xy-vec2(0,.44);float le=min(abs(rr(o+vec2(.25,0),vec2(.085,.105),.075))-.026,min(max(abs(rr(o,vec2(.085,.105),.075))-.026,-max(.04-o.x,0.)*0.-rr(o-vec2(.09,0),vec2(.07,.045),.01)),min(rr(o-vec2(.25,.105),vec2(.10,.026),.01),rr(o-vec2(.25,0.),vec2(.026,.13),.01))));U(a,ext(le,s.z-.018,.014,.004),.05,1.);
      vec2 g=s.xy-vec2(-.60,.165),cs=vec2(.2,.158);vec2 id=floor(vec2(g.x,-g.y)/cs+.5);id=clamp(id,vec2(0),vec2(6,4));vec2 c=g-vec2(id.x,-id.y)*cs;float day=id.y*7.+id.x-3.;
      if(day>-.5&&day<30.5){float wv=max(0.,sin(T*2.2-day*.42));float up=.010+.020*wv*wv;U(a,ext(rr(c,vec2(.078,.058),.018),s.z,up,.005),.55+.45*wv,0.);
        U(a,ext(rr(c-vec2(-.03,.02),vec2(.022,.012),.004),s.z-up,.006,.002),.05,0.);U(a,ext(length(c-vec2(.042,-.026))-.012,s.z-up,.007,.002),1.,1.);}
      vec3 k=q;float rx=clamp(floor(k.x/.155+.5),-4.,4.);k.x-=rx*.155;k-=vec3(0,.70,-.06);U(a,length(vec2(length(k.yz)-.085,k.x))-.013,1.,0.);U(a,ext(length(vec2(k.x,k.y+.045))-.026,k.z-.075,.006,.002),.05,1.);
      U(a,box(p-vec3(0,-.80,.0),vec3(.74,.03,.33),.02),.7,0.);return a;}`,
    coins: `float rupee(vec2 p){float d=min(rr(p-vec2(0,.27),vec2(.21,.030),.01),rr(p-vec2(0,.135),vec2(.21,.030),.01));vec2 q=p-vec2(-.045,.135);float b=max(abs(length(q)-.135)-.031,-q.x);d=min(d,b);d=min(d,rr(p-vec2(-.125,0.),vec2(.085,.031),.01));return min(d,seg(p,vec2(-.15,-.01),vec2(.10,-.30),.034));}
      vec3 coin(vec3 p,float face){vec3 a=vec3(1e3);float r=length(p.xy),an=atan(p.y,p.x);float e=.62+.007*cos(an*64.);U(a,ext(r-e,p.z,.062,.012),.62,0.);if(r<.60){float z=abs(p.z);
        U(a,ext(abs(r-.575)-.030,z-.06,.020,.008),1.,0.);U(a,ext(abs(r-.40)-.010,z-.06,.012,.004),.8,0.);vec2 f=fan(p.xy,28.)-vec2(.485,0);U(a,length(vec3(f,z-.062))-.022,1.,1.);
        if(face>.5)U(a,ext(rupee(p.xy*1.0),p.z-.062,.030,.010),1.,1.);}return a;}
      vec3 map(vec3 p){vec3 a=vec3(1e3);vec3 q=p-vec3(-.06,.13,.22);q.xz=ro(-.25+.5*sin(T*.8))*q.xz;a=coin(q,1.);
      vec3 s=p-vec3(.30,-.70,-.20);float i=clamp(floor(s.y/.125+.5),0.,6.);s.y-=i*.125;s.x+=.03*sin(i*2.4);s.z+=.02*cos(i*3.1);U(a,ext(length(s.xz)*1.25-.50-.006*cos(atan(s.z,s.x)*44.),s.y,.055,.014)*.8,.55+.3*mod(i,2.),mod(i,2.));U(a,tor(s-vec3(0,.052,0),.345,.012),1.,0.);
      vec3 l=p-vec3(-.52,-.70,-.10);float j=clamp(floor(l.y/.125+.5),0.,2.);l.y-=j*.125;l.x+=.03*cos(j*2.);U(a,ext(length(l.xz)*1.25-.42-.006*cos(atan(l.z,l.x)*40.),l.y,.055,.014)*.8,.6+.3*mod(j,2.),mod(j,2.));U(a,tor(l-vec3(0,.052,0),.28,.012),1.,0.);return a;}`,
    button: `vec3 map(vec3 p){vec3 a=vec3(1e3);p*=1.02;float pr=exp(-fract(T*.7)*5.)*.09;U(a,ext(rr(p.xy,vec2(.80,.80),.22),p.z+.10,.10,.035),.36,0.);U(a,ext(abs(rr(p.xy,vec2(.735,.735),.17))-.010,p.z-.003,.010,.004),.95,0.);
      vec2 b=abs(p.xy)-.625;U(a,ext(length(b)-.078,p.z-.010,.022,.008),.85,0.);vec2 sl=ro(.6)*b;U(a,ext(min(rr(sl,vec2(.052,.011),.004),rr(sl.yx,vec2(.052,.011),.004)),p.z-.034,.006,.002),.03,0.);
      float r=length(p.xy);vec2 k=fan(p.xy,44.);U(a,ext(abs(r-.565)-.055+.010*smoothstep(-.3,.6,cos(atan(p.y,p.x)*44.)),p.z-.05,.065,.018),.72,0.);U(a,ext(abs(r-.565)-.018,p.z-.118,.008,.003),1.,1.);
      vec3 q=p;q.z+=pr;float dm=.13+.09*sqrt(max(0.,1.-r*r/.24));U(a,max(r-.475,abs(q.z-.02)-dm)*.8-.012,.82,1.);
      float g=hand(p.xy/.62-vec2(0,.02))*.62;U(a,max(g,abs(q.z-.02)-dm-.035)*.8-.006,1.25,0.);
      vec3 c=p-vec3(0,-.80,-.10);U(a,ext(length(c.xz)-.075,c.y,.09,.015),.8,0.);float n=mod(c.y+.02,.045)-.0225;U(a,max(length(vec2(length(c.xz)-.055,n))-.016,abs(c.y+.16)-.12),.6,1.);return a;}`,
    hourglass: `float R(float y){y=abs(y);return .035+.40*smoothstep(0.,.42,y)*(1.-.42*smoothstep(.38,.66,y));}
      float glass(vec3 p){return max(length(p.xz)-R(p.y),abs(p.y)-.62)*.62;}
      vec3 map(vec3 p){vec3 a=vec3(1e3);float f=fract(T/9.),r=length(p.xz);
      float in1=max(r-R(p.y)+.022,abs(p.y)-.60)*.62;float up=mix(.46,.06,f)-.10*(1.-smoothstep(0.,.22,r))*smoothstep(0.,.1,f);U(a,max(in1,max(p.y-up,-p.y)),.85,1.);
      float lo=mix(-.60,-.24,f)+.20*(1.-smoothstep(0.,.36,r))*smoothstep(0.,.12,f);U(a,max(in1,max(p.y-lo,p.y))*.8,.85,1.);
      float gy=mod(p.y+T*1.4,.05)-.025;U(a,max(length(vec3(p.x,gy,p.z))-.013,max(p.y-.05,-p.y-.55)),1.2,1.);
      vec3 q=vec3(p.x,abs(p.y)-.72,p.z);U(a,cyl(q,.56,.036,.014),.55,0.);U(a,cyl(q+vec3(0,.062,0),.50,.026,.010),.85,0.);U(a,tor(q+vec3(0,.098,0),.33,.022),1.,0.);U(a,cyl(q-vec3(0,.058,0),.47,.022,.010),.8,0.);U(a,tor(q-vec3(0,0,0),.558,.010),1.1,0.);
      vec3 s=p;s.xz=ro(.4)*s.xz;s.xz=abs(s.xz)-.335;float y=abs(p.y),t=.026+.010*cos(y*30.)+.022*exp(-y*y*160.)+.016*exp(-(y-.40)*(y-.40)*400.);U(a,max(length(s.xz)-t,abs(p.y)-.70)*.7,.95,0.);
      vec3 ft=vec3(abs(p.x)-.33,p.y+.82,abs(p.z)-.33);U(a,length(ft)-.05,.7,0.);return a;}`,
    chai: `float rim(float y){return .265+.075*(y+.42)/.84;}
      float one(vec3 p){return max(length(p.xz)-rim(p.y),abs(p.y)-.42);}
      float glass(vec3 p){float d=one(p-vec3(0,-.15,.20));vec3 q=vec3(abs(p.x)-.60,p.y+.15,p.z+.34);return min(d,one(q))*.8;}
      vec3 cupm(vec3 p,float s){vec3 a=vec3(1e3);float r=length(p.xz),R=rim(p.y);p.xz=ro(T*.35+s)*p.xz;vec2 f=fan(p.xz,10.);
        float tea=max(f.x*1.0-R+.045,max(p.y-.22,-p.y-.33));U(a,tea*.85,.62,1.);vec2 bb=fan(p.xz,17.)-vec2(.225,0);U(a,length(vec3(bb,p.y-.222).xzy)-.017,1.1,1.);
        U(a,tor(p-vec3(0,.42,0),.340,.013),1.2,0.);U(a,tor(p-vec3(0,.25,0),.330,.007),.9,0.);U(a,cyl(p+vec3(0,.375,0),.262,.042,.018),.8,0.);U(a,tor(p+vec3(0,.31,0),.280,.010),1.,0.);
        float st=6.28318/10.,an=atan(p.z,p.x),aa=mod(an,st)-st*.5;vec3 g=vec3(r*cos(aa),p.y,r*sin(aa));U(a,cap(g,vec3(.282,-.27,0),vec3(.327,.19,0),.011),1.,0.);return a;}
      vec3 map(vec3 p){vec3 a=cupm(p-vec3(0,-.15,.20),0.);vec3 q=vec3(abs(p.x)-.60,p.y+.15,p.z+.34);vec3 b=cupm(q,1.);b.y*=.8;if(b.x<a.x)a=b;
        vec3 s=p-vec3(0,-.60,-.05);U(a,ext(rr(s.xz,vec2(1.0,.72),.30),s.y,.022,.010),.42,0.);U(a,length(vec2(rr(s.xz,vec2(1.0,.72),.30),s.y-.035))-.022,1.,0.);U(a,length(vec2(abs(rr(s.xz,vec2(.88,.60),.22)),s.y-.022))-.008,.9,0.);
        vec3 bk=vec3(abs(p.x)-.62,p.y+.52,p.z-.28);bk.xz=ro(.35)*bk.xz;U(a,ext(rr(bk.xz,vec2(.17,.105),.03),bk.y,.030,.010),.75,1.);vec2 hl=mod(bk.xz+.025,.05)-.025;if(abs(bk.x)<.14&&abs(bk.z)<.08)U(a,ext(length(hl)-.009,bk.y-.031,.006,.002),.05,0.);return a;}`,
    locket: `float d2(vec2 a){return dot(a,a);}float ht(vec2 p){p.x=abs(p.x);if(p.y+p.x>1.)return sqrt(d2(p-vec2(.25,.75)))-.35355;return sqrt(min(d2(p-vec2(0,1)),d2(p-.5*max(p.x+p.y,0.))))*sign(p.x-p.y);}
      vec3 map(vec3 p){vec3 a=vec3(1e3);p.y+=.10;p*=1.-.035*exp(-fract(T*1.1)*5.)-.025*exp(-fract(T*1.1-.22)*6.);
      float s=1.42,h=ht(p.xy/s+vec2(0,.52))*s;float puff=.05+.13*sqrt(clamp(-h*2.4,0.,1.));U(a,max(h,abs(p.z)-puff)*.6-.012,.62,0.);U(a,length(vec2(h+.012,p.z))-.034,1.,0.);
      float z=abs(p.z)-puff;U(a,max(abs(h+.115)-.010,abs(z)-.018)*.7,1.,1.);
      vec2 o=(p.xy-vec2(0,.05))/1.3;vec2 m=vec2(abs(o.x)-.30,o.y);float M=min(seg(vec2(abs(m.x),m.y),vec2(.085,-.12),vec2(.085,.12),.021),seg(vec2(abs(m.x),m.y),vec2(.085,.12),vec2(0,-.02),.021));float O=abs(rr(o,vec2(.095,.125),.09))-.019;U(a,max(min(M,O)*1.3,abs(z)-.028)*.7,1.2,1.);
      U(a,length(vec2(length(p.xy-vec2(0,.55))-.055,p.z))-.019,1.,0.);
      vec2 c=vec2(abs(p.x),p.y-.63);float L=.118;vec2 dr=normalize(vec2(.66,.42));float u=dot(c,dr),v=dot(c,vec2(-dr.y,dr.x));float i=clamp(floor(u/L+.5),0.,11.);u-=i*L;vec3 w=vec3(u,v,p.z);if(mod(i,2.)>.5)w.yz=w.zy;w.x-=clamp(w.x,-.028,.028);U(a,length(vec2(length(w.xy)-.036,w.z))-.013,.95,mod(i,2.)>.5?1.:0.);return a;}`,
    mark: `vec3 map(vec3 p){vec3 a=vec3(1e3);p/=1.05;vec2 id=vec2(clamp(floor(p.x/.56+.5),-1.,1.),p.y>0.?.5:-.5);vec3 q=p-vec3(id*.56,0);float w=max(0.,sin(T*2.-(id.x+1.)*.8-(.5-id.y)*2.2));q.z-=.10*w*w;float r=length(q.xy);
      U(a,ext(r-.284,q.z,.105,.045),.78+.3*w,0.);U(a,ext(abs(r-.205)-.010,q.z-.106,.010,.004),1.1,1.);U(a,length(vec3(q.xy,(q.z-.06)*1.5))-.13,1.,w);U(a,ext(abs(r-.287)-.004,abs(q.z)-.03,.006,.002),.2,1.);return a;}`,
  };
  const GLASS = { hourglass: 1, chai: 1 };
  const TILT = { phone: [.62, .10], telephone: [.55, .34], calendar: [.45, .16], coins: [.30, .24], button: [.62, .22], hourglass: [.40, .20], chai: [.22, .36], locket: [.50, .06], mark: [.60, .18] };
  const ZOOM = { phone: '1.55', telephone: '1.42', calendar: '1.36', coins: '1.48', button: '1.42', hourglass: '1.50', chai: '1.22', locket: '1.22', mark: '1.50' };
  const see = o => `${KIT}${OBJ[o]}
    void main(){vec2 uv=gl_FragCoord.xy/vec2(${'LINES'}.,ROWS.)-.5;uv.y/=asp;uv*=max(1.,asp*.86);vec3 O=vec3(0,0,3.4),V=normalize(vec3(uv*1.02,-ZOOM));
      mat2 A=ro(tilt.x*sin(T*.55)),B=ro(-tilt.y);O.yz=O.yz*B;V.yz=V.yz*B;O.xz=O.xz*A;V.xz=V.xz*A;
      float t=2.,near=1.,gm=1.;vec3 h;bool hit=false;
      for(int i=0;i<110;i++){vec3 p=O+V*t;h=map(p);near=min(near,h.x);float s=h.x;${GLASS[o] ? 'float g=glass(p);gm=min(gm,g);s=min(s,max(abs(g)*.8,.016));' : ''}if(h.x<.0012*t){hit=true;break;}t+=s*.86;if(t>5.4)break;}
      float l=0.,dz=0.,tn=0.;
      if(hit){vec3 p=O+V*t;vec2 e=vec2(.0016,-.0016);vec3 n=normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);
        vec3 L=normalize(vec3(-.55,.75,.75));L.yz=L.yz*B;L.xz=L.xz*A;float df=max(dot(n,L),0.),sh=1.,q=.03;for(int i=0;i<14;i++){float d=map(p+L*q+n*.01).x;sh=min(sh,9.*d/q);q+=clamp(d,.02,.12);}sh=clamp(sh,0.,1.);
        float ao=clamp(1.-3.2*((.03-map(p+n*.03).x)+.5*(.09-map(p+n*.09).x)),0.,1.);float fr=pow(1.-max(dot(n,-V),0.),3.);float sp=pow(max(dot(reflect(V,n),L),0.),26.);
        l=h.y*(.20+.72*df*(.25+.75*sh)+.14*max(dot(n,-V),0.))*(.35+.65*ao)+.45*sp*sh*min(h.y*1.5,1.)+.30*fr*ao;l=max(l,.045);dz=clamp((t-2.2)/2.6,.02,1.);tn=h.z;}
      ${GLASS[o] ? 'float ed=smoothstep(.020,.0,abs(gm));float inn=smoothstep(0.,-.02,gm);l=max(l,ed*.85);l+=inn*.055+.28*smoothstep(.016,0.,abs(gm+.055))*step(uv.x,0.);if(!hit&&gm<.02){dz=.45;}' : ''}
      gl_FragColor=vec4(clamp(l,0.,1.),dz,tn,exp(-max(near,0.)*7.));}`;
  const LINE = `precision highp float;uniform sampler2D a,b;uniform vec2 r;uniform float k,cell,wipe,seed;uniform vec3 ca,cb,ta,tb;
    float h(float n){return fract(sin(n*12.9898)*43758.5453);}
    vec4 pick(sampler2D s,float x,float y){return texture2D(s,vec2(x,y));}
    void main(){vec2 f=gl_FragCoord.xy;float i=floor(f.x/cell),x=(i+.5)*cell/r.x,y=f.y/r.y;
      float d=h(i+seed)*.35+x*.35;float m=smoothstep(d,d+.30,k);float sq=1.-.75*sin(3.14159*m)*step(.001,k)*step(k,.999);
      vec4 p=mix(pick(a,x,y),pick(b,x,y),m);float nb=mix(texture2D(a,vec2(x,y)).w,texture2D(b,vec2(x,y)).w,m);
      vec3 c=mix(ca,cb,m),t=mix(ta,tb,m);float l=pow(p.x,.82)*sq*step(x,wipe*1.3-h(i)*.25);
      float blur=abs(p.y-.46)*1.5;float w=l*cell*.47,dx=abs(f.x-(i+.5)*cell),s=.55+cell*.10+blur*cell*.16;
      float ln=l>.004?1.-smoothstep(w-s*.5,w+s,dx):0.;
      vec3 bc=mix(c,t,p.z);vec3 o=bc*ln*(.45+.75*p.x)+vec3(1)*ln*pow(p.x,3.)*.45;
      o+=c*nb*nb*.13*wipe;o+=bc*l*.10;gl_FragColor=vec4(o+vec3(.0314,.0353,.0314),1);}`;
  const N = 131;
  const scanner = (cv, w, h, dpr, lines = N) => {
    cv.width = w * dpr; cv.height = h * dpr; const gl = context(cv); if (!gl) return { to() {}, hold() {}, end() {}, warm() {} };
    const rows = Math.round(h * 1.35), line = program(gl, LINE), made = {}, asp = w / h;
    const make = o => made[o] || (made[o] = (() => { const pr = program(gl, see(o).replace('ZOOM', ZOOM[o]).replace('LINES', lines).replace('ROWS', rows)), tx = gl.createTexture(), fb = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, tx); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, lines, rows, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tx, 0); return { pr, tx, fb, o }; })());
    let A, B, k = 1, wipe = 0, seed = 1, slow = 16, every = 1, n = 0;
    const look = (m, t) => { gl.useProgram(m.pr.p); gl.bindFramebuffer(gl.FRAMEBUFFER, m.fb); gl.viewport(0, 0, lines, rows); gl.uniform1f(m.pr.u('T'), 2.2 + t / 1000); gl.uniform1f(m.pr.u('asp'), asp); gl.uniform2fv(m.pr.u('tilt'), TILT[m.o]); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const paint = t => { if (!B) return; if (n++ % every === 0) { look(B, t); if (k < 1 && A !== B) look(A, t); } gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(line.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A.tx); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B.tx); gl.activeTexture(gl.TEXTURE0);
      gl.uniform1i(line.u('a'), 0); gl.uniform1i(line.u('b'), 1); gl.uniform2f(line.u('r'), cv.width, cv.height); gl.uniform1f(line.u('k'), k); gl.uniform1f(line.u('cell'), cv.width / lines); gl.uniform1f(line.u('wipe'), wipe); gl.uniform1f(line.u('seed'), seed); [['ca', A.c[0]], ['ta', A.c[1]], ['cb', B.c[0]], ['tb', B.c[1]]].forEach(([n, c]) => gl.uniform3fv(line.u(n), c)); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const lp = watch(cv, (t, dt) => { /* on a slow phone the object is redrawn less often */ slow += (dt - slow) * .05; every = slow > 45 ? 3 : slow > 28 ? 2 : 1; k = Math.min(1, k + dt / 1100); wipe = Math.min(1, wipe + dt / 1100); paint(t); });
    return { warm: o => make(o), to: (o, c, now) => { const m = make(o); n = 0; A = B || m; B = m; m.c = c.map(hex); k = A === B ? 1 : 0; seed++; if (now || still) { A = B; k = wipe = 1; paint(900); } }, hold: lp.hold, end: () => { lp.end(); gl.getExtension('WEBGL_lose_context')?.loseContext(); } };
  };
  R.scanner = scanner;
  // object, line colour, second colour
  const SL = [['phone', '#B8FF3C', '#FF5A4E'], ['telephone', '#FF6A58', '#FFC46B'], ['calendar', '#E3FF8A', '#FF6A58'], ['coins', '#FFC24A', '#F6FF9A'], ['button', '#FFB3A6', '#FF4A3D'], ['hourglass', '#5CFFBE', '#FFD36B'], ['chai', '#8CFFD0', '#FFA046'], ['locket', '#FF9CC4', '#FFE1A8'], ['mark', '#BAFF29', '#FFFFFF']];
  R.styles.push({
    id: 'scan', name: 'Scan lines', bg: '#080908', dark: true,
    why: 'The scan lines from your Spamify Wrapped, with new 3D objects. The old phone has a turning dial and a coiled cord, the coins carry a ₹, and the chai has bubbles.',
    card: { bg: '#080908', dark: true, art: '<canvas class="sc-cv"></canvas>', title: 'Your year in calls, scanned', sub: `${D.total} spam calls, and they all missed you.` },
    steps: ['open', 'total', 'month', 'kinds', 'repeat', 'time', 'chai', 'mom', 'sum'],
    mount(stage, api) {
      const cv = document.createElement('canvas'); cv.className = 'sc-gl'; stage.append(cv, el('sp-grain')); const dpr = api.pic ? 2.25 : Math.min(2, Math.max(1, devicePixelRatio || 1)), sc = scanner(cv, 393, 430, dpr); let warm;
      const T = (n, h, s) => `<div class="sc-tx">${n ? `<b class="${String(n).length > 4 ? 's' : ''}" ${typeof n === 'number' ? `data-n="${n}"` : ''}>${n}</b>` : ''}<h5>${h}</h5>${s ? `<p>${s}</p>` : ''}</div>`;
      const cups = Math.floor(D.mins / 10);
      const show = layers(stage, i => `<div style="--t:${SL[i][1]}">${[
        () => T(0, `${D.name}, your year in calls is here.`, `${D.total} of them were spam. Let’s look.`), () => T(D.total, 'spam calls, and none of them rang.', 'Equal answered every one for you.'), () => T(D.months[D.best], `of them came in ${D.month}.`, 'The noisiest month of your year.'),
        () => T(D.kinds[0][1], 'wanted to give you a loan.', D.kinds.slice(1).map(k => `${k[0]} ${k[1]}`).join(', ')), () => T(D.repeat.calls, 'times, one number was cut off.', `${D.repeat.number} never got through.`), () => T(D.time, 'back in your year.', `${D.total} calls at ${D.secondsPerCall} seconds each.`),
        () => T(cups, 'cups of chai fit in that time.', 'Ten minutes each, in peace.'), () => T(D.mom, 'calls from Mom.', 'You didn’t miss one.'),
        () => `<div class="sc-tx"><h5>${D.name}’s ${D.year}, without spam</h5><dl>${[[D.total, 'blocked'], [D.time, 'saved'], [D.mom, 'from Mom']].map(([a, b]) => `<div><dd>${a}</dd><dt>${b}</dt></div>`).join('')}</dl></div>`,
      ][i]()}</div>`);
      return { show: i => { sc.to(SL[i][0], SL[i].slice(1), api.pic); show(i); clearTimeout(warm); if (SL[i + 1] && !api.pic) warm = setTimeout(() => sc.warm(SL[i + 1][0]), 1300); }, hold: sc.hold, end: () => { clearTimeout(warm); sc.end(); } };
    },
  });
})();
