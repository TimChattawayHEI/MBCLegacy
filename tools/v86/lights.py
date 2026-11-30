"""Version 88: the Magaluf lights, read off the painted stages.  python3 tools/v86/lights.py [stage ...]

For every night stage (the strip, Kelly's bars, the side street, the back road, the roof), the long backdrop
(web/bg/meshy/<stage>_<n>.png, put back together) is searched for what gives off light: neon (bright and saturated) and
lamps, lit windows and the moon (very bright). Only the part above the floor counts (the floor's painted light pools are
already in the picture). Each sign or lamp is one blob (letters of a sign joined up).

Out come:
- web/bg/meshy/<stage>_glow<g>.png, three glow layers at half the backdrop's pixel size, the blobs bloomed out in their own
  colours. The game adds them over the dimmed backdrop and moves each layer differently: 0 hums steadily (lamps, windows),
  1 buzzes (the odd neon sign drops out for a moment), 2 chases (neon pulsing, a wave running along the strip).
- tools/v86/lights.json: the bigger blobs as lights that fall on the fighters: x (game units along the stage), colour,
  reach, strength and layer. The build puts them in the page as MAG_LIGHT_AUTO.
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
MESHY = os.path.join(ROOT, 'web', 'bg', 'meshy')
CFG = json.load(open(os.path.join(ROOT, 'tools', 'v64', 'stages.json')))
NIGHT = ['mag_strip', 'mag_kelly', 'mag_tim', 'mag_seb', 'mag_roof']


def full(stage):
    tiles, n = [], 0
    while os.path.exists(os.path.join(MESHY, f'{stage}_{n}.png')):
        tiles.append(Image.open(os.path.join(MESHY, f'{stage}_{n}.png')).convert('RGB')); n += 1
    out = Image.new('RGB', (sum(t.width for t in tiles), 270)); x = 0
    for t in tiles: out.paste(t, (x, 0)); x += t.width
    return out


def stage_lights(stage):
    im = full(stage); a = np.asarray(im).astype(np.float32) / 255; H_, W_ = a.shape[:2]
    floor = CFG[stage]['ft'] // 2                      # native row where the floor starts
    mx, mn = a.max(-1), a.min(-1); sat = (mx - mn) / (mx + 1e-6)
    neon = (mx > 0.78) & (sat > 0.4); bright = mx > 0.93
    m = (neon | bright); m[floor + 2:] = False
    lab, n = ndimage.label(ndimage.binary_dilation(m, iterations=3))
    lab = lab * m
    layers = [np.zeros_like(a) for _ in range(3)]; lights = []
    rng = np.random.default_rng(sum(map(ord, stage)))
    for i, sl in enumerate(ndimage.find_objects(lab), 1):
        if sl is None: continue
        blob = lab[sl] == i; area = int(blob.sum())
        if area < 6: continue
        px = a[sl][blob]; col = px.mean(0); s = float((col.max() - col.min()) / (col.max() + 1e-6))
        c0 = col / max(col.max(), 1e-6)
        lamp = c0[0] > 0.85 and c0[1] > 0.68 and c0[2] < c0[1] and s < 0.62   # warm yellow: a street lamp or a window, not neon
        is_neon = s > 0.35 and not lamp
        if not is_neon and (sl[1].stop - sl[1].start > 60 or area > 500): continue   # a long white wall or roof edge, not a light
        g = 0 if not is_neon else (1 if rng.random() < 0.3 else 2)
        layers[g][sl] += a[sl] * blob[..., None] * (1.0 if is_neon else 0.5)   # white windows and lamps glow softer than neon
        if area >= 30:
            ys, xs = np.nonzero(blob); cx = (xs.mean() + sl[1].start) * 2
            c = col / max(col.max(), 1e-6)                # the light's colour at full brightness
            lights.append({'x': round(float(cx)), 'col': '#%02x%02x%02x' % tuple(int(v * 255) for v in c),
                           'r': int(np.clip(120 + np.sqrt(area) * 7, 140, 330)), 'a': round(float(np.clip(0.18 + area / 2400, 0.18, 0.5)), 2), 'g': g,
                           'top': int((sl[0].start + sl[0].stop) / 2 * 2)})
    os.makedirs(MESHY, exist_ok=True)
    for g, L in enumerate(layers):
        img = Image.fromarray((np.clip(L, 0, 1) * 255).astype(np.uint8))
        bloom = np.asarray(img.filter(ImageFilter.GaussianBlur(4))).astype(np.float32) * 2.2 + np.asarray(img.filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32) * 0.7
        out = Image.fromarray(np.clip(bloom, 0, 255).astype(np.uint8)).resize((W_ // 2, H_ // 2), Image.LANCZOS)
        out.save(os.path.join(MESHY, f'{stage}_glow{g}.png'), optimize=True)
    # lights closer together than 70 units become one (the strongest keeps its colour)
    lights.sort(key=lambda L: -L['a']); kept = []
    for L in lights:
        if all(abs(L['x'] - K['x']) > 70 for K in kept): kept.append(L)
    kept.sort(key=lambda L: L['x'])
    print(stage, im.size, 'blobs', n, 'lights', len(kept))
    return kept


if __name__ == '__main__':
    path = os.path.join(HERE, 'lights.json')
    data = json.load(open(path)) if os.path.exists(path) else {}
    for st in sys.argv[1:] or NIGHT: data[st] = stage_lights(st)
    json.dump(data, open(path, 'w'), indent=0)
