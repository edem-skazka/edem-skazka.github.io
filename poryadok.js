// ---------- порядок: старые постройки детей не должны сидеть друг в друге, в земле или на дороге ----------
// Ничего не сносим: только переносим на ближайшее свободное ровное место. Прежние места запоминаются в G.f.bl0.
const PRD9={n:0};
const prdFlat=(x,z,r)=>{const h=HT(x,z);if(h<.9)return false;for(let i=0;i<8;i++){const H=HT(x+S(i*.785)*r*.8,z+C(i*.785)*r*.8);if(H<.7||Math.abs(H-h)>1.6)return false}return true};
// занято ли место домом мира, другой постройкой или домом героя
function prdBusy(x,z,r,me){if(HBX.some(b=>!(me&&me.hb&&me.hb.includes(b))&&Math.hypot(b[0]-x,b[1]-z)<(b[2]+r)*.85))return true;
 if(((VPL.L)||[]).some(q=>Math.hypot(q.x-x,q.z-z)<r+4.2))return true;
 if(BLT9.some(q=>q!==me&&!BPR[q.k].md&&q.r>=2.5&&Math.hypot(q.x-x,q.z-z)<(q.r+r)*.8))return true;return (G.f.hz||[]).some(H=>H!==me&&!H.w&&Math.hypot(H.x-x,H.z-z)<r+6)}
function prdSpot(x,z,r,me){for(let d=4;d<=90;d+=3)for(let i=0;i<24;i++){const a=i*.262+d,X=Math.round(x+S(a)*d),Z=Math.round(z+C(a)*d);if(Math.hypot(X,Z)<900&&prdFlat(X,Z,r)&&rD(X,Z)>r+1&&trkD(X,Z)>r+2&&!prdBusy(X,Z,r+1,me))return[X,Z]}return null}
function prdFix(){const old=[];
 // постройки из «Строить» (город)
 for(const e of BLT9.slice()){const q=BPR[e.k];if(!q||q.md||e.k==='floor'||e.r<3||e.x>8000)continue;
  const bad=prdBusy(e.x,e.z,e.r,e)||rD(e.x,e.z)<e.r*.5||!prdFlat(e.x,e.z,e.r),off=Math.abs(e.y-HT(e.x,e.z))>.8;if(!bad&&!off)continue;
  const p=bad?prdSpot(e.x,e.z,e.r,e):[e.x,e.z];if(!p)continue;const i=BLT9.indexOf(e);old.push([e.k,e.x,e.z,e.a,e.y]);
  sc.remove(e.g);for(const s of e.S)s.off=1;for(const b of e.hb||[]){const j=HBX.indexOf(b);if(j>=0)HBX.splice(j,1)}BLT9.splice(i,1);
  const n=raise(e.k,p[0],p[1],e.a,HT(p[0],p[1]));n.at=e.at;clearV(p[0],p[1],n.r);wreckQ.push([p[0],p[1],n.r]);settleB(n)}
 if(old.length){(G.f.bl0||(G.f.bl0=[])).push(...old);if(G.f.bl0.length>60)G.f.bl0.splice(0,G.f.bl0.length-60);saveB()}
 // свои дома героев на суше
 let moved=0;for(const H of G.f.hz||[]){if(H.w||H.x>8000)continue;const bad=(G.f.hz||[]).some(K=>K!==H&&!K.w&&K.i<H.i&&Math.hypot(K.x-H.x,K.z-H.z)<14)||HBX.some(b=>Math.hypot(b[0]-H.x,b[1]-H.z)<b[2]+3)&&!H.p0||rD(H.x,H.z)<4;
  if(!bad)continue;const p=prdSpot(H.x,H.z,7,H);if(!p)continue;(H.p0=[H.x,H.z,H.y]);H.x=p[0];H.z=p[1];let y=-99;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)y=Math.max(y,HT(H.x+i*2.2,H.z+j*2.2));H.y=+(y+.05).toFixed(2);scCl(H.x,H.z,14);moved++}
 if(moved){save();hzSync()}
 PRD9.n=old.length+moved;if(PRD9.n)setTimeout(()=>say('',6,'q','Я переставил ваши постройки, которые застряли, на свободные места рядом.'),2500)}
{const b0=begin;begin=function(){const r=b0.apply(this,arguments);let n=0;const go=()=>{if(!VPL.L&&n++<20)return setTimeout(go,600);try{prdFix()}catch(e){console.warn('порядок',e)}};setTimeout(go,1500);return r}}
