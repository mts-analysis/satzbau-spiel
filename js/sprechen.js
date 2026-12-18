/* easy Talk Satzbau-Spiel – Modus „Sprechen“ (Umsetzung des freigegebenen Entwurfs vom 18.12.2026).
   Ablauf: Lehrerin hören → selbst sprechen (Aufnahme) → vergleichen (erst eigene Aufnahme, dann Lehrerin).
   Keine automatische Aussprache-Bewertung. Die Aufnahme bleibt als Blob nur im Speicher dieses Geräts,
   wird nirgends hochgeladen und beim Verlassen/Weitergehen verworfen. Gespeichert wird nur die letzte Auswahl. */
(function () {
  "use strict";
  const KEY = "easytalk_sprechen_v1";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const A = () => window.__satzbau || {};
  const pair = () => (window.ML && window.ML.pair) ? { src: window.ML.pair.src, tgt: window.ML.pair.tgt } : { src: "de", tgt: "vi" };
  const uiLang = () => (window.I18N && window.I18N.ui) || pair().src;

  /* ---------- letzte Auswahl merken (eigener Schlüssel, alte Schlüssel bleiben unberührt) ---------- */
  function loadLast() {
    try { const v = JSON.parse(localStorage.getItem(KEY) || "null"); if (v && v.kind && v.id) return v; } catch (e) {}
    return { kind: "thema", id: "cafe" };
  }
  function saveLast(g) { try { localStorage.setItem(KEY, JSON.stringify({ kind: g.kind, id: g.id, title: g.title })); } catch (e) {} }
  // Startseite wird geladen, bevor die Hören-Listen bereit sind: dann gilt der gemerkte Titel (Standard: Café).
  function lastLabel() {
    const l = loadLast();
    if (!window.HOEREN_ITEMS) return l.title || (l.kind === "thema" && l.id === "cafe" ? "Café" : "");
    const g = findGroup(l); return g ? g.title : (l.title || "");
  }
  function allGroups() {
    const p = pair();
    try { return window.HOEREN_ITEMS.groupsFor(p, uiLang()).filter((g) => g.kind === "thema" || g.kind === "szene" || g.kind === "wort"); } catch (e) { return []; }
  }
  function findGroup(sel) { return allGroups().find((g) => g.kind === sel.kind && g.id === sel.id) || null; }

  /* ---------- Bildschirm ---------- */
  let screen = null;
  function ensure() {
    if (screen) return screen;
    screen = document.getElementById("screen-sprechen");
    if (!screen) { screen = document.createElement("section"); screen.className = "screen"; screen.id = "screen-sprechen"; document.getElementById("app").appendChild(screen); }
    return screen;
  }
  function showOnly() {
    ensure();
    document.querySelectorAll("#app .screen").forEach((s) => s.classList.remove("on"));
    screen.classList.add("on");
    screen.scrollTop = 0;
  }
  const isOpen = () => !!(screen && screen.classList.contains("on"));
  function gearHTML() {
    const ic = A().iconGear ? A().iconGear() : "⚙";
    return '<button class="icon-btn btn-settings" id="sp-settings" aria-label="Einstellungen" title="Einstellungen">' + ic + "</button>";
  }
  function head(where, title) {
    return '<div class="sp-head"><button class="icon-btn" id="sp-back" aria-label="Zurück">←</button>' +
      '<div class="game-meta"><div class="where">' + esc(where) + "</div><h2>" + esc(title) + "</h2></div>" + gearHTML() + "</div>";
  }
  function goHome() {
    stopAll();
    if (window.HOME) window.HOME.go("home"); else if (A().renderStart) A().renderStart();
  }
  function wireHead(backFn) {
    const b = $("#sp-back", screen); if (b) b.addEventListener("click", backFn);
    const g = $("#sp-settings", screen);
    if (g) g.addEventListener("click", () => { stopAll(); screen.classList.remove("on"); if (A().renderSettings) A().renderSettings(); });
  }
  const steps = (n) => '<div class="sp-steps">' + [["1", "Hören"], ["2", "Sprechen"], ["3", "Vergleichen"]].map((s, i) =>
    '<div class="sp-step' + (i + 1 === n ? " on" : i + 1 < n ? " done" : "") + '"><span class="n">' + (i + 1 < n ? "✓" : s[0]) + "</span><span>" + s[1] + "</span></div>").join("") + "</div>";

  /* ---------- Sitzung ---------- */
  const S = { group: null, idx: 0, tab: "thema", sel: null, view: "", recUrl: "", recBlob: null, recSecs: 0, noRec: false, lastPick: false };
  const cur = () => (S.group && S.group.items[S.idx]) || null;
  const isWord = () => !!(S.group && S.group.kind === "wort");
  function unit(g, n) { return g.kind === "wort" ? (n === 1 ? " Wort" : " Wörter") : (n === 1 ? " Satz" : " Sätze"); }
  const countHTML = () => '<div class="sp-count"><span>' + esc(S.group.emoji) + " <b>" + esc(S.group.title) + "</b></span><span>" +
    (S.group.countLabel ? S.group.countLabel + " " : (isWord() ? "Wort " : "Satz ")) + (S.idx + 1) + " von " + S.group.items.length + "</span></div>";
  function sentHTML(status) {
    const it = cur() || { s: "", t: "" };
    const p = pair();
    return '<div class="sp-sent' + (isWord() ? " sp-word" : "") + '"><span class="sp-tag">' + (isWord() ? "Sprich dieses Wort" : "Sprich diesen Satz") + '</span><div class="sp-de" lang="' + esc(p.src) + '">' + esc(it.s) +
      '</div><div class="sp-div"></div><div class="sp-vn" lang="' + esc(p.tgt) + '">' + esc(it.t) + "</div>" + (status || "") + "</div>";
  }
  // Wortkarte (500 Wörter): Schrift so groß wie möglich, ohne dass ein Wort über den Kartenrand ragt
  // oder der Inhalt höher als die Karte wird. Nur Wortgruppen; Satzkarten bleiben unverändert.
  function fitWord() {
    if (!isWord()) return;
    const card = $(".sp-sent.sp-word", screen); if (!card) return;
    const de = $(".sp-de", card), vn = $(".sp-vn", card); if (!de || !vn) return;
    const wide = window.innerWidth >= 700;
    let d = wide ? 120 : 84, v = wide ? 150 : 104;
    const minD = wide ? 40 : 28, minV = wide ? 48 : 34;
    const cs = getComputedStyle(card);
    const gap = parseFloat(cs.rowGap) || 0;
    const availH = card.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const apply = () => { de.style.fontSize = d + "px"; vn.style.fontSize = v + "px"; };
    const fits = () => {
      if (de.scrollWidth > de.clientWidth + 1 || vn.scrollWidth > vn.clientWidth + 1) return false;
      const kids = Array.from(card.children);
      let h = gap * Math.max(0, kids.length - 1);
      kids.forEach((k) => { h += k.getBoundingClientRect().height; });
      return h <= availH + 0.5;
    };
    apply();
    let guard = 0;
    while (!fits() && guard < 120 && (d > minD || v > minV)) {
      if (d > minD) d -= 2;
      if (v > minV) v -= 2;
      apply(); guard++;
    }
  }

  function teacherUrl() {
    const it = cur(); if (!it) return "";
    if (it.audio) return it.audio;
    const a = window.HOEREN_ITEMS.audioFor(it, pair());
    return a.tn || a.ts || "";
  }

  /* ---------- Wiedergabe (Lehrerin / eigene Aufnahme) ---------- */
  let playEl = null, playSeq = 0;
  function el() {
    if (!playEl) { playEl = new Audio(); playEl.preload = "auto"; playEl.setAttribute("playsinline", "true"); }
    return playEl;
  }
  function stopPlay() {
    playSeq++;
    if (playEl) { try { playEl.pause(); } catch (e) {} playEl.onended = null; playEl.onerror = null; }
  }
  // Spielt eine URL; ruft done() am Ende (auch bei Fehler). Muss aus einer Nutzergeste heraus bzw. direkt danach laufen.
  function playUrl(url, done) {
    const seq = ++playSeq;
    const a = el();
    try { a.pause(); } catch (e) {}
    if (!url) { if (done) setTimeout(done, 0); return; }
    a.onended = () => { if (seq === playSeq && done) done(); };
    a.onerror = () => { if (seq === playSeq && done) done(); };
    try { a.src = url; a.currentTime = 0; } catch (e) {}
    let p = null;
    try { p = a.play(); } catch (e) { if (done) done(); return; }
    if (p && p.catch) p.catch(() => { if (seq === playSeq && done) done(); });
  }

  /* ---------- Aufnahme ---------- */
  let stream = null, mr = null, chunks = [], recStart = 0, tickT = null, actx = null, analyser = null, rafId = 0, levelHist = [];
  const canRecord = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  function releaseStream() {
    if (stream) { try { stream.getTracks().forEach((t) => t.stop()); } catch (e) {} stream = null; }
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    if (tickT) { clearInterval(tickT); tickT = null; }
    if (actx) { try { actx.close(); } catch (e) {} actx = null; analyser = null; }
  }
  function dropRecording() {
    if (S.recUrl) { try { URL.revokeObjectURL(S.recUrl); } catch (e) {} }
    S.recUrl = ""; S.recBlob = null; S.recSecs = 0;
  }
  function stopAll() {
    stopPlay();
    if (mr && mr.state !== "inactive") { try { mr.onstop = null; mr.stop(); } catch (e) {} }
    mr = null;
    releaseStream();
    dropRecording();
  }
  function pickMime() {
    const list = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg"];
    for (const m of list) { try { if (window.MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) return m; } catch (e) {} }
    return "";
  }
  function askMic(then) {
    if (!canRecord()) { micScreen(); return; }
    let pr;
    try { pr = navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { micScreen(); return; }
    pr.then((st) => { stream = st; then(); }).catch(() => { micScreen(); });
  }
  const mmss = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");

  /* ---------- Auswahl ---------- */
  function open() {
    stopAll();
    S.customBack = null; S.customDone = null;
    const last = loadLast();
    const g = findGroup(last);
    S.sel = g ? { kind: g.kind, id: g.id } : null;
    S.tab = g ? g.kind : "thema";
    S.lastPick = true;
    selectScreen();
  }
  function selectScreen() {
    S.view = "select";
    showOnly();
    const gs = allGroups().filter((g) => g.kind === S.tab);
    const selG = S.sel && S.sel.kind === S.tab ? gs.find((g) => g.id === S.sel.id) : null;
    const cards = gs.map((g) => {
      const on = !!selG && g.id === selG.id;
      const long = String(g.title).length > 15;
      return '<button type="button" class="sp-card' + (on ? " on" : "") + '" data-kind="' + esc(g.kind) + '" data-id="' + esc(g.id) + '" aria-pressed="' + on + '"><span class="sp-check">' + (on ? "✓" : "") + '</span><span class="sp-emo">' + g.emoji + '</span>' +
        '<span class="sp-ttl' + (long ? " long" : "") + '">' + esc(g.title) + "</span>" + (g.sub ? '<span class="sp-sub">' + esc(g.sub) + "</span>" : "") +
        '<span class="sp-n">' + g.items.length + unit(g, g.items.length) + "</span></button>";
    }).join("");
    const tabs = [["thema", "🧩", "Sätze"], ["szene", "🎬", "Szenen"], ["wort", "📚", "500 Wörter"]].filter((t) => allGroups().some((g) => g.kind === t[0])).map((t) =>
      '<button type="button" class="sp-tab' + (t[0] === S.tab ? " on" : "") + '" data-tab="' + t[0] + '"><span class="ico">' + t[1] + "</span><span>" + t[2] + "</span></button>").join("");
    const last = loadLast();
    const isLast = selG && last.kind === selG.kind && last.id === selG.id;
    const sum = selG ? "✓ " + esc(selG.title) + " · " + selG.items.length + unit(selG, selG.items.length) + (isLast ? " · zuletzt gewählt" : "") : "Wähle oben aus, was du sprechen willst.";
    screen.innerHTML = head("Sprechen", "Was möchtest du sprechen?") +
      '<div class="sp-body"><p class="sp-lead">Wähle Sätze, Szenen oder Wörter. Deine letzte Auswahl wird gemerkt.</p><div class="sp-tabs">' + tabs + '</div><div class="sp-grid sp-g-' + S.tab + '">' + cards + "</div></div>" +
      '<div class="sp-bar"><div class="sp-sum">' + sum + '</div><button type="button" class="sp-btn cta" id="sp-go">🎤 Los geht’s</button></div>';
    wireHead(goHome);
    $$(".sp-tab", screen).forEach((b) => b.addEventListener("click", () => { S.tab = b.dataset.tab; selectScreen(); }));
    $$(".sp-card", screen).forEach((b) => b.addEventListener("click", () => {
      S.sel = { kind: b.dataset.kind, id: b.dataset.id };
      const g = findGroup(S.sel); if (g) saveLast(g);
      selectScreen();
    }));
    $("#sp-go", screen).addEventListener("click", () => {
      const g = selG;
      if (!g) { const s = $(".sp-sum", screen); if (s) s.textContent = "Wähle oben aus, was du sprechen willst."; return; }
      startSession(g);
    });
  }
  function startSession(g) {
    stopAll();
    S.customBack = null; S.customDone = null;
    S.group = g; S.idx = 0; S.noRec = false;
    saveLast(g);
    listenScreen(true);
  }
  function startCustom(opts) {
    stopAll();
    S.group = {
      kind: opts.kind || "thema",
      id: opts.id || "custom",
      title: opts.title || "",
      emoji: opts.emoji || "🎤",
      countLabel: opts.countLabel || "",
      items: opts.items || [],
    };
    S.idx = Math.max(0, Math.min(S.group.items.length - 1, opts.startIdx || 0));
    S.noRec = false;
    S.customBack = typeof opts.onBack === "function" ? opts.onBack : null;
    S.customDone = typeof opts.onDone === "function" ? opts.onDone : null;
    listenScreen(true);
  }

  /* ---------- Schritt 1: Lehrerin hören ---------- */
  function setStatus(txt, live) {
    const s = $("#sp-status", screen); if (!s) return;
    s.textContent = txt; s.classList.toggle("live", !!live);
  }
  function playTeacher(after) {
    setStatus("🔊 Die Lehrerin spricht …", true);
    const seqBefore = playSeq;
    playUrl(teacherUrl(), () => { setStatus("🎧 Jetzt bist du dran.", false); if (after) after(); });
    return seqBefore;
  }
  function listenScreen(autoplay) {
    S.view = "listen";
    stopPlay();
    showOnly();
    screen.innerHTML = head("Sprechen · " + S.group.title, "Lehrerin hören") +
      '<div class="sp-body">' + steps(1) + countHTML() + sentHTML('<div class="sp-status" id="sp-status">🔊 Die Lehrerin spricht …</div>') + "</div>" +
      '<div class="sp-bar"><button type="button" class="sp-btn ghost" id="sp-again">🔊 Nochmal hören</button><button type="button" class="sp-btn cta" id="sp-talk">🎤 Jetzt selbst sprechen</button></div>';
    wireHead(() => { stopAll(); if (S.customBack) { const fn = S.customBack; S.customBack = null; S.customDone = null; fn(); } else selectScreen(); });
    $("#sp-again", screen).addEventListener("click", () => playTeacher());
    $("#sp-talk", screen).addEventListener("click", () => { stopPlay(); S.noRec = false; askMic(() => recordScreen()); });
    fitWord();
    if (autoplay) playTeacher(); else setStatus("🔊 Nochmal hören antippen", false);
  }

  /* ---------- Schritt 2: Aufnahme ---------- */
  const WAVE = [10, 20, 30, 16, 26, 34, 22, 12, 28, 18, 32, 14, 24, 10];
  function recordScreen() {
    S.view = "record";
    showOnly();
    dropRecording();
    const wave = '<div class="sp-wave" id="sp-wave">' + WAVE.map((h) => '<i style="height:' + h + 'px"></i>').join("") + "</div>";
    screen.innerHTML = head("Sprechen · " + S.group.title, "Jetzt du!") +
      '<div class="sp-body">' + steps(2) + countHTML() + sentHTML("") +
      '<div class="sp-mic"><div class="ring">🎤</div><div class="t" id="sp-timer">0:00</div>' + wave + "</div>" +
      '<p class="sp-note">🔒 Deine Aufnahme bleibt nur auf diesem Gerät.</p></div>' +
      '<div class="sp-bar"><button type="button" class="sp-btn cta" id="sp-stop">⏹ Aufnahme beenden</button></div>';
    wireHead(() => { stopRec(true); listenScreen(false); });
    $("#sp-stop", screen).addEventListener("click", () => stopRec(false));
    fitWord();
    beginRec();
  }
  function beginRec() {
    if (!stream) { askMic(() => recordScreen()); return; }
    chunks = []; levelHist = [];
    const mime = pickMime();
    try { mr = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream); } catch (e) { try { mr = new MediaRecorder(stream); } catch (e2) { releaseStream(); micScreen(); return; } }
    mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    mr.onstop = () => {
      const type = (mr && mr.mimeType) || (chunks[0] && chunks[0].type) || "audio/mp4";
      const blob = new Blob(chunks, { type });
      releaseStream();
      if (S.view !== "record" || S.cancelRec) return;
      dropRecording();
      S.recBlob = blob; S.recUrl = URL.createObjectURL(blob); S.recSecs = Math.max(1, Math.round((Date.now() - recStart) / 1000));
      compareScreen(true);
    };
    S.cancelRec = false;
    try { mr.start(250); } catch (e) { releaseStream(); micScreen(); return; }
    recStart = Date.now();
    tickT = setInterval(() => { const t = $("#sp-timer", screen); if (t) t.textContent = mmss((Date.now() - recStart) / 1000); }, 250);
    // Pegelanzeige
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        actx = new Ctx();
        const src = actx.createMediaStreamSource(stream);
        analyser = actx.createAnalyser(); analyser.fftSize = 512;
        src.connect(analyser);
        if (actx.state === "suspended") actx.resume().catch(() => {});
        const buf = new Uint8Array(analyser.fftSize);
        const bars = $$("#sp-wave i", screen);
        let last = 0;
        const loop = (ts) => {
          if (!analyser) return;
          rafId = requestAnimationFrame(loop);
          if (ts - last < 80) return;
          last = ts;
          analyser.getByteTimeDomainData(buf);
          let sum = 0; for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; sum += v * v; }
          const rms = Math.sqrt(sum / buf.length);
          levelHist.push(rms); if (levelHist.length > bars.length) levelHist.shift();
          const off = bars.length - levelHist.length;
          bars.forEach((b, i) => { const v = i >= off ? levelHist[i - off] : 0; b.style.height = Math.round(6 + Math.min(1, v * 6) * 28) + "px"; });
        };
        rafId = requestAnimationFrame(loop);
      }
    } catch (e) {}
  }
  function stopRec(cancel) {
    S.cancelRec = !!cancel;
    if (tickT) { clearInterval(tickT); tickT = null; }
    if (mr && mr.state !== "inactive") { try { mr.stop(); } catch (e) { releaseStream(); } }
    else { releaseStream(); if (cancel) return; }
    if (cancel) { releaseStream(); dropRecording(); }
  }

  /* ---------- Schritt 3: Vergleichen ---------- */
  function takes(active, sub1, sub2) {
    return '<div class="sp-cmp">' +
      '<div class="sp-take' + (active === 1 ? " playing" : "") + (S.recUrl ? "" : " norec") + '" id="sp-take1" role="button" tabindex="0"><div class="who">🗣️</div><div class="txt"><div class="ord">Zuerst</div><h3>Deine Aufnahme</h3><div class="sub" id="sp-sub1">' + sub1 + '</div></div><div class="play">' + (active === 1 ? "❚❚" : "▶") + "</div></div>" +
      '<div class="sp-seq">↓ danach ↓</div>' +
      '<div class="sp-take' + (active === 2 ? " playing" : "") + '" id="sp-take2" role="button" tabindex="0"><div class="who">👩‍🏫</div><div class="txt"><div class="ord">Dann</div><h3>Die Lehrerin</h3><div class="sub" id="sp-sub2">' + sub2 + '</div></div><div class="play">' + (active === 2 ? "❚❚" : "▶") + "</div></div>" +
      "</div>";
  }
  function paintTakes(active) {
    [1, 2].forEach((n) => {
      const t = $("#sp-take" + n, screen); if (!t) return;
      t.classList.toggle("playing", active === n);
      const p = $(".play", t); if (p) p.textContent = active === n ? "❚❚" : "▶";
    });
    const s1 = $("#sp-sub1", screen), s2 = $("#sp-sub2", screen);
    if (s1) s1.textContent = !S.recUrl ? "ohne Aufnahme" : active === 1 ? "🔊 läuft gerade …" : mmss(S.recSecs) + " · nur auf diesem Gerät";
    if (s2) s2.textContent = active === 2 ? "🔊 spricht gerade …" : "zum Vergleichen";
  }
  function playBoth() {
    stopPlay();
    if (S.recUrl) {
      paintTakes(1);
      playUrl(S.recUrl, () => { if (S.view !== "compare") return; paintTakes(2); playUrl(teacherUrl(), () => { if (S.view === "compare") paintTakes(0); }); });
    } else {
      paintTakes(2);
      playUrl(teacherUrl(), () => { if (S.view === "compare") paintTakes(0); });
    }
  }
  function compareScreen(autoplay) {
    S.view = "compare";
    showOnly();
    const it = cur() || { s: "", t: "" };
    const p = pair();
    screen.innerHTML = head("Sprechen · " + S.group.title, "Vergleichen") +
      '<div class="sp-body">' + steps(3) +
      '<div class="sp-mini"><div class="de" lang="' + esc(p.src) + '">' + esc(it.s) + '</div><div class="vn" lang="' + esc(p.tgt) + '">' + esc(it.t) + "</div></div>" +
      takes(0, "", "") + "</div>" +
      '<div class="sp-bar"><button type="button" class="sp-btn jade" id="sp-both">🔁 Beide nacheinander hören</button>' +
      '<div class="sp-row"><button type="button" class="sp-btn ghost" id="sp-redo">🎤 Nochmal sprechen</button><button type="button" class="sp-btn cta" id="sp-next">Weiter ▶</button></div></div>';
    paintTakes(0);
    wireHead(() => { stopPlay(); dropRecording(); listenScreen(false); });
    $("#sp-both", screen).addEventListener("click", playBoth);
    $("#sp-take1", screen).addEventListener("click", () => { if (!S.recUrl) return; stopPlay(); paintTakes(1); playUrl(S.recUrl, () => { if (S.view === "compare") paintTakes(0); }); });
    $("#sp-take2", screen).addEventListener("click", () => { stopPlay(); paintTakes(2); playUrl(teacherUrl(), () => { if (S.view === "compare") paintTakes(0); }); });
    $("#sp-redo", screen).addEventListener("click", () => { stopPlay(); dropRecording(); S.noRec = false; askMic(() => recordScreen()); });
    $("#sp-next", screen).addEventListener("click", () => {
      stopPlay(); dropRecording();
      if (S.idx + 1 < S.group.items.length) { S.idx++; listenScreen(true); }
      else if (S.customDone) { const fn = S.customDone; S.group = null; S.customBack = null; S.customDone = null; fn(); }
      else { S.group = null; selectScreen(); }
    });
    if (autoplay) playBoth();
  }

  /* ---------- Mikrofon fehlt ---------- */
  function micScreen() {
    S.view = "mic";
    releaseStream();
    showOnly();
    screen.innerHTML = head("Sprechen · " + S.group.title, "Mikrofon") +
      '<div class="sp-body">' + steps(2) +
      '<div class="sp-warn"><div class="ico">🎙️</div><h3>Kein Zugriff auf das Mikrofon</h3>' +
      "<p>Zum Aufnehmen braucht „Sprechen“ dein Mikrofon. Erlaube den Zugriff, dann kannst du dich aufnehmen.</p>" +
      '<div class="how">iPhone/iPad: Einstellungen → Safari → Mikrofon → Erlauben</div>' +
      '<p class="sp-note">Du kannst den Satz auch ohne Aufnahme laut nachsprechen und mit der Lehrerin vergleichen.</p></div></div>' +
      '<div class="sp-bar"><button type="button" class="sp-btn cta" id="sp-retry">🎤 Mikrofon erneut fragen</button><button type="button" class="sp-btn ghost" id="sp-skip">🔊 Ohne Aufnahme weitermachen</button></div>';
    wireHead(() => listenScreen(false));
    $("#sp-retry", screen).addEventListener("click", () => askMic(() => recordScreen()));
    $("#sp-skip", screen).addEventListener("click", () => { S.noRec = true; dropRecording(); compareScreen(true); });
  }

  // Aufnahme abbrechen, wenn die App in den Hintergrund geht
  document.addEventListener("visibilitychange", () => { if (document.hidden && isOpen() && S.view === "record") { stopRec(true); listenScreen(false); } });

  window.SPRECHEN = { open, startCustom, get state() { return S; }, lastLabel, stopAll };
})();
