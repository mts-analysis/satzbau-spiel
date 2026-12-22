/* easy Talk – Fragewörter-Trainer V1.7 (Vietnamesisch für Deutschsprachige)
   Auswahl → Lernen → Üben (Lückentext, Antwort → Fragewort, Duell, Karten, Mix)
   Fortschritt pro Wort mit Leitner-Kästen, nur auf diesem Gerät (localStorage). */
(function () {
  "use strict";
  let D = window.FRAGEWORT_DATA;
  const LEGACY_D = D;
  let KEY = "easytalk_fragewort_v1";
  const INTERVAL = [0, 0, 1, 3, 7, 14]; // Tage bis zur nächsten Wiederholung je Kasten 1–5
  const SESSION_MAX = 12;
  const MODES = [
    { id: "lernen", title: "Lernen", ico: "📖", sub: "Karte mit Beispielen" },
    { id: "karten", title: "Karten", ico: "🃏", sub: "Umdrehen, selbst prüfen" },
    { id: "luecke", title: "Lückentext", ico: "✍️", sub: "Wort im Satz einsetzen" },
    { id: "antwort", title: "Antwort → Frage", ico: "💬", sub: "Welche Frage passt?" },
    { id: "duell", title: "Duell", ico: "⚔️", sub: "Zwei ähnliche Wörter" },
    { id: "mix", title: "Mix", ico: "🔀", sub: "Alle Übungen gemischt" },
  ];
  let WORD2CARD = { "ai": "ai", "của ai": "cuaai", "gì": "gi", "nào": "nao", "ở đâu": "odau", "đi đâu": "didau", "từ đâu": "tudau",
    "khi nào": "khinao", "bao giờ": "baogio", "mấy giờ": "maygio", "bao lâu": "baolau", "tại sao": "taisao", "để làm gì": "delamgi",
    "mấy": "may", "bao nhiêu": "baonhieu", "bao xa": "baoxa", "thế nào": "thenao", "không": "cokhong", "chưa": "chua", "phải không": "phaikhong" };
  let SAY = { clnao: "cái nào, con nào, quyển nào", clmay: "mấy cái, mấy con", chua: "chưa", a: "ạ", tuoi: "bao nhiêu tuổi, mấy tuổi",
    gi: "gì, cái gì", taisao: "tại sao, vì sao, sao", thenao: "thế nào, như thế nào" };
  let NO_WORD_AUDIO = { cokhong: 1, indob: 1, indwort: 1 };
  function wordSay(c) { return SAY[c.id] || c.w; }
  function wordBtn(c) { return NO_WORD_AUDIO[c.id] ? "" : speakBtn(audioId("w", c.id)); }
  const LEGACY_W2C = WORD2CARD, LEGACY_SAY = SAY, LEGACY_NWA = NO_WORD_AUDIO;
  let CARD = {};
  let GROUP_OF = {};
  let DEFAULT_SEL = ["odau", "didau", "tudau"];
  function indexCards() {
    CARD = {}; GROUP_OF = {};
    (D.cards || []).forEach((c) => { CARD[c.id] = c; });
    (D.groups || []).forEach((g) => g.cards.forEach((id) => { GROUP_OF[id] = g.id; }));
  }
  indexCards();
  // Sprache der Zielsprache / Ausgangssprache für lang-Attribute
  const TL = () => (D && D.lang) || "vi";
  const SL = () => (window.ML ? window.ML.src : "de");
  function trHtml(o) { return o && o.tr ? `<div class="ml-tr">${esc(o.tr)}</div>` : ""; }
  const F = (tpl, vars) => (window.I18N ? window.I18N.f(tpl, vars) : tpl.replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] != null ? vars[k] : m)));

  function defaultState() { return { words: {}, sel: DEFAULT_SEL.slice(), mode: "mix", learnFirst: true }; }
  let st = defaultState();
  let S = null; // laufende Übung

  const api = () => window.__satzbau;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const o = JSON.parse(raw);
        st = Object.assign(st, o || {});
        if (!st.words) st.words = {};
        st.sel = (st.sel || []).filter((id) => CARD[id]);
      }
    } catch (e) {}
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  load();

  /* ---------- Datum / Leitner ---------- */
  function dayStr(d) {
    const x = d || new Date();
    const m = x.getMonth() + 1, dd = x.getDate();
    return x.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (dd < 10 ? "0" : "") + dd;
  }
  function addDays(n) { const d = new Date(); d.setDate(d.getDate() + n); return dayStr(d); }
  function rec(id) { return st.words[id] || null; }
  function ensureRec(id) {
    if (!st.words[id]) st.words[id] = { box: 0, due: dayStr(), ok: 0, bad: 0, seen: false, lastUp: "" };
    return st.words[id];
  }
  function status(id) {
    const r = rec(id);
    if (!r || (!r.seen && !r.ok && !r.bad)) return "neu";
    if (r.box >= 3) return "sitzt";
    return "lernen";
  }
  const STATUS_LABEL = { neu: "neu", lernen: "am Lernen", sitzt: "sitzt" };
  function markSeen(id) {
    const r = ensureRec(id);
    r.seen = true;
    if (r.box < 1) { r.box = 1; r.due = dayStr(); }
    save();
  }
  function markResult(id, ok) {
    const r = ensureRec(id);
    r.seen = true;
    const today = dayStr();
    if (ok) {
      r.ok += 1;
      if (r.box < 1) r.box = 1;
      if (r.lastUp !== today || r.box < 2) { r.box = Math.min(5, r.box + 1); r.lastUp = today; }
      r.due = addDays(INTERVAL[r.box]);
    } else {
      r.bad += 1;
      r.box = 1;
      r.due = today;
      if (window.MEINE_FEHLER && D && D.cards) {
        const card = D.cards.find((x) => x.id === id);
        if (card) {
          window.MEINE_FEHLER.recordWrong({
            id: "fw:" + id,
            game: "❓ Fragewörter",
            prompt: card.de || card.mean || "Fragewort",
            answer: card.vi || card.word || id,
            meaning: card.de || card.mean || "",
            audioId: audioId("w", id),
          });
        }
      }
    }
    save();
  }
  function isDue(id) { const r = rec(id); return !!r && r.box >= 1 && r.due <= dayStr(); }
  function dueList() { return D.cards.filter((c) => isDue(c.id)).map((c) => c.id); }
  function weakList() {
    return D.cards.map((c) => ({ id: c.id, r: rec(c.id) }))
      .filter((x) => x.r && x.r.bad > 0 && (x.r.box <= 2 || x.r.bad > x.r.ok))
      .sort((a, b) => (b.r.bad - b.r.ok / 2) - (a.r.bad - a.r.ok / 2))
      .slice(0, 8).map((x) => x.id);
  }
  function counts() {
    const c = { neu: 0, lernen: 0, sitzt: 0 };
    D.cards.forEach((x) => { c[status(x.id)] += 1; });
    return c;
  }

  /* ---------- Hilfen ---------- */
  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }
  function capFirst(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function fill(vi, word) {
    const out = vi.replace("___", word);
    return vi.indexOf("___") === 0 ? capFirst(out) : out;
  }
  function audioId(kind, a, b) {
    const k = kind + "-" + a + (b != null ? "-" + b : "");
    if (D && D.audioMap && D.audioMap[k]) return D.audioMap[k];
    return "fw-" + k;
  }
  function play(id) {
    const A = api();
    if (A && A.playAudio) A.playAudio(id, "normal");
  }
  function speakBtn(id, label) {
    return `<button type="button" class="fw-say" data-say="${esc(id)}" aria-label="Anhören" title="Anhören">🔊${label ? " " + esc(label) : ""}</button>`;
  }
  function bindSay(root) {
    $$("[data-say]", root).forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); play(b.dataset.say); }));
  }
  function itemCards(it) {
    if (it.type === "duel") return it.pair.filter((v, i, a) => a.indexOf(v) === i);
    return [it.card];
  }

  /* ---------- Startseite (Auswahl) ---------- */
  function renderHome() {
    const A = api();
    const root = $("#screen-start");
    root.className = "screen on";
    const c = counts();
    const due = dueList(), weak = weakList();
    const sel = st.sel;
    root.innerHTML = `
      <div class="topbar hm-subhead">
        <button class="icon-btn" id="fw-home-back" aria-label="Zur Startseite" title="Zur Startseite">←</button>
        <div class="game-meta"><div class="where">easy Talk · Fragen</div><h2>Fragewörter</h2></div>
        <button class="icon-btn btn-settings" id="btn-settings" aria-label="Einstellungen" title="Einstellungen">${A.iconGear()}</button>
      </div>
      <div class="hero fw-hero">
        <p>Wähl die Wörter, die du üben willst. Neue Wörter lernst du zuerst mit Beispielen. „Heute üben“ und „Hören“ nutzen diese Auswahl.</p>
      </div>
      <div class="panel">
        <div class="section-label">Dein Stand</div>
        <div class="fw-progress" id="fw-progress">
          <div class="fw-pbar" aria-hidden="true">
            <i class="sitzt" style="flex:${c.sitzt}"></i><i class="lernen" style="flex:${c.lernen}"></i><i class="neu" style="flex:${c.neu}"></i>
          </div>
          <div class="fw-legend"><span><b class="dot sitzt"></b>sitzt ${c.sitzt}</span><span><b class="dot lernen"></b>am Lernen ${c.lernen}</span><span><b class="dot neu"></b>neu ${c.neu}</span></div>
        </div>
        <div class="fw-quick">
          <button type="button" class="fw-quick-btn" id="fw-due"${due.length ? "" : " disabled"}><span class="ico">📅</span><b>Heute wiederholen</b><small>${due.length ? due.length + (due.length === 1 ? " Wort fällig" : " Wörter fällig") : "Nichts fällig"}</small></button>
          <button type="button" class="fw-quick-btn" id="fw-weak"${weak.length ? "" : " disabled"}><span class="ico">🎯</span><b>Schwache Wörter</b><small>${weak.length ? weak.length + (weak.length === 1 ? " Wort" : " Wörter") : "Noch keine Fehler"}</small></button>
        </div>
      </div>
      <div class="panel">
        <div class="section-label fw-sel-head"><span>Wörter wählen</span><span class="fw-sel-n" id="fw-sel-n">${sel.length} gewählt</span></div>
        <div class="fw-sel-tools"><button type="button" class="fw-mini" id="fw-all">Alle Grundwörter</button><button type="button" class="fw-mini" id="fw-none">Keine</button></div>
        <div class="fw-groups" id="fw-groups">${D.groups.map(groupHtml).join("")}</div>
      </div>
      <div class="panel">
        <div class="section-label">Übung</div>
        <div class="fw-modes" id="fw-modes">${MODES.map((m) => `<button type="button" class="mode${st.mode === m.id ? " on" : ""}" data-mode="${m.id}"><span class="ico">${m.ico}</span><h3>${m.title}</h3><small>${m.sub}</small></button>`).join("")}</div>
        <label class="fw-toggle"><input type="checkbox" id="fw-learnfirst"${st.learnFirst ? " checked" : ""}> <span>Lernkarte vor neuen Wörtern zeigen</span></label>
      </div>
      <div class="cta-wrap fw-cta"><button class="btn btn-cta" id="fw-start"${sel.length ? "" : " disabled"}>${sel.length ? "Start · " + sel.length + (sel.length === 1 ? " Wort" : " Wörter") : "Erst Wörter wählen"}</button></div>
      <div class="foot-note">easy Talk · V1.9 · ${esc(D.footName || "Fragewörter Vietnamesisch (Hà Nội)")} · Fortschritt bleibt auf diesem Gerät</div>`;

    $("#btn-settings").addEventListener("click", () => A.renderSettings());
    $("#fw-home-back").addEventListener("click", () => { if (window.HOME && window.HOME.wgFrom && window.HOME.wgFrom()) { window.HOME.clearWgFrom(); window.HOME.go("wort"); } else if (window.HOME) window.HOME.go("home"); else A.renderStart(); });
    $("#fw-groups").addEventListener("click", (e) => {
      const w = e.target.closest("[data-word]");
      const g = e.target.closest("[data-group-all]");
      if (w) {
        const id = w.dataset.word;
        const i = st.sel.indexOf(id);
        if (i >= 0) st.sel.splice(i, 1); else st.sel.push(id);
      } else if (g) {
        const grp = D.groups.find((x) => x.id === g.dataset.groupAll);
        const allOn = grp.cards.every((id) => st.sel.indexOf(id) >= 0);
        if (allOn) st.sel = st.sel.filter((id) => grp.cards.indexOf(id) < 0);
        else grp.cards.forEach((id) => { if (st.sel.indexOf(id) < 0) st.sel.push(id); });
      } else return;
      save();
      keepScroll(renderHome);
    });
    $("#fw-all").addEventListener("click", () => {
      st.sel = D.groups.filter((g) => !g.extra).reduce((a, g) => a.concat(g.cards), []);
      save(); keepScroll(renderHome);
    });
    $("#fw-none").addEventListener("click", () => { st.sel = []; save(); keepScroll(renderHome); });
    $("#fw-modes").addEventListener("click", (e) => {
      const b = e.target.closest("[data-mode]");
      if (!b) return;
      st.mode = b.dataset.mode; save(); keepScroll(renderHome);
    });
    $("#fw-learnfirst").addEventListener("change", (e) => { st.learnFirst = !!e.target.checked; save(); });
    $("#fw-start").addEventListener("click", () => start(st.sel.slice(), st.mode, "Auswahl"));
    const dueBtn = $("#fw-due");
    if (dueBtn) dueBtn.addEventListener("click", () => start(dueList(), st.mode === "lernen" ? "mix" : st.mode, "Heute wiederholen"));
    const weakBtn = $("#fw-weak");
    if (weakBtn) weakBtn.addEventListener("click", () => start(weakList(), st.mode === "lernen" ? "mix" : st.mode, "Schwache Wörter"));
    A.clearTimer && A.clearTimer();
    A.show("start");
    document.getElementById("screen-game").classList.remove("is-fw");
  }
  function keepScroll(fn) {
    const sc = $("#screen-start");
    const y = sc ? sc.scrollTop : 0;
    fn();
    if (sc) sc.scrollTop = y;
  }
  function groupHtml(g) {
    const allOn = g.cards.every((id) => st.sel.indexOf(id) >= 0);
    const chips = g.cards.map((id) => {
      const c = CARD[id];
      const on = st.sel.indexOf(id) >= 0;
      const s = status(id);
      return `<button type="button" class="fw-chip${on ? " on" : ""}" data-word="${id}" aria-pressed="${on}"><b class="dot ${s}" title="${STATUS_LABEL[s]}"></b><span class="vn" lang="${TL()}">${esc(c.w)}</span><small>${esc(c.de)}</small></button>`;
    }).join("");
    return `<div class="fw-group${g.extra ? " extra" : ""}">
      <button type="button" class="fw-group-head${allOn ? " on" : ""}" data-group-all="${g.id}"><span class="ico">${g.emoji}</span><span class="t">${esc(g.title)}</span>${g.extra ? `<span class="fw-tag">Extra</span>` : ""}<span class="fw-all">${allOn ? "✓ alle" : "alle"}</span></button>
      <div class="fw-chips">${chips}</div>
    </div>`;
  }

  /* ---------- Übung zusammenstellen ---------- */
  function poolFor(mode, sel) {
    const has = (id) => sel.indexOf(id) >= 0;
    const cl = (D.cloze || []).filter((x) => has(x.card)).map((x) => Object.assign({ type: "cloze" }, x));
    const an = (D.answers || []).filter((x) => has(x.card)).map((x) => Object.assign({ type: "answer" }, x));
    const du = (D.duels || []).filter((x) => has(x.pair[0]) || has(x.pair[1])).map((x) => Object.assign({ type: "duel" }, x));
    if (mode === "luecke") return cl;
    if (mode === "antwort") return an;
    if (mode === "duell") return du;
    return cl.concat(an).concat(du);
  }
  function pickItems(pool, sel) {
    // erst ein Element pro Wort (fällige Wörter zuerst), dann auffüllen
    const out = [], used = {};
    const order = shuffle(sel).sort((a, b) => (isDue(b) ? 1 : 0) - (isDue(a) ? 1 : 0));
    const sh = shuffle(pool);
    order.forEach((id) => {
      if (out.length >= SESSION_MAX) return;
      const it = sh.find((x) => !used[x.id] && itemCards(x).indexOf(id) >= 0);
      if (it) { used[it.id] = true; out.push(it); }
    });
    sh.forEach((x) => { if (out.length < SESSION_MAX && !used[x.id]) { used[x.id] = true; out.push(x); } });
    return shuffle(out);
  }
  function start(sel, mode, label) {
    sel = (sel || []).filter((id) => CARD[id]);
    const A = api();
    if (!sel.length) return A.toast("Wähl zuerst mindestens ein Wort.");
    let queue = [];
    if (mode === "lernen") {
      queue = sel.map((id) => ({ type: "learn", card: id, id: "learn-" + id }));
    } else if (mode === "karten") {
      queue = shuffle(sel).map((id) => ({ type: "flash", card: id, id: "flash-" + id }));
    } else {
      const pool = poolFor(mode, sel);
      if (!pool.length) {
        const m = MODES.find((x) => x.id === mode);
        return A.toast("Für diese Auswahl gibt es keine Aufgaben in „" + (m ? m.title : mode) + "“. Nimm Lückentext oder Mix.");
      }
      queue = pickItems(pool, sel);
      if (st.learnFirst) {
        const shown = {};
        const withLearn = [];
        queue.forEach((it) => {
          itemCards(it).forEach((id) => {
            if (!shown[id] && sel.indexOf(id) >= 0 && status(id) === "neu") {
              shown[id] = true;
              withLearn.push({ type: "learn", card: id, id: "learn-" + id, before: true });
            }
          });
          withLearn.push(it);
        });
        queue = withLearn;
      }
    }
    S = { ctx: "fw", built: [], scenes: [], sel, mode, label, queue, index: 0, picked: null, result: null, flipped: false, right: 0, total: 0, gained: 0, mistakes: [], done: false };
    A.clearTimer && A.clearTimer();
    renderItem();
  }
  function current() { return S && S.queue[S.index]; }

  /* ---------- Spielansicht ---------- */
  function modeTitle(it) {
    if (!it) return "Fragewörter";
    if (it.type === "hear") return it.scene ? "Szene hören" : (it.kind === "word" ? "Fragewort hören" : "Bedeutung hören");
    return { learn: "Lernen", flash: "Karten", cloze: "Lückentext", answer: "Antwort → Frage", duel: "Duell", sclz: "Szene · Lücke", build: "Szene · Satz bauen", slearn: "Szene · Neu" }[it.type] || "Fragewörter";
  }
  function topHtml(it) {
    const A = api();
    const stats = A.stats;
    const isL = (x) => x.type === "learn" || x.type === "slearn";
    const qs = S.queue.filter((x) => !isL(x)).length || S.queue.length;
    const doneQ = S.queue.slice(0, S.index).filter((x) => !isL(x)).length;
    const allLearn = S.queue.every(isL);
    const progT = allLearn ? S.queue.length : qs;
    const doneN = allLearn ? S.index + 1 : Math.min(doneQ + (S.result || (it && it.type === "flash" && S.flipped) ? 1 : 0), qs);
    const progN = allLearn ? S.index + 1 : Math.min(doneQ + (it && !isL(it) ? 1 : 0), qs);
    return `<div class="game-top">
        <button class="icon-btn" id="g-back" aria-label="Zurück">${A.iconBack ? A.iconBack() : "←"}</button>
        <div class="game-meta"><div class="where">${S.ctx && S.ctx !== "fw" ? esc(S.label) : "Fragewörter · " + esc(S.label)}</div><h2>${esc(S.done ? "Geschafft!" : modeTitle(it))}</h2></div>
        <div class="stats">
          <div class="stat"><small>Punkte</small><b id="fw-points">${stats.points}</b></div>
          <div class="stat streak"><small>Serie</small><b id="fw-streak">🔥 ${stats.streak}</b></div>
          <div class="progress-wrap"><small>${S.done ? "Fertig" : "Aufgabe"}</small><b>${S.done ? progT + " / " + progT : progN + " / " + progT}</b>
            <div class="bar"><i style="width:${(S.done ? 1 : (progT ? doneN / progT : 0)) * 100}%"></i></div>
          </div>
        </div>
        <div class="flags">${A.flagSVGs()}</div>
        <button class="icon-btn btn-settings" id="g-settings" aria-label="Einstellungen" title="Einstellungen">${A.iconGear()}</button>
      </div>`;
  }
  function bindTop() {
    const A = api();
    $("#g-back").addEventListener("click", () => { const ctx = S && S.ctx; S = null; if (ctx && ctx !== "fw" && window.HOME) window.HOME.render(); else renderHome(); });
    $("#g-settings").addEventListener("click", () => A.renderSettings());
  }
  function mount(html, actions) {
    const A = api();
    const root = $("#screen-game");
    const it = current();
    root.innerHTML = topHtml(it) + `<div class="fw-stage" id="fw-stage">${html}</div><div class="actions fw-actions" id="actions">${actions}</div>`;
    bindTop();
    bindSay(root);
    A.show("game");
    root.classList.add("is-fw");
    requestAnimationFrame(fitTiles);
    setTimeout(fitTiles, 120);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTiles);
  }
  function renderItem() {
    if (!S) return renderHome();
    if (S.index >= S.queue.length) return renderDone();
    const it = current();
    if (it.type === "learn") return renderLearn(it);
    if (it.type === "flash") return renderFlash(it);
    if (it.type === "hear") return renderHear(it);
    if (it.type === "sclz") return renderSceneCloze(it);
    if (it.type === "build") return renderBuild(it);
    if (it.type === "slearn") return renderSceneLearn(it);
    return renderQuiz(it);
  }
  function next() {
    S.index += 1; S.picked = null; S.result = null; S.flipped = false; S.built = [];
    renderItem();
  }

  function learnCardHtml(c) {
    const exs = c.ex.map((e, i) => `<div class="fw-ex">
        <div class="fw-ex-vi" lang="${TL()}">${esc(e.vi)}</div>${speakBtn(audioId("e", c.id, i))}${trHtml(e)}
        <div class="fw-ex-de" lang="${SL()}">${esc(e.de)}</div>
        ${e.lit ? `<div class="fw-lit">wörtlich: ${esc(e.lit)}</div>` : ""}
      </div>`).join("");
    const contr = (c.contrast || []).map((k) => `<span class="fw-contrast"><b lang="${TL()}">${esc(k.w)}</b> = ${esc(k.de)}</span>`).join("");
    return `<div class="fw-learn">
      <div class="fw-word-row"><div class="fw-word" lang="${TL()}">${esc(c.w)}</div>${wordBtn(c)}</div>${trHtml(c)}
      ${c.alts && c.alts.length ? `<div class="fw-alts">auch: <span lang="${TL()}">${c.alts.map(esc).join(" · ")}</span></div>` : ""}
      <div class="fw-mean">${esc(c.de)}</div>
      <p class="fw-func">${esc(c.func)}</p>
      ${contr ? `<div class="fw-contrasts"><span class="lbl">Nicht verwechseln mit</span>${contr}</div>` : ""}
      <div class="fw-exs">${exs}</div>
      <div class="tip fw-trap"><div class="lbl">⚠️ Typische Falle</div><p>${esc(c.trap)}</p></div>
    </div>`;
  }
  function renderLearn(it) {
    const c = CARD[it.card];
    const isBrowse = S.mode === "lernen";
    const first = S.index === 0;
    const actions = isBrowse
      ? `<button class="btn btn-ghost" id="fw-prev"${first ? " disabled" : ""}>Zurück</button><button class="btn btn-primary" id="fw-next">${S.index >= S.queue.length - 1 ? "Fertig" : "Weiter"}</button>`
      : `<button class="btn btn-primary" id="fw-next">Verstanden – jetzt üben</button>`;
    mount(learnCardHtml(c), actions);
    markSeen(c.id);
    const p = $("#fw-prev");
    if (p) p.addEventListener("click", () => { if (S.index > 0) { S.index -= 1; renderItem(); } });
    $("#fw-next").addEventListener("click", next);
  }

  function renderFlash(it) {
    const c = CARD[it.card];
    const ex = c.ex[0];
    const body = S.flipped
      ? `<div class="fw-flash back" id="fw-flash">
          <div class="fw-kicker">Rückseite</div>
          <div class="fw-word-row"><div class="fw-word" lang="${TL()}">${esc(c.w)}</div>${wordBtn(c)}</div>
          ${c.alts && c.alts.length ? `<div class="fw-alts">auch: <span lang="${TL()}">${c.alts.map(esc).join(" · ")}</span></div>` : ""}
          <div class="fw-ex"><div class="fw-ex-vi" lang="${TL()}">${esc(ex.vi)}</div>${speakBtn(audioId("e", c.id, 0))}${trHtml(ex)}<div class="fw-ex-de">${esc(ex.de)}</div>${ex.lit ? `<div class="fw-lit">wörtlich: ${esc(ex.lit)}</div>` : ""}</div>
          <p class="fw-func small">${esc(c.trap)}</p>
        </div>`
      : `<button type="button" class="fw-flash front" id="fw-flash">
          <div class="fw-kicker">Wie heißt das Fragewort?</div>
          <div class="fw-mean big">${esc(c.de)}</div>
          <div class="fw-ex-de">${esc(ex.de)}</div>
          <div class="fw-hint">Antippen zum Umdrehen</div>
        </button>`;
    const actions = S.flipped
      ? `<button class="btn btn-ghost" id="fw-no">Noch nicht</button><button class="btn btn-primary" id="fw-yes">Wusste ich</button>`
      : `<button class="btn btn-primary" id="fw-flip">Umdrehen</button>`;
    mount(body, actions);
    const flip = () => { S.flipped = true; renderFlash(it); if (!NO_WORD_AUDIO[c.id]) play(audioId("w", c.id)); };
    if (!S.flipped) {
      $("#fw-flash").addEventListener("click", flip);
      $("#fw-flip").addEventListener("click", flip);
    } else {
      $("#fw-yes").addEventListener("click", () => { score(c.id, true); next(); });
      $("#fw-no").addEventListener("click", () => { score(c.id, false); S.mistakes.push({ type: "flash", card: c.id, id: "flash-" + c.id }); next(); });
    }
  }

  function gapSentence(vi, fillWord, cls) {
    const parts = vi.split("___");
    const gap = fillWord ? `<span class="fw-gap filled ${cls || ""}">${esc(fillWord)}</span>` : `<span class="fw-gap" aria-label="Lücke"></span>`;
    const rest = parts[1] || "";
    const m = rest.match(/^[?.!,]+/);
    const glued = m ? `<span class="fw-nowrap">${gap}${esc(m[0])}</span>${esc(rest.slice(m[0].length))}` : gap + esc(rest);
    return esc(parts[0]) + glued;
  }
  function markWord(vi, word) {
    const i = vi.toLowerCase().indexOf(word.toLowerCase());
    if (i < 0 || word.indexOf("…") >= 0) return esc(vi);
    return esc(vi.slice(0, i)) + `<mark class="fw-mark">${esc(vi.slice(i, i + word.length))}</mark>` + esc(vi.slice(i + word.length));
  }
  function renderQuiz(it) {
    const res = S.result;
    const opts = S.opts && S.optsFor === it.id ? S.opts : (S.opts = shuffle(it.opts), S.optsFor = it.id, S.opts);
    let prompt = "";
    if (it.type === "cloze") {
      prompt = `<div class="fw-prompt">
        <div class="fw-kicker">Welches Wort passt in die Lücke?</div>
        <div class="fw-de-big" lang="${SL()}">${esc(it.de)}</div>
        ${res && it.lit ? `<div class="fw-lit">wörtlich: ${esc(it.lit)}</div>` : ""}
        <div class="fw-vi-gap" lang="${TL()}">${gapSentence(it.vi, res ? res.shown : null, res ? (res.ok ? "ok" : "bad") : "")}</div>${res ? trHtml(it) : ""}
      </div>`;
    } else if (it.type === "answer") {
      prompt = `<div class="fw-prompt">
        <div class="fw-kicker">Welche Frage passt zur Antwort?</div>
        <div class="fw-qa${res ? " res" : ""}">
          <div class="fw-q"><span class="who">A</span>${res ? `<span class="txt" lang="${TL()}">${markWord(it.qvi, it.answer)}</span>${speakBtn(audioId("q", it.id))}` : `<span class="txt"><span class="fw-gap q" aria-label="Frage"></span>?</span>`}</div>
          ${res ? `<div class="fw-q-de">${esc(it.qde)}</div>${it.qlit ? `<div class="fw-lit">wörtlich: ${esc(it.qlit)}</div>` : ""}` : ""}
          <div class="fw-a"><span class="who">B</span><span class="txt" lang="${TL()}">${esc(it.vi)}</span></div>
          <div class="fw-a-de">${esc(it.de)}</div>
        </div>
      </div>`;
    } else {
      const pairTxt = it.label || it.pair.map((id) => CARD[id].w).join(" ⚔️ ");
      prompt = `<div class="fw-prompt">
        <div class="fw-kicker">Duell · <span lang="${TL()}">${esc(pairTxt)}</span></div>
        <div class="fw-de-big" lang="${SL()}">${esc(it.de)}</div>
        ${res && it.lit ? `<div class="fw-lit">wörtlich: ${esc(it.lit)}</div>` : ""}
        ${it.kind === "sent" ? "" : `<div class="fw-vi-gap" lang="${TL()}">${gapSentence(it.vi, res ? res.shown : null, res ? (res.ok ? "ok" : "bad") : "")}</div>${res ? trHtml(it) : ""}`}
      </div>`;
    }
    const cols = it.type === "duel" ? (it.kind === "sent" ? 1 : 2) : (opts.length >= 4 ? 2 : 1);
    const tiles = opts.map((o) => {
      let cls = "";
      if (res) {
        if (o === it.answer) cls = " ok";
        else if (o === S.picked && !res.ok) cls = " bad";
        else if (o === S.picked && res.ok) cls = " ok";
      } else if (o === S.picked) cls = " on";
      return `<button type="button" class="fw-tile${cls}" data-opt="${esc(o)}" lang="${TL()}"${res ? " disabled" : ""}><span class="fw-t">${esc(o)}</span>${tTr(o)}</button>`;
    }).join("");
    let fb = "";
    if (res) {
      const full = fullSentence(it);
      const c = CARD[it.card || it.pair[0]];
      const why = it.why || (c && c.trap) || "";
      fb = `<div class="fw-fb-row"><div class="result-strip ${res.ok ? "ok" : "bad"}">${esc(res.text)}</div>${speakBtn(full.audio, "Anhören")}</div>
        ${why ? `<div class="tip fw-why"><div class="lbl">💡 Merke</div><p>${esc(why)}</p></div>` : ""}`;
    }
    const actions = res
      ? `<button class="btn btn-primary" id="fw-next">${S.index >= S.queue.length - 1 ? "Auswertung" : "Weiter"}</button>`
      : `<button class="btn btn-primary" id="fw-check"${S.picked ? "" : " disabled"}>Prüfen</button>`;
    mount(`${prompt}<div class="fw-tiles cols-${cols}${it.kind === "sent" ? " sent" : ""}${res ? " done" : ""}" id="fw-tiles">${tiles}</div>${fb}`, actions);
    if (!res) {
      $("#fw-tiles").addEventListener("click", (e) => {
        const b = e.target.closest("[data-opt]");
        if (!b) return;
        S.picked = b.dataset.opt;
        $$("#fw-tiles .fw-tile").forEach((x) => x.classList.toggle("on", x.dataset.opt === S.picked));
        const ck = $("#fw-check"); if (ck) ck.disabled = false;
      });
      $("#fw-check").addEventListener("click", check);
    } else {
      $("#fw-next").addEventListener("click", next);
      const st2 = $("#fw-stage"); if (st2) st2.scrollTop = 0;
    }
  }
  function fullSentence(it) {
    const v = v18Full(it); if (v) return v;
    if (it.full) return { vi: it.full, de: it.de, audio: audioId("s", it.id), tr: it.tr };
    if (it.type === "answer") return { vi: it.qvi + " – " + it.vi, de: it.qde + " – " + it.de, audio: audioId("q", it.id) };
    if (it.kind === "sent") return { vi: it.answer, de: it.de, audio: audioId("s", it.id) };
    return { vi: fill(it.vi, it.answer), de: it.de, audio: audioId("s", it.id) };
  }
  function score(cardId, ok) {
    const A = api();
    const stats = A.stats;
    S.total += 1;
    if (ok) {
      S.right += 1; S.gained += 5;
      stats.points += 5; stats.streak += 1;
      if (stats.streak > stats.bestStreak) stats.bestStreak = stats.streak;
    } else {
      stats.streak = 0;
    }
    A.saveStats && A.saveStats();
    markResult(cardId, ok);
  }
  function check() {
    const it = current();
    if (!S.picked) return;
    if (it.type === "hear" || it.type === "sclz") return checkV18(it);
    const pick = S.picked;
    const exact = pick === it.answer;
    const alt = !exact && (it.accept || []).indexOf(pick) >= 0;
    const ok = exact || alt;
    let text;
    if (exact) text = "Richtig! +5";
    else if (alt) text = "Auch richtig! Gemeint war: " + it.answer + " · +5";
    else text = "Leider nicht. Richtig ist: " + it.answer;
    // Duell: das Wort der richtigen Lösung zählt; bei Fehler auch das verwechselte
    const cards = itemCards(it);
    const target = it.type === "duel" ? (cards.indexOf(WORD2CARD[it.answer]) >= 0 ? WORD2CARD[it.answer] : cards[0]) : it.card;
    score(target, ok);
    if (it.type === "duel" && !ok) cards.forEach((id) => { if (id !== target) markResult(id, false); });
    if (!ok) S.mistakes.push(it);
    S.result = { ok, alt, text, shown: exact || alt ? pick : it.answer };
    renderQuiz(it);
    play(fullSentence(it).audio);
  }

  function renderDone() {
    S.done = true;
    const ctx = S.ctx || "fw";
    const words = S.sel.map((id) => {
      const s = status(id);
      return `<li><b class="dot ${s}"></b><span class="vn" lang="${TL()}">${esc(CARD[id].w)}</span><small>${esc(CARD[id].de)}</small><em class="st ${s}">${STATUS_LABEL[s]}</em></li>`;
    }).join("");
    const scenes = (S.scenes || []).map((pid) => {
      const x = PAIR[pid]; const s = status("sc:" + pid);
      return `<li><b class="dot ${s}"></b><span class="vn sz" lang="${TL()}">${esc(x.q.vi)}</span><small>${esc(x.q.de)}</small><em class="st ${s}">${STATUS_LABEL[s]}</em></li>`;
    }).join("");
    const miss = S.mistakes.filter((m) => m.type !== "flash").map((m) => {
      const f = fullSentence(m);
      return `<li><span lang="${TL()}">${esc(f.vi)}</span>${speakBtn(f.audio)}<small>${esc(f.de)}</small></li>`;
    }).join("");
    const onlyLearn = S.total === 0;
    if (!onlyLearn && window.HOME && window.HOME.markPracticed) window.HOME.markPracticed(ctx);
    const title = onlyLearn ? "Alle Karten angesehen" : (ctx === "today" ? "Heute geschafft! 🎉" : S.right + " von " + S.total + " richtig");
    const sub = onlyLearn ? `<p>Die Wörter stehen jetzt auf „am Lernen“. Üb sie gleich im Mix.</p>`
      : (ctx === "today" ? `<p>${S.right} von ${S.total} richtig · +${S.gained} Punkte${window.HOME && window.HOME.streak ? " · 🔥 " + window.HOME.streak() + (window.HOME.streak() === 1 ? " Tag" : " Tage") : ""}</p>` : `<p>+${S.gained} Punkte</p>`);
    const html = `<div class="fw-done">
        <h3>${title}</h3>
        ${sub}
        ${words ? `<div class="section-label">${ctx === "today" ? "Fragewörter heute" : "Deine Wörter"}</div><ul class="fw-wordlist">${words}</ul>` : ""}
        ${scenes ? `<div class="section-label">Szenen-Sätze</div><ul class="fw-wordlist sz-list">${scenes}</ul>` : ""}
        ${miss ? `<div class="section-label">Fehler zum Merken</div><ul class="fw-misslist">${miss}</ul>` : ""}
      </div>`;
    const hasMiss = S.mistakes.length > 0;
    const homeLbl = ctx === "fw" ? "Auswahl" : (ctx === "today" ? "Startseite" : "Zurück");
    const againLbl = ctx === "today" ? "Noch eine Runde" : (onlyLearn ? "Jetzt üben" : "Nochmal");
    const actions = `${hasMiss ? `<button class="btn btn-primary" id="fw-redo">Fehler üben</button>` : `<button class="btn btn-primary" id="fw-again">${againLbl}</button>`}<button class="btn btn-ghost" id="fw-home">${homeLbl}</button>`;
    mount(html, actions);
    const redo = $("#fw-redo");
    if (redo) redo.addEventListener("click", () => {
      const q = shuffle(S.mistakes);
      S = Object.assign(S, { queue: q, index: 0, picked: null, result: null, flipped: false, right: 0, total: 0, gained: 0, mistakes: [], done: false, built: [], scenes: [], label: "Fehler üben" });
      renderItem();
    });
    const again = $("#fw-again");
    if (again) again.addEventListener("click", () => { if (S.again) S.again(); else start(S.sel, onlyLearn ? "mix" : S.mode, S.label); });
    $("#fw-home").addEventListener("click", () => { S = null; if (ctx !== "fw" && window.HOME) window.HOME.render(); else renderHome(); });
  }

  /* ========== V1.8: Hören, Szenen, Heute üben ========== */
  const LEGACY_SZ = window.SZENEN_DATA || { packs: [] };
  let SZ = LEGACY_SZ;
  let PAIR = {}, PACK_OF = {};
  function indexScenes() { PAIR = {}; PACK_OF = {}; SZ.packs.forEach((p) => p.pairs.forEach((x) => { PAIR[x.id] = x; PACK_OF[x.id] = p.id; })); }
  indexScenes();
  function tTr(t) {
    if (TL() !== "th" || !window.ML || !window.ML.thTr) return "";
    const tr = window.ML.thTr(t);
    return tr ? `<span class="ml-ttr" data-noi18n>${esc(tr)}</span>` : "";
  }
  function szAudio(pid, part) {
    for (const pk of (SZ.packs || [])) for (const x of pk.pairs) if (x.id === pid && x[part] && x[part].audio) return x[part].audio;
    return (SZ.audioPrefix ? SZ.audioPrefix + "sz-" : "fw-sz-") + pid + "-" + part;
  }
  function packById(id) { return SZ.packs.find((p) => p.id === id) || null; }
  // Wörter ohne festen hörbaren Fragewort-Baustein: nur im Bedeutungs-Modus
  const LEGACY_HEAR_SKIP = { cokhong: 1, indob: 1, indwort: 1, clnao: 1, clmay: 1, xinhoi: 1, a: 1, chua: 1, phaikhong: 1 };
  let HEAR_SKIP = LEGACY_HEAR_SKIP;
  const lc = (s) => String(s || "").toLowerCase();
  const isQ = (vi) => /\?\s*$/.test(vi);
  function wordsOf(s) { return lc(s).replace(/[?.!,;:„“"()]/g, " ").split(/\s+/).filter((w) => w.length > 2); }
  function tooClose(a, b) {
    const A = wordsOf(a), B = wordsOf(b);
    if (!A.length || !B.length) return false;
    if (lc(a).indexOf(lc(b)) >= 0 || lc(b).indexOf(lc(a)) >= 0) return true;
    const inter = A.filter((w) => B.indexOf(w) >= 0).length;
    return inter / Math.min(A.length, B.length) > 0.5;
  }
  function hearWordItems(cardId) {
    const c = CARD[cardId];
    if (!c || HEAR_SKIP[cardId]) return [];
    const out = [];
    c.ex.forEach((e, i) => {
      if (!(e.q || isQ(e.vi))) return;
      const v = lc(e.vi), w = lc(c.w);
      if (v.indexOf(w) < 0) return;
      const cand = [];
      const okDecoy = (x) => {
        const lx = lc(x);
        return x && x.indexOf("…") < 0 && x !== c.w && v.indexOf(lx) < 0 && w.indexOf(lx) < 0 && lx.indexOf(w) < 0 &&
          (c.alts || []).indexOf(x) < 0 && cand.indexOf(x) < 0 && WORD2CARD[x] && !HEAR_SKIP[WORD2CARD[x]];
      };
      shuffle((c.contrast || []).map((k) => k.w)).forEach((x) => { if (cand.length < 2 && okDecoy(x)) cand.push(x); });
      shuffle(D.cards.filter((x) => !HEAR_SKIP[x.id])).forEach((x) => { if (cand.length < 3 && okDecoy(x.w)) cand.push(x.w); });
      if (cand.length < 2) return;
      out.push({ type: "hear", kind: "word", id: "h-w-" + cardId + "-" + i, card: cardId, scoreId: cardId, audio: audioId("e", cardId, i),
        vi: e.vi, de: e.de, lit: e.lit, answer: c.w, opts: [c.w].concat(cand.slice(0, 3)) });
    });
    return out;
  }
  function allQEx() {
    const a = [];
    D.cards.forEach((c) => c.ex.forEach((e, i) => { if (e.q || isQ(e.vi)) a.push({ card: c.id, i, e }); }));
    return a;
  }
  function meaningDecoys(de, pool, n) {
    const out = [];
    shuffle(pool).forEach((d) => { if (out.length < n && d !== de && !tooClose(d, de) && out.every((o) => !tooClose(o, d))) out.push(d); });
    return out;
  }
  function hearMeanItems(cardId) {
    const c = CARD[cardId];
    if (!c) return [];
    const pool = allQEx().filter((x) => x.card !== cardId).map((x) => x.e.de);
    return c.ex.map((e, i) => ({ e, i })).filter((x) => x.e.q || isQ(x.e.vi)).map(({ e, i }) => ({
      type: "hear", kind: "mean", id: "h-m-" + cardId + "-" + i, card: cardId, scoreId: cardId, audio: audioId("e", cardId, i),
      vi: e.vi, de: e.de, lit: e.lit, answer: e.de, opts: [e.de].concat(meaningDecoys(e.de, pool, 2)) }));
  }
  function tokensOf(vi) {
    const w = vi.replace(/[?.!,¿¡]/g, " ").split(/\s+/).filter(Boolean);
    if (w.length) w[0] = w[0].charAt(0).toLowerCase() + w[0].slice(1);
    return w;
  }
  function sceneBuild(pid) {
    const x = PAIR[pid];
    // gültige Alternativen: Anrede („chị ơi“) ans Ende, plus geprüfte Umstellungen aus den Daten
    const alts = (x.q.alts || []).slice();
    const voc = x.q.vi.match(/^(\S+ ơi),\s*(.+?)([?.!]?)$/);
    if (voc) alts.push(voc[2] + " " + voc[1].toLowerCase() + voc[3]);
    return { type: "build", id: "b-" + pid, pid, scoreId: "sc:" + pid, de: x.q.de, lit: x.q.lit, vi: x.q.vi, tr: x.q.tr, alts, tokens: x.q.tok ? x.q.tok.slice() : tokensOf(x.q.vi), audio: szAudio(pid, "q") };
  }
  function sceneCloze(pid) {
    const x = PAIR[pid];
    if (!x.gap) return null;
    const i = lc(x.q.vi).indexOf(lc(x.gap.word));
    if (i < 0 && !x.gap.viGap) return null;
    const viGap = x.gap.viGap || (x.q.vi.slice(0, i) + "___" + x.q.vi.slice(i + x.gap.word.length));
    return { type: "sclz", id: "z-" + pid, pid, scoreId: "sc:" + pid, de: x.q.de, lit: x.q.lit, vi: x.q.vi, viGap, tr: x.q.tr, answer: x.gap.word, opts: x.gap.opts.slice(), audio: szAudio(pid, "q") };
  }
  function sceneHear(pid) {
    const x = PAIR[pid];
    const pool = Object.keys(PAIR).filter((k) => PACK_OF[k] !== PACK_OF[pid]).map((k) => PAIR[k].q.de);
    return { type: "hear", kind: "mean", scene: true, id: "s-h-" + pid, pid, scoreId: "sc:" + pid, audio: szAudio(pid, "q"),
      vi: x.q.vi, de: x.q.de, lit: x.q.lit, tr: x.q.tr, answer: x.q.de, opts: [x.q.de].concat(meaningDecoys(x.q.de, pool, 2)) };
  }
  function sceneItemFor(pid, k) {
    const kinds = ["build"];
    if (PAIR[pid].gap) kinds.push("sclz");
    kinds.push("shear");
    const kind = kinds[k % kinds.length];
    if (kind === "sclz") return sceneCloze(pid);
    if (kind === "shear") return sceneHear(pid);
    return sceneBuild(pid);
  }
  function scenePids(packIds, n) {
    const pids = [];
    packIds.forEach((p) => { const pk = packById(p); if (pk) pk.pairs.forEach((x) => pids.push(x.id)); });
    const rank = (pid) => { const r = rec("sc:" + pid); if (!r) return 1; return r.due <= dayStr() ? 0 : 2; };
    return shuffle(pids).sort((a, b) => rank(a) - rank(b)).slice(0, n);
  }
  function sceneCounts(packId) {
    const pk = packById(packId);
    const c = { neu: 0, lernen: 0, sitzt: 0, due: 0, n: 0 };
    if (!pk) return c;
    pk.pairs.forEach((x) => { c[status("sc:" + x.id)] += 1; c.n += 1; if (isDue("sc:" + x.id)) c.due += 1; });
    return c;
  }
  function withSceneLearn(pids, makeItem) {
    const q = [];
    for (let i = 0; i < pids.length; i += 4) {
      const chunk = pids.slice(i, i + 4);
      const fresh = chunk.filter((pid) => status("sc:" + pid) === "neu");
      if (fresh.length) q.push({ type: "slearn", id: "sl-" + fresh.join("."), pids: fresh });
      chunk.forEach((pid, k) => { const it = makeItem(pid, i + k); if (it) q.push(it); });
    }
    return q;
  }
  function begin(queue, o) {
    const A = api();
    if (!queue.length) return A.toast(o.empty || "Keine Aufgaben gefunden.");
    S = { sel: o.sel || [], mode: o.mode || "mix", label: o.label, ctx: o.ctx, again: o.again || null, queue, index: 0, picked: null, result: null, flipped: false,
      right: 0, total: 0, gained: 0, mistakes: [], done: false, built: [], scenes: [] };
    A.clearTimer && A.clearTimer();
    renderItem();
  }
  function startScenes(packIds) {
    packIds = (packIds || []).filter((p) => packById(p));
    if (!packIds.length) return api().toast("Wähl zuerst mindestens ein Paket.");
    const pids = scenePids(packIds, 9);
    const label = packIds.length === 1 ? packById(packIds[0]).title : packIds.length + " Pakete";
    begin(withSceneLearn(pids, sceneItemFor), { ctx: "szenen", label, again: () => startScenes(packIds) });
  }
  function hearOrder(sel) { return shuffle(sel).sort((a, b) => (isDue(b) ? 1 : 0) - (isDue(a) ? 1 : 0)); }
  function startHear(kind, packIds) {
    const A = api();
    let q = [];
    if (kind === "scene") {
      packIds = (packIds || []).filter((p) => packById(p));
      if (!packIds.length) return A.toast("Wähl zuerst mindestens ein Szenen-Paket.");
      q = scenePids(packIds, 8).map(sceneHear);
    } else {
      const sel = st.sel.filter((id) => CARD[id]);
      if (!sel.length) return A.toast("Wähl zuerst Wörter unter „Fragen“.");
      const per = hearOrder(sel).map((id) => shuffle(kind === "word" ? hearWordItems(id) : hearMeanItems(id)));
      const used = {};
      for (let round = 0; round < 3 && q.length < 8; round++) {
        per.forEach((list) => { const it = list[round]; if (it && q.length < 8 && !used[it.id]) { used[it.id] = true; q.push(it); } });
      }
      q = shuffle(q);
    }
    const label = kind === "word" ? "Fragewort erkennen" : kind === "mean" ? "Bedeutung erkennen" : "Szenen hören";
    begin(q, { ctx: "hoeren", label, sel: kind === "scene" ? [] : st.sel.slice(), again: () => startHear(kind, packIds),
      empty: kind === "word" ? "Für deine Auswahl gibt es keine Hör-Sätze mit hörbarem Fragewort. Nimm „Bedeutung erkennen“ oder wähl mehr Wörter." : "Keine Hör-Sätze für diese Auswahl." });
  }
  function todayPlan(packIds) {
    const rev = shuffle(dueList()).slice(0, 5);
    const lern = shuffle(D.cards.filter((c) => status(c.id) === "lernen" && rev.indexOf(c.id) < 0).map((c) => c.id));
    lern.forEach((id) => { if (rev.length < 3) rev.push(id); });
    const newN = rev.length >= 3 ? 2 : 3;
    const order = st.sel.concat(D.groups.filter((g) => !g.extra).reduce((a, g) => a.concat(g.cards), []));
    const neu = [];
    order.forEach((id) => { if (neu.length < newN && CARD[id] && status(id) === "neu" && neu.indexOf(id) < 0) neu.push(id); });
    if (rev.length + neu.length < 3) {
      shuffle(D.cards.filter((c) => status(c.id) === "sitzt").map((c) => c.id)).forEach((id) => { if (rev.length + neu.length < 4 && rev.indexOf(id) < 0) rev.push(id); });
    }
    const packs = (packIds || []).filter((p) => packById(p));
    return { rev, neu, hear: 1, scene: packs.length ? 1 : 0, packs };
  }
  function itemForCard(id) {
    const pool = poolFor("mix", [id]).filter((x) => itemCards(x).indexOf(id) >= 0);
    const pref = pool.filter((x) => x.type !== "duel");
    const pickFrom = pref.length ? pref : pool;
    if (!pickFrom.length) return { type: "flash", card: id, id: "flash-" + id };
    return shuffle(pickFrom)[0];
  }
  function startToday(packIds) {
    const P = todayPlan(packIds);
    const q = [];
    P.rev.forEach((id) => q.push(itemForCard(id)));
    P.neu.forEach((id) => { q.push({ type: "learn", card: id, id: "learn-" + id, before: true }); q.push(itemForCard(id)); });
    const hearFrom = P.rev.concat(P.neu).concat(st.sel).concat(shuffle(D.cards.map((c) => c.id)));
    for (let i = 0; i < hearFrom.length; i++) { const h = hearWordItems(hearFrom[i]); if (h.length) { q.push(shuffle(h)[0]); break; } }
    if (P.packs.length) {
      const pids = scenePids(P.packs, 2);
      q.push.apply(q, withSceneLearn(pids, (pid, k) => (k === 0 ? sceneBuild(pid) : (sceneCloze(pid) || sceneHear(pid)))));
    }
    const sel = P.rev.concat(P.neu).filter((v, i, a) => a.indexOf(v) === i);
    begin(q, { ctx: "today", label: "Heute üben", sel, again: () => startToday(packIds) });
  }

  /* ---------- V1.8 Ansichten ---------- */
  function tilesHtml(it, opts, cols, sent) {
    const res = S.result;
    return `<div class="fw-tiles cols-${cols}${sent ? " sent" : ""}${res ? " done" : ""}" id="fw-tiles">${opts.map((o) => {
      let cls = "";
      if (res) {
        if (o === it.answer) cls = " ok";
        else if (o === S.picked) cls = res.ok ? " ok" : " bad";
      } else if (o === S.picked) cls = " on";
      return `<button type="button" class="fw-tile${cls}" data-opt="${esc(o)}" lang="${sent && it.kind === "mean" ? SL() : TL()}"${res ? " disabled" : ""}><span class="fw-t">${esc(o)}</span>${sent && it.kind === "mean" ? "" : tTr(o)}</button>`;
    }).join("")}</div>`;
  }
  function optsFor(it) {
    if (!(S.opts && S.optsFor === it.id)) { S.opts = shuffle(it.opts); S.optsFor = it.id; }
    return S.opts;
  }
  function bindTiles() {
    if (S.result) {
      $("#fw-next").addEventListener("click", next);
      const st2 = $("#fw-stage"); if (st2) st2.scrollTop = 0;
      return;
    }
    $("#fw-tiles").addEventListener("click", (e) => {
      const b = e.target.closest("[data-opt]");
      if (!b) return;
      S.picked = b.dataset.opt;
      $$("#fw-tiles .fw-tile").forEach((x) => x.classList.toggle("on", x.dataset.opt === S.picked));
      const ck = $("#fw-check"); if (ck) ck.disabled = false;
    });
    $("#fw-check").addEventListener("click", check);
  }
  function quizActions() {
    return S.result
      ? `<button class="btn btn-primary" id="fw-next">${S.index >= S.queue.length - 1 ? "Auswertung" : "Weiter"}</button>`
      : `<button class="btn btn-primary" id="fw-check"${S.picked ? "" : " disabled"}>Prüfen</button>`;
  }
  function replyHtml(pid) {
    const x = PAIR[pid];
    if (!x) return "";
    return `<div class="sz-reply"><div class="lbl">Typische Antwort</div>
      <div class="sz-line"><span class="who">B</span><span class="txt" lang="${TL()}">${esc(x.a.vi)}</span>${speakBtn(szAudio(pid, "a"))}</div>${trHtml(x.a)}
      <div class="sz-de">${esc(x.a.de)}</div>${x.a.lit ? `<div class="fw-lit">wörtlich: ${esc(x.a.lit)}</div>` : ""}</div>`;
  }
  function resultRow(it) {
    const res = S.result;
    return `<div class="fw-fb-row"><div class="result-strip ${res.ok ? "ok" : "bad"}">${esc(res.text)}</div>${speakBtn(it.audio, "Anhören")}</div>`;
  }
  function revealHtml(it, mark) {
    return `<div class="sz-reveal"><div class="sz-line q"><span class="who">A</span><span class="txt" lang="${TL()}">${mark ? markWord(it.vi, it.answer) : esc(it.vi)}</span></div>${trHtml(it)}
      <div class="sz-de">${esc(it.de)}</div>${it.lit ? `<div class="fw-lit">wörtlich: ${esc(it.lit)}</div>` : ""}</div>`;
  }
  function renderHear(it) {
    const res = S.result;
    const opts = optsFor(it);
    const sent = it.kind === "mean";
    const ask = it.kind === "word" ? "Welches Fragewort hörst du?" : (it.scene ? "Was sagt die Person?" : "Was bedeutet der Satz?");
    const prompt = `<div class="fw-prompt hr-prompt">
        <div class="fw-kicker">👂 ${ask}</div>
        <div class="hr-btns"><button type="button" class="hr-play" id="hr-play">🔊 Nochmal</button><button type="button" class="hr-play slow" id="hr-slow">🐢 Langsam</button></div>
        ${res ? revealHtml(it, it.kind === "word") : `<div class="hr-wave" aria-hidden="true">${"<i></i>".repeat(11)}</div>`}
      </div>`;
    const fb = res ? resultRow(it) + (it.pid ? replyHtml(it.pid) : "") : "";
    mount(prompt + tilesHtml(it, opts, sent ? 1 : 2, sent) + fb, quizActions());
    $("#hr-play").addEventListener("click", () => play(it.audio));
    $("#hr-slow").addEventListener("click", () => { const A = api(); if (A && A.playAudio) A.playAudio(it.audio, "slow"); });
    bindTiles();
    if (!res && S.autoFor !== it.id) { S.autoFor = it.id; setTimeout(() => { if (current() === it) play(it.audio); }, 300); }
  }
  function renderSceneCloze(it) {
    const res = S.result;
    const opts = optsFor(it);
    const pk = packById(PACK_OF[it.pid]);
    const prompt = `<div class="fw-prompt">
        <div class="fw-kicker">${pk ? pk.emoji + " " + esc(pk.title) + " · " : ""}Welches Wort passt?</div>
        <div class="fw-de-big" lang="${SL()}">${esc(it.de)}</div>
        ${res && it.lit ? `<div class="fw-lit">wörtlich: ${esc(it.lit)}</div>` : ""}
        <div class="fw-vi-gap" lang="${TL()}">${res ? markWord(it.vi, it.answer) : gapSentence(it.viGap, null, "")}</div>${res ? trHtml(it) : ""}
      </div>`;
    const fb = res ? resultRow(it) + replyHtml(it.pid) : "";
    mount(prompt + tilesHtml(it, opts, opts.length >= 4 ? 2 : 1, false) + fb, quizActions());
    bindTiles();
  }
  function renderBuild(it) {
    const res = S.result;
    if (!(S.tokFor === it.id)) { S.tokFor = it.id; S.tokPool = shuffle(it.tokens.map((t, i) => ({ t, i }))); S.built = []; }
    const pk = packById(PACK_OF[it.pid]);
    const usedIdx = S.built.map((b) => b.i);
    const line = S.built.length
      ? S.built.map((b, k) => `<button type="button" class="sz-tok in" data-k="${k}" lang="${TL()}"${res ? " disabled" : ""}>${esc(b.t)}${tTr(b.t)}</button>`).join("")
      : `<span class="sz-ph">Tippe die Wörter in der richtigen Reihenfolge an</span>`;
    const pool = S.tokPool.map((b) => `<button type="button" class="sz-tok${usedIdx.indexOf(b.i) >= 0 ? " used" : ""}" data-i="${b.i}" lang="${TL()}"${res || usedIdx.indexOf(b.i) >= 0 ? " disabled" : ""}>${esc(b.t)}${tTr(b.t)}</button>`).join("");
    const prompt = `<div class="fw-prompt">
        <div class="fw-kicker">${pk ? pk.emoji + " " + esc(pk.title) + " · " : ""}${esc(F("Bau den Satz auf {lang}", { lang: window.ML ? window.ML.langName(TL(), "de") : "Vietnamesisch" }))}</div>
        <div class="fw-de-big" lang="${SL()}">${esc(it.de)}</div>
      </div>`;
    const body = res
      ? `<div class="sz-line-wrap ${res.ok ? "ok" : "bad"}"><div class="sz-build" id="sz-build">${line}</div></div>${resultRow(it)}${revealHtml(it, false)}${replyHtml(it.pid)}`
      : `<div class="sz-line-wrap"><div class="sz-build" id="sz-build">${line}</div></div><div class="sz-pool" id="sz-pool">${pool}</div>`;
    const actions = res
      ? `<button class="btn btn-primary" id="fw-next">${S.index >= S.queue.length - 1 ? "Auswertung" : "Weiter"}</button>`
      : `<button class="btn btn-ghost" id="sz-reset"${S.built.length ? "" : " disabled"}>Zurücksetzen</button><button class="btn btn-primary" id="fw-check"${S.built.length === it.tokens.length ? "" : " disabled"}>Prüfen</button>`;
    mount(prompt + body, actions);
    if (res) { $("#fw-next").addEventListener("click", next); return; }
    $("#sz-pool").addEventListener("click", (e) => {
      const b = e.target.closest("[data-i]");
      if (!b || b.disabled) return;
      const i = Number(b.dataset.i);
      S.built.push({ t: it.tokens[i], i });
      renderBuild(it);
    });
    $("#sz-build").addEventListener("click", (e) => {
      const b = e.target.closest("[data-k]");
      if (!b) return;
      S.built.splice(Number(b.dataset.k), 1);
      renderBuild(it);
    });
    $("#sz-reset").addEventListener("click", () => { S.built = []; renderBuild(it); });
    $("#fw-check").addEventListener("click", checkBuild);
  }
  function checkBuild() {
    const it = current();
    const got = S.built.map((b) => lc(b.t)).join(" ");
    const norm = (v) => tokensOf(v).map(lc).join(" ");
    const want = it.tokens.map(lc).join(" ");
    const exact = got === want;
    const squash = (v) => lc(v).replace(/[\s?.!,¿¡]/g, "");
    const gotSq = squash(S.built.map((b) => b.t).join(""));
    const alt = !exact && (it.alts || []).some((a) => norm(a) === got || squash(a) === gotSq);
    const ok = exact || alt;
    score(it.scoreId, ok);
    if (!ok) S.mistakes.push(it);
    noteScene(it.pid);
    S.result = { ok, alt, text: exact ? "Richtig! +5" : (alt ? "Auch richtig! Gemeint war: " + it.vi + " · +5" : "Fast. So ist es richtig:") };
    renderBuild(it);
    play(it.audio);
  }
  function noteScene(pid) { if (pid && S.scenes.indexOf(pid) < 0) S.scenes.push(pid); }
  function renderSceneLearn(it) {
    const rows = it.pids.map((pid) => {
      const x = PAIR[pid];
      return `<div class="sz-card">
        <div class="sz-line q"><span class="who">A</span><span class="txt" lang="${TL()}">${esc(x.q.vi)}</span>${speakBtn(szAudio(pid, "q"))}</div>${trHtml(x.q)}
        <div class="sz-de">${esc(x.q.de)}</div>${x.q.lit ? `<div class="fw-lit">wörtlich: ${esc(x.q.lit)}</div>` : ""}
        <div class="sz-line"><span class="who">B</span><span class="txt" lang="${TL()}">${esc(x.a.vi)}</span>${speakBtn(szAudio(pid, "a"))}</div>${trHtml(x.a)}
        <div class="sz-de">${esc(x.a.de)}</div>${x.a.lit ? `<div class="fw-lit">wörtlich: ${esc(x.a.lit)}</div>` : ""}
      </div>`;
    }).join("");
    const pk = packById(PACK_OF[it.pids[0]]);
    mount(`<div class="sz-learn"><div class="fw-kicker">${pk ? pk.emoji + " " + esc(pk.title) + " · " : ""}Neue Sätze – erst anhören</div>${rows}</div>`,
      `<button class="btn btn-primary" id="fw-next">Verstanden – jetzt üben</button>`);
    it.pids.forEach((pid) => markSeen("sc:" + pid));
    $("#fw-next").addEventListener("click", next);
  }
  function checkV18(it) {
    const pick = S.picked;
    const ok = pick === it.answer;
    score(it.scoreId, ok);
    if (!ok) S.mistakes.push(it);
    noteScene(it.pid);
    S.result = { ok, text: ok ? "Richtig! +5" : "Leider nicht. Richtig ist: " + it.answer };
    if (it.type === "hear") renderHear(it); else renderSceneCloze(it);
    play(it.audio);
  }
  function v18Full(it) {
    if (it.type === "hear" || it.type === "sclz" || it.type === "build") return { vi: it.vi, de: it.de, audio: it.audio };
    return null;
  }

  /* ---------- Schrift an Kacheln anpassen ---------- */
  function fitTiles() {
    const box = document.getElementById("fw-tiles");
    if (!box) return;
    const tiles = $$(".fw-tile", box);
    if (!tiles.length) return;
    const h = Math.min.apply(null, tiles.map((t) => t.clientHeight));
    const cap = box.classList.contains("sent") ? 48 : 76;
    let px = Math.max(22, Math.min(cap, Math.round(h * 0.36)));
    const min = 20;
    const over = () => tiles.some((t) => {
      const sp = t.querySelector(".fw-t");
      if (!sp) return false;
      const tr = t.querySelector(".ml-ttr");
      const trH = tr ? tr.offsetHeight : 0, trW = tr ? tr.scrollWidth : 0;
      return sp.offsetWidth > t.clientWidth - 16 || trW > t.clientWidth - 12 || sp.offsetHeight + trH > t.clientHeight - 8;
    });
    box.style.setProperty("--fw-fs", px + "px");
    while (px > min && over()) { px -= 2; box.style.setProperty("--fw-fs", px + "px"); }
  }
  window.addEventListener("resize", () => requestAnimationFrame(fitTiles));

  /* ---------- Sprachpaar ---------- */
  // Alte DE→VN-Erklärungen in der Menüsprache (Deutsch = Original)
  function legacyInUi() {
    const ui = (window.I18N && window.I18N.ui) || "de";
    const X = window.ML_EXPL;
    const k = { vi: 0, th: 1, es: 2, en: 3 }[ui];
    if (ui === "de" || k == null || !X) return LEGACY_D;
    const L = X.legacy || {}, W = X.why || {};
    return Object.assign({}, LEGACY_D, {
      cards: LEGACY_D.cards.map((c) => L[c.id] ? Object.assign({}, c, { func: L[c.id].func[k] || c.func, trap: L[c.id].trap[k] || c.trap }) : c),
      duels: (LEGACY_D.duels || []).map((d) => W[d.id] ? Object.assign({}, d, { why: W[d.id][k] || d.why }) : d)
    });
  }
  function applyPair() {
    const ML = window.ML;
    const fw = ML ? ML.buildFW() : null;
    if (fw) {
      D = fw; KEY = fw.key; WORD2CARD = fw.word2card || {}; SAY = fw.say || {}; NO_WORD_AUDIO = fw.noWordAudio || {};
      HEAR_SKIP = fw.hearSkip || {}; DEFAULT_SEL = fw.defaultSel || [];
    } else {
      D = legacyInUi(); KEY = "easytalk_fragewort_v1"; WORD2CARD = LEGACY_W2C; SAY = LEGACY_SAY; NO_WORD_AUDIO = LEGACY_NWA;
      HEAR_SKIP = LEGACY_HEAR_SKIP; DEFAULT_SEL = ["odau", "didau", "tudau"];
    }
    const sz = ML ? ML.buildScenes() : null;
    SZ = sz || LEGACY_SZ;
    indexCards(); indexScenes();
    st = defaultState();
    load();
    if (!st.sel.length && !localStorage.getItem(KEY)) st.sel = DEFAULT_SEL.slice();
    S = null;
  }
  applyPair();
  if (window.ML) window.ML.onChange(applyPair);
  if (window.I18N) window.I18N.onUi(() => { const keep = S; applyPair(); S = keep; });

  /* ---------- Export ---------- */
  window.FRAGEWORT = {
    renderHome, start, status, counts, dueList, weakList, markResult, markSeen, isDue,
    startToday, startHear, startScenes, todayPlan, sceneCounts, hearWordItems, hearMeanItems, sceneBuild, sceneCloze, sceneHear,
    get packs() { return SZ.packs; }, get pairs() { return PAIR; },
    get state() { return st; }, get session() { return S; },
    reset() { st = defaultState(); save(); },
    applyPair, get data() { return D; }, get key() { return KEY; },
    _begin(q, o) { begin(q, Object.assign({ ctx: "szenen", label: "Test" }, o || {})); }, // nur für Tests/Screenshots
    setWordState(id, r) { st.words[id] = Object.assign({ box: 0, due: dayStr(), ok: 0, bad: 0, seen: false, lastUp: "" }, r); save(); },
    pick(opt) { S.picked = opt; }, check, next, renderItem,
    audioJobs() {
      const jobs = [];
      D.cards.forEach((c) => {
        if (!NO_WORD_AUDIO[c.id]) jobs.push({ id: audioId("w", c.id), text: wordSay(c) });
        c.ex.forEach((e, i) => jobs.push({ id: audioId("e", c.id, i), text: e.vi }));
      });
      (D.cloze || []).forEach((it) => jobs.push({ id: audioId("s", it.id), text: fill(it.vi, it.answer) }));
      (D.answers || []).forEach((it) => jobs.push({ id: audioId("q", it.id), text: it.qvi + " " + it.vi }));
      (D.duels || []).forEach((it) => jobs.push({ id: audioId("s", it.id), text: it.kind === "sent" ? it.answer : fill(it.vi, it.answer) }));
      return jobs;
    },
    audioJobsV18() {
      // Szenen normal + langsam, Beispielsätze langsam (für „Hören“)
      const jobs = [];
      SZ.packs.forEach((p) => p.pairs.forEach((x) => {
        ["q", "a"].forEach((k) => { const id = szAudio(x.id, k); jobs.push({ id, text: x[k].vi, rate: "normal" }); jobs.push({ id, text: x[k].vi, rate: "slow" }); });
      }));
      D.cards.forEach((c) => c.ex.forEach((e, i) => { if (e.q || isQ(e.vi)) jobs.push({ id: audioId("e", c.id, i), text: e.vi, rate: "slow" }); }));
      return jobs;
    },
  };
})();
