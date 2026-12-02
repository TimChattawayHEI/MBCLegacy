"""Version 89: a Magaluf stage repainted as one continuous scene.  python3 tools/v89/scene.py <stage> [--from k]

Tim's feedback on V88b: the joins were still terrible ("it should be one long scene like the original levels") and the
strip looked shut ("everything is closed, not a busy Magaluf strip with flashing lights and signs"). Patching joins
couldn't fix panels that were never painted to follow each other, so each stage is painted again, left to right:

- panel 0 is the stage's old first screen repainted busier (same layout and ground line, so the game's floors hold)
- every panel after it is a 1376x768 canvas whose LEFT HALF is the new picture so far and whose right half is the old
  backdrop at that place, heavily blurred (only a guide to where the ground, the pool, the taxi bay and so on go). Meshy
  keeps the left half and carries the scene on into the right half (half the panel to carry on from, not a quarter)
- each new panel is laid over the strip half a panel on, colour-matched row by row to the picture already there, and
  joined along the line down the overlap where the two differ least (image quilting); a panel whose join is still
  visible (the overlap came back too different) is painted again, up to three times, and the best kept

Saves tools/v64/img/<stage>/strip89.webp (the whole raw strip, 768 high); tools/v64/stages.json "strip": "strip89"
makes tools/v64/meshy_bg.py use it instead of the old panels and patches. Needs the Meshy CLI signed in.
"""
import json, os, subprocess, sys, importlib.util
import numpy as np
from PIL import Image, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); V64 = os.path.join(ROOT, 'tools', 'v64')
WORK = os.environ.get('MESHY_WORK', '/tmp/meshy_work'); PW, PH, STEP = 1376, 768, 688

NIGHT = ("It is a hot June night in Magaluf in 2012 and the place is heaving: every bar, club, shop and takeaway is OPEN, doors wide, "
         "brightly lit inside, with crowds of party-goers as dark silhouettes inside the bars and in the doorways, glowing neon signs in pink, blue, green and yellow, "
         "flashing bulb borders, strings of coloured party lights and bunting across the street, posters and drinks-offer boards, palm trees, "
         "and the paving slabs of the pavement clearly visible, damp, with a few scattered puddles that reflect the neon colours (a pavement, not a mirror). ")
STYLE = ("Detailed pixel art background for a side-scrolling beat 'em up game, side-on street-level camera, the same art style, pixel size, lighting and camera as the painted part. "
         "The bottom of the picture is the flat, wide, empty walkable ground with nobody standing on it. ")

def check_guide(g):
    """Check-in's pool half laid out side-on, so Meshy paints the pool as a straight band along the bottom (the game's
    floor there runs between raw rows 583 and 674, the knock-in edge is its bottom): sky, the hotel's white blocks,
    the terracotta terrace, the pool"""
    a = np.asarray(g.convert('RGB')).copy(); x0 = 2236
    a[:, x0:] = (120, 190, 240); a[150:525, x0:] = (235, 238, 245)
    for y in range(200, 520, 70): a[y:y + 14, x0:] = (70, 120, 200)   # balconies
    a[525:680, x0:] = (196, 110, 70); a[680:, x0:] = (60, 200, 225)
    return Image.fromarray(a)

SCENES = {
    'mag_check': {'n': 6, 'look': ("A sunny afternoon in Magaluf in June 2012, bright and busy: the INN aparthotel, white with blue balconies, towels and inflatables hanging over every balcony rail, "
                                   "holidaymakers' silhouettes on the balconies, beach balls, lilos, sun umbrellas, a pool bar with a straw roof, bunting, palm trees, hard sunlight and blue sky. "),
        'parts': ["The street in front of the INN aparthotel, the famous upside-down house across the road, palm trees, a souvenir shop with inflatables outside, the road and pavement along the bottom.",
                  "The street carries on along the front of the INN aparthotel: its entrance with a sign reading INN, scooters parked, a souvenir shop, palm trees.",
                  "Seen side-on: the street ends at the hotel's terracotta pool terrace, the pavement running straight onto it at the same level through a low white wall's open gate; the hotel's white blocks carry on behind. No road on the terrace.",
                  "Seen side-on, the camera looking straight at the hotel: the hotel pool terrace, rows of white sunbeds with towels and sun umbrellas, the hotel's white blocks with towels on the balconies behind; the pool is a long straight strip of turquoise water running left to right along the very bottom of the picture, its near edge parallel to the bottom edge, lilos floating in it. No road, no upside-down house.",
                  "Seen side-on: the pool terrace carries on, the pool bar with a straw roof and stools, a waterslide, more sunbeds and inflatables, the pool still a straight strip of water along the very bottom of the picture. No road, no upside-down house.",
                  "Seen side-on: the far end of the pool terrace, a stage for the pool games with a banner reading POOL OLYMPICS, palm trees, the pool still a straight strip of water along the very bottom of the picture. No road, no upside-down house."]},
    'mag_strip': {'n': 7, 'look': NIGHT, 'guide': True,
        'parts': ["The top of the party strip: SHOTZ bar with a pink neon sign and the PARADISE bar with a green neon sign, both open and packed, a shot bar counter, palm trees.",
                  "The strip carries on: THE LIONS DEN English pub, open and packed, union flags, and a souvenir shop full of inflatables and beach balls, open and lit.",
                  "A LIVE SPORTS BAR, open and packed, a big screen showing football, England flags, then a kebab, pizza and burger takeaway with a lit counter.",
                  "BUCKETS cocktail bar with a neon sign and a counter of plastic buckets with straws, open and packed, then a tattoo parlour with a neon sign.",
                  "THE ROO BAR with a pink neon kangaroo sign, open and packed, a karaoke bar with a neon KARAOKE sign, a pharmacy with a green neon cross.",
                  "New bars never seen before, all open: MARBELLA NIGHTS, VODKA REVOLUTION, THE OFFICE bar; neon signs, doormen in the doorways, flashing bulbs, drinks-offer boards. None of the bars already painted on the left appear again.",
                  "The bottom of the strip: ZODIAC nightclub, a huge lit entrance with spotlights sweeping the sky, a queue rope, neon, the sea dark at the end of the street. None of the bars already painted on the left appear again (no second PARADISE, no second SHOTZ, no second moon)."]},
    'mag_kelly': {'n': 6, 'look': ("INSIDE one long, cheesy, packed party bar in Magaluf at night in June 2012 (an interior: we are inside, there is no street and no outside wall anywhere): "
                                   "a light-up disco dance floor of coloured squares along the bottom, mirror balls and coloured spotlights hanging from the ceiling, neon beer signs, "
                                   "a long bar counter with bottle shelves lit from behind, crowds of dancing people as dark silhouettes behind the counter and along the back wall. "),
        'parts': ["The bar's interior: the long bar counter with lit bottle shelves, beer taps, neon signs reading HAPPY HOUR and ESTRELLA, the dance floor along the bottom.",
                  "Inside, the bar counter carries on, bottle shelves lit from behind, crowd silhouettes at the bar, the dance floor along the bottom.",
                  "Inside, the middle of the bar: a DJ booth with speakers and lights, mirror balls, crowd silhouettes dancing at the back, the dance floor along the bottom.",
                  "Inside, a big window in the back wall shows the neon street outside through the glass; the bar counter carries on beside it.",
                  "Inside, booths with red seats along the back wall, a neon STAR sign, crowd silhouettes, the dance floor along the bottom.",
                  "Inside, the far end: a small stage with a microphone stand and speakers, a neon sign reading STAGE and LIVE MUSIC, the dance floor along the bottom."]},
    'mag_tim': {'n': 6, 'look': NIGHT.replace('It is a hot June night', 'It is two in the morning on a hot June night') ,
        'parts': ["A side street off the strip: SHOTZ BAR still open with neon, a souvenir shop with its lights on, white apartment blocks with balconies above, party lights strung across.",
                  "The side street carries on: a late-night kebab shop with a lit counter, a DISCO INFERNO bar with neon and flashing lights, a crowd in its doorway, balconies above.",
                  "The street opens out: a 24-hour shop, a bar with a neon sign, palm trees and street lamps, the seafront promenade starting.",
                  "The seafront road at night, seen side-on: the road runs straight across the picture from left to right, parallel to the bottom edge, just behind the pavement; palm trees, ornate street lamps, a CAR HIRE office lit up, the dark sea behind with lights on the water.",
                  "Seen side-on: the taxi rank on the seafront, a blue TAXI sign on a pole, a bus shelter, palm trees and street lamps, the road running straight across the picture left to right just behind the pavement, a TAXI bay marked on it.",
                  "Seen side-on: the seafront carries on, a 24 HR SUPERMARKET lit up, palm trees, street lamps, the road running straight across left to right behind the pavement."]},
    'mag_seb': {'n': 6, 'look': NIGHT.replace('It is a hot June night', 'It is three in the morning on a hot June night').replace('the place is heaving', 'the party is still going'),
        'parts': ["Climbing back up the strip at 3am: a kebab shop and a pizza place open and lit, a bar with neon still going, party lights strung across, street lamps.",
                  "Up the hill: a bar with its doors open and music spilling out, a pharmacy with a green neon cross, a bench and a bus stop, palm trees.",
                  "A late bar with a neon sign and a few people in the doorway, a souvenir shop with its shutter half up and its lights on, street lamps.",
                  "The street climbs on: a 24-hour shop lit up, palm trees, white apartment blocks with balconies, lights on in some windows.",
                  "Near the top of the hill: a cafe with chairs stacked, a bar still open, palm trees, street lamps.",
                  "The top of the hill: the INN aparthotel's entrance lit up with its sign reading INN, the upside-down house lit in colour across the road."]},
    'mag_roof': {'n': 6, 'look': ("Four in the morning on the flat roofs of a Magaluf aparthotel in June 2012: deep blue night sky with stars, the town's lights and neon glowing below and behind, "
                                  "dark hills behind. On the roofs: water tanks, air-conditioning units, satellite dishes, washing lines with towels, strings of fairy lights along the parapets, "
                                  "roof doors with a light over them; the roof surface is worn tar paper and concrete with patches, drain grates, puddles and cigarette ends. "),
        'parts': ["The first hotel rooftop: a roof door with a light, water tanks, the famous upside-down house lit in red, green and blue nearby behind, the moon, the town below.",
                  "The rooftop carries on: air-conditioning units, satellite dishes, washing lines with towels, fairy lights along the parapet, the town's neon below (no upside-down house, no moon: they are already painted).",
                  "Another rooftop: water tanks on legs, a radio mast with a red light, the hills behind, fairy lights along the parapet (no upside-down house, no moon).",
                  "The rooftop carries on: a roof door, air-conditioning units, satellite dishes, the town lights below (no upside-down house, no moon).",
                  "Another rooftop: water tanks, washing lines, fairy lights, the hills behind with lights on them (no upside-down house, no moon).",
                  "The last rooftop: a big lit hotel sign reading INN on the roof edge, satellite dishes, the town and the sea behind (no upside-down house, no moon)."]},
}

def meshy_free(stage, name, prompt, refs):
    r = subprocess.run([sys.executable, os.path.join(V64, 'meshy_free.py'), stage, name, prompt, ','.join(refs)], capture_output=True, text=True)
    p = os.path.join(WORK, stage, name + '_raw.png')
    if r.returncode or not os.path.exists(p): print('  meshy failed', (r.stdout + r.stderr)[-300:], flush=True); return None
    im = Image.open(p).convert('RGB')
    return im.resize((PW, PH), Image.LANCZOS) if im.size != (PW, PH) else im

def old_strip(stage):
    spec = importlib.util.spec_from_file_location('mb', os.path.join(V64, 'meshy_bg.py')); mb = importlib.util.module_from_spec(spec)
    argv = sys.argv; sys.argv = [argv[0], '--none']; spec.loader.exec_module(mb); sys.argv = argv
    c = dict(mb.CFG[stage]); c.pop('strip', None)
    return mb.patch(mb.stitch(stage, c['panels']), stage, c).convert('RGB')

def quilt(strip, P, x0):
    """P laid over strip from x0 (strip already holds x0..x0+STEP): colour-matched, then joined along the cheapest path."""
    a = np.asarray(strip, np.float32); p = np.asarray(P, np.float32).copy()
    # Meshy's new right half is often a shade off its own kept left half (the sky most of all): row by row (smoothed), the
    # step across the panel's middle is measured and the right half shifted to meet it, fading out over 420 columns
    st = p[:, STEP - 10:STEP - 2].mean(1) - p[:, STEP + 2:STEP + 10].mean(1)
    # only a tonal step (the sky, a wall a shade off); a big step is a real edge in the picture and is left alone
    st *= np.clip((70 - np.abs(st).sum(1)) / 30, 0, 1)[:, None]
    k9 = np.ones(21) / 21; st = np.stack([np.convolve(np.pad(st[:, i], 10, mode='edge'), k9, mode='valid') for i in range(3)], 1)
    fade = np.clip(1 - np.arange(PW - STEP) / 420, 0, 1)[None, :, None]
    p[:, STEP:] += st[:, None, :] * fade
    ov_s, ov_p = a[:, x0:x0 + STEP], p[:, :STEP]
    k = np.ones(31) / 31
    d = (ov_s - ov_p).mean(1)                                                     # each row's colour shift
    d = np.stack([np.convolve(np.pad(d[:, i], 15, mode='edge'), k, mode='valid') for i in range(3)], 1)
    p = p + d[:, None, :] * 0.8
    diff = np.abs(a[:, x0:x0 + STEP] - p[:, :STEP]).sum(2)
    z0, z1 = 120, STEP - 60                                                        # the join goes somewhere in here
    cost = diff[:, z0:z1].copy(); n = z1 - z0; back = np.zeros(cost.shape, np.int8)
    for r in range(1, PH):
        prev = cost[r - 1]; l = np.r_[np.inf, prev[:-1]]; rr = np.r_[prev[1:], np.inf]
        st = np.stack([l, prev, rr]); i = st.argmin(0); back[r] = i - 1; cost[r] += st[i, np.arange(n)]
    path = np.zeros(PH, int); path[-1] = int(cost[-1].argmin())
    for r in range(PH - 1, 0, -1): path[r - 1] = path[r] + back[r, path[r]]
    path += z0
    seam = float(diff[np.arange(PH), path].mean())                                 # how different the two are along the join
    W_ = x0 + PW; out = np.zeros((PH, max(a.shape[1], W_), 3), np.float32); out[:, :a.shape[1]] = a
    cols = np.arange(PW)[None, :]; m = np.clip((cols - path[:, None] + 3) / 6, 0, 1)[:, :, None]
    out[:, x0:W_] = out[:, x0:W_] * (1 - m) + p * m
    return Image.fromarray(np.clip(out[:, :W_], 0, 255).astype(np.uint8)), seam

def cut_score(im):
    """How badly Meshy broke its own picture at the middle (where the finished half meets the half it painted): the
    jump across the middle compared with a step just beside it, on the ground and in the sky, plus any grey left over."""
    a = np.asarray(im, np.float32)
    d = np.abs(a[:, 680:687].mean(1) - a[:, 689:696].mean(1)).sum(1); d2 = np.abs(a[:, 660:667].mean(1) - a[:, 668:675].mean(1)).sum(1)
    top = d[:160].mean() - d2[:160].mean(); bot = d[640:].mean() - d2[640:].mean()
    grey = float(((np.abs(a[:, STEP:] - 128).max(2)) < 10).mean())
    return max(top, bot, 0) + grey * 3000

def rebuild(D, k):
    """The strip as it stood after panels 0..k-1 (the joins are worked out again from the kept panels: same result)."""
    strip = Image.open(os.path.join(D, 'p0_raw.png')).convert('RGB')
    for i in range(1, k): strip, _ = quilt(strip, Image.open(os.path.join(D, 'p%d_raw.png' % i)).convert('RGB'), i * STEP)
    return strip

def final(stage):
    """--final: rebuild the stage's strip from the panels already kept (after a change to the joining), no painting"""
    D = os.path.join(WORK, stage + '_89'); n = SCENES[stage]['n']
    strip = rebuild(D, n)
    need_w = round(json.load(open(os.path.join(V64, 'stages.json')))[stage]['len'] * PW / 960) + 8
    strip.crop((0, 0, min(strip.width, need_w), PH)).save(os.path.join(V64, 'img', stage, 'strip89.webp'), lossless=True); print('final', stage, strip.size)

def band(stage, x, hb=None):
    hb = hb or int(os.environ.get('HB', 170))
    """--band x: blank a 2*hb wide band of the finished strip round x (a cut that's left) and have Meshy paint it afresh,
    then join the repaint back along the least visible lines either side. Saves the strip again."""
    D = os.path.join(WORK, stage + '_89'); sp = os.path.join(V64, 'img', stage, 'strip89.webp')
    strip = Image.open(sp).convert('RGB'); x0 = max(0, min(x - PW // 2, strip.width - PW)); m = x - x0   # near an end the band sits off-centre
    cv = strip.crop((x0, 0, x0 + PW, PH)); cv.paste((128, 128, 128), (m - hb, 0, m + hb, PH)); cp = os.path.join(D, 'band%d_canvas.png' % x); cv.save(cp)
    prompt = ("This is a pixel art background for a side-scrolling beat 'em up game with a flat grey band down the middle that is still to be painted, top to bottom. "
              "Keep the painted left and right parts exactly as they are, pixel for pixel, and paint the grey band so the left part carries on into the right part as one continuous scene: "
              "every building, wall, roof line, parapet, kerb, pavement line, floor and the sky continuing smoothly across, at the same height and in the same perspective, in exactly the same style. "
              + SCENES[stage]['look'] + "No people standing on the ground, nothing grey left. "
              + (("In the grey band paint these places, side by side, each with its own neon sign reading exactly its name and nothing else: " + os.environ['NAMES'] + ". "
                  "No other words anywhere in the grey band, and none of the places or signs from the left or right parts again. ") if os.environ.get('NAMES') else
                 "IMPORTANT: do not write any letters, words or numbers anywhere in the grey band. Any neon sign you paint there is a picture only "
                 "(a cocktail glass, a star, a beer mug, a music note, a palm tree). ")
              + "Where the edge of the grey band cuts through an existing sign, do not continue that sign: paint plain wall, shelves or lights there instead.")
    best = None
    for t in range(int(os.environ.get('TRIES', 4))):
        im = meshy_free(stage + '_89', 'band%d_%d' % (x, t), prompt, [cp])
        if im is None: continue
        a = np.asarray(strip, np.float32); p = np.asarray(im, np.float32)
        old = a[:, x0:x0 + PW]; diff = np.abs(old - p).sum(2)
        def cut(z0, z1):
            cost = diff[:, z0:z1].copy(); n = z1 - z0; back = np.zeros(cost.shape, np.int8)
            for r in range(1, PH):
                prev = cost[r - 1]; l = np.r_[np.inf, prev[:-1]]; rr = np.r_[prev[1:], np.inf]
                st = np.stack([l, prev, rr]); i = st.argmin(0); back[r] = i - 1; cost[r] += st[i, np.arange(n)]
            path = np.zeros(PH, int); path[-1] = int(cost[-1].argmin())
            for r in range(PH - 1, 0, -1): path[r - 1] = path[r] + back[r, path[r]]
            return path + z0, float(diff[np.arange(PH), path + z0].mean())
        lp, ls = cut(max(1, m - hb - 160), m - hb + 4); rp, rs = cut(m + hb - 4, min(PW - 1, m + hb + 160))
        score = ls + rs + cut_score_band(p, m, hb)
        print(stage, 'band', x, 'try', t, round(score, 1), flush=True)
        if best is None or score < best[0]: best = (score, p, lp, rp)
        if score < 60: break
    score, p, lp, rp = best; a = np.asarray(strip, np.float32)
    cols = np.arange(PW)[None, :]; w = np.clip(np.minimum(cols - lp[:, None] + 3, rp[:, None] - cols + 3) / 6, 0, 1)[:, :, None]
    a[:, x0:x0 + PW] = a[:, x0:x0 + PW] * (1 - w) + p * w
    Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(sp, lossless=True); print('band done', stage, x, round(score, 1))

def cut_score_band(p, m, hb):
    """grey left in the band, and steps at the band's edges"""
    g = float(((np.abs(p[:, m - hb:m + hb] - 128).max(2)) < 10).mean())
    return g * 3000

def main():
    if '--final' in sys.argv: return final(sys.argv[1])
    if '--band' in sys.argv: return band(sys.argv[1], int(sys.argv[sys.argv.index('--band') + 1]))
    stage = sys.argv[1]; start = int(sys.argv[sys.argv.index('--from') + 1]) if '--from' in sys.argv else 0
    S = SCENES[stage]; D = os.path.join(WORK, stage + '_89'); os.makedirs(D, exist_ok=True)
    os.environ['MESHY_WORK'] = WORK; st89 = stage + '_89'
    guide = Image.open(os.path.join(D, 'guide.png')).convert('RGB') if os.path.exists(os.path.join(D, 'guide.png')) else old_strip(stage); guide.save(os.path.join(D, 'guide.png'))
    if S.get('synth'): guide = S['synth'](guide)
    need = S['n']; log = []
    strip = rebuild(D, start) if start else None
    for k in range(start, need):
        x0 = k * STEP; part = S['parts'][k]; tries = []
        for t in range(int(os.environ.get('TRIES', 3))):
            name = 'p%d_%d' % (k, t)
            if k == 0:
                cv = guide.crop((0, 0, PW, PH)); cp = os.path.join(D, name + '_canvas.png'); cv.save(cp)
                prompt = ("The first image is a pixel art background for a side-scrolling beat 'em up game. Repaint it as a much busier, livelier and more detailed version of the same place: "
                          "keep the same layout, the same camera, the same horizon, and the line where the buildings meet the ground at exactly the same height, and keep the bottom of the picture the same flat empty walkable ground. "
                          + S['look'] + part + " " + STYLE + "No people standing on the ground, no cars, no text other than the signs named here.")
                im = meshy_free(st89, name, prompt, [cp, os.path.join(V64, 'img', 'style', 'street.webp')])
                if im is None: continue
                tries.append((0.0, im, None)); break
            g = guide.crop((x0 + STEP, 0, x0 + PW, PH)) if guide.width >= x0 + PW else guide.crop((guide.width - STEP, 0, guide.width, PH))
            cv = Image.new('RGB', (PW, PH), (128, 128, 128))
            if S.get('guide'): cv.paste(g.filter(ImageFilter.GaussianBlur(16)), (STEP, 0))   # only the strip keeps the old picture as a guide
            cv.paste(strip.crop((x0, 0, x0 + STEP, PH)), (0, 0)); cp = os.path.join(D, name + '_canvas.png'); cv.save(cp)
            prompt = ("The first image is a pixel art background for a side-scrolling beat 'em up game whose LEFT HALF is finished and whose right half (blurry or flat grey) is still to be painted, edge to edge, top to bottom. "
                      "Keep the left half exactly as it is, pixel for pixel. Repaint the whole right half by carrying the same scene straight on to the right, seamlessly, so the two halves are one continuous picture: "
                      "every building, roof line, kerb, pavement line, floor pattern and the sky continue across the middle at the same height and in the same perspective. "
                      "Anything blurry in the right half is only a rough guide to where things go. The line where the buildings meet the ground stays at the same height all the way across. "
                      "The right half shows NEW places further along: never repeat or copy any building, sign, moon or object from the left half (there is only ONE moon in the whole scene: if it is already in the left half, do not paint another). "
                      + S['look'] + "On the right: " + part + " " + STYLE + "No people standing on the ground, no cars, no text other than the signs named here.")
            im = meshy_free(st89, name, prompt, [cp, os.path.join(D, 'p0_raw.png'), os.path.join(V64, 'img', 'style', 'street.webp')])   # the stage's first panel: its look
            if im is None: continue
            joined, seam = quilt(strip, im, x0); cut = cut_score(im); tries.append((seam + cut, im, joined))
            print(stage, k, 'try', t, 'join', round(seam, 1), 'cut', round(cut, 1), flush=True)
            if seam < 45 and cut < float(os.environ.get('CUTMAX', 45)): break
        if not tries: sys.exit('panel %d failed' % k)
        seam, im, joined = min(tries, key=lambda q: q[0])
        im.save(os.path.join(D, 'p%d_raw.png' % k))
        strip = im if k == 0 else joined
        strip.save(os.path.join(D, 'strip_partial.png')); log.append([k, round(seam, 1)])
    need_w = round(json.load(open(os.path.join(V64, 'stages.json')))[stage]['len'] * PW / 960) + 8
    strip = strip.crop((0, 0, min(strip.width, max(need_w, guide.width)), PH))
    strip.save(os.path.join(V64, 'img', stage, 'strip89.webp'), lossless=True)
    print('done', stage, strip.size, log, flush=True)

if __name__ == '__main__':
    main()
