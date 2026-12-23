// ---------- Тренировка: каждая способность показана голосом и мигающей кнопкой ----------
const TUT={on:0,i:0,t:0,slow:0,b:null};
const hl=id=>{document.querySelectorAll('.hl').forEach(e=>e.classList.remove('hl'));if(id)$(id).classList.add('hl')};
const TS=[
 {v:'tu_move',s(){TUT.p=hero[G.act].p.clone()},d:h=>h.p.distanceTo(TUT.p)>5},
 {v:'tu_jump',b:'J',d:h=>h.air&&h.vy>2},
 {v:'tu_dj',b:'J',d:h=>h.dj&&h.fp>0},
 {v:'tu_roll',b:'D',d:h=>h.roll>0&&!h.air},
 {v:'tu_dodge',b:'D',s(h){TUT.w=2.6},f(dt,h){if(!TUT.b){TUT.w-=dt;if(TUT.w<0){const g=pump(),a=G.yaw+Math.PI,x=h.p.x+S(a)*11,z=h.p.z+C(a)*11;g.position.set(x,HT(x,z),z);g.scale.setScalar(2);sc.add(g);TUT.b=g;SF.sw()}return}const p=TUT.b.position,d=V3().subVectors(h.p,p).setY(0),l=d.length();TUT.slow=l<2.7&&!(h.roll>0)?1:0;if(h.roll>0&&l<4.5&&!TUT.ok){TUT.ok=1;TUT.slow=0;perfect(h)}if(!TUT.ok||l>.1){if(!TUT.ok)TUT.dir=d.clone().normalize();p.addScaledVector(TUT.dir,dt*7.5)}p.y=HT(p.x,p.z)+.1+Math.abs(S(G.t*8))*.25;TUT.b.rotation.x+=dt*8;if(TUT.ok&&l>6){burst(p.clone(),24,['#ff9f2e','#fff'],4);sc.remove(TUT.b);TUT.b=null;TUT.done=1}},d:()=>TUT.done},
 {v:'tu_hit',b:'A',s(h){if(G.act)swap();equip(3,0);hero[0].combo=0;TUT.c=0;TUT.h=0},f(dt,h){if(h.atk>0&&!TUT.h){TUT.h=1;TUT.c++}if(!(h.atk>.0))TUT.h=0},d:()=>TUT.c>=3},
 {v:'turboready',b:'T',s(){G.tm=1;btns()},d:()=>G.tb>0},
 {v:'tu_bow',b:'A',s(h){if(G.act)swap();equip(1,0);const a=G.yaw+Math.PI;TUT.bl=[-.3,0,.3].map((o,i)=>{const x=h.p.x+S(a+o)*11,z=h.p.z+C(a+o)*11;balloon(x,HT(x,z)+2.4+i*.5,z,['#ff5a78','#ffc22e','#4fb8ff'][i]);return BAL[BAL.length-1]})},d:()=>TUT.bl.some(b=>b.off)},
 {v:'tu_mush',s(h){TUT.m=G.bag.mush;for(let i=0;i<3;i++){const a=G.yaw+Math.PI+(i-1)*.5,x=h.p.x+S(a)*(4+i),z=h.p.z+C(a)*(4+i),s=HERB.find(b=>b.k==='mush');if(s){const g=s.g.clone();g.visible=true;g.position.set(x,HT(x,z),z);g.scale.setScalar(1.7);const q=halo('#ffe58a',1.6,.6);q.position.y=.3;g.add(q);sc.add(g);HERB.push({k:'mush',g,x,z,t:0})}}},d:()=>G.bag.mush>=TUT.m+3},
 {v:'tu_craft',s(h){G.bag.mush=Math.max(3,G.bag.mush);TUT.bm=G.bombs;setTimeout(()=>{if(G.st==='play')bag(3)},900)},d:()=>G.bombs>TUT.bm},
];
function tutStart(end){TUT.on=1;TUT.i=-1;TUT.end=end;TUT.o=hero[G.act].p.clone();tutNext()}
function tutNext(){TUT.i++;TUT.t=0;TUT.slow=0;TUT.ok=TUT.done=0;hl(0);const s=TS[TUT.i];if(!s){TUT.on=0;G.f.tut=1;SF.win();equip(0,0);save();say('tu_end',2.2,'cut');TUT.end&&TUT.end();return}s.s&&s.s(hero[G.act]);say(s.v,60,'cut');if(s.b)hl(s.b)}
function tutTick(dt,h){if(!TUT.on)return;const s=TS[TUT.i];TUT.t+=dt;msT=1;s.f&&s.f(dt,h);if(TUT.t>.6&&s.d(h)){tone(880,.2,.09,'sine',1320);burst(h.p.clone().add(V3(0,1.4,0)),18,RB,4,2,.16);if(TUT.b){sc.remove(TUT.b);TUT.b=null}return tutNext()}if(TUT.t>14&&!TUT.re){TUT.re=1;voice(s.v,'cut')}if(TUT.t>34||h.p.distanceTo(TUT.o)>75){if(TUT.b){sc.remove(TUT.b);TUT.b=null}TUT.re=0;h.p.distanceTo(TUT.o)>75?(TUT.i=TS.length,tutNext()):tutNext()}}
var TUTX=0;{const n0=tutNext;tutNext=function(){TUT.re=0;n0()}}
