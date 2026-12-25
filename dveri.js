// ---------- Двери без кнопок: подошёл к двери — она открылась, герой вошёл; так же и выходит ----------
const DV={cd:0,arm:1,run:null,wait:0,M:{},n:0,er:null};
// мягкий свет из глубины дома: снизу тёплый, по краям темнота
function dvGlow(col){const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(32,104,4,32,96,82);g.addColorStop(0,col);g.addColorStop(.45,col+'66');g.addColorStop(1,col+'00');x.fillStyle=g;x.fillRect(0,0,64,128);const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;return new T3.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}
function dvMake(c,w,h){const g=new T3.Group(),M=(col,r=.75)=>DV.M[col]||(DV.M[col]=new T3.MeshStandardMaterial({color:col,roughness:r})),box=(p,m,x,y,z,a,b,d)=>{const q=new T3.Mesh(new T3.BoxGeometry(a,b,d),m);q.position.set(x,y,z);q.castShadow=false;p.add(q);return q};
 const dark=box(g,DV.M.dk||(DV.M.dk=new T3.MeshBasicMaterial({color:'#1a1008'})),0,h/2,-.10,w,h,.01),glow=box(g,DV.M.gl||(DV.M.gl=dvGlow('#c98a3c')),0,h/2,-.092,w,h,.004);
 const leaf=new T3.Group();leaf.position.set(-w/2,0,-.05);g.add(leaf);const wood=M(c);box(leaf,wood,w/2,h/2,0,w-.03,h-.02,.05);for(const s of[-1,1])for(const[v,e]of[[.2,.26],[.55,.3],[.83,.18]])box(leaf,M(c,.9),w/2+s*w*.22,h*v,.035*s*s,w*.32,h*e,.025);
 box(leaf,M('#c8a050',.35),w*.86,h*.46,.06,.07,.07,.07);box(leaf,M('#c8a050',.35),w*.86,h*.46,-.05,.07,.07,.07);
 for(const s of[-1,1])box(g,M('#4a3320'),s*(w/2+.06),h/2,0,.1,h+.08,.14);box(g,M('#4a3320'),0,h+.07,0,w+.24,.12,.16);
 g.userData={leaf,dark,glow};return g}
const dvCreak=()=>{tone(170,.22,.05,'sawtooth',110);setTimeout(()=>tone(520,.05,.05,'square',300),40)};
// стена дома: на 0.9 ближе к дому, чем точка у двери
function dvOut(X){const nx=S(X.a),nz=C(X.a),x=X.dx-nx*.9,z=X.dz-nz*.9,y=X.y!==undefined?X.y:GH(X.dx,X.dz,HT(X.dx,X.dz)+1.5);return{x,z,y,nx,nz,a:X.a,w:Math.min(1.25,X.dw||1.05),h:X.dh||2.05,c:X.dc||'#6a4a32'}}
function dvShow(P){const g=dvMake(P.c,P.w,P.h);g.position.set(P.x,P.y,P.z);g.rotation.y=P.a;sc.add(g);return g}
const dvDrop=r=>{if(r&&r.g){sc.remove(r.g);r.g.traverse(o=>o.geometry&&o.geometry.dispose());r.g=null}};
const dvMv=()=>Math.hypot(K.x,K.y)>.2||['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].some(k=>KD[k]);
// идёт ли герой в сторону (dx,dz)
const dvGo=(h,dx,dz)=>dvMv()&&S(h.yaw)*dx+C(h.yaw)*dz>.55||h.v.x*dx+h.v.z*dz>.9;
const dvFree=h=>G.st==='play'&&!G.fly&&!G.car&&!G.train&&!G.brm&&!G.uw&&!G.ride&&!G.cat&&!foes.length&&!boss&&!TUT.on&&h.p.x<8000;
function dvEnd(r){dvDrop(r);DV.run=null;DV.cd=G.t+1.2;DV.arm=0;if(r.kind==='exit'&&r.X){const Q=dvOut(r.X);DV.run={m:'shut',t:0,P:Q,g:dvShow(Q)};DV.run.g.userData.leaf.rotation.y=-1.75}}
function dvTick(dt,h){const r=DV.run;
 if(r){r.t+=dt;const P=r.P,u=r.g&&r.g.userData;
  if(r.m==='in'&&r.done&&(r.kind==='house'?G.room:!G.room)){dvEnd(r);return}
  if(r.m==='in'){if(u)u.leaf.rotation.y=-Math.min(1,r.t/.5)*1.75;
   // пока дверь открывается, герой встаёт перед ней и шагает внутрь
   const k=clamp((r.t-.25)/.75,0,1),f=r.f0*(1-k)+.05*k,s=r.s0*Math.max(0,1-r.t/.4);
   h.p.x=P.x+P.nx*f+P.nz*s;h.p.z=P.z+P.nz*f-P.nx*s;h.p.y+=(P.y+.02-h.p.y)*Math.min(1,dt*8);h.yaw=P.a+Math.PI;h.vy=0;h.v.set(-P.nx*1.5*(k<1),0,-P.nz*1.5*(k<1));h.run=k>0&&k<1?.45:0;
   if(r.t>.95&&!r.done){r.done=1;h.v.set(0,0,0);if(r.kind==='house')roomIn(r.X);else{if(G.room&&G.room.bk)G.room.bk.yaw=r.X.a+Math.PI;roomOut()}}
   if(r.t>3)dvEnd(r)}
  else{if(u)u.leaf.rotation.y=-1.75*(1-clamp((r.t-.5)/.6,0,1));if(r.t>.5&&!r.snd){r.snd=1;tone(120,.09,.09,'sine',70)}if(r.t>1.6){dvDrop(r);DV.run=null}}
  return}
 if(G.room){const R=G.room,w=R.wp(0,R.d/2),nx=S(R.X.a),nz=C(R.X.a);if(R.g&&!R.dv){R.dv=1}
  const dx=h.p.x-w[0],dz=h.p.z-w[1],f=dx*nx+dz*nz,s=dx*nz-dz*nx;if(f<-1.25){DV.arm=1;DV.wait=0;return}
  if(Math.abs(s)<1.2)DV.wait+=dt;else DV.wait=0;
  if(G.st==='play'&&DV.arm&&G.t>DV.cd&&Math.abs(s)<.85&&f>-.95&&dvGo(h,nx,nz)){const P={x:w[0]-nx*.12,z:w[1]-nz*.12,y:RY0,nx:-nx,nz:-nz,a:R.X.a+Math.PI,w:1.1,h:2.05,c:R.X.dc||'#6a4a32'};DV.run={m:'in',kind:'exit',X:R.X,t:0,P,g:dvShow(P),f0:-f-.12,s0:-s};DV.run.g.userData.glow.material=DV.M.day||(DV.M.day=dvGlow('#dff2ff'));DV.n++;dvCreak()}
  return}
 if(!dvFree(h)){DV.wait=0;return}
 let X=null,best=2.2,bf=0,bs=0;for(const b of HBX){const q=b[4];if(!q)continue;const nx=S(q.a),nz=C(q.a),dx=h.p.x-q.dx,dz=h.p.z-q.dz;if(dx*dx+dz*dz>9)continue;const f=dx*nx+dz*nz,s=dx*nz-dz*nx,d=Math.hypot(f,s);if(d<best&&Math.abs(h.p.y-HT(q.dx,q.dz))<2.4){best=d;X=q;bf=f;bs=s}}
 if(X){if(bf>.9||!dvMv())DV.arm=1;if(DV.arm&&G.t>DV.cd&&Math.abs(bs)<.85&&bf<.7&&bf>-1&&dvGo(h,-S(X.a),-C(X.a))){const P=dvOut(X);DV.run={m:'in',kind:'house',X,t:0,P,g:dvShow(P),f0:Math.max(.3,bf+.9),s0:bs};DV.n++;DV.wait=0;dvCreak();return}
  if(best<1.6)DV.wait+=dt}
 else{DV.arm=1;DV.wait=0;
  // цирк, шахта, дворец и наш дом: тоже входим шагом, без кнопки
  if((DV.q=(DV.q||0)-dt)<=0){DV.q=.15;const n=talkTo();if(n&&n.spot&&n.p&&n.act&&n.k!=='door'&&/^Войти/.test(n.name||'')&&G.t>DV.cd){const dx=n.p.x-h.p.x,dz=n.p.z-h.p.z,d=Math.hypot(dx,dz)||1;if(d<1.3&&dvGo(h,dx/d,dz/d)){DV.cd=G.t+4;dvCreak();n.act()}}}}}
{const a0=autoTick;autoTick=function(dt,h){a0(dt,h);try{dvTick(Math.min(dt,.1),h)}catch(e){dvDrop(DV.run);DV.run=null;if(!DV.er){DV.er=String(e.stack||e);console.warn('двери',e)}}}}
// кнопка у двери появляется, только если встать и постоять рядом (запасной вариант)
{const t0=talkTo;talkTo=function(){const n=t0();return n&&(n.k==='door'||n.k==='exit')&&(DV.run||DV.wait<3.5)?null:n}}
