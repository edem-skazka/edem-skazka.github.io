// ---------- Режим телевизора: слабый процессор, поэтому картинка проще ----------
{const b=document.createElement('button');b.id='tvb';b.textContent=window.ETV?'✓ Режим телевизора включён':'📺 Это телевизор';
 b.style.cssText='position:fixed;right:10px;top:10px;z-index:99999;font:700 15px Nunito,sans-serif;padding:9px 14px;border:0;border-radius:99px;background:#14225ae0;color:#fff;cursor:pointer';
 b.onclick=e=>{e.stopPropagation();if(window.ETV)return;try{localStorage.edemTV2='1'}catch(x){}location.reload()};if(window.ETV)b.style.cursor='default';if(window.ETV||!/iphone|ipad|ipod|android.+mobile|windows nt|macintosh/i.test(navigator.userAgent))document.body.append(b);
 setInterval(()=>{b.style.display=G.st==='title'?'':'none'},700)}
if(window.ETV){const max=()=>Math.min(1,854/Math.max(innerWidth,innerHeight)),set=rd.setPixelRatio.bind(rd);rd.setPixelRatio=v=>set(Math.min(v,max()));
 PR=max();rd.setPixelRatio(PR);rd.setSize(innerWidth,innerHeight);
 const SP=new T3.Sphere(),far=()=>sc.traverse(o=>{if(!o.isInstancedMesh||!o.frustumCulled||!o.count)return;if(!o.boundingSphere)o.computeBoundingSphere();SP.copy(o.boundingSphere).applyMatrix4(o.matrixWorld);
   const out=Math.hypot(SP.center.x-cam.position.x,SP.center.z-cam.position.z)-SP.radius>75;if(out!==!!o.userData.tvOff){o.userData.tvOff=out;out?o.layers.disable(0):o.layers.enable(0)}});
 const lite=()=>{try{far()}catch(e){}PO.on=false;sc.fog.far=Math.min(sc.fog.far,210);GRS[1].visible=false;GRS[0].geometry.instanceCount=Math.min(GRS[0].geometry.instanceCount,2500);if(PR>max()){PR=max();rd.setPixelRatio(PR)}};
 lite();setInterval(lite,1000);
 document.head.insertAdjacentHTML('beforeend','<style>*{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}</style>')}
