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
 function decorate(root,age,meta){
  if(!enabled||pieces.has(root))return;
  const list=[];pieces.set(root,list);
  const H=meta.h;if(!Number.isFinite(H)||H<.5)return;
  const gold=new T3.MeshStandardMaterial({color:0xb89656,metalness:.64,roughness:.39});
  const gem=new T3.MeshStandardMaterial({color:0x548f76,metalness:.18,roughness:.23,emissive:0x183d29,emissiveIntensity:.12});
  const find=k=>root.children.find(o=>o.isSkinnedMesh&&o.name===k);
  const chest=find(age===1?'dress':age===2?'tunic':'vest');
  if(chest){
   const id=anchor(chest,H*.022,H*.765,H),r=H*.016;
   if(id>=0){
    const base=new T3.SphereGeometry(1,12,8);base.scale(r,r*.88,r*.28);
    const stone=new T3.SphereGeometry(1,12,8);stone.scale(r*.54,r*.60,r*.36);
    const torus=new T3.TorusGeometry(r*.72,r*.10,5,18);
    for(const [g,m,z] of [[base,gold,r*.28],[stone,gem,r*.61],[torus,gold,r*.46]]){const o=ornament(chest,root,id,g,m,0,0,z);if(o)list.push(o)}
   }
  }
  const pouch=find('pouch');
  if(pouch){pouch.geometry.computeBoundingBox();const B=pouch.geometry.boundingBox,x=(B.min.x+B.max.x)*.5,y=(B.min.y+B.max.y)*.5,id=anchor(pouch,x,y,H),r=H*.009;
   if(id>=0){const g=new T3.TorusGeometry(r,r*.24,5,14),o=ornament(pouch,root,id,g,gold,0,0,r*.4);if(o)list.push(o)}
  }
 }
 function finish(mesh,key,age,meta){
  if(!enabled||done.has(mesh.material)||!['hair','dress','tunic','vest','boot','pouch','collar'].includes(key))return;
  const mat=mesh.material,H=meta.h;if(!Number.isFinite(H)||H<.5)return;
  mesh.geometry.computeBoundingBox();const B=mesh.geometry.boundingBox;
  const lo=B.min.y.toFixed(5),span=Math.max(.001,B.max.y-B.min.y).toFixed(5),height=H.toFixed(5);
  const prev=mat.onBeforeCompile,cache=mat.customProgramCacheKey.bind(mat);let patch='';
  if(key==='hair'){
   patch='float evY=vO.y/'+height+'; float evLight=0.86+0.17*smoothstep(0.60,1.03,evY); diffuseColor.rgb*=vec3(1.035,1.012,0.96)*evLight;';
   if(age<3)patch+='float evBraid=smoothstep(0.025,0.045,-vO.x)*(1.-smoothstep(.72,.78,evY))*smoothstep(.045,.075,vO.z);float evBand=(1.-smoothstep(.004,.011,abs(evY-0.594)))*evBraid; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.27,.058,.075),evBand*.87);';
  }else if(key==='boot'){
   patch='float evY=(vO.y-'+lo+')/'+span+';float evBand=(1.-smoothstep(.012,.026,abs(evY-.89)))*(1.-smoothstep(.01,.05,length(fwidth(vO))*90.));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.25,1.12,.87),evBand*.65);';
  }else if(key==='pouch'||key==='collar'){
   patch='float evY=(vO.y-'+lo+')/'+span+';float evEdge=1.-smoothstep(.012,.035,abs(evY-.90));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.37,.14),evEdge*.60);';
  }else if(key==='dress'){
   patch=''; // existing dress embroidery is supplied by edemHeroArt; add stitching only.
  }else{
   patch='float evY=(vO.y-'+lo+')/'+span+';float evA=atan(vO.x,vO.z);float evLine=.085+.018*sin(evA*10.);float evAA=clamp(length(fwidth(vO))*100.,0.,1.);float evVine=1.-smoothstep(.005,.014+evAA*.016,abs(evY-evLine));float evU=fract(evA*10./6.2831853)-.5;float evLeaf=1.-smoothstep(.8,1.,pow(abs((evU-.16)/.14),2.)+pow(abs((evY-evLine-.024)/.018),2.));float evTrim=1.-smoothstep(.004,.012,abs(evY-.030));float evGold=clamp(evVine+evLeaf+evTrim,0.,1.)*(1.-evAA*.75);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.58,.37,.13),evGold*.80);';
  }
  const stitch='float evStitchAA=clamp(length(fwidth(vO))*180.,0.,1.);float evStitchY=(vO.y-('+lo+'))/'+span+';float evStitchA=atan(vO.x,vO.z);float evStitchLine=.12+.009*cos(evStitchA*6.);float evStitchDash=1.-smoothstep(.28,.46,abs(fract(evStitchA*32./6.2831853)-.5));float evStitch= (1.-smoothstep(.005,.014,abs(evStitchY-evStitchLine)))*evStitchDash*(1.-evStitchAA);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.40,1.24,1.02)+vec3(.018,.011,.005),evStitch*.72);';
  const silk='float evStrandCoord=vC.x*max(vC.w,1.);float evStrandAA=1.-smoothstep(.35,1.25,fwidth(evStrandCoord));float evStrand=1.-smoothstep(.10,.38,abs(fract(evStrandCoord)-.5));float evTint=evStrand*evStrandAA*(.55+.45*sin(vO.y*47.+vC.z*13.));diffuseColor.rgb*=1.+evTint*.11;';
  mat.onBeforeCompile=function(s,r){prev.call(this,s,r);if(!s.fragmentShader.includes('vO'))return;const marker='#include <roughnessmap_fragment>';let extra='';if(key==='hair'&&s.fragmentShader.includes('varying vec4 vC;'))extra=silk;else if(['dress','tunic','vest','boot','pouch'].includes(key))extra=stitch;if(s.fragmentShader.includes(marker))s.fragmentShader=s.fragmentShader.replace(marker,patch+'\n'+extra+'\n'+marker);};
  mat.customProgramCacheKey=()=>cache()+'-eva-finish-'+key+'-'+age+'-'+lo+'-'+span;done.add(mat);
 }
 function wear(m,fit){const list=pieces.get(m.root);if(list)for(const o of list)o.visible=!fit.wiz}
 return {enabled,decorate,finish,wear,anchor};
})();