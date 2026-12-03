#!/usr/bin/env python3
"""v30: Kopf-Sprint 1:1 pair + layout fill on iPhone viewports."""
from pathlib import Path
from playwright.sync_api import sync_playwright

SHOT = Path("/workspace/satzbau_spiel/app/screens")
SHOT.mkdir(exist_ok=True)
URL = "http://127.0.0.1:8765/index.html?v=30"
UA = (
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) "
    "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
)
FAILS = []

def check(cond, msg):
    if not cond:
        FAILS.append(msg)
        print("FAIL:", msg)
    else:
        print("OK:", msg)

def boot(p, w, h):
    b = p.chromium.launch(headless=True)
    ctx = b.new_context(viewport={"width": w, "height": h}, user_agent=UA,
                        is_mobile=True, has_touch=True, device_scale_factor=2)
    page = ctx.new_page()
    page.goto(URL, wait_until="domcontentloaded")
    page.wait_for_function("() => window.__satzbau && window.__satzbau.startSprint && window.__satzbau.renderSprint")
    page.evaluate("""() => {
      window.__satzbau.setNoAnim(true);
      window.__satzbau.setChromeInsets(96, 84);
      if (window.__satzbau.setTheme) window.__satzbau.setTheme('dark');
    }""")
    return b, page

def load_item(page, phase="think"):
    return page.evaluate("""(phase) => {
      const sb = window.__satzbau;
      sb.startSprint('alle', 'leicht');
      const item = (window.SATZBAU_DATA.sprintSentences || []).find((s) => s.id === 'g-cafe-e2');
      const g = sb.game;
      g.queue[0] = item;
      g.index = 0;
      g.result = null;
      if (phase === 'think') {
        sb.startSprintItem();
      } else {
        sb.startSprintItem();
        sb.finishSprintItem(true, false);
      }
      const de = (document.getElementById('sprint-de') || {}).textContent;
      const vi = (document.getElementById('sprint-vi') || {}).textContent;
      const hint = document.querySelector('.sprint-hint') && document.querySelector('.sprint-hint').textContent;
      const btns = [...document.querySelectorAll('#actions .btn')].map((el) => {
        const r = el.getBoundingClientRect();
        return {id: el.id, t: el.textContent.trim(), w: Math.round(r.width), h: Math.round(r.height), x: Math.round(r.x), y: Math.round(r.y)};
      });
      const play = document.getElementById('game-play');
      const pr = play.getBoundingClientRect();
      const speak = document.querySelector('.sprint-speak');
      const sr = speak && speak.getBoundingClientRect();
      const count = document.querySelector('.sprint-count');
      const cr = count && count.getBoundingClientRect();
      const vw = window.innerWidth, vh = window.innerHeight;
      const overflow = document.documentElement.scrollWidth > vw + 1 || document.body.scrollWidth > vw + 1;
      return {
        de, vi, hint, btns,
        playH: Math.round(pr.height),
        speakH: sr ? Math.round(sr.height) : 0,
        countH: cr ? Math.round(cr.height) : 0,
        vw, vh, overflow,
        isSprint: document.getElementById('screen-game').classList.contains('is-sprint'),
        deFs: parseFloat(getComputedStyle(document.querySelector('.sprint-prompt .de')).fontSize),
        viFs: vi ? parseFloat(getComputedStyle(document.getElementById('sprint-vi')).fontSize) : 0
      };
    }""", phase)

with sync_playwright() as p:
    for w, h, tag in ((375, 667, "375"), (390, 844, "390")):
        b, page = boot(p, w, h)
        think = load_item(page, "think")
        print("THINK", tag, think)
        check(think["de"] == "Gib mir eine Tasse Milchkaffee.", f"{tag} think DE {think['de']}")
        check(think["isSprint"], f"{tag} is-sprint")
        check(not think["overflow"], f"{tag} think no overflow")
        check(think["deFs"] >= 24, f"{tag} German large {think['deFs']}")
        page.screenshot(path=str(SHOT / f"v39_iphone_{tag}_sprint_think.png"), full_page=False)

        rev = load_item(page, "speak")
        print("REVEAL", tag, rev)
        check(rev["de"] == "Gib mir eine Tasse Milchkaffee.", f"{tag} reveal DE {rev['de']}")
        check(rev["vi"] == "Cho tôi một cốc cà phê sữa.", f"{tag} reveal VN {rev['vi']}")
        check(rev["viFs"] >= 26, f"{tag} VN hero {rev['viFs']}")
        check(rev["speakH"] >= 180, f"{tag} speak fills space {rev['speakH']} in play {rev['playH']}")
        check(len(rev["btns"]) == 2, f"{tag} two buttons {rev['btns']}")
        if len(rev["btns"]) == 2:
            a, c = rev["btns"]
            check(a["w"] >= 140 and c["w"] >= 140, f"{tag} buttons wide {a['w']} {c['w']}")
            check(abs(a["w"] - c["w"]) <= 8, f"{tag} equal width {a['w']} {c['w']}")
            check(a["y"] + a["h"] <= rev["vh"] + 1, f"{tag} buttons not clipped {a}")
        check(not rev["overflow"], f"{tag} reveal no overflow")
        page.screenshot(path=str(SHOT / f"v39_iphone_{tag}_sprint_reveal.png"), full_page=False)
        b.close()

    # iPad portrait + landscape light check
    b = p.chromium.launch(headless=True)
    for w, h, tag in ((768, 1024, "ipad_port"), (1024, 768, "ipad_land")):
        ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2)
        page = ctx.new_page()
        page.goto(URL, wait_until="domcontentloaded")
        page.wait_for_function("() => window.__satzbau && window.__satzbau.startSprint")
        page.evaluate("() => { window.__satzbau.setNoAnim(true); if (window.__satzbau.setTheme) window.__satzbau.setTheme('dark'); }")
        info = load_item(page, "speak")
        print("IPAD", tag, {k: info[k] for k in ("de","vi","btns","overflow","speakH","playH")})
        check(info["vi"] == "Cho tôi một cốc cà phê sữa.", f"{tag} vn")
        check(not info["overflow"], f"{tag} no overflow")
        check(len(info["btns"]) == 2 and min(x["w"] for x in info["btns"]) >= 200, f"{tag} wide buttons {info['btns']}")
        page.screenshot(path=str(SHOT / f"v39_{tag}_sprint_reveal.png"), full_page=False)
        ctx.close()
    b.close()

print("\n==== RESULT ====")
if FAILS:
    print(len(FAILS), "FAILURES")
    for f in FAILS:
        print("-", f)
    raise SystemExit(1)
print("ALL OK")
