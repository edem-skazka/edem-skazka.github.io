// ---------- джойстик PlayStation (и любой другой) ----------
const PD={on:0,pr:[],sel:null,move:0,nav:0,er:0};
const pdCss=document.createElement('style');pdCss.textContent='.pdsel{outline:5px solid #ffb52e!important;outline-offset:3px;box-shadow:0 0 22px #ffd05a!important}#pdh{position:fixed;left:50%;top:14%;transform:translateX(-50%);z-index:60;background:#14204ae8;color:#fff;border-radius:18px;padding:12px 18px;font:800 14px/1.7 Nunito,sans-serif;text-align:center;pointer-events:none;max-width:92vw}body.pad #ac{opacity:.35}';document.head.append(pdCss);
function pdHint(){let d=$('pdh');if(!d){d=document.createElement('div');d.id='pdh';document.body.append(d)}d.innerHTML='🎮 Джойстик подключён<br>левый стик — идти · правый — смотреть<br>✕ прыжок · ◯ перекат · ▢ действие · △ особый приём<br>L1 герои · R1 оружие · L2 вниз · R2 ускорение<br>крестовина вверх — метла · Share карта · Options рюкзак';d.hidden=false;clearTimeout(PD.th);PD.th=setTimeout(()=>d.hidden=true,9000)}
// что сейчас открыто и что в нём можно нажать
function pdRoot(){return $('pk')||(!$('pn').hidden&&$('pn'))||(G.st==='title'&&$('ti'))||(G.st!=='play'&&G.st!=='talk'&&document.body)}
const pdList=r=>[...r.querySelectorAll('button')].filter(b=>!b.disabled&&b.offsetParent!==null&&b.getClientRects().length&&!b.closest('#ac'));
function pdMark(b){if(PD.sel)PD.sel.classList.remove('pdsel');PD.sel=b;if(b){b.classList.add('pdsel');b.scrollIntoView({block:'nearest',inline:'nearest'})}}
function pdStep(L,dx,dy){const r0=PD.sel.getBoundingClientRect(),cx=r0.x+r0.width/2,cy=r0.y+r0.height/2;let best=null,q=1e9;for(const b of L){if(b===PD.sel)continue;const r=b.getBoundingClientRect(),x=r.x+r.width/2-cx,y=r.y+r.height/2-cy,a=x*dx+y*dy,o=Math.abs(x*dy-y*dx);if(a<4)continue;const s=a+o*2.5;if(s<q){q=s;best=b}}if(best){pdMark(best);tone(700,.04,.04,'sine',900)}}
const pdClick=b=>{if(!b)return;b.click();b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:false,pointerId:99,pointerType:'touch'}));b.dispatchEvent(new PointerEvent('pointerup',{bubbles:false,pointerId:99,pointerType:'touch'}))};
const dz=v=>Math.abs(v)<.18?0:(v-Math.sign(v)*.18)/.82;
function pdTick(dt){const g=[...(navigator.getGamepads?navigator.getGamepads():[])].find(x=>x&&x.connected&&x.buttons.length>3);
 if(!g){if(PD.on){PD.on=0;K.x=K.y=K.a=K.u=K.d=0;document.body.classList.remove('pad');pdMark(null)}return}
 if(!PD.on){PD.on=1;document.body.classList.add('pad');pdHint()}
 const now=g.buttons.map(b=>!!(b.pressed||b.value>.5)),dn=i=>now[i]&&!PD.pr[i],up=i=>!now[i]&&PD.pr[i],ax=dz(g.axes[0]||0),ay=dz(g.axes[1]||0),rx=dz(g.axes[2]||0),ry=dz(g.axes[3]||0),root=pdRoot();
 if(G.st==='talk'){if(dn(0)||dn(2))nextLine()}
 else if(root){K.x=K.y=0;const L=pdList(root);if(L.length){if(!L.includes(PD.sel))pdMark(L.find(b=>!b.classList.contains('x')&&!b.classList.contains('pkb'))||L[0]);
    let dx=(now[15]?1:0)-(now[14]?1:0),dy=(now[13]?1:0)-(now[12]?1:0);if(!dx&&!dy){if(Math.abs(ax)>.55)dx=Math.sign(ax);else if(Math.abs(ay)>.55)dy=Math.sign(ay)}
    PD.nav-=dt;if(!dx&&!dy)PD.nav=0;else if(PD.nav<=0){PD.nav=.22;pdStep(L,dx,dy)}
    if(dn(0))pdClick(PD.sel)}
   if(dn(1)||dn(9)){const x=root.querySelector('.x,.pkb');if(x&&x.style.visibility!=='hidden')pdClick(x)}}
 else{pdMark(null);if(ax||ay){K.x=ax;K.y=ay;PD.move=1}else if(PD.move){K.x=K.y=0;PD.move=0}
  if(rx||ry)kLook(rx*dt*620,ry*dt*420,.0046);
  if(dn(0)){K.j=.2;K.u=1}if(up(0))K.u=0;
  if(dn(1)){if(HZ.on)hzOff();else roll()}
  if(HZ.on&&(dn(4)||dn(5))){const k=Object.keys(HZT),i=k.indexOf(HZ.t);HZ.t=k[(i+(dn(5)?1:k.length-1))%k.length];hzUI()}
  if(dn(2)){if(KMI.mnt()&&!G.fly)ride();else if(!main())K.a=1}if(up(2))K.a=0;
  if(dn(3))special();
  if(dn(4)&&!HZ.on)swap();
  if(dn(5)&&!HZ.on&&!G.car&&!G.train&&!G.uw)wPanel();
  if(dn(6)){if(G.fly)K.d=1}if(up(6))K.d=0;
  if(dn(7))turbo();
  if(dn(12))ride();if(dn(13)&&G.brm)G.land=1;
  if(dn(8))bigMap();if(dn(9))bag()}
 PD.pr=now}
{let last=performance.now();const loop=()=>{const t=performance.now(),dt=Math.min(.05,(t-last)/1000);last=t;try{pdTick(dt)}catch(e){if(!PD.er){PD.er=String(e.stack||e);console.warn('джойстик',e)}}setTimeout(loop,16)};loop()}
