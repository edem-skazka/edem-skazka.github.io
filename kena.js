// ---------- волшебный воздух: тёплые и бирюзовые огоньки плывут вокруг героя ----------
const KNA=(()=>{const n=PHONE?90:160,g=new T3.BufferGeometry(),P=new Float32Array(n*3),K=new Float32Array(n*4);
 for(let i=0;i<n*4;i++)K[i]=Math.random();g.setAttribute('position',new T3.BufferAttribute(P,3));g.setAttribute('k',new T3.BufferAttribute(K,4));
 const u={uT:UT,uC:{value:V3()},uH:{value:900}};
 const m=new T3.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:2,
  vertexShader:'attribute vec4 k;uniform float uT,uH;uniform vec3 uC;varying float a;varying vec3 c;void main(){const float S=26.;vec3 p;p.x=mod(k.x*S+sin(uT*.21+k.w*6.)*1.6+uT*.14-uC.x+S*.5,S)-S*.5+uC.x;p.z=mod(k.z*S+cos(uT*.17+k.x*6.)*1.6-uC.z+S*.5,S)-S*.5+uC.z;p.y=uC.y+.15+mod(k.y*3.6+uT*(.05+.09*k.w),3.6);vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;float d=-v.z;gl_PointSize=clamp(uH*(.085+.12*step(.9,k.w))/d,0.,40.);float e=length(p.xz-uC.xz)/(S*.5);a=(.55+.45*sin(uT*(1.3+k.y*2.)+k.z*40.))*(1.-smoothstep(.65,1.,e))*smoothstep(1.2,3.5,d);c=k.w>.62?vec3(.35,1.3,1.25):vec3(1.5,1.05,.38);}',
  fragmentShader:'varying float a;varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;float f=exp(-r*r*5.)*(1.-smoothstep(.8,1.,r));gl_FragColor=vec4(c*f*a*2.6,f*a);}'});
 const p=new T3.Points(g,m);p.frustumCulled=false;p.userData.keep=1;sc.add(p);
 return{p,u}})();
{const t0=autoTick;autoTick=function(dt,h){t0(dt,h);const H=hero[G.act],on=!G.uw&&!G.room&&!HOME.in&&G.st!=='story';KNA.p.visible=on;if(on){KNA.u.uC.value.copy(H.p);KNA.u.uH.value=rd.domElement.height}}}
