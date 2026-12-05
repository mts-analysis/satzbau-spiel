/* easy Talk – Fragewörter-Trainer V1.7 (Vietnamesisch für Deutschsprachige)
   Auswahl → Lernen → Üben (Lückentext, Antwort → Fragewort, Duell, Karten, Mix)
   Fortschritt pro Wort mit Leitner-Kästen, nur auf diesem Gerät (localStorage). */
(function () {
  "use strict";
  const D = window.FRAGEWORT_DATA;
  const KEY = "easytalk_fragewort_v1";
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
  const WORD2CARD = { "ai": "ai", "của ai": "cuaai", "gì": "gi", "nào": "nao", "ở đâu": "odau", "đi đâu": "didau", "từ đâu": "tudau",
    "khi nào": "khinao", "bao giờ": "baogio", "mấy giờ": "maygio", "bao lâu": "baolau", "tại sao": "taisao", "để làm gì": "delamgi",
    "mấy": "may", "bao nhiêu": "baonhieu", "bao xa": "baoxa", "thế nào": "thenao", "không": "cokhong", "chưa": "chua", "phải không": "phaikhong" };
  const SAY = { clnao: "cái nào, con nào, quyển nào", clmay: "mấy cái, mấy con", chua: "chưa", a: "ạ", tuoi: "bao nhiêu tuổi, mấy tuổi",
    gi: "gì, cái gì", taisao: "tại sao, vì sao, sao", thenao: "thế nào, như thế nào" };
  const NO_WORD_AUDIO = { cokhong: 1, indob: 1, indwort: 1 };
  function wordSay(c) { return SAY[c.id] || c.w; }
  function wordBtn(c) { return NO_WORD_AUDIO[c.id] ? "" : speakBtn(audioId("w", c.id)); }
  const CARD = {};
  (D.cards || []).forEach((c) => { CARD[c.id] = c; });
  const GROUP_OF = {};
  (D.groups || []).forEach((g) => g.cards.forEach((id) => { GROUP_OF[id] = g.id; }));

  let st = { words: {}, sel: ["odau", "didau", "tudau"], mode: "mix", learnFirst: true };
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
  function audioId(kind, a, b) { return "fw-" + kind + "-" + a + (b != null ? "-" + b : ""); }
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
    const c = counts();
    const due = dueList(), weak = weakList();
    const sel = st.sel;
    root.innerHTML = `
      <div class="topbar">
        <img class="logo" src="${window.SATZBAU_LOGO || "assets/logo.png"}" alt="easy Talk">
        <div class="brand-spacer"></div>
        <div class="flags">${A.flagSVGs()}</div>
        <button class="icon-btn btn-settings" id="btn-settings" aria-label="Einstellungen" title="Einstellungen">${A.iconGear()}</button>
      </div>
      <div class="hero fw-hero">
        <h1>Fragewörter</h1>
        <p>Wähl die Wörter, die du üben willst. Neue Wörter lernst du zuerst mit Beispielen, danach übst du nur deine Auswahl.</p>
      </div>
      <div class="panel">
        <div class="section-label">Sprache</div>
        <div class="group-switch lang-switch" id="lang-switch">
          <button type="button" data-lang="vi" class="on">🇻🇳 Vietnamesisch</button>
          <button type="button" data-lang="es">🇪🇸 Spanisch</button>
        </div>
      </div>
      <div class="panel">
        <div class="section-label">Bereich</div>
        <div class="group-switch group-3" id="group-switch">
          <button type="button" data-group="vokabel">Vokabeln</button>
          <button type="button" data-group="satzbau">Satzbau</button>
          <button type="button" data-group="frage" class="on">Fragen</button>
        </div>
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
      <div class="foot-note">easy Talk · V1.7 · Fragewörter Vietnamesisch (Hà Nội) · Fortschritt bleibt auf diesem Gerät</div>`;

    $("#btn-settings").addEventListener("click", () => A.renderSettings());
    $("#lang-switch").addEventListener("click", (e) => {
      const b = e.target.closest("[data-lang]");
      if (!b || b.dataset.lang === "vi") return;
      A.setGroup("vokabel");
      A.setLang("es");
    });
    $("#group-switch").addEventListener("click", (e) => {
      const b = e.target.closest("[data-group]");
      if (!b || b.dataset.group === "frage") return;
      A.setGroup(b.dataset.group);
      A.renderStart();
    });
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
      return `<button type="button" class="fw-chip${on ? " on" : ""}" data-word="${id}" aria-pressed="${on}"><b class="dot ${s}" title="${STATUS_LABEL[s]}"></b><span class="vn" lang="vi">${esc(c.w)}</span><small>${esc(c.de)}</small></button>`;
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
    S = { sel, mode, label, queue, index: 0, picked: null, result: null, flipped: false, right: 0, total: 0, gained: 0, mistakes: [], done: false };
    A.clearTimer && A.clearTimer();
    renderItem();
  }
  function current() { return S && S.queue[S.index]; }

  /* ---------- Spielansicht ---------- */
  function modeTitle(it) {
    if (!it) return "Fragewörter";
    return { learn: "Lernen", flash: "Karten", cloze: "Lückentext", answer: "Antwort → Frage", duel: "Duell" }[it.type] || "Fragewörter";
  }
  function topHtml(it) {
    const A = api();
    const stats = A.stats;
    const qs = S.queue.filter((x) => x.type !== "learn").length || S.queue.length;
    const doneQ = S.queue.slice(0, S.index).filter((x) => x.type !== "learn").length;
    const allLearn = S.queue.every((x) => x.type === "learn");
    const progT = allLearn ? S.queue.length : qs;
    const doneN = allLearn ? S.index + 1 : Math.min(doneQ + (S.result || (it && it.type === "flash" && S.flipped) ? 1 : 0), qs);
    const progN = allLearn ? S.index + 1 : Math.min(doneQ + (it && it.type !== "learn" ? 1 : 0), qs);
    return `<div class="game-top">
        <button class="icon-btn" id="g-back" aria-label="Zurück">${A.iconBack ? A.iconBack() : "←"}</button>
        <div class="game-meta"><div class="where">Fragewörter · ${esc(S.label)}</div><h2>${esc(S.done ? "Geschafft!" : modeTitle(it))}</h2></div>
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
    $("#g-back").addEventListener("click", () => { S = null; renderHome(); });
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
    return renderQuiz(it);
  }
  function next() {
    S.index += 1; S.picked = null; S.result = null; S.flipped = false;
    renderItem();
  }

  function learnCardHtml(c) {
    const exs = c.ex.map((e, i) => `<div class="fw-ex">
        <div class="fw-ex-vi" lang="vi">${esc(e.vi)}</div>${speakBtn(audioId("e", c.id, i))}
        <div class="fw-ex-de" lang="de">${esc(e.de)}</div>
        ${e.lit ? `<div class="fw-lit">wörtlich: ${esc(e.lit)}</div>` : ""}
      </div>`).join("");
    const contr = (c.contrast || []).map((k) => `<span class="fw-contrast"><b lang="vi">${esc(k.w)}</b> = ${esc(k.de)}</span>`).join("");
    return `<div class="fw-learn">
      <div class="fw-word-row"><div class="fw-word" lang="vi">${esc(c.w)}</div>${wordBtn(c)}</div>
      ${c.alts && c.alts.length ? `<div class="fw-alts">auch: <span lang="vi">${c.alts.map(esc).join(" · ")}</span></div>` : ""}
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
          <div class="fw-word-row"><div class="fw-word" lang="vi">${esc(c.w)}</div>${wordBtn(c)}</div>
          ${c.alts && c.alts.length ? `<div class="fw-alts">auch: <span lang="vi">${c.alts.map(esc).join(" · ")}</span></div>` : ""}
          <div class="fw-ex"><div class="fw-ex-vi" lang="vi">${esc(ex.vi)}</div>${speakBtn(audioId("e", c.id, 0))}<div class="fw-ex-de">${esc(ex.de)}</div>${ex.lit ? `<div class="fw-lit">wörtlich: ${esc(ex.lit)}</div>` : ""}</div>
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
        <div class="fw-de-big" lang="de">${esc(it.de)}</div>
        ${it.lit ? `<div class="fw-lit">wörtlich: ${esc(it.lit)}</div>` : ""}
        <div class="fw-vi-gap" lang="vi">${gapSentence(it.vi, res ? res.shown : null, res ? (res.ok ? "ok" : "bad") : "")}</div>
      </div>`;
    } else if (it.type === "answer") {
      prompt = `<div class="fw-prompt">
        <div class="fw-kicker">Welche Frage passt zur Antwort?</div>
        <div class="fw-qa${res ? " res" : ""}">
          <div class="fw-q"><span class="who">A</span>${res ? `<span class="txt" lang="vi">${markWord(it.qvi, it.answer)}</span>${speakBtn(audioId("q", it.id))}` : `<span class="txt"><span class="fw-gap q" aria-label="Frage"></span>?</span>`}</div>
          ${res ? `<div class="fw-q-de">${esc(it.qde)}</div>${it.qlit ? `<div class="fw-lit">wörtlich: ${esc(it.qlit)}</div>` : ""}` : ""}
          <div class="fw-a"><span class="who">B</span><span class="txt" lang="vi">${esc(it.vi)}</span></div>
          <div class="fw-a-de">${esc(it.de)}</div>
        </div>
      </div>`;
    } else {
      const pairTxt = it.label || it.pair.map((id) => CARD[id].w).join(" ⚔️ ");
      prompt = `<div class="fw-prompt">
        <div class="fw-kicker">Duell · <span lang="vi">${esc(pairTxt)}</span></div>
        <div class="fw-de-big" lang="de">${esc(it.de)}</div>
        ${it.lit ? `<div class="fw-lit">wörtlich: ${esc(it.lit)}</div>` : ""}
        ${it.kind === "sent" ? "" : `<div class="fw-vi-gap" lang="vi">${gapSentence(it.vi, res ? res.shown : null, res ? (res.ok ? "ok" : "bad") : "")}</div>`}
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
      return `<button type="button" class="fw-tile${cls}" data-opt="${esc(o)}" lang="vi"${res ? " disabled" : ""}><span class="fw-t">${esc(o)}</span></button>`;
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
    const words = S.sel.map((id) => {
      const s = status(id);
      return `<li><b class="dot ${s}"></b><span class="vn" lang="vi">${esc(CARD[id].w)}</span><small>${esc(CARD[id].de)}</small><em class="st ${s}">${STATUS_LABEL[s]}</em></li>`;
    }).join("");
    const miss = S.mistakes.filter((m) => m.type !== "flash").map((m) => {
      const f = fullSentence(m);
      return `<li><span lang="vi">${esc(f.vi)}</span>${speakBtn(f.audio)}<small>${esc(f.de)}</small></li>`;
    }).join("");
    const onlyLearn = S.total === 0;
    const html = `<div class="fw-done">
        <h3>${onlyLearn ? "Alle Karten angesehen" : S.right + " von " + S.total + " richtig"}</h3>
        ${onlyLearn ? `<p>Die Wörter stehen jetzt auf „am Lernen“. Üb sie gleich im Mix.</p>` : `<p>+${S.gained} Punkte</p>`}
        <div class="section-label">Deine Wörter</div>
        <ul class="fw-wordlist">${words}</ul>
        ${miss ? `<div class="section-label">Fehler zum Merken</div><ul class="fw-misslist">${miss}</ul>` : ""}
      </div>`;
    const hasMiss = S.mistakes.length > 0;
    const actions = `${hasMiss ? `<button class="btn btn-primary" id="fw-redo">Fehler üben</button>` : `<button class="btn btn-primary" id="fw-again">${onlyLearn ? "Jetzt üben" : "Nochmal"}</button>`}<button class="btn btn-ghost" id="fw-home">Auswahl</button>`;
    mount(html, actions);
    const redo = $("#fw-redo");
    if (redo) redo.addEventListener("click", () => {
      const q = shuffle(S.mistakes);
      S = Object.assign(S, { queue: q, index: 0, picked: null, result: null, flipped: false, right: 0, total: 0, gained: 0, mistakes: [], done: false, label: "Fehler üben" });
      renderItem();
    });
    const again = $("#fw-again");
    if (again) again.addEventListener("click", () => start(S.sel, onlyLearn ? "mix" : S.mode, S.label));
    $("#fw-home").addEventListener("click", () => { S = null; renderHome(); });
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
      return sp.offsetWidth > t.clientWidth - 16 || sp.offsetHeight > t.clientHeight - 8;
    });
    box.style.setProperty("--fw-fs", px + "px");
    while (px > min && over()) { px -= 2; box.style.setProperty("--fw-fs", px + "px"); }
  }
  window.addEventListener("resize", () => requestAnimationFrame(fitTiles));

  /* ---------- Export ---------- */
  window.FRAGEWORT = {
    renderHome, start, status, counts, dueList, weakList, markResult, markSeen,
    get state() { return st; }, get session() { return S; },
    reset() { st = { words: {}, sel: ["odau", "didau", "tudau"], mode: "mix", learnFirst: true }; save(); },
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
  };
})();
