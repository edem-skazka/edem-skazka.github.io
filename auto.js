// ---------- Камера сама, простые кнопки, мимика, качество под устройство, надёжное сохранение ----------
const wr=a=>{a=(a+Math.PI)%(Math.PI*2);if(a<0)a+=Math.PI*2;return a-Math.PI};
// направление бега: если бежать «на камеру», она разворачивается за спину, а герой не сбивается с пути
let REF=null;stickRef=function(ix,iy){if(Math.hypot(ix,iy)<.15){REF=null;return G.yaw}const a=Math.atan2(ix,iy);if(!REF||Math.abs(wr(a-REF.a))>.6)REF={a,y:G.yaw,bk:Math.abs(a)<2.0};else if(!REF.bk)REF.y=G.yaw;return REF.y};
let CV=0,CI=0,PV=0;const PIT0=.27;
const blk=(yaw,d)=>{if(HOME.in)return false;const cy=C(G.pit);for(let i=3;i<=10;i++){const u=i/10*d,x=cf.x+S(yaw)*cy*u,z=cf.z+C(yaw)*cy*u,y=cf.y+S(G.pit)*u;if(HBX.some(b=>y<b[3]&&Math.hypot(x-b[0],z-b[1])<b[2])||inWall({x,y,z}))return true}return false};
autoCam=function(dt,h,l){if(G.cat||G.st!=='play')return;G.free=(G.free||0)-dt;if(G.free>0){CV=0;PV=0;CI=0;return}
 const fly=G.fly&&h===EV,v=Math.hypot(h.v.x,h.v.z);let t=null,k=2.2,mx=1.4,pt=PIT0;CI=l>.15||h.path?0:CI+dt;
 if(boss&&boss.on){t=Math.atan2(h.p.x-BB.x,h.p.z-BB.z);k=2.6;mx=2.4;pt=.34}
 else if(h.path){if(v>2)t=h.yaw+Math.PI;k=2.4;mx=2.2;pt=.34}
 else{const e=!fly&&foes.length?near(h.p,13):null;
  if(e){const o=e.g.position,a=Math.atan2(h.p.x-o.x,h.p.z-o.z),d=wr(a-G.yaw);if(Math.abs(d)>.5)t=a-Math.sign(d)*.45;k=2.4;mx=2.1;pt=.40}
  else if(l>.15){t=h.yaw+Math.PI;const f=Math.abs(wr(t-G.yaw));if(REF&&REF.bk){k=2.4;mx=2.5}else{k=1.5;mx=fly?1.5:1.35}if(f<.04)t=null;pt=fly?clamp(.26-(h.vy||0)*.02,.05,.5):PIT0}
  else if(CI>1.1&&!HOME.in){const g=TUT.on?null:goal(h);t=g&&Math.hypot(g.x-h.p.x,g.z-h.p.z)>4?Math.atan2(h.p.x-g.x,h.p.z-g.z):h.yaw+Math.PI;k=1.1;mx=.95}}
 if(h.on&&!h.on.rock&&!fly)pt=.44;if(h.air&&!fly&&h.vy<-6)pt=.55;
 let w=t===null?0:clamp(wr(t-G.yaw)*k,-mx,mx);
 if(Math.abs(w)<.35&&G.ck<.7&&blk(G.yaw,G.dist)){const a=blk(G.yaw+.5,G.dist),b=blk(G.yaw-.5,G.dist);if(a!==b)w=a?-1.1:1.1}
 CV+=(w-CV)*(1-Math.exp(-dt*7));G.yaw+=CV*dt;PV+=(clamp((pt-G.pit)*2,-.6,.6)-PV)*(1-Math.exp(-dt*6));G.pit=clamp(G.pit+PV*dt,-.25,1.05)};
// холм между камерой и героем: приподнимаем камеру
let RZ=0;camRise=function(c){let r=0;if(!HOME.in&&!G.fly)for(let i=3;i<=9;i++){const u=i/9,y=lerp(cf.y,c.y,u),g=HT(lerp(cf.x,c.x,u),lerp(cf.z,c.z,u))+.35;if(g>y)r=Math.max(r,(g-y)/u)}RZ+=(Math.min(r,5)-RZ)*.12;c.y+=RZ};
// ---------- кнопки: видно только то, что нужно сейчас ----------
let WO=0,UM='';function uiMode(){if(G.st!=='play')return;const h=hero[G.act],e=G.act===0,near_=foes.some(f=>!f.dead&&f.g.position.distanceTo(h.p)<18),fight=!!(near_||camp||boss&&boss.on),tl=TUT.on&&TS[TUT.i]?TS[TUT.i].b:0;
 const s={X:fight&&!G.fly,D:(fight||tl==='D'||HT_D>0)&&!G.fly,M:!fight&&!HOME.in&&!G.cat&&!TUT.on&&!!(G.act||G.f.tame),W:!G.cat&&!TUT.on,wp:!TUT.on&&!G.cat&&!talkN};
 for(const k in s){const o=$(k);if(o.hidden===!!s[k])o.hidden=!s[k]}$('Z').hidden=true;$('wp').className=WO>0?'op':'';}
let HT_D=0;
{const b0=btns;btns=function(){b0();uiMode()}}
{const u0=ui;ui=function(){u0();document.body.classList.toggle('pl',G.st==='play');uiMode()}}
$('wp').addEventListener('pointerdown',e=>{if(!e.target.closest('button'))return;if(WO<=0){e.preventDefault();e.stopImmediatePropagation();WO=6;tone(620,.07,.05,'sine',900);uiMode()}else WO=.01},true);
// Адам сам встаёт на четвереньки у низкого лаза и сам поднимается
let AC_=0;function autoCrawl(h){if(h!==AD||G.fly)return;let q=9;for(const l of LOWS)q=Math.min(q,Math.hypot(l.o[0]-h.p.x,l.o[1]-h.p.z));if(!G.crawl&&q<1.75&&!h.air&&!foes.length&&Math.hypot(K.x,K.y)+(KD.KeyW||0)>.2){if(G.ride)setRide(0,1);crawl(1);AC_=1}else if(G.crawl&&AC_&&q>2.3){AC_=0;crawl(0)}}
// ---------- подсказки по одной, когда пришло время ----------
const TS_ALL=TS.slice();TS.length=0;TS.push(TS_ALL[0],TS_ALL[1],TS_ALL[5]);
let PLT=0,TIP=null;function tip(k,v,b,d,t=9){if(TIP||G.f['t_'+k]||TUT.on)return;G.f['t_'+k]=1;TIP={v,b,d,t,i:VO.cur?1.2:0}}
function tips(dt,h){PLT+=dt;HT_D=Math.max(0,HT_D-dt);if(TIP){if(TIP.i>=0){TIP.i-=dt;if(TIP.i<0){say(TIP.v,3,'cut');hl(TIP.b);if(TIP.b==='D')HT_D=TIP.t}return}TIP.t-=dt;if(TIP.d(h)||TIP.t<0){if(TIP.t>0){tone(880,.2,.08,'sine',1320);burst(h.p.clone().add(V3(0,1.4,0)),16,RB,4,2,.16)}hl(0);TIP=null}return}
 if(G.cat||G.fly||HOME.in||h.path||boss)return;if(foes.some(f=>f.g.position.distanceTo(h.p)<9)&&PLT>8)tip('roll','tu_roll','D',h=>h.roll>0);else if(PLT>70&&!foes.length&&!VO.cur)tip('dj','tu_dj','J',h=>h.dj&&h.fp>0);
 if(G.tm>=1&&G.tb<=0&&G.f.t_dj)tip('turbo','turboready','T',()=>G.tb>0)}
// ---------- мимика ----------
const FACE=[];function faceMat(h,E,cy,hw){const u={uM:{value:new T3.Vector4(0,cy,hw,0)},uS:{value:0}},m=skinM(u);FACE.push({h,u,o:0,s:0});E.root.traverse(o=>{if(o.isSkinnedMesh&&o.material===MAT.skin)o.material=m})}
faceMat(EV,EV.E,.9744,.0288);faceMat(AD,AD.A,.3094,.0216);
function faceTick(dt,t){FACE.forEach((f,i)=>{const sp=VO.cur&&VO.cur.s&&LN[VO.cur.id]&&!!f.sis===!!PAIR&&(i%2?'aA':'eE').includes(LN[VO.cur.id][0]),b=f.h.joy>0||f.h.hurtT>0;const o=sp?.25+.75*Math.abs(S(t*11+S(t*3.7)*2)*S(t*5.3)):f.h.joy>0?.7:0,s=f.h.joy>0?1:foes.length?0:.35+.35*S(t*.31+i*2);f.o+=(o-f.o)*Math.min(1,dt*16);f.s+=(s-f.s)*Math.min(1,dt*4);f.u.uM.value.w=f.o;f.u.uS.value=f.s})}
// ---------- качество: растёт, пока планшет справляется ----------
const EDSH=()=>{try{return localStorage.edemSharp||'hi'}catch(e){return'hi'}},qcFor=()=>{const d=devicePixelRatio||1;if(!TCH)return Math.min(d,LITE?1:PHONE?1.5:1.75);const k=EDSH(),cap=LITE?1.75:k==='eco'?1.7:k==='max'?3:2.5,px=k==='max'?4.2e6:3.1e6;return Math.min(d,cap,Math.sqrt(px/Math.max(1,innerWidth*innerHeight)))};
var QC=qcFor(),QT=0,QB=0;function qual(){}
// ---------- ровная картинка: чёткость меняется редко и чуть-чуть, а частота кадров держится постоянной ----------
const QM={l:0,cap:0,t:0,n:0,s:0,bad:0,f0:0,w:0,up:0,E:TCH?[1.9,1.65,1.4,1.2]:PHONE?[1.35,1.2,1.05,.95]:[1.75,1.5,1.3,1.1],ap(){const l=QM.l,A=TCH?QC*[1,.9,.8,.7][l]:Math.min(QM.E[l]*(LITE?.88:1),1300/Math.min(innerWidth,innerHeight));PO.k=Math.min(1,A/PR);lv=l;LGK.min=[1,1.15,1.45,1.9][l];LGK.sh=l>2?3:2;GRS[1].visible=l<2;for(const s of AD.W.shells)s.visible=l<2;try{localStorage.edemQ4=JSON.stringify([l,QM.cap,Date.now()])}catch(e){}},
 tick(raw){if(GLV||raw<=0||raw>250||GW.wn>0||QM.w>0){QM.w-=raw/1000;QM.t=QM.n=0;return}QM.t+=raw;QM.n++;if(QM.t<3000)return;const f=QM.n*1000/QM.t;QM.t=QM.n=0;const need=QM.cap?24:TCH?38:50;
  if(QM.f0){const g=f/QM.f0;QM.f0=0;if(!QM.cap&&f<need&&g<1.07){QM.l=Math.max(0,QM.l-1);QM.cap=1;QM.ap();QM.w=2;return}}
  if(f<need){if(++QM.bad>=2){QM.bad=0;QM.w=2;if(QM.l<3){QM.f0=f;QM.l++;QM.ap()}else if(!QM.cap){QM.cap=1;QM.ap()}}}else QM.bad=0}};
if(!GLV){try{const q=JSON.parse(localStorage.edemQ4||'0');if(q&&Date.now()-q[2]<2*864e5){QM.l=clamp(q[0]|0,0,3);QM.cap=q[1]?1:0}}catch(e){}setTimeout(()=>{QM.ap();QM.w=8},0);if(LITE)setInterval(()=>{if(G.st==='play'&&!document.hidden&&(QM.ok=(QM.ok||0)+1)===12)try{localStorage.edemMc=Math.max(0,(+localStorage.edemMc||0)-1)}catch(e){}},60000)}
PR=TCH?QC:Math.min(PR,QC);
function sharpNext(){const k={hi:'max',max:'eco',eco:'hi'}[EDSH()]||'hi';try{localStorage.edemSharp=k}catch(e){}QC=qcFor();PR=QC;QM.l=0;QM.cap=0;QM.bad=0;QM.f0=0;QM.ap();QM.w=6;say('',4,'q',{hi:'Чёткая картинка',max:'Самая чёткая картинка: телефон может греться',eco:'Экономная картинка: плавнее и холоднее'}[k])}
autoTick=function(dt,h){autoCrawl(h);tips(dt,h);if(WO>0&&(WO-=dt)<=0)uiMode();if((UT_-=dt)<0){UT_=.2;uiMode()}};let UT_=0;
{const d0=draw;draw=function(dt){faceTick(dt,G.t);d0(dt)}}
// ---------- сохранение: сразу в двух местах, и всегда при выходе ----------
const IDB=()=>new Promise((y,n)=>{const r=indexedDB.open('eden',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>y(r.result);r.onerror=()=>n(r.error)});
async function idbPut(v){try{const d=await IDB();d.transaction('s','readwrite').objectStore('s').put(v,SAVE);}catch(e){}}
async function idbGet(){try{const d=await IDB();return await new Promise(y=>{const q=d.transaction('s').objectStore('s').get(SAVE);q.onsuccess=()=>y(q.result);q.onerror=()=>y(null)})}catch(e){return null}}
{const s0=save;save=function(){s0();try{const v=localStorage.getItem(SAVE);v&&idbPut(v)}catch(e){}}}
const restore=()=>Promise.race([(async()=>{try{const c=localStorage.getItem(SAVE);if(c)idbPut(c);else{const v=await idbGet();if(v)localStorage.setItem(SAVE,v)}}catch(e){}})(),new Promise(y=>setTimeout(y,1500))]);
const keep=()=>{if(G.st!=='title'&&!ST.on&&!TUT.on)save()};addEventListener('pagehide',keep);document.addEventListener('visibilitychange',()=>{if(document.hidden){keep();AC&&AC.suspend&&AC.suspend()}else if(AC)AC.resume()});
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{});if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
// ---------- как приложение ----------
const APP=self===top&&/^https?:$/.test(location.protocol)&&!/claude/.test(location.hostname);
if(APP&&!navigator.standalone&&!matchMedia('(display-mode:standalone)').matches&&/iPhone|iPad|Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)$('ins').hidden=false;
