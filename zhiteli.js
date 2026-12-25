// ---------- персонажи заданий: такие же подробные фигуры, как у остальных жителей ----------
{const Z={turtle:['n0','z_turt'],hog:['n1','z_hedge'],lion:['n2','z_lion'],co:['n4','z_cow'],pn:['n6','z_peng'],pt:['n7','z_parr'],fo:['n9','z_fox'],rn:['n10','z_rab'],mo:['n11','z_mole'],be:['n12','z_bear']};
for(const[,[k,z]]of Object.entries(Z))IC[k]=`p/${z}.jpg`;
for(const n of NPC){const q=Z[n.id];if(!q||n.fk)continue;try{PCT=[n.p.x,n.p.z,n.name,0];const b=folkB('yura',0,0,0,q[1]);n.b.root.removeFromParent();n.b=b;n.g.add(b.root);n.fk=1;n.md='stand';n.f=rnd(9);n.m.position.y=2.05;FLK.push(n)}catch(e){console.warn('житель',n.id,e)}}}
// ---------- настоящие голуби вместо старых чёрных треугольников ----------
{const col=(g,c)=>{g=g.index?g.toNonIndexed():g;const k=new T3.Color(c),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([k.r,k.g,k.b],i*3);g.setAttribute('color',new T3.BufferAttribute(a,3));return g},
join=L=>{const g=new T3.BufferGeometry();for(const n of['position','normal','color']){const a=[];for(const q of L)a.push(...q.attributes[n].array);g.setAttribute(n,new T3.Float32BufferAttribute(a,3))}return g},
el=(rx,ry,rz,x,y,z,c,tx=0)=>{const g=new T3.SphereGeometry(1,14,10);g.scale(rx,ry,rz);g.rotateX(tx);g.translate(x,y,z);return col(g,c)},
cone=(r,h,x,y,z,tx,c)=>{const g=new T3.ConeGeometry(r,h,7);g.rotateX(tx);g.translate(x,y,z);return col(g,c)};
const body=join([el(.085,.09,.15,0,.08,0,'#9098a6',-.25),el(.062,.065,.07,0,.12,.09,'#6f7f8c',-.6),el(.047,.047,.052,0,.19,.135,'#8a93a3'),cone(.013,.05,0,.182,.2,Math.PI/2,'#3d3a3a'),el(.011,.011,.011,.04,.2,.155,'#c8641e'),el(.011,.011,.011,-.04,.2,.155,'#c8641e'),el(.05,.014,.12,0,.075,-.2,'#5b6270',-.1),cone(.009,.075,.03,.005,.01,0,'#c8685a'),cone(.009,.075,-.03,.005,.01,0,'#c8685a')]);
const wing=join([el(.14,.016,.072,.15,0,-.015,'#a7aebb'),el(.085,.012,.042,.27,0,-.055,'#4e5562'),el(.09,.019,.014,.15,0,-.055,'#3f4552')]);
const mat=new T3.MeshStandardMaterial({vertexColors:true,roughness:.8});
for(const b of PIG){const[B,L,R]=b.children;B.geometry=body;L.geometry=R.geometry=wing;B.material=L.material=R.material=mat;L.position.set(.055,.12,0);R.position.set(-.055,.12,0);b.scale.setScalar(1);b.traverse(o=>{if(o.isMesh)o.castShadow=true})}
const birdTick0=birdTick;birdTick=function(dt,h){birdTick0(dt,h);for(const b of PIG){const[,L,R]=b.children,g=b.st===0;for(const[w,k]of[[L,1],[R,-1]]){w.rotation.order='YZX';if(g){w.position.set(k*.066,.115,.02);w.scale.set(k*.6,1,.75);w.rotation.set(1.25,k*1.5,-k*.12)}else{w.position.set(k*.055,.12,0);w.scale.set(k,1,1);w.rotation.x=w.rotation.y=0}}}}}

// ---------- жители не стоят в колодцах, фонтанах и друг в друге ----------
{let W=[],tw=-9;const r0=PO.render;PO.render=function(){try{
 if(G.t-tw>2){tw=G.t;W=INTR.filter(o=>o.k==='well'||o.k==='fount').map(o=>({x:o.x,z:o.z,r:o.r>2?3.6:1.95}))}
 const h=hero[G.act].p,L=[];for(const a of AG)if(a.g.visible)L.push(a);for(const n of NPC)if(n.g.visible&&Math.abs(n.p.x-h.x)<60&&Math.abs(n.p.z-h.z)<60)L.push(n);
 for(const a of L){const p=a.g.position;for(const w of W){const dx=p.x-w.x,dz=p.z-w.z,d=Math.hypot(dx,dz);if(d<w.r){const ux=d>.05?dx/d:1,uz=d>.05?dz/d:0;const k_=Math.min(1,(w.r-d)*.3+.04);p.x+=ux*(w.r-d)*k_;p.z+=uz*(w.r-d)*k_;if(a.st==='go'&&Math.hypot(a.tx-w.x,a.tz-w.z)<w.r+.3){a.tx=w.x+ux*(w.r+.4);a.tz=w.z+uz*(w.r+.4)}else if(a.st==='go'){p.x-=uz*.05;p.z+=ux*.05}}}}
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const A=L[i].g.position,B=L[j].g.position,dx=B.x-A.x,dz=B.z-A.z,d=Math.hypot(dx,dz);if(d<.62&&Math.abs(A.y-B.y)<1){const k=Math.min(.04,(.62-d)/2),ux=d>.02?dx/d:1,uz=d>.02?dz/d:0,mb=L[j].st!==undefined,ma=L[i].st!==undefined;if(ma){A.x-=ux*k;A.z-=uz*k}if(mb){B.x+=ux*k;B.z+=uz*k}}}
}catch(e){}return r0.apply(this,arguments)}}
