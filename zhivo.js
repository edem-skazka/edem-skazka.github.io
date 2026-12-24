// ---------- живое небо: стаи птиц, бабочки, стрекозы, пчёлы, светлячки ----------
const ZHV={er:0,L:[],t:0};
for(const b of BF)sc.remove(b);
function zvTex(draw,w=128,h=128){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;t.anisotropy=4;return t}
// крыло бабочки (правое), тело у левого края
const zvWing=(c1,c2,dot_)=>zvTex(x=>{const path=()=>{x.beginPath();x.moveTo(4,62);x.bezierCurveTo(30,4,112,0,122,28);x.bezierCurveTo(128,54,80,62,66,66);x.bezierCurveTo(108,74,112,112,86,122);x.bezierCurveTo(52,128,22,96,4,70);x.closePath()};path();const g=x.createRadialGradient(8,64,4,40,64,110);g.addColorStop(0,c2);g.addColorStop(.75,c1);g.addColorStop(1,'#1d120c');x.fillStyle=g;x.fill();x.save();path();x.clip();x.strokeStyle='rgba(30,15,8,.75)';x.lineWidth=2.2;for(const[px,py]of[[118,14],[124,44],[92,58],[108,96],[84,120],[52,112]]){x.beginPath();x.moveTo(6,64);x.quadraticCurveTo(px*.45,(64+py)/2-8,px,py);x.stroke()}path();x.lineWidth=15;x.strokeStyle='#1d120c';x.stroke();x.fillStyle=dot_;for(const[px,py,r]of[[108,20,4],[116,36,3],[99,13,3],[94,112,3.5],[78,118,3],[104,100,2.5],[84,34,7]]){x.beginPath();x.arc(px,py,r,0,7);x.fill()}x.restore()});
// машущие крылья: вершины с aW=±1 поворачиваются вокруг оси тела
function zvMat(o,spd,amp,base){const m=new T3.MeshStandardMaterial(o);m.onBeforeCompile=s=>{m.defines.NOSNOW=1;s.uniforms.uT=UT;s.vertexShader='attribute float aW,aPh;uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 if(aW!=0.){float a=sin(uT*${spd}+aPh)*${amp}+${base};float r=abs(transformed.x);transformed.x*=cos(a);transformed.y+=r*sin(a);}`)};m.customProgramCacheKey=()=>'zv'+spd+amp+base;return m}
function zvGeo(tris){const p=[],u=[],w=[],col=[];for(const[pts,uv,wg,c]of tris)for(let i=0;i<3;i++){p.push(...pts[i]);u.push(...(uv?uv[i]:[0,0]));w.push(wg?Math.sign(pts[i][0])||Math.sign(pts[(i+1)%3][0]+pts[(i+2)%3][0]):0);const k=new T3.Color(c||'#fff');col.push(k.r,k.g,k.b)}const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(p,3));g.setAttribute('uv',new T3.Float32BufferAttribute(u,2));g.setAttribute('aW',new T3.Float32BufferAttribute(w,1));g.setAttribute('color',new T3.Float32BufferAttribute(col,3));g.computeVertexNormals();const n=g.attributes.normal;for(let i=0;i<n.count;i++)if(w[i]&&n.getY(i)<0)n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i));return g}
const zvFan=(poly,c,wg,sgn=1)=>{const T=[];for(let i=1;i<poly.length-1;i++)T.push([[poly[0],poly[i],poly[i+1]].map(q=>[q[0]*sgn,q[1],q[2]]),null,wg,c]);return T};
function zvInst(geo,mat,n){const g=geo.clone(),ph=new Float32Array(n);for(let i=0;i<n;i++)ph[i]=Math.random()*6.283;g.setAttribute('aPh',new T3.InstancedBufferAttribute(ph,1));const M=new T3.InstancedMesh(g,mat,n);M.instanceMatrix.setUsage(35048);M.frustumCulled=false;sc.add(M);return M}
const _zm=new T3.Matrix4(),_zq=new T3.Quaternion(),_ze=new T3.Euler(0,0,0,'YXZ'),_zs=V3(),_zp=V3();
function zvPut(M,i,x,y,z,yaw,pit,rol,s){_ze.set(pit,yaw,rol);_zq.setFromEuler(_ze);M.setMatrixAt(i,_zm.compose(_zp.set(x,y,z),_zq,_zs.set(s,s,s)))}
// птицы (нос смотрит в +z)
function zvBird(body,wing,tip){const T=[],N=10;const ring=[[.012,.37,.03],[.05,.32,.045],[.058,.27,.042],[.048,.22,.03],[.085,.11,.012],[.092,0,.006],[.068,-.13,.012],[.03,-.27,.018],[.006,-.36,.022]];
 const pt=(k,i)=>{const a=i/N*6.283,[r,z,y]=ring[k];return[C(a)*r,y+S(a)*r*.9,z]};
 for(let k=0;k<ring.length-1;k++)for(let i=0;i<N;i++)T.push([[pt(k,i),pt(k+1,i+1),pt(k,i+1)],null,0,body],[[pt(k,i),pt(k+1,i),pt(k+1,i+1)],null,0,body]);
 T.push([[[0,.03,.3],[.025,.02,.38],[-.025,.02,.38]],null,0,'#d99a2e']);for(const s of[-1,1]){T.push(...zvFan([[.05,.02,.14],[.34,.03,.12],[.34,.03,-.08],[.05,.02,-.1]],wing,true,s),...zvFan([[.34,.03,.12],[.62,.03,.02],[.66,.03,-.08],[.34,.03,-.08]],wing,true,s),...zvFan([[.62,.03,.02],[.86,.03,-.12],[.7,.03,-.13]],tip,true,s))}
 T.push(...zvFan([[0,.02,-.3],[.11,.01,-.54],[0,.01,-.5],[-.11,.01,-.54]],wing,false));return zvGeo(T)}
const ZVF=[];for(const f of[{n:9,c:['#e8e6e0','#c9ccd1','#3a3d44'],h:19,r:36,v:.19,s:.8},{n:7,c:['#2b2d33','#23252b','#15161a'],h:26,r:55,v:-.13,s:.8},{n:11,c:['#8a6a4a','#6e5238','#3a2a1c'],h:11,r:22,v:.33,s:.55},{n:1,c:['#5a3a22','#452c18','#1f130a'],h:34,r:28,v:.09,s:3.0}].slice(0,PHONE?3:4)){
 const M=zvInst(zvBird(...f.c),zvMat({vertexColors:true,side:2,roughness:.8},f.s>2?'1.6':f.s<.6?'13.':'7.5',f.s>2?'.16':'.62','.10'),f.n);M.computeBoundingSphere();ZVF.push({...f,M,x:null,z:0,a:Math.random()*6.28,d:[...Array(f.n)].map((_,i)=>({u:i?Math.ceil(i/2)*(i%2?1:-1):0,w:Math.random()*6.28}))})}
// бабочки
const ZVB=[];{const quad=(s)=>{const a=[0,0,.09],b=[s*.14,0,.09],c=[s*.14,0,-.09],d=[0,0,-.09];return[[[a,b,c],[[0,1],[1,1],[1,0]],true],[[a,c,d],[[0,1],[1,0],[0,0]],true]]};
 const g=zvGeo([...quad(1),...quad(-1),...zvFan([[0,.012,.08],[.008,.004,0],[0,0,-.08],[-.008,.004,0]],'#fff',false)]);
 for(const[c1,c2,d]of[['#f07a14','#ffc23a','#fff'],['#2f7fe0','#8fd0ff','#e8f6ff'],['#f5d21e','#fff2a0','#e0551a'],['#e86aa8','#ffd0e6','#fff']].slice(0,PHONE?3:4)){const n=PHONE?5:8,M=zvInst(g,zvMat({map:zvWing(c1,c2,d),alphaTest:.4,side:2,roughness:.7,emissive:'#ffffff',emissiveIntensity:.0},'17.','1.05','.35'),n);ZVB.push({M,d:[...Array(n)].map(()=>({x:null,y:0,z:0,a:Math.random()*6.28,u:Math.random()*99}))})}}
// стрекозы и пчёлы
const zvCyl=(r,z0,z1,c)=>{const T=[],N=10;for(let i=0;i<N;i++){const a=i/N*6.283,b=(i+1)/N*6.283,p=(t,z,k)=>[C(t)*r*k,S(t)*r*k,z];T.push([[p(a,z0,.6),p(b,z0,.6),p(b,z1,1)],null,0,c],[[p(a,z0,.6),p(b,z1,1),p(a,z1,1)],null,0,c],[[p(a,z1,1),p(b,z1,1),[0,0,z1+r*.9]],null,0,c])}return T};
const zvIns=(T,n,spd,amp,op)=>{const M=zvInst(zvGeo(T),zvMat({vertexColors:true,side:2,roughness:.35,metalness:.25,transparent:false},spd,amp,'.12'),n);return M};
const ZVD={M:null,d:[]},ZVP={M:null,d:[]};
{const W=(z,l)=>[...zvFan([[.008,.012,z+.012],[l,.012,z+.02],[l*1.05,.012,z-.004],[.008,.012,z-.01]],'#cfeaf2',true,1),...zvFan([[.008,.012,z+.012],[l,.012,z+.02],[l*1.05,.012,z-.004],[.008,.012,z-.01]],'#cfeaf2',true,-1)];
 const n=PHONE?5:9;ZVD.M=zvIns([...zvCyl(.009,-.13,0,'#1797b0'),...zvCyl(.019,0,.05,'#1d6f52'),...zvCyl(.021,.05,.07,'#2a2f1c'),...W(.042,.13),...W(.008,.11)],n,'38.','.45');ZVD.d=[...Array(n)].map(()=>({x:null,y:0,z:0,tx:0,ty:0,tz:0,w:0,a:0}));
 const np=PHONE?10:18;ZVP.M=zvIns([...zvCyl(.022,-.038,-.02,'#1b1408'),...zvCyl(.024,-.02,0,'#f0b21c'),...zvCyl(.024,0,.016,'#1b1408'),...zvCyl(.022,.016,.034,'#f0b21c'),...zvCyl(.017,.034,.05,'#1b1408'),...zvFan([[.006,.022,.02],[.05,.03,.03],[.055,.03,-.005],[.006,.022,0]],'#e8f2ff',true,1),...zvFan([[.006,.022,.02],[.05,.03,.03],[.055,.03,-.005],[.006,.022,0]],'#e8f2ff',true,-1)],np,'60.','.5');ZVP.d=[...Array(np)].map(()=>({x:null,y:0,z:0,u:Math.random()*99}))}
const ZVS=[];for(let i=0;i<(PHONE?30:60);i++){const s=halo('#d8ff6a',.22,.95);s.visible=false;sc.add(s);ZVS.push({s,x:null,y:0,z:0,u:Math.random()*99})}
const zvNear=(o,h,r0,r1)=>{const a=Math.random()*6.283,r=r0+Math.random()*(r1-r0);o.x=h.p.x+S(a)*r;o.z=h.p.z+C(a)*r;o.y=GH(o.x,o.z,h.p.y+2)};
const zvFar=(o,h,d)=>o.x===null||(o.x-h.p.x)**2+(o.z-h.p.z)**2>d*d;
let zvW=0;
function zvTick(dt,h){const t=ZHV.t+=dt,night=NGT>.5,ind=G.uw||G.room||HOME.in,win=SE.v[2]>.5,rain=WE.k==='rain'||WE.k==='snow';
 for(const f of ZVF){f.M.visible=!ind&&!night;if(!f.M.visible)continue;if(f.x===null||(f.x-h.p.x)**2+(f.z-h.p.z)**2>130*130){f.x=h.p.x+R(-30,30);f.z=h.p.z+R(-30,30);f.g=Math.max(HT(f.x,f.z),WL)}
  f.x+=(h.p.x-f.x)*dt*.02;f.z+=(h.p.z-f.z)*dt*.02;f.g+=(Math.max(HT(h.p.x,h.p.z),WL)-f.g)*Math.min(1,dt*.3);f.a+=f.v*dt*(34/f.r);const dir=Math.sign(f.v);
  f.d.forEach((d,i)=>{const a=f.a-Math.abs(d.u)*.035*dir*(f.s>2?0:1),r=f.r+d.u*1.1*f.s+S(t*.5+d.w)*.8,x=f.x+S(a)*r,z=f.z+C(a)*r,y=f.g+f.h+S(t*.8+d.w)*.9;zvPut(f.M,i,x,y,z,a+dir*1.5708,S(t*.8+d.w+1.6)*-.08,-.22*dir,f.s)});f.M.instanceMatrix.needsUpdate=true}
 const day=!night&&!ind&&!win&&!rain;
 ZVB.forEach(B=>{B.M.visible=day;if(!day)return;B.d.forEach((d,i)=>{if(zvFar(d,h,24))zvNear(d,h,3,16);d.a+=(Math.sin(t*1.7+d.u)+Math.sin(t*.63+d.u*2))*dt*1.6;const v=.7+.35*S(t*2+d.u);d.x+=S(d.a)*v*dt;d.z+=C(d.a)*v*dt;const gy=GH(d.x,d.z,h.p.y+2);d.y+=(gy-d.y)*Math.min(1,dt*3);zvPut(B.M,i,d.x,d.y+.7+.35*S(t*1.3+d.u)+.07*S(t*9+d.u),d.z,d.a,-.25,0,1.05)});B.M.instanceMatrix.needsUpdate=true});
 ZVD.M.visible=day;ZVP.M.visible=day;
 if(day){if((zvW-=dt)<0){zvW=1.5;ZHV.w=null;for(let i=0;i<60;i++){const a=Math.random()*6.283,r=3+Math.random()*28,x=h.p.x+S(a)*r,z=h.p.z+C(a)*r;if(HT(x,z)<WL+.25){ZHV.w=[x,z];break}}}
  ZVD.d.forEach((d,i)=>{const c=ZHV.w||[h.p.x+8,h.p.z+6];if(zvFar(d,h,34)){d.x=c[0]+R(-4,4);d.z=c[1]+R(-4,4);d.y=Math.max(HT(d.x,d.z),WL)+.6;d.w=0}
   if((d.w-=dt)<0){d.w=R(.5,1.8);d.tx=c[0]+R(-5,5);d.tz=c[1]+R(-5,5);d.ty=Math.max(HT(d.tx,d.tz),WL)+R(.3,1.4)}
   const k=1-Math.exp(-dt*3.5),dx=d.tx-d.x,dz=d.tz-d.z;d.x+=dx*k;d.y+=(d.ty-d.y)*k;d.z+=dz*k;if(dx*dx+dz*dz>.05)d.a=Math.atan2(dx,dz);zvPut(ZVD.M,i,d.x,d.y+S(t*6+i)*.02,d.z,d.a,0,0,1.25)});ZVD.M.instanceMatrix.needsUpdate=true;
  ZVP.d.forEach((d,i)=>{const hive=i%3;const lead=ZVP.d[hive];if(i<3){if(zvFar(d,h,22))zvNear(d,h,4,13)}else{d.x=lead.x;d.y=lead.y;d.z=lead.z}const x=d.x+S(t*2.3+d.u)*.7+S(t*5.1+d.u)*.2,z=d.z+C(t*1.9+d.u*2)*.7+C(t*4.3+d.u)*.2,y=d.y+.55+S(t*3.1+d.u)*.25;zvPut(ZVP.M,i,x,y,z,Math.atan2(C(t*2.3+d.u),-S(t*1.9+d.u*2)),0,0,1.15)});ZVP.M.instanceMatrix.needsUpdate=true}
 const fl=night&&!ind&&!win;for(const f of ZVS){f.s.visible=fl;if(!fl)continue;if(zvFar(f,h,26))zvNear(f,h,2,18);f.x+=S(t*.6+f.u)*dt*.35;f.z+=C(t*.5+f.u*1.7)*dt*.35;f.s.position.set(f.x,f.y+.6+S(t*.9+f.u)*.45,f.z);f.s.material.opacity!==undefined&&(f.s.scale.setScalar(.06+.18*Math.max(0,S(t*2.2+f.u*3))))}}
{const t0=autoTick;autoTick=function(dt,h){t0(dt,h);try{zvTick(dt,h)}catch(e){if(!ZHV.er){ZHV.er=String(e);console.warn('живое небо',e)}}}}
