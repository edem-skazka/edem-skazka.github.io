// ---------- Этажи: в домах есть настоящая лестница, по ней поднимаются наверх и спускаются ----------
const ET9={er:0,m:null,rm:null};
const etMats=()=>ET9.m||(ET9.m={w:new T3.MeshStandardMaterial({color:'#b07a48',roughness:.65,emissive:'#2a1a0c'}),d:new T3.MeshStandardMaterial({color:'#6a4226',roughness:.7,emissive:'#160c06'}),c:new T3.MeshStandardMaterial({color:'#a83a3a',roughness:.95,emissive:'#240a0a'})});
const etCount=X=>X.yu?1:X.ty==='office'?4:X.sd%3===0?3:2;
function etStairs(R,up){const M=etMats(),G0=new T3.Group(),a=R.X.a,x=R.w/2-.55,z0=R.d/2-2.1,o=R.wp(x,z0);G0.position.set(o[0],RY0,o[1]);G0.rotation.y=a;
 const box=(w,h,d,m,px,py,pz,rx=0)=>{const q=new T3.Mesh(new T3.BoxGeometry(w,h,d),M[m]);q.position.set(px,py,pz);q.rotation.x=rx;G0.add(q)};
 if(up){for(let i=0;i<9;i++){const y=(i+1)*.21,z=i*.21;box(.9,.05,.27,'w',0,y,z);box(.9,.2,.03,'d',0,y-.11,z-.11);box(.5,.012,.28,'c',0,y+.03,z);if(i%2===0)box(.05,.8,.05,'d',-.45,y+.4,z)}box(.07,.07,2.45,'w',-.45,1.82,.84,-.785)}
 else{box(1.0,.012,1.3,'d',0,.012,.5);for(const s of[-.5,.5]){box(.06,.9,.06,'d',s,.45,-.15);box(.06,.9,.06,'d',s,.45,1.15);box(.06,.06,1.36,'w',s,.92,.5)}for(let i=0;i<5;i++)box(.86,.02,.14,'w',0,.025,.05+i*.22)}
 return G0}
function etGo(X){const R=G.room;if(!R||G.st!=='play')return;const bk=R.bk;roomEnd(R);roomIn(X);setTimeout(()=>{const N=G.room;if(N&&N.X===X){N.bk=bk;if(X.fl>1)say('',3,'q',`${X.fl}-й этаж`)}},470)}
const etFloor=(X0,n)=>{if(n<2)return X0;X0.fls=X0.fls||{};return X0.fls[n]||(X0.fls[n]={...X0,id:X0.id+'_f'+n,ty:0,sd:X0.sd+n*101,fl:n,base:X0,nm9:0,fls:null})};
{const m0=mkRoom;mkRoom=function(X){const R=m0.apply(this,arguments);try{const base=X.base||X,n=X.fl||1,N=etCount(base);if(N>1){const sx=R.w/2-1.05;if(n<N){R.g.add(etStairs(R,true));R.spot('stairs','Лестница наверх',sx,R.d/2-2.3,()=>etGo(etFloor(base,n+1)))}if(n>1){const D=etStairs(R,n>=N?false:false);if(n<N){const p=R.wp(-R.w/2+.7,R.d/2-2.4);D.position.set(p[0],RY0,p[1])}R.g.add(D);R.spot('stairs','Спуститься вниз',n<N?-R.w/2+1.1:sx,n<N?R.d/2-1.9:R.d/2-1.6,()=>etGo(etFloor(base,n-1)))}}}catch(e){ET9.er=String(e.stack||e)}return R}}
