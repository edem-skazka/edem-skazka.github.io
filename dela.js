// ---------- дела со смыслом: плен, погоня, вор и осада ----------
const DL={cur:null,cd:14,n:0,home:[],HX:3,HZ:36};
const DLR=[['rabbit','Зайчонок Ушастик'],['hedgehog','Ёжик Колючка'],['mole','Кротик Пых'],['fox','Лисичка Рыжик'],['turtle','Черепашка Тиша'],['bear','Мишутка Топа']];
const dlUI=document.createElement('div');dlUI.id='dl9';dlUI.style.cssText='position:fixed;left:50%;translate:-50% 0;top:calc(env(safe-area-inset-top) + 52px);max-width:min(440px,52vw);padding:7px 14px;border-radius:16px;background:#14225ad8;border:2px solid #ffd257;color:#fff;font:800 14px/1.3 Nunito,system-ui,sans-serif;text-align:center;pointer-events:none;z-index:4;display:none';document.body.append(dlUI);
const dlGround=(x,z)=>{const y=HT(x,z);if(y<WL+.6||GH(x,z,y+3)>y+.5)return false;if(Math.abs(HT(x+3,z)-y)>1.3||Math.abs(HT(x,z+3)-y)>1.3)return false;return !CAMPS.some(c=>Math.hypot(c.x-x,c.z-z)<30)};
function dlSpot(h,a,b){for(let i=0;i<60;i++){const q=Math.random()*6.283,r=a+Math.random()*(b-a),x=h.p.x+S(q)*r,z=h.p.z+C(q)*r;if(dlGround(x,z))return V3(x,HT(x,z),z)}return null}
function dlPal(k,p){const r=build(k,PHONE?3:4,240),g=new T3.Group();g.add(r.root);g.scale.setScalar(k==='turtle'||k==='bear'?1.15:1.35);g.position.copy(p);sc.add(g);return{g,k,p:g.position,ph:0}}
const dlEmo=(o,t)=>{if(!o.em){o.em=new T3.Sprite();o.em.scale.setScalar(.45);o.em.position.y=1.35;o.g.add(o.em)}o.em.material=emT(t);o.em.visible=true};
function dlWalk(o,x,z,dt,sp){const dx=x-o.p.x,dz=z-o.p.z,l=Math.hypot(dx,dz);if(l>.4){const s=Math.min(l,sp*dt);o.p.x+=dx/l*s;o.p.z+=dz/l*s;o.g.rotation.y=turn(o.g.rotation.y,Math.atan2(dx,dz),dt*8);o.ph+=dt*11}else o.ph=0;o.p.y=GH(o.p.x,o.p.z,o.p.y+1)+Math.abs(S(o.ph))*.09}
function dlCage(p){const g=new T3.Group(),m=SM({color:'#4a3a58',metalness:.6,roughness:.4});for(let i=0;i<10;i++){const a=i/10*6.283;GM(new T3.CylinderGeometry(.035,.035,1.5,8),m,S(a)*.8,.75,C(a)*.8,g)}GM(new T3.TorusGeometry(.8,.05,8,30),m,0,1.5,0,g,Math.PI/2);GM(new T3.TorusGeometry(.8,.05,8,30),m,0,.08,0,g,Math.PI/2);GM(new T3.ConeGeometry(.86,.4,10),m,0,1.72,0,g);g.position.copy(p);sc.add(g);return g}
function dlBeam(p,col){const m=new T3.Mesh(new T3.CylinderGeometry(.5,.5,26,16,1,true),new T3.MeshBasicMaterial({color:col,transparent:true,opacity:.22,blending:2,depthWrite:false,side:2,fog:false}));m.position.set(p.x,p.y+14,p.z);sc.add(m);return m}
function dlWave(o,kinds,c,R_=4.5){return kinds.map((k,i)=>{const a=i/kinds.length*6.283+Math.random();const x=c.x+S(a)*R_,z=c.z+C(a)*R_;const e=mkFoe(k,x,z);if(o)e.goal=o;return e})}
const dlMix=(n,hard)=>{const A=hard?['barrel','cloud','scare','beetle','snake','imp','shroom','golem']:['beetle','thorn','snake','scare','cloud','barrel'];return Array.from({length:n},()=>A[Math.random()*A.length|0])};
const dlAlive=L=>L.some(e=>!e.dead&&foes.includes(e));
const DLT={
 plen:{need:h=>{const p=dlSpot(h,24,40);if(!p)return null;const[k,n]=DLR[Math.random()*DLR.length|0],pal=dlPal(k,p);dlEmo(pal,'😢');return{p,pal,n,cage:dlCage(p),beam:dlBeam(p,'#ff8ad0'),st:0,txt:`🆘 ${n} в плену у злодеев! Освободи!`}},
  tick(d,dt,h){const L=Math.hypot(h.p.x-d.p.x,h.p.z-d.p.z);if(d.st===0){d.pal.g.rotation.y+=dt*.6;d.pal.p.y=d.p.y+Math.abs(S(G.t*4))*.05;if(L<14){d.st=1;d.w=dlWave(null,dlMix(3+Math.min(2,DL.n/3|0),DL.n>2),d.p,3.6);SF.hiss();say('',3,'cut','Стража! Сначала победи злодеев')}}
   else if(d.st===1){if(L>45)return'lost';if(!dlAlive(d.w)){if(!d.second&&DL.n>1){d.second=1;d.w=dlWave(null,dlMix(2,true),d.p,6);say('',2.4,'cut','Ещё одна стража!');return}d.st=2;d.open=0;SF.win();dlEmo(d.pal,'😊');d.beam.visible=false;d.txt=`🏡 Проводи домой: ${d.n}`;d.goal=V3(DL.HX,0,DL.HZ);d.amb=Math.random()<.7;d.far=Math.hypot(d.p.x-DL.HX,d.p.z-DL.HZ);say('',3,'cut',`Спасибо! Проводи меня домой`)}}
   else{if(d.cage){d.open+=dt;d.cage.position.y-=dt*1.4;if(d.open>1.4){sc.remove(d.cage);d.cage=null}}const a=h.yaw+Math.PI;dlWalk(d.pal,h.p.x+S(a)*1.6,h.p.z+C(a)*1.6,dt,Math.max(3,Math.min(9,Math.hypot(h.p.x-d.pal.p.x,h.p.z-d.pal.p.z)*2)));if(Math.hypot(d.pal.p.x-h.p.x,d.pal.p.z-h.p.z)>30)d.pal.p.set(h.p.x+S(a)*2,h.p.y,h.p.z+C(a)*2);
    const rest=Math.hypot(d.pal.p.x-DL.HX,d.pal.p.z-DL.HZ);if(d.amb&&rest<d.far*.55&&rest>12&&!foes.length){d.amb=0;d.w=dlWave(null,dlMix(3,DL.n>2),h.p,6.5);say('',3,'cut','Засада! Защити друга')}if(rest<7&&!foes.length)return'win'}}},
 chase:{need:h=>{const p=dlSpot(h,16,24);if(!p)return null;const[k,n]=DLR[Math.random()*DLR.length|0],pal=dlPal(k,p);dlEmo(pal,'😨');const d={p,pal,n,txt:`🏃 За ${n} гонятся! Защити!`,t:0};d.w=dlWave(null,dlMix(4,DL.n>3),p,5);say('',3,'cut','Помогите! За мной гонятся!');return d},
  tick(d,dt,h){d.t+=dt;const a=h.yaw+Math.PI;dlWalk(d.pal,h.p.x+S(a)*1.9,h.p.z+C(a)*1.9,dt,6.2);d.p.copy(d.pal.p);if(Math.hypot(h.p.x-d.p.x,h.p.z-d.p.z)>55)return'lost';if(!dlAlive(d.w))return'win'}},
 thief:{need:h=>{const p=dlSpot(h,14,22);if(!p)return null;const e=mkFoe('thief',p.x,p.z);e.onkill=()=>{for(let i=0;i<8;i++)drop('gold',e.g.position.clone().add(V3(rnd(-1.2,1.2),0,rnd(-1.2,1.2))))};say('',3,'cut','Воришка унёс припасы деревни!');return{p:e.g.position,e,w:[e],t:75,txt:'🎒 Догони воришку, пока не убежал!'}},
  tick(d,dt,h){d.t-=dt;if(!dlAlive(d.w))return d.e.dead?'win':'lost';if(d.t<0||Math.hypot(h.p.x-d.p.x,h.p.z-d.p.z)>60){sc.remove(d.e.g);foes=foes.filter(q=>q!==d.e);return'lost'}d.txt=`🎒 Догони воришку! Осталось ${Math.ceil(d.t)} с`}},
 siege:{need:h=>{const p=V3(DL.HX+4,0,DL.HZ-6);if(Math.hypot(h.p.x-p.x,h.p.z-p.z)>70)return null;p.y=HT(p.x,p.z);const g=new T3.Group(),m=SM({color:'#c8a060',roughness:.9});for(const[x,z,s]of[[0,0,.42],[.6,.15,.34],[-.55,.2,.36],[.1,-.55,.32]]){const q=GM(new T3.SphereGeometry(s,16,12),m,x,s*.85,z,g);q.scale.y=1.15;GM(new T3.CylinderGeometry(s*.2,s*.34,s*.35,10),m,x,s*2.05,z,g)}g.position.copy(p);sc.add(g);
   const d={p,sack:g,hp:100,wave:0,beam:dlBeam(p,'#ffd257'),txt:''};d.w=[];say('',3.4,'cut','Злодеи идут за зерном деревни! Защити мешки');return d},
  tick(d,dt,h){if(!dlAlive(d.w)){if(d.wave>=2)return'win';if(Math.hypot(h.p.x-d.p.x,h.p.z-d.p.z)<30){d.wave++;d.w=dlWave(d.p,dlMix(3+d.wave,DL.n>2),d.p,11);if(d.wave>1)say('',2.4,'cut','Вторая волна!')}}
   for(const e of d.w)if(!e.dead&&e.st!=='in'&&Math.hypot(e.g.position.x-d.p.x,e.g.position.z-d.p.z)<1.9){d.hp-=dt*3.2;if(Math.random()<dt*3)burst(d.p.clone().add(V3(0,.8,0)),4,['#ffd257','#c8a060'],2)}
   d.txt=`🌾 Защити зерно деревни: ${Math.max(0,Math.ceil(d.hp))}%  ·  волна ${d.wave||1} из 2`;if(d.hp<=0)return'lost';if(Math.hypot(h.p.x-d.p.x,h.p.z-d.p.z)>60)return'lost'}}};
// злодеи, пришедшие за добычей, идут к ней, пока герой далеко
{const f0=foeTick;foeTick=function(e,dt,h){if(e.goal&&Math.hypot(h.p.x-e.g.position.x,h.p.z-e.g.position.z)>4.5&&!(e.hit>0))return f0(e,dt,{p:e.goal,v:V3(),run:0,roll:0,inv:9,y:0});return f0(e,dt,h)}}
function dlEnd(res){const d=DL.cur;if(!d)return;DL.cur=null;DL.cd=res==='win'?30:22;if(d.cage)sc.remove(d.cage);if(d.beam)sc.remove(d.beam);if(d.sack)sc.remove(d.sack);
 if(res==='win'){const n=G.f.deeds=(G.f.deeds||0)+1;DL.n=n;G.gold+=10;G.hp=Math.min(G.mx,G.hp+2);G.sweet+=1;G.milk+=1;SF.win();for(const h of hero)h.joy=1.6;burst(hero[G.act].p.clone().add(V3(0,1.3,0)),60,PAL,6,5,.2);
  let gift='+10 монет';if(n===1)gift='Кузнец дарит Адаму молот-громовик 🔨';else if(n===2)gift='Филин Мудрик дарит Еве звёздный посох ⭐';else if(n%3===0&&G.mx<10){G.mx++;G.hp=G.mx;gift='Друзья дарят ещё одно сердечко ❤️'}
  if(d.pal){dlEmo(d.pal,'💛');d.pal.p.set(DL.HX-4+DL.home.length*1.5,0,DL.HZ+3);d.pal.p.y=GH(d.pal.p.x,d.pal.p.z,8);d.pal.g.rotation.y=Math.PI;DL.home.push(d.pal);if(DL.home.length>5)sc.remove(DL.home.shift().g);DL.home.forEach((q,i)=>{q.p.x=DL.HX-4+i*1.5})}
  say('',6,'cut',`Дело сделано (${n})! ${gift}`);hud();save()}
 else{if(d.pal)sc.remove(d.pal.g);if(d.w)for(const e of d.w)e.goal=null;say('',3.5,'q',res==='lost'?'Не вышло в этот раз. Будет новое дело!':'')}
 dlUI.style.display='none'}
let DLI=0;const DLO=['plen','chase','thief','plen','siege'];
function dlStart(k){const d=DLT[k].need(hero[G.act]);if(!d)return 0;d.k=k;DL.cur=d;return 1}
function dlTick(dt,h){if(G.st!=='play')return;DL.n=G.f.deeds||0;for(const q of DL.home)q.p.y=GH(q.p.x,q.p.z,q.p.y+1)+Math.max(0,S(G.t*3+q.p.x))*.06;
 const d=DL.cur;if(!d){dlUI.style.display='none';if(camp||boss||G.fly||G.car||G.train||G.uw||G.sub||HOME.in||G.room||TUT.on||G.cat||SONG.on||RUN.on||!G.f.met||foes.length)return;if((DL.cd-=dt)<0){for(let i=0;i<DLO.length;i++){const k=DLO[DLI++%DLO.length];if(dlStart(k))return}DL.cd=8}return}
 if(HOME.in||G.room||G.uw||boss||camp)return dlEnd('lost');const r=DLT[d.k].tick(d,dt,h);if(r)return dlEnd(r);
 const g=d.goal||d.p,dx=g.x-h.p.x,dz=g.z-h.p.z,dist=Math.hypot(dx,dz),a=Math.atan2(dx,dz)-G.yaw-Math.PI,ar=['⬆️','↖️','⬅️','↙️','⬇️','↘️','➡️','↗️'][((Math.round(a/(Math.PI/4))%8)+8)%8];
 const s=d.txt+(dist>6?`  ${ar} ${Math.round(dist)} м`:'');if(dlUI.textContent!==s)dlUI.textContent=s;dlUI.style.display='block';if(d.beam)d.beam.material.opacity=.14+.1*S(G.t*3)}
{const t0=autoTick;autoTick=function(dt,h){t0(dt,h);try{dlTick(dt,h)}catch(e){if(!DL.er){DL.er=1;console.warn('дела',e)}dlEnd('err')}}}
{const c0=clearFoes;clearFoes=function(){c0();if(DL.cur)dlEnd('lost')}}
setInterval(()=>{if(G.st!=='play')dlUI.style.display='none'},300);
// еда просто подкрепляет; сильнее герои становятся за добрые дела
feed=function(k){tone(k==='milk'?430:700,.2,.09,'sine',1100);const h=hero[G.act];burst(h.p.clone().add(V3(0,1,0)),12,['#fff','#ffd257','#ff8ad0'],2.6);if(G.hp<G.mx)G.hp++;hud()};
{const h0=hud;hud=function(){h0();$('lv').innerHTML=`<span>🏅 Добрых дел: ${G.f.deeds||0}</span>`}}
