// ================================================================== MAGALUF 2012 (Version 86, first slice)
// Byron's stag do, June 2012, between Nightlife 2006 and Carp Diem. Design: tools/v86/MAGALUF_2012.md.
// Like Orpington 2001, every place is one screen and one Meshy painting (tools/v86/scenes.py -> web/bg/mag/<scene>.png)
// with a wipe between them. This slice is the first two stages: CHECK-IN (the Inn, the pool, the Rep) and SCHOOL DISCO
// (down the strip with the TV crew, the Crawl Leader, the Headmaster). The split stories and the roof come next.
// Sprites: tools/v85/foe_sheet.py from the PixelLab characters in tools/v86/pixellab_ids.md.
const MAG_KEYS = ['mag_check', 'mag_strip'];

// ---------------------------------------------------------------- who's out
Object.assign(FOES, {
  mtowel: { name: 'TOWEL CREW', hp: 44, speed: 92, dmg: 7, reach: 74, windup: 0.42, score: 220, ai: 'melee',
    lines: ["That's our sunbed.", 'Towel was there at seven, son.', 'Reserved.', "We've paid for this."] },
  mlilo: { name: 'LILO LAD', hp: 36, speed: 128, dmg: 7, reach: 78, windup: 0.4, score: 200, ai: 'melee', combo2: true,
    lines: ['FLAMINGO!', 'Have some inflatable!', 'Pool games, lads!', "It's got a name. It's Dave."] },
  mhen: { name: 'HEN', hp: 40, speed: 132, dmg: 6, reach: 64, windup: 0.3, score: 220, ai: 'melee', combo2: true,
    lines: ["It's my hen do!", 'Bride coming through!', 'Ladies! LADIES!', 'Are you the stripper?'] },
  mbucket: { name: 'BUCKET LAD', hp: 60, speed: 96, dmg: 9, reach: 76, windup: 0.5, score: 260, ai: 'melee', kdAttack: true,
    lines: ['Want some bucket?', "It's blue. Blue's a flavour.", 'Sharing is caring.', 'Six straws, one bucket.'] },
  mtout: { name: 'TOUT', hp: 40, speed: 140, dmg: 6, reach: 70, windup: 0.32, score: 220, ai: 'melee', grab: true,
    lines: ['Two for one, lads!', 'Free shot, come in!', 'Best bar on the strip!', 'Mate. Mate. MATE.'] },
  mshot: { name: 'SHOT GIRL', hp: 36, speed: 124, dmg: 6, reach: 62, windup: 0.3, score: 220, ai: 'melee', shot: 'bottle',
    lines: ['Shots! Two euro!', 'Down in one!', 'Tequila?', 'You look thirsty.'] },
  mstag: { name: 'STAG LAD', hp: 58, speed: 90, dmg: 9, reach: 76, windup: 0.5, score: 260, ai: 'melee', kdAttack: true,
    lines: ["Whose stag is it? IT'S OURS!", 'Hail Caesar!', 'I LOVE YOU, MATE.', 'Is this the toga bar?'] },
  mdisco: { name: 'SCHOOL DISCO', hp: 44, speed: 120, dmg: 7, reach: 72, windup: 0.38, score: 230, ai: 'melee', aa: true,
    lines: ['Miss! MISS!', "You're not my real teacher.", 'Detention, mate.', "Can I go toilet?"] },
  mdiscog: { name: 'SCHOOL DISCO', hp: 40, speed: 128, dmg: 7, reach: 70, windup: 0.34, score: 230, ai: 'melee', combo2: true,
    lines: ["You fancy me, don't you?", 'Tell the teacher!', 'Copy my homework.', 'Whatever.'] },
  // the Crawl Leader: a big orange flag, a megaphone, and a crowd that does what he says
  mcrawl: { name: 'THE CRAWL LEADER', hp: 260, speed: 96, dmg: 11, reach: 92, windup: 0.5, score: 1200, ai: 'melee', armor: true, scale: 1.05,
    lines: ['Follow the flag!', 'Next bar, people!', 'Nobody gets left behind!', 'SHOTS AT THE NEXT ONE!'], extra: (f, dt) => magCrawl(f, dt) },
  // bosses
  mrep: { name: 'THE REP', hp: 380, speed: 104, dmg: 12, scale: 1.04, beatenWord: 'CHECKED OUT!', beatenLine: "...Welcome meeting's at ten. Don't be late.",
    sub: 'Pool Olympics. Mandatory fun.', intro: ['Pool Olympics, lads! Everyone in!', "Nobody sits out on MY pool."],
    lines: ['Lilo race in five!', 'Who wants a boat party?', "That's a yellow card!", 'Ten euro, all you can drink!'], tick: (b, dt, rage) => magRep(b, dt, rage) },
  mhead: { name: 'THE HEADMASTER', hp: 460, speed: 88, dmg: 13, scale: 1.04, beatenWord: 'EXPELLED!', beatenLine: '...Class dismissed.',
    sub: 'He owns the club. He takes school disco very seriously.', intro: ['No running in the corridors!', 'Tuck that shirt in.'],
    lines: ['DETENTION!', 'See me after.', "I'm not angry. I'm disappointed.", 'Is that chewing gum?'], tick: (b, dt, rage) => magHead(b, dt, rage) },
});
['mrep', 'mhead', 'mcrawl'].forEach(k => NO_EXTRA.add(k));
BOSS_CARD.mrep = ['THE REP', "Pool Olympics, lads! Everyone in!", ['mrep']];
BOSS_CARD.mhead = ['THE HEADMASTER', 'No running in the corridors!', ['mhead']];
BOSS_CARD.mcrawl = ['THE CRAWL LEADER', 'Follow the flag!', ['mcrawl']];
['mhen', 'mshot', 'mdiscog'].forEach(k => { try { FOE_FEMALE.add(k); } catch (e) {} });
// each kind's own moves on its own row (the sheets' FOE_FRAMES come from the v85 foes block, earlier in the page)
{
  const F = FOE_FRAMES;
  if (F.mshot) { F.mshot.wind = { throwWind: 'throw' }; F.mshot.hits = { throwing: 'throw' }; }
  if (F.mrep) { F.mrep.wind = { shoutWind: 'shout', whistleWind: 'shout' }; F.mrep.hits = { shout: 'shout', whistle: 'shout' }; }
  if (F.mhead) { F.mhead.wind = { detWind: 'detention' }; F.mhead.hits = { det: 'detention' }; }
  if (F.mcrawl) { F.mcrawl.wind = { rallyWind: 'rally' }; F.mcrawl.hits = { rallying: 'rally' }; }
}

// ---------------------------------------------------------------- the places (FT/FB per scene: tools/v86/scenes.py)
const magG = (...a) => a;
const MAG_SCENES = {
  mag_check: [
    { bg: 'arrive', ft: 390, fb: 520, label: 'THE INN', breakables: [{ type: 'trolley', x: 640, y: 480, drop: 'gelato' }],
      waves: [{ event: 'arrive' },
        { at: 0, groups: [magG(['mtowel', 'R'], ['mlilo', 'L']), magG(['mhen', 'R'], ['mtowel', 'L'], ['mlilo', 'R'])] },
        { at: 0, groups: [magG(['mhen', 'R'], ['mhen', 'L'], ['mtowel', 'R']), magG(['mlilo', 'R'], ['mbucket', 'L'])], food: 'gelato' },
        { event: 'exit', dir: 1, to: 1, label: 'THE POOL' }] },
    { bg: 'pool', ft: 392, fb: 496, label: 'THE POOL', pool: true, breakables: [{ type: 'deckchair', x: 300, y: 430, drop: 'pizza' }, { type: 'deckchair', x: 700, y: 440, drop: 'w:cone' }],
      waves: [{ event: 'poolHow' },
        { at: 0, groups: [magG(['mlilo', 'R'], ['mtowel', 'L'], ['mlilo', 'R']), magG(['mhen', 'R'], ['mtowel', 'L'], ['mbucket', 'R'])] },
        { at: 0, groups: [magG(['mbucket', 'R'], ['mlilo', 'L'], ['mhen', 'R'], ['mtowel', 'L']), magG(['mlilo', 'R'], ['mhen', 'L'], ['mtowel', 'R'])], food: 'gelato' },
        { at: 0, boss: 'mrep', title: 'THE REP' }] },
  ],
  mag_strip: [
    { bg: 'top', ft: 404, fb: 516, label: 'THE TOP OF THE STRIP', tv: true, breakables: [{ type: 'aboard', x: 560, y: 470, drop: 'w:alcopop' }],
      waves: [{ event: 'stripHow' },
        { at: 0, groups: [magG(['mtout', 'R'], ['mdisco', 'L'], ['mshot', 'R']), magG(['mdiscog', 'R'], ['mtout', 'L'])] },
        { at: 0, groups: [magG(['mstag', 'R'], ['mstag', 'L'], ['mdisco', 'R']), magG(['mshot', 'R'], ['mdiscog', 'L'], ['mtout', 'R'])], food: 'pizza' },
        { event: 'exit', dir: 1, to: 1, label: 'BUCKETS' }] },
    { bg: 'mid', ft: 404, fb: 516, label: 'BUCKETS', tv: true, breakables: [{ type: 'pubtable', x: 380, y: 470, drop: 'kebab' }],
      waves: [{ event: 'byronId' },
        { at: 0, groups: [magG(['mbucket', 'R'], ['mdisco', 'L'], ['mhen', 'R']), magG(['mstag', 'R'], ['mdiscog', 'L'], ['mshot', 'R'])] },
        { at: 0, groups: [magG(['mtout', 'R'], ['mbucket', 'L'], ['mdisco', 'R'], ['mhen', 'L']), magG(['mstag', 'R'], ['mshot', 'L'])], food: 'kebab' },
        { event: 'exit', dir: 1, to: 2, label: 'ROO BAR' }] },
    { bg: 'low', ft: 404, fb: 516, label: 'ROO BAR', tv: true, breakables: [{ type: 'bin', x: 260, y: 476, drop: 'chips' }, { type: 'bin', x: 740, y: 480, drop: 'w:alcopop' }],
      waves: [{ at: 0, groups: [magG(['mdisco', 'R'], ['mdiscog', 'L'], ['mtout', 'R']), magG(['mhen', 'R'], ['mstag', 'L'])] },
        { at: 0, mini: true, miniKind: 'mcrawl', title: 'THE CRAWL LEADER', groups: [magG(['mcrawl', 'R'], ['mdisco', 'L']), magG(['mdiscog', 'R'], ['mstag', 'L'], ['mshot', 'R'])], food: 'chips' },
        { event: 'exit', dir: 1, to: 3, label: 'ZODIAC' }] },
    { bg: 'club', ft: 404, fb: 516, label: 'ZODIAC', tv: true,
      waves: [{ event: 'clubDoor' }, { at: 0, boss: 'mhead', title: 'THE HEADMASTER' }] },
  ],
};
Object.assign(STAGES, {
  mag_check: { era: 2012, title: 'CHECK-IN', sub: 'Magaluf. June 2012. Byron\'s stag do.', bg: 'mag_check', ft: 390, fb: 520, len: W,
    music: 'beach', aggro: 3, aa: 0.4, intro: 'magIntro', waves: [] },
  mag_strip: { era: 2012, title: 'SCHOOL DISCO', sub: '11pm. The strip. Fancy dress.', bg: 'mag_strip', ft: 404, fb: 516, len: W,
    music: 'club', aggro: 3, aa: 0.45, intro: 'magStrip', outro: 'magSplit', waves: [] },
});
MAG_KEYS.forEach(k => { BOSS_MUSIC[k] = 'bosselba'; });
BOSS_MUSIC.mag_strip = 'boss2006';
// the chapter goes between Nightlife 2006 and Carp Diem; every stage on the route is numbered in order again
ROUTE.splice(ROUTE.indexOf('arrival'), 0, ...MAG_KEYS);
ROUTE.forEach((k, i) => { STAGES[k].n = i + 1; });
const MAG_ART = ['arrive', 'pool', 'top', 'mid', 'low', 'club', 'bar', 'taxi', 'poolnight', 'walkway', 'roof'].map(k => 'mag/' + k);
ASSET_BG.push(...MAG_ART);

// ---------------------------------------------------------------- the group chats and the comic pages
Object.assign(CHATS, {
  magIntro: [
    ['sys', 'Present day.'],
    ['byron', 'Ten years since my stag. TEN YEARS.'],
    ['seb', "Don't."],
    ['kelly', 'seb was on the telly'],
    ['pearcy', 'Arms out. Middle of the strip. Livid.'],
    ['sam', 'It was in his suitcase.'],
    ['seb', 'I SAID DON\'T.'],
    ['sys', 'June 2012. Magaluf.'],
    ['tim', 'Landed. The Inn is opposite a house that is UPSIDE DOWN.'],
    ['marc', 'Mate. Mate. The sun. I was born for this.'],
    ['byron', 'Nobody make me wear anything stupid'],
    ['pearcy', 'Byron. Mate. Check the group chat name.'],
  ],
  magStrip: [
    ['sys', '11pm. School disco night on the strip.'],
    ['tim', 'Ties on heads. Stay together. Seriously, stay together.'],
    ['byron', 'Bouncer asked if my mum knows where I am'],
    ['kelly', 'in fairness you look 12 in that'],
    ['seb', 'There is a TV crew filming everything. Behave.'],
    ['marc', 'Behave? Mate. MATE. We are going to be famous.'],
  ],
  magSplit: [
    ['sys', '1:10am.'],
    ['tim', 'where r u'],
    ['kelly', 'lost every1'],
    ['seb', 'WHERE IS EVERYONE'],
    ['pearcy', 'has any1 seen byron??'],
    ['sys', 'To be continued: the three stories of the night, and the roof.'],
  ],
});
Object.assign(COMIC_PAGES, {
  pmag: { lay: 'L2', title: 'MAGALUF', sub: 'JUNE 2012', panels: [
    { cap: 'Magaluf. The Inn. Opposite a house that is upside down.' },
    { cap: "Byron's stag do. He was told it would be low key.", say: [['byron', 'You said low key!', 0.5, 0.08]] } ] },
  pdisco: { lay: 'L3', title: 'SCHOOL DISCO', sub: 'THE STRIP, 11PM', panels: [
    { cap: 'School disco night. Everyone in uniform.' },
    { cap: 'And a TV crew, filming all of it.', say: [['seb', 'Nobody look at the camera.', 0.4, 0.1]] },
    { cap: 'Then the crowd came.' } ] },
  ptv: { lay: 'L1', title: 'AS SEEN ON TV', sub: '1:10AM', panels: [
    { cap: 'Somewhere in the crowd, everyone lost everyone.', say: [['seb', 'WHERE IS EVERYONE?!', 0.32, 0.08]] } ] },
});
COMIC_BEFORE.magIntro = 'pmag';
COMIC_BEFORE.magStrip = 'pdisco';
COMIC_AFTER.magSplit = 'ptv';
setTimeout(() => Object.assign(ORP_HOW_SHORT, { 'POOL OLYMPICS': 'Knock them down by the pool edge: SPLASH!', 'THE STRIP': 'The red light means ON AIR: points double.' }), 0);   // declared further down the page (Version 79)

// ================================================================== scenes (Orpington 2001's way, its own copy)
function magOn() { return !!(S && ST && ST.era === 2012 && MAG_SCENES[S.key]); }
function magSc() { const L = MAG_SCENES[S.key]; return L && L[S.sc || 0]; }
function magGoScene(i, fromDir) {
  const L = MAG_SCENES[S.key], sc = L[i]; S.sc = i; S.scBg = sc.bg;
  FT = ST.ft = sc.ft; FB = ST.fb = sc.fb || 506;
  ST.waves = sc.waves; S.waveIdx = 0; S.wave = null; S.g = 0; S.exitReady = null; S.goT = 0; S.bosses = [];
  foes.length = 0; shots.length = 0; hazards.length = 0; items.length = 0; breakables.length = 0; S.npcs = [];
  for (const a of allies) a.remove = true; allies = allies.filter(a => !a.remove);
  (sc.items || []).forEach(it => dropItemWeapon(it.w, it.x, it.y));
  (sc.breakables || []).forEach(b => breakables.push({ ...b, hp: 3, flash: 0, half: 22 }));
  FLOOR_BLOCK[S.key] = sc.block || [];
  S.howto = null; S.tv = sc.tv ? magTvStart() : null;
  const dir = fromDir || 1;
  for (const p of players()) {
    p.x = dir > 0 ? 70 : W - 70; p.y = clamp(p.y, FT + 30, FB - 20); p.face = dir; p.vx = p.vy = 0; p.z = 0;
    if (p.state !== 'dead' && p.state !== 'walkin') setIdle(p);
  }
  cam.x = 0;
}
function magExitOpen(w) { S.exitReady = { dir: w.dir || 1, to: w.to, label: w.label }; S.goT = 0; S.wave = null; S.waveIdx++; sfx('ready'); }
function magWipe(to, dir, label) { if (S.wipe) return; S.wipe = { t: 0, to, dir, label, swapped: false }; sfx('swing'); }

// ---------------------------------------------------------------- per frame
function updateMag(dt) {
  if (!magOn()) return;
  if (!S.npcs) S.npcs = [];
  if (S.sc == null) magGoScene(0, 1);
  updateNpcs(dt);
  if (S.ann) { S.ann.t += dt; if (S.ann.t > S.ann.life) S.ann = null; }
  if (S.wipe) {
    const w = S.wipe; w.t += dt;
    for (const p of players()) { p.vx = p.vy = 0; }
    if (!w.swapped && w.t >= 0.4) { w.swapped = true; magGoScene(w.to, w.dir); }
    if (w.t >= 1.1) S.wipe = null;
    return;
  }
  if (S.howto) { orpHowtoTick(dt); return; }
  if (S.exitReady) {
    const e = S.exitReady, p = player;
    if ((e.dir > 0 && p.x > W - 44) || (e.dir < 0 && p.x < 44)) magWipe(e.to, e.dir, e.label);
  }
  const sc = magSc();
  if (sc && sc.pool) magPoolTick(dt);
  if (S.tv) magTvTick(dt);
}
function magEvent(ev) {
  if (!magOn()) return false;
  const w = S.wave, next = () => { S.wave = null; S.waveIdx++; };
  switch (ev) {
    case 'exit': magExitOpen(w); return true;
    case 'arrive':
      say(player, pick(["Is that house... upside down?", 'Right. Bags in, trunks on.', "It's thirty degrees. At six o'clock."]), 2.6, true);
      orpAnnounce('THE INN · MAGALUF · JUNE 2012'); next(); return true;
    case 'poolHow':
      orpHowto('POOL OLYMPICS', ['The towel crew have had the sunbeds since seven. The rep wants everyone in the pool.',
        'Knock anyone down at the edge of the pool and they go in: SPLASH! Out of the fight, and points.'], next); return true;
    case 'stripHow':   // after the stage title has gone
      setTimeout0(() => orpHowto('THE STRIP', ['School disco night: everyone is in uniform. A TV crew is filming the whole strip.',
        "When the camera's red light is on you, you're ON AIR: everything you score is doubled and the viewers pile in."], () => {
        say(player, pick(['Nobody look at the camera.', 'Ties on heads. Stay together.']), 2.4, true); next(); }), 2.2); return true;
    case 'byronId':
      if (player.def.id === 'byron') say(player, 'I AM TWENTY NINE.', 2.4, true);
      else say(player, 'They IDed Byron again. In a school uniform. Fair.', 2.6, true);
      popWord(W * 0.7, FT + 30, 200, 'ID PLEASE!', true); orpAnnounce('BUCKETS · TWO FOR ONE'); next(); return true;
    case 'clubDoor':
      orpAnnounce('ZODIAC · SCHOOL DISCO NIGHT'); say(player, pick(['Is that... a headmaster?', 'He owns the place. Course he does.']), 2.4, true); next(); return true;
  }
  return false;
}
function magBg() {
  if (!magOn()) return false;
  const img = bgImg('mag/' + (S.scBg || MAG_SCENES[S.key][0].bg));
  if (!img) { ctx.fillStyle = '#0b0c1a'; ctx.fillRect(0, 0, W, H); return true; }
  ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(img, 0, 0, W, H); ctx.restore();
  const sc = magSc();
  if (sc && sc.pool) {   // the pool glints
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 9; i++) { const x = (i * 113 + time * 40 * (i % 2 ? 1 : -1)) % W; ctx.fillStyle = 'rgba(200,255,255,' + (0.08 + 0.06 * Math.sin(time * 3 + i)) + ')'; ctx.fillRect((x + W) % W, FB + 18 + (i % 3) * 8, 26, 2); }
    ctx.restore();
  }
  return true;
}
function magDrawFore() {
  if (!magOn()) return;
  if (S.tv) magTvDraw();
  if (S.ann) {
    const a = S.ann, k = Math.min(1, a.t / 0.15, (a.life - a.t) / 0.25), w = Math.max(320, a.text.length * 12 + 60), x = W / 2 - w / 2, y = 152;
    ctx.save(); ctx.globalAlpha = Math.max(0, k);
    ctx.fillStyle = '#0a0c1e'; ctx.fillRect(x, y, w, 30); ctx.fillStyle = '#ff5fa2'; ctx.fillRect(x, y, w, 2); ctx.fillRect(x, y + 28, w, 2);
    pxText(a.text, W / 2, y + 15, 12, '#ffe08a'); ctx.restore();
  }
  if (S.exitReady && !S.wipe && Math.floor(time * 3) % 2 === 0) {
    const e = S.exitReady, x = e.dir > 0 ? W - 70 : 70;
    ctx.fillStyle = 'rgba(8,10,24,0.8)'; ctx.fillRect(x - 70, H / 2 - 40, 140, 54);
    pxText(e.dir > 0 ? 'GO →' : '← GO', x, H / 2 - 22, 18, '#ffe08a'); pxText(e.label, x, H / 2 + 2, 10, '#ffffff');
  }
  if (S.howto) {
    const h = S.howto, k = Math.min(1, h.t * 5), bw = 640, x = W / 2 - bw / 2;
    ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, H);
    ctx.font = '600 16px ' + BODY; const lines = h.lines.flatMap(l => wrapLines(l, bw - 60)); const bh = 92 + lines.length * 24;
    const y = H / 2 - bh / 2;
    ctx.fillStyle = '#0d1022'; ctx.fillRect(x, y, bw, bh); ctx.fillStyle = '#ff5fa2'; ctx.fillRect(x, y, bw, 4); ctx.fillRect(x, y + bh - 4, bw, 4);
    pxText(h.title, W / 2, y + 28, 20, '#ffe08a');
    ctx.font = '600 16px ' + BODY; ctx.fillStyle = '#f2ecdc'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    lines.forEach((l, i) => ctx.fillText(l, W / 2, y + 62 + i * 24));
    if (h.t > 0.6 && Math.floor(time * 2.5) % 2 === 0) pxText('HIT TO GO', W / 2, y + bh - 20, 11, '#9fe8ff');
    ctx.restore();
  }
  if (S.wipe) {
    const w = S.wipe, k = w.t < 0.4 ? w.t / 0.4 : w.t < 0.7 ? 1 : Math.max(0, 1 - (w.t - 0.7) / 0.4);
    ctx.fillStyle = '#05060c';
    if (w.dir > 0) ctx.fillRect(W - W * k, 0, W * k + 1, H); else ctx.fillRect(0, 0, W * k, H);
    if (k > 0.9) pxText(w.label || '', W / 2, H / 2, 22, '#ffe08a');
  }
}

// ================================================================== the pool: ring-outs
// anyone knocked down at the pool edge (the bottom of the deck) goes in
function magPoolTick() {
  for (const f of foes) {
    if (f.boss || f.remove || f.state === 'dead' || f.state === 'beaten') continue;
    if ((f.state === 'down' || f.state === 'thrown') && f.y > FB - 16) { splashOut(f); S.splashN = (S.splashN || 0) + 1; if (S.splashN % 3 === 0) ladSay('ko', 1); }
  }
}

// ================================================================== the Rep: megaphone blasts that roll along the deck, and pool games
function magRep(b, dt, rage) {
  const p = player, dx = Math.abs(p.x - b.x), dy = Math.abs(p.y - b.y);
  const faceP = () => { if (Math.abs(p.x - b.x) > 8) b.face = Math.sign(p.x - b.x); };
  if (!b.games) b.games = 0;
  switch (b.state) {
    case 'idle': case 'walk': {
      if (b.cool > 0 || !playerTargetable()) return false;
      if (b.games < 2 && b.hp < b.maxHp * (b.games ? 0.35 : 0.68)) { b.games++; b.state = 'whistleWind'; b.t = 0; b.vx = b.vy = 0; say(b, 'POOL GAMES! EVERYONE IN!', 1.8, true); return true; }
      if (dx > 140 && dx < 620 && chance(rage ? 0.7 : 0.5)) { b.state = 'shoutWind'; b.t = 0; b.vx = b.vy = 0; faceP(); popWord(b.x, b.y, 190, '! JUMP !', true); say(b, pick(['LISTEN UP!', 'CAN EVERYONE HEAR ME?']), 1.2, true); return true; }
      return false;
    }
    case 'shoutWind': b.vx = b.vy = 0; faceP(); if (b.t > 0.75 * D().wind) { b.state = 'shout'; b.t = 0; magBlast(b, rage); } return true;
    case 'shout': b.vx = b.vy = 0; if (b.t > 0.6) { if (!b.shots) b.shots = 0; b.shots++; if (b.shots % 2 === 0) bDaze(b, 1.5, 'HOARSE!'); else { b.state = 'rest'; b.t = 0; b.cool = rand(1.2, 2); } } return true;
    case 'whistleWind': b.vx = b.vy = 0; if (b.t > 0.6) { b.state = 'whistle'; b.t = 0; sfx('whistle'); popWord(b.x, b.y, 200, 'PHWEEEET!', true);
      spawnGroup([['mlilo', 'L'], ['mlilo', 'R'], [rage ? 'mbucket' : 'mtowel', 'R']]); } return true;
    case 'whistle': if (b.t > 0.8) { b.state = 'rest'; b.t = 0; b.cool = 2; } return true;
  }
  return false;
}
function magBlast(b, rage) {   // the megaphone: a wave rolls along his lane both ways (jump it or be out of the lane)
  sfx('airhorn'); addShake(5); popWord(b.x + b.face * 40, b.y, 150, 'MEGAPHONE!', true);
  hazards.push({ kind: 'wave', x: b.x + b.face * 30, y: b.y, vx: b.face * (rage ? 520 : 440), t: 0 });
  if (rage) hazards.push({ kind: 'wave', x: b.x - b.face * 30, y: b.y, vx: -b.face * 440, t: 0 });
}

// ================================================================== the Crawl Leader: waves the flag and the crowd comes
function magCrawl(f, dt) {
  f.rallyT = (f.rallyT == null ? rand(4, 6) : f.rallyT) - dt;
  if (f.state === 'rallying') { f.vx = f.vy = 0; if (f.t > 0.9) { f.state = 'hover'; f.t = 0; } return nlOwn(f, dt); }
  if (f.state === 'rallyWind') { f.vx = f.vy = 0; if (f.t > 0.5) { f.state = 'rallying'; f.t = 0; sfx('whistle'); popWord(f.x, f.y, 180, 'FOLLOW THE FLAG!', true);
    const n = foes.filter(o => canBeHit(o) && !o.boss).length; if (n < 6) spawnGroup([[pick(['mdisco', 'mdiscog', 'mhen']), 'R'], [pick(['mstag', 'mtout', 'mshot']), 'L']]); } return nlOwn(f, dt); }
  if (f.rallyT <= 0 && canBeHit(f) && ['hover', 'idle', 'walk', 'approach'].includes(f.state)) {
    f.rallyT = rand(8, 11); f.state = 'rallyWind'; f.t = 0; say(f, 'NEXT BAR, PEOPLE!', 1.4, true); if (f.token) releaseToken(f, 0.4);
    return nlOwn(f, dt);
  }
  return false;
}

// ================================================================== the Headmaster: DETENTION freezes whoever's in front of him
function magHead(b, dt, rage) {
  const p = player, dx = Math.abs(p.x - b.x), dy = Math.abs(p.y - b.y);
  const faceP = () => { if (Math.abs(p.x - b.x) > 8) b.face = Math.sign(p.x - b.x); };
  if (!b.assembly) b.assembly = 0;
  switch (b.state) {
    case 'idle': case 'walk': {
      if (b.cool > 0 || !playerTargetable()) return false;
      if (b.assembly < 2 && b.hp < b.maxHp * (b.assembly ? 0.33 : 0.66)) { b.assembly++; b.state = 'rest'; b.t = 0; say(b, 'ASSEMBLY! EVERYONE IN THE HALL!', 2, true);
        popWord(b.x, b.y, 200, 'ASSEMBLY!', true); spawnGroup([['mdisco', 'L'], ['mdiscog', 'R'], [rage ? 'mstag' : 'mdisco', 'R']]); return true; }
      if (dx > 90 && dx < 520 && dy < 80 && chance(rage ? 0.65 : 0.45)) { b.state = 'detWind'; b.t = 0; b.vx = b.vy = 0; faceP(); popWord(b.x, b.y, 190, '! JUMP !', true); say(b, 'YOU, BOY!', 1.1, true); return true; }
      return false;
    }
    case 'detWind': b.vx = b.vy = 0; faceP(); if (b.t > 0.8 * D().wind) { b.state = 'det'; b.t = 0; magDetention(b); } return true;
    case 'det': b.vx = b.vy = 0; if (b.t > 0.7) { if (b.caught) { b.state = 'rest'; b.t = 0; b.cool = 1.4; } else bDaze(b, 1.6, 'NOBODY LISTENS!'); } return true;
  }
  return false;
}
function magDetention(b) {
  sfx('whistle'); addShake(4); b.caught = false;
  for (const p of players()) {
    const front = Math.sign(p.x - b.x) === b.face, dx = Math.abs(p.x - b.x), dy = Math.abs(p.y - b.y);
    if (!front || dx > 540 || dy > 90 || p.z > 16 || !canBeHit(p) || p.state === 'down' || p.state === 'getup') continue;
    b.caught = true; p.state = 'hurt'; p.t = -0.9; p.vx = p.vy = 0; p.atk = null; p.running = false;
    popWord(p.x, p.y, 170, 'DETENTION!', true);
  }
  if (!b.caught) popWord(b.x + b.face * 60, b.y, 160, 'DETENTION!', false);
}

// ================================================================== the TV crew: ON AIR doubles the points
function magTvStart() {
  const cam_ = makeNpc('mcam', 220, FT + 14), pres = makeNpc('mpres', 160, FT + 18);
  cam_.face = pres.face = 1; cam_.state = pres.state = 'idle'; cam_.hp = pres.hp = 0;
  S.npcs.push(cam_, pres);
  if (S.viewers == null) S.viewers = 0;
  return { cam: cam_, pres, onT: 3, on: false, tx: 220, walkT: 0 };
}
function magOnAir() { return !!(S && S.tv && S.tv.on && magOn() && mode === 'play'); }
function magTvTick(dt) {
  const tv = S.tv, c = tv.cam, pr = tv.pres; tv.onT -= dt;
  if (tv.onT <= 0) { tv.on = !tv.on; tv.onT = tv.on ? rand(6, 8) : rand(4, 6); if (tv.on) { sfx('page'); popWord(c.x, c.y, 160, 'ON AIR', false); } }
  // they drift along the back of the street, keeping a few steps from the fight, the camera always on you
  tv.walkT -= dt; if (tv.walkT <= 0) { tv.walkT = rand(3, 5); tv.tx = clamp(player.x + (player.x > W / 2 ? -1 : 1) * rand(160, 260), 80, W - 80); }
  for (const [n, off] of [[c, 0], [pr, -60 * Math.sign(player.x - c.x || 1)]]) {
    const tx = tv.tx + off, ty = FT + 14;
    if (Math.abs(n.x - tx) > 8) { npcWalkTo(n, tx, ty, 70, dt); } else { n.state = 'idle'; n.vx = n.vy = 0; }
    if (n.state === 'idle') n.face = Math.sign(player.x - n.x) || 1;
  }
}
function magTvDraw() {
  const tv = S.tv, c = tv.cam;
  const x = Math.round((c.x - cam.x)), y = c.y - 112;
  if (tv.on && Math.floor(time * 3) % 2 === 0) { ctx.fillStyle = '#ff2a2a'; ctx.beginPath(); ctx.arc(x + c.face * 26, y + 40, 5, 0, Math.PI * 2); ctx.fill(); }
  // the plate, bottom middle (clear of the HUD at the top and the touch buttons in the corners)
  const px = W / 2 - 110, py = H - 54;
  ctx.save(); ctx.fillStyle = tv.on ? 'rgba(120,0,0,0.85)' : 'rgba(10,12,24,0.75)'; ctx.fillRect(px, py, 220, 44);
  pxText(tv.on ? '● ON AIR  x2' : 'OFF AIR', W / 2, py + 15, 12, tv.on ? '#ffffff' : '#9aa0b8');
  pxText('VIEWERS ' + (S.viewers || 0).toLocaleString('en-GB'), W / 2, py + 32, 10, '#ffe08a'); ctx.restore();
}
// every point scored on air counts double, and pulls in viewers
{ const base = addScore;
  addScore = function (n, raw) {
    if (Number.isFinite(n) && n > 0 && magOnAir()) { S.viewers = (S.viewers || 0) + Math.round(n * 7); return base(n * 2, raw); }
    return base(n, raw);
  };
}
