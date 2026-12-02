"""Version 86/87 Magaluf check, headless: python3 tools/v86/test.py [--out dir] [--lad n] [--to stage]
Starts the chapter from its first stage and plays it through with a cheating bot (hits land hard, the lad can't die),
reading every how-to card, walking right between fights, and skipping chats, comic pages and the stage clear.
Version 87: the stages scroll, so it screenshots every 700 units along each stage, plus a boss mid-move, the pool
ring-out, the TV plate, the taxi rank and the roof. Fails on any page error, a missing sprite or backdrop, or if the
chapter doesn't reach its last chat (or the intro chat of --to)."""
import http.server, os, socketserver, sys, threading, time
from playwright.sync_api import sync_playwright
opt = lambda k, d: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = opt('--out', '/tmp/v86test'); os.makedirs(OUT, exist_ok=True)
LAD = int(opt('--lad', '0'))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
miss = []
class Q2(Q):
    def send_error(self, code, *a, **k):
        miss.append(self.path); return super().send_error(code, *a, **k)
os.chdir(os.path.join(ROOT, 'web'))
srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), Q2); srv.daemon_threads = True; port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
errs, bad = [], []
def check(ok, msg):
    print(('ok   ' if ok else 'FAIL ') + msg)
    if not ok: bad.append(msg)
BOT = """(() => {
  if (mode === 'chat') { skipChat(); return 'chat'; }
  if (mode === 'comic') { comicEnd(); return 'comic'; }
  if (mode === 'clear') { if (modeT > 1.5) afterClear(); return 'clear'; }
  if (mode !== 'play' || !S) return mode;
  if (S.card) S.card = null;
  for (const p of players()) { p.hp = p.maxHp || p.hp; p.inv = Math.max(p.inv || 0, 0.2); }
  if (S.howto) { const h = S.howto; S.howto = null; if (h.then) h.then(); return 'howto'; }
  if (S.taxi) { if (S.taxi.phase === 'stop') player.x = S.taxi.x; if (S.taxi.phase === 'offer') S.taxi.go = true; }
  let n = 0;
  for (const f of foes) { if (f.npc || f.remove || f.state === 'dead' || f.state === 'beaten' || !canBeHit(f)) continue;
    if (f.boss && (S.bossHitT = (S.bossHitT || 0) + 1) % 8) continue;
    n++; applyHit(player, f, { dmg: f.boss ? 50 : 30, kd: true, kb: 300, hs: 0.02 }, Math.sign(f.x - player.x) || 1); }
  if (!n && !S.done && !(S.wave && !S.wave.event) && !S.taxi) { let nx = Math.min(player.x + 70, ST.len - 40); for (const [g0, g1] of (S.gaps || [])) if (nx > g0 - 20 && player.x < g1 + 20) nx = Math.max(nx, g1 + 30); player.x = nx; player.face = 1; return 'walk'; }
  return 'fight ' + n;
})()"""
with sync_playwright() as pw:
    br = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--mute-audio'])
    pg = br.new_page(); pg.set_viewport_size({'width': 960, 'height': 540}); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(f'http://127.0.0.1:{port}/index.html?pubtest'); time.sleep(3)
    ev = lambda js: pg.evaluate('s => window.__pub(s)', js)
    shot = lambda n: pg.locator('canvas').first.screenshot(path=os.path.join(OUT, n))
    check(ev("ROUTE.indexOf('mag_check') === ROUTE.indexOf('nl_bus') + 1 && ROUTE.indexOf('mag_roof') + 1 === ROUTE.indexOf('arrival')"), 'Magaluf sits between the N47 and Carp Diem')
    check(ev("chapterOf('mag_strip')") == 'mag2012', 'chapterOf knows the chapter')
    ev(f"profileSet('TIM', false); newRun({LAD}, 'mag2012'); 0"); time.sleep(0.5)
    FROM = opt('--from', None)
    if FROM: ev(f"mode = 'play'; run.idx = run.route.indexOf('{FROM}'); startStage('{FROM}'); 0"); time.sleep(0.5)
    check(ev("run.route[0]") == 'mag_check', 'starting the chapter starts at CHECK-IN')
    DEBUG = '--debug' in sys.argv
    END = opt('--to', None)
    want = (f"mode === 'chat' && chat && chat.lines === CHATS[STAGES['{END}'].intro]" if END else "mode === 'chat' && chat && chat.lines === CHATS.magWallet")
    seen, t0, done = set(), time.time(), False
    flags = {k: False for k in ['rep', 'head', 'pool', 'tv', 'taxi', 'mc', 'seb', 'pants', 'rage', 'gap', 'stag']}
    probes = {'rep': "foes.some(f => f.kind === 'mrep' && /shout/.test(f.state))", 'head': "foes.some(f => f.kind === 'mhead' && /det/.test(f.state))",
              'pool': "!!(S && S.splashN)", 'tv': "!!(S && S.tv && S.tv.on)", 'taxi': "!!(S && S.taxi && S.taxi.phase === 'offer')",
              'mc': "foes.some(f => f.kind === 'mmc' && /spit|hype/.test(f.state))", 'seb': "foes.some(f => (f.kind === 'mseb' || f.kind === 'msecboss') && f.boss)",
              'pants': "!!(S && S.clothes === 0)", 'rage': "!!(players()[0] && players()[0].rage)", 'gap': "!!(S && S.gaps && player.x > S.gaps[0][1])",
              'stag': "!!(run && run.magStag)"}
    while time.time() - t0 < 600:
        if ev(want): print('  reached the end chat'); done = True; break
        r = ev(BOT)
        if DEBUG and int(time.time() * 4) % 8 == 0: print('   ', r, ev("[mode, S && S.key, S && S.done, S && S.endT, S && S.taxi && S.taxi.phase, S && S.taxi && Math.round(S.taxi.x - cam.x), Math.round(player.x), S && S.waveIdx]"))
        k = ev("S && S.key && mode === 'play' ? S.key + ':' + Math.floor(Math.max(0, cam.x) / 700) : ''")
        if k and k not in seen:
            seen.add(k); time.sleep(0.5); shot('at_' + k.replace(':', '_') + '.png'); print('  at', k, ev("player.def.id + (player.spForm ? '/' + player.spForm : '')"))
        for name, js in probes.items():
            if not flags[name] and ev(js): flags[name] = True; time.sleep(0.15); shot(name + '.png'); print('  saw', name)
        # Byron's walk-past: go and look, as a player would (he only counts when you get near him)
        ev("{ const b = S && S.stagNpc; if (b && !b.spotted && !b.remove && mode === 'play') { player.x += clamp(b.x - player.x, -60, 60); player.y += clamp(b.y - player.y, -30, 30); } } 0")
        # Tim's clothes: one piece off every second and a half through the game's own strip (the knockdowns below only land in some waves)
        ev("{ if (S && S.key === 'mag_tim' && S.clothes > 0 && mode === 'play' && (!window.__stripT || time - window.__stripT > 1.5)) { window.__stripT = time; magStrip(player, MAG_ARMOUR, true); } } 0")
        if ev("!!(S && ((S.key === 'mag_tim' && S.clothes > 0) || (S.key === 'mag_seb' && !player.rage)) && S.wave && !S.wave.event)"):
            ev("{ const f = foes.find(o => canBeHit(o)); if (f) { player.inv = 0; applyHit(f, player, { dmg: 40, kd: true, kb: 60 }, 1); } if (S.key === 'mag_seb') S.rage = Math.min(1, (S.rage || 0) + 0.1); } 0")   # get Tim down to his pants
        time.sleep(0.25 if r.startswith('fight') else 0.12)
    if not done: print('  stuck:', ev("[mode, S && S.key, S && S.done, S && S.waveIdx, ST && ST.waves && ST.waves.length, S && S.wave && JSON.stringify(S.wave).slice(0,80), Math.round(player.x), foes.map(f => f.kind + ':' + f.state + ':' + Math.round(f.hp))]"))
    check(done, 'the chapter plays through to the end')
    KEYS_RUN = ['mag_check', 'mag_strip', 'mag_kelly', 'mag_tim', 'mag_seb', 'mag_roof']
    KEYS_RUN = KEYS_RUN[KEYS_RUN.index(FROM) if FROM else 0: KEYS_RUN.index(END) if END else 6]
    for st in KEYS_RUN:
        check(any(x.startswith(st + ':') for x in seen), 'played ' + st)
        check(any(x.startswith(st + ':') and int(x.split(':')[1]) >= 2 for x in seen), st + ' scrolls')
    KEYS = ['mag_check', 'mag_strip', 'mag_kelly', 'mag_tim', 'mag_seb', 'mag_roof']
    lo, hi = KEYS.index(FROM) if FROM else 0, KEYS.index(END) if END else len(KEYS)
    WHERE = {'rep': 0, 'pool': 0, 'head': 1, 'tv': 1, 'mc': 2, 'pants': 3, 'taxi': 3, 'rage': 4, 'seb': 5, 'gap': 5, 'stag': 2}
    for name in [n for n in flags if lo <= WHERE[n] < hi or (n == 'stag' and lo <= 4 and hi > 2)]:
        check(flags[name], 'saw ' + name)
    check(not errs, 'no page errors ' + str(errs[:3]))
    check(not [m for m in miss if ('mag' in m or '/sprites/m' in m) and '/music/v88/' not in m], 'no missing Magaluf files ' + str(miss[:5]))   # the v88 music falls back until Tim adds the files
    br.close()
print('FAILED' if bad else 'PASSED', len(bad))
sys.exit(1 if bad else 0)
