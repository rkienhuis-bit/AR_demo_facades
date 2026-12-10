"""Targeted check of ONE system, computational (no images unless --shots). Usage: python3 check.py <html> <SYSTEM> [--shots 3,END] [--three /home/claude/w/node_modules/three]
Prints a small JSON: steps, parts per step, unassigned parts, unit sizes per step, spin flags, motion-along-axis check, outward screen-x (negative = wall on the right)."""
import sys,json,time
from playwright.sync_api import sync_playwright
html,sid=sys.argv[1],sys.argv[2];shots=[];T='/home/claude/w/node_modules/three/'
if '--shots' in sys.argv: shots=sys.argv[sys.argv.index('--shots')+1].split(',')
if '--three' in sys.argv: T=sys.argv[sys.argv.index('--three')+1].rstrip('/')+'/'
src=open(html).read().replace('let last=performance.now();','window.__a={evalAt,ST,TOT,units,meshes,view,camO,ax,DEP,OS,D,upv};let last=performance.now();',1)
open('/tmp/_dbg.html','w').write(src)
def route(r):
    u=r.request.url
    if u.endswith('three.min.js'): r.fulfill(path=T+'build/three.min.js',content_type='application/javascript')
    elif u.endswith('OrbitControls.js'): r.fulfill(path=T+'examples/js/controls/OrbitControls.js',content_type='application/javascript')
    elif 'fassadeplanen' in u: r.fulfill(body='<html></html>',content_type='text/html')
    else: r.continue_()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'])
    pg=b.new_page(viewport={'width':1000,'height':620});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]));pg.route('**/*',route)
    pg.goto(f'file:///tmp/_dbg.html?system={sid}');pg.wait_for_function("!document.querySelector('#msg')",timeout=170000);time.sleep(1)
    r=pg.evaluate("""()=>{const A=window.__a,D=A.D,U=Object.values(A.units),o={};
     o.steps=D.steps.map((s,i)=>(i+1)+': '+s.cap.en.slice(0,60));
     o.partsPerStep=D.steps.map((s,i)=>A.meshes.filter(m=>m.userData.s===i+1).length);o.unassigned=A.meshes.filter(m=>m.userData.s===0).length;
     o.unitSizesPerStep=D.steps.map((s,i)=>{const h={};U.filter(u=>u.s===i+1).forEach(u=>h[u.ms.length]=(h[u.ms.length]||0)+1);return JSON.stringify(h)});
     o.spinSteps=D.steps.map((s,i)=>U.filter(u=>u.s===i+1&&u.spin!==0).length);
     let worst=0;D.steps.forEach((s,i)=>{A.evalAt(A.ST[i]+2.0);U.filter(u=>u.s===i+1&&u.vis&&u.off.length()>1e-6&&!u.hang).forEach(u=>{worst=Math.max(worst,u.off.clone().cross(u.axis).length()*1000)})});
     o.maxOffAxisCrossMm=+worst.toFixed(4);
     A.view('iso');A.camO.updateMatrixWorld(true);const R=new THREE.Vector3().setFromMatrixColumn(A.camO.matrixWorld,0);o.outwardScreenX=+A.ax(A.DEP).multiplyScalar(A.OS).dot(R).toFixed(3);o.up=A.upv().toArray();o.total_s=+A.TOT.toFixed(1);return o}""")
    print(json.dumps(r,separators=(',',':'))[:1500])
    for s in shots:
        t=pg.evaluate('window.__a.TOT-0.3') if s=='END' else pg.evaluate(f'window.__a.ST[{int(s)-1}]+2.3')
        pg.evaluate(f'window.__a.evalAt({t})');time.sleep(1.2);pg.screenshot(path=f'/tmp/shot_{sid}_{s}.png',clip={'x':0,'y':40,'width':690,'height':580},timeout=120000);print('saved /tmp/shot_%s_%s.png'%(sid,s))
    print('ERR',errs[:3]);b.close()
