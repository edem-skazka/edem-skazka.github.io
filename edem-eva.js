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
 const cheek=bell(A,.69,.36)*bell(Y,-.47,.43)*front;
 const jaw=bell(Y,-1.22,.47)*smooth((Z+1.15)/.7);
 const nose=bell(X,0,.22)*bell(Y,-.43,.27)*front;
 const bridge=bell(X,0,.16)*bell(Y,-.13,.36)*front;
 const mouth=bell(A,.34,.19)*bell(Y,-.94,.24)*front;
 const lowerLip=bell(X,0,.23)*bell(Y,-1.05,.16)*front;
 const chin=bell(X,0,.40)*bell(Y,-1.37,.30)*front;
 return [x+sep*(Math.sign(x)*(.082*cheek)-X*.016*jaw),y+sep*(.036*cheek+.027*mouth+.059*lowerLip+.063*chin),z+sep*(.091*cheek-.073*nose-.037*bridge+.043*chin)];
}
 function sculpt(meta,age,key){
  const eyes=meta.eyes,H=meta.joints.head,ey=(eyes[0][1]+eyes[1][1])/2,ez=(eyes[0][2]+eyes[1][2])/2,sep=Math.abs(eyes[0][0]-eyes[1][0]),a=age===1?1:age===2?.75:.45;
  const r=sep*.49,scale=(age===1?.15:.24)*a;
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
  const y=center[1].toFixed(6),z=center[2].toFixed(6),s=sep.toFixed(6),strength=age===1?'.32':age===2?'.15':'.12';
  if(age===1)source=source.replace('*.00016+','*.000045+').replace('*.000065+','*.000020+').replace('*.00024;','*.000070;').replace('mix(.42,1.,smoothstep(.18,.62,vA))','mix(.68,1.,smoothstep(.18,.62,vA))').replace('vec3(.20,.10,.10),vec3(1.)','vec3(.52,.40,.36),vec3(1.)').replace('(skn(vO*700.)-.5)*.16','(skn(vO*700.)-.5)*.045');
  // The original skin atlas contains painted lighting. Reduce it only on exposed facial skin.
  if(age===1&&source.includes('#include <map_fragment>'))source=source.replace('#include <map_fragment>',`#include <map_fragment>
  {vec3 evS=(vO-vec3(0.,${y},${z}))/${s};float evFace=smoothstep(-.62,-.12,evS.z)*(1.-smoothstep(1.03,1.55,abs(evS.x)))*smoothstep(-1.75,-1.38,evS.y)*(1.-smoothstep(1.10,1.80,evS.y));
   vec2 evLipQ=vec2(evS.x/.55,(evS.y+.99)/.24);float evLip=1.-smoothstep(.35,1.25,dot(evLipQ,evLipQ));
   vec2 evEyeQ=vec2((abs(evS.x)-.52)/.48,evS.y/.33);float evEye=1.-smoothstep(.35,1.20,dot(evEyeQ,evEyeQ));
   vec2 evNoseQ=vec2(evS.x/.24,(evS.y+.45)/.20);float evNostril=1.-smoothstep(.30,1.15,dot(evNoseQ,evNoseQ));
   float evProtect=max(evLip,max(evEye,evNostril));float evSoft=evFace*(1.-.92*evProtect)*.62;
   float evLum=dot(diffuseColor.rgb,vec3(.299,.587,.114));vec3 evBase=vec3(.68,.43,.33)*mix(.92,1.10,smoothstep(.12,.60,evLum));
   diffuseColor.rgb=mix(diffuseColor.rgb,evBase,evSoft);
  }`);
  const anchor='smoothstep(.12,.62,vA));';
  const marker=source.includes(anchor)?anchor:'#include <color_fragment>';
  if(!source.includes(marker))return source;
  return source.replace(marker,marker+`\n{vec3 evF=(vO-vec3(0.,${y},${z}))/${s};float evFront=smoothstep(-.38,.12,evF.z);vec2 evC=vec2((abs(evF.x)-.68)/.32,(evF.y+.43)/.34);vec2 evN=vec2(evF.x/.20,(evF.y+.38)/.25);float evCheek=exp(-dot(evC,evC))*evFront;float evNose=exp(-dot(evN,evN))*evFront;float evWarm=clamp(evCheek*${strength}+evNose*.075,0.,.23);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.10,.79,.76),evWarm);}`);
 }
 if(key==='eyeL'||key==='eyeR'){
  const old='float pu=smoothstep(.40+fw,.40-fw-.02,q);';
  const old2='vec2 g=d.xy-vec2(-.17,.19);float hl=smoothstep(.105,.070,length(g*vec2(1.,.9)));g=d.xy-vec2(.16,-.20);hl+=.30*smoothstep(.075,.03,length(g));';
  if(!source.includes(old)||!source.includes(old2))return source;
  if(age===1)source=source.replace('R=.60,q=a/R','R=.70,q=a/R');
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
 function smoothFaceNormals(g,pos,norm,meta){
  if(!g.index)return norm;
  const size=pos.length/3,adj=Array.from({length:size},()=>new Set()),ix=g.index.array;
  for(let i=0;i<ix.length;i+=3){const a=ix[i],b=ix[i+1],c=ix[i+2];adj[a].add(b).add(c);adj[b].add(a).add(c);adj[c].add(a).add(b)}
  let cur=norm;const ey=meta.eyes[0][1],ez=meta.eyes[0][2],sep=Math.abs(meta.eyes[0][0]-meta.eyes[1][0]);
  for(let pass=0;pass<3;pass++){const next=new Float32Array(cur);
   for(let i=0;i<size;i++){const k=i*3,x=pos[k]/sep,y=(pos[k+1]-ey)/sep,z=(pos[k+2]-ez)/sep;
    if(y< -1.75||y>1.8||z<-.6||Math.abs(x)>1.4)continue;
    const protect=Math.max(Math.exp(-((Math.abs(x)-.52)**2/.15+y*y/.08)),Math.exp(-(x*x/.23+(y+.99)**2/.05)),Math.exp(-(x*x/.07+(y+.45)**2/.10)));
    const mix=.43*(1-.9*protect);let ax=cur[k],ay=cur[k+1],az=cur[k+2],sum=1;
    for(const j of adj[i]){const l=j*3,d=cur[k]*cur[l]+cur[k+1]*cur[l+1]+cur[k+2]*cur[l+2];if(d<.72)continue;ax+=cur[l]*d;ay+=cur[l+1]*d;az+=cur[l+2]*d;sum+=d}
    ax=cur[k]*(1-mix)+ax/sum*mix;ay=cur[k+1]*(1-mix)+ay/sum*mix;az=cur[k+2]*(1-mix)+az/sum*mix;const len=Math.hypot(ax,ay,az);if(len>1e-6){next[k]=ax/len;next[k+1]=ay/len;next[k+2]=az/len}
   }cur=next;
  }return cur;
 }
 // One shared-edge subdivision pass with bounded tangent-plane smoothing.
 // Preserve original UVs, AO and skinning; morphs are constructed after this pass.
 function subdivideFace(g,meta){
  const attrs=g.attributes,keys=['position','normal','uv','ao','skinIndex','skinWeight'],sizes=[3,3,2,1,4,4];
  if(!g.index||keys.some((k,i)=>!attrs[k]||attrs[k].itemSize!==sizes[i]))return false;
  const data=keys.map(()=>[]),p=attrs.position,n=attrs.normal,si=attrs.skinIndex,sw=attrs.skinWeight;
  const read=(a,i,j)=>j===0?a.getX(i):j===1?a.getY(i):j===2?a.getZ(i):a.getW(i);
  for(let i=0;i<p.count;i++)for(let k=0;k<keys.length;k++)for(let j=0;j<sizes[k];j++)data[k].push(read(attrs[keys[k]],i,j));
  const edges=new Map(),indices=[],sep=Math.abs(meta.eyes[0][0]-meta.eyes[1][0]),ey=meta.eyes[0][1],ez=meta.eyes[0][2];
  function mid(a,b){
   const key=Math.min(a,b)+':'+Math.max(a,b);if(edges.has(key))return edges.get(key);
   const id=data[0].length/3;edges.set(key,id);
   const A=new T3.Vector3(p.getX(a),p.getY(a),p.getZ(a)),B=new T3.Vector3(p.getX(b),p.getY(b),p.getZ(b)),na=new T3.Vector3(n.getX(a),n.getY(a),n.getZ(a)).normalize(),nb=new T3.Vector3(n.getX(b),n.getY(b),n.getZ(b)).normalize(),M=A.clone().lerp(B,.5);
   const y=(M.y-ey)/sep,x=M.x/sep,z=(M.z-ez)/sep;
   const mouth=Math.exp(-(x*x/.32+(y+.99)*(y+.99)/.09)),eye=Math.exp(-((Math.abs(x)-.52)**2/.23+y*y/.12));
   if(y> -1.8&&y<1.65&&z>-.65&&Math.abs(x)<1.45&&na.dot(nb)>.55){
    const Q=M.clone().addScaledVector(na,-M.clone().sub(A).dot(na)*.5).addScaledVector(nb,-M.clone().sub(B).dot(nb)*.5);
    const d=Q.sub(M),limit=Math.min(A.distanceTo(B)*.15,sep*.018);
    if(d.length()>limit)d.setLength(limit);M.addScaledVector(d,.85*(1-.85*Math.max(mouth,eye)));
   }
   const N=na.add(nb).normalize();data[0].push(M.x,M.y,M.z);data[1].push(N.x,N.y,N.z);
   for(let k=2;k<=3;k++)for(let j=0;j<sizes[k];j++)data[k].push((read(attrs[keys[k]],a,j)+read(attrs[keys[k]],b,j))*.5);
   const weights=new Map();for(const v of [a,b])for(let j=0;j<4;j++){const k=read(si,v,j),w=read(sw,v,j)*.5;weights.set(k,(weights.get(k)||0)+w)}
   const top=[...weights].sort((x,y)=>y[1]-x[1]).slice(0,4),sum=top.reduce((s,q)=>s+q[1],0);for(let j=0;j<4;j++){data[4].push(top[j]?.[0]||0);data[5].push(sum>0?(top[j]?.[1]||0)/sum:j===0?1:0)}
   return id;
  }
  const ix=g.index.array;for(let i=0;i<ix.length;i+=3){const a=ix[i],b=ix[i+1],c=ix[i+2],ab=mid(a,b),bc=mid(b,c),ca=mid(c,a);indices.push(a,ab,ca,ab,b,bc,ca,bc,c,ab,bc,ca)}
  for(let k=0;k<keys.length;k++)g.setAttribute(keys[k],new T3.BufferAttribute(k===4?new Uint16Array(data[k]):new Float32Array(data[k]),sizes[k]));
  g.setIndex(indices);return true;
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
  g.setAttribute('position',new T3.BufferAttribute(out,3));g.setAttribute('normal',new T3.BufferAttribute(key==='skin'&&age===1?smoothFaceNormals(g,out,norm,meta):norm,3));if(key==='brow'&&age===1){mesh.material.opacity=.57;mesh.material.transparent=true;}if(key==='skin'&&age===1)subdivideFace(g,meta);g.computeBoundingBox();g.computeBoundingSphere();finishSurface(mesh,key,meta,age);return true;
 }
 return {enabled,refine,sculpt};
})();