"""GLB -> system data. build(cfg) returns (system_dict, blob_base64_gz, triangle_count). See configs_example.py for cfg.
Each mesh node becomes a part = shape (unique geometry, stored once, centred) + placement (position p, quaternion q, world AABB bb).
Multi-primitive meshes listed in cfg['split'] are baked in world space and classified per primitive (wall / insul / panel)."""
import zlib,sys,json,re,gzip,base64,hashlib,collections,numpy as np
from glbhelp import load,local
UPLOADS='/mnt/user-data/uploads/'
CT={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'};NC={'SCALAR':1,'VEC2':2,'VEC3':3}
def rotq(R):
    m=R;t=m[0,0]+m[1,1]+m[2,2]
    if t>0: s=np.sqrt(t+1)*2;q=[(m[2,1]-m[1,2])/s,(m[0,2]-m[2,0])/s,(m[1,0]-m[0,1])/s,.25*s]
    elif m[0,0]>m[1,1] and m[0,0]>m[2,2]: s=np.sqrt(1+m[0,0]-m[1,1]-m[2,2])*2;q=[.25*s,(m[0,1]+m[1,0])/s,(m[0,2]+m[2,0])/s,(m[2,1]-m[1,2])/s]
    elif m[1,1]>m[2,2]: s=np.sqrt(1+m[1,1]-m[0,0]-m[2,2])*2;q=[(m[0,1]+m[1,0])/s,.25*s,(m[1,2]+m[2,1])/s,(m[0,2]-m[2,0])/s]
    else: s=np.sqrt(1+m[2,2]-m[0,0]-m[1,1])*2;q=[(m[0,2]+m[2,0])/s,(m[1,2]+m[2,1])/s,.25*s,(m[1,0]-m[0,1])/s]
    q=np.array(q);return (q/np.linalg.norm(q)).round(6).tolist()
def build(cfg):
    js,bin_=load(UPLOADS+cfg['file']);N=js['nodes'];M=js['meshes'];acc=js['accessors'];bv=js['bufferViews'];par=[-1]*len(N)
    for i,n in enumerate(N):
        for c in n.get('children',[]): par[c]=i
    W={}
    def world(i):
        if i not in W: W[i]=(world(par[i]) if par[i]>=0 else np.eye(4))@local(N[i])
        return W[i]
    def depth(i):
        d=0
        while par[i]>=0: i=par[i];d+=1
        return d
    def rd(ai):
        a=acc[ai];v=bv[a['bufferView']];n=NC[a['type']];dt=np.dtype(CT[a['componentType']]);o=v.get('byteOffset',0)+a.get('byteOffset',0);st=v.get('byteStride')
        if st and st!=dt.itemsize*n:
            raw=np.frombuffer(bin_,dtype='u1',count=st*a['count'],offset=o).reshape(a['count'],st)[:,:dt.itemsize*n].copy();return raw.view(dt).reshape(a['count'],n)
        return np.frombuffer(bin_,dtype=dt,count=a['count']*n,offset=o).reshape(a['count'],n)
    def prim(p):
        P=rd(p['attributes']['POSITION']).astype(np.float32);I=rd(p['indices']).reshape(-1).astype(np.uint32) if 'indices' in p else np.arange(len(P),dtype=np.uint32)
        return P,(rd(p['attributes']['NORMAL']).astype(np.float32) if 'NORMAL' in p['attributes'] else None),I
    def merge(L):
        Ps,Ns,Is,b=[],[],[],0
        for P,Nn,I in L: Ps.append(P);Ns.append(Nn);Is.append(I+b);b+=len(P)
        return np.vstack(Ps),(np.vstack(Ns) if all(n is not None for n in Ns) else None),np.concatenate(Is)
    shapes=[];skey={};parts=[]
    def add_shape(P,Nn,I,key):
        if key in skey: return skey[key]
        mn=P.min(0);mx=P.max(0);c=(mn+mx)/2;shapes.append(dict(P=P-c,N=Nn,I=I,nv=len(P),ni=len(I)));skey[key]=len(shapes)-1;return skey[key]
    art=lambda nm:(lambda m_:m_.group(1) if m_ else '')(re.search(r'(?<!\d)(0\d{3})(?!\d)',nm))
    part2=collections.defaultdict(list)
    for i,n in enumerate(N):
        if 'mesh' not in n: continue
        m=M[n['mesh']];nm=re.sub(r'\s+',' ',m.get('name') or n.get('name',''));Wm=world(i);R=Wm[:3,:3];s=float(np.linalg.norm(R[:,0]));Rn=R/s
        d=depth(i);g=i
        while d>2 and depth(g)>2: g=par[g]
        role=next((rr['role'] for rr in cfg.get('roles',[]) if re.search(rr['re'],nm)),'')
        sp=next((x for x in cfg.get('split',[]) if re.search(x['re'],nm)),None)
        if sp:
            for p in m['primitives']:
                P,Nn,I=prim(p);Pw=(np.c_[P,np.ones(len(P))]@Wm.T)[:,:3].astype(np.float32);Nw=None if Nn is None else (Nn@Rn.T).astype(np.float32)
                r,key=sp['classify'](Pw.min(0),Pw.max(0),len(I)//3);part2[(sp['id'],r,key)].append((Pw,Nw,I,nm,g))
            continue
        P,Nn,I=merge([prim(p) for p in m['primitives']])
        h=hashlib.md5(P.tobytes()+I.tobytes()+(Nn.tobytes() if Nn is not None else b'')+str(round(s,6)).encode()).hexdigest()
        sidx=add_shape(P*s,Nn,I,h);cl=(P.min(0)+P.max(0))/2;pos=(Wm@np.r_[cl,1])[:3]
        corners=np.array([Wm@np.r_[x,y,z,1] for x in (P[:,0].min(),P[:,0].max()) for y in (P[:,1].min(),P[:,1].max()) for z in (P[:,2].min(),P[:,2].max())])[:,:3]
        parts.append(dict(n=nm,a=(art(nm) or next((r['art'] for r in cfg.get('artRules',[]) if re.search(r['re'],nm)),'')),g=g,t=role,sh=sidx,p=pos.round(6).tolist(),q=rotq(Rn),bb=[corners.min(0).round(6).tolist(),(corners.max(0)-corners.min(0)).round(6).tolist()]))
    for (sid,r,key),L in part2.items():
        P,Nn,I=merge([(a,b,c) for a,b,c,_,_ in L]);nm=L[0][3];g=L[0][4];sp=next(x for x in cfg['split'] if x['id']==sid)
        if r=='wall' and sp.get('thicken'): ax,frm,to=sp['thicken'];P=P.copy();P[P[:,ax]<frm,ax]=to
        c=(P.min(0)+P.max(0))/2;sidx=add_shape(P,Nn,I,hashlib.md5(P.tobytes()+I.tobytes()).hexdigest())
        parts.append(dict(n=nm+f' ({r})',a='',g=100000+zlib.crc32(repr((sid,r,key)).encode())%90000,t=r,sh=sidx,p=c.round(6).tolist(),q=[0,0,0,1],bb=[P.min(0).round(6).tolist(),(P.max(0)-P.min(0)).round(6).tolist()]))
    lo=np.min([p['bb'][0] for p in parts],0);hi=np.max([np.array(p['bb'][0])+np.array(p['bb'][1]) for p in parts],0);dep=cfg['dep']
    ctr=lambda p:np.array(p['bb'][0])+np.array(p['bb'][1])/2
    wall=[p for p in parts if p['t']=='wall'];pan=[p for p in parts if p['t']=='panel'];rest=[p for p in parts if p['t'] not in('wall','panel')]
    if wall: os_=1 if np.mean([ctr(p)[dep] for p in parts if p['t']!='wall'])>np.mean([ctr(p)[dep] for p in wall]) else -1
    elif pan: os_=1 if np.mean([ctr(p)[dep] for p in pan])>np.mean([ctr(p)[dep] for p in rest]) else -1
    else: os_=1
    gc=collections.defaultdict(list)
    for p in parts: gc[p['g']].append(ctr(p)[dep])
    gm={g:float(np.mean(v)) for g,v in gc.items()};layers=[]
    for v in sorted(gm.values()):
        if not layers or v-layers[-1][-1]>0.006: layers.append([v])
        else: layers[-1].append(v)
    mid=[np.mean(l) for l in layers];nl=len(layers)
    for p in parts: p['e']=round(int(np.argmin([abs(gm[p['g']]-m_) for m_ in mid]))-(nl-1)/2+0.25,3)
    blob=bytearray();meta=[]
    for sh in shapes:
        P=sh['P'];mn=P.min(0);sz=np.maximum(P.max(0)-mn,1e-9);q=np.round((P-mn)/sz*65535).astype('<u2');ix=sh['I'].astype('<u2' if len(P)<65536 else '<u4')
        meta.append(dict(nv=len(P),ni=len(ix),i32=ix.dtype.itemsize==4,hn=sh['N'] is not None,mn=[round(float(x),6) for x in mn],sz=[round(float(x),6) for x in sz],o=len(blob)))
        for arr in ([q]+([np.clip(np.round(sh['N']*127),-127,127).astype('<i1')] if sh['N'] is not None else [])+[ix]):
            bb_=arr.tobytes();blob+=bb_+b'\0'*((-len(bb_))%4)
    out=dict(id=cfg['id'],file=cfg['file'],model=cfg['model'],dep=dep,up=cfg['up'],os=os_,bb=[lo.round(5).tolist(),hi.round(5).tolist()],shapes=meta,parts=parts)
    for k in ('steps','hero','bracketArts','rc','xray','drill','kindRules','dur','zoom','dirs','sw','status','name','fin','panelFinish','sg','hang','panelColor'):
        if k in cfg: out[k]=cfg[k]
    return out,base64.b64encode(gzip.compress(bytes(blob),9)).decode(),sum(shapes[p['sh']]['ni']//3 for p in parts)
