// ================================================================== Version 91: the lads' ending pages
// A painted comic page for a lad's ending (tools/v91/endings.py), shown before his WHERE ARE THEY NOW? card, at the end
// of a run and when you read his ending again on the wall at the Harvest Moon. A lad with no page yet just gets his card.
// The captions are placeholders for Tim to rewrite; the ending lines themselves are still ENDINGS (tools/v71/v71.js).
const ENDING_PAGES = {
  seb: { cap: 'Seb. Exactly as amazing as he always said he was.' },
  byron: { cap: 'Byron. The cup final. Nobody asks him for ID any more.' },
  pearcy: { cap: 'Pearcy. Still on the tins. Now on the main stage.' },
  sam: { cap: 'Sam. On holiday with the family. Asleep, obviously.' },
};
setTimeout(() => {   // COMIC_PAGES is declared further down the page
  for (const id in ENDING_PAGES) {
    const C = CHAR_BY_ID[id];
    COMIC_PAGES['x' + id] = { lay: 'L1', title: 'WHERE ARE THEY NOW?', sub: (C ? C.name : id).toUpperCase(), panels: [{ cap: ENDING_PAGES[id].cap }] };
  }
}, 0);
{ const show = endingShow, view = endingView;
  // at the end of a run: each lad's page (yours, and your mate's online), then the cards and the damage report as before
  endingShow = function (done) {
    const ids = (NET.on ? PL : [player]).filter(Boolean).map(p => p.def.id).filter(id => COMIC_PAGES['x' + id]);
    if (ids.length) musicSet('title');
    const next = i => (i < ids.length ? comicShow('x' + ids[i], () => next(i + 1)) : show(done));
    next(0);
  };
  // on the wall: his page, then his card
  endingView = function (id, back) {
    if (COMIC_PAGES['x' + id]) comicShow('x' + id, () => view(id, back)); else view(id, back);
  };
}
