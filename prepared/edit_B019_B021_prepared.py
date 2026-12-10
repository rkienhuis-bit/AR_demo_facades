import json,re,collections,numpy as np
H=open('/mnt/user-data/outputs/facade-explorer-v2.html').read()
i=H.index('const SYS=')+len('const SYS='); SYS,e=json.JSONDecoder().raw_decode(H[i:])
# ---------- 1. regroup screw parts per screw (touching head/shank/tip)
SCR=re.compile(r'(kop|draadstuk|boorpunt|point-deployed|schacht|huls)',re.I)
def regroup(d):
    P=d['parts']; idx=[k for k,p in enumerate(P) if SCR.search(p['n']) and not p['n'].lower().startswith('houten')]
    lo=np.array([P[k]['bb'][0] for k in idx]); hi=lo+np.array([P[k]['bb'][1] for k in idx])
    par=list(range(len(idx)))
    def f(x):
        while par[x]!=x: par[x]=par[par[x]]; x=par[x]
        return x
    for a in range(len(idx)):
        gap=np.maximum(0,np.maximum(lo[a]-hi,lo-hi[a])); dist=np.sqrt((gap**2).sum(1))
        for b in np.where(dist<=0.0015)[0]:
            if b!=a: par[f(a)]=f(b)
    cl=collections.defaultdict(list)
    for a in range(len(idx)): cl[f(a)].append(idx[a])
    for n,(r,m) in enumerate(cl.items()):
        for k in m: P[k]['g']=300000+n
    return collections.Counter(len(m) for m in cl.values())
for k in ('C088','B019','B021'): print(k,'parts per screw/plug cluster:',dict(regroup(SYS[k])))
# ---------- 2. system definitions
C=lambda en,nl,de:dict(en=en,nl=nl,de=de)
KTS='kts|draadstuk|point-deployed|schacht|huls'
c88=SYS['C088']; old=c88['steps']
c88['steps']=[old[0],old[1],
 dict(cap=C("Place isolator 0234 on the wall","Plaats isolator 0234 op de wand","Isolator 0234 auf die Wand setzen"),rules=[dict(art=['0234'])]),
 dict(cap=C("Place wall bracket 0268 against the isolator","Plaats wandsteun 0268 tegen de isolator","Konsole 0268 an den Isolator setzen"),rules=[dict(art=['0268'])]),
 dict(cap=C("Place the square pressure distribution plate on the bracket","Plaats het vierkante drukverdeelplaatje op de wandsteun","Quadratische Druckverteilplatte auf die Konsole setzen"),rules=[dict(nameRe='^C036')]),
 dict(cap=C("Set the plug through the plate and into the wall","Plaats de plug door het plaatje in de wand","Dübel durch die Platte in die Wand setzen"),rules=[dict(noArt=True,nameRe=KTS)]),
 old[4],old[5],old[6],old[7],old[8]]
assert [list(s['rules'][0].keys()) for s in c88['steps'][6:]]==[['role'],['art'],['art'],['nameRe'],['art']],[s['rules'] for s in c88['steps'][6:]]
b19=SYS['B019']; b19['kindRules']=[dict(nameRe='^(Copy of )?Part2',kind='wood')]
b19['steps']=[
 dict(cap=C("Place the timber battens","Plaats de houten regels","Holzlatten einsetzen"),rules=[dict(nameRe='^(Copy of )?Part2')]),
 dict(cap=C("Place the hook profiles against the battens, including the corner","Plaats de haakprofielen tegen de houten regels, ook op de hoek","Hakenprofile an die Holzlatten setzen, auch an der Ecke"),rules=[dict(art=['0710','0834'])]),
 dict(cap=C("Fix the hook profiles to the battens with 0310 screws","Bevestig de haakprofielen aan de houten regels met 0310 schroeven","Hakenprofile mit Schrauben 0310 an den Holzlatten befestigen"),rules=[dict(art=['0310'])]),
 dict(cap=C("Hang the ceramic tiles in the hooks","Hang de keramische tegels in de haken","Keramikfliesen in die Haken einhängen"),rules=[dict(role='panel')]),
 dict(cap=C("Place the clamp profiles: they press against the tiles","Plaats de klemprofielen: ze drukken tegen de tegels","Klemmprofile setzen: sie drücken gegen die Fliesen"),rules=[dict(art=['0716','0633'])])]
b19['fin']=C("The tiles hang in the hooks and are held by the pressure of the clamp profiles","De tegels hangen in de haken en worden door de klemprofielen op druk vastgehouden","Die Fliesen hängen in den Haken und werden durch den Druck der Klemmprofile gehalten")
b19['panelColor']=0xb06a4c; b19['hang']=True; b19['hero']=['0710']
b21=SYS['B021']; b21['sg']=-1; b21['hang']=True; b21['panelColor']=0x3f6f7d
SYSJ=json.dumps(SYS,separators=(',',':'),ensure_ascii=False)
H=H[:i]+SYSJ+H[i+e:]
# ---------- 3. engine
def rep(a,b,n=1):
    global H
    assert H.count(a)==n,(H.count(a),a[:80]); H=H.replace(a,b)
rep('const upv=()=>ax(UP).multiplyScalar(SG);','const upv=()=>ax(UP).multiplyScalar(SG),trv=()=>{const O=ax(DEP).multiplyScalar(D.os),T=ax(TR),U=upv();return T.multiplyScalar(Math.sign(O.dot(T.clone().cross(U)))||1)};')
rep('.add(ax(TR).multiplyScalar(1.1)),front:ax(DEP).multiplyScalar(OUT),side:ax(TR),top:upv()}','.add(trv().multiplyScalar(1.1)),front:ax(DEP).multiplyScalar(OUT),side:trv(),top:upv()}')
rep('.add(ax(TR).multiplyScalar(a[2])).normalize();','.add(trv().multiplyScalar(a[2])).normalize();')
rep('SG=1,TR=3-DEP-D.up,OUT=1,ori=0;','SG=D.sg||1,TR=3-DEP-D.up,OUT=1,ori=(D.sg===-1?2:0);')
rep('un.spin=(un.ms.every','un.hang=!!(D.hang&&a0.panel);un.lift=0;un.spin=(un.ms.every')
rep('const e=eo(p);op=un.ms[0].userData.wall?e:clamp(e*1.6);off=-un.dist*(1-e);ang=un.spin*(1-e)}','const e=eo(p);op=un.ms[0].userData.wall?e:clamp(e*1.6);if(un.hang){const e1=eo(clamp(p/.72)),e2=eo(clamp((p-.72)/.28));off=-un.dist*(1-e1);un.lift=.045*(1-e2)}else{off=-un.dist*(1-e);un.lift=0}ang=un.spin*(1-e)}')
rep('un.off.copy(un.axis).multiplyScalar(off);','un.off.copy(un.axis).multiplyScalar(off);if(un.lift)un.off.addScaledVector(upv(),un.lift);')
rep('else if(f==="ceramic"){K.c=0xcfcac0;K.r=.28;K.tex=null}else{K.c=0x4a4f55;K.r=.55;K.tex=null}','else if(f==="ceramic"){K.c=D.panelColor||0xcfcac0;K.r=.3;K.tex="fine"}else{K.c=D.panelColor||0x4a4f55;K.r=.5;K.tex="fine"}',2)
rep('granite(){','fine(){const c=cv(256,256),x=c.getContext("2d");x.fillStyle="#f0f0f0";x.fillRect(0,0,256,256);for(let i=0;i<1800;i++){const v=Math.random()<.5?255:90;x.fillStyle=`rgba(${v},${v},${v},${.04+Math.random()*.07})`;const r=.6+Math.random()*2;x.fillRect(Math.random()*256,Math.random()*256,r,r)}return{map:mkT(c),bs:.03}},\ngranite(){')
open('/home/claude/w/new.html','w').write(H); print('written',round(len(H)/1e6,2),'MB')
