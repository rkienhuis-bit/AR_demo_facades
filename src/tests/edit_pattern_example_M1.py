import json,re,collections,numpy as np
H=open('/mnt/user-data/outputs/facade-explorer-v2.html').read()
i=H.index('const SYS=')+len('const SYS='); SYS,e=json.JSONDecoder().raw_decode(H[i:])
SCR=re.compile(r'(kop|draadstuk|boorpunt|point-deployed|schacht|huls)',re.I)
d=SYS['C088'];P=d['parts'];idx=[k for k,p in enumerate(P) if SCR.search(p['n']) and not p['n'].lower().startswith('houten')]
lo=np.array([P[k]['bb'][0] for k in idx]);hi=lo+np.array([P[k]['bb'][1] for k in idx]);par=list(range(len(idx)))
def f(x):
    while par[x]!=x: par[x]=par[par[x]];x=par[x]
    return x
for a in range(len(idx)):
    gap=np.maximum(0,np.maximum(lo[a]-hi,lo-hi[a]));dist=np.sqrt((gap**2).sum(1))
    for b in np.where(dist<=0.0015)[0]:
        if b!=a: par[f(a)]=f(b)
cl=collections.defaultdict(list)
for a in range(len(idx)): cl[f(a)].append(idx[a])
for n,(r,m) in enumerate(cl.items()):
    for k in m: P[k]['g']=300000+n
C=lambda en,nl,de:dict(en=en,nl=nl,de=de);KTS='kts|draadstuk|point-deployed|schacht|huls';old=d['steps']
d['steps']=[old[0],old[1],
 dict(cap=C("Place isolator 0234 on the wall","Plaats isolator 0234 op de wand","Isolator 0234 auf die Wand setzen"),rules=[dict(art=['0234'])]),
 dict(cap=C("Place wall bracket 0268 against the isolator","Plaats wandsteun 0268 tegen de isolator","Konsole 0268 an den Isolator setzen"),rules=[dict(art=['0268'])]),
 dict(cap=C("Place the square pressure distribution plate on the bracket","Plaats het vierkante drukverdeelplaatje op de wandsteun","Quadratische Druckverteilplatte auf die Konsole setzen"),rules=[dict(nameRe='^C036')]),
 dict(cap=C("Set the plug through the plate and into the wall","Plaats de plug door het plaatje in de wand","Dübel durch die Platte in die Wand setzen"),rules=[dict(noArt=True,nameRe=KTS)]),
 old[4],old[5],old[6],old[7],old[8]]
H=H[:i]+json.dumps(SYS,separators=(',',':'),ensure_ascii=False)+H[i+e:]
def rep(a,b):
    global H
    assert H.count(a)==1,(H.count(a),a[:70]);H=H.replace(a,b)
rep('const upv=()=>ax(UP).multiplyScalar(SG);','const upv=()=>ax(UP).multiplyScalar(SG),trv=()=>{const O=ax(DEP).multiplyScalar(D.os),T=ax(TR),U=upv();return T.multiplyScalar(Math.sign(O.dot(T.clone().cross(U)))||1)};')
rep('.add(ax(TR).multiplyScalar(1.1)),front:ax(DEP).multiplyScalar(OUT),side:ax(TR),top:upv()}','.add(trv().multiplyScalar(1.1)),front:ax(DEP).multiplyScalar(OUT),side:trv(),top:upv()}')
rep('.add(ax(TR).multiplyScalar(a[2])).normalize();','.add(trv().multiplyScalar(a[2])).normalize();')
rep('tp=un.ms.find(m=>/boorpunt|point/i.test(m.userData.nm)),c=new THREE.Vector3();','tp=un.ms.find(m=>/boorpunt|point/i.test(m.userData.nm))||un.ms.find(m=>/draadstuk/i.test(m.userData.nm)),c=new THREE.Vector3();')
rep('SCREWS=["0310","0358","0725"]','SCREWS=["0310","0358","0725","0835"]')
open('/home/claude/w/m1.html','w').write(H)
open('/home/claude/w/m1dbg.html','w').write(H.replace('let last=performance.now();','window.__a={evalAt,ST,TOT,units,meshes,view,camO,ax,DEP,OS,D,upv};let last=performance.now();',1))
print('C088 clusters:',dict(collections.Counter(len(m) for m in cl.values())),'| steps',len(d['steps']))
