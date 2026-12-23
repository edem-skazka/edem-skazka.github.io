// ---------- Герои взрослее: естественные пропорции, живая кожа, волоски, складки света ----------
const HK2={eva:.80,adam:.86,paulina:.80,arina:.80,agnesha:.82,olya:.62};
// лицо: глаза меньше, лицо чуть длиннее, скулы и подбородок мягче, носик с переносицей
function face2(o,k){if(o.f2)return;o.f2=1;const[R,cx,cy,cz]=o.h.ce,Z=[o.h.fz[1],o.h.fz[2],o.h.fz[0]],P=o.g0.attributes.position,M=o.g0.morphAttributes.position||[],sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)},f=(v)=>{let[x,y,z]=v;const fr=sm(.15,.6,(z-cz)/R);
 for(let e=0;e<2;e++){const[a,b,c,r]=Z[e],d=Math.hypot(x-a,y-b),w=(1-sm(r*.9,r*2.0,d))*fr,q=1-k*w;x=a+(x-a)*q;y=b+(y-b)*(1-k*1.15*w);z=c+(z-c)*(1-k*.4*w)}
 {const[a,b,c,r]=Z[2],ny=(Z[0][1]*.42+b*.58),d=Math.hypot((x-a)/(R*.10),(y-ny)/(R*.13));const w=Math.exp(-d*d)*fr;z+=w*R*.035;const br=Math.exp(-Math.pow((x-a)/(R*.085),2))*sm(ny-R*.02,ny+R*.10,y)*(1-sm(Z[0][1],Z[0][1]+R*.22,y))*fr;z+=br*R*.045;const l=Math.exp(-Math.pow((x-a)/(R*.20),2)-Math.pow((y-b)/(R*.07),2))*fr;z+=l*R*.012}
 const u=(y-cy)/R;x=cx+(x-cx)*(1-.075*sm(.1,-.75,u)-.02);y=cy+(y-cy)*(1+.055*sm(.35,-.6,u));return[x,y,z]};
 const n=P.count,A=P.array,v0=[],h=.004;for(let i=0;i<n;i++){const a=[A[i*3],A[i*3+1],A[i*3+2]],b=f(a);for(const m of M){const D=m.array,d=[D[i*3],D[i*3+1],D[i*3+2]];if(d[0]||d[1]||d[2]){const c=f([a[0]+d[0],a[1]+d[1],a[2]+d[2]]);for(let j=0;j<3;j++)D[i*3+j]=c[j]-b[j]}}for(let j=0;j<3;j++)v0.push(b[j])}
 A.set(v0);P.needsUpdate=true}
{const l0=pLoad,EK={h_eva:.10,h_adam:.09,h_pau:.10,h_ari:.10,h_agn:.10,h_olya:.20};pLoad=function(id){const p=l0(id);return EK[id]?p.then(o=>{face2(o,EK[id]);return o}):p}}
{const h0=heroHead;heroHead=function(E,F){if(HK2[E.name]&&!E.hk2){E.hk2=1;E.B.head.scale.setScalar(HK2[E.name]);if(E.B.neck)E.B.neck.scale.set(.96,1.04,.96)}h0(E,F)};
 const m0=heroMat;heroMat=function(o){const m=m0(o),f=m.onBeforeCompile;m.onBeforeCompile=function(s){f(s);s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 if(pR==0){float a=pn3(vPp*95.),b=pn3(vPp*310.),c=pn3(vPp*28.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.333))),.24)*vec3(1.08,1.10,1.13);diffuseColor.rgb*=vec3(.975+.05*a,.95+.065*a+.03*b,.935+.075*a+.04*b);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.04,.93,.91),smoothstep(.45,.8,c)*.35);}
 if(pR==3){float u=vMapUv.x*${'900.'};float h1=ph3(vec3(floor(u),3.,1.)),h2=ph3(vec3(floor(u*.37),7.,2.));diffuseColor.rgb*=(.70+.36*h1)*(.82+.30*h2);diffuseColor.rgb*=mix(vec3(1.),vec3(1.16,1.04,.90),h2*.6);pRo=.40+.22*h1;}`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {float dz=smoothstep(3.2,.7,vViewPosition.z);if(pR==0&&dz>0.){vec3 q=vPp*520.;float n0=pn3(q);vec3 g=vec3(pn3(q+vec3(.7,0,0))-n0,pn3(q+vec3(0,.7,0))-n0,pn3(q+vec3(0,0,.7))-n0);normal=normalize(normal-g*.07*dz);}
 if(pR==3){float u=vMapUv.x*900.,h=ph3(vec3(floor(u),3.,1.))-.5;normal=normalize(normal+vec3(h*.30,0.,0.));}}`)
 .replace('#include <opaque_fragment>',`if(pR==0){vec3 L0=directionalLights[0].direction;float w=dot(normal,L0),t=smoothstep(-.35,.02,w)*smoothstep(.45,.02,w);outgoingLight+=diffuseColor.rgb*vec3(.42,.10,.05)*t*.55;}
 #include <opaque_fragment>`)};m.customProgramCacheKey=()=>'hero2';return m};
 heroHead(EV.E,FACE[0]);heroHead(AD.A,FACE[1]);}
