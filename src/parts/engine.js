const SYS=__SYS__;const BLOBS=__BLOBS__;const SYSTXT=__SYSTXT__;let D=null,CUR=null;
/* Online product sheet: paste the "published to the web" CSV link of your Google Sheet here.
   Columns: article, name_en, name_nl, name_de, desc_en, desc_nl, desc_de, url_en, url_nl, url_de. Empty cells fall back to the built-in data below. */
const SHEET_URL="";
const $=s=>document.querySelector(s);
const I={
en:{title:"Façade explorer",sub:"Hidden fixing system B 008 (I-Slot), model B008-005S00-1",sub_sys:"System {s}, model {m}",draft:"The build order is a draft and has not been reviewed by IPEX yet.",h_anim:"Build animation",play:"Play animation",pause:"Pause",resume:"Resume",stop:"Stop",step:"Step",complete:"Complete",nothing:"Nothing placed yet",h_ex:"Explode",h_view:"View",iso:"Isometric",front:"Front",side:"Side",top:"Top",rot:"Rotate 90°",walk:"Walk (WASD)",walk_exit:"Exit walk mode",hint:"WASD move · drag to look · Q/E down/up · Shift fast · wheel speed · Esc exits",h_sel:"Selected part",hide:"Hide",isolate:"Isolate",showall:"Show all",h_coat:"Powder coating",coat_txt:"Only parts visible from the outside can be coated. Outside is the",o_front:"front",o_back:"back",coat_sel:"Coat selected",coat_all:"Coat all visible",reset:"Reset",h_look:"Looks",panel_f:"Panel finish",in_f:"Insulation",stone:"Stone",ceramic:"Ceramic",hpl:"HPL",wool:"Mineral wool",foil:"Foil-faced",h_leg:"In this model",loading:"Loading the model…",err3d:"This browser can’t open the 3D model. Try a current version of Chrome, Safari or Firefox.",click:"Click a part in the model, or pick one from the list below.",chk_bad:"Highlight 0310 screws that do not reach the 0251 (model error)",bad_note:"{n} of {t} screws 0310 in this model do not reach the 0251.",in_model:"in this model",vis_of:"Visible from outside: {a} of {b} pieces",can_coat:" · can be coated",hidden_nc:" · hidden, no coating needed",not_coated:" · not coated",pc_no:" · cannot be powder coated (website)",pc_unk:" · powder coating unknown",panel_prev:" · colour can be previewed",model_name:"Model name",view_product:"View product",browse:"Browse the product overview",not_product:"Not a website product.",in_build:"In this build, step {n}: {s}",article:"Article",no_article:"No article number",part:"Part",plug:"Plug (KTS)",l_wall:"Concrete wall",l_insul:"Insulation",l_panel:"Cladding panel",
cap1:"The concrete wall is the substructure",cap2:"Mark the positions and drill the holes",cap3:"Place isolator 0234 and bracket 0290",cap4:"Set the plug and fix with 0358 screws",cap5:"Fix plate 0286 to the bracket with 0725 screws",cap6:"Fit the insulation around the brackets",cap7:"Place profile 0251 on the plates and fix with 0310 screws",cap8:"Place the 0270 carrier profile",cap9:"Fasten 0270 to 0251 with 0310 screws",cap10:"Apply I-Slot clamps 0601, 0604 and 0605",cap11:"Apply wall cladding with slots",capF1:"The clamps hold the panel in its slots: no visible fixings",capF2:"The façade is complete",
k_concrete:"Concrete",k_epdm:"EPDM or plastic (assumed)",k_anoblack:"Black anodized aluminium",k_anogrey:"Grey anodized aluminium",k_steel:"Stainless or zinc-plated steel",k_alu:"Aluminium (assumed)",k_insul:"Insulation",k_panel:"Cladding panel (ceramic, stone or HPL)",k_wood:"Timber",
g_concrete:"The existing concrete wall: the substructure. Not an IPEX product.",g_insul:"Insulation layer around the brackets. Not an IPEX product.",g_panel:"Cladding panel with slots on the end edges, 11 to 20 mm thick: stone, ceramic or HPL.",g_kts:"Plug in the wall that takes the 0358 screw."},
nl:{title:"Gevelverkenner",sub:"Onzichtbaar bevestigingssysteem B 008 (I-Slot), model B008-005S00-1",sub_sys:"Systeem {s}, model {m}",draft:"De bouwvolgorde is een concept en is nog niet door IPEX gecontroleerd.",h_anim:"Bouwanimatie",play:"Animatie afspelen",pause:"Pauze",resume:"Verder",stop:"Stop",step:"Stap",complete:"Compleet",nothing:"Nog niets geplaatst",h_ex:"Uit elkaar",h_view:"Weergave",iso:"Isometrisch",front:"Voorkant",side:"Zijkant",top:"Boven",rot:"Draai 90°",walk:"Lopen (WASD)",walk_exit:"Stop met lopen",hint:"WASD bewegen · slepen om rond te kijken · Q/E omlaag/omhoog · Shift snel · wiel snelheid · Esc stopt",h_sel:"Geselecteerd onderdeel",hide:"Verberg",isolate:"Alleen dit",showall:"Toon alles",h_coat:"Poedercoaten",coat_txt:"Alleen onderdelen die van buiten zichtbaar zijn kunnen worden gecoat. Buiten is de",o_front:"voorkant",o_back:"achterkant",coat_sel:"Selectie coaten",coat_all:"Alles zichtbare coaten",reset:"Herstel",h_look:"Uitstraling",panel_f:"Paneelafwerking",in_f:"Isolatie",stone:"Natuursteen",ceramic:"Keramiek",hpl:"HPL",wool:"Steenwol",foil:"Met aluminiumfolie",h_leg:"In dit model",loading:"Model laden…",err3d:"Deze browser kan het 3D-model niet openen. Probeer een recente versie van Chrome, Safari of Firefox.",click:"Klik op een onderdeel in het model of kies er een uit de lijst hieronder.",chk_bad:"Markeer 0310 schroeven die de 0251 niet raken (modelfout)",bad_note:"{n} van de {t} schroeven 0310 in dit model raken de 0251 niet.",in_model:"in dit model",vis_of:"Van buiten zichtbaar: {a} van {b} stuks",can_coat:" · kan worden gecoat",hidden_nc:" · verborgen, coaten niet nodig",not_coated:" · niet gecoat",pc_no:" · niet poedercoatbaar (website)",pc_unk:" · poedercoaten onbekend",panel_prev:" · kleur kan worden getoond",model_name:"Naam in model",view_product:"Bekijk product",browse:"Bekijk het productoverzicht",not_product:"Geen product op de website.",in_build:"In deze montage, stap {n}: {s}",article:"Artikel",no_article:"Geen artikelnummer",part:"Onderdeel",plug:"Plug (KTS)",l_wall:"Betonnen wand",l_insul:"Isolatie",l_panel:"Gevelplaat",
cap1:"De betonnen wand is de ondergrond",cap2:"Zet de posities uit en boor de gaten",cap3:"Plaats isolator 0234 en console 0290",cap4:"Plaats de plug en bevestig met 0358 schroeven",cap5:"Bevestig plaat 0286 aan de console met 0725 schroeven",cap6:"Plaats de isolatie rond de consoles",cap7:"Plaats profiel 0251 op de platen en bevestig met 0310 schroeven",cap8:"Plaats het 0270 draagprofiel",cap9:"Bevestig 0270 aan 0251 met 0310 schroeven",cap10:"Plaats I-Slot klemmen 0601, 0604 en 0605",cap11:"Plaats de gevelplaten met sleuven",capF1:"De klemmen houden de plaat in de sleuven: geen zichtbare bevestigingen",capF2:"De gevel is klaar",
k_concrete:"Beton",k_epdm:"EPDM of kunststof (aanname)",k_anoblack:"Zwart geanodiseerd aluminium",k_anogrey:"Grijs geanodiseerd aluminium",k_steel:"Roestvast of verzinkt staal",k_alu:"Aluminium (aanname)",k_insul:"Isolatie",k_panel:"Gevelplaat (keramiek, steen of HPL)",k_wood:"Hout",
g_concrete:"De bestaande betonnen wand: de ondergrond. Geen IPEX-product.",g_insul:"Isolatielaag rond de consoles. Geen IPEX-product.",g_panel:"Gevelplaat met sleuven in de kopse kanten, 11 tot 20 mm dik: steen, keramiek of HPL.",g_kts:"Plug in de wand voor de 0358 schroef."},
de:{title:"Fassaden-Explorer",sub:"Verdeckte Befestigung B 008 (I-Slot), Modell B008-005S00-1",sub_sys:"System {s}, Modell {m}",draft:"Die Montagereihenfolge ist ein Entwurf und wurde von IPEX noch nicht geprüft.",h_anim:"Montageanimation",play:"Animation abspielen",pause:"Pause",resume:"Weiter",stop:"Stopp",step:"Schritt",complete:"Komplett",nothing:"Noch nichts montiert",h_ex:"Explosion",h_view:"Ansicht",iso:"Isometrisch",front:"Vorne",side:"Seite",top:"Oben",rot:"90° drehen",walk:"Gehen (WASD)",walk_exit:"Gehen beenden",hint:"WASD bewegen · ziehen zum Umsehen · Q/E runter/hoch · Shift schnell · Rad Tempo · Esc beendet",h_sel:"Ausgewähltes Teil",hide:"Ausblenden",isolate:"Isolieren",showall:"Alle zeigen",h_coat:"Pulverbeschichtung",coat_txt:"Nur von außen sichtbare Teile können beschichtet werden. Außen ist die",o_front:"Vorderseite",o_back:"Rückseite",coat_sel:"Auswahl beschichten",coat_all:"Alles Sichtbare beschichten",reset:"Zurücksetzen",h_look:"Optik",panel_f:"Plattenoberfläche",in_f:"Dämmung",stone:"Stein",ceramic:"Keramik",hpl:"HPL",wool:"Mineralwolle",foil:"Alukaschiert",h_leg:"In diesem Modell",loading:"Modell wird geladen …",err3d:"Dieser Browser kann das 3D-Modell nicht öffnen. Bitte eine aktuelle Version von Chrome, Safari oder Firefox verwenden.",click:"Teil im Modell anklicken oder unten aus der Liste wählen.",chk_bad:"Schrauben 0310 markieren, die 0251 nicht treffen (Modellfehler)",bad_note:"{n} von {t} Schrauben 0310 in diesem Modell treffen 0251 nicht.",in_model:"in diesem Modell",vis_of:"Von außen sichtbar: {a} von {b} Stück",can_coat:" · kann beschichtet werden",hidden_nc:" · verdeckt, keine Beschichtung nötig",not_coated:" · nicht beschichtet",pc_no:" · nicht pulverbeschichtbar (Website)",pc_unk:" · Pulverbeschichtung unbekannt",panel_prev:" · Farbe kann simuliert werden",model_name:"Name im Modell",view_product:"Produkt ansehen",browse:"Zur Produktübersicht",not_product:"Kein Produkt auf der Website.",in_build:"In dieser Montage, Schritt {n}: {s}",article:"Artikel",no_article:"Keine Artikelnummer",part:"Teil",plug:"Dübel (KTS)",l_wall:"Betonwand",l_insul:"Dämmung",l_panel:"Fassadenplatte",
cap1:"Die Betonwand ist der Untergrund",cap2:"Positionen anzeichnen und Löcher bohren",cap3:"Isolator 0234 und Konsole 0290 setzen",cap4:"Dübel setzen und mit Schrauben 0358 befestigen",cap5:"Platte 0286 mit Schrauben 0725 an der Konsole befestigen",cap6:"Dämmung um die Konsolen einbauen",cap7:"Profil 0251 auf die Platten setzen und mit Schrauben 0310 befestigen",cap8:"Tragprofil 0270 einsetzen",cap9:"0270 mit Schrauben 0310 an 0251 befestigen",cap10:"I-Slot-Klammern 0601, 0604 und 0605 anbringen",cap11:"Fassadenplatten mit Nuten montieren",capF1:"Die Klammern halten die Platte in den Nuten: keine sichtbaren Befestigungen",capF2:"Die Fassade ist fertig",
k_concrete:"Beton",k_epdm:"EPDM oder Kunststoff (angenommen)",k_anoblack:"Aluminium schwarz eloxiert",k_anogrey:"Aluminium grau eloxiert",k_steel:"Edelstahl oder verzinkter Stahl",k_alu:"Aluminium (angenommen)",k_insul:"Dämmung",k_panel:"Fassadenplatte (Keramik, Stein oder HPL)",k_wood:"Holz",
g_concrete:"Die vorhandene Betonwand: der Untergrund. Kein IPEX-Produkt.",g_insul:"Dämmschicht um die Konsolen. Kein IPEX-Produkt.",g_panel:"Fassadenplatte mit Nuten an den Stirnkanten, 11 bis 20 mm dick: Stein, Keramik oder HPL.",g_kts:"Dübel in der Wand für die Schraube 0358."}};
let LANG=(()=>{const q=(new URLSearchParams(location.search).get("lang")||"").toLowerCase(),n=(navigator.language||"en").slice(0,2).toLowerCase();return I[q]?q:I[n]?n:"en"})();
const tr=(k,v)=>{let s=(I[LANG]&&I[LANG][k])||I.en[k]||k;if(v)for(const x in v)s=s.replace("{"+x+"}",v[x]);return s};
/* Product data from the website (Odoo exports NL, COM, DE). n = names, d = short descriptions, s = slugs [en, nl, de], p = powder coatable, m = material. */
const PDATA=__PDATA__;
const BASES={en:"https://ipex-group.com/en/product/",nl:"https://ipex-group.nl/product/",de:""}; /* German base address: fill in when known. Until then German links fall back to English. */
const PROD={};
for(const a in PDATA){const r=PDATA[a],o={name:{},desc:{},url:{},powder:r.p,mat:r.m};["en","nl","de"].forEach((l,i)=>{if(r.n[i])o.name[l]=r.n[i];if(r.d[i])o.desc[l]=r.d[i];if(r.s[i]&&BASES[l])o.url[l]=BASES[l]+r.s[i]+"/"});PROD[a]=o}
const pick3=o=>(o&&(o[LANG]||o.en||o.nl||o.de))||"";
const pName=a=>pick3(PROD[a]&&PROD[a].name),pDesc=a=>pick3(PROD[a]&&PROD[a].desc),pUrl=a=>PROD[a]?pick3(PROD[a].url):"";
function parseCSV(t){const r=[];let row=[],f="",q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"')q=true;else if(c===","){row.push(f);f=""}else if(c==="\n"||c==="\r"){if(c==="\r"&&t[i+1]==="\n")i++;row.push(f);f="";if(row.some(x=>x))r.push(row);row=[]}else f+=c}if(f||row.length){row.push(f);r.push(row)}return r}
async function loadSheet(){if(!SHEET_URL)return false;try{const rows=parseCSV(await(await fetch(SHEET_URL)).text()),h=rows.shift().map(x=>x.trim().toLowerCase());rows.forEach(r=>{const o={};h.forEach((k,i)=>o[k]=(r[i]||"").trim());const a=o.article;if(!a)return;const p=PROD[a]=PROD[a]||{name:{},desc:{},url:{}};["en","nl","de"].forEach(l=>{if(o["name_"+l])p.name[l]=o["name_"+l];if(o["desc_"+l])p.desc[l]=o["desc_"+l];if(o["url_"+l])p.url[l]=o["url_"+l]});if(o.powder_coatable)p.powder=o.powder_coatable;if(o.material_look)p.mat=o.material_look});return true}catch(e){console.warn("product sheet",e);return false}}
const KTSRE=/kts|draadstuk|point-deployed|schacht|huls/i,SCREWS=["0310","0358","0725","0835"];

const KINDS={concrete:{c:0x8f8d88,m:0,r:.95,tex:"concrete",S:1.2},epdm:{c:0x1d1f21,m:0,r:.8,tex:null,S:1},anoblack:{c:0x2b2e31,m:.85,r:.42,tex:"brushed",S:4},anogrey:{c:0x8d9297,m:.85,r:.42,tex:"brushed",S:4},steel:{c:0xc3c8cd,m:.95,r:.28,tex:"steel",S:5},alu:{c:0xb4babf,m:.9,r:.42,tex:"brushed",S:4},insul:{c:0xd6c27c,m:0,r:1,tex:"insul",S:2},panel:{c:0x5d6268,m:0,r:.7,tex:"granite",S:2},wood:{c:0xc9a06a,m:0,r:.85,tex:"wood",S:3}};
const MATMAP={"stainless steel":"steel","zinc-plated steel":"steel","aluminium raw":"alu","anodised aluminium grey":"anogrey","anodised aluminium black":"anoblack","EPDM / plastic":"epdm"};
const kindOf=p=>{const kr=((CUR&&CUR.kindRules)||[]).find(r=>new RegExp(r.nameRe,"i").test(p.n));return kr?kr.kind:kindOfBase(p)};
const kindOfBase=p=>p.t==="wall"?"concrete":p.t==="insul"?"insul":p.t==="panel"?"panel":p.a==="0234"?"epdm":["0601","0604","0605"].includes(p.a)?"anoblack":p.a==="0270"?"anogrey":(PROD[p.a]&&MATMAP[PROD[p.a].mat])?MATMAP[PROD[p.a].mat]:(SCREWS.includes(p.a)||/kop|draadstuk|boorpunt|schacht|point|huls/i.test(p.n))?"steel":"alu";
/* Procedural textures: no image files needed. */
const cv=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c},mkT=c=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t};
function blotch(x,w,h,cells,amp){const s=cv(cells,cells),sx=s.getContext("2d"),d=sx.createImageData(cells,cells);for(let i=0;i<d.data.length;i+=4){const v=128+(Math.random()-.5)*255*amp;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}sx.putImageData(d,0,0);x.imageSmoothingEnabled=true;x.drawImage(s,0,0,w,h)}
function lines(x,n,len,dark,alpha,wid){for(let i=0;i<n;i++){const y=Math.random()*256,xx=Math.random()*256,v=Math.random()<.5?255:dark;x.strokeStyle=`rgba(${v},${v},${v},${.04+Math.random()*alpha})`;x.lineWidth=.5+Math.random()*wid;x.beginPath();x.moveTo(xx,y);x.lineTo(xx+20+Math.random()*len,y+(Math.random()-.5)*1.4);x.stroke()}}
const GT={
concrete(){const c=cv(512,512),x=c.getContext("2d");x.fillStyle="#bdbbb6";x.fillRect(0,0,512,512);x.globalCompositeOperation="overlay";[[6,.16],[20,.12],[64,.1],[128,.07]].forEach(a=>blotch(x,512,512,a[0],a[1]));x.globalCompositeOperation="source-over";for(let i=0;i<200;i++){x.fillStyle=`rgba(70,70,68,${.08+Math.random()*.14})`;x.beginPath();x.arc(Math.random()*512,Math.random()*512,.4+Math.random()*1.1,0,7);x.fill()}return{map:mkT(c),bs:.04}},
brushed(){const c=cv(256,256),x=c.getContext("2d");x.fillStyle="#e8e8e8";x.fillRect(0,0,256,256);lines(x,380,160,160,.05,.6);return{map:mkT(c),bs:.012}},
steel(){const c=cv(256,256),x=c.getContext("2d");x.fillStyle="#eeeeee";x.fillRect(0,0,256,256);lines(x,320,120,170,.035,.5);return{map:mkT(c),bs:.008}},
wool(){const c=cv(256,256),x=c.getContext("2d");x.fillStyle="#e2dccb";x.fillRect(0,0,256,256);for(let i=0;i<2200;i++){const a=Math.random()*6.28,l=4+Math.random()*10,xx=Math.random()*256,yy=Math.random()*256,v=195+Math.random()*60;x.strokeStyle=`rgba(${v},${v-6},${v-22},${.06+Math.random()*.14})`;x.lineWidth=.5+Math.random()*.6;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+Math.cos(a)*l,yy+Math.sin(a)*l);x.stroke()}return{map:mkT(c),bs:.05}},
foil(){const c=cv(256,256),x=c.getContext("2d");x.fillStyle="#d6d9dc";x.fillRect(0,0,256,256);for(let i=0;i<460;i++){const xx=Math.random()*256,yy=Math.random()*256,l=15+Math.random()*60,a=Math.random()*6.28,v=Math.random()<.5?255:90;x.strokeStyle=`rgba(${v},${v},${v},${.12+Math.random()*.22})`;x.lineWidth=1+Math.random()*2.5;x.beginPath();x.moveTo(xx,yy);x.quadraticCurveTo(xx+Math.cos(a)*l,yy+Math.sin(a)*l,xx+Math.cos(a+1)*l*1.5,yy+Math.sin(a+1)*l*1.5);x.stroke()}return{map:mkT(c),bs:.9}},
wood(){const c=cv(256,256),x=c.getContext("2d");x.fillStyle="#e2c79a";x.fillRect(0,0,256,256);for(let i=0;i<260;i++){const y=Math.random()*256,v=Math.random()<.5?255:120;x.strokeStyle=`rgba(${v},${v-30},${v-70},${.05+Math.random()*.1})`;x.lineWidth=.6+Math.random()*1.6;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(80,y+(Math.random()-.5)*8,170,y+(Math.random()-.5)*8,256,y);x.stroke()}return{map:mkT(c),bs:.05}},
fine(){const c=cv(256,256),x=c.getContext("2d");x.fillStyle="#f0f0f0";x.fillRect(0,0,256,256);for(let i=0;i<1800;i++){const v=Math.random()<.5?255:90;x.fillStyle=`rgba(${v},${v},${v},${.04+Math.random()*.07})`;const r=.6+Math.random()*2;x.fillRect(Math.random()*256,Math.random()*256,r,r)}return{map:mkT(c),bs:.03}},
granite(){const c=cv(256,256),x=c.getContext("2d");x.fillStyle="#c4c4c4";x.fillRect(0,0,256,256);for(let i=0;i<5400;i++){const v=Math.random();x.fillStyle=v<.3?`rgba(255,255,255,${.22+Math.random()*.3})`:v<.6?`rgba(20,20,26,${.2+Math.random()*.3})`:`rgba(120,130,150,${.2+Math.random()*.25})`;const r=.4+Math.random()*1.3;x.fillRect(Math.random()*256,Math.random()*256,r,r)}return{map:mkT(c),bs:.2}}};
const TXC={},TEX=n=>TXC[n]||(TXC[n]=GT[n]());
let INS="wool",PF="stone";
async function run(id){
if(window.__teardown){try{window.__teardown()}catch(e){}window.__teardown=null}
const ac=new AbortController(),sig=ac.signal,ON=(t,ev,fn,opt)=>t.addEventListener(ev,fn,Object.assign({signal:sig},opt||{}));
CUR=D=SYS[id];
{const f=D.panelFinish||PF,K=KINDS.panel;PF=f;if(f==="stone"){K.c=0x5d6268;K.r=.7;K.tex="granite"}else if(f==="ceramic"){K.c=D.panelColor||0xcfcac0;K.r=.3;K.tex="fine"}else{K.c=D.panelColor||0x4a4f55;K.r=.5;K.tex="fine"}}
const wrap=$("#view");if(!$("#msg")){const m=document.createElement("div");m.id="msg";m.textContent=tr("loading");wrap.appendChild(m)}
try{
const buf=await new Response(new Blob([Uint8Array.from(atob(BLOBS[id]),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
const reachC={};function reachOf(p,target){const key=target+":"+p.a+":"+p.g;if(key in reachC)return reachC[key];const grp=D.parts.filter(q=>q.a===p.a&&q.g===p.g),sh=grp.slice().sort((a,b)=>Math.max(...b.bb[1])-Math.max(...a.bb[1]))[0],lo=sh.bb[0],hi=lo.map((v,i)=>v+sh.bb[1][i]),tb=D.parts.filter(q=>q.a===target).map(q=>[q.bb[0],q.bb[0].map((v,i)=>v+q.bb[1][i])]);return reachC[key]=tb.some(b=>[0,1,2].every(i=>lo[i]<b[1][i]&&hi[i]>b[0][i]))}
const mr=(p,r)=>{if(r.role&&p.t!==r.role)return false;if(r.art&&!r.art.includes(p.a))return false;if(r.noArt&&p.a)return false;if(r.nameRe&&!new RegExp(r.nameRe,"i").test(p.n))return false;if(r.reach&&reachOf(p,r.reach.target)!==r.reach.value)return false;return true};
const STEPS=D.steps.map(st=>p=>st.rules.some(r=>mr(p,r))),capOf=n=>{const c=D.steps[n-1].cap;return c[LANG]||c.en};
const R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.8;wrap.appendChild(R.domElement);
const S=new THREE.Scene();
const ec=cv(512,256),ex=ec.getContext("2d"),gr=ex.createLinearGradient(0,0,0,256);gr.addColorStop(0,"#c4ccd6");gr.addColorStop(.5,"#8e969f");gr.addColorStop(1,"#30353b");ex.fillStyle=gr;ex.fillRect(0,0,512,256);ex.fillStyle="#fff";[[50,40,120,50],[290,30,130,45],[430,75,70,40]].forEach(a=>ex.fillRect(...a));
const et=new THREE.CanvasTexture(ec);et.mapping=THREE.EquirectangularReflectionMapping;S.environment=new THREE.PMREMGenerator(R).fromEquirectangular(et).texture;
S.add(new THREE.HemisphereLight(0xffffff,0x667788,.25));const dl=new THREE.DirectionalLight(0xffffff,.45);dl.position.set(3,4,5);S.add(dl);
const camO=new THREE.OrthographicCamera(-1,1,1,-1,.1,80),camP=new THREE.PerspectiveCamera(55,1,.02,60);let cam=camO;
const ctl=new THREE.OrbitControls(camO,R.domElement);ctl.enableDamping=true;ctl.dampingFactor=.15;ctl.rotateSpeed=.7;ctl.panSpeed=1;ctl.screenSpacePanning=true;
R.domElement.addEventListener("wheel",e=>{if(cam!==camO)return;e.preventDefault();e.stopImmediatePropagation();
const dy=e.deltaMode===1?e.deltaY*33:e.deltaY,z0=camO.zoom,z1=Math.max(.4,Math.min(12,z0*Math.exp(-dy*.0015)));if(z1===z0)return;
const r=R.domElement.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width*2-1,ny=-((e.clientY-r.top)/r.height*2-1);
const k=1/z0-1/z1,rt=new THREE.Vector3().setFromMatrixColumn(camO.matrixWorld,0),up=new THREE.Vector3().setFromMatrixColumn(camO.matrixWorld,1);
const sh=rt.multiplyScalar(nx*(camO.right-camO.left)/2*k).add(up.multiplyScalar(ny*(camO.top-camO.bottom)/2*k));
camO.position.add(sh);ctl.target.add(sh);camO.zoom=z1;camO.updateProjectionMatrix();ctl.update()},{capture:true,passive:false});
const ax=i=>{const v=new THREE.Vector3();v.setComponent(i,1);return v};
const DEP=D.dep,AX2=[0,1,2].filter(a=>a!==DEP);let UP=D.up,SG=D.sg||1,TR=3-DEP-D.up,OUT=1,ori=(D.sg===-1?2:0);const upv=()=>ax(UP).multiplyScalar(SG),trv=()=>{const O=ax(DEP).multiplyScalar(D.os),T=ax(TR),U=upv();return T.multiplyScalar(Math.sign(O.dot(T.clone().cross(U)))||1)};
const C=new THREE.Vector3(...D.bb[0]).add(new THREE.Vector3(...D.bb[1])).multiplyScalar(.5);
const EXT=D.bb[1].map((v,i)=>v-D.bb[0][i]),H=Math.max(...EXT)*1.3;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,eo=t=>1-Math.pow(1-t,3);
const p4=n=>(n+3)&~3,types={},meshes=[],coat={},hid=new Set();let sel=null;
D.parts.forEach(p=>{p.k=kindOf(p);p.s=STEPS.findIndex(f=>f(p))+1;const k=p.a||p.n,t=types[k]=types[k]||{key:k,art:p.a,name:p.n,pt:p.t,groups:new Set(),n:0,vis:0,k:KINDS[p.k],kind:p.k,kts:!p.a&&KTSRE.test(p.n)};t.groups.add(p.g);t.n++});
const keys=Object.keys(types).sort((a,b)=>(types[b].art?1:0)-(types[a].art?1:0)||a.localeCompare(b));
keys.forEach(k=>{const t=types[k];t.base=new THREE.Color(t.k.c);t.metal=!["concrete","epdm","insul"].includes(t.kind);t.coat=!!(t.art&&PROD[t.art]&&PROD[t.art].powder==="yes")});
function genUV(g,m,S2){const P=g.attributes.position.array,N=g.attributes.normal.array,uv=new Float32Array(m.nv*2);for(let i=0;i<m.nv;i++){const a0=Math.abs(N[3*i]),a1=Math.abs(N[3*i+1]),a2=Math.abs(N[3*i+2]),d=a0>=a1&&a0>=a2?0:a1>=a2?1:2,o=[0,1,2].filter(k=>k!==d);if(m.sz[o[0]]<m.sz[o[1]])o.reverse();uv[2*i]=P[3*i+o[0]]*S2;uv[2*i+1]=P[3*i+o[1]]*S2}g.setAttribute("uv",new THREE.BufferAttribute(uv,2))}
const firstPart={};D.parts.forEach(p=>{if(firstPart[p.sh]===undefined)firstPart[p.sh]=p});
const geoms=D.shapes.map((m,si)=>{let o=m.o;const q=new Uint16Array(buf,o,m.nv*3);o+=p4(m.nv*6);let nq=null;if(m.hn){nq=new Int8Array(buf,o,m.nv*3);o+=p4(m.nv*3)}const ix=m.i32?new Uint32Array(buf,o,m.ni):new Uint16Array(buf,o,m.ni);const pos=new Float32Array(m.nv*3);for(let i=0;i<m.nv*3;i++)pos[i]=m.mn[i%3]+q[i]/65535*m.sz[i%3];const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(pos,3));g.setIndex(new THREE.BufferAttribute(ix,1));if(nq){const nor=new Float32Array(m.nv*3);for(let i=0;i<nor.length;i++)nor[i]=nq[i]/127;g.setAttribute("normal",new THREE.BufferAttribute(nor,3))}else g.computeVertexNormals();genUV(g,m,KINDS[firstPart[si].k].S);return g});
D.parts.forEach((m,idx)=>{const k=m.a||m.n,t=types[k],wall=m.k==="concrete",mt=new THREE.MeshStandardMaterial({color:t.base.clone(),metalness:t.k.m,roughness:t.k.r,side:THREE.DoubleSide}),me=new THREE.Mesh(geoms[m.sh],mt);me.position.set(...m.p);me.quaternion.set(...m.q);me.userData={key:k,e:m.e,wall,idx,s:m.s,g:m.g,panel:m.t==="panel",ins:m.t==="insul",a:m.a,nm:m.n,kts:!m.a&&KTSRE.test(m.n),c:m.p.slice(),q0:me.quaternion.clone(),tx:undefined};S.add(me);meshes.push(me)});
/* animation units: parts that move as one rigid piece (a screw = head + shank + point) */
const units={};meshes.forEach(m=>{const u=m.userData,k=u.g+":"+u.s+":"+(u.kts?"k":"n");const un=units[k]=units[k]||{ms:[],off:new THREE.Vector3(),q:new THREE.Quaternion(),pivot:new THREE.Vector3(),axis:new THREE.Vector3(),ang:0,t0:0,dur:1.3,dist:.28,spin:0,s:u.s,c:new THREE.Vector3(),vis:true,op:1};un.ms.push(m);u.un=un});
const XYZ=["x","y","z"],wallM=meshes.find(m=>m.userData.wall),panM=meshes.filter(m=>m.userData.panel),wp=D.parts.find(p=>p.t==="wall"),OS=D.os;
const WF=wp?(OS>0?wp.bb[0][DEP]+wp.bb[1][DEP]:wp.bb[0][DEP]):D.bb[OS>0?0:1][DEP];
Object.values(units).forEach(un=>{const hd=un.ms.find(m=>/kop/i.test(m.userData.nm)),tp=un.ms.find(m=>/boorpunt|point/i.test(m.userData.nm))||un.ms.find(m=>/draadstuk/i.test(m.userData.nm)),c=new THREE.Vector3();
 if(hd&&tp&&hd!==tp){un.axis.set(...tp.userData.c).sub(new THREE.Vector3(...hd.userData.c)).normalize();un.pivot.set(...hd.userData.c)}else{un.axis.copy(ax(DEP)).multiplyScalar(-OS);un.pivot.set(...un.ms[0].userData.c)}
 un.ms.forEach(m=>c.add(new THREE.Vector3(...m.userData.c)));un.c.copy(c).multiplyScalar(1/un.ms.length);
 const a0=un.ms[0].userData;const scr=hd&&tp&&hd!==tp;un.hang=!!(D.hang&&a0.panel);un.lift=0;un.spin=(un.ms.every(m=>SCREWS.includes(m.userData.a))||(scr&&!un.ms.some(m=>m.userData.kts)))?-6*Math.PI:0;un.dist=a0.wall?0:a0.panel?.55:a0.ins?.4:un.spin?.12:a0.kts?.15:.28});
const RR=D.steps.flatMap(x=>x.rules).find(r=>r.reach);let HIL=false,badN=0,scN=0;
Object.values(units).forEach(un=>{un.noHit=false;if(RR&&un.ms.every(m=>RR.art.includes(m.userData.a))){scN++;un.noHit=!reachOf(D.parts[un.ms[0].userData.idx],RR.reach.target);if(un.noHit)badN++}});
const tv=new THREE.Vector3();let EXK=0;
function apply(m){const u=m.userData,un=u.un;tv.set(u.c[0],u.c[1],u.c[2]);if(un.ang)tv.sub(un.pivot).applyQuaternion(un.q).add(un.pivot);tv.add(un.off);tv.setComponent(DEP,tv.getComponent(DEP)+u.e*.05*EXK);m.position.copy(tv);m.quaternion.copy(un.q).multiply(u.q0)}
function place(k){EXK=k;meshes.forEach(apply)}
function vis(){
 place(0);const sv=meshes.map(m=>[m.material,m.visible]),N=1536,rt=new THREE.WebGLRenderTarget(N,N);
 const c2=new THREE.OrthographicCamera(-H/2,H/2,H/2,-H/2,.1,50);c2.up.copy(upv());c2.position.copy(C).addScaledVector(ax(DEP),OUT*10);c2.lookAt(C);
 meshes.forEach((m,i)=>{m.material=new THREE.MeshBasicMaterial({color:i+1,side:THREE.DoubleSide,toneMapped:false});m.visible=!m.userData.wall});
 const bg=S.environment;S.environment=null;R.setClearColor(0,1);R.setRenderTarget(rt);R.clear();R.render(S,c2);
 const b=new Uint8Array(N*N*4);R.readRenderTargetPixels(rt,0,0,N,N,b);R.setRenderTarget(null);R.setClearColor(0,0);S.environment=bg;
 const cnt=new Uint32Array(meshes.length+1);for(let i=0;i<b.length;i+=4){const id=b[i]<<16|b[i+1]<<8|b[i+2];if(id)cnt[id]++}
 meshes.forEach((m,i)=>{m.material.dispose();m.material=sv[i][0];m.visible=sv[i][1];m.userData.vis=cnt[i+1]>=5});rt.dispose();
 keys.forEach(k=>types[k].vis=0);meshes.forEach(m=>{if(m.userData.vis)types[m.userData.key].vis++});place($("#ex").value/100)}
let step=STEPS.length;
function paint(){meshes.forEach(m=>{const u=m.userData,t=types[u.key],c=coat[u.key]&&(u.panel||(u.vis&&t.coat))?coat[u.key]:null,mt=m.material;mt.color.copy(HIL&&u.un.noHit?new THREE.Color(0xffa000):c||t.base);mt.metalness=c?(u.panel?0:.1):t.k.m;mt.roughness=c?.55:t.k.r;
 const tn=c||!t.k.tex?null:t.k.tex==="insul"?INS:t.k.tex;if(u.tx!==tn){u.tx=tn;if(tn){const T=TEX(tn);mt.map=T.map;mt.bumpMap=T.map;mt.bumpScale=T.bs}else{mt.map=null;mt.bumpMap=null}mt.needsUpdate=true}
 if(sel!==null&&sel!==u.key)mt.color.multiplyScalar(.3);else if(step<STEPS.length&&u.s>0&&u.s<step)mt.color.multiplyScalar(.6);m.visible=!hid.has(u.key)&&(u.s===0||u.s<=step)});
 document.querySelectorAll("#leg button").forEach(b=>{b.classList.toggle("on",b.dataset.k===sel);b.style.opacity=hid.has(b.dataset.k)?.4:1});$("#bl").textContent=step===0?tr("nothing"):step>=STEPS.length?tr("complete"):tr("step")+" "+step+": "+capOf(step)}
const lab=t=>t.art?(pName(t.art)||tr("part")):t.kind==="concrete"?tr("l_wall"):t.kind==="insul"?tr("l_insul"):t.kind==="panel"?tr("l_panel"):t.kts?tr("plug"):t.name;
const descOf=t=>t.art?pDesc(t.art):t.kind==="concrete"?tr("g_concrete"):t.kind==="insul"?tr("g_insul"):t.kind==="panel"?tr("g_panel"):t.kts?tr("g_kts"):"";
const stepsOf=k=>[...new Set(meshes.filter(x=>x.userData.key===k&&x.userData.s).map(x=>x.userData.s))].sort((a,b)=>a-b);
function info(){const e=$("#info");if(sel===null){e.innerHTML='<span class="mute">'+tr("click")+'</span>';return}
 const t=types[sel],nm=t.name.length>70?t.name.slice(0,68)+"…":t.name,url=t.art?pUrl(t.art):null;
 e.innerHTML=`<b>${lab(t)}</b>${t.art?` <span class="mute">${t.art}</span>`:""}<p class="mute" style="margin:4px 0 6px">${t.groups.size} ${tr("in_model")} · ${tr("k_"+t.kind)}<br>${tr("vis_of",{a:t.vis,b:t.n})}${t.kind==="panel"?tr("panel_prev"):t.coat?(t.vis?tr("can_coat"):tr("hidden_nc")):t.art?tr(PROD[t.art]&&PROD[t.art].powder==="no"?"pc_no":"pc_unk"):tr("not_coated")}<br>${tr("model_name")}: ${nm}</p>`+
 (url?`<a class="link pri" target="_blank" rel="noopener" href="${url}">${tr("view_product")}</a>`:`<p class="mute" style="margin:0">${tr("not_product")}</p>`)}
function pick(k){sel=k;paint();info()}
function buildLegend(){const leg=$("#leg");leg.innerHTML="";keys.forEach(k=>{const t=types[k],b=document.createElement("button");b.dataset.k=k;const l=t.art||lab(t);b.innerHTML=`<span class="sw" style="background:#${t.base.getHexString()}"></span>${l.length>16?l.slice(0,15)+"…":l} · ${t.groups.size}`;b.onclick=()=>pick(sel===k?null:k);leg.appendChild(b)})}
function view(v){const d={iso:ax(DEP).multiplyScalar(OUT).add(upv().multiplyScalar(.8)).add(trv().multiplyScalar(1.1)),front:ax(DEP).multiplyScalar(OUT),side:trv(),top:upv()}[v].normalize();camO.up.copy(v==="top"?ax(TR):upv());camO.position.copy(C).addScaledVector(d,10);ctl.target.copy(C);camO.zoom=1;camO.updateProjectionMatrix();ctl.update()}
function size(){const w=wrap.clientWidth,h=wrap.clientHeight,a=w/h;R.setSize(w,h);camO.left=-H*a/2;camO.right=H*a/2;camO.top=H/2;camO.bottom=-H/2;camO.updateProjectionMatrix();camP.aspect=a;camP.updateProjectionMatrix()}
const outL=()=>$("#out").textContent=OUT>0?tr("o_front"):tr("o_back");
/* looks */
function setIns(s){INS=s;const K=KINDS.insul;K.c=s==="foil"?0xd2d6d9:0xd6c27c;K.r=s==="foil"?.55:1;K.m=s==="foil"?.6:0;keys.forEach(k=>{if(types[k].kind==="insul")types[k].base.set(K.c)});meshes.forEach(m=>{if(m.userData.ins)m.userData.tx=undefined});paint();buildLegend()}
function setPanel(f){PF=f;const K=KINDS.panel;if(f==="stone"){K.c=0x5d6268;K.r=.7;K.tex="granite"}else if(f==="ceramic"){K.c=D.panelColor||0xcfcac0;K.r=.3;K.tex="fine"}else{K.c=D.panelColor||0x4a4f55;K.r=.5;K.tex="fine"}keys.forEach(k=>{if(types[k].kind==="panel")types[k].base.set(K.c)});meshes.forEach(m=>{if(m.userData.panel)m.userData.tx=undefined});paint();buildLegend()}
function fillSel(id,opts,val){const s=$(id);s.innerHTML="";opts.forEach(o=>{const e=document.createElement("option");e.value=o;e.textContent=tr(o);s.appendChild(e)});s.value=val}
function applyLang(){document.documentElement.lang=LANG;document.querySelectorAll("[data-i]").forEach(e=>e.textContent=tr(e.dataset.i));$("#lang").value=LANG;fillSel("#pf",["stone","ceramic","hpl"],PF);fillSel("#inf",["wool","foil"],INS);outL();buildLegend();info();paint();$("#hint").textContent=tr("hint");$("#sysdesc").textContent=pick3(SYSTXT[D.id]||{});$("#sub").textContent=tr("sub_sys",{s:D.name,m:D.model});$("#draftnote").textContent=D.status==="draft"?tr("draft"):"";$("#bad").closest("label").style.display=RR?"":"none";$("#badnote").style.display=RR?"":"none";$("#badnote").textContent=tr("bad_note",{n:badN,t:scN});$("#bp").textContent=active?(playing?tr("pause"):tr("resume")):tr("play");$("#wk").textContent=walk?tr("walk_exit"):tr("walk");capKey="";hideAll()}
/* ===== build animation ===== */
const NS=STEPS.length,DS=D.steps.findIndex(st=>st.drill)+1,FIN=D.xray?[1.4,2.6,1.6]:[0,0,1.6],LEAD=1.1;
const DUR=D.dur||D.steps.map((_,i)=>i===0?3.2:(i+1===DS?5.6:4.6)),SW=D.sw||D.steps.map((_,i)=>i+1===DS?0:1.4);
const DIRS=D.dirs||D.steps.map((_,i)=>i+1===DS?[.5,.3,1]:[1,.55,.9]);
const ST=[0];DUR.forEach((d,i)=>ST.push(ST[i]+d));const TOT=ST[NS]+FIN[0]+FIN[1]+FIN[2];
let br=meshes.filter(m=>(D.hero||[]).includes(m.userData.a));if(!br.length)br=meshes.filter(m=>!m.userData.wall&&!m.userData.panel&&!m.userData.ins);
const cen=AX2.map(i=>br.reduce((s,m)=>s+m.userData.c[i],0)/br.length);
const hero=br.reduce((b,m)=>{const d=Math.hypot(m.userData.c[AX2[0]]-cen[0],m.userData.c[AX2[1]]-cen[1]);return d<b[0]?[d,m]:b},[1e9,null])[1];
const HC=new THREE.Vector3(...hero.userData.c);HC.setComponent(DEP,C.getComponent(DEP));
const dh=un=>Math.hypot(un.c.getComponent(AX2[0])-HC.getComponent(AX2[0]),un.c.getComponent(AX2[1])-HC.getComponent(AX2[1]));
for(let s=1;s<=NS;s++){const L=Object.values(units).filter(u=>u.s===s).sort((a,b)=>dh(a)-dh(b));L.forEach((un,r)=>{un.t0=LEAD+SW[s-1]*(L.length>1?r/(L.length-1):0);un.dur=s===NS?1.7:1.3;if(D.delay&&D.delay[un.ms[0].userData.a])un.t0+=D.delay[un.ms[0].userData.a]})}
const steel=new THREE.MeshStandardMaterial({color:0xb9c0c8,metalness:.95,roughness:.25}),dark=new THREE.MeshStandardMaterial({color:0x23272b,metalness:.4,roughness:.55}),blue=new THREE.MeshStandardMaterial({color:0x1b78a8,metalness:.15,roughness:.45});
const anch=(D.drill?meshes.filter(m=>D.drill.kts?(m.userData.kts&&/point-deployed/i.test(m.userData.nm)):D.drill.art.includes(m.userData.a)):[]).sort((a,b)=>Math.hypot(a.userData.c[AX2[0]]-HC.getComponent(AX2[0]),a.userData.c[AX2[1]]-HC.getComponent(AX2[1]))-Math.hypot(b.userData.c[AX2[0]]-HC.getComponent(AX2[0]),b.userData.c[AX2[1]]-HC.getComponent(AX2[1])));
const mkDrill=()=>{const w=new THREE.Object3D(),g=new THREE.Object3D(),add=(geo,mt,x,y,z,p)=>{const e=new THREE.Mesh(geo,mt);e.position.set(x,y,z);if(p)p(e);return e};
 g.add(add(new THREE.CylinderGeometry(.004,.004,.12,12),steel,0,.06,0),add(new THREE.ConeGeometry(.004,.012,12),steel,0,-.006,0,e=>e.rotation.x=Math.PI),add(new THREE.CylinderGeometry(.013,.013,.05,16),dark,0,.145,0),add(new THREE.CylinderGeometry(.009,.009,.03,12),steel,0,.185,0));
 w.add(g,add(new THREE.BoxGeometry(.06,.13,.07),blue,0,.275,0),add(new THREE.BoxGeometry(.034,.05,.11),dark,0,.29,.09),add(new THREE.BoxGeometry(.05,.03,.065),dark,0,.355,0));
 const A=ax(DEP).multiplyScalar(OS);w.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),A);{const zw=new THREE.Vector3(0,0,1).applyQuaternion(w.quaternion),dn=upv().negate();dn.addScaledVector(A,-dn.dot(A)).normalize();const an=Math.atan2(A.dot(new THREE.Vector3().crossVectors(zw,dn)),zw.dot(dn));w.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(A,an))}w.userData.g=g;w.visible=false;S.add(w);return w};
const drills=anch.map(m=>{const w=mkDrill();w.position.set(...m.userData.c);return w});
const holeMat=new THREE.MeshBasicMaterial({color:0x111111,side:THREE.DoubleSide});
const holes=anch.map(m=>{const e=new THREE.Mesh(new THREE.CircleGeometry(.009,20),holeMat);e.position.set(...m.userData.c);e.position.setComponent(DEP,WF+OS*.0008);e.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),ax(DEP).multiplyScalar(OS));e.visible=false;S.add(e);return e});
const lasMat=new THREE.LineBasicMaterial({color:0xff2a2a,transparent:true}),lasPts=[],U1=[...new Set(anch.map(m=>Math.round(m.userData.c[AX2[0]]*1000)))],U2=[...new Set(anch.map(m=>Math.round(m.userData.c[AX2[1]]*1000)))];
const wb=wp?[wp.bb[0],wp.bb[0].map((v,i)=>v+wp.bb[1][i])]:D.bb,xl=WF+OS*.003,P3=(d,a1,a2)=>{const r=[0,0,0];r[DEP]=d;r[AX2[0]]=a1;r[AX2[1]]=a2;return r};
U1.forEach(v=>lasPts.push(...P3(xl,v/1000,wb[0][AX2[1]]),...P3(xl,v/1000,wb[1][AX2[1]])));U2.forEach(v=>lasPts.push(...P3(xl,wb[0][AX2[0]],v/1000),...P3(xl,wb[1][AX2[0]],v/1000)));
const lasGeo=new THREE.BufferGeometry();lasGeo.setAttribute("position",new THREE.Float32BufferAttribute(lasPts,3));const laser=new THREE.LineSegments(lasGeo,lasMat);laser.visible=false;S.add(laser);
const dirV=a=>ax(DEP).multiplyScalar(a[0]*OS).add(upv().multiplyScalar(a[1])).add(trv().multiplyScalar(a[2])).normalize();
const MAXE=Math.max(...EXT),stepInfo=D.steps.map((_,i)=>{const ms=meshes.filter(m=>m.userData.s===i+1);if(!ms.length)return{c:HC.clone(),sp:1};const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];ms.forEach(m=>{const p=D.parts[m.userData.idx];for(let a=0;a<3;a++){lo[a]=Math.min(lo[a],p.bb[0][a]);hi[a]=Math.max(hi[a],p.bb[0][a]+p.bb[1][a])}});return{c:new THREE.Vector3((lo[0]+hi[0])/2,(lo[1]+hi[1])/2,(lo[2]+hi[2])/2),sp:Math.max(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])/MAXE}});
const poseS=i=>{if(D.zoom)return{t:(i===0||i===NS-1)?C:HC,z:D.zoom[i],d:DIRS[i]};const si=stepInfo[i];if(i===0||i===NS-1)return{t:C,z:i===0?1:1.3,d:DIRS[i]};return si.sp>.45?{t:HC,z:2.8,d:DIRS[i]}:{t:si.c,z:Math.min(3.6,Math.max(1.2,.8/(si.sp+.05))),d:DIRS[i]}};
const poseX={t:HC,z:3.2,d:[1,.35,.7]},poseO={t:C,z:1,d:[1,.6,1]},pose0={t:C,z:.9,d:[1,.6,1]};
function camAt(f,t,u){const k=eio(clamp(u)),p=f.t.clone().lerp(t.t,k),z=Math.exp(Math.log(f.z)*(1-k)+Math.log(t.z)*k),d=dirV(f.d).lerp(dirV(t.d),k).normalize();camO.up.copy(upv());camO.position.copy(p).addScaledVector(d,10);camO.lookAt(p);camO.zoom=z;camO.updateProjectionMatrix();ctl.target.copy(p)}
let at=0,playing=false,active=false,speed=1,capKey="",walk=false;const cap=$("#cap");
function evalAt(a){
 const fin=a>=ST[NS];let s=1,lt;if(fin){s=NS;lt=a-ST[NS]}else{while(s<NS&&a>=ST[s])s++;lt=a-ST[s-1]}
 let xr=0,f,t,u;
 if(!fin){f=s===1?pose0:poseS(s-2);t=poseS(s-1);u=lt/1.2}
 else if(lt<FIN[0]){f=poseS(NS-1);t=poseX;u=lt/FIN[0];xr=eio(u)}
 else if(lt<FIN[0]+FIN[1]){f=t=poseX;u=1;xr=1}
 else{f=FIN[0]+FIN[1]>0?poseX:poseS(NS-1);t=poseO;u=(lt-FIN[0]-FIN[1])/FIN[2];xr=D.xray?1-eio(clamp(u)):0}
 camAt(f,t,u);
 Object.values(units).forEach(un=>{let vis=true,op=1,off=0,ang=0;
  if(un.s>s)vis=false;else if(un.s===s&&!fin){const p=clamp((lt-un.t0)/un.dur);if(p<=0)vis=false;else{const e=eo(p);op=un.ms[0].userData.wall?e:clamp(e*1.6);if(un.hang){const e1=eo(clamp(p/.72)),e2=eo(clamp((p-.72)/.28));off=-un.dist*(1-e1);un.lift=.045*(1-e2)}else{off=-un.dist*(1-e);un.lift=0}ang=un.spin*(1-e)}}
  un.off.copy(un.axis).multiplyScalar(off);if(un.lift)un.off.addScaledVector(upv(),un.lift);un.ang=ang;un.q.setFromAxisAngle(un.axis,ang);un.vis=vis;un.op=op});
 meshes.forEach(m=>{const u=m.userData,un=u.un;let op=un.op;if(u.panel&&fin)op=1-.78*xr;const mt=m.material;mt.transparent=op<1;mt.opacity=op;mt.depthWrite=op>.99;m.visible=un.vis;apply(m)});
 laser.visible=!fin&&s===DS&&DS>0;lasMat.opacity=clamp((lt-.2)/.6)*.9;
 drills.forEach((w,k)=>{const x=(lt-(LEAD+k*.2))/1.8,on=!fin&&s===DS&&DS>0&&x>0&&x<1;w.visible=on;if(on){w.position.setComponent(DEP,WF+OS*(.30-.34*Math.sin(Math.PI*x)));w.userData.g.rotation.y=-x*70}});
 holes.forEach((h,k)=>{h.visible=DS>0&&(fin||(s>DS&&s<DS+2)||(s===DS&&(lt-(LEAD+k*.2))/1.8>.5))});
 const tx=fin?(lt<FIN[0]+FIN[1]?(D.fin?(D.fin[LANG]||D.fin.en):tr("capF1")):tr("capF2")):capOf(s);
 if(tx!==capKey){capKey=tx;$("#cn").textContent=fin?"✓":s;$("#ct").textContent=tx;cap.classList.remove("on");void cap.offsetWidth;cap.classList.add("on")}
 $("#bs").value=s;$("#bl").textContent=tr("step")+" "+s+": "+capOf(s)}
const curS=()=>{let s=1;while(s<NS&&at>=ST[s])s++;return s};
function startAnim(){if(walk)exitWalk();active=true;playing=true;at=0;sel=null;hid.clear();ctl.enabled=false;paint();info();hideAll();$("#bp").textContent=tr("pause");$("#bx").style.display="";evalAt(0)}
function stopAnim(){active=false;playing=false;ctl.enabled=true;capKey="";cap.classList.remove("on");Object.values(units).forEach(un=>{un.off.set(0,0,0);un.ang=0;un.q.identity();un.vis=true;un.op=1});meshes.forEach(m=>{m.material.transparent=false;m.material.opacity=1;m.material.depthWrite=true});drills.forEach(w=>w.visible=false);holes.forEach(h=>h.visible=false);laser.visible=false;step=STEPS.length;$("#bs").value=step;place(EXK);paint();view("iso");$("#bp").textContent=tr("play");$("#bx").style.display="none"}
$("#bp").onclick=()=>{if(!active)startAnim();else{playing=!playing;$("#bp").textContent=playing?tr("pause"):tr("resume")}};
$("#bx").onclick=stopAnim;$("#sp").onchange=e=>speed=+e.target.value;
const jump=a=>{if(!active)startAnim();at=a;evalAt(at)};
$("#bn").onclick=()=>jump(active&&at>=ST[NS]?at:ST[Math.min(NS,curS())]);$("#bpv").onclick=()=>jump(active?ST[Math.max(0,curS()-2)]:0);
$("#bs").max=STEPS.length;$("#bs").value=STEPS.length;
$("#bs").oninput=e=>{const v=+e.target.value;if(active)jump(ST[Math.max(0,v-1)]);else{step=v;paint()}};
/* ===== walk mode (WASD) ===== */
const kd=new Set(),wpos=new THREE.Vector3();let wy=0,wpi=0,wsp=.9;
function fwd(){const U=upv(),H0=ax(DEP).multiplyScalar(-OS),H1=new THREE.Vector3().crossVectors(U,H0);return H0.multiplyScalar(Math.cos(wy)).addScaledVector(H1,Math.sin(wy)).multiplyScalar(Math.cos(wpi)).addScaledVector(U,Math.sin(wpi)).normalize()}
function setWalk(){camP.up.copy(upv());camP.position.copy(wpos);camP.lookAt(wpos.clone().add(fwd()))}
function enterWalk(){if(active)stopAnim();walk=true;ctl.enabled=false;cam=camP;size();const U=upv(),H0=ax(DEP).multiplyScalar(-OS),H1=new THREE.Vector3().crossVectors(U,H0);
 wpos.copy(C).addScaledVector(ax(DEP),OS*2.2).addScaledVector(U,.1);const f=new THREE.Vector3().subVectors(C,wpos).normalize();wpi=Math.asin(clamp(f.dot(U),-1,1));const fh=f.clone().addScaledVector(U,-f.dot(U)).normalize();wy=Math.atan2(fh.dot(H1),fh.dot(H0));setWalk();$("#wk").textContent=tr("walk_exit");$("#hint").style.display="block"}
function exitWalk(){walk=false;cam=camO;ctl.enabled=true;size();view("iso");$("#wk").textContent=tr("walk");$("#hint").style.display="none";kd.clear()}
$("#wk").onclick=()=>walk?exitWalk():enterWalk();
ON(window,"keydown",e=>{if(!walk||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;const k=e.key.toLowerCase();if(k==="escape"){exitWalk();return}if("wasdqe".includes(k)||k==="shift"){kd.add(k);e.preventDefault()}});
ON(window,"keyup",e=>kd.delete(e.key.toLowerCase()));ON(window,"blur",()=>kd.clear());
ON(R.domElement,"wheel",e=>{if(!walk)return;e.preventDefault();wsp=clamp(wsp*(e.deltaY<0?1.15:.87),.2,5)},{passive:false});
function stepWalk(dt){const sp=wsp*(kd.has("shift")?3:1)*dt,f=fwd(),U=upv(),r=new THREE.Vector3().crossVectors(f,U).normalize();if(kd.has("w"))wpos.addScaledVector(f,sp);if(kd.has("s"))wpos.addScaledVector(f,-sp);if(kd.has("d"))wpos.addScaledVector(r,sp);if(kd.has("a"))wpos.addScaledVector(r,-sp);if(kd.has("e"))wpos.addScaledVector(U,sp);if(kd.has("q"))wpos.addScaledVector(U,-sp);setWalk()}
/* ===== hover cards ===== */
const ray=new THREE.Raycaster(),pt=new THREE.Vector2();let down=null;
const ring=$("#ring"),card=$("#card");let hk=null,hT=0,hideT=0,over=false,mp=[0,0],pend=false,cardKey=null,lp=0,lpPos=null;
function pickAt(cx,cy){const r=R.domElement.getBoundingClientRect();pt.set((cx-r.left)/r.width*2-1,-(cy-r.top)/r.height*2+1);ray.setFromCamera(pt,cam);const h=ray.intersectObjects(meshes.filter(m=>m.visible))[0];return h?h.object.userData.key:null}
function cardHTML(k){const t=types[k],ds=descOf(t),sn=stepsOf(k),url=t.art?pUrl(t.art):null;
 return `<b style="font-size:16px">${lab(t)}</b>${t.art?` <span class="mute">${t.art}</span>`:""}<p class="mute" style="margin:2px 0 8px">${tr("k_"+t.kind)}</p>${ds?`<p style="margin:0 0 8px">${ds}</p>`:""}${sn.length?`<p class="mute" style="margin:0 0 10px">${sn.map(n=>tr("in_build",{n,s:capOf(n)})).join("<br>")}</p>`:""}${url?`<a class="link pri" target="_blank" rel="noopener" href="${url}">${tr("view_product")} ${t.art}</a>`:""}`}
function hideAll(){clearTimeout(hT);clearTimeout(hideT);clearTimeout(lp);ring.classList.remove("go");card.style.display="none";cardKey=null}
function showCard(k,x,y){card.innerHTML=cardHTML(k);card.style.display="block";const W=wrap.clientWidth,Hh=wrap.clientHeight,w=card.offsetWidth,h=card.offsetHeight;card.style.left=Math.max(8,Math.min(W-w-8,x+20))+"px";card.style.top=Math.max(8,Math.min(Hh-h-8,y+20))+"px";ring.classList.remove("go");cardKey=k}
function hov(){pend=false;if(active)return;const r=wrap.getBoundingClientRect(),x=mp[0]-r.left,y=mp[1]-r.top,k=pickAt(mp[0],mp[1]);ring.style.left=x+"px";ring.style.top=y+"px";
 if(k===hk)return;hk=k;clearTimeout(hT);if(cardKey!==null&&!over){clearTimeout(hideT);hideT=setTimeout(()=>{if(!over)hideAll()},320)}
 ring.classList.remove("go");if(k){void ring.offsetWidth;ring.classList.add("go");hT=setTimeout(()=>{if(hk===k)showCard(k,x,y)},850)}}
ON(R.domElement,"pointermove",e=>{if(e.pointerType==="touch"){if(lpPos&&Math.hypot(e.clientX-lpPos[0],e.clientY-lpPos[1])>8){clearTimeout(lp);ring.classList.remove("go")}return}
 if(walk&&e.buttons&1){wy+=e.movementX*.004;wpi=clamp(wpi+e.movementY*.004,-1.5,1.5);hideAll();return}
 if(active)return;mp=[e.clientX,e.clientY];if(!pend){pend=true;requestAnimationFrame(hov)}});
ON(R.domElement,"pointerleave",()=>{hk=null;clearTimeout(hT);ring.classList.remove("go");if(cardKey!==null){clearTimeout(hideT);hideT=setTimeout(()=>{if(!over)hideAll()},320)}});
ON(R.domElement,"pointerdown",e=>{down=[e.clientX,e.clientY];if(e.pointerType!=="touch"||active)return;const r=wrap.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;lpPos=[e.clientX,e.clientY];hideAll();ring.style.left=x+"px";ring.style.top=y+"px";void ring.offsetWidth;ring.classList.add("go");lp=setTimeout(()=>{const k=pickAt(lpPos[0],lpPos[1]);if(k)showCard(k,x,y)},650)});
ON(R.domElement,"pointerup",e=>{clearTimeout(lp);ring.classList.remove("go");if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;pick(pickAt(e.clientX,e.clientY))});
ON(card,"pointerenter",()=>{over=true;clearTimeout(hideT)});ON(card,"pointerleave",()=>{over=false;hideAll()});
/* ===== controls ===== */
$("#ex").oninput=e=>place(e.target.value/100);
document.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{if(walk)exitWalk();view(b.dataset.v)});
$("#rot").onclick=()=>{ori=(ori+1)%4;UP=ori%2?AX2[0]:AX2[1];TR=3-DEP-UP;SG=ori>1?-1:1;if(walk)exitWalk();view("iso");vis();paint()};
$("#out").onclick=()=>{OUT*=-1;outL();view("iso");vis();paint();info()};
$("#hd").onclick=()=>{if(sel!==null){hid.add(sel);paint()}};
$("#iso").onclick=()=>{if(sel!==null){hid.clear();keys.forEach(k=>{if(k!==sel)hid.add(k)});paint()}};
$("#sa").onclick=()=>{hid.clear();paint()};
$("#cs").onclick=()=>{if(sel!==null){coat[sel]=new THREE.Color($("#col").value);paint()}};
$("#ca").onclick=()=>{keys.forEach(k=>{if(types[k].coat)coat[k]=new THREE.Color($("#col").value)});paint()};
$("#rs").onclick=()=>{for(const k in coat)delete coat[k];paint()};
$("#bad").onchange=e=>{HIL=e.target.checked;paint();if(active)evalAt(at)};$("#pf").onchange=e=>setPanel(e.target.value);$("#inf").onchange=e=>setIns(e.target.value);
$("#lang").onchange=e=>{LANG=e.target.value;applyLang()};
ON(window,"message",e=>{const l=e.data&&e.data.lang;if(l&&I[l]){LANG=l;applyLang()}});
ON(window,"resize",size);size();view("iso");place(0);vis();applyLang();$("#msg").remove();
loadSheet().then(ok=>{if(ok){buildLegend();info()}});
window.IPEX3D={lang:()=>LANG,getConfig(){const art=[];const kg=new Set();keys.forEach(k=>{const t=types[k];if(t.art)art.push({article:t.art,name:pName(t.art)||tr("part"),pieces:t.groups.size,notReaching:RR&&RR.art.includes(t.art)?badN:0});else if(t.kts)t.groups.forEach(g=>kg.add(g))});if(kg.size)art.push({article:"KTS",name:tr("plug"),pieces:kg.size});art.sort((a,b)=>a.article.localeCompare(b.article));const ins=D.parts.find(p=>p.t==="insul"),ba=D.bracketArts||[];return{model:D.model,system:D.id,unit:"m",rc:D.rc!==false,width:+EXT[3-DEP-D.up].toFixed(3),height:+EXT[D.up].toFixed(3),buildUpDepth:+Math.abs(D.bb[OS>0?1:0][DEP]-WF).toFixed(3),insulationThickness:ins?Math.round(ins.bb[1][DEP]*1000):0,brackets:(()=>{const o={50:0,90:0,180:0},seen=new Set();D.parts.forEach(p=>{if(ba.includes(p.a)&&!seen.has(p.g)){seen.add(p.g);const m=/(?:fix|slide)[ -]?(\d{2,3})/i.exec(p.n);if(m&&o[m[1]]!==undefined)o[m[1]]++}});return o})(),articles:art,lang:LANG}}};
document.dispatchEvent(new CustomEvent("ipex3d-ready"));
let last=performance.now();
let FB=null,FT=null;const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
function applyFocus(t){const F=D.focus;if(!F)return;const f=sm((t-ST[F.s0-1])/1.2)*(1-sm((t-(ST[F.s1]-.2))/1.2));
if(f>0){if(!FB)FB={t:ctl.target.clone(),p:camO.position.clone(),z:camO.zoom};
if(!FT){const tr=ax(TR);let best=null,bv=1e9;meshes.forEach(m=>{if(m.userData.a!==F.a)return;const c=new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3());const v=c.dot(tr);if(v<bv){bv=v;best=c}});FT=best||FB.t.clone()}
ctl.target.lerpVectors(FB.t,FT,f);camO.position.copy(FB.p).add(ctl.target.clone().sub(FB.t));camO.zoom=FB.z+(F.zoom-FB.z)*f;camO.lookAt(ctl.target);camO.updateProjectionMatrix()}
else if(FB){unFocus()}}
function unFocus(){if(!FB)return;ctl.target.copy(FB.t);camO.position.copy(FB.p);camO.zoom=FB.z;camO.lookAt(ctl.target);camO.updateProjectionMatrix();FB=null}
let RAF=0;(function loop(){RAF=requestAnimationFrame(loop);const n=performance.now(),dt=Math.min(.1,(n-last)/1000);last=n;const shown=wrap.offsetParent!==null;if(playing&&shown){at+=dt*speed;if(at>=TOT)stopAnim();else{evalAt(at);applyFocus(at)}}else if(walk&&shown)stepWalk(dt);else if(!active)ctl.update();if(playing&&shown&&!walk&&!active)ctl.update();if(!playing&&FB)unFocus();if(shown)R.render(S,cam)})();
const ss=$("#sys");ss.innerHTML="";Object.keys(SYS).forEach(k=>{const o=document.createElement("option");o.value=k;o.textContent=SYS[k].name+" · "+SYS[k].model;ss.appendChild(o)});ss.value=id;ss.onchange=e=>run(e.target.value);try{const u=new URL(location.href);u.searchParams.set("system",id);history.replaceState(null,"",u)}catch(e){}
window.__teardown=()=>{ac.abort();cancelAnimationFrame(RAF);try{ctl.dispose()}catch(e){}R.dispose();R.domElement.remove();hideAll()};
}catch(err){console.error(err);const m=$("#msg");if(m)m.textContent=tr("err3d")}
}
(function(){const q=new URLSearchParams(location.search).get("system");run(SYS[q]?q:"B008")})();
