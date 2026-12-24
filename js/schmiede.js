/* easy Talk v69 – ⌨️ Satz-Schmiede
   Der Satz steht in der Ausgangssprache (ML.src), der ganze Zielsatz (ML.tgt) wird getippt. Alle 20 Sprachpaare.
   Stufe 1: vorhandener Satz-Pool der App (sprintSentences des Sprachpaars: Lektionssätze, Szenen, Staffeln) mit vorhandenen MP3s.
   Stufe 2: Umform-Aufgaben aus der freigegebenen Grammatik-Werkstatt (js/grammatik_data.js, Typ „umformen“) mit deren MP3s.
   Auswertung: gemeinsamer Wortvergleich (js/satz_vergleich.js) – VN-Tonzeichen extra markiert, Alternativen „Auch richtig! Gemeint war: …“.
   Hilfen: VN-Tonzeichen-Leiste (Vokal antippen → á à ả ã ạ …, dazu ă â ê ô ơ ư đ), TH-Leiste (Töne, Vokale, Konsonanten).
   iPhone/iPad: Eingabe und Hilfsleiste bleiben über der Bildschirmtastatur (visualViewport → #app-Höhe, dazu Scrollen in den sichtbaren Bereich).
   Keine Hinweise auf die Lösung (keine Buchstaben-/Wortanzahl, kein vorgegebener Satzanfang, Lösungs-Audio erst nach dem Prüfen). */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const A = () => window.__satzbau || {};
  const ML = () => window.ML || null;
  const V = () => window.SATZ_VERGLEICH;
  const GU = () => window.GRAMMATIK_UI || null;
  const LANGS5 = ["vi", "th", "es", "de", "en"];
  const srcLang = () => { const s = (ML() && ML().src) || "de"; return LANGS5.indexOf(s) >= 0 ? s : "de"; };
  const tgtLang = () => { const t = (ML() && ML().tgt) || "vi"; return LANGS5.indexOf(t) >= 0 ? t : "vi"; };
  const uiLang = () => { const u = window.I18N && window.I18N.ui; return LANGS5.indexOf(u) >= 0 ? u : srcLang(); };
  const langName = (l) => (ML() && ML().langName) ? ML().langName(l, uiLang()) : l;
  const T = (s) => (window.I18N ? window.I18N.t(s) : s);
  const ROUND = 10;

  /* ---------- Audio ---------- */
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
  function stopAudio() { try { if (player) { player.pause(); player.currentTime = 0; } } catch (e) {} }

  /* ---------- Bestwerte ---------- */
  const BEST_KEY = "easytalk_schmiede_best_v1";
  function bestAll() { try { return JSON.parse(localStorage.getItem(BEST_KEY) || "{}") || {}; } catch (e) { return {}; } }
  const bestKey = (st) => srcLang() + ">" + tgtLang() + ":" + st;
  function bestOf(st) { return bestAll()[bestKey(st)] || null; }
  function saveBest(st, ok, total) {
    const b = bestAll(); const k = bestKey(st); const prev = b[k];
    b[k] = { ok: prev ? Math.max(prev.ok, ok) : ok, total, rounds: ((prev && prev.rounds) || 0) + 1 };
    try { localStorage.setItem(BEST_KEY, JSON.stringify(b)); } catch (e) {}
    return b[k];
  }

  /* ---------- Aufgaben ---------- */
  function germanOf(id) {
    const d = window.SATZBAU_DATA; if (!d) return "";
    const all = [].concat(d.sentences || [], d.buildSentences || [], d.photoSentences || [], d.sprintSentences || []);
    const hit = all.find((x) => x && x.id === id && x.de);
    return hit ? String(hit.de).trim() : "";
  }
  function rejected(s, text) {
    const F = window.SATZBAU_SENTENCE_FILTER;
    if (!F || !F.rejectReason) return false;
    let why = "";
    try { why = F.rejectReason(s); } catch (e) { why = ""; }
    if (why === "meta" || why === "mismatch") return true;
    const deTxt = srcLang() === "de" && tgtLang() === "vi" ? "" : germanOf(s.id);
    if (deTxt && tgtLang() === "vi") {
      try { why = F.rejectReason({ vi: text, de: deTxt }); } catch (e) { why = ""; }
      if (why === "meta" || why === "mismatch") return true;
    }
    return false;
  }
  let p1Cache = null, p1Key = "";
  function pool1() {
    const k = srcLang() + ">" + tgtLang();
    if (p1Cache && p1Key === k) return p1Cache;
    const a = A();
    const d = a.data || window.SATZBAU_DATA || {};
    const list = (d.sprintSentences && d.sprintSentences.length ? d.sprintSentences : d.sentences) || [];
    const out = []; const seen = new Set();
    const norm = (t) => V().normFull(t, tgtLang());
    list.forEach((s) => {
      if (!s || !s.id) return;
      const text = String(s.vi || "").trim(); const meaning = String(s.de || "").trim();
      if (!text || !meaning || text.length > 90) return;
      const key = norm(text);
      if (!key || seen.has(key)) return;
      const aid = s.audioId || s.id;
      if (a.audioFileExists && !a.audioFileExists(aid, "normal")) return;
      if (rejected(s, text)) return;
      seen.add(key);
      const ir = window.ITEM_RULES;
      const alts = (ir && ir.acceptedList ? ir.acceptedList(s) : []).filter((x) => norm(x) !== key);
      const au = a.audioUrl ? a.audioUrl(aid, "normal") : "";
      const slow = a.audioFileExists && a.audioFileExists(aid, "slow") ? a.audioUrl(aid, "slow") : "";
      out.push({ id: "s1:" + s.id, st: 1, text, alts, meaning, au, auSlow: slow && slow !== au ? slow : "", raw: s });
    });
    p1Cache = out; p1Key = k;
    return out;
  }
  function pool2() {
    const D = window.GRAMMATIK; if (!D) return [];
    const tgt = tgtLang(), src = srcLang();
    const trOf = (o) => (o ? (o[src] || o.de || o.en || "") : "");
    const out = [];
    D.themes.forEach((th) => {
      const TT = th.t[tgt]; if (!TT) return;
      TT.items.forEach((x) => {
        if (x.type !== "umformen") return;
        out.push({ id: "s2:" + x.id, st: 2, text: x.answer, alts: (x.accept || []).slice(), start: x.start,
          instr: trOf(D.instr[x.instr]), meaning: trOf(x.prompt), context: x.context ? trOf(x.context) : "",
          ctxLbl: trOf(D.ui && D.ui.context), theme: trOf(th.title), au: x.au || "", auSlow: "", raw: x,
          punct: GU() && GU().punctOnly ? GU().punctOnly(x, tgt) : false });
      });
    });
    return out;
  }
  function judge(it, typed) {
    const tgt = S ? S.tgt : tgtLang();
    if (it.punct && GU() && GU().judgeItem) {
      const v = GU().judgeItem(it.raw, typed, tgt);
      const tokens = V().wordDiff(typed, it.text, tgt);
      if (v.kind === "ok") return { status: "ok", alt: false, tokens };
      if (v.kind === "alt") return { status: "ok", alt: true, altText: typed, tokens };
      return { status: "bad", alt: false, tokens, punct: true };
    }
    return V().evaluate(typed, it.text, it.alts, tgt);
  }

  /* ---------- Bildschirm ---------- */
  let screen = null;
  function ensure() {
    if (screen) return screen;
    screen = document.getElementById("screen-schmiede");
    if (!screen) {
      screen = document.createElement("section");
      screen.className = "screen ext-screen";
      screen.id = "screen-schmiede";
      document.getElementById("app").appendChild(screen);
    }
    return screen;
  }
  function showOnly() {
    ensure();
    document.querySelectorAll("#app .screen").forEach((s) => s.classList.remove("on"));
    screen.classList.add("on");
  }
  function head(title, sub, backId) {
    const backIco = A().iconBack ? A().iconBack() : "←";
    const gearIco = A().iconGear ? A().iconGear() : "⚙";
    return '<div class="ext-head">' +
      '<button type="button" class="icon-btn" id="' + backId + '" aria-label="Zurück">' + backIco + "</button>" +
      '<div class="ext-title"><h2>' + esc(title) + "</h2>" + (sub ? '<div class="ext-sub">' + sub + "</div>" : "") + "</div>" +
      '<button type="button" class="icon-btn btn-settings" id="sm-gear" aria-label="Einstellungen">' + gearIco + "</button></div>";
  }
  function wireGear() {
    const g = $("#sm-gear", screen);
    if (g && A().renderSettings) g.addEventListener("click", () => { stopAudio(); const i = $("#sm-input", screen); if (i) i.blur(); A().renderSettings(); });
  }
  const TITLE = "⌨️ Satz-Schmiede";
  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }

  let S = null;

  /* ---------- Übersicht ---------- */
  function open() {
    S = null;
    stopAudio();
    renderMenu();
    if (!window.GRAMMATIK && GU() && GU().loadData) GU().loadData().then(() => { if (!S && screen && screen.classList.contains("on")) renderMenu(); }).catch(() => {});
  }
  function lvlCard(st, ico, title, sub, n) {
    const b = bestOf(st);
    const pct = b ? Math.round((b.ok / b.total) * 100) : 0;
    const dis = !n;
    return '<button type="button" class="sm-lvl" data-st="' + st + '"' + (dis ? " disabled" : "") + ">" +
      '<span class="sm-lvl-top"><span class="ico">' + ico + '</span><span class="sm-lvl-n">' + esc("Stufe " + st) + "</span></span>" +
      "<h3>" + esc(title) + "</h3>" +
      '<span class="sub">' + esc(sub) + "</span>" +
      '<span class="sm-lvl-prog"><span class="bar"><i style="width:' + pct + '%"></i></span>' +
      '<span class="lbl">' + esc(b ? "Bestwert " + b.ok + " / " + b.total : "Neu") + "</span></span></button>";
  }
  function renderMenu() {
    S = null;
    showOnly();
    const tgt = tgtLang(), src = srcLang();
    const n1 = pool1().length;
    const n2 = window.GRAMMATIK ? pool2().length : 0;
    const tips = ['<li>' + esc("Groß- und Kleinschreibung und Satzzeichen zählen nicht.") + "</li>",
      '<li>' + esc("Gültige Alternativen werden angenommen.") + "</li>"];
    if (tgt === "vi") tips.push('<li>' + esc("Fehlende Tonzeichen werden extra markiert.") + "</li>", '<li>' + esc("Tonzeichen-Hilfe: Vokal antippen, dann das Zeichen wählen.") + "</li>");
    if (tgt === "th") tips.push('<li>' + esc("Thai-Leiste: Töne, Vokale und Konsonanten zum Antippen.") + "</li>");
    screen.innerHTML = head(TITLE, '<span data-noi18n>' + esc(langName(src) + " → " + langName(tgt)) + "</span>", "sm-back") +
      '<div class="ext-body sm-menu-body">' +
      '<div class="ext-card sm-intro"><div class="ext-kicker">So geht’s</div>' +
      '<p class="sm-intro-txt">' + esc("Du siehst einen Satz in deiner Sprache und tippst den ganzen Satz in der Zielsprache.") + "</p>" +
      '<ul class="sm-tips">' + tips.join("") + "</ul></div>" +
      '<div class="sm-lvls">' +
      lvlCard(1, "⌨️", "Sätze übersetzen", n1 + " Sätze", n1) +
      lvlCard(2, "🔄", "Sätze umformen", window.GRAMMATIK ? n2 + " Aufgaben" : "Lädt …", n2) +
      "</div></div>";
    wireGear();
    $("#sm-back", screen).addEventListener("click", () => { stopAudio(); if (window.HOME) window.HOME.go("home"); });
    screen.querySelectorAll("[data-st]").forEach((b) => b.addEventListener("click", () => { if (!b.disabled) startRound(parseInt(b.dataset.st, 10)); }));
  }

  /* ---------- Runde ---------- */
  function startRound(st, onlyIds) {
    const pool = st === 2 ? pool2() : pool1();
    if (!pool.length) return renderMenu();
    const list = onlyIds ? pool.filter((x) => onlyIds.indexOf(x.id) >= 0) : shuffle(pool).slice(0, Math.min(ROUND, pool.length));
    S = { st, tgt: tgtLang(), src: srcLang(), list, i: 0, ok: 0, wrong: [], typed: "", res: null, vnBase: null, thTab: "v" };
    renderEx();
  }

  const VI_VAR = {
    a: "aáàảãạ", "ă": "ăắằẳẵặ", "â": "âấầẩẫậ", e: "eéèẻẽẹ", "ê": "êếềểễệ", i: "iíìỉĩị", o: "oóòỏõọ", "ô": "ôốồổỗộ", "ơ": "ơớờởỡợ",
    u: "uúùủũụ", "ư": "ưứừửữự", y: "yýỳỷỹỵ",
  };
  const VI_BASE = ["a", "ă", "â", "e", "ê", "i", "o", "ô", "ơ", "u", "ư", "y", "đ"];
  const TH_TABS = {
    t: { lbl: "Töne", keys: ["่", "้", "๊", "๋", "็", "์"] },
    v: { lbl: "Vokale", keys: ["ะ", "ั", "า", "ำ", "ิ", "ี", "ึ", "ื", "ุ", "ู", "เ", "แ", "โ", "ใ", "ไ"] },
    k: { lbl: "Konsonanten", keys: ["ก", "ข", "ค", "ง", "จ", "ช", "ซ", "ด", "ต", "ท", "น", "บ", "ป", "ผ", "พ", "ฟ", "ม", "ย", "ร", "ล", "ว", "ส", "ห", "อ"] },
  };
  const isMark = (ch) => /[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(ch);
  function kbHtml() {
    if (S.res) return "";
    if (S.tgt === "vi") {
      // Vokal antippen → die Zeile zeigt seine 6 Formen (ohne Ton + 5 Töne); ← führt zurück. So bleibt die Leiste höchstens 2 Zeilen hoch.
      const rows = S.vnBase && VI_VAR[S.vnBase]
        ? '<div class="sm-kb-row sm-kb-var" lang="vi"><button type="button" class="sm-key back" data-back="1" aria-label="Zurück">←</button>' +
          [...VI_VAR[S.vnBase]].map((c) => '<button type="button" class="sm-key var" data-ch="' + c + '">' + c + "</button>").join("") + "</div>"
        : '<div class="sm-kb-row sm-kb-base" lang="vi">' + VI_BASE.map((c) => '<button type="button" class="sm-key" ' + (c === "đ" ? 'data-ch="đ"' : 'data-base="' + c + '"') + ">" + c + "</button>").join("") + "</div>";
      return '<div class="sm-kb sm-kb-vi" id="sm-kb"><div class="sm-kb-lbl">Tonzeichen-Hilfe</div>' + rows + "</div>";
    }
    if (S.tgt === "th") {
      const tabs = Object.keys(TH_TABS).map((k) => '<button type="button" class="sm-kb-tab' + (S.thTab === k ? " on" : "") + '" data-tab="' + k + '">' + esc(TH_TABS[k].lbl) + "</button>").join("");
      const keys = TH_TABS[S.thTab].keys.map((c) => '<button type="button" class="sm-key th" data-ch="' + c + '">' + (isMark(c) ? "อ" + c : c) + "</button>").join("");
      return '<div class="sm-kb sm-kb-th" id="sm-kb"><div class="sm-kb-tabs">' + tabs + '</div><div class="sm-kb-row sm-kb-thkeys" lang="th">' + keys + "</div></div>";
    }
    return "";
  }
  function fbHtml(it) {
    const r = S.res; const tgt = S.tgt;
    const cls = r.status === "ok" ? "ok" : r.status === "tone" ? "tone" : "bad";
    const msg = r.skipped ? "So ist es richtig:" : r.status === "ok" ? (r.alt ? "✓ Auch richtig! Gemeint war:" : "✓ Richtig!") : r.status === "tone" ? "✗ Fast – achte auf die Tonzeichen. Richtig ist:" : "✗ So ist es richtig:";
    const diff = r.skipped || !r.tokens.length ? "" : '<div class="hd-diff sm-diff">' + r.tokens.map((tk) => {
      if (tk.kind === "ok") return '<span class="hd-tok ok"><span lang="' + tgt + '">' + esc(tk.exp) + "</span></span>";
      if (tk.kind === "tone") return '<span class="hd-tok tone"><span lang="' + tgt + '">' + esc(tk.exp) + "</span></span>";
      return '<span class="hd-tok bad"><span lang="' + tgt + '">' + esc(tk.exp) + "</span>" + (tk.got ? '<small><span>getippt:</span> <span lang="' + tgt + '">' + esc(tk.got) + "</span></small>" : "<small>fehlt</small>") + "</span>";
    }).join("") + "</div>";
    const legend = r.tokens && r.tokens.some((tk) => tk.kind === "tone") && !r.skipped ? '<div class="sm-legend"><span class="sm-dot"></span><span>Tonzeichen prüfen</span></div>' : "";
    return '<div class="ext-fb sm-fb ' + cls + (r.alt ? " alt" : "") + '" id="sm-fb"><div>' + esc(msg) + "</div>" + diff + legend +
      '<div class="big-ans" lang="' + tgt + '">' + esc(it.text) + "</div>" +
      '<div class="mean" lang="' + S.src + '" data-noi18n>' + esc(it.meaning) + "</div>" +
      '<div class="ext-audio-row"><button type="button" class="ext-play-slow" id="sm-play">🔊 Anhören</button>' +
      (it.auSlow ? '<button type="button" class="ext-play-slow" id="sm-slow">🐢 Langsam</button>' : "") + "</div></div>";
  }
  function renderEx() {
    if (!S) return renderMenu();
    if (S.i >= S.list.length) return renderDone();
    showOnly();
    const it = S.list[S.i]; const n = S.list.length; const tgt = S.tgt, src = S.src;
    const pct = Math.round((S.i / n) * 100);
    let task = "";
    if (it.st === 1) {
      task = '<div class="ext-kicker">' + esc("Übersetze und tippe") + "</div>" +
        '<div class="sm-src" lang="' + src + '" data-noi18n>' + esc(it.meaning) + "</div>" +
        '<div class="sm-to"><span>' + esc("Tippe den ganzen Satz auf") + '</span> <b data-noi18n>' + esc(langName(tgt)) + "</b></div>";
    } else {
      task = '<div class="ext-kicker">🔄 ' + esc("Satz umformen") + "</div>" +
        (it.context ? '<div class="gram-ctx"><span class="lbl" data-noi18n>' + esc(it.ctxLbl) + ':</span> <span data-noi18n lang="' + src + '">' + esc(it.context) + "</span></div>" : "") +
        '<div class="sm-instr" lang="' + src + '" data-noi18n>' + esc(it.instr) + "</div>" +
        '<div class="gram-start"><span class="lbl">Ausgangssatz</span><div class="sm-start" lang="' + tgt + '">' + esc(it.start) + "</div></div>" +
        '<div class="gram-mean"><span class="lbl">Gemeint:</span> <span lang="' + src + '" data-noi18n>' + esc(it.meaning) + "</span></div>";
    }
    const val = S.res ? S.typed : S.typed;
    screen.innerHTML = head(TITLE, esc("Aufgabe " + (S.i + 1) + " / " + n), "sm-x-back") +
      '<div class="ext-body sm-ex-body" id="sm-body">' +
      '<div class="ext-prog"><div class="bar"><i style="width:' + pct + '%"></i></div><span class="cnt">' + (S.i + 1) + " / " + n + "</span></div>" +
      '<div class="ext-card sm-card' + (S.res ? " checked" : "") + '">' + task +
      '<textarea class="hd-input sm-input" id="sm-input" rows="2" lang="' + tgt + '" placeholder="' + esc(T("Ganzen Satz tippen …")) + '" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" data-gramm="false"' + (S.res ? " readonly" : "") + ">" + esc(val) + "</textarea>" +
      kbHtml() + (S.res ? fbHtml(it) : "") + "</div></div>" +
      '<div class="ext-foot">' +
      (S.res
        ? '<button type="button" class="btn btn-cta" id="sm-next">' + (S.i + 1 < n ? "Weiter →" : "Ergebnis") + "</button>"
        : '<button type="button" class="btn btn-ghost" id="sm-skip">Lösung</button><button type="button" class="btn btn-cta" id="sm-check"' + (S.typed.trim() ? "" : " disabled") + ">Prüfen</button>") +
      "</div>";
    syncCompact();
    wireGear();
    wireEx(it);
    if (S.res) { const fb = $("#sm-fb", screen); if (fb && fb.scrollIntoView) try { fb.scrollIntoView({ block: "nearest" }); } catch (e) {} }
  }

  // Eingabe + Hilfsleiste über der Tastatur halten (#app folgt visualViewport, hier wird der Body passend gescrollt).
  // Kompakt, wenn wenig Höhe sichtbar ist (Bildschirmtastatur offen): kleinere Abstände, Eingabe einzeilig, Nebentexte aus.
  function syncCompact() {
    if (!screen) return;
    const vv = window.visualViewport; const h = vv ? vv.height : innerHeight;
    screen.classList.toggle("sm-compact", h < 600);
  }
  function ensureVisible() {
    if (!screen || !screen.classList.contains("on")) return;
    syncCompact();
    const body = $("#sm-body", screen), inp = $("#sm-input", screen);
    if (!body || !inp) return;
    const kb = $("#sm-kb", screen);
    const br = body.getBoundingClientRect();
    const ir = inp.getBoundingClientRect();
    const last = kb ? kb.getBoundingClientRect() : ir;
    const vv = window.visualViewport;
    const visBottom = Math.min(br.bottom, vv ? vv.offsetTop + vv.height : innerHeight);
    const need = last.bottom + 8 - visBottom;
    if (need > 0) body.scrollTop += Math.min(need, Math.max(0, ir.top - br.top - 4));
    const ir2 = inp.getBoundingClientRect();
    if (ir2.top < br.top) body.scrollTop -= (br.top - ir2.top + 4);
  }
  function scheduleVisible() { [30, 180, 420].forEach((t) => setTimeout(ensureVisible, t)); }
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", () => { syncCompact(); const i = screen && $("#sm-input", screen); if (i && document.activeElement === i) scheduleVisible(); });
  }
  window.addEventListener("resize", () => { syncCompact(); const i = screen && $("#sm-input", screen); if (i && document.activeElement === i) scheduleVisible(); });

  function insertChar(ch) {
    const inp = $("#sm-input", screen);
    if (!inp || inp.readOnly) return;
    const a = inp.selectionStart != null ? inp.selectionStart : inp.value.length;
    const b = inp.selectionEnd != null ? inp.selectionEnd : inp.value.length;
    try { inp.setRangeText(ch, a, b, "end"); } catch (e) { inp.value = inp.value.slice(0, a) + ch + inp.value.slice(b); }
    inp.dispatchEvent(new Event("input", { bubbles: true }));
    try { inp.focus({ preventScroll: true }); } catch (e) { inp.focus(); }
  }
  // Tasten der Hilfsleiste: Fokus im Eingabefeld behalten (sonst klappt auf iPhone/iPad die Tastatur zu).
  function bindKey(el, fn) {
    let touched = 0;
    el.addEventListener("pointerdown", (e) => e.preventDefault());
    el.addEventListener("mousedown", (e) => e.preventDefault());
    el.addEventListener("touchend", (e) => { e.preventDefault(); touched = Date.now(); fn(); }, { passive: false });
    el.addEventListener("click", (e) => { e.preventDefault(); if (Date.now() - touched < 700) return; fn(); });
  }
  function rerenderKb() {
    const old = $("#sm-kb", screen); if (!old) return;
    const tmp = document.createElement("div"); tmp.innerHTML = kbHtml();
    const nw = tmp.firstElementChild; if (!nw) return;
    old.replaceWith(nw); wireKb(); ensureVisible();
  }
  function wireKb() {
    const kb = $("#sm-kb", screen); if (!kb) return;
    kb.querySelectorAll("[data-ch]").forEach((b) => bindKey(b, () => { insertChar(b.dataset.ch); if (S.tgt === "vi" && S.vnBase) { S.vnBase = null; rerenderKb(); } }));
    kb.querySelectorAll("[data-base]").forEach((b) => bindKey(b, () => { S.vnBase = S.vnBase === b.dataset.base ? null : b.dataset.base; rerenderKb(); }));
    kb.querySelectorAll("[data-back]").forEach((b) => bindKey(b, () => { S.vnBase = null; rerenderKb(); }));
    kb.querySelectorAll("[data-tab]").forEach((b) => bindKey(b, () => { S.thTab = b.dataset.tab; rerenderKb(); }));
  }
  function wireEx(it) {
    $("#sm-x-back", screen).addEventListener("click", () => { stopAudio(); renderMenu(); });
    const inp = $("#sm-input", screen);
    if (inp && !S.res) {
      inp.addEventListener("input", () => { S.typed = inp.value; const ck = $("#sm-check", screen); if (ck) ck.disabled = !inp.value.trim(); });
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); const ck = $("#sm-check", screen); if (ck && !ck.disabled) ck.click(); } });
      inp.addEventListener("focus", scheduleVisible);
    }
    wireKb();
    const ck = $("#sm-check", screen);
    if (ck) ck.addEventListener("click", () => { if (!ck.disabled) check(it, false); });
    const sk = $("#sm-skip", screen);
    if (sk) sk.addEventListener("click", () => check(it, true));
    const pl = $("#sm-play", screen); if (pl) pl.addEventListener("click", () => playUrl(it.au));
    const sl = $("#sm-slow", screen); if (sl) sl.addEventListener("click", () => playUrl(it.auSlow));
    const nx = $("#sm-next", screen);
    if (nx) nx.addEventListener("click", () => { stopAudio(); S.i++; S.typed = ""; S.res = null; S.vnBase = null; renderEx(); });
  }
  function check(it, skipped) {
    const inp = $("#sm-input", screen);
    if (inp) { S.typed = inp.value; inp.blur(); }
    const r = skipped ? { status: "bad", alt: false, tokens: [], skipped: true } : judge(it, S.typed);
    S.res = r;
    if (r.status === "ok") S.ok++;
    else recordMiss(it);
    playUrl(it.au);
    renderEx();
  }
  function recordMiss(it) {
    S.wrong.push(it);
    if (!window.MEINE_FEHLER) return;
    const prompt = it.st === 2 ? it.instr + " " + it.start + " (" + it.meaning + ")" : it.meaning;
    window.MEINE_FEHLER.recordWrong({
      id: "schm:" + S.src + ">" + S.tgt + ":" + it.id,
      game: "⌨️ " + T("Satz-Schmiede") + " · " + T("Stufe " + it.st),
      prompt, answer: it.text, meaning: it.meaning, audioUrl: it.au,
    });
  }

  /* ---------- Ergebnis ---------- */
  function renderDone() {
    stopAudio();
    showOnly();
    const n = S.list.length, ok = S.ok, tgt = S.tgt;
    const best = saveBest(S.st, ok, n);
    const wrongHtml = S.wrong.length
      ? '<div class="ext-card gram-wrong-list"><div class="ext-kicker">Deine Fehler</div>' + S.wrong.map((x) =>
        '<div class="gram-wrong-row"><div class="s" lang="' + tgt + '">' + esc(x.text) + '</div><div class="m" lang="' + S.src + '" data-noi18n>' + esc(x.meaning) + "</div></div>").join("") + "</div>"
      : "";
    const st = S.st;
    screen.innerHTML = head(TITLE, esc("Stufe " + st) + " · " + esc("Runde beendet"), "sm-d-back") +
      '<div class="ext-body sm-done-body"><div class="ext-card ext-done">' +
      '<div class="ico">' + (ok === n ? "🎉" : "⌨️") + "</div>" +
      '<div class="score">' + ok + " / " + n + "</div>" +
      '<div class="gram-done-best">' + esc("Bestwert " + best.ok + " / " + best.total) + "</div>" +
      '<p class="ext-lead">' + (ok === n ? "Super – alles richtig!" : "Fehler wurden unter „Meine Fehler“ gespeichert.") + "</p>" +
      "</div>" + wrongHtml + "</div>" +
      '<div class="ext-foot">' +
      '<button type="button" class="btn btn-ghost" id="sm-d-list">Alle Stufen</button>' +
      '<button type="button" class="btn btn-cta" id="sm-again">↻ Neue Runde</button></div>';
    wireGear();
    $("#sm-d-back", screen).addEventListener("click", renderMenu);
    $("#sm-d-list", screen).addEventListener("click", renderMenu);
    $("#sm-again", screen).addEventListener("click", () => startRound(st));
  }

  window.SCHMIEDE = {
    open, renderMenu, startRound, pool1, pool2, judge, ensureVisible, insertChar,
    state: () => S,
    homeStatus() { const b1 = bestOf(1), b2 = bestOf(2); if (!b1 && !b2) return "2 Stufen"; return [b1 ? "★ " + b1.ok + " / " + b1.total : "", b2 ? "★ " + b2.ok + " / " + b2.total : ""].filter(Boolean).join(" · "); },
  };
})();
