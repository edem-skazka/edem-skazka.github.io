// ---------- Герой сам перепрыгивает препятствия: без кнопки и без сальто ----------
const PRG9={n:0,er:0};
// что впереди: плетень (низкий забор) или уступ/ящик/бревно
function prgSee(p,dx,dz,d){const ax=p.x+dx*d,az=p.z+dz*d;
 for(const f of INTR){if(f.k!=='fence')continue;const u=S(f.a),v=C(f.a),x=ax-f.x,z=az-f.z;if(x*x+z*z>4)continue;const along=x*u+z*v,side=x*v-z*u,was=(p.x-f.x)*v-(p.z-f.z)*u;if(Math.abs(along)<.95&&side*was<.12&&Math.abs(was)<d+.5&&Math.abs(HT(f.x,f.z)-p.y)<.8)return{rise:.7,hop:.62}}
 for(const k of[1,.6]){const x=p.x+dx*d*k,z=p.z+dz*d*k,t=Math.max(solTop(x,z,p.y+1.3),HT(x,z)),r=t-p.y;if(r>.4&&r<1.3&&(r>.55||SOLN||HT(x,z)-HT(p.x,p.z)>.42))return{rise:r,hop:0}}
 return null}
{const m0=moveHero;moveHero=function(h,dt,mx,mz,sp,jump){
 try{const l=Math.hypot(mx,mz);if(h===hero[G.act]&&!jump&&l>.35&&!h.air&&!G.fly&&!G.car&&!G.train&&!G.uw&&!h.swm&&!(h.roll>0)&&!(h.sl>0)&&!h.path&&!h.mt&&!(G.crawl&&G.act)&&!(RD9&&RD9.on)&&!G.room&&!HOME.in&&!(G.t<(h.pj||0))){
  const v=Math.hypot(h.v.x,h.v.z),q=prgSee(h.p,mx/l,mz/l,.6+v*.09);if(q){h.vy=Math.sqrt(2*GR*1.15*(q.rise+.38));h.air=1;h.co=0;h.dj=0;h.ad=0;h.on=null;h.sq=-.55;h.p.y+=.06;h.pj=G.t+.45;if(q.hop)h.hop=q.hop;PRG9.n++;SF.jump();burst(h.p.clone(),4,['#e8dcc0','#fff'],1.2,.6,.09)}}}catch(e){if(!PRG9.er){PRG9.er=String(e);console.warn('прыжок',e)}}
 m0(h,dt,mx,mz,sp,jump)}}
// спутники тоже перепрыгивают плетни
{const g0=gFollow;gFollow=function(dt,L){g0(dt,L);if(G.brm||G.uw)return;for(const f of GR5.fl){const v=Math.hypot(f.v.x,f.v.z);if(f.air||v<1||G.t<(f.pj||0))continue;const q=prgSee(f.p,f.v.x/v,f.v.z/v,.6+v*.09);if(q){f.vy=Math.sqrt(40*(q.rise+.4));f.air=1;f.p.y+=.14;f.pj=G.t+.5}}}}
