// ---------- планета ----------
// Мир внутри игры остаётся картой, а на экране она обёрнута вокруг шара .
// круглый мир включается кнопкой на глобусе (или ссылкой ?shar=1): с ним игра заметно дольше открывается
const PLN9=!/[?&]shar=0/.test(location.search)&&(()=>{try{return localStorage.edemFlat==='0'||/[?&]shar=1/.test(location.search)}catch(e){return false}})(),PLR9=900;
const PLG9=`{vec2 p9=w9.xz-cameraPosition.xz;float r9=length(p9);if(r9>.01&&cameraPosition.y<405.&&cameraPosition.x<8000.){float t9=2.*atan(r9*.5/(${PLR9}.+clamp(cameraPosition.y,0.,300.))),h9=${PLR9}.+w9.y/(1.+r9*r9/${4*PLR9*PLR9}.);vec2 d9=p9/r9;w9=vec3(cameraPosition.x+d9.x*sin(t9)*h9,cos(t9)*h9-${PLR9}.,cameraPosition.z+d9.y*sin(t9)*h9);}}`;
if(PLN9){const C_=THREE.ShaderChunk,a='mvPosition = modelViewMatrix * mvPosition;';
 // только для обычной камеры: тени и снимки (прямая проекция) не гнём
 C_.project_vertex=C_.project_vertex.replace(a,'if(projectionMatrix[2][3]<0.){vec3 w9=(modelMatrix*mvPosition).xyz;'+PLG9+'mvPosition=viewMatrix*vec4(w9,1.);}else '+a);
 // огоньки, значки и имена (спрайты)
 const sa='vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );',L=THREE.ShaderLib.sprite;L.vertexShader=L.vertexShader.replace(sa,sa+'\nif(projectionMatrix[2][3]<0.){vec3 w9=modelMatrix[3].xyz;'+PLG9+'mvPosition=viewMatrix*vec4(w9,1.);}');
 // то, что на шаре видно ниже, не выбрасываем из кадра
 const s0=THREE.Frustum.prototype.intersectsSphere,b=new THREE.Sphere();THREE.Frustum.prototype.intersectsSphere=function(s){if(s0.call(this,s))return true;b.copy(s);plV(b.center);b.radius*=1.15;return s0.call(this,b)}}
// то же сгибание для точки (подписи, прицел)
function plV(v){if(!PLN9)return v;const c=cam.position,dx=v.x-c.x,dz=v.z-c.z,r=Math.hypot(dx,dz);if(r<.01||c.y>=405||c.x>8000)return v;const t=2*Math.atan(r*.5/(PLR9+Math.max(0,Math.min(300,c.y)))),h=PLR9+v.y/(1+r*r/(4*PLR9*PLR9));return v.set(c.x+dx/r*Math.sin(t)*h,Math.cos(t)*h-PLR9,c.z+dz/r*Math.sin(t)*h)}
// край света: долетел до конца океана — прилетел с другой стороны
function wrapEdge(p){const d=Math.hypot(p.x,p.z);if(d<=990||p.x>8000)return false;const ox=p.x,oz=p.z,k=-975/d;p.x*=k;p.z*=k;if(typeof cf!=='undefined'){cf.x+=p.x-ox;cf.z+=p.z-oz;cam.position.x+=p.x-ox;cam.position.z+=p.z-oz}return true}
// чем выше летишь, тем дальше видно: с высоты открывается сам шар
function shHook(rd){const r0=rd.render;rd.render=function(s,c){const F=s.fog,y=c.position.y;if(!F||c.projectionMatrix.elements[11]===0||y<35||y>405||c.position.x>8000)return r0.call(rd,s,c);const k=Math.min(1,(y-35)/150),n=F.near,f=F.far,cf9=c.far;F.near=n+(500-n)*k;F.far=f+(2400-f)*k;if(F.far>c.far){c.far=F.far;c.updateProjectionMatrix()}r0.call(rd,s,c);F.near=n;F.far=f;if(c.far!==cf9){c.far=cf9;c.updateProjectionMatrix()}}}
// в высоком полёте камера чуть поднимается и наклоняется, чтобы шар был виден под ногами
function shCam(h){const y=h.p.y;if(y<35||y>405||h.p.x>8000||HOME.in)return;const k=Math.min(1,(y-35)/150),fx=h.p.x-cam.position.x,fz=h.p.z-cam.position.z,l=Math.hypot(fx,fz)||1,x=fx/l,z=fz/l;cam.position.x-=x*3*k;cam.position.z-=z*3*k;cam.position.y+=5*k;cam.lookAt(h.p.x+x*16*k,h.p.y+1.5-8*k,h.p.z+z*16*k);cam.updateMatrixWorld()}
