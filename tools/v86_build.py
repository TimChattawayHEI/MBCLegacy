"""Version 86: Magaluf 2012, first slice (CHECK-IN and SCHOOL DISCO). Patches web/index.html and tools/title3d/title3d.js in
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
     "  if (w.boss === 'inspector' || w.boss === 'lenny' || w.boss === 'jeweller' || w.boss === 'mick' || w.boss === 'mrep' || w.boss === 'mhead') {   // Version 86: the Rep, the Headmaster"),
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
    ('thumbs', "pegnine: 'meshy/pegnine_0', ramsden: 'meshy/ramsden_0' };",
     "pegnine: 'meshy/pegnine_0', ramsden: 'meshy/ramsden_0', mag_check: 'mag/pool', mag_strip: 'mag/top' };"),
    ('chapter sub', "nightlife: 'Up town', carpdiem: 'The fishery'", "nightlife: 'Up town', mag2012: 'The stag do', carpdiem: 'The fishery'"),
    ('new tag', "fresh = !lk && c.id === 'orp2001' && !c.keys.some(k => RK[k]);", "fresh = !lk && (c.id === 'orp2001' || c.id === 'mag2012') && !c.keys.some(k => RK[k]);"),
]


def swap(s, label, old, new, where):
    if new in s: return s
    if s.count(old) != 1: sys.exit(f'v86_build: could not find the {label} in {where} (found {s.count(old)})')
    return s.replace(old, new)


s = read(PAGE)
for label, old, new in SWAPS:
    s = swap(s, label, old, new, 'the page')
if ROUTE_OPTS[1] not in s:
    if s.count(ROUTE_OPTS[0]) != 2: sys.exit('v86_build: route picker lists not found')
    s = s.replace(ROUTE_OPTS[0], ROUTE_OPTS[1])
for label, old, new in T3_SWAPS + PAGE_ONLY: s = swap(s, label, old, new, 'the page')

start, end = '// V86 js start', '// V86 js end'
block = start + '\n' + read(os.path.join(ROOT, 'tools', 'v86', 'mag2012.js')).rstrip('\n') + '\n' + end + '\n'
if start in s: a = s.index(start); b = s.index(end) + len(end) + 1; s = s[:a] + block + s[b:]
else: k = s.index('// V72 js end\n') + len('// V72 js end\n'); s = s[:k] + block + s[k:]
open(PAGE, 'w', encoding='utf-8').write(s)

t = read(T3)
for label, old, new in T3_SWAPS: t = swap(t, label, old, new, 'title3d.js')
open(T3, 'w', encoding='utf-8').write(t)
print('v86_build: web/index.html and tools/title3d/title3d.js updated')
