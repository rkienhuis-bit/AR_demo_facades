#!/usr/bin/env python3
"""usage: bake_anim.py B019 out.json  (needs /tmp/new.html from pack.py and playwright; samples engine evalAt at 15 fps)"""
import sys,time,json
sid,out=sys.argv[1],sys.argv[2];FPS=15;HOLD=3.0
s=open('/tmp/new.html').read().replace('let last=performance.now();','window.__a={meshes,evalAt,ST,TOT};let last=performance.now();',1)
open('/tmp/_bake.html','w').write(s)
from playwright.sync_api import sync_playwright
T='/home/claude/w/node_modules/three/'
def route(r):
    u=r.request.url
    if u.endswith('three.min.js'): r.fulfill(path=T+'build/three.min.js',content_type='application/javascript')
    elif u.endswith('OrbitControls.js'): r.fulfill(path=T+'examples/js/controls/OrbitControls.js',content_type='application/javascript')
    elif 'fassadeplanen' in u: r.fulfill(body='<html></html>',content_type='text/html')
    else: r.continue_()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'])
    pg=b.new_page(viewport={'width':800,'height':500});pg.route('**/*',route)
    pg.goto(f'file:///tmp/_bake.html?system={sid}');pg.wait_for_function("!document.querySelector('#msg')",timeout=170000);time.sleep(1)
    r=pg.evaluate("""([fps,hold])=>{const A=window.__a,TOT=A.TOT,n=Math.ceil((TOT+hold)*fps)+1,times=[],P=[],Q=[],V=[];
      for(let i=0;i<n;i++){const t=i/fps;times.push(t);A.evalAt(Math.min(t,TOT-0.01));
        P.push(A.meshes.map(m=>[m.position.x,m.position.y,m.position.z]));Q.push(A.meshes.map(m=>[m.quaternion.x,m.quaternion.y,m.quaternion.z,m.quaternion.w]));V.push(A.meshes.map(m=>m.visible?1:0))}
      return {TOT,ST:A.ST,times,P,Q,V}}""",[FPS,HOLD]);b.close()
json.dump(r,open(out,'w'),separators=(',',':'));print('frames',len(r['times']),'TOT',round(r['TOT'],1))
