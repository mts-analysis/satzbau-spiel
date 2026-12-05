/* easy Talk – Startseite V1.8: „Heute üben“ + 6 Kacheln, Untermenüs Sätze / Wortgruppen / Hören / Szenen.
   Eigener Speicher easytalk_home_v1 (letzte Auswahl, Szenen-Pakete, Tagesserie). Alte Stände bleiben unberührt. */
(function () {
  "use strict";
  const BASE_KEY = "easytalk_home_v1";
  const ML = window.ML || null;
  // Auswahl & Pakete je Sprachpaar (DE→VN behält den alten Schlüssel), Tagesserie gilt für alle Paare
  let KEY = ML ? ML.storeKey(BASE_KEY) : BASE_KEY;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const A = () => window.__satzbau;
  const FW = () => window.FRAGEWORT;
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function freshH() {
    return {
      satz: { mode: "satz", level: "leicht", topic: "alle", label: "" },
      wort: { game: "zuordnen", level: "leicht", label: "" },
      hear: { kind: "word" },
      packs: ["markt", "grab", "arzt"],
      days: { last: "", streak: 0 },
    };
  }
  let H = freshH();
  function loadH() {
    H = freshH();
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const o = JSON.parse(raw) || {};
        ["satz", "wort", "hear", "days"].forEach((k) => { if (o[k]) H[k] = Object.assign(H[k], o[k]); });
        if (Array.isArray(o.packs)) H.packs = o.packs;
      }
      if (KEY !== BASE_KEY) {
        const b = JSON.parse(localStorage.getItem(BASE_KEY) || "null");
        if (b && b.days) H.days = Object.assign(H.days, b.days);
      }
    } catch (e) {}
  }
  loadH();
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(H));
      if (KEY !== BASE_KEY) {
        const b = JSON.parse(localStorage.getItem(BASE_KEY) || "null") || freshH();
        b.days = H.days;
        localStorage.setItem(BASE_KEY, JSON.stringify(b));
      }
    } catch (e) {}
  }
  let view = "home";
  let szEdit = false;

  function dayStr(d) {
    const x = d || new Date();
    const m = x.getMonth() + 1, dd = x.getDate();
    return x.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (dd < 10 ? "0" : "") + dd;
  }
  function yesterday() { const d = new Date(); d.setDate(d.getDate() - 1); return dayStr(d); }
  function streak() {
    if (H.days.last === dayStr() || H.days.last === yesterday()) return H.days.streak || 0;
    return 0;
  }
  function markPracticed() {
    const t = dayStr();
    if (H.days.last === t) return;
    H.days.streak = H.days.last === yesterday() ? (H.days.streak || 0) + 1 : 1;
    H.days.last = t;
    save();
  }
  function isEs() { return A().isEs(); }
  function langData() { return A().data || (isEs() ? (window.SATZBAU_ES || window.SATZBAU_DATA) : window.SATZBAU_DATA); }
  function satzModes() { const D = langData(); return SATZ_MODES.filter((m) => m.id !== "regel" || (D.ruleGaps || []).length); }

  const SATZ_MODES = [
    { id: "satz", title: "Sätze bauen", ico: "🧩", sub: "Wörter in die Satzzone ziehen" },
    { id: "sprint", title: "Kopf-Sprint", ico: "🧠", sub: "Im Kopf bilden, dann prüfen" },
    { id: "bilde", title: "Bilde den Satz", ico: "↔️", sub: "Deutsch vorgegeben, Bausteine ordnen" },
    { id: "regel", title: "Regel-Lücke", ico: "✍️", sub: "Was kommt hier rein?" },
    { id: "foto", title: "Satz zum Foto", ico: "📷", sub: "Satz zum Bild bauen" },
  ];
  const LEVELS = [{ id: "leicht", name: "Leicht" }, { id: "mittel", name: "Mittel" }, { id: "schwer", name: "Schwer" }];
  const WORD_GAMES = [
    { id: "zuordnen", title: "Zuordnen", ico: "🔗", sub: "Deutsche Bedeutung → passende Übersetzung" },
    { id: "memory", title: "Memory", ico: "🃏", sub: "Karten umdrehen, Paare finden" },
  ];
  const WORD_LEVEL_TXT = {
    zuordnen: { leicht: "Wörter & kurze Phrasen · 6 Antworten", mittel: "Kurze Sätze · 8 Antworten", schwer: "Längere Sätze · 10 Antworten · Zeit" },
    memory: { leicht: "4 Paare · Wörter", mittel: "6 Paare · kurze Sätze", schwer: "8 Paare · längere Sätze · Zeit" },
  };

  /* ---------- Sprachpaar-Wähler: „Ich spreche / Ich lerne“ ---------- */
  const NATIVE = { de: "Deutsch", vi: "Tiếng Việt", th: "ภาษาไทย", es: "Español", en: "English" };
  const SHORT = { de: "DE", vi: "VN", th: "TH", es: "ES", en: "EN" };
  function flagHtml(l) { return `<span class="flag" aria-hidden="true">${ML.flag(l)}</span>`; }
  function pairPill() {
    const p = ML.pair;
    return `<button type="button" class="hm-pair" id="hm-pair" aria-haspopup="dialog" aria-label="Sprachen wählen">
      ${flagHtml(p.src)}<span class="code">${SHORT[p.src]}</span><span class="arr" aria-hidden="true">→</span>${flagHtml(p.tgt)}<span class="code">${SHORT[p.tgt]}</span><span class="caret" aria-hidden="true">▾</span></button>`;
  }
  function openPairSheet() {
    closePairSheet();
    const el = document.createElement("div");
    el.className = "ml-sheet-wrap";
    el.id = "ml-sheet";
    const row = (side) => {
      const p = ML.pair;
      return ML.ORDER.map((l) => {
        const on = p[side] === l;
        const dis = side === "tgt" && p.src === l;
        return `<button type="button" class="ml-flag${on ? " on" : ""}" data-side="${side}" data-l="${l}"${dis ? " disabled" : ""} aria-pressed="${on}">
          ${flagHtml(l)}<span class="nm" lang="${l}" data-noi18n>${esc(NATIVE[l])}</span></button>`;
      }).join("");
    };
    const uiRow = () => window.I18N.LANGS.map((l) => `<button type="button" class="ml-flag${window.I18N.ui === l ? " on" : ""}" data-ui="${l}" aria-pressed="${window.I18N.ui === l}">
          ${flagHtml(l)}<span class="nm" lang="${l}" data-noi18n>${esc(NATIVE[l])}</span></button>`).join("");
    const draw = () => {
      el.innerHTML = `<div class="ml-sheet" role="dialog" aria-modal="true" aria-label="Sprachen">
        <div class="ml-sheet-head"><h2>Sprachen</h2><button type="button" class="icon-btn" id="ml-close" aria-label="Schließen">✕</button></div>
        <div class="ml-lab">Ich spreche</div><div class="ml-row">${row("src")}</div>
        <div class="ml-lab">Ich lerne</div><div class="ml-row">${row("tgt")}</div>
        ${window.I18N ? `<div class="ml-lab">🌐 Menüsprache</div><div class="ml-row ml-ui">${uiRow()}</div>` : ""}
        <p class="ml-note">Die Menüsprache startet wie „Ich spreche“ und lässt sich hier frei wählen. Jedes Sprachpaar hat seinen eigenen Fortschritt.</p>
        <button type="button" class="btn btn-cta" id="ml-done">Fertig</button></div>`;
    };
    draw();
    document.body.appendChild(el);
    el.addEventListener("click", (e) => {
      if (e.target === el || e.target.closest("#ml-close") || e.target.closest("#ml-done")) return closePairSheet();
      const u = e.target.closest("[data-ui]");
      if (u) { window.I18N.setUi(u.dataset.ui); draw(); render(); return; }
      const b = e.target.closest(".ml-flag");
      if (!b || b.disabled) return;
      const p = ML.pair;
      if (b.dataset.side === "src") ML.setPair(b.dataset.l, p.tgt === b.dataset.l ? p.src : p.tgt);
      else ML.setPair(p.src, b.dataset.l);
      draw();
    });
  }
  function pairHint() {
    try {
      if ($("#hm-pair") && !localStorage.getItem("easytalk_hint_pair_v1")) {
        const h = document.createElement("div");
        h.className = "ml-hint"; h.textContent = "Sprachen & Menüsprache hier";
        $("#hm-pair").parentNode.appendChild(h);
        localStorage.setItem("easytalk_hint_pair_v1", "1");
        setTimeout(() => h.remove(), 7000);
      }
    } catch (e) {}
  }
  function closePairSheet() { const el = document.getElementById("ml-sheet"); if (el) el.remove(); }
  function onPair() {
    KEY = ML.storeKey(BASE_KEY);
    loadH();
    view = "home";
    setTimeout(() => { if (!document.getElementById("screen-game") || !document.getElementById("screen-game").classList.contains("on")) render(); }, 0);
  }
  if (ML) ML.onChange(onPair);

  function langSwitch() {
    if (ML) return pairPill();
    const vi = !isEs();
    const fVN = `<span class="flag" aria-hidden="true"><svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="20" fill="#DA251D"/><polygon fill="#FF0" points="14,4.2 15.7,9.4 21.2,9.4 16.7,12.6 18.4,17.8 14,14.6 9.6,17.8 11.3,12.6 6.8,9.4 12.3,9.4"/></svg></span>`;
    const fES = `<span class="flag" aria-hidden="true"><svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="20" fill="#AA151B"/><rect y="6.66" width="28" height="6.68" fill="#F1BF00"/></svg></span>`;
    return `<div class="hm-lang" id="hm-lang" role="group" aria-label="Sprache">
      <button type="button" data-lang="vi" class="${vi ? "on" : ""}" aria-pressed="${vi}">${fVN}VN</button>
      <button type="button" data-lang="es" class="${vi ? "" : "on"}" aria-pressed="${!vi}">${fES}ES</button></div>`;
  }
  function gearBtn(id) { return `<button class="icon-btn btn-settings" id="${id || "btn-settings"}" aria-label="Einstellungen" title="Einstellungen">${A().iconGear()}</button>`; }
  function subHead(where, title) {
    return `<div class="hm-head"><button class="icon-btn" id="hm-back" aria-label="Zur Startseite" title="Zur Startseite">←</button>
      <div class="game-meta"><div class="where">${esc(where)}</div><h2>${esc(title)}</h2></div>${gearBtn()}</div>`;
  }
  function tile(o) {
    return `<button type="button" class="hm-tile${o.on ? " on" : ""}${o.off ? " off" : ""}${o.cls ? " " + o.cls : ""}" ${o.attr || ""}>
      ${o.badge ? `<span class="hm-badge${o.badgeCls ? " " + o.badgeCls : ""}">${esc(o.badge)}</span>` : ""}${o.on && o.tick ? `<span class="tick">✓</span>` : ""}
      <span class="ico">${o.ico}</span><h3>${esc(o.title)}</h3>${o.vn ? `<p class="vn" lang="vi">${esc(o.vn)}</p>` : ""}${o.sub ? `<p class="sub">${esc(o.sub)}</p>` : ""}
      ${o.st ? `<span class="st${o.stCls ? " " + o.stCls : ""}">${esc(o.st)}</span>` : ""}</button>`;
  }
  function finish(cls) {
    const root = $("#screen-start");
    root.className = "screen on is-home " + (cls || "");
    const a = A();
    a.clearTimer && a.clearTimer();
    a.show("start");
    const g = document.getElementById("screen-game");
    if (g) g.classList.remove("is-fw");
    const gear = $("#btn-settings", root);
    if (gear) gear.addEventListener("click", () => a.renderSettings());
    const back = $("#hm-back", root);
    if (back) back.addEventListener("click", () => go("home"));
  }

  /* ---------- Startseite ---------- */
  function planText() {
    const P = FW().todayPlan(H.packs);
    const parts = [];
    if (P.rev.length) parts.push(P.rev.length + (P.rev.length === 1 ? " Wiederholung" : " Wiederholungen"));
    if (P.neu.length) parts.push(P.neu.length + (P.neu.length === 1 ? " neues Wort" : " neue"));
    parts.push("1 Hören");
    if (P.scene) parts.push("1 Szene");
    return parts.join(" · ");
  }
  function renderHome() {
    const root = $("#screen-start");
    const fw = FW();
    const c = fw.counts();
    const total = c.neu + c.lernen + c.sitzt;
    const due = fw.dueList().length;
    const sk = streak();
    const stats = A().stats;
    const szDue = fw.packs.reduce((n, p) => n + fw.sceneCounts(p.id).due, 0);
    const hearN = fw.state.sel.reduce((n, id) => n + fw.hearWordItems(id).length + fw.hearMeanItems(id).length, 0);
    const es = false;
    const vnOnly = {};
    const tiles = [
      tile({ attr: 'data-go="satz"', ico: "🧩", title: "Sätze", sub: "Sätze bauen & prüfen", st: H.satz.label ? "zuletzt: " + H.satz.label : "5 Spielarten" }),
      tile(Object.assign({ attr: 'data-go="fragen"', ico: "❓", title: "Fragen", sub: "Fragewörter üben" },
        es ? vnOnly : { st: due ? due + " fällig" : (c.sitzt ? c.sitzt + " von " + total + " sitzen" : total + " Wörter") })),
      tile(Object.assign({ attr: 'data-go="hoeren"', ico: "👂", title: "Hören", sub: "Fragen hören und erkennen" },
        es ? vnOnly : { badge: "neu", st: hearN ? hearN + " Hör-Sätze" : "Wörter wählen" })),
      tile(Object.assign({ attr: 'data-go="szenen"', ico: "🎬", title: "Szenen", sub: "Alltag in kurzen Packs" },
        es ? vnOnly : { badge: "neu", st: fw.packs.length + " Pakete" + (szDue ? " · " + szDue + " fällig" : "") })),
      tile({ attr: 'data-go="wort"', ico: "📚", title: "Wortgruppen", sub: "Vokabeln nach Thema", st: H.wort.label ? "zuletzt: " + H.wort.label : "Zuordnen · Memory" }),
      tile({ attr: 'data-go="sprechen"', ico: "🎤", title: "Sprechen", sub: "Selbst laut sprechen", badge: "bald", badgeCls: "muted", off: true, st: "kommt bald" }),
      tile({ attr: 'data-go="unterwegs"', ico: "🎧", title: "Unterwegs hören", badge: "neu", cls: "hm-wide", st: "MP3 · Pausen zum Nachsprechen" }),
    ].join("");
    const pct = es ? 0 : (total ? Math.round((c.sitzt / total) * 100) : 0);
    root.innerHTML = `
      <div class="hm-top">
        <img class="logo" src="${window.SATZBAU_LOGO || "assets/logo.png"}" alt="easy Talk">
        ${langSwitch()}
        ${gearBtn()}
      </div>
      <div class="hm-cta">
        <div class="hm-meta">
          <div class="hm-streak">${sk ? "🔥 " + sk + (sk === 1 ? " Tag" : " Tage") : "🔥 Heute starten"}</div>
          <div class="hm-prog">${es
            ? `<span>⭐ ${stats.points} Punkte</span>`
            : `<span>${c.sitzt} von ${total} Fragewörtern sitzen</span><div class="bar"><i style="width:${pct}%"></i></div>`}</div>
        </div>
        <button type="button" class="hm-go" id="hm-today">
          <span class="ttl">Heute üben (5 Min)</span>
          <span class="sub">${esc(planText())}</span>
        </button>
      </div>
      <div class="hm-grid hm-seven" id="hm-grid">${tiles}</div>`;
    if ($("#hm-pair")) { $("#hm-pair").addEventListener("click", openPairSheet); pairHint(); }
    else $("#hm-lang").addEventListener("click", (e) => {
      const b = e.target.closest("[data-lang]");
      if (!b || b.dataset.lang === A().settings.lang) return;
      A().setLang(b.dataset.lang);
    });
    $("#hm-today").addEventListener("click", startToday);
    $("#hm-grid").addEventListener("click", (e) => {
      const b = e.target.closest("[data-go]");
      if (!b) return;
      const t = b.dataset.go;
      if (t === "unterwegs") { if (window.HOEREN) window.HOEREN.open(); return; }
      if (t === "sprechen") return A().toast("„Sprechen“ kommt in einem der nächsten Updates.");
      if (t === "fragen") { A().pick.group = "frage"; A().pick.mode = "frage"; }
      go(t);
    });
    finish("hm-start");
  }
  function startToday() {
    FW().startToday(H.packs);
  }

  /* ---------- Sätze ---------- */
  function satzTopics() {
    const D = langData();
    const out = [{ id: "alle", title: "Alle" }];
    (D.topics || []).forEach((t) => {
      const n = (D.sentences || []).filter((s) => s.topic === t.id || s.set === t.id).length;
      if (n >= 5) out.push({ id: t.id, title: t.title });
    });
    return out;
  }
  function renderSatz() {
    const root = $("#screen-start");
    const s = H.satz;
    const MODES = satzModes();
    if (!MODES.some((m) => m.id === s.mode)) s.mode = "satz";
    const tiles = MODES.map((m) => tile({ attr: `data-mode="${m.id}"`, ico: m.ico, title: m.title, sub: m.sub, on: s.mode === m.id, tick: true }))
      .concat([tile({ attr: 'data-to="wort"', ico: "📚", title: "Vokabeln", sub: "Zu den Wortgruppen", cls: "link" })]).join("");
    const topics = s.mode === "satz" ? satzTopics() : [];
    if (topics.length && !topics.some((t) => t.id === s.topic)) s.topic = "alle";
    const modeTitle = SATZ_MODES.find((m) => m.id === s.mode).title;
    root.innerHTML = `${subHead("Sätze", "Spielart wählen")}
      <div class="hm-grid hm-sub" id="hm-modes">${tiles}</div>
      <div class="hm-opts">
        ${topics.length > 1 ? `<div class="hm-seg" id="hm-topic" role="group" aria-label="Thema">${topics.map((t) => `<button type="button" data-topic="${t.id}" class="${s.topic === t.id ? "on" : ""}">${esc(t.title)}</button>`).join("")}</div>` : ""}
        <div class="hm-seg" id="hm-level" role="group" aria-label="Schwierigkeit">${LEVELS.map((l) => `<button type="button" data-level="${l.id}" class="${s.level === l.id ? "on" : ""}">${l.name}</button>`).join("")}</div>
      </div>
      <div class="hm-bar"><button class="btn btn-cta" id="hm-start">Start · ${esc(modeTitle)}</button></div>`;
    $("#hm-modes").addEventListener("click", (e) => {
      const to = e.target.closest("[data-to]");
      if (to) return go(to.dataset.to);
      const b = e.target.closest("[data-mode]");
      if (!b) return;
      s.mode = b.dataset.mode; save(); renderSatz();
    });
    const tp = $("#hm-topic");
    if (tp) tp.addEventListener("click", (e) => { const b = e.target.closest("[data-topic]"); if (b) { s.topic = b.dataset.topic; save(); renderSatz(); } });
    $("#hm-level").addEventListener("click", (e) => { const b = e.target.closest("[data-level]"); if (b) { s.level = b.dataset.level; save(); renderSatz(); } });
    $("#hm-start").addEventListener("click", () => {
      const p = A().pick;
      p.group = "satzbau"; p.mode = s.mode; p.level = s.level; p.staffel = "alle";
      p.topic = s.mode === "satz" ? s.topic : "alle";
      const tl = topics.find((t) => t.id === s.topic);
      s.label = modeTitle + (s.mode === "satz" && tl && tl.id !== "alle" ? " · " + tl.title : "");
      save();
      A().startFromPick();
    });
    finish("hm-subview");
  }

  /* ---------- Wortgruppen ---------- */
  function renderWort() {
    const root = $("#screen-start");
    const w = H.wort;
    const n = (A().allVocabItems() || []).length;
    const games = WORD_GAMES.map((g) => tile({ attr: `data-game="${g.id}"`, ico: g.ico, title: g.title, sub: g.sub, on: w.game === g.id, tick: true })).join("");
    const lv = LEVELS.map((l) => `<button type="button" class="hm-lvl${w.level === l.id ? " on" : ""}" data-level="${l.id}"><b>${l.name}</b><small>${esc(WORD_LEVEL_TXT[w.game][l.id])}</small></button>`).join("");
    const gTitle = WORD_GAMES.find((g) => g.id === w.game).title;
    root.innerHTML = `${subHead("Wortgruppen", "Vokabeln üben")}
      <p class="hm-note">${n} Wörter und Phrasen aus allen Themen${ML && !(ML.src === "de" && ML.tgt === "vi") ? " (" + esc(!window.I18N || window.I18N.ui === "de" ? ML.langName(ML.tgt, "de") : "Vietnamesisch") + ")" : isEs() ? " (Spanisch)" : ""}</p>
      <div class="hm-grid hm-two" id="hm-games">${games}</div>
      <div class="hm-lvls" id="hm-level">${lv}</div>
      <div class="hm-bar"><button class="btn btn-cta" id="hm-start">Start · ${esc(gTitle)}</button></div>`;
    $("#hm-games").addEventListener("click", (e) => { const b = e.target.closest("[data-game]"); if (b) { w.game = b.dataset.game; save(); renderWort(); } });
    $("#hm-level").addEventListener("click", (e) => { const b = e.target.closest("[data-level]"); if (b) { w.level = b.dataset.level; save(); renderWort(); } });
    $("#hm-start").addEventListener("click", () => {
      const p = A().pick;
      p.group = "vokabel"; p.mode = "vokabel"; p.vocabGame = w.game; p.level = w.level; p.topic = "alle";
      w.label = gTitle + " · " + LEVELS.find((l) => l.id === w.level).name;
      save();
      A().startFromPick();
    });
    finish("hm-subview");
  }

  /* ---------- Hören ---------- */
  function renderHoeren() {
    const root = $("#screen-start");
    const fw = FW();
    const sel = fw.state.sel;
    const nWord = sel.reduce((n, id) => n + fw.hearWordItems(id).length, 0);
    const nMean = sel.reduce((n, id) => n + fw.hearMeanItems(id).length, 0);
    const packs = H.packs.filter((p) => fw.packs.some((x) => x.id === p));
    const nScene = packs.reduce((n, p) => n + fw.sceneCounts(p).n, 0);
    const k = H.hear.kind;
    const tiles = [
      tile({ attr: 'data-kind="word"', ico: "🔎", title: "Fragewort erkennen", sub: "Satz hören, Fragewort antippen", st: nWord + " Hör-Sätze", on: k === "word", tick: true }),
      tile({ attr: 'data-kind="mean"', ico: "💡", title: "Bedeutung erkennen", sub: "Satz hören, deutsche Bedeutung wählen", st: nMean + " Hör-Sätze", on: k === "mean", tick: true }),
      tile({ attr: 'data-kind="scene"', ico: "🎬", title: "Szenen hören", sub: "Alltagsfragen aus deinen Paketen", st: nScene + " Sätze", on: k === "scene", tick: true }),
    ].join("");
    const selTxt = k === "scene"
      ? (packs.length ? packs.map((p) => fw.packs.find((x) => x.id === p).title).join(", ") : "keine Pakete")
      : (sel.length ? sel.length + (sel.length === 1 ? " Fragewort" : " Fragewörter") + " gewählt" : "keine Wörter gewählt");
    root.innerHTML = `${subHead("Hören", "Fragen hören und erkennen")}
      <div class="hm-pick"><div class="row"><div><div class="lab">${k === "scene" ? "Deine Pakete" : "Deine Auswahl"}</div><div class="hm-pick-txt">${esc(selTxt)}</div></div>
        <button type="button" class="hm-edit" id="hm-edit">Auswahl ändern</button></div></div>
      <div class="hm-grid hm-three" id="hm-kinds">${tiles}</div>
      <p class="hm-note">🔊 Nochmal und 🐢 Langsam gibt es bei jeder Aufgabe.</p>
      <div class="hm-bar"><button class="btn btn-cta" id="hm-start">Start · 8 Hör-Aufgaben</button></div>`;
    $("#hm-kinds").addEventListener("click", (e) => { const b = e.target.closest("[data-kind]"); if (b) { H.hear.kind = b.dataset.kind; save(); renderHoeren(); } });
    $("#hm-edit").addEventListener("click", () => {
      if (k === "scene") { szEdit = true; go("szenen"); }
      else { A().pick.group = "frage"; A().pick.mode = "frage"; go("fragen"); }
    });
    $("#hm-start").addEventListener("click", () => fw.startHear(k, packs));
    finish("hm-subview");
  }

  /* ---------- Szenen ---------- */
  function renderSzenen() {
    const root = $("#screen-start");
    const fw = FW();
    H.packs = H.packs.filter((p) => fw.packs.some((x) => x.id === p));
    const tiles = fw.packs.map((p) => {
      const c = fw.sceneCounts(p.id);
      const on = H.packs.indexOf(p.id) >= 0;
      const st = c.n + " Sätze" + (c.due ? " · " + c.due + " fällig" : (c.sitzt ? " · " + c.sitzt + " sitzen" : ""));
      return tile({ attr: `data-pack="${p.id}"`, ico: p.emoji, title: p.title, vn: p.vi, st, on, tick: true });
    }).join("");
    const chips = fw.packs.filter((p) => H.packs.indexOf(p.id) >= 0).map((p) => `<span class="hm-chip">${esc(p.title)}</span>`).join("") || `<span class="hm-chip off">noch keins gewählt</span>`;
    root.innerHTML = `${subHead("Alltag", "Szenen")}
      <div class="hm-pick${szEdit ? " edit" : ""}">
        <div class="row"><div class="lab">${szEdit ? "Pakete an- oder abwählen" : "Für „Heute üben“"}</div>
          <button type="button" class="hm-edit" id="hm-edit">${szEdit ? "Fertig" : "Auswahl ändern"}</button></div>
        <div class="chips">${chips}</div>
      </div>
      <div class="hm-grid hm-sz${szEdit ? " editing" : ""}" id="hm-packs">${tiles}</div>
      <div class="hm-bar"><button class="btn btn-cta" id="hm-start"${H.packs.length ? "" : " disabled"}>${szEdit ? "Fertig" : (H.packs.length ? "Auswahl üben · " + H.packs.length + (H.packs.length === 1 ? " Paket" : " Pakete") : "Erst Pakete wählen")}</button></div>`;
    $("#hm-edit").addEventListener("click", () => { szEdit = !szEdit; renderSzenen(); });
    $("#hm-packs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-pack]");
      if (!b) return;
      const id = b.dataset.pack;
      if (!szEdit) return fw.startScenes([id]);
      const i = H.packs.indexOf(id);
      if (i >= 0) H.packs.splice(i, 1); else H.packs.push(id);
      save(); renderSzenen();
    });
    $("#hm-start").addEventListener("click", () => {
      if (szEdit) { szEdit = false; return renderSzenen(); }
      fw.startScenes(H.packs.slice());
    });
    finish("hm-subview");
  }

  /* ---------- Navigation ---------- */
  function go(v) {
    view = v || "home";
    if (view !== "szenen") szEdit = false;
    if (view !== "fragen" && A().pick.group === "frage") { A().pick.group = "satzbau"; A().pick.mode = H.satz.mode || "satz"; }
    render();
  }
  function render() {
    const root = $("#screen-start");
    if (view === "fragen" || view === "classic") {
      root.className = "screen on";
      if (view === "fragen") return FW().renderHome();
      return A().renderClassic();
    }
    if (view === "satz") return renderSatz();
    if (view === "wort") return renderWort();
    if (view === "hoeren") return renderHoeren();
    if (view === "szenen") return renderSzenen();
    view = "home";
    return renderHome();
  }
  function onGroup(g) {
    if (g === "frage") view = "fragen";
    else if (view === "fragen") view = g === "vokabel" ? "wort" : "satz";
  }

  window.HOME = {
    render, go, onGroup, markPracticed, streak, openPairSheet, closePairSheet,
    get view() { return view; }, set view(v) { view = v; },
    get state() { return H; },
    setPacks(p) { H.packs = (p || []).slice(); save(); },
    setEdit(on) { szEdit = !!on; },
  };
})();
