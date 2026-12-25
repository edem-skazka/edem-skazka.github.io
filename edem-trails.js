/* EDEM V4: terrain-following trail masonry and original roadside lanterns.
   Existing terrain, navigation and collision maps are unchanged. */
const EDEM_TRAILS=(()=>{
 const enabled=new URLSearchParams(location.search).get('art')!=='0';
 const state={enabled,root:null,parts:[],cx:Infinity,cz:Infinity,placements:[]};
 const dummy=new T3.Object3D(), tint=new T3.Color(), tau=Math.PI*2;
 function rnd(seed){let n=seed>>>0;return()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)}
 function slab(){const g=new T3.CylinderGeometry(1,1.07,.12,7,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=p.getY(i);const k=1+.10*Math.sin(x*13+z*6);p.setXYZ(i,x*k,y+.018*Math.sin(x*8+z*6),z*k)}g.computeVertexNormals();return g}
 function cage(){const pp=[],nn=[];function box(w,h,d,x,y,z){const g=new T3.BoxGeometry(w,h,d).toNonIndexed();g.translate(x,y,z);pp.push(...g.attributes.position.array);nn.push(...g.attributes.normal.array);g.dispose()}for(const x of [-.112,.112])for(const z of [-.112,.112])box(.025,.32,.025,x,0,z);box(.265,.045,.265,0,-.155,0);box(.265,.04,.265,0,.155,0);for(const x of [-.115,.115])box(.018,.018,.23,x,0,0);for(const z of [-.115,.115])box(.23,.018,.018,0,0,z);const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(pp,3));g.setAttribute('normal',new T3.Float32BufferAttribute(nn,3));return g}
 function init(){if(state.root)return;state.root=new T3.Group();state.root.name='EDEM handcrafted trails';sc.add(state.root);
 const mat=(color,extra={})=>new T3.MeshStandardMaterial({color,roughness:.86,...extra});
 const cap=PHONE?260:580,L=PHONE?12:25;
 const add=(name,g,m,n)=>{const a=new T3.InstancedMesh(g,m,n);a.name=name;a.count=0;a.frustumCulled=false;a.receiveShadow=true;state.root.add(a);state.parts.push(a);return a};
 add('weathered path stones',slab(),mat(0xffffff),cap);
 add('wooden lamp posts',new T3.CylinderGeometry(.07,.10,1.55,8),mat(0x63432b),L);
 add('wooden lamp arms',new T3.CylinderGeometry(.045,.06,.40,8),mat(0x785334),L);
 add('lantern metal frame',cage(),mat(0x3b2b20,{metalness:.25}),L);
 add('lantern amber panes',new T3.BoxGeometry(.207,.265,.207),mat(0xffcf83,{emissive:0xffa83b,emissiveIntensity:.55}),L);
 add('lantern peaked roofs',new T3.ConeGeometry(.20,.18,4),mat(0x4a3626),L);
 add('lantern finials',new T3.SphereGeometry(.04,8,6),mat(0xa88648,{metalness:.4}),L);
 // Precompute evenly spaced samples using actual terrain path polylines.
 for(let j=0;j<PATHS.length;j++){const path=PATHS[j];let accum=0,nextLamp=8+j%3;
  for(let k=0;k<path.length-1;k++){const a=path[k],b=path[k+1],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(len<.001)continue;const ux=dx/len,uz=dz/len;let d=0.5;
   for(;d<len;d+=.72){const r=rnd((j*100003+k*7877+Math.round(d*100))>>>0),s=(r()-.5)*.75;state.placements.push({x:a[0]+ux*d-uz*s,z:a[1]+uz*d+ux*s,angle:Math.atan2(ux,uz)+r()*.8,seed:r(),kind:0});}
   for(;nextLamp<accum+len;nextLamp+=16){const d=nextLamp-accum,sg=(Math.floor(nextLamp/16)+j)%2?1:-1;state.placements.push({x:a[0]+ux*d-uz*3.5*sg,z:a[1]+uz*d+ux*3.5*sg,angle:Math.atan2(ux,uz),seed:j*.17,kind:1});}accum+=len;
  }
 }
 }
 function put(m,n,x,y,z,sx,sy,sz,ry=0,rz=0){dummy.position.set(x,y,z);dummy.rotation.set(0,ry,rz);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();m.setMatrixAt(n,dummy.matrix)}
 function tick(f){if(!enabled||GLV>=2||!f)return;init();const show=!(HOME.in||G.room||G.uw)&&SEA[2]<.7;state.root.visible=show;if(!show)return;const cx=Math.floor(f.x/8),cz=Math.floor(f.z/8);if(cx===state.cx&&cz===state.cz)return;state.cx=cx;state.cz=cz;
  const [stone,post,arm,frame,glass,roof,fin]=state.parts;let sn=0,ln=0;const R=PHONE?34:52;
  const nearby=state.placements.filter(p=>Math.hypot(p.x-f.x,p.z-f.z)<R).sort((a,b)=>Math.hypot(a.x-f.x,a.z-f.z)-Math.hypot(b.x-f.x,b.z-f.z));
  for(const p of nearby){const {x,z,angle,seed}=p,y=HT(x,z);if(y<WL+.45||Math.abs(HT(x+.4,z)-y)>.20||Math.abs(HT(x,z+.4)-y)>.20)continue;
   // Keep village center, home and alternate biome roads clear.
   if(Math.hypot(x-P.vil[0],z-P.vil[1])<13||Math.hypot(x-P.home[0],z-P.home[1])<9||TWN.some(t=>Math.hypot(x-t.x,z-t.z)<t.R*.85)||Math.hypot(x,z)>160)continue;
   if(p.kind===0){if(sn>=stone.instanceMatrix.count||seed<.20)continue;const s=.29+seed*.19;put(stone,sn,x,y+.012,z,s,.50,s*.78,angle);tint.set('#928877').lerp(new T3.Color('#b5a88b'),seed);stone.setColorAt(sn++,tint);}
   else{if(ln>=post.instanceMatrix.count||pathD(x,z)<2.4)continue;const ax=Math.cos(angle)*.19,az=-Math.sin(angle)*.19;put(post,ln,x,y+.78,z,1,1,1,angle);put(arm,ln,x+ax,y+1.53,z+az,1,1,1,angle,Math.PI/2);const X=x+ax*1.9,Z=z+az*1.9;put(frame,ln,X,y+1.31,Z,1,1,1,angle);put(glass,ln,X,y+1.31,Z,1,1,1,angle);put(roof,ln,X,y+1.55,Z,1,1,1,angle+Math.PI/4);put(fin,ln,X,y+1.68,Z,1,1,1);ln++;}
  }
  stone.count=sn;if(stone.instanceColor)stone.instanceColor.needsUpdate=true;for(const m of state.parts){if(m!==stone)m.count=ln;m.instanceMatrix.needsUpdate=true;}
 }
 return Object.assign(state,{tick});
})();
if(EDEM_TRAILS.enabled){const edTrailWorld=worldTick;let edTrailFailed=false;worldTick=function(t,f){edTrailWorld(t,f);if(!edTrailFailed)try{EDEM_TRAILS.tick(f)}catch(e){edTrailFailed=true;console.warn('EDEM trails:',e)}};}
