// ================================================================== MAGALUF 2012 (Version 86, rebuilt in Version 87)
// Byron's stag do, June 2012, between Nightlife 2006 and Carp Diem. Design: tools/v86/MAGALUF_2012.md.
// Version 87: every stage scrolls, like the Version 64 stages: one long Meshy picture each (tools/v86/longbg.py carries
// the Version 86 paintings on to the right, tools/v64/meshy_bg.py stitches and tiles them into web/bg/meshy/<stage>_<n>.png),
// with the floor where the painted buildings meet the ground. Six stages: CHECK-IN, SCHOOL DISCO, then the night split
// three ways (BILLY NO MATES as Kelly, DOWN TO YOUR PANTS as Tim, LOST PROPERTY as Seb) and the ROOFTOP RAMPAGE at 4am.
// Sprites: tools/v85/foe_sheet.py and tools/v85/lad_sheet.py from the PixelLab characters in tools/v86/ART_LOG.md.
const MAG_KEYS = ['mag_check', 'mag_strip', 'mag_kelly', 'mag_tim', 'mag_seb', 'mag_roof'];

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
  // the hotel at 4am (Version 87)
  mgown: { name: 'DRESSING GOWN', hp: 46, speed: 96, dmg: 7, reach: 70, windup: 0.4, score: 240, ai: 'melee', combo2: true,
    lines: ['Some of us are trying to SLEEP.', "It's FOUR IN THE MORNING.", "I'm complaining to the rep.", 'Get off the ROOF!'] },
  mporter: { name: 'NIGHT PORTER', hp: 54, speed: 100, dmg: 8, reach: 74, windup: 0.42, score: 260, ai: 'melee', grab: true,
    lines: ['Room number?', 'Not on my shift.', 'Señor. SEÑOR.', 'The roof is closed.'] },
  msec: { name: 'SECURITY', hp: 70, speed: 92, dmg: 10, reach: 80, windup: 0.5, score: 300, ai: 'melee', kdAttack: true,
    lines: ['Down. Now.', 'Radio check. I have him.', 'You. Stop.', "We've had complaints."] },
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
  mmc: { name: 'MC EGO', hp: 420, speed: 110, dmg: 11, scale: 1.02, beatenWord: 'MIC DROPPED!', beatenLine: '...Who IS this guy?',
    sub: "Resident MC. He's never lost a clash.", intro: ['Who let HIM on the mic?', 'This is MY crowd, bruv.'],
    lines: ['Bars! BARS!', 'Make some noise!', "Is that your best?", 'Hands in the air!'], tick: (b, dt, rage) => magMc(b, dt, rage) },
  mseb: { name: 'SEB (RAGING)', hp: 720, speed: 125, dmg: 12, scale: 1.0, beatenWord: 'CALMED DOWN!', beatenLine: "...It's in my suitcase, isn't it.",
    sub: 'Lost wallet. Butter knife. Roof.', intro: ['WHERE IS MY WALLET?!', 'NOBODY LEAVES THIS ROOF.'],
    lines: ['MY WALLET!', 'First the watch. Now THIS.', 'WHO TOOK IT?!', 'I AM CALM.'], tick: (b, dt, rage) => magSebBoss(b, dt, rage) },
  msecboss: { name: 'HEAD OF SECURITY', hp: 440, speed: 96, dmg: 13, scale: 1.12, beatenWord: 'OFF DUTY!', beatenLine: '...I am not paid enough for this.',
    sub: 'Twenty years on nights. Never lost a guest.', intro: ['Off the roof. Now.', 'Put. The knife. Down.'],
    lines: ['Radio check!', 'Backup to the roof!', 'You are barred. From the island.', 'Down. NOW.'], tick: (b, dt, rage) => magSecBoss(b, dt, rage) },
});
['mrep', 'mhead', 'mcrawl', 'mmc', 'mseb', 'msecboss'].forEach(k => NO_EXTRA.add(k));
// Version 88: Tim's feedback, "boss fights are just hit a bunch, get knocked down, rinse repeat". Every Magaluf boss now
// has three things on top of his own moves (magBossLayer, run before them):
// - a guard: land six hits on him inside two and a half seconds and he covers up (BLOCKED!, hits do nothing), then
//   shoves out in front of him. Back off or jump when you see it; throws, jump attacks and specials still get through
//   the moment the guard drops. Mashing stops working; his openings (a missed move, a daze) are where the damage goes.
// - SECOND WIND at half health: he stops, glows and stamps a shock ring out across the floor (jump it), and from then on
// - his rain (things thrown up that land on rings marked round you: move off them) and, for most, a big leap at you
//   (the shadow shows where he lands; if he lands on nobody he's stuck, dazed, for a free beating).
const MAG_BOSS_FX = {
  mrep: { rain: 'BEACH BALLS!', rainLine: 'INFLATABLES, EVERYONE!', leap: 'BELLY FLOP!', leapLine: 'CANNONBALL!' },
  mhead: { rain: 'BOARD RUBBERS!', rainLine: 'HEADS DOWN!', leap: null },
  mmc: { rain: 'BOTTLES!', rainLine: 'CROWD! GET HIM!', leap: 'STAGE DIVE!', leapLine: 'CATCH ME!' },
  mseb: { rain: 'SUITCASE!', rainLine: 'HAVE MY SOCKS!', leap: null },
  msecboss: { rain: 'RADIOS!', rainLine: 'ALL UNITS!', leap: 'BODY SLAM!', leapLine: 'DOWN. NOW.' },
};
['mrep', 'mhead', 'mmc', 'mseb', 'msecboss'].forEach(k => {
  const d = FOES[k]; if (!d || !d.tick) return; const own = d.tick;
  d.tick = (b, dt, rage) => magBossLayer(b, dt, rage) || own(b, dt, rage);
});
function magBossLayer(b, dt, rage) {
  if (!magOn() || b.state === 'beaten' || b.state === 'enter' || b.state === 'down' || b.state === 'getup') return false;
  const fx = MAG_BOSS_FX[b.kind] || MAG_BOSS_FX.mrep, p = player, dx = Math.abs(p.x - b.x), dy = Math.abs(p.y - b.y);
  const faceP = () => { if (Math.abs(p.x - b.x) > 8) b.face = Math.sign(p.x - b.x); };
  if (b.magGuardT > 0) b.magGuardT -= dt;
  if (b.magRainCd > 0) b.magRainCd -= dt; if (b.magLeapCd > 0) b.magLeapCd -= dt;
  // second wind, once
  if (!b.magP2 && b.hp < b.maxHp * 0.5 && b.dazedT <= 0 && !/^mleap|^mguard|^mcounter/.test(b.state)) {
    b.magP2 = true; b.state = 'mwind2'; b.t = 0; b.vx = b.vy = 0; b.inv = 1.4; b.magRainCd = 1.6; b.magLeapCd = 4;
    popWord(b.x, b.y, 230, 'SECOND WIND!', true); say(b, pick(['RIGHT. NOW I\'M ANGRY.', "That's IT.", 'ROUND TWO.']), 2, true); sfx('special'); addShake(5);
    return true;
  }
  switch (b.state) {
    case 'mwind2':
      b.vx = b.vy = 0; if (chance(dt * 20)) parts.push({ k: 'ring', x: b.x, y: b.y, z: 60, face: 1, t: 0, life: 0.5, col: '255,120,60' });
      if (b.t > 0.9) { b.state = 'rest'; b.t = 0; b.cool = 0.8; b.fx.push({ k: 'shock', x: b.x, y: b.y, r: 30, t: 0, life: 0.9 }); sfx('boom'); addShake(8); popWord(b.x, b.y, 180, '! JUMP !', true); }
      return true;
    case 'mguard':   // covering up: hits bounce off (applyHit below), then the shove
      b.vx = b.vy = 0; faceP();
      if (b.magGuardT <= 0) { b.state = 'mcounter'; b.t = 0; sfx('swing'); popWord(b.x + b.face * 50, b.y, 170, 'SHOVE!', false); }
      return true;
    case 'mcounter':
      b.vx = b.face * 260 * Math.max(0, 1 - b.t * 3); b.vy = 0;
      if (!b.hitP && b.t > 0.05 && b.t < 0.3 && pHittable(30) && (p.x - b.x) * b.face > -10 && dx < 120 && dy < 34) { b.hitP = true; hitP(b, 9, b.face, true, 420); }
      if (b.t > 0.45) { b.state = 'rest'; b.t = 0; b.cool = 0.6; b.hitP = false; }
      return true;
    case 'mrainWind':
      b.vx = b.vy = 0; faceP();
      if (b.t > 0.6 * D().wind) {
        b.state = 'mrain'; b.t = 0; sfx('throw'); popWord(b.x, b.y, 200, fx.rain, true);
        const n = rage ? 6 : 4;
        for (let i = 0; i < n; i++) {
          const a = i / n * Math.PI * 2 + rand(-0.3, 0.3), r = i === 0 ? 0 : rand(50, 120);
          hazards.push({ kind: 'skyball', hostile: true, x: clamp(p.x + Math.cos(a) * r, cam.x + 40, cam.x + W - 40), y: clamp(p.y + Math.sin(a) * r * 0.4, FT + 6, FB - 6), sx: b.x, t: -i * 0.14, fall: 0.95, pw: 1 });
        }
      }
      return true;
    case 'mrain': b.vx = b.vy = 0; if (b.t > 1.1) { b.state = 'rest'; b.t = 0; b.cool = 0.7; } return true;   // arms up, wide open
    case 'mleapWind':
      b.vx = b.vy = 0; faceP();
      if (b.t > 0.55 * D().wind) { const fl = 0.8; b.state = 'mleap'; b.t = 0; b.hitP = false; b.vz = GRAV * fl / 2; b.z = 1; b.landed = false;
        b.ltx = clamp(p.x, cam.x + 50, cam.x + W - 50); b.lty = p.y; b.vx = (b.ltx - b.x) / fl; b.vy = (b.lty - b.y) / fl; sfx('jump'); say(b, fx.leapLine, 1.2, true); }
      return true;
    case 'mleap':
      if (chance(dt * 30)) parts.push({ k: 'ring', x: b.ltx, y: b.lty, z: 2, face: 1, t: 0, life: 0.25, col: '255,60,60' });
      if (b.landed || (b.z <= 0 && b.t > 0.3)) {
        b.landed = false; b.z = 0; b.vx = b.vy = 0; addShake(9); dust(b.x, b.y, 14, 90); sfx('heavy');
        if (S.gaps) { const g = magInGap(b.x, -2); if (g) b.x = b.x - g[0] < g[1] - b.x ? g[0] - 14 : g[1] + 14; }
        if (pHittable(40) && Math.abs(p.x - b.x) < 70 && Math.abs(p.y - b.y) < 34) { hitP(b, 14, Math.sign(p.x - b.x) || 1, true, 420); popWord(p.x, p.y, 160, fx.leap, false); b.state = 'rest'; b.t = 0; b.cool = 0.8; }
        else bDaze(b, 1.8, 'STUCK!', pick(['...Ow.', 'Give me a minute.', 'My back.']));
      }
      return true;
  }
  // his new moves, once the second wind is in
  if (b.magP2 && (b.state === 'idle' || b.state === 'walk') && b.cool <= 0 && playerTargetable()) {
    if (fx.leap && b.magLeapCd <= 0 && dx > 150 && dx < 520 && chance(dt * 1.6)) { b.state = 'mleapWind'; b.t = 0; b.vx = b.vy = 0; b.magLeapCd = rand(5, 7); popWord(b.x, b.y, 200, fx.leap, true); return true; }
    if (b.magRainCd <= 0 && chance(dt * 1.2)) { b.state = 'mrainWind'; b.t = 0; b.vx = b.vy = 0; b.magRainCd = rand(5.5, 7.5); say(b, fx.rainLine, 1.4, true); return true; }
  }
  return false;
}
// the guard: six hits in two and a half seconds on a Magaluf boss who isn't dazed, down or mid-move, and he covers up
const MAG_BOSS_KINDS = new Set(['mrep', 'mhead', 'mmc', 'mseb', 'msecboss']);
{ const base = applyHit;
  applyHit = function (a, t, k, dir) {
    if (t && t.boss && MAG_BOSS_KINDS.has(t.kind) && magOn()) {
      if (t.state === 'mguard' || t.state === 'mwind2') {   // bounces off
        if (!t.blockT || time - t.blockT > 0.15) { t.blockT = time; sfx('clink'); popWord(t.x, t.y, 150, 'BLOCKED!', false); spark(t.x + (a ? Math.sign(a.x - t.x) : 0) * 20, t.y, 90, false); }
        if (a && a.kind === 'player') { a.vx = Math.sign(a.x - t.x || 1) * 160; }
        return;
      }
      if (a && a.kind === 'player' && !(t.dazedT > 0) && !['down', 'getup', 'beaten', 'thrown', 'held'].includes(t.state) && !/Wind$|^mleap|^mrain/.test(t.state)) {
        const now = time; t.magHits = (t.magHits || []).filter(h => now - h < 2.5); t.magHits.push(now);
        if (t.magHits.length >= 6 && !k.sp && a.z <= 4) {
          base(a, t, k, dir); if (t.hp <= 0 || t.state === 'beaten') return;
          t.magHits = []; t.state = 'mguard'; t.t = 0; t.magGuardT = 0.9; t.vx = t.vy = 0; t.atk = null; t.hitP = false;
          popWord(t.x, t.y, 190, 'GUARD!', true); say(t, pick(['Nope.', 'Not today.', 'Is that it?']), 1.2, true);
          return;
        }
      }
    }
    return base(a, t, k, dir);
  };
}
BOSS_CARD.mrep = ['THE REP', "Pool Olympics, lads! Everyone in!", ['mrep']];
BOSS_CARD.mhead = ['THE HEADMASTER', 'No running in the corridors!', ['mhead']];
BOSS_CARD.mcrawl = ['THE CRAWL LEADER', 'Follow the flag!', ['mcrawl']];
BOSS_CARD.mmc = ['MC EGO', 'This is MY crowd, bruv.', ['mmc']];
BOSS_CARD.mseb = ['SEB', 'WHERE IS MY WALLET?!', ['mseb']];
BOSS_CARD.msecboss = ['HEAD OF SECURITY', 'Put. The knife. Down.', ['msecboss']];
['mhen', 'mshot', 'mdiscog'].forEach(k => { try { FOE_FEMALE.add(k); } catch (e) {} });
// the Head of Security is the Security sheet, bigger
if (SPRITE_META.msec) { SPRITE_META.msecboss = SPRITE_META.msec; SPRITE_ALIAS.msecboss = 'msec'; }
if (FOE_FRAMES.msec) FOE_FRAMES.msecboss = FOE_FRAMES.msec;
// each kind's own moves on its own row (the sheets' FOE_FRAMES come from the v85 foes block, earlier in the page)
{
  const F = FOE_FRAMES;
  if (F.mshot) { F.mshot.wind = { throwWind: 'throw' }; F.mshot.hits = { throwing: 'throw' }; }
  if (F.mrep) { F.mrep.wind = { shoutWind: 'shout', whistleWind: 'shout' }; F.mrep.hits = { shout: 'shout', whistle: 'shout' }; }
  if (F.mhead) { F.mhead.wind = { detWind: 'detention' }; F.mhead.hits = { det: 'detention' }; }
  if (F.mcrawl) { F.mcrawl.wind = { rallyWind: 'rally' }; F.mcrawl.hits = { rallying: 'rally' }; }
  if (F.mmc) { F.mmc.wind = { spitWind: 'spit', hypeWind: 'hype' }; F.mmc.hits = { spit: 'spit', hype: 'hype' }; }
  if (F.mseb) { F.mseb.wind = { rantWind: 'rant', leapWind: 'tvpose', scWind: 'attack', sc3w: 'attack', chargeWind: 'attack', poseWind: 'tvpose' };
    F.mseb.hits = { rant: 'rant', leap: 'tvpose', sc1: 'attack', sc2: 'attack', sc3: 'attack', charge: 'attack', pose: 'tvpose' }; }   // Version 89: the combo, RAMPAGE and EVERYBODY OUT
  // Version 88: the boss layer's moves on rows each boss already has: second wind and the rain on his own big move
  // (the Rep's shout, the Headmaster's detention, MC Ego's hype, Seb's TV pose), the guard, shove and leap on his attack
  const own = { mrep: 'shout', mhead: 'detention', mmc: 'hype', mseb: 'tvpose', msecboss: 'attack' };   // rows shaped like a move (pre, hit, post)
  for (const k in own) {
    const f = F[k]; if (!f) continue; const o = f[own[k]] && f[own[k]].pre ? own[k] : 'attack';
    f.wind = Object.assign({}, f.wind || {}, { mwind2: o, mguard: 'attack', mrainWind: o, mleapWind: 'attack' });
    f.hits = Object.assign({}, f.hits || {}, { mcounter: 'attack', mrain: o, mleap: 'attack' });
  }
}
if (!FOE_HIT.punch) FOE_HIT.punch = 'attack';   // the strangers who fight for Kelly use the allies' punch

// ---------------------------------------------------------------- the stages (lengths and floors: tools/v64/stages.json)
const MAG_G = (...a) => a;
Object.assign(STAGES, {
  mag_check: { era: 2012, title: 'CHECK-IN', sub: "Magaluf. June 2012. Byron's stag do.", bg: 'mag_check', ft: 374, fb: 522, len: 3100,
    music: 'magcheck', aggro: 3, aa: 0.4, intro: 'magIntro', magPool: 1950, magFloors: [[0, 374, 522], [1560, 386, 428]], waves: [
      { at: 0, event: 'arrive' },
      { at: 320, groups: [MAG_G(['mtowel', 'R'], ['mlilo', 'L']), MAG_G(['mhen', 'R'], ['mtowel', 'R'])] },
      { at: 860, groups: [MAG_G(['mhen', 'R'], ['mhen', 'L'], ['mtowel', 'R']), MAG_G(['mlilo', 'R'], ['mbucket', 'R'])], food: 'gelato' },
      { at: 1560, event: 'poolHow' },
      { at: 1700, groups: [MAG_G(['mlilo', 'R'], ['mtowel', 'L'], ['mlilo', 'R']), MAG_G(['mhen', 'R'], ['mtowel', 'L'], ['mbucket', 'R'])] },
      { at: 2150, groups: [MAG_G(['mbucket', 'R'], ['mlilo', 'L'], ['mhen', 'R'], ['mtowel', 'R']), MAG_G(['mlilo', 'R'], ['mhen', 'L'], ['mtowel', 'R'])], food: 'gelato' },
      { at: 'end', boss: 'mrep', title: 'THE REP' }] },
  mag_strip: { era: 2012, title: 'SCHOOL DISCO', sub: '11pm. The strip. Fancy dress.', bg: 'mag_strip', ft: 428, fb: 516, len: 3820,
    music: 'magstrip', aggro: 3, aa: 0.45, intro: 'magStrip', outro: 'magSplit', magTv: true, waves: [
      { at: 0, event: 'stripHow' },
      { at: 300, groups: [MAG_G(['mtout', 'R'], ['mdisco', 'L'], ['mshot', 'R']), MAG_G(['mdiscog', 'R'], ['mtout', 'R'])] },
      { at: 800, groups: [MAG_G(['mstag', 'R'], ['mstag', 'L'], ['mdisco', 'R']), MAG_G(['mshot', 'R'], ['mdiscog', 'L'], ['mtout', 'R'])], food: 'pizza' },
      { at: 1250, event: 'byronId' },
      { at: 1350, groups: [MAG_G(['mbucket', 'R'], ['mdisco', 'L'], ['mhen', 'R']), MAG_G(['mstag', 'R'], ['mdiscog', 'L'], ['mshot', 'R'])] },
      { at: 1900, groups: [MAG_G(['mtout', 'R'], ['mbucket', 'L'], ['mdisco', 'R'], ['mhen', 'R']), MAG_G(['mstag', 'R'], ['mshot', 'L'])], food: 'kebab' },
      { at: 2450, mini: true, miniKind: 'mcrawl', title: 'THE CRAWL LEADER', groups: [MAG_G(['mcrawl', 'R'], ['mdisco', 'L']), MAG_G(['mdiscog', 'R'], ['mstag', 'L'], ['mshot', 'R'])], food: 'chips' },
      { at: 'end', event: 'clubDoor' },
      { at: 'end', boss: 'mhead', title: 'THE HEADMASTER' }] },
  mag_kelly: { era: 2012, title: 'BILLY NO MATES', sub: '1:10am. Kelly, on his own.', bg: 'mag_kelly', ft: 374, fb: 522, len: 3100,
    music: 'magkelly', aggro: 3, aa: 0.45, intro: 'magKelly', magCanon: ['kelly', 'marc'], waves: [
      { at: 0, event: 'kellyHow' },
      { at: 220, groups: [MAG_G(['mstag', 'R'], ['mhen', 'R']), MAG_G(['mdisco', 'R'], ['mshot', 'L'])] },
      { at: 420, event: 'pantsRun' },
      { at: 700, event: 'strangers' },
      { at: 760, groups: [MAG_G(['mbucket', 'R'], ['mdiscog', 'R'], ['mstag', 'L']), MAG_G(['mhen', 'R'], ['mtout', 'R'])], food: 'chips' },
      { at: 1300, event: 'marcJoins' },
      { at: 1400, groups: [MAG_G(['mstag', 'R'], ['mstag', 'R'], ['mdisco', 'L']), MAG_G(['mshot', 'R'], ['mbucket', 'R'], ['mhen', 'L'])] },
      { at: 1850, event: 'byron' },
      { at: 2000, groups: [MAG_G(['mtout', 'R'], ['mdiscog', 'L'], ['mstag', 'R']), MAG_G(['mbucket', 'R'], ['mdisco', 'R'])], food: 'kebab' },
      { at: 'end', event: 'mcHow' },
      { at: 'end', boss: 'mmc', title: 'MC EGO' }] },
  mag_tim: { era: 2012, title: 'DOWN TO YOUR PANTS', sub: '1:52am. Tim, on his own.', bg: 'mag_tim', ft: 425, fb: 522, len: 3100,
    music: 'magtim', aggro: 3, aa: 0.45, intro: 'magTim', outro: 'magTaxi', magCanon: ['tim', null], magPants: true, waves: [
      { at: 0, event: 'pantsHow' },
      { at: 260, groups: [MAG_G(['mtout', 'R'], ['mstag', 'L']), MAG_G(['mhen', 'R'], ['mshot', 'R'])] },
      { at: 700, groups: [MAG_G(['mstag', 'R'], ['mdisco', 'R'], ['mhen', 'L']), MAG_G(['mbucket', 'R'], ['mtout', 'R'])], food: 'pizza' },
      { at: 1000, event: 'kellySpot' },
      { at: 1300, groups: [MAG_G(['mdiscog', 'R'], ['mstag', 'R'], ['mshot', 'L']), MAG_G(['mbucket', 'R'], ['mhen', 'R'], ['mtout', 'L'])] },
      { at: 1650, event: 'byron' },
      { at: 1800, groups: [MAG_G(['mstag', 'R'], ['mstag', 'R'], ['mdisco', 'L']), MAG_G(['mtout', 'R'], ['mshot', 'R'])], food: 'chips' },
      { at: 'end', event: 'taxi' }] },
  mag_seb: { era: 2012, title: 'LOST PROPERTY', sub: '3:05am. Seb, Sam and Pearcy.', bg: 'mag_seb', ft: 408, fb: 522, len: 3100,
    music: 'magseb', aggro: 3, aa: 0.45, intro: 'magSeb', magCanon: ['seb', 'sam'], magRage: true, waves: [
      { at: 0, event: 'walletHow' },
      { at: 260, groups: [MAG_G(['mstag', 'R'], ['mbucket', 'R']), MAG_G(['mhen', 'R'], ['mdisco', 'L'], ['mtout', 'R'])] },
      { at: 760, groups: [MAG_G(['mdiscog', 'R'], ['mstag', 'R'], ['mshot', 'L']), MAG_G(['mbucket', 'R'], ['mhen', 'R'])], food: 'kebab' },
      { at: 1150, event: 'byron' },
      { at: 1300, groups: [MAG_G(['mtout', 'R'], ['mstag', 'R'], ['mdisco', 'L']), MAG_G(['mstag', 'R'], ['mbucket', 'R'], ['mhen', 'L'])] },
      { at: 1850, groups: [MAG_G(['mshot', 'R'], ['mdiscog', 'R'], ['mstag', 'L']), MAG_G(['mtout', 'R'], ['mbucket', 'R'])], food: 'chips' },
      { at: 2300, groups: [MAG_G(['mporter', 'R'], ['mgown', 'R']), MAG_G(['msec', 'R'], ['mgown', 'L'])] },
      { at: 'end', event: 'knife' }] },
  mag_roof: { era: 2012, title: 'ROOFTOP RAMPAGE', sub: '4:00am. The Inn. Seb is on the roof.', bg: 'mag_roof', ft: 330, fb: 522, len: 3100,
    music: 'magroof', aggro: 3, aa: 0.45, intro: 'magRoof', outro: 'magWallet', magGaps: [[1180, 1270], [2280, 2370]], waves: [
      { at: 0, event: 'roofArrive' },
      { at: 260, groups: [MAG_G(['mgown', 'R'], ['mporter', 'R']), MAG_G(['mgown', 'R'], ['msec', 'L'])] },
      { at: 800, groups: [MAG_G(['mporter', 'R'], ['mgown', 'R'], ['mgown', 'L']), MAG_G(['msec', 'R'], ['mporter', 'R'])], food: 'chips' },
      { at: 1500, groups: [MAG_G(['msec', 'R'], ['mgown', 'R'], ['mporter', 'L']), MAG_G(['mgown', 'R'], ['msec', 'R'])] },
      { at: 2000, groups: [MAG_G(['mporter', 'R'], ['msec', 'R'], ['mgown', 'L']), MAG_G(['msec', 'R'], ['mgown', 'R'], ['mporter', 'R'])], food: 'kebab' },
      { at: 'end', boss: 'mseb', title: 'SEB' }] },
});
// the painted pictures (tools/v64/stages.json): the tile counts and floors are filled in by tools/v86/longbg_keep.py
const MAG_TILES = { mag_check: 4, mag_strip: 4, mag_kelly: 4, mag_tim: 4, mag_seb: 4, mag_roof: 4 };
for (const k of MAG_KEYS) { MESHY_BG[k] = MAG_TILES[k]; ASSET_BG.push(...meshyFiles(k)); }
MAG_KEYS.forEach(k => { BOSS_MUSIC[k] = 'magboss'; });   // Version 88: the chapter's own boss theme
// Version 88: Magaluf's own soundtrack, made with PixelLab music in the Version 85 style (tools/v88/music.json). Each file in
// web/music/v88/<key>.mp3 plays its intro once, then loops. Until a file is there (or with ?oldmusic in the address) the
// stage plays the track it had before: a missing file falls back to `old`, exactly as a Version 85 track does.
const MAG_MUSIC = { magcheck: ['beach', 41.517, 87.144, 115.6, 124], magstrip: ['club', 40.658, 95.732, 125.1, 128], magkelly: ['lockdown', 39.915, 100.672, 131.2, 130], magtim: ['deepcover', 35.434, 107.687, 143.1, 132], magseb: ['codered', 34.064, 88.981, 124.9, 140], magroof: ['heist', 44.35, 127.813, 153.2, 138], magboss: ['boss2006', 34.435, 92.044, 127.5, 150] };   // key: [track it replaces, loop start, loop end, file length, bpm]
setTimeout(() => {
  for (const k in MAG_MUSIC) {
    const [was, from, to, end, bpm] = MAG_MUSIC[k], old = TRACKS[was];
    TRACKS[k] = /[?&]oldmusic\b/.test(location.search) ? old : { src: 'music/v88/' + k + '.mp3', from, loop: to - from, end, vol: 1, bpm, fb: (old && old.fb) || 'garage', old };
  }
}, 0);
BOSS_KEYS.add('magboss');

// the chapter goes between Nightlife 2006 and Carp Diem; every stage on the route is numbered in order again
ROUTE.splice(ROUTE.indexOf('arrival'), 0, ...MAG_KEYS);
ROUTE.forEach((k, i) => { STAGES[k].n = i + 1; });

// ---------------------------------------------------------------- the group chats and the comic pages
Object.assign(CHATS, {
  // Version 88b: Tim's feedback, "the text conversations are very short and not a lot of depth to the jokes". Longer
  // chats, and the night's jokes are planted early and paid off later: Seb's "safe place" (the wallet was in it all
  // along), Tim's one pair of pants, Marc walking everywhere rather than pay, Sam asleep wherever he sits down, Byron
  // looking 12, and nobody knowing where Byron was.
  magNow: [
    ['sys', 'Present day.'],
    ['byron', 'Ten years ago today. My stag.'],
    ['tim', "Ten years. I'm still not allowed back in that taxi rank."],
    ['kelly', 'seb was on the telly'],
    ['seb', "Don't."],
    ['pearcy', 'arms out. middle of the strip. absolutely livid'],
    ['marc', "Two million views, mate. It's all about the numbers."],
    ['sam', 'I watched it again last night.'],
    ['seb', 'WHY.'],
    ['sam', "Couldn't sleep."],
    ['kelly', 'first time sam couldnt sleep in his life'],
    ['byron', "I still don't know what actually happened that night."],
    ['tim', "Neither do we. You weren't there."],
    ['byron', 'It was MY stag.'],
    ['sam', 'It was in his suitcase.'],
    ['seb', "I SAID DON'T."],
  ],
  magIntro: [
    ['sys', 'June 2012. Magaluf.'],
    ['tim', 'Landed. Hotel is the Inn. There is a house across the road that is UPSIDE DOWN.'],
    ['pearcy', 'like on purpose'],
    ['tim', 'I hope so, Pearcy.'],
    ['marc', 'Mate. MATE. The sun. I was born for this.'],
    ['kelly', 'youve been here 4 minutes and youre already orange'],
    ['marc', "Bronzed. It's called bronzed."],
    ['seb', 'Passport, wallet, cash. All in my safe place. Learnt my lesson in 2006.'],
    ['pearcy', 'wheres the safe place'],
    ['seb', "That's the point of a safe place, Pearcy."],
    ['tim', "I've packed light. Uniform for tonight, swimmers, one pair of pants."],
    ['kelly', 'one'],
    ['tim', 'Efficient.'],
    ['byron', 'Ground rules. Nobody makes me wear anything stupid.'],
    ['sys', 'Pearcy changed the group name to "Byron\'s Stag (He Is 12)"'],
    ['byron', 'PEARCY'],
    ['sam', 'Just woke up on a sunbed. Where is everyone?'],
    ['tim', "Sam, we haven't checked in yet."],
    ['sam', 'Then whose sunbed is this.'],
  ],
  magStrip: [
    ['sys', '11pm. School disco night on the strip.'],
    ['tim', 'Right. Ties on heads. Tonight we stay TOGETHER. Seriously.'],
    ['kelly', 'you said that in 2006'],
    ['tim', 'And look how 2006 went.'],
    ['seb', 'Watch on. Passport in the safe place. Switched on.'],
    ['byron', 'Bouncer just asked if my mum knows where I am'],
    ['kelly', 'in fairness you look 12 in that'],
    ['byron', 'I am a grown man on my stag do'],
    ['pearcy', 'with a pencil case'],
    ['marc', "Buckets are ten euro. TEN. I'm not paying that."],
    ['marc', 'Bought three.'],
    ['sam', 'Is it bedtime yet'],
    ['pearcy', 'its 11'],
    ['sam', 'Exactly.'],
    ['seb', "There's a TV crew filming the strip. Nobody do anything stupid."],
    ['marc', 'Stupid? Mate. We are going to be FAMOUS.'],
  ],
  magSplit: [
    ['sys', '1:10am.'],
    ['tim', 'PING!!!'],
    ['tim', 'where r u'],
    ['kelly', 'lost every1'],
    ['pearcy', 'outside a kebab shop. dont know which one there are 40'],
    ['tim', 'Has anyone seen Byron?'],
    ['sam', 'He was in a conga.'],
    ['tim', 'Whose conga?'],
    ['sam', "Didn't recognise anyone in it."],
    ['seb', 'Everyone stop. Stay exactly where you are. I will come to you.'],
    ['pearcy', 'where are you seb'],
    ['seb', '...Unclear.'],
    ['tim', 'Battery on 4%. If I go quiet, meet at the hotel.'],
  ],
  magKelly: [
    ['sys', '1:10am. Kelly.'],
    ['kelly', 'in a bar. dont know any1 in it'],
    ['kelly', 'theyve adopted me tho'],
    ['kelly', 'a hen do has named me big kev'],
    ['marc', 'KELLY WHERE R U'],
    ['kelly', 'no idea mate. theres a disco floor and a bloke on the mic who thinks hes good'],
    ['marc', 'Is he good?'],
    ['kelly', 'mc mistre is about to find out'],
    ['marc', 'Coming. What is the bar called?'],
    ['kelly', 'its got a flamingo on it'],
    ['marc', "They've ALL got a flamingo on them, Kel."],
    ['kelly', 'this ones got 2'],
  ],
  magTim: [
    ['sys', '1:52am. Tim.'],
    ['tim', 'Lost everyone. Lost my blazer.'],
    ['seb', 'How have you lost your blazer'],
    ['tim', 'Lad in a toga took it. Called it a stag tax.'],
    ['kelly', 'was it byron'],
    ['tim', 'No. Different stag. There are SIX stags on this street.'],
    ['tim', 'Tie gone as well now.'],
    ['pearcy', 'are you being robbed one item at a time'],
    ['tim', "It's more of a slow negotiation."],
    ['tim', 'Heading for the taxi rank. Still got shirt, trousers, pants. Fine.'],
    ['seb', 'Do NOT lose the pants.'],
    ['tim', 'I have literally one pair, Seb.'],
  ],
  magTaxi: [
    ['sys', '2:30am.'],
    ['tim', 'In a cab.'],
    ['kelly', 'was that u running past the bar in ur pants??'],
    ['tim', "Don't."],
    ['marc', 'How much was it?'],
    ['tim', 'Double.'],
    ['marc', 'DOUBLE? Mate. Should have walked. I walked from Charing Cross.'],
    ['kelly', 'you walked to bromley marc. took you 5 hours'],
    ['marc', 'Character building.'],
    ['tim', 'Driver says if I sit on the seat it\'s another twenty.'],
    ['pearcy', 'where are you sitting'],
    ['tim', 'A newspaper.'],
  ],
  magSeb: [
    ['sys', '3:05am. Seb, Sam and Pearcy.'],
    ['pearcy', 'heading back up the hill'],
    ['seb', 'Small issue.'],
    ['seb', 'WALLET IS GONE.'],
    ['sam', 'Have you checked your pockets?'],
    ['seb', 'I HAVE CHECKED MY POCKETS SAM'],
    ['pearcy', 'did you check the safe place'],
    ['seb', "The wallet doesn't go in the safe place on a night out, Pearcy. The safe place is for the PASSPORT."],
    ['sam', 'Where did you have it last?'],
    ['seb', 'If I knew that it would not be LOST, would it.'],
    ['seb', 'First the watch. Now the WALLET. This island is a den of thieves.'],
    ['pearcy', 'the watch was a different island'],
    ['seb', 'ALL ISLANDS.'],
    ['sam', "I'm just going to sit down for a minute."],
    ['pearcy', 'dont let sam sit down'],
    ['sys', 'Sam is typing...'],
    ['sys', 'Sam stopped typing.'],
  ],
  magRoof: [
    ['sys', '4:00am. The Inn.'],
    ['tim', '@ hotel'],
    ['kelly', '@ hotel. marcs with me. he walked'],
    ['marc', 'Character building.'],
    ['pearcy', 'PING!!!'],
    ['pearcy', 'SEB IS ON THE ROOF'],
    ['tim', 'Which roof'],
    ['pearcy', 'all of them. hes going between them'],
    ['sam', 'He has a butter knife.'],
    ['tim', 'Why has he got a butter knife?'],
    ['sam', 'Says he wants to look the thief in the eye.'],
    ['kelly', 'with a butter knife'],
    ['sam', 'It was the only knife in the room.'],
    ['byron', 'evening lads whats going on'],
    ['tim', 'BYRON. WHERE HAVE YOU BEEN?'],
    ['byron', "Tell you later. Why is Seb on the roof?"],
    ['tim', 'Wallet.'],
    ['byron', 'Ah.'],
  ],
  magWallet: [
    ['sys', '4:40am.'],
    ['sam', 'Found it.'],
    ['sam', 'It was in your suitcase.'],
    ['pearcy', 'the safe place'],
    ['seb', '...'],
    ['seb', 'I would like everyone to delete this chat.'],
    ['kelly', 'screenshotted'],
    ['marc', 'Screenshotted, mate.'],
    ['tim', 'Screenshotted. Printed. Laminating it tomorrow.'],
    ['pearcy', 'and you were on the telly'],
    ['seb', 'I was NOT on the telly.'],
    ['sys', 'Sam shared a link: "Strip Life: Majorca, Episode 3"'],
    ['seb', 'Oh no.'],
    ['byron', 'Best stag ever. Where was everyone?'],
    ['tim', 'Where were YOU?'],
    ['byron', '...Long story.'],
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
  ptaxi: { lay: 'L2', title: 'DOUBLE FARE', sub: '2:30AM', panels: [
    { cap: 'Nobody would take him.', say: [['tim', 'COME BACK!', 0.5, 0.1]] },
    { cap: 'Until one driver heard the words "double it".' } ] },
  proof: { lay: 'L3', title: 'THE ROOF', sub: '4:00AM', panels: [
    { cap: 'Everyone got back to the Inn at the same time.' },
    { cap: 'And looked up.', say: [['tim', 'Is that... Seb?', 0.5, 0.1]] },
    { cap: 'Balcony to balcony. Butter knife in hand.' } ] },
  pwallet: { lay: 'L2', title: 'LOST PROPERTY', sub: '4:40AM', panels: [
    { cap: 'Sam checked the suitcase.', say: [['sam', 'Seb.', 0.5, 0.1]] },
    { cap: 'It was in his suitcase.' } ] },
});
COMIC_BEFORE.magIntro = 'pmag';
COMIC_BEFORE.magStrip = 'pdisco';
COMIC_AFTER.magSplit = 'ptv';
COMIC_AFTER.magTaxi = 'ptaxi';
COMIC_BEFORE.magRoof = 'proof';
COMIC_BEFORE.magWallet = 'pwallet';
setTimeout(() => Object.assign(ORP_HOW_SHORT, { 'POOL OLYMPICS': 'Knock them down by the pool edge: SPLASH!', 'THE STRIP': 'The red light means ON AIR: points double.',
  'BILLY NO MATES': 'Strangers fight for you until their drinks run out.', 'DOWN TO YOUR PANTS': 'Every hit costs a bit of uniform.',
  'LOST PROPERTY': "Seb's rage fills as he's hit: then he hits back harder.", 'ROOFTOP RAMPAGE': 'Jump the gaps between the roofs.', 'MC CLASH': 'Hit on the beat to win the crowd.' }), 0);   // declared further down the page (Version 79)

// ---------------------------------------------------------------- trophies (Version 88; the list is declared further down the page)
// Version 88: the bosses' intro cards (tools/v86/bosscards.py). Seb's card is still to paint.
Object.assign(BOSS_ART, { 'THE REP': 'mrep', 'THE CRAWL LEADER': 'mcrawl', 'THE HEADMASTER': 'mhead', 'MC EGO': 'mmc', 'HEAD OF SECURITY': 'msecboss', 'SEB (RAGING)': 'mseb' });
const MAG_ACH = [
  { id: 'cmag', name: 'Lost Property', what: 'Finish Magaluf 2012', tab: 2000 },
  { id: 'mtv', name: 'As Seen on TV', what: 'Pull in 100,000 viewers on the strip', tab: 2000 },
  { id: 'mfare', name: 'Double Fare', what: 'Get a cab home from the taxi rank', tab: 1000 },
  { id: 'mpants', name: 'Bare Minimum', what: 'Get the cab in nothing but your pants', tab: 2000 },
  { id: 'mstag', name: "Where's the Stag?", what: 'Spot Byron in all three stories of the night', tab: 3000 },
  { id: 'mmc', name: 'MC Mistre', what: 'Win the crowd off MC Ego', tab: 1000 },
];
setTimeout(() => { if (typeof ACH_LIST === 'undefined') return; for (const a of MAG_ACH) if (!ACH_BY_ID[a.id]) { ACH_LIST.push(a); ACH_BY_ID[a.id] = a; } }, 0);
function magAch(id) { try { if (typeof achGive === 'function') achGive(id); } catch (e) { /* trophies optional */ } }

// ---------------------------------------------------------------- the 2012 chats: BlackBerry Messenger (Version 88)
// The present day comes first, on today's phones; then 2012, on a BlackBerry: BBM, a group, PING!!!, D and R.
{ const base = openChat;
  openChat = function (lines, next, headline, era) {
    if (lines === CHATS.magIntro && !(next && next.magNow)) { const after = () => { if (next) next(); }; after.magNow = true;
      return base(CHATS.magNow, () => openChat(lines, after, headline, era), 'NOW'); }
    base(lines, next, headline, era);
    if (era == 2012 && chat && chat.group === 'Brokeback Mackerel') chat.group = "Byron's Stag Do";
  };
}
{ const base = drawChat;
  drawChat = function () { if (chat && chat.era == 2012) { drawBlackBerry(); return; } base(); };
}
function magChatClock() {   // the time on the phone: the last time the chat has mentioned so far
  let t = '23:58';
  for (let i = 0; i < chat.shown; i++) { const m = chat.lines[i][0] === 'sys' && /(\d{1,2}):(\d\d)\s*(am|pm)?/i.exec(chat.lines[i][1]); if (m) t = String(+m[1] + (m[3] && /pm/i.test(m[3]) && +m[1] < 12 ? 12 : 0)).padStart(2, '0') + ':' + m[2]; else if (chat.lines[i][0] === 'sys' && /11pm/.test(chat.lines[i][1])) t = '23:00'; }
  return t;
}
function drawBlackBerry() {
  ctx.fillStyle = '#0c0f14'; ctx.fillRect(0, 0, W, H);
  const bw = 430, bx = W / 2 - bw / 2, by = 8, bh = H - 16;
  // the phone: black glossy body, a chrome rim, a screen up top and a QWERTY keyboard below
  rrect(bx, by, bw, bh, 34); fillOut('#15171b', 4);
  rrect(bx + 6, by + 6, bw - 12, bh - 12, 30); ctx.strokeStyle = '#8a9099'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#c9ced6'; ctx.font = '800 11px ' + BODY; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BlackBerry', W / 2, by + 22);
  const sx = bx + 28, sy = by + 38, sw = bw - 56, sh = 318;
  rrect(sx - 4, sy - 4, sw + 8, sh + 8, 6); ctx.fillStyle = '#000'; ctx.fill();
  ctx.fillStyle = '#eef1f5'; ctx.fillRect(sx, sy, sw, sh);
  // BBM's header: the group, and a little status bar
  const hg = ctx.createLinearGradient(0, sy, 0, sy + 40); hg.addColorStop(0, '#2c3e5c'); hg.addColorStop(1, '#16233a');
  ctx.fillStyle = '#05070a'; ctx.fillRect(sx, sy, sw, 14);
  ctx.fillStyle = '#e8edf5'; ctx.font = '700 9px ' + BODY; ctx.textAlign = 'left'; ctx.fillText('3G  \u2582\u2584\u2586', sx + 6, sy + 7); ctx.textAlign = 'right'; ctx.fillText(magChatClock(), sx + sw - 6, sy + 7);
  ctx.fillStyle = hg; ctx.fillRect(sx, sy + 14, sw, 34);
  rrect(sx + 8, sy + 19, 24, 24, 5); ctx.fillStyle = '#0a0a0a'; ctx.fill(); ctx.fillStyle = '#f2f2f2'; ctx.font = '900 11px ' + BODY; ctx.textAlign = 'center'; ctx.fillText('bbm', sx + 20, sy + 31);
  ctx.textAlign = 'left'; ctx.fillStyle = '#ffffff'; ctx.font = '800 13px ' + BODY; ctx.fillText(clean(chat.group), sx + 40, sy + 26);
  ctx.fillStyle = '#9fb4d4'; ctx.font = '600 9px ' + BODY; ctx.fillText('Group  \u00B7  9 members', sx + 40, sy + 39);
  if (chat.headline) { ctx.fillStyle = '#c9721a'; ctx.font = '800 10px ' + BODY; ctx.textAlign = 'right'; ctx.fillText(chat.headline, sx + sw - 8, sy + 39); }
  const top = sy + 50, bottom = sy + sh - 4;
  ctx.save(); ctx.beginPath(); ctx.rect(sx, top, sw, bottom - top); ctx.clip();
  ctx.font = '600 12px ' + BODY;
  const blocks = [];
  for (let i = 0; i < chat.shown; i++) {
    const [who, raw] = chat.lines[i], text = clean(raw);
    const ls = wrapLines(text, sw - (who === 'sys' ? 30 : 40));
    blocks.push({ who, ls, h: who === 'sys' ? ls.length * 14 + 10 : ls.length * 15 + 24, ping: /^PING/.test(text) || /!!!$/.test(text) });
  }
  let y = bottom - 4;
  for (let i = blocks.length - 1; i >= 0 && y > top - 100; i--) {
    const b = blocks[i]; y -= b.h + 4;
    if (b.who === 'sys') {
      ctx.fillStyle = '#6a7585'; ctx.font = 'italic 600 11px ' + BODY; ctx.textAlign = 'center';
      b.ls.forEach((l, j) => ctx.fillText(l, sx + sw / 2, y + 9 + j * 14)); continue;
    }
    const sp = SPEAKERS[b.who] || SPEAKERS.sys;
    rrect(sx + 6, y, sw - 12, b.h, 4); ctx.fillStyle = b.ping ? '#ffe1d6' : '#ffffff'; ctx.fill(); ctx.strokeStyle = '#cdd4de'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = sp.color; ctx.fillRect(sx + 6, y, 3, b.h);
    ctx.textAlign = 'left'; ctx.font = '800 11px ' + BODY; ctx.fillStyle = sp.color; ctx.fillText(sp.name, sx + 16, y + 11);
    ctx.font = '600 12px ' + BODY; ctx.fillStyle = '#1b2230'; b.ls.forEach((l, j) => ctx.fillText(l, sx + 16, y + 27 + j * 15));
    ctx.textAlign = 'right'; ctx.font = '800 10px ' + BODY; ctx.fillStyle = i < blocks.length - 1 ? '#3d7b2e' : '#8a94a2'; ctx.fillText(i < blocks.length - 1 ? 'R' : 'D', sx + sw - 12, y + 11);
  }
  ctx.restore();
  // the trackpad and the keyboard
  const ky = sy + sh + 14;
  rrect(W / 2 - 22, ky, 44, 26, 8); ctx.fillStyle = '#2a2e35'; ctx.fill(); ctx.strokeStyle = '#7d848f'; ctx.lineWidth = 1.5; ctx.stroke();
  for (const [k, dx] of [['\u260E', -150], ['\u2630', -95], ['\u21B6', 95], ['\u23FB', 150]]) { ctx.fillStyle = '#7d848f'; ctx.font = '700 14px ' + BODY; ctx.textAlign = 'center'; ctx.fillText(k, W / 2 + dx, ky + 13); }
  const rows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
  rows.forEach((r, ri) => { const kw = 30, kx = W / 2 - (r.length * kw) / 2;
    for (let i = 0; i < r.length; i++) { rrect(kx + i * kw + 2, ky + 36 + ri * 22, kw - 4, 18, 5); ctx.fillStyle = '#23262c'; ctx.fill(); ctx.fillStyle = '#d7dce4'; ctx.font = '700 9px ' + BODY; ctx.textAlign = 'center'; ctx.fillText(r[i], kx + i * kw + kw / 2, ky + 46 + ri * 22); } });
  const done = chat.shown >= chat.lines.length;
  ctx.fillStyle = Math.floor(time * 2) % 2 || done ? '#ffd23f' : '#93a3a1'; ctx.font = '800 11px ' + BODY; ctx.textAlign = 'center';
  ctx.fillText(padOn() ? (done ? 'HIT TO CARRY ON' : 'HIT FOR NEXT  \u00B7  JUMP TO SKIP') : touchUI ? (done ? 'TAP TO CARRY ON' : 'TAP FOR NEXT') : (done ? 'J TO CARRY ON' : 'J FOR NEXT  \u00B7  K TO SKIP'), W / 2, by + bh - 12);
}

// ================================================================== the chapter, frame by frame
function magOn() { return !!(S && ST && ST.era === 2012 && MAG_KEYS.includes(S.key)); }
function magStart() {   // the first frame of a stage
  S.magInit = true; S.npcs = S.npcs || [];
  if (ST.magCanon) magCanonOn(ST.magCanon); else magCanonOff();
  S.tv = ST.magTv ? magTvStart() : null;
  if (ST.magPants) { S.clothes = 4; S.armour = MAG_ARMOUR; S.flyers = []; }
  if (ST.magRage) S.rage = 0;
  if (ST.magGaps) S.gaps = ST.magGaps.map(g => g.slice());
}
// ---------------------------------------------------------------- school uniform (Version 88)
// Every lad with a uniform sheet (<id>u, tools/v85/lad_sheet.py) wears it through the night in Magaluf; once the chapter's
// finished, OUTFIT in the settings puts it on everywhere. Tim in his pants (timpants) and anything else that has taken over
// a lad's sprite (Ash's special) are left alone.
const MAG_NIGHT = ['mag_strip', 'mag_kelly', 'mag_tim', 'mag_seb', 'mag_roof'];
const MAG_TIM_FORMS = ['timu', 'timb', 'tims'];   // Tim's uniform, then shirt and tie, then bare-chested
const magUniformOf = id => (id && SPRITE_META[id + 'u'] && LAD_FRAMES[id + 'u']) ? id + 'u' : null;
function magOutfitTick() {
  const want = (S && ST && ST.era === 2012 && MAG_NIGHT.includes(S.key)) || (settings.magUniform && settings.outfit === 'uniform');
  for (const e of (players() || []).concat(allies || [])) {
    if (!e || !e.def || !e.def.id || e.stranger) continue;
    let u = magUniformOf(e.def.id);
    // Down to Your Pants: Tim's uniform comes off a piece at a time (blazer, tie, shirt, trousers), so his look follows it
    if (u && e.def.id === 'tim' && magOn() && ST.magPants && S.clothes != null && S.clothes > 0) {
      const f = S.clothes >= 4 ? 'timu' : S.clothes >= 2 ? 'timb' : 'tims';
      if (SPRITE_META[f] && LAD_FRAMES[f]) u = f;
    }
    // another form (a special, Tim in his pants) is left alone; a uniform put on here is ours to change, even one left over
    // from the lad he was a stage ago (the roof gives you your own lad back: he mustn't keep Seb's uniform on)
    const ours = e.spForm && e.spForm === e.magOutfitForm;
    if (e.spForm && !ours && (e.spForm === 'timpants' || (e.spForm !== u && !MAG_TIM_FORMS.includes(e.spForm)))) continue;
    e.spForm = want && u ? u : null; e.spOutfit = !!e.spForm; e.magOutfitForm = e.spForm;   // spOutfit: still the lad underneath (draws his weapon)
  }
}
function updateMag(dt) {
  try { magOutfitTick(); } catch (e) { /* outfits optional */ }
  if (!magOn()) { if (player && (player.homeDef || player.spForm === 'timpants')) magCanonOff(); return; }
  if (!S.npcs) S.npcs = [];
  if (!S.magInit) magStart();
  updateNpcs(dt);
  if (S.ann) { S.ann.t += dt; if (S.ann.t > S.ann.life) S.ann = null; }
  if (S.howto) { orpHowtoTick(dt); return; }
  if (ST.magFloors) magFloorTick();
  if (ST.magPool) magPoolTick(dt);
  if (S.tv) magTvTick(dt);
  if (S.flyers) magFlyersTick(dt);
  if (ST.magRage) magRageTick(dt);
  if (S.gaps) magGapsTick(dt);
  if (S.taxi) magTaxiTick(dt);
  magStrangersTick(dt);
  magStagTick(dt);
}
function magEvent(ev) {
  if (!magOn()) return false;
  const next = () => { S.wave = null; S.waveIdx++; };
  const sx = f => cam.x + W * f;
  switch (ev) {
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
      popWord(sx(0.7), FT + 30, 200, 'ID PLEASE!', true); orpAnnounce('BUCKETS · TWO FOR ONE'); next(); return true;
    case 'clubDoor':
      orpAnnounce('ZODIAC · SCHOOL DISCO NIGHT'); say(player, pick(['Is that... a headmaster?', 'He owns the place. Course he does.']), 2.4, true); next(); return true;
    // ---- Billy No Mates (Kelly)
    case 'kellyHow':
      setTimeout0(() => orpHowto('BILLY NO MATES', ["Kelly's lost everyone. He's in a bar where he doesn't know a soul.",
        'Strangers adopt him: they fight alongside you until their drinks run out. Then they wander off to the bar.'], () => { magStrangers(2); next(); }), 2.2); return true;
    case 'strangers': magStrangers(2); next(); return true;
    case 'pantsRun': magPantsRun(); next(); return true;
    case 'marcJoins': magMarcJoins(); next(); return true;
    case 'mcHow':
      orpHowto('MC CLASH', ['The resident MC wants his mic back. Kelly takes it anyway: MC Mistre in da house.',
        'Hit him on the beat (the ring at the bottom) to win the crowd. Win the crowd and he gets booed off for a bit. His bars roll along the floor: jump them.'], () => { S.beatOn = true; S.crowd = 0; next(); }); return true;
    // ---- Down to Your Pants (Tim)
    case 'pantsHow':
      setTimeout0(() => orpHowto('DOWN TO YOUR PANTS', ["Tim's lost everyone, and the night is taking his school uniform with it.",
        'Your uniform is your armour: every few hits, or any knockdown, costs a piece (blazer, tie, shirt, trousers). In your pants, hits come off your health. Food will not put anything back on.'], next), 2.2); return true;
    case 'kellySpot': magKellySpot(); next(); return true;
    case 'taxi': magTaxiStart(); return true;   // the taxi rank ends the stage
    // ---- Lost Property (Seb)
    case 'walletHow':
      setTimeout0(() => { const seb = magLad('seb'); if (seb) say(seb, 'My wallet. MY WALLET IS GONE.', 2.4, true);
        orpHowto('LOST PROPERTY', ["Seb's wallet has gone. Sam and Pearcy are with him, walking back up the hill to the Inn.",
          "Seb's RAGE fills when he's hit and as the night drags on. When it's full he loses it: harder hits, nobody can hold him. First the watch, now the wallet."], () => { magSebMates(); next(); }); }, 2.2); return true;
    case 'knife': magKnifeEnd(); return true;
    // ---- Rooftop Rampage
    case 'roofArrive': magRoofArrive(next); return true;
    case 'byron': magByron(); next(); return true;
  }
  return false;
}
// before the meshy tiles load: a dark screen (never another stage's backdrop)
function magBg() {
  if (!magOn() || bgReady(meshyFiles(S.key))) return false;
  ctx.fillStyle = '#0b0c1a'; ctx.fillRect(0, 0, W, H); return true;
}
// over the painted picture, behind everyone: the pool's glints, the gaps between the roofs
{ const base = meshyOver;
  meshyOver = function (k) {
    base(k);
    if (!magOn()) return;
    magLightBg();   // Version 88: the night dimmed, the neon and lamps glowing (tools/v86/maglight.js)
    if (ST.magPool) {
      const x0 = Math.max(ST.magPool - cam.x, 0);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 12; i++) { const x = x0 + (((i * 113 + time * 40 * (i % 2 ? 1 : -1)) % (W - x0 + 1)) + (W - x0 + 1)) % (W - x0 + 1); ctx.fillStyle = 'rgba(200,255,255,' + (0.08 + 0.06 * Math.sin(time * 3 + i)) + ')'; ctx.fillRect(x, FB + 14 + (i % 3) * 8, 26, 2); }
      ctx.restore();
    }
    if (S.gaps) magGapsDraw();
    if (S.taxi) magTaxiCab();   // the cab pulls into the taxi bay on the road, behind the lads on the pavement
  };
}
function magDrawFore() {
  if (!magOn()) return;
  if (S.tv) magTvDraw();
  if (S.clothes != null && !(S.taxi && S.taxi.phase === 'offer')) magClothesDraw();
  if (S.rage != null && ST.magRage) magRageDraw();
  if (S.beatOn) magBeatDraw();
  if (S.taxi) magTaxiTalk();
  for (const a of allies) if (a.stranger && a.life > 0) magDrinkDraw(a);
  if (S.ann) {
    const a = S.ann, k = Math.min(1, a.t / 0.15, (a.life - a.t) / 0.25), w = Math.max(320, a.text.length * 12 + 60), x = W / 2 - w / 2, y = 152;
    ctx.save(); ctx.globalAlpha = Math.max(0, k);
    ctx.fillStyle = '#0a0c1e'; ctx.fillRect(x, y, w, 30); ctx.fillStyle = '#ff5fa2'; ctx.fillRect(x, y, w, 2); ctx.fillRect(x, y + 28, w, 2);
    pxText(a.text, W / 2, y + 15, 12, '#ffe08a'); ctx.restore();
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
}
// a plate at the bottom middle (clear of the HUD at the top and the touch buttons in the corners)
function magPlate(lines, col, wd) {
  const w = wd || 240, px = W / 2 - w / 2, py = H - 54;
  ctx.save(); ctx.fillStyle = col || 'rgba(10,12,24,0.78)'; ctx.fillRect(px, py, w, 44); ctx.restore();
  return { px, py, w };
}

// ================================================================== canon: each split story is played as its own lads
// The player's lad becomes the story's lad for the stage (player two, online, the partner); the roof gives them back.
function magCanonSwap(p, id) {
  const c = CHAR_BY_ID[id]; if (!c || p.def === c) return;
  if (!p.homeDef) p.homeDef = p.def;
  const k = p.hp / (p.maxHp || 1);
  p.def = c; p.look = lookFor(c, 2012); p.maxHp = c.hp; p.hp = Math.max(1, Math.round(c.hp * k));
  p.half = c.id === 'thet' ? 15 : c.look.build > 1.2 ? 26 : 20; p.spForm = null; p.weapon = null; p.spOutfit = false; p.magOutfitForm = null;
}
function magCanonOn(pair) {
  magCanonSwap(player, pair[0]);
  if (NET.on && PL[1] && pair[1]) magCanonSwap(PL[1], pair[1]);
}
function magCanonOff() {
  for (const p of (NET.on ? PL : [player])) {
    if (!p) continue;
    if (p.homeDef) { const c = p.homeDef, k = p.hp / (p.maxHp || 1); p.def = c; p.look = lookFor(c, ST ? ST.era : 2012); p.maxHp = c.hp; p.hp = Math.max(1, Math.round(c.hp * k)); p.half = c.id === 'thet' ? 15 : c.look.build > 1.2 ? 26 : 20; p.homeDef = null; }
    if (p.spForm === 'timpants' || (p.spForm && p.spForm === p.magOutfitForm)) { p.spForm = null; p.spOutfit = false; p.magOutfitForm = null; }
  }
}
function magLad(id) { return players().find(q => q.def.id === id) || allies.find(a => a.def && a.def.id === id && a.friend); }
function magMate(id, x, y, line) {   // a lad who stays for the stage
  const c = CHAR_BY_ID[id]; if (!c || players().some(q => q.def.id === id)) return null;
  const a = { kind: 'ally', ally: true, friend: true, def: c, look: lookFor(c, 2012), x, y, z: 0, vx: 0, vy: 0, vz: 0, face: 1, state: 'walk', t: 0, life: 9999,
    combo: 0, comboT: 0, atk: null, atkT: 0, flash: 0, walk: 0, half: 20, scale: 1, inv: 99, landed: false, cool: 0.6, sayCool: 0 };
  allies.push(a); if (line) setTimeout0(() => say(a, line, 2.4, true), 0.5);
  return a;
}

// ================================================================== Billy No Mates: strangers, the window, Marc, the MC
const MAG_STRANGERS = ['mstag', 'mhen', 'mbucket', 'mdisco', 'mdiscog', 'mlilo'];
const MAG_STRANGER_HI = ["You're with us now, mate!", 'Who are you? Love you.', "Kelly? KELLY! Lovely name.", "He's one of us!", 'Stick with us, pal.'];
const MAG_STRANGER_BYE = ["Drink's gone. Bar!", 'Lovely to meet you! BAR!', 'Back in a sec. (Not back in a sec.)', 'Bye Kelly!'];
function magStrangers(n) {
  for (let i = 0; i < n; i++) {
    const k = pick(MAG_STRANGERS), side = i % 2 ? 1 : -1, x = side < 0 ? cam.x - 60 : cam.x + W + 60, life = rand(15, 20);
    const a = { kind: k, spForm: k, ally: true, friend: true, stranger: true, def: { name: 'STRANGER', speed: 118, power: 0.75, lines: {} }, look: null,
      x, y: rand(FT + 20, FB - 14), z: 0, vx: 0, vy: 0, vz: 0, face: -side, state: 'walk', t: 0, life, drink: life,
      combo: 0, comboT: 0, atk: null, atkT: 0, flash: 0, walk: 0, half: 20, scale: 1, inv: 99, landed: false, cool: 0.6, sayCool: 0 };
    allies.push(a); setTimeout0(() => say(a, pick(MAG_STRANGER_HI), 2.2, true), 0.6 + i * 0.8);
  }
  popWord(player.x, player.y, 220, 'ADOPTED!', true); sfx('cheer');
}
function magStrangersTick() {
  for (const a of allies) if (a.stranger && a.life <= 0 && !a.gone) { a.gone = true; say(a, pick(MAG_STRANGER_BYE), 2, true); popWord(a.x, a.y, 160, "DRINK'S GONE!", false); }
}
function magDrinkDraw(a) {   // a pint over each stranger's head, emptying
  const k = clamp(a.life / (a.drink || 1), 0, 1), x = Math.round(a.x - cam.x), y = Math.round(a.y - a.z - 162);
  ctx.save(); ctx.fillStyle = 'rgba(10,12,24,0.7)'; ctx.fillRect(x - 9, y - 2, 18, 24);
  ctx.fillStyle = '#e8b030'; ctx.fillRect(x - 6, y + 20 - Math.round(18 * k), 12, Math.round(18 * k));
  ctx.fillStyle = '#fff6de'; if (k > 0.05) ctx.fillRect(x - 6, y + 18 - Math.round(18 * k), 12, 3);
  ctx.strokeStyle = '#f2ecdc'; ctx.lineWidth = 2; ctx.strokeRect(x - 7, y, 14, 21); ctx.restore();
}
// a lad in his pants sprints past the bar's window (Tim, from the other story)
const MAG_WINDOW = { x0: 660, x1: 956, y0: 70, y1: 320, foot: 300 };
function magPantsRun() {
  const n = makeNpc('mpants', MAG_WINDOW.x0 - 60, FT - 2, CHAR_BY_ID.tim.look); n.def = CHAR_BY_ID.tim; n.spForm = SPRITE_META.timpants ? 'timpants' : null; n.hp = 0;
  n.face = 1; n.state = 'walk'; n.running = true;
  n.draw = (m) => {
    const w = MAG_WINDOW; ctx.save(); ctx.beginPath(); ctx.rect(w.x0 - cam.x, w.y0, w.x1 - w.x0, w.y1 - w.y0); ctx.clip();
    ctx.globalAlpha = 0.85; drawHuman(m, m.x - cam.x, w.foot, 0.5); ctx.restore();
  };
  n.script = (m, dt) => { m.x += 520 * dt; m.walk += dt * 16; m.state = 'walk'; if (m.x > MAG_WINDOW.x1 + 80) m.remove = true; };
  S.npcs.push(n); sfx('swing');
  setTimeout0(() => { const k = magLad('kelly') || player; say(k, '...was that Tim?', 2.4, true); popWord(MAG_WINDOW.x1 - 60, FT, 180, 'WAS THAT TIM?', true); }, 1.1);
  setTimeout0(() => { for (const a of allies) if (a.stranger && a.life > 0) { say(a, pick(['Was he in his PANTS?', "That's the second one tonight.", 'Magaluf, mate.']), 2, true); break; } }, 2.4);
}
function magMarcJoins() {
  if (players().some(q => q.def.id === 'marc')) { orpAnnounce('MARC FOUND KELLY'); return; }
  const a = magMate('marc', cam.x + W + 50, (FT + FB) / 2, 'KELLY! MATE! Where have you BEEN?');
  if (a) { a.face = -1; popWord(cam.x + W * 0.7, FT + 30, 200, 'MARC IS HERE!', true); sfx('start');
    setTimeout0(() => say(magLad('kelly') || player, 'Marc! Thank God. These lot keep leaving me.', 2.6, true), 2.6); }
}
// the MC clash: on-beat hits win the crowd
function magBeatPhase() {
  const T = TRACKS[trk.key]; let bpm = (T && T.bpm) || 128;
  if (actx && trk.src && T && T.bpm && T.beat0 != null) { const fp = trackFilePos(), bp = 60 / T.bpm; if (fp != null) return ((((fp - T.beat0) % bp) + bp) % bp) / bp; }
  const per = 60 / bpm; return ((S.time || 0) % per) / per;
}
function magOnBeat() { const ph = magBeatPhase(); return ph < 0.14 || ph > 0.9; }
{ const base = orpBeatMult;
  orpBeatMult = function (a, t) {
    if (magOn() && S.beatOn && a && a.kind === 'player' && t !== a) {
      if (!magOnBeat()) { if (t.kind === 'mmc') S.crowd = clamp((S.crowd || 0) + 0.02, -1, 1); return 1; }
      if (!S.beatPop || S.time - S.beatPop > 0.6) { S.beatPop = S.time; popWord(t.x, t.y, 170, 'ON BEAT!', false); }
      if (t.kind === 'mmc') magCrowd(t, 0.09);
      return 1.6;
    }
    return base(a, t);
  };
}
function magCrowd(b, d) {
  S.crowd = clamp((S.crowd || 0) + d, -1, 1);
  if (S.crowd >= 1 && b && b.boss && canBeHit(b)) {
    S.crowd = 0; sfx('cheer'); addShake(6); popWord(b.x, b.y, 220, 'BOOED OFF!', true); magAch('mmc');
    b.hp = Math.max(1, b.hp - b.maxHp * 0.12); bDaze(b, 2.6, 'THE CROWD HATES HIM!');
    say(magLad('kelly') || player, pick(['MC Mistre in da house.', "That's MY crowd now.", 'Pronounced MISTER.']), 2.4, true);
  }
}
function magBeatDraw() {
  const ph = magBeatPhase(), r = 16 + (1 - ph) * 14, on = ph < 0.14 || ph > 0.9;
  ctx.save(); ctx.strokeStyle = on ? '#7cf7ff' : 'rgba(180,140,255,0.6)'; ctx.lineWidth = on ? 4 : 2; ctx.beginPath(); ctx.arc(W / 2 - 150, H - 34, r, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = on ? '#7cf7ff' : 'rgba(255,255,255,0.7)'; ctx.font = '800 11px ' + BODY; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BEAT', W / 2 - 150, H - 34);
  // the crowd: left for Kelly, right for the MC
  const { px, py, w } = magPlate(null, null, 240); const c = S.crowd || 0;
  pxText('THE CROWD', W / 2, py + 12, 10, '#ffe08a');
  ctx.fillStyle = '#2a2f48'; ctx.fillRect(px + 14, py + 24, w - 28, 10);
  ctx.fillStyle = c >= 0 ? '#5ad1ff' : '#ff5a4a'; const mid = px + w / 2, len = (w / 2 - 14) * Math.abs(c);
  ctx.fillRect(c >= 0 ? mid : mid - len, py + 24, len, 10); ctx.fillStyle = '#ffffff'; ctx.fillRect(mid - 1, py + 22, 2, 14);
  ctx.restore();
}
function magMc(b, dt, rage) {
  const p = player, dx = Math.abs(p.x - b.x), dy = Math.abs(p.y - b.y);
  const faceP = () => { if (Math.abs(p.x - b.x) > 8) b.face = Math.sign(p.x - b.x); };
  switch (b.state) {
    case 'idle': case 'walk': {
      if (b.cool > 0 || !playerTargetable()) return false;
      if (S.crowd > -0.6 && chance(dt * 0.25)) { b.state = 'hypeWind'; b.t = 0; b.vx = b.vy = 0; say(b, pick(['MAKE SOME NOISE!', 'HANDS IN THE AIR!']), 1.4, true); return true; }
      if (dx > 140 && dx < 640 && dy < 90 && chance(rage ? 0.7 : 0.5)) { b.state = 'spitWind'; b.t = 0; b.vx = b.vy = 0; faceP(); popWord(b.x, b.y, 190, '! JUMP !', true); say(b, pick(['BARS!', 'Listen to THIS.']), 1.1, true); return true; }
      return false;
    }
    case 'spitWind': b.vx = b.vy = 0; faceP(); if (b.t > 0.7 * D().wind) { b.state = 'spit'; b.t = 0; magBars(b, rage); } return true;
    case 'spit': b.vx = b.vy = 0; if (b.t > 0.6) { b.state = 'rest'; b.t = 0; b.cool = rand(1, 1.8); } return true;
    case 'hypeWind': b.vx = b.vy = 0; if (b.t > 0.5) { b.state = 'hype'; b.t = 0; sfx('cheer'); popWord(b.x, b.y, 200, 'THE CROWD GOES WILD!', true); S.crowd = clamp((S.crowd || 0) - 0.25, -1, 1);
      b.hp = Math.min(b.maxHp, b.hp + b.maxHp * 0.04); if (rage) spawnGroup([['mstag', 'R'], ['mhen', 'L']]); } return true;
    case 'hype': if (b.t > 1.0) { b.state = 'rest'; b.t = 0; b.cool = 1.6; } return true;
  }
  return false;
}
function magBars(b, rage) {   // the bars roll along the floor his way (two ways when he's angry)
  sfx('airhorn'); addShake(4); popWord(b.x + b.face * 40, b.y, 150, pick(['BARS!', 'WHEEL IT!', 'BRAP BRAP!']), true);
  hazards.push({ kind: 'wave', x: b.x + b.face * 30, y: b.y, vx: b.face * (rage ? 520 : 440), t: 0 });
  if (rage) hazards.push({ kind: 'wave', x: b.x - b.face * 30, y: b.y, vx: -b.face * 440, t: 0 });
}

// ================================================================== Down to Your Pants: the uniform is armour
const MAG_ARMOUR = 34, MAG_CLOTHES = ['TROUSERS', 'SHIRT', 'TIE', 'BLAZER'];   // the blazer goes first
function magArmoured(t) { return t && t.kind === 'player' && magOn() && ST.magPants && S.clothes > 0; }
{ const base = applyHit;
  applyHit = function (a, t, k, dir) {
    const arm = magArmoured(t), hp0 = arm ? t.hp : 0;
    base(a, t, k, dir);
    if (arm && t.hp < hp0) { const lost = hp0 - t.hp; t.hp = hp0; magStrip(t, lost, t.state === 'down'); }
    if (t && t.kind === 'player' && magOn() && ST.magRage && t.def.id === 'seb' && !t.rage) S.rage = Math.min(1, (S.rage || 0) + 0.09);
    if (t && t.kind === 'player' && magOn() && S.beatOn) S.crowd = clamp((S.crowd || 0) - 0.06, -1, 1);
  };
}
function magStrip(p, lost, kd) {
  S.armour -= lost;
  if (!kd && S.armour > 0) return;
  S.clothes--; S.armour = MAG_ARMOUR;
  const what = MAG_CLOTHES[S.clothes];
  popWord(p.x, p.y, 200, what + ' OFF!', true); sfx('swing'); addShake(3);
  S.flyers.push({ x: p.x, y: p.y, z: 110, vx: rand(-160, 160), vz: rand(380, 520), t: 0, what });
  if (S.clothes === 0) {
    if (SPRITE_META.timpants) p.spForm = 'timpants';
    setTimeout0(() => { say(p, pick(['...Right.', 'This is fine.', 'Nobody look at me.']), 2.2, true); orpAnnounce('DOWN TO YOUR PANTS'); }, 0.6);
  } else if (S.clothes === 2) setTimeout0(() => say(p, pick(['That was a good tie.', 'Not the tie!']), 2, true), 0.5);
}
function magFlyersTick(dt) {
  for (const f of S.flyers) { f.t += dt; f.x += f.vx * dt; f.vz -= 1300 * dt; f.z = Math.max(0, f.z + f.vz * dt); if (f.z === 0) { f.vx *= 0.8; } }
  S.flyers = S.flyers.filter(f => f.t < 6);
}
const MAG_CLOTH_COL = { BLAZER: '#1d2a5a', TIE: '#c8202c', SHIRT: '#f2f2ee', TROUSERS: '#3a3e48' };
function magClothesDraw() {
  // the bits of uniform on the floor where they landed
  for (const f of S.flyers || []) {
    const x = f.x - cam.x, y = f.y - f.z, c = MAG_CLOTH_COL[f.what];
    ctx.save(); ctx.translate(x, y); ctx.rotate(f.z > 0 ? f.t * 9 : 0.2);
    ctx.fillStyle = '#0a0a10'; ctx.fillRect(-15, -9, 30, 18); ctx.fillStyle = c; ctx.fillRect(-13, -7, 26, 14); ctx.restore();
  }
  const { px, py, w } = magPlate(null, null, 280);
  pxText(S.clothes > 0 ? 'UNIFORM' : 'PANTS', W / 2, py + 12, 10, S.clothes > 0 ? '#ffe08a' : '#ff8a8a');
  MAG_CLOTHES.slice().reverse().forEach((n, i) => {
    const on = MAG_CLOTHES.indexOf(n) < S.clothes, x = px + 18 + i * 62;
    ctx.fillStyle = on ? MAG_CLOTH_COL[n] : '#2a2f48'; ctx.fillRect(x, py + 22, 54, 14);
    pxText(n, x + 27, py + 29, 7, on ? (n === 'SHIRT' ? '#20242c' : '#ffffff') : '#5c6380');
  });
}
// the reverse crossover: Kelly in a bar full of strangers, through the window
function magKellySpot() {
  if (players().some(q => q.def.id === 'kelly')) return;
  const x = cam.x + W * 0.72, y = FT + 4, mk = (kind, dx, def) => {
    const n = makeNpc(kind, x + dx, y, def ? def.look : null); if (def) n.def = def; n.hp = 0; n.face = dx < 0 ? 1 : -1; n.ph = Math.random();
    n.script = (m) => { m.state = 'idle'; m.z = Math.round(Math.abs(Math.sin((time * 2.2 + m.ph) * Math.PI)) * 7); if (m.t > 9) m.remove = true; };
    S.npcs.push(n); return n;
  };
  const k = mk('mkelly', 0, CHAR_BY_ID.kelly); mk('mhen', -60); mk('mstag', 60);
  setTimeout0(() => say(player, pick(['Is that... Kelly?', 'Kelly? Who ARE they?']), 2.4, true), 0.6);
  setTimeout0(() => say(k, 'TIM! Why are you in your—', 2, true), 2.2);
}
// the taxi rank: the drivers take one look and drive off; the third one, offered double, says yes
const MAG_FARE = 1500;
const MAG_CAB_Y = () => FT + 8;   // the wheels on the taxi bay's kerb line, just behind the pavement the lads walk on
function magTaxiStart() {
  S.taxi = { n: 0, phase: 'wait', t: 1.2, x: -300, stopX: cam.x + W * 0.3, said: 0 };
  orpAnnounce('THE TAXI RANK · 2:20AM'); say(player, pick(['TAXI!', 'Taxi! Please! TAXI!']), 2, true);
}
function magTaxiTick(dt) {
  const T = S.taxi, p = player;   // T.t counts down while waiting or refusing, up while stopped, offering or paid
  const pants = S.clothes === 0;
  switch (T.phase) {
    case 'wait': T.t -= dt; if (T.t <= 0 && !foes.some(f => canBeHit(f))) { T.phase = 'in'; T.x = cam.x - 200; sfx('incoming'); } break;
    case 'in': T.x = Math.min(T.stopX, T.x + 520 * dt); if (T.x >= T.stopX) { T.phase = 'stop'; T.t = 0; } break;
    case 'stop':
      T.t += dt;
      if (Math.abs(p.x - T.x) < 170 && T.t > 0.4) {
        if (T.n < 2) {
          T.phase = 'refuse'; T.t = 1.4;
          popWord(T.x, FT + 40, 190, 'NO!', true);
          T.line = pants ? pick(['Not in your PANTS, amigo.', 'No. Not like that.', 'No no no. Next.']) : pick(['Full. Sorry.', 'Off duty.', 'No. Too far.']);
        } else { T.phase = 'offer'; T.t = 0; T.line = 'Twenty euro.'; }
      }
      break;
    case 'refuse': T.t -= dt; if (T.t <= 0) { T.phase = 'out'; sfx('swing'); T.n++; say(p, pick(['COME BACK!', 'I can PAY!', '...Next one.']), 2, true); } break;
    case 'out': T.x += 620 * dt; if (T.x > cam.x + W + 240) { T.phase = 'wait'; T.t = 1.6; T.line = null; if (T.n === 1) spawnGroup([['mstag', 'R'], ['mhen', 'L']]); } break;
    case 'offer':
      T.t += dt;
      if (T.t > 0.6 && (T.go || pressed.has('punch') || p.atk || p.state === 'punch' || (typeof taps !== 'undefined' && taps.length))) {
        T.phase = 'paid'; T.t = 0; p.atk = null; setIdle(p);
        const paid = pubSpend(MAG_FARE);
        popWord(p.x, p.y, 220, 'DOUBLE FARE!', true); sfx('jackpot'); magAch('mfare'); if (S.clothes === 0) magAch('mpants');
        T.line = paid ? '...Get in.' : 'An IOU? ...Fine. Get in.';
        say(p, paid ? 'Forty! Forty euro! Just drive!' : "I've got two euro and a promise.", 2.4, true);
        if (paid) popWord(p.x, p.y, 170, '-' + fmtN(MAG_FARE) + ' OFF YOUR TAB', false);
      }
      break;
    case 'paid':
      T.t += dt; if (T.t > 1.4) { p.x += (T.x - p.x) * Math.min(1, dt * 4); p.y += (FT + 4 - p.y) * Math.min(1, dt * 4); if (T.t > 2.2) { p.spHide = true; T.phase = 'away'; sfx('swing'); } }
      break;
    case 'away': T.x += 520 * dt; if (T.x > cam.x + W + 240 && !S.done) { S.done = true; S.endT = 0.8; p.spHide = false; } break;
  }
}
function magTaxiCab() {
  const T = S.taxi, img = bgImg('elba/taxi'); if (!img) return;
  const x = Math.round(T.x - cam.x), y = MAG_CAB_Y(), k = 3;   // the cab at the size of the lads, nose to the right (the way it drives)
  ctx.save(); ctx.imageSmoothingEnabled = false; ctx.translate(x, y);
  ctx.drawImage(img, -img.width * k / 2, -img.height * k, img.width * k, img.height * k); ctx.restore();
}
function magTaxiTalk() {
  const T = S.taxi, x = Math.round(T.x - cam.x), y = MAG_CAB_Y();
  if (T.line && (T.phase === 'stop' || T.phase === 'refuse' || T.phase === 'offer' || T.phase === 'paid')) {
    ctx.save(); ctx.font = '700 15px ' + BODY; const w = ctx.measureText(T.line).width + 24;
    ctx.fillStyle = '#fff8e6'; ctx.fillRect(x - w / 2, y - 150, w, 30); ctx.strokeStyle = '#1a1a22'; ctx.lineWidth = 3; ctx.strokeRect(x - w / 2, y - 150, w, 30);
    ctx.fillStyle = '#1a1a22'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(T.line, x, y - 135); ctx.restore();
  }
  if (T.phase === 'offer' && Math.floor(time * 3) % 2 === 0) {
    const { py } = magPlate(null, 'rgba(120,80,0,0.88)', 320);
    pxText(touchUI ? 'TAP HIT: OFFER DOUBLE' : 'HIT: OFFER DOUBLE', W / 2, py + 15, 12, '#ffffff');
    pxText('-' + fmtN(MAG_FARE) + ' FROM YOUR PUB TAB', W / 2, py + 32, 9, '#ffe08a');
  }
}

// ================================================================== Lost Property: Seb's rage, Sam and Pearcy
function magSebMates() {
  const x = cam.x + 60, y = (FT + FB) / 2;
  magMate('sam', x - 40, y - 24, null); magMate('pearcy', x - 80, y + 24, null);
  setTimeout0(() => { const s = magLad('sam'); if (s && s !== player) say(s, "It'll turn up, mate.", 2.2, true); }, 0.8);
  setTimeout0(() => { const q = magLad('pearcy'); if (q && q !== player) say(q, 'Have you tried your OTHER pocket?', 2.2, true); }, 3.2);
}
function magRageTick(dt) {
  const seb = players().find(q => q.def.id === 'seb'); if (!seb) return;
  if (seb.rage) { S.rageT -= dt; if (S.rageT <= 0) { seb.rage = false; S.rage = 0; say(seb, pick(['...I am calm.', 'Deep breaths.', 'Where WAS I.']), 2, true); } return; }
  if (S.wave && !S.wave.event) S.rage = Math.min(1, (S.rage || 0) + dt * 0.012);
  if (S.rage >= 1) {
    seb.rage = true; S.rageT = 9; addShake(10); flashT = 0.2; sfx('special');
    popWord(seb.x, seb.y, 220, 'SEB IS RAGING!', true); say(seb, pick(['First the watch. Now the WALLET.', 'SOMEBODY. HAS. MY. WALLET.']), 2.6, true);
  }
}
function magRageDraw() {
  const seb = players().find(q => q.def.id === 'seb'); if (!seb) return;
  const { px, py, w } = magPlate(null, seb.rage ? 'rgba(130,0,0,0.88)' : null, 240);
  pxText(seb.rage ? 'RAGING' : "SEB'S RAGE", W / 2, py + 12, 10, seb.rage ? '#ffffff' : '#ffe08a');
  const k = seb.rage ? clamp(S.rageT / 9, 0, 1) : (S.rage || 0);
  ctx.fillStyle = '#2a2f48'; ctx.fillRect(px + 14, py + 24, w - 28, 10); ctx.fillStyle = seb.rage ? '#ff3a2a' : '#ff8a3a'; ctx.fillRect(px + 14, py + 24, (w - 28) * k, 10);
}
function magKnifeEnd() {   // back at the Inn: Seb goes in, comes out with the butter knife, and out of the window
  const seb = magLad('seb') || player;
  say(seb, 'Right. RIGHT.', 1.6, true);
  setTimeout0(() => { popWord(seb.x, seb.y, 200, 'BUTTER KNIFE!', true); sfx('special'); say(seb, 'Nobody move. NOBODY.', 2.2, true); }, 1.8);
  setTimeout0(() => { const s = magLad('sam'); if (s && s !== seb) say(s, "Seb, that's a butter knife.", 2.2, true); }, 3.6);
  setTimeout0(() => { const q = magLad('pearcy'); if (q && q !== seb) say(q, "He's going out of the WINDOW.", 2.2, true); S.done = true; S.endT = 2.2; }, 5.6);
}

// ================================================================== the roof: gaps between the blocks, the pool below
function magRoofArrive(next) {
  const others = ['tim', 'kelly', 'marc', 'sam', 'pearcy', 'byron', 'thet', 'ash'].filter(id => !players().some(q => q.def.id === id) && !ladLocked(CHAR_BY_ID[id]));
  const lines = ['SEB! COME DOWN!', "He's got a KNIFE.", "It's a BUTTER knife.", 'Is this on the telly as well?'];
  others.slice(0, 3).forEach((id, i) => { const a = magMate(id, cam.x - 40 - i * 40, FT + 30 + i * 30, null); if (a) { a.life = 7; setTimeout0(() => say(a, lines[i], 2.2, true), 0.8 + i * 1.3); } });
  setTimeout0(() => orpHowto('ROOFTOP RAMPAGE', [player.def.id === 'seb'
    ? "You're Seb. You're on the roof. Somebody has your wallet, and the whole hotel is up."
    : 'Seb is on the roof with a butter knife, and the whole hotel is up. Get up there and calm him down.',
    'Jump the gaps between the roofs (JUMP): miss one and you go in the pool.'], next), 1.2);
}
// Version 88: everyone who reaches a gap gets across it properly. Foes and lads walking into it stop at the edge for a beat
// and hop over in an arc (no more teleporting, no more standing at the edge for ages); one knocked into it goes in the pool;
// Seb (the boss) hops it too, and a leap of his that would land in it lands on the far side instead. Players still have to
// jump it themselves or go in.
const MAG_HOP = 0.5;   // seconds in the air over a gap
const magInGap = (x, m) => { for (const g of S.gaps) if (x > g[0] + m && x < g[1] - m) return g; return null; };
function magHopStart(e, g, dir, line) {
  const to = dir > 0 ? g[1] + 14 : g[0] - 14, from = dir > 0 ? g[0] - 2 : g[1] + 2;
  e.gapHop = { from, to, t: 0 }; e.x = from; e.vx = e.vy = 0; e.face = dir; e.edgeT = 0;
  sfx('swing'); if (line && chance(0.6)) say(e, pick(['HUP!', 'Here I come!', 'Mind the gap!', 'Easy!']), 1, true);
}
function magHopStep(e, dt) {   // true while the hop is still going
  const h = e.gapHop; h.t += dt; const k = Math.min(1, h.t / MAG_HOP);
  e.x = h.from + (h.to - h.from) * k; e.z = Math.sin(Math.PI * k) * 64; e.vx = e.vy = 0; e.vz = 0;
  if (k >= 1) { e.gapHop = null; e.z = 0; return false; }
  return true;
}
{ const baseFoe = updateFoe, baseAllies = updateAllies;
  updateFoe = function (f, dt) {
    if (f.gapHop) { if (f.inv > 0) f.inv -= dt; f.t += dt; if (magHopStep(f, dt)) return; }
    baseFoe(f, dt);
  };
  updateAllies = function (dt) {
    baseAllies(dt);
    for (const a of allies) if (a.gapHop) magHopStep(a, dt);
  };
}
function magGapsTick(dt) {
  for (const p of players()) {
    if (p.z > 2 || p.state === 'dead' || p.state === 'jump' || p.spHide) continue;
    const g = magInGap(p.x, 10); if (!g) continue;
    const back = p.vx >= 0 ? g[0] - 40 : g[1] + 40;
    droplets(p.x, FB + 10, 26); sfx('splash'); popWord(p.x, p.y, 200, 'SPLASH!', true); addShake(6);
    p.hp = Math.max(1, p.hp - Math.round(p.maxHp * 0.12)); p.x = back; p.vx = p.vy = 0; p.z = 0; p.vz = 0; p.inv = 1.4; setIdle(p);
    say(p, pick(['...Into the POOL?', 'Missed.', 'Bit cold.']), 1.8, true);
  }
  const target = e => { const ps = players().filter(q => q.state !== 'dead'); let best = player, bd = 1e9;
    for (const q of ps) { const d = Math.abs(q.x - e.x); if (d < bd) { bd = d; best = q; } } return best; };
  for (const f of foes) {
    if (f.remove || f.gapHop || f.state === 'dead' || f.state === 'beaten' || f.z > 2 || f.npc) continue;
    const g = magInGap(f.x, 6); if (!g) continue;
    const mid = (g[0] + g[1]) / 2, near = f.x < mid ? -1 : 1, t = target(f), dir = Math.sign(t.x - mid) || -near;
    if (f.boss) {   // Seb: knocked back to his own side, otherwise straight over towards you
      if (f.state === 'hurt' || f.state === 'down' || f.state === 'thrown' || f.state === 'rest' || f.state === 'rant' || f.state === 'rantWind') f.x = near < 0 ? g[0] - 4 : g[1] + 4;
      else magHopStart(f, g, dir, false);
      continue;
    }
    if (f.state === 'down' || f.state === 'thrown' || f.state === 'hurt') { splashOut(f); continue; }
    if (dir === near) { f.x = near < 0 ? g[0] - 2 : g[1] + 2; continue; }   // their man is on this side: stay put
    f.x = near < 0 ? g[0] + 4 : g[1] - 4; f.edgeT = (f.edgeT || 0) + dt;   // a beat at the edge, then over
    if (f.edgeT > 0.35) magHopStart(f, g, dir, true);
  }
  for (const a of allies) {   // the mates follow you across
    if (a.gapHop || a.z > 2 || a.life <= 0 || a.stranger) continue;
    const g = magInGap(a.x, 6); if (!g) continue;
    const mid = (g[0] + g[1]) / 2, dir = Math.sign(player.x - mid) || 1;
    if (dir === (a.x < mid ? -1 : 1)) a.x = a.x < mid ? g[0] - 2 : g[1] + 2; else magHopStart(a, g, dir, false);
  }
}
// the gap between the blocks (Version 89, redrawn to sit in the new paintings): the parapet broken at the back with the
// night beyond, then looking down the hotel's inside wall, stucco lit warm by its windows and balcony lights, to the pool
// glowing turquoise far below at the front, with a concrete lip and a dark shadow either side
function magGapsDraw() {
  for (const [x0, x1] of S.gaps) {
    const a = Math.round(x0 - cam.x), b = Math.round(x1 - cam.x); if (b < -60 || a > W + 60) continue;
    const back = FT - 46, top = FT - 10, w = b - a;
    ctx.save();
    ctx.beginPath(); ctx.moveTo(a + 10, back); ctx.lineTo(b - 10, back); ctx.lineTo(b, H); ctx.lineTo(a, H); ctx.closePath(); ctx.clip();
    // the night beyond the broken parapet
    let g = ctx.createLinearGradient(0, back, 0, top); g.addColorStop(0, '#1b2350'); g.addColorStop(1, '#2a2f5a');
    ctx.fillStyle = g; ctx.fillRect(a, back, w, top - back);
    // the hotel's inside wall going down: stucco, darker further down, then the pool
    const poolY = H - 92;
    g = ctx.createLinearGradient(0, top, 0, poolY); g.addColorStop(0, '#5a5f86'); g.addColorStop(1, '#2b2f4e');
    ctx.fillStyle = g; ctx.fillRect(a, top, w, poolY - top);
    // floors of the hotel: a balcony slab, a rail, two windows each, some lit
    for (let r = 0, y = top + 8; y < poolY - 14; r++, y += 30) {
      ctx.fillStyle = 'rgba(20,22,40,0.55)'; ctx.fillRect(a, y + 22, w, 3);                       // the balcony slab's shadow
      ctx.fillStyle = 'rgba(200,205,230,0.35)'; ctx.fillRect(a, y + 20, w, 2);                    // its lit edge
      for (let c = 0; c < 2; c++) {
        const wx = a + 14 + c * (w - 40) / 1, lit = ((x0 >> 5) + r * 3 + c * 2) % 3 !== 0;
        if (wx > b - 18) continue;
        ctx.fillStyle = '#1a1c30'; ctx.fillRect(Math.round(wx) - 1, y + 3, 14, 16);
        ctx.fillStyle = lit ? 'rgba(255,205,130,' + (0.8 + 0.1 * Math.sin(time * 1.1 + r + c)) + ')' : '#2d3355'; ctx.fillRect(Math.round(wx), y + 4, 12, 14);
        if (lit) { ctx.fillStyle = 'rgba(255,190,110,0.18)'; ctx.fillRect(Math.round(wx) - 6, y + 2, 24, 20); }
      }
      ctx.strokeStyle = 'rgba(30,30,50,0.8)'; ctx.lineWidth = 1; ctx.beginPath();                 // the balcony rail
      for (let x = a + 2; x < b; x += 5) { ctx.moveTo(x + 0.5, y + 12); ctx.lineTo(x + 0.5, y + 20); } ctx.moveTo(a, y + 12.5); ctx.lineTo(b, y + 12.5); ctx.stroke();
    }
    // the pool far below
    g = ctx.createLinearGradient(0, poolY, 0, H); g.addColorStop(0, '#1f8fb0'); g.addColorStop(1, '#5fe2f5');
    ctx.fillStyle = g; ctx.fillRect(a, poolY, w, H - poolY);
    ctx.fillStyle = '#d9f6ff'; ctx.fillRect(a, poolY, w, 2);                                       // the pool's edge
    ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(220,255,255,0.55)';
    for (let i = 0; i < 9; i++) { const u = ((i * 37 + time * 20 * (i % 2 ? 1 : -1)) % 80 + 80) % 80 / 80; ctx.fillRect(Math.round(a + 4 + (w - 16) * u), poolY + 10 + (i % 4) * 18, 9, 2); }
    ctx.globalCompositeOperation = 'source-over';
    // shadow down the near side, so it reads as a drop
    g = ctx.createLinearGradient(a, 0, a + 26, 0); g.addColorStop(0, 'rgba(0,0,0,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(a, top, 26, H - top);
    ctx.restore();
    // the roof edges: a concrete lip either side
    ctx.save();
    for (const [e0, e1, sd] of [[a, a + 10, -1], [b, b - 10, 1]]) {
      ctx.fillStyle = '#d6d9e3'; ctx.beginPath(); ctx.moveTo(e1 - sd * 3, back); ctx.lineTo(e1 + sd * 2, back); ctx.lineTo(e0 + sd * 3, H); ctx.lineTo(e0 - sd * 5, H); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.moveTo(e1 + sd * 2, back); ctx.lineTo(e1 + sd * 4, back); ctx.lineTo(e0 + sd * 6, H); ctx.lineTo(e0 + sd * 3, H); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
}
// Version 89: Tim, "the Seb fight at the end is super easy and I know he will be sad if it's not the toughest fight in
// the game". Seb is now the hardest boss in the game: the most health (720, the next is 640), twice a normal boss's
// poise, and three acts, each announced with a stop and a shock ring to jump:
//   1. WHERE IS MY WALLET (full to two thirds): a three-punch combo (the third knocks you down), the rant (he gets
//      health back unless you hit him out of it), the TV-pose leap.
//   2. THE KNIFE BENDS (two thirds to a third): faster; RAMPAGE, a charge along his lane (jump it or step out of the
//      lane; miss and he runs into the air-conditioning, dazed); the suitcase rain from the boss layer.
//   3. FULL RAGE (the last third): red, faster again, poise up again; three leaps in a row, each landing a shock ring;
//      EVERYBODY OUT, arms out in the TV pose then a shock ring across the roof; the
//      rant now takes three hits to break. Once, near the end, NOT. CALM.: he gets a quarter of his health back.
// His openings: a missed charge, the end of the three leaps (OUT OF BREATH), a broken rant.
const SEB_HIT = (b, dmg, kd, kb, reach) => { const p = player;
  if (!b.hitP && pHittable(22) && (p.x - b.x) * b.face > -12 && Math.abs(p.x - b.x) < (reach || 78) && Math.abs(p.y - b.y) < 30) { b.hitP = true; hitP(b, dmg, b.face, kd, kb); return true; } return false; };
function magSebBoss(b, dt, rage) {
  const p = player, dx = Math.abs(p.x - b.x), dy = Math.abs(p.y - b.y);
  const faceP = () => { if (Math.abs(p.x - b.x) > 8) b.face = Math.sign(p.x - b.x); };
  if (!b.sebInit) { b.sebInit = true; b.act = 1; b.poise = b.poiseMax = 92; b.baseSpeed = b.def.speed; b.chargeCd = 2; b.poseCd = 0; }
  // the acts
  const frac = b.hp / b.maxHp;
  const actUp = (n, word, line) => { b.act = n; b.state = 'mwind2'; b.t = 0; b.vx = b.vy = 0; b.inv = 1.4; b.atk = null; b.hitP = false;
    popWord(b.x, b.y, 230, word, true); say(b, line, 2.2, true); sfx('special'); addShake(7); b.magP2 = true; b.magRainCd = 2.5; };
  if (b.act === 1 && frac < 0.66 && !/Wind$|^sc|^charge|^leap|^mguard|^mcounter|^mwind2/.test(b.state)) { actUp(2, 'THE KNIFE BENDS!', "...It's a BUTTER knife. FINE."); b.poise = b.poiseMax = 110; return true; }
  if (b.act === 2 && frac < 0.33 && !/Wind$|^sc|^charge|^leap|^mguard|^mcounter|^mwind2/.test(b.state)) { actUp(3, 'FULL RAGE!', 'NOBODY. LEAVES. THIS. ROOF.'); b.poise = b.poiseMax = 135; b.poseCd = 3; return true; }
  if (b.act === 3 && !b.lastStand && frac < 0.12 && b.state !== 'mwind2') {
    b.lastStand = true; b.hp = Math.round(b.maxHp * 0.25); b.inv = 1.6; b.state = 'mwind2'; b.t = 0; b.vx = b.vy = 0;
    popWord(b.x, b.y, 240, 'NOT. CALM.', true); say(b, "I'VE HAD WORSE IN THE ARMY!", 2.2, true); sfx('special'); addShake(9); return true;
  }
  b.def.speed = b.baseSpeed * (b.act === 3 ? 1.45 : b.act === 2 ? 1.2 : 1);
  if (b.act === 3 && chance(dt * 18)) parts.push({ k: 'ring', x: b.x + rand(-14, 14), y: b.y, z: rand(20, 90), face: 1, t: 0, life: 0.35, col: '255,60,40' });   // red rage
  if (b.poseCd > 0) b.poseCd -= dt; if (b.chargeCd > 0) b.chargeCd -= dt;
  switch (b.state) {
    case 'idle': case 'walk': {
      // decide just before the boss brain would (it picks its plain punch the moment his cooldown runs out)
      if (b.cool - dt * 1.5 > 0 || !playerTargetable()) return false;
      const go = (st, extra) => { b.state = st; b.t = 0; b.vx = b.vy = 0; faceP(); b.hitP = false; if (extra) extra(); return true; };
      if (b.act === 3 && b.poseCd <= 0) return go('poseWind', () => { b.poseCd = rand(11, 14); popWord(b.x, b.y, 220, 'EVERYBODY OUT!', true); say(b, 'GET. OFF. MY. ROOF.', 1.8, true); });
      if (b.act >= 2 && b.chargeCd <= 0 && dx > 140 && dy < 40 && chance(0.6)) return go('chargeWind', () => { b.chargeCd = rand(4, 6); popWord(b.x, b.y, 200, 'RAMPAGE!', true); });
      if (chance(b.act === 3 ? 0.16 : 0.1)) return go('rantWind');
      if (dx > 160 && dx < 560 && chance(b.act === 3 ? 0.6 : 0.4)) return go('leapWind', () => { b.leaps = b.act === 3 ? 3 : 1; popWord(b.x, b.y, 190, '!', true); });
      if (dx < 110 && dy < 30 && chance(b.act === 1 ? 0.6 : 0.8)) return go('scWind');
      return false;
    }
    // the three-punch combo: two quick ones, then the haymaker
    case 'scWind': b.vx = b.vy = 0; if (b.t > 0.32 * D().wind) { b.state = 'sc1'; b.t = 0; b.hitP = false; sfx('swing'); } return true;
    case 'sc1': case 'sc2': b.vx = b.face * 60; b.vy = 0; if (b.t > 0.06) SEB_HIT(b, 7, false, 120);
      if (b.t > 0.26) { b.state = b.state === 'sc1' ? 'sc2' : 'sc3w'; b.t = 0; b.hitP = false; sfx('swing'); } return true;
    case 'sc3w': b.vx = b.vy = 0; if (b.t > 0.22) { b.state = 'sc3'; b.t = 0; b.hitP = false; say(b, pick(['WALLET!', 'GIVE IT BACK!', 'HAVE THAT!']), 0.9, true); } return true;
    case 'sc3': b.vx = b.face * 140; b.vy = 0; if (b.t > 0.06 && SEB_HIT(b, 14, true, 460, 92)) addShake(6);
      if (b.t > 0.34) { b.state = 'rest'; b.t = 0; b.cool = b.act === 3 ? 0.35 : 0.6; } return true;
    // the rant: he gets health back unless you hit him out of it (three hits in full rage)
    case 'rantWind': b.vx = b.vy = 0; if (b.t > 0.4) { b.state = 'rant'; b.t = 0; b.rantAt = time; b.rantHits = 0; b.lastHurt = b.hurtAt; say(b, pick(['MY WALLET!!', 'WHO TOOK IT?!', 'I AM CALM!!', 'I CHECKED MY POCKETS!!']), 1.8, true); popWord(b.x, b.y, 200, 'RANTING!', true); } return true;
    case 'rant':
      b.vx = b.vy = 0; b.hp = Math.min(b.maxHp, b.hp + b.maxHp * 0.035 * dt);
      if (b.hurtAt != null && b.hurtAt !== b.lastHurt && b.hurtAt > b.rantAt) { b.lastHurt = b.hurtAt; b.rantHits++; }
      if (b.rantHits >= (b.act === 3 ? 3 : 1)) { bDaze(b, 1.8, 'SNAP OUT OF IT!'); return true; }
      if (b.t > 2.4) { b.state = 'rest'; b.t = 0; b.cool = 1.0; }
      return true;
    // the TV-pose leap (three in a row in full rage, a shock ring on each landing)
    case 'leapWind': b.vx = b.vy = 0; faceP(); if (b.t > (b.leaps < 3 && b.act === 3 ? 0.28 : 0.5)) { b.state = 'leap'; b.t = 0; b.vz = 640; b.z = 1; b.vx = b.face * Math.min(580, dx * 1.4 + 120); sfx('swing'); say(b, pick(['WAAAAH!', 'HUP!', 'COME HERE!']), 1, true); } return true;
    case 'leap':
      b.vz -= 1500 * dt; b.z = Math.max(0, b.z + b.vz * dt); b.x = clamp(b.x + b.vx * dt, cam.x + 40, cam.x + W - 40);
      if (b.z <= 0 && b.t > 0.2) { b.z = 0; if (S.gaps) { const g = magInGap(b.x, -2); if (g) b.x = b.vx > 0 ? g[1] + 14 : g[0] - 14; } b.vx = 0; addShake(6); dust(b.x, b.y, 12, 80); sfx('heavy');
        if (Math.abs(p.x - b.x) < 90 && dy < 40 && pHittable(20)) hitP(b, 13, Math.sign(p.x - b.x) || 1, true, 320);
        if (b.act === 3) b.fx.push({ k: 'shock', x: b.x, y: b.y, r: 24, t: 0, life: 0.75 });
        b.leaps = (b.leaps || 1) - 1;
        if (b.leaps > 0) { b.state = 'leapWind'; b.t = 0; faceP(); }
        else if (b.act === 3) bDaze(b, 1.6, 'OUT OF BREATH!', '...hang on...');
        else { b.state = 'rest'; b.t = 0; b.cool = 0.8; } }
      return true;
    // RAMPAGE: a charge along his lane
    case 'chargeWind':
      b.vx = b.vy = 0; faceP(); b.lane = b.y; if (chance(dt * 30)) dust(b.x - b.face * 10, b.y, 2, 40);
      if (b.t > 0.75 * D().wind) { b.state = 'charge'; b.t = 0; b.hitP = false; sfx('swing'); say(b, 'RAAAAAH!', 1, true); }
      return true;
    case 'charge': {
      b.vx = b.face * (b.act === 3 ? 600 : 520); b.vy = 0; b.y = b.lane;
      if (!b.hitP && pHittable(24) && Math.abs(p.x - b.x) < 46 && Math.abs(p.y - b.y) < 26) { b.hitP = true; hitP(b, 15, b.face, true, 520); popWord(p.x, p.y, 160, 'FLATTENED!', false); }
      const edge = b.face > 0 ? b.x > cam.x + W - 50 : b.x < cam.x + 50;
      if (edge || b.t > 1.5) { b.vx = 0; b.x = clamp(b.x, cam.x + 50, cam.x + W - 50); addShake(8); sfx('heavy');
        if (b.hitP) { b.state = 'rest'; b.t = 0; b.cool = 0.6; } else bDaze(b, 1.9, 'THE AIR CON!', pick(['...who put that there.', 'Ow.'])); }
      return true;
    }
    // EVERYBODY OUT: arms out, the red light on, then a shock ring right across the roof
    case 'poseWind':
      b.vx = b.vy = 0; if (chance(dt * 24)) parts.push({ k: 'ring', x: b.x, y: b.y, z: 70, face: 1, t: 0, life: 0.4, col: '255,40,40' });
      if (b.t > 1.2 * D().wind) { b.state = 'pose'; b.t = 0; addShake(12); sfx('boom'); popWord(b.x, b.y, 200, '! JUMP !', true);
        b.fx.push({ k: 'shock', x: b.x, y: b.y, r: 20, t: 0, life: 1.4 }); }
      return true;
    case 'pose': b.vx = b.vy = 0; if (b.t > 0.6) b.fx.push({ k: 'shock', x: b.x, y: b.y, r: 20, t: 0, life: 1.4 }), b.state = 'rest', b.t = 0, b.cool = 0.9; return true;
  }
  return false;
}
function magSecBoss(b, dt, rage) {
  if (!b.calls) b.calls = 0;
  if ((b.state === 'idle' || b.state === 'walk') && b.calls < 2 && b.hp < b.maxHp * (b.calls ? 0.33 : 0.66)) {
    b.calls++; b.state = 'rest'; b.t = 0; say(b, 'BACKUP TO THE ROOF!', 2, true); popWord(b.x, b.y, 200, 'RADIO!', true); sfx('whistle');
    spawnGroup([['msec', 'R'], ['mporter', 'L'], [rage ? 'msec' : 'mgown', 'R']]); return true;
  }
  return false;
}
function updateMagBossCanon() {}   // (kept for the build's hook list)
// the roof's boss: Seb himself, or for Seb, the Head of Security
{ const base = startWave;
  startWave = function (w) {
    if (magOn() && w && w.boss === 'mseb' && player.def.id === 'seb') w = Object.assign({}, w, { boss: 'msecboss', title: 'HEAD OF SECURITY' });
    return base(w);
  };
}
// the end of the chapter: the school uniform is unlocked (the outfit toggle comes with the uniform sheets)
{ const base = finishStage;
  finishStage = function () {
    if (magOn() && S.key === 'mag_roof') { magAch('cmag'); if (!settings.magUniform) { settings.magUniform = true; try { saveSettings(); } catch (e) {} } }
    return base.apply(this, arguments);
  };
}

// ================================================================== WHERE'S THE STAG? Byron, glimpsed in each split story
const MAG_STAG_LINES = ["Can't stop, lads!", 'Where IS everyone?', 'This way! No, THIS way!', "I'm the STAG!"];
function magByron() {
  if (players().some(q => q.def.id === 'byron')) return;
  const dir = chance(0.5) ? 1 : -1, x = dir > 0 ? cam.x - 40 : cam.x + W + 40, y = FT + 2;
  const mk = (kind, dx, def) => { const n = makeNpc(kind, x - dir * dx, y + (dx ? 6 : 0), def ? def.look : null); if (def) n.def = def; n.hp = 0; n.face = dir;
    n.script = (m, dt) => { npcWalkTo(m, m.x + dir * 300, m.y, 150, dt); if ((dir > 0 && m.x > cam.x + W + 80) || (dir < 0 && m.x < cam.x - 80)) m.remove = true; }; S.npcs.push(n); return n; };
  const by = mk('mbyron', 0, CHAR_BY_ID.byron); by.stag = true; if (magUniformOf('byron')) { by.spForm = 'byronu'; by.spOutfit = true; }   // Version 88: in his uniform like everyone else mk(pick(['mstag', 'mdisco']), 50); mk(pick(['mstag', 'mbucket']), 96);
  S.stagNpc = by; setTimeout0(() => { if (!by.remove) say(by, pick(MAG_STAG_LINES), 2, true); }, 1.2);
}
function magStagTick() {
  const by = S.stagNpc; if (!by || by.remove || by.spotted) return;
  for (const p of players()) {
    if (Math.abs(p.x - by.x) < 150 && Math.abs(p.y - by.y) < 90) {
      by.spotted = true; run.magStag = (run.magStag || 0) + 1; addScore(1500); sfx('jackpot');
      popWord(by.x, by.y, 220, 'STAG SPOTTED! ' + run.magStag + '/3', true); if (run.magStag >= 3) magAch('mstag'); say(p, pick(['BYRON!', "There's the stag!", 'BYRON! Where are you GOING?']), 2, true);
      break;
    }
  }
}

// ================================================================== a stage whose floor changes part way (the street, then the pool deck)
// The floor follows the middle of the screen; the pool deck's floor sits inside the street's, so nobody is left outside it.
function magFloorTick() {
  const mid = cam.x + W / 2; let f = ST.magFloors[0];
  for (const r of ST.magFloors) if (mid >= r[0]) f = r;
  if (FT === f[1] && FB === f[2]) return;
  FT = ST.ft = f[1]; FB = ST.fb = f[2];
  for (const e of players().concat(foes, allies)) if (e && !e.fish) e.y = clamp(e.y, FT, FB);
}

// ================================================================== the pool: ring-outs
// anyone knocked down at the pool edge (the bottom of the deck) goes in
function magPoolTick() {
  for (const f of foes) {
    if (f.boss || f.remove || f.state === 'dead' || f.state === 'beaten' || f.x < ST.magPool) continue;
    if ((f.state === 'down' || f.state === 'thrown') && f.y > FB - 16) { splashOut(f); S.splashN = (S.splashN || 0) + 1; if (S.splashN % 3 === 0) ladSay('ko', 1); }
  }
}

// ================================================================== the Rep: megaphone blasts that roll along the deck, and pool games
function magRep(b, dt, rage) {
  const p = player, dx = Math.abs(p.x - b.x);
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
  const cam_ = makeNpc('mcam', cam.x + 220, FT + 14), pres = makeNpc('mpres', cam.x + 160, FT + 18);
  cam_.face = pres.face = 1; cam_.state = pres.state = 'idle'; cam_.hp = pres.hp = 0;
  S.npcs.push(cam_, pres);
  if (S.viewers == null) S.viewers = 0;
  return { cam: cam_, pres, onT: 3, on: false, tx: cam.x + 220, walkT: 0 };
}
function magOnAir() { return !!(S && S.tv && S.tv.on && magOn() && mode === 'play'); }
function magTvTick(dt) {
  const tv = S.tv, c = tv.cam, pr = tv.pres; tv.onT -= dt;
  if (tv.onT <= 0) { tv.on = !tv.on; tv.onT = tv.on ? rand(6, 8) : rand(4, 6); if (tv.on) { sfx('page'); popWord(c.x, c.y, 160, 'ON AIR', false); } }
  // they drift along the back of the street, keeping a few steps from the fight, the camera always on you
  tv.walkT -= dt; if (tv.walkT <= 0 || tv.tx < cam.x + 40 || tv.tx > cam.x + W - 40) { tv.walkT = rand(3, 5); tv.tx = clamp(player.x + (player.x - cam.x > W / 2 ? -1 : 1) * rand(160, 260), cam.x + 80, cam.x + W - 80); }
  for (const [n, off] of [[c, 0], [pr, -60 * Math.sign(player.x - c.x || 1)]]) {
    const tx = tv.tx + off, ty = FT + 14;
    if (Math.abs(n.x - tx) > 8) { npcWalkTo(n, tx, ty, Math.abs(n.x - tx) > 300 ? 260 : 90, dt); } else { n.state = 'idle'; n.vx = n.vy = 0; }
    if (n.state === 'idle') n.face = Math.sign(player.x - n.x) || 1;
  }
}
function magTvDraw() {
  const tv = S.tv, c = tv.cam;
  const x = Math.round((c.x - cam.x)), y = c.y - 112;
  if (tv.on && Math.floor(time * 3) % 2 === 0) { ctx.fillStyle = '#ff2a2a'; ctx.beginPath(); ctx.arc(x + c.face * 26, y + 40, 5, 0, Math.PI * 2); ctx.fill(); }
  const { py } = magPlate(null, tv.on ? 'rgba(120,0,0,0.85)' : null, 220);
  pxText(tv.on ? '● ON AIR  x2' : 'OFF AIR', W / 2, py + 15, 12, tv.on ? '#ffffff' : '#9aa0b8');
  pxText('VIEWERS ' + (S.viewers || 0).toLocaleString('en-GB'), W / 2, py + 32, 10, '#ffe08a');
}
// every point scored on air counts double, and pulls in viewers
{ const base = addScore;
  addScore = function (n, raw) {
    if (Number.isFinite(n) && n > 0 && magOnAir()) { S.viewers = (S.viewers || 0) + Math.round(n * 7); if (S.viewers >= 100000) magAch('mtv'); return base(n * 2, raw); }
    return base(n, raw);
  };
}
