// ---------- Обновление прямо из игры ----------
{const flag='edemUpd';let box=null,busy=0;
const show=v=>{if(box)return;box=document.createElement('div');box.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:calc(10px + env(safe-area-inset-top));z-index:99;display:flex;gap:12px;align-items:center;padding:10px 12px 10px 18px;border-radius:999px;background:#2a1f5cf2;color:#fff;border:2px solid #ffd54a;font:800 15px Nunito,system-ui,sans-serif;white-space:nowrap;box-shadow:0 6px 20px #0006';
 box.innerHTML='<span>✨ Вышло обновление</span><button style="font:900 15px Nunito,system-ui,sans-serif;background:#ffd54a;color:#2a1f5c;border:0;border-radius:999px;padding:9px 18px">Обновить</button>';
 box.querySelector('button').onpointerdown=e=>{e.preventDefault();e.stopPropagation();if(busy)return;busy=1;const playing=G.st!=='title';try{if(playing)save();playing&&sessionStorage.setItem(flag,'1')}catch(x){}e.target.textContent='Сохраняю…';setTimeout(()=>location.replace(location.pathname+'?u='+encodeURIComponent(v)),350)};document.body.appendChild(box)};
const check=async()=>{if(!window.BLD||box||document.hidden)return;try{const r=await fetch('ver.txt?x='+Date.now(),{cache:'no-store'});if(!r.ok)return;const v=(await r.text()).trim();if(+v>+window.BLD)show(v)}catch(e){}};
setTimeout(check,15000);setInterval(check,90000);document.addEventListener('visibilitychange',()=>setTimeout(check,1500));
// после обновления сразу продолжаем игру с того же места
let back=0;try{back=sessionStorage.getItem(flag)}catch(e){}
if(back){let n=0;const t=setInterval(()=>{const b=$('ct');if(G.st==='title'&&b&&b.offsetParent&&b.onclick&&!$('ld')){clearInterval(t);try{sessionStorage.removeItem(flag)}catch(e){}b.onclick()}else if(G.st!=='title'||++n>240){clearInterval(t);try{sessionStorage.removeItem(flag)}catch(e){}}},500)}}
