// ---------- пять отдельных героев: кем играть, кого позвать с собой ----------
const GR5={er:0,fl:[],hid:null,t:0};
const HER={
 eva:{n:'Ева',a:'Еву',i:'h_eva.jpg',w:'bow',g:'💚 Целительница',d:'лечит всю команду',c:'#8affb0'},
 adam:{n:'Адам',a:'Адама',i:'h_adam.jpg',w:'sword',g:'💪 Силач',d:'сильные удары и два лишних сердечка',c:'#ffd05a'},
 paulina:{n:'Паулина',a:'Паулину',i:'h_paulina.jpg',w:'staff',g:'✨ Звёздная магия',d:'находки сами летят к ней',c:'#9fc4ff'},
 arina:{n:'Арина',a:'Арину',i:'h_arina.jpg',w:'apple',g:'👟 Быстрая как ветер',d:'бегает и летает быстрее всех',c:'#ff9ac8'},
 agnesha:{n:'Агнеша',a:'Агнешу',i:'h_agnesha.jpg',w:'plush',g:'🐇 Прыгунья',d:'прыгает выше всех',c:'#d8a0ff'}};
const HKEYS=Object.keys(HER),GEX=['apple','bow','sword','plush','staff','cannon','hammer','bomb'];
const me=()=>HER[G.f.me]?G.f.me:'eva',crew=()=>(G.f.crew||[]).filter(k=>HER[k]&&k!==me());
// оружие: сначала только своё, новое открывается за добрые дела
function gOpenList(){const own=HER[me()].w;return[own,...GEX.filter(k=>k!==own)]}
wpOpen=k=>gOpenList().indexOf(k)>=0&&gOpenList().indexOf(k)<=(G.f.deeds||0);
WEMO.fist='✊';
function gApply(){const k=me(),H=HER[k],f=G.f;if(!WP[0].includes(H.w))WP[0].push(H.w);for(const w of GEX)if(!WP[0].includes(w))WP[0].push(w);
 if(!wpOpen(G.wp[0]))G.wp[0]=H.w;
 const per={adam:'heart',paulina:'magnet',arina:'fast'}[k]||(k==='eva'?'heal':'jump');
 if((f.per==='heart')!==(per==='heart')){G.mx+=per==='heart'?2:-2;G.hp=Math.min(G.mx,per==='heart'?G.mx:G.hp)}f.per=per;f.fav=H.w;f.lead=0;f.pair='';
 const src=H.i;IC['eva.jpg']=src;WHO.e=[H.n,src];const dl=$('dl')&&$('dl').children[0];if(dl)dl.src=src;if(G.st==='play'){hud();btns()}}
{const h0=HM_;HM_=function(h){return h0(h)*(h===EV&&me()==='adam'?1.6:1)}}
// модель главного героя — выбранная
{const s0=rhSlot;rhSlot=function(i){const r=s0(i);if(i)return{h:r.h,H:null};return{h:r.h,H:Object.create(r.H,{name:{value:me()}})}}}
// второго героя в паре больше нет: спутники идут отдельно
function gSolo(){if(PAIR)setPair('');if(G.ride)setRide(0,1);G.act=0;WF.g.visible=false;WF.aw=9;AD.A.root.traverse(o=>o.layers.disable(0));AD.g&&AD.g.traverse(o=>o.layers.disable(0));for(const k in RH9.c){const m=RH9.c[k].m;if(m&&m.nm!==me()&&!crew().includes(m.nm))m.root.visible=false}if(BRM9.m[1])BRM9.m[1].visible=false}
{const a0=attack;attack=function(h,ai){if(h===AD)return;return a0(h,ai)}}
swap=function(){if(G.st!=='play')return;gPanel()};
{const r0=ride;ride=function(){if(G.act)return r0();if(G.brm){G.land=1;say('land');return}broomOn()}}
{const b0=btns;btns=function(){b0();if(!G.fly)$('W').innerHTML='<span style="font-size:26px">👥</span>';$('iM').innerHTML=G.brm?SV.land:'<g></g>';let e=$('M').querySelector('b');if(!e){e=document.createElement('b');e.style.cssText='position:absolute;inset:0;display:grid;place-items:center;font-size:26px';$('M').append(e)}e.textContent=G.brm?'':'🧹';$('M').style.opacity=1;$('Q').hidden=true}}
// экран «Герои»
const gCss=document.createElement('style');gCss.textContent='.gh{display:grid;grid-template-columns:repeat(auto-fit,minmax(132px,1fr));gap:10px;width:100%}.gc{background:#ffffffee;border-radius:18px;padding:10px;text-align:center;color:#24305a;border:4px solid transparent}.gc.me{border-color:#ffb52e;box-shadow:0 0 18px #ffd05a99}.gc.with{border-color:#4ac878}.gc img{width:74px;height:74px;border-radius:50%;object-fit:cover}.gc b{display:block;font-size:17px}.gc i{display:block;font-style:normal;font-weight:800;font-size:13px}.gc small{display:block;font-size:11px;min-height:28px;opacity:.75}.gc button{width:100%;margin-top:6px;border:0;border-radius:12px;padding:9px 4px;font:800 14px Nunito,sans-serif;color:#fff;background:#3a6ad8}.gc button.c{background:#3a9a58}.gc button.off{background:#8a8a9a}@media(max-height:460px){.gc{padding:6px}.gc img{width:54px;height:54px}.gc small{display:none}.gc button{margin-top:4px;padding:7px 4px}}.ww{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:100%}.ww button{border:4px solid transparent;border-radius:16px;background:#fff;padding:8px 2px;font-size:30px;color:#24305a}.ww button b{display:block;font:800 11px Nunito,sans-serif}.ww button.on{border-color:#ffb52e;background:#fff3d0}.ww button.lk{opacity:.45;filter:grayscale(1)}';document.head.append(gCss);
function gCards(el,pickOnly,done){el.innerHTML='';const g=document.createElement('div');g.className='gh';el.append(g);for(const k of HKEYS){const H=HER[k],c=document.createElement('div'),mine=k===me()&&!pickOnly,w=crew().includes(k);c.className='gc'+(mine?' me':w&&!pickOnly?' with':'');c.innerHTML=`<img alt="" src="${H.i}"><b>${H.n}</b><i>${WEMO[H.w]} ${H.g}</i><small>${H.d}</small>`;
  const btn_=(t,cls,f)=>{const b=document.createElement('button');b.textContent=t;b.className=cls;b.onclick=e=>{e.stopPropagation();snd();f()};c.append(b)};
  if(pickOnly)btn_('Это я!','',()=>done(k));else if(mine)btn_('Это ты','off',()=>{});else{btn_(w?'Отпустить':'Позвать с собой',w?'off':'c',()=>{const L=crew().filter(x=>x!==k);if(!w)L.push(k);G.f.crew=L;save();gCards(el,false,done)});btn_('Играть за '+H.a,'',()=>done(k))}g.append(c)}}
function gPanel(){if(G.st!=='play'||G.fly||G.car||G.train)return;const p=panel('Герои','<div id="ghp"></div>'),el=p.querySelector('#ghp');gCards(el,false,k=>{const was=me();closeP();G.f.crew=crew().filter(x=>x!==k).concat(crew().includes(k)?[was]:[]);G.f.me=k;gApply();gSolo();save();fxRing(hero[0].p,1.8,HER[k].c);burst(hero[0].p.clone().add(V3(0,1,0)),30,[HER[k].c,'#fff'],3,2,.15);SF.win()})}
// в начале игры: кто ты и какое время года
pick=function(done,close,fix){const p=document.createElement('div');p.id='pk';document.body.append(p);let who=me(),st=0;
 const draw_=()=>{p.innerHTML=`<div class="pkh"><button class="pkb" aria-label="Назад"${st||close?'':' style="visibility:hidden"'}><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><h2>${st?'Любимое время года':'Кем ты будешь?'}</h2><i></i></div><div class="pkg"></div>`;const g=p.querySelector('.pkg');
  if(!st){const d=document.createElement('div');d.style.cssText='width:100%;grid-column:1/-1';g.append(d);gCards(d,true,k=>{who=k;st=1;draw_()})}
  else[['🌸','Весна','Всё цветёт'],['☀️','Лето','Тепло и зелено'],['🍁','Осень','Золотые листья'],['❄️','Зима','Снег и ёлка']].forEach(([e,n,t],i)=>{const b=document.createElement('button');b.className='pkc';b.innerHTML=`<div class="q e">${e}</div><b>${n}</b><span>${t}</span>`;b.onclick=()=>{snd();p.remove();PKD={pair:'',lead:0,fav:HER[who].w,per:null,se:i,me:who};done(PKD)};g.append(b)});
  p.querySelector('.pkb').onclick=()=>{snd();if(st){st=0;draw_()}else if(close){p.remove();close()}}};draw_()};
setPick=function(o){if(!o)return;if(o.me)G.f.me=o.me;if(o.se!==undefined&&o.se!==SE.k)setSeason(o.se,1);gApply();hud();save()};
applyPick=function(){gApply()};
{const b0=begin;begin=function(ez,s){if(s&&s.f){if(!s.f.me)s.f.me={sis:'paulina',ag:'agnesha',agn:'agnesha'}[s.f.pair]||'eva';s.f.pair=''}const o=s?null:PKD;b0(ez,s);gSolo();if(o&&o.me)G.f.me=o.me;gApply()}}
// кнопка оружия открывает набор: открытое можно взять, закрытое ждёт своего часа
function wPanel(){const L=gOpenList(),p=panel('Оружие','<div class="ww"></div><p class="sy">Новое оружие открывается за добрые дела: прогоняйте злодеев и помогайте жителям.</p>'),g=p.querySelector('.ww');L.forEach(k=>{const open=wpOpen(k),b=document.createElement('button');b.className=(G.wp[0]===k?'on':'')+(open?'':' lk');b.innerHTML=`${open?WEMO[k]:'🔒'}<b>${WN[k]||k}</b>`;b.onclick=()=>{if(!open){tone(180,.15,.08,'square',140);return}snd();closeP();equip(WP[0].indexOf(k),0);hero[0].showW=G.t+2.5;say('',1.6,'q',WN[k])};g.append(b)})}
{const n=WBT.cloneNode(true);n.id='wb';WBT.replaceWith(n);n.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(G.st==='play')wPanel()});let last='';setInterval(()=>{const on=G.st==='play'&&!G.car&&!G.train&&!G.uw&&!HOME.in&&!G.room&&!TUT.on,k=on?WEMO[G.wp[0]]||'🎒':'';if(k!==last){last=k;n.style.display=k?'block':'none';n.textContent=k}},250)}
// ---------- спутники ----------
const gOff=[[-1.15,-.9],[1.15,-.9],[-2.0,-2.0],[2.0,-2.0]];
function gFollow(dt,L){const list=G.st==='play'||G.st==='talk'?crew():[];
 for(const k in RH9.c)if(RH9.c[k].m)RH9.c[k].m.ext=false;
 for(const f of GR5.fl)if(!list.includes(f.k)){f.gone=1;const m=RH9.c[f.key]&&RH9.c[f.key].m;if(m)m.root.visible=false;if(f.br)sc.remove(f.br)}GR5.fl=GR5.fl.filter(f=>!f.gone);
 for(const k of list)if(!GR5.fl.some(f=>f.k===k))GR5.fl.push({k,p:L.p.clone(),v:V3(),yaw:L.yaw,air:0,vy:0,roll:0,fp:0,atk:0,joy:0,sl:0,cd:1+Math.random(),ph:0,run:0,horn:0});
 for(const f of GR5.fl)if(!f.g)f.g={getWorldPosition:v=>v.copy(f.p)};
 GR5.fl.forEach((f,i)=>{const[ox,oz]=gOff[i],c=C(L.yaw),s=S(L.yaw),fly=G.brm,hide=G.car||G.train||G.room||HOME.in,tx=L.p.x+ox*c+oz*s,tz=L.p.z-ox*s+oz*c;
  const age=G.f.age||1;f.key=f.k+(age>1?age:'');const m=rhGet(f.k);
  if(Math.hypot(tx-f.p.x,tz-f.p.z)>22||Math.abs(L.p.y-f.p.y)>14&&!fly){f.p.set(tx,L.p.y,tz);f.v.set(0,0,0);f.vy=0}
  const dx=tx-f.p.x,dz=tz-f.p.z,d=Math.hypot(dx,dz),sp=fly?30:Math.min(11,d*3.2),k_=1-Math.exp(-dt*(fly?3:7)),go=d>.25;
  f.v.x+=((go?dx/d*sp:0)-f.v.x)*k_;f.v.z+=((go?dz/d*sp:0)-f.v.z)*k_;f.p.x+=f.v.x*dt;f.p.z+=f.v.z*dt;
  if(fly||G.uw){f.p.y+=(L.p.y+(i%2?.2:-.2)-f.p.y)*(1-Math.exp(-dt*4));f.air=1;f.vy=0}else{const gy=GH(f.p.x,f.p.z,f.p.y+1.2);if(f.p.y<=gy+.02){f.p.y=gy;f.vy=0;f.air=0;if(L.p.y>f.p.y+.7&&d<4||L.air&&L.vy>5&&!f.jc){f.vy=7.2;f.air=1;f.jc=1}}else{f.vy-=20*dt;f.air=f.p.y-gy>.12?1:0}f.p.y=Math.max(gy,f.p.y+f.vy*dt);if(!L.air)f.jc=0}
  const v=Math.hypot(f.v.x,f.v.z);if(v>.4)f.yaw=turn(f.yaw,Math.atan2(f.v.x,f.v.z),dt*9);else f.yaw=turn(f.yaw,L.yaw,dt*3);f.run=clamp(v/5,0,1);f.ph+=v*dt*2.1;
  // помогает в бою своей магией
  f.atk=Math.max(0,f.atk-dt*2.4);if((f.cd-=dt)<0&&!hide){f.cd=1.5+Math.random()*.7;const e=near(f.p,15,f.yaw,-1.1);if(e){f.yaw=Math.atan2((e===boss?boss.p.x:e.g.position.x)-f.p.x,(e===boss?boss.p.z:e.g.position.z)-f.p.z);f.atk=1;const q=f.p.clone().add(V3(S(f.yaw)*.4,1.0,C(f.yaw)*.4)),o=new T3.Mesh(new T3.OctahedronGeometry(.11),new T3.MeshBasicMaterial({color:HER[f.k].c}));o.add(halo(HER[f.k].c,.9,.8));o.position.copy(q);sc.add(o);BOLT.push({g:o,e,v:V3(S(f.yaw)*13,1,C(f.yaw)*13),l:2,d:f.k==='adam'?1.6:1});tone(820,.1,.04,'sine',1500)}}
  if(!m)return;const R_=m.root;if(hide){R_.visible=false;if(f.br)f.br.visible=false;return}
  const H=Object.create(EV.E,{name:{value:f.k},acc:{value:null}});const key=f.k+'_'+G.fit[f.k==='adam'?1:0];if(m.key_!==key){m.key_=key;rhDress(m,f.k==='adam'?1:0,H)}
  R_.visible=true;m.ext=true;R_.scale.setScalar(EV.g.scale.x*RH9.sc*.96);
  if(fly){const B=m.bones;for(const n of RH9.names)B[n].rotation.set(0,0,0);B.hips.rotation.x=.25;B.chest.rotation.x=.22;B.head.rotation.x=-.3;for(const[n,x,z]of[['legR',-1.2,-.22],['legL',-1.2,.22],['shinR',1.35,0],['shinL',1.35,0],['armR',-.75,-.12],['armL',-.75,.12],['foreR',-.55,0],['foreL',-.55,0]])B[n].rotation.set(x,0,z);R_.position.copy(f.p);R_.position.y+=.05;R_.rotation.set(0,f.yaw,0);
   if(!f.br){f.br=brmMake();sc.add(f.br)}f.br.visible=true;f.br.position.copy(f.p);f.br.position.y+=m.P.hips[1]*R_.scale.y-.11;f.br.rotation.set(0,f.yaw,0)}
  else{if(f.br)f.br.visible=false;R_.rotation.set(0,f.yaw,0);const res=anFrame(m,EV.E,f,2);if(res.bob!==undefined)anPlace(m,f,res,R_.scale.x);else{R_.position.copy(f.p)}}})}
let gHeal=0;
{const t0=autoTick;autoTick=function(dt,h){t0(dt,h);try{if(G.act)G.act=0;if(PAIR)setPair('');const k=me();
  AD.p.copy(EV.p);AD.v.set(0,0,0);if(G.ride)setRide(0,1);WF.g.visible=false;if(BRM9.m[1])BRM9.m[1].visible=false;
  gFollow(dt,EV);
  if(k==='eva'&&(gHeal+=dt)>12){gHeal=0;if(G.hp<G.mx&&G.st==='play'){G.hp++;hud();burst(EV.p.clone().add(V3(0,1.2,0)),18,['#8affb0','#fff'],1.6,1.5,.13)}}
  if(k==='agnesha')G.jb=Math.max(G.jb||0,G.t+1)}catch(e){if(!GR5.er){GR5.er=String(e.stack||e);console.warn('герои',e)}}}}
vmWho=()=>me();
