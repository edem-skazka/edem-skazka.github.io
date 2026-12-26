/* Eva hair: preserve braid core; deterministic strand-level LOD and elastic secondary motion. */
const EDEM_EVA_HAIR=(()=>{
 const enabled=new URLSearchParams(location.search).get('art')!=='0',states=new WeakMap();
 const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)};
 function profile(age,H,neck,lo){return (x,y,z)=>{const t=cl((y-lo)/Math.max(.08,neck-lo)),w=1-sm((t-.60)/.40);if(age<3){const cx=H*(-.045-.023*t),cz=H*(.106-.018*t),k=1+.23*w;return [cx+(x-cx)*k+H*.004*w*Math.sin(t*5),y,cz+(z-cz)*k]}const k=1+.07*w;return [x*k,y,z-.008*H*w]}}
 function levels(g,neck){const cd=g.attributes.cd,p=g.attributes.position,ix=g.index;if(!cd||!ix)return null;const src=ix.array,bins=[[],[],[]],keep=new Set();for(let i=0;i<p.count;i++)if(cd.getW(i)>1||p.getY(i)<neck)keep.add(cd.getZ(i));for(let i=0;i<src.length;i+=3){const a=src[i],b=src[i+1],c=src[i+2],seed=cd.getZ(a),core=keep.has(seed);const h=Math.imul((seed*16777216)|0,0x45d9f3b)>>>0,r=h/4294967296;const k=core||r<.48?0:r<.74?1:2;bins[k].push(a,b,c)}const out=new src.constructor(src.length);let n=0;const counts=[];for(const bin of bins){out.set(bin,n);n+=bin.length;counts.push(n)}g.setIndex(new T3.BufferAttribute(out,1));return counts}

 function curlPath(sp,t,H,neck,headY){
  // Swept roots converge into the side part, then open into alternating S waves.
  const p=sp.a,side=Math.sin(p)<0?-1:1,front=Math.max(0,Math.cos(p)),back=Math.max(0,-Math.cos(p));
  const k=sm(t/.31),fall=sm((t-.19)/.38),wave=sm((t-.23)/.22);
  const y=headY+H*(.102-.014*front)-(headY+H*(.102-.014*front)-(neck-H*sp.length))*t;
  const phase=sp.phase+t*(6.7+sp.freq)*Math.PI;
  const angle=p+side*.16*(1-k)+.10*Math.sin(phase)*wave;
  const rx=H*(.041+.045*k+.012*fall+sp.layer*.007*k);
  const rz=H*(.031+.044*k+.009*fall+sp.layer*.007*k);
  const x=Math.sin(angle)*rx+side*H*.008*fall+Math.sin(phase)*H*(.012+.004*front)*wave;
  const z=H*.022+Math.cos(angle)*rz+H*(.028*front-.020*back)*fall+Math.cos(phase)*H*.009*wave;
  const root=.12+.88*sm(t/.16),tip=.055+.945*sm((1-t)/.17);
  const radius=H*(sp.accent?.0025:.0065+sp.thick*.0032)*root*tip*(.93+.07*Math.cos(phase));
  return [x,y,z,radius];
 }
 function curlSpecs(){
  const out=[];for(let i=0;i<32;i++){
   const a=.70+(Math.PI*2-1.40)*i/31,front=Math.max(0,Math.cos(a)),back=Math.max(0,-Math.cos(a));
   const phase=i*2.399963,len=.225+.065*back+.032*front+.030*Math.sin(i*1.81);
   out.push({a,phase,length:len,thick:.5+.5*Math.cos(i*2.7),layer:i%2,freq:.45*Math.sin(i),accent:false});
   if(i%2===0)out.push({a:a+.035,phase:phase+.20,length:len-.012,thick:.25,layer:1.6,freq:.45*Math.sin(i),accent:true});
  }return out;
 }
 function replaceLengths(m,meta){
  const g=m.geometry,p=g.attributes.position,neck=meta.joints.neck[1],H=meta.h,head=meta.joints.head;
  const keys=['position','normal','ao','cd','tg','skinIndex','skinWeight'],sizes=[3,3,1,4,3,4,4],A=keys.map(k=>g.attributes[k]);if(!g.index||A.some((a,i)=>!a||a.itemSize!==sizes[i]))return false;
  const data=keys.map(()=>[]),index=[],remap=new Map(),read=(a,i,j)=>j===0?a.getX(i):j===1?a.getY(i):j===2?a.getZ(i):a.getW(i);
  function vertex(i){if(remap.has(i))return remap.get(i);const k=data[0].length/3;remap.set(i,k);for(let j=0;j<A.length;j++)for(let c=0;c<sizes[j];c++)data[j].push(read(A[j],i,c));return k}
  const src=g.index.array,cut=neck+H*.010;
  for(let i=0;i<src.length;i+=3){const a=src[i],b=src[i+1],c=src[i+2];if(Math.min(p.getY(a),p.getY(b),p.getY(c))>=cut)index.push(vertex(a),vertex(b),vertex(c))}
  if(index.length<300)return false;
  for(const sp of curlSpecs()){
   const segments=sp.accent?36:56,sides=sp.accent?5:8;
   const start=data[0].length/3;
   for(let j=0;j<=segments;j++){
    const t=j/segments,q=curlPath(sp,t,H,neck,head[1]),a=curlPath(sp,Math.max(0,t-.001),H,neck,head[1]),b=curlPath(sp,Math.min(1,t+.001),H,neck,head[1]);
    const tangent=new T3.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),u=new T3.Vector3(0,0,1).cross(tangent).normalize(),v=new T3.Vector3().crossVectors(tangent,u).normalize();
    const w=1-sm((neck+H*.025-q[1])/(H*.18));
    for(let k=0;k<=sides;k++){const phi=k/sides*Math.PI*2,n=new T3.Vector3().addScaledVector(u,Math.cos(phi)).addScaledVector(v,Math.sin(phi));
     data[0].push(q[0]+n.x*q[3]*(1+.14*Math.cos(phi*3)),q[1]+n.y*q[3]*(1+.14*Math.cos(phi*3)),q[2]+n.z*q[3]*(1+.14*Math.cos(phi*3)));data[1].push(n.x,n.y,n.z);data[2].push(.70+.25*Math.sin(phi*.5));data[3].push(k/sides,t,(sp.phase%6.283)/6.283,sp.accent?96:100);data[4].push(tangent.x,tangent.y,tangent.z);data[5].push(2,1,0,0);data[6].push(w,1-w,0,0);
     if(j<segments&&k<sides){const i=start+j*(sides+1)+k;index.push(i,i+1,i+sides+1,i+1,i+sides+2,i+sides+1)}
    }
   }
  }
  const next=new T3.BufferGeometry();for(let i=0;i<keys.length;i++)next.setAttribute(keys[i],new T3.BufferAttribute(i===5?new Uint16Array(data[i]):new Float32Array(data[i]),sizes[i]));next.setIndex(new T3.BufferAttribute(new Uint32Array(index),1));next.computeBoundingBox();next.computeBoundingSphere();m.geometry=next;g.dispose();return true;
 }
 function headband(m,meta){
  const bone=m.skeleton.bones[2],H=meta.h,head=meta.joints.head,ey=meta.ey||meta.eyes[0][1];if(!bone)return;
  const pts=[];for(let i=0;i<=32;i++){const a=-1.43+2.86*i/32;pts.push(new T3.Vector3(H*.088*Math.sin(a)-head[0],ey+H*(.020+.075*Math.cos(a))-head[1],H*(.046+.019*Math.cos(a))-head[2]))}
  const curve=new T3.CatmullRomCurve3(pts),mat=new T3.MeshStandardMaterial({color:0xd4a64e,metalness:.72,roughness:.32}),band=new T3.Mesh(new T3.TubeGeometry(curve,32,H*.0029,8,false),mat);band.name='Eva golden headband';bone.add(band);
  const studs=new T3.InstancedMesh(new T3.SphereGeometry(H*.0034,8,6),mat,9),dummy=new T3.Object3D();for(let i=0;i<9;i++){dummy.position.copy(curve.getPoint((i+1)/10));dummy.position.z+=H*.0018;dummy.scale.set(1,1,.65);dummy.updateMatrix();studs.setMatrixAt(i,dummy.matrix)}studs.name='Eva headband studs';bone.add(studs);
 }
 function prepare(m,meta,age){if(!enabled||!m.isSkinnedMesh||states.has(m))return null;const redesigned=age===1&&replaceLengths(m,meta);if(redesigned)headband(m,meta);const g=m.geometry,p=g.attributes.position,n=g.attributes.normal,H=meta.h,neck=meta.joints.neck[1];g.computeBoundingBox();const lo=g.boundingBox.min.y;if(!p||!n||!Number.isFinite(H)||!Number.isFinite(neck))return null;
  const F=redesigned?((x,y,z)=>[x,y,z]):profile(age,H,neck,lo),pos=new Float32Array(p.count*3),nor=new Float32Array(p.count*3),M=new T3.Matrix3(),N=new T3.Matrix3(),v=new T3.Vector3(),eps=.0001;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(redesigned||y>=neck){pos.set([x,y,z],i*3);nor.set([n.getX(i),n.getY(i),n.getZ(i)],i*3);continue}const a=F(x,y,z),b=F(x+eps,y,z),c=F(x,y+eps,z),d=F(x,y,z+eps);pos.set(a,i*3);M.set((b[0]-a[0])/eps,(c[0]-a[0])/eps,(d[0]-a[0])/eps,(b[1]-a[1])/eps,(c[1]-a[1])/eps,(d[1]-a[1])/eps,(b[2]-a[2])/eps,(c[2]-a[2])/eps,(d[2]-a[2])/eps);N.copy(M).invert().transpose();v.set(n.getX(i),n.getY(i),n.getZ(i)).applyMatrix3(N).normalize();nor.set([v.x,v.y,v.z],i*3)}
  g.setAttribute('position',new T3.BufferAttribute(pos,3));g.setAttribute('normal',new T3.BufferAttribute(nor,3));g.computeBoundingBox();g.computeBoundingSphere();const counts=levels(g,neck-.025*H),u={value:new T3.Vector3()},mat=m.material,prev=mat.onBeforeCompile,cache=mat.customProgramCacheKey.bind(mat),top=neck.toFixed(6),range=Math.max(.08,neck-lo).toFixed(6);
  mat.onBeforeCompile=function(s,r){prev.call(this,s,r);s.uniforms.evHairSpring=u;s.vertexShader='uniform vec3 evHairSpring;\n'+s.vertexShader.replace('#include <skinning_vertex>','float evHW=smoothstep(0.,1.,clamp(('+top+'-position.y)/'+range+',0.,1.));\ntransformed.x+=evHW*evHW*(evHairSpring.x+sin(evHairSpring.z+position.y*18.)*.003);\ntransformed.z+=evHW*evHW*evHairSpring.y;\n#include <skinning_vertex>')};mat.customProgramCacheKey=()=>cache()+'-eva-hair-spring-'+age+'-'+top+'-'+range;
  const st={u,counts,x:0,z:0,vx:0,vz:0,t:null,yaw:null,phase:0,level:2};states.set(m,st);
  if(counts){const prevRender=m.onBeforeRender,wp=new T3.Vector3();m.onBeforeRender=function(renderer,scene,camera,...rest){prevRender.call(this,renderer,scene,camera,...rest);if(camera!==cam)return;wp.setFromMatrixPosition(m.matrixWorld);const d=cam.position.distanceTo(wp),near=PHONE?3.8:6.5,far=PHONE?8:13,lev=d<near+(st.level===2?.4:-.4)?2:d>far+(st.level===0?-.6:.6)?0:1;if(lev!==st.level||g.drawRange.start!==0||g.drawRange.count!==counts[lev]){st.level=lev;g.setDrawRange(0,counts[lev])}}}
  return st;
 }
 function tick(model,h,t){if(!enabled||!model||!h)return;const m=model.root.children.find(o=>o.name==='hair'),s=states.get(m);if(!s)return;const dt=s.t===null?0:cl(t-s.t,0,.05);s.t=t;const yaw=Number.isFinite(h.yaw)?h.yaw:0,dy=s.yaw===null?0:Math.atan2(Math.sin(yaw-s.yaw),Math.cos(yaw-s.yaw));s.yaw=yaw;const speed=Math.hypot(h.v?.x||0,h.v?.z||0),tx=cl(-dy/Math.max(.016,dt)*.008,-.033,.033),tz=cl(-speed*.004-(h.vy||0)*.002,-.038,.025);const damp=Math.exp(-dt*12);s.vx=(s.vx+(tx-s.x)*95*dt)*damp;s.vz=(s.vz+(tz-s.z)*95*dt)*damp;s.x=cl(s.x+s.vx*dt,-.045,.045);s.z=cl(s.z+s.vz*dt,-.045,.045);s.phase=(s.phase+dt*(2.0+Math.min(speed,8)*.6))%(2*Math.PI);s.u.value.set(s.x,s.z,s.phase)}
 return {enabled,prepare,tick,profile,levels,states};
})();
