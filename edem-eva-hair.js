/* Eva hair: fitted scalp, swept crown locks, layered curls and elastic secondary motion. */
const EDEM_EVA_HAIR=(()=>{
 const enabled=new URLSearchParams(location.search).get('art')!=='0',states=new WeakMap();
 const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)};
 function profile(age,H,neck,lo){return (x,y,z)=>{const t=cl((y-lo)/Math.max(.08,neck-lo)),w=1-sm((t-.60)/.40);if(age<3){const cx=H*(-.045-.023*t),cz=H*(.106-.018*t),k=1+.23*w;return [cx+(x-cx)*k+H*.004*w*Math.sin(t*5),y,cz+(z-cz)*k]}const k=1+.07*w;return [x*k,y,z-.008*H*w]}}
 function levels(g,neck){const cd=g.attributes.cd,p=g.attributes.position,ix=g.index;if(!cd||!ix)return null;const src=ix.array,bins=[[],[],[]],keep=new Set();for(let i=0;i<p.count;i++)if(cd.getW(i)>1||p.getY(i)<neck)keep.add(cd.getZ(i));for(let i=0;i<src.length;i+=3){const a=src[i],b=src[i+1],c=src[i+2],seed=cd.getZ(a),core=keep.has(seed);const h=Math.imul((seed*16777216)|0,0x45d9f3b)>>>0,r=h/4294967296;const k=core||r<.48?0:r<.74?1:2;bins[k].push(a,b,c)}const out=new src.constructor(src.length);let n=0;const counts=[];for(const bin of bins){out.set(bin,n);n+=bin.length;counts.push(n)}g.setIndex(new T3.BufferAttribute(out,1));return counts}

 function curlPath(sp,t,H,neck,headY){
  // Swept roots converge into the side part, then open into alternating S waves.
  const p=sp.a,side=Math.sin(p)<0?-1:1,front=Math.max(0,Math.cos(p)),back=Math.max(0,-Math.cos(p));
  // A shared bend per pair of locks, with a finer twist around each axis.
  // Tangential displacement keeps the wave readable from behind as well.
  const k=sm(t/.225),fall=sm((t-.17)/.37),wave=sm((t-.15)/.27);
  const y=headY+H*.099-(headY+H*.099-(neck-H*sp.length))*t;
  const phase=sp.phase+Math.PI*((5.7+sp.freq)*t+1.1*t*t);
  const angle=p+side*.14*(1-k)+.055*Math.sin(phase*.54)*wave;
  const rx=H*(.033+.043*k+.005*fall+sp.layer*.006*k);
  const rz=H*(.032+.042*k+.007*fall+sp.layer*.007*k);
  const bend=H*wave*(sp.inner?.48:1)*(.014*Math.sin(phase)+.002*Math.sin(phase*2.1));
  const twist=H*wave*.009*Math.cos(phase);
  const x=Math.sin(angle)*(rx+twist)+Math.cos(angle)*bend+side*H*.006*fall;
  const z=H*.022+Math.cos(angle)*(rz+twist)-Math.sin(angle)*bend+H*(.032*front-.021*back)*fall;
  const tip=.035+.965*sm((1-t)/.22);
  const radius=H*(sp.inner?.013:sp.accent?.0021:.0078+sp.thick*.003)*(.04+.96*sm(t/.13))*tip*(.95+.05*Math.cos(phase));
  return [x,y,z,radius];
 }
 function curlSpecs(){
  const out=[];
  for(let i=0;i<32;i++){
   const a=.68+(Math.PI*2-1.36)*i/31,back=Math.max(0,-Math.cos(a));
   const group=Math.floor(i/2),phase=group*2.4+.48*(i%2);
   const length=.206+.108*back+.023*Math.sin(group*1.81)+.012*(i%2);
   const lock={a,phase,length,thick:.5+.5*Math.cos(i*2.7),layer:i%2,freq:.58*Math.sin(group)};
   out.push(lock);
   // Reuse the fine strand budget under the back waves to close gaps.
   if(i%2===0&&back>.25)out.push({...lock,a:a+.084,phase:phase+1.4,length:length-.026,layer:-.9,inner:true,accent:true});
   else if(i%2===0)out.push({...lock,a:a+.046,phase:phase+.32,length:length-.018,layer:1.65,accent:true});
  }
  return out;
 }
 // Scalp shell follows the actual head surface instead of retaining the old braid crown.
 function crownSampler(m,meta){
  const skin=m.parent?.children.find(o=>o.name==='skin'),g=skin?.geometry,p=g?.attributes.position,ix=g?.index;
  if(!p||!ix)return null;
  const H=meta.h,eye=meta.eyes[0][1],head=meta.joints.head,origin=new T3.Vector3(0,eye+H*.012,head[2]+H*.006);
  const triangles=[],A=new T3.Vector3(),B=new T3.Vector3(),C=new T3.Vector3();
  for(let i=0;i<ix.count;i+=3){
   const a=ix.getX(i),b=ix.getX(i+1),c=ix.getX(i+2);
   if(Math.max(p.getY(a),p.getY(b),p.getY(c))<eye-H*.072)continue;
   triangles.push([new T3.Vector3(p.getX(a),p.getY(a),p.getZ(a)),new T3.Vector3(p.getX(b),p.getY(b),p.getZ(b)),new T3.Vector3(p.getX(c),p.getY(c),p.getZ(c))]);
  }
  if(!triangles.length)return null;
  const ray=new T3.Ray(origin.clone(),new T3.Vector3()),hit=new T3.Vector3(),dir=new T3.Vector3();
  const N=48,R=18,grid=[];
  function hairline(a){const front=Math.max(0,Math.cos(a)),back=Math.max(0,-Math.cos(a));return 1.96-.90*Math.pow(front,2)+.37*back+.035*Math.sin(a*2+.55);}
  for(let j=0;j<=R;j++)for(let i=0;i<N;i++){
   const a=i/N*2*Math.PI,theta=.025+(hairline(a)-.025)*j/R;
   dir.set(Math.sin(a)*Math.sin(theta),Math.cos(theta),Math.cos(a)*Math.sin(theta));ray.direction.copy(dir);
   let r=0;for(const tri of triangles){if(ray.intersectTriangle(tri[0],tri[1],tri[2],false,hit)){const d=hit.distanceTo(origin);if(d<H*.16)r=Math.max(r,d)}}
   if(r===0)r=H/Math.sqrt((dir.x/.069)**2+(dir.y/.087)**2+(dir.z/.070)**2);
   const part=Math.exp(-Math.pow(Math.sin((a-.23)*.5)/.09,2))*Math.sin(theta);
   r+=H*(.006+.005*Math.sin(theta)-.0025*part);
   grid.push(origin.clone().addScaledVector(dir,r));
  }
  function at(a,v){
   const u=((a/(Math.PI*2)%1)+1)%1*N,k=Math.floor(u),l=(k+1)%N,t=u-k,w=cl(v)*R,j=Math.min(R-1,Math.floor(w)),f=w-j;
   return grid[j*N+k].clone().lerp(grid[j*N+l],t).lerp(grid[(j+1)*N+k].clone().lerp(grid[(j+1)*N+l],t),f);
  }
  return {at,origin,N,R};
 }
 function addCrown(m,meta,data,index){
  const c=crownSampler(m,meta);if(!c)return false;
  const H=meta.h,TAU=Math.PI*2;
  function push(p,n,t,u,v,seed,mode,ao=.92){
   const id=data[0].length/3;data[0].push(p.x,p.y,p.z);data[1].push(n.x,n.y,n.z);data[2].push(ao);data[3].push(u,v,seed,mode);data[4].push(t.x,t.y,t.z);data[5].push(2,0,0,0);data[6].push(1,0,0,0);return id;
  }
  const {N,R}=c,start=data[0].length/3;
  for(let j=0;j<=R;j++)for(let i=0;i<=N;i++){
   const a=i/N*TAU,v=j/R,p=c.at(a,v),n=p.clone().sub(c.origin).normalize(),t=c.at(a,Math.min(1,v+.01)).sub(c.at(a,Math.max(0,v-.01))).normalize();
   if(t.lengthSq()<.1)t.set(0,-1,0);
   push(p,n,t,i/N,v,.019,120);
   if(j<R&&i<N){const k=start+j*(N+1)+i;index.push(k,k+N+1,k+1,k+1,k+N+1,k+N+2)}
  }
  // Flattened swept locks follow the scalp from the part to the hairline.
  for(let k=0;k<42;k++){
   const target=.02+TAU*k/42,side=Math.sin(target-.23)<0?-1:1,seed=(k+.5)/43;
   const rings=22,sides=6,first=data[0].length/3;
   function path(t){
    const v=.075+.91*t,a=target-side*(.39*(1-t)+.075*Math.sin(t*Math.PI));
    const p=c.at(a,v),n=p.clone().sub(c.origin).normalize();
    return p.addScaledVector(n,H*(.003+.004*Math.sin(Math.PI*t)));
   }
   for(let j=0;j<=rings;j++){
    const t=j/rings,p=path(t),normal=p.clone().sub(c.origin).normalize(),tangent=path(Math.min(1,t+.002)).sub(path(Math.max(0,t-.002))).normalize(),sideVec=new T3.Vector3().crossVectors(tangent,normal).normalize();
    const width=H*(.0038+.005*Math.sin(Math.PI*t))*(.40+.60*sm(t/.2))*(.45+.55*sm((1-t)/.13)),depth=H*.0022*Math.max(.16,Math.sin(Math.PI*t));
    for(let s=0;s<=sides;s++){const a=s/sides*TAU,nn=normal.clone().multiplyScalar(Math.cos(a)).addScaledVector(sideVec,Math.sin(a)).normalize(),q=p.clone().addScaledVector(normal,Math.cos(a)*depth).addScaledVector(sideVec,Math.sin(a)*width);
     push(q,nn,tangent,s/sides,t,seed,100,.85+.12*Math.cos(a));
     if(j<rings&&s<sides){const i=first+j*(sides+1)+s;index.push(i,i+1,i+sides+1,i+1,i+sides+2,i+sides+1)}
    }
   }
  }
  // Sample the same scalp as the locks so the circlet hugs both temples.
  const arc=[];
  for(let i=-16;i<=16;i++){
   const a=i/16*1.37,v=.46+.49*Math.pow(i/16,2);
   const q=c.at(a,v),normal=q.clone().sub(c.origin).normalize();
   arc.push(q.addScaledVector(normal,H*(.010-.005*Math.pow(i/16,4))).sub(new T3.Vector3(...meta.joints.head)));
  }
  headband(m,meta,arc);
  return true;
 }
 function replaceLengths(m,meta){
  const g=m.geometry,p=g.attributes.position,neck=meta.joints.neck[1],H=meta.h,head=meta.joints.head;
  const keys=['position','normal','ao','cd','tg','skinIndex','skinWeight'],sizes=[3,3,1,4,3,4,4],A=keys.map(k=>g.attributes[k]);if(!g.index||A.some((a,i)=>!a||a.itemSize!==sizes[i]))return false;
  const data=keys.map(()=>[]),index=[],remap=new Map(),read=(a,i,j)=>j===0?a.getX(i):j===1?a.getY(i):j===2?a.getZ(i):a.getW(i);
  function vertex(i){if(remap.has(i))return remap.get(i);const k=data[0].length/3;remap.set(i,k);for(let j=0;j<A.length;j++)for(let c=0;c<sizes[j];c++)data[j].push(read(A[j],i,c));return k}
  if(!addCrown(m,meta,data,index)){
   const src=g.index.array,cut=neck+H*.010;
   for(let i=0;i<src.length;i+=3){const a=src[i],b=src[i+1],c=src[i+2];if(Math.min(p.getY(a),p.getY(b),p.getY(c))>=cut)index.push(vertex(a),vertex(b),vertex(c))}
   if(index.length<300)return false;
  }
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
 function headband(m,meta,pts){
  const bone=m.skeleton.bones[2],H=meta.h;if(!bone)return;
  const curve=new T3.CatmullRomCurve3(pts),mat=new T3.MeshStandardMaterial({color:0xffc563,metalness:.48,roughness:.32}),band=new T3.Mesh(new T3.TubeGeometry(curve,32,H*.0024,8,false),mat);band.name='Eva golden headband';bone.add(band);
  const studs=new T3.InstancedMesh(new T3.SphereGeometry(H*.0034,8,6),mat,9),dummy=new T3.Object3D();for(let i=0;i<9;i++){dummy.position.copy(curve.getPointAt((i+1)/10));dummy.position.z+=H*.0018;dummy.scale.set(1,1,.65);dummy.updateMatrix();studs.setMatrixAt(i,dummy.matrix)}studs.name='Eva headband studs';bone.add(studs);
 }
 function prepare(m,meta,age){if(!enabled||!m.isSkinnedMesh||states.has(m))return null;const redesigned=age===1&&replaceLengths(m,meta);const g=m.geometry,p=g.attributes.position,n=g.attributes.normal,H=meta.h,neck=meta.joints.neck[1];g.computeBoundingBox();const lo=g.boundingBox.min.y;if(!p||!n||!Number.isFinite(H)||!Number.isFinite(neck))return null;
  const F=redesigned?((x,y,z)=>[x,y,z]):profile(age,H,neck,lo),pos=new Float32Array(p.count*3),nor=new Float32Array(p.count*3),M=new T3.Matrix3(),N=new T3.Matrix3(),v=new T3.Vector3(),eps=.0001;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(redesigned||y>=neck){pos.set([x,y,z],i*3);nor.set([n.getX(i),n.getY(i),n.getZ(i)],i*3);continue}const a=F(x,y,z),b=F(x+eps,y,z),c=F(x,y+eps,z),d=F(x,y,z+eps);pos.set(a,i*3);M.set((b[0]-a[0])/eps,(c[0]-a[0])/eps,(d[0]-a[0])/eps,(b[1]-a[1])/eps,(c[1]-a[1])/eps,(d[1]-a[1])/eps,(b[2]-a[2])/eps,(c[2]-a[2])/eps,(d[2]-a[2])/eps);N.copy(M).invert().transpose();v.set(n.getX(i),n.getY(i),n.getZ(i)).applyMatrix3(N).normalize();nor.set([v.x,v.y,v.z],i*3)}
  g.setAttribute('position',new T3.BufferAttribute(pos,3));g.setAttribute('normal',new T3.BufferAttribute(nor,3));g.computeBoundingBox();g.computeBoundingSphere();const counts=levels(g,neck-.025*H),u={value:new T3.Vector3()},mat=m.material,prev=mat.onBeforeCompile,cache=mat.customProgramCacheKey.bind(mat),top=neck.toFixed(6),range=Math.max(.08,neck-lo).toFixed(6);
  mat.onBeforeCompile=function(s,r){prev.call(this,s,r);s.uniforms.evHairSpring=u;s.vertexShader='uniform vec3 evHairSpring;\n'+s.vertexShader.replace('#include <skinning_vertex>','float evHW=smoothstep(0.,1.,clamp(('+top+'-position.y)/'+range+',0.,1.));\ntransformed.x+=evHW*evHW*(evHairSpring.x+sin(evHairSpring.z+position.y*22.+position.x*17.)*.0035);\ntransformed.z+=evHW*evHW*(evHairSpring.y-evHairSpring.x*position.x*3.);\n#include <skinning_vertex>')};mat.customProgramCacheKey=()=>cache()+'-eva-hair-spring-'+age+'-'+top+'-'+range;
  const st={u,counts,x:0,z:0,vx:0,vz:0,t:null,yaw:null,phase:0,level:2};states.set(m,st);
  if(counts){const prevRender=m.onBeforeRender,wp=new T3.Vector3();m.onBeforeRender=function(renderer,scene,camera,...rest){prevRender.call(this,renderer,scene,camera,...rest);if(camera!==cam)return;wp.setFromMatrixPosition(m.matrixWorld);const d=cam.position.distanceTo(wp),near=PHONE?3.8:6.5,far=PHONE?8:13,lev=d<near+(st.level===2?.4:-.4)?2:d>far+(st.level===0?-.6:.6)?0:1;if(lev!==st.level||g.drawRange.start!==0||g.drawRange.count!==counts[lev]){st.level=lev;g.setDrawRange(0,counts[lev])}}}
  return st;
 }
 function tick(model,h,t){if(!enabled||!model||!h)return;const m=model.root.children.find(o=>o.name==='hair'),s=states.get(m);if(!s)return;const dt=s.t===null?0:cl(t-s.t,0,.05);s.t=t;const yaw=Number.isFinite(h.yaw)?h.yaw:0,dy=s.yaw===null?0:Math.atan2(Math.sin(yaw-s.yaw),Math.cos(yaw-s.yaw));s.yaw=yaw;const speed=Math.hypot(h.v?.x||0,h.v?.z||0),tx=cl(-dy/Math.max(.016,dt)*.008,-.033,.033),tz=cl(-speed*.004-(h.vy||0)*.002,-.038,.025);const damp=Math.exp(-dt*12);s.vx=(s.vx+(tx-s.x)*95*dt)*damp;s.vz=(s.vz+(tz-s.z)*95*dt)*damp;s.x=cl(s.x+s.vx*dt,-.045,.045);s.z=cl(s.z+s.vz*dt,-.045,.045);s.phase=(s.phase+dt*(2.0+Math.min(speed,8)*.6))%(2*Math.PI);s.u.value.set(s.x,s.z,s.phase)}
 return {enabled,prepare,tick,profile,levels,states};
})();
