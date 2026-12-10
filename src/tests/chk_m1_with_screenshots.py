import time,json
from playwright.sync_api import sync_playwright
from PIL import Image
T='/home/claude/w/node_modules/three/'
def route(r):
    u=r.request.url
    if u.endswith('three.min.js'): r.fulfill(path=T+'build/three.min.js',content_type='application/javascript')
    elif u.endswith('OrbitControls.js'): r.fulfill(path=T+'examples/js/controls/OrbitControls.js',content_type='application/javascript')
    elif 'fassadeplanen' in u: r.fulfill(body='<html></html>',content_type='text/html')
    else: r.continue_()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'])
    pg=b.new_page(viewport={'width':1000,'height':620}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:300])); pg.route('**/*',route)
    pg.goto('file:///home/claude/w/m1dbg.html?system=C088'); pg.wait_for_function("!document.querySelector('#msg')",timeout=170000); time.sleep(1.5)
    r=pg.evaluate("""()=>{const A=window.__a,D=A.D,out={};
      out.steps=D.steps.map((s,i)=>(i+1)+': '+s.cap.en);
      out.partsPerStep=D.steps.map((s,i)=>A.meshes.filter(m=>m.userData.s===i+1).length);
      out.unassigned=A.meshes.filter(m=>m.userData.s===0).length;
      const U=Object.values(A.units);
      out.screwUnits=U.filter(u=>u.s===9||u.s===11).map(u=>u.ms.length).reduce((o,n)=>(o[n]=(o[n]||0)+1,o),{});
      out.plugUnits=U.filter(u=>u.s===6).map(u=>u.ms.length).reduce((o,n)=>(o[n]=(o[n]||0)+1,o),{});
      out.spin={screws:U.filter(u=>u.s===9||u.s===11).every(u=>u.spin!==0),plugsNoSpin:U.filter(u=>u.s===6).every(u=>u.spin===0)};
      // order: isolator (3) before bracket (4)
      const t=s=>A.units?U.filter(u=>u.s===s):[];
      A.evalAt(A.ST[2]+3.5);out.atStep3={isolatorVisible:t(3).every(u=>u.vis),bracketVisible:t(4).some(u=>u.vis)};
      A.evalAt(A.ST[3]+3.5);out.atStep4={isolatorVisible:t(3).every(u=>u.vis),bracketVisible:t(4).every(u=>u.vis)};
      // screw motion mid step 9: offset parallel to own axis
      A.evalAt(A.ST[8]+1.9);const act=t(9).filter(u=>u.vis&&u.off.length()>1e-6);
      out.screwMotion={active:act.length,maxOffMm:Math.round(Math.max(...act.map(u=>u.off.length()))*1000),maxOffAxisCrossMm:Math.max(...act.map(u=>u.off.clone().cross(u.axis).length()))*1000,spinning:act.filter(u=>Math.abs(u.ang)>0.01).length};
      A.view('iso');A.camO.updateMatrixWorld(true);const right=new THREE.Vector3().setFromMatrixColumn(A.camO.matrixWorld,0),O=A.ax(A.DEP).multiplyScalar(A.OS);
      out.outwardScreenX=+O.dot(right).toFixed(3);return out}""")
    print(json.dumps(r,indent=1)[:1800])
    fs=[]
    for k,t in enumerate(('S5','END')):
        tt=pg.evaluate("window.__a.ST[4]+2.3") if t=='S5' else pg.evaluate("window.__a.TOT-0.3")
        pg.evaluate(f'window.__a.evalAt({tt})'); time.sleep(1.2); f=f'/home/claude/w/m1_{k}.png'; pg.screenshot(path=f,clip={'x':0,'y':40,'width':690,'height':580},timeout=120000); fs.append(f)
    print('ERR',errs[:3]); b.close()
ims=[Image.open(f).resize((420,352)) for f in fs]; s=Image.new('RGB',(840,352),'white')
for i,im in enumerate(ims): s.paste(im,(i*420,0))
s.save('/home/claude/w/m1_sheet.png')
