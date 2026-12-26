/* EDEM: Eva-specific rig-preserving stylized sculpt. All coordinates are rest-space. */
const EDEM_EVA=(()=>{
 const enabled=new URLSearchParams(location.search).get('art')!=='0';
 const clamp=x=>Math.max(0,Math.min(1,x));
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 const keys=new Set(['skin','eyeL','eyeR','lash','brow','hair']);
 function referenceFace(x,y,z,ey,ez,sep){
 const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
 const bell=(v,c,r)=>Math.exp(-(((v-c)/r)**2));
 const X=x/sep,Y=(y-ey)/sep,Z=(z-ez)/sep,A=Math.abs(X);
 const front=smooth((Z+.62)/.52)*(1-smooth((Z-1.05)/.5));
 const cheek=bell(A,.71,.28)*bell(Y,-.53,.40)*front;
 const jaw=bell(Y,-1.22,.47)*smooth((Z+1.15)/.7);
 const nose=bell(X,0,.22)*bell(Y,-.43,.27)*front;
 const bridge=bell(X,0,.16)*bell(Y,-.13,.36)*front;
 const mouth=bell(A,.32,.16)*bell(Y,-.99,.20)*front;
 const chin=bell(X,0,.40)*bell(Y,-1.37,.30)*front;
 return [x+sep*(Math.sign(x)*(.032*cheek)-X*.027*jaw),y+sep*(.022*cheek+.027*mouth+.018*chin),z+sep*(.055*cheek-.022*nose-.015*bridge+.016*chin)];
}
 function sculpt(meta,age,key){
  const eyes=meta.eyes,H=meta.joints.head,ey=(eyes[0][1]+eyes[1][1])/2,ez=(eyes[0][2]+eyes[1][2])/2,sep=Math.abs(eyes[0][0]-eyes[1][0]),a=age===1?1:age===2?.75:.45;
  const r=sep*.49,scale=(age===1?.19:.24)*a;
  return (x,y,z)=>{
   let X=x,Y=y,Z=z;
   for(const c of eyes){const dx=x-c[0],dy=y-c[1],dz=z-c[2],d=Math.hypot(dx,dy,dz*.62),w=1-smooth((d-r*.60)/(r*.40));X+=dx*scale*w;Y+=dy*scale*w;Z+=dz*scale*.40*w;}
   const neck=smooth((y-(H[1]-sep*1.7))/(sep*1.25)),upper=smooth((y-ey)/(sep*1.4)),cheek=Math.exp(-(((y-ey+sep*.50)/(sep*.55))**2)),chin=Math.exp(-(((y-ey+sep*1.16)/(sep*.45))**2));
   const width=1+a*neck*(.05+.06*upper+.035*cheek-.055*chin);
   X*=width;Y=H[1]+(Y-H[1])*(1+.055*a*neck);Z=H[2]+(Z-H[2])*(1+.025*a*neck);
   if(key==='hair'){const crown=smooth((y-ey)/(sep*1.15));X*=1+.065*a*crown;Y+=sep*.085*a*crown;Z=H[2]+(Z-H[2])*(1+.055*a*crown);}
   return age===1&&key!=='hair'?referenceFace(X,Y,Z,ey,ez,sep):[X,Y,Z];
  };
 }
 const surfaceDone=new WeakSet();
 function evaSurfacePatch(source,key,center,sep,age){
 if(key==='skin'){
  if(!source.includes('float skn('))return source;
  const y=center[1].toFixed(6),z=center[2].toFixed(6),s=sep.toFixed(6),strength=age===1?'.19':age===2?'.15':'.12';
  if(age===1)source=source.replace('*.00016+','*.000045+').replace('*.000065+','*.000020+').replace('*.00024;','*.000070;').replace('mix(.42,1.,smoothstep(.18,.62,vA))','mix(.68,1.,smoothstep(.18,.62,vA))').replace('vec3(.20,.10,.10),vec3(1.)','vec3(.52,.40,.36),vec3(1.)').replace('(skn(vO*700.)-.5)*.16','(skn(vO*700.)-.5)*.045');
  const anchor='smoothstep(.12,.62,vA));';
  const marker=source.includes(anchor)?anchor:'#include <color_fragment>';
  if(!source.includes(marker))return source;
  return source.replace(marker,marker+`\n{vec3 evF=(vO-vec3(0.,${y},${z}))/${s};float evFront=smoothstep(-.38,.12,evF.z);vec2 evC=vec2((abs(evF.x)-.68)/.32,(evF.y+.48)/.27);vec2 evN=vec2(evF.x/.20,(evF.y+.38)/.25);float evCheek=exp(-dot(evC,evC))*evFront;float evNose=exp(-dot(evN,evN))*evFront;float evWarm=clamp(evCheek*${strength}+evNose*.075,0.,.23);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.10,.79,.76),evWarm);}`);
 }
 if(key==='eyeL'||key==='eyeR'){
  const old='float pu=smoothstep(.40+fw,.40-fw-.02,q);';
  const old2='vec2 g=d.xy-vec2(-.17,.19);float hl=smoothstep(.105,.070,length(g*vec2(1.,.9)));g=d.xy-vec2(.16,-.20);hl+=.30*smoothstep(.075,.03,length(g));';
  if(!source.includes(old)||!source.includes(old2))return source;
  if(age===1)source=source.replace('R=.60,q=a/R','R=.66,q=a/R');
  return source.replace(old,'float evFiberAA=1.-smoothstep(.012,.065,fwidth(th));float evFiber=.5+.5*sin(th*43.+q*12.+2.*nse(th*11.));ir*=mix(1.,.88+.24*evFiber,evFiberAA*(1.-smoothstep(.78,.96,q))*.48);float evRing=smoothstep(.48,.60,q)*(1.-smoothstep(.69,.83,q));ir=mix(ir,ir*vec3(1.14,1.08,.82),evRing*.30);float pu=1.-smoothstep(.38-fw,.40+fw,q);').replace(old2,'vec2 g=d.xy-vec2(-.17,.19);float hl=1.-smoothstep(.063,.106,length(g*vec2(1.,.86)));g=d.xy-vec2(.16,-.20);hl+=.22*(1.-smoothstep(.025,.063,length(g)));');
 }
 return source;
}
 function finishSurface(mesh,key,meta,age){
  if(!['skin','eyeL','eyeR'].includes(key)||surfaceDone.has(mesh.material))return;
  const mat=mesh.material,sep=Math.abs(meta.eyes[0][0]-meta.eyes[1][0]);if(!Number.isFinite(sep)||sep<.01)return;
  const center=sculpt(meta,age,'skin')(0,(meta.eyes[0][1]+meta.eyes[1][1])/2,(meta.eyes[0][2]+meta.eyes[1][2])/2);
  const prev=mat.onBeforeCompile,cache=mat.customProgramCacheKey.bind(mat);
  mat.onBeforeCompile=function(s,r){prev.call(this,s,r);s.fragmentShader=evaSurfacePatch(s.fragmentShader,key,center,sep,age)};
  mat.customProgramCacheKey=()=>cache()+'-eva-surface-'+(key==='skin'?age:'eye');surfaceDone.add(mat);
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
  g.setAttribute('position',new T3.BufferAttribute(out,3));g.setAttribute('normal',new T3.BufferAttribute(norm,3));g.computeBoundingBox();g.computeBoundingSphere();finishSurface(mesh,key,meta,age);return true;
 }
 return {enabled,refine,sculpt};
})();