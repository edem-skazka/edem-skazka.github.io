/* Eva: bounded additive facial poses; preserve existing blink targets. */
const EDEM_EVA_EMOTION=(()=>{
 const enabled=new URLSearchParams(location.search).get('art')!=='0',states=new WeakMap();
 const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)},bell=(x,c,r)=>Math.exp(-(((x-c)/r)**2));
 function offsets(x,y,z,kind,key){const a=Math.abs(x),front=sm((z-.12)/.24),lip=bell(y,-.99,.17)*front*(1-sm((a-.38)/.24)),corner=bell(a,.29,.16)*lip;
  const brow=(key==='brow'?1:bell(y,.43,.22))*sm((a-.18)/.11)*(1-sm((a-.83)/.19))*front;
  if(kind===0)return [Math.sign(x)*corner*.035,corner*.095+bell(y,-.64,.27)*bell(a,.62,.22)*front*.030,lip*.012];
  if(kind===1)return [0,brow*.09,-brow*.012];
  if(kind===2)return [-Math.sign(x)*brow*.035,-brow*(.065+.035*(1-sm((a-.25)/.5))),0];
  return [-x*lip*.055,(y+.99)*lip*.12,lip*.025];
 }
 function prepare(root,meta,age){if(!enabled||states.has(root)||!meta.eyes)return;const sep=Math.abs(meta.eyes[0][0]-meta.eyes[1][0]);if(!Number.isFinite(sep)||sep<.01)return;
  const sculpt=typeof EDEM_EVA!=='undefined'&&EDEM_EVA.enabled?EDEM_EVA.sculpt(meta,age,'skin'):(...v)=>v;
  const center=sculpt(0,meta.eyes[0][1],meta.eyes[0][2]),targets=[];
  root.traverse(m=>{if(!m.isMesh||!['skin','brow'].includes(m.name))return;const g=m.geometry,p=g.attributes.position;if(!p)return;const existing=g.morphAttributes.position||[];if(existing.length&&!g.morphTargetsRelative)return;const old=existing.slice(),added=[];
   for(let k=0;k<4;k++){if(m.name==='brow'&&(k===0||k===3))continue;const arr=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const q=offsets((p.getX(i)-center[0])/sep,(p.getY(i)-center[1])/sep,(p.getZ(i)-center[2])/sep,k,m.name);for(let j=0;j<3;j++)arr[i*3+j]=q[j]*sep;}const a=new T3.BufferAttribute(arr,3);a.name=['Eva smile','Eva curiosity','Eva focus','Eva speech'][k];added.push({k,a,index:old.length+added.length});}
   if(added.length){g.morphTargetsRelative=true;g.morphAttributes.position=old.concat(added.map(x=>x.a));m.updateMorphTargets();targets.push({m,added});}
  });states.set(root,{targets,weights:[0,0,0,0],t:null,clock:0,air:false,notice:0});
 }
 function sample(s,h,t,mode){const dt=s.t===null?0:cl(t-s.t,0,.08);s.t=t;s.clock+=dt;const air=!!h.air;if(air&&!s.air)s.notice=.55;s.air=air;s.notice=Math.max(0,s.notice-dt*1.5);
  const joy=Number(h.joy)>0,focus=!!(h.atk||h.bw||h.shoot||h.shb||h.vol),talk=mode==='speak',listen=mode==='listen',play=mode==='play';const speed=Math.hypot(h.v?.x||0,h.v?.z||0),relax=play&&!air&&!focus&&speed<.45;
  const want=[joy?.78:talk?.25:relax?.12:0,focus?0:listen?.35:play?s.notice*.68:0,play&&focus?.72:0,talk?(.20+.23*(.5+.5*Math.sin(s.clock*13))*(.5+.5*Math.sin(s.clock*7.1+.7))):0];const k=1-Math.exp(-dt*10);for(let i=0;i<4;i++)s.weights[i]=cl(s.weights[i]+(want[i]-s.weights[i])*k);return s.weights;
 }
 function tick(m,h,t,mode){if(!enabled||!m||!m.root)return;const s=states.get(m.root);if(!s)return;const w=sample(s,h,t,mode);for(const {m,added} of s.targets)for(const a of added)m.morphTargetInfluences[a.index]=w[a.k];}
 return {enabled,prepare,tick,offsets,sample,states};
})();
