"""Version 88: repaint a join from scratch.  python3 tools/v88/meshy_band.py <stage> <x> <name> ["what goes there"]

tools/v64/meshy_seam.py hands Meshy the join as it is and asks it to hide it, and Meshy mostly gives the picture back
unchanged (cut and all). This blanks the middle of the 1376 pixels around raw x (a 560 pixel grey band, the join in the
middle of it) so Meshy has to paint the join afresh, carrying the left part on into the right. Saves
tools/v64/img/<stage>/<name>.webp; list it in the stage's "patches" as [x, "<name>", "band"] (meshy_bg.py pastes just
the band back, fading over 40 pixels either side)."""
import os, subprocess, sys, importlib.util
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); V64 = os.path.join(ROOT, 'tools', 'v64')
WORK = os.environ.get('MESHY_WORK', '/tmp/meshy_work')
BAND = int(os.environ.get('BAND', 280))   # half the grey band
stage, x, name = sys.argv[1], int(sys.argv[2]), sys.argv[3]; what = sys.argv[4] if len(sys.argv) > 4 else ''
spec = importlib.util.spec_from_file_location('mb', os.path.join(V64, 'meshy_bg.py')); mb = importlib.util.module_from_spec(spec)
argv = sys.argv; sys.argv = [argv[0], '--none']; spec.loader.exec_module(mb); sys.argv = argv
c = dict(mb.CFG[stage]); c['patches'] = [p for p in c.get('patches', []) if p[0] != x]   # this join as it was stitched
strip = mb.patch(mb.stitch(stage, c['panels']), stage, c)
crop = strip.crop((x - 688, 0, x + 688, 768)).convert('RGB')
crop.paste((128, 128, 128), (688 - BAND, 0, 688 + BAND, 768))
D = os.path.join(WORK, stage); os.makedirs(D, exist_ok=True)
cp = os.path.join(D, name + '_crop.png'); crop.save(cp)
prompt = ("This is a pixel art background for a side-scrolling beat 'em up game with a flat grey band down the middle that is still to be painted, top to bottom. "
          "Keep the painted left and right parts exactly as they are, pixel for pixel, and paint the grey band so the left part carries on into the right part as one continuous scene: "
          "every building, wall, roof line, kerb, road marking, pavement line, floor pattern and the sky continuing smoothly across, at the same height and in the same perspective, "
          "in exactly the same pixel art style, pixel size, lighting and colours. The ground line stays at the same height all the way across. " + what +
          " No people, no cars, no new text, and nothing grey left.")
subprocess.run([sys.executable, os.path.join(V64, 'meshy_free.py'), stage, name, prompt, cp], check=True)
Image.open(os.path.join(D, name + '_raw.png')).save(os.path.join(V64, 'img', stage, name + '.webp'), quality=94, method=6)
