// ---------- облака плывут по всему небу ----------
{const m=SKY.material;m.fragmentShader=m.fragmentShader.replace('vec3 c=skyC(q);','float wa=uT*.0045;vec3 c=skyC(vec3(cos(wa)*q.x-sin(wa)*q.z,q.y,sin(wa)*q.x+cos(wa)*q.z));');m.needsUpdate=true}
