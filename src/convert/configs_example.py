"""How to define a system for pipeline.build(). Authoritative CURRENT definitions (steps, captions, ...) live in parts/sys.json: edit them there, not here.
dep = depth axis index (0,1,2) of the file; up = axis that is vertical on screen; sg = -1 flips up; roles = name regex -> role (panel); split = multi-primitive meshes classified per primitive."""
C=lambda en,nl,de:dict(en=en,nl=nl,de=de)
KTS='kts|draadstuk|point-deployed|schacht|huls'
def cls_b008(mn,mx,tris):          # Part2 of B008: wall slab x<=0, insulation x 0..0.06, panels x>=0.19 grouped per cell
    c=(mn+mx)/2
    if mx[0]<=0.0011 and (mn[0]<-0.001 or (tris<=2 and (mx[1]-mn[1])>2.3)): return 'wall',0
    if mn[0]>=0.19: return 'panel',(int(round((c[1]-0.077)/0.2051))+20)*10+int(round((c[2]+0.300)/0.605))+3
    return 'insul',0
def cls_c088(mn,mx,tris):          # Muur of C088: wall y<=36 mm, insulation y 36..96 mm (planes at y=36: 2 triangles = wall, more = insulation)
    if mx[1]<=0.0365 and not mn[1]>=0.0355: return 'wall',0
    if abs(mn[1]-mx[1])<1e-6 and abs(mn[1]-0.036)<1e-4: return ('wall',0) if tris<=2 else ('insul',0)
    return 'insul',0
EXAMPLE=dict(id='X000',name='X 000',file='X000-001S00-0.glb',model='X000-001S00-0',dep=1,up=2,status='draft',
  split=[dict(id='muur',re='^Muur',classify=cls_c088)],roles=[dict(re='^Classic',role='panel')],artRules=[dict(re='^(Draadstuk 310|Kop Zeskant)',art='0310')],
  kindRules=[dict(nameRe='houten',kind='wood')],hero=['0268'],bracketArts=['0268'],rc=True,xray=False,drill=dict(kts=True),panelFinish='ceramic',panelColor=0xb06a4c,hang=True,sg=1,
  steps=[dict(cap=C('The concrete wall is the substructure','De betonnen wand is de ondergrond','Die Betonwand ist der Untergrund'),rules=[dict(role='wall')]),
         dict(cap=C('Mark the positions and drill the holes','Zet de posities uit en boor de gaten','Positionen anzeichnen und Löcher bohren'),rules=[],drill=True),
         dict(cap=C('Place isolator 0234','Plaats isolator 0234','Isolator 0234 setzen'),rules=[dict(art=['0234'])])],   # rule keys: art[], role, nameRe, noArt, reach{target,value}
  fin=C('Done','Klaar','Fertig'))
# after build(): json -> parts/sys.json[id]; blob -> parts/blobs.json[id]; description texts -> parts/systxt.json[id]; then pack.py
