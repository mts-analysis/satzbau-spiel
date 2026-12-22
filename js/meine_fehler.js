/* easy Talk v61 – Meine Fehler (Leitner-Wiederholung aus allen Spielen, nur im Gerätespeicher) */
(function () {
  "use strict";
  const BASE_KEY = "easytalk_fehler_v1";
  const BOX_DAYS = [0, 1, 3, 7, 14, 30];
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const A = () => window.__satzbau || {};
  const ML = () => window.ML || null;
  const srcLang = () => (ML() && ML().src) || "de";
  const tgtLang = () => (ML() && ML().tgt) || "vi";

  function storeKey() {
    return ML() && ML().storeKey ? ML().storeKey(BASE_KEY) : BASE_KEY;
  }
  function dayStr(d) {
    const x = d || new Date();
    const m = x.getMonth() + 1, dd = x.getDate();
    return x.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (dd < 10 ? "0" : "") + dd;
  }
  function addDays(n) {
    const d = new Date();
    d.setDate(d.getDate() + (n || 0));
    return dayStr(d);
  }

  function load() {
    try {
      const raw = localStorage.getItem(storeKey());
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === "object" && parsed.items) return parsed;
    } catch (e) {}
    return { items: {} };
  }
  function save(db) {
    try { localStorage.setItem(storeKey(), JSON.stringify(db)); } catch (e) {}
  }

  // Ein einziges iOS-sicheres Audio-Element (play() direkt im Klick, kein a.load())
  let player = null;
  function playUrl(url) {
    if (!url) return;
    try {
      if (!player) { player = new Audio(); player.playsInline = true; player.preload = "auto"; }
      player.pause();
      if (player.getAttribute("src") !== url) player.setAttribute("src", url);
      player.currentTime = 0;
      const p = player.play();
      if (p && p.catch) p.catch(() => {});
    } catch (e) {}
  }
  function playItem(it) {
    if (!it) return;
    if (it.audioUrl) return playUrl(it.audioUrl);
    if (it.audioId && A().playAudio) return A().playAudio(it.audioId, "normal");
  }

  function recordWrong(item) {
    if (!item || !item.id || !item.answer) return;
    const db = load();
    const prev = db.items[item.id];
    const today = dayStr();
    db.items[item.id] = {
      id: String(item.id),
      game: String(item.game || "Übung"),
      prompt: String(item.prompt || ""),
      answer: String(item.answer || ""),
      meaning: String(item.meaning || ""),
      audioUrl: item.audioUrl || "",
      audioId: item.audioId || "",
      options: Array.isArray(item.options) && item.options.length >= 2 ? item.options.slice(0, 6) : null,
      box: 1,
      due: today,
      ok: prev ? (prev.ok || 0) : 0,
      bad: (prev ? (prev.bad || 0) : 0) + 1,
      lastWrong: today,
    };
    save(db);
  }

  function recordRight(id) {
    if (!id) return;
    const db = load();
    const r = db.items[id];
    if (!r) return;
    const today = dayStr();
    r.ok = (r.ok || 0) + 1;
    r.box = Math.min(5, (r.box || 1) + 1);
    r.due = addDays(BOX_DAYS[r.box] || 30);
    r.lastRight = today;
    save(db);
  }

  function allItems() {
    return Object.values(load().items || {});
  }
  function dueItems() {
    const t = dayStr();
    return allItems()
      .filter((x) => (x.box || 1) < 5 && (!x.due || x.due <= t))
      .sort((a, b) => (a.box - b.box) || ((b.bad || 0) - (a.bad || 0)));
  }
  function activeItems() {
    return allItems()
      .filter((x) => (x.box || 1) < 5)
      .sort((a, b) => (a.box - b.box) || ((b.bad || 0) - (a.bad || 0)));
  }
  function clearMastered() {
    const db = load();
    Object.keys(db.items).forEach((k) => { if ((db.items[k].box || 1) >= 5) delete db.items[k]; });
    save(db);
  }

  let screen = null;
  function ensure() {
    if (screen) return screen;
    screen = document.getElementById("screen-fehler");
    if (!screen) {
      screen = document.createElement("section");
      screen.className = "screen ext-screen";
      screen.id = "screen-fehler";
      document.getElementById("app").appendChild(screen);
    }
    return screen;
  }
  function showOnly() {
    ensure();
    document.querySelectorAll("#app .screen").forEach((s) => s.classList.remove("on"));
    screen.classList.add("on");
  }
  const TITLE = () => { const u = (window.I18N && window.I18N.ui) || 'de'; const t = {"de": "🔁 Meine Fehler", "vi": "🔁 Lỗi của tôi", "th": "🔁 ข้อผิดพลาดของฉัน", "es": "🔁 Mis errores", "en": "🔁 My mistakes"}; return t[u] || t.de; };
  const PRACTICE = () => { const u = (window.I18N && window.I18N.ui) || 'de'; const t = {"de": "Üben", "vi": "Luyện tập", "th": "ฝึก", "es": "Practicar", "en": "Practice"}; return t[u] || t.de; };
  function stopAudio() { try { if (player) { player.pause(); player.currentTime = 0; } } catch (e) {} }
  function head(title, sub, backId) {
    const backIco = A().iconBack ? A().iconBack() : "←";
    const gearIco = A().iconGear ? A().iconGear() : "⚙";
    return '<div class="ext-head">' +
      '<button type="button" class="icon-btn" id="' + backId + '" aria-label="Zurück">' + backIco + "</button>" +
      '<div class="ext-title"><h2>' + esc(title) + "</h2>" + (sub ? '<div class="ext-sub">' + esc(sub) + "</div>" : "") + "</div>" +
      '<button type="button" class="icon-btn btn-settings" id="mf-gear" aria-label="Einstellungen">' + gearIco + "</button></div>";
  }
  function wireGear() {
    const g = $("#mf-gear", screen);
    if (g && A().renderSettings) g.addEventListener("click", () => A().renderSettings());
  }
  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }

  let S = null;

  function renderOverview() {
    S = null;
    showOnly();
    const all = allItems();
    const due = dueItems();
    const active = activeItems();
    const mastered = all.length - active.length;
    const boxes = [0, 0, 0, 0, 0];
    all.forEach((x) => { const b = Math.max(1, Math.min(5, x.box || 1)); boxes[b - 1]++; });

    const boxHtml = '<div class="mf-boxes">' + boxes.map((n, i) =>
      '<div class="mf-box"><b>' + n + "</b><small>Fach " + (i + 1) + "</small></div>"
    ).join("") + "</div>";

    let body = "";
    if (!all.length) {
      body = '<div class="ext-card ext-done"><div class="ico">✨</div><h3>Noch keine Fehler gesammelt</h3>' +
        '<p class="ext-lead">Sobald du in einem Spiel etwas falsch hast, landet es automatisch hier – nach dem Leitner-System zum gezielten Wiederholen.</p></div>';
    } else {
      body = '<div class="ext-card">' +
        '<div class="ext-kicker">Leitner-Fächer · Nur auf diesem Gerät</div>' +
        '<div class="ext-prompt">' + (due.length ? due.length + (due.length === 1 ? " Fehler fällig" : " Fehler fällig") : "Alles für heute erledigt!") + "</div>" +
        '<p class="ext-lead">Offen: ' + active.length + " · Sitzt (Fach 5): " + mastered + ". Richtig → ein Fach weiter, falsch → zurück in Fach 1.</p>" +
        boxHtml + "</div>";
      if (active.length) {
        const preview = active.slice(0, 6).map((x) =>
          '<div style="display:flex;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid var(--line);font-size:15px">' +
          '<span style="font-weight:750;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(x.answer) + "</span>" +
          '<span style="color:var(--muted);font-weight:700;flex-shrink:0">Fach ' + (x.box || 1) + " · " + esc(x.game) + "</span></div>"
        ).join("");
        body += '<div class="ext-card"><div class="ext-kicker">Nächste Einträge</div>' + preview + "</div>";
      }
    }

    const canDue = due.length > 0;
    const canAny = active.length > 0;
    const foot = canDue
      ? '<button type="button" class="btn btn-cta" id="mf-start-due">Jetzt üben (' + Math.min(10, due.length) + ")</button>"
      : (canAny
        ? '<button type="button" class="btn btn-cta" id="mf-start-all">Alle offenen üben (' + Math.min(10, active.length) + ")</button>"
        : '<button type="button" class="btn btn-cta" id="mf-home-btn">Zur Startseite</button>');
    const extraBtn = mastered > 0 ? '<button type="button" class="btn btn-ghost" id="mf-clean">Gelöste entfernen</button>' : "";

    screen.innerHTML = head(TITLE(), all.length + " gespeichert", "mf-back") +
      '<div class="ext-body">' + body + "</div>" +
      '<div class="ext-foot">' + extraBtn + foot + "</div>";
    wireGear();
    $("#mf-back", screen).addEventListener("click", () => { stopAudio(); if (window.HOME) window.HOME.go("home"); });
    const hb = $("#mf-home-btn", screen);
    if (hb) hb.addEventListener("click", () => { if (window.HOME) window.HOME.go("home"); });
    const sd = $("#mf-start-due", screen);
    if (sd) sd.addEventListener("click", () => startSession(due.slice(0, 10)));
    const sa = $("#mf-start-all", screen);
    if (sa) sa.addEventListener("click", () => startSession(active.slice(0, 10)));
    const cl = $("#mf-clean", screen);
    if (cl) cl.addEventListener("click", () => { clearMastered(); renderOverview(); });
  }

  function startSession(list) {
    if (!list.length) return renderOverview();
    S = { list, i: 0, ok: 0, picked: null, checked: false, revealed: false, opts: null };
    renderCard();
  }

  function renderCard() {
    if (!S || S.i >= S.list.length) return renderDone();
    showOnly();
    const it = S.list[S.i];
    const pct = Math.round((S.i / S.list.length) * 100);
    const hasAudio = !!(it.audioUrl || it.audioId);
    const isChoice = Array.isArray(it.options) && it.options.length >= 2;
    if (isChoice && !S.opts) S.opts = shuffle(it.options);

    let mainHtml = '<div class="ext-card">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
      '<span class="mf-tag">' + esc(it.game) + ' · Fach ' + (it.box || 1) + "</span>" +
      (hasAudio ? '<button type="button" class="ext-play-slow" id="mf-play" style="min-height:42px;padding:6px 14px">🔊 Anhören</button>' : "") +
      "</div>" +
      '<div class="ext-prompt">' + esc(it.prompt || "Hör genau hin und wähle die richtige Antwort") + "</div>";

    if (isChoice) {
      mainHtml += '<div class="dlg-opts">' + S.opts.map((opt, idx) => {
        let cls = "";
        if (S.checked) {
          if (opt === it.answer) cls = " ok";
          else if (S.picked === idx) cls = " bad";
        } else if (S.picked === idx) cls = " sel";
        return '<button type="button" class="dlg-opt' + cls + '" data-mf-opt="' + idx + '">' + esc(opt) + "</button>";
      }).join("") + "</div>";
      if (S.checked) {
        const right = S.opts[S.picked] === it.answer;
        mainHtml += '<div class="ext-fb ' + (right ? "ok" : "bad") + '">' +
          '<div>' + (right ? "✓ Richtig! Ein Fach weiter." : "✗ Leider falsch – bleibt in Fach 1.") + "</div>" +
          '<div class="big-ans">' + esc(it.answer) + "</div>" +
          (it.meaning ? '<div class="mean">' + esc(it.meaning) + "</div>" : "") + "</div>";
      }
    } else {
      if (S.revealed) {
        mainHtml += '<div class="ext-fb ok">' +
          '<div class="ext-kicker">Lösung</div>' +
          '<div class="big-ans" lang="' + tgtLang() + '">' + esc(it.answer) + "</div>" +
          (it.meaning ? '<div class="mean">' + esc(it.meaning) + "</div>" : "") + "</div>";
      } else {
        mainHtml += '<p class="ext-lead">Bilde die Antwort im Kopf und decke dann die Lösung auf.</p>';
      }
    }
    mainHtml += "</div>";

    let foot = "";
    if (isChoice) {
      foot = S.checked
        ? '<button type="button" class="btn btn-cta" id="mf-next">Weiter →</button>'
        : '<button type="button" class="btn btn-cta" id="mf-check"' + (S.picked == null ? " disabled" : "") + ">Prüfen</button>";
    } else {
      foot = S.revealed
        ? '<button type="button" class="btn btn-ghost" id="mf-again">✗ Nochmal</button><button type="button" class="btn btn-cta" id="mf-knew">✓ Gewusst</button>'
        : '<button type="button" class="btn btn-cta" id="mf-reveal">Lösung zeigen</button>';
    }

    screen.innerHTML = head(TITLE(), (S.i + 1) + " / " + S.list.length, "mf-q-back") +
      '<div class="ext-body"><div class="ext-prog"><div class="bar"><i style="width:' + pct + '%"></i></div><span class="cnt">' + (S.i + 1) + " / " + S.list.length + "</span></div>" +
      mainHtml + "</div>" +
      '<div class="ext-foot">' + foot + "</div>";
    wireGear();
    $("#mf-q-back", screen).addEventListener("click", () => { stopAudio(); (renderOverview)(); });
    const pb = $("#mf-play", screen);
    if (pb) pb.addEventListener("click", () => playItem(it));

    if (isChoice) {
      screen.querySelectorAll("[data-mf-opt]").forEach((b) => b.addEventListener("click", () => {
        if (S.checked) return;
        S.picked = parseInt(b.dataset.mfOpt, 10);
        renderCard();
      }));
      const ck = $("#mf-check", screen);
      if (ck) ck.addEventListener("click", () => {
        if (S.picked == null) return;
        S.checked = true;
        const right = S.opts[S.picked] === it.answer;
        if (right) { S.ok++; recordRight(it.id); } else { recordWrong(it); }
        playItem(it);
        renderCard();
      });
      const nx = $("#mf-next", screen);
      if (nx) nx.addEventListener("click", () => { S.i++; S.picked = null; S.checked = false; S.opts = null; renderCard(); });
    } else {
      const rv = $("#mf-reveal", screen);
      if (rv) rv.addEventListener("click", () => { S.revealed = true; playItem(it); renderCard(); });
      const kn = $("#mf-knew", screen);
      if (kn) kn.addEventListener("click", () => { S.ok++; recordRight(it.id); S.i++; S.revealed = false; renderCard(); });
      const ag = $("#mf-again", screen);
      if (ag) ag.addEventListener("click", () => { recordWrong(it); S.i++; S.revealed = false; renderCard(); });
    }
  }

  function renderDone() {
    showOnly();
    const total = S ? S.list.length : 0;
    const ok = S ? S.ok : 0;
    screen.innerHTML = head(TITLE(), "Runde fertig", "mf-d-back") +
      '<div class="ext-body"><div class="ext-card ext-done">' +
      '<div class="ico">' + (ok === total ? "🎉" : "💪") + "</div>" +
      '<div class="score">' + ok + " / " + total + "</div>" +
      '<p class="ext-lead">Richtige Einträge sind ein Leitner-Fach weiter gewandert. Falsche bleiben in Fach 1 für die nächste Runde.</p></div></div>' +
      '<div class="ext-foot"><button type="button" class="btn btn-ghost" id="mf-to-ov">Übersicht</button><button type="button" class="btn btn-cta" id="mf-to-home">Startseite</button></div>';
    wireGear();
    $("#mf-d-back", screen).addEventListener("click", () => { stopAudio(); (renderOverview)(); });
    $("#mf-to-ov", screen).addEventListener("click", renderOverview);
    $("#mf-to-home", screen).addEventListener("click", () => { stopAudio(); if (window.HOME) window.HOME.go("home"); });
  }

  window.MEINE_FEHLER = {
    open: renderOverview,
    recordWrong,
    recordRight,
    dueCount: () => dueItems().length,
    activeCount: () => activeItems().length,
    totalCount: () => allItems().length,
  };
})();
