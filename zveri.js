// ---------- злодеи: натуральные, все разные ----------
const ZVR={M:null,er:0,n:0};
function zvrMats(){if(ZVR.M)return ZVR.M;
 const spot=(base,cols,n,r0,r1)=>dvTex((x,r)=>{x.fillStyle=base;x.fillRect(0,0,512,512);for(let i=0;i<n;i++){x.fillStyle=cols[r()*cols.length|0];x.globalAlpha=.25+r()*.55;x.beginPath();x.ellipse(r()*512,r()*512,r0+r()*r1,(r0+r()*r1)*(.4+r()*.6),r()*3,0,7);x.fill()}x.globalAlpha=1;dvNoise(x,r,2600,.14)});
 const T=(t,k,o={})=>dvTri({color:'#ffffff',roughness:.65,...o},t,k),P_=(c,o={})=>dvP(c,{roughness:.6,side:2,...o});
 const fur=spot('#4a342a',['#241712','#6e4e3c','#8a6a52'],2600,1,5),shl=spot('#a8401c',['#6e2210','#d8702c','#e8a060','#40140c'],1100,3,16),chi=spot('#3a1c10',['#1a0c06','#6a2e14','#2a1408'],500,8,30),hdg=spot('#8a6a48',['#5a4028','#b89a74','#3a2818'],2400,2,7),cap=spot('#b81e10',['#8a0e08','#e0421c','#c82a14'],800,6,30);
 return ZVR.M={chitin:T(chi,2.2,{roughness:.16,metalness:.35,clearcoat:1,clearcoatRoughness:.08}),chitin2:T(chi,2.6,{roughness:.24,metalness:.3,clearcoat:1,color:'#b0a090'}),horn:P_('#3a1a0c',{roughness:.22,clearcoat:.8}),leg:P_('#1c100a',{roughness:.3,clearcoat:.6}),belly:P_('#2a160c',{roughness:.5}),
  eyew:P_('#140c08',{roughness:.06,clearcoat:1}),iris:P_('#4a2a10',{roughness:.05,clearcoat:1}),pupil:P_('#050302',{roughness:.02,clearcoat:1}),glint:P_('#ffffff',{emissive:'#ffffff',emissiveIntensity:.9}),
  hedge:T(hdg,2.4,{color:'#9a8a7a'}),face:T(hdg,3,{color:'#ffe8cc',roughness:.85}),nose:P_('#1a0e0a',{roughness:.25}),ear:P_('#c8807a',{roughness:.7}),spine:P_('#4a3624',{roughness:.45}),spine_l:P_('#d8c49c',{roughness:.45}),
  fur:T(fur,3.2,{roughness:.9}),fur2:T(fur,3.2,{roughness:.95,color:'#ffd8b8'}),skin:P_('#5a3a32',{roughness:.55}),wing:P_('#3a221e',{roughness:.45,transparent:true,opacity:.93,emissive:'#1a0806'}),claw:P_('#e8dcc4',{roughness:.3}),
  shell:T(shl,2.2,{roughness:.3,clearcoat:.8}),shell2:T(shl,3,{roughness:.35,color:'#c89a80'}),shellb:T(shl,3,{color:'#fff0d8',roughness:.45}),
  stem:T(spot('#e8dcc0',['#c8b490','#fff6e4','#a89068'],900,2,10),2.4,{roughness:.85}),gill:P_('#e8d8b4',{roughness:.9}),cap:T(cap,1.8,{roughness:.22,clearcoat:.9}),wart:P_('#f4ecd4',{roughness:.85}),grass:P_('#4a7a24',{roughness:.9}),mouth:P_('#4a1a14',{roughness:.6})}}
function zvrAdd(name,parent){const g=new T3.Group();parent.add(g);txLoad('zveri').then(R=>{const M=zvrMats();for(const{m,g:G_}of R.parts[name]){const o=new T3.Mesh(G_,M[m]||M.skin);o.castShadow=!PHONE;noSnow(o);g.add(o);ZVR.n++}}).catch(e=>{ZVR.er=String(e)});return g}
MKB.shroom=(e,b)=>{zvrAdd('shroom_stem',b);const c=e.cap=GR_(b,0,.56,0);zvrAdd('shroom_cap',c)};
MKB.bat=(e,b)=>{zvrAdd('bat_body',b);const h=GR_(b,0,.21,.10);zvrAdd('bat_head',h);const wg=s=>{const o0=GR_(b,s*.11,.07,0),o=GR_(o0);o.rotation.x=-.85;zvrAdd(s>0?'bat_wl':'bat_wr',o);return o0};e.wr=wg(-1);e.wl=wg(1)};
MKB.crab=(e,b)=>{zvrAdd('crab_body',b);e.legs=[];for(const s of[-1,1]){for(let i=0;i<3;i++){const o=GR_(b,s*.38,.28,.12-i*.18);o.rotation.y=s*(-.25+i*.3);const l=GR_(o);zvrAdd(s>0?'crab_lgL':'crab_lgR',l);e.legs.push(l)}
 const c=GR_(b,s*.38,.33,.24);zvrAdd(s>0?'crab_arL':'crab_arR',c);const k=GR_(c,s*.06,.02,.34);zvrAdd('crab_hand',k);const u=GR_(k,0,.04,.11);zvrAdd('crab_up',u);zvrAdd('crab_dn',GR_(k,0,-.05,.11));e[s<0?'cR':'cL']=c;e[s<0?'uR':'uL']=u}};
// жук и колючка: вместо игрушечных фигурок ставим настоящих зверей
{const m0=mkFoe;mkFoe=function(k,x,z,big){const e=m0(k,x,z,big);if(e&&(k==='beetle'||k==='thorn')){for(const c of[...e.body.children])e.body.remove(c);const s=k==='beetle'?1.05:1.15;zvrAdd(k,e.body).scale.setScalar(s)}return e}}
txLoad('zveri').catch(e=>{ZVR.er=String(e)});
