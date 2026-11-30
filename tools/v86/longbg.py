"""Version 87: the Magaluf stages as long scrolling pictures, painted the Version 64 way.

python3 tools/v86/longbg.py <stage> [first_panel]

Each stage starts from one of the Version 86 paintings (or a fresh Meshy panel) and carries on to the right a panel at a
time with tools/v64/meshy_cont.py (Meshy keeps the left quarter of the last panel and paints the rest). Where an old
painting shows what should come next, it goes into ref.png at the panel's place, blurred, as a guide (X0). Panels land
in $MESHY_WORK/<stage>/<name>_raw.png; tools/v86/longbg_keep.py copies the kept ones to tools/v64/img/<stage>/ and
tools/v64/meshy_bg.py (stages.json) stitches, fits and tiles them into web/bg/meshy/<stage>_<n>.png.
"""
import os, shutil, subprocess, sys
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
V64 = os.path.join(ROOT, 'tools', 'v64'); WORK = os.environ.setdefault('MESHY_WORK', '/tmp/meshy_work')
IMG = lambda k: os.path.join(HERE, 'img', k + '.webp')
STEP = 360   # native pixels between panels (1032 raw pixels at 480/1376)

NIGHT = 'night, the same dark blue night sky with the moon'
STAGES = {
    'mag_check': {'p0': 'inn_arrive', 'guide': [(0, 'inn_arrive'), (720, 'inn_pool'), (1200, 'inn_pool')], 'panels': [
        ('p1', None, "The pavement and road carry on to the right past a low white wall to the gated entrance of a white three-storey aparthotel called THE INN, outside walkways and balconies, a reception doorway, palm trees, bright sunny afternoon."),
        ('p2', 720, "Through the gate the ground becomes the hotel's terracotta-tiled pool terrace: the white apartment block behind with outside walkways and balconies, white sunbeds lined up against the wall, towels hanging on the railings, and a turquoise swimming pool running along the very bottom edge of the picture, bright sunny afternoon."),
        ('p3', 1080, "The pool terrace carries on: more white sunbeds against the wall, potted palms, a thatched tiki bar with stools, the turquoise swimming pool running along the very bottom edge of the picture, bright sunny afternoon."),
    ]},
    'mag_strip': {'p0': 'strip_top', 'guide': [(0, 'strip_top'), (480, 'strip_mid'), (960, 'strip_low'), (1440, 'strip_club')], 'panels': [
        ('p1', 360, "The party strip carries on downhill to the right: a SPORTS BAR with a big screen showing football and England flags, a KEBAB PIZZA BURGER takeaway, strings of party lights across the street, " + NIGHT + "."),
        ('p2', 720, "A cocktail bar called BUCKETS with a big neon bucket sign, a neon TROPICANA bar with neon palm trees, party lights, " + NIGHT + "."),
        ('p3', 1080, "ROO BAR with a neon kangaroo sign, a KARAOKE bar with disco lights inside, a closed pharmacy with a green neon cross and a cash machine, " + NIGHT + "."),
        ('p4', 1440, "The bottom of the strip: a big white superclub called ZODIAC with purple neon letters, two searchlights, a velvet rope line and a chalkboard sign saying SCHOOL DISCO NIGHT, " + NIGHT + "."),
    ]},
    'mag_kelly': {'p0': 'kelly_bar', 'guide': [(0, 'kelly_bar')], 'panels': [
        ('p1', None, "Inside the same bar, carrying on: more disco dance floor with coloured light spots, red leather booths, a DJ booth with big speakers, neon beer signs on the purple walls, night."),
        ('p2', None, "The bar's wide open front: folding doors open onto the neon party strip outside at night, the dance floor turning into the street's paving stones, party lights strung outside."),
        ('p3', None, "Out on the party strip at night: an open-fronted bar with a small raised stage, a microphone on a stand and two big speakers, neon signs, party lights, " + NIGHT + "."),
    ]},
    'mag_tim': {'p0': None, 'guide': [(1080, 'taxi_rank')], 'free': "A pixel art background for a side-scrolling beat 'em up game, one screen wide, flat side-on view: a side street just off a Mediterranean party strip at 2am, white apartment blocks with balconies, a closed souvenir shop hung with inflatables, overflowing bins, a glowing neon bar sign, a palm tree, " + NIGHT + ". The bottom third is flat, wide, empty paved ground to walk on. No people, no cars, no text other than signs named here.",
     'panels': [
        ('p1', None, "A bar with one huge lit window full of coloured disco lights and a neon sign DISCO INFERNO over the door, apartment balconies above, " + NIGHT + "."),
        ('p2', None, "The side street opens onto the main coast road: street lamps, palm trees, a car hire office with its shutter down, " + NIGHT + "."),
        ('p3', None, "A taxi rank on the same main road, carrying straight on from the left quarter: a blue TAXI sign on a tall pole, a bus shelter, a glowing 24 hour supermarket behind, palm trees, " + NIGHT + "."),
    ]},
    'mag_seb': {'p0': None, 'guide': [], 'free': "A pixel art background for a side-scrolling beat 'em up game, one screen wide, flat side-on view: a back road behind a Mediterranean party strip at 3am, closed shops with metal shutters down, a shuttered kebab shop, overflowing bins, street lamps, palm trees, " + NIGHT + ". The bottom third is flat, wide, empty paved ground to walk on. No people, no cars, no text other than signs named here.",
     'panels': [
        ('p1', None, "The back road carries on: a small glowing 24 hour supermarket, apartment balconies with towels hanging over the railings, a closed bakery, " + NIGHT + "."),
        ('p2', None, "A quiet corner: a little square with a palm tree and a bench, a closed car hire office, a bus stop, " + NIGHT + "."),
        ('p3', None, "The road arrives at a white three-storey aparthotel called THE INN at night: outside walkways with lit doorways, a glowing reception sign, palm trees, " + NIGHT + "."),
    ]},
    'mag_roof': {'p0': 'inn_roof', 'guide': [(0, 'inn_roof')], 'panels': [
        ('p1', None, "The upside-down house is now behind us to the left and must NOT be painted again. The flat white hotel roof carries on: water tanks on stands, satellite dishes, air conditioning units, a washing line with towels, the colourful lights of a resort town below in the distance, night, the same dark blue night sky."),
        ('p2', None, "More flat white hotel roof: a low parapet wall, a stairwell hut with a door, a TV aerial, more water tanks, resort lights beyond, night, the same dark blue night sky."),
        ('p3', None, "The last stretch of flat white hotel roof: a big satellite dish, tops of palm trees poking up past the edge, the dark sea and the moon in the distance, night."),
    ]},
}


def ref_png(stage, c):
    W_ = STEP * (len(c['panels'])) + 480
    g = Image.new('RGB', (W_, 270), (20, 22, 34))
    for x, k in c['guide']: g.paste(Image.open(IMG(k)).convert('RGB').resize((480, 270)), (x, 0))
    g.save(os.path.join(WORK, stage, 'ref.png'))


def main(stage, start=None):
    c = STAGES[stage]; D = os.path.join(WORK, stage); os.makedirs(D, exist_ok=True)
    if c.get('p0'): Image.open(IMG(c['p0'])).convert('RGB').resize((1376, 768)).save(os.path.join(D, 'p0_raw.png'))
    elif not os.path.exists(os.path.join(D, 'p0_raw.png')):
        refs = ','.join([IMG('strip_top'), IMG('strip_low'), 'street'])
        subprocess.run([sys.executable, os.path.join(V64, 'meshy_free.py'), stage, 'p0', c['free'], refs], check=True)
    ref_png(stage, c)
    go = start is None
    prev = 'p0'
    for name, x0, what in c['panels']:
        if not go and name == start: go = True
        if go:
            env = dict(os.environ, STYLE_PANEL='p0', FIRST=os.path.join(D, prev + '_raw.png'))
            env.pop('X0', None)
            if x0 is not None: env['X0'] = str(x0)
            subprocess.run([sys.executable, os.path.join(V64, 'meshy_cont.py'), stage, prev, name, what, 'street'], check=True, env=env)
        prev = name
    print('done', stage)


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
