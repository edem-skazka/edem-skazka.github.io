// ---------- Реализм вещей на улице: у коробок мягкие края, у гладких красок появляется фактура ----------
const RZ9={er:0,q:[],t:0,G:{},n:0,m:0,done:new WeakSet()};
function rzBox(w,h,d){const q=[w,h,d].map(v=>Math.round(v*100)/100),key=q.join('_');if(RZ9.G[key])return RZ9.G[key];const r=Math.min(.035,Math.min(...q)*.22),g=new T3.BoxGeometry(1,1,1,3,3,3),A=g.attributes.position,N=g.attributes.normal,L=q.map(s=>[-s/2,-s/2+r,s/2-r,s/2]);
 for(let i=0;i<A.count;i++){const v=[A.getX(i),A.getY(i),A.getZ(i)].map((p,a)=>L[a][Math.round((p+.5)*3)]),c=v.map((p,a)=>clamp(p,-q[a]/2+r,q[a]/2-r)),e=v.map((p,a)=>p-c[a]),l=Math.hypot(...e)||1;A.setXYZ(i,c[0]+e[0]/l*r,c[1]+e[1]/l*r,c[2]+e[2]/l*r);N.setXYZ(i,e[0]/l,e[1]/l,e[2]/l)}
 g.computeBoundingSphere();g.computeBoundingBox();return RZ9.G[key]=g}
const rzOBC=T3.Material.prototype.onBeforeCompile,rzKey=T3.Material.prototype.customProgramCacheKey;
function rzMat(m){if(!m||RZ9.done.has(m))return;RZ9.done.add(m);if(!m.isMeshStandardMaterial||m.map||m.transparent||m.onBeforeCompile!==rzOBC||m.customProgramCacheKey!==rzKey||(m.emissiveIntensity>1.2&&m.emissive.getHex()))return;
 m.onBeforeCompile=s=>{s.vertexShader='varying vec3 vRz;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRz=position;');
  s.fragmentShader='varying vec3 vRz;\nfloat rzH(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}\nfloat rzN(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(rzH(i),rzH(i+vec3(1,0,0)),f.x),mix(rzH(i+vec3(0,1,0)),rzH(i+vec3(1,1,0)),f.x),f.y),mix(mix(rzH(i+vec3(0,0,1)),rzH(i+vec3(1,0,1)),f.x),mix(rzH(i+vec3(0,1,1)),rzH(i+vec3(1,1,1)),f.x),f.y),f.z);}\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{float a=rzN(vRz*9.),b=rzN(vRz*47.);diffuseColor.rgb*=.86+a*.18+b*.12;}').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+(rzN(vRz*23.)-.5)*.3,.05,1.);')};
 m.customProgramCacheKey=()=>'rz1';m.needsUpdate=true;RZ9.m++}
function rzOne(o){if(RZ9.done.has(o))return;RZ9.done.add(o);if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh)return;const m=o.material;if(Array.isArray(m))return;rzMat(m);
 const g=o.geometry,p=g&&g.parameters;if(g&&g.type==='BoxGeometry'&&p&&p.widthSegments===1&&p.heightSegments===1&&!m.map){const d=[p.width,p.height,p.depth];if(Math.min(...d)>.05&&Math.max(...d)<6){o.geometry=rzBox(...d);RZ9.n++}}}
function rzTick(dt){RZ9.t-=dt;if(!RZ9.q.length){if(RZ9.t>0)return;RZ9.t=4;sc.traverse(o=>{if(o.isMesh&&!RZ9.done.has(o))RZ9.q.push(o)})}for(let i=PHONE?40:120;i-->0&&RZ9.q.length;)rzOne(RZ9.q.pop())}
{const w0=worldTick;worldTick=function(dt){w0.apply(this,arguments);try{if(!window.ETV)rzTick(dt)}catch(e){RZ9.er=String(e.stack||e)}}}
