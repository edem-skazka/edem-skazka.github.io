/* EDEM Eva: coordinated blink morphs and bounded gaze, using the original rig. */
const EDEM_EVA_EXPRESSION=(()=>{
 const enabled=new URLSearchParams(location.search).get('art')!=='0';
 const states=new WeakMap(),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
 function blink(t){if(t<0||t>=.30)return 0;return t<.105?smooth(t/.105):1-smooth((t-.105)/.195)}
 function prepare(root,meta,age){
  if(!enabled||states.has(root)||!meta.eyes||meta.eyes.length!==2)return;
  const eyes=meta.eyes,sep=Math.abs(eyes[0][0]-eyes[1][0]);if(!Number.isFinite(sep)||sep<.01)return;
  const deform=typeof EDEM_EVA!=='undefined'&&EDEM_EVA.enabled?EDEM_EVA.sculpt(meta,age,'skin'):(x,y,z)=>[x,y,z];
  const centers=eyes.map(c=>deform(...c)),targets=[],gaze={value:new T3.Vector2()},materials=new Set();
  root.traverse(m=>{
   if(!['skin','lash','eyeL','eyeR'].includes(m.name)||!m.isMesh||!m.geometry)return;
   const g=m.geometry,p=g.attributes.position;if(!p||g.morphAttributes.position?.length)return;
   const local=m.name==='eyeL'||m.name==='eyeR',idx=m.name==='eyeL'?0:1,offset=local?eyes[idx]:[0,0,0],delta=new Float32Array(p.count*3);
   let changed=0;
   for(let i=0;i<p.count;i++){
    const x=p.getX(i)+offset[0],y=p.getY(i)+offset[1],z=p.getZ(i)+offset[2];
    const c=local?centers[idx]:centers[Math.abs(x-centers[0][0])<Math.abs(x-centers[1][0])?0:1];
    const dx=(x-c[0])/sep,dy=(y-c[1])/sep,dz=(z-c[2])/sep;
    let w=local?1:(1-smooth((Math.abs(dx)-.26)/.19))*(1-smooth((Math.abs(dy)-.30)/.14))*smooth((dz+.12)/.22)*(1-smooth((dz-.43)/.22));
    if(w<.0001)continue;
    const line=c[1]-sep*.035,dy0=(line-y)*(local?.96:.92)*w;
    delta[i*3+1]=dy0;changed++;
   }
   if(changed){const a=new T3.BufferAttribute(delta,3);a.name='Eva blink';g.morphAttributes.position=[a];g.morphTargetsRelative=true;m.updateMorphTargets();targets.push(m)}
   if(local&&!materials.has(m.material)){
    const mat=m.material,prev=mat.onBeforeCompile,oldKey=mat.customProgramCacheKey.bind(mat);materials.add(mat);
    mat.onBeforeCompile=function(s,r){prev.call(this,s,r);const marker='vec3 d=normalize(vO);';if(!s.fragmentShader.includes(marker))return;s.uniforms.evGaze=gaze;s.fragmentShader='uniform vec2 evGaze;\n'+s.fragmentShader.replace(marker,marker+'\nfloat eyc=cos(evGaze.x),eys=sin(evGaze.x),epc=cos(evGaze.y),eps=sin(evGaze.y);d=vec3(eyc*d.x-eys*d.z,d.y,eys*d.x+eyc*d.z);d=vec3(d.x,epc*d.y-eps*d.z,eps*d.y+epc*d.z);');};
    mat.customProgramCacheKey=()=>oldKey()+'-eva-gaze';
   }
  });
  states.set(root,{targets,gaze,t:null,next:2.8,clock:0,x:0,y:0,yaw:null});
 }
 function tick(m,h,i,time,active){
  if(!enabled||!m||!m.root)return;
  const a=states.get(m.root);if(!a)return;
  const dt=a.t===null?0:clamp(time-a.t,0,.1);a.t=time;a.clock+=dt;
  const t=a.clock;if(t>a.next+.30)a.next=t+2.5+1.8*(.5+.5*Math.sin(t*1.73));
  const close=blink(t-a.next);for(const mesh of a.targets)mesh.morphTargetInfluences[0]=close;
  const yaw=Number.isFinite(h.yaw)?h.yaw:0,dy=a.yaw===null?0:Math.atan2(Math.sin(yaw-a.yaw),Math.cos(yaw-a.yaw));a.yaw=yaw;
  const speed=Math.hypot(h.v?.x||0,h.v?.z||0),idle=active&&speed<.45,aim=active?clamp(dy/Math.max(dt,.016)*.035,-.13,.13):0;
  const x=aim+(idle?.075*Math.sin(t*.91)+.035*Math.sin(t*1.63):0),y=idle?.045*Math.sin(t*.67):0,k=1-Math.exp(-dt*12);
  a.x+=(x-a.x)*k;a.y+=(y-a.y)*k;a.gaze.value.set(a.x,a.y);
  if(idle&&m.bones?.head){const q=new T3.Quaternion().setFromEuler(new T3.Euler(-a.y*.40,a.x*.32,.012*Math.sin(t*.76)));m.bones.head.quaternion.multiply(q)}
 }
 return {enabled,prepare,tick,blink,states};
})();
