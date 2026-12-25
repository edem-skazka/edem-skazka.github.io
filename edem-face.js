/* EDEM V7: stylized, coordinated eye aperture refinement for existing rigged heroes.
   Rest-space skin, eyebrows, lashes and eyeballs are transformed together. */
const EDEM_FACE=(()=>{
 const enabled=new URLSearchParams(location.search).get('art')!=='0';
 const amount={eva:.115,adam:.065,arina:.085,paulina:.080,agnesha:.075,olya:.085};
 function shape(x,y,z,eyes,a){
  const sep=Math.abs(eyes[0][0]-eyes[1][0]),r=Math.max(.014,sep*.51),dx0=x-eyes[0][0],dx1=x-eyes[1][0],c=Math.abs(dx0)<Math.abs(dx1)?eyes[0]:eyes[1],dx=x-c[0],dy=y-c[1],dz=z-c[2];
  const u=Math.max(0,Math.min(1,1-Math.hypot(dx/r,dy/(r*.95),dz/(r*1.5))));
  const w=u*u*(3-2*u),k=a*w;
  return [x+dx*k,y+dy*k,z];
 }
 function refine(mesh,key,meta,nm){
  if(!enabled||!meta.eyes||meta.eyes.length!==2||!['skin','lash','brow','eyeL','eyeR'].includes(key))return false;
  const eyes=meta.eyes,a=amount[nm]||.065,g=mesh.geometry,p=g.attributes.position,n=g.attributes.normal;
  if(!p||!n)return false;
  const local=key.startsWith('eye'),c=local?eyes[key==='eyeL'?0:1]:[0,0,0],out=new Float32Array(p.count*3),norm=new Float32Array(p.count*3),M=new T3.Matrix3(),N=new T3.Matrix3(),v=new T3.Vector3(),eps=.00008;
  const f=(x,y,z)=>shape(x+c[0],y+c[1],z+c[2],eyes,a).map((q,i)=>q-c[i]);
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=f(x,y,z),b=f(x+eps,y,z),d=f(x,y+eps,z),e=f(x,y,z+eps);
   out.set(q,i*3);M.set((b[0]-q[0])/eps,(d[0]-q[0])/eps,(e[0]-q[0])/eps,(b[1]-q[1])/eps,(d[1]-q[1])/eps,(e[1]-q[1])/eps,(b[2]-q[2])/eps,(d[2]-q[2])/eps,(e[2]-q[2])/eps);
   N.copy(M).invert().transpose();v.set(n.getX(i),n.getY(i),n.getZ(i)).applyMatrix3(N).normalize();norm.set(v.toArray(),i*3);
  }
  g.setAttribute('position',new T3.BufferAttribute(out,3));g.setAttribute('normal',new T3.BufferAttribute(norm,3));g.computeBoundingBox();g.computeBoundingSphere();return true;
 }
 return {enabled,refine,shape};
})();
