// ---------- оружие в руках новых героев, удары с замахом, молот и звёздный посох ----------
WP[0].push('staff');WP[1].push('hammer');WN.staff='Звёздный посох';WN.hammer='Молот-громовик';
const WEMO={apple:'🍎',bow:'🏹',cannon:'💥',plush:'🐰',bomb:'💣',staff:'⭐',sword:'🗡️',fist:'✊',hammer:'🔨'};
for(const k of['staff','hammer']){const c=document.createElement('canvas');c.width=c.height=150;const x=c.getContext('2d');x.fillStyle=k==='staff'?'#6a48c8':'#b86a2a';x.fillRect(0,0,150,150);x.font='92px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(WEMO[k],75,82);IC[k]=c.toDataURL()}
const wpOpen=k=>k==='hammer'?(G.f.deeds||0)>=1:k==='staff'?(G.f.deeds||0)>=2:true;
const amM=(c,o={})=>{const m=new T3.MeshStandardMaterial({color:c,roughness:.45,metalness:.1,...o});m.defines={...m.defines,NOSNOW:1};return m};
function wpMesh(k){const g=new T3.Group(),add=(geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const q=new T3.Mesh(geo,m);q.position.set(x,y,z);q.rotation.set(rx,ry,rz);q.castShadow=true;g.add(q);return q},wood=amM('#8a5a2c',{roughness:.7}),gold=amM('#e0b040',{metalness:.7,roughness:.3}),steel=amM('#dfe6ee',{metalness:.8,roughness:.22});
 if(k==='sword'){add(new T3.BoxGeometry(.038,.42,.009),steel,0,.27,0);add(new T3.ConeGeometry(.027,.08,4),steel,0,.52,0,0,.785,0);add(new T3.BoxGeometry(.13,.022,.032),gold,0,.055,0);add(new T3.CylinderGeometry(.013,.013,.1,10),wood);add(new T3.SphereGeometry(.022,10,8),gold,0,-.06,0)}
 else if(k==='hammer'){add(new T3.CylinderGeometry(.017,.02,.46,10),wood,0,.17,0);add(new T3.BoxGeometry(.2,.11,.11),amM('#8d96a4',{metalness:.7,roughness:.35}),0,.43,0);for(const s of[-1,1])add(new T3.BoxGeometry(.022,.13,.13),gold,s*.1,.43,0);add(new T3.OctahedronGeometry(.035),amM('#8fd8ff',{emissive:'#2aa8ff',emissiveIntensity:1.6}),0,.43,.062)}
 else if(k==='staff'){add(new T3.CylinderGeometry(.012,.017,.62,10),wood,0,.16,0);add(new T3.TorusGeometry(.055,.011,8,24),gold,0,.5,0);const st=add(new T3.OctahedronGeometry(.045),amM('#ffe9a0',{emissive:'#ffc820',emissiveIntensity:2}),0,.5,0);const hl=halo('#ffe27a',.3,.8);hl.position.y=.5;g.add(hl)}
 else if(k==='bow'){const a=add(new T3.TorusGeometry(.24,.012,8,36,Math.PI),wood,0,.02,0,0,-Math.PI/2,-Math.PI/2);add(new T3.CylinderGeometry(.002,.002,.48,4),amM('#ffffff'),0,.02,0)}
 else if(k==='apple'){add(new T3.SphereGeometry(.042,16,12),amM('#d8303c',{roughness:.3}),0,-.01,.02);add(new T3.CylinderGeometry(.004,.004,.03,5),wood,0,.035,.02)}
 else if(k==='bomb'){add(new T3.SphereGeometry(.055,16,12),amM('#7a2a8a',{roughness:.3}),0,-.01,.03);add(new T3.CylinderGeometry(.007,.007,.05,6),gold,0,.055,.03)}
 else if(k==='plush'){const f=amM('#f1e2d0',{roughness:.95});add(new T3.SphereGeometry(.06,14,10),f,0,.02,.03);add(new T3.SphereGeometry(.043,14,10),f,0,.1,.03);for(const s of[-1,1])add(new T3.CapsuleGeometry(.012,.07,4,8),f,s*.022,.17,.03,0,0,-s*.2)}
 else if(k==='cannon'){add(new T3.CylinderGeometry(.055,.04,.26,16),amM('#3a8a5a',{metalness:.4}),0,.02,.07,Math.PI/2);add(new T3.TorusGeometry(.055,.012,8,20),gold,0,.02,.2)}
 else return null;return g}
const ARM=new WeakMap();
function wpShow(m,h,i){const w=G.wp[i];let a=ARM.get(m);if(!a)ARM.set(m,a={c:{},k:''});
 const busy=foes.length||boss&&boss.on||h.atk>0||h.bw>0||h.shoot>0||(h.showW||0)>G.t,wiz=m.wiz&&m.wiz.some(o=>o.visible);
 const want=busy&&!(wiz&&(w==='apple'||w==='staff'))&&w!=='fist'&&!(G.fly&&!i)&&!h.swm&&!G.uw&&!G.car&&!G.train?w:'';
 if(want&&a.c[want]===undefined){const g=wpMesh(want);a.c[want]=g;if(g){g.position.set(0,-.035,.012);m.bones[want==='bow'?'handL':'handR'].add(g)}}
 for(const k in a.c)if(a.c[k]){a.c[k].visible=k===want;if(k===want)a.c[k].rotation.x=k==='bow'?1.35:k==='cannon'||k==='apple'||k==='plush'||k==='bomb'?1.3:1.75}}
// замах, удар и возврат: корпус скручивается, нога делает выпад
const SWE=new T3.Euler(),SWQ=new T3.Quaternion();
const SWG={ // [замах],[удар]: кость:[x,y,z]
 a:[{chest:[-.05,-.6,0],head:[0,.35,0],armR:[-1.25,0,-1.25],foreR:[-.9,0,0],armL:[-.3,0,.5],foreL:[-.7,0,0]},{chest:[.22,.65,0],head:[0,-.35,0],armR:[-1.35,0,.6],foreR:[-.12,0,0],armL:[.5,0,.55],foreL:[-.5,0,0]}],
 b:[{chest:[0,.6,0],head:[0,-.3,0],armR:[-1.45,0,.55],foreR:[-.8,0,0],armL:[-.2,0,.4],foreL:[-.6,0,0]},{chest:[.18,-.6,0],head:[0,.3,0],armR:[-1.2,0,-1.35],foreR:[-.1,0,0],armL:[-.5,0,.45],foreL:[-.6,0,0]}],
 c:[{hips:[-.08,0,0],chest:[-.38,0,0],head:[.18,0,0],armR:[-2.95,0,-.15],armL:[-2.75,0,.2],foreR:[-.75,0,0],foreL:[-.9,0,0]},{hips:[.22,0,0],chest:[.55,0,0],head:[-.3,0,0],armR:[-.75,0,-.05],armL:[-.7,0,.12],foreR:[-.1,0,0],foreL:[-.2,0,0]}],
 t:[{chest:[-.12,-.5,0],armR:[.85,0,-.5],foreR:[-1.5,0,0],armL:[-1.0,0,.25]},{chest:[.25,.4,0],armR:[-1.75,0,.1],foreR:[-.1,0,0],armL:[.35,0,.3]}],
 m:[{chest:[-.1,-.2,0],armR:[-2.2,0,-.35],foreR:[-.7,0,0]},{chest:[.2,.15,0],armR:[-1.45,0,0],foreR:[-.05,0,0]}]};
function armSwing(m,h,i){if(!(h.atk>0))return;const w=G.wp[i];if(w==='bow'||w==='cannon')return;const u=clamp(1-h.atk,0,1),ham=w==='hammer';
 const kind=w==='staff'?'m':w==='apple'||w==='bomb'?'t':ham||(h.combo%3===0&&w!=='plush')?'c':h.combo%2?'a':'b',K0=SWG[kind][0],K1=SWG[kind][1];
 const wind=sst(0,.34,u),hit=Math.pow(sst(.34,.52,u),.7),env=sst(0,.12,u)*(1-sst(.72,1,u));
 for(const n in K0){const a=K0[n],b=K1[n],B=m.bones[n];SWE.set(lerp(a[0]*wind,b[0],hit),lerp(a[1]*wind,b[1],hit),lerp(a[2]*wind,b[2],hit));SWQ.setFromEuler(SWE);B.quaternion.slerp(SWQ,env)}
 // выпад ногой, если стоим на месте
 const still=clamp(1-Math.hypot(h.v.x,h.v.z)/4,0,1)*env*(h.air?0:1)*hit;if(still>.01)for(const[n,x]of[['legL',-.55],['shinL',.5],['footL',.05],['legR',.3],['shinR',.3]]){SWE.set(x,0,0);SWQ.setFromEuler(SWE);m.bones[n].quaternion.slerp(SWQ,still)}}
{const a0=anFrame;anFrame=function(m,H,h,i){const r=a0(m,H,h,i);try{armSwing(m,h,i);wpShow(m,h,i);if(!i&&typeof BOW!=='undefined')BOW.visible=false}catch(e){if(!ARM.er){ARM.er=1;console.warn('оружие',e)}}return r}}
// ---------- молот и посох ----------
const BOLT=[];
{const s0=strike;strike=function(h){const i=h===EV?0:1,w=G.wp[i];if(G.fly&&!i)return s0(h);
 if(w==='hammer'&&i){h.hitDone=1;h.cd=Math.max(h.cd,.75);const q=h.p.clone().add(V3(S(h.yaw)*1.25,0,C(h.yaw)*1.25));q.y=GH(q.x,q.z,h.p.y+.5);SF.boom();G.shake=.4;G.hs=.09;fxRing(q.clone().add(V3(0,.12,0)),3.4,'#8fd8ff',.4);fxRing(q.clone().add(V3(0,.2,0)),2.2,'#fff2a8',.3);burst(q.clone().add(V3(0,.2,0)),30,['#c4954a','#fff','#8fd8ff'],5,5,.18);
  for(const e of foes)if(!e.dead&&Math.hypot(e.g.position.x-q.x,e.g.position.z-q.z)<3.2+e.r){e.broke=G.t+3;hurtFoe(e,4*HM_(h),V3(e.g.position.x-q.x,0,e.g.position.z-q.z).normalize(),15);if(!e.mb)e.stun=1.5}
  if(boss&&boss.on&&Math.hypot(boss.p.x-q.x,boss.p.z-q.z)<4.5)hurtFoe(boss,4*HM_(h),null);for(const b of BOUL)if(!b.o.off&&Math.hypot(b.x-q.x,b.z-q.z)<b.o[2]+2)breakB(b);return}
 if(w==='staff'&&!i){h.hitDone=1;h.cd=Math.max(h.cd,.45);const p=h.p.clone().add(V3(S(h.yaw)*.6,1.0,C(h.yaw)*.6)),g=new T3.Mesh(new T3.OctahedronGeometry(.13),new T3.MeshBasicMaterial({color:'#fff3b0'}));g.add(halo('#ffd040',1.1,.8));g.position.copy(p);sc.add(g);const e=h.tgt&&!h.tgt.dead?h.tgt:near(h.p,22,h.yaw,0);BOLT.push({g,e,v:V3(S(h.yaw)*13,0,C(h.yaw)*13),l:2,d:2.6*HM_(h)*(h.ai?.45:1)});tone(880,.25,.07,'sine',1900);return}
 s0(h)}}
function boltTick(dt){for(let i=BOLT.length;i--;){const b=BOLT[i];b.l-=dt;if(b.e&&!b.e.dead){const d=tgt(b.e).sub(b.g.position).normalize().multiplyScalar(15);b.v.lerp(d,Math.min(1,dt*7))}b.g.position.addScaledVector(b.v,dt);b.g.rotation.y+=dt*12;b.g.rotation.x+=dt*7;if(Math.random()<.6)burst(b.g.position,1,['#ffe58a','#fff','#ffb0e0'],.5,.2,.09);
 let hit=null;const L=boss&&boss.on?[...foes,boss]:foes;for(const e of L)if(!e.dead&&b.g.position.distanceTo(tgt(e))<e.r+.45){hit=e;break}
 if(hit){fxRing(b.g.position.clone(),1.5,'#ffe58a',.3);burst(b.g.position,16,['#ffe58a','#fff','#ffb0e0'],4,3,.14);hurtFoe(hit,b.d,b.v.clone().setY(0).normalize(),7)}if(hit||b.l<0||b.g.position.y<GH(b.g.position.x,b.g.position.z)){sc.remove(b.g);BOLT.splice(i,1)}}}
// удар ощущается: короткая задержка кадра, отдача, звёздочки
{const h0=hurtFoe;hurtFoe=function(e,d,dir,kb=4){if(e.dead)return h0(e,d,dir,kb);const hp=e.hp;h0(e,d,dir,kb*1.25);if(e.hp<hp){G.hs=Math.max(G.hs||0,d>2?.085:.05);G.shake=Math.max(G.shake,d>2?.22:.12);const q=e===boss?boss.p:e.g.position;burst(q.clone().add(V3(0,(e.h||1)*.7,0)),d>2?14:6,['#fff','#ffe58a'],5,2,.11)}}}
// кнопка смены оружия прямо на экране
const WBT=document.createElement('button');WBT.id='wb';WBT.setAttribute('aria-label','Сменить оружие');WBT.style.cssText='position:fixed;left:max(14px,env(safe-area-inset-left));top:166px;width:54px;height:54px;border-radius:50%;border:3px solid #fff;background:#14225ad0;font-size:27px;line-height:1;padding:0;z-index:5;display:none';document.body.append(WBT);
WBT.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(G.st!=='play')return;const w=G.act,L=WP[w].filter(wpOpen);let k=L[(L.indexOf(G.wp[w])+1)%L.length];if(k==='bomb'&&G.bombs<=0)k=L[(L.indexOf(k)+1)%L.length];equip(WP[w].indexOf(k),w);hero[w].showW=G.t+2.5;say('',1.6,'q',WN[k])});
{const t0=autoTick;autoTick=function(dt,h){t0(dt,h);boltTick(dt)}}
{let last='';setInterval(()=>{const on=G.st==='play'&&!G.car&&!G.train&&!G.fly&&!G.uw&&!G.cat&&!HOME.in&&!TUT.on;const k=on?WEMO[G.wp[G.act]]||'':'';if(k!==last){last=k;WBT.style.display=k?'block':'none';WBT.textContent=k}},250)}
