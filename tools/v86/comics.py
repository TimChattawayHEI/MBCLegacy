"""Magaluf 2012 comic pages, painted in Meshy with the Version 71 recipe (tools/v71/comics.py): same style, same lad
references, same cutting. python3 tools/v86/comics.py --make [page ...]  then  python3 tools/v86/comics.py
Captions and speech go in COMIC_PAGES in the game code (the game writes the words)."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'v71'))
import comics as C  # noqa: E402

C.SRC = os.path.join(HERE, 'img', 'comic'); os.makedirs(C.SRC, exist_ok=True)
UNI = "in a white school shirt with a loosened red and navy striped school tie and grey school trousers (school disco fancy dress)"
C.WHO.update({
    'tim_u': 'a bald man with a big ginger-brown beard and glasses, ' + UNI + ' and a navy school blazer',
    'seb_u': 'a powerfully built man with a very short light brown buzz cut and ginger-brown stubble, ' + UNI,
    'sam_u': 'a man with short fair hair, ' + UNI,
    'byron_u': 'a fresh-faced young-looking clean-shaven man with short brown hair, ' + UNI + ' and a red plastic L-plate on a string round his neck',
    'tim_p': 'a bald man with a big ginger-brown beard and glasses wearing nothing but a pair of navy boxer shorts and black school shoes',
})
C.PAGES = {
    'pmag': ('L2', [
        ('4:3', [], "Magaluf, Mallorca, a hot sunny afternoon in June 2012: across the road from a white budget aparthotel, a famous Tibetan style house built completely upside down with its red roof on the ground, palm trees, a taxi dropping off suitcases, blazing blue sky."),
        ('4:3', ['byron', 'tim'], "In a cramped white hotel apartment, laughing British lads stuffing their friend Byron, {byron_u}, into a ridiculous stag do outfit while he protests, holding up a red L-plate; {tim_u} holds a camera phone up, filming."),
    ]),
    'pdisco': ('L3', [
        ('3:4', ['seb', 'tim'], "A gang of British lads in their thirties dressed for a school disco fancy dress night, swaggering down a neon-lit Mediterranean party street at night: {seb_u}; {tim_u}. Neon bar signs, string lights, crowds."),
        ('16:9', [], "A television documentary cameraman with a big shoulder-mounted camera and a glowing red recording light filming on a packed neon party street at night, a presenter holding a microphone beside him, crowds behind dressed only in school uniform fancy dress (white shirts, loose ties, blazers), no superheroes, no costumes of any known character."),
        ('16:9', [], "A dense crowd of partygoers dressed only in school uniform fancy dress, no superheroes or known characters, and neon glow sticks flooding a narrow Mediterranean party strip at night, swallowing everyone up, seen from above, chaos, neon signs."),
    ]),
    'ptv': ('L1', [
        ('16:9', ['seb'], "A television documentary freeze-frame: Seb, {seb_u}, standing alone in the middle of a neon-lit party strip at night, both arms flung straight out wide to his sides, shouting furiously at the sky, partygoers dressed only in school uniform fancy dress (white shirts, loose ties, blazers, knee socks, pigtails) streaming past him on both sides, no superheroes, no costumes of any known character, slight video grain, a camera's eye level shot."),
    ]),
    'ptaxi': ('L2', [
        ('4:3', ['tim'], "2am at a taxi rank on a Mediterranean main road at night: Tim, {tim_p}, waving both arms desperately at a white taxi that is driving away from him, street lamps, palm trees, a bus shelter."),
        ('4:3', ['tim'], "Inside a white Spanish taxi at night, seen from the front seat: a grinning moustached taxi driver taking a handful of euro notes, and in the back seat Tim, {tim_p}, sitting very upright and relieved."),
    ]),
    'proof': ('L3', [
        ('3:4', ['seb'], "4am, night: Seb, {seb_u}, standing on the flat roof of a white hotel against a deep blue sky, silhouetted, holding up a small silver butter knife, furious, a famous upside-down Tibetan house lit in red, blue and green floodlights across the road behind him."),
        ('16:9', ['tim', 'sam'], "Seen from below at night: a group of British lads in school uniform fancy dress at the edge of a glowing hotel swimming pool, all looking straight up with open mouths, pointing at the roof: {tim_u}; {sam_u}."),
        ('16:9', ['seb'], "Night: Seb, {seb_u}, leaping in mid air between the balconies of a white hotel, arms out, a glowing turquoise pool far below, palm trees, towels flapping on the railings."),
    ]),
    'pwallet': ('L2', [
        ('4:3', ['sam'], "Inside a messy hotel apartment at 4am: Sam, {sam_u}, crouching by an open suitcase on the bed, holding up a brown leather wallet with a deadpan expression."),
        ('4:3', ['seb'], "Close-up of Seb, {seb_u}, frozen mid-rage in a hotel doorway, a bent butter knife in his hand, his angry face falling into embarrassment, sweat drop, morning light starting at the window."),
    ]),
}
def make_panel(page, i):
    import subprocess
    from PIL import Image
    asp, lads, what = C.PAGES[page][1][i]
    refs = []
    for lad in lads[:2]:
        if os.path.exists(os.path.join(C.V65, 'ladref', lad + '.webp')): refs.append(os.path.join(C.V65, 'ladref', lad + '.webp'))
        refs.append(os.path.join(C.V65, 'ladcard', lad + '.webp'))
    if not refs: refs = [os.path.join(C.V65, 'ladcard', 'seb.webp'), os.path.join(C.V65, 'ladcard', 'pearcy.webp')]
    prompt = C.STYLE + what.format(**C.WHO) + (" Draw each man with exactly the face, hair and beard of his reference pictures, but in the clothes described here." if lads else " No people unless described.")
    name = f'{page}_{i}'
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'v64', 'meshy_free.py'), 'comic', name, prompt, ','.join(refs[:4])],
                   env=dict(os.environ, MESHY_WORK=C.WORK, ASPECT=asp), capture_output=True, text=True)
    raw = os.path.join(C.WORK, 'comic', name + '_raw.png')
    if not os.path.exists(raw): print('FAILED', name); return
    Image.open(raw).save(os.path.join(C.SRC, name + '.webp'), quality=93, method=6); print('made', name, flush=True)


if __name__ == '__main__':
    if '--make' in sys.argv:
        from concurrent.futures import ThreadPoolExecutor
        pages = [a for a in sys.argv[1:] if not a.startswith('--')] or list(C.PAGES)
        jobs = [(p, i) for p in pages for i in range(len(C.PAGES[p][1])) if not os.path.exists(os.path.join(C.SRC, f'{p}_{i}.webp'))]
        with ThreadPoolExecutor(8) as ex: list(ex.map(lambda a: make_panel(*a), jobs))
    C.cut()
