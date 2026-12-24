// ---------- Волшебный экспресс, наряд ученика чародея, замок чародеев ----------

// 1. Поезд: изумрудный паровоз и вагоны с золотыми арками и фонарями
const mgWagon=()=>{const G1='#1d5c49',GD='#d8a93a',RF='#2a2450',g=ptWh(tbG(b=>{ptBase(b,5);b.p(9,'box','#7a5232',0,.76,0,1.9,.1,5.1);
 for(const s of[-1,1]){b.p(255,'box',G1,s*.93,1.12,0,.08,.66,5.1);b.p(255,'box',GD,s*.96,1.46,0,.1,.07,5.2);b.p(255,'box',GD,s*.975,.9,0,.04,.05,5.1);
  for(let i=0;i<5;i++){const z=-2.45+i*1.225;b.p(255,'box',G1,s*.92,2.05,z,.09,1.2,.16);b.p(255,'box',GD,s*.97,2.05,z,.03,1.2,.05)}
  for(let i=0;i<4;i++){const z=-1.8375+i*1.225;b.p(255,'sph',GD,s*.965,1.14,z,.05,.22,.22);for(const k of[-1,1])b.p(255,'box',G1,s*.92,2.52,z+k*.38,.09,.3,.3)}
  b.p(255,'box',G1,s*.94,2.66,0,.12,.14,5.2);b.p(255,'box',GD,s*.97,2.75,0,.05,.05,5.3)}
 for(const v of[-2.52,2.52]){for(const k of[-.62,.62])b.p(255,'box',G1,k,1.7,v,.62,1.9,.08);b.p(253,'sph','#ffd66a',.9,2.35,v,.2,.28,.2)}
 b.p(255,'box',RF,0,2.82,0,2.2,.14,5.45);b.p(255,'box',RF,0,2.98,0,1.7,.2,5.3);b.p(255,'box',RF,0,3.14,0,1.0,.14,5.1);for(const v of[-2.65,0,2.65])b.p(255,'sph',GD,0,3.28,v,.2,.2,.2);
 for(const v of[-1.6,0,1.6]){b.p(11,'box','#8a2f3a',0,1.12,v,1.7,.14,.5);b.p(11,'box','#8a2f3a',0,1.42,v-.27,1.7,.55,.09)}
 for(const v of[-1.2,1.2])b.p(253,'sph','#ffe9a8',0,2.66,v,.22,.16,.22)}));g.seat=1;return g};
ptMk=function(m0){return function(cargo){if(cargo)return m0(cargo);const t=m0(cargo);const lc=ptLoco('#1d6a50');lc.o=0;const old=t.w[0];sc.remove(old);lc.tr=t;lc.visible=false;sc.add(lc);t.w[0]=lc;
 for(let j=2;j<t.w.length;j++){const o=t.w[j],n=mgWagon();n.o=o.o;n.tr=t;n.visible=false;for(const c of[...o.children])if(c.isGroup)n.add(c);sc.remove(o);sc.add(n);t.w[j]=n}
 return t}}(ptMk);
// поезда, построенные раньше, заменяем
PTR.tr.forEach((t,i)=>{if(t.cargo)return;const n=ptMk(0);for(const w of t.w)sc.remove(w);for(const m of t.sm)sc.remove(m);PTR.tr[i]=n});

// 2. Наряд «Ученик чародея»: мантия, шарф, остроконечная шляпа, палочка
const mgFit={n:'Ученик чародея',c:0,top:'#e8e4f0',sk:'#1c2050',leg:'#23233a',bow:'#d8a93a',sh:'#2a1c14',wiz:1,a:['cape'],g:'#232a66'};
for(const L of FITS)L.push({...mgFit});
for(let i=0;i<2;i++){const n=FITS[i].length-1;if(G.own&&G.own[i]&&!G.own[i].includes(n))G.own[i].push(n)}
{const d0=dress;dress=function(i,n){d0(i,n);const sg=i&&PAIR&&PXS,H=sg?PXS.E:i?AD.A:EV.E,f=FL(i)[G.fit[i]]||{};if(!f.wiz)return;
 const b=H.B,add=(bone,o)=>{const w=new T3.Group();H.root.updateWorldMatrix(true,true);const q=bone.getWorldQuaternion(new T3.Quaternion()),r=H.root.getWorldQuaternion(new T3.Quaternion());w.quaternion.copy(q.invert().multiply(r));w.add(o);bone.add(w);H.acc.push(w);o.traverse(m=>{if(m.isMesh)m.castShadow=true})};
 const blue=std0('#232a66',.85),gold=met('#d8a93a'),teal=std0('#1f7f86',.9),yel=std0('#e2b33c',.9);
 const hat=new T3.Group(),brim=new T3.Mesh(new T3.TorusGeometry(.15,.026,8,32),blue);brim.rotation.x=Math.PI/2;brim.scale.z=.45;hat.add(brim);
 const c1=new T3.Mesh(new T3.CylinderGeometry(.062,.14,.19,24,1,true),blue);c1.position.y=.095;hat.add(c1);const c2=new T3.Mesh(new T3.ConeGeometry(.064,.17,24),blue);c2.position.set(0,.258,-.022);c2.rotation.x=-.28;hat.add(c2);
 const band=new T3.Mesh(new T3.TorusGeometry(.132,.013,8,32),gold);band.rotation.x=Math.PI/2;band.position.y=.035;hat.add(band);
 for(let k=0;k<5;k++){const a=k*1.35-2.4,s=new T3.Mesh(new T3.OctahedronGeometry(.016),gold);const y=.08+.03*(k%3),r=.14-y*.41;s.position.set(S(a)*(r+.008),y,C(a)*(r+.008));hat.add(s)}
 const top=(i&&!sg)?.245:.250;hat.position.set(0,top,-.015);hat.rotation.x=-.16;add(b.head,hat);
 const sc_=new T3.Group();for(let k=0;k<14;k++){const a=k/14*6.283,m=new T3.Mesh(new T3.SphereGeometry(.034,8,6),k%2?teal:yel);m.position.set(S(a)*.075,0,C(a)*.066);sc_.add(m)}
 for(let k=0;k<6;k++){const m=new T3.Mesh(new T3.BoxGeometry(.06,.042,.022),k%2?teal:yel);m.position.set(.045,-.045-k*.042,.092+k*.003);sc_.add(m)}
 const bdg=new T3.Mesh(new T3.OctahedronGeometry(.028),gold);bdg.position.set(-.055,-.09,.098);bdg.scale.z=.35;sc_.add(bdg);const ch=b.chest;H.root.updateWorldMatrix(true,true);const hy=b.head.getWorldPosition(V3()),cy=ch.getWorldPosition(V3());sc_.position.y=Math.max(.05,hy.y-cy.y-.015);add(ch,sc_);
 add(b.foreR,mgWand(H.name))}}
// у каждой волшебницы своя палочка
function mgWand(nm){const K={paulina:['#5b2a63','#c98bff','gem'],arina:['#e8cfa0','#ffd54a','star'],eva:['#5a3820','#9dffc0','leaf'],adam:['#27407a','#8fd8ff','ball'],agnesha:['#1c1614','#ff8ac4','heart']}[nm]||['#5a3820','#fff6b0','ball'];
 const w=new T3.Group(),st=new T3.Mesh(new T3.CylinderGeometry(.006,.012,.25,8),std0(K[0],.55));st.position.y=-.095;w.add(st);
 for(const y of[-.01,-.05]){const r=new T3.Mesh(new T3.TorusGeometry(.012,.0035,6,14),met('#d8a93a'));r.rotation.x=Math.PI/2;r.position.y=y;w.add(r)}
 const glow=new T3.MeshBasicMaterial({color:K[1]}),t=new T3.Group();t.position.y=-.232;w.add(t);const M=(g,x=0,y=0)=>{const m=new T3.Mesh(g,glow);m.position.set(x,y,0);t.add(m);return m};
 if(K[2]==='gem')M(new T3.OctahedronGeometry(.024)).scale.y=1.6;
 else if(K[2]==='star'){const sh=new T3.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5,r=i%2?.015:.036;sh.lineTo(S(a)*r,C(a)*r)}const m=M(new T3.ExtrudeGeometry(sh,{depth:.008,bevelEnabled:false}));m.position.z=-.004}
 else if(K[2]==='heart'){for(const d of[-1,1])M(new T3.SphereGeometry(.014,10,8),d*.01,.004);M(new T3.ConeGeometry(.022,.03,12),0,-.014).rotation.x=Math.PI}
 else if(K[2]==='leaf'){M(new T3.SphereGeometry(.018,10,8)).scale.set(.7,1.7,.35)}
 else M(new T3.SphereGeometry(.018,12,10));
 w.rotation.x=-1.2;w.position.y=-.02;return w}
// Паулина и Арина с самого начала одеты чародейками
{const t0=autoTick;let seen='';autoTick=function(dt,h){t0(dt,h);if(G.st!=='play')return;const k=PAIR==='sis'&&PXS&&!AGM?'sis':'';if(k&&!G.f.wizs){const n=FITS[0].findIndex(f=>f.wiz);if(n>=0){dress(0,n);dress(1,n);G.f.wizs=1;save()}}seen=k}}


// 3. Замок чародеев: высокие башни с островерхими крышами, окна со светом, и злой колдун во дворе
const WZ={g:new T3.Group(),hp:8,out:0,cd:0,bolts:[],hello:0};
{const stone=triM({color:'#8d869c',roughness:.95},'cliff',.42,.7,.8),roof=std0('#2e3a63',.6),gold=met('#d8a93a'),lit=new T3.MeshBasicMaterial({color:'#ffd27a'});
 const M=(geo,m,x,y,z,par=WZ.g)=>{const o=new T3.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=!PHONE;par.add(o);return o};
 const tower=(x,z,r,h,y0=0)=>{const gy=y0;M(new T3.CylinderGeometry(r*.92,r,h,PHONE?10:18),stone,x,gy+h/2,z);M(new T3.CylinderGeometry(r*1.12,r*1.12,.7,PHONE?10:18),stone,x,gy+h,z);
  M(new T3.ConeGeometry(r*1.3,r*3.6,PHONE?10:18),roof,x,gy+h+.35+r*1.8,z);M(new T3.SphereGeometry(r*.16,8,6),gold,x,gy+h+.35+r*3.65,z);
  for(let k=0;k<4;k++){const a=k*Math.PI/2+.3;for(let j=0;j<Math.max(1,(h/5|0)-1);j++){const w=M(new T3.BoxGeometry(.42,1.05,.14),lit,x+S(a)*r*.97,gy+4+j*4.4,z+C(a)*r*.97);w.rotation.y=a}}};
 // большие башни за задней стеной
 for(const[x,z,r,h]of[[-15,-31,3.4,26],[-6,-34,2.6,32],[4,-32,4.2,38],[14,-30,3,24],[22,-33,2.2,19],[-23,-33,2.2,18]])tower(x,z,r,h,-1);
 // большой зал с высокими окнами
 M(new T3.BoxGeometry(34,13,6),stone,-1,5.5,-31.5);
 for(const s of[-1,1]){const p=M(new T3.BoxGeometry(34.6,.35,4.9),roof,-1,14.1,-31.5+s*1.72);p.rotation.x=s*.75}
 for(let i=0;i<9;i++){const x=-15+i*3.5;for(const z of[-28.4,-34.6]){M(new T3.BoxGeometry(1,4.4,.14),lit,x,6,z);M(new T3.CylinderGeometry(.5,.5,.14,12),lit,x,8.2,z).rotation.x=Math.PI/2}}
 // боковые башенки у стен и мостик между башнями
 for(const s of[-1,1]){tower(s*29,-8,2.1,17,-1);tower(s*29,11,1.7,14,-1)}
 const br=M(new T3.BoxGeometry(9,.7,1.6),stone,-1.5,20,-33);br.rotation.z=.12;
 WZ.g.position.set(KP.x,KP.y,KP.z);sc.add(WZ.g);
 for(const[x,z,r,h]of[[-15,-31,3.4,26],[-6,-34,2.6,32],[4,-32,4.2,38],[14,-30,3,24],[22,-33,2.2,19],[-23,-33,2.2,18]])solid({x:KP.x+x,z:KP.z+z,t:1,r,y:KP.y+h,h:h+2,wall:1});
 solid({x:KP.x-1,z:KP.z-31.5,y:KP.y+12,hx:17,hz:3,h:14,wall:1})}
// колдун: выдуманный, не страшный
{const g=WZ.m=new T3.Group(),robe=std0('#3a1f55',.85),dark=std0('#241238',.85),skin=std0('#d9b8a0',.7),beard=std0('#e8e6ee',.95),gold=met('#d8a93a');
 const M=(geo,m,x,y,z)=>{const o=new T3.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};
 M(new T3.CylinderGeometry(.26,.62,1.5,20),robe,0,.75,0);M(new T3.CylinderGeometry(.3,.3,.09,20),gold,0,1.02,0);M(new T3.SphereGeometry(.23,20,16),skin,0,1.68,0);
 for(const s of[-1,1]){M(new T3.SphereGeometry(.03,8,6),std0('#1c1420',.4),s*.075,1.73,.21);const br=M(new T3.BoxGeometry(.11,.028,.04),beard,s*.085,1.79,.21);br.rotation.z=s*.35;const a=M(new T3.CylinderGeometry(.07,.13,.7,10),robe,s*.36,1.2,.06);a.rotation.z=s*.55}
 M(new T3.SphereGeometry(.04,10,8),skin,0,1.66,.235);const bd=M(new T3.ConeGeometry(.19,.62,16),beard,0,1.31,.17);bd.rotation.x=Math.PI-.18;
 M(new T3.CylinderGeometry(.42,.42,.04,24),dark,0,1.87,0);M(new T3.ConeGeometry(.25,.74,20),dark,0,2.25,-.02).rotation.x=-.12;
 M(new T3.CylinderGeometry(.028,.028,2,8),std0('#3a2618',.7),.55,1,.14);const orb=WZ.orb=M(new T3.SphereGeometry(.12,16,12),new T3.MeshBasicMaterial({color:'#7dff9a'}),.55,2.08,.14);
 g.scale.setScalar(1.15);WZ.x=KP.x;WZ.z=KP.z+10;g.position.set(WZ.x,HT(WZ.x,WZ.z),WZ.z);sc.add(g)}
function wzHit(d){if(WZ.out>0||WZ.hp<=0)return;WZ.hp-=d;SF.hit();burst(V3(WZ.x,WZ.m.position.y+1.6,WZ.z),18,['#c86bff','#fff','#7dff9a'],4,3,.18);if(WZ.hp<=0){WZ.out=90;WZ.m.visible=false;SF.win();burst(V3(WZ.x,WZ.m.position.y+1.2,WZ.z),70,['#c86bff','#fff','#ffd257','#8fd0ff'],7,4,.3);G.gold+=20;hud();save();say('',5,'q','Колдун растаял в дыму и убежал! Замок свободен. +20 монет')}}
BLF.push((p,r)=>{if(WZ.m.visible&&Math.hypot(p.x-WZ.x,p.z-WZ.z)<r+1&&Math.abs(p.y-WZ.m.position.y-1)<r+2)wzHit(3)});
{const s0=strike;strike=function(h){s0(h);if(!WZ.m.visible||Math.abs(h.p.y-WZ.m.position.y)>5)return;const dx=WZ.x-h.p.x,dz=WZ.z-h.p.z,d=Math.hypot(dx,dz),far=melee(h)?3:16;if(d<far&&Math.abs(wr(Math.atan2(dx,dz)-h.yaw))<(melee(h)?1.3:.35))wzHit(1)}}
function wzTick(dt){const h=hero[G.act],d=Math.hypot(h.p.x-WZ.x,h.p.z-WZ.z);WZ.g.visible=Math.hypot(h.p.x-KP.x,h.p.z-KP.z)<560&&!G.room&&!G.uw;
 if(WZ.out>0){WZ.out-=dt;if(WZ.out<=0){WZ.hp=8;WZ.m.visible=true;WZ.hello=0}}
 for(let i=WZ.bolts.length;i--;){const b=WZ.bolts[i];b.t-=dt;b.position.addScaledVector(b.v,dt);const hit=Math.hypot(b.position.x-h.p.x,b.position.z-h.p.z)<.6&&Math.abs(b.position.y-h.p.y-.7)<.9;if(hit){h.v.x+=b.v.x*1.2;h.v.z+=b.v.z*1.2;burst(b.position.clone(),20,['#7dff9a','#fff'],3,2,.14);SF.sq()}if(hit||b.t<0){sc.remove(b);WZ.bolts.splice(i,1)}}
 if(!WZ.m.visible||G.st!=='play'||d>60)return;const m=WZ.m;m.rotation.y=Math.atan2(h.p.x-WZ.x,h.p.z-WZ.z);m.position.y=HT(WZ.x,WZ.z)+.12+S(G.t*1.6)*.1;WZ.orb.scale.setScalar(1+S(G.t*6)*.15);
 if(d<18&&!WZ.hello){WZ.hello=1;say('',5,'q','Колдун: «Это мой замок!» Попадите в него несколько раз, и он убежит')}
 if(d<16&&d>2&&!G.fly&&(WZ.cd-=dt)<0){WZ.cd=3.2;const b=new T3.Mesh(new T3.SphereGeometry(.2,12,10),new T3.MeshBasicMaterial({color:'#7dff9a'}));b.position.set(WZ.x,m.position.y+1.5,WZ.z);b.v=V3(h.p.x,h.p.y+.7,h.p.z).sub(b.position).normalize().multiplyScalar(6.5);b.t=3;sc.add(b);WZ.bolts.push(b);tone(500,.3,.06,'sine',1200)}}
{const t0=autoTick;autoTick=function(dt,h){t0(dt,h);wzTick(dt)}}
