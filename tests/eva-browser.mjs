import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
const server=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1'],{stdio:'ignore'});
const base='http://127.0.0.1:8765';
let browser,errors=[],results=[];
try{
 for(let i=0;i<50;i++){try{if((await fetch(base)).ok)break}catch{} await new Promise(r=>setTimeout(r,200))}
 await mkdir('test-results',{recursive:true});
 browser=await chromium.launch({headless:true,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 for(const mobile of [false,true]){
  const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1000,height:800},isMobile:mobile,hasTouch:mobile});
  const label=mobile?'mobile':'desktop';
  page.on('pageerror',e=>errors.push(label+': '+e.message));
  page.on('console',m=>{if(m.type()==='error'||m.type()==='warning'&&/Eva |EDEM (hero art|face|secondary motion)|THREE.WebGLProgram/.test(m.text()))errors.push(label+': '+m.text())});
  await page.route('**/__eva-test.html',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"></head><body style="margin:0;background:#30343b"></body></html>'}));
  await page.goto(base+'/__eva-test.html');
  await page.addScriptTag({url:base+'/three.min.js'});
  await page.addScriptTag({content:`const T3=THREE,V3=(x=0,y=0,z=0)=>new T3.Vector3(x,y,z),PHONE=${mobile},G={f:{},fit:[0]},clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),sst=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)},sc=new T3.Scene(),cam=new T3.PerspectiveCamera(35,innerWidth/innerHeight,.01,20),rd={render(){}};
  const anSpecial=()=>false;let anFrame=()=>{},roof2=()=>{};`});
  for(const src of ['rkmat.js','real.js','edem-detail.js','edem-craft.js','edem-eva.js','edem-eva-finish.js','edem-eva-expression.js','edem-eva-hair.js','edem-eva-motion.js','edem-eva-emotion.js'])await page.addScriptTag({url:base+'/'+src});
  const result=await page.evaluate(async()=>{
   const m=await rhLoad('eva',1);
   sc.add(m.root);sc.background=new T3.Color('#363c46');sc.add(new T3.HemisphereLight('#ffffff','#675747',2.0));
   const light=new T3.DirectionalLight('#fff0dc',3.2);light.position.set(3,5,4);sc.add(light);
   const renderer=new T3.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
   renderer.debug.checkShaderErrors=true;renderer.setSize(innerWidth,innerHeight);renderer.toneMapping=T3.ACESFilmicToneMapping;document.body.append(renderer.domElement);
   const named={};m.root.traverse(o=>{if(o.isMesh)named[o.name]=(named[o.name]||0)+1;});
   const hair=m.root.children.find(o=>o.name==='hair');
   if(!named['Eva blue embroidered vest']||!named['Eva golden headband']||!named['Eva headband studs'])throw Error('Reference geometry missing: '+JSON.stringify(named));
   let verts=0;m.root.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++)if(![p.getX(i),p.getY(i),p.getZ(i)].every(Number.isFinite))throw Error('Nonfinite position: '+o.name);verts+=p.count;});
   window.evaView=(angle,close=false)=>{const y=close?1.03:.59,d=close?.62:2.35;cam.position.set(Math.sin(angle)*d,y,Math.cos(angle)*d);cam.lookAt(0,y,0);renderer.render(sc,cam)};
   const skin=m.root.children.find(o=>o.name==='skin');if(skin.geometry.index.count!==84000)throw Error('Face subdivision missing');const prevSkin=skin.material.onBeforeCompile;let skinPatch=false;
   skin.material.onBeforeCompile=function(shader,r){prevSkin.call(this,shader,r);skinPatch=shader.fragmentShader.includes('evWarm')&&shader.fragmentShader.includes('evProtect')&&shader.fragmentShader.includes('*.000045+')};
   window.evaView(0);
   if(!skinPatch)throw Error('Eva skin shader enhancement missing');
   const hairState=EDEM_EVA_HAIR.states.get(hair),expr=EDEM_EVA_EXPRESSION.states.get(m.root),emotion=EDEM_EVA_EMOTION.states.get(m.root);
   if(!hairState||!expr||!emotion||!expr.targets.length||!emotion.targets.length)throw Error('Eva animation state missing');
   let skinVertices=0;
   m.root.traverse(o=>{
    if(!o.isSkinnedMesh)return;
    const si=o.geometry.attributes.skinIndex,sw=o.geometry.attributes.skinWeight;
    if(!si||!sw||si.count!==sw.count)throw Error('Invalid skin attributes: '+o.name);
    for(let i=0;i<sw.count;i++){
     const w=[sw.getX(i),sw.getY(i),sw.getZ(i),sw.getW(i)],b=[si.getX(i),si.getY(i),si.getZ(i),si.getW(i)],sum=w.reduce((a,x)=>a+x,0);
     if(w.some(x=>!Number.isFinite(x)||x<0)||b.some((x,j)=>w[j]>0&&(!Number.isInteger(x)||x<0||x>=o.skeleton.bones.length))||Math.abs(sum-1)>.035)throw Error('Invalid skin weights: '+o.name+' vertex '+i+' sum '+sum);
     skinVertices++;
    }
   });
   // The game resets the pose before applying the additive motion layer.
   G.st='play';
   const pose=Object.values(m.bones).map(b=>[b,b.quaternion.clone()]);
   const resetPose=()=>{for(const [b,q] of pose)b.quaternion.copy(q)};
   let maxTwist=0;
   const runner={v:{x:5,z:0},yaw:0};
   for(let i=0;i<90;i++){
    resetPose();
    EDEM_EVA_MOTION.apply(m,runner,0,{hop:true},{blend:1,ph:i/24},i/60);
    for(const [b] of pose)if(Math.abs(b.quaternion.lengthSq()-1)>.001||!Number.isFinite(b.quaternion.w))throw Error('Invalid pose');
    maxTwist=Math.max(maxTwist,m.bones.chest.quaternion.angleTo(pose.find(([b])=>b===m.bones.chest)[1]));
   }
   if(!(maxTwist>.02&&maxTwist<.2))throw Error('Unexpected chest rotation '+maxTwist);
   resetPose();
   EDEM_EVA_MOTION.apply(m,{...runner,air:true},0,{hop:true},{blend:1,ph:.25},1.5);
   if(pose.some(([b,q])=>!b.quaternion.equals(q)))throw Error('Special pose changed');
   let maxSway=0,maxBlink=0,maxSmile=0;
   for(let frame=0;frame<=360;frame++){
    const t=frame/60,h={yaw:Math.sin(t*1.6)*.7,v:{x:frame<180?0:2,z:0},vy:0,joy:frame>250?1:0};
    m.bones.head.rotation.set(0,Math.sin(t)*.2,0);
    m.bones.armL.rotation.x=Math.sin(t*3)*.5;
    m.bones.armR.rotation.x=-Math.sin(t*3)*.5;
    EDEM_EVA_HAIR.tick(m,h,t);
    EDEM_EVA_EXPRESSION.tick(m,h,0,t,true);
    EDEM_EVA_EMOTION.tick(m,h,t,'play');
    const sway=hairState.u.value;maxSway=Math.max(maxSway,Math.hypot(sway.x,sway.y));
    for(const o of expr.targets)maxBlink=Math.max(maxBlink,o.morphTargetInfluences[0]);
    maxSmile=Math.max(maxSmile,emotion.weights[0]);
    if(![sway.x,sway.y,sway.z,...emotion.weights].every(Number.isFinite))throw Error('Nonfinite animation');
    if(frame%60===0)renderer.render(sc,cam);
   }
   if(maxSway<=0||maxSway>.065||maxBlink<.5||maxSmile<.5)throw Error('Animation response missing');
   m.bones.head.rotation.set(0,0,0);m.bones.armL.rotation.set(0,0,0);m.bones.armR.rotation.set(0,0,0);
   hairState.u.value.set(0,0,0);for(const o of expr.targets)o.morphTargetInfluences[0]=0;
   for(const {m:o,added} of emotion.targets)for(const a of added)o.morphTargetInfluences[a.index]=0;
   window.evaView(0);return {named,verts,skinPatch,skinVertices,hairVertices:hair.geometry.attributes.position.count,hairTriangles:hair.geometry.index.count/3,programs:renderer.info.programs.length,animation:{frames:361,maxTwist,maxSway,maxBlink,maxSmile}};
  });
  results.push({label,...result});
  for(const [angle,name,close] of [[0,'front',false],[Math.PI/2,'side',false],[Math.PI,'back',false],[.3,'portrait',true]]){await page.evaluate(([a,c])=>window.evaView(a,c),[angle,close]);await page.screenshot({path:'test-results/'+label+'-'+name+'.png'});}
  await page.close();
 }
}catch(e){errors.push(String(e.stack||e));}finally{await browser?.close();server.kill();await mkdir('test-results',{recursive:true});await writeFile('test-results/report.json',JSON.stringify({results,errors},null,2));console.log(JSON.stringify({results,errors},null,2));if(errors.length)process.exitCode=1;}
