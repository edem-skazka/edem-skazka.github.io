/* EDEM Eva: additive locomotion polish. Original controls, timing, hitboxes and authored poses remain intact. */
const EDEM_EVA_MOTION=(()=>{
 const enabled=new URLSearchParams(location.search).get('art')!=='0',states=new WeakMap();
 const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),sm=x=>{x=cl(x,0,1);return x*x*(3-2*x)};
 const finite=(x,d=0)=>Number.isFinite(x)?x:d;
 function state(m){let a=states.get(m);if(!a){a={t:null,clock:0,speed:0,yaw:null,turn:0,acc:0,idle:0,phase:0,active:0};states.set(m,a)}return a}
 function sample(a,h,t,allowed){const dt=a.t===null?0:cl(t-a.t,0,.05);a.t=t;if(!dt)return a;
  const v=Math.hypot(finite(h.v?.x),finite(h.v?.z)),yaw=finite(h.yaw),dy=a.yaw===null?0:Math.atan2(Math.sin(yaw-a.yaw),Math.cos(yaw-a.yaw));a.yaw=yaw;
  const k=1-Math.exp(-dt*8),last=a.speed;a.speed+=(v-a.speed)*k;a.turn+=(cl(dy/dt,-5,5)-a.turn)*k;a.acc+=(cl((a.speed-last)/dt,-12,12)-a.acc)*k;
  a.active+=(Number(allowed)-a.active)*(1-Math.exp(-dt*14));
  a.idle+=(Number(v<.22&&allowed)-a.idle)*(1-Math.exp(-dt*3.4));a.clock+=dt;a.phase=(a.phase+dt*(1.65+sm(a.speed/5)*1.1))%(Math.PI*2);
  return a;
 }
 const e=new T3.Euler(),q=new T3.Quaternion();
 function add(B,n,x,y,z){if(!B[n])return;e.set(x,y,z);q.setFromEuler(e);B[n].quaternion.multiply(q).normalize()}
 function apply(m,h,i,res,base,t){if(!enabled||m.nm!=='eva'||!res)return;
  const allowed=G.st==='play'&&!anSpecial(h,i)&&!h.air&&!h.fp&&!h.roll&&!h.atk&&!h.bw&&!h.shb&&!h.vol&&!h.shoot&&res.hop;
  const a=sample(state(m),h,t,allowed);
  // A hard gate protects special poses, even during transitions.
  if(!allowed||!a.active||!base||base.blend<.98)return;
  const B=m.bones,w=a.active,move=sm(a.speed/1.5),idle=a.idle*(1-move),run=sm((a.speed-2)/3.8);
  const step=finite(base.ph)*Math.PI*2,breath=Math.sin(a.phase),weight=Math.sin(a.clock*.48+.6),turn=cl(a.turn/5,-1,1)*move,brake=cl(-a.acc/12,0,1),go=cl(a.acc/12,0,1);
  // A small asymmetric weight shift plus soft chest motion.
  add(B,'hips',w*(.012*breath*idle-.016*brake),w*.017*weight*idle,w*(.030*weight*idle-.034*turn));
  add(B,'chest',w*(.018*breath*idle+.030*go-.016*brake),w*(-.022*weight*idle+.032*turn),w*(-.026*weight*idle+.019*turn));
  add(B,'head',w*(-.011*breath*idle-.014*go),w*(-.020*turn),w*(.017*weight*idle+.012*turn));
  // Counter-rotate the ribcage against the pelvis and keep the gaze steadier.
  const stride=w*move*(.019+.023*run);
  add(B,'hips',0,stride*Math.sin(step),0);
  add(B,'chest',0,-1.55*stride*Math.sin(step-.22),0);
  add(B,'head',0,.55*stride*Math.sin(step-.44),0);
  // Shoulders and wrists retain the source gait, with restrained secondary offsets.
  const pend=Math.sin(step-.4)*move*(1+.42*run);
  add(B,'armR',w*.030*pend,0,w*(-.018*idle-.020*turn));
  add(B,'armL',-w*.030*pend,0,w*(.018*idle-.020*turn));
  add(B,'foreR',w*.015*Math.cos(step-.6)*move,0,0);add(B,'foreL',-w*.015*Math.cos(step-.6)*move,0,0);
  add(B,'handR',w*.035*pend,w*.018*turn,w*.010*idle);add(B,'handL',-w*.035*pend,w*.018*turn,-w*.010*idle);
  // Reduce excessive ankle pitch during the stance portion of the original cycle.
  for(const [n,ph] of [['footR',step],['footL',step+Math.PI]]){
   const stance=sm((Math.cos(ph)+.15)/.9)*move;
   if(B[n]){e.setFromQuaternion(B[n].quaternion,'XYZ');const x=e.x;add(B,n,-cl(x,-.35,.35)*stance*w*.16,0,0)}
  }
  // Only the rendered root bob changes, never h.p or the collision system.
  res.bob=finite(res.bob)+w*(.0025*breath*idle-.006*brake+.004*Math.sin(step*2-.3)*run);
  res.roll=finite(res.roll)+w*(-.016*turn+.008*weight*idle);
 }
 return {enabled,apply,sample,state};
})();
