// ---------- злодеи: натуральные, все разные ----------
const ZVR={M:{},T:null,er:0,n:0};
const ZVT=['#ffffff','#c8d8a8','#ffd0b0'],ZVK={pupil:1,iris:1,eyew:1,glint:1};
function zvrMats(v=0){if(ZVR.M[v])return ZVR.M[v];
 const spot=ZVR.T&&ZVR.T.spot||((base,cols,n,r0,r1)=>dvTex((x,r)=>{x.fillStyle=base;x.fillRect(0,0,512,512);for(let i=0;i<n;i++){x.fillStyle=cols[r()*cols.length|0];x.globalAlpha=.25+r()*.55;x.beginPath();x.ellipse(r()*512,r()*512,r0+r()*r1,(r0+r()*r1)*(.4+r()*.6),r()*3,0,7);x.fill()}x.globalAlpha=1;dvNoise(x,r,2600,.14)}));
 const T=(t,k,o={})=>dvTri({color:'#ffffff',roughness:.65,...o},t,k),P_=(c,o={})=>dvP(c,{roughness:.6,side:2,...o});
 const X=ZVR.T||(ZVR.T={spot,fur:spot('#4a342a',['#241712','#6e4e3c','#8a6a52'],2600,1,5),shl:spot('#a8401c',['#6e2210','#d8702c','#e8a060','#40140c'],1100,3,16),chi:spot('#3a1c10',['#1a0c06','#6a2e14','#2a1408'],500,8,30),hdg:spot('#8a6a48',['#5a4028','#b89a74','#3a2818'],2400,2,7),cap:spot('#b81e10',['#8a0e08','#e0421c','#c82a14'],800,6,30)});const{fur,shl,chi,hdg,cap}=X;
 const sp=(n,a,b,c,d,e)=>X[n]||(X[n]=spot(a,b,c,d,e)),boar=sp('boar','#54402e',['#2a1c12','#786048','#9a8060'],3200,1,4),frg=sp('frg','#4c8a2c',['#2c5a18','#80b83c','#a8c858','#1e4010'],900,4,20),snl=sp('snl','#a87840',['#6a4420','#d8b070','#4a2c14','#e8d0a0'],900,4,24),slg=sp('slg','#c8b488',['#a89060','#e8dcb4','#8a7850'],1600,2,8),liz=sp('liz','#5a8a38',['#2e5a20','#90b040','#c8b848','#38481c'],2600,3,8),mf=sp('mf','#b89870',['#80603c','#e8d0a8','#5a4028'],2800,1,4);
 const M={chitin:T(chi,2.2,{roughness:.16,metalness:.35,clearcoat:1,clearcoatRoughness:.08}),chitin2:T(chi,2.6,{roughness:.24,metalness:.3,clearcoat:1,color:'#b0a090'}),horn:P_('#3a1a0c',{roughness:.22,clearcoat:.8}),leg:P_('#1c100a',{roughness:.3,clearcoat:.6}),belly:P_('#2a160c',{roughness:.5}),
  eyew:P_('#140c08',{roughness:.06,clearcoat:1}),iris:P_('#4a2a10',{roughness:.05,clearcoat:1}),pupil:P_('#050302',{roughness:.02,clearcoat:1}),glint:P_('#ffffff',{emissive:'#ffffff',emissiveIntensity:.9}),
  hedge:T(hdg,2.4,{color:'#9a8a7a'}),face:T(hdg,3,{color:'#ffe8cc',roughness:.85}),nose:P_('#1a0e0a',{roughness:.25}),ear:P_('#c8807a',{roughness:.7}),spine:P_('#4a3624',{roughness:.45}),spine_l:P_('#d8c49c',{roughness:.45}),
  fur:T(fur,3.2,{roughness:.9}),fur2:T(fur,3.2,{roughness:.95,color:'#ffd8b8'}),skin:P_('#5a3a32',{roughness:.55}),wing:P_('#3a221e',{roughness:.45,transparent:true,opacity:.93,emissive:'#1a0806'}),claw:P_('#e8dcc4',{roughness:.3}),
  shell:T(shl,2.2,{roughness:.3,clearcoat:.8}),shell2:T(shl,3,{roughness:.35,color:'#c89a80'}),shellb:T(shl,3,{color:'#fff0d8',roughness:.45}),
  stem:T(X.stem||(X.stem=spot('#e8dcc0',['#c8b490','#fff6e4','#a89068'],900,2,10)),2.4,{roughness:.85}),gill:P_('#e8d8b4',{roughness:.9}),cap:T(cap,1.8,{roughness:.22,clearcoat:.9}),wart:P_('#f4ecd4',{roughness:.85}),grass:P_('#4a7a24',{roughness:.9}),mouth:P_('#4a1a14',{roughness:.6}),
  boar:T(boar,3,{roughness:.9}),pig:P_('#b07868',{roughness:.5}),hoof:P_('#1e140e',{roughness:.35}),mane:P_('#241810',{roughness:.6}),
  frog:T(frg,2.2,{roughness:.3,clearcoat:.9}),frog2:P_('#3a6a1c',{roughness:.3,clearcoat:.8}),frogb:P_('#e0d890',{roughness:.4,clearcoat:.6}),
  snshell:T(snl,2.6,{roughness:.25,clearcoat:.9}),slug:T(slg,3,{roughness:.3,clearcoat:.8}),
  liz:T(liz,3,{roughness:.45,clearcoat:.4}),lizb:P_('#d8d088',{roughness:.6}),crest:P_('#c8782c',{roughness:.5}),
  wblack:P_('#1a1410',{roughness:.4,clearcoat:.4}),wyellow:P_('#f0b018',{roughness:.35,clearcoat:.5}),wwing:P_('#cfe4f0',{roughness:.1,transparent:true,opacity:.5,clearcoat:1,iridescence:1}),
  mfur:T(mf,3.5,{roughness:1}),mfur2:P_('#e0c8a0',{roughness:.9}),mwing:T(mf,2.2,{roughness:.8}),mwing2:P_('#c87838',{roughness:.8}),mspot:P_('#f0d880',{roughness:.7}),
  moss:T(sp('moss','#48701e',['#2a4a10','#6a9828','#88b838','#324c14'],3200,2,7),2.4,{roughness:1}),moss2:P_('#5c8a24',{roughness:1}),moss3:P_('#94bc3c',{roughness:1}),root:P_('#5a3c1e',{roughness:.9}),leafg:P_('#4c9428',{roughness:.6}),petal:P_('#f8f0f4',{roughness:.7}),mcap:P_('#c83c1c',{roughness:.4,clearcoat:.6}),stem2:P_('#e8dcc0',{roughness:.8}),cheek:P_('#d8705a',{roughness:.6}),
  racc:T(sp('racc','#7a726c',['#46403c','#a49c94','#5c544e','#c4bcb0'],3200,1,4),3.4,{roughness:.95}),raccd:P_('#2a2422',{roughness:.8}),raccw:P_('#e4ded4',{roughness:.9}),whisk:P_('#f4f0e8',{roughness:.5})};
 if(v){const c=new T3.Color(ZVT[v]);for(const k in M)if(!ZVK[k])M[k].color.multiply(c)}return ZVR.M[v]=M}
const ZV2={boar:1,frog:1,snail:1,lizard:1,wasp_body:1,wasp_wl:1,wasp_wr:1,moth_body:1,moth_wl:1,moth_wr:1};
const ZV3={mossy:1,racc_body:1,racc_head:1,racc_arm:1,racc_leg:1,golem_moss:1,golem_hmoss:1};
function zvrAdd(name,parent,v=0){const g=new T3.Group();parent.add(g);txLoad(ZV3[name]?'zveri3':ZV2[name]?'zveri2':'zveri').then(R=>{const M=zvrMats(v);for(const{m,g:G_}of R.parts[name]){const o=new T3.Mesh(G_,M[m]||M.skin);o.castShadow=!PHONE;noSnow(o);g.add(o);ZVR.n++}}).catch(e=>{ZVR.er=String(e)});return g}
// облик выбирается так, чтобы рядом не было двух одинаковых
function zvrPick(L){const n=k=>foes.reduce((s,f)=>s+(f.look===k&&!(f.hp<=0)?1:0),0)*10+(ZVR.seen[k]||0);let best=null,bn=1e9;for(const k of L){const q=n(k)+Math.random()*.9;if(q<bn){bn=q;best=k}}ZVR.seen[best]=(ZVR.seen[best]||0)+1;return best}
ZVR.seen={};const ZVW={beetle:1.05,thorn:1.15,boar:1.15,frog:1.2,snail:1.15,lizard:1.25},ZVV=()=>Math.random()*3|0;
MKB.shroom=(e,b)=>{const v=ZVV();zvrAdd('shroom_stem',b);const c=e.cap=GR_(b,0,.56,0);zvrAdd('shroom_cap',c,v)};
MKB.bat=(e,b)=>{const look=e.k==='bat'?zvrPick(['bat','wasp','moth']):'bat',v=ZVV();e.look=look;
 if(look==='bat'){zvrAdd('bat_body',b,v);const h=GR_(b,0,.21,.10);zvrAdd('bat_head',h,v);const wg=s=>{const o0=GR_(b,s*.11,.07,0),o=GR_(o0);o.rotation.x=-.85;zvrAdd(s>0?'bat_wl':'bat_wr',o,v);return o0};e.wr=wg(-1);e.wl=wg(1)}
 else{const h=GR_(b);h.scale.setScalar(1.45);zvrAdd(look+'_body',h,v);const wg=s=>{const o=GR_(h,s*.06,.07,0);zvrAdd(look+(s>0?'_wl':'_wr'),o,v);return o};e.wr=wg(-1);e.wl=wg(1)}};
MKB.crab=(e,b)=>{const v=ZVV();zvrAdd('crab_body',b,v);e.legs=[];for(const s of[-1,1]){for(let i=0;i<3;i++){const o=GR_(b,s*.38,.28,.12-i*.18);o.rotation.y=s*(-.25+i*.3);const l=GR_(o);zvrAdd(s>0?'crab_lgL':'crab_lgR',l,v);e.legs.push(l)}
 const c=GR_(b,s*.38,.33,.24);zvrAdd(s>0?'crab_arL':'crab_arR',c,v);const k=GR_(c,s*.06,.02,.34);zvrAdd('crab_hand',k,v);const u=GR_(k,0,.04,.11);zvrAdd('crab_up',u,v);zvrAdd('crab_dn',GR_(k,0,-.05,.11),v);e[s<0?'cR':'cL']=c;e[s<0?'uR':'uL']=u}};
// вместо слизня — моховик, вместо бесёнка — енот, великан зарос мхом, рыцарь — настоящий жук в шлеме
MKB.slime=(e,b,k)=>{const j=e.jl=GR_(b);zvrAdd('mossy',j,k?2:ZVV())};
MKB.imp=(e,b)=>{const v=ZVV(),t=e.tor=GR_(b,0,.36,0);zvrAdd('racc_body',t,v);const h=e.hd=GR_(t,0,.42,.03);zvrAdd('racc_head',h,v);for(const s of[-1,1]){const a=GR_(t,s*.17,.22,0),q=zvrAdd('racc_arm',a,v);q.scale.x=s;e[s<0?'aR':'aL']=a;const l=GR_(b,s*.085,.28,0);zvrAdd('racc_leg',l,v);e[s<0?'lR':'lL']=l}};
{const g0=MKB.golem;MKB.golem=(e,b,ice)=>{g0(e,b,ice);if(!ice){zvrAdd('golem_moss',e.tor);zvrAdd('golem_hmoss',e.hd)}}}
{const s0=mkShape;mkShape=function(k,e){s0(k,e);if(k==='bknight'){const b=e.body,h=b.children.find(c=>Math.abs(c.position.y-.30)<.001&&Math.abs(c.position.z-.22)<.001);if(h){for(const c of b.children.slice(0,b.children.indexOf(h)))b.remove(c);h.position.set(0,.31,.34);h.scale.setScalar(.78);zvrAdd('beetle',b)}}}}
// ходячие злодеи: шесть разных настоящих зверей, повадки прежние
{const m0=mkFoe;mkFoe=function(k,x,z,big){const e=m0(k,x,z,big);if(e&&(k==='beetle'||k==='thorn')){for(const c of[...e.body.children])e.body.remove(c);const look=e.look=zvrPick(Object.keys(ZVW));zvrAdd(look,e.body,ZVV()).scale.setScalar(ZVW[look]*(.88+Math.random()*.24))}return e}}
txLoad('zveri').catch(e=>{ZVR.er=String(e)});txLoad('zveri2').catch(e=>{ZVR.er=String(e)});txLoad('zveri3').catch(e=>{ZVR.er=String(e)});
