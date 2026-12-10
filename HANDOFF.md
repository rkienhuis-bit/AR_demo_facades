# IPEX façade explorer: HANDOFF

Paste this file as the first message of a new session. Read **START HERE** only, then the one section for your milestone. Do not read the rest unless you need a fact.

---
## START HERE

**Who/what.** The user works at IPEX (fixing systems for façades). They are building an interactive 3D façade explorer for the IPEX website (NL/EN/DE): build animation, exploded view, hover cards with product info, bill of materials, powder-coat preview and a calculator tab. **Reply in Dutch, 3 to 5 lines per milestone report.** The user is not an engineer; the company engineer must approve anything structural.

**Operating rules (from the user, hard):**
1. One milestone = 1 or 2 systems. Never work ahead. After a milestone: update `PROGRESS.md`, publish (same URL), report in 3 to 5 lines, **wait for "go"**.
2. Do NOT re-read big files. The published HTML is 1.9 MB: never `cat`/view it. Everything is already split into `src/parts/` (see section 2). Look things up with `grep -o`/`cut -c1-200`/`sed -n 'a,bp'`, never whole files.
3. Targeted check only, at the end: `python3 src/tests/check.py <html> <SYSTEM>`. It prints a small JSON. Images only if a visual question remains: at most one sheet of 2 or 3 frames per milestone, small.
4. Save after every step: write results into `PROGRESS.md` and the files in the outputs folder (the working folder `/home/claude` is wiped between sessions; only `/mnt/user-data/outputs` survives).
5. Previous sessions were lost to the usage limit. The user waits 5 hours each time. So be sparing.

**Budget manual (follow it literally):**
- Think briefly. Decide from this file. Do not re-derive facts, re-analyse GLBs that are already converted, or re-fetch website data (it is in `pdata.json`).
- One headless page load costs 30 to 90 s. Test ONE system per tool call, one load per call, `timeout 280`.
- Truncate every output (`| cut -c1-300`, `| head -20`, `tail -5`). Never print JSON blobs, base64, or the engine.
- Edit by script, not by retyping: `rep(old,new)` with an `assert html.count(old)==1` (pattern in `src/tests/edit_pattern_example_M1.py`). Get the exact `old` text with `grep -o '.\{60\}KEYWORD.\{60\}' src/parts/engine.js`.
- One tool call per step when possible: edit + pack + check in a single bash call.
- No web search/fetch unless the user asks (all product data is embedded).
- Do not view images for things a number can answer (`check.py` already returns unit sizes, motion, orientation).
- Write the state to `PROGRESS.md` BEFORE a long step, not after.
- If the user says the limit is near or the session is long: stop, save, and report.

**Session start (exactly this):**
```
mkdir -p /home/claude/w && cd /home/claude/w && unzip -o -q /mnt/user-data/outputs/ipex_facade_explorer_handoff.zip; npm init -y >/dev/null; npm install three@0.128.0 >/dev/null 2>&1
```
(The zip unpacks to `HANDOFF.md, PROGRESS.md, tool/, src/, prepared/, data/`.) Playwright with chromium is preinstalled; use `--use-gl=swiftshader --enable-unsafe-swiftshader --no-sandbox`.

**Milestone loop:** edit `src/parts/*` (script) → `python3 src/pack.py src/parts /tmp/new.html /tmp/poc.html` → `python3 src/tests/check.py /tmp/new.html <SYS>` → copy `/tmp/new.html` to `/mnt/user-data/outputs/facade-explorer-v2.html` and `/tmp/poc.html` to `.../ipex-facade-explorer-poc.html` → Artifact publish with `url=https://claude.ai/artifact/6dKLePaGJRjtxRrveXujv2` → update `PROGRESS.md` + the zip (re-zip `src/parts` changes) → report.

**Current state.** Published: v4.1. Systems in the tool: B008, C088, B019, B021. Milestone 1 (C088 order + screw animation + wall always on the right) is DONE and published. **Next, waiting for the user's "go": M2 = B019.**

---
## 1. What the tool must become
A single embeddable viewer (one engine, many systems) for the IPEX website. A visitor on a product page sees the system in 3D, can play a smooth build animation (captions in NL/EN/DE, camera glides, parts fly in, screws spin in, drilling with laser lines and a drill), explode it, hide/isolate parts, hover (850 ms ring, then a card with name, article, short description, build step, "view product" link), see a bill of materials, preview powder-coat colours (only on parts the website says are coatable and that are visible from outside), and use a Calculator tab (Rc value per NTA 8800 from the 3D model's numbers). All models are shown with the wall/substructure on the RIGHT and the build growing to the LEFT. Later: mix and match B (fastening method) with C (construction principle) systems, systems built from loose parts + videos where no 3D file exists, a real drill model, German links, product data from an online sheet.

## 2. Package contents
- `tool/facade-explorer-v2.html`: published tool (needs internet for three.js from a CDN). `tool/ipex-facade-explorer-poc.html`: self-contained (three.js inlined), opens offline.
- `src/parts/`: the tool split up. `engine.js` (viewer, ~45 KB, placeholders `__SYS__ __BLOBS__ __SYSTXT__ __PDATA__`), `calc.js` (Calculator tab incl. Rc port), `skeleton.html` (markup/CSS), `sys.json` (system definitions: parts, shapes, steps, captions...), `blobs.json` (geometry per system, gz+base64), `systxt.json` (website descriptions of the systems), `pdata.json` (303 products from the Odoo exports).
- `src/unpack.py`, `src/pack.py`: split / rebuild (pack also builds the POC).
- `src/convert/`: `pipeline.py` (GLB to system), `glbhelp.py`, `configs_example.py` (config format + classifiers for B008 and C088).
- `src/tests/check.py`: targeted check; `edit_pattern_example_M1.py`: how an edit script looks; `chk_m1_with_screenshots.py`.
- `prepared/edit_B019_B021_prepared.py`: the complete edit for M2 and M3 written earlier but NOT applied or published (see section 6). It was written against the v4 file: apply its pieces, do not run it blindly (the `trv` replacements are already in the tool).
- `data/`: `ipex_viewer_base.xlsx` (the master workbook), `video_knowledge.csv`, `systems_inventory.csv`, `connections_to_verify.csv`, `product_links.csv`, `model_check_0310.csv`.

## 3. Architecture (engine.js)
- `run(id)` builds one system; `window.__teardown` removes it (AbortController signal for all listeners); the `#sys` select calls `run`. `?system=C088` picks the start system (default B008). Language: `?lang=nl|en|de` or browser; `#lang` select.
- **System definition** (`sys.json[id]`): `id,name,file,model,dep,up,os,bb,shapes[],parts[],steps[],hero[],bracketArts[],rc,xray,drill,kindRules[],status,fin{en,nl,de},panelFinish,panelColor,sg,hang,dur,zoom,dirs,sw`. `dep` = depth axis index in file coordinates, `up` = vertical axis, `os` = outward sign (wall side computed from geometry), `sg=-1` flips up, `hang` makes panels lift then drop into hooks (to be implemented: see M3), `xray` = see-through panels in the finale.
- **Part**: `{n name, a article (0xxx, from the name), g group id, t role ('' | wall | insul | panel), sh shape index, p position, q quaternion, bb [min,size] world AABB, e explode layer}`. Geometry is stored once per unique shape (centred, int16/int8 quantised); a part = shape + placement.
- **Step rules**: `steps[i] = {cap{en,nl,de}, rules[], drill?}`; a part belongs to the first step with a rule it matches. Rule keys: `art[]`, `role`, `nameRe` (case-insensitive regex on the mesh name), `noArt`, `reach{target,value}` (screw shank overlaps/does not overlap a part of article `target`; used for B008's 0310). Step with `drill:true` shows laser lines + drills + holes at anchor positions (`drill:{art:[..]}` or `{kts:true}`); steps without parts are fine.
- **Animation units**: parts with the same group `g`, step `s` and kts-flag move as one rigid unit. A unit with a head ("kop") and a tip ("boorpunt"/"point", or else a "draadstuk" shank) gets its axis head→tip and spins in along it (`un.spin=-6π`, fly-in 0.12 m); other units fly in along the inward axis (0.28 m; panels 0.55; insulation 0.4). KTS plugs do not spin. IMPORTANT: screws only animate correctly if every screw is its own group of its 2 or 3 parts (see section 5, regroup recipe).
- **Camera**: orthographic, `view()` iso/front/side/top, `trv()` flips the "right" axis so the outward direction always points to screen-left. Per-step poses auto-computed from the step's parts (`stepInfo`), overridable by `zoom/dirs/dur/sw`. Finale: if `xray` panels fade to 22% for 2.6 s showing what holds them, then pull-back.
- **Materials**: `KINDS` (concrete, epdm, anoblack, anogrey, steel, alu, insul, panel, wood) with procedural canvas textures (`GT`), kind chosen by `kindOf(p)`: roles, `kindRules`, article rules, website material (`PROD[a].mat`), name hints. Metal textures are deliberately subtle (user: too strong before). Panel finish select: stone/ceramic/HPL; `panelColor` per system.
- **Powder coating**: `t.coat` = website flag `powder_coatable=yes` for the article. `vis()` renders an ID buffer from outside to find which parts are visible; "Coat all visible" colours only parts that are coatable AND visible. Panels can always be recoloured (preview).
- **Product data**: `PDATA` (n names, d short descriptions, s slugs, p powder flag, m material) → `PROD`; URL = `BASES[lang] + slug + "/"`. `BASES.de` is EMPTY (waiting for the user): German links fall back to English. `SHEET_URL` (published Google Sheet CSV) overrides PROD at runtime when set.
- **Calc tab** (`calc.js`, own scope, reads only `window.IPEX3D.getConfig()`): config card, Rc card (ported one-to-one from the IPEX Rc-waarde tool, 420 values verified identical; prefilled from the model: width/height/bracket counts per 50/90/180 class from article names via `bracketArts`), bill of materials, iframe to `CALC_URL=https://fassadeplanen.de/vertilock/` + postMessage bridge. Rc card is hidden when `rc:false` (B-only systems).
- Other features in the engine: WASD walk mode (perspective camera), hover ring/card (touch: long press), hide/isolate, explode slider, step slider, play/pause/prev/next/speed, highlight of screws that miss their target (B008), draft note under the title while `status:'draft'`.

## 4. Done so far (short)
Viewer from a first GLB; B008 build order from the IPEX videos; animation engine; hover cards; walk mode; textures; NL/EN/DE; Rc calculator tab; Odoo data into the workbook and the viewer; multi-system engine with shape library (geometry 7.4 MB → 0.4 MB); systems C088, B019, B021 added; M1 fixes (C088 order, screws, wall on the right).

## 5. Facts and decisions
**User decisions.** Wall/substructure on the right, build out to the left, for all systems. Metal looks may stay subtle; panels may have a colour and a light texture. Do not hide misaligned screws: show them (highlight option). Build orders for new systems are drafts until the user/engineer approves (draft note is shown). B008 order will be reviewed with the user later.
**Regroup recipe (screws).** In some files the tree groups many screws in one node. Fix on the data: for parts whose name matches `kop|draadstuk|boorpunt|point-deployed|schacht|huls` (not "houten"), union-find parts whose world AABBs are within 1.5 mm; set `g=300000+cluster`. Done for C088 (18 screws×3, 9 plugs×5, 18 two-part 0835 screws) and verified. B019 is already 3 parts per screw. **B021 still needs it (96 screws×3).** Code: `prepared/edit_B019_B021_prepared.py` (function `regroup`).
**Systems.**
- B008-005S00-1: dep=0, up=2; wall thickened to 160 mm; 33 panel cells; 20 of 52 0310 screws sit in 0270 slots (pitch 440 mm) that do not reach the 0251 verticals (pitch 600 mm): a CAD error, see `data/model_check_0310.csv`. Steps (11): wall, drill, 0234+0290, plug+0358, 0286+0725, insulation, 0251 (+0310 on verticals), 0270, 0310 (slots), clamps 0601/0604/0605/0877, panels (+212-1).
- C088-001S00-0 (timber battens on stainless brackets): dep=1, up=2; wall y −60..36 mm, insulation 36..96 mm; steps (11): wall, drill, isolator 0234, bracket 0268, square pressure plate (C036-001M01), KTS plug, insulation, U-adapter 0873, 0310 (adapter to bracket), timber battens, 0835 (battens to adapter). The Draagstructuur calculator (timber battens) belongs to this system, not ported.
- B019-001S00-1 (invisible fixing of extruded ceramic tiles): dep=1, up=2 (2.7 m vertical); parts: `Classic26x300_L+200` ×27 (role panel), 0710 ×3 hook profiles, 0834 (81×81 mm, 358 primitives; user: corner hook profile, "modified 0710"), 0716 ×2, 0633, `Part2^B019` and `Copy of Part2^B019` (user: the 4 blocks are TIMBER BATTENS), 72 screws whose names lack the article ("Draadstuk 310-ø4,8", "Kop Zeskant", "Boorpunt Type 1": mapped to 0310 by `artRules`).
- B021-101 (invisible cassette hook system): dep=1, up=2 but currently upside down: needs `sg:-1`; 4 hook profiles `0710-TM200 toepassingsmodel`, 18 cassettes `TM200x400` (role panel), 96 screws 0310 (they fix the hook profiles; located behind them).
- C108-001S00-0 (8.8 m, 1.6 M triangles) and C043-002S00-0 (whole building shell, 2.5 M triangles): converted never; too heavy: trim to a section first.
**Website/Odoo.** 303 articles + 36 systems (B001…B022, C033…C108; lowercase `c039,c042,c043,c088` typo), exports NL/COM/DE matched by article number (not column order). Quirks: headers `Poerdercoat toepasbaar` (typo), two `Naam` columns (first = 0101-style number, second = name), blank rows, EN/DE export lists 0850 as 0649, article 0853 has product number 835, C108 and C039 both have 939, a `test` row. System numbers in the 900s are website-only (B010 = 910, slug b-010-0910). Article names: 0310 "Drillmate"/"Boorschroef", 0251 T-profile, 0286 extension plate (stainless), 0482 = nylon plug with special screw (= the KTS parts), 0270 horizontal carrier profile, 0268 stainless wall bracket, 0873 U-adapter, 0710 hook profile. Powder-coatable per website: 0310 yes; 0270, 0290, 0286, 0234, 0251, 0725, clamps no. Articles 0877, 0876, 0834 are not on the website.
**Videos** (B = fastening methods, C = construction principles; 20 analysed, captions in `data/video_knowledge.csv`; C037 damaged). Style the user liked: navy caption pill, close-ups, red laser lines for drill positions, hammer drill, see-through panel at the end, green slide-point marker. The B008 video does not show drilling/anchoring.
**Workbook** `data/ipex_viewer_base.xlsx`: sheets README, Settings (base URLs: DE empty), Products, Systems (`in_viewer` column), Variants, Steps (video captions to verify), Connections (B×C grid, mostly unknown), Interfaces, Lists. Rebuilding it from new Odoo exports means redoing the reader (quirks above).
**Rc tool facts.** NTA 8800:2024, ventilated façade, valid for wall 100–300 mm, insulation 100–300 mm, λ 0.021–0.035; thermal-bridge table for I-Façade anchors 50/90/180 mm; 3% rule; Rc = 1/Uc − Rsi − Rse0. Draagstructuur calculator issues: only 5 of 13 inputs affect results, capacities hard-coded, report says "gecontroleerd ✓" regardless: needs the engineer before use.
**3D file advice for the user.** GLB (glTF binary) with part names, one or few materials, under ~50,000 triangles, textures ≤ 1024 px. STEP AP214 from the SLDASM keeps the product tree. FBX/OBJ with 2048-px PBR sets (like the drill: 70,000 triangles, 212,000 vertices) are too heavy. EASM/SLDPRT cannot be read.

## 6. To do (one milestone at a time; wait for "go")
- **M2 B019** (spec agreed with the user): `kindRules` `^(Copy of )?Part2`→wood; steps: 1 timber battens (`nameRe ^(Copy of )?Part2`), 2 hook profiles `art 0710,0834` "also on the corner", 3 `art 0310` fix hook profiles to battens, 4 tiles (`role panel`), 5 clamp profiles `art 0716,0633` "they press against the tiles"; `fin`: tiles hang in the hooks and are held by the pressure of the clamp profiles; `panelFinish ceramic`, `panelColor 0xb06a4c`, `hang true` (needs the engine change below), `hero ['0710']`. The user finds this model hard to read because of the corner: if the default view is still unclear, set `dirs` so the corner is seen diagonally. Confirm with the user that the clamp profiles are 0716 and 0633.
- **M3 B021**: `sg:-1`, regroup screws (96×3), `hang`, `panelColor 0x3f6f7d`, `panelFinish hpl`; check that hooks point up and panels drop onto them.
- **Engine changes needed for M2/M3** (all written in `prepared/edit_B019_B021_prepared.py`): `SG=D.sg||1` and `ori=(D.sg===-1?2:0)`; in unit setup `un.hang=!!(D.hang&&a0.panel);un.lift=0`; in `evalAt` the two-phase hang motion (come in until p=.72, then drop `.045 m` along up) and `un.off.addScaledVector(upv(),un.lift)`; panel finishes use `D.panelColor` and a new `GT.fine` subtle texture.
- **M4**: review the B008 build order with the user (they will walk through it).
- **M5 drill model**: parked. Ask for a lighter GLB; otherwise keep the procedural drill.
- **M6**: German base URL → `BASES.de` in engine.js and `Settings!B4` in the workbook; publish the sheet as CSV and set `SHEET_URL`.
- **M7**: C108, C043 trimmed; more systems from new GLBs (use `src/convert`). **M8**: mix and match B+C via the Interfaces sheet (first test: C034 + B002; C034's substructure is inside B008-005; B002 3D missing). **M9**: Draagstructuur calculator for C088 after engineer review. Systems without 3D: generate from loose parts + videos.

## 7. Known issues
B019/B021 camera framing on tall slim models is weak; B019's two `Part2` parts have no meaningful names in CAD; step orders of new systems are drafts; DE texts for captions and UI are my translations (need native review); the visibility pass assumes the wall is excluded; the artifact preview blocks external frames and sheet fetches (they work on the real site).
