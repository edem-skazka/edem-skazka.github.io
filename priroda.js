// ---------- живая природа: ветер, опавшая листва, цветы, пух, роса, дымка, пыль, дым и пар ----------
const PRD={wx:1,wz:0,ws:.5,gust:0,t:-1,lf:null,fl:null,pf:null,dw:null,mist:[],puff:[],pi:0,er:0,se:-1,h:[]};
const PRW={value:new T3.Vector4(1,0,.5,0)};
function prCan(n,draw){const c=document.createElement('canvas');c.width=c.height=n;draw(c.getContext('2d'),n);const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;t.anisotropy=4;return t}
const prSoft=prCan(128,(x,n)=>{for(let i=0;i<34;i++){const a=i*2.4,r=(i%7)*5,X=64+Math.cos(a)*r,Y=64+Math.sin(a)*r*.6,R_=18+(i*7)%24,g=x.createRadialGradient(X,Y,1,X,Y,R_);g.addColorStop(0,'rgba(255,255,255,.34)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,n,n)}});
const prW=(v,c,S_)=>c+((((v-c)+S_/2)%S_)+S_)%S_-S_/2;   // перенос в окно вокруг героя
const prGround=(x,z)=>{const y=HT(x,z);return y<WL+.12||y>30?null:y};
const prBare=(x,z,d)=>rD(x,z)<d||trkD(x,z)<d;
// --- опавшие листья: каждый лежит отдельно, шевелится, взлетает от ветра и из-под ног ---
function prLeaves(){const N=PHONE?900:2200,p=[],uv=[],ix=[];
 for(let j=0;j<=4;j++){const v=j/4;for(let i=0;i<=2;i++){const u=i/2-.5,w=Math.sin(Math.min(.98,v*.94+.04)*Math.PI)**.8;p.push(u*.085*w,(u*u*4)*.014*w+Math.sin(v*3.1)*.008,(v-.5)*.14);uv.push(i/2,v);if(i<2&&j<4){const o=j*3+i;ix.push(o,o+3,o+1,o+1,o+3,o+4)}}}
 const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(p,3));g.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
 const map=prCan(128,(x,n)=>{x.fillStyle='#e8e8e8';x.beginPath();x.moveTo(64,2);x.bezierCurveTo(112,24,128,76,66,124);x.lineTo(62,124);x.bezierCurveTo(0,76,16,24,64,2);x.fill();x.strokeStyle='#8a8a8a';x.lineWidth=3;x.beginPath();x.moveTo(64,6);x.lineTo(64,127);x.stroke();x.lineWidth=1.6;for(let i=0;i<6;i++){const y=26+i*15;for(const s of[-1,1]){x.beginPath();x.moveTo(64,y+10);x.quadraticCurveTo(64+s*20,y+2,64+s*38,y-8);x.stroke()}}for(let i=0;i<90;i++){x.fillStyle=`rgba(60,40,20,${(i%5)*.06})`;x.beginPath();x.arc(20+(i*37)%90,14+(i*53)%100,1+(i%3),0,7);x.fill()}});
 const m=new T3.MeshLambertMaterial({map,alphaTest:.4,side:2});m.defines={NOSNOW:1};
 m.onBeforeCompile=s=>{s.uniforms.uT=UT;s.uniforms.uW=PRW;s.vertexShader='uniform float uT;uniform vec4 uW;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;\n#ifdef USE_INSTANCING\nfloat ph=instanceMatrix[3].x*3.1+instanceMatrix[3].z*2.3;transformed.y+=max(0.,position.z)*max(0.,sin(uT*7.+ph))*uW.z*uW.z*(.35+uW.w);\n#endif')};
 const I=new T3.InstancedMesh(g,m,N);I.frustumCulled=false;I.receiveShadow=true;sc.add(I);const L=[];
 for(let i=0;i<N;i++){L.push({x:1e5+Math.random()*30,z:1e5+Math.random()*30,y:0,h:0,vx:0,vz:0,vy:0,a:Math.random()*6.28,rx:0,rz:0,s:.9+Math.random()*.9,air:0,on:0,k:Math.random(),cl:0});I.setColorAt(i,cq.set('#888'))}
 return{I,L,N,S:PHONE?26:34}}
const PRCOL=[['#8a9a3a','#a8a83a','#f4c8d8','#f8e8ec','#7a8a32'],['#6a8a2a','#8a9a30','#a8982c','#587a24','#96803a'],['#d8781c','#c8401a','#e0a828','#8a4a1c','#b85a14'],['#8a6a44','#6a5034','#a8885a','#5a4428','#78603c']];
function prLeafColors(){const P=PRD.lf,C_=PRCOL[SE.k|0]||PRCOL[1];for(let i=0;i<P.N;i++)P.I.setColorAt(i,cq.set(C_[i%C_.length]));P.I.instanceColor.needsUpdate=true}
function prPlace(l){let x=l.x,z=l.z;if(l.k<.62){const cx=Math.round(x/3.2)*3.2,cz=Math.round(z/3.2)*3.2,q=Math.sin(cx*12.9+cz*78.2)*43758.5;if(q-Math.floor(q)<.55){x=cx+(x-cx)*.5;z=cz+(z-cz)*.5}}
 const y=prGround(x,z);l.on=y!==null&&!(prBare(x,z,1.2)&&l.k<.8);l.x=x;l.z=z;l.y=y||0;l.h=0;l.air=0;l.vx=l.vz=l.vy=0;l.rx=(Math.random()-.5)*.35;l.rz=(Math.random()-.5)*.35}
function prPut(P,i){const l=P.L[i];DM.position.set(l.x,l.y+l.h+.03+l.k*l.k*.13,l.z);DM.rotation.set(l.rx,l.a,l.rz);DM.scale.setScalar(l.on?l.s:0);DM.updateMatrix();P.I.setMatrixAt(i,DM.matrix)}
function prLeafTick(dt,t,f,movers){const P=PRD.lf,S_=P.S;let ch=0,budget=70;
 for(let i=0;i<P.N;i++){const l=P.L[i];let d=0;
  if(Math.abs(l.x-f.x)>S_/2+2||Math.abs(l.z-f.z)>S_/2+2){if(budget--<=0)continue;if(l.x>9e4){l.x=f.x+(Math.random()-.5)*S_;l.z=f.z+(Math.random()-.5)*S_}else{l.x=prW(l.x,f.x,S_);l.z=prW(l.z,f.z,S_)}prPlace(l);d=1}
  else if(l.on){
   for(const q of movers){const dx=l.x-q.x,dz=l.z-q.z,r2=dx*dx+dz*dz;if(r2<q.r*q.r&&l.h<.3&&Math.abs(q.y-l.y)<1.6){const r=Math.sqrt(r2)||1;l.air=1;l.vx=dx/r*(.6+Math.random())+q.vx*.35;l.vz=dz/r*(.6+Math.random())+q.vz*.35;l.vy=.8+Math.random()*1.5}}
   if(!l.air&&PRD.gust>.25&&Math.random()<PRD.gust*dt*.09){l.air=1;l.vy=.35+Math.random()*1.1*PRD.gust;l.vx=PRD.wx*PRD.ws;l.vz=PRD.wz*PRD.ws}
   if(l.air){const W_=PRD.ws*(1+PRD.gust*2.2),k=Math.min(1,dt*1.6);l.vx+=(PRD.wx*W_-l.vx)*k*(l.h>.05?1:.3);l.vz+=(PRD.wz*W_-l.vz)*k*(l.h>.05?1:.3);l.vy-=dt*(2.2+l.k);if(l.vy<-.55)l.vy=-.55;l.vx+=Math.sin(t*5+i)*dt*.9;l.vz+=Math.cos(t*4.3+i*1.7)*dt*.9;l.x+=l.vx*dt;l.z+=l.vz*dt;l.h+=l.vy*dt;l.a+=dt*(2+l.k*4);l.rx=Math.sin(t*6+i)*1.1;l.rz=Math.cos(t*5+i*2)*1.1;d=1;
    if(l.h<=0){const y=prGround(l.x,l.z);if(y===null){l.on=0}else{l.y=y}l.h=0;l.air=0;l.rx=(Math.random()-.5)*.35;l.rz=(Math.random()-.5)*.35}}}
  if(d){prPut(P,i);ch=1}}
 if(ch)P.I.instanceMatrix.needsUpdate=true}
// --- цветы: стебель, листочки и лепестки, качаются на ветру ---
function prFlowers(){const p=[],c=[],pt=[],ix=[],V=(x,y,z,col,q)=>{p.push(x,y,z);const k=cq.set(col);c.push(k.r,k.g,k.b);pt.push(q);return p.length/3-1},tri=(a,b,d)=>ix.push(a,b,d);
 const stem=(ox,oz,H,lean,head)=>{let prev=null;for(let j=0;j<=4;j++){const u=j/4,x=ox+lean*u*u,y=H*u,a=V(x-.006,y,oz,'#3f6a1e',0),b=V(x+.006,y,oz,'#5a8a2a',0),d=V(x,y,oz+.008,'#4a7a24',0);if(prev){tri(prev[0],prev[1],b);tri(prev[0],b,a);tri(prev[1],prev[2],d);tri(prev[1],d,b);tri(prev[2],prev[0],a);tri(prev[2],a,d)}prev=[a,b,d]}
  const X=ox+lean;for(const[s,h]of[[1,.3],[-1,.48]]){const bx=ox+lean*h*h,by=H*h,a=V(bx,by,oz,'#4a7a22',0),m=V(bx+s*.045,by+.03,oz+.018,'#6a9a30',0),n=V(bx+s*.045,by+.03,oz-.018,'#5a8a28',0),e=V(bx+s*.095,by+.022,oz,'#7aa838',0);tri(a,m,e);tri(a,e,n)}
  if(head)for(let k=0;k<8;k++){const a=k*Math.PI/4+ox*9,o=V(X,H+.004,oz,'#d8d0c8',1),l=V(X+Math.cos(a-.33)*.042,H+.016,oz+Math.sin(a-.33)*.042,'#ffffff',1),m=V(X+Math.cos(a)*.066,H+.01,oz+Math.sin(a)*.066,'#f4f0f4',1),r=V(X+Math.cos(a+.33)*.042,H+.016,oz+Math.sin(a+.33)*.042,'#ffffff',1);tri(o,l,m);tri(o,m,r)}
  const top=V(X,H+.03,oz,'#ffd23a',0),ring=[];for(let k=0;k<6;k++)ring.push(V(X+Math.cos(k*1.047)*.018,H+.012,oz+Math.sin(k*1.047)*.018,'#e8a018',0));for(let k=0;k<6;k++)tri(top,ring[(k+1)%6],ring[k])};
 stem(0,0,.34,.03,1);stem(.075,.05,.25,.06,1);stem(-.06,.04,.19,-.04,1);
 const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(p,3));g.setAttribute('color',new T3.Float32BufferAttribute(c,3));g.setAttribute('pet',new T3.Float32BufferAttribute(pt,1));g.setIndex(ix);g.computeVertexNormals();
 const m=new T3.MeshLambertMaterial({vertexColors:true,side:2,emissive:'#181410'});m.defines={NOSNOW:1};
 m.onBeforeCompile=s=>{s.uniforms.uT=UT;s.uniforms.uW=PRW;s.vertexShader='uniform float uT;uniform vec4 uW;attribute float pet;\n'+s.vertexShader.replace('#include <color_vertex>','vColor=color;\n#ifdef USE_INSTANCING_COLOR\nvColor*=mix(vec3(1.),instanceColor,pet);\n#endif').replace('#include <begin_vertex>','vec3 transformed=position;\n#ifdef USE_INSTANCING\nfloat ph=instanceMatrix[3].x*.45+instanceMatrix[3].z*.3;float h2=position.y*position.y;vec2 wd=uW.xy*(uW.z*(.9+.5*sin(uT*1.6+ph))+uW.w*(.8+.6*sin(uT*5.+ph*4.)))+vec2(sin(uT*2.7+ph*5.),cos(uT*2.2+ph*3.))*.18;\nmat3 prM=mat3(instanceMatrix);vec3 lw=vec3(dot(prM[0],vec3(wd.x,0.,wd.y)),0.,dot(prM[2],vec3(wd.x,0.,wd.y)))/max(.01,dot(prM[0],prM[0]));transformed.xz+=lw.xz*h2*1.1;transformed.y-=length(wd)*h2*.22;\n#endif')};
 const N=PHONE?520:1300,I=new T3.InstancedMesh(g,m,N);I.frustumCulled=false;I.receiveShadow=true;sc.add(I);for(let i=0;i<N;i++)I.setColorAt(i,cq.set(['#ffffff','#ff5a50','#ffd23a','#8a78e8','#ff8ac0','#6aa8ff','#ffffff'][i%7]));
 const L=[];for(let i=0;i<N;i++)L.push({x:1e5,z:1e5,s:.7+Math.random()*.7,a:Math.random()*6.28,k:Math.random()});return{I,L,N,S:PHONE?40:52}}
const prN=(x,z)=>Math.sin(x*.19+Math.sin(z*.13)*2)+Math.sin(z*.23+x*.07)+Math.sin((x+z)*.11);
function prFlowerTick(f){const P=PRD.fl,S_=P.S;let ch=0,budget=110;
 for(let i=0;i<P.N;i++){const l=P.L[i];if(Math.abs(l.x-f.x)<=S_/2+2&&Math.abs(l.z-f.z)<=S_/2+2)continue;if(budget--<=0)break;
  if(l.x>9e4){l.x=f.x+(Math.random()-.5)*S_;l.z=f.z+(Math.random()-.5)*S_}else{l.x=prW(l.x,f.x,S_);l.z=prW(l.z,f.z,S_)}
  let x=l.x,z=l.z;for(let k=0;k<3&&prN(x,z)<.5;k++){x+=(Math.random()-.5)*7;z+=(Math.random()-.5)*7}
  const y=prGround(x,z),ok=y!==null&&y<16&&prN(x,z)>.25&&!prBare(x,z,1.7)&&!TWN.some(t=>Math.hypot(x-t.x,z-t.z)<t.R*.35);
  DM.position.set(x,(y||0)-.01,z);DM.rotation.set(0,l.a,0);DM.scale.setScalar(ok?l.s:0);DM.updateMatrix();P.I.setMatrixAt(i,DM.matrix);ch=1}
 if(ch)P.I.instanceMatrix.needsUpdate=true}
// --- пух одуванчиков и пыльца летят по ветру; роса блестит в траве ---
function prFluff(){const N=PHONE?110:260,o=new Float32Array(N*3);for(let i=0;i<N*3;i++)o[i]=Math.random();const g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(o,3));
 const map=prCan(64,x=>{x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=1.6;for(let i=0;i<14;i++){const a=i*.449;x.beginPath();x.moveTo(32,32);x.lineTo(32+Math.cos(a)*27,32+Math.sin(a)*27);x.stroke()}const G_=x.createRadialGradient(32,32,1,32,32,12);G_.addColorStop(0,'#fff');G_.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=G_;x.fillRect(0,0,64,64)});
 const u={map:{value:map},uT:UT,uC:{value:V3()},uD:{value:new T3.Vector2()},uA:{value:1},uH:{value:innerHeight}};
 const P=new T3.Points(g,new T3.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,vertexShader:'uniform float uT,uH;uniform vec3 uC;uniform vec2 uD;varying float a;void main(){vec3 q=position*vec3(30.,3.4,30.);q.xz+=uD*(.7+position.y*.6);q.x=mod(q.x-uC.x+15.,30.)-15.+uC.x+sin(uT*.9+position.z*40.)*.35;q.z=mod(q.z-uC.z+15.,30.)-15.+uC.z+cos(uT*.7+position.x*40.)*.35;q.y=uC.y+.15+q.y+sin(uT*.6+position.x*25.)*.35;vec4 m=viewMatrix*vec4(q,1.);a=smoothstep(16.,9.,-m.z)*smoothstep(.6,2.,-m.z);gl_PointSize=uH*.055*(.5+position.z)/max(1.,-m.z);gl_Position=projectionMatrix*m;}',fragmentShader:'uniform sampler2D map;uniform float uA;varying float a;void main(){vec4 c=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vec3(1.,.99,.94),c.a*a*uA);}'}));P.frustumCulled=false;sc.add(P);return{P,u}}
function prDew(){const N=PHONE?260:640,p=new Float32Array(N*3),k=new Float32Array(N);for(let i=0;i<N;i++){k[i]=Math.random();p[3*i]=1e5}const g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(p,3));g.setAttribute('k',new T3.BufferAttribute(k,1));
 const u={uT:UT,uA:{value:1},uH:{value:innerHeight}};const P=new T3.Points(g,new T3.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:2,vertexShader:'attribute float k;uniform float uT,uH;varying float a;void main(){vec4 m=viewMatrix*vec4(position,1.);float tw=pow(max(0.,sin(uT*(1.1+k*1.7)+k*60.+(m.x+m.z)*2.)),10.);a=(.18+tw*1.3)*smoothstep(14.,5.,-m.z);gl_PointSize=uH*(.009+.016*tw)/max(.7,-m.z);gl_Position=projectionMatrix*m;}',fragmentShader:'uniform float uA;varying float a;void main(){vec2 q=gl_PointCoord-.5;float d=max(0.,1.-length(q)*2.),s=max(0.,1.-abs(q.x*q.y)*90.)*max(0.,1.-length(q)*2.);gl_FragColor=vec4(.75,.9,1.,(d*d+s*.6)*a*uA);}'}));P.frustumCulled=false;sc.add(P);return{P,g,N,S:18}}
function prDewTick(f){const D=PRD.dw,a=D.g.attributes.position.array,S_=D.S;let ch=0,budget=60;for(let i=0;i<D.N;i++){let x=a[3*i],z=a[3*i+2];if(Math.abs(x-f.x)<=S_/2+1&&Math.abs(z-f.z)<=S_/2+1)continue;if(budget--<=0)break;if(x>9e4){x=f.x+(Math.random()-.5)*S_;z=f.z+(Math.random()-.5)*S_}else{x=prW(x,f.x,S_);z=prW(z,f.z,S_)}const y=prGround(x,z);a[3*i]=x;a[3*i+2]=z;a[3*i+1]=y===null||prBare(x,z,1.4)?-50:y+.07+Math.random()*.2;ch=1}if(ch)D.g.attributes.position.needsUpdate=true}
// --- дымка и туман стелются по низинам и над водой ---
function prSprite(col,o){const s=new T3.Sprite(new T3.SpriteMaterial({map:prSoft,color:col,transparent:true,opacity:o,depthWrite:false}));s.renderOrder=3;sc.add(s);return s}
function prMistTick(dt,t,f){const se=SE.k|0,base=NGT>.3?.46:se===2?.4:se===0?.3:se===3?.32:.2;
 for(const m of PRD.mist){if(Math.abs(m.x-f.x)>46||Math.abs(m.z-f.z)>46){let x,z,y,best=1e9;for(let k=0;k<7;k++){const a=Math.random()*6.28,r=10+Math.random()*34,X=f.x+Math.sin(a)*r,Z=f.z+Math.cos(a)*r,Y=HT(X,Z);if(Y<best){best=Y;x=X;z=Z;y=Y}}m.x=x;m.z=z;m.y=Math.max(WL,y);m.water=y<WL;m.a=0}
  m.x+=PRD.wx*PRD.ws*dt*.6;m.z+=PRD.wz*PRD.ws*dt*.6;m.a=Math.min(1,m.a+dt*.25);const d=Math.hypot(m.x-cam.position.x,m.z-cam.position.z);
  m.s.position.set(m.x,m.y+.95+Math.sin(t*.2+m.k*9)*.18,m.z);m.s.scale.set(11+m.k*9,2.6+m.k*1.8,1);m.s.material.opacity=base*(m.water?1.7:1)*m.a*Math.min(1,Math.max(0,(d-6)/10))*(.75+.25*Math.sin(t*.35+m.k*17));m.s.material.color.setRGB(1,1,1).multiplyScalar(1-.72*NGT)}}
// --- клубы: пыль из-под ног, дым из горна и костра, пар ---
function prPuff(x,y,z,o){const q=PRD.puff[PRD.pi=(PRD.pi+1)%PRD.puff.length];q.t=0;q.T=o.T;q.s0=o.s0;q.s1=o.s1;q.o=o.o;q.vy=o.vy;q.w=o.w;q.vx=(Math.random()-.5)*o.j;q.vz=(Math.random()-.5)*o.j;q.s.position.set(x,y,z);q.s.material.color.set(o.c);q.s.material.rotation=Math.random()*6.28;q.s.visible=true}
function prPuffTick(dt){for(const q of PRD.puff){if(!q.s.visible)continue;q.t+=dt;const k=q.t/q.T;if(k>=1){q.s.visible=false;continue}const p=q.s.position;p.x+=(q.vx+PRD.wx*PRD.ws*q.w*k)*dt;p.z+=(q.vz+PRD.wz*PRD.ws*q.w*k)*dt;p.y+=q.vy*dt*(1-k*.5);q.s.scale.setScalar(q.s0+(q.s1-q.s0)*Math.sqrt(k));q.s.material.opacity=q.o*Math.min(1,k*7)*(1-k)}}
const PRSRC=[[12.4,3.4,12.35,'smoke'],[1.5,.5,-366,'smoke'],[8.4,1.05,15.2,'steam'],[0,1.2,24,'steam']];
function prSources(dt,f){for(const[x,h,z,k]of PRSRC){if(Math.hypot(x-f.x,z-f.z)>60)continue;if(Math.random()>dt*(k==='smoke'?6:3))continue;const y=HT(x,z)+h;
  if(k==='smoke')prPuff(x,y,z,{T:4.5,s0:.25,s1:2.2,o:.34,vy:.75,w:1.6,j:.2,c:NGT>.3?'#4a4c56':'#a8a6a4'});else if(NGT>.3||(SE.k|0)===3)prPuff(x,y,z,{T:2.6,s0:.15,s1:.9,o:.28,vy:.4,w:.6,j:.15,c:'#e8f0f4'})}
 const se=SE.k|0;if((NGT>.3||se===3||se===2)&&Math.random()<dt*5){const a=Math.random()*6.28,r=5+Math.random()*20,x=f.x+Math.sin(a)*r,z=f.z+Math.cos(a)*r;if(HT(x,z)<WL-.15)prPuff(x,WL+.15,z,{T:4,s0:.5,s1:2.6,o:NGT>.3?.14:.24,vy:.22,w:.8,j:.2,c:NGT>.3?'#8a96a8':'#f0f6fa'})}}
function prInit(){PRD.lf=prLeaves();PRD.fl=prFlowers();PRD.pf=prFluff();PRD.dw=prDew();
 for(let i=0;i<(PHONE?16:30);i++)PRD.mist.push({s:prSprite('#ffffff',0),x:1e5,z:1e5,y:0,k:Math.random(),a:0});
 for(let i=0;i<(PHONE?54:100);i++){const s=prSprite('#ffffff',0);s.visible=false;PRD.puff.push({s,t:0,T:1})}}
function prTick(t,f){if(!PRD.lf)prInit();const dt=PRD.t<0?.033:Math.min(.08,Math.max(0,t-PRD.t));PRD.t=t;
 const show=!(HOME.in||G.room||G.uw)&&f.y<45,se=SE.k|0;
 PRD.lf.I.visible=show;PRD.fl.I.visible=show&&se!==3;PRD.pf.P.visible=show&&se<2;PRD.dw.P.visible=show&&se!==3;
 for(const m of PRD.mist)m.s.visible=show;if(!show){for(const q of PRD.puff)q.s.visible=false;return}
 // ветер: медленно меняет направление, налетает порывами
 const a=.6+Math.sin(t*.021)*1.4+Math.sin(t*.057)*.5,g=Math.max(0,Math.sin(t*.37)+Math.sin(t*.91)*.6-.55)/1.05;PRD.wx=Math.sin(a);PRD.wz=Math.cos(a);PRD.gust+=(g-PRD.gust)*Math.min(1,dt*2.5);PRD.ws=(WE.k==='clear'?.55:1.1)+.25*Math.sin(t*.13);PRW.value.set(PRD.wx,PRD.wz,PRD.ws,PRD.gust);
 if(PRD.se!==se){PRD.se=se;prLeafColors()}
 // кто бежит или едет — поднимает листья и пыль
 const movers=[];hero.forEach((h,i)=>{const o=PRD.h[i]||(PRD.h[i]={x:h.p.x,z:h.p.z,d:0});const vx=(h.p.x-o.x)/(dt||1),vz=(h.p.z-o.z)/(dt||1),v=Math.hypot(vx,vz),step_=Math.hypot(h.p.x-o.x,h.p.z-o.z);o.x=h.p.x;o.z=h.p.z;if(h.g.visible===false||v<.6||v>40)return;
  movers.push({x:h.p.x,z:h.p.z,y:h.p.y,vx,vz,r:G.car?1.9:.75});o.d+=step_;const gy=HT(h.p.x,h.p.z);
  if(o.d>(G.car?.8:1.1)&&v>2.2&&h.p.y-gy<.35&&gy>WL+.1){o.d=0;const dry=prBare(h.p.x,h.p.z,.6)&&rD(h.p.x,h.p.z)>=0;prPuff(h.p.x-vx/v*.3,gy+.12,h.p.z-vz/v*.3,{T:1.2,s0:.2,s1:G.car?2:1,o:se===3?.55:dry?.55:.28,vy:.35,w:.7,j:.7,c:se===3?'#f4f8ff':NGT>.3?'#4a4238':'#b8a07a'})}});
 // порыв иногда поднимает пыльный вихорёк на дороге
 if(PRD.gust>.5&&se!==3&&Math.random()<dt*6){const x=f.x+(Math.random()-.5)*26,z=f.z+(Math.random()-.5)*26,y=prGround(x,z);if(y!==null&&prBare(x,z,1.2))prPuff(x,y+.15,z,{T:2,s0:.3,s1:1.7,o:.3,vy:.3,w:2.6,j:.6,c:NGT>.3?'#4a4238':'#c0a880'})}
 prLeafTick(dt,t,f,movers);if(se!==3){prFlowerTick(f);prDewTick(f)}
 const U=PRD.pf.u;U.uC.value.set(f.x,HT(f.x,f.z),f.z);U.uD.value.x+=PRD.wx*PRD.ws*(1+PRD.gust*1.6)*dt;U.uD.value.y+=PRD.wz*PRD.ws*(1+PRD.gust*1.6)*dt;U.uA.value=se===0?1:.7*(1-NGT);U.uH.value=rd.domElement.height;
 PRD.dw.P.material.uniforms.uA.value=NGT>.3?.55:se===0?1:.8;PRD.dw.P.material.uniforms.uH.value=rd.domElement.height;
 prMistTick(dt,t,f);prSources(dt,f);prPuffTick(dt)}
{const w0=worldTick;worldTick=function(t,f){w0(t,f);try{if(!window.ETV)prTick(t,f)}catch(e){if(!PRD.er){PRD.er=String(e.stack||e);console.warn('природа',e)}}}}
