// ================================================================== MAGALUF 2012: LIGHTING (Version 88)
// Magaluf at night is neon. Like Orpington's lighting (Version 77), in two halves, but for long scrolling stages:
// 1. The places: the night backdrop is dimmed, then its three glow layers (web/bg/meshy/<stage>_glow<g>.png, the signs,
//    lamps and windows found in the painting by tools/v86/lights.py) are added back over it: lamps and windows hum, some
//    neon buzzes and drops out, the rest pulses in a wave that runs along the strip. Under every sign its colour spills on
//    the pavement. On top: Zodiac's searchlights sweep the sky, the disco ball throws dots round Kelly's bar (on the beat
//    in the MC clash), the TV camera's light follows you when it's ON AIR, the taxi's headlights sweep the rank, and the
//    upside-down house floods the roof red, green and blue.
// 2. The people: every fighter is lit by what they stand near: the night's colour, then the nearest signs (pink under
//    SHOTZ, yellow under BUCKETS, green by the pharmacy cross), the TV light, headlights and disco dots, brightest on the side
//    the light comes from. Check-in is daytime: warm sun, and the pool's light dancing on whoever's at the edge.
const MAG_LIGHT = {
  mag_check: { day: true, amb: ['#ffcf8a', 0.08] },
  mag_strip: { dim: '#8a91cc', amb: ['#1c1450', 0.3], beams: [[3276, 34, '#d8e4ff'], [3780, 34, '#d8e4ff']], tv: true },
  mag_kelly: { dim: '#9a8acc', amb: ['#2a0c4a', 0.28], disco: [[82, 100], [1400, 100]], beat: true },
  mag_tim: { dim: '#9298d2', amb: ['#141c4c', 0.3], cab: true },
  mag_seb: { dim: '#7e86c2', amb: ['#0e1440', 0.36] },
  mag_roof: { dim: '#9098d0', amb: ['#101a4a', 0.32], extra: [{ x: 380, col: '#ff4a5a', r: 300, a: 0.38, g: 2 }] },
};
MAG_KEYS.forEach(k => { if (MAG_LIGHT[k] && !MAG_LIGHT[k].day) for (let g = 0; g < 3; g++) ASSET_BG.push('meshy/' + k + '_glow' + g); });
const magLightCfg = () => (ST && ST.era === 2012 && S && MAG_LIGHT[S.key]) || null;
const magLightsOf = k => (MAG_LIGHT_AUTO[k] || []).concat(MAG_LIGHT[k].extra || []);
const magLow = () => settings.light === 'low';

// how bright each glow layer is now. Layer 1 buzzes (the odd drop-out), layer 2 pulses along the street (a wave: x matters)
function magGlowA(g, x) {
  const c = magLightCfg(); let a;
  if (g === 0) a = 0.78 + Math.sin(time * 1.7) * 0.05 + Math.sin(time * 11.3) * 0.02;
  else if (g === 1) { const f = Math.floor(time * 12); a = (f % 43 === 0 || f % 71 === 0 || f % 71 === 2) ? 0.15 : 0.9; }
  else a = 0.55 + 0.4 * Math.max(0, Math.sin(time * 2.6 - (x || 0) / 210));
  if (c && c.beat && (g > 0) && (S.beatOn || S.key === 'mag_kelly')) { const ph = magBeatPhase(); a *= 0.55 + 0.6 * Math.pow(1 - ph, 2); }
  return a;
}

// ---------------------------------------------------------------- 1. the places
function magLightBg() {
  const c = magLightCfg(); if (!c) return;
  if (c.day) { magPoolLight(); return; }
  ctx.save();
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = c.dim; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = true;
  for (let g = 0; g < 3; g++) {
    const img = bgImg('meshy/' + S.key + '_glow' + g); if (!img) continue;
    const sx = cam.x / 4, sw = W / 4;
    if (g === 2 && !magLow()) {   // the pulse runs along: drawn in strips, each at its own brightness
      for (let i = 0; i < 8; i++) { ctx.globalAlpha = magGlowA(2, cam.x + (i + 0.5) * W / 8); ctx.drawImage(img, sx + i * sw / 8, 0, sw / 8, img.height, i * W / 8, 0, W / 8, H); }
    } else { ctx.globalAlpha = magGlowA(g, cam.x + W / 2); ctx.drawImage(img, sx, 0, sw, img.height, 0, 0, W, H); }
  }
  // each sign's colour on the pavement under it
  if (!magLow()) for (const L of magLightsOf(S.key)) {
    const x = L.x - cam.x; if (x < -L.r || x > W + L.r) continue;
    const a = L.a * 0.32 * magGlowA(L.g, L.x), gr = ctx.createRadialGradient(x, FT + 18, 2, x, FT + 18, L.r * 0.7);
    gr.addColorStop(0, magRgba(L.col, a)); gr.addColorStop(1, magRgba(L.col, 0));
    ctx.globalAlpha = 1; ctx.fillStyle = gr; ctx.save(); ctx.translate(x, FT + 18); ctx.scale(1, 0.28); ctx.translate(-x, -(FT + 18)); ctx.fillRect(x - L.r, FT + 18 - L.r, L.r * 2, L.r * 2); ctx.restore();
  }
  ctx.globalAlpha = 1;
  if (c.beams) magBeams(c);
  if (c.disco) magDisco(c);
  if (c.tv && S.tv && S.tv.on) magTvBeam();
  if (c.cab && S.taxi) magHeadlights();
  ctx.restore();
}
function magRgba(hex, a) { const n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + Math.max(0, Math.min(1, a)).toFixed(3) + ')'; }
// Zodiac's searchlights: two beams sweeping the sky from the club's roof
function magBeams(c) {
  c.beams.forEach(([bx, by, col], i) => {
    const x = bx - cam.x; if (x < -400 || x > W + 400) return;
    const ang = -Math.PI / 2 + Math.sin(time * (0.5 + i * 0.13) + i * 2) * 0.55, len = 620, w = 0.07;
    const gr = ctx.createLinearGradient(x, by, x + Math.cos(ang) * len, by + Math.sin(ang) * len);
    gr.addColorStop(0, magRgba(col, 0.34)); gr.addColorStop(1, magRgba(col, 0));
    ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(x, by);
    ctx.lineTo(x + Math.cos(ang - w) * len, by + Math.sin(ang - w) * len); ctx.lineTo(x + Math.cos(ang + w) * len, by + Math.sin(ang + w) * len); ctx.closePath(); ctx.fill();
  });
}
// the disco ball: dots of colour turning slowly round the room, over the walls and the floor
const MAG_DOT_COLS = ['#ff4ad2', '#4ad8ff', '#ffe14a', '#8a5aff', '#5aff9a'];
function magDiscoDots(c) {
  const out = [], spin = time * 0.35, pulse = c.beat ? 0.6 + 0.6 * Math.pow(1 - magBeatPhase(), 2) : 1;
  for (const [bx, by] of c.disco) {
    if (Math.abs(bx - cam.x - W / 2) > W * 1.3) continue;
    for (let i = 0; i < 26; i++) {
      const t = (i * 0.618 + spin) % 1, ang = t * Math.PI * 2, rr = 120 + (i * 37) % 360;
      const x = bx + Math.cos(ang) * rr * 1.6, y = by + 40 + Math.abs(Math.sin(ang * 1.3 + i)) * (FB - by - 20);
      out.push([x, y, MAG_DOT_COLS[i % 5], 0.5 * pulse * (0.4 + 0.6 * Math.abs(Math.cos(ang)))]);
    }
  }
  return out;
}
function magDisco(c) {
  for (const [x, y, col, a] of magDiscoDots(c)) {
    const sx = x - cam.x; if (sx < -20 || sx > W + 20) continue;
    ctx.fillStyle = magRgba(col, a); ctx.beginPath(); ctx.ellipse(sx, y, y > FT ? 9 : 6, y > FT ? 3.5 : 6, 0, 0, Math.PI * 2); ctx.fill();
  }
}
// the TV camera's light, on you while you're on air
function magTvBeam() {
  const cm = S.tv.cam, x0 = cm.x - cam.x + cm.face * 24, y0 = cm.y - 80, x1 = player.x - cam.x, y1 = player.y - 70;
  const gr = ctx.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, 'rgba(255,250,235,0.32)'); gr.addColorStop(1, 'rgba(255,250,235,0.06)');
  const nx = -(y1 - y0), ny = x1 - x0, l = Math.hypot(nx, ny) || 1, w = 70;
  ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 + nx / l * w, y1 + ny / l * w); ctx.lineTo(x1 - nx / l * w, y1 - ny / l * w); ctx.closePath(); ctx.fill();
  const g2 = ctx.createRadialGradient(x1, player.y, 4, x1, player.y, 110); g2.addColorStop(0, 'rgba(255,250,235,0.22)'); g2.addColorStop(1, 'rgba(255,250,235,0)');
  ctx.fillStyle = g2; ctx.save(); ctx.translate(x1, player.y); ctx.scale(1, 0.3); ctx.fillRect(-110, -110, 220, 220); ctx.restore();
}
// the cab's headlights, out in front of it along the road
function magHeadlights() {
  const T = S.taxi; if (T.phase === 'wait') return;
  const x = T.x - cam.x + 120, y = FB - 6;
  const gr = ctx.createLinearGradient(x, y, x + 420, y); gr.addColorStop(0, 'rgba(255,246,214,0.45)'); gr.addColorStop(1, 'rgba(255,246,214,0)');
  ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(x, y - 10); ctx.lineTo(x + 420, y - 70); ctx.lineTo(x + 420, y + 40); ctx.lineTo(x, y + 6); ctx.closePath(); ctx.fill();
}
// daytime: the pool throws moving light on the deck by its edge
function magPoolLight() {
  if (!ST.magPool || magLow()) return;
  const x0 = Math.max(0, ST.magPool - cam.x); if (x0 >= W) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 18; i++) {
    const x = x0 + ((i * 97 + Math.sin(time * 0.8 + i) * 40) % (W - x0 + 1)), y = FB - 6 - (i % 4) * 7, w = 30 + (i % 3) * 14;
    ctx.strokeStyle = 'rgba(190,250,255,' + (0.1 + 0.08 * Math.sin(time * 2.3 + i * 1.7)).toFixed(3) + ')'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + w / 2, y - 4 + Math.sin(time * 3 + i) * 3, x + w, y); ctx.stroke();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- 2. the people
// the lights on a fighter at x (stage units), y: [colour, strength, x the light comes from]
function magLightsAt(x, y) {
  const c = magLightCfg(); if (!c) return null;
  const out = [], depth = 1 - 0.45 * clamp((y - FT) / Math.max(1, FB - FT), 0, 1);   // nearer the signs (further back), more light
  if (c.day) {
    if (ST.magPool && x > ST.magPool && y > FB - 40) out.push(['#bff6ff', 0.22 * (0.7 + 0.3 * Math.sin(time * 2.5 + x / 40)), x]);
    return out;
  }
  for (const L of magLightsOf(S.key)) {
    const d = Math.abs(x - L.x); if (d >= L.r) continue;
    const a = L.a * Math.pow(1 - d / L.r, 1.3) * depth * magGlowA(L.g, L.x) / 0.8;
    if (a > 0.02) out.push([L.col, Math.min(0.7, a), L.x]);
  }
  if (c.tv && S.tv && S.tv.on && Math.abs(x - player.x) < 90) out.push(['#fffaea', 0.28, S.tv.cam.x]);
  if (c.cab && S.taxi && S.taxi.phase !== 'wait') { const hx = S.taxi.x + 120; if (x > hx && x < hx + 420 && y > FB - 90) out.push(['#fff2d0', 0.5 * (1 - (x - hx) / 420), hx]); }
  if (c.disco) for (const [dx, dy, col, a] of magDiscoDots(c)) if (Math.abs(dx - x) < 26 && dy < y && dy > y - 150) out.push([col, a * 0.9, dx]);
  if (c.beams) for (const [bx] of c.beams) { const d = Math.abs(x - bx); if (d < 260) out.push(['#c8d6ff', 0.22 * (1 - d / 260), bx]); }
  return out.sort((a, b) => b[1] - a[1]).slice(0, 3);
}
const MAG_LCV = document.createElement('canvas'), MAG_LCX = MAG_LCV.getContext('2d');
// called from drawLad straight after the sprite is drawn, inside its transform (dir: which way it's drawn)
function magLightSprite(e, sh, sx, sy, cell, dx, dy, dw, dh, dir) {
  const c = magLightCfg(); if (!c || magLow() || e.post) return;
  const ls = magLightsAt(e.x, e.y) || [];
  if (MAG_LCV.width < cell || MAG_LCV.height < cell) { MAG_LCV.width = Math.max(MAG_LCV.width, cell); MAG_LCV.height = Math.max(MAG_LCV.height, cell); }
  const x = MAG_LCX, lit = ls.reduce((s, l) => s + l[1], 0);
  const paint = fill => { x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, cell, cell); x.drawImage(sh.img, sx, sy, cell, cell, 0, 0, cell, cell); x.globalCompositeOperation = 'source-atop'; x.fillStyle = fill; x.fillRect(0, 0, cell, cell); x.globalCompositeOperation = 'source-over'; };
  const smooth = ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled = false;
  const amb = c.amb[1] * (c.day ? 1 : Math.max(0.25, 1 - lit * 1.2));
  if (amb > 0.02) { paint(c.amb[0]); ctx.save(); ctx.globalAlpha = amb; if (c.day) ctx.globalCompositeOperation = 'soft-light'; ctx.drawImage(MAG_LCV, 0, 0, cell, cell, dx, dy, dw, dh); ctx.restore(); }
  for (const [col, a, lx] of ls) {
    const side = Math.sign((lx - e.x) * dir) || 1;
    const gr = x.createLinearGradient(side > 0 ? 0 : cell, 0, side > 0 ? cell : 0, 0);
    gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.45, col); gr.addColorStop(1, col);
    paint(gr);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a * 0.6; ctx.drawImage(MAG_LCV, 0, 0, cell, cell, dx, dy, dw, dh); ctx.restore();
  }
  ctx.imageSmoothingEnabled = smooth;
}
