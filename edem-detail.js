/* Original skinned meshes remain intact; distance-based hair LOD when available. */
function edemDetail(m,k,e,P,nm){
 if(new URLSearchParams(location.search).get('art')==='0'||k!=='hair'||!e.lod||e.lod.length!==2)return;
 const g=m.geometry,full=e.i,p=new T3.Vector3();let last=full;
 m.onBeforeRender=function(renderer,scene,camera){
  if(camera!==cam)return;
  p.setFromMatrixPosition(m.matrixWorld);const d=cam.position.distanceTo(p);
  const a=PHONE?4.5:7,b=PHONE?9:15;
  const near=last===full?a+0.6:a-0.6,far=last===e.lod[0]?b-0.8:b+0.8;
  const count=d<near?full:d<far?e.lod[1]:e.lod[0];
  if(count!==last){g.setDrawRange(0,count);last=count;}
 };
}
function edemHeroArt(mesh,key,e,P,name){
 if(new URLSearchParams(location.search).get('art')==='0'||!['dress','teal','plum','rose','skin'].includes(key))return;
 const mat=mesh.material,prev=mat.onBeforeCompile,cache=mat.customProgramCacheKey.bind(mat);
 if(key==='skin'){
  const hy=P.head[1].toFixed(5);
  mat.onBeforeCompile=function(s,renderer){prev.call(this,s,renderer);if(!s.fragmentShader.includes('float skn('))return;s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','{float ey=vO.y-'+hy+';float mask=smoothstep(.036,.085,vO.z)*(1.-smoothstep(.025,.066,abs(vO.x)))*(1.-smoothstep(.012,.036,abs(ey-.085)));float fre=step(.80,skn(vO*490.))*mask*(1.-smoothstep(.6,1.6,length(fwidth(vO))*490.));outgoingLight=mix(outgoingLight,outgoingLight*vec3(.75,.57,.42),fre*.30);}\n#include <opaque_fragment>')};
  mat.customProgramCacheKey=()=>cache()+'-edskin-'+hy;return;
 }
 const g=mesh.geometry;g.computeBoundingBox();const lo=g.boundingBox.min.y,hi=g.boundingBox.max.y;if(hi-lo<.45)return;
 const hem=(lo+.008).toFixed(5),scale=((hi-lo)/.645).toFixed(5);
 mat.onBeforeCompile=function(s,renderer){prev.call(this,s,renderer);if(!s.fragmentShader.includes('vO'))return;s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','{float h=(vO.y-'+hem+')/'+scale+',a=atan(vO.x,vO.z-.014);float aa=clamp(length(fwidth(vO))*160.,0.,1.);float band=(1.-smoothstep(.002,.004+aa*.005,abs(h-.014)))*.9;float line=.041+.009*sin(a*12.);float vine=(1.-smoothstep(.0015,.0035+aa*.006,abs(h-line)));float u=fract(a*12./6.2831853)-.5;float leaf=1.-smoothstep(.76,1.,pow(abs((u-.18)/.12),2.)+pow(abs((h-line-.012-u*.025)/.008),2.));float leaf2=1.-smoothstep(.76,1.,pow(abs((u+.18)/.12),2.)+pow(abs((h-line+.012+u*.025)/.008),2.));float thread=clamp(band+vine*.85+leaf*.8+leaf2*.8,0.,1.)*smoothstep(-.004,.004,h)*(1.-smoothstep(.065,.085,h))*(1.-aa*.80);float lum=dot(outgoingLight,vec3(.3,.59,.11));vec3 gold=vec3(.72,.45,.18)*clamp(lum*2.5+.24,.22,1.35);outgoingLight=mix(outgoingLight,gold,thread*.80);}\n#include <opaque_fragment>')};
 mat.customProgramCacheKey=()=>cache()+'-edemb-'+hem+'-'+scale;
}
