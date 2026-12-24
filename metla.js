// ---------- Метла: ровный полёт и живая посадка наездника (пригнулся, обе руки на древке) ----------
const MT9={er:0,q:new T3.Quaternion(),e:new T3.Euler(0,0,0,'YXZ')};
// полёт: куда смотрит метла, туда и летит, без сноса боком; мелкое дрожание джойстика не сбивает курс
{const m0=moveHero;moveHero=function(h,dt,mx,mz,sp,jump){if(!G.brm||h!==BRM9.lead)return m0(h,dt,mx,mz,sp,jump);
 const l=Math.hypot(mx,mz);if(l>.12){let d=wr(Math.atan2(mx,mz)-h.yaw);if(Math.abs(d)<.2)d=0;const a=h.yaw+d;mx=S(a)*l;mz=C(a)*l}
 m0(h,dt,mx,mz,sp,jump);if(!G.brm)return;const v=Math.hypot(h.v.x,h.v.z),fw=h.v.x*S(h.yaw)+h.v.z*C(h.yaw),k=1-Math.exp(-dt*7),V=fw<0?v*.4:v;h.v.x+=(S(h.yaw)*V-h.v.x)*k;h.v.z+=(C(h.yaw)*V-h.v.z)*k;if(l<=.12)h.bank*=Math.exp(-dt*6)}}
const _m={a:V3(),b:V3(),c:V3(),t:V3(),d:V3(),p:V3(),n:V3(),e:V3(),q:new T3.Quaternion(),w:new T3.Quaternion(),pw:new T3.Quaternion()};
function mtAim(bone,child,to){bone.updateWorldMatrix(true,true);bone.getWorldPosition(_m.a);child.getWorldPosition(_m.b);const u=_m.b.sub(_m.a).normalize(),v=_m.d.copy(to).sub(_m.a).normalize();_m.q.setFromUnitVectors(u,v);bone.getWorldQuaternion(_m.w);bone.parent.getWorldQuaternion(_m.pw);bone.quaternion.copy(_m.pw.invert().multiply(_m.q.multiply(_m.w)));bone.updateWorldMatrix(false,true)}
// рука из двух звеньев: локоть вниз и в сторону, ладонь на древке
function mtArm(up,fo,ha,T,side,quat){up.updateWorldMatrix(true,true);const A=up.getWorldPosition(V3()),E=fo.getWorldPosition(V3()),H=ha.getWorldPosition(V3()),l1=A.distanceTo(E),l2=E.distanceTo(H),D=V3().subVectors(T,A),d=clamp(D.length(),Math.abs(l1-l2)+.001,(l1+l2)*.999);D.normalize();
 const pole=V3(side*.8,-1,-.1).applyQuaternion(quat);pole.addScaledVector(D,-pole.dot(D)).normalize();const c=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),el=A.clone().addScaledVector(D,c*l1).addScaledVector(pole,Math.sqrt(1-c*c)*l1);
 mtAim(up,fo,el);mtAim(fo,ha,T)}
function mtRide(m,p,yaw,pt,bank,br){const R=m.root,B=m.bones,s=R.scale.x,q=MT9.q.setFromEuler(MT9.e.set(pt||0,yaw,bank||0)),bob=S(G.t*2.6+yaw)*.015;
 const seat=V3(p.x,p.y+m.P.hips[1]*s-.02+bob,p.z),at=(x,y,z)=>V3(x,y,z).applyQuaternion(q).add(seat),fast=G.tb>0?.12:0;
 for(const n of RH9.names)if(B[n])B[n].rotation.set(0,0,0);
 B.hips.rotation.x=.52+fast;B.chest.rotation.x=.62+fast;B.head.rotation.x=-.85-fast*1.6;
 for(const[n,x,z]of[['legR',-1.55,-.3],['legL',-1.55,.3],['shinR',1.75,.08],['shinL',1.75,-.08],['footR',.35,0],['footL',.35,0]])if(B[n])B[n].rotation.set(x,0,z);
 R.quaternion.copy(q);R.position.set(0,0,0);R.updateWorldMatrix(true,true);const h=B.hips.getWorldPosition(V3());R.position.copy(seat).sub(h);R.updateWorldMatrix(true,true);
 if(br){br.quaternion.copy(q);br.position.copy(at(0,-.1,.04));br.visible=true}
 for(const[sd,k,z]of[['R',-1,.34],['L',1,.27]])mtArm(B['arm'+sd],B['fore'+sd],B['hand'+sd],at(k*.028,-.055,z*s/.95),k,q)}
{const f0=rhFrame;rhFrame=function(){const hid=f0();if(G.brm&&!MT9.er){try{const{h,H}=rhSlot(0),m=H&&rhOn()&&rhGet(H.name);if(m&&m.root.visible)mtRide(m,h.p,h.yaw,h.pt,h.bank,BRM9.m[0])}catch(e){MT9.er=String(e.stack||e);console.warn('метла',e)}}return hid}}
