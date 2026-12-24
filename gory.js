// ---------- горы и холмы: скальные выходы, осыпи, валуны, кусты ----------
const GRY={g:new T3.Group(),n:0,er:0};
function gryInit(){let s=12345;const R_=()=>{s=s*48271%2147483647;return s/2147483647};
 const slope=(x,z)=>Math.hypot(HT(x+1.2,z)-HT(x-1.2,z),HT(x,z+1.2)-HT(x,z-1.2))/2.4;
 const ok=(x,z)=>HT(x,z)>WL+.6&&rD(x,z)>2.6&&trkD(x,z)>4&&!HBX.some(b=>Math.hypot(b[0]-x,b[1]-z)<b[2]+2)&&Math.hypot(x-P.vil[0],z-P.vil[1])>26;
 const A=[],B=[];
 const cluster=(x,z,big,L)=>{const n=3+(R_()*5|0),dir=R_()*6.283;for(let i=0;i<n;i++){const u=i?(R_()*2-1)*big*1.5:0,v=i?(R_()-.5)*big*.8:0,X=x+C(dir)*u+S(dir)*v,Z=z-S(dir)*u+C(dir)*v,sz=big*(i?.28+R_()*.45:1);const q_=sz*.7,h0=HT(X,Z),lo=Math.min(h0,HT(X+q_,Z),HT(X-q_,Z),HT(X,Z+q_),HT(X,Z-q_));const wx=X+84,wz=Z-(-64),tt=clamp((wx*7+wz*8.5)/121.25,-.3,1.2);if(Math.hypot(wx-7*tt,wz-8.5*tt)<6||h0-lo>sz*1.6)continue;L.push([X,Math.min(h0-sz*.22,lo+sz*.2),Z,sz,R_()*6.283,(R_()-.5)*.6])}};
 // главная гора: гребни и осыпи на склонах
 for(let i=0,n=0;i<1400&&n<(PHONE?34:60);i++){const a=R_()*6.283,r=5+Math.sqrt(R_())*32,x=P.mount[0]+S(a)*r,z=P.mount[1]+C(a)*r;if(!ok(x,z)||slope(x,z)<.55)continue;n++;cluster(x,z,.7+R_()*1.5,A)}
 // мелкая осыпь
 for(let i=0,n=0;i<2500&&n<(PHONE?170:340);i++){const a=R_()*6.283,r=Math.sqrt(R_())*38,x=P.mount[0]+S(a)*r,z=P.mount[1]+C(a)*r;if(!ok(x,z)||slope(x,z)<.3)continue;n++;const sz=.12+R_()*R_()*.45;if(slope(x,z)>1.5)continue;B.push([x,HT(x,z)-sz*.25,z,sz,R_()*6.283,R_()-.5])}
 // холмы по всей долине: выходы камня на крутых местах и вершинах
 for(let i=0,n=0;i<4000&&n<(PHONE?30:55);i++){const a=R_()*6.283,r=30+Math.sqrt(R_())*115,x=S(a)*r,z=C(a)*r,h=HT(x,z);if(h<4.2||Math.hypot(x-P.mount[0],z-P.mount[1])<34||!ok(x,z)||slope(x,z)<.2)continue;n++;cluster(x,z,.5+R_()*1.0,A);for(let k=0;k<5;k++){const X=x+(R_()-.5)*9,Z=z+(R_()-.5)*9;if(ok(X,Z))B.push([X,HT(X,Z)-.03,Z,.1+R_()*.3,R_()*6.283,R_()-.5])}}
 GRY.n=A.length+B.length;const part=(L,col,sh)=>{const cells={};for(const q of L){const k=Math.floor(q[0]/48)+'_'+Math.floor(q[2]/48);(cells[k]=cells[k]||[]).push(q)}for(const k in cells){const l=cells[k],g=new T3.Group();rockI(g,l,col);for(const o of g.children){o.castShadow=sh;o.frustumCulled=true;o.computeBoundingSphere()}GRY.g.add(g)}};
 part(A,'#a69c8e',true);part(B,'#958b7c',false);sc.add(GRY.g);
 // крупные глыбы не проходятся насквозь
 for(const q of A)if(q[3]>1.15)solid({t:1,x:q[0],z:q[2],r:q[3]*.62,y:q[1]+q[3]*.75,h:q[3]*1.2})}
try{gryInit()}catch(e){GRY.er=String(e);console.warn('горы',e)}
