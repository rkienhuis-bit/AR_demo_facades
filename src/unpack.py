"""Split the published HTML into editable parts. Usage: python3 unpack.py <published.html> <outdir>"""
import json,sys,os
H=open(sys.argv[1]).read();out=sys.argv[2];os.makedirs(out,exist_ok=True);dec=json.JSONDecoder()
a=H.index('<script>\nconst SYS=');b=H.index('</script>',a);eng=H[a+9:b]
c=H.index('<script>\n(function(){\n/* Calculator tab',b);d=H.index('</script>',c);calc=H[c+9:d]
sk=H[:a]+'<script>\n__ENGINE__</script>\n<script>\n__CALC__</script>'+H[d+9:]
for name,marker in (('sys','const SYS='),('blobs','const BLOBS='),('systxt','const SYSTXT='),('pdata','const PDATA=')):
    i=eng.index(marker)+len(marker);v,e=dec.raw_decode(eng[i:]);json.dump(v,open(f'{out}/{name}.json','w'),ensure_ascii=False,separators=(',',':'))
    eng=eng[:i]+'__'+name.upper()+'__'+eng[i+e:]
open(f'{out}/engine.js','w').write(eng);open(f'{out}/calc.js','w').write(calc);open(f'{out}/skeleton.html','w').write(sk)
print('unpacked:',sorted(os.listdir(out)))
