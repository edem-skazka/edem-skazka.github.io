// ---------- Волшебные мётлы: летают все герои ----------
const BRM9={m:[],b:null,lead:null};
function brmMake(){const g=new T3.Group(),bark=std0('#5a361c',.85),bark2=std0('#7a4f2a',.8),leather=std0('#3a2214',.7),band=met('#b8862e');
 let sd=11;const R_=()=>{sd=sd*48271%2147483647;return sd/2147483647};
 // рукоять из живой ветки: изгибы, кора, сучки
 const cu=new T3.CatmullRomCurve3([V3(.015,.085,.95),V3(0,.045,.84),V3(-.012,.006,.55),V3(.008,-.012,.25),V3(.002,.004,-.05),V3(-.006,0,-.3),V3(0,0,-.5)]),tg=new T3.TubeGeometry(cu,64,.027,10),p=tg.attributes.position,col=[];
 for(let i=0;i<p.count;i++){const seg=Math.floor(i/11),t=seg/64,c=cu.getPointAt(Math.min(1,t)),k=1+.16*S(seg*1.7)*S(seg*.53)+(R_()-.5)*.14;p.setXYZ(i,c.x+(p.getX(i)-c.x)*k,c.y+(p.getY(i)-c.y)*k,c.z+(p.getZ(i)-c.z)*k);const v=.75+R_()*.45+(i%11<2?.2:0);col.push(v,v,v)}
 tg.setAttribute('color',new T3.Float32BufferAttribute(col,3));tg.computeVertexNormals();const wm=bark.clone();wm.vertexColors=true;g.add(new T3.Mesh(tg,wm));
 for(const[t,a]of[[.22,.6],[.47,2.4],[.68,4.1]]){const c=cu.getPointAt(t),k=new T3.Mesh(new T3.ConeGeometry(.016,.045,7),bark2);k.position.set(c.x+C(a)*.03,c.y+S(a)*.03,c.z);k.rotation.z=a-Math.PI/2;g.add(k)}
 const tip=new T3.Mesh(new T3.SphereGeometry(.031,12,9),bark2);tip.position.copy(cu.getPointAt(0));tip.scale.set(1,.9,1.3);g.add(tip);
 // прутья: тонкие, гнутые, разной длины и цвета
 const twig=new T3.CylinderGeometry(.0016,.0062,1,4,5);twig.translate(0,.5,0);{const q=twig.attributes.position;for(let i=0;i<q.count;i++){const y=q.getY(i);q.setX(i,q.getX(i)+S(y*3.1)*.045*y);q.setZ(i,q.getZ(i)+S(y*7)*.014)}twig.computeVertexNormals()}
 const n=PHONE?230:380,I=new T3.InstancedMesh(twig,std0('#ffffff',.9),n),o=new T3.Object3D(),up=V3(0,1,0),C_=new T3.Color();
 for(let i=0;i<n;i++){const a=i*2.39996,r=Math.sqrt((i+.5)/n),d=V3(C(a)*r*.27+(R_()-.5)*.06,S(a)*r*.27+(R_()-.5)*.06-.02,-1).normalize();o.position.set(C(a)*r*.04,S(a)*r*.04,-.42-R_()*.06);o.quaternion.setFromUnitVectors(up,d);o.rotateY(R_()*6.283);o.scale.set(1,.32+R_()*.3+(r<.5?.08:0),1);o.updateMatrix();I.setMatrixAt(i,o.matrix);I.setColorAt(i,C_.set(['#c99a45','#a97a34','#8a5c28','#d8b05c','#6e4a22'][R_()*5|0]))}g.add(I);
 // оплётка из кожи и бронзовые кольца
 for(let i=0;i<9;i++){const t=new T3.Mesh(new T3.TorusGeometry(.043+i*.0022,.0075,7,26),leather);t.position.z=-.405-i*.014;t.rotation.set((R_()-.5)*.18,(R_()-.5)*.18,0);g.add(t)}
 for(const[z,r]of[[-.392,.046],[-.54,.066]]){const t=new T3.Mesh(new T3.TorusGeometry(r,.009,8,28),band);t.position.z=z;g.add(t)}
 for(let i=0;i<6;i++){const t=new T3.Mesh(new T3.TorusGeometry(.031,.0055,6,20),leather);const c=cu.getPointAt(.36+i*.012);t.position.copy(c);g.add(t)}
 g.traverse(m=>{if(m.isMesh){m.castShadow=!PHONE;m.frustumCulled=false}});g.scale.setScalar(1.1);return g}
const brmCan=()=>G.st==='play'&&!G.car&&!G.train&&!G.uw&&!G.room&&!HOME.in&&!G.cat&&(!G.fly||G.brm)&&!hero[G.act].path&&!hero[G.act].mt&&!(RD9&&RD9.on);
function broomOn(){if(!brmCan()||G.brm)return;if(boss){const q=boss.p,h=hero[G.act].p;if(!q||Math.hypot(q.x-h.x,q.z-h.z)<40){say('nofly',0,'cut');return}}BRM9.t0=G.t;if(EV.wr)wolfOff();setRide(0,1);WF.g.visible=false;G.crawl=0;G.brm=1;G.fly=1;G.land=0;K.d=0;BRM9.lead=hero[G.act];const f=hero[G.act^1],h=BRM9.lead;
 for(const k of hero){k.v.set(0,0,0);k.roll=k.atk=0;k.mt=k.path=null;k.on=null;k.swm=0}h.vy=5;h.p.y+=.3;f.p.set(h.p.x-C(h.yaw)*1.5,h.p.y,h.p.z+S(h.yaw)*1.5);f.yaw=h.yaw;
 hero.forEach((k,i)=>{if(!BRM9.m[i]){BRM9.m[i]=brmMake();sc.add(BRM9.m[i])}BRM9.m[i].visible=true});SF.win();burst(h.p.clone().add(V3(0,.8,0)),40,['#ffe58a','#fff','#8fd0ff','#b8a0ff'],5,3,.18);say('',3.5,'q','Полетели на мётлах! Синяя кнопка: вверх, зелёная: вниз');if(!G.f.brm){G.f.brm=1;G.gold+=10;hud()}btns();ui()}
function broomOff(){if(!G.brm)return;G.brm=0;G.fly=0;G.land=0;for(const m of BRM9.m)m.visible=false;const h=BRM9.lead,f=hero[0]===h?hero[1]:hero[0];
 for(const k of hero){k.g.rotation.set(0,k.yaw,0);k.air=0;k.vy=0;k.pt=k.bank=0}h.vy=1;h.air=1;f.p.set(h.p.x-C(h.yaw)*1.3,h.p.y+.3,h.p.z+S(h.yaw)*1.3);f.v.set(0,0,0);f.air=1;EV.E.root.position.set(0,0,0);
 if(!PAIR)setRide(1,1);fxRing(h.p,1.8,'#ffe58a');btns();ui()}
{const d0=dismount;dismount=function(){if(G.brm)return broomOff();return d0()}}
{const r0=ride;ride=function(){if(G.brm){G.land=1;say('land');return}return r0()}}
{const m0=moveHero;moveHero=function(h,dt,mx,mz,sp,jump){if(!G.brm)return m0(h,dt,mx,mz,sp,jump);const L=BRM9.lead;if(h!==L)return;
 const l=Math.min(1,Math.hypot(mx,mz)),sf=G.land?.35:1,V=(G.tb>0?34:21)*sf;h.v.x+=(mx*V-h.v.x)*Math.min(1,dt*2.1);h.v.z+=(mz*V-h.v.z)*Math.min(1,dt*2.1);
 const oy=h.yaw;if(l>.12)h.yaw=turn(h.yaw,Math.atan2(mx,mz),dt*5);const y=wr(h.yaw-oy)/Math.max(dt,.001),up=K.u?11:K.d?-12:G.land?-9:G.t-BRM9.t0<1.6?9:0;h.vy=(h.vy||0)+(up-(h.vy||0))*Math.min(1,dt*3.8);h.p.x+=h.v.x*dt;h.p.z+=h.v.z*dt;h.p.y+=h.vy*dt;
 if(h.p.x<8000){const R_=WOUT-12,d=Math.hypot(h.p.x,h.p.z);if(d>R_){h.p.x*=R_/d;h.p.z*=R_/d;if(G.t>(BRM9.eg||0)){BRM9.eg=G.t+6;say('',3,'q','Это край света. Поверните назад')}}}const g=Math.max(WL,GH(h.p.x,h.p.z,h.p.y+.6)),wa=g<=WL+.02;
 if(h.p.y<g+.25){h.p.y=g+.25;h.vy=Math.max(0,h.vy);if((G.land||K.d)&&!wa&&g>0){h.p.y=g;broomOff();return}if(G.land&&wa){G.land=0;say('nowater');h.vy=3}}
 h.p.y=Math.min(h.p.y,220);h.bank=(h.bank||0)+(clamp(y*-.2,-.6,.6)-(h.bank||0))*Math.min(1,dt*4.5);h.pt=(h.pt||0)+(clamp(-h.vy*.032+l*.12,-.4,.4)-(h.pt||0))*Math.min(1,dt*4);
 // второй летит рядом
 const f=hero[0]===h?hero[1]:hero[0],tx=h.p.x-C(h.yaw)*1.7-S(h.yaw)*1.1,tz=h.p.z+S(h.yaw)*1.7-C(h.yaw)*1.1,k=Math.min(1,dt*5);f.p.x+=(tx-f.p.x)*k;f.p.z+=(tz-f.p.z)*k;f.p.y+=(h.p.y+S(G.t*2.3)*.18-f.p.y)*k;f.yaw=turn(f.yaw,h.yaw,dt*5);f.bank=h.bank;f.pt=h.pt;
 for(const a of[h,f]){a.air=1;a.run=0;a.inv-=dt;a.cd-=dt;a.xcd=Math.max(0,a.xcd-dt);a.joy-=dt}
 if((h.wt=(h.wt||0)-dt)<0){h.wt=.6;SF.wing()}if(Math.random()<(G.tb>0?.9:.3))burst(h.p.clone().add(V3(-S(h.yaw)*1.1,.5,-C(h.yaw)*1.1)),1,['#ffe58a','#fff','#8fd0ff','#b8a0ff'],.6,.3,.14)}}
// посадка на метлу: вызывается перед отрисовкой кадра
const _bv=V3();{const p0=posePeg;posePeg=function(t,fl,sp){if(!G.brm)return p0(t,fl,sp);hero.forEach((h,i)=>{const H=i?(PAIR&&PXS?PXS.E:AD.A):EV.E,b=H.B,m=BRM9.m[i];h.g.visible=true;h.g.rotation.order='YXZ';h.g.rotation.set(h.pt||0,h.yaw,h.bank||0);H.root.position.set(0,0,0);H.root.rotation.set(0,0,0);
 rot(b.legR,-1.15,0,-.22);rot(b.legL,-1.15,0,.22);rot(b.shinR,1.5,0,0);rot(b.shinL,1.5,0,0);rot(b.armR,-.85,0,.2);rot(b.armL,-.85,0,-.2);rot(b.foreR,-.55,0,.25);rot(b.foreL,-.55,0,-.25);
 h.g.updateWorldMatrix(true,true);if(b.hips){b.hips.getWorldPosition(_bv);h.g.worldToLocal(_bv)}else _bv.set(0,.55,0);m.position.copy(h.g.position);m.quaternion.copy(h.g.quaternion);m.translateY(_bv.y-.085);m.translateZ(.06)})}}
// кнопка
{const b=document.createElement('button');b.id='brmB';b.textContent='🧹';b.setAttribute('aria-label','Метла');b.style.cssText='position:fixed;left:calc(12px + env(safe-area-inset-left));top:calc(286px + env(safe-area-inset-top));width:54px;height:54px;border-radius:50%;border:2px solid #fff8;background:#4a2f7acc;font-size:28px;z-index:6;padding:0;touch-action:none';b.hidden=true;document.body.appendChild(b);
 b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();snd();G.brm?brmLand():broomOn()};setInterval(()=>{b.hidden=!brmCan();b.textContent=G.brm?'⬇':'🧹'},300);
 addEventListener('keydown',e=>{if(e.code==='KeyV'&&!e.repeat&&G.st==='play')G.brm?brmLand():broomOn()})}
// повторный тычок сразу после взлёта не сажает: дети часто жмут дважды
function brmLand(){if(G.t-BRM9.t0<2.2)return;G.land=G.land?0:1;if(G.land)say('land')}

// на узком экране карта меньше, чтобы не налезать на кнопки под ней
{const c=document.createElement('style');c.textContent='@media(orientation:portrait) and (max-width:520px){#mm{width:92px!important;height:92px!important}}';document.head.append(c)}
