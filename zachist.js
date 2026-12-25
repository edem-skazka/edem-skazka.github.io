// ---------- поручения из убранных селений ----------
// В старом сохранении могло остаться задание из деревни, которой больше нет: его нельзя выполнить и оно не даёт взять новое.
{const b0=begin;begin=function(){const r=b0.apply(this,arguments);try{const ok=k=>SET.some(t=>t.k===k),w=G.f.w;let n=0;
 if(w&&w.er&&w.er.k!=='par'&&!ok(w.er.t)){w.er=null;n=1}if(G.f.job&&!ok(G.f.job.t)){G.f.job=0;n=1}
 if(G.f.zq&&!SET.some(t=>G.f.zq.id.startsWith(t.k)&&/^\d+$/.test(G.f.zq.id.slice(t.k.length)))){G.f.zq=0;n=1}
 if(n){if(G.trk==='er')G.trk=null;track();save()}}catch(e){console.warn('поручения',e)}return r}}
