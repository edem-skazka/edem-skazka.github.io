// ---------- Голоса и музыка ----------
const VO={b:{},q:[],cur:null,mus:null,mk:'',mg:null,bark:0};
const LNT=id=>LN[id]?LN[id][1]:'';
function makeVoiceLoader(fetcher){
 let full=null,range=null,probe=null;
 function remember(p){full=p.catch(e=>{full=null;throw e});return full}
 function pack(){return full||remember(fetcher('voices.mp3').then(r=>{if(!r.ok||r.status!==200)throw Error('voice pack unavailable');return r.arrayBuffer()}))}
 async function slice(k){const a=await pack();if(k[0]+k[1]>a.byteLength)throw Error('voice clip outside pack');return a.slice(k[0],k[0]+k[1])}
 async function request(k){
  const start=k[0],end=start+k[1]-1;
  try{
   const r=await fetcher('voices.mp3',{headers:{Range:'bytes='+start+'-'+end}});
   if(r.status===206){
    const m=/^bytes (\d+)-(\d+)\/(\d+|\*)$/i.exec(r.headers.get('Content-Range')||'');
    const a=await r.arrayBuffer();
    if(m&&+m[1]===start&&+m[2]===end&&a.byteLength===k[1]){range=true;return a}
   }else if(r.status===200){
    range=false;
    if(!full)remember(r.arrayBuffer());else if(r.body)r.body.cancel().catch(()=>{});
    return slice(k);
   }
  }catch(e){}
  range=false;return slice(k);
 }
 async function clip(k){
  if(range===false||full)return slice(k);
  if(range===true)return request(k);
  if(probe){await probe.catch(()=>{});return clip(k)}
  probe=request(k);
  try{return await probe}finally{probe=null}
 }
 return clip;
}
const voiceClip=makeVoiceLoader((...args)=>fetch(...args));
const VKP=LITE?4:TCH?10:24;function vtrim(u){const K=Object.keys(VO.b),mu=K.filter(k=>k[0]==='m'&&k!==u&&k!=='m/'+VO.mk+'.mp3'),vo=K.filter(k=>k[0]!=='m'&&k!==u);for(const k of mu)delete VO.b[k];for(const k of vo.slice(0,Math.max(0,vo.length-VKP)))delete VO.b[k]}
async function vbuf(u){if(VO.b[u]){const p=VO.b[u];delete VO.b[u];return VO.b[u]=p}vtrim(u);const k=u.startsWith('v/')?LX[u.slice(2,-4)]:null;{const K=Object.keys(VO.b);for(let i=0;i<K.length-11;i++)delete VO.b[K[i]]}return VO.b[u]=(k?voiceClip(k):fetch(u).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()})).then(a=>new Promise((y,n)=>AC.decodeAudioData(a,y,n))).catch(()=>{delete VO.b[u];return null})}
function preload(l){if(AC)for(const i of l)LN[i]&&vbuf(`v/${i}.mp3`)}
function vstop(){VO.q=[];if(VO.cur){const c=VO.cur;VO.cur=null;c.end=null;try{c.s&&c.s.stop()}catch(e){}}}
// mode: 'cut' — перебить, 'q' — в очередь, 'low' — только если тихо
function voice(id,mode='cut',end){if(!LN[id])return end&&end();if(mute||!AC){end&&setTimeout(end,900+LNT(id).length*62);return}if(mode==='low'&&(VO.cur||VO.q.length||G.st==='talk'))return;if(mode==='q'&&VO.cur){if(VO.q.length<4&&!VO.q.some(x=>x[0]===id))VO.q.push([id,end]);return}if(mode==='cut')vstop();const c=VO.cur={id,end,rt:VO.rt||1,t:performance.now()};vbuf(`v/${id}.mp3`).then(b=>{if(VO.cur!==c)return;const fin=()=>{if(VO.cur!==c)return;VO.cur=null;const n=VO.q.shift();c.end&&c.end();if(n&&!VO.cur)voice(n[0],'cut2',n[1])};if(!b)return setTimeout(fin,900+LNT(id).length*62);const s=AC.createBufferSource(),g=AC.createGain();g.gain.value=1.15;s.buffer=b;s.playbackRate.value=c.rt;s.connect(g).connect(AC.destination);s.onended=fin;c.s=s;s.start()})}
function bark(l){const n=performance.now();if(n<VO.bark||VO.cur||mute||!AC)return;VO.bark=n+1500;const id=l[Math.random()*l.length|0];vbuf(`v/${id}.mp3`).then(b=>{if(!b||VO.cur)return;const s=AC.createBufferSource(),g=AC.createGain();g.gain.value=.75;s.buffer=b;s.connect(g).connect(AC.destination);s.start()})}
const MLEN={day:45.7143,home:30.9677,fly:36.9231,battle:29.0909,boss:32.5423};
function setMusic(k){if(!AC||VO.mk===k)return;VO.mk=k;const o=VO.mus,t=AC.currentTime;if(o){o.g.gain.cancelScheduledValues(t);o.g.gain.setTargetAtTime(0,t,.5);setTimeout(()=>{try{o.s.stop()}catch(e){}},2500)}VO.mus=null;if(!k)return;vbuf(`m/${k}.mp3`).then(b=>{if(!b||VO.mk!==k)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.loop=true;s.loopStart=.05;s.loopEnd=Math.min(b.duration,.05+MLEN[k]);g.gain.value=0;s.connect(g).connect(AC.destination);s.start(0,.05);VO.mus={s,g}})}
function musicTick(){if(!AC||!VO.mus)return;const v=mute||G.st==='title'?0:(VO.cur||G.st==='talk'?.16:G.st==='play'?.42:.22);VO.mus.g.gain.setTargetAtTime(v,AC.currentTime,.25)}
