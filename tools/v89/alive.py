"""Version 89: the Magaluf stages' moving scenery (the game's ALIVE system, Version 85), found in the finished backdrops.
python3 tools/v89/alive.py  ->  tools/v89/alive.js (patched into the page by tools/v86_build.py)

Tim's feedback: "even the old Orpington levels seem more alive, puddles, rain". The Magaluf stages had no ALIVE entries
at all. From each stage's tiles (web/bg/meshy/<stage>_<n>.png, 1 pixel = 2 game units):
- bulbs: the fairy lights and bulb borders, small bright saturated dots above the ground line, each twinkling on its own
- drips: rings spreading on the wet pavement (the night streets and the roof), at the puddles (dark, reflective patches
  a little bluer than the pavement round them), or spread along it where none are found
- plus a few placed by hand: gulls over the pool and the sea, a cat and the town's windows on the roof, a rat by Tim's bins
"""
import json, os
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
BG = os.path.join(ROOT, 'web', 'bg', 'meshy'); CFG = json.load(open(os.path.join(ROOT, 'tools', 'v64', 'stages.json')))
rng = np.random.default_rng(89)

def load(st):
    tiles = []; n = 0
    while os.path.exists(os.path.join(BG, f'{st}_{n}.png')): tiles.append(Image.open(os.path.join(BG, f'{st}_{n}.png')).convert('RGB')); n += 1
    w = sum(t.width for t in tiles); out = Image.new('RGB', (w, 270)); x = 0
    for t in tiles: out.paste(t, (x, 0)); x += t.width
    return np.asarray(out, np.float32)

def bulbs(a, ft, cap=150):
    """small bright, saturated points above the ground (fairy lights, bulb borders): local maxima brighter than round them"""
    hi = ft // 2 - 4
    lum = a[:hi].mean(2); sat = a[:hi].max(2) - a[:hi].min(2)
    pad = np.pad(lum, 3, mode='edge'); loc = np.zeros_like(lum)
    for dy in range(-3, 4):
        for dx in range(-3, 4):
            if dx or dy: loc = np.maximum(loc, pad[3 + dy:3 + dy + lum.shape[0], 3 + dx:3 + dx + lum.shape[1]])
    ring = np.zeros_like(lum)   # the mean 3 pixels away: a bulb stands out from it
    for dy, dx in ((-3, 0), (3, 0), (0, -3), (0, 3)): ring += pad[3 + dy:3 + dy + lum.shape[0], 3 + dx:3 + dx + lum.shape[1]] / 4
    ys, xs = np.nonzero((lum >= loc) & (lum > 150) & (sat > 60) & (lum - ring > 45))
    pts = sorted(zip(xs.tolist(), ys.tolist()), key=lambda p: -lum[p[1], p[0]])
    out = []
    for x, y in pts:
        if any(abs(x - q[0]) < 6 and abs(y - q[1]) < 4 for q in out): continue
        out.append((x, y))
        if len(out) >= cap: break
    res = []
    for x, y in out:
        c = a[y, x]; c = c / max(1, c.max()) * 255
        res.append([int(x * 2), int(y * 2), '#%02x%02x%02x' % tuple(int(v) for v in c)])
    return sorted(res)

def drips(a, ft, n=14):
    """rings on the puddles: patches of the ground darker and bluer than the pavement either side of them"""
    g = a[ft // 2 + 4:]; lum = g.mean(2); blue = g[:, :, 2] - g[:, :, 0]
    k = 25; pad = np.pad(lum, ((0, 0), (k, k)), mode='edge'); cs = np.cumsum(pad, 1)
    local = (cs[:, 2 * k:] - cs[:, :-2 * k]) / (2 * k)
    score = (blue - blue.mean()) * 0.6 + (local[:, :lum.shape[1]] - lum) * 0.4
    out = []
    order = np.argsort(score, axis=None)[::-1]
    for idx in order[:6000]:
        y, x = divmod(int(idx), lum.shape[1])
        if any(abs(x - q[0]) < 60 for q in out): continue
        out.append((x, y))
        if len(out) >= n: break
    return [[int(x * 2), int((y + ft // 2 + 4) * 2), int(26 + rng.integers(0, 16))] for x, y in sorted(out)]

STAGES = {
    'mag_strip': {'bulbs': 150, 'drips': 16},
    'mag_tim': {'bulbs': 130, 'drips': 14, 'extra': {'anims': [{'k': 'rat', 'x': 230, 'y': 360, 'fps': 6, 'sc': 0.45}]}},
    'mag_seb': {'bulbs': 130, 'drips': 14},
    'mag_kelly': {'bulbs': 110},
    'mag_roof': {'bulbs': 120, 'drips': 8, 'extra': {'city': [[0, 3100, 150, 230, 40, '#ffd27a']], 'blink': [[1960, 70, '#ff2a2a', 1.6]],
                  'anims': [{'k': 'cat', 'x': 2600, 'y': 300, 'fps': 5, 'sc': 0.5}],
                  'walks': [{'k': 'gull_fly', 'x0': -100, 'x1': 3200, 'y': 90, 'fps': 8, 'sc': 0.4, 'every': 24, 'dur': 16, 'back': True, 'bob': 5}]}},
    'mag_check': {'bulbs': 0, 'extra': {'glint': [[1950, 3100, 440, 540, 40]],
                  'walks': [{'k': 'gull_fly', 'x0': -100, 'x1': 1800, 'y': 110, 'fps': 9, 'sc': 0.5, 'every': 15, 'dur': 11, 'back': True, 'bob': 8},
                            {'k': 'gull_fly', 'x0': 1400, 'x1': 3200, 'y': 70, 'fps': 8, 'sc': 0.4, 'every': 19, 'dur': 12, 'back': True, 'bob': 6}],
                  'anims': [{'k': 'pigeon_peck', 'x': 700, 'y': 400, 'fps': 6, 'sc': 0.4}]}},
}

lines = ['// Version 89 (tools/v89/alive.py): the Magaluf stages\' moving scenery, found in the finished backdrops']
for st, o in STAGES.items():
    a = load(st); ft = CFG[st]['ft']; A = {}
    if o.get('bulbs'): A['bulbs'] = bulbs(a, ft, o['bulbs'])
    if o.get('drips'): A['drips'] = drips(a, ft, o['drips'])
    A.update(o.get('extra', {}))
    lines.append('ALIVE.%s = %s;' % (st, json.dumps(A, separators=(',', ':'))))
    print(st, {k: len(v) for k, v in A.items()})
# ALIVE is declared further down the page than the Magaluf block, so the entries are filled in once the page has loaded
open(os.path.join(HERE, 'alive.js'), 'w').write(lines[0] + '\nsetTimeout(() => {\n' + '\n'.join('  ' + l for l in lines[1:]) + '\n}, 0);\n')
