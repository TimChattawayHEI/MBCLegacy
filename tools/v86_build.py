"""Version 86: Magaluf 2012 (Version 87: all six stages, scrolling). Patches web/index.html and tools/title3d/title3d.js in
place, from the repo root: python3 tools/v86_build.py. Safe to run again; like V66 onwards it doesn't re-run earlier builds.

Run first (also re-runnable): python3 tools/v85/foe_sheet.py <the m* kinds> ; python3 tools/v85_foes_build.py (the sheets),
python3 tools/v86/scenes.py (the backdrops), python3 tools/v86/comics.py (the comic panels).

- tools/v86/mag2012.js goes in between `// V86 js start` and `// V86 js end`, right after the V72 (Orpington) block.
- Hooks: updateMag each frame, magEvent for the scripted waves, magBg for the backdrop, magDrawFore over the fight, the
  Rep and the Headmaster as bosses like Mick.
- The chapter sits between Nightlife 2006 and Carp Diem: chapterOf, the start labels, the route picker, the 3D chapters,
  the stage pictures and the NEW tag.
"""
import os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGE = os.path.join(ROOT, 'web', 'index.html'); T3 = os.path.join(ROOT, 'tools', 'title3d', 'title3d.js')
read = lambda p: open(p, encoding='utf-8').read()

SWAPS = [
    ('per-frame hook', "  try { updateOrp(dt); } catch (e) { glitch('orp2001', e); }   // Version 72\n",
     "  try { updateOrp(dt); } catch (e) { glitch('orp2001', e); }   // Version 72\n  try { updateMag(dt); } catch (e) { glitch('mag2012', e); }   // Version 86\n"),
    ('events', "  if (elbaEvent(ev) || nlEvent(ev) || orpEvent(ev)) return;", "  if (elbaEvent(ev) || nlEvent(ev) || orpEvent(ev) || magEvent(ev)) return;   // Version 86: magEvent"),
    ('bosses', "  if (w.boss === 'inspector' || w.boss === 'lenny' || w.boss === 'jeweller' || w.boss === 'mick') {",
     "  if (w.boss === 'inspector' || w.boss === 'lenny' || w.boss === 'jeweller' || w.boss === 'mick' || w.boss === 'mrep' || w.boss === 'mhead' || w.boss === 'mmc' || w.boss === 'mseb' || w.boss === 'msecboss') {   // Version 86: the Rep, the Headmaster; Version 87: MC Ego, Seb, the Head of Security"),
    ('backdrop', "  if (orpBg()) return;   // Version 73: Orpington 2001's places\n",
     "  if (magBg()) return;   // Version 86: Magaluf 2012's places\n  if (orpBg()) return;   // Version 73: Orpington 2001's places\n"),
    ('fore draw', "  orpDrawFore();   // Version 72\n", "  orpDrawFore();   // Version 72\n  magDrawFore();   // Version 86\n"),
    ('chapterOf', "i >= ROUTE.indexOf('arrival') ? 'carpdiem' : i >= ROUTE.indexOf('nl_station')",
     "i >= ROUTE.indexOf('arrival') ? 'carpdiem' : ROUTE.includes('mag_check') && i >= ROUTE.indexOf('mag_check') ? 'mag2012' : i >= ROUTE.indexOf('nl_station')"),
    ('label', "nightlife: 'NIGHTLIFE 2006', carpdiem: 'CARP DIEM', ramsden: 'RAMSDEN' })[start]",
     "nightlife: 'NIGHTLIFE 2006', mag2012: 'MAGALUF 2012', carpdiem: 'CARP DIEM', ramsden: 'RAMSDEN' })[start]"),
    ('route start', "nightlife: 'nl_station', carpdiem: 'arrival', fishery: 'arrival' }[start];",
     "nightlife: 'nl_station', mag2012: 'mag_check', carpdiem: 'arrival', fishery: 'arrival' }[start];"),
]
# Version 87: lines as Version 86 wrote them, and what they are now (the split stories' bosses; the stage pictures from the
# scrolling backdrops)
UPGRADES = [
    ("w.boss === 'mrep' || w.boss === 'mhead') {   // Version 86: the Rep, the Headmaster",
     "w.boss === 'mrep' || w.boss === 'mhead' || w.boss === 'mmc' || w.boss === 'mseb' || w.boss === 'msecboss') {   // Version 86: the Rep, the Headmaster; Version 87: MC Ego, Seb, the Head of Security"),
    ("pegnine: 'meshy/pegnine_0', ramsden: 'meshy/ramsden_0', mag_check: 'mag/pool', mag_strip: 'mag/top' };",
     "pegnine: 'meshy/pegnine_0', ramsden: 'meshy/ramsden_0', mag_check: 'meshy/mag_check_2', mag_strip: 'meshy/mag_strip_0', mag_kelly: 'meshy/mag_kelly_0', mag_tim: 'meshy/mag_tim_1', mag_seb: 'meshy/mag_seb_3', mag_roof: 'meshy/mag_roof_0' };"),
]
ROUTE_OPTS = ("['1999', 'orp2001', 'elba', 'nightlife', 'carpdiem', 'ramsden'] : ['1999', 'orp2001', 'elba', 'nightlife', 'carpdiem']",
              "['1999', 'orp2001', 'elba', 'nightlife', 'mag2012', 'carpdiem', 'ramsden'] : ['1999', 'orp2001', 'elba', 'nightlife', 'mag2012', 'carpdiem']")
T3_SWAPS = [
    ('3D indexes', "iN = ROUTE.indexOf('nl_station'), iC = ROUTE.indexOf('arrival');",
     "iN = ROUTE.indexOf('nl_station'), iM = ROUTE.indexOf('mag_check'), iC = ROUTE.indexOf('arrival');"),
    ('3D chapter', "    { id: 'nightlife', name: 'NIGHTLIFE 2006', keys: ROUTE.slice(iN, iC),",
     "    { id: 'nightlife', name: 'NIGHTLIFE 2006', keys: ROUTE.slice(iN, iM),"),
    ('3D magaluf', "light: [1.15, 0.85, 1.05] } },\n",
     "light: [1.15, 0.85, 1.05] } },\n    { id: 'mag2012', name: 'MAGALUF 2012', keys: ROUTE.slice(iM, iC), mood: { world: [1.08, 0.92, 1.05], sky: [0.95, 0.8, 1.15], fog: 0x2a0a3a, light: [1.2, 0.9, 1.0] } },\n"),
]
PAGE_ONLY = [
    # Version 90: the Magaluf cabinets (tools/v90/cabinets.js) in the pub's lists, and a wider room for them
    ('pub width', "const PUB_W = 3300, PUB_FLOOR = 400;", "const PUB_W = 3640, PUB_FLOOR = 400;   /* Version 90: 3300 until the Magaluf cabinets */"),
    ('pub games', "const PUB_GAMES = ['darts', 'fruit', 'pens', 'golf', 'awake', 'kiss', 'kebab', 'snake'];", "const PUB_GAMES = ['darts', 'fruit', 'pens', 'golf', 'awake', 'kiss', 'kebab', 'snake', 'taxi', 'mc'];"),
    ('pub chalkboards', "  for (const id of ['darts', 'fruit', 'pens', 'golf', 'awake', 'kiss', 'kebab', 'snake']) { const c = pubChalkX(id)", "  for (const id of ['darts', 'fruit', 'pens', 'golf', 'awake', 'kiss', 'kebab', 'snake', 'taxi', 'mc']) { const c = pubChalkX(id)"),
    ('pub chalk text', "  for (const id of ['darts', 'fruit', 'pens', 'golf', 'awake', 'kiss', 'kebab', 'snake']) pubChalkText(id);", "  for (const id of ['darts', 'fruit', 'pens', 'golf', 'awake', 'kiss', 'kebab', 'snake', 'taxi', 'mc']) pubChalkText(id);"),
    ('pub cabinets', "  for (const id of ['pens', 'golf', 'awake', 'kiss', 'kebab', 'snake']) {\n    const o = PUB_OBJ.find(o => o.id === id); if (!cab) break;", "  for (const id of ['pens', 'golf', 'awake', 'kiss', 'kebab', 'snake', 'taxi', 'mc']) {\n    const o = PUB_OBJ.find(o => o.id === id); if (!cab) break;"),
    ('pub marquees', "  for (const id of ['pens', 'golf', 'awake', 'kiss', 'kebab', 'snake']) {\n    const o = PUB_OBJ.find(o => o.id === id), x = o.x - cx;", "  for (const id of ['pens', 'golf', 'awake', 'kiss', 'kebab', 'snake', 'taxi', 'mc']) {\n    const o = PUB_OBJ.find(o => o.id === id), x = o.x - cx;"),
    ('outfit row', "    { id: 'light', label: 'LIGHTING', val: settings.light === 'low' ? 'LOW' : 'FULL' },\n  ].filter(r => (!r.touch || touchUI || (r.id === 'buzz' && canBuzz())) && (!r.voice || voxCan()));",
     "    { id: 'light', label: 'LIGHTING', val: settings.light === 'low' ? 'LOW' : 'FULL' },\n"
     "    { id: 'outfit', label: 'OUTFIT', val: settings.outfit === 'uniform' ? 'SCHOOL UNIFORM' : 'USUAL', unl: true },   // Version 88: unlocked by finishing Magaluf 2012\n"
     "  ].filter(r => (!r.touch || touchUI || (r.id === 'buzz' && canBuzz())) && (!r.voice || voxCan()) && (!r.unl || settings.magUniform));"),
    ('outfit set', "  else if (id === 'light') settings.light = settings.light === 'low' ? 'full' : 'low';\n  saveSettings();",
     "  else if (id === 'light') settings.light = settings.light === 'low' ? 'full' : 'low';\n"
     "  else if (id === 'outfit') settings.outfit = settings.outfit === 'uniform' ? 'usual' : 'uniform';   // Version 88\n  saveSettings();"),
    ('outfit weapons', "  if (wk && !worn && !e.spForm && !(isFoe && F.ownWeapon)",
     "  if (wk && !worn && (!e.spForm || e.spOutfit) && !(isFoe && F.ownWeapon)"),   # Version 88: a lad in his school uniform still holds his weapon
    ('magaluf sprite light', "  if (!tint && ST && ST.era === 2001 && mode !== 'title') orpLightSprite(e, sh, idx * m.cell, row[0] * m.cell, m.cell, -m.ax * k, -m.ay * k, m.cell * k, m.cell * k, dir);   // Version 77\n",
     "  if (!tint && ST && ST.era === 2001 && mode !== 'title') orpLightSprite(e, sh, idx * m.cell, row[0] * m.cell, m.cell, -m.ax * k, -m.ay * k, m.cell * k, m.cell * k, dir);   // Version 77\n"
     "  else if (!tint && ST && ST.era === 2012 && mode !== 'title') magLightSprite(e, sh, idx * m.cell, row[0] * m.cell, m.cell, -m.ax * k, -m.ay * k, m.cell * k, m.cell * k, dir);   // Version 88: Magaluf's neon\n"),
    ('thumbs', "pegnine: 'meshy/pegnine_0', ramsden: 'meshy/ramsden_0' };",
     "pegnine: 'meshy/pegnine_0', ramsden: 'meshy/ramsden_0', mag_check: 'meshy/mag_check_2', mag_strip: 'meshy/mag_strip_0', mag_kelly: 'meshy/mag_kelly_0', mag_tim: 'meshy/mag_tim_1', mag_seb: 'meshy/mag_seb_3', mag_roof: 'meshy/mag_roof_0' };"),
    ('chapter sub', "nightlife: 'Up town', carpdiem: 'The fishery'", "nightlife: 'Up town', mag2012: 'The stag do', carpdiem: 'The fishery'"),
    ('new tag', "fresh = !lk && c.id === 'orp2001' && !c.keys.some(k => RK[k]);", "fresh = !lk && (c.id === 'orp2001' || c.id === 'mag2012') && !c.keys.some(k => RK[k]);"),
]


def swap(s, label, old, new, where):
    if new in s: return s
    for o, n in UPGRADES:   # a page built by an earlier version of this script: bring its line up to date
        if n in new and s.count(o) == 1: return s.replace(o, n)
    if s.count(old) != 1: sys.exit(f'v86_build: could not find the {label} in {where} (found {s.count(old)})')
    return s.replace(old, new)


s = read(PAGE)
for label, old, new in SWAPS:
    s = swap(s, label, old, new, 'the page')
if ROUTE_OPTS[1] not in s:
    if s.count(ROUTE_OPTS[0]) != 2: sys.exit('v86_build: route picker lists not found')
    s = s.replace(ROUTE_OPTS[0], ROUTE_OPTS[1])
for label, old, new in T3_SWAPS + PAGE_ONLY: s = swap(s, label, old, new, 'the page')

# Version 87: the lads' sheets again (tools/v85/meta), so Tim in his pants (timpants) is in SPRITE_META and LAD_FRAMES
import json, re
META = os.path.join(ROOT, 'tools', 'v85', 'meta'); metas, frames = {}, {}
for lad in sorted(f[:-5] for f in os.listdir(META) if f.endswith('.json')):
    d = json.load(open(os.path.join(META, lad + '.json'))); metas[lad] = d['meta']; F = d['frames']; F['deep'] = 1; frames[lad] = F
lads = ('/* v85 lads */ Object.assign(SPRITE_META, ' + json.dumps(metas, separators=(',', ':')) + ');\n'
        'for (const [k, v] of Object.entries(' + json.dumps(frames, separators=(',', ':')) + ')) LAD_FRAMES[k] = Object.assign({}, LAD_FRAMES[k] || {}, v);\n'
        'if (typeof V85_FIX === "function") V85_FIX();\n/* v85 lads end */')
if '/* v85 lads */' not in s: sys.exit('v86_build: the v85 lads block is missing (run tools/v85_build.py first)')
s = re.sub(r'/\* v85 lads \*/.*?/\* v85 lads end \*/', lambda m: lads, s, flags=re.S)

start, end = '// V86 js start', '// V86 js end'
# Version 88: the lights read off the paintings (tools/v86/lights.py) go in as MAG_LIGHT_AUTO, and the lighting after the chapter
auto = 'const MAG_LIGHT_AUTO = ' + json.dumps(json.load(open(os.path.join(ROOT, 'tools', 'v86', 'lights.json'))), separators=(',', ':')) + ';   // tools/v86/lights.py\n'
block = (start + '\n' + auto + read(os.path.join(ROOT, 'tools', 'v86', 'mag2012.js')).rstrip('\n') + '\n'
         + read(os.path.join(ROOT, 'tools', 'v86', 'maglight.js')).rstrip('\n') + '\n'
         + read(os.path.join(ROOT, 'tools', 'v89', 'alive.js')).rstrip('\n') + '\n'
         + read(os.path.join(ROOT, 'tools', 'v90', 'cabinets.js')).rstrip('\n') + '\n'
         + read(os.path.join(ROOT, 'tools', 'v91', 'endings.js')).rstrip('\n') + '\n' + end + '\n')   # Version 91: the ending pages   # Version 90: the taxi rank and MC clash cabinets   # Version 89: the Magaluf stages' moving scenery
if start in s: a = s.index(start); b = s.index(end) + len(end) + 1; s = s[:a] + block + s[b:]
else: k = s.index('// V72 js end\n') + len('// V72 js end\n'); s = s[:k] + block + s[k:]
open(PAGE, 'w', encoding='utf-8').write(s)

t = read(T3)
for label, old, new in T3_SWAPS: t = swap(t, label, old, new, 'title3d.js')
open(T3, 'w', encoding='utf-8').write(t)
print('v86_build: web/index.html and tools/title3d/title3d.js updated')
