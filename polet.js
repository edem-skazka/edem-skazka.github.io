// ---------- Полёт и движения: посадка прыжком, наклоны корпуса, плащ, огненный след, синий вечер, замок ----------
const PLX={capes:[],sp:null,er:0,fog:null,cz:0};
const pltE=new T3.Euler(),pltQ=new T3.Quaternion(),pltV=V3(),pltW=V3();
// поза из углов, смешанная с текущей
function pltPose(B,P,k){for(const n in P)if(B[n]){pltQ.setFromEuler(pltE.set(...P[n]));B[n].quaternion.slerp(pltQ,k)}}
const PLX_CR={hips:[.35,0,0],chest:[.45,0,0],head:[-.4,0,0],legR:[-1.15,0,0],legL:[-.95,0,0],shinR:[1.8,0,0],shinL:[1.65,0,0],footR:[-.55,0,0],footL:[-.55,0,0],armR:[.7,0,-.35],armL:[.7,0,.35],foreR:[-.2,0,0],foreL:[-.2,0,0]};
const PLX_UP={hips:[-.05,0,0],chest:[-.18,0,0],head:[.1,0,0],legR:[-1.1,0,-.35],legL:[-.35,0,.25],shinR:[1.6,0,0],shinL:[1.15,0,0],footR:[.4,0,0],footL:[.5,0,0],armR:[-.5,0,-2.3],armL:[-.5,0,2.3],foreR:[.15,0,0],foreL:[.15,0,0]};
// метла и наездник
{const m0=mtRide;mtRide=function(m,p,yaw,pt,bank,br){const u=G.t-(BRM9.t0||-9),h=BRM9.lead,B=m.bones;m0(m,p,yaw,pt,bank,br);
 const sp=clamp(Math.hypot(h.v.x,h.v.z)/28,0,1),bk=bank||0,up=clamp((h.vy||0)/11,-1,1),fl=S(G.t*3.1)*.03;
 // в скорости ложится на древко, в повороте ведёт плечами и головой, в подъёме выпрямляется
 const add=(n,x,y=0,z=0)=>{const b=B[n];if(b){pltQ.setFromEuler(pltE.set(x,y,z));b.quaternion.multiply(pltQ)}};
 add('hips',sp*.12-up*.10,0,bk*.12);add('chest',sp*.22-up*.22+fl,-bk*.35,bk*.28);add('head',-sp*.26+up*.2,bk*.45,-bk*.3);
 add('legR',sp*.2+S(G.t*2.2)*.06,0,-bk*.2);add('legL',sp*.28+S(G.t*2.2+1.7)*.06,0,-bk*.2);add('shinR',sp*.12);add('shinL',-sp*.1);
 if(u<1.05){// присел, прыгнул с раскинутыми руками, приземлился на метлу
  const R=m.root,s=R.scale.x,cr=sst(0,.16,u)*(1-sst(.22,.36,u)),lf=sst(.22,.4,u)*(1-sst(.58,.95,u)),w=1-sst(.6,1.05,u),stand=1-sst(.2,.45,u);
  if(stand>0){R.quaternion.slerp(pltQ.setFromEuler(pltE.set(0,yaw,0)),stand);for(const n of RH9.names)if(B[n])B[n].quaternion.slerp(pltQ.identity(),stand*.9)}
  pltPose(B,PLX_UP,lf*w);pltPose(B,PLX_CR,cr);
  const land=S(Math.PI*clamp((u-.66)/.34,0,1));pltPose(B,PLX_CR,land*.3);
  R.position.y+=(-.26*cr+.5*lf-.1*land)*s;
  if(br){const k=sst(.12,.68,u);br.position.x-=S(yaw)*3.6*(1-k);br.position.z-=C(yaw)*3.6*(1-k);br.position.y-=.45*(1-k)*s;br.visible=u>.1}}
 pltFx(m,h,br,u)}}
// пока приседает перед прыжком, не взлетает
{const m0=moveHero;moveHero=function(h,dt,mx,mz,sp,jump){const u=G.t-(BRM9.t0||-9),y=h.p.y;m0(h,dt,mx,mz,sp,jump);if(G.brm&&h===BRM9.lead&&u<.24){h.p.y=y;h.vy=0}}}
// плащ: ткань от плеч, струится по ветру; и след из искр за метлой
function pltCape(i){const g=new T3.PlaneGeometry(1,1,6,12),m=new T3.Mesh(g,new T3.MeshStandardMaterial({color:['#3a1c28','#182a46','#243a2a','#33204a','#402418'][i],side:2,roughness:.92}));m.material.defines={NOSNOW:1};m.frustumCulled=false;m.visible=false;m.userData.keep=1;m.userData.hero=1;sc.add(m);return m}
function pltSparks(){const n=PHONE?110:200,g=new T3.BufferGeometry(),P=new Float32Array(n*3).fill(-999),C_=new Float32Array(n*3);g.setAttribute('position',new T3.BufferAttribute(P,3));g.setAttribute('color',new T3.BufferAttribute(C_,3));const m=new T3.Points(g,new T3.PointsMaterial({size:.2,map:nchGlowTex,vertexColors:true,transparent:true,depthWrite:false,blending:2,sizeAttenuation:true}));m.frustumCulled=false;sc.add(m);return{m,n,P,C:C_,L:Array.from({length:n},()=>({t:0,v:V3()})),i:0,a:0,at:0}}
function pltFx(m,h,br,u){const B=m.bones,s=m.root.scale.x,sp=clamp(Math.hypot(h.v.x,h.v.z)/24,0,1),yaw=h.yaw,fx=S(yaw),fz=C(yaw);
 m.root.updateWorldMatrix(true,true);const i=Math.max(0,['eva','adam','paulina','arina','agnesha'].indexOf(m.nm)),c=PLX.capes[i]||(PLX.capes[i]=pltCape(i));c.visible=u>.3;PLX.t=G.t;
 B.chest.getWorldPosition(pltV);const neck=B.head.getWorldPosition(pltW).lerp(pltV,.35),P=c.geometry.attributes.position,L=(.55+.4*sp)*s/.92,back=.3+.7*sp,q=m.root.quaternion,rx=V3(1,0,0).applyQuaternion(q),up=V3(0,1,0).applyQuaternion(q),bw=V3(0,0,-1).applyQuaternion(q);
 for(let r=0;r<=12;r++){const t=r/12,w=(.26+t*.34)*s,fl=S(G.t*(7+sp*6)-t*6)*t*(.05+.07*sp);
  for(let k=0;k<=6;k++){const a=k/6-.5,j=r*7+k,fold=S(a*14+G.t*3)*.025*t,off=(.13+.06*t)*s,d=t*L*back,dn=t*L*(1-back)*1.1;
   P.setXYZ(j,neck.x+rx.x*a*w+up.x*(fl+fold+.02)+bw.x*(off+d),neck.y+rx.y*a*w+up.y*(fl+fold+.02)+bw.y*(off+d)-dn+(.1*t*sp),neck.z+rx.z*a*w+up.z*(fl+fold+.02)+bw.z*(off+d))}}
 P.needsUpdate=true;c.geometry.computeVertexNormals();
 const K=PLX.sp||(PLX.sp=pltSparks()),dt=clamp(G.t-K.at,0,.05);K.at=G.t;K.m.visible=true;if(!br)return;
 K.a+=dt*(u>.5?40+sp*(PHONE?90:160):0);const tail=pltV.set(0,0,-.95).applyQuaternion(br.quaternion).add(br.position);
 while(K.a>=1){K.a--;const e=K.L[K.i=(K.i+1)%K.n],j=K.i*3;e.t=e.T=.25+Math.random()*.45;K.P[j]=tail.x+(Math.random()-.5)*.14;K.P[j+1]=tail.y+(Math.random()-.5)*.14;K.P[j+2]=tail.z+(Math.random()-.5)*.14;e.v.set(-fx*(1.5+sp*3)+(Math.random()-.5)*1.2+h.v.x*.35,(Math.random()-.5)*1.1+(h.vy||0)*.3,-fz*(1.5+sp*3)+(Math.random()-.5)*1.2+h.v.z*.35)}
 K.L.forEach((e,n)=>{const j=n*3;if(e.t<=0){K.C[j]=K.C[j+1]=K.C[j+2]=0;return}e.t-=dt;const k=Math.max(0,e.t/e.T);K.P[j]+=e.v.x*dt;K.P[j+1]+=e.v.y*dt-.3*dt;K.P[j+2]+=e.v.z*dt;K.C[j]=1.6*k;K.C[j+1]=(.95*k*k+.08)*k;K.C[j+2]=.35*k*k*k});
 K.m.geometry.attributes.position.needsUpdate=K.m.geometry.attributes.color.needsUpdate=true}
// камера ближе к герою, а в полёте за спиной, чуть кренится в повороте
{const k0=kamDraw;kamDraw=function(dt,h,ar){const z=KM.z;KM.z=z*(G.brm?.74:G.car||G.train||G.room||HOME.in||G.cat||boss&&boss.on||foes.length||G.st!=='play'?1:.66); /* герой крупнее в кадре */k0(dt,h,ar);KM.z=z;PLX.cz+=(((G.brm?-(h.bank||0)*.22:0))-PLX.cz)*(1-Math.exp(-dt*5));if(Math.abs(PLX.cz)>.002){cam.rotateZ(PLX.cz);cam.updateMatrixWorld()}}}
// вечер вместо чёрной ночи: синяя дымка, мягкий свет, дали тают
{const s0=setNight;setNight=function(n){s0(n);if(n>.5){sun.intensity=2.3;sun.color.set('#9db4f0');const h=sc.children.find(o=>o.isHemisphereLight);h.intensity=.72*HMK;fill.intensity=.5;sc.fog.color.setRGB(.050,.078,.145);for(const m of NM||[])m.envMapIntensity=(m.e0||1)*.34}}}
{const t0=autoTick;autoTick=function(dt,h){t0(dt,h);try{if(!PLX.fog)PLX.fog=[sc.fog.near,sc.fog.far];const e=NGT>.5&&!G.uw&&!G.room&&!HOME.in;if(e){sc.fog.near=25;sc.fog.far=Math.min(PLX.fog[1],430);PLX.on=1}else if(PLX.on){sc.fog.near=PLX.fog[0];sc.fog.far=PLX.fog[1];PLX.on=0}
 if(!G.brm||G.t-(PLX.t||0)>.3){for(const c of PLX.capes)if(c)c.visible=false;if(PLX.sp)PLX.sp.m.visible=false}
 if(!PLX.castle&&G.st==='play')pltCastle()}catch(x){if(!PLX.er){PLX.er=String(x.stack||x);console.warn('полёт',x)}}}}
// большой замок на скале над водой
function pltSpot(){for(let r=90;r<520;r+=20)for(let i=0;i<36;i++){const a=i*.1745,x=S(a)*r,z=C(a)*r;let ok=HT(x,z)<WL-1;for(let j=0;j<12&&ok;j++)for(const q of[16,30,44])if(HT(x+S(j*.524)*q,z+C(j*.524)*q)>WL-.4){ok=false;break}if(ok&&!HBX.some(b=>Math.hypot(b[0]-x,b[1]-z)<b[2]+46))return[x,z]}return null}
function pltCastle(){PLX.castle=1;const p=pltSpot();if(!p)return;const[x,z]=p;let sd=5;const R_=()=>(sd=sd*48271%2147483647)/2147483647;
 BPR.plt_c={n:'',hid:1,md:0,c:W_(0),r:40,f:b=>{b.fr(x,z,0);const st=['#8a8578','#9a9284','#7c786e'],roof=['#3a4a5e','#2e3c50','#46566a'];
  // скала
  for(let i=0;i<34;i++){const a=i*2.4,d=R_()*20,h=6+(20-d)*.75+R_()*5,w=9+R_()*9;b.p(4,'cy8',['#5c564c','#686052','#504b42'][i%3],S(a)*d,h/2-3,C(a)*d,w,h,w,a)}
  const tower=(u,v,y,w,h,k)=>{b.p(4,'cy8',st[k%3],u,y+h/2,v,w,h,w);b.p(4,'cy8','#6e6a60',u,y+h,v,w*1.18,.7,w*1.18);b.p(12,'con',roof[k%3],u,y+h+w*1.05,v,w*1.35,w*2.1,w*1.35);b.p(9,'cy8','#c8a050',u,y+h+w*2.3,v,.14,w*.7,.14);
   for(let f=2.2;f<h-1;f+=2.6)for(let q=0;q<6;q++){if(R_()<.45)continue;const a=q*1.047+k;b.p(253,'box','#ffd27a',u+S(a)*w*.49,y+f,v+C(a)*w*.49,.42,.95,.16,a)}};
  const hall=(u,v,y,w,h,d,k)=>{b.p(4,'box',st[k%3],u,y+h/2,v,w,h,d);b.p(12,'tri',roof[k%3],u,y+h,v,d*1.1,d*.6,w*1.04,Math.PI/2);for(let f=2;f<h-.8;f+=2.4)for(let q=-w/2+1.4;q<w/2-1;q+=1.7)for(const s of[-1,1])if(R_()<.62)b.p(253,'box','#ffd27a',u+q,y+f,v+s*(d/2+.05),.5,1.1,.12)};
  const Y=17;hall(0,0,Y,22,13,9,0);hall(-13,8,Y-3,9,10,8,1);hall(12,-9,Y-2,10,11,7,2);hall(0,0,Y+12,9,7,6.4,1);
  tower(1,-1,Y,6,31,0);tower(-10,-5,Y-2,4.4,24,1);tower(10,4,Y-1,4.8,21,2);tower(-17,9,Y-5,3.6,16,0);tower(16,-11,Y-4,3.8,18,1);tower(6,11,Y-6,3.2,15,2);tower(-6,-13,Y-7,3,17,0);tower(5.4,-2,Y+17,1.9,12,1);tower(-4,2,Y+15,2.2,10,2);tower(21,3,Y-9,2.6,11,0);tower(-20,-6,Y-10,2.4,12,2);
  // стены и арки моста
  for(let i=0;i<14;i++){const a=i*.449,q=19;b.p(4,'box',st[i%3],S(a)*q,Y-6,C(a)*q,8.6,4.4,1.4,a);for(const s of[-2.6,0,2.6])b.p(4,'box',st[i%3],S(a)*q+C(a)*s,Y-3.4,C(a)*q-S(a)*s,1,.9,1.4,a)}
  b.so(0,0,23,23,70)}};
 const h0=HBX.length,e=raise('plt_c',0,0,0,WL);delete BPR.plt_c;const n=BLT9.indexOf(e);if(n>=0)BLT9.splice(n,1);PLX.castle={x,z,e};WG.dirty=1}

/* камера теперь ближе: надписи посреди экрана поднимаем, чтобы не закрывали лицо героя */
{const s=document.createElement('style');s.textContent='@media (orientation:portrait){#ms{top:30%!important;bottom:auto!important}}';document.head.append(s)}

/* кнопки слева встают друг под другом и не накладываются, какой бы вырез ни был у телефона */
{const col=()=>{if(G.st!=='play'||innerWidth>innerHeight)return;const t=$('bg');let y=t&&t.offsetParent?t.getBoundingClientRect().bottom+26:170;
 for(const id of['W','wb','nb','brmB','petb']){const e=$(id);if(!e||!e.offsetParent&&getComputedStyle(e).position!=='fixed')continue;const r=e.getBoundingClientRect();if(!r.height||getComputedStyle(e).display==='none')continue;
  const top=y+'px';if(e.style.top!==top)e.style.setProperty('top',top,'important');y+=r.height+10}};setInterval(col,120)}
{const s=document.createElement('style');s.textContent='@media (orientation:portrait){#ms{padding:0 76px!important}}';document.head.append(s)}
/* приложение со значка на айфоне: картинка доходит до самого низа, без голубой полосы */
{const fit=()=>{const app=navigator.standalone||matchMedia('(display-mode:standalone)').matches;let h=0;if(app&&innerWidth<innerHeight&&Math.abs(screen.width-innerWidth)<2){const gap=screen.height-innerHeight;if(gap>8&&gap<110)h=screen.height}
  const v=h?h+'px':'';for(const e of[document.documentElement,document.body,$('cv')])if(e&&e.style.height!==v){if(v)e.style.setProperty('height',v,'important');else e.style.removeProperty('height')}
  for(const id of['ti','ld']){const e=$(id);if(e)e.style.bottom=h?(innerHeight-h)+'px':''}};fit();addEventListener('resize',fit);setInterval(fit,1000)}
