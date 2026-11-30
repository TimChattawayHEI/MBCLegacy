"""Version 86 Magaluf check, headless: python3 tools/v86/test.py [--out dir] [--lad n]
Starts the chapter from its first stage and plays it through with a cheating bot (hits land hard, the lad can't die),
reading every how-to card, walking off at each GO arrow, and skipping chats and comic pages. Screenshots each place, a
boss mid-move, the pool ring-out and the TV plate. Fails on any page error, a missing sprite or backdrop, or if the
chapter doesn't reach the split chat."""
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
  if (mode !== 'play' || !S) return mode;
  if (S.card) S.card = null;
  for (const p of players()) { p.hp = p.maxHp || p.hp; p.inv = Math.max(p.inv || 0, 0.2); }
  if (S.howto) { const h = S.howto; S.howto = null; if (h.then) h.then(); return 'howto'; }
  if (S.exitReady && !S.wipe) { player.x = S.exitReady.dir > 0 ? W - 30 : 30; return 'exit'; }
  let n = 0;
  for (const f of foes) { if (f.npc || f.remove || f.state === 'dead' || f.state === 'beaten' || !canBeHit(f)) continue;
    if (f.boss && (S.bossHitT = (S.bossHitT || 0) + 1) % 8) continue;
    n++; applyHit(player, f, { dmg: f.boss ? 50 : 30, kd: true, kb: 300, hs: 0.02 }, Math.sign(f.x - player.x) || 1); }
  return 'fight ' + n;
})()"""
with sync_playwright() as pw:
    br = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--mute-audio'])
    pg = br.new_page(); pg.set_viewport_size({'width': 960, 'height': 540}); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(f'http://127.0.0.1:{port}/index.html?pubtest'); time.sleep(3)
    ev = lambda js: pg.evaluate('s => window.__pub(s)', js)
    shot = lambda n: pg.locator('canvas').first.screenshot(path=os.path.join(OUT, n))
    check(ev("ROUTE.indexOf('mag_check') === ROUTE.indexOf('nl_bus') + 1 && ROUTE.indexOf('mag_strip') + 1 === ROUTE.indexOf('arrival')"), 'Magaluf sits between the N47 and Carp Diem')
    check(ev("chapterOf('mag_strip')") == 'mag2012', 'chapterOf knows the chapter')
    ev(f"profileSet('TIM', false); newRun({LAD}, 'mag2012'); 0"); time.sleep(0.5)
    check(ev("run.route[0]") == 'mag_check', 'starting the chapter starts at CHECK-IN')
    seen, shots_taken, t0, last, split = set(), set(), time.time(), '', False
    rep_shot = head_shot = pool_shot = tv_shot = False
    while time.time() - t0 < 240:
        if ev("mode === 'chat' && chat && chat.lines === CHATS.magSplit"): print('  reached the split chat'); split = True; break
        r = ev(BOT)
        k = ev("S && S.key ? S.key + ':' + (S.scBg || '') : ''")
        if k and k not in seen:
            seen.add(k); time.sleep(0.6); shot('place_' + k.replace(':', '_') + '.png'); print('  at', k)
        if not tv_shot and ev("!!(S && S.tv && S.tv.on)"): tv_shot = True; time.sleep(0.2); shot('tv_on_air.png')
        if not pool_shot and ev("!!(S && S.splashN)"): pool_shot = True; shot('pool_splash.png')
        if not rep_shot and ev("foes.some(f => f.kind === 'mrep' && (f.state === 'shout' || f.state === 'shoutWind'))"): rep_shot = True; shot('rep_shout.png')
        if not head_shot and ev("foes.some(f => f.kind === 'mhead' && (f.state === 'det' || f.state === 'detWind'))"): head_shot = True; shot('head_detention.png')
        if ev("mode === 'chat' && chat && chat.lines === CHATS.magSplit"): print('  reached the split chat'); break
        time.sleep(0.25 if r.startswith('fight') else 0.15)
    ok = split
    if not ok: print('  stuck:', ev("[mode, S && S.key, S && S.scBg, S && S.done, S && S.waveIdx, ST && ST.waves && ST.waves.length, S && S.wave && JSON.stringify(S.wave).slice(0,80), foes.map(f => f.kind + ':' + f.state + ':' + Math.round(f.hp))]"))
    check(ok, 'the chapter plays through to the split chat')
    for place in ['mag_check:arrive', 'mag_check:pool', 'mag_strip:top', 'mag_strip:mid', 'mag_strip:low', 'mag_strip:club']:
        check(place in seen, 'visited ' + place)
    check(rep_shot, 'the Rep used his megaphone'); check(head_shot, 'the Headmaster gave out detention')
    check(tv_shot, 'the TV crew went on air')
    check(not errs, 'no page errors ' + str(errs[:3]))
    check(not [m for m in miss if 'mag' in m or '/sprites/m' in m], 'no missing Magaluf files ' + str(miss[:5]))
    br.close()
print('FAILED' if bad else 'PASSED', len(bad))
sys.exit(1 if bad else 0)
