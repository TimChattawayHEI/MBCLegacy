"""Version 91: the lads' ending pages, painted in Meshy with the Version 71 comic recipe (tools/v71/comics.py): same style,
same lad references, same cutting. One big panel per lad, shown as a comic page (COMIC_PAGES.x<lad>) before his
WHERE ARE THEY NOW? card. Tim's ideas (2 December):
  Seb: off arm in arm with a crowd of beautiful women who think he's amazing and shower him with kisses
  Byron: refereeing a huge game in a stadium between top teams
  Pearcy: rocking out with his band, tin in hand
  Sam: asleep in a beach chair with his family
python3 tools/v91/endings.py --make [page ...]  then  python3 tools/v91/endings.py   (cuts web/bg/comic/pages/x<lad>_0.png)
Captions and speech go in COMIC_PAGES in tools/v91/endings.js (the game writes the words)."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'v71'))
import comics as C  # noqa: E402

C.SRC = os.path.join(HERE, 'img'); os.makedirs(C.SRC, exist_ok=True)
C.WHO.update({
    'byron_x': 'a fresh-faced young-looking clean-shaven man with short brown hair and no beard',   # Byron has no beard
})
NOLOGO = " The kits are plain colours with no club badges, crests, sponsor logos or real team names."
C.PAGES = {
    'xseb': ('L1', [
        ('16:9', ['seb'], "Night outside a glittering casino at the top of a red carpet, camera flashes going off: Seb, {seb} under a smart open suit jacket, "
                          "strolling off arm in arm with a crowd of glamorous women in sparkling evening dresses who gaze at him adoringly and plant kisses on his cheeks, "
                          "red lipstick kiss marks all over his face, Seb grinning, enormously pleased with himself. Fun, cheeky and wholesome."),
    ]),
    'xbyron': ('L1', [
        ('16:9', ['byron'], "A cup final in a packed, floodlit football stadium, tens of thousands of fans, ticker tape in the air: Byron, {byron_x}, as the referee in an all-black referee's kit, "
                            "blowing his whistle and pointing to the penalty spot with total authority while players from two top teams, one in plain red and one in plain white, "
                            "crowd round him protesting. Byron completely calm and in charge." + NOLOGO),
    ]),
    'xpearcy': ('L1', [
        ('16:9', ['pearcy'], "On a big concert stage under coloured spotlights and smoke: Pearcy, {pearcy}, rocking out as the frontman of his rock band, "
                             "roaring into the microphone with one fist in the air holding a tin can of lager, beer spraying, his bandmates on electric guitar and drums behind him, "
                             "a packed crowd going wild with their arms in the air. No band names or logos."),
    ]),
    'xsam': ('L1', [
        ('16:9', ['sam'], "A sunny Mediterranean beach on a family holiday: Sam, {sam} swapped for shorts and a T-shirt, fast asleep with his mouth open in a striped deckchair under a beach umbrella, "
                          "sunglasses pushed up on his head, a melting ice cream drooping in his hand, while his family, a woman and two young children, laugh and build a big sandcastle round his feet. "
                          "The calm blue sea behind."),
    ]),
}

if __name__ == '__main__':
    if '--make' in sys.argv:
        from concurrent.futures import ThreadPoolExecutor
        want = [a for a in sys.argv[1:] if not a.startswith('--')] or list(C.PAGES)
        with ThreadPoolExecutor(4) as ex: list(ex.map(lambda p: C.make_panel(p, 0), want))
    else:
        C.cut()
