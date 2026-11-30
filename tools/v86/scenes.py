"""Magaluf 2012 (Version 86): every place is one screen, one Meshy painting (tools/v86/img/<name>.webp, 1376x768), fitted
exactly as Orpington 2001's are (tools/v73/scenes.py): the row where the painting's walls meet the ground ("base") lands on
the scene's FT. Writes web/bg/mag/<scene>.png at 480x270. python3 tools/v86/scenes.py [--check]
Keep FT/FB in step with MAG_SCENES in tools/v86/mag2012.js."""
import os, sys
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'v73'))
from scenes import fit  # noqa: E402
OUT = os.path.join(ROOT, 'web', 'bg', 'mag'); os.makedirs(OUT, exist_ok=True)
# scene: (painting, base row, FT, FB) in game units (the world is 960x540 units, 2 a pixel)
SCENES = {
    'arrive': ('inn_arrive', 515, 390, 520), 'pool': ('inn_pool', 548, 392, 496),
    'top': ('strip_top', 600, 404, 516), 'mid': ('strip_mid', 596, 404, 516), 'low': ('strip_low', 596, 404, 516), 'club': ('strip_club', 586, 404, 516),
    'bar': ('kelly_bar', 506, 380, 516), 'taxi': ('taxi_rank', 592, 404, 520),
    'poolnight': ('inn_pool_night', 560, 400, 500), 'walkway': ('inn_walkway', 548, 392, 432), 'roof': ('inn_roof', 482, 344, 520),
}
if __name__ == '__main__':
    for k, (name, base, ft, fb) in SCENES.items():
        im = fit(Image.open(os.path.join(HERE, 'img', name + '.webp')).convert('RGB'), base, ft, 0)
        im.save(os.path.join(OUT, k + '.png'), optimize=True)
        if '--check' in sys.argv:
            c = im.resize((960, 540), Image.NEAREST); d = ImageDraw.Draw(c)
            d.line([(0, ft), (960, ft)], fill=(0, 255, 0), width=2); d.line([(0, fb), (960, fb)], fill=(255, 0, 0), width=2)
            c.save('/tmp/mw/check_' + k + '.png')
    print('mag scenes', list(SCENES))
