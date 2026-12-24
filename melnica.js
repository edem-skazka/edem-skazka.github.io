// ---------- мельницы и шатры: камень, дранка, парусина ----------
const MLN9={er:0,n:0};
function mlnMats(){const M=kldMats(),weave=dvTex((x,r)=>{x.fillStyle='#f4efe4';x.fillRect(0,0,512,512);for(let i=0;i<512;i+=6){x.fillStyle=`rgba(120,100,80,${.08+r()*.08})`;x.fillRect(i,0,2,512);x.fillRect(0,i,512,2)}dvNoise(x,r,2600,.1)});
 const cl=(c,o={})=>dvTri({side:2,roughness:.85,color:c,...o},weave,1.6),C_=(c,o={})=>dvP(c,{roughness:.6,...o});
 return{...M,plaster:cl('#f4ead6'),canvas:cl('#f6ecd4',{emissive:'#2a2418'}),cloth_w:cl('#fbf4e6'),cloth_y:cl('#e8b83a'),cloth_g:cl('#3f7a58'),cloth_b:cl('#35508a'),brass:C_('#d8a840',{metalness:.85,roughness:.3}),glass_d:C_('#2a4a66',{roughness:.05,metalness:.6,emissive:'#3a2c10',emissiveIntensity:.5}),lamp_glass:C_('#ffe8b0',{emissive:'#ffc860',emissiveIntensity:1.6}),_cl:cl}}
{const put=(list,to,M,swap)=>{for(const{m,g}of list){const o=new T3.Mesh(g,(swap&&swap[m])||M[m]||M.st1);o.castShadow=!PHONE;o.receiveShadow=true;to.add(o);MLN9.n++}};
 const fail=e=>{MLN9.er=String(e);console.warn('мельница',e)};let MM=null;const mats=()=>MM||(MM=mlnMats());
 txLoad('mill').then(R=>{const M=mats();for(const[g,w]of MILL7){put(R.parts.body,g,M);put(R.parts.sails,w,M)}}).catch(fail);
 txLoad('tent').then(R=>{const M=mats(),C={};for(const[g,c]of TENT7){C[c]=C[c]||M._cl(new T3.Color(c).multiplyScalar(1.7).getStyle());put(R.parts.tent,g,M,{cloth_r:C[c]})}}).catch(fail)}
