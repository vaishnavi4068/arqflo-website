// The landing page's 3D scenes and interactions, ported from the design prototype. Loaded by app/page.tsx after hydration.
const BOX=(()=>{const v=[];for(let a=0;a<3;a++)for(const s of[1,-1]){const n=[0,0,0];n[a]=s;const b=(a+1)%3,c=(a+2)%3,q=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,-.5],[.5,.5],[-.5,.5]];if(s<0)q.reverse();for(const[x,y]of q){const p=[0,0,0];p[a]=s*.5;p[b]=x;p[c]=y;v.push(...p,...n)}}return v})();
const SPH=(()=>{const v=[],pt=(a,b)=>{const p=[Math.sin(a)*Math.cos(b),Math.cos(a),Math.sin(a)*Math.sin(b)];return[...p.map(x=>x*.5),...p]};const A=6,B=9;for(let i=0;i<A;i++)for(let j=0;j<B;j++){const a=i/A*Math.PI,a2=(i+1)/A*Math.PI,b=j/B*6.2832,b2=(j+1)/B*6.2832;v.push(...pt(a,b),...pt(a2,b2),...pt(a2,b),...pt(a,b),...pt(a,b2),...pt(a2,b2))}return v})();
const DART=(()=>{const T=[0,0,-.62],L=[-.5,.04,.5],R=[.5,.04,.5],N=[0,.24,.26],K=[0,-.12,.3],v=[],f=(a,b,c)=>{const u=b.map((x,i)=>x-a[i]),w=c.map((x,i)=>x-a[i]);let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const l=Math.hypot(...n);n=n.map(x=>x/l);for(const p of[a,b,c])v.push(...p,...n)};f(T,L,N);f(T,N,R);f(T,K,L);f(T,R,K);f(L,K,N);f(N,K,R);return v})();
const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o};
const nrm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
function look(e,t,u=[0,1,0]){const z=nrm(sub(e,t)),x=nrm(crs(u,z)),y=crs(z,x);return{x,y,z,m:new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])}}
/* ---------- tiny WebGL2 renderer: instanced boxes, shadows, AO, miniature focus, bloom ---------- */
function makeGL(cv,SMS){let BOXM,QUAD;const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
if(!gl)document.documentElement.classList.add('nogl');
const HDR=gl&&(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float'));if(gl)gl.getExtension('OES_texture_float_linear');
const H='#version 300 es\nprecision highp float;precision highp int;precision highp sampler2DShadow;\n';
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,H+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return{p,u}}
/* kinds: 0 plain · 1 city building · 2 page · 3 home · 4 water · 5 light line · 6 road · 7 car · 8 tree */
const VS=`
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec4 a0;layout(location=3)in vec4 a1;layout(location=4)in vec4 a2;layout(location=5)in vec4 a3;layout(location=6)in vec4 a4;
uniform mat4 VP;uniform float uIntro;uniform vec3 uCur;
out vec3 vW,vL,vN,vLn;flat out vec3 vS;flat out vec4 vC;flat out vec4 vX;flat out vec4 vQ;
vec3 rot(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){vL=p*a1.xyz;vS=a1.xyz;vLn=n;vec3 w=a0.xyz+rot(a2,vL);int k=int(a0.w+.5);
 if(k==1||k==8){float d=length(a0.xz);float t=clamp(uIntro*2.2-d/95.,0.,1.);float g=1.-pow(1.-t,3.)*cos(t*7.);w.y=mix(-.2,w.y,g);
  float c=length(a0.xz-uCur.xy);w.y*=1.+uCur.z*.34*exp(-c*c/70.);}
 vW=w;vN=rot(a2,n);vQ=a2;vC=a3;vX=vec4(a0.w,a1.w,a4.xy);gl_Position=VP*vec4(w,1.);}`;
const FS=`
in vec3 vW,vL,vN,vLn;flat in vec3 vS;flat in vec4 vC;flat in vec4 vX;flat in vec4 vQ;
uniform vec3 uEye,uSun,uSunC,uSky,uGnd,uFog;uniform vec2 uFogR;uniform float uNight,uT,uSh;uniform mat4 LP;uniform sampler2DShadow uSM;out vec4 o;
vec3 rot(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float shadow(vec3 w,vec3 n){vec4 l=LP*vec4(w+n*uSh,1.);vec3 s=l.xyz*.5+.5;if(any(greaterThan(abs(s-.5),vec3(.495))))return 1.;float r=0.,px=1./float(textureSize(uSM,0).x),a=h1(gl_FragCoord.xy)*6.28;
 for(int i=0;i<9;i++){float t=a+float(i)*2.4,q=sqrt(float(i)+.5)*.85;r+=texture(uSM,vec3(s.xy+vec2(cos(t),sin(t))*q*px,s.z-.0008));}return r/9.;}
void main(){int k=int(vX.x+.5);vec3 c=vC.rgb;float glow=vC.a;vec3 e=vec3(0);vec3 n=vN,V=normalize(uEye-vW);float gloss=.0;
 if(k==5){float t=fract(vL.x/vS.x+.5-uT*.45+vX.y);o=vec4(c*glow*(.5+3.*pow(t,14.)),1.);return;}
 if(k!=8&&k!=4&&k!=6){vec3 d=vS*.5-abs(vL);float b=min(.055,min(vS.x,min(vS.y,vS.z))*.3);vec3 g=sign(vL)*(1.-smoothstep(0.,b,d))*(1.-abs(vLn));n=normalize(rot(vQ,vLn+g*.9));}
 bool side=abs(vLn.y)<.5;float hu=abs(vLn.x)>.5?vL.z:vL.x,hw=abs(vLn.x)>.5?vS.z:vS.x;
 if(k==1&&side){vec2 g=vec2(hu/.62,vW.y/.66);vec2 f=fract(g),w=fwidth(g);float fade=1.-smoothstep(.25,.8,max(w.x,w.y));
  float m=smoothstep(.16,.22,f.x)*smoothstep(.84,.78,f.x)*smoothstep(.24,.3,f.y)*smoothstep(.86,.8,f.y);m*=step(abs(hu),hw*.5-.12)*step(.3,vW.y);
  float lit=step(.66,h1(floor(g)+vX.y*37.+vLn.xz*9.));m=mix(.36,m,fade);lit=mix(.34,lit,fade);c*=1.-.2*m;gloss=m*.25;e+=m*lit*uNight*vec3(1.35,.78,.33)*(.55+.9*h1(floor(g)+3.));}
 if(k==2){vec2 q=vL.xz/vS.xz+.5;float ln=step(.22,fract(q.y*13.))*step(.12,q.x)*step(q.x,.6+.3*h1(vec2(floor(q.y*13.),vX.y)))*step(.1,q.y)*step(q.y,.92);float hd=step(.86,q.y)*step(q.x,.55);c*=1.-.42*max(ln*step(q.y,.84),hd*step(.12,q.x)*step(q.y,.93))*step(.5,abs(vLn.y));e+=c*vC.a;}
 if(k==3){float f=vX.z;if(side){vec2 u=vec2(hu/hw+.5,vL.y/vS.y+.5);vec2 px=vec2(.07/hw,.07/vS.y);float m=smoothstep(0.,.01,u.x-px.x)*smoothstep(0.,.01,1.-px.x-u.x)*smoothstep(0.,.01,u.y-px.y*1.6)*smoothstep(0.,.01,1.-px.y-u.y);
   float mu=smoothstep(.02,.035,abs(fract(hu/.5)-.5)*.5);m*=mix(.6,1.,mu);vec3 gz=mix(vec3(.16,.23,.21),uSky*.9,.35);c=mix(c,gz,m*f*.86);gloss=m*f*.9;
   float lit=step(.3,h1(vec2(vX.y,vX.y*3.1)));e+=m*f*lit*uNight*vec3(1.7,1.,.42)*(.6+.8*h1(vec2(vX.y*7.,2.)));}}
 if(k==4){float w=sin(vW.z*.9+uT*.8+sin(vW.x*.7))*.5+sin(vW.x*1.7-uT*.6+vW.z*.4)*.5;n=normalize(vec3(w*.06,1.,cos(vW.z*1.3+uT)*.05));gloss=.9;}
 if(k==7){float hd=step(.42,vL.x/vS.x),bk=step(vL.x/vS.x,-.42);e+=uNight*(hd*vec3(2.2,1.9,1.3)+bk*vec3(1.6,.12,.06));}
 float nl=max(dot(n,uSun),0.),sh=nl>0.?shadow(vW,normalize(vN)):0.;
 vec3 hemi=mix(uGnd,uSky,n.y*.5+.5);vec3 L=hemi+uSunC*nl*sh;float fr=pow(1.-max(dot(n,V),0.),4.);
 vec3 col=c*L+gloss*(fr*uSky*1.2+uSunC*sh*pow(max(dot(reflect(-uSun,n),V),0.),60.)*.8+uSky*.12)+e;
 if(k!=2)col+=c*glow;
 if(k==8)col=c*(hemi+uSunC*(nl*.7+.15)*max(sh,.35));
 float d=length(uEye-vW),f=smoothstep(uFogR.x,uFogR.y,d);f=1.-(1.-f)*(1.-f);o=vec4(mix(col,uFog,f*.985),1.);}`;
/* the zoning envelope: a glass volume */
const GV=`layout(location=0)in vec3 p;layout(location=1)in vec3 n;uniform mat4 VP;uniform vec3 uP,uS;out vec3 vW,vL,vN;void main(){vL=p*uS;vN=n;vW=uP+vL;gl_Position=VP*vec4(vW,1.);}`;
const GF=`in vec3 vW,vL,vN;uniform vec3 uS,uEye,uCol;uniform float uA,uRev,uWarn,uT;out vec4 o;
void main(){if(vW.y>uRev)discard;vec3 V=normalize(uEye-vW);float fr=pow(1.-abs(dot(vN,V)),2.5);vec3 d=uS*.5-abs(vL)+abs(vN)*99.;float ed=min(d.x,min(d.y,d.z));float aa=fwidth(ed);float line=1.-smoothstep(.035,.035+aa*1.5,ed);
 vec3 g=abs(fract(vL/2.)-.5)*2.;vec3 gw=fwidth(vL)*1.2;vec3 gl3=(1.-smoothstep(vec3(0.),gw+.012,1.-g))*(1.-abs(vN));float grid=max(gl3.x,max(gl3.y,gl3.z));
 float scan=exp(-abs(vW.y-uRev)*2.2)*step(uRev,uS.y*.5+vW.y-vL.y-.02);float wav=uWarn*(.5+.5*sin(vW.y*5.-uT*14.));
 vec3 c=mix(uCol,vec3(.95,.45,.08),uWarn);float a=.07+fr*.26+grid*.16+line*.85+scan*.8*step(.02,uRev)+wav*.22;o=vec4(c*(1.+line*.5+scan*1.6+uWarn*.5),clamp(a,0.,1.)*uA);}`;
const QV=`out vec2 u;void main(){u=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(u*2.-1.,0.,1.);}`;
const AOF=`in vec2 u;uniform sampler2D D;uniform vec4 P;uniform vec2 N;out vec4 o;
vec3 vp(vec2 q){float z=texture(D,q).r*2.-1.;float vz=-2.*N.x*N.y/(N.y+N.x-z*(N.y-N.x));vec2 n=q*2.-1.;return vec3(-(n.x+P.z)*vz/P.x,-(n.y+P.w)*vz/P.y,vz);}
void main(){vec3 p=vp(u);vec3 n=normalize(cross(dFdx(p),dFdy(p)));float R=min(2.6,-p.z*.05),a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283,s=0.;
 for(int i=0;i<14;i++){float t=a+float(i)*2.4,r=(float(i)+.6)/14.;vec2 q=u+vec2(cos(t)*P.x,sin(t)*P.y)*r*R/(-p.z)*.5;vec3 v=vp(q)-p;float l=length(v);s+=max(dot(v/l,n)-.08,0.)*smoothstep(R*1.6,R*.2,l);}
 o=vec4(clamp(1.-s/14.*2.1,0.,1.));}`;
const BLF=`in vec2 u;uniform sampler2D A;uniform vec2 d;uniform float th;out vec4 o;void main(){vec4 s=vec4(0);float w=0.;for(int i=-6;i<=6;i++){float g=exp(-float(i*i)/14.);vec4 c=texture(A,u+d*float(i));if(th>0.)c.rgb*=smoothstep(th,th+.7,max(c.r,max(c.g,c.b)));s+=min(c,vec4(8.))*g;w+=g;}o=s/w;}`;
const CF=`in vec2 u;uniform sampler2D A,B,M,O,D;uniform vec2 N;uniform vec3 F;uniform float uT,uV,uNight;out vec4 o;
void main(){float z=texture(D,u).r*2.-1.,d=2.*N.x*N.y/(N.y+N.x-z*(N.y-N.x));vec2 px=1./vec2(textureSize(O,0));float ao=0.;for(int i=0;i<4;i++)for(int j=0;j<4;j++)ao+=texture(O,u+(vec2(i,j)-1.5)*px).r;ao/=16.;
 float far=smoothstep(F.x*2.6,F.x*1.5,d);vec3 s=texture(A,u).rgb,b=texture(B,u).rgb;float c=clamp((abs(d-F.x)-F.y)/F.z,0.,1.)*(1.-smoothstep(F.x*2.1,F.x*2.9,d));vec3 col=mix(s,b,c*c)*mix(vec3(1.),mix(vec3(.30,.31,.33),vec3(1.),ao),far*.9);
 col+=texture(M,u).rgb*mix(.25,.9,uNight);col=min(col,vec3(6.));float mx=max(col.r,max(col.g,col.b)),kn=mx>.62?.62+.36*(1.-exp(-(mx-.62)/.5)):mx;col*=kn/max(mx,1e-4);col=mix(col,vec3(kn),smoothstep(1.2,5.,mx)*.45);vec2 q=u-.5;col*=1.-dot(q,q)*uV;
 col=pow(max(col,0.),vec3(1./2.2));col+=(fract(sin(dot(gl_FragCoord.xy+fract(uT)*61.,vec2(12.98,78.23)))*43758.5)-.5)*.018;o=vec4(col,1.);}`;
const SF=`out vec4 o;void main(){o=vec4(1.);}`;
let PR={};
function mesh(v,idx){const vao=gl.createVertexArray();gl.bindVertexArray(vao);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);return{vao,n:v.length/6}}
const ST=20;
function inst(geo,max,dyn){const m=mesh(geo),b=gl.createBuffer(),d=new Float32Array(max*ST);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d.byteLength,dyn?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);for(let i=0;i<5;i++){gl.enableVertexAttribArray(2+i);gl.vertexAttribPointer(2+i,4,gl.FLOAT,false,80,i*16);gl.vertexAttribDivisor(2+i,1)}
  return{vao:m.vao,vn:m.n,b,d,n:0,add(x,y,z,k,sx,sy,sz,seed,q,r,g,bb,glow=0,w=0){const o=this.n++*ST,D=this.d;D[o]=x;D[o+1]=y;D[o+2]=z;D[o+3]=k;D[o+4]=sx;D[o+5]=sy;D[o+6]=sz;D[o+7]=seed;D[o+8]=q[0];D[o+9]=q[1];D[o+10]=q[2];D[o+11]=q[3];D[o+12]=r;D[o+13]=g;D[o+14]=bb;D[o+15]=glow;D[o+16]=w},
  up(){gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferSubData(gl.ARRAY_BUFFER,0,d,0,this.n*ST)},draw(){if(!this.n)return;gl.bindVertexArray(this.vao);gl.drawArraysInstanced(gl.TRIANGLES,0,this.vn,this.n)}}}
function tex(w,h,i,f,t,flt=gl.LINEAR){const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,i,w,h,0,f,t,null);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,flt);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);return x}
function fbo(c,d){const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);if(c)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,c,0);if(d)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,d,0);return f}
let RT=null,SMAP,SFB;const KEEP={};
function useSize(w,h){const k=w+'x'+h;if(KEEP[k])return RT=KEEP[k];RT=null;targets(w,h);KEEP[k]=RT}
function targets(w,h){if(RT){RT.t.forEach(t=>gl.deleteTexture(t));RT.r.forEach(r=>gl.deleteRenderbuffer(r));RT.f.forEach(f=>gl.deleteFramebuffer(f))}
  const I=HDR?gl.RGBA16F:gl.RGBA8,TY=HDR?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,c=(a,b)=>tex(a,b,I,gl.RGBA,TY),q=[w>>2,h>>2],e=[w>>3,h>>3],hf=[w>>1,h>>1];
  const col=c(w,h),dep=tex(w,h,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,gl.NEAREST),ao=tex(...hf,gl.R8,gl.RED,gl.UNSIGNED_BYTE),b1=c(...q),b2=c(...q),m1=c(...e),m2=c(...e);
  const ms=Math.min(4,gl.getInternalformatParameter(gl.RENDERBUFFER,I,gl.SAMPLES)[0]||0),rb=[I,gl.DEPTH_COMPONENT24].map(f=>{const r=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,ms,f,w,h);return r});
  const mf=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,mf);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,rb[0]);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb[1]);
  RT={w,h,q,e,hf,col,dep,ao,b1,b2,m1,m2,mf,cf:fbo(col,dep),af:fbo(ao),b1f:fbo(b1),b2f:fbo(b2),m1f:fbo(m1),m2f:fbo(m2),t:[col,dep,ao,b1,b2,m1,m2],r:rb};RT.f=[mf,RT.cf,RT.af,RT.b1f,RT.b2f,RT.m1f,RT.m2f]}
function glInit(){BOXM=mesh(BOX);QUAD=gl.createVertexArray();PR={m:prog(VS,FS),s:prog(VS,SF),g:prog(GV,GF),a:prog(QV,AOF),b:prog(QV,BLF),c:prog(QV,CF)};
  SMAP=tex(SMS,SMS,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);SFB=fbo(null,SMAP)}
const bind=(u,t,x)=>{gl.activeTexture(gl.TEXTURE0+x);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(u,x)};
/* S: scene state for one frame */
function render(S,sets,glass){const{w,h}=RT,u=(p,n,v)=>{const l=p.u[n];if(l==null)return;typeof v=='number'?gl.uniform1f(l,v):v.length==2?gl.uniform2fv(l,v):v.length==3?gl.uniform3fv(l,v):v.length==4?gl.uniform4fv(l,v):gl.uniformMatrix4fv(l,false,v)};
  const sr=S.shadowR,lv=look(S.sun.map((x,i)=>x*150+(i==1?0:0)),[0,0,0]).m,lo=new Float32Array([1/sr,0,0,0,0,1/sr,0,0,0,0,-1/150,0,0,0,-1,1]);lo[14]=-1;lo[10]=-2/300;const LP=mul(lo,lv);
  gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.depthMask(true);
  gl.bindFramebuffer(gl.FRAMEBUFFER,SFB);gl.viewport(0,0,SMS,SMS);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(PR.s.p);u(PR.s,'VP',LP);u(PR.s,'uIntro',S.intro);u(PR.s,'uCur',S.cur);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,2);for(const s of sets)if(!s.noShadow)s.draw();gl.disable(gl.POLYGON_OFFSET_FILL);
  gl.bindFramebuffer(gl.FRAMEBUFFER,RT.mf);gl.viewport(0,0,w,h);gl.clearColor(...S.fog,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const m=PR.m;gl.useProgram(m.p);for(const[k,v]of Object.entries({VP:S.VP,LP,uIntro:S.intro,uCur:S.cur,uEye:S.eye,uSun:S.sun,uSunC:S.sunC,uSky:S.sky,uGnd:S.gnd,uFog:S.fog,uFogR:S.fogR,uNight:S.night,uT:S.t,uSh:sr/SMS*3.2}))u(m,k,v);bind(m.u.uSM,SMAP,0);for(const s of sets)s.draw();
  if(glass.length){const g=PR.g;gl.useProgram(g.p);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);u(g,'VP',S.VP);u(g,'uEye',S.eye);u(g,'uT',S.t);gl.bindVertexArray(BOXM.vao);for(const c of[gl.FRONT,gl.BACK]){gl.cullFace(c);for(const q of glass){u(g,'uP',q.p);u(g,'uS',q.s);u(g,'uA',q.a);u(g,'uRev',q.rev);u(g,'uWarn',q.warn);u(g,'uCol',q.c);gl.drawArrays(gl.TRIANGLES,0,36)}}gl.cullFace(gl.BACK);gl.depthMask(true);gl.disable(gl.BLEND)}
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,RT.mf);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,RT.cf);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT,gl.NEAREST);
  gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.bindVertexArray(QUAD);const q=(p,f,s)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,...s);gl.useProgram(p.p)},N=[S.near,S.far];
  q(PR.a,RT.af,RT.hf);bind(PR.a.u.D,RT.dep,0);u(PR.a,'P',S.P4);u(PR.a,'N',N);gl.drawArrays(gl.TRIANGLES,0,3);
  const bl=(src,f,s,d,th)=>{q(PR.b,f,s);bind(PR.b.u.A,src,0);u(PR.b,'d',d);u(PR.b,'th',th);gl.drawArrays(gl.TRIANGLES,0,3)};
  bl(RT.col,RT.b1f,RT.q,[1/RT.q[0]*.8,0],0);bl(RT.b1,RT.b2f,RT.q,[0,1/RT.q[1]*.8],0);bl(RT.b2,RT.m1f,RT.e,[1/RT.e[0],0],S.bloomT);bl(RT.m1,RT.m2f,RT.e,[0,1/RT.e[1]],0);
  const c=PR.c;q(c,null,[w,h]);[['A',RT.col],['B',RT.b2],['M',RT.m2],['O',RT.ao],['D',RT.dep]].forEach(([n,t],i)=>bind(c.u[n],t,i));u(c,'N',N);u(c,'F',S.focus);u(c,'uT',S.t);u(c,'uV',S.vig);u(c,'uNight',S.night);gl.drawArrays(gl.TRIANGLES,0,3)}
return{gl,inst,targets,useSize,glInit,render}}

/* ---------- the world ---------- */
let sd=7;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},rr=(a,b)=>a+(b-a)*R(),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mixn=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)},back=t=>{const c=1.4;return 1+(c+1)*(t-1)**3+c*(t-1)**2};
const hex=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255)**2.2),ID=[0,0,0,1];
const qa=(x,y,z,a)=>{const s=Math.sin(a/2);return[x*s,y*s,z*s,Math.cos(a/2)]},qm=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
const ql=(a,b,t)=>{const s=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3]<0?-1:1,o=[0,1,2,3].map(i=>a[i]*(1-t)+b[i]*t*s),l=Math.hypot(...o)||1;return o.map(x=>x/l)};
const qx=d=>{const y=Math.atan2(-d[2],d[0]),p=Math.asin(cl(d[1],-1,1));return qm(qa(0,1,0,y),qa(0,0,1,p))}; /* x axis → d */
const C={paper:hex('#ffffff'),s50:hex('#f8f7f4'),s100:hex('#efede8'),s200:hex('#e5e2db'),s300:hex('#d5d0c7'),s400:hex('#b3ada2'),forest:hex('#3f5e4a'),f300:hex('#8faa97'),f400:hex('#6a8b74'),slate:hex('#7d9fb8'),mauve:hex('#bc9fb2'),amber:hex('#e09a45'),fern:hex('#76ae8c'),glow:[.16,.62,.34]};
/* homes: type → width in bays, colour. Same four colours the product uses for the unit mix */
const HOME=[[1,C.f400,.2],[1,C.slate,.45],[2,C.mauve,.8],[3,C.amber,1]];
const PITCH=16,FH=.62,PODF=4,PFH=.8;
const TIERS=[{w:10,d:8,f:PODF,h:PFH,z:0},{w:8,d:6,f:14,h:FH,z:-.4},{w:6,d:4,f:13,h:FH,z:-.6}];
const LOTS=[[0,0],[3,-1],[-1,2],[1,-2],[-2,-1],[3,2],[-2,1]].map(([i,j])=>({x:i*PITCH,z:j*PITCH,i,j}));
function homes(L,tiers,base){const out=[];let y=base,fl=0;for(const T of tiers){for(let f=0;f<T.f;f++,fl++,y+=T.h){for(let r=0;r<T.d;r++){let x=0;while(x<T.w){const cx=x-T.w/2,cz=r-T.d/2+.5;if(Math.abs(cz)<1&&cx>=-1.01&&cx<1){x++;continue}
      let k=HOME.findIndex(h=>R()<h[2]);if(k<0)k=3;let n=HOME[k][0],lim=(Math.abs(cz)<1&&cx<-1)?-1-cx:T.w-x;if(n>lim){n=Math.max(1,Math.floor(lim));k=n==1?(R()<.4?0:1):2}
      const px=cx+n/2,edge=Math.abs(px)+n/2>T.w/2-.1,ez=Math.abs(cz)>T.d/2-.6;const nx=edge&&!ez?Math.sign(px):0,nz=ez?Math.sign(cz):0;
      out.push({x:L.x+px,y:y+T.h/2,z:L.z+(T.z||0)+cz,w:n,h:T.h,fl,k,s:R(),a:rr(0,6.28),r:rr(13,24),up:rr(4,16),q:qm(qa(0,1,0,rr(-3,3)),qa(1,0,0,rr(-2,2))),nx,nz,o:0,d:rr(0,.05)+(px+T.w/2)*.004});x+=n}}}}
  out.floors=fl;out.top=y;return out}
/* a scheme is a number of homes and a mix. The same homes are packed floor by floor, so bigger homes need more floors */
const DRAFT=[.15,.60,.92],WIDE=[.8,1.2,1.9,2.7],NMAX=640,N0=530,ROOM=N0+12,MAXF=34;
function plan(n,mix){let i=0,top=0;for(let fl=0;fl<MAXF&&i<NMAX;fl++){const q=fl<TIERS[1].f?TIERS[1]:TIERS[2],y=yFloor(fl)+FH/2;for(let r=0;r<q.d;r++){const cz=r-q.d/2+.5,seg=Math.abs(cz)<1?[[-q.w/2,q.w/2-1],[1,q.w/2-1]]:[[-q.w/2,q.w]];for(const[x0,len]of seg){const row=[];let sum=0;while(i<NMAX){const u=UN[i];let k=mix.findIndex(m=>u.s<m);if(k<0)k=3;const wd=WIDE[k];if(row.length&&sum+wd*.5>len)break;u.k=k;row.push([u,wd]);sum+=wd;i++}
    let x=x0;for(const[u,wd]of row){const ww=wd*len/sum;u.tx=x+ww/2;u.ty=y;u.tz=q.z+cz;u.tw=ww;u.fl=fl;x+=ww;const edge=u.tx-ww/2<-q.w/2+.1||u.tx+ww/2>q.w/2-.1,ez=Math.abs(cz)>q.d/2-.6;u.nx=edge&&!ez?Math.sign(u.tx):0;u.nz=ez?Math.sign(cz):0;if(u.i<n)top=fl+1}}}}return top}
let PARTS=[],city,trees,dyn,sph,dart,UN,PAGES,CARS=[],THREADS,trail=[];
const BASE=PODF*PFH+.15,TOTAL=TIERS[1].f+TIERS[2].f,yFloor=f=>BASE+f*FH;
function build(){city=inst(BOX,7000);trees=inst(SPH,3200);dyn=inst(BOX,9000,1);sph=inst(SPH,80,1);dart=inst(DART,1,1);
  const isLot=(i,j)=>LOTS.some(l=>l.i==i&&l.j==j),roofs=[],N=11,RIV=-4;
  city.add(0,-.35,0,6,700,.3,700,0,ID,...C.s300.map((c,q)=>c*[.80,.82,.83][q]));
  city.add(RIV*PITCH,-.17,0,4,PITCH+4,.1,700,0,ID,...hex('#8fb0b4'));for(const j of[-3,0,3])city.add(RIV*PITCH,.05,j*PITCH+8,0,PITCH+6,.25,2.6,0,ID,...C.s200);
  for(let i=-N;i<=N;i++)for(let j=-N;j<=N;j++){if(i==RIV)continue;const X=i*PITCH,Z=j*PITCH,D=Math.hypot(i,j);if(D>N+.5)continue;const lot=isLot(i,j);
    city.add(X,-.08,Z,0,12.8,.26,12.8,0,ID,...(!i&&!j?C.f300.map(c=>c*1.15):lot?C.s300.map(c=>c*.82):C.s200));
    for(let e=0;e<5;e++)if(R()<.55&&!lot){const a=rr(-6,6),sde=R()<.5?-6.1:6.1,q=rr(.6,1);const[tx,tz]=R()<.5?[a,sde]:[sde,a];trees.add(X+tx,.5+q*.45,Z+tz,8,q,q*1.15,q,0,ID,...C.fern.map(c=>c*rr(.55,.85)))}
    if(lot)continue;
    if(R()<.1&&D>1.5){for(let t=0;t<16;t++){const q=rr(.8,1.7);trees.add(X+rr(-5.4,5.4),.3+q*.5,Z+rr(-5.4,5.4),8,q,q*1.15,q,0,ID,...C.fern.map(c=>c*rr(.5,.85)))}city.add(X,.07,Z,0,12,.1,12,0,ID,...C.f300);continue}
    const tall=ss(4.2,8,D),sx=R()<.75?2:1,sz=R()<.7?2:R()<.5?3:1;for(let a=0;a<sx;a++)for(let b=0;b<sz;b++){if(R()<.06)continue;const w=11.4/sx,d=11.4/sz,bw=w-rr(.5,1.6),bd=d-rr(.5,1.4),h=mixn(rr(1.5,D<1.6?3:D<3?4.2:7),rr(5,30)*(R()<.4?1:.45),tall),x=X-5.7+w*(a+.5),z=Z-5.7+d*(b+.5),c=[C.paper,C.s50,C.s100,C.s200][R()*4|0].map((q,_,A)=>q*(A.k??=rr(.8,.98)));
      city.add(x,.05+h/2,z,1,bw,h,bd,R(),ID,...c);roofs.push([x,h,z]);let top=h+.05;if(R()<.4&&h>3){const h2=h*rr(.2,.5);city.add(x+rr(-.4,.4),top+h2/2,z,1,bw*.66,h2,bd*.66,R(),ID,...c);top+=h2}
      if(R()<.7)city.add(x+rr(-1,1),top+.18,z+rr(-.8,.8),1,rr(.6,1.3),.36,rr(.5,1),0,ID,...C.s300)}}
  city.up();trees.up();
  sd=77;UN=Array.from({length:NMAX},(_,i)=>({i,s:(i*.618034+.31)%1,a:rr(0,6.28),r:rr(13,24),up:rr(4,16),q:qm(qa(0,1,0,rr(-3,3)),qa(1,0,0,rr(-2,2))),o:0,h:FH,d:rr(0,.07),v:i<N0?1:0}));UN.floors=plan(N0,DRAFT);for(const u of UN){u.x=u.tx;u.yy=u.y=u.ty;u.z=u.tz;u.w=u.tw;u.c=HOME[u.k][1].slice()}
  /* pages: leave rooftops, storm over the lot, then land on the envelope's faces */
  const env=envelope(),faces=[];for(const b of env){const[x,y,z]=b.p,[w,h,d]=b.s;faces.push([w*h,()=>[x+rr(-.5,.5)*w,y+rr(-.5,.5)*h,z+d/2,0,0,1]],[w*h,()=>[x+rr(-.5,.5)*w,y+rr(-.5,.5)*h,z-d/2,0,0,-1]],[d*h,()=>[x+w/2,y+rr(-.5,.5)*h,z+rr(-.5,.5)*d,1,0,0]],[d*h,()=>[x-w/2,y+rr(-.5,.5)*h,z+rr(-.5,.5)*d,-1,0,0]],[w*d*.5,()=>[x+rr(-.5,.5)*w,y+h/2,z+rr(-.5,.5)*d,0,1,0]])}
  const A=faces.reduce((s,f)=>s+f[0],0);PAGES=Array.from({length:innerWidth<700?900:1500},(_,i)=>{let q=R()*A,f=0;while((q-=faces[f][0])>0)f++;const t=faces[f][1](),n=t.slice(3),h=R()**.8;return{s:roofs[R()*roofs.length*.55|0]||roofs[0],h,a:rr(0,6.283),r:4+h*h*17+rr(-1.6,2.6),y:2.5+h*25,v:rr(.7,1.3)*(1.35-h*.7),t,tq:n[1]?qa(0,1,0,(R()*4|0)*1.5708):n[0]?qm(qa(0,0,1,-n[0]*1.5708),qa(0,1,0,1.5708)):qa(1,0,0,n[2]*1.5708),ax:nrm([rr(-1,1),rr(-1,1),rr(-1,1)]),w:rr(.5,2),d:R(),sd:R()}});
  const ext=UN.filter(u=>u.i<N0-60&&(u.nx||u.nz));THREADS=Array.from({length:46},(_,i)=>({u:ext[(i*61+17)%ext.length],i}));
  for(let i=0;i<150;i++){const ax=R()<.5,ln=Math.round(rr(-7,6))*PITCH+8;CARS.push({ax,ln:ln+(R()<.5?.8:-.8),p:rr(-120,120),v:rr(2.2,4.6),c:[C.paper,C.s400,C.forest,C.slate,C.amber,C.s100][R()*6|0]});const c=CARS[i];c.v*=c.ln%PITCH>8||c.ln%PITCH<-8?1:-1}
  for(let l=0;l<PODF;l++)for(let i=0;i<9;i++)for(const s of[-1,1])if(R()<.8)CARS.push({pk:1,x:-4.2+i*1.05,z:s*3.25,l,d:R()*.4+l*.12,c:[C.paper,C.s400,C.forest,C.slate,C.amber,C.mauve][R()*6|0]});
  /* the parts of a building, scattered with the pages, then landing where they belong */
  sd=313;const KIND=[[[.24,2.6,.24],C.forest],[[.15,3,.15],WATER],[[.36,2.2,.36],AIR],[[.62,.2,.32],C.amber,7],[[1.9,.57,.95],C.mauve,3],[[2.6,.22,.22],C.forest]];
  PARTS=Array.from({length:innerWidth<700?84:150},(_,i)=>{const n=i%6,[z,c,ty]=KIND[n],up=R()<.5,q=up?TIERS[2]:TIERS[1],y0=BASE+(up?TIERS[1].f*FH:0),y=y0+rr(.1,.9)*q.f*q.h,ex=R()<.5,X=ex?(R()<.5?-1:1)*(q.w/2-.2):Math.round(rr(-q.w/4,q.w/4))*2,Z=ex?Math.round(rr(-q.d/4,q.d/4))*2:(R()<.5?-1:1)*(q.d/2-.2),ri=RISERS[i%5],h=R();
    const t=n==1||n==2?[ri[0],rr(2,BASE+TOTAL*FH-2),ri[1]]:n==3?[-4.2+(R()*9|0)*1.05,.3+(R()*PODF|0)*PFH,2.7*(R()<.5?-1:1)]:n==4?[rr(-2,2),y,rr(-1.4,1.4)-.5]:[X,y,Z+q.z];
    const col=n==4?HOME[R()*4|0][1]:n==3?[C.paper,C.slate,C.amber,C.forest][R()*4|0]:c;return{z,col,ty:ty||0,s:roofs[R()*roofs.length*.55|0]||roofs[0],r:6+h*13,y:4+h*21,v:rr(.7,1.2),a:rr(0,6.283),ax:nrm([rr(-1,1),rr(-1,1),rr(-1,1)]),w:rr(.4,1.3),d:R(),t,tq:n==3?qa(0,1,0,1.5708):ID}})}
/* structure and services: one drawing, used by the story and the models below it */
const WATER=hex('#2f7fb5'),AIR=hex('#e0862f'),RISERS=[[-2.1,-2.3,WATER,.13],[-1.75,-2.3,WATER,.13],[1.5,-2.3,AIR,.3],[2.6,-1.2,WATER,.13],[2.6,.5,AIR,.3]];
function systems(D,S,L,tiers,base,g,rs,t,nt=0){if(g<=.01)return;const sc=nt?C.fern:C.forest,em=nt?.8:.12;const H=tiers.reduce((a,q)=>a+q.f*q.h,0),top=base+H*cl(g*1.4);let y=base;
  for(const q of tiers){const h=q.f*q.h,hh=Math.min(h,top-y);if(hh>0)for(let x=-q.w/2;x<=q.w/2;x+=2)for(let z=-q.d/2;z<=q.d/2;z+=2){if(Math.abs(x)<q.w/2&&Math.abs(z)<q.d/2)continue;D.add(L.x+x*(1-.3/q.w),y+hh/2,L.z+(q.z||0)+z*(1-.3/q.d),0,.2,hh,.2,0,ID,...sc,nt*.45)}y+=h}
  const k=cl(g*1.7-.7),pt=(base+H+.7)*k;if(k<=0)return;
  rs.forEach(([x,z,c,w],i)=>{D.add(L.x+x,pt/2,L.z+z,0,w,pt,w,0,ID,...c,em);let y=base,n=i;for(const q of tiers)for(let f=0;f<q.f;f++,n++,y+=q.h){if(n%3||y>pt)continue;const e=q.w/2-.5,s=x<0?-1:1,ln=Math.max(.2,Math.min(2.4,e-Math.abs(x)+1.2))*k;D.add(L.x+x-s*ln/2,y+q.h-.16,L.z+z,0,ln,w*.75,w*.75,0,ID,...c,em)}
    D.add(L.x+x,base+H+.75*k,L.z+z,0,w*3.4,.45*k,w*3.4,0,ID,...C.s300);for(let j=0;j<2;j++){const u=(t*.11+i*.23+j*.5)%1;S.add(L.x+x,u*pt,L.z+z,0,w*1.9,w*1.9,w*1.9,0,ID,...c,2.2)}})}
function envelope(up=0){let y=.05;return TIERS.map(T=>{const h=T.f*T.h+(T==TIERS[0]?.15+up:T==TIERS[2]?-up:0),m=.32,b={p:[LOTS[0].x,y+h/2+.02,LOTS[0].z+T.z],s:[T.w+m*2,h+(T==TIERS[2]?.5:0),T.d+m*2]};if(T==TIERS[2])b.p[1]+=.25;y+=h;return b})}
const ENVTOP=()=>{const e=envelope()[2];return e.p[1]+e.s[1]/2};
/* other lots: any shape, built on click */
function sprout(L){const w=[6,8,10][Math.random()*3|0],d=[4,6,8][Math.random()*3|0];sd=1+Math.random()*1e6|0;const t=[{w,d,f:3+Math.random()*7|0,h:FH}];if(Math.random()<.75)t.push({w:Math.max(4,w-2),d:Math.max(4,d-2),f:4+Math.random()*12|0,h:FH});L.H=homes(L,t,.1);L.T=t;L.born=performance.now()}

/* ---------- three small models below the story, drawn by one shared renderer ---------- */
function minis(){const gc=document.createElement('canvas'),G=makeGL(gc,1536);if(!G.gl)return;G.glInit();
  const BG=hex('#0d1216'),box=G.inst(BOX,4200,1),ball=G.inst(SPH,400,1),arrow=G.inst(DART,1,1),sets=[box,ball,arrow];
  const near=(u,k)=>{u.forEach(h=>{h.r*=k;h.up*=k});return u};
  /* cities: buildings [x,z,w,d,h,tone], same slots morph from one city to the next */
  sd=41;const tone=()=>rr(.55,.95),far=(x,z,l,r=5)=>Math.hypot(x-l[0],z-l[1])>r;
  const CITY=[(()=>{const b=[],t=[],l=[5.5,6];for(let i=-3;i<3;i++)for(let j=-3;j<3;j++)for(const a of[0,1])for(const c of[0,1]){const x=i*7.2+2.2+a*3,z=j*7.2+2.2+c*3;if(Math.abs(z-x*.4+5)<4.4){continue}if(!far(x,z,l))continue;const dt=Math.exp(-((x-9)**2+(z-3)**2)/110);if(R()<.13){t.push([x,z]);continue}b.push([x,z,rr(2,2.7),rr(2,2.7),rr(.9,2.4)+dt*rr(2,13),tone()])}
      return{b,t,l,w:[[0,-5,62,5,-.38]],T:[{w:6,d:5,f:4,h:.5},{w:4,d:4,f:15,h:.5}]}})(),
    /* Dubai: the coast, one great road with towers along it, low houses behind */
    (()=>{const b=[],t=[],l=[5.6,5.2],road=[[0,-4.6,46,3]];for(let x=-20.5;x<=21;x+=3.1)for(let z=-11.5;z<=21;z+=2.9){if(Math.abs(z+4.6)<2.7)continue;if(!far(x,z,l,4.8))continue;const by=Math.abs(z+4.6)<5.2;if(!by&&R()<.2){if(R()<.35)t.push([x,z]);continue}if(by&&R()<.12)continue;b.push([x,z,by?1.9:rr(1.8,2.5),by?1.9:rr(1.7,2.3),by?rr(5,14):rr(.6,1.3),tone()])}
      b.push([-7,2.6,3,3,9.5,.95],[-7,2.6,2,2,14.5,.95],[-7,2.6,1,1,19,.95]);return{b,t,l,road,w:[[0,-18.4,46,9,0]],T:[{w:7,d:7,f:3,h:.5},{w:4,d:4,f:18,h:.5}]}})(),
    /* your city: an empty plinth and one lot, the question the story opened with */
    {b:[],t:[],l:[0,0],w:[],T:[{w:9,d:9,f:1,h:.5}],ask:1}];
  /* keep the view to the lot open */CITY.forEach(c=>{for(const b of c.b){const x=b[0]-c.l[0],z=b[1]-c.l[1],s=x*.68+z*.73,o=Math.abs(x*.73-z*.68);if(s>0&&o<6.5)b[4]=Math.min(b[4],1.6+s*.3+b[5])}c.b.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);c.H=near(homes({x:c.l[0],z:c.l[1]},c.T,.1),.32)});const SLOT=Math.max(...CITY.map(c=>c.b.length));
  let city=0,prev=0,cT=-9,auto=!calm,kind=0;const kw=[1,0,0];
  /* report */
  const RT_=[{w:8,d:6,f:12,h:.6},{w:6,d:4,f:9,h:.6}],RH=near(homes({x:2,z:-1},RT_,2.3),.5);
  /* what comes next: one building, three depths of detail */
  const NT=[{w:10,d:6,f:9,h:.62},{w:6,d:4,f:8,h:.62}],NL={x:0,z:0},NH=near(homes(NL,NT,2.3),.5),NR=[[-3.4,1.7,WATER,.13],[-3.05,1.7,WATER,.13],[1.2,1.7,AIR,.3],[2.5,1.3,WATER,.13]],nw=[1,0,0];let stage=0;
  const view=(az,el,r,ty,asp)=>{const e=[Math.cos(el)*Math.sin(az)*r,ty+Math.sin(el)*r,Math.cos(el)*Math.cos(az)*r],V=look(e,[0,ty,0]),n=2,F=300,f=1/Math.tan(.3),P=new Float32Array([f/asp,0,0,0,0,f,0,0,0,0,-(F+n)/(F-n),-1,0,0,-2*F*n/(F-n),0]);return{e,r,VP:mul(P,V.m),P4:[f/asp,f,0,0],n,F}};
  const fly=(t,r,y,s)=>{const a=t*.7,v=[-Math.sin(a),.12*Math.cos(t*1.3),Math.cos(a)];arrow.add(Math.cos(a)*r,y+Math.sin(t*1.3)*.7,Math.sin(a)*r,0,s,s,s,0,qm(qm(qx(nrm(v)),qa(0,1,0,-1.5708)),qa(0,0,1,.35)),.10,.42,.22,1.4)};
  const outline=(x,z,w,d,g)=>{for(const[a,b,c,e]of[[0,d/2,w,.12],[0,-d/2,w,.12],[w/2,0,.12,d],[-w/2,0,.12,d]])box.add(x+a,.16,z+b,0,c,.1,e,0,ID,...C.glow,g)};
  const draw={
   city(t,s,asp){const u=t-cT,a=CITY[prev],b=CITY[city],m=ss(0,1.1,u);box.add(0,-.55,0,0,46,1,46,0,ID,...hex('#3a4148'));
     for(let i=0;i<SLOT;i++){const p=a.b[i],q=b.b[i];if(!p&&!q)continue;const k=ss(0,1,cl((u-(i/SLOT)*.5)/.8)),A=p||[q[0],q[1],q[2],q[3],0,q[5]],B=q||[p[0],p[1],p[2],p[3],0,p[5]],dip=1-.55*Math.sin(k*Math.PI),v=A.map((x,n)=>mixn(x,B[n],k)),h=v[4]*dip;if(h>.05)box.add(v[0],h/2,v[1],1,v[2],h,v[3],i*.137%1,ID,...C.s100.map(c=>c*v[5]))}
     CITY.forEach((c,i)=>{const w=i==city?(prev==city?1:m):i==prev?1-m:0;if(w<=.01)return;for(const q of c.w)box.add(q[0],-.09-(1-w)*.4,q[1],4,q[2]*(i==0?.74:1),.16,q[3],0,qa(0,1,0,q[4]),...hex('#3f6f7c'));for(const q of c.road||[])box.add(q[0],.3*w,q[1],0,q[2],.18*w,q[3],0,ID,...hex('#8d9094'));if(c.park)box.add(c.park[0],-.05-(1-w)*.4,c.park[1],0,c.park[2],.16,c.park[3],0,ID,...hex('#4f735c'));for(const q of c.t)ball.add(q[0],.55*w,q[1],8,1.1*w,1.3*w,1.1*w,0,ID,...C.fern.map(z=>z*.8))});
     const L=b.l,T0=b.T[0],bt=u-.7,glass=[];outline(L[0],L[1],T0.w+1.6,T0.d+1.6,3*m);if(b.ask){const v=T/2.1,c=v%1,q=DREAM[(v|0)%DREAM.length],k=m*ss(0,.12,c)*(1-ss(.7,1,c));let y=.1;for(const[w,h,d,x,z]of q){glass.push({p:[x,y+h/2,z],s:[w,h,d],a:k,rev:.1+13*ss(0,.5,c),warn:0,c:[.2,.75,.42]});y+=h}}else if(bt>0){homesDraw(b.H,cl(bt/2),0,99,false,.22,box);const top=b.H.top;box.add(L[0],top/2*cl(bt/2),L[1],0,1.9,top*cl(bt/2),1.9,0,ID,...C.s300)}let y=.1;if(!b.ask)for(const g of b.T){const h=g.f*g.h;glass.push({p:[L[0],y+h/2,L[1]],s:[g.w+.5,h,g.d+.5],a:.9*m,rev:22*ss(.3,1.1,u),warn:0,c:[.2,.75,.42]});y+=h}
     fly(t,17,13,3);return{c:view(.75+s.az+Math.sin(t*.15)*.12,.52,asp<1.05?104:92,-1,asp),sh:34,glass}},
   rep(t,s,asp){for(let i=0;i<3;i++)kw[i]+=((i==kind?1:0)-kw[i])*.1;for(let i=0;i<4;i++)box.add(i*.25,-.3-i*.45,i*.2,i?0:2,24,.28,30,.4,qa(0,1,0,.05*i*(i%2?1:-1)),...C.s100.map(c=>c*(i?.7:.62)),i?0:.05);
     /* on the top sheet: a floor plan, and the count of homes as four bars */
     const ink=C.forest,ln=(x,z,w,d)=>box.add(x,.0,z,0,w,.1,d,0,ID,...ink);box.add(-1.6,-.14,8.6,0,17,.06,8.6,0,ID,...C.s100.map(v=>v*.66));for(const z of[5.4,8,9.4,12])ln(-4.4,z,9.6,.16);for(const x of[-9.2,.4])ln(x,8.7,.16,6.7);for(const x of[-6.8,-4.4,-2]){ln(x,6.7,.13,2.6);ln(x+.5,10.7,.13,2.6)}[[.15,HOME[0][1]],[.45,HOME[1][1]],[.32,HOME[2][1]],[.08,HOME[3][1]]].forEach(([v,c],i)=>box.add(2.4+v*4.4,.02,6.2+i*1.7,0,.4+v*8.8,.16,.9,0,ID,...c));
     const am=hex('#e09a45');for(let l=0;l<=4;l++)box.add(2,l*.55,-1,0,10,.12,8,0,ID,...C.s100.map((c,i)=>mixn(c,am[i],kw[2]*.85)),kw[2]*.5);for(let i=0;i<6;i++)for(const z of[-3.8,3.8])box.add(-2.7+i*1.88,1.1,-1+z,0,.16,2.2,.16,0,ID,...C.s200);
     for(let l=0;l<4;l++)for(let i=0;i<7;i++)if((i*3+l*5)%4)box.add(-1.6+i*1.2,.2+l*.55,1.8,7,.62,.2,.32,0,qa(0,1,0,1.57),...[C.s400,C.slate,C.forest][(i+l)%3]);
     homesDraw(RH,1,1-kw[1],99,false,kw[1]*.35,box);const g=[],top=RH.top;box.add(2,top/2+.2,-1,0,1.9,top+.3,1.9,0,ID,...C.s300);let y=2.3;for(const q of RT_){const h=q.f*q.h+.3;g.push({p:[2,y+h/2,-1],s:[q.w+.9,h,q.d+.9],a:.25+kw[0]*.75,rev:99,warn:0,c:[.2,.75,.42]});y+=h-.3}
     fly(t+2,10,17,2);const c=view(.55+s.az+Math.sin(t*.17)*.14,.42,asp<1.05?74:68,4.5,asp);s.pins=[[2+3,top+.4,-1+2],[2+4,6.5,-1+3],[2+5,1,-1+4]].map(w=>{const m=c.VP,x=m[0]*w[0]+m[4]*w[1]+m[8]*w[2]+m[12],y=m[1]*w[0]+m[5]*w[1]+m[9]*w[2]+m[13],k=m[3]*w[0]+m[7]*w[1]+m[11]*w[2]+m[15];return[x/k*.5+.5,-y/k*.5+.5]});return{c,sh:30,glass:g}},
   next(t,s,asp){for(let i=0;i<3;i++)nw[i]+=((i==stage?1:0)-nw[i])*.08;const[a,b,c]=nw,f=cl(b+c),g=[];box.add(0,-.35,0,0,26,.6,20,0,ID,...hex('#3a4148'));outline(0,0,14,11,2.4);
     for(let l=0;l<=4;l++)box.add(0,.05+l*.55,0,0,11.4,.12,7.6,0,ID,...C.s100);for(let i=0;i<7;i++)for(const z of[-3.6,3.6])box.add(-5.4+i*1.8,1.1,z,0,.16,2.2,.16,0,ID,...C.s200);for(let l=0;l<4;l++)for(let i=0;i<8;i++)if((i*3+l*5)%4)box.add(-4.4+i*1.25,.28+l*.55,2.9,7,.62,.2,.32,0,qa(0,1,0,1.57),...[C.s400,C.slate,C.forest][(i+l)%3],c*.3);
     homesDraw(NH,1,f,99,false,a*.16,box,c,[.42,.91],NL);let y=2.3;for(const q of NT){const h=q.f*q.h;g.push({p:[0,y+h/2,0],s:[q.w+.9,h+.2,q.d+.9],a:a*.95+.08,rev:99,warn:0,c:[.2,.75,.42]});if(f>.02)for(let k=0;k<=q.f;k++)box.add(0,y+k*q.h,0,0,q.w+.1+.7*f*(1-c),.07,q.d+.1+.9*f*(1-c),0,ID,...C.s100);y+=h}box.add(0,y/2+.3,0,0,1.9,y+.6,1.9,0,ID,...C.s300);
     systems(box,ball,NL,NT,2.3,c,NR,t,1);if(f>.02)for(let i=0;i<9;i++)for(const z of[-8,8])ball.add(-10+i*2.5,.3+.8*f,z,8,1.5*f,1.8*f,1.5*f,0,ID,...C.fern.map(v=>v*.8));
     fly(t+3,12,17,2);return{c:view(.45+s.az+Math.sin(t*.16)*.13,.27-.13*c,asp<1.05?66:60-6*c,6.6,asp),sh:28,glass:g}}
  };
  const V=[['#c-city','city'],['#c-rep','rep'],['#c-next','next']].map(([q,k])=>{const el=$(q),s={el,x:el.getContext('2d'),k,az:0,v:0,on:false};new IntersectionObserver(e=>s.on=e[e.length-1].isIntersecting,{rootMargin:'80px'}).observe(el);let d=null;const h=el.parentElement;h.addEventListener('pointerdown',e=>d=e.clientX);addEventListener('pointermove',e=>{if(d!=null){s.v=-(e.clientX-d)*.006;s.az+=s.v;d=e.clientX}});for(const n of['pointerup','pointercancel'])addEventListener(n,()=>d=null);return s});
  let l0=performance.now(),T=0,first=true,sc=1,slow=0;const flags=$$('.flag');
  function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-l0)/1000);l0=now;if(document.hidden)return;T+=dt*(calm?.25:1);let drew=false;
    for(const s of V){if(!s.on)continue;if(s.k=='city'){if(first){first=false;cT=T}else if(auto&&T-cT>6)pickCity((city+1)%CITY.length)}s.v*=.93;s.az+=s.v*.2;
      const d=Math.min(devicePixelRatio||1,1.6)*sc,w=Math.round(s.el.clientWidth*d/8)*8,h=Math.round(s.el.clientHeight*d/8)*8;if(!w||!h)continue;if(s.el.width!=w||s.el.height!=h){s.el.width=w;s.el.height=h}if(gc.width<w)gc.width=w;if(gc.height<h)gc.height=h;G.useSize(w,h);
      for(const b of sets)b.n=0;const o=draw[s.k](T,s,w/h);for(const b of sets)b.up();const c=o.c;
      G.render({VP:c.VP,P4:c.P4,near:c.n,far:c.F,eye:c.e,sun:nrm([.5,.72,.45]),fog:BG,sunC:[1.0,.92,.80],sky:hex('#4a5a70'),gnd:hex('#2c2f35'),fogR:[c.r*1.9,c.r*3],night:o.night??.85,t:T,intro:1.5,cur:[0,0,0],shadowR:o.sh,focus:[c.r,c.r*.5,c.r*2],vig:0,bloomT:.42},sets,o.glass);
      s.x.drawImage(gc,0,gc.height-h,w,h,0,0,w,h);drew=true;if(s.pins)flags.forEach((f,i)=>{f.style.transform=`translate(${s.pins[i][0]*s.el.clientWidth}px,${s.pins[i][1]*s.el.clientHeight}px) translate(24px,-50%)`;f.classList.add('up');f.classList.toggle('on',i==kind)})}
    if(drew&&dt>.03){if(++slow>50&&sc>.6){sc*=.8;slow=0}}else slow=Math.max(0,slow-.5)}
  /* pickers */
  const picker=(id,fn)=>{const bs=$$(id+' button'),set=(i,f)=>{bs.forEach((b,j)=>{b.setAttribute('aria-selected',i==j);b.tabIndex=i==j?0:-1});if(f)bs[i].focus()};bs.forEach((b,i)=>{b.onclick=()=>{auto=id=='#cities'?false:auto;fn(i)};b.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=(i+d+bs.length)%bs.length;if(id=='#cities')auto=false;fn(n);bs[n].focus()}}});return set};
  const sC=picker('#cities',i=>pickCity(i)),sK=picker('#kinds',i=>{kind=i;sK(i)}),sN=picker('#stages',i=>{stage=i;sN(i)});sN(0);function pickCity(i){sC(i);if(i==city)return;prev=city;city=i;cT=T}sC(0);sK(0);
  requestAnimationFrame(loop)}

/* ---------- the story: one number, p, from 0 to 6 ---------- */
const cv=document.getElementById('gl'),{gl,inst,targets,glInit,render}=makeGL(cv,innerWidth<700?1536:3072);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],Q=new URLSearchParams(location.search),FIX=Q.has('p')?+Q.get('p'):null,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SC=7,SN=9,lines=$$('.line'),floors=$$('.rail button');
/*        lot   storm  shape  homes  push   source city */
const K={ r:  [50,   66,    48,    45,    50,    47,   118],
  az: [.62,  .95,   1.75,  2.45,  3.05,  3.85, 4.75],
  el: [.50,  .24,   .25,   .33,   .27,   .30,  .50],
  ty: [1.5,  12,    9.2,   9.2,   11,    10.5, 3],
  sx: [.20,  .20,   .24,   .24,   .24,   .24,  .16],
  arR:[7.5,  13,    9.5,   10,    10.5,  9.5, 34],
  arY:[5,    15,    13,    15,    21,    16,   24],
  night:[0,  0,     0,     0,     0,     .22,  1]};
const DAY=[['#e4e2dc','#fff0dc',1.5,'#b6c2cd','#9a9388'],['#c3c5c4','#ffe9d2',.95,'#9aa6b1','#837d74'],['#dfe1dc','#fff0dc',1.45,'#b2c0c6','#96918a'],['#e4e2dc','#fff0dc',1.5,'#b6c2cd','#9a9388'],['#e4e2dc','#fff0dc',1.5,'#b6c2cd','#9a9388'],['#dccdbd','#ffcf9f',1.6,'#98a2b8','#857468'],['#0d1216','#7f9cc8',.30,'#253243','#141519']].map(d=>[hex(d[0]),hex(d[1]).map(c=>c*d[2]),hex(d[3]),hex(d[4])]);
const SUN=[[.55,.75,.42],[.3,.8,.5],[.62,.62,-.3],[.35,.66,-.62],[.2,.62,-.7],[-.62,.34,-.55],[-.5,.7,.3]].map(nrm);
const DREAM=[[[9,3,8,0,0],[5,8,5,-1,0]],[[10,2.4,3.4,0,-3],[3.4,5,9,-3.2,0]],[[6,10,6,1,0]],[[10,1.8,9,0,0],[8,1.8,7,0,0],[6,1.8,5,0,0],[4,1.8,3,0,0]]];
/* sp counts the eight scenes. The opened-up building (scene 5) pauses p, so every other scene keeps its timing */
/* the mix scene (6) holds p as well, on the same building */
const toP=s=>s<3.2?s:s<4.2?3.2:s<5.15?s-1:s<6.15?4.15:s-2;let N=N0,MX=[...DRAFT],tilt=0,tiltT=0,lift=0,liftV=0,dirty=false,mr=0,autoN=0,autoM=0;let sp=0,sT=0,xr=0,p=0,pT=0,W,HH,dpr,azO=0,azV=0,mx=0,my=0,cur=[0,0,0],curT=0,cut=0,cutT=0,over=0,mixed=false,touched=false,t0=performance.now(),last=t0,T=0,scale=1,slow=0,frames=0,cam=null,arq=[0,5,8],arqD=[1,0,0],hot=-1,dragged=false;
const seg=(a,q)=>{const i=Math.min(SC-2,Math.floor(q)),t=q-i,e=cl((t-.12)/.76);const s=e*e*e*(e*(e*6-15)+10);return Array.isArray(a[0])?a[i].map((v,k)=>Array.isArray(v)?v.map((x,n)=>mixn(x,a[i+1][k][n],s)):mixn(v,a[i+1][k],s)):mixn(a[i],a[i+1],s)};
const project=w=>{const m=cam.VP,x=m[0]*w[0]+m[4]*w[1]+m[8]*w[2]+m[12],y=m[1]*w[0]+m[5]*w[1]+m[9]*w[2]+m[13],z=m[3]*w[0]+m[7]*w[1]+m[11]*w[2]+m[15];return[(x/z*.5+.5)*W,(-y/z*.5+.5)*HH,z]};
let sizeK='';function size(){W=$('.stage').clientWidth;HH=$('.stage').clientHeight;const k=[W,HH,scale,devicePixelRatio].join();if(k==sizeK)return;sizeK=k;dpr=Math.min(devicePixelRatio||1,W<700?1.6:1.75)*scale;cv.width=Math.round(W*dpr);cv.height=Math.round(HH*dpr);targets(cv.width,cv.height)}
function camera(){const nar=W/HH<.85,r=seg(K.r,p)*(1+xr*.03)*(nar?(HH<740?1.62:1.42):W/HH<1.25?1.15:1)*(1+Math.max(0,cut-25)*.028),az=seg(K.az,p)+mr*.45+azO+(calm?0:Math.sin(T*.12)*.05)+mx*.05,el=cl(seg(K.el,p)-xr*.13-my*.035,.06,1.3),t=[0,seg(K.ty,p)+xr*1.5+Math.max(0,cut-25)*.22,0];const e=[t[0]+Math.cos(el)*Math.sin(az)*r,t[1]+Math.sin(el)*r,t[2]+Math.cos(el)*Math.cos(az)*r],V=look(e,t),near=2,far=520,f=1/Math.tan(.3),P0=f/(W/HH),sx=nar?0:-seg(K.sx,p)*2*Math.min(1,W/1300),sy=nar?(HH<740?.32:.2):0;
  const P=new Float32Array([P0,0,0,0,0,f,0,0,sx,sy,-(far+near)/(far-near),-1,0,0,-2*far*near/(far-near),0]);cam={e,V,r,VP:mul(P,V.m),P4:[P0,f,sx,sy],near,far};const nx=mx,ny=-my,dx=(nx+sx)/P0,dy=(ny+sy)/f;cam.ray=nrm([0,1,2].map(i=>V.x[i]*dx+V.y[i]*dy-V.z[i]))}
function homesDraw(H,q,fac,cutF,hover,glowA,dyn_=dyn,open=0,dir=[.64,-.77],L=LOTS[0]){const dyn=dyn_;let vis=0;const n=H.floors,win=ss(.0,1,fac);for(const u of H){const ord=u.fl/n*.68+u.d;let t=cl((q-ord)/.27);const c=u.v??cl(cutF-u.fl);t=Math.min(t,c);if(open>0&&(u.x-L.x)*dir[0]+(u.z-L.z)*dir[1]>-.4)t=Math.min(t,1-cl(open*1.5-u.s*.5));if(t<=.001){u.o=0;continue}if(t>.5)vis++;const e=t>=1?1:back(t),k=1-e;let x=u.x,y=u.y,z=u.z,rq=ID;
    if(t<1){const a=u.a+T*.5+k*2;x+=Math.cos(a)*u.r*k;z+=Math.sin(a)*u.r*k;y+=u.up*k;rq=ql(ID,u.q,cl(k))}
    if(hover&&t>=1&&(u.nx||u.nz)){const d=[u.x-cam.e[0],u.y-cam.e[1],u.z-cam.e[2]],l=dot(d,cam.ray),dd=Math.hypot(d[0]-cam.ray[0]*l,d[1]-cam.ray[1]*l,d[2]-cam.ray[2]*l),fc=u.nx*-d[0]+u.nz*-d[2]>0?1:0;u.o+=(curT*fc*Math.exp(-dd*dd/3.2)-u.o)*.14}else u.o*=.88;
    x+=u.nx*u.o*1.5;z+=u.nz*u.o*1.5;if(over)y+=(y-BASE)*over*.035;const s=cl(t*1.6),col=u.c||HOME[u.k][1],m=Math.max(win,open*.9)*(1-cl(u.o*1.6)),w=C.s50;
    dyn.add(x,y,z,3,(u.w-.05)*s,(u.h-.05)*s,.95*s,u.s,rq,mixn(col[0],w[0]*.93,m),mixn(col[1],w[1]*.92,m),mixn(col[2],w[2]*.9,m),glowA||u.o*.25,win*(1-cl(u.o)))}
  return vis}
function frame(now){requestAnimationFrame(frame);if(document.hidden)return;const dt=Math.min(.05,(now-last)/1000);last=now;T=Q.has('p')?+(Q.get('t')||6):T+dt*(calm?.2:1);
  if(FIX==null&&scrollY>=$('.story').offsetHeight){sp=sT=SN-1;p=pT=SC-1;document.documentElement.dataset.theme='dark';$('.top').classList.add('solid');return}$('.top').classList.toggle('solid',scrollY>$('.story').offsetHeight-90);
  /* scroll → p, with weight */
  const max=$('.story').offsetHeight-HH;sT=FIX??cl(scrollY/max)*(SN-1);sp=FIX??sp+(sT-sp)*(1-Math.exp(-dt*5));if(Math.abs(sT-sp)<.0004)sp=sT;p=toP(sp);pT=toP(sT);xr=ss(3.35,3.85,sp)*(1-ss(4.15,4.5,sp));mr=ss(5.3,5.9,sp)*(1-ss(6.15,6.7,sp));
  azO+=azV;azV*=.93;if(Math.abs(sT-sp)>.02)azO*=.97;curT+=((mouseIn?1:0)-curT)*.08;
  const intro=FIX!=null?1.5:cl((now-t0)/2600)*1.5;camera();
  /* the scheme you choose: how many homes, and which. Left alone, it plays itself once */
  const w4=ss(3.45,3.8,p)*(1-ss(4.35,4.6,p));
  if(sp<4.35&&(N!=N0||mixed||tilt)){N=N0;MX=[...DRAFT];tilt=tiltT=0;touched=mixed=false;autoN=autoM=0;dirty=true}
  if(!calm&&FIX==null&&!touched&&Math.abs(sp-5)<.3){autoN+=dt;if(autoN>1&&N<=ROOM){setN(N+5);autoN=.15}}
  if(!calm&&FIX==null&&!mixed&&Math.abs(sp-6)<.3){autoM+=dt;if(autoM>.9){mixed=true;tiltT=.55}}
  if(tilt!=tiltT){tilt+=(tiltT-tilt)*(1-Math.exp(-dt*(byHand?14:3.2)));if(Math.abs(tilt-tiltT)<.004)tilt=tiltT;MX=mixAt(tilt);dirty=true}
  if(dirty){dirty=false;cutT=UN.floors=plan(N,MX);showScheme()}
  const lt_=N>ROOM?1:0,snap=FIX!=null&&frames<3;if(snap){lift=lt_}else{liftV+=((lt_-lift)*70-liftV*11)*dt;lift+=liftV*dt}const LY=lift*PFH,E_=snap?1:1-Math.exp(-dt*9);
  if(!cut)cut=cutT;cut+=(cutT-cut)*E_;for(const u of UN){const on=u.i<N?1:0;if(u.v<.01&&on){u.x=u.tx;u.yy=u.ty+1.4;u.z=u.tz;u.w=u.tw}u.v+=(on-u.v)*E_;if(u.v>.995&&on)u.v=1;u.x+=(u.tx-u.x)*E_;u.yy+=(u.ty-u.yy)*E_;u.z+=(u.tz-u.z)*E_;u.w+=(u.tw-u.w)*E_;u.y=u.yy+LY;const c=HOME[u.k][1];for(let i=0;i<3;i++)u.c[i]+=(c[i]-u.c[i])*E_}
  const tall=BASE+LY+cut*FH-ENVTOP(),ov=cl(tall*2)*w4*.7,keep=0;
  dyn.n=sph.n=dart.n=0;const L=LOTS[0],pulse=.6+.4*Math.sin(T*2.4);
  /* lot outline: this is the question */
  const li=(1-ss(5.2,5.8,p))*(p<1.5?pulse:.6),lt=.12;for(const[a,b,c,d]of[[0,5.6,11.4,lt],[0,-5.6,11.4,lt],[5.6,0,lt,11.4],[-5.6,0,lt,11.4]])dyn.add(L.x+a,.1,L.z+b,0,c,.08,d,0,ID,...C.glow,li*3);
  /* pages */
  const e1=ss(.3,.95,p),e2=cl((p-1.35)/.75),pg=1-ss(2.0,2.35,p);if(p>.28&&p<2.4)for(const q of PAGES){const a1=cl((e1*1.6-q.d*.6)),s1=a1*a1*(3-2*a1),g=q.a+T*.42*q.v+p*1.3,vx=Math.cos(g)*q.r,vz=Math.sin(g)*q.r,vy=q.y+Math.sin(T*.7+q.a*3)*.8;
    let x=mixn(q.s[0],vx,s1),y=mixn(q.s[1],vy,s1)+Math.sin(s1*3.14)*6,z=mixn(q.s[2],vz,s1),rq=qa(...q.ax,T*q.w+q.a),s=ss(0,.2,a1);const t2=cl(e2*1.7-(q.t[1]/22)*.55-q.d*.15);let gr=0;if(t2>0){const k=1-(1-t2)**3;x=mixn(x,q.t[0],k);y=mixn(y,q.t[1],k);z=mixn(z,q.t[2],k);rq=ql(rq,q.tq,k);gr=ss(.6,1,t2)}s*=mixn(1,pg,gr);if(s<.02)continue;
    dyn.add(x,y,z,2,.78*s,.03,1.05*s,q.sd,rq,mixn(1,C.f300[0],gr*.8),mixn(1,C.f300[1],gr*.8),mixn(.98,C.f300[2],gr*.8),.05+gr*.12)}
  if(p>.28&&p<2.65)for(const q of PARTS){const a1=cl(e1*1.6-q.d*.6),s1=a1*a1*(3-2*a1),g=q.a+T*.34*q.v+p*1.3,k=1-(1-cl(e2*1.6-q.d*.6))**3,sc=ss(0,.2,a1)*mixn(1.35,1,k)*(1-ss(2.25,2.6,p));if(sc<.02)continue;
    dyn.add(mixn(mixn(q.s[0],Math.cos(g)*q.r,s1),q.t[0],k),mixn(mixn(q.s[1],q.y+Math.sin(T*.6+q.a*3)*.8,s1)+Math.sin(s1*3.14)*6*(1-k),q.t[1],k),mixn(mixn(q.s[2],Math.sin(g)*q.r,s1),q.t[2],k),q.ty,...q.z.map(v=>v*sc),q.d,ql(qa(...q.ax,T*q.w+q.a),q.tq,k),...q.col,.05)}
  /* envelope */
  const eg=ss(1.6,2.15,p),gA=eg*(1-ss(4.45,4.85,p))*mixn(1,.62,ss(2.5,3,p)),glass=[],top=ENVTOP();if(gA>.01)for(const b of envelope(LY))glass.push({p:b.p,s:b.s,a:gA,rev:mixn(0,top+.1,ss(1.55,2.3,p)),warn:cl(ov*1.1),c:[.10,.36,.20]});
  /* the lot dreaming: shapes that could be */
  const dr=1-ss(.35,.7,p);if(dr>0&&intro>.9){const u=T/2.1,c=u%1,s=DREAM[(u|0)%DREAM.length],a=ss(0,.12,c)*(1-ss(.7,1,c));let y=.1;for(const[w,h,d,x,z]of s){glass.push({p:[x,y+h/2,z],s:[w,h,d],a:a*dr*.95,rev:.1+13*ss(0,.5,c),warn:0,c:[.10,.36,.20]});y+=h}}
  /* podium: decks, columns, cars rolling in */
  const pd=ss(2.3,2.75,p),fac=ss(4.35,4.9,p);if(pd>0){for(let l=0;l<=PODF;l++){const s=cl(pd*2.2-l*.28);if(s>0)dyn.add(L.x,.08+l*PFH-(1-back(s))*1.2,L.z,0,10*s,.12,8*s,0,ID,...C.s50)}
    for(let i=0;i<6;i++)for(const s of[-1,1]){const h=(PODF*PFH+LY)*cl(pd*1.5-.2);if(h>0)dyn.add(L.x-4.7+i*1.88,h/2,L.z+s*3.75,0,.16,h,.16,0,ID,...C.s200)}
    if(lift>.02){const am=C.amber,s=cl(lift*1.5);dyn.add(L.x,.08+PODF*PFH+LY,L.z,0,10*s,.12+.06*(1-fac),8*s,0,ID,...am.map((c,i)=>mixn(c,C.s50[i],fac)),.45*(1-fac));CARS.forEach((c,i)=>{if(!c.pk||c.l)return;const k=ss(0,1,cl((lift-.35-c.d)/.4));if(k>0)dyn.add(L.x+c.x+(1-k)*14,.3+PODF*PFH,L.z+c.z,7,.8,.28,.44,0,qa(0,1,0,1.5708*k),...c.c,.1)})}
    if(fac>0)for(let i=0;i<42;i++)for(const s of[-1,1]){const g=cl(fac*2-i/42);if(g>0)dyn.add(L.x-4.95+i*.2415,.1+(PODF*PFH+LY)/2*g,L.z+s*4.02,0,.06,(PODF*PFH+LY)*g,.12,0,ID,...C.f300)}
    const core=ss(2.45,3,p)*(cut*FH+.5);dyn.add(L.x,BASE+LY+core/2,L.z-.5,0,1.9,core,1.8,0,ID,...C.s300)}
  /* homes */
  const q0=cl((p-2.5)/.62),n=homesDraw(UN,q0,fac,cut,p>3.05&&p<5.6&&xr<.5,0,dyn,xr);if(q0>0)for(let f=0;f<Math.ceil(cut);f++){const s=cl(cl((q0-f/TOTAL*.68)/.2),0,cl(cut-f)),T_=f<TIERS[1].f?TIERS[1]:TIERS[2];if(s>.02)dyn.add(L.x,yFloor(f)+LY,L.z+T_.z,0,(T_.w+.16+fac*.3)*s,.055,(T_.d+.16+fac*.3)*s,0,ID,...C.paper)}
  systems(dyn,sph,L,[{...TIERS[1],f:Math.min(cut,TIERS[1].f)},{...TIERS[2],f:cut-TIERS[1].f}].filter(q=>q.f>0),BASE+LY,xr,RISERS,T);
  /* threads: each part linked to the page it came from */
  const th=ss(4.55,4.95,p)*(1-ss(5.3,5.65,p));if(th>0){let best=-1,bd=70;const pos=THREADS.map(({u,i})=>{const a=i*2.399+T*.06,r=9.5+(i%3)*1.4,y=4+i/46*19;return[Math.cos(a)*r,y+Math.sin(T+i)*.2,Math.sin(a)*r]});if(mouseIn)THREADS.forEach(({u},i)=>{const s=project(pos[i]),d=Math.hypot(s[0]-(mx*.5+.5)*W,s[1]-(my*.5+.5)*HH);if(d<bd){bd=d;best=i}});hot=best;
    THREADS.forEach(({u,i})=>{const f=u,P=pos[i],on=i==hot,s=th*(on?2:1),b=[f.x+f.nx*.5,f.y,f.z+f.nz*.5],d=sub(P,b),l=Math.hypot(...d),dn=d.map(v=>v/l),yaw=Math.atan2(cam.e[0]-P[0],cam.e[2]-P[2]);dyn.add(...P,2,.78*s,.03,1.05*s,i*.13,qm(qa(0,1,0,yaw),qa(1,0,0,1.45)),.9,1,1.1,on?.7:.3);
      dyn.add(b[0]+d[0]*th/2,b[1]+d[1]*th/2,b[2]+d[2]*th/2,5,l*th,on?.08:.04,on?.08:.04,i*.37,qx(dn),...C.glow,on?5:1.6)})}else hot=-1;
  /* traffic */
  for(const c of CARS)if(c.pk){const s=ss(0,1,cl((p-2.45-c.d*.7)/.3));if(s>0&&fac<1)dyn.add(L.x+c.x+(1-s)*22,.3+c.l*PFH,L.z+c.z,7,.8,.28,.44,0,qa(0,1,0,1.5708*s),...c.c,xr*.35)}else if(intro>1){const q=((c.p+T*c.v+140)%280+280)%280-140,f=c.v>0?0:Math.PI;c.ax?dyn.add(q,.06,c.ln,7,.85,.26,.42,0,qa(0,1,0,f),...c.c):dyn.add(c.ln,.06,q,7,.85,.26,.42,0,qa(0,1,0,f-1.5708),...c.c)}
  /* the other lots */
  const la=ss(5.35,5.8,p);LOTS.forEach((o,i)=>{if(!i)return;if(o.H){const t=(now-o.born)/1000;homesDraw(o.H,cl(t/2.4),ss(2.2,3.2,t),99,false);let y=0;const ga=ss(0,.35,t)*(1-ss(1.9,2.8,t));if(ga>.01)for(const g of o.T){glass.push({p:[o.x,y+g.f*g.h/2+.1,o.z],s:[g.w+.6,g.f*g.h+.1,g.d+.6],a:ga,rev:mixn(0,22,ss(0,.9,t)),warn:0,c:[.2,.75,.42]});y+=g.f*g.h}}
    if(la>0&&!o.H)for(const[a,b,c,d]of[[0,5.6,11.4,.2],[0,-5.6,11.4,.2],[5.6,0,.2,11.4],[-5.6,0,.2,11.4]])dyn.add(o.x+a,.12,o.z+b,0,c,.1,d,0,ID,...C.glow,la*(2.5+2*Math.sin(T*2.4+i)))});
  /* Arq */
  const ar=seg(K.arR,p),ay=seg(K.arY,p)+(p>2.4&&p<3.4?-(1-q0)*9*ss(2.4,2.7,p):0),aw=T*mixn(.75,.28,ss(5,6,p))+p*2.2,np=[Math.cos(aw)*ar,ay+Math.sin(T*1.3)*.9,Math.sin(aw)*ar],k=FIX!=null?1:1-Math.exp(-dt*6),pr=arq;arq=arq.map((v,i)=>mixn(v,np[i],k));const vd=FIX!=null?[-Math.sin(aw),.1,Math.cos(aw)]:sub(arq,pr);if(Math.hypot(...vd)>.002)arqD=nrm(arqD.map((v,i)=>mixn(v,nrm(vd)[i],.16)));
  const as=seg([1.9,2.3,1.8,1.7,1.7,1.7,4],p);dart.add(...arq,0,as,as,as,0,qm(qm(qx(arqD),qa(0,1,0,-1.5708)),qa(0,0,1,.35)),.10,.42,.22,mixn(.25,2.2,ss(5,6,p)));if(FIX==null)trail.unshift([...arq]);trail.length=Math.min(trail.length,34);trail.forEach((q,i)=>{if(i>3&&i%2)sph.add(...q,0,(1-i/36)*as*.11,(1-i/36)*as*.11,(1-i/36)*as*.11,0,ID,...C.glow,(1-i/36)*4)});
  for(const s of[dyn,sph,dart])s.up();
  /* light */
  const d=seg(DAY,p),night=seg(K.night,p),gp=cam.ray[1]<-.02?-cam.e[1]/cam.ray[1]:0;if(gp){const k2=.1;cur[0]+=(cam.e[0]+cam.ray[0]*gp-cur[0])*k2;cur[1]+=(cam.e[2]+cam.ray[2]*gp-cur[1])*k2}cur[2]=curT*(calm?0:1);
  const far=cam.r;render({VP:cam.VP,P4:cam.P4,near:cam.near,far:cam.far,eye:cam.e,sun:nrm(seg(SUN,p)),fog:d[0],sunC:d[1],sky:d[2],gnd:d[3].map(c=>c*.55),fogR:[far*1.0,far*mixn(3.1,2.5,night)],night,t:T,intro,cur,shadowR:mixn(48,105,ss(5,6,p)),focus:[far,far*.28,far*1.3],vig:mixn(.3,.7,night),bloomT:mixn(1.1,.32,night)},[city,trees,dyn,sph,dart],glass);
  ui(n,w4,la);
  if(FIX==null&&frames++>90&&dt>.03){if(++slow>45&&scale>.55){scale*=.8;slow=0;size()}}else slow=Math.max(0,slow-.5);if(FIX!=null&&frames>3)document.title='ready'}
let uiF='',uiS=-1,uiN=-1;const pins=$('.pins');
function ui(n,w4,la){const s=Math.round(cl(sp,0,SN-1));lines.forEach(l=>{const a=+l.dataset.a,b=+(l.dataset.b||a),d=sp<a?a-sp:sp>b?sp-b:0,o=cl(1-(d-.26)/.16);l.style.opacity=o;l.style.transform=`translateY(${(sp<a?d:-d)*46}px)`;l.style.visibility=o>0?'visible':'hidden'});$('#grow').dataset.at=sp<3.5?0:1;if(s!=uiS){uiS=s;floors.forEach((b,i)=>{b.classList.toggle('on',i<=s);b.setAttribute('aria-current',i==s?'step':'false')})}
  document.documentElement.dataset.theme=p>5.45?'dark':'light';const fg=seg(DAY,p)[0].map(c=>Math.round(Math.min(1,c)**(1/2.2)*255)).join();if(fg!=uiF){uiF=fg;document.documentElement.style.setProperty('--veil',`rgb(${fg})`)}$('.hint').style.opacity=Math.max(cl(1-p*5),cl((p-5.85)*8));$('.dusk').style.opacity=ss(5.4,6,p);
  pins.style.visibility=la>.3?'visible':'hidden';pins.style.opacity=la;if(la>.3)[...pins.children].forEach((b,i)=>{const o=LOTS[i+1],q=project([o.x,o.H?o.H.top+1.5:.6,o.z]);b.style.transform=`translate(${q[0]}px,${q[1]}px) translate(-50%,-50%)`;b.classList.toggle('done',!!o.H)})}
/* ---------- hands ---------- */
let mouseIn=false,dragX=null;const st=$('.stage');
st.addEventListener('pointermove',e=>{mx=e.clientX/W*2-1;my=e.clientY/HH*2-1;mouseIn=e.pointerType!='touch'||dragX!=null;if(dragX!=null){azV=-(e.clientX-dragX)*.0009+azV*.4;azO-=(e.clientX-dragX)*.0035;dragX=e.clientX}});
st.addEventListener('pointerdown',e=>{if(e.target.closest('button,a,dialog'))return;dragX=e.clientX;st.classList.add('drag')});let tapX=0,tapY=0,tapEnd=0;st.addEventListener('pointerdown',e=>{tapX=e.clientX;tapY=e.clientY});st.addEventListener('pointerup',e=>{if(e.pointerType=='touch'&&Math.hypot(e.clientX-tapX,e.clientY-tapY)<12){mx=e.clientX/W*2-1;my=e.clientY/HH*2-1;mouseIn=true;clearTimeout(tapEnd);tapEnd=setTimeout(()=>mouseIn=false,1800)}else if(e.pointerType=='touch')mouseIn=false});
addEventListener('pointerup',()=>{dragX=null;st.classList.remove('drag')});addEventListener('pointercancel',()=>{dragX=null;mouseIn=false;st.classList.remove('drag')});document.addEventListener('pointerleave',()=>mouseIn=false);
/* a few more, a few fewer */
const say=$('#tip'),num=$('#num'),less=$('#less'),more=$('#more');
function setN(v){let n=cl(v,N0-60,NMAX);if(n>N&&plan(n,MX)>26)n=N;N=n;dirty=true}
less.onclick=()=>{touched=true;setN(N-5)};more.onclick=()=>{touched=true;setN(N+5)};
/* the mix: one line, from more studios to more two-bedrooms. The number of homes never changes */
let byHand=false;const SMALL=[.36,.80,.97],BIG=[.04,.34,.89],mixAt=t=>DRAFT.map((d,i)=>mixn(d,(t<0?SMALL:BIG)[i],Math.abs(t))),knob=$('.tilt button'),track=$('.tilt');
const lean=v=>{v=cl(v,-1,1);if(Math.abs(v)<.05)v=0;byHand=mixed=true;tiltT=v;dirty=true};
function showScheme(){num.textContent=N;say.classList.toggle('on',N>ROOM);const fit=cutT<=(N>ROOM?26:27),a=fit?'It fits.':'Too tall for this site.',t=cutT+' floors. '+a;$('#fit').textContent=a;$('#floors').textContent=cutT+' floors';track.classList.toggle('no',!fit);$('#fit').classList.toggle('no',!fit);
  track.style.setProperty('--t',(tilt+1)*50+'%');knob.setAttribute('aria-valuenow',Math.round(tilt*100));knob.setAttribute('aria-valuetext',(tiltT<0?'More studios. ':tiltT>0?'More two-bedrooms. ':'Original mix. ')+t)}
let drag=false;const at=e=>{const r=track.getBoundingClientRect();lean((e.clientX-r.left)/r.width*2-1)};track.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();drag=true;track.setPointerCapture(e.pointerId);knob.focus({preventScroll:true,focusVisible:false});at(e)});track.addEventListener('pointermove',e=>{if(drag)at(e)});for(const n of['pointerup','pointercancel'])track.addEventListener(n,()=>drag=false);
knob.onkeydown=e=>{const d={ArrowRight:.1,ArrowUp:.1,ArrowLeft:-.1,ArrowDown:-.1,Home:-2,End:2}[e.key];if(d){e.preventDefault();lean(Math.round((tiltT+d)*10)/10)}};
LOTS.slice(1).forEach((o,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Build on lot '+(i+1));b.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M8 3v10M3 8h10"/></svg>';b.onclick=()=>{sprout(o);b.setAttribute('aria-label','Try another building on lot '+(i+1))};pins.append(b)});
floors.forEach((b,i)=>b.onclick=()=>scrollTo({top:i/(SN-1)*($('.story').offsetHeight-HH),behavior:calm?'auto':'smooth'}));
/* ---------- form ---------- */
const dlg=$('#dlg'),study=$('#study');const ASK={demo:['Request a demo','site name company email'],news:['Sign up for updates','email'],city:['Suggest a city','city email']};
const ask=k=>{const[t,f]=ASK[k];$('#dt').textContent=$('#rf .btn').textContent=t;$$('#rf label').forEach(l=>{const i=l.querySelector('input'),on=f.split(' ').includes(i.name);l.hidden=!on;i.disabled=!on});$('#ask').hidden=false;$('#ok').hidden=true;$('#err').hidden=true;$('#rf').dataset.type=k;dlg.showModal();$('#rf label:not([hidden]) input').focus()};$$('[data-ask]').forEach(b=>b.onclick=()=>ask(b.dataset.ask));$('#sample').onclick=()=>study.showModal();$$('[data-todo]').forEach(a=>a.onclick=e=>e.preventDefault());
const bg=$('.burger'),mn=$('.menu'),mt=o=>{mn.classList.toggle('open',o);bg.setAttribute('aria-expanded',mn.classList.contains('open'))};bg.onclick=()=>mt();addEventListener('pointerdown',e=>{if(!e.target.closest('.menu,.burger'))mt(false)});addEventListener('keydown',e=>{if(e.key=='Escape')mt(false)});[...mn.children].forEach(a=>a.addEventListener('click',()=>mt(false)));const vid=$('#film');vid.querySelector('button').onclick=()=>{vid.innerHTML=`<video controls playsinline autoplay src="${vid.dataset.src}" aria-label="ArqFlo demo"></video>`;const v=vid.firstChild;v.focus({preventScroll:true});v.play().catch(()=>{})};$$('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());for(const d of[dlg,study])d.onclick=e=>{if(e.target==d)d.close()};const DONE={demo:['Request received','We’ll be in touch within 1–2 business days.'],news:['You’re signed up','We’ll email you when there’s news.'],city:['Thanks for the suggestion','We’ve noted your city.']};
$('#rf').onsubmit=async e=>{e.preventDefault();const f=e.target,b=f.querySelector('button'),err=$('#err'),type=f.dataset.type,data={type,...Object.fromEntries(new FormData(f))},label=ASK[type][0];err.hidden=true;b.disabled=true;b.textContent='Sending…';
try{const res=await fetch('/api/request-preview',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!res.ok)throw Error();f.reset();$('#ok h2').textContent=DONE[type][0];$('#ok p').textContent=DONE[type][1];$('#ask').hidden=true;$('#ok').hidden=false}catch{err.hidden=false}finally{b.disabled=false;b.textContent=label}};
if(gl){glInit();build();if(Q.has('n'))N=+Q.get('n');if(Q.has('tilt')){tilt=tiltT=+Q.get('tilt');MX=mixAt(tilt)}if(Q.has('n')||Q.has('tilt'))touched=mixed=true;cutT=UN.floors=plan(N,MX);showScheme();size();addEventListener('resize',size);if(Q.has('built'))LOTS.slice(1,5).forEach(o=>{sprout(o);o.born-=9000});if(Q.has('mx')){mx=+Q.get('mx');my=+Q.get('my');mouseIn=true;curT=1}requestAnimationFrame(n=>{t0=last=n;frame(n)})}
minis();
