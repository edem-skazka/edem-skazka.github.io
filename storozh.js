// ---------- Создатель следит за миром: стройка только у города, дорожки, исправление застреваний на ходу ----------
const STRZ={fix:0,drop:0,paths:0,er:0,q:0,P:new Map()};
// жители строятся только рядом со своим городом: новые деревни в чистом поле не закладываем
foundN=function(){return null};
const szSolid=(x,z,r)=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const l=SOLG[(Math.floor(x/8)+a+2000)*10000+Math.floor(z/8)+b+2000];if(l)for(const s of l)if(!s.off&&s.h>1.2&&!s.lotOwn&&Math.hypot(s.x-x,s.z-z)<r+(s.t?s.r:Math.min(s.hx,s.hz)))return 1}return 0};
{const l0=lot;lot=function(t,S){for(let k=0;k<5;k++){const p=l0(t,S);if(!p)return null;if(!szSolid(p[0],p[1],3.6)&&rD(p[0],p[1])>=6.2&&!PATHS.some(l=>segD(p[0],p[1],l)<4.6))return p;S.l.push([p[0],p[1],0]);const q=l0(t,S);S.l.pop();if(q&&!szSolid(q[0],q[1],3.6)&&!PATHS.some(l=>segD(q[0],q[1],l)<4.6))return q}return null}}
// старые постройки из сохранения, что стоят на дороге или друг в друге, убираем (пока дом ещё не поставлен)
function szClean(t){const S=TST(t),ok=[];for(const p of S.l){if(!p)continue;if(rD(p[0],p[1])<5||PATHS.some(l=>segD(p[0],p[1],l)<3.6)||TRN.nr(p[0],p[1],6)||ok.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<9)){STRZ.drop++;continue}ok.push(p)}if(ok.length!==S.l.length){S.e=Math.max(0,S.e-(S.l.length-ok.length));S.l=ok}}
// дорожка от нового дома к ближайшей дороге
const szM=new T3.MeshStandardMaterial({color:'#9a7a52',roughness:1,side:2,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
function szRoadNear(x,z){let b=null,q=55;for(const R_ of ROADS)for(const p of R_.L){if(Math.abs(p[0]-x)>q+14||Math.abs(p[1]-z)>q+14)continue;const d=Math.hypot(p[0]-x,p[1]-z);if(d<q){q=d;b=[p[0],p[1],R_.w]}}for(const l of PATHS)for(let i=0;i<l.length-1;i++){const[a,c]=l[i],[e,f]=l[i+1],u=e-a,v=f-c,k=clamp(((x-a)*u+(z-c)*v)/(u*u+v*v||1),0,1),X=a+u*k,Z=c+v*k,d=Math.hypot(X-x,Z-z);if(d<q){q=d;b=[X,Z,.9]}}return b}
function szPath(S,i){const p=S.l[i],r=szRoadNear(p[0],p[1]);if(!r)return null;const dx=r[0]-p[0],dz=r[1]-p[1],L=Math.hypot(dx,dz),a=3.6,b=L-r[2]-.2;if(b-a<1)return null;const ux=dx/L,uz=dz/L,n=Math.ceil((b-a)/1.2),v=[],ix=[];
 for(let k=0;k<=n;k++){const s=a+(b-a)*k/n,w=.8+.07*S_(k*2.3),x=p[0]+ux*s,z=p[1]+uz*s;if(HT(x,z)<WL+.3||S.l.some((q,j)=>j!==i&&q&&Math.hypot(q[0]-x,q[1]-z)<4.6))return null;for(const e of[-1,1]){const X=x-uz*e*w,Z=z+ux*e*w;v.push(X,HT(X,Z)+.09,Z)}if(k<n){const o=k*2;ix.push(o,o+1,o+2,o+1,o+3,o+2)}}
 const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const m=new T3.Mesh(g,szM);m.receiveShadow=true;sc.add(m);return m}
// осмотр мира: раз в секунду
function szScan(h){
 for(const k of hero){const p=k.p;if(!isFinite(p.x+p.y+p.z)){p.copy(k.safe);k.v.set(0,0,0);k.vy=0;STRZ.fix++;continue}if(p.x<8000&&!G.room&&!HOME.in&&!G.fly&&!G.car&&!G.train&&!G.uw&&!k.swm&&!k.path&&!k.mt&&p.y<HT(p.x,p.z)-.7){p.y=HT(p.x,p.z)+.1;k.vy=0;STRZ.fix++}}
 // герой упёрся и не может выбраться из стены
 if(h.p.x<8000&&!G.fly&&!G.car&&!h.air&&Math.hypot(K.x,K.y)>.6&&!G.room&&!HOME.in){const d=h.szp?Math.hypot(h.p.x-h.szp[0],h.p.z-h.szp[1]):9;h.szn=d<.12?(h.szn||0)+1:0;if(h.szn>3&&h.safe){const q=h.p.clone();solPush(q,.6);if(q.distanceTo(h.p)>.05)h.p.copy(q);else h.p.y+=1.6,h.vy=4,h.air=1;h.szn=0;STRZ.fix++}}h.szp=[h.p.x,h.p.z];
 for(const a of AG){const g=HT(a.p.x,a.p.z);if(a.p.y<g-.6){a.p.y=g;STRZ.fix++}}
 for(const g of FL9){if(g.home||G.car&&G.car.g===g||!g.visible)continue;const p=g.position,y=HT(p.x,p.z);if(g.kd!=='boat'&&p.y<y-.5){p.y=y;STRZ.fix++}}
 for(const t of SET){if(Math.hypot(h.p.x-t.x,h.p.z-t.z)>t.R+300)continue;t.xb=t.xb||[];if(!t.szc&&!t.xb.length){t.szc=1;szClean(t)}const S=TST(t);for(let i=0;i<t.xb.length&&i<S.l.length;i++){const id=t.k+'_'+i;if(!STRZ.P.has(id)&&S.l[i]){const m=szPath(S,i);STRZ.P.set(id,m);if(m){STRZ.paths++;return}}}}}
{const t0=autoTick;autoTick=function(dt,h){t0(dt,h);if((STRZ.q-=dt)>0)return;STRZ.q=1;if(G.st!=='play')return;try{szScan(h)}catch(e){if(!STRZ.er){STRZ.er=String(e.stack||e);console.warn('сторож',e)}}}}
