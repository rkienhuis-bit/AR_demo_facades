import struct,json,numpy as np
def load(path):
    f=open(path,'rb').read();off=12;ch=[]
    while off<len(f):
        l,t=struct.unpack('<II',f[off:off+8]);ch.append(f[off+8:off+8+l]);off+=8+l
    return json.loads(ch[0]),(ch[1] if len(ch)>1 else b'')
def local(n):
    if 'matrix' in n: return np.array(n['matrix'],float).reshape(4,4).T
    T=np.eye(4);T[:3,3]=n.get('translation',[0,0,0]);x,y,z,w=n.get('rotation',[0,0,0,1])
    R=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
    T[:3,:3]=R@np.diag(n.get('scale',[1,1,1]));return T
