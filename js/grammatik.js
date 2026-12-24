/* easy Talk v68 – 📖 Grammatik-Werkstatt
   12 Themen je Zielsprache (vi, th, es, de, en) · alle 20 Sprachpaare (Ausgangssprache = ML.src, Zielsprache = ML.tgt).
   Ablauf: Themenübersicht (12 Karten mit Fortschritt) → Erklärkarte (2 Beispiele, Audio normal/langsam) → Runde mit 10 von 15 Aufgaben
   (Lücke · Umformen · Fehler A · Fehler B · Reihenfolge) → Ergebnis mit Bestwert und Fehlerliste (Fehler gehen an „Meine Fehler“).
   Regeln: keine Hinweise auf die Lösung (erste Kachel klein, keine Feldanzahl, Lösungs-Audio erst nach dem Prüfen),
   gültige Alternativen werden mit „Auch richtig! Gemeint war: …“ angenommen. Daten: js/grammatik_data.js (wird beim Öffnen nachgeladen). */
(function () {
  "use strict";
  const DATA_URL = "js/grammatik_data.js?v=68";
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const A = () => window.__satzbau || {};
  const ML = () => window.ML || null;
  const LANGS5 = ["vi", "th", "es", "de", "en"];
  const srcLang = () => { const s = (ML() && ML().src) || "de"; return LANGS5.indexOf(s) >= 0 ? s : "de"; };
  const tgtLang = () => { const t = (ML() && ML().tgt) || "vi"; return LANGS5.indexOf(t) >= 0 ? t : "vi"; };
  const langName = (l) => (ML() && ML().langName) ? ML().langName(l, srcLang()) : l;
  const G = () => window.GRAMMATIK || null;
  const trOf = (o) => { if (!o) return ""; const s = srcLang(); return o[s] || o.de || o.en || ""; };
  const ROUND = 10;

  /* ---------- Daten nachladen ---------- */
  let loading = null;
  function loadData() {
    if (G()) return Promise.resolve(G());
    if (loading) return loading;
    loading = new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = DATA_URL; s.async = true;
      s.onload = () => (G() ? res(G()) : rej(new Error("GRAMMATIK fehlt")));
      s.onerror = () => { loading = null; rej(new Error("Laden fehlgeschlagen")); };
      document.head.appendChild(s);
    });
    return loading;
  }

  /* ---------- Audio (ein iOS-sicheres Element) ---------- */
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

  /* ---------- Bildschirm ---------- */
  let screen = null;
  function ensure() {
    if (screen) return screen;
    screen = document.getElementById("screen-gram");
    if (!screen) {
      screen = document.createElement("section");
      screen.className = "screen ext-screen";
      screen.id = "screen-gram";
      document.getElementById("app").appendChild(screen);
    }
    return screen;
  }
  function showOnly() {
    ensure();
    document.querySelectorAll("#app .screen").forEach((s) => s.classList.remove("on"));
    screen.classList.add("on");
    try { screen.scrollTop = 0; } catch (e) {}
  }
  function head(title, sub, backId, titleNoI18n) {
    const backIco = A().iconBack ? A().iconBack() : "←";
    const gearIco = A().iconGear ? A().iconGear() : "⚙";
    return '<div class="ext-head">' +
      '<button type="button" class="icon-btn" id="' + backId + '" aria-label="Zurück">' + backIco + "</button>" +
      '<div class="ext-title"><h2' + (titleNoI18n ? " data-noi18n" : "") + ">" + esc(title) + "</h2>" + (sub ? '<div class="ext-sub">' + sub + "</div>" : "") + "</div>" +
      '<button type="button" class="icon-btn btn-settings" id="gram-gear" aria-label="Einstellungen">' + gearIco + "</button></div>";
  }
  function wireGear() {
    const g = $("#gram-gear", screen);
    if (g && A().renderSettings) g.addEventListener("click", () => { stopAudio(); A().renderSettings(); });
  }
  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }
  const TYPE_LABEL = { luecke: "Lücke füllen", umformen: "Satz umformen", fehler_satz: "Fehler finden", fehler_wort: "Fehler finden", reihenfolge: "Reihenfolge" };
  const TYPE_ICO = { luecke: "✏️", umformen: "🔄", fehler_satz: "🔍", fehler_wort: "🔍", reihenfolge: "🧩" };

  /* ---------- Bestwerte & Fortschritt ---------- */
  const BEST_KEY = "easytalk_gram_best_v1";
  function bestAll() { try { return JSON.parse(localStorage.getItem(BEST_KEY) || "{}") || {}; } catch (e) { return {}; } }
  function bestOf(tgt, id) { return bestAll()[tgt + ":" + id] || null; }
  function saveBest(tgt, id, ok, total) {
    const b = bestAll(); const k = tgt + ":" + id; const prev = b[k];
    b[k] = { ok: prev ? Math.max(prev.ok, ok) : ok, total, rounds: ((prev && prev.rounds) || 0) + 1 };
    try { localStorage.setItem(BEST_KEY, JSON.stringify(b)); } catch (e) {}
    return b[k];
  }

  /* ---------- Wörter, Kacheln, Bewertung ---------- */
  const PUNCT_RX = /[¿¡?!.…,;:«»„“”"()—–]/g;
  function rawWords(s) { return String(s || "").normalize("NFC").replace(PUNCT_RX, " ").split(/\s+/).filter(Boolean); }
  const capCache = {};
  // Kachel klein, außer das Wort steht im Grammatik-Korpus auch mitten im Satz groß (Namen, deutsche Nomen, „Sie“, „I“).
  function capSet(tgt) {
    if (capCache[tgt]) return capCache[tgt];
    const set = new Set();
    const add = (s) => rawWords(s).forEach((w, i) => { if (i > 0 && w !== w.toLocaleLowerCase(tgt)) set.add(w); });
    const D = G();
    if (D) D.themes.forEach((th) => { const T = th.t[tgt]; if (!T) return;
      T.ex.forEach((e) => add(e.s));
      T.items.forEach((x) => { [x.sentence, x.answer, x.correct, x.start].forEach(add); (x.accept || []).forEach(add);
        (x.tokens || []).forEach((w) => { if (w !== w.toLocaleLowerCase(tgt)) set.add(w); }); });
    });
    capCache[tgt] = set;
    return set;
  }
  function tilesFor(text, tgt) {
    if (tgt === "th") {
      const seg = (ML() && ML().segmentThai) ? ML().segmentThai(String(text || "").replace(PUNCT_RX, " ")) : rawWords(text);
      return seg.map((x) => String(x).trim()).filter(Boolean);
    }
    const caps = capSet(tgt);
    return rawWords(text).map((w) => (caps.has(w) ? w : w.toLocaleLowerCase(tgt)));
  }
  const keyOf = (w, tgt) => String(w || "").normalize("NFC").replace(PUNCT_RX, "").toLocaleLowerCase(tgt).trim();
  function normAns(s, tgt) {
    let x = String(s || "").normalize("NFC").replace(PUNCT_RX, " ").toLocaleLowerCase(tgt).replace(/[’]/g, "'");
    x = x.replace(/\s+/g, " ").trim();
    if (tgt === "th") x = x.replace(/\s+/g, "");
    return x;
  }
  const stripVi = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").normalize("NFC");
  function judgeText(given, answer, accept, tgt) {
    const g = normAns(given, tgt);
    if (!g) return { kind: "bad" };
    if (g === normAns(answer, tgt)) return { kind: "ok" };
    if ((accept || []).some((x) => normAns(x, tgt) === g)) return { kind: "alt" };
    if (tgt === "vi") {
      const gs = stripVi(g);
      if (gs === stripVi(normAns(answer, tgt)) || (accept || []).some((x) => stripVi(normAns(x, tgt)) === gs)) return { kind: "bad", tone: true };
    }
    return { kind: "bad" };
  }
  // Umformen, bei dem sich nur die Satzzeichen ändern (ES Ja/Nein-Frage: „Tienes tiempo.“ → „¿Tienes tiempo?“):
  // Satzzeichen zählen hier mit, sonst wäre der unveränderte Ausgangssatz „richtig“. Kacheln bekommen dann ¿ / ? (+ Ablenker „.“).
  function punctOnly(x, tgt) { return x.type === "umformen" && normAns(x.start, tgt) === normAns(x.answer, tgt); }
  const normQ = (s, tgt) => String(s || "").normalize("NFC").toLocaleLowerCase(tgt).replace(/[^\p{L}\p{N}\p{M}¿?¡!]/gu, "");
  function solTiles(x, tgt) {
    if (x.type === "reihenfolge") return x.tokens.slice();
    const words = tilesFor(x.answer, tgt);
    if (!punctOnly(x, tgt)) return words;
    const a = String(x.answer).trim(); const lead = (a.match(/^[¿¡]/) || [])[0]; const trail = (a.match(/[?!.]$/) || [])[0];
    return (lead ? [lead] : []).concat(words, trail ? [trail] : []);
  }
  function judgeItem(x, given, tgt) {
    if (punctOnly(x, tgt)) {
      const g = normQ(given, tgt);
      if (g && g === normQ(x.answer, tgt)) return { kind: "ok" };
      if (g && (x.accept || []).some((a) => normQ(a, tgt) === g)) return { kind: "alt" };
      return { kind: "bad" };
    }
    return judgeText(given, x.answer, x.accept, tgt);
  }
  // Umformen: Kacheln der Lösung + Ablenker aus dem Ausgangssatz (Wörter, die beim Umformen wegfallen). Nie ein Wort der Lösung
  // oder einer erlaubten Alternative. Höchstens 3 Ablenker.
  function umformTiles(x, tgt) {
    const sol = solTiles(x, tgt);
    if (punctOnly(x, tgt)) {
      const st = String(x.start).trim(); const tr = (st.match(/[?!.]$/) || [])[0];
      return sol.concat(tr && sol.indexOf(tr) < 0 ? [tr] : []);
    }
    const solK = new Set(sol.map((w) => keyOf(w, tgt)));
    (x.accept || []).forEach((a) => tilesFor(a, tgt).forEach((w) => solK.add(keyOf(w, tgt))));
    const dec = []; const seen = new Set();
    tilesFor(x.start, tgt).forEach((w) => { const k = keyOf(w, tgt); if (!k || solK.has(k) || seen.has(k)) return; seen.add(k); dec.push(w); });
    return sol.concat(shuffle(dec).slice(0, 3));
  }
  function wrongTokens(x, tgt) {
    if (x.wrong_tokens && x.wrong_tokens.length) return x.wrong_tokens.slice();
    return String(x.wrong_sentence || "").split(/\s+/).filter(Boolean);
  }
  const solutionOf = (x) => x.type === "luecke" ? x.sentence : x.type === "fehler_satz" ? x.correct : x.answer;

  /* ---------- Zustand ---------- */
  let S = null;
  let lastTheme = null;

  function TITLE() { return "📖 Grammatik"; }

  /* ---------- Übersicht ---------- */
  function open() {
    ensure();
    if (!G()) {
      showOnly();
      screen.innerHTML = head(TITLE(), "", "gram-back") + '<div class="ext-body"><div class="ext-card"><p class="ext-lead">Lädt …</p></div></div>';
      wireGear();
      $("#gram-back", screen).addEventListener("click", () => { if (window.HOME) window.HOME.go("home"); });
      loadData().then(() => renderMenu()).catch(() => {
        screen.innerHTML = head(TITLE(), "", "gram-back") + '<div class="ext-body"><div class="ext-card"><p class="ext-lead">Die Grammatik konnte nicht geladen werden. Bitte prüfe die Internetverbindung.</p></div></div>';
        wireGear();
        $("#gram-back", screen).addEventListener("click", () => { if (window.HOME) window.HOME.go("home"); });
      });
      return;
    }
    renderMenu();
  }

  function renderMenu() {
    S = null;
    stopAudio();
    showOnly();
    const tgt = tgtLang();
    const D = G();
    let practiced = 0;
    const cards = D.themes.map((th) => {
      const T = th.t[tgt];
      const b = bestOf(tgt, th.id);
      if (b) practiced++;
      const pct = b ? Math.round((b.ok / b.total) * 100) : 0;
      return '<button type="button" class="gram-card' + (b && b.ok === b.total ? " full" : "") + '" data-theme="' + th.id + '">' +
        '<span class="gram-card-top"><span class="ico">' + th.ico + '</span><span class="num">' + th.n + "</span></span>" +
        '<h3 data-noi18n lang="' + srcLang() + '">' + esc(trOf(th.title)) + "</h3>" +
        '<span class="focus" lang="' + tgt + '">' + esc(T.focus) + "</span>" +
        '<span class="gram-card-prog"><span class="bar"><i style="width:' + pct + '%"></i></span>' +
        '<span class="lbl">' + (b ? "★ " + b.ok + " / " + b.total : "Neu") + "</span></span>" +
        "</button>";
    }).join("");
    screen.innerHTML = head(TITLE(), esc(D.themes.length + " Themen") + " · " + '<span data-noi18n>' + esc(langName(tgt)) + "</span>", "gram-back") +
      '<div class="ext-body gram-menu-body">' +
      '<div class="gram-intro"><div class="gram-intro-txt">Erklärung lesen, dann 10 Aufgaben pro Runde.</div>' +
      '<div class="gram-intro-cnt">' + esc(practiced + " von " + D.themes.length + " geübt") + "</div></div>" +
      '<div class="gram-grid">' + cards + "</div></div>";
    wireGear();
    $("#gram-back", screen).addEventListener("click", () => { stopAudio(); if (window.HOME) window.HOME.go("home"); });
    screen.querySelectorAll("[data-theme]").forEach((b) => b.addEventListener("click", () => renderCard(b.dataset.theme)));
  }

  /* ---------- Erklärkarte ---------- */
  function themeById(id) { return G().themes.find((t) => t.id === id); }
  function renderCard(id) {
    S = null;
    stopAudio();
    const th = themeById(id);
    if (!th) return renderMenu();
    lastTheme = id;
    showOnly();
    const tgt = tgtLang(); const src = srcLang();
    const T = th.t[tgt];
    const exHtml = T.ex.map((e, i) =>
      '<div class="gram-example">' +
      '<div class="gram-ex-s" lang="' + tgt + '">' + esc(e.s) + "</div>" +
      '<div class="gram-ex-tr" lang="' + src + '" data-noi18n>' + esc(trOf(e.tr)) + "</div>" +
      '<div class="gram-ex-audio">' +
      '<button type="button" class="ext-play-slow gram-aud" data-aud="' + esc(e.aN) + '" id="gram-ex' + i + '-n">🔊 Normal</button>' +
      '<button type="button" class="ext-play-slow gram-aud" data-aud="' + esc(e.aS) + '" id="gram-ex' + i + '-s">🐢 Langsam</button>' +
      "</div></div>").join("");
    const b = bestOf(tgt, th.id);
    screen.innerHTML = head(th.ico + " " + trOf(th.title), '<span lang="' + tgt + '" data-noi18n>' + esc(T.focus) + "</span>", "gram-c-back", true) +
      '<div class="ext-body gram-card-body">' +
      '<div class="ext-card gram-expl"><div class="ext-kicker">Erklärung</div>' +
      '<div class="gram-expl-txt" lang="' + src + '" data-noi18n>' + esc(trOf(T.text)) + "</div></div>" +
      '<div class="ext-card gram-exs"><div class="ext-kicker">Beispiele</div>' + exHtml + "</div>" +
      (b ? '<div class="gram-best-line">' + esc("Bestwert " + b.ok + " / " + b.total) + "</div>" : "") +
      "</div>" +
      '<div class="ext-foot">' +
      '<button type="button" class="btn btn-ghost" id="gram-c-list">Alle Themen</button>' +
      '<button type="button" class="btn btn-cta" id="gram-start">Üben →</button></div>';
    wireGear();
    $("#gram-c-back", screen).addEventListener("click", renderMenu);
    $("#gram-c-list", screen).addEventListener("click", renderMenu);
    $("#gram-start", screen).addEventListener("click", () => startRound(th.id));
    screen.querySelectorAll("[data-aud]").forEach((x) => x.addEventListener("click", () => playUrl(x.dataset.aud)));
  }

  /* ---------- Runde ---------- */
  function pickRound(items) {
    // 10 aus 15: jede Übungsform mindestens einmal, Rest zufällig, dann gemischt.
    const byType = {};
    shuffle(items).forEach((x) => { const k = x.type; (byType[k] = byType[k] || []).push(x); });
    const chosen = [];
    Object.keys(byType).forEach((k) => chosen.push(byType[k][0]));
    const rest = shuffle(items.filter((x) => chosen.indexOf(x) < 0));
    while (chosen.length < Math.min(ROUND, items.length) && rest.length) chosen.push(rest.shift());
    return shuffle(chosen);
  }
  function startRound(id, onlyIds) {
    const th = themeById(id);
    if (!th) return renderMenu();
    const tgt = tgtLang();
    const items = th.t[tgt].items;
    const list = onlyIds ? items.filter((x) => onlyIds.indexOf(x.id) >= 0) : pickRound(items);
    S = { th, tgt, src: srcLang(), list, i: 0, ok: 0, wrong: [], picked: null, checked: false, verdict: null,
      pool: null, built: [], typing: false, typed: "" };
    renderEx();
  }
  function resetEx() { Object.assign(S, { picked: null, checked: false, verdict: null, pool: null, built: [], typing: false, typed: "" }); }

  function recordMiss(x) {
    S.wrong.push(x);
    if (!window.MEINE_FEHLER) return;
    const D = G(); const tgt = S.tgt;
    const mean = trOf(x.prompt);
    const task = (k) => trOf(D.ui[k]);
    let prompt = "", answer = solutionOf(x), options = null;
    if (x.type === "luecke") { prompt = task("gap") + " " + x.gap + " (" + mean + ")"; answer = x.answer; options = x.options.slice(); }
    else if (x.type === "fehler_satz") { prompt = task("choose_correct") + " (" + mean + ")"; options = [x.correct, x.wrong]; }
    else if (x.type === "fehler_wort") { prompt = task("tap_wrong") + " " + x.wrong_sentence; }
    else if (x.type === "umformen") { prompt = trOf(D.instr[x.instr]) + " " + x.start; }
    else { prompt = task("order") + " (" + mean + ")"; }
    if (x.context) prompt = trOf(D.ui.context) + ": " + trOf(x.context) + " · " + prompt;
    window.MEINE_FEHLER.recordWrong({
      id: "gram:" + tgt + ":" + x.id,
      game: "📖 " + (window.I18N ? window.I18N.t("Grammatik") : "Grammatik") + " · " + trOf(S.th.title),
      prompt, answer, meaning: mean, options,
    });
  }

  function fbHtml(x) {
    const v = S.verdict; const tgt = S.tgt;
    const cls = v.kind === "bad" ? "bad" : "ok";
    let msg = v.kind === "ok" ? "✓ Richtig!" : v.kind === "alt" ? "✓ Auch richtig! Gemeint war:" : (v.tone ? "✗ Fast – achte auf die Tonzeichen. Richtig ist:" : "✗ So ist es richtig:");
    let extra = "";
    if (x.type === "fehler_wort") {
      extra = '<div class="gram-fix"><span class="lbl">Falsch:</span> <s lang="' + tgt + '">' + esc(x.wrong_word.replace(PUNCT_RX, "")) + '</s> → <b lang="' + tgt + '">' + esc(x.correction) + "</b></div>";
      if (v.kind === "ok") msg = "✓ Richtig!";
    }
    return '<div class="ext-fb ' + cls + (v.kind === "alt" ? " alt" : "") + '">' +
      "<div>" + msg + "</div>" + extra +
      '<div class="big-ans" lang="' + tgt + '">' + esc(solutionOf(x)) + "</div>" +
      '<div class="mean" lang="' + S.src + '" data-noi18n>' + esc(trOf(x.prompt)) + "</div>" +
      '<div class="ext-audio-row gram-fb-audio"><button type="button" class="ext-play-slow" id="gram-play-sol">🔊 Anhören</button></div></div>';
  }

  function renderEx() {
    if (!S) return renderMenu();
    if (S.i >= S.list.length) return renderDone();
    showOnly();
    const D = G(); const x = S.list[S.i]; const tgt = S.tgt; const src = S.src;
    const n = S.list.length;
    const pct = Math.round((S.i / n) * 100);
    const ctxHtml = x.context ? '<div class="gram-ctx"><span class="lbl" data-noi18n>' + esc(trOf(D.ui.context)) + ':</span> <span data-noi18n lang="' + src + '">' + esc(trOf(x.context)) + "</span></div>" : "";
    const meanHtml = (label) => '<div class="gram-mean">' + (label ? '<span class="lbl">' + label + "</span> " : "") + '<span lang="' + src + '" data-noi18n>' + esc(trOf(x.prompt)) + "</span></div>";
    let task = ""; let body = ""; let canCheck = false; let tileMode = false;
    if (x.type === "luecke") {
      task = trOf(D.ui.gap);
      const parts = String(x.gap).split("___");
      const fill = S.picked != null ? '<span class="gram-gap filled">' + esc(S.opts[S.picked]) + "</span>" : '<span class="gram-gap">&nbsp;</span>';
      if (!S.opts) S.opts = shuffle(x.options);
      body = '<div class="gram-sent" lang="' + tgt + '">' + esc(parts[0]) + fill + esc(parts.slice(1).join("___")) + "</div>" + meanHtml("Bedeutung:") +
        '<div class="gram-opts gram-opts-words" lang="' + tgt + '">' + S.opts.map((o, idx) => {
          let c = "";
          if (S.checked) { if (o === x.answer) c = " ok"; else if (S.picked === idx) c = " bad"; }
          else if (S.picked === idx) c = " sel";
          return '<button type="button" class="gram-opt' + c + '" data-opt="' + idx + '"' + (S.checked ? " disabled" : "") + ">" + esc(o) + "</button>";
        }).join("") + "</div>";
      canCheck = S.picked != null;
    } else if (x.type === "fehler_satz") {
      task = trOf(D.ui.choose_correct);
      if (!S.opts) S.opts = shuffle([x.correct, x.wrong]);
      body = meanHtml("Bedeutung:") + '<div class="gram-opts gram-opts-sent" lang="' + tgt + '">' + S.opts.map((o, idx) => {
        let c = "";
        if (S.checked) { if (o === x.correct) c = " ok"; else if (S.picked === idx) c = " bad"; }
        else if (S.picked === idx) c = " sel";
        return '<button type="button" class="gram-opt sent' + c + '" data-opt="' + idx + '"' + (S.checked ? " disabled" : "") + ">" + esc(o) + "</button>";
      }).join("") + "</div>";
      canCheck = S.picked != null;
    } else if (x.type === "fehler_wort") {
      task = trOf(D.ui.tap_wrong);
      const toks = wrongTokens(x, tgt);
      const wk = keyOf(x.wrong_word, tgt);
      body = meanHtml("Bedeutung:") + '<div class="gram-words" lang="' + tgt + '">' + toks.map((w, idx) => {
        let c = "";
        if (S.checked) { if (keyOf(w, tgt) === wk) c = " bad-word"; else if (S.picked === idx) c = " bad"; }
        else if (S.picked === idx) c = " sel";
        return '<button type="button" class="gram-word' + c + '" data-word="' + idx + '"' + (S.checked ? " disabled" : "") + ">" + esc(w) + "</button>";
      }).join("") + "</div>";
      canCheck = S.picked != null;
    } else if (x.type === "umformen" || x.type === "reihenfolge") {
      tileMode = true;
      if (!S.pool) {
        const tiles = x.type === "reihenfolge" ? x.tokens.concat(x.decoys || []) : umformTiles(x, tgt);
        S.pool = shuffle(tiles.map((w, idx) => ({ w, idx })));
        S.built = [];
      }
      const sep = tgt === "th" ? "" : " ";
      S.builtStr = S.built.map((id) => S.pool.find((p) => p.idx === id).w).join(sep);
      if (x.type === "umformen") {
        task = trOf(D.instr[x.instr]);
        body = '<div class="gram-start"><span class="lbl">Ausgangssatz</span><div class="gram-sent" lang="' + tgt + '">' + esc(x.start) + "</div></div>" + meanHtml("Gemeint:");
      } else {
        task = trOf(D.ui.order);
        body = '<div class="gram-say" lang="' + src + '" data-noi18n>' + esc(trOf(x.prompt)) + "</div>";
      }
      const canType = x.type === "umformen";
      const lineHtml = S.typing
        ? '<input type="text" class="dlg-type gram-type" id="gram-type" lang="' + tgt + '" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Antwort tippen …" value="' + esc(S.typed) + '"' + (S.checked ? " disabled" : "") + ">"
        : '<div class="dlg-build-line gram-line' + (S.built.length ? "" : " empty") + '" id="gram-line" lang="' + tgt + '">' +
          (S.built.length
            ? S.built.map((id) => { const p = S.pool.find((q) => q.idx === id); return '<button type="button" class="dlg-tile in" data-out="' + id + '"' + (S.checked ? " disabled" : "") + ">" + esc(p.w) + "</button>"; }).join("")
            : '<span class="ph">Tippe die Wörter in der richtigen Reihenfolge an.</span>') + "</div>";
      const poolHtml = (S.typing || S.checked) ? "" : '<div class="dlg-pool gram-pool" lang="' + tgt + '">' + S.pool.map((p) => {
        const used = S.built.indexOf(p.idx) >= 0;
        return '<button type="button" class="dlg-tile' + (used ? " used" : "") + '" data-in="' + p.idx + '"' + (used || S.checked ? " disabled" : "") + ">" + esc(p.w) + "</button>";
      }).join("") + "</div>";
      body += (canType && !S.checked ? '<div class="gram-mode-row"><button type="button" class="dlg-hint-btn" id="gram-mode">' + (S.typing ? "🧩 Kacheln" : "⌨️ Tippen") + "</button></div>" : "") +
        lineHtml + poolHtml;
      canCheck = S.typing ? !!S.typed.trim() : S.built.length > 0;
    }
    const typeLbl = TYPE_ICO[x.type] + " " + TYPE_LABEL[x.type];
    screen.innerHTML = head(S.th.ico + " " + trOf(S.th.title), esc("Aufgabe " + (S.i + 1) + " / " + n), "gram-x-back", true) +
      '<div class="ext-body gram-ex-body">' +
      '<div class="ext-prog"><div class="bar"><i style="width:' + pct + '%"></i></div><span class="cnt">' + (S.i + 1) + " / " + n + "</span></div>" +
      '<div class="ext-card gram-ex-card gram-t-' + x.type + (S.checked ? " checked" : "") + '"><div class="ext-kicker">' + esc(typeLbl) + "</div>" + ctxHtml +
      '<div class="gram-task" lang="' + src + '" data-noi18n>' + esc(task) + "</div>" + body +
      (S.checked ? fbHtml(x) : "") + "</div></div>" +
      '<div class="ext-foot">' +
      (S.checked
        ? '<button type="button" class="btn btn-cta" id="gram-next">' + (S.i + 1 < n ? "Weiter →" : "Ergebnis") + "</button>"
        : (tileMode && !S.typing ? '<button type="button" class="btn btn-ghost" id="gram-reset"' + (S.built.length ? "" : " disabled") + ">↺ Leeren</button>" : "") +
          '<button type="button" class="btn btn-cta" id="gram-check"' + (canCheck ? "" : " disabled") + ">Prüfen</button>") +
      "</div>";
    wireEx(x);
    if (S.checked) { const fb = $(".ext-fb", screen); if (fb && fb.scrollIntoView) try { fb.scrollIntoView({ block: "nearest" }); } catch (e) {} }
  }

  function check(x) {
    const tgt = S.tgt;
    if (x.type === "luecke") S.verdict = { kind: S.opts[S.picked] === x.answer ? "ok" : "bad" };
    else if (x.type === "fehler_satz") S.verdict = { kind: S.opts[S.picked] === x.correct ? "ok" : "bad" };
    else if (x.type === "fehler_wort") { const toks = wrongTokens(x, tgt); S.verdict = { kind: keyOf(toks[S.picked], tgt) === keyOf(x.wrong_word, tgt) ? "ok" : "bad" }; }
    else S.verdict = judgeItem(x, S.typing ? S.typed : S.builtStr, tgt);
    S.checked = true;
    if (S.verdict.kind !== "bad") S.ok++; else recordMiss(x);
    playUrl(x.au);
    renderEx();
  }

  function wireEx(x) {
    wireGear();
    $("#gram-x-back", screen).addEventListener("click", () => { stopAudio(); renderCard(S.th.id); });
    screen.querySelectorAll("[data-opt]").forEach((b) => b.addEventListener("click", () => { if (S.checked) return; S.picked = parseInt(b.dataset.opt, 10); renderEx(); }));
    screen.querySelectorAll("[data-word]").forEach((b) => b.addEventListener("click", () => { if (S.checked) return; S.picked = parseInt(b.dataset.word, 10); renderEx(); }));
    screen.querySelectorAll("[data-in]").forEach((b) => b.addEventListener("click", () => {
      if (S.checked) return; const id = parseInt(b.dataset.in, 10); if (S.built.indexOf(id) < 0) S.built.push(id); renderEx();
    }));
    screen.querySelectorAll("[data-out]").forEach((b) => b.addEventListener("click", () => {
      if (S.checked) return; const id = parseInt(b.dataset.out, 10); S.built = S.built.filter((q) => q !== id); renderEx();
    }));
    const md = $("#gram-mode", screen);
    if (md) md.addEventListener("click", () => { S.typing = !S.typing; renderEx(); if (S.typing) { const i = $("#gram-type", screen); if (i) i.focus(); } });
    const rs = $("#gram-reset", screen);
    if (rs) rs.addEventListener("click", () => { S.built = []; renderEx(); });
    const inp = $("#gram-type", screen);
    if (inp) {
      inp.addEventListener("input", () => { S.typed = inp.value; const ck = $("#gram-check", screen); if (ck) ck.disabled = !inp.value.trim(); });
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { const ck = $("#gram-check", screen); if (ck && !ck.disabled) ck.click(); } });
    }
    const ck = $("#gram-check", screen);
    if (ck) ck.addEventListener("click", () => { if (!ck.disabled) check(x); });
    const ps = $("#gram-play-sol", screen);
    if (ps) ps.addEventListener("click", () => playUrl(x.au));
    const nx = $("#gram-next", screen);
    if (nx) nx.addEventListener("click", () => { stopAudio(); S.i++; resetEx(); S.opts = null; renderEx(); });
  }

  /* ---------- Ergebnis ---------- */
  function renderDone() {
    showOnly();
    stopAudio();
    const n = S.list.length; const ok = S.ok; const th = S.th; const tgt = S.tgt;
    const best = saveBest(tgt, th.id, ok, n);
    const wrongHtml = S.wrong.length
      ? '<div class="ext-card gram-wrong-list"><div class="ext-kicker">Deine Fehler</div>' + S.wrong.map((x) =>
        '<div class="gram-wrong-row"><div class="s" lang="' + tgt + '">' + esc(solutionOf(x)) + '</div><div class="m" lang="' + S.src + '" data-noi18n>' + esc(trOf(x.prompt)) + "</div></div>").join("") + "</div>"
      : "";
    screen.innerHTML = head(th.ico + " " + trOf(th.title), "Runde beendet", "gram-d-back", true) +
      '<div class="ext-body gram-done-body"><div class="ext-card ext-done">' +
      '<div class="ico">' + (ok === n ? "🎉" : "📖") + "</div>" +
      '<div class="score">' + ok + " / " + n + "</div>" +
      '<div class="gram-done-best">' + esc("Bestwert " + best.ok + " / " + best.total) + "</div>" +
      '<p class="ext-lead">' + (ok === n ? "Super – alles richtig!" : "Fehler wurden unter „Meine Fehler“ gespeichert.") + "</p>" +
      '<button type="button" class="ext-play-slow gram-redo" id="gram-to-card">📖 Zur Erklärung</button>' +
      "</div>" + wrongHtml + "</div>" +
      '<div class="ext-foot">' +
      '<button type="button" class="btn btn-ghost" id="gram-d-list">Alle Themen</button>' +
      '<button type="button" class="btn btn-cta" id="gram-again">↻ Neue Runde</button></div>';
    wireGear();
    $("#gram-d-back", screen).addEventListener("click", renderMenu);
    $("#gram-d-list", screen).addEventListener("click", renderMenu);
    $("#gram-again", screen).addEventListener("click", () => startRound(th.id));
    $("#gram-to-card", screen).addEventListener("click", () => renderCard(th.id));
  }

  window.GRAMMATIK_UI = {
    open, loadData, renderMenu, renderCard, startRound,
    state: () => S, tilesFor, umformTiles, solTiles, judgeItem, punctOnly, judgeText, normAns, wrongTokens, solutionOf, pickRound, keyOf,
    homeStatus() { const b = bestAll(); const t = tgtLang(); const n = Object.keys(b).filter((k) => k.indexOf(t + ":") === 0).length; return n ? n + " von 12 geübt" : "12 Themen"; },
  };
})();
