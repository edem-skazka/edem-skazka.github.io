// ---------- Новые герои: реалистичные модели поверх прежних скелетов ----------
const RH9={c:{},age:1,sc:.92,
 col:{eva:{skin:'#d9a283',iris:'#56884d',hair:['#96703e','#e6c88b'],lash:'#302015',brow:'#73502c'},adam:{skin:'#d59d7f',iris:'#4a7ea8',hair:['#76542a','#cfa96a'],lash:'#33241a',brow:'#6e5028'},
  paulina:{skin:'#d39a7c',iris:'#6a3c1a',hair:['#2a150a','#6e4024'],lash:'#1c100a',brow:'#33201a'},arina:{skin:'#d79f80',iris:'#22120a',hair:['#5a3c18','#a8844c'],lash:'#120a06',brow:'#6e5030'},agnesha:{skin:'#d09878',iris:'#4a2a16',hair:['#070606','#2a2220'],lash:'#0e0a08',brow:'#17110e'}},
 names:['hips','chest','head','armR','foreR','handR','legR','shinR','footR','armL','foreL','handL','legL','shinL','footL'],
 par:{chest:'hips',head:'chest',armR:'chest',foreR:'armR',handR:'foreR',legR:'hips',shinR:'legR',footR:'shinR',armL:'chest',foreL:'armL',handL:'foreL',legL:'hips',shinL:'legL',footL:'shinL'}};
const rhOn=()=>true;
// платье и жилет не тянутся за поднятой рукой: за рукой идёт только рукав
function rhNoRib(g,P,k){const p=g.attributes.position,I=g.attributes.skinIndex,W=Uint8Array.from(g.attributes.skinWeight.array),ID=Uint8Array.from(I.array),arm=[[P.armR,P.foreR,P.handR],[P.armL,P.foreL,P.handL]],k_=Math.abs(P.armR[0])/.12,slv=/shirt|collar/.test(k),r0=(slv?.052:.038)*k_,r1=(slv?.085:.062)*k_,isA=b=>(b>=3&&b<=5)||(b>=9&&b<=11);
 const seg=(x,y,z,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],t=clamp(((x-a[0])*dx+(y-a[1])*dy+(z-a[2])*dz)/(dx*dx+dy*dy+dz*dz),0,1);return Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t,z-a[2]-dz*t)};let n=0;
 for(let i=0;i<p.count;i++){const o=i*4;let aw=0;for(let j=0;j<4;j++)if(isA(ID[o+j]))aw+=W[o+j];if(!aw)continue;const x=p.getX(i),y=p.getY(i),z=p.getZ(i),A=arm[x*P.armR[0]>0?0:1],d=Math.min(seg(x,y,z,A[0],A[1]),seg(x,y,z,A[1],A[2]));let keep=1-sst(r0,r1,d);if(!slv)keep=0;if(keep>.99)continue;
  const to=y<P.chest[1]-.04?0:1;let moved=0,slot=-1,low=-1;for(let j=0;j<4;j++){if(isA(ID[o+j])){const c=W[o+j],nw=Math.round(c*keep);moved+=c-nw;W[o+j]=nw;if(low<0||nw<W[o+low])low=j}else if(ID[o+j]===to)slot=j}
  if(slot<0){for(let j=0;j<4;j++)if(!W[o+j]){slot=j;break}if(slot<0){slot=low;moved+=W[o+slot];W[o+slot]=0}ID[o+slot]=to;W[o+slot]=0}W[o+slot]=Math.min(255,W[o+slot]+moved);n++}
 g.setAttribute('skinIndex',new T3.BufferAttribute(ID,4));g.setAttribute('skinWeight',new T3.BufferAttribute(W,4,true));return n}
/* новые фигуры для тех, кем раньше были «куклы»: друг в совместной игре и волшебница Оля.
   Старый скелет только задаёт движения, видна новая фигура. */
const RHX=[];RH9.col.olya={skin:'#d9a890',iris:'#6a4a9a',hair:['#07060a','#2c2438'],lash:'#0c080c',brow:'#140e14'};RH9.file={olya:'arina'};
function rhSkin(E,o){const x=Object.assign({E,age:1,fit:null,acc:[],m:null,p:null,bad:0},o);RHX.push(x);return x}
function rhExtra(x,m){for(const h of m.held)h.removeFromParent();m.held=[];const bn=new Map(Object.entries(x.E.B).map(([n,b])=>[b,n]));
 for(const a of x.acc){const n=bn.get(a.parent);if(!n||!m.bones[n])continue;const w=new T3.Group(),c=a.clone(true);w.add(c);c.traverse(q=>{q.visible=true});if(n==='head'){w.scale.setScalar(.72);w.position.y=-.09}m.bones[n].add(w);m.held.push(w)}
 const f=x.fit;if(f)for(const k in m.cloth){const c=m.cloth[k],col=k==='stocking'||k==='trousers'||k==='denim'?f.leg||(k!=='stocking'&&f.sk):k==='boot'?f.sh:c.y>m.P.hips[1]?f.top:f.sk;if(col)c.mat.color.set(col);else c.mat.color.copy(c.o)}}
function rhExt(hid){for(const x of RHX){const E=x.E,m=x.m;if(!rhShown(E.root)){if(m)m.root.visible=false;continue}
 if(!m){if(x.bad>3)continue;if(!x.p)x.p=rhLoad(x.nm,x.age).then(q=>{q.root.visible=false;sc.add(q.root);x.m=q;x.dirty=1}).catch(e=>{x.bad++;x.p=null;console.warn('фигура не загрузилась '+x.nm+' '+e)})}
 E.root.traverse(o=>{if((o.isMesh||o.isSprite&&!x.keepGlow)&&o.visible&&!o.userData.keep){o.visible=false;hid.push(o)}});if(!m)continue;
 if(x.dirty){x.dirty=0;rhExtra(x,m);x.init&&x.init(m)}
 for(const n of RH9.names){const b=E.B[n];if(b)m.bones[n].rotation.copy(b.rotation);else m.bones[n].rotation.set(0,0,0)}
 E.root.updateWorldMatrix(true,true);E.root.matrixWorld.decompose(rhV,rhQ,rhS);const R=m.root;let k=RH9.sc;
 if(x.fitH){let y=0;for(let b=E.B.head;b&&b.isBone;b=b.parent)y+=b.o.y;k=y/m.P.head[1]}const s=rhS.x*k;R.quaternion.copy(rhQ);R.scale.setScalar(s);
 if(E.B.legR.rotation.x<-.9&&E.B.legL.rotation.x<-.9){const hp=E.B.hips.getWorldPosition(V3());rhOff.set(0,m.P.hips[1]*s,0).applyQuaternion(rhQ);R.position.copy(hp).sub(rhOff)}
 else{R.position.copy(rhV);R.position.y+=(E.B.hips.position.y-E.B.hips.o.y)*rhS.x}
 R.visible=true}}
async function rhLoad(nm,age){const key=((RH9.file||{})[nm]||nm)+(age>1?age:''),q='';
 const[J,B,map]=await Promise.all([fetch('r/'+key+'.json'+q).then(r=>{if(!r.ok)throw 0;return r.json()}),fetch('r/'+key+'.bin'+q).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}),new T3.TextureLoader().loadAsync('r/'+key+'_skin.jpg'+q)]);
 map.colorSpace=T3.SRGBColorSpace;map.anisotropy=8;
 const evaRef=nm==='eva'&&new URLSearchParams(location.search).get('art')!=='0';
 const palette=evaRef?{iris:'#80502f',hair:['#57331f','#b78b58'],lash:'#30201a',brow:'#785032'}:{};
 const M=KMAT(T3,{...RH9.col[nm],...palette,map}),root=new T3.Group(),bones={},P=J._.joints;
 if(evaRef){const colors={dress:'#a32939',shirt:'#a32939',red:'#a32939',collar:'#a32939',stocking:'#e8decb',boot:'#62412c',vest:'#527da6',tunic:'#527da6'};for(const k in colors)if(M[k])M[k].color.set(colors[k]);}
 for(const n of RH9.names){const b=new T3.Bone(),p=RH9.par[n],o=p?P[p]:[0,0,0];b.position.set(P[n][0]-o[0],P[n][1]-o[1],P[n][2]-o[2]);(p?bones[p]:root).add(b);bones[n]=b;b.userData.o=b.position.clone()}
 root.updateMatrixWorld(true);const sk=new T3.Skeleton(RH9.names.map(n=>bones[n])),cloth={};
 for(const k in J){if(k==='_')continue;const e=J[k],g=new T3.BufferGeometry(),at=(A,o,c,norm)=>new T3.BufferAttribute(new A(B,o,e.n*c),c,norm);
  g.setAttribute('position',new T3.Float16BufferAttribute(new Uint16Array(B,e.p,e.n*3),3));g.setAttribute('normal',at(Int8Array,e.nr,3,true));
  for(const a in e.a){const[o,c,t]=e.a[a];g.setAttribute(a,t==='u1'?at(Uint8Array,o,c,true):t==='i1'?at(Int8Array,o,c,true):new T3.Float16BufferAttribute(new Uint16Array(B,o,e.n*c),c))}
  g.setIndex(new T3.BufferAttribute(new(e.i32?Uint32Array:Uint16Array)(B,e.ix,e.i),1));
  const mat=M[k]||new T3.MeshStandardMaterial({color:'#888',side:2});mat.defines={...mat.defines,NOSNOW:1};let m;
  if(k==='eyeL'||k==='eyeR'){m=new T3.Mesh(g,mat);const c=J._.eyes[k==='eyeL'?0:1];m.position.set(c[0]-P.head[0],c[1]-P.head[1],c[2]-P.head[2]);bones.head.add(m)}
  else{g.setAttribute('skinIndex',at(Uint8Array,e.si,4));g.setAttribute('skinWeight',at(Uint8Array,e.sw,4,true));if(!/^(skin|hand|hair|lash|brow)$/.test(k)&&!G.f.noRib)rhNoRib(g,P,k);m=new T3.SkinnedMesh(g,mat);root.add(m);m.bind(sk,new T3.Matrix4());m.frustumCulled=false;m.castShadow=!/hair|lash|brow|metal|sole/.test(k)||(k==='hair'&&!PHONE);m.receiveShadow=true}
  m.name=k;try{if(typeof edemDetail==='function')edemDetail(m,k,e,P,nm);if(typeof EDEM_CRAFT!=='undefined')EDEM_CRAFT.refine(m,k,e,P,nm);if(typeof edemHeroArt==='function')edemHeroArt(m,k,e,P,nm)}catch(err){console.warn('EDEM hero art:',err)};try{if(nm==='eva'&&typeof EDEM_EVA!=='undefined')EDEM_EVA.refine(m,k,J._,Number(age));else if(typeof EDEM_FACE!=='undefined')EDEM_FACE.refine(m,k,J._,nm)}catch(err){console.warn('EDEM face:',err)};if(nm==='eva'&&typeof EDEM_EVA_FINISH!=='undefined')try{EDEM_EVA_FINISH.finish(m,k,Number(age),J._)}catch(e){console.warn('Eva finish:',e)};if(nm==='eva'&&k==='hair'&&typeof EDEM_EVA_HAIR!=='undefined')try{EDEM_EVA_HAIR.prepare(m,J._,Number(age))}catch(e){console.warn('Eva hair:',e)};if(!/skin|hand|hair|lash|brow|eye|shirt|collar|metal|leather|strap|pouch|sole|red|sash/.test(k)){m.geometry.computeBoundingBox();cloth[k]={mat,o:mat.color.clone(),y:(m.geometry.boundingBox.min.y+m.geometry.boundingBox.max.y)/2}}}
 if(nm==='eva'&&typeof EDEM_EVA_FINISH!=='undefined')try{EDEM_EVA_FINISH.decorate(root,Number(age),J._)}catch(e){console.warn('Eva ornaments:',e)};
 if(nm==='eva'&&typeof EDEM_EVA_EXPRESSION!=='undefined')try{EDEM_EVA_EXPRESSION.prepare(root,J._,Number(age))}catch(e){console.warn('Eva expression:',e)};
 if(nm==='eva'&&typeof EDEM_EVA_EMOTION!=='undefined')try{EDEM_EVA_EMOTION.prepare(root,J._,Number(age))}catch(e){console.warn('Eva emotion:',e)};
 return{key,nm,age,root,bones,P,cloth,wiz:null,acc:null,held:[]}}
// модель для персонажа: пока грузится, виден прежний
function rhGet(nm){const age=G.f.age||1,key=nm+(age>1?age:''),c=RH9.c[key];if(c)return c.m;const o=RH9.c[key]={m:null};rhLoad(nm,age).then(m=>{o.m=m;m.root.visible=false;m.root.userData.keep=1;m.root.traverse(q=>q.userData.hero=1);sc.add(m.root)}).catch(e=>{console.warn('новый герой не загрузился '+key+' '+e+' '+(e&&e.stack));const F=RH9.fail||(RH9.fail={});F[nm]=(F[nm]||0)+1;setTimeout(()=>{delete RH9.c[key]},Math.min(20000,3000*F[nm]))});return null}
// наряд: цвета и волшебные вещи
function rhWiz(m){const g=m.root,was=new Set(g.children);for(const n of RH9.names)m.bones[n].rotation.set(0,0,0);const p0=g.position.clone(),q0=g.quaternion.clone(),s0=g.scale.clone();g.position.set(0,0,0);g.quaternion.identity();g.scale.setScalar(1);g.updateMatrixWorld(true);
 try{WIZ(T3,g,m.nm)}catch(e){console.warn('наряд чародея',e)}g.updateMatrixWorld(true);const h=m.P.head[1],add=g.children.filter(c=>!was.has(c)),out=[];
 for(const c of add){c.traverse(o=>{if(o.material)o.material.defines={...o.material.defines,NOSNOW:1}});const w=new T3.Box3().setFromObject(c),y=(w.min.y+w.max.y)/2,x=(w.min.x+w.max.x)/2;
  const b=y>h?'head':x<-.14&&y<h*.75?'handR':'chest';m.bones[b].attach(c);out.push(c)}
 g.position.copy(p0);g.quaternion.copy(q0);g.scale.copy(s0);return out}
const rhGrey=['top','sk','leg','sh'];
function rhDress(m,i,H){const f=(typeof TNT==='function'?TNT(i,G.fit[i]):0)||FL(i)[G.fit[i]]||{};
 if(m.nm==='eva'&&typeof EDEM_EVA_FINISH!=='undefined'){m.referenceFit=G.fit[i]===0;EDEM_EVA_FINISH.wear(m,f);}
 for(const k in m.cloth){const c=m.cloth[k],col=f.wiz?0:k==='stocking'||k==='trousers'||k==='denim'?f.leg||(k!=='stocking'&&f.sk):k==='boot'?f.sh:c.y>m.P.hips[1]?f.top:f.sk;if(m.nm==='eva'&&Number(m.age)===1&&G.fit[i]===0&&!f.wiz&&new URLSearchParams(location.search).get('art')!=='0')c.mat.color.copy(c.o);else if(col)c.mat.color.set(col);else c.mat.color.copy(c.o)}
 if(f.wiz&&!m.wiz&&window.WIZ&&/paul|arin|eva|adam|agn/.test(m.nm))m.wiz=rhWiz(m);for(const o of m.wiz||[])o.visible=!!f.wiz;
 // украшения прежнего наряда (короны, крылья, шапки) переносим на новую фигуру
 for(const o of m.held)o.removeFromParent();m.held=[];if(f.wiz)return;
 const bn=new Map(Object.entries(H.B).map(([n,b])=>[b,n]));
 for(const a of H.acc||[]){const n=bn.get(a.parent);if(!n||!m.bones[n])continue;let skin=false;a.traverse(o=>{if(o.isSkinnedMesh)skin=true});if(skin)continue;const c=a.clone(true),w=new T3.Group();w.add(c);c.traverse(o=>{o.visible=true});
  if(n==='head'){w.scale.setScalar(.72);w.position.y=-.09}m.bones[n].add(w);m.held.push(w)}}
const rhShown=o=>{for(;o;o=o.parent){if(!o.visible)return false;if(o===sc)return true}return false};
const rhV=V3(),rhQ=new T3.Quaternion(),rhS=V3(),rhOff=V3();
// позы: копируем движения прежнего скелета; у Адама своя походка (его прежний скелет сидел верхом)
function rhPose(m,H,h,i){const B=m.bones,adam=H.name==='adam';
 for(const n of RH9.names){const s=H.B[n];if(s)B[n].rotation.copy(s.rotation);else B[n].rotation.set(0,0,0)}
 const seated=G.ride||(H.B.legR&&!adam&&H.B.legR.rotation.x<-.9&&H.B.legL.rotation.x<-.9);
 if(adam){const r=h.run||0,q=S(h.ph||0),c=C(h.ph||0);
  if(seated){rot(B.legR,-1.25,0,-.45);rot(B.legL,-1.25,0,.45);rot(B.shinR,1.3,0,.2);rot(B.shinL,1.3,0,-.2)}
  else if(h.air){rot(B.legR,-.9,0,0);rot(B.legL,.35,0,0);rot(B.shinR,1.1,0,0);rot(B.shinL,.7,0,0)}
  else{rot(B.legR,-r*q*.95,0,0);rot(B.legL,r*q*.95,0,0);rot(B.shinR,r*(.3+Math.max(0,-c)*1.15),0,0);rot(B.shinL,r*(.3+Math.max(0,c)*1.15),0,0)}
  if(!(h.atk>0)&&!(h.horn>0)&&!seated){rot(B.armR,-r*q*.7,0,-.05);rot(B.armL,r*q*.7,0,.05);rot(B.foreR,-.25-r*.6,0,0);rot(B.foreL,-.25-r*.6,0,0)}
  B.hips.rotation.set(r*.08,0,0)}
 return seated}
function rhSlot(i){const h=hero[i],H=i&&PAIR&&PXS?PXS.E:i?AD.A:EV.E;return{h,H}}
function rhFrame(){const used=new Set(),hid=[];if(!rhOn()){for(const k in RH9.c){const m=RH9.c[k].m;if(m)m.root.visible=false}return hid}
 /* второй «кукольный» герой на волке в игре больше не участвует */const A1=hero[1];if(A1&&A1.g&&A1.g.visible){A1.g.visible=false}
 for(const i of[0,1]){const{h,H}=rhSlot(i);if(!H||!RH9.col[H.name])continue;const m=rhGet(H.name);if(!m){if(H.name!=='eva'&&!(RH9.fail&&RH9.fail[H.name])){/* старую фигурку не показываем, пока грузится новая */H.root.traverse(o=>{if((o.isMesh||o.isSprite)&&o.visible){o.visible=false;hid.push(o)}})}continue}
  if(!rhShown(H.root))continue;used.add(m);const adam=H.name==='adam',res=anFrame(m,H,h,i),seated=res.seated;
  if(m.nm==='eva'&&typeof EDEM_EVA_MOTION!=='undefined')try{EDEM_EVA_MOTION.apply(m,h,i,res,anState(m),G.t)}catch(e){if(!m.motionError){m.motionError=true;console.warn('Eva motion:',e)}}
  if(m.nm==='eva'&&typeof EDEM_EVA_HAIR!=='undefined')try{EDEM_EVA_HAIR.tick(m,h,G.t)}catch(e){if(!m.hairError){m.hairError=true;console.warn('Eva hair motion:',e)}}
  if(m.nm==='eva'&&typeof EDEM_EVA_EXPRESSION!=='undefined')try{EDEM_EVA_EXPRESSION.tick(m,h,i,G.t,G.st==='play'&&!anSpecial(h,i)&&!h.air&&!h.fp&&!h.roll&&!h.atk&&!h.bw&&!h.shoot)}catch(e){if(!m.expressionError){m.expressionError=true;console.warn('Eva expression tick:',e)}}
  if(m.nm==='eva'&&typeof EDEM_EVA_EMOTION!=='undefined')try{EDEM_EVA_EMOTION.tick(m,h,G.t,G.st==='talk'?(G.who==='e'?'speak':'listen'):G.st==='play'?'play':'neutral')}catch(e){if(!m.emotionError){m.emotionError=true;console.warn('Eva emotion tick:',e)}}
  const key=PAIR+i+'_'+G.fit[i]+JSON.stringify((G.f.tint||{})[(i&&PR2?'s':i)+'_'+G.fit[i]]||'');if(m.acc!==H.acc||m.key_!==key){m.acc=H.acc;m.key_=key;rhDress(m,i,H)}
  H.root.updateWorldMatrix(true,true);H.root.matrixWorld.decompose(rhV,rhQ,rhS);const R=m.root,s=rhS.x*RH9.sc;R.quaternion.copy(rhQ);R.scale.setScalar(s);
  if(res.bob!==undefined)anPlace(m,h,res,s);
  else if(seated){const hp=H.B.hips.getWorldPosition(V3());rhOff.set(0,(m.P.hips[1]-(adam&&G.ride?.085:0))*s,0).applyQuaternion(rhQ);R.position.copy(hp).sub(rhOff)}
  else if(adam)R.position.copy(h.p);
  else{const bob=H.B.hips.position.y-H.B.hips.o.y;R.position.copy(rhV);R.position.y+=bob*rhS.x}
  R.visible=true;
  H.root.traverse(o=>{if((o.isMesh||o.isSprite)&&o.visible){o.visible=false;hid.push(o)}});
 }
 for(const k in RH9.c){const m=RH9.c[k].m;if(m&&!used.has(m)&&!m.ext)m.root.visible=false}
 try{rhExt(hid)}catch(e){if(!RH9.errX){RH9.errX=e.message;console.warn('новые фигуры',e)}}
 return hid}
// перед каждым кадром подменяем фигуры, после кадра возвращаем всё как было
{const r0=rd.render.bind(rd);let busy=0;rd.render=function(s,c){if(s!==sc||busy)return r0(s,c);busy=1;let hid=[];try{hid=rhFrame()}catch(e){if(!RH9.err){RH9.err=e.message;console.warn('новые герои',e)}}
 try{r0(s,c)}finally{for(const o of hid)o.visible=true;busy=0}}}
