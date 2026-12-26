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
  await page.route('**/__eva-test.html',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><html><body style="margin:0;background:#30343b"></body></html>'}));
  await page.goto(base+'/__eva-test.html');
  await page.addScriptTag({url:base+'/three.min.js'});
  await page.addScriptTag({content:`const T3=THREE,V3=(x=0,y=0,z=0)=>new T3.Vector3(x,y,z),PHONE=${mobile},G={f:{},fit:[0]},clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),sst=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)},sc=new T3.Scene(),cam=new T3.PerspectiveCamera(35,innerWidth/innerHeight,.01,20),rd={render(){}};
  let anFrame=()=>{},roof2=()=>{};`});
  for(const src of ['rkmat.js','real.js','edem-detail.js','edem-craft.js','edem-eva.js','edem-eva-finish.js','edem-eva-expression.js','edem-eva-hair.js','edem-eva-emotion.js'])await page.addScriptTag({url:base+'/'+src});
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
   window.evaView(0);return {named,verts,hairVertices:hair.geometry.attributes.position.count,hairTriangles:hair.geometry.index.count/3,programs:renderer.info.programs.length};
  });
  results.push({label,...result});
  for(const [angle,name,close] of [[0,'front',false],[Math.PI/2,'side',false],[Math.PI,'back',false],[.3,'portrait',true]]){await page.evaluate(([a,c])=>window.evaView(a,c),[angle,close]);await page.screenshot({path:'test-results/'+label+'-'+name+'.png'});}
  await page.close();
 }
}catch(e){errors.push(String(e.stack||e));}finally{await browser?.close();server.kill();await mkdir('test-results',{recursive:true});await writeFile('test-results/report.json',JSON.stringify({results,errors},null,2));console.log(JSON.stringify({results,errors},null,2));if(errors.length)process.exitCode=1;}
