#!/usr/bin/env python3
"""Build a static GLB (final assembled state, metres, y-up) of one system from src/parts/sys.json + blobs.json.
usage: build_glb.py B019 out.glb [anim.json]   (anim.json from bake_anim.py -> adds glTF animation 'montage')"""
import json,gzip,base64,struct,sys,re,numpy as np
sid,out=sys.argv[1],sys.argv[2]
S=json.load(open('src/parts/sys.json'));D=S[sid];raw=gzip.decompress(base64.b64decode(json.load(open('src/parts/blobs.json'))[sid]))
PAL={'concrete':(.60,.60,.59,0,.95),'insul':(.78,.72,.38,0,.95),'epdm':(.10,.10,.10,0,.8),'anoblack':(.08,.08,.09,.7,.45),'anogrey':(.42,.44,.47,.7,.45),
 'alu':(.74,.76,.78,.9,.35),'steel':(.66,.68,.70,.9,.35),'wood':(.69,.54,.33,0,.85)}
def kind(p):
    for r in D.get('kindRules') or []:
        if re.search(r['nameRe'],p['n'],re.I):return r['kind']
    if p.get('t')=='wall':return 'concrete'
    if p.get('t')=='insul':return 'insul'
    if p.get('t')=='panel':return 'panel'
    a=p['a']
    if a=='0234':return 'epdm'
    if a in('0601','0604','0605'):return 'anoblack'
    if a=='0270':return 'anogrey'
    return 'steel'
pc=D.get('panelColor');pc=((pc>>16&255)/255,(pc>>8&255)/255,(pc&255)/255) if pc is not None else None
def mat(k):
    if k=='panel':
        c=pc or (.62,.45,.33);return (*c,0,.7)
    return PAL[k]
p4=lambda n:(n+3)&~3
bin=bytearray();views=[];acc=[];meshes=[];mats=[];matidx={};mesh_of={};nodes=[]
def add(data,target,count,ctype,typ,mn=None,mx=None):
    while len(bin)%4:bin.append(0)
    v={'buffer':0,'byteOffset':len(bin),'byteLength':len(data)}
    if target:v['target']=target
    views.append(v);bin.extend(data)
    a={'bufferView':len(views)-1,'componentType':ctype,'count':count,'type':typ}
    if mn is not None:a['min']=mn;a['max']=mx
    acc.append(a);return len(acc)-1
geo={}
for si,m in enumerate(D['shapes']):
    o=m['o'];nv=m['nv'];q=np.frombuffer(raw,'<u2',nv*3,o).reshape(nv,3).astype('f4');o+=p4(nv*6)
    pos=(np.array(m['mn'],'f4')+q/65535*np.array(m['sz'],'f4')).astype('<f4');nor=None
    if m['hn']:nor=(np.frombuffer(raw,'i1',nv*3,o).reshape(nv,3).astype('f4')/127).astype('<f4');o+=p4(nv*3)
    ix=np.frombuffer(raw,'<u4' if m['i32'] else '<u2',m['ni'],o).astype('<u4' if m['i32'] else '<u2')
    geo[si]=(pos,nor,ix)
for p in D['parts']:
    k=kind(p);key=(p['sh'],k)
    if key not in mesh_of:
        if k not in matidx:
            c=mat(k);mats.append({'pbrMetallicRoughness':{'baseColorFactor':[c[0],c[1],c[2],1],'metallicFactor':c[3],'roughnessFactor':c[4]},'doubleSided':True});matidx[k]=len(mats)-1
        pos,nor,ix=geo[p['sh']];at={'POSITION':add(pos.tobytes(),34962,len(pos),5126,'VEC3',pos.min(0).tolist(),pos.max(0).tolist())}
        if nor is not None:at['NORMAL']=add(nor.tobytes(),34962,len(nor),5126,'VEC3')
        ii=add(ix.tobytes(),34963,len(ix),5125 if ix.dtype==np.uint32 else 5123,'SCALAR')
        meshes.append({'primitives':[{'attributes':at,'indices':ii,'material':matidx[k]}]});mesh_of[key]=len(meshes)-1
    nodes.append({'mesh':mesh_of[key],'translation':p['p'],'rotation':p['q'],'name':p['n'][:40]})

animations=[]
if len(sys.argv)>3:
    A=json.load(open(sys.argv[3]));times=np.array(A['times'],'f4');P=np.array(A['P'],'f4');Q=np.array(A['Q'],'f4');V=np.array(A['V'],'f4')
    for i in range(1,len(Q)):  # keep quaternion signs continuous
        d=(Q[i]*Q[i-1]).sum(1);Q[i][d<0]*=-1
    ch=[];sm=[]
    def reduce(vals,eps):
        n=len(vals);keep=np.ones(n,bool)
        for i in range(1,n-1):
            if np.abs(vals[i]-(vals[i-1]+vals[i+1])/2).max()<eps:keep[i]=False
        return keep
    for ni in range(len(D['parts'])):
        for path,arr,eps,k in (('translation',P[:,ni],1e-4,3),('rotation',Q[:,ni],1e-3,4),('scale',np.repeat(V[:,ni:ni+1],3,1),1e-3,3)):
            if (arr.max(0)-arr.min(0)).max()<eps:continue
            keep=reduce(arr,eps);tt=times[keep].astype('<f4');vv=arr[keep].astype('<f4')
            ti=add(tt.tobytes(),None,len(tt),5126,'SCALAR',[float(tt.min())],[float(tt.max())]);vi=add(vv.tobytes(),None,len(vv),5126,'VEC%d'%k if k>1 else 'SCALAR')
            sm.append({'input':ti,'output':vi,'interpolation':'LINEAR'});ch.append({'sampler':len(sm)-1,'target':{'node':ni+1,'path':path}})
    animations=[{'name':'montage','channels':ch,'samplers':sm}]
    print('animated channels',len(ch),'duration',round(float(times.max()),1))
SG=D.get('sg',1)  # sg=-1: CAD is upside down in the engine too -> same 180 deg flip about the depth axis
root={'name':sid,'translation':[0,(D['bb'][1][2] if SG==-1 else -D['bb'][0][2]),0],'rotation':([0,-0.70710678,0.70710678,0] if SG==-1 else [-0.70710678,0,0,0.70710678]),'children':list(range(1,len(nodes)+1))}
gl={'asset':{'version':'2.0','generator':'ipex facade explorer'},'scene':0,'scenes':[{'nodes':[0]}],'nodes':[root]+nodes,'meshes':meshes,'materials':mats,'accessors':acc,'bufferViews':views,'buffers':[{'byteLength':len(bin)}]}
if animations:gl['animations']=animations
js=json.dumps(gl,separators=(',',':')).encode();js+=b' '*(-len(js)%4)
while len(bin)%4:bin.append(0)
open(out,'wb').write(struct.pack('<III',0x46546C67,2,12+8+len(js)+8+len(bin))+struct.pack('<II',len(js),0x4E4F534A)+js+struct.pack('<II',len(bin),0x004E4942)+bytes(bin))
print(sid,'parts',len(nodes),'meshes',len(meshes),'bytes',12+16+len(js)+len(bin))
