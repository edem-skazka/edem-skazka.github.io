// наряд чародейки поверх реалистичной героини
window.WIZ=(T3,g,name)=>{const bb=k=>{const m=g.getObjectByName(k);m.geometry.computeBoundingBox();return m.geometry.boundingBox};
 const top=bb('hair').max.y,sk=bb('skin'),h=top/1.148;
 const K={paulina:{lin:'#6b2a78',w:'#5b2a63',gl:'#c98bff',tip:'gem',s:['#6b2a78','#e2b33c']},arina:{lin:'#137a80',w:'#e3c795',gl:'#ffd54a',tip:'star',s:['#137a80','#e2b33c']},
  eva:{lin:'#2f7a3c',w:'#8a5a34',gl:'#9dffc0',tip:'gem',s:['#2f7a3c','#e2b33c']},adam:{lin:'#2a4a9a',w:'#3a4a7a',gl:'#8fd8ff',tip:'gem',s:['#2a4a9a','#d8d8e0']},agnesha:{lin:'#c8407a',w:'#2a2220',gl:'#ff8ac4',tip:'star',s:['#c8407a','#f4e6c8']}}[name.replace(/\d/,'')];
 const std=(c,o={})=>new T3.MeshStandardMaterial({color:c,roughness:.85,...o}),gold=std('#d8a93a',{metalness:.9,roughness:.35}),navy=std('#1d2258'),
  add=(geo,mat,p,par=g)=>{const m=new T3.Mesh(geo,mat);if(p)m.position.set(...p);m.castShadow=m.receiveShadow=true;par.add(m);return m},V=(x,y,z)=>new T3.Vector3(x,y,z),
  tube=(pts,r,mat,par=g)=>add(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts),80,r,8),mat,null,par);
 // мантия: только за спиной, спереди открыта
 {const y0=.945*h,y1=.24*h,a0=1.62,a1=6.283-1.62,NU=96,NV=40;
  const P=(u,v,d)=>{const a=a0+(a1-a0)*u,f=1+.07*Math.sin(u*44)*v,rx=(.155+.11*v**.8)*f-d,rz=(.085+.09*v**.8)*f-d;return V(Math.sin(a)*rx,y0+(y1-y0)*v+.012*Math.sin(u*44)*v*v,Math.cos(a)*rz-.012)};
  const sheet=(d,mat)=>{const pos=[],ix=[];for(let j=0;j<=NV;j++)for(let i=0;i<=NU;i++){const p=P(i/NU,j/NV,d);pos.push(p.x,p.y,p.z);if(i&&j){const q=j*(NU+1)+i;ix.push(q-NU-2,q-1,q,q-NU-2,q,q-NU-1)}}
   const G=new T3.BufferGeometry();G.setAttribute('position',new T3.Float32BufferAttribute(pos,3));G.setIndex(ix);G.computeVertexNormals();add(G,mat)};
  sheet(0,std('#1d2258',{side:T3.FrontSide}));sheet(.004,std(K.lin,{side:T3.BackSide}));
  const edge=f=>[...Array(41)].map((_,i)=>f(i/40));tube(edge(t=>P(t,1,0)),.0045,gold);tube(edge(t=>P(0,t,0)),.0045,gold);tube(edge(t=>P(1,t,0)),.0045,gold);
  for(const u of[0,1]){const p=P(u,0,0),c=V(u?-.045:.045,.925*h,.1);tube([p,V(p.x*.85,p.y+.008,.07),c],.008,navy);add(new T3.OctahedronGeometry(.016),gold,[c.x,c.y,c.z+.008]).scale.z=.4}}
 // полосатый шарф
 {const n=new T3.Group();g.add(n);const cy=.952*h;for(let k=0;k<18;k++){const a=k/18*6.283;add(new T3.SphereGeometry(.0185,14,10),std(K.s[k%2]),[Math.sin(a)*.047,cy+Math.cos(a)*-.008,Math.cos(a)*.042+.012],n)}
  for(const[x0,len,dz]of[[.026,.2,.004],[.05,.155,0]]){const N=40,cur=new T3.CatmullRomCurve3([V(x0,cy-.012,.06),V(x0+.004,cy-.05,.112+dz),V(x0+.01,cy-.11,.134+dz),V(x0+.014,cy-len,.14+dz)]);
   for(let st=0;st<8;st++){const pos=[],ix=[];for(let i=0;i<=5;i++){const p=cur.getPoint((st+i/5)/8);pos.push(p.x-.014,p.y,p.z,p.x+.014,p.y,p.z);if(i)ix.push(i*2-2,i*2,i*2+1,i*2-2,i*2+1,i*2-1)}
    const G=new T3.BufferGeometry();G.setAttribute('position',new T3.Float32BufferAttribute(pos,3));G.setIndex(ix);G.computeVertexNormals();add(G,std(K.s[st%2],{side:2}),null,n)}
   for(let f=0;f<7;f++){const p=cur.getPoint(1);add(new T3.CylinderGeometry(.0012,.0012,.018,5),std(K.s[1]),[p.x-.012+f*.004,p.y-.008,p.z],n)}}}
 // шляпа
 {const t=new T3.Group();t.position.set(0,top-.024,.002);t.rotation.set(-.2,0,.05);t.scale.setScalar(.88);g.add(t);
  add(new T3.CylinderGeometry(.148,.152,.008,48),navy,[0,0,0],t);add(new T3.TorusGeometry(.15,.0045,8,64),gold,null,t).rotation.x=Math.PI/2;
  add(new T3.CylinderGeometry(.062,.092,.11,32,1,true),navy,[0,.056,0],t);add(new T3.CylinderGeometry(.03,.0635,.105,32,1,true),navy,[0,.148,-.011],t).rotation.x=-.27;
  add(new T3.ConeGeometry(.0305,.085,32),navy,[0,.227,-.05],t).rotation.x=-.85;
  add(new T3.CylinderGeometry(.0895,.0935,.026,32,1,true),std(K.lin,{side:2}),[0,.018,0],t);add(new T3.OctahedronGeometry(.018),gold,[0,.02,.095],t).scale.z=.35;
  for(let k=0;k<6;k++){const a=k*1.13-2.6,y=.05+.022*(k%3),r=.092-(y)*.27;add(new T3.OctahedronGeometry(.008),gold,[Math.sin(a)*(r+.004),y,Math.cos(a)*(r+.004)],t)}}
 // палочка в правой руке
 {const p=g.getObjectByName('hand').geometry.attributes.position,c=V(0,0,0);let n=0;for(let i=0;i<p.count;i++)if(p.getX(i)<0){c.x+=p.getX(i);c.y+=p.getY(i);c.z+=p.getZ(i);n++}c.multiplyScalar(1/n);
  const d=V(-.62,.45,.64).normalize(),a=c.clone().addScaledVector(d,-.045),b=c.clone().addScaledVector(d,.2);
  const stick=add(new T3.CylinderGeometry(.0035,.008,a.distanceTo(b),12),std(K.w,{roughness:.45}));stick.position.copy(a).add(b).multiplyScalar(.5);stick.quaternion.setFromUnitVectors(V(0,1,0),d);
  for(const s of[.035,.06]){const r=add(new T3.TorusGeometry(.0072,.0022,8,20),gold);r.position.copy(c).addScaledVector(d,s);r.quaternion.setFromUnitVectors(V(0,0,1),d)}
  const glow=new T3.MeshBasicMaterial({color:K.gl}),t=new T3.Group();t.position.copy(b).addScaledVector(d,.008);g.add(t);
  if(K.tip==='gem')add(new T3.OctahedronGeometry(.017),glow,null,t).scale.y=1.6;else{const s=new T3.Shape();for(let i=0;i<10;i++){const q=i*Math.PI/5,r=i%2?.011:.027;s.lineTo(Math.sin(q)*r,Math.cos(q)*r)}add(new T3.ExtrudeGeometry(s,{depth:.007,bevelEnabled:false}),glow,null,t)}
  const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),gr=x.createRadialGradient(32,32,2,32,32,31);gr.addColorStop(0,K.gl);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);
  const sp=new T3.Sprite(new T3.SpriteMaterial({map:new T3.CanvasTexture(cv),transparent:true,opacity:.75,depthWrite:false,blending:T3.AdditiveBlending}));sp.scale.set(.12,.12,1);t.add(sp)}
};
