// ---------- Облегчение для телефона: дальняя мелочь не рисуется, тени считаются через кадр ----------
const LT9={t:0,f:0,off:new Set(),sp:new T3.Sphere(),n:0};
function liteTick(){const hid=LT9.off,skip=new Set([...hero.map(h=>h.g),...Object.values(RH9.c).map(c=>c.m&&c.m.root)]),cx=cam.position.x,cz=cam.position.z;
 const walk=o=>{if(skip.has(o)||!o.visible)return;if(o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&o.frustumCulled&&o.geometry){const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const s=LT9.sp.copy(g.boundingSphere).applyMatrix4(o.matrixWorld),r=s.radius;
   if(r<.3&&o.castShadow)o.castShadow=false;
   const d=Math.hypot(s.center.x-cx,s.center.z-cz),far=r<.2?d>22:r<.5?d>38:r<.9?d>70:false;
   if(far){if(o.layers.isEnabled(0)){o.layers.disable(0);hid.add(o)}}else if(hid.has(o)){o.layers.enable(0);hid.delete(o)}}
  for(const c of o.children)walk(c)};walk(sc)}
if(PHONE){const r0=rd.render.bind(rd);rd.render=function(s,c){if(s===sc&&c===cam){const now=performance.now();if(now-LT9.t>500){LT9.t=now;try{liteTick()}catch(e){console.warn('облегчение',e)}}
   rd.shadowMap.autoUpdate=false;if((LT9.f++&1)===0||G.st!=='play')rd.shadowMap.needsUpdate=true;try{r0(s,c)}finally{rd.shadowMap.autoUpdate=true}return}r0(s,c)}}
