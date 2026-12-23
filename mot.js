// ---------- Живые движения: вес тела, наклоны, приземления, взгляд, дыхание ----------
const MO9=new WeakMap(),moS9=(k,d=1)=>{const s=G.f.sc;return s&&s.mv&&s.mv[k]!==undefined?s.mv[k]:d};
function moTk9(h,E,dt,t){const B=E.B;let m=MO9.get(E);if(!m)MO9.set(E,m={vx:0,vz:0,ax:0,az:0,yw:h.yaw,tr:0,la:0,lv:0,air:0,lk:0,lt:0,sp:0,vy:0,id:0});
 const k=1-Math.exp(-dt*9),vx=h.v.x,vz=h.v.z,c=C(h.yaw),s=S(h.yaw);let ax=(vx-m.vx)/Math.max(dt,.004),az=(vz-m.vz)/Math.max(dt,.004);m.vx=vx;m.vz=vz;const f=clamp(ax*s+az*c,-26,26),sd=clamp(ax*c-az*s,-26,26);m.ax+=(f-m.ax)*k*.6;m.az+=(sd-m.az)*k*.6;let dy=h.yaw-m.yw;dy=Math.atan2(S(dy),C(dy));m.yw=h.yaw;m.tr+=(clamp(dy/Math.max(dt,.004),-7,7)-m.tr)*k*.5;
 const sp=Math.hypot(vx,vz);m.sp+=(sp-m.sp)*k;
 // пружина приземления
 if(m.air&&!h.air)m.lv-=clamp(-m.vy*.16,.6,3.2);if(!m.air&&h.air&&h.vy>5)m.lv+=1.2;m.air=h.air;m.vy=h.vy;const so=moS9('soft');m.lv+=(-m.la*(170/so)-m.lv*(15/so))*dt;m.la=clamp(m.la+m.lv*dt,-.30,.16);
 if(h.roll>0||h.atk>0||h.swm||h.path||h.mt||G.fly||G.car||G.train||G.uw||h.bw>0||h.joy>0||h.gl||!B.hips)return m.la;
 if(B.footR){B.footR.rotation.set(0,0,0);B.footL.rotation.set(0,0,0)}else if(B.hips.o)B.hips.position.y=B.hips.o.y;const run=clamp(m.sp/8,0,1.2),id=1-Math.min(1,m.sp/1.2),L=moS9('lean'),bo=moS9('bob'),ar=moS9('arm'),ph=E.g9>0?E.gp+1.571:h.ph||0,q=S(ph)*(E.g9>0?.55:1),u=C(ph),a=(b,x,y,z)=>{if(b){b.rotation.x+=x;b.rotation.y+=y;b.rotation.z+=z}};
 if(!h.air){
  // наклон при разгоне, торможении и повороте; встречное вращение таза и плеч
  a(B.hips,clamp(m.ax*.008,-.16,.20)*L,-q*.10*run*bo,clamp(-m.tr*.05*run,-.20,.20)*L-q*.055*run*bo);a(B.spine||B.chest,clamp(m.ax*.004,-.08,.12)*L,q*.09*run*bo,q*.035*run*bo);a(B.chest,.05*run,q*.10*run*bo,q*.03*run);a(B.head,-clamp(m.ax*.008,-.12,.16)*L-.04*run,clamp(m.tr*.06,-.35,.35),clamp(m.tr*.03*run,-.1,.1)*L);
  // руки свободнее, локоть догоняет плечо
  if(B.foreR&&!(E.g9>0)){a(B.foreR,-Math.max(0,q)*.28*run*ar,0,0);a(B.foreL,-Math.max(0,-q)*.28*run*ar,0,0)}if(B.handR&&!(E.g9>0)){a(B.handR,-q*.22*run*ar,0,0);a(B.handL,q*.22*run*ar,0,0)}
  // Ева держит яблоко или подушку у пояса, а не у лица
  if(E===EV.E&&!G.ride9){const w=G.wp[0];if(w!=='cannon'&&w!=='bow'){a(B.armL,.30*id,0,.06*id);a(B.foreL,.70*id,0,0)}}
  // стопы: пятка, перекат, носок
  if(B.footR&&!(E.g9>0)){a(B.footR,clamp(-q*.35-u*.18,-.5,.45)*run,0,0);a(B.footL,clamp(q*.35+u*.18,-.5,.45)*run,0,0)}
  if(B.hips.o)B.hips.position.y+=(Math.abs(u)*.018-.012)*run*(bo-1)*1.4;
  // на месте: дыхание, перенос веса, оглядывается
  if(id>.02){const br=S(t*1.7+m.id),w=S(t*.55+m.id);if((m.lt-=dt)<0){m.lt=1.4+Math.random()*3.2;m.lw=(Math.random()-.5)*1.1;m.lu=(Math.random()-.5)*.22}m.lk+=((m.lw||0)-m.lk)*Math.min(1,dt*3.2);a(B.hips,0,0,w*.035*id);a(B.chest,br*.022*id,m.lk*.18*id,-w*.028*id);a(B.head,(m.lu||0)*id,m.lk*.55*id,-w*.02*id);if(B.armR&&!(h.vol>0)){a(B.armR,0,0,-br*.014*id);a(B.armL,0,0,br*.014*id)}if(B.legR){a(B.legR,Math.max(0,w)*.05*id,0,-w*.035*id);a(B.legL,Math.max(0,-w)*.05*id,0,-w*.035*id);a(B.shinR,Math.max(0,w)*.10*id,0,0);a(B.shinL,Math.max(0,-w)*.10*id,0,0)}}
  // присесть при приземлении
  const la=Math.max(0,-m.la);if(la>.01&&B.legR){const z=la*3.1;a(B.legR,-z*.9,0,0);a(B.legL,-z*.9,0,0);a(B.shinR,z*1.7,0,0);a(B.shinL,z*1.7,0,0);if(B.footR){a(B.footR,-z*.7,0,0);a(B.footL,-z*.7,0,0)}a(B.chest,z*.45,0,0);a(B.armR,0,0,-z*.4);a(B.armL,0,0,z*.4);if(B.hips.o)B.hips.position.y-=la*.55}}
 else{const up=clamp(h.vy/9,-1,1);a(B.chest,-up*.10,0,0);a(B.head,up*.14-.05,0,0);a(B.armR,0,0,-(1-Math.max(0,up))*.30);a(B.armL,0,0,(1-Math.max(0,up))*.30)}
 return m.la}
// ---------- шаг и бег: настоящий цикл с опорой, переносом и толчком ----------
// [фаза, бедро вперёд, колено, стопа]; опора в начале цикла
const GTW=[[0,.44,.07,-.16],[.10,.36,.24,.02],[.32,.02,.10,-.06],[.52,-.34,.16,.10],[.62,-.30,.62,.55],[.76,.18,.98,.18],[.90,.48,.42,-.10]],GTR=[[0,.66,.34,-.02],[.08,.50,.66,-.10],[.18,.08,.50,-.36],[.30,-.58,.20,.42],[.42,-.62,1.10,.62],[.58,.05,1.98,.40],[.74,.80,1.62,.12],[.90,.92,.70,-.10]];
const GTB=K9=>{const N=K9.length,T=[];for(let i=0;i<96;i++){const t=i/96;let k=0;while(k<N-1&&K9[k+1][0]<=t)k++;const p0=K9[(k+N-1)%N],p1=K9[k],p2=K9[(k+1)%N],p3=K9[(k+2)%N],t1=p1[0],t2=p2[0]+(k===N-1?1:0),t0=p0[0]-(k===0?1:0),t3=p3[0]+(k>=N-2?1:0),u=(t-t1)/(t2-t1),r=[];for(let c=1;c<4;c++){const m1=(p2[c]-p0[c])/(t2-t0)*(t2-t1),m2=(p3[c]-p1[c])/(t3-t1)*(t2-t1),u2=u*u,u3=u2*u;r.push((2*u3-3*u2+1)*p1[c]+(u3-2*u2+u)*m1+(-2*u3+3*u2)*p2[c]+(u3-u2)*m2)}T.push(r)}return T};
const GT_W=GTB(GTW),GT_R=GTB(GTR),gtS=(T,p,c)=>{p=((p%1)+1)%1*96;const i=p|0,f=p-i;return T[i][c]*(1-f)+T[(i+1)%96][c]*f};
function gait9(h,E,dt){const B=E.B;if(!B.footR){E.g9=0;return}const v=Math.hypot(h.v.x,h.v.z);E.gv=(E.gv||0)+(v-(E.gv||0))*(1-Math.exp(-dt*16));const V=E.gv,on=!h.air&&!(h.roll>0)&&!(h.fp>0)&&!h.swm&&!h.mt&&!h.path&&!G.fly&&!G.car&&!G.train&&!G.uw&&!(h.sl>0);E.g9=(E.g9||0)+((on?clamp((V-.25)/.9,0,1):0)-(E.g9||0))*(1-Math.exp(-dt*(on?14:30)));const w=E.g9;if(w<.01){E.g9=0;return}
 const r=sst(2.0,4.4,V),f=V<2.4?V/1.25:lerp(1.92,2.75,clamp((V-2.4)/7,0,1));E.gp=((E.gp||0)+dt*6.2832*f)%6.2832;const p=E.gp/6.2832,L=(c,q)=>lerp(gtS(GT_W,p+q,c),gtS(GT_R,p+q,c),r),st=(b,x,y=0,z=0)=>{b.rotation.x=lerp(b.rotation.x,x,w);b.rotation.y=lerp(b.rotation.y,y,w);b.rotation.z=lerp(b.rotation.z,z,w)},fast=clamp((V-6)/5,0,1);
 const tR=L(0,0),tL=L(0,.5),am=1+fast*.10;st(B.legR,-tR*am,0,.02);st(B.legL,-tL*am,0,-.02);st(B.shinR,Math.max(.04,L(1,0)));st(B.shinL,Math.max(.04,L(1,.5)));st(B.footR,L(2,0));st(B.footL,L(2,.5));
 const c1=C(E.gp),c2=C(E.gp*2-lerp(.9,1.9,r)),bob=lerp(.012,.036,r)*moS9('bob');if(B.hips.o)B.hips.position.y=lerp(B.hips.position.y,B.hips.o.y-c2*bob-lerp(.004,.022,r),w);
 const lean=lerp(.03,.15,r)+fast*.10;st(B.hips,lean*.55,-c1*lerp(.10,.16,r),S(E.gp)*.035);st(B.chest,lean*.55,c1*lerp(.14,.26,r),-S(E.gp)*.03);st(B.head,-lean*.8,-c1*lerp(.04,.08,r),0);
 if(!(h.atk>0||h.bw>0||h.shb>0||h.vol>0||h.shoot>0||h.joy>0||G.held&&h===AD)){const A=lerp(.36,.78,r)*moS9('arm'),e=lerp(.28,1.45,r),fw=.10*r,gun=h===EV&&G.wp[0]==='cannon';if(!gun){st(B.armR,c1*A+fw,0,-lerp(.09,.16,r));st(B.foreR,-e-Math.max(0,-c1)*.35*r,0,.18*r);if(B.handR)st(B.handR,-.1,0,0)}st(B.armL,-c1*A+fw,0,lerp(.09,.16,r));st(B.foreL,-e-Math.max(0,c1)*.35*r,0,-.18*r);if(B.handL)st(B.handL,-.1,0,0)}}
{const r0=rollPose;let lt=0;rollPose=function(){r0();const dt=clamp(G.t-lt,0,.05);lt=G.t;if(dt<=0||G.st==='title'||ST.on||HOME.in&&G.st!=='play')return;try{if(EV.g.visible&&!EV.wr) gait9(EV,EV.E,dt);if(PAIR&&PXS&&!G.ride&&AD.g.visible)gait9(AD,PXS.E,dt);if(EV.g.visible&&!EV.wr&&!(typeof SIT!=='undefined'&&SIT))moTk9(EV,EV.E,dt,G.t);if(!G.ride&&!G.crawl&&AD.g.visible)moTk9(AD,PAIR&&PXS?PXS.E:AD.A,dt,G.t)}catch(e){if(!MO9.er){MO9.er=1;console.warn('движения',e)}}}}
