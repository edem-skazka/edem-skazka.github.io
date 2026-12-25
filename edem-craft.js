/* EDEM V5 — reversible mesh refinement and architectural relief. */
const EDEM_CRAFT=(()=>{
 const enabled=new URLSearchParams(location.search).get('art')!=='0';
 const clamp01=x=>Math.max(0,Math.min(1,x));
 const smooth=x=>{x=clamp01(x);return x*x*(3-2*x)};
 const garments=new Set(['dress','teal','plum','rose','tunic']);
 const finish=new WeakMap();
 function garmentShape(x,y,z,hip,lo,hi){
  const u=smooth((hip-y)/Math.max(.08,hip-lo)),a=Math.atan2(x,z-.018),r=1+u*(.19+.045*Math.cos(a*7)+.025*Math.sin(a*11));
  return [x*r,y+.006*u*u*Math.cos(a*7),.018+(z-.018)*r];
 }
 function refine(mesh,key,e,P,nm){
  if(!enabled||!mesh.isSkinnedMesh||(key==='hair'&&nm==='eva'&&typeof EDEM_EVA_HAIR!=='undefined'&&EDEM_EVA_HAIR.enabled))return;
  const g=mesh.geometry,p=g.attributes.position,hip=P.hips[1],head=P.head[1];
  if(!garments.has(key)&&key!=='hair')return;
  g.computeBoundingBox();const lo=g.boundingBox.min.y,hi=g.boundingBox.max.y;
  if(garments.has(key)&&hip-lo>.12){
   const pos=new Float32Array(p.count*3),nor=new Float32Array(p.count*3),n=g.attributes.normal;
   const M=new T3.Matrix3(),N=new T3.Matrix3(),v=new T3.Vector3(),eps=.0001;
   const f=(x,y,z)=>garmentShape(x,y,z,hip,lo,hi);
   for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=f(x,y,z),b=f(x+eps,y,z),c=f(x,y+eps,z),d=f(x,y,z+eps);
    pos.set(a,i*3);M.set((b[0]-a[0])/eps,(c[0]-a[0])/eps,(d[0]-a[0])/eps,(b[1]-a[1])/eps,(c[1]-a[1])/eps,(d[1]-a[1])/eps,(b[2]-a[2])/eps,(c[2]-a[2])/eps,(d[2]-a[2])/eps);
    N.copy(M).invert().transpose();v.set(n.getX(i),n.getY(i),n.getZ(i)).applyMatrix3(N).normalize();nor.set([v.x,v.y,v.z],i*3);
   }
   g.setAttribute('position',new T3.BufferAttribute(pos,3));g.setAttribute('normal',new T3.BufferAttribute(nor,3));g.computeBoundingBox();g.computeBoundingSphere();
  }
  const hair=key==='hair';if(hair&&head-lo<.18||!hair&&hip-lo<=.12)return;
  const u={value:new T3.Vector3()},mat=mesh.material,prev=mat.onBeforeCompile,cache=mat.customProgramCacheKey.bind(mat),anchor=(hair?head-.12:hip).toFixed(6),range=Math.max(.12,(hair?head-.12:hip)-lo).toFixed(6);
  function inject(s){s.uniforms.edCraftMotion=u;s.vertexShader='uniform vec3 edCraftMotion;\n'+s.vertexShader.replace('#include <skinning_vertex>', 'float ecW=smoothstep(0.,1.,clamp(('+anchor+'-position.y)/'+range+',0.,1.));\ntransformed.x+=ecW*ecW*(edCraftMotion.x+sin(edCraftMotion.z+position.y*24.)*'+(hair?'.004':'.008')+');\ntransformed.z+=ecW*ecW*(edCraftMotion.y+cos(edCraftMotion.z+position.x*19.)*'+(hair?'.003':'.006')+');\n#include <skinning_vertex>');}
  mat.onBeforeCompile=function(s,r){prev.call(this,s,r);inject(s)};mat.customProgramCacheKey=()=>cache()+'-edcraft-'+key+anchor+range;
  const depth=new T3.MeshDepthMaterial({depthPacking:T3.RGBADepthPacking,side:mat.side});depth.onBeforeCompile=inject;depth.customProgramCacheKey=()=> 'edcraft-depth-'+key+anchor+range;
  if(!hair)mesh.customDepthMaterial=depth;
  finish.set(mesh,u);
 }
 const states=new WeakMap();
 function move(m,h){if(!enabled||!m||!m.root||!h||!h.v)return;let st=states.get(m);if(!st){const uniforms=[];m.root.traverse(o=>{const u=finish.get(o);if(u)uniforms.push(u)});st={uniforms,x:0,z:0,t:G.t,phase:0,yaw:h.yaw||0};states.set(m,st)}if(!st.uniforms.length)return;
  const dt=Math.max(0,Math.min(.07,G.t-st.t));st.t=G.t;const yaw=h.yaw||0,dy=Math.atan2(Math.sin(yaw-st.yaw),Math.cos(yaw-st.yaw));st.yaw=yaw;
  const speed=Math.hypot(h.v.x,h.v.z),k=1-Math.exp(-dt*9),turn=Math.max(-1,Math.min(1,dy/Math.max(dt,.008)/5));
  st.x+=(turn*.020-st.x)*k;st.z+=(-Math.min(speed,8)*.003-st.z)*k;
  st.phase=(st.phase+dt*(2+Math.min(speed,8)*.5))%(Math.PI*2);
  for(const u of st.uniforms)u.value.set(st.x,st.z,st.phase);
 }
 function roofRelief(b,X,Z,w,d,T,o){if(!enabled||o.roof!=='gable'||w<2.5||w>10||d<2||d>12||![12,14,15].includes(o.rl)||b.t?.sd)return 0;
  const h=o.rh||w*.5,ev=o.ev||.45,an=Math.atan2(h,w/2),run=w/2+ev,L=run/Math.cos(an),n=Math.max(5,Math.min(PHONE?8:13,Math.round(L/.38)));let count=0;
  for(const s of [-1,1])for(let i=0;i<n;i++){const u=(i+.5)/n*run,cy=T+h-u*Math.tan(an)+.19;const c=new T3.Color(o.rc).multiplyScalar(.80+.10*(.5+.5*Math.sin(i*8.1+s)));b.p('d'+o.rl,'box',c,X+s*u,cy,Z,.10,.075,d+ev*2-.16,0,0,-s*an);count++;}
  for(const s of [-1,1])for(const q of [-1,1]){b.p('d11','box','#523b29',X+s*run/2,T+h-run/2*Math.tan(an)+.025,Z+q*(d/2+ev-.075),L,.17,.15,0,0,-s*an);count++;}
  return count;
 }
 return {enabled,refine,move,roofRelief,garmentShape};
})();
if(EDEM_CRAFT.enabled){
 const oldAn=anFrame;anFrame=function(m,H,h,i){const res=oldAn(m,H,h,i);try{EDEM_CRAFT.move(m,h)}catch(e){if(!EDEM_CRAFT.animError){EDEM_CRAFT.animError=true;console.warn('EDEM secondary motion:',e)}}return res};
 const oldRoof=roof2;roof2=function(b,X,Z,w,d,T,o,r){const top=oldRoof(b,X,Z,w,d,T,o,r);try{EDEM_CRAFT.roofRelief(b,X,Z,w,d,T,o)}catch(e){if(!EDEM_CRAFT.roofError){EDEM_CRAFT.roofError=true;console.warn('EDEM roof detail:',e)}}return top};
}
