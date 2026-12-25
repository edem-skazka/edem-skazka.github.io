// ---------- Живые растения и находки: настоящие стебли, листья, колосья и плоды вместо шариков ----------
let rsSd=7;const rsR=()=>(rsSd=rsSd*48271%2147483647)/2147483647,rsB=(a,b)=>a+(b-a)*rsR();
// набор треугольников: тонкие листья видны с обеих сторон
function rsNew(){const P=[],N=[];const e1=V3(),e2=V3(),n=V3();
 const tri=(a,b,c,two=1)=>{e1.subVectors(b,a);e2.subVectors(c,a);n.crossVectors(e1,e2).normalize();for(const v of[a,b,c]){P.push(v.x,v.y,v.z);N.push(n.x,n.y,n.z)}if(two)for(const v of[a,c,b]){P.push(v.x,v.y,v.z);N.push(-n.x,-n.y,-n.z)}};
 return{tri,
  quad(a,b,c,d){tri(a,b,c);tri(a,c,d)},
  geo(g){const q=g.index?g.toNonIndexed():g;const p=q.attributes.position,m=q.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(m.getX(i),m.getY(i),m.getZ(i))}},
  end(name){TGM[name]={p:new Float32Array(P),n:new Float32Array(N),c:P.length/3}}}}
// стебель или веточка: трубочка по точкам, сужается к концу
function rsTube(T,pts,r0,r1,s=3){let prev=null;pts.forEach((p,i)=>{const d=(pts[i+1]||p).clone().sub(pts[i-1]||p).normalize(),u=V3(1,0,0).cross(d);if(u.lengthSq()<.01)u.set(0,0,1).cross(d);u.normalize();const v=d.clone().cross(u),r=r0+(r1-r0)*i/(pts.length-1),ring=[];for(let k=0;k<s;k++){const a=k/s*6.283;ring.push(p.clone().addScaledVector(u,C(a)*r).addScaledVector(v,S(a)*r))}if(prev)for(let k=0;k<s;k++){const j=(k+1)%s;T.tri(prev[k],prev[j],ring[j],0);T.tri(prev[k],ring[j],ring[k],0)}prev=ring})}
// лист: заострённый, с жилкой-сгибом, провисает к концу
function rsLeaf(T,at,a,up,len,w,droop=.35,seg=4){const d=V3(S(a)*C(up),S(up),C(a)*C(up)),side=V3(C(a),0,-S(a));let L=at.clone(),M=at.clone(),R=at.clone();for(let i=1;i<=seg;i++){const t=i/seg,m=at.clone().addScaledVector(d,len*t);m.y-=droop*len*t*t;const hw=w*.5*S(Math.PI*Math.min(.97,t*.92+.04))*(i===seg?0:1),l=m.clone().addScaledVector(side,-hw),r=m.clone().addScaledVector(side,hw);l.y+=hw*.45;r.y+=hw*.45;T.quad(L,M,m,l);T.quad(M,R,r,m);L=l;M=m;R=r}}
const rsBend=(x,z,h,a,k,n=4,y0=0)=>Array.from({length:n+1},(_,i)=>{const t=i/n;return V3(x+S(a)*k*t*t,y0+h*t,z+C(a)*k*t*t)});
const rsOct=(T,p,sx,sy,sz,tilt=0,a=0,det=0)=>{const g=new T3.OctahedronGeometry(1,det);g.scale(sx,sy,sz);g.rotateZ(tilt);g.rotateY(a);g.translate(p.x,p.y,p.z);if(det){g.computeVertexNormals()}T.geo(g)};
const rsSpot=(i,n,R)=>{const r=R*Math.sqrt((i+.5)/n),a=i*2.39996;return[S(a)*r,C(a)*r]};
// ---- пшеница ----
{const st=rsNew(),lf=rsNew(),ear=rsNew(),aw=rsNew();
 for(let i=0;i<30;i++){const[x,z]=rsSpot(i,30,.44),h=rsB(.62,.86),a=rsB(0,6.28),P=rsBend(x,z,h,a,rsB(.04,.16));rsTube(st,P,.008,.005);
  rsLeaf(lf,P[1],a+rsB(1,3),rsB(.6,1.1),rsB(.24,.38),.028,.55);if(i%2)rsLeaf(lf,P[2],a-rsB(1,3),rsB(.7,1.2),rsB(.2,.3),.022,.5);
  const top=P[4],dir=top.clone().sub(P[3]).normalize(),side=V3(C(a),0,-S(a));for(let k=0;k<8;k++){const q=top.clone().addScaledVector(dir,k*.02).addScaledVector(side,(k%2?1:-1)*.011);rsOct(ear,q,.011,.024,.011,(k%2?-.35:.35),a);if(k%2===0||k>5){const b=q.clone().addScaledVector(dir,rsB(.07,.12)).addScaledVector(side,(k%2?1:-1)*.03);aw.tri(q.clone().addScaledVector(side,.002),q.clone().addScaledVector(side,-.002),b)}}}
 st.end('rwSt');lf.end('rwLf');ear.end('rwEar');aw.end('rwAw')}
// ---- лён ----
{const st=rsNew(),lf=rsNew(),fl=rsNew(),fl2=rsNew(),eye=rsNew(),bud=rsNew();
 const bloom=(T,p,r)=>{for(let k=0;k<5;k++){const a=k*1.2566+p.x*9,c=p.clone(),m1=p.clone().add(V3(S(a-.55)*r*.8,r*.35,C(a-.55)*r*.8)),o=p.clone().add(V3(S(a)*r,r*.42,C(a)*r)),m2=p.clone().add(V3(S(a+.55)*r*.8,r*.35,C(a+.55)*r*.8));T.quad(c,m1,o,m2)}rsOct(eye,p.clone().add(V3(0,.008,0)),.009,.009,.009)};
 for(let i=0;i<22;i++){const[x,z]=rsSpot(i,22,.4),h=rsB(.5,.72),a=rsB(0,6.28),P=rsBend(x,z,h,a,rsB(.03,.12));rsTube(st,P,.006,.0035);
  for(let k=0;k<7;k++){const t=.12+k*.11,j=Math.min(3,t*4|0),q=P[j].clone().lerp(P[j+1],t*4-j);rsLeaf(lf,q,k*2.4+a,rsB(.8,1.15),rsB(.05,.08),.011,.2,2)}
  const top=P[4];for(let k=0;k<3;k++){const b=top.clone().add(V3(rsB(-.07,.07),rsB(.02,.1),rsB(-.07,.07)));rsTube(st,[top,top.clone().lerp(b,.5).add(V3(0,.012,0)),b],.003,.0022);if(k<2&&i%4!==3)bloom(k?fl2:fl,b,rsB(.028,.04));else rsOct(bud,b,.011,.015,.011)}}
 st.end('rfSt');lf.end('rfLf');fl.end('rfFl');fl2.end('rfFl2');eye.end('rfEye');bud.end('rfBud')}
// ---- травы ----
{const st=rsNew(),a_=rsNew(),b_=rsNew(),w=rsNew();
 for(let i=0;i<34;i++){const[x,z]=rsSpot(i,34,.3);rsLeaf(i%2?a_:b_,V3(x,0,z),Math.atan2(x,z)+rsB(-.6,.6),rsB(.75,1.35),rsB(.2,.38),rsB(.05,.085),.3)}
 for(let i=0;i<7;i++){const[x,z]=rsSpot(i,7,.22),P=rsBend(x,z,rsB(.38,.56),rsB(0,6),.05);rsTube(st,P,.006,.003);for(let k=0;k<14;k++){const[u,v]=rsSpot(k,14,.055);rsOct(w,P[4].clone().add(V3(u,.012-(u*u+v*v)*2,v)),.011,.007,.011)}}
 st.end('rtSt');a_.end('rtLa');b_.end('rtLb');w.end('rtW')}
// ---- ягодный куст ----
{const wd=rsNew(),la=rsNew(),lb=rsNew(),lc=rsNew(),bl=rsNew(),pp=rsNew();
 for(let i=0;i<9;i++){const a=i*.7+rsB(0,.4),r=rsB(.18,.4),e=V3(S(a)*r,rsB(.45,.78),C(a)*r);rsTube(wd,[V3(S(a)*.04,0,C(a)*.04),V3(e.x*.4,e.y*.55,e.z*.4),e],.022,.006,4)}
 for(let i=0;i<190;i++){const u=1-(i+.5)/190*1.3,s=Math.sqrt(Math.max(0,1-u*u)),a=i*2.39996,k=rsB(.75,1.05),p=V3(S(a)*s*.46*k,.43+u*.38*k,C(a)*s*.46*k);rsLeaf([la,lb,lc][i%3],p,a+rsB(-.7,.7),rsB(-.3,.6),rsB(.09,.14),rsB(.055,.08),.25,3)}
 for(let i=0;i<16;i++){const a=i*2.4,y=rsB(.2,.72),r=.47-Math.abs(y-.42)*.35,c=V3(S(a)*r,y,C(a)*r);for(let k=0;k<4;k++)rsOct(i%2?bl:pp,c.clone().add(V3(rsB(-.028,.028),rsB(-.03,.02),rsB(-.028,.028))),.022,.022,.022,0,0,1)}
 wd.end('rbWd');la.end('rbLa');lb.end('rbLb');lc.end('rbLc');bl.end('rbBl');pp.end('rbPp')}
// ---- белые грибы ----
{const st=rsNew(),cap=rsNew(),gl=rsNew(),moss=rsNew();
 const lathe=(T,pr,x,z,s,tilt)=>{const g=new T3.LatheGeometry(pr.map(q=>new T3.Vector2(q[0]*s,q[1]*s)),14);g.rotateZ(tilt);g.translate(x,0,z);g.computeVertexNormals();T.geo(g)};
 for(const[x,z,s,t]of[[0,0,1,.05],[.28,.14,.68,-.16],[-.22,.24,.52,.2]]){lathe(st,[[.001,0],[.085,.01],[.105,.08],[.085,.18],[.06,.27],[.065,.31]],x,z,s,t);lathe(gl,[[.06,.30],[.19,.285],[.215,.295]],x,z,s,t);lathe(cap,[[.215,.295],[.222,.32],[.19,.375],[.12,.425],[.05,.445],[.001,.45]],x,z,s,t)}
 for(let i=0;i<30;i++){const[x,z]=rsSpot(i,30,.4);rsLeaf(moss,V3(x,0,z),rsB(0,6),rsB(.4,1.2),rsB(.05,.11),.018,.4,2)}
 st.end('rmSt');cap.end('rmCap');gl.end('rmGl');moss.end('rmMs')}
// ---- камни, глина, песок ----
const rsLump=(name,det,amp,parts)=>{const T=rsNew();for(const[x,y,z,sx,sy,sz]of parts){const g=new T3.IcosahedronGeometry(1,det),p=g.attributes.position,off=rsB(0,9);for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),k=1+amp*(S(X*3.1+off)*S(Y*4.3+off*2)*S(Z*3.7)+.5*S(X*8+Z*7+off)*S(Y*9));p.setXYZ(i,X*k*sx+x,Math.max(-.3,Y*k)*sy+y,Z*k*sz+z)}g.computeVertexNormals();T.geo(g)}T.end(name)};
rsLump('rzSt',1,.34,[[0,.14,0,.25,.19,.22],[.34,.09,.1,.17,.13,.15],[-.2,.08,.3,.15,.11,.17],[.1,.04,-.28,.09,.06,.08]]);
rsLump('rzClay',2,.3,[[0,.1,0,.42,.22,.38],[.36,.1,.18,.24,.2,.22],[-.34,.08,-.16,.22,.17,.24],[.04,.3,-.06,.2,.15,.18]]);
rsLump('rzSand',3,.07,[[0,.06,0,.6,.3,.56],[.45,.04,.3,.32,.2,.3]]);
rsLump('rzPeb',0,.3,[[.55,.03,-.3,.06,.035,.05],[-.6,.03,.2,.05,.03,.06],[-.2,.03,.62,.07,.035,.055],[.25,.03,.6,.04,.025,.04]]);
// ---- гнездо и ветки ----
{const tw=rsNew(),tw2=rsNew(),egg=rsNew();
 for(let i=0;i<110;i++){const a=rsB(0,6.28),r=rsB(.2,.33),y=rsB(.02,.14),b=a+rsB(.6,1.3),r2=rsB(.2,.33);rsTube(i%2?tw:tw2,[V3(S(a)*r,y,C(a)*r),V3(S((a+b)/2)*r*1.1,y+rsB(-.03,.03),C((a+b)/2)*r*1.1),V3(S(b)*r2,y+rsB(-.04,.05),C(b)*r2)],.007,.003)}
 for(let i=0;i<3;i++){const g=new T3.SphereGeometry(.082,14,10),p=g.attributes.position;for(let k=0;k<p.count;k++){const y=p.getY(k);p.setY(k,y*1.3);if(y>0){p.setX(k,p.getX(k)*(1-y*1.6));p.setZ(k,p.getZ(k)*(1-y*1.6))}}g.computeVertexNormals();g.rotateZ(rsB(-.5,.5));g.translate(S(i*2.1)*.095,.13,C(i*2.1)*.095);egg.geo(g)}
 tw.end('rnTw');tw2.end('rnTw2');egg.end('rnEg')}
{const br=rsNew(),br2=rsNew();
 for(let i=0;i<6;i++){const a=rsB(-.5,.5)+(i%3)*1.05,c=V3(rsB(-.15,.15),.04+i*.028,rsB(-.15,.15)),d=V3(S(a),0,C(a)),L=rsB(.4,.62),P=[0,1,2,3,4].map(k=>c.clone().addScaledVector(d,(k/2-1)*L).add(V3(rsB(-.035,.035),rsB(-.012,.02),rsB(-.035,.035))));rsTube(i%2?br:br2,P,.032,.016,5);for(let k=1;k<4;k++){const e=P[k].clone().add(V3(rsB(-.18,.18),rsB(.02,.14),rsB(-.18,.18)));rsTube(br,[P[k],P[k].clone().lerp(e,.55).add(V3(0,.02,0)),e],.01,.003)}}
 br.end('rvBr');br2.end('rvBr2')}
// ---- водоросли ----
{const a_=rsNew(),b_=rsNew();for(let i=0;i<20;i++){const[x,z]=rsSpot(i,20,.4),h=rsB(.9,2),ph=rsB(0,6);let L=V3(x-.03,0,z),R=V3(x+.03,0,z);for(let k=1;k<=8;k++){const t=k/8,cx=x+S(t*5+ph)*.12*t,cz=z+C(t*4+ph)*.09*t,w=.055*(1-t*.85),l=V3(cx-w,h*t,cz),r=V3(cx+w,h*t,cz+S(t*9+ph)*.04);(i%2?a_:b_).quad(L,R,r,l);L=l;R=r}}a_.end('rkA');b_.end('rkB')}
// ---- ракушка ----
{const s=rsNew(),half=(y,rx)=>{const g=new T3.SphereGeometry(.5,36,8,0,6.2832,0,1.571),p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),a=Math.atan2(X,Z),r=Math.hypot(X,Z),k=1+.07*Math.abs(S(a*9))*r*2;p.setXYZ(i,X*k,Y*.42*k,Z*.9*k)}g.computeVertexNormals();g.translate(0,0,.45);g.rotateX(rx);g.translate(0,y,-.45);s.geo(g)};half(.04,0);half(.1,-1);s.end('rpSh')}
// ---- огородные растения ----
{const gl=rsNew(),or_=rsNew(),cb=rsNew(),cb2=rsNew(),tm=rsNew(),tl=rsNew(),red=rsNew(),pk=rsNew(),pl=rsNew(),vine=rsNew();
 // морковь: перистая ботва и оранжевая макушка
 for(let i=0;i<11;i++){const a=i*2.4,P=rsBend(0,0,rsB(.22,.36),a,rsB(.08,.18));rsTube(gl,P,.006,.003);for(let k=1;k<=4;k++)for(const s of[-1,1])rsLeaf(gl,P[k],a+s*1.2,rsB(.3,.8),.07-k*.007,.018,.2,2)}
 {const g=new T3.CylinderGeometry(.055,.035,.09,10);g.translate(0,.02,0);or_.geo(g)}
 // капуста: кочан и крупные листья вокруг
 {const g=new T3.SphereGeometry(.13,16,11),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getX(i),p.getZ(i)),k=1+.06*S(a*5+p.getY(i)*30);p.setXYZ(i,p.getX(i)*k,p.getY(i)*.85+.12,p.getZ(i)*k)}g.computeVertexNormals();cb.geo(g)}
 for(let i=0;i<9;i++)rsLeaf(i%2?cb:cb2,V3(S(i*2.4)*.05,.03,C(i*2.4)*.05),i*2.4,rsB(.35,1),rsB(.2,.3),rsB(.2,.26),.15,4);
 // помидор: куст на колышке с гроздьями
 rsTube(vine,[V3(.02,0,0),V3(.02,.5,0)],.012,.01,5);const P=rsBend(0,0,.46,1,.05);rsTube(tm,P,.012,.005);for(let i=0;i<26;i++){const t=rsB(.15,1),j=Math.min(3,t*4|0),q=P[j].clone().lerp(P[j+1],t*4-j);rsLeaf(tl,q,i*2.4,rsB(0,.7),rsB(.09,.15),rsB(.05,.075),.35,3)}
 for(let i=0;i<9;i++){const a=(i/3|0)*2.2+.4,y=.14+(i/3|0)*.1;rsOct(red,V3(S(a)*.09+rsB(-.03,.03),y+rsB(-.025,.025),C(a)*.09+rsB(-.03,.03)),.033,.031,.033,0,0,2)}
 // тыква: дольки, хвостик, большие листья
 {const g=new T3.SphereGeometry(.15,32,12),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getX(i),p.getZ(i)),k=1-.11*Math.pow(1-Math.abs(S(a*5)),3);p.setXYZ(i,p.getX(i)*k,p.getY(i)*.68*k+.1,p.getZ(i)*k)}g.computeVertexNormals();pk.geo(g)}
 rsTube(vine,[V3(0,.19,0),V3(.01,.24,0),V3(.035,.265,.01)],.018,.01,5);for(let i=0;i<4;i++){const a=i*1.7+.5,e=V3(S(a)*.2,.13,C(a)*.2);rsTube(vine,[V3(S(a)*.05,.02,C(a)*.05),e],.008,.006);rsLeaf(pl,e,a,.25,.2,.19,.3,4)}
 gl.end('roCar');or_.end('roCarR');cb.end('roCab');cb2.end('roCab2');tm.end('roTomS');tl.end('roTomL');red.end('roTomF');pk.end('roPum');pl.end('roPumL');vine.end('roVine')}
function rsBed(b){const P=(g,c,x,z,s,ry)=>b.p(255,g,c,x,.36,z,s,s,s,ry);
 for(let i=0;i<5;i++)for(let j=0;j<4;j++){const x=-2+i+rsB(-.07,.07),z=-1.6+j*1.05+rsB(-.06,.06),s=rsB(.9,1.2),a=rsB(0,6.28);
  if(j===0){P('roCar','#4f8a30',x,z,s,a);P('roCarR','#d8701e',x,z,s,a)}else if(j===1){P('roVine','#8a6a40',x,z,s,a);P('roTomS','#4a7a2c',x,z,s,a);P('roTomL','#3f7230',x,z,s,a);P('roTomF','#c8281c',x,z,s,a)}else if(j===2){P('roPum','#d87818',x,z,s,a);P('roPumL','#487a2e',x,z,s,a);P('roVine','#5a7a30',x,z,s,a)}else{P('roCab','#a8c878',x,z,s,a);P('roCab2','#6f9a50',x,z,s,a)}}}
// ---- подставляем новые растения вместо шариков ----
{const q=(k,list,s=1)=>{GSP[k].f=b=>{for(const[g,c]of list)b.p(255,g,c,0,0,0,s,s,s)}};
 q('wheat',[['rwSt','#c8a448'],['rwLf','#b89a40'],['rwEar','#d9ab4a'],['rwAw','#ecd58a']],1.05);
 q('flax',[['rfSt','#6f8f3a'],['rfLf','#7d9c46'],['rfFl','#6f9be8'],['rfFl2','#8db2f0'],['rfEye','#f0e28a'],['rfBud','#a89a52']],1.1);
 q('herb',[['rtSt','#5f8a34'],['rtLa','#4f8a38'],['rtLb','#6a9e42'],['rtW','#f2eee0']]);
 q('berry',[['rbWd','#6a4a2e'],['rbLa','#35642a'],['rbLb','#447a30'],['rbLc','#578a38'],['rbBl','#2e3a8a'],['rbPp','#7a1f4a']],1.05);
 q('mush',[['rmSt','#e8dcc0'],['rmCap','#8a5226'],['rmGl','#d8c898'],['rmMs','#4f7a2c']]);
 q('stone',[['rzSt','#8d877c'],['rzPeb','#a49d90']]);
 q('clay',[['rzClay','#9a603e'],['rzPeb','#7a4a30']]);
 q('sand',[['rzSand','#d8c088'],['rzPeb','#b8a070']]);
 q('egg',[['rnTw','#8a6a40'],['rnTw2','#b09058'],['rnEg','#ece0c8']],1.1);
 q('wood',[['rvBr','#6e5036'],['rvBr2','#85664a']]);
 q('weed',[['rkA','#2f7a48'],['rkB','#58a060']]);
 q('pearl',[['rpSh','#e8b8b8']]);const p0=GSP.pearl.f;GSP.pearl.f=b=>{p0(b);b.p(253,'sph','#ffffff',0,.14,.05,.22,.22,.22)}}
