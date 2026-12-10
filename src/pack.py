"""Rebuild the published HTML and the self-contained POC. Usage: python3 pack.py <srcdir> <out_cdn.html> [out_poc.html] [three_dir]"""
import json,sys
S=sys.argv[1];J=lambda n:json.dumps(json.load(open(f'{S}/{n}.json')),ensure_ascii=False,separators=(',',':'))
eng=open(f'{S}/engine.js').read()
for n in ('sys','blobs','systxt','pdata'): eng=eng.replace('__'+n.upper()+'__',J(n))
H=open(f'{S}/skeleton.html').read().replace('__ENGINE__',eng).replace('__CALC__',open(f'{S}/calc.js').read())
open(sys.argv[2],'w').write(H);print('cdn',round(len(H)/1e6,2),'MB')
if len(sys.argv)>3:
    T=(sys.argv[4] if len(sys.argv)>4 else '/home/claude/w/node_modules/three')+'/'
    th=open(T+'build/three.min.js').read().replace('</script','<\\/script');oc=open(T+'examples/js/controls/OrbitControls.js').read().replace('</script','<\\/script')
    a='<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js"></script>';b='<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"></script>'
    assert H.count(a)==1 and H.count(b)==1
    P=H.replace(a,'<script>\n'+th+'\n</script>').replace(b,'<script>\n'+oc+'\n</script>');open(sys.argv[3],'w').write(P);print('poc',round(len(P)/1e6,2),'MB')
