// ---------- водопад: струи, пена, брызги, камни ----------
const VDP={er:0,t:0};
FALL.uniforms.uN=UN;
FALL.fragmentShader=`varying vec2 u;uniform float uT,uN;${NOI}void main(){
 float x=u.x+(n1(vec2(u.y*9.+uT*2.1,2.))-.5)*.14+(n1(vec2(u.y*23.+uT*5.,9.))-.5)*.05,y=u.y,t=uT,sp=u.y*u.y;
 float s1=n1(vec2(x*19.,y*2.6+t*2.3-sp*1.4)),s2=n1(vec2(x*47.+3.,y*6.+t*4.1-sp*2.)),s3=n1(vec2(x*8.-1.,y*7.+t*3.1)),g=n1(vec2(x*90.,y*30.+t*11.));
 float cl=n1(vec2(x*5.+2.,y*17.+t*6.))*.6+n1(vec2(x*14.,y*34.+t*9.))*.4;float w=smoothstep(.42,.80,s1*.34+s2*.20+s3*.20+cl*.42);
 float foam=max(smoothstep(.24,0.,y+(s3-.5)*.18),smoothstep(.93,1.,y)*.7);
 float edge=smoothstep(0.,.20,x+(s3-.5)*.22)*smoothstep(1.,.80,x+(s2-.5)*.22);
 vec3 c=mix(vec3(.10,.30,.36),vec3(.46,.68,.74),smoothstep(.2,.7,s1));c=mix(c,vec3(1.15,1.2,1.22),max(w,foam));c+=vec3(.6)*step(.86,g)*w;
 float a=edge*clamp(.30+.58*w+.6*foam,0.,.97)*(.72+.45*smoothstep(.2,.6,cl+s1*.3));c*=mix(1.,.26,uN);if(a<.02)discard;gl_FragColor=vec4(c,a);${OUT}}`;FALL.needsUpdate=true;
const vdA=[-84,-64],vdB=[-77,-55.5],vdY0=HT(vdA[0],vdA[1])+.35,vdD=(()=>{const x=vdB[0]-vdA[0],z=vdB[1]-vdA[1],l=Math.hypot(x,z);return[x/l,z/l]})(),vdP=[-vdD[1],vdD[0]];
function vdAt(u,off,lift){const t=Math.pow(u,1.25),x=lerp(vdA[0],vdB[0],t)+vdP[0]*off,z=lerp(vdA[1],vdB[1],t)+vdP[1]*off;return[x,Math.max(WL,Math.max(HT(x,z)+.28,lerp(vdY0,WL,sst(0,1,u))))+lift,z]}
function vdStream(off,wid,lift,spread){const g=new T3.PlaneGeometry(1,1,8,30),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=.5-p.getY(i),s=p.getX(i),w=wid*(1+u*spread),q=vdAt(u,off+s*w,lift+Math.cos(s*9)*.05+(.25-s*s)*.3);p.setXYZ(i,q[0],q[1],q[2])}g.computeBoundingSphere();const m=new T3.Mesh(g,FALL);m.renderOrder=2;sc.add(m)}
function vdRocks(){let s=77;const R_=()=>{s=s*48271%2147483647;return s/2147483647};const L=[],M=[];const low=(x,z,r)=>{let m=HT(x,z);for(const[a,b]of[[r,0],[-r,0],[0,r],[0,-r]])m=Math.min(m,HT(x+a,z+b));return m};const steep=(x,z)=>HT(x,z)-low(x,z,.8)>1.1;
 for(let u=0;u<=1.02;u+=.055)for(const side of[-1,1]){const o=side*(2.5+u*.8+R_()*.8),q=vdAt(u,o,0),sz=.4+R_()*R_()*1.3;if(steep(q[0],q[2]))continue;(R_()<.55?L:M).push([q[0],low(q[0],q[2],sz*.6)-sz*.15,q[2],sz,R_()*6.283,(R_()-.5)*.7])}
 for(let i=0;i<22;i++){const a=(i/21-.5)*3.6,r=3.6+R_()*1.6,x=vdB[0]+(vdD[0]*Math.cos(a)-vdD[1]*Math.sin(a))*r,z=vdB[1]+(vdD[1]*Math.cos(a)+vdD[0]*Math.sin(a))*r,sz=.3+R_()*.8;if(rD(x,z)<2)continue;(i%2?L:M).push([x,Math.max(low(x,z,sz*.6),WL-.35)-sz*.1,z,sz,R_()*6.283,(R_()-.5)*.6])}
 for(const[l,c]of[[L,'#8d877c'],[M,'#5f6257']]){const g=new T3.Group();rockI(g,l,c);for(const o of g.children){o.castShadow=true;o.receiveShadow=true}sc.add(g)}}
// пена и круги на воде
const vdFoamM=new T3.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:UT,uN:UN},vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;uniform float uT,uN;${NOI}void main(){float r=length(u),a=atan(u.y,u.x);float n=n1(u*9.+vec2(uT*.7,-uT*.5))*.6+n1(u*21.-uT*1.3)*.4;float core=smoothstep(.55,.05,r+(n-.5)*.5);float rg=smoothstep(.75,1.,sin(r*26.-uT*4.+n*3.))*smoothstep(1.,.35,r);float al=clamp(core*(.55+.6*n)+rg*.45,0.,.95);if(al<.02)discard;gl_FragColor=vec4(vec3(1.1,1.16,1.18)*mix(1.,.24,uN),al);${OUT}}`});
const VDS={n:PHONE?170:320,d:[]};
function vdInit(){vdStream(.05,3.0,.16,.45);vdStream(-1.55,.9,.10,.9);vdStream(1.7,.7,.09,.8);vdStream(0,1.5,.33,.7);vdRocks();
 const f=new T3.Mesh(new T3.PlaneGeometry(9,9).rotateX(-Math.PI/2),vdFoamM);f.position.set(vdB[0]+vdD[0]*.6,Math.max(WL,HT(vdB[0],vdB[1]))+.07,vdB[1]+vdD[1]*.6);f.renderOrder=1;sc.add(f);
 const g=new T3.BufferGeometry(),pos=new Float32Array(VDS.n*3);g.setAttribute('position',new T3.BufferAttribute(pos,3));const m=new T3.PointsMaterial({map:glowTex(),color:'#f2fdff',size:.3,transparent:true,opacity:.6,depthWrite:false});const P_=new T3.Points(g,m);P_.frustumCulled=false;sc.add(P_);VDS.P=P_;
 for(let i=0;i<VDS.n;i++)VDS.d.push({p:Math.random(),a:Math.random()*6.283,v:.4+Math.random(),h:.5+Math.random()*1.6,o:(Math.random()-.5)*3.6,mid:i%4===0?.2+Math.random()*.7:0})}
// на отвесной скале и в струе деревья не растут
function vdTrees(){let n=0;for(const D of DYT)for(const l of D.list){if(l.dead)continue;const wx=l.x-vdA[0],wz=l.z-vdA[1],tt=clamp((wx*7+wz*8.5)/121.25,-.3,1.3);const fall=Math.hypot(wx-7*tt,wz-8.5*tt)<7;const cliff=Math.hypot(l.x-P.mount[0],l.z-P.mount[1])<40&&HT(l.x,l.z)-Math.min(HT(l.x+1,l.z),HT(l.x-1,l.z),HT(l.x,l.z+1),HT(l.x,l.z-1))>1.3;if(fall||cliff){l.dead=true;n++}}TTK.t=-9;TTK.p.set(1e9,0,0);
 // и камни, повисшие прямо в струе
 const m=new T3.Matrix4(),p=V3(),q=new T3.Quaternion(),s=V3();for(const o of sc.children){if(!o.isInstancedMesh||o.material!==RKM)continue;let ch=0;for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);m.decompose(p,q,s);if(!s.x)continue;const wx=p.x-vdA[0],wz=p.z-vdA[1],tt=clamp((wx*7+wz*8.5)/121.25,-.3,1);if(Math.hypot(wx-7*tt,wz-8.5*tt)<5&&p.y>1){o.setMatrixAt(i,m.compose(p,q,s.set(0,0,0)));ch=1;n++}}if(ch)o.instanceMatrix.needsUpdate=true}return n}
function vdTick(dt,h){if((VDP.t-=dt)<0){VDP.t=4;VDP.n=(VDP.n||0)+vdTrees()}const near=(h.p.x-vdB[0])**2+(h.p.z-vdB[1])**2<100*100;VDS.P.visible=near;if(!near)return;VDS.P.material.color.setScalar(NGT>.5?.3:1);const pos=VDS.P.geometry.attributes.position;
 VDS.d.forEach((d,i)=>{d.p=(d.p+dt*(d.mid?1.6:1.05))%1;const q=d.mid?vdAt(d.mid,d.o*.6,.2):vdAt(1,d.o*.7,0),p=d.p,r=d.v*p*(d.mid?.5:1.3);pos.setXYZ(i,q[0]+Math.cos(d.a)*r,q[1]+d.h*(d.mid?.4:1)*4*p*(1-p),q[2]+Math.sin(d.a)*r)});pos.needsUpdate=true}
try{vdInit()}catch(e){VDP.er=String(e);console.warn('водопад',e)}
{const t0=autoTick;autoTick=function(dt,h){t0(dt,h);try{if(!VDP.er)vdTick(dt,h)}catch(e){VDP.er=String(e);console.warn('водопад',e)}}}
