// ---------- Эдемский замок: двор и большой зал с обстановкой ----------
const ZMK={er:0,o:null,p:null,n:0};
function zmkMats(){const M=mlnMats(),blk=dvBlocks([214,202,182],'#8a7d68',8),blk2=dvBlocks([196,188,176],'#6f665a',6),flr=dvBlocks([188,176,160],'#655c50',4),
 T=(t,k,c)=>dvTri({side:2,roughness:.85,color:c||'#ffffff'},t,k),C_=(c,o={})=>dvP(c,{roughness:.6,...o});
 return{...M,wall:T(blk,.62),floor:T(flr,.9),velvet:C_('#8a1830',{roughness:.9,sheen:1,sheenColor:new T3.Color('#ff7a8a')}),carpet:M._cl('#a8283a'),gold:C_('#e8b84a',{metalness:.85,roughness:.28,emissive:'#3a2400',emissiveIntensity:.6}),
  steel:C_('#b8c0cc',{metalness:.9,roughness:.28}),black:C_('#181818'),glass_c:C_('#8ac0e0',{roughness:.05,metalness:.3,emissive:'#4a6a80',emissiveIntensity:.8}),soot:C_('#1a1412',{roughness:1}),bread:C_('#c8883a',{roughness:.8}),straw:C_('#d8b85a',{roughness:.9}),
  fire:C_('#ffb030',{emissive:'#ff8a10',emissiveIntensity:2.6}),fire2:C_('#ff5a18',{emissive:'#ff3000',emissiveIntensity:2.2}),gem_r:C_('#e8304a',{emissive:'#801020'}),gem_b:C_('#38a8ff',{emissive:'#104880'}),gem_g:C_('#30d890',{emissive:'#0a5a38'}),
  bk1:C_('#7a3028'),bk2:C_('#2a5a48'),bk3:C_('#32427a'),bk4:C_('#a8762a')}}
// ищем ровную свободную поляну
function zmkSpot(){const free=(x,z)=>{let lo=99,hi=-99;for(let i=-20;i<=20;i+=5)for(let j=-20;j<=24;j+=4){const h=HT(x+i,z+j);if(h<.7||h>40||rD(x+i,z+j)<3||trkD(x+i,z+j)<3)return 0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if((SOLG[(Math.floor((x+i)/8)+a+2000)*10000+Math.floor((z+j)/8)+b+2000]||[]).some(q=>!q.t&&q.hx>1.5&&Math.hypot(q.x-x,q.z-z)<q.hx+q.hz+24))return 0;lo=Math.min(lo,h);hi=Math.max(hi,h);if(HBX.some(q=>Math.hypot(q[0]-x-i,q[1]-z-j)<q[2]+3)||TRN.nr(x+i,z+j,3)||PATHS.some(l=>segD(x+i,z+j,l)<2)&&Math.abs(i)<17&&j<17)return 0}if(hi-lo>1)return 0;return !TWN.some(t=>Math.hypot(t.x-x,t.z-z)<(t.R||30)+30)&&!CAMPS.some(c=>Math.hypot(c.x-x,c.z-z)<36)&&Math.hypot(x-AX,z-AZ)>50};
 for(let r=60;r<760;r+=7)for(let i=0;i<40;i++){const a=i/40*6.283+2.2,x=Math.round(P.vil[0]+S(a)*r),z=Math.round(P.vil[1]+C(a)*r);if(free(x,z))return[x,z]}return null}
{try{const p=zmkSpot();ZMK.p0=p;if(p){ZMK.p=p;const[x,z]=p;let y=0;for(const[u,v]of[[0,0],[-16,-16],[16,-16],[-16,16],[16,16],[0,17],[0,-8]])y=Math.max(y,HT(x+u,z+v));y+=.02;ZMK.y=y;{const h0=HT;HT=function(a,b){const h=h0(a,b),d=Math.max(Math.abs(a-x)-16.6,Math.abs(b-z)-16.6,0);if(typeof HCM!=='undefined'&&HCM)return d<.1?Math.min(h,y-.14):h;return d<3?Math.max(h,y+.04-d*.4):h};const c0=cAt;cAt=function(a,b,h,n){const c=c0(a,b,h,n);if(Math.abs(a-x)<17.5&&Math.abs(b-z)<17.5){_ga=0;_gaF=0}return c}}
 scCl(x,z,27);const g=new T3.Group();g.position.set(x,y,z);sc.add(g);ZMK.o=g;
 const so=(u,v,hx,hz,h)=>solid({x:x+u,z:z+v,y:y+h,hx,hz,h:h+2});
 for(const[u,v,hx,hz]of[[0,-16,16,.7],[-16,0,.7,16],[16,0,.7,16],[-10.7,16,5.3,.7],[10.7,16,5.3,.7]])so(u,v,hx,hz,6);
 for(const[u,v,r]of[[-16,-16,2.7],[16,-16,2.7],[-16,16,2.7],[16,16,2.7],[-3.9,16,1.4],[3.9,16,1.4]])so(u,v,r,r,9);
 for(const[u,v,hx,hz]of[[0,-15.2,9.5,.4],[-9.5,-9.1,.4,6.1],[9.5,-9.1,.4,6.1],[-5.75,-3,3.75,.4],[5.75,-3,3.75,.4]])so(u,v,hx,hz,7);
 for(const s of[-1,1])so(s*3.1,-7.6,.7,2.6,.95);so(-7.4,-13.2,1,1.45,1);so(8.9,-9,.4,3.8,3.2);so(0,-14,1.4,.8,.7);
 txLoad('zamok').then(R=>{const M=zmkMats();for(const{m,g:G_}of R.parts.body){const o=new T3.Mesh(G_,M[m]||M.st1);o.castShadow=!PHONE;o.receiveShadow=true;noSnow(o);g.add(o);ZMK.n++}}).catch(e=>{ZMK.er=String(e);console.warn('замок',e)});
 const L=new T3.PointLight('#ffb060',PHONE?30:45,22,1.6);L.position.set(0,4.4,-8.5);g.add(L);
 GORM.push({n:'Эдемский замок',x,z:z+22,e:'🏰'})}}catch(e){ZMK.er=String(e.stack||e);console.warn('замок',e)}}
// что можно делать в замке
{const t0=talkTo,sp={spot:1,k:'zm',name:'',p:V3()};talkTo=function(){const n=t0();if(n||!ZMK.p||G.st!=='play'||G.car||G.fly||G.train||G.uw||foes.length||boss)return n;const[x,z]=ZMK.p,h=hero[G.act].p;
 const at=(u,v,r,name,act)=>{if(Math.hypot(h.x-x-u,h.z-z-v)<r){sp.name=name;sp.p.set(x+u,ZMK.y+1.2,z+v);sp.act=act;return 1}};
 const once=(k,f)=>()=>{const d=new Date().toDateString(),m=G.f.zmk&&G.f.zmk.d===d?G.f.zmk:(G.f.zmk={d});if(m[k])return say('',3,'q','Здесь сегодня уже пусто. Загляните завтра');m[k]=1;f();hud();SF.win();save()};
 if(at(0,-12.6,1.8,'Сесть на трон',()=>{burst(V3(x,ZMK.y+2.6,z-13.4),50,['#ffd86a','#fff'],3,2,.16);SF.win();say('',3,'q','Да здравствует правитель Эдема!')})||
  at(-5.3,-13.4,1.3,'Открыть сундук',once('a',()=>{G.gold+=5;say('',3,'q','5 золотых монет из замковой казны!')}))||at(2.6,-13.4,1.3,'Открыть сундук',once('b',()=>{res().iron=(res().iron||0)+5;say('',3,'q','Кованое железо: +5')}))||
  at(0,-7.6,1.7,'Пировать за столом',()=>{G.hp=G.mx;hud();burst(h.clone().add(V3(0,1.3,0)),24,['#ffd86a','#ff9a6a'],2,1.6,.14);say('',3,'q','Вкусный пир! Все сердечки снова с вами')})||
  at(-5.4,-13,1.5,'Отдохнуть на кровати',()=>{G.hp=G.mx;G.tm=1;hud();say('',3,'q','Отдохнули. Силы вернулись!')}))return sp;return n}}
