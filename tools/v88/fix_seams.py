"""Version 88: repair every visible join in the Magaluf backdrops in one go.  python3 tools/v88/fix_seams.py [stage ...]

Each Magaluf stage is a run of Meshy panels cross-faded where they overlap (tools/v64/meshy_bg.py), and the panels don't
line up: buildings, kerbs, the road and the sky step at every join. tools/v88/meshy_band.py blanks a 560 pixel band
round a join and has Meshy paint it afresh (asking it to hide the join as it was, with tools/v64/meshy_seam.py, mostly
gave the cut straight back); this runs it for every join (four at a time), adds the repaints to the stage's "patches" in
tools/v64/stages.json as [x, "bandN", "band"], then rebuilds the tiles (meshy_bg.py: the band colour-matched to its
surroundings and joined along the least visible line), the neon glow layers (lights.py, which reads the tiles) and the
page (v86_build.py). Needs the Meshy CLI signed in (meshy auth login). A join that already has a patch is skipped, so it
can be run again after a failure. What was left after the first run (a band edge cutting a sign or a pool in half) was
patched by hand with narrower bands (BAND=170 or 110 tools/v88/meshy_band.py ..., listed as [x, name, "band", 170]).
"""
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
CFG_PATH = os.path.join(ROOT, 'tools', 'v64', 'stages.json')
STEP, MID = 1032, 172          # panel k starts at k * 1032; its cross-fade with the panel before is centred 172 in

# what each join should become (the words Meshy gets besides "make the join invisible")
WHAT = {
    'mag_check': {1: 'A sunny Majorca street: the road, kerb and pavement run straight on, the buildings and palm trees continue at the same scale.',
                  2: 'The street on the left leads into the aparthotel pool terrace on the right: join them with a low white garden wall and an open gate, so the road and pavement become the terracotta pool deck.',
                  3: 'The aparthotel pool terrace: white sunbeds, terracotta tiles and the pool edge run straight on.'},
    'mag_strip': {1: 'A neon-lit nightlife strip at night: shop fronts, neon signs, bunting and the pavement continue at the same scale.',
                  2: 'A neon-lit nightlife strip at night: shop fronts, neon signs, bunting and the pavement continue at the same scale.',
                  3: 'A neon-lit nightlife strip at night: shop fronts, neon signs, bunting and the pavement continue at the same scale.',
                  4: 'The end of the nightlife strip at night, the pavement running up to a big club entrance; the buildings and pavement continue at the same scale.'},
    'mag_kelly': {k: 'Inside one long cheesy bar at night: the bar counter, the bottle shelves, the light-up dance floor and the big street window continue unbroken at the same scale.' for k in (1, 2, 3)},
    'mag_tim': {1: 'A quiet back street at night with white apartment blocks and closed shops; walls, balconies, shutters and the pavement continue at the same scale.',
                2: 'A back street at night opening onto a seafront road with street lamps and palm trees; the pavement and kerb continue at the same height.',
                3: 'A seafront road at night with street lamps and a taxi rank; the road, kerb and pavement continue at the same height.'},
    'mag_seb': {k: 'A quiet uphill street at 3am, old houses and closed shops under street lamps; walls, shutters, lamps and the pavement continue at the same scale.' for k in (1, 2, 3)},
    'mag_roof': {k: 'A flat hotel rooftop at 4am under the night sky, water tanks and satellite dishes, the town lights and hills behind; the parapet and roof surface continue at the same height.' for k in (1, 2, 3)},
}


def main(stages):
    cfg = json.load(open(CFG_PATH))
    jobs = []
    for st in stages:
        have = {p[0] for p in cfg[st].get('patches', [])}
        for k in range(1, len(cfg[st]['panels'])):
            name = 'band%d' % k
            if k * STEP + MID not in have: jobs.append((st, k, name))
    def run(job):
        st, k, name = job; x = k * STEP + MID
        r = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'v88', 'meshy_band.py'), st, str(x), name, WHAT[st][k]], capture_output=True, text=True)
        ok = r.returncode == 0 and os.path.exists(os.path.join(ROOT, 'tools', 'v64', 'img', st, name + '.webp'))
        print(st, name, 'ok' if ok else 'FAILED ' + (r.stdout + r.stderr)[-300:], flush=True)
        return job, x, ok
    with ThreadPoolExecutor(4) as ex: done = list(ex.map(run, jobs))
    cfg = json.load(open(CFG_PATH))
    for (st, k, name), x, ok in done:
        if ok: cfg[st].setdefault('patches', []).append([x, name, 'band'])
    json.dump(cfg, open(CFG_PATH, 'w'), indent=1)
    for cmd in (['tools/v64/meshy_bg.py'] + stages, ['tools/v86/lights.py'], ['tools/v86_build.py']):
        subprocess.run([sys.executable] + cmd, cwd=ROOT, check=True)
    print('done', sum(ok for *_, ok in done), 'of', len(done), 'joins repaired')


if __name__ == '__main__':
    main(sys.argv[1:] or list(WHAT))
