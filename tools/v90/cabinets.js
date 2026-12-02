// ================================================================== Version 90: two Magaluf cabinets in the Harvest Moon
// THE TAXI RANK (Tim) and THE MC CLASH (Kelly), the two set pieces of Magaluf's split stories as arcade games with their
// own boards. They open in the pub when you finish the stage they come from (Down to Your Pants, Billy No Mates).
// The pub is wider for them (3640, was 3300) and they stand past the jukebox (tools/v86_build.py adds them to its lists).

// --- shared bits
const CAB90_GO = () => pressed.has('punch') || pressed.has('start') || pubFree.length > 0;
function cab90Bg(stage, gx, dim) {   // the stage's backdrop (512x270 tiles, half size) drawn full size with game x gx in the middle of the screen
  ctx.fillStyle = '#06070f'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.imageSmoothingEnabled = false;
  for (let k = 0; k < 8; k++) { const x = k * 1024 - (gx - W / 2); if (x > W || x + 1024 < 0) continue; const img = bgImg('meshy/' + stage + '_' + k); if (img) ctx.drawImage(img, x, 0, img.width * 2, img.height * 2); }
  ctx.restore();
  if (dim) { ctx.fillStyle = 'rgba(6,6,20,' + dim + ')'; ctx.fillRect(0, 0, W, H); }
}
function cab90Lad(id, form, x, y, state, face, s) {   // a lad, or a lad in another of his sheets (Tim in his pants)
  const sh = ladSprite(form || id); if (!sh || !sh.ready) return;
  const c = CHAR_BY_ID[id];
  drawLad({ def: c, look: c.look, spForm: form || null, state: state || 'idle', face: face || 1, z: 0, t: time, walk: time * 6, vx: state === 'walk' ? 100 : 0, vy: 0, flash: 0, atkT: 0, x, y, scale: 1 }, x, y, s || 1, sh);
}
function cab90Bubble(text, x, y, col) {
  ctx.save(); ctx.font = '700 15px ' + BODY; const w = ctx.measureText(text).width + 24;
  const L = clamp(x - w / 2, 8, W - w - 8);
  ctx.fillStyle = col || '#fff8e6'; ctx.fillRect(L, y - 15, w, 30); ctx.strokeStyle = '#1a1a22'; ctx.lineWidth = 3; ctx.strokeRect(L, y - 15, w, 30);
  ctx.fillStyle = '#1a1a22'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, L + w / 2, y); ctx.restore();
}

setTimeout(() => {
  // ---------------------------------------------------------------- THE TAXI RANK
  // 4am at the rank on the seafront, and the lads all need getting home. Cabs come along the road one at a time: HIT
  // as one passes in front of Tim and it pulls up (too early or too late and it doesn't see you; OFF DUTY ones never
  // stop). Then the haggle: the fare needle swings between 10 and 60 euro and the driver's price is the green band.
  // Stop it in the band: a deal, and the cheaper the better. Under it: "No." and he goes. Over it: DOUBLE FARE (he'll
  // take your money, but it scores less). Clean deals in a row multiply. Ninety seconds until the sun comes up.
  MINI_DEF.taxi = { title: 'THE TAXI RANK', short: 'TAXI', lad: 'tim', price: 1000, unit: '', board: 'TOP SCORES', music: 'magtim', pay: s => s * 1.2,
    after: 'Down to Your Pants', how: ["4am, Magaluf. Tim, in his pants, has to get the lads home.", 'HIT as a cab passes you to flag it. OFF DUTY ones never stop.', 'Then stop the fare in the green. Cheaper scores more. Too low, he drives off.'],
    keys: 'J or ENTER to flag and to haggle', touch: 'Tap to flag and to haggle' };
  const TAXI_LADS = ['seb', 'kelly', 'marc', 'sam', 'pearcy', 'byron', 'thet', 'ash'];
  MGAME.taxi = {
    init(M) { M.s = { time: 90, cab: null, gap: 0.6, n: 0, streak: 0, msgT: 0, line: null, lineT: 0, lineX: 0, homed: [], speed: 340, tx: W * 0.5 }; },
    newCab(s) {
      const off = s.n > 0 && chance(0.22);
      s.cab = { x: -180, v: s.speed * rand(0.85, 1.2), phase: 'drive', off, flagged: false, t: 0 };
    },
    update(M, dt) {
      const s = M.s; if (s.msgT > 0) s.msgT -= dt; if (s.lineT > 0) s.lineT -= dt;
      s.time -= dt; if (s.time <= 0) { s.time = 0; miniEnd(s.n >= 8 ? 'EVERYONE HOME' : 'THE SUN CAME UP'); return; }
      if (!s.cab) { s.gap -= dt; if (s.gap <= 0) MGAME.taxi.newCab(s); return; }
      const c = s.cab, go = CAB90_GO(); c.t += dt;
      const say = (t, col) => { s.line = t; s.lineT = 1.6; s.lineCol = col; s.lineX = c.x; };
      switch (c.phase) {
        case 'drive':
          c.x += c.v * dt;
          if (go && !c.flagged) {
            c.flagged = true; const d = c.x - s.tx;
            if (c.off) { say(pick(['OFF DUTY.', 'Can\'t you read?', 'Finished, amigo.'])); sfx('ko'); s.streak = 0; }
            else if (Math.abs(d) < 80) { c.phase = 'brake'; c.t = 0; sfx('incoming'); }
            else { say(d < 0 ? pick(['Too early!', "He didn't see you."]) : pick(['Too late!', 'Missed him.']), '#ffe0d8'); sfx('swing'); }
          }
          if (c.x > W + 200) { s.cab = null; s.gap = rand(0.3, 0.8); }
          break;
        case 'brake':
          c.v = Math.max(0, c.v - 900 * dt); c.x += c.v * dt;
          if (c.v <= 0) { c.phase = 'meter'; c.t = 0; c.band = rand(20, 42); c.w = Math.max(5, 11 - s.n * 0.4); c.spd = 2.2 + s.n * 0.16; c.ph = rand(0, 6);
            say(pick(['Where to?', 'Pants? ...Where to?', 'Hmm. How much you got?', 'Long night, amigo?'])); }
          break;
        case 'meter': {
          c.fare = 35 + 25 * Math.sin(c.ph + c.t * c.spd);
          if (go && c.t > 0.25) {
            const f = c.fare, lo = c.band, hi = c.band + c.w;
            if (f < lo) { say(pick(['No.', 'Ha! No.', 'For THAT? No.']), '#ffd8d0'); sfx('ko'); s.streak = 0; c.phase = 'leave'; c.v = 0; }
            else {
              const lad = TAXI_LADS[s.n % TAXI_LADS.length]; s.n++;
              if (f <= hi) { s.streak++; const pts = Math.round((100 + (hi - f) * 12) * Math.min(4, s.streak)); M.score += pts; sfx('jackpot'); pubFlash(s, (s.streak > 1 ? s.streak + 'x  ' : '') + '+' + pts, '#7fe07a', 1.1);
                say(pick(['Get in.', 'Deal.', 'OK OK. Get in.'])); }
              else { s.streak = 0; M.score += 30; sfx('pickup'); pubFlash(s, 'DOUBLE FARE  +30', '#ffd23f', 1.1); say(pick(['...Get in, quick.', 'Deal! Ha ha!', 'Very generous.'])); }
              s.homed.push(lad); c.lad = lad; c.phase = 'load'; c.t = 0;
              if (s.n % 4 === 0) s.speed += 50;
            }
          }
          break;
        }
        case 'load': if (c.t > 0.7) { c.phase = 'leave'; c.v = 0; sfx('swing'); } break;
        case 'leave': c.v = Math.min(620, c.v + 900 * dt); c.x += c.v * dt; if (c.x > W + 200) { s.cab = null; s.gap = rand(0.4, 0.9); } break;
      }
    },
    draw(M) {
      const s = M.s, roadY = 528;
      cab90Bg('mag_tim', 2475, 0.15);   // the seafront by the taxi rank
      // the lads still waiting, along the back of the pavement, and Tim at the kerb in his pants
      const wait = TAXI_LADS.filter(l => !s.homed.includes(l)).slice(0, 4);
      wait.forEach((l, i) => cab90Lad(l, null, s.tx - 160 - i * 48, 420 - (i % 2) * 8, 'idle', 1, 1));
      cab90Lad('tim', SPRITE_META.timpants ? 'timpants' : null, s.tx, 440, s.cab && s.cab.phase === 'drive' && s.cab.flagged ? 'punch' : 'idle', 1, 1.15);
      // the lad getting in, then the cab
      const c = s.cab, img = bgImg('elba/taxi');
      if (c && c.phase === 'load' && c.lad) cab90Lad(c.lad, null, s.tx - 150 + c.t * 200, 440 + c.t * 40, 'walk', 1, 1);
      if (c && img) {
        ctx.save(); ctx.imageSmoothingEnabled = false; const k = 3.4, x = Math.round(c.x), y = roadY;
        ctx.drawImage(img, x - img.width * k / 2, y - img.height * k, img.width * k, img.height * k);
        ctx.fillStyle = c.off ? '#ff5a4a' : '#7fe07a'; ctx.fillRect(x - 22, y - img.height * k - 12, 44, 12);   // the roof light
        ctx.fillStyle = '#10121a'; ctx.font = '800 9px ' + BODY; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(c.off ? 'OFF DUTY' : 'LIBRE', x, y - img.height * k - 6);
        
        ctx.restore();
      }
      // the flag zone on the road
      ctx.save(); ctx.strokeStyle = 'rgba(255,230,120,' + (0.35 + 0.2 * Math.sin(time * 6)) + ')'; ctx.setLineDash([8, 8]); ctx.lineWidth = 2;
      ctx.strokeRect(s.tx - 80, roadY - 6, 160, 8); ctx.restore();
      // the haggle meter
      if (c && c.phase === 'meter') {
        const mx = W / 2 - 220, my = 150, mw = 440;
        pubPanel(mx - 20, my - 46, mw + 40, 104);
        ctx.font = '800 12px ' + BODY; ctx.fillStyle = '#93a3a1'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('THE FARE · STOP IT IN THE GREEN', W / 2, my - 28);
        ctx.fillStyle = '#2a2f48'; ctx.fillRect(mx, my, mw, 22);
        const X = f => mx + (f - 10) / 50 * mw;
        ctx.fillStyle = '#4bd16a'; ctx.fillRect(X(c.band), my, X(c.band + c.w) - X(c.band), 22);
        ctx.fillStyle = '#ffd23f'; ctx.fillRect(X(c.band + c.w), my, mx + mw - X(c.band + c.w), 22); ctx.globalAlpha = 1;
        ctx.fillStyle = '#ffffff'; const nx = X(c.fare); ctx.fillRect(nx - 2, my - 8, 4, 38);
        ctx.font = '800 13px ' + BODY; ctx.fillStyle = '#efe6d2'; ctx.fillText('€' + Math.round(c.fare), nx, my + 44);
        ctx.font = '700 10px ' + BODY; ctx.fillStyle = '#93a3a1'; ctx.textAlign = 'left'; ctx.fillText('€10', mx, my + 44); ctx.textAlign = 'right'; ctx.fillText('€60  DOUBLE FARE', mx + mw, my + 44);
      }
      if (s.lineT > 0 && s.line) cab90Bubble(s.line, clamp(s.cab ? s.cab.x : s.lineX, 120, W - 120), 300, s.lineCol);
    },
    hud(M) {
      const s = M.s;
      pubPanel(16, 14, 280, 70);
      ctx.font = '800 11px ' + BODY; ctx.fillStyle = '#93a3a1'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('TIM · THE TAXI RANK · ' + s.n + ' HOME', 30, 30);
      ctx.fillText('SUNRISE IN ' + Math.ceil(s.time) + 's' + (s.streak > 1 ? '   ' + s.streak + 'x' : ''), 30, 64);
      textOut(fmtN(M.score), 282, 50, '24px ' + DISPLAY, '#ffd23f', OUT, 5, 'right');
      drawGameMsg(s, 110);
    },
  };

  // ---------------------------------------------------------------- THE MC CLASH
  // Kelly (MC MISTRE, pronounced Mister) against MC EGO in the bar. The beats scroll in from the right to the ring:
  // HIT as each blue one reaches it (PERFECT, GOOD, or you've lost it). The red bars are Ego's: keep quiet through them,
  // talk over him and the crowd turns. Hits in a row multiply; fill the crowd and Ego is BOOED OFF (a bonus). Seventy
  // seconds, the beat getting quicker.
  MINI_DEF.mc = { title: 'THE MC CLASH', short: 'MC', lad: 'kelly', price: 1000, unit: '', board: 'TOP SCORES', music: 'magkelly', pay: s => s * 0.4,
    after: 'Billy No Mates', how: ['Kelly is MC MISTRE (pronounced Mister). MC Ego wants his crowd.', 'HIT as each blue beat reaches the ring. Keep quiet on the red ones: that\'s Ego\'s bars.', 'Fill the crowd and Ego gets booed off.'],
    keys: 'J or ENTER on the beat', touch: 'Tap on the beat' };
  const MC_KELLY = ['MC Mistre in da house!', 'Pronounced MISTER.', 'Bromley massive!', 'Big head, bigger bars.', 'Mass Head on the mic!', 'From Orpington with love!'];
  const MC_EGO = ['Who is this mass head?', 'Check the frosted tips.', 'Your bars are SHORT, bruv.', 'Magaluf is MY town.', 'Go home to Bromley.'];
  MGAME.mc = {
    init(M) { M.s = { time: 70, t: 0, bpm: 120, notes: [], next: 0, bar: 0, combo: 0, crowd: 0, judge: null, judgeT: 0, line: null, lineT: 0, who: 'kelly', msgT: 0, hits: 0, boos: 0, ringT: 0 };
      MGAME.mc.write(M.s, 0); },
    // lay out the next bar: four beats for Kelly (some with a quick extra in between later on) or Ego's red bar
    write(s, at) {
      const per = 60 / s.bpm, ego = s.bar % 3 === 2;
      for (let i = 0; i < 4; i++) {
        s.notes.push({ at: at + i * per, ego, done: false });
        if (!ego && s.bpm > 128 && i % 2 === 1 && chance(0.4)) s.notes.push({ at: at + (i + 0.5) * per, ego, done: false, half: true });
      }
      s.bar++; s.next = at + 4 * per;
    },
    update(M, dt) {
      const s = M.s; if (s.msgT > 0) s.msgT -= dt; if (s.judgeT > 0) s.judgeT -= dt; if (s.lineT > 0) s.lineT -= dt; if (s.ringT > 0) s.ringT -= dt;
      s.time -= dt; s.t += dt;
      if (s.time <= 0) { s.time = 0; miniEnd(s.boos ? 'MIC DROP' : s.crowd > 0 ? 'THE CROWD WENT WITH KELLY' : 'BOOED OFF STAGE'); return; }
      s.bpm = Math.min(150, 120 + (70 - s.time) * 0.5);
      while (s.next < s.t + 3) MGAME.mc.write(s, s.next);
      // whose bar is it right now (for the bubbles and the sprites)
      const cur = s.notes.find(n => n.at > s.t - 0.05); const who = cur && cur.ego ? 'ego' : 'kelly';
      if (who !== s.who) { s.who = who; s.line = pick(who === 'ego' ? MC_EGO : MC_KELLY); s.lineT = 2; }
      const judge = (txt, col) => { s.judge = txt; s.judgeCol = col; s.judgeT = 0.5; };
      if (CAB90_GO()) {
        s.ringT = 0.12;
        let best = null, bd = 1;
        for (const n of s.notes) if (!n.done) { const d = Math.abs(n.at - s.t); if (d < bd) { bd = d; best = n; } }
        if (best && bd < 0.14) {
          best.done = true;
          if (best.ego) { judge('HECKLED!', '#ff5a4a'); s.combo = 0; s.crowd = clamp(s.crowd - 0.18, -1, 1); sfx('ko'); }
          else { const perfect = bd < 0.06; s.combo++; s.hits++; const pts = (perfect ? 100 : 50) * (1 + Math.floor(s.combo / 8)); M.score += pts;
            s.crowd = clamp(s.crowd + (perfect ? 0.06 : 0.035), -1, 1); judge(perfect ? 'PERFECT' : 'GOOD', perfect ? '#7cf7ff' : '#9be25a'); sfx('punch'); }
        } else { judge('OFF BEAT', '#ff9a5a'); s.combo = 0; s.crowd = clamp(s.crowd - 0.05, -1, 1); sfx('swing'); }
      }
      for (const n of s.notes) if (!n.done && n.at < s.t - 0.14) {
        n.done = true;
        if (!n.ego) { s.combo = 0; s.crowd = clamp(s.crowd - 0.05, -1, 1); judge('MISSED', '#ff9a5a'); }
        else s.crowd = clamp(s.crowd + 0.01, -1, 1);   // you let him have his bars: fair play
      }
      s.notes = s.notes.filter(n => n.at > s.t - 1);
      if (s.crowd >= 1) { s.crowd = 0; s.boos++; M.score += 1000; sfx('cheer'); addShake(5); pubFlash(s, 'BOOED OFF! +1000', '#7cf7ff', 1.6); s.line = pick(['That\'s MY crowd now.', 'Pronounced MISTER.', 'MC Mistre in da house.']); s.lineT = 2; s.who = 'kelly'; }
      if (s.crowd <= -1) { s.crowd = -0.3; M.score = Math.max(0, M.score - 300); pubFlash(s, 'THE CROWD WANT EGO  -300', '#ff5a4a', 1.4); }
    },
    draw(M) {
      const s = M.s, per = 60 / s.bpm, beat = ((s.t % per) + per) % per / per, pump = 1 - beat;
      cab90Bg('mag_kelly', 1705, 0.25);   // the bar, round the DJ booth
      // the crowd bobbing on the beat along the front
      ctx.fillStyle = '#0b0a18';
      for (let i = 0; i < 26; i++) { const x = i * 38 + 8, h = 70 + (i * 37 % 30), b = Math.abs(Math.sin((s.t / per + i * 0.25) * Math.PI)) * 8;
        ctx.fillRect(x, H - h - b, 26, h + b); ctx.beginPath(); ctx.arc(x + 13, H - h - b - 8, 12, 0, Math.PI * 2); ctx.fill();
        if ((i % 3 === 0) === (s.crowd >= 0)) ctx.fillRect(x + (i % 2 ? 20 : 2), H - h - b - 40, 5, 34); }
      // Kelly on the left, Ego on the right, whoever's on the mic leaning in
      cab90Lad('kelly', null, 250, 400 + (s.who === 'kelly' ? pump * 4 : 0), s.who === 'kelly' && pump > 0.7 ? 'punch' : 'idle', 1, 1.4);
      if (typeof pubFoe === 'function') { ctx.save(); ctx.translate(720, 400 + (s.who === 'ego' ? pump * 4 : 0)); ctx.scale(1.4, 1.4); pubFoe('mmc', 0, 0, s.who === 'ego' && pump > 0.7 ? 'attack' : 'idle', -1, time * 6); ctx.restore(); }
      if (s.lineT > 0 && s.line) cab90Bubble(s.line, s.who === 'ego' ? 720 : 250, 200, s.who === 'ego' ? '#ffe0dc' : '#e0f7ff');
      // the beat lane: notes scroll in from the right to the ring
      const ly = 290, rx = 150, sp = 360;
      ctx.fillStyle = 'rgba(10,12,24,0.75)'; ctx.fillRect(rx - 40, ly - 34, W - rx + 20, 68);
      ctx.strokeStyle = s.ringT > 0 ? '#ffffff' : '#7cf7ff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(rx, ly, 24 + pump * 3, 0, Math.PI * 2); ctx.stroke();
      for (const n of s.notes) {
        if (n.done && !n.ego) continue;
        const x = rx + (n.at - s.t) * sp; if (x < rx - 30 || x > W + 30) continue;
        const r = n.half ? 10 : 15;
        if (n.ego) { ctx.fillStyle = n.done ? 'rgba(255,90,74,0.25)' : '#ff5a4a'; ctx.fillRect(x - r, ly - r, r * 2, r * 2); ctx.fillStyle = '#2a0808'; ctx.font = '800 12px ' + BODY; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('EGO', x, ly); }
        else { ctx.fillStyle = '#5ad1ff'; ctx.beginPath(); ctx.arc(x, ly, r, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#e8fbff'; ctx.lineWidth = 2; ctx.stroke(); }
      }
      if (s.judgeT > 0 && s.judge) textOut(s.judge, rx, ly - 54, '20px ' + DISPLAY, s.judgeCol, OUT, 5);
      // the crowd meter: Kelly's side left, Ego's right
      const mx = W / 2 - 200, my = 352;
      ctx.fillStyle = '#2a2f48'; ctx.fillRect(mx, my, 400, 12);
      const mid = mx + 200, len = 200 * Math.abs(s.crowd); ctx.fillStyle = s.crowd >= 0 ? '#5ad1ff' : '#ff5a4a'; ctx.fillRect(s.crowd >= 0 ? mid : mid - len, my, len, 12);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(mid - 1, my - 3, 2, 18);
      ctx.font = '800 10px ' + BODY; ctx.textAlign = 'left'; ctx.fillStyle = '#5ad1ff'; ctx.fillText('KELLY', mx, my - 8); ctx.textAlign = 'right'; ctx.fillStyle = '#ff5a4a'; ctx.fillText('EGO', mx + 400, my - 8);
    },
    hud(M) {
      const s = M.s;
      pubPanel(16, 14, 280, 70);
      ctx.font = '800 11px ' + BODY; ctx.fillStyle = '#93a3a1'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('KELLY · MC MISTRE · ' + Math.round(s.bpm) + ' BPM', 30, 30);
      ctx.fillText(Math.ceil(s.time) + 's' + (s.combo >= 8 ? '   ' + (1 + Math.floor(s.combo / 8)) + 'x' : '') + (s.combo > 1 ? '   ' + s.combo + ' IN A ROW' : ''), 30, 64);
      textOut(fmtN(M.score), 282, 50, '24px ' + DISPLAY, '#ffd23f', OUT, 5, 'right');
      drawGameMsg(s, 110);
    },
  };

  // their places in the pub, past the jukebox
  PUB_OBJ.push({ id: 'taxi', x: 3330 }, { id: 'mc', x: 3500 });
}, 0);

// the cabinets open when you finish the stage they come from
{ const base = finishStage;
  finishStage = function () {
    if (magOn() && (S.key === 'mag_tim' || S.key === 'mag_kelly')) { PUB.cabs[S.key === 'mag_tim' ? 'taxi' : 'mc'] = true; pubSave(); }
    return base.apply(this, arguments);
  };
}
