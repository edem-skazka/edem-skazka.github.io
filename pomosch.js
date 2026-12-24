// ---------- помощь Создателя: кнопки, которые сразу выручают ----------
const PMS=t=>setTimeout(()=>scSay('Создатель: '+t,5),120);
const pmBusy=()=>G.fly||G.car||G.train||G.room||G.uw||HOME.in;
function pmMove(x,z,msg){if(pmBusy()){PMS('Сначала приземлись или выйди на улицу, и нажми ещё раз.');return}const f=$('fd');f.style.opacity=1;setTimeout(()=>{place(x,z);G.yaw=0;cf.copy(hero[G.act].p);VT.a=1e9;setTimeout(()=>{f.style.opacity=0;PMS(msg)},400)},450)}
const PMB=[
 ['free','🆘','Я застрял',()=>{const p=hero[G.act].p,r=szRoadNear(p.x,p.z),t=r?[r[0],r[1]]:[VILT.x,VILT.z+4];pmMove(t[0],t[1],'Вот ты и на свободе!')}],
 ['home','🏡','В деревню Эдема',()=>pmMove(VILT.x,VILT.z+4,'Ты в деревне Эдема.')],
 ['crew','👫','Все друзья ко мне',()=>{G.f.crew=Object.keys(HER).filter(k=>k!==me());save();PMS('Друзья уже идут к тебе!')}],
 ['heal','❤️','Подлечи меня',()=>{G.hp=G.mx;hud();save();PMS('Все сердечки снова полные.')}],
 ['way','🧭','Куда идти?',()=>setTimeout(()=>KMI.way(),120)],
 ['calm','🕊️','Тихий час',()=>{VOL.pk=G.t+300;PMS('Пять минут новые враги не будут нападать.')}],
 ['redo','🔄','Обновить картинку',()=>{save();location.reload()}]];
{const p0=sciP;sciP=function(){p0();const top=$('pn').querySelector('.box .it');if(!top)return;const d=document.createElement('div');
 d.innerHTML='<h3>Помощь</h3><div class="cb" style="display:flex;flex-wrap:wrap;gap:8px">'+PMB.map(([k,e,n])=>`<button data-pm="${k}" style="flex:1 1 130px">${e}<b>${n}</b></button>`).join('')+'</div>';
 top.after(d);d.querySelectorAll('[data-pm]').forEach(b=>b.onclick=()=>{const a=PMB.find(x=>x[0]===b.dataset.pm);closeP();a[3]()})}}
