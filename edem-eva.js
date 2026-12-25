/* EDEM: Eva-specific rig-preserving stylized sculpt. All coordinates are rest-space. */
const EDEM_EVA=(()=>{
 const enabled=new URLSearchParams(location.search).get('art')!=='0';
 const clamp=x=>Math.max(0,Math.min(1,x));
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 const keys=new Set(['skin','eyeL','eyeR','lash','brow','hair']);
 function sculpt(meta,age,key){
  const eyes=meta.eyes,H=meta.joints.head,ey=(eyes[0][1]+eyes[1][1])/2,ez=(eyes[0][2]+eyes[1][2])/2,sep=Math.abs(eyes[0][0]-eyes[1][0]),a=age===1?1:age===2?.75:.45;
  const r=sep*.49,scale=.24*a;
  return (x,y,z)=>{
   let X=x,Y=y,Z=z;
   for(const c of eyes){const dx=x-c[0],dy=y-c[1],dz=z-c[2],d=Math.hypot(dx,dy,dz*.62),w=1-smooth((d-r*.60)/(r*.40));X+=dx*scale*w;Y+=dy*scale*w;Z+=dz*scale*.40*w;}
   const neck=smooth((y-(H[1]-sep*1.7))/(sep*1.25)),upper=smooth((y-ey)/(sep*1.4)),cheek=Math.exp(-(((y-ey+sep*.50)/(sep*.55))**2)),chin=Math.exp(-(((y-ey+sep*1.16)/(sep*.45))**2));
   const width=1+a*neck*(.05+.06*upper+.035*cheek-.055*chin);
   X*=width;Y=H[1]+(Y-H[1])*(1+.055*a*neck);Z=H[2]+(Z-H[2])*(1+.025*a*neck);
   if(key==='hair'){const crown=smooth((y-ey)/(sep*1.15));X*=1+.065*a*crown;Y+=sep*.085*a*crown;Z=H[2]+(Z-H[2])*(1+.055*a*crown);}
   return [X,Y,Z];
  };
 }
 function refine(mesh,key,meta,age){
  if(!enabled||!keys.has(key)||!meta.eyes||!meta.joints?.head)return false;
  const g=mesh.geometry,p=g.attributes.position,n=g.attributes.normal;if(!p||!n)return false;
  const local=key==='eyeL'||key==='eyeR',c=local?meta.eyes[key==='eyeL'?0:1]:[0,0,0],F=sculpt(meta,age,key),out=new Float32Array(p.count*3),norm=new Float32Array(p.count*3),M=new T3.Matrix3(),N=new T3.Matrix3(),v=new T3.Vector3(),eps=.0001;
  const f=(x,y,z)=>F(x+c[0],y+c[1],z+c[2]).map((q,i)=>q-c[i]);
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=f(x,y,z),b=f(x+eps,y,z),d=f(x,y+eps,z),e=f(x,y,z+eps);
   out.set(q,i*3);M.set((b[0]-q[0])/eps,(d[0]-q[0])/eps,(e[0]-q[0])/eps,(b[1]-q[1])/eps,(d[1]-q[1])/eps,(e[1]-q[1])/eps,(b[2]-q[2])/eps,(d[2]-q[2])/eps,(e[2]-q[2])/eps);
   N.copy(M).invert().transpose();v.set(n.getX(i),n.getY(i),n.getZ(i)).applyMatrix3(N).normalize();norm.set([v.x,v.y,v.z],i*3);
  }
  g.setAttribute('position',new T3.BufferAttribute(out,3));g.setAttribute('normal',new T3.BufferAttribute(norm,3));g.computeBoundingBox();g.computeBoundingSphere();return true;
 }
 return {enabled,refine,sculpt};
})();