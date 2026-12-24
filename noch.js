// ---------- ночь: звёзды, уличные фонари и фонарики у героев ----------
const NCH={L:[],on:0,pool:[],hl:[],er:0,parts:null,hand:null,hm:[]};
const nchGlowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,2,64,64,62);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.5)');g.addColorStop(.7,'rgba(255,255,255,.13)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;return t})();
const nchPoolM=new T3.MeshBasicMaterial({map:nchGlowTex,color:'#ffb45a',transparent:true,opacity:.34,depthWrite:false,blending:2,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
const nchGlass=new T3.MeshStandardMaterial({color:'#fff0c8',emissive:'#ffc060',emissiveIntensity:.15,roughness:.15,transparent:true,opacity:.9});
const nchMat=m=>m==='lamp_glass'?nchGlass:txMat(m);
function nchPool(x,z,R_){const n=8,g=new T3.PlaneGeometry(R_*2,R_*2,n,n).rotateX(-Math.PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++){const X=x+p.getX(i),Z=z+p.getZ(i);p.setXYZ(i,X,GH(X,Z,HT(X,Z)+1)+.07,Z)}g.computeBoundingSphere();const m=new T3.Mesh(g,nchPoolM);m.renderOrder=3;m.visible=false;sc.add(m);return m}
function nchLamp(x,z,post,top){const gy=HT(x,z),TH=top||3.25,l={x,z,y:gy+TH};l.halo=halo('#ffd690',2.6,.55);l.halo.position.set(x,gy+TH+.02,z);l.halo.visible=false;sc.add(l.halo);l.pool=nchPool(x,z,4.6);if(post){const g=new T3.Group();g.position.set(x,gy,z);sc.add(g);NCH.parts.then(P=>{for(const{m,g:G_}of P){const o=new T3.Mesh(G_,nchMat(m));o.castShadow=m!=='lamp_glass';g.add(o)}});solid({t:1,x,z,r:.16,y:gy+3.2,h:3.2})}NCH.L.push(l);return l}
function nchVillage(){const free_=(x,z)=>{const y=HT(x,z);if(y<WL+.5||GH(x,z,y+3)>y+.3)return false;const p=V3(x,y,z),q=p.clone();solPush(p,.5);return p.distanceTo(q)<.02&&!HBX.some(b=>Math.hypot(b[0]-x,b[1]-z)<b[2]+.6)};
 let n=0;for(let r=5;r<=62&&n<(PHONE?22:34);r+=4)for(let i=0;i<Math.round(r*.9)&&n<(PHONE?22:34);i++){const a=i/Math.round(r*.9)*6.283+r,x=P.vil[0]+S(a)*r,z=P.vil[1]+C(a)*r,d=rD(x,z);if(d<1.4||d>4.6||NCH.L.some(l=>Math.hypot(l.x-x,l.z-z)<8)||!free_(x,z))continue;nchLamp(x,z,true);n++}
 if(TX9.at){const[x,z]=TX9.at;for(const[u,v]of[[-15,0],[-3.2,-1.6],[11,-1.6],[-6,8],[6,8],[17,6]])nchLamp(x+u,z+v,true)}
 if(TX9.base){const[x,z]=TX9.base;for(const[u,v]of[[-16,1],[-3,-4],[-3,7],[14,6]])nchLamp(x+u,z+v,true)}}
// фонари в городах, которые строятся по пути
{const l0=PRP.lamp;PRP.lamp=function(b,x,z,c){const r=l0.apply(this,arguments);try{if(b.X!==undefined&&Math.hypot(b.X,b.Z)<4000&&!NCH.L.some(l=>Math.hypot(l.x-b.X,l.z-b.Z)<2))nchLamp(b.X,b.Z,false,3.68)}catch(e){}return r}}
function nchLights(){const n=PHONE?4:8;for(let i=0;i<n;i++){const l=new T3.PointLight('#ffbe6a',0,13,1.6);l.visible=false;sc.add(l);NCH.pool.push(l)}for(let i=0;i<2;i++){const l=new T3.PointLight('#ffd08a',0,11,1.5);l.visible=false;sc.add(l);NCH.hl.push(l)}}
function nchHandMesh(){const g=new T3.Group();NCH.handP.then(P=>{for(const{m,g:G_}of P)g.add(new T3.Mesh(G_,nchMat(m)))});const h=halo('#ffd690',.55,.7);h.position.y=-.13;g.add(h);g.scale.setScalar(1.15);return g}
function nchSet(n){NCH.on=n;for(const l of NCH.pool)l.visible=!!n;for(const l of NCH.hl)l.visible=!!n;for(const l of NCH.L){l.pool.visible=!!n;l.halo.visible=!!n}if(!n&&NCH.map)for(const q of NCH.map.values())q.g.visible=false;nchGlass.emissiveIntensity=n?2.6:.15;nchBtn.textContent=n?'☀️':'🌙'}
{const s0=setNight;setNight=function(n){NM=null;s0(n);if(n>0){sun.intensity=lerp(6.6,2.0,n);const h=sc.children.find(o=>o.isHemisphereLight);h.intensity=lerp(.80,.62,n)*HMK;fill.intensity=lerp(.45,.42,n);for(const m of NM)m.envMapIntensity=m.e0*lerp(1,.24,n);sc.fog.color.lerpColors(FOG,new T3.Color().setRGB(.020,.032,.070),n)}nchSet(n>.5?1:0)}}
const _np=V3(),_nq=new T3.Quaternion(),_nl=[];let nchT=0;
function nchTick(dt,h){if(!NCH.on)return;
 // городские фонари тоже загораются
 const Q=window.NCHQ;if(Q)for(let k=0,made=0;k<60&&Q.length&&made<6;k++){const i=NCH.qi=((NCH.qi||0)+1)%Q.length,[x,z,q]=Q[i];if((x-h.p.x)**2+(z-h.p.z)**2>16900)continue;Q.splice(i,1);made++;if(!NCH.L.some(l=>Math.hypot(l.x-x,l.z-z)<2)){const l=nchLamp(x,z,false,q);l.halo.visible=l.pool.visible=true}}
 // свет достаётся ближайшим фонарям
 if((nchT-=dt)<0){nchT=.35;_nl.length=0;for(const l of NCH.L){const d=(l.x-h.p.x)**2+(l.z-h.p.z)**2;l.halo.visible=d<14400;l.pool.visible=d<8100;if(d<900){l.d=d;_nl.push(l)}}_nl.sort((a,b)=>a.d-b.d)}
 NCH.pool.forEach((p,i)=>{const l=_nl[i];if(l){p.position.set(l.x,l.y-.15,l.z);p.intensity=13}else p.intensity=0});
 hero.forEach((k,i)=>{const L=NCH.hl[i],hid=G.car||G.train||G.uw||G.room||HOME.in||(i===1&&!PAIR&&!G.act&&G.ride);let got=0;
  for(const[m,q]of NCH.map||[]){if(q.i!==i)continue;const vis=m.root.visible&&!hid;q.g.visible=vis;if(vis){q.g.parent.getWorldQuaternion(_nq);q.g.quaternion.copy(_nq.invert());q.g.getWorldPosition(_np);got=1}}
  if(!got)_np.set(k.p.x+C(k.yaw)*.32,k.p.y+.75,k.p.z-S(k.yaw)*.32);
  L.position.set(_np.x+S(k.yaw)*.25,_np.y+.35,_np.z+C(k.yaw)*.25);L.intensity=hid&&!G.car?0:G.car?16:9;if(G.car)L.position.set(k.p.x+S(k.yaw)*3,k.p.y+1.6,k.p.z+C(k.yaw)*3)})}
NCH.map=new Map();
{const a0=anFrame;anFrame=function(m,H,h,i){const r=a0.apply(this,arguments);if(m.bones&&m.bones.handL&&!NCH.map.has(m)&&NCH.handP){const g=nchHandMesh();g.position.set(0,-.035,.012);g.visible=false;m.bones.handL.add(g);NCH.map.set(m,{g,i})}return r}}
// кнопка «день или ночь» — выбирает сам игрок
const nchBtn=document.createElement('button');nchBtn.id='nb';nchBtn.textContent='🌙';nchBtn.style.cssText='position:fixed;left:calc(env(safe-area-inset-left) + 12px);top:222px;width:46px;height:46px;border-radius:50%;border:2px solid #fff8;background:#14225ab8;font-size:22px;z-index:5;display:none;touch-action:manipulation';document.body.append(nchBtn);
function nchToggle(){G.f.night=!G.f.night;const f=$('fd');f.style.opacity=1;setTimeout(()=>{setNight(nightK());save();f.style.opacity=0},320)}
nchBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();nchToggle()});
setInterval(()=>{const v=G.st==='play'&&!G.uw&&!HOME.in&&!G.room?'block':'none';if(nchBtn.style.display!==v)nchBtn.style.display=v;const w=$('wb');if(w&&w.offsetHeight){const t=w.offsetTop+w.offsetHeight+10+'px';if(nchBtn.style.top!==t)nchBtn.style.top=t}},300);
try{NCH.parts=txLoad('lamp').then(R=>R.parts.body);NCH.handP=txLoad('hand_lamp').then(R=>R.parts.body);nchLights();nchVillage()}catch(e){NCH.er=String(e);console.warn('ночь',e)}
{const t0=autoTick;autoTick=function(dt,h){t0(dt,h);try{if(!!NCH.on!==(NGT>.5))nchSet(NGT>.5?1:0);nchTick(dt,h)}catch(e){if(!NCH.er){NCH.er=String(e);console.warn('ночь',e)}}}}
