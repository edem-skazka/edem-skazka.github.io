// ---------- Создатель-лекарь: сам замечает и чинит, бережёт героя и плавность ----------
const DOK={q:0,fix:0,unst:0,heal:0,calm:0,lag:0,say:-99,M:new Map(),idle:0,falls:[],low:0,lite:0,H:[],t0:0};
const dokSay=(t,gap=45)=>{if(G.t-DOK.say<gap||G.st!=='play')return;DOK.say=G.t;scSay('Создатель: '+t,4)};
const dokIn=p=>{const q=p.clone();solPush(q,.3);return Math.hypot(q.x-p.x,q.z-p.z)};
function dokSpot(p){for(let r=.8;r<5;r+=.6)for(let k=0;k<10;k++){const a=k*.628+r,x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r,y=GH(x,z,p.y+1);if(HT(x,z)<WL+.2||Math.abs(y-p.y)>.7)continue;const q=V3(x,y,z);if(dokIn(q)<.02&&!DOK.W.some(w=>Math.hypot(w.x-x,w.z-z)<w.r+.2))return q}return null}
function dokResidents(){const h=hero[G.act].p;DOK.W=INTR.filter(o=>o.k==='well'||o.k==='fount').map(o=>({x:o.x,z:o.z,r:o.r>2?3.6:1.95}));
 for(const a of AG){if(!a.g.visible||Math.hypot(a.p.x-h.x,a.p.z-h.z)>55){DOK.M.delete(a);continue}let m=DOK.M.get(a);if(!m)DOK.M.set(a,m={L:[],bad:0,at:-99});
  m.L.push([a.p.x,a.p.z,a.yaw||0]);if(m.L.length>15)m.L.shift();if(m.L.length<15||a.hold>G.t)continue;
  let path=0,flip=0,sg=0;for(let i=1;i<15;i++){const u=m.L[i],v=m.L[i-1];path+=Math.hypot(u[0]-v[0],u[1]-v[1]);const d=Math.atan2(Math.sin(u[2]-v[2]),Math.cos(u[2]-v[2]));if(Math.abs(d)>.25){const s=Math.sign(d);if(sg&&s!==sg)flip++;sg=s}}
  const net=Math.hypot(m.L[14][0]-m.L[0][0],m.L[14][1]-m.L[0][1]),inside=dokIn(a.p)>.12,shake=flip>=4||a.st==='go'&&path>.8&&net<.3,stuck=a.st==='go'&&net<.12;
  if(!(inside&&a.st!=='do'||shake||stuck))continue;
  if(G.t-m.at>12)m.bad=0;m.at=G.t;m.bad++;m.L.length=0;
  if(m.bad<2&&a.st==='go'){const q=freeP(AGT||VILT,3,14);a.tx=q[0];a.tz=q[1];a.gt=0;a.nk=0;a.dt=0}
  else{const q=dokSpot(a.p);if(q){a.p.copy(q);a.st='idle';a.tm=rnd(1,2.5);a.nk=0;a.dt=0;a.bn=a.sl=null;a.fast=0;m.bad=0}else continue}
  DOK.fix++;dokSay('помог жителю выбраться.',60)}}
{const a0=autoTick;autoTick=function(dt,h){a0(dt,h);if(G.st!=='play'){DOK.idle=0;return}try{
 if((DOK.q-=dt)<=0){DOK.q=.2;dokResidents();
  const fight=foes.length>0,p=h.p;
  // мало сердечек и рядом тихо: лечит сам
  if(G.hp>0&&G.hp<=Math.ceil(G.mx/3)&&!fight&&!boss){if((DOK.low+=.2)>6){DOK.low=0;G.hp=G.mx;hud();DOK.heal++;dokSay('подлечил тебя.',5)}}else DOK.low=0;
  // два падения подряд: временно не подпускает новых врагов
  if(G.hp<=0&&!DOK.down){DOK.down=1;DOK.falls=DOK.falls.filter(t=>G.t-t<300);DOK.falls.push(G.t);if(DOK.falls.length>=2){VOL.pk=G.t+180;DOK.falls=[];DOK.calm++;setTimeout(()=>dokSay('отдохни. Три минуты новых врагов не будет.',1),4000)}}else if(G.hp>0)DOK.down=0;
  // долго стоит без дела: подсказывает дорогу
  if(Math.hypot(K.x,K.y)<.1&&!fight&&!G.car&&!G.train&&!G.brm&&!G.room&&!HOME.in&&!G.uw){if((DOK.idle+=.2)>75){DOK.idle=-200;dokSay('хочешь, покажу, куда идти? Вот дорога.',5);KMI.way()}}else if(DOK.idle>0)DOK.idle=0;
 }
}catch(e){if(!DOK.er){DOK.er=String(e.stack||e);console.warn('лекарь',e)}}}}
// плавность: в высоком полёте траву не рисуем; если пошли рывки, временно облегчает картинку
{let last=0,base=null;const r0=PO.render;PO.render=function(){const now=performance.now();if(last&&G.st==='play'&&!document.hidden){const d=now-last;if(d>110&&d<3000)DOK.H.push(now)}last=now;DOK.H=DOK.H.filter(t=>now-t<20000);
 if(DOK.H.length>=8&&!DOK.lite){DOK.lite=now+60000;DOK.H=[];DOK.lag++;dokSay('заметил рывки и облегчил картинку на минуту.',120)}if(DOK.lite&&now>DOK.lite)DOK.lite=0;
 try{const h=hero[G.act].p,high=G.brm&&h.y-HT(h.x,h.z)>14,off=high||!!DOK.lite;if(off&&!base){base=GRS.map(g=>g.visible);for(const g of GRS)g.visible=false}else if(!off&&base){GRS.forEach((g,i)=>g.visible=base[i]);base=null}}catch(e){}
 return r0.apply(this,arguments)}}
// что Создатель уже сделал: видно в его окне
{const p0=sciP;sciP=function(){p0();const top=$('pn').querySelector('.box .it');if(!top)return;const d=document.createElement('p');d.style.cssText='margin:8px 4px;font-weight:800;font-size:14px';d.textContent=`Сам починил и помог: жителей ${DOK.fix}, подлечил ${DOK.heal}, дал отдохнуть ${DOK.calm}, убрал рывки ${DOK.lag}.`;top.after(d)}}
