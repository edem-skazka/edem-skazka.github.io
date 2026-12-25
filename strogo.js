// ---------- Городские здания заново: настоящая архитектура вместо «кукольной» ----------
{const house=(b,q,v0,o)=>{const G_=gdB(b,q);G_.bx(4,'#9a9284',0,-1.35,v0,o.w+1.4,2.8,o.d+1.4);G_.so(0,v0,o.w+1.4,o.d+1.4,.05);G_.E(0,v0);bldA(b,o);return{...G_,f:v0+o.d/2}};
 const walk=(G_,w,f,n=3)=>{for(let i=0;i<n;i++)G_.bx(4,'#b8b0a0',0,-.03,f+.8+i*.95,w,.12,.9)};
 const lamp=(q,b,u,v)=>{const p=gdW(q,u,v);PRP.lamp(b,p[0],p[1])},bench=(q,b,u,v,a=0)=>{const p=gdW(q,u,v);PRP.bench(b,p[0],p[1],q.a+a)};
 GDB.mall=(b,q)=>{const H=house(b,q,-3.2,{...ST_.met,w:18,d:9.6,fl:3,wall:['#e0ccaa'],wl:1,rl:12,rc:['#5a5a58']});walk(H,9,H.f+.6,4);for(const s of[-1,1]){lamp(q,b,s*8.4,H.f+3);bench(q,b,s*5.4,H.f+2.7,Math.PI);const U=msU(b,q);U.ph('planter_box_03',s*2.9,H.f+1.7,0,.8)}GDH.mall=[3.55,H.f+.3,4.3];q.dz=H.f+3.4};
 GDB.cine=(b,q)=>{const H=house(b,q,-2.6,{...ST_.met,w:14,d:9.4,fl:2,fh:3.8,wall:['#8a5a4a'],wl:2,cor:'#e0d4bc',par:'#d8ccb4'}),{bx}=H,f=H.f;bx(254,'#2a2a2e',0,3.35,f+1,7.4,.22,2.1);for(const s of[-1,1]){bx(254,'#8a7a50',s*3.5,1.7,f+1.9,.1,3.4,.1);bx(254,'#3a3428',s*5.3,1.9,f+.14,1.5,2.2,.08);bx(255,s>0?'#3a5068':'#7a4a34',s*5.3,1.9,f+.2,1.3,2,.03);lamp(q,b,s*7.6,f+2.8)}for(let i=0;i<15;i++)bx(253,'#ffe2a0',-3.5+i*.5,3.2,f+2,.09,.09,.05);walk(H,7,f+.6,3);GDH.cine=[3.9,f+2.08,5];q.dz=f+3.2};
 GDB.ent=(b,q)=>{const H=house(b,q,-2.8,{...ST_.sun,w:17,d:10,fl:2,fh:3.6,wall:['#d8c8a8'],roof:'hip',rc:['#5a4a44']}),f=H.f,U=msU(b,q);walk(H,8,f+.6,3);for(const s of[-1,1]){U.ph('modular_street_seating',s*5.6,f+3,Math.PI,.95);lamp(q,b,s*8.6,f+3)}GDH.ent=[3.6,f+.35,5.6];q.dz=f+3.4};
 GDB.kin=(b,q)=>{const H=house(b,q,-3.6,{...ST_.sun,w:11,d:6.6,fl:2,wall:['#ead9b8'],roof:'hip',rc:['#8a4a38']}),{E,bx,so}=H,f=H.f,U=msU(b,q);walk(H,2.4,f+.6,5);
  const G_=(u,v,a=0)=>E(u,v,a,HT(...gdW(q,u,v))),P=(c,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>b.p(11,'box',c,x,y,z,w,h,d,ry,rx,rz);
  // песочница из бруса
  G_(-5,4.6);P('#d8c498',0,.08,0,2.6,.16,2.6);for(const s of[-1,1]){P('#8a6238',s*1.35,.2,0,.18,.34,2.9);P('#8a6238',0,.2,s*1.35,2.6,.34,.18)}
  // деревянная горка
  G_(5,4.2);for(const s of[-.5,.5])for(const w of[-1.3,-.3])P('#7a5534',s,.75,w,.14,1.5,.14);P('#a87c4c',0,1.45,-.8,1.2,.12,1.2);for(const s of[-.55,.55]){P('#7a5534',s,1.9,-1.3,.09,.8,.09);P('#7a5534',s,2.25,-.8,.09,.09,1.1);P('#8a6238',s*.8,.92,.7,.08,.24,2.3,.55)}b.p(254,'box','#a8aeb4',0,.82,.7,.8,.06,2.25,0,.55);for(let i=0;i<5;i++)P('#8a6238',0,.24+i*.27,-1.5-(4-i)*.14,.9,.07,.18);so(5,3.6,1.3,1.6,1.5);
  // низкая деревянная ограда
  const F=(u,v,a,L)=>{const n=Math.round(L/.42);G_(u,v,a);for(let i=0;i<=n;i++)P(i%6?'#9a7a52':'#7a5a3a',-L/2+i*L/n,.42,0,i%6?.09:.16,i%6?.8:.95,.07);for(const y of[.28,.68])P('#8a6a46',0,y,-.06,L,.09,.05);b.so(0,0,L/2,.1,.9)};
  F(-5.4,8.4,0,6.6);F(5.4,8.4,0,6.6);for(const s of[-1,1]){F(s*8.7,4.6,Math.PI/2,7.6);bench(q,b,s*2.6,7,Math.PI);U.ph('planter_box_03',s*1.9,f+1.4,0,.75)}GDH.kin=[3.25,f+.3,3.4];q.dz=1.6}}
