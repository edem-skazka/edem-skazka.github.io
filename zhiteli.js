// ---------- персонажи заданий: такие же подробные фигуры, как у остальных жителей ----------
{const Z={turtle:['n0','z_turt'],hog:['n1','z_hedge'],lion:['n2','z_lion'],co:['n4','z_cow'],pn:['n6','z_peng'],pt:['n7','z_parr'],fo:['n9','z_fox'],rn:['n10','z_rab'],mo:['n11','z_mole'],be:['n12','z_bear']};
for(const[,[k,z]]of Object.entries(Z))IC[k]=`p/${z}.jpg`;
for(const n of NPC){const q=Z[n.id];if(!q||n.fk)continue;try{PCT=[n.p.x,n.p.z,n.name,0];const b=folkB('yura',0,0,0,q[1]);n.b.root.removeFromParent();n.b=b;n.g.add(b.root);n.fk=1;n.md='stand';n.f=rnd(9);n.m.position.y=2.05;FLK.push(n)}catch(e){console.warn('житель',n.id,e)}}}
