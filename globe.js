// ---------- глобус: вся карта на шаре, крутится пальцем ----------
// Середина карты — макушка шара, край океана сходится в одну точку с другой стороны (как при перелёте).
const GLB={f:[0,1,0],u:[0,0,-1],tex:null,q:0};
const glbN=(a)=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
const glbX=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const glbPt=(x,z)=>{const r=Math.min(990,Math.hypot(x,z)),t=r/990*Math.PI,p=Math.atan2(z,x);return[Math.sin(t)*Math.cos(p),Math.cos(t),Math.sin(t)*Math.sin(p)]};
function glbLook(f){const up=Math.abs(f[2])>.95?[1,0,0]:[0,0,-1],d=up[0]*f[0]+up[1]*f[1]+up[2]*f[2];GLB.f=f;GLB.u=glbN(up.map((v,i)=>v-d*f[i]))}
function glbDraw(){GLB.q=0;const c=$('glb');if(!c||!GLB.tex)return;const N=c.width,X=c.getContext('2d'),I=X.createImageData(N,N),D=I.data,T=GLB.tex.data,M=GLB.tex.width,f=GLB.f,u=GLB.u,s=glbX(u,f),R=N/2-2;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i-N/2)/R,y=(N/2-j)/R,q=x*x+y*y;if(q>1)continue;const z=Math.sqrt(1-q),nx=s[0]*x+u[0]*y+f[0]*z,ny=s[1]*x+u[1]*y+f[1]*z,nz=s[2]*x+u[2]*y+f[2]*z,r=Math.acos(Math.max(-1,Math.min(1,ny)))*990/Math.PI,h=Math.hypot(nx,nz)||1,a=Math.max(0,Math.min(M-1,(nx/h*r/1020+1)*M/2|0)),b=Math.max(0,Math.min(M-1,(nz/h*r/1020+1)*M/2|0)),k=(b*M+a)*4,l=.5+.5*z,o=(j*N+i)*4;D[o]=T[k]*l;D[o+1]=T[k+1]*l;D[o+2]=T[k+2]*l+18*(1-z);D[o+3]=q>.98?(1-q)*12750:255}
 X.putImageData(I,0,0);
 const pin=(P,t,px)=>{const z=P[0]*f[0]+P[1]*f[1]+P[2]*f[2];if(z<.15)return;const a=N/2+(P[0]*s[0]+P[1]*s[1]+P[2]*s[2])*R,b=N/2-(P[0]*u[0]+P[1]*u[1]+P[2]*u[2])*R;X.font=px+'px serif';X.textAlign='center';X.textBaseline='middle';X.fillText(t,a,b)};
 for(const t of TWN)if(!t.wild||t.main)pin(glbPt(t.x,t.z),t.wild?'🌲':'🏙️',N/18);pin(glbPt(P.tree[0],P.tree[1]),'🌳',N/13);const h=hero[G.act].p;if(h.x<8000)pin(glbPt(h.x,h.z),'📍',N/14)}
const glbReq=()=>{if(!GLB.q){GLB.q=1;requestAnimationFrame(glbDraw)}};
function globeOpen(){if(mbR<MBN)mapTick(MBN);const flat=localStorage.edemFlat==='1';
 const p=panel('Планета',`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;touch-action:none"><canvas id="glb" style="width:min(70vw,52vh,420px);height:min(70vw,52vh,420px);touch-action:none"></canvas><p class="sy">Крутите шар пальцем</p><button class="go" id="glbF">${flat?'🪐 Включить круглый мир':'🗺️ Выключить круглый мир (если тормозит)'}</button></div>`);
 const c=$('glb');c.width=c.height=360;const t=document.createElement('canvas');t.width=t.height=768;const X=t.getContext('2d',{willReadFrequently:true});drawMap(X,768,0,0,1020,false);GLB.tex=X.getImageData(0,0,768,768);
 const h=hero[G.act].p;glbLook(h.x<8000?glbPt(h.x,h.z):[0,1,0]);glbReq();
 let at=null;c.onpointerdown=e=>{at=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};c.onpointerup=c.onpointercancel=()=>at=null;
 c.onpointermove=e=>{if(!at)return;const dx=(e.clientX-at[0])/150,dy=(e.clientY-at[1])/150;at=[e.clientX,e.clientY];const f=GLB.f,u=GLB.u,s=glbX(u,f);const nf=glbN(f.map((v,i)=>v-s[i]*dx+u[i]*dy)),d=u[0]*nf[0]+u[1]*nf[1]+u[2]*nf[2];GLB.f=nf;GLB.u=glbN(u.map((v,i)=>v-d*nf[i]));glbReq()};
 $('glbF').onclick=()=>{try{localStorage.edemFlat=flat?'0':'1'}catch(e){}save();location.reload()}}
{const b0=bigMap;bigMap=function(a){const r=b0(a);const m=$('pn')&&$('pn').querySelector('.kb .ms');if(m&&!m.querySelector('[data-g]')){const b=document.createElement('button');b.dataset.g=1;b.textContent='🪐 Планета';b.onclick=()=>{snd();globeOpen()};m.append(b)}return r}}
