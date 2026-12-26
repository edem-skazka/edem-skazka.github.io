/* EDEM Eva: coordinated blink morphs and bounded gaze, using the original rig. */
const EDEM_EVA_EXPRESSION=(()=>{
 const enabled=new URLSearchParams(location.search).get('art')!=='0';
 const states=new WeakMap(),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
 function blink(t){if(t<0||t>=.255)return 0;const k=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};return t<.085?k(t/.085):1-k((t-.085)/.170)}
 function eyeBehavior(a,dt,idle,aim){
 const t=a.clock;
 while(t>a.next+.255){
  if(!a.second&&++a.count%5===0){a.second=true;a.next+=.34}
  else{a.second=false;a.next=t+2.4+2.1*(.5+.5*Math.sin(a.count*2.399963))}
 }
 if(t>=a.lookAt){a.lookStep++;const q=a.lookStep*2.399963;
  a.targetX=.075*Math.sin(q)+.022*Math.sin(q*2.7);
  a.targetY=.038*Math.cos(q*1.17);
  a.lookAt=t+.65+1.25*(.5+.5*Math.sin(q*.71));
 }
 const k=1-Math.exp(-dt*(idle?15:12));
 a.x+=((aim+(idle?a.targetX:0))-a.x)*k;
 a.y+=((idle?a.targetY:0)-a.y)*k;
 return blink(t-a.next);
}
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
  states.set(root,{targets,gaze,t:null,next:2.8,clock:0,x:0,y:0,yaw:null,count:0,second:false,lookAt:0,lookStep:0,targetX:0,targetY:0,headQ:new T3.Quaternion(),headE:new T3.Euler()});
 }
 function tick(m,h,i,time,active){
  if(!enabled||!m||!m.root)return;
  const a=states.get(m.root);if(!a)return;
  const dt=a.t===null?0:clamp(time-a.t,0,.1);a.t=time;a.clock+=dt;
  const t=a.clock;
  const yaw=Number.isFinite(h.yaw)?h.yaw:0,dy=a.yaw===null?0:Math.atan2(Math.sin(yaw-a.yaw),Math.cos(yaw-a.yaw));a.yaw=yaw;
  const speed=Math.hypot(h.v?.x||0,h.v?.z||0),idle=active&&speed<.45,aim=active?clamp(dy/Math.max(dt,.016)*.035,-.13,.13):0;
  const close=eyeBehavior(a,dt,idle,aim);for(const mesh of a.targets)mesh.morphTargetInfluences[0]=close;a.gaze.value.set(a.x,a.y);
  if(idle&&m.bones?.head){a.headE.set(-a.y*.40,a.x*.32,.012*Math.sin(t*.76));a.headQ.setFromEuler(a.headE);m.bones.head.quaternion.multiply(a.headQ)}
 }
 return {enabled,prepare,tick,blink,states};
})();
