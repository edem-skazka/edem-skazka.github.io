/* EDEM Eva: rigged costume jewelry and age-specific textile/hair finish.
   Existing outfit colors, original skeleton and saved game are preserved. */
const EDEM_EVA_FINISH=(()=>{
 const enabled=new URLSearchParams(location.search).get('art')!=='0';
 const pieces=new WeakMap(),done=new WeakSet();
 function anchor(mesh,x,y,H){
  const p=mesh.geometry.attributes.position;let best=-Infinity,id=-1;
  for(let i=0;i<p.count;i++){const dx=p.getX(i)-x,dy=p.getY(i)-y,z=p.getZ(i);if(Math.abs(dx)>H*.055||Math.abs(dy)>H*.045||z<H*.025)continue;const score=z-2.4*Math.hypot(dx,dy);if(score>best){best=score;id=i}}
  return id;
 }
 function ornament(src,root,id,geometry,material,x=0,y=0,z=0){
  if(id<0){geometry.dispose();return null}
  const g=src.geometry,p=g.attributes.position,si=g.attributes.skinIndex,sw=g.attributes.skinWeight;
  if(!si||!sw){geometry.dispose();return null}
  geometry.translate(p.getX(id)+x,p.getY(id)+y,p.getZ(id)+z);
  const count=geometry.attributes.position.count,I=new Uint16Array(count*4),W=new Float32Array(count*4);
  const ii=[si.getX(id),si.getY(id),si.getZ(id),si.getW(id)],ww=[sw.getX(id),sw.getY(id),sw.getZ(id),sw.getW(id)],sum=ww.reduce((a,b)=>a+b,0);
  if(!Number.isFinite(sum)||sum<=0){geometry.dispose();return null}
  for(let i=0;i<count;i++){I.set(ii,i*4);W.set(ww.map(q=>q/sum),i*4)}
  geometry.setAttribute('skinIndex',new T3.BufferAttribute(I,4));geometry.setAttribute('skinWeight',new T3.BufferAttribute(W,4));
  const mesh=new T3.SkinnedMesh(geometry,material);mesh.name='Eva handcrafted ornament';mesh.frustumCulled=false;mesh.castShadow=false;mesh.receiveShadow=true;root.add(mesh);mesh.bind(src.skeleton,src.bindMatrix.clone());return mesh;
 }
 // Reference costume: burgundy neck ribbon and small antique brass buttons.
 function referenceAnchor(mesh,x,y,H){
  if(!mesh)return -1;
  const p=mesh.geometry.attributes.position;let best=-Infinity,id=-1;
  for(let i=0;i<p.count;i++){
   const dx=p.getX(i)-x,dy=p.getY(i)-y,z=p.getZ(i);
   if(Math.abs(dx)>H*.024||Math.abs(dy)>H*.025||z<H*.015)continue;
   const score=z-3.5*Math.hypot(dx,dy);if(score>best){best=score;id=i}
  }
  return id;
 }
 function referenceBow(H){
  const s=new T3.Shape(),r=H*.018;
  s.moveTo(0,r*.15);s.bezierCurveTo(-r*.48,r*.40,-r*.86,r*.88,-r*1.10,r*.62);
  s.bezierCurveTo(-r*1.25,r*.38,-r*1.18,-r*.28,-r*.88,-r*.37);s.lineTo(-r*.32,-r*.12);
  s.lineTo(-r*.78,-r*1.12);s.lineTo(-r*.35,-r*.94);s.lineTo(0,-r*.32);
  s.lineTo(r*.35,-r*.94);s.lineTo(r*.78,-r*1.12);s.lineTo(r*.32,-r*.12);
  s.lineTo(r*.88,-r*.37);s.bezierCurveTo(r*1.18,-r*.28,r*1.25,r*.38,r*1.10,r*.62);
  s.bezierCurveTo(r*.86,r*.88,r*.48,r*.40,0,r*.15);s.closePath();
  return new T3.ExtrudeGeometry(s,{depth:r*.15,bevelEnabled:true,bevelSize:r*.07,bevelThickness:r*.05,bevelSegments:1,curveSegments:4,steps:1});
 }
 function referenceCostume(root,chest,collar,shirt,meta,list){
  const H=meta.h,neck=meta.joints.neck[1],hip=meta.joints.hips[1],span=neck-hip;
  if(!Number.isFinite(span)||span<H*.10)return;
  const brass=new T3.MeshStandardMaterial({color:0x79542d,metalness:.55,roughness:.42,defines:{NOSNOW:1}});
  const ribbon=new T3.MeshStandardMaterial({color:0x76182c,roughness:.76,side:T3.DoubleSide,defines:{NOSNOW:1}});
  if(chest)for(const q of [.39,.55,.71]){
   const id=referenceAnchor(chest,0,hip+span*q,H);if(id<0)continue;
   const g=new T3.SphereGeometry(1,10,6),r=H*.0065;g.scale(r,r,r*.42);
   const p=chest.geometry.attributes.position,o=ornament(chest,root,id,g,brass,-p.getX(id),0,r*.65);
   if(o)list.push(o);
  }
  const y=neck-H*.015;
  for(const src of [collar,shirt,chest]){
   const id=referenceAnchor(src,0,y,H);if(id<0)continue;
   const p=src.geometry.attributes.position,o=ornament(src,root,id,referenceBow(H),ribbon,-p.getX(id),0,H*.005);
   if(o){list.push(o);break}
  }
 }

 function vestRadius(segments,cx,cz,dx,dz,base,limit){
 let best=0;
 for(const seg of segments){
  const ax=seg[0]-cx,az=seg[1]-cz,bx=seg[2]-cx,bz=seg[3]-cz,ex=bx-ax,ez=bz-az;
  const det=dx*ez-dz*ex;if(Math.abs(det)<1e-9)continue;
  const t=(ax*ez-az*ex)/det,u=(ax*dz-az*dx)/det;
  if(t>0&&t<limit&&u>=-1e-6&&u<=1.000001)best=Math.max(best,t);
 }
 return best>0?best:base;
}
 function vestSlice(tris,y){
 const seg=[];
 for(const tri of tris){
  if(y<tri.lo||y>tri.hi)continue;
  const q=[];
  for(let i=0;i<3;i++){
   const a=tri.p[i],b=tri.p[(i+1)%3];
   if((a[1]<=y&&b[1]>y)||(b[1]<=y&&a[1]>y)){
    const t=(y-a[1])/(b[1]-a[1]);q.push([a[0]+(b[0]-a[0])*t,a[2]+(b[2]-a[2])*t]);
   }
  }
  if(q.length===2)seg.push([q[0][0],q[0][1],q[1][0],q[1][1]]);
 }
 return seg;
}
 function makeReferenceVest(root,src,meta){
  if(!src||!src.skeleton)return null;
  const H=meta.h,P=meta.joints,hip=P.hips[1],neck=P.neck[1],g=src.geometry,p=g.attributes.position,ix=g.index;
  if(!p||!ix||neck-hip<H*.15)return null;
  const lo=hip-H*.038,hi=neck-H*.010,cx=0,cz=P.chest[2]+H*.004,tri=[];
  // Fit to the shirt as well as the dress: the latter stops below the shoulder.
  const shirt=root.children.find(o=>o.isSkinnedMesh&&o.name==='shirt');
  for(const part of [src,shirt]){
   if(!part)continue;const qg=part.geometry,qp=qg.attributes.position,qi=qg.index;if(!qp||!qi)continue;
   for(let i=0;i<qi.count;i+=3){
    const q=[qi.getX(i),qi.getX(i+1),qi.getX(i+2)].map(k=>[qp.getX(k),qp.getY(k),qp.getZ(k)]);
    const a=Math.min(...q.map(v=>v[1])),b=Math.max(...q.map(v=>v[1]));
    if(b<lo||a>hi)continue;
    if(part===shirt&&(b<hip+H*.09||q.every(v=>Math.abs(v[0])>H*.12)))continue;
    tri.push({p:q,lo:a,hi:b});
   }
  }
  if(!tri.length)return null;
  const R=24,C=48,slices=Array.from({length:65},(_,i)=>vestSlice(tri,lo+(hi-lo)*i/64));
  const pos=[],uv=[],inds=[],weights=[],bones=[];
  const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
  for(let j=0;j<=R;j++){
   const v=j/R,gap=.23+.20*(1-v)*(1-v);
   for(let i=0;i<=C;i++){
    const u=i/C,a=gap+(Math.PI*2-2*gap)*u,dx=Math.sin(a),dz=Math.cos(a);
    const arm=Math.pow(Math.abs(dx),5),top=hi-H*.056*arm,y=lo+(top-lo)*v+H*.016*(1-v)*Math.pow(Math.abs(2*u-1),12);
    const f=Math.max(0,Math.min(64,(y-lo)/(hi-lo)*64)),k=Math.min(63,Math.floor(f)),t=f-k;
    const base=H*(.067+.026*(1-v)*(1-v))*(.88+.12*Math.abs(dx));
    const r0=vestRadius(slices[k],cx,cz,dx,dz,base,H*.100),r1=vestRadius(slices[k+1],cx,cz,dx,dz,base,H*.100);
    const r=Math.max(base*.95,r0+(r1-r0)*t)+H*(.007+.007*(1-v)*(1-v));
    pos.push(cx+dx*r,y,cz+dz*r);uv.push(u,v);
    const w=smooth((y-hip)/(Math.max(.01,P.chest[1]-hip)));bones.push(0,1,0,0);weights.push(1-w,w,0,0);
    if(j<R&&i<C){const n=j*(C+1)+i;inds.push(n,n+1,n+C+1,n+1,n+C+2,n+C+1)}
   }
  }
  const meshGeo=new T3.BufferGeometry();meshGeo.setAttribute('position',new T3.Float32BufferAttribute(pos,3));meshGeo.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));meshGeo.setAttribute('skinIndex',new T3.Uint16BufferAttribute(bones,4));meshGeo.setAttribute('skinWeight',new T3.Float32BufferAttribute(weights,4));meshGeo.setIndex(inds);meshGeo.computeVertexNormals();meshGeo.computeBoundingSphere();
  const mat=new T3.MeshStandardMaterial({color:0x46618b,roughness:.87,side:T3.DoubleSide,defines:{NOSNOW:1}});
  mat.onBeforeCompile=s=>{
   s.vertexShader='varying vec2 evVestUv;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nevVestUv=uv;');
   s.fragmentShader='varying vec2 evVestUv;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 e=evVestUv;float edge=min(e.x,1.-e.x),aa=max(fwidth(e.y),fwidth(e.x));
   float trim=1.-smoothstep(.0015,.004+aa,min(abs(edge-.007),abs(e.y-.012)));
   float vine=1.-smoothstep(.001,.003+aa,abs(edge-(.018+.004*sin(e.y*88.))));float hemVine=1.-smoothstep(.002,.005+aa,abs(e.y-(.037+.008*sin(e.x*96.))));
   // Pairs of angled leaves along the opening and the curved lower border.
   vec2 branch=vec2((edge-.022-.004*sin(e.y*88.))/.012,fract(e.y*13.)-.5);
   vec2 border=vec2((e.y-.048-.008*sin(e.x*96.))/.020,fract(e.x*32.)-.5);
   branch.y-=.22*abs(branch.x);
   border.y-=.24*abs(border.x);
   vec2 a=vec2((abs(branch.x)-.53)*2.3,branch.y*9.);
   vec2 b=vec2((abs(border.x)-.57)*2.3,border.y*8.);
   float leaves=1.-smoothstep(.55,1.25,min(dot(a,a),dot(b,b)));
   float gold=clamp(trim+vine*.84+leaves+hemVine*.85,0.,1.)*(1.-smoothstep(.013,.05,aa));
   float fabric=sin(e.x*1800.)*sin(e.y*1100.);diffuseColor.rgb*=1.+fabric*.045*(1.-smoothstep(.0004,.002,aa));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.81,.55,.26),gold*.88);`);
  };mat.customProgramCacheKey=()=> 'eva-reference-vest-20261226';
  const mesh=new T3.SkinnedMesh(meshGeo,mat);mesh.name='Eva blue embroidered vest';mesh.frustumCulled=false;mesh.castShadow=false;mesh.receiveShadow=true;root.add(mesh);mesh.bind(src.skeleton,src.bindMatrix.clone());return mesh;
 }
 function decorate(root,age,meta){
  if(!enabled||pieces.has(root))return;
  const list=[];pieces.set(root,list);
  const H=meta.h;if(!Number.isFinite(H)||H<.5)return;
  const gold=new T3.MeshStandardMaterial({color:0xb89656,metalness:.64,roughness:.39});
  const gem=new T3.MeshStandardMaterial({color:0x214e9a,metalness:.22,roughness:.23,emissive:0x102348,emissiveIntensity:.07});
  const find=k=>root.children.find(o=>o.isSkinnedMesh&&o.name===k);
  const chest=find(age===1?'dress':age===2?'tunic':'vest');
  if(age===1){const vest=makeReferenceVest(root,chest,meta);if(vest){vest.userData.evaReferenceOnly=true;list.push(vest)}}
  if(age===1){for(const k of ['red','pouch']){const o=find(k);if(o){o.userData.evaOldCostume=true;o.visible=false}}}
  if(age===1)for(const k of ['strap','metal']){
   const o=find(k),g=o?.geometry,p=g?.attributes.position,full=g?.index;if(!p||!full)continue;
   const keep=[];for(let i=0;i<full.count;i+=3){const a=full.getX(i),b=full.getX(i+1),c=full.getX(i+2);if(Math.max(p.getY(a),p.getY(b),p.getY(c))<H*.36)keep.push(a,b,c)}
   if(keep.length<full.count){const base=new T3.BufferAttribute(new full.array.constructor(keep),1);o.userData.evaHardware={full,base};g.setIndex(base)}
  }

  if(chest){
   const id=anchor(chest,0,age===1?meta.joints.neck[1]-H*.067:H*.765,H),r=H*.0105;
   if(id>=0){
    const base=new T3.SphereGeometry(1,12,8);base.scale(r,r*.88,r*.28);
    const stone=new T3.SphereGeometry(1,12,8);stone.scale(r*.54,r*.60,r*.36);
    const torus=new T3.TorusGeometry(r*.72,r*.10,5,18);
    for(const [g,m,z] of [[base,gold,r*.28],[stone,gem,r*.61],[torus,gold,r*.46]]){const o=ornament(chest,root,id,g,m,0,0,z);if(o)list.push(o)}
   }
  }
  const pouch=find('pouch');
  if(pouch&&age!==1){pouch.geometry.computeBoundingBox();const B=pouch.geometry.boundingBox,x=(B.min.x+B.max.x)*.5,y=(B.min.y+B.max.y)*.5,id=anchor(pouch,x,y,H),r=H*.009;
   if(id>=0){const g=new T3.TorusGeometry(r,r*.24,5,14),o=ornament(pouch,root,id,g,gold,0,0,r*.4);if(o)list.push(o)}
  }
 }
 function finish(mesh,key,age,meta){
  if(!enabled||done.has(mesh.material)||!['hair','dress','tunic','vest','boot','pouch','collar','shirt'].includes(key))return;
  const mat=mesh.material,H=meta.h;if(!Number.isFinite(H)||H<.5)return;
  mesh.geometry.computeBoundingBox();const B=mesh.geometry.boundingBox;
  const lo=B.min.y.toFixed(5),span=Math.max(.001,B.max.y-B.min.y).toFixed(5),height=H.toFixed(5);
  const prev=mat.onBeforeCompile,cache=mat.customProgramCacheKey.bind(mat);let patch='';
  if(key==='hair'){
   patch='float evY=vO.y/'+height+'; float evLight=0.86+0.17*smoothstep(0.60,1.03,evY); diffuseColor.rgb*=vec3(.74,.61,.54)*evLight;';
   if(false)patch+='float evBraid=smoothstep(0.025,0.045,-vO.x)*(1.-smoothstep(.72,.78,evY))*smoothstep(.045,.075,vO.z);float evBand=(1.-smoothstep(.004,.011,abs(evY-0.594)))*evBraid; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.27,.058,.075),evBand*.87);';
  }else if(key==='boot'){
   patch='float evY=(vO.y-'+lo+')/'+span+';float evBand=(1.-smoothstep(.012,.026,abs(evY-.89)))*(1.-smoothstep(.01,.05,length(fwidth(vO))*90.));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.25,1.12,.87),evBand*.65);';
  }else if(key==='pouch'||key==='collar'){
   patch='float evY=(vO.y-'+lo+')/'+span+';float evEdge=1.-smoothstep(.012,.035,abs(evY-.90));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.37,.14),evEdge*.60);';
  }else if(key==='dress'||key==='shirt'){
   if(age===1)patch='diffuseColor.rgb*=vec3(.72,.61,.72);';
  }else{
   patch='float evY=(vO.y-'+lo+')/'+span+';float evA=atan(vO.x,vO.z);float evLine=.085+.018*sin(evA*10.);float evAA=clamp(length(fwidth(vO))*100.,0.,1.);float evVine=1.-smoothstep(.005,.014+evAA*.016,abs(evY-evLine));float evU=fract(evA*10./6.2831853)-.5;float evLeaf=1.-smoothstep(.8,1.,pow(abs((evU-.16)/.14),2.)+pow(abs((evY-evLine-.024)/.018),2.));float evTrim=1.-smoothstep(.004,.012,abs(evY-.030));float evGold=clamp(evVine+evLeaf+evTrim,0.,1.)*(1.-evAA*.75);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.58,.37,.13),evGold*.80);';
  }
  const stitch='float evStitchAA=clamp(length(fwidth(vO))*180.,0.,1.);float evStitchY=(vO.y-('+lo+'))/'+span+';float evStitchA=atan(vO.x,vO.z);float evStitchLine=.12+.009*cos(evStitchA*6.);float evStitchDash=1.-smoothstep(.28,.46,abs(fract(evStitchA*32./6.2831853)-.5));float evStitch= (1.-smoothstep(.005,.014,abs(evStitchY-evStitchLine)))*evStitchDash*(1.-evStitchAA);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.40,1.24,1.02)+vec3(.018,.011,.005),evStitch*.72);';
  const silk='float evStrandCoord=vC.x*max(vC.w,1.);float evStrandAA=1.-smoothstep(.35,1.25,fwidth(evStrandCoord));float evStrand=1.-smoothstep(.10,.38,abs(fract(evStrandCoord)-.5));float evTint=evStrand*evStrandAA*(.55+.45*sin(vO.y*47.+vC.z*13.));diffuseColor.rgb*=1.+evTint*.11;';

  // Repeated small three-leaf embroidery, stable in rest space.
  const motif='vec2 evGrid=vec2(atan(vO.x,vO.z)*2.54648,(vO.y/'+height+')*19.);evGrid.x+=.5*mod(floor(evGrid.y),2.);vec2 evPetal=fract(evGrid)-.5;float evPAA=max(fwidth(evGrid.x),fwidth(evGrid.y));vec2 evP1=vec2(evPetal.x/.035,(evPetal.y-.025)/.105);vec2 evP2=vec2((abs(evPetal.x)-.065)/.065,(evPetal.y+.03-abs(evPetal.x)*.7)/.034);float evLeaves=1.-smoothstep(.65,1.1,min(dot(evP1,evP1),dot(evP2,evP2)));float evStem=(1.-smoothstep(.010,.022,abs(evPetal.x)))*(1.-smoothstep(.08,.12,abs(evPetal.y+.06)));float evPattern=clamp(evLeaves+evStem*.7,0.,1.)*(1.-smoothstep(.06,.25,evPAA));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.45,.20),evPattern*.94);';
  const foot=meta.joints.footR,footL=meta.joints.footL;
  const laces=foot&&footL?'float evBootX=vO.x<0.?vO.x-('+foot[0].toFixed(6)+'):vO.x-('+footL[0].toFixed(6)+');float evBootY=(vO.y-('+lo+'))/'+span+';float evBootFront=smoothstep(.015,.055,vO.z);float evLaceWidth='+height+'*.021;float evLaceRows=1.-smoothstep(.045,.11,abs(fract((evBootY-.34)*8.)-.5));float evLaceMask=(1.-smoothstep(evLaceWidth*.75,evLaceWidth,abs(evBootX)))*smoothstep(.24,.34,evBootY)*(1.-smoothstep(.77,.84,evBootY))*evBootFront;float evLaceAA=1.-smoothstep(.015,.08,fwidth(evBootY));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.64,.49,.31),evLaceRows*evLaceMask*evLaceAA*.90);':'';
  mat.onBeforeCompile=function(s,r){prev.call(this,s,r);if(!s.fragmentShader.includes('vO'))return;const marker='#include <roughnessmap_fragment>';let extra='';if(key==='hair'&&s.fragmentShader.includes('varying vec4 vC;'))extra=silk;else if(['dress','tunic','vest','boot','pouch'].includes(key))extra=stitch;if(age===1&&(key==='dress'||key==='shirt'))extra+='\n'+motif;if(age===1&&key==='boot')extra+='\n'+laces;if(s.fragmentShader.includes(marker))s.fragmentShader=s.fragmentShader.replace(marker,patch+'\n'+extra+'\n'+marker);};
  mat.customProgramCacheKey=()=>cache()+'-eva-finish-'+key+'-'+age+'-'+lo+'-'+span;done.add(mat);
 }
 function wear(m,fit){const list=pieces.get(m.root);if(list)for(const o of list)o.visible=!fit.wiz&&(!o.userData.evaReferenceOnly||m.referenceFit!==false);for(const o of m.root.children){const old=m.referenceFit===false||!!fit.wiz;if(o.userData.evaOldCostume)o.visible=old;const hw=o.userData.evaHardware;if(hw){const index=old?hw.full:hw.base;if(o.geometry.index!==index)o.geometry.setIndex(index)}}}
 return {enabled,decorate,finish,wear,anchor};
})();