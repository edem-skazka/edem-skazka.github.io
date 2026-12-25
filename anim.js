// ---------- плавная анимация новых героев: шаг, бег, прыжок, сальто, приземление ----------
const AN9=new WeakMap(),anE=new T3.Euler(),anQ=new T3.Quaternion(),anX=new T3.Quaternion(),anOX=V3(1,0,0),anOZ=V3(0,0,1),anP=V3();
function anState(m){let a=AN9.get(m);if(!a){a={t:G.t,v:0,ph:0,tr:0,yaw:0,air:0,vy:0,land:9,lk:0,mode:'',blend:1,from:RH9.names.map(()=>new T3.Quaternion()),id:Math.random()*7};AN9.set(m,a)}return a}
function anSpecial(h,i){return G.st==='title'||(i&&G.ride)||h.mt||h.path||h.swm||G.car||G.train||G.uw||h.sl>0||h.gl||h.joy>0||(G.fly&&!i)||(G.crawl&&i===G.act)||(typeof SIT!=='undefined'&&SIT)||(typeof RD9!=='undefined'&&RD9.on&&i===G.act)}
function anFrame(m,H,h,i){
 const a=anState(m),B=m.bones,dt=clamp(G.t-a.t,0,.05);a.t=G.t;
 const sp=Math.hypot(h.v.x,h.v.z);a.v+=(sp-a.v)*(1-Math.exp(-dt*10));
 let dy=h.yaw-a.yaw;dy=Math.atan2(S(dy),C(dy));a.yaw=h.yaw;a.tr+=(clamp(dy/Math.max(dt,.004),-8,8)-a.tr)*(1-Math.exp(-dt*7));
 if(a.air&&!h.air){a.land=0;a.lk=clamp(-a.vy/11,.25,1)}a.air=h.air;a.vy=h.vy||0;a.land+=dt;
 const acc=(sp-(a.sp0??sp))/Math.max(dt,.008);if(dt>0){a.sp0=sp;a.br=(a.br||0)+(clamp(-acc/22,0,1)-(a.br||0))*(1-Math.exp(-dt*9));a.go=(a.go||0)+(clamp(acc/26,0,1)-(a.go||0))*(1-Math.exp(-dt*9))}
 a.at=h.air?(a.at||0)+dt:0;const inAir=h.air&&(a.at>.09||Math.abs(h.vy||0)>3.2);
 const special=anSpecial(h,i),flip=!special&&h.fp>0,tum=!special&&h.roll>0,mode=special?'s':flip?'f':tum?'t':inAir?'a':'g';
 if(mode!==a.mode){a.mode=mode;a.blend=0;RH9.names.forEach((n,k)=>a.from[k].copy(B[n].quaternion))}
 a.blend=Math.min(1,a.blend+dt/(mode==='f'||mode==='t'?.09:.2));
 let res=null;
 if(special){const seated=rhPose(m,H,h,i);res={seated}}
 else{
  const P={};for(const n of RH9.names)P[n]=[0,0,0];const set=(n,x,y=0,z=0)=>{P[n][0]=x;P[n][1]=y;P[n][2]=z};
  const V=a.v,move=sst(.15,1.3,V),r=sst(2,4.6,V),fast=clamp((V-6)/5,0,1);
  const f=V<2.4?V/1.25:lerp(1.92,2.8,clamp((V-2.4)/5,0,1));a.ph=(a.ph+dt*f*Math.max(move,.001))%1;
  const p=a.ph,w=p*6.2832,L=(c,q)=>lerp(gtS(GT_W,p+q,c),gtS(GT_R,p+q,c),r),br=S(G.t*1.8+a.id),sway=S(G.t*.6+a.id);
  let bob=0,lift=0,pitch=0,roll=0;
  if(mode==='g'){
   const id=1-move;
   set('legR',-L(0,0)*move,0,.02-sway*.03*id);set('legL',-L(0,.5)*move,0,-.02-sway*.03*id);
   set('shinR',Math.max(.04,L(1,0))*move+Math.max(0,sway)*.09*id);set('shinL',Math.max(.04,L(1,.5))*move+Math.max(0,-sway)*.09*id);
   set('footR',L(2,0)*move);set('footL',L(2,.5)*move);
   const c1=C(w),lean=(lerp(.06,.30,r)+fast*.14)*move;
   set('hips',lean*.5,-c1*lerp(.09,.15,r)*move,S(w)*.035*move+sway*.03*id);
   set('chest',lean*.5+br*.022*id,c1*lerp(.14,.27,r)*move+S(G.t*.37+a.id)*.08*id,-S(w)*.03*move-sway*.028*id);
   set('head',-lean*.75+S(G.t*.8+a.id)*.045*id,-c1*lerp(.04,.09,r)*move+S(G.t*.43+a.id*2)*.28*id,sway*.04*id);
   const A=lerp(.36,.85,r),e=lerp(.3,1.35,r);
   set('armR',(c1*A+.08*r)*move+br*.02*id,0,-lerp(.07,.17,r*move)-br*.018*id);set('armL',(-c1*A+.08*r)*move+br*.02*id,0,lerp(.07,.17,r*move)+br*.018*id);
   set('foreR',-(e+Math.max(0,-c1)*.45*r)*move-.16*id,0,.15*r*move);set('foreL',-(e+Math.max(0,c1)*.45*r)*move-.16*id,0,-.15*r*move);
   set('handR',-.1-S(w)*.15*move,0,0);set('handL',-.1+S(w)*.15*move,0,0);
   bob=-C(w*2-lerp(.9,1.9,r))*lerp(.014,.045,r)*move-lerp(.004,.025,r)*move+br*.003*id;
   roll=clamp(-a.tr*.06*r,-.3,.3);
   {const rn=r*move,sq=a.br*(1-r*.3),g=a.go*move;bob-=rn*.035;P.shinR[0]+=rn*.12;P.shinL[0]+=rn*.12;
    // торможение: приседает и откидывается, разгон: ныряет вперёд
    P.legR[0]-=sq*.75;P.legL[0]-=sq*.35;P.shinR[0]+=sq*1.05;P.shinL[0]+=sq*.8;P.chest[0]+=g*.22-sq*.12;P.hips[0]+=g*.1;P.head[0]-=g*.15;P.armR[2]-=sq*.55;P.armL[2]+=sq*.55;bob-=sq*.11}
   // мягкое приземление: колени сгибаются и пружинят
   if(a.land<.34){const u=a.land/.34,z=S(Math.PI*Math.pow(u,.65))*a.lk*(1-move*.6);
    P.legR[0]-=z*.85;P.legL[0]-=z*.85;P.shinR[0]+=z*1.55;P.shinL[0]+=z*1.55;P.footR[0]-=z*.6;P.footL[0]-=z*.6;P.chest[0]+=z*.38;P.head[0]-=z*.2;P.armR[2]-=z*.45;P.armL[2]+=z*.45;bob-=z*.13}
  }else if(mode==='a'){
   const d=sst(3.5,-6.5,h.vy||0),top=1-clamp(Math.abs(h.vy||0)/6,0,1),kick=S(G.t*5+a.id)*.05;
   set('legR',lerp(-1.05,-.3,d)-top*.2);set('shinR',lerp(1.45,.45,d)+top*.25);set('legL',lerp(.3,-.05,d)-top*.45+kick);set('shinL',lerp(.55,.3,d)+top*.6);
   set('footR',lerp(.35,-.12,d));set('footL',lerp(.55,-.1,d));
   set('armR',lerp(.45,-.55,d)-top*.3,0,lerp(-.3,-1.05,d));set('armL',lerp(-1.6,-.55,d),0,lerp(.3,1.05,d));
   set('foreR',-lerp(.9,.45,d));set('foreL',-lerp(.55,.45,d));set('handL',-.15);set('handR',-.15);
   set('hips',lerp(.1,-.02,d));set('chest',lerp(.02,.1,d));set('head',lerp(-.16,.12,d));
   roll=clamp(-a.tr*.03,-.15,.15);
  }else{
   // сальто и кувырки: группируется, делает оборот вокруг середины тела и раскрывается
   const u=clamp(flip?1-h.fp/h.fm:1-h.roll/h.rm,0,1),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,k=lerp(u,e,.6),tk=Math.pow(S(Math.PI*clamp(u*1.04,0,1)),.55);
   if(tum&&h.rk==='a'){set('chest',.35*tk);set('head',-.3*tk);set('armR',.7*tk,0,-.5*tk);set('armL',.7*tk,0,.5*tk);set('legR',.35*tk);set('legL',.7*tk);set('shinR',.5*tk);set('shinL',.9*tk);pitch=.75*tk}
   else if(tum&&h.rk==='c'){set('armR',0,0,-2.6*tk);set('armL',0,0,2.6*tk);set('legR',0,0,-.6*tk);set('legL',0,0,.6*tk);roll=-(h.rs||1)*k*6.2832}
   else if(tum&&h.rk==='r'){
    // кувырок по земле: нырок с руками вперёд, плотная группировка, подъём из приседа
    const d=sst(0,.16,u)*(1-sst(.16,.34,u)),q=sst(.12,.32,u)*(1-sst(.68,.88,u)),up=sst(.68,.86,u)*(1-sst(.86,1,u)),low=sst(0,.24,u)*(1-sst(.7,1,u));
    set('legR',-1.0*d-2.1*q-1.3*up);set('legL',-.5*d-1.9*q-.5*up);set('shinR',1.2*d+2.35*q+1.9*up);set('shinL',.9*d+2.2*q+1.3*up);set('footR',-.4*(d+up));set('footL',-.3*(d+up));
    set('hips',.35*d+.2*q+.2*up);set('chest',.75*d+.7*q+.35*up);set('head',-.2*d+.55*q-.25*up);set('armR',-1.9*d-1.0*q+.3*up,0,-.25);set('armL',-1.9*d-1.0*q+.3*up,0,.25);set('foreR',-.3*d-1.3*q-.5*up);set('foreL',-.3*d-1.3*q-.5*up);
    pitch=sst(.08,.82,u)*6.2832;lift=-m.P.hips[1]*.56*low}
   else{set('legR',-2.0*tk);set('legL',-1.85*tk);set('shinR',2.25*tk);set('shinL',2.15*tk);set('footR',.4*tk);set('footL',.4*tk);
    set('hips',.15*tk);set('chest',.55*tk);set('head',.42*tk);set('armR',lerp(-2.4,-.95,tk),0,-.2);set('armL',lerp(-2.4,-.95,tk),0,.2);set('foreR',-1.15*tk);set('foreL',-1.15*tk);
    pitch=(tum&&h.rk==='b'?-1:1)*k*6.2832;lift=S(Math.PI*u)*.12}
  }
  /* у фигур локти от природы согнуты вперёд: выпрямляем, иначе руки прижаты к груди */for(const n of['foreR','foreL'])if(P[n])P[n][0]+=.55;
  for(const n of RH9.names){anE.set(P[n][0],P[n][1],P[n][2]);B[n].quaternion.setFromEuler(anE)}
  // удар, выстрел, пушка и лук: руками и корпусом управляет прежнее движение
  const arms=h.atk>0||h.bw>0||h.shb>0||h.vol>0||h.shoot>0||(!i&&G.wp[0]==='cannon');
  if(arms&&mode!=='f'&&mode!=='t')for(const n of['chest','armR','armL','foreR','foreL','handR','handL'])if(H.B[n])B[n].quaternion.copy(H.B[n].quaternion);
  res={bob,lift,pitch,roll,hop:mode==='g'};
 }
 if(a.blend<1){const k=a.blend*a.blend*(3-2*a.blend);RH9.names.forEach((n,j)=>{anQ.copy(a.from[j]).slerp(B[n].quaternion,k);B[n].quaternion.copy(anQ)})}
 return res}
// куда поставить фигуру: при сальто вращаем вокруг середины тела, а не вокруг пяток
function anPlace(m,h,res,s){const R=m.root,c=m.P.hips[1]*s*1.02;h.g.getWorldPosition(anP);R.quaternion.setFromAxisAngle(V3(0,1,0),h.yaw);
 if(res.pitch)R.quaternion.multiply(anX.setFromAxisAngle(anOX,res.pitch));if(res.roll)R.quaternion.multiply(anX.setFromAxisAngle(anOZ,res.roll));
 const o=V3(0,c,0).applyQuaternion(R.quaternion);R.position.set(anP.x-o.x,h.p.y+c-o.y+(res.bob+res.lift)*s,anP.z-o.z)}
