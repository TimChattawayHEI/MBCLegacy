"""Boss intro card portraits for Magaluf 2012, painted the way tools/v65/bosscards.py paints the others (it does the work;
their own PixelLab sprites are the references): python3 tools/v86/bosscards.py [--make]
Kept in tools/v65/img/bosscard/, cut to web/bg/bosscard/<key>.png. The game finds them through BOSS_ART (tools/v86/mag2012.js)."""
import importlib.util, json, os, sys
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
spec = importlib.util.spec_from_file_location('b65', os.path.join(ROOT, 'tools', 'v65', 'bosscards.py'))
b65 = importlib.util.module_from_spec(spec); spec.loader.exec_module(b65)
NEW = {
    'mrep': (['mrep'], 'a big loud holiday rep in 2012: orange spray tan, gelled spiky hair, a bright turquoise branded polo shirt with a name badge, a lanyard, a megaphone raised in one hand and a whistle in his teeth, a huge fake grin'),
    'mcrawl': (['mcrawl'], 'a pub crawl leader on a party strip: a bright orange crew T-shirt, a backwards cap, a big orange flag on a pole over his shoulder, shouting'),
    'mhead': (['mhead'], 'a nightclub owner dressed as a strict old headmaster for school disco night: a black academic gown, a mortarboard hat, half-moon glasses, a wooden ruler, a furious glare'),
    'mmc': (['mmc'], 'a cocky 2012 bar MC: a tall quiff with frosted tips, big white sunglasses pushed up on his head, a neon green vest top, a gold chain, a radio microphone held to his mouth, a smug grin'),
    'mseb': (['mseb'], 'a furious man in school uniform fancy dress at 4am: a navy blazer, white shirt, loose striped tie, short ginger-brown hair and light stubble (no beard), both arms flung out wide, shouting, a small silver butter knife in one hand'),
    'msecboss': (['msec'], 'a huge hotel head of security: shaved head, a black polo shirt with SECURITY in yellow, an earpiece, a radio on his belt, arms folded, a cold stare'),
}
b65.CARDS.update(NEW)
def meta():   # the Magaluf sheets' layouts (tools/v85/foes/<kind>.json)
    return {k: json.load(open(os.path.join(ROOT, 'tools', 'v85', 'foes', k + '.json')))['meta'] for k in ['mrep', 'mcrawl', 'mhead', 'mmc', 'mseb', 'msec']}
if __name__ == '__main__':
    if '--make' in sys.argv:
        M = meta()
        with ThreadPoolExecutor(6) as ex: list(ex.map(lambda k: b65.make(k, M), [k for k in NEW if not os.path.exists(os.path.join(b65.SRC, k + '.webp'))]))
    for k in NEW:
        if os.path.exists(os.path.join(b65.SRC, k + '.webp')): b65.cut(k)
