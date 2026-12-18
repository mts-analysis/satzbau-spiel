/* easy Talk Satzbau-Spiel – Töne & Zahlen beim Bezahlen (lokale Umsetzung nach Entwurf vom 18.12.2026).
   Vier Übungen:
   1. Töne · Sprechen (Hören → Aufnehmen → Vergleichen)
   2. Töne · Lesen & Schreiben (Hören + 6 Tonzeichen-Kacheln ma, má, mà, mả, mã, mạ)
   3. Zahlen beim Bezahlen · Sprechen (Hören → Aufnehmen → Vergleichen)
   4. Zahlen beim Bezahlen · Lesen & Schreiben (Preis lesen/hören + Ziffernblock)
   Keine automatische Aussprache-Bewertung. Aufnahmen bleiben nur als Blob im Gerätespeicher und werden beim
   Weitergehen/Verlassen sofort verworfen. Eigener Speicher-Schlüssel: easytalk_tz_v1. */
(function () {
  "use strict";
  const KEY = "easytalk_tz_v1";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (s, r) => (r || document).querySelector(s);
  const A = () => window.__satzbau || {};

  const TONE_OPTS = ["ma", "má", "mà", "mả", "mã", "mạ"];
  const TONE_ITEMS = [
    { id: "ma",       vi: "ma", de: "Geist",        audio: "audio/tz-ma-ngang.mp3" },
    { id: "ma-huyen", vi: "mà", de: "aber",         audio: "audio/tz-ma-huyen.mp3" },
    { id: "ma-hoi",   vi: "mả", de: "Grab",         audio: "audio/tz-ma-hoi.mp3" },
    { id: "ma-nga",   vi: "mã", de: "Pferd",        audio: "audio/tz-ma-nga.mp3" },
    { id: "ma-sac",   vi: "má", de: "Mama",         audio: "audio/tz-ma-sac.mp3" },
    { id: "ma-nang",  vi: "mạ", de: "Reissetzling", audio: "audio/tz-ma-nang.mp3" },
  ];

  const ZAHL_ITEMS = [
    { id: "mk1", scene: "Markt",      emoji: "🥭", vi: "Năm mươi nghìn một cân.",       de: "Fünfzigtausend pro Kilo.",            num: 50000,  audio: "audio/fw-sz-mk1-a_normal.mp3" },
    { id: "mk8", scene: "Markt",      emoji: "🥭", vi: "Một trăm hai mươi nghìn.",      de: "Hundertzwanzigtausend.",              num: 120000, audio: "audio/fw-sz-mk8-a_normal.mp3" },
    { id: "mk4", scene: "Markt",      emoji: "🥭", vi: "Thôi, bốn mươi lăm nghìn nhé.", de: "Na gut, fünfundvierzigtausend.",      num: 45000,  audio: "audio/fw-sz-mk4-a_normal.mp3" },
    { id: "az9", scene: "Arzt",       emoji: "💊", vi: "Hai trăm nghìn.",               de: "Zweihunderttausend.",                 num: 200000, audio: "audio/fw-sz-az9-a_normal.mp3" },
    { id: "uk3", scene: "Unterkunft", emoji: "🛏️", vi: "Năm trăm nghìn một đêm.",       de: "Fünfhunderttausend pro Nacht.",       num: 500000, audio: "audio/fw-sz-uk3-a_normal.mp3" },
    { id: "rs8", scene: "Restaurant", emoji: "🍜", vi: "Của anh hết hai trăm nghìn.",   de: "Das macht zweihunderttausend für Sie.", num: 200000, audio: "audio/fw-sz-rs8-a_normal.mp3" },
  ];

  const EXERCISES = [
    { id: "ts", group: "Töne",                 title: "Sprechen",          full: "Töne · Sprechen",                        ico: "🎤", sub: "Hören, nachsprechen, vergleichen", st: "6 Wörter" },
    { id: "tl", group: "Töne",                 title: "Lesen & Schreiben", full: "Töne · Lesen & Schreiben",               ico: "🎵", sub: "Tonzeichen erkennen & antippen",   st: "6 Wörter" },
    { id: "zs", group: "Zahlen beim Bezahlen", title: "Sprechen",          full: "Zahlen beim Bezahlen · Sprechen",        ico: "🎤", sub: "Preise laut sprechen & vergleichen", st: "6 Preise" },
    { id: "zl", group: "Zahlen beim Bezahlen", title: "Lesen & Schreiben", full: "Zahlen beim Bezahlen · Lesen & Schreiben", ico: "💵", sub: "Preis lesen oder hören, Zahl tippen", st: "6 Preise" },
  ];

  const DEL_SVG = '<svg width="34" height="24" viewBox="0 0 34 24" fill="none" aria-hidden="true"><path d="M11 3h18a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H11l-8-9 8-9z" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M17 8.5l7 7M24 8.5l-7 7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';

  function fmtNum(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  function loadLast() {
    try { const v = JSON.parse(localStorage.getItem(KEY) || "null"); if (v && v.id) return v; } catch (e) {}
    return null;
  }
  function saveLast(ex) {
    try { localStorage.setItem(KEY, JSON.stringify({ id: ex.id, label: ex.full })); } catch (e) {}
  }
  function lastLabel() {
    const l = loadLast();
    return l && l.label ? l.label : "";
  }

  /* ---------- Bildschirm ---------- */
  let screen = null;
  function ensure() {
    if (screen) return screen;
    screen = document.getElementById("screen-tz");
    if (!screen) {
      screen = document.createElement("section");
      screen.className = "screen";
      screen.id = "screen-tz";
      document.getElementById("app").appendChild(screen);
    }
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
    return '<button class="icon-btn btn-settings" id="tz-settings" aria-label="Einstellungen" title="Einstellungen">' + ic + "</button>";
  }
  function head(where, title) {
    return '<div class="sp-head"><button class="icon-btn" id="tz-back" aria-label="Zurück">←</button>' +
      '<div class="game-meta"><div class="where">' + esc(where) + "</div><h2>" + esc(title) + "</h2></div>" + gearHTML() + "</div>";
  }
  function goHome() {
    stopAll();
    if (window.HOME) window.HOME.go("home");
    else if (A().renderStart) A().renderStart();
  }
  function wireHead(backFn) {
    const b = $("#tz-back", screen); if (b) b.addEventListener("click", backFn);
    const g = $("#tz-settings", screen);
    if (g) g.addEventListener("click", () => { stopAll(); screen.classList.remove("on"); if (A().renderSettings) A().renderSettings(); });
  }
  const steps = (n) => '<div class="sp-steps">' + [["1", "Hören"], ["2", "Sprechen"], ["3", "Vergleichen"]].map((s, i) =>
    '<div class="sp-step' + (i + 1 === n ? " on" : i + 1 < n ? " done" : "") + '"><span class="n">' + (i + 1 < n ? "✓" : s[0]) + "</span><span>" + s[1] + "</span></div>").join("") + "</div>";

  /* ---------- Wiedergabe (ein Audio-Element, iOS-kompatibel) ---------- */
  let playEl = null, playSeq = 0;
  function el() {
    if (!playEl) { playEl = new Audio(); playEl.preload = "auto"; playEl.setAttribute("playsinline", "true"); }
    return playEl;
  }
  function stopPlay() {
    playSeq++;
    if (playEl) { try { playEl.pause(); } catch (e) {} playEl.onended = null; playEl.onerror = null; }
  }
  function playUrl(url, done) {
    const seq = ++playSeq;
    const a = el();
    try { a.pause(); } catch (e) {}
    if (!url) { if (done) setTimeout(done, 0); return; }
    a.onended = () => { if (seq === playSeq && done) done(); };
    a.onerror = () => { if (seq === playSeq && done) done(); };
    try { a.src = url; a.load(); } catch (e) {}
    let p = null;
    try { p = a.play(); } catch (e) { if (done) done(); return; }
    if (p && p.catch) p.catch(() => { if (seq === playSeq && done) done(); });
  }

  /* ---------- Aufnahme (identisch zu Sprechen V2.2: nur RAM-Blob, kein Upload) ---------- */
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
  function pickMime() {
    if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return "";
    const list = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus"];
    for (let i = 0; i < list.length; i++) { if (MediaRecorder.isTypeSupported(list[i])) return list[i]; }
    return "";
  }
  function stopRec(discard) {
    if (mr && mr.state !== "inactive") {
      if (discard) mr.onstop = null;
      try { mr.stop(); } catch (e) {}
    }
    mr = null;
    releaseStream();
    if (discard) { chunks = []; dropRecording(); }
  }
  function stopAll() {
    stopPlay();
    stopRec(true);
    detachKey();
  }
  function mmss(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + (s % 60);
  }
  function setAudioSession(mode) {
    try { if (navigator.audioSession) navigator.audioSession.type = mode; } catch (e) {}
  }
  // Bewusst OHNE AudioContext auf dem Aufnahme-Stream: unter iOS-Safari kann
  // createMediaStreamSource(stream) parallel zum MediaRecorder eine stumme Aufnahme erzeugen.
  function startWave(box) {
    if (!box) return;
    box.classList.add("tz-live");
  }

  /* ---------- Sitzungszustand ---------- */
  const S = {
    ex: "",       // "ts" | "tl" | "zs" | "zl"
    idx: 0,
    view: "",     // "menu" | "listen" | "record" | "compare" | "mic" | "tl" | "zl" | "done"
    recUrl: "", recBlob: null, recSecs: 0, noRec: false,
    selTone: "",
    numInput: "",
    checked: false,
    correct: false,
    score: 0,
  };

  function itemsFor(ex) { return (ex === "ts" || ex === "tl") ? TONE_ITEMS : ZAHL_ITEMS; }
  function cur() { return itemsFor(S.ex)[S.idx] || null; }
  function exMeta(id) { return EXERCISES.find((e) => e.id === id) || EXERCISES[0]; }
  function countHTML() {
    const it = cur();
    const list = itemsFor(S.ex);
    if (S.ex === "ts" || S.ex === "tl") {
      return '<div class="sp-count"><span>🎵 <b>Töne</b></span><span>Wort ' + (S.idx + 1) + " von " + list.length + "</span></div>";
    }
    return '<div class="sp-count"><span>' + esc(it.emoji) + " <b>" + esc(it.scene) + "</b></span><span>Preis " + (S.idx + 1) + " von " + list.length + "</span></div>";
  }

  /* ---------- Tastatur-Unterstützung für Zahlen ---------- */
  let keyFn = null;
  function detachKey() {
    if (keyFn) { document.removeEventListener("keydown", keyFn); keyFn = null; }
  }
  function attachKey(fn) {
    detachKey();
    keyFn = fn;
    document.addEventListener("keydown", keyFn);
  }

  /* ---------- 0. Auswahl der 4 Übungen ---------- */
  function menuScreen() {
    stopAll();
    S.view = "menu";
    showOnly();
    const toneCards = EXERCISES.slice(0, 2).map((e) =>
      '<button type="button" class="tz-card" data-ex="' + e.id + '"><span class="ico">' + e.ico + "</span><h3>" + esc(e.title) + "</h3><p>" + esc(e.sub) + '</p><span class="st">' + esc(e.st) + "</span></button>"
    ).join("");
    const zahlCards = EXERCISES.slice(2, 4).map((e) =>
      '<button type="button" class="tz-card" data-ex="' + e.id + '"><span class="ico">' + e.ico + "</span><h3>" + esc(e.title) + "</h3><p>" + esc(e.sub) + '</p><span class="st">' + esc(e.st) + "</span></button>"
    ).join("");
    screen.innerHTML = head("Übungen", "Töne & Zahlen") +
      '<div class="sp-body">' +
      '<p class="sp-lead">Wähle eine Übung zu Tönen oder Zahlen beim Bezahlen.</p>' +
      '<div class="tz-menu-grid">' +
      '<div class="tz-sec-h">🎵 Töne</div><div class="tz-sec-row">' + toneCards + "</div>" +
      '<div class="tz-sec-h">💵 Zahlen beim Bezahlen</div><div class="tz-sec-row">' + zahlCards + "</div>" +
      "</div></div>";
    wireHead(goHome);
    screen.querySelectorAll("[data-ex]").forEach((b) => {
      b.addEventListener("click", () => openExercise(b.dataset.ex, 0));
    });
  }

  /* ---------- 1 & 3. Sprechen (Töne & Zahlen beim Bezahlen) ---------- */
  function sentCardHTML(status) {
    const it = cur();
    const isTone = S.ex === "ts";
    return '<div class="sp-sent">' +
      '<span class="sp-tag">' + (isTone ? "Sprich dieses Wort" : "Sprich diesen Satz") + "</span>" +
      '<div class="sp-de" lang="de">' + esc(it.de) + "</div>" +
      '<div class="sp-div"></div>' +
      '<div class="sp-vn' + (isTone ? " big" : "") + '" lang="vi">' + esc(it.vi) + "</div>" +
      (status || "") + "</div>";
  }

  function speakListen(autoplay) {
    stopPlay(); stopRec(true); detachKey();
    S.view = "listen"; S.noRec = false;
    showOnly();
    const meta = exMeta(S.ex);
    screen.innerHTML = head(meta.full, "Lehrerin hören") +
      '<div class="sp-body">' + steps(1) + countHTML() +
      sentCardHTML('<div class="sp-status" id="tz-st">🔊 Tippe auf „Nochmal hören“</div>') + "</div>" +
      '<div class="sp-bar"><button type="button" class="sp-btn ghost" id="tz-again">🔊 Nochmal hören</button>' +
      '<button type="button" class="sp-btn cta" id="tz-go-rec">🎤 Jetzt selbst sprechen</button></div>';
    wireHead(menuScreen);
    const playTeacher = () => {
      const st = $("#tz-st", screen);
      if (st) { st.className = "sp-status live"; st.textContent = "🔊 Die Lehrerin spricht …"; }
      playUrl(cur().audio, () => {
        if (S.view !== "listen") return;
        const st2 = $("#tz-st", screen);
        if (st2) { st2.className = "sp-status"; st2.textContent = "🔊 Tippe auf „Nochmal hören“"; }
      });
    };
    $("#tz-again", screen).addEventListener("click", playTeacher);
    $("#tz-go-rec", screen).addEventListener("click", () => { stopPlay(); askMic(() => speakRecord()); });
    if (autoplay) playTeacher();
  }

  function askMic(onOk) {
    if (!canRecord()) { speakMic(); return; }
    setAudioSession("play-and-record");
    navigator.mediaDevices.getUserMedia({ audio: true }).then((st) => {
      stream = st; onOk();
    }).catch(() => { setAudioSession("playback"); speakMic(); });
  }

  function speakRecord() {
    stopPlay(); dropRecording(); detachKey();
    S.view = "record"; S.noRec = false;
    showOnly();
    const meta = exMeta(S.ex);
    const bars = Array.from({ length: 16 }, () => '<i style="height:8px"></i>').join("");
    screen.innerHTML = head(meta.full, "Jetzt du!") +
      '<div class="sp-body">' + steps(2) + countHTML() + sentCardHTML("") +
      '<div class="sp-mic"><div class="ring">🎤</div><div class="t" id="tz-t">0:00</div>' +
      '<div class="sp-wave" id="tz-wave">' + bars + "</div>" +
      '<p class="sp-note">🔒 Deine Aufnahme bleibt nur auf diesem Gerät.</p></div></div>' +
      '<div class="sp-bar"><button type="button" class="sp-btn cta" id="tz-stop">⏹ Aufnahme beenden</button></div>';
    wireHead(() => { stopRec(true); speakListen(false); });
    chunks = []; recStart = Date.now();
    const mime = pickMime();
    try { mr = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream); }
    catch (e) { try { mr = new MediaRecorder(stream); } catch (e2) { stopRec(true); speakMic(); return; } }
    mr.ondataavailable = (ev) => { if (ev.data && ev.data.size) chunks.push(ev.data); };
    mr.onstop = () => {
      const secs = Math.max(1, Math.round((Date.now() - recStart) / 1000));
      const type = (mr && mr.mimeType) || (chunks[0] && chunks[0].type) || mime || "audio/mp4";
      const blob = chunks.length ? new Blob(chunks, { type }) : null;
      chunks = []; releaseStream(); mr = null;
      setAudioSession("playback");
      if (S.view !== "record") return;
      if (blob && blob.size) { S.recBlob = blob; S.recUrl = URL.createObjectURL(blob); S.recSecs = secs; S.noRec = false; }
      else { S.noRec = true; }
      speakCompare(false);
      setTimeout(() => { if (S.view === "compare") playBoth(); }, 180);
    };
    try { mr.start(250); } catch (e) { stopRec(true); speakMic(); return; }
    startWave($("#tz-wave", screen));
    tickT = setInterval(() => {
      const t = $("#tz-t", screen);
      const sec = Math.floor((Date.now() - recStart) / 1000);
      if (t) t.textContent = mmss(sec);
      if (sec >= 30 && mr && mr.state === "recording") mr.stop();
    }, 250);
    $("#tz-stop", screen).addEventListener("click", () => {
      if (tickT) { clearInterval(tickT); tickT = null; }
      if (mr && mr.state !== "inactive") { try { mr.stop(); } catch (e) { stopRec(true); S.noRec = true; speakCompare(true); } }
      else { stopRec(true); S.noRec = true; speakCompare(true); }
    });
  }

  function paintTakes(active) {
    [1, 2].forEach((n) => {
      const t = $("#tz-take" + n, screen); if (!t) return;
      t.classList.toggle("playing", active === n);
      const p = $(".play", t); if (p) p.textContent = active === n ? "❚❚" : "▶";
    });
    const s1 = $("#tz-sub1", screen), s2 = $("#tz-sub2", screen);
    if (s1) s1.textContent = !S.recUrl ? "ohne Aufnahme" : active === 1 ? "🔊 läuft gerade …" : mmss(S.recSecs) + " · nur auf diesem Gerät";
    if (s2) s2.textContent = active === 2 ? "🔊 spricht gerade …" : "zum Vergleichen";
  }

  function playBoth() {
    stopPlay();
    if (S.recUrl) {
      paintTakes(1);
      playUrl(S.recUrl, () => {
        if (S.view !== "compare") return;
        paintTakes(2);
        playUrl(cur().audio, () => { if (S.view === "compare") paintTakes(0); });
      });
    } else {
      paintTakes(2);
      playUrl(cur().audio, () => { if (S.view === "compare") paintTakes(0); });
    }
  }

  function speakCompare(autoplay) {
    S.view = "compare";
    showOnly();
    const it = cur();
    const meta = exMeta(S.ex);
    const isTone = S.ex === "ts";
    screen.innerHTML = head(meta.full, "Vergleichen") +
      '<div class="sp-body">' + steps(3) +
      '<div class="sp-mini"><div class="de" lang="de">' + esc(it.de) + '</div><div class="vn' + (isTone ? " big" : "") + '" lang="vi">' + esc(it.vi) + "</div></div>" +
      '<div class="sp-cmp">' +
      '<div class="sp-take' + (S.recUrl ? "" : " norec") + '" id="tz-take1" role="button" tabindex="0"><div class="who">🗣️</div><div class="txt"><div class="ord">Zuerst</div><h3>Deine Aufnahme</h3><div class="sub" id="tz-sub1"></div></div>' +
      '<div class="play" id="tz-p1">▶</div></div>' +
      '<div class="sp-seq">↓ danach ↓</div>' +
      '<div class="sp-take" id="tz-take2" role="button" tabindex="0"><div class="who">👩‍🏫</div><div class="txt"><div class="ord">Dann</div><h3>Die Lehrerin</h3><div class="sub" id="tz-sub2"></div></div>' +
      '<div class="play" id="tz-p2">▶</div></div>' +
      "</div></div>" +
      '<div class="sp-bar"><button type="button" class="sp-btn jade" id="tz-both">🔁 Beide nacheinander hören</button>' +
      '<div class="sp-row"><button type="button" class="sp-btn ghost" id="tz-redo">🎤 Nochmal sprechen</button><button type="button" class="sp-btn cta" id="tz-next">Weiter ▶</button></div></div>';
    paintTakes(0);
    wireHead(() => { stopPlay(); dropRecording(); speakListen(false); });
    $("#tz-take1", screen).addEventListener("click", () => {
      if (!S.recUrl) return;
      stopPlay(); paintTakes(1);
      playUrl(S.recUrl, () => { if (S.view === "compare") paintTakes(0); });
    });
    $("#tz-take2", screen).addEventListener("click", () => {
      stopPlay(); paintTakes(2);
      playUrl(it.audio, () => { if (S.view === "compare") paintTakes(0); });
    });
    $("#tz-both", screen).addEventListener("click", playBoth);
    $("#tz-redo", screen).addEventListener("click", () => { stopPlay(); dropRecording(); S.noRec = false; askMic(() => speakRecord()); });
    $("#tz-next", screen).addEventListener("click", () => {
      stopPlay(); dropRecording();
      if (S.idx + 1 < itemsFor(S.ex).length) { S.idx++; speakListen(true); }
      else { doneScreen(); }
    });
    if (autoplay) playBoth();
  }

  function speakMic() {
    S.view = "mic";
    releaseStream();
    showOnly();
    const meta = exMeta(S.ex);
    screen.innerHTML = head(meta.full, "Mikrofon") +
      '<div class="sp-body">' + steps(2) +
      '<div class="sp-warn"><div class="ico">🎙️</div><h3>Kein Zugriff auf das Mikrofon</h3>' +
      "<p>Zum Aufnehmen braucht die Übung dein Mikrofon. Erlaube den Zugriff, dann kannst du dich aufnehmen.</p>" +
      '<div class="how">iPhone/iPad: Einstellungen → Safari → Mikrofon → Erlauben</div>' +
      '<p class="sp-note">Du kannst auch ohne Aufnahme laut nachsprechen und mit der Lehrerin vergleichen.</p></div></div>' +
      '<div class="sp-bar"><button type="button" class="sp-btn cta" id="tz-retry">🎤 Mikrofon erneut fragen</button>' +
      '<button type="button" class="sp-btn ghost" id="tz-skip">🔊 Ohne Aufnahme weitermachen</button></div>';
    wireHead(() => speakListen(false));
    $("#tz-retry", screen).addEventListener("click", () => askMic(() => speakRecord()));
    $("#tz-skip", screen).addEventListener("click", () => { S.noRec = true; dropRecording(); speakCompare(true); });
  }

  /* ---------- 2. Töne · Lesen & Schreiben ---------- */
  function toneLSScreen(autoplay) {
    stopPlay(); stopRec(true); detachKey();
    S.view = "tl";
    showOnly();
    const it = cur();
    const list = itemsFor("tl");
    const grid = TONE_OPTS.map((w) => {
      let cls = "tl-opt";
      if (S.checked) {
        if (w === it.vi) cls += " ok";
        else if (w === S.selTone) cls += " bad";
      } else if (w === S.selTone) {
        cls += " sel";
      }
      return '<button type="button" class="' + cls + '" data-w="' + esc(w) + '" lang="vi"' + (S.checked ? " disabled" : "") + ">" + esc(w) + "</button>";
    }).join("");
    const fb = S.checked
      ? '<div class="tz-fb ' + (S.correct ? "ok" : "bad") + '">' +
        (S.correct
          ? "✓ Richtig! " + esc(it.vi) + " = " + esc(it.de)
          : "✗ Nicht ganz – richtig ist: " + esc(it.vi) + " (" + esc(it.de) + ")") + "</div>"
      : "";
    const btnLabel = S.checked ? (S.idx + 1 < list.length ? "Weiter ▶" : "Fertig") : "Prüfen";
    screen.innerHTML = head("Töne · Lesen & Schreiben", "Welches Wort hörst du?") +
      '<div class="sp-body">' + countHTML() +
      '<div class="tl-listen"><button type="button" class="tl-play" id="tz-tl-play" aria-label="Anhören">🔊</button>' +
      '<div class="tl-txt"><div class="tl-big">Anhören</div><div class="tl-sub">Tippe auf den Lautsprecher, so oft du willst.</div></div></div>' +
      '<p class="tl-q">Tippe die Schreibweise mit dem richtigen Tonzeichen.</p>' +
      '<div class="tl-grid" id="tz-tl-grid">' + grid + "</div>" +
      "</div>" +
      '<div class="sp-bar">' + fb +
      '<button type="button" class="sp-btn cta" id="tz-tl-cta"' + (!S.checked && !S.selTone ? " disabled" : "") + ">" + btnLabel + "</button></div>";
    wireHead(menuScreen);
    const playTone = () => {
      const btn = $("#tz-tl-play", screen);
      if (btn) btn.classList.add("playing");
      playUrl(it.audio, () => {
        const b2 = $("#tz-tl-play", screen);
        if (b2) b2.classList.remove("playing");
      });
    };
    $("#tz-tl-play", screen).addEventListener("click", playTone);
    $("#tz-tl-grid", screen).addEventListener("click", (e) => {
      if (S.checked) return;
      const b = e.target.closest("[data-w]");
      if (!b) return;
      S.selTone = b.dataset.w;
      toneLSScreen(false);
    });
    $("#tz-tl-cta", screen).addEventListener("click", () => {
      if (!S.checked) {
        if (!S.selTone) return;
        S.checked = true;
        S.correct = (S.selTone === it.vi);
        if (S.correct) S.score++;
        toneLSScreen(false);
      } else {
        if (S.idx + 1 < list.length) {
          S.idx++; S.selTone = ""; S.checked = false; S.correct = false;
          toneLSScreen(true);
        } else {
          doneScreen();
        }
      }
    });
    if (autoplay) playTone();
  }

  /* ---------- 4. Zahlen beim Bezahlen · Lesen & Schreiben ---------- */
  function zahlLSScreen(autoplay) {
    stopPlay(); stopRec(true); detachKey();
    S.view = "zl";
    showOnly();
    const it = cur();
    const list = itemsFor("zl");
    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "000", "0", "del"];
    const valHTML = S.numInput
      ? esc(fmtNum(S.numInput)) + '<span class="cur">₫</span>'
      : '<span class="ph">0</span><span class="cur">₫</span>';
    const fieldCls = "zl-field" + (S.checked ? (S.correct ? " ok" : " bad") : "");
    const fb = S.checked
      ? '<div class="tz-fb ' + (S.correct ? "ok" : "bad") + '">' +
        (S.correct
          ? "✓ Richtig! " + fmtNum(it.num) + " ₫ · " + esc(it.de)
          : "✗ Nicht ganz – richtig ist: " + fmtNum(it.num) + " ₫ (" + esc(it.de) + ")") + "</div>"
      : "";
    const btnLabel = S.checked ? (S.idx + 1 < list.length ? "Weiter ▶" : "Fertig") : "Prüfen";
    screen.innerHTML = head("Zahlen beim Bezahlen · Lesen & Schreiben", "Welche Zahl ist das?") +
      '<div class="sp-body">' + countHTML() +
      '<div class="zl-price"><button type="button" class="tl-play small" id="tz-zl-play" aria-label="Anhören">🔊</button>' +
      '<div class="zl-vn" lang="vi">' + esc(it.vi) + "</div>" +
      '<div class="zl-hint">Lies den Preis oder hör ihn an.</div></div>' +
      '<div class="' + fieldCls + '" id="tz-zl-field"><div class="zl-lab">Deine Zahl</div><div class="zl-val" id="tz-zl-val">' + valHTML + "</div></div>" +
      '<div class="zl-pad" id="tz-zl-pad">' + keys.map((k) =>
        '<button type="button" class="zl-key' + (k === "del" ? " del" : "") + '" data-k="' + k + '"' +
        (k === "del" ? ' aria-label="Löschen"' : "") + (S.checked ? " disabled" : "") + ">" +
        (k === "del" ? DEL_SVG : k) + "</button>"
      ).join("") + "</div>" +
      "</div>" +
      '<div class="sp-bar">' + fb +
      '<button type="button" class="sp-btn cta" id="tz-zl-cta"' + (!S.checked && !S.numInput ? " disabled" : "") + ">" + btnLabel + "</button></div>";
    wireHead(menuScreen);

    const playPrice = () => {
      const btn = $("#tz-zl-play", screen);
      if (btn) btn.classList.add("playing");
      playUrl(it.audio, () => {
        const b2 = $("#tz-zl-play", screen);
        if (b2) b2.classList.remove("playing");
      });
    };
    const updateVal = () => {
      const v = $("#tz-zl-val", screen);
      if (v) v.innerHTML = S.numInput ? esc(fmtNum(S.numInput)) + '<span class="cur">₫</span>' : '<span class="ph">0</span><span class="cur">₫</span>';
      const cta = $("#tz-zl-cta", screen);
      if (cta && !S.checked) cta.disabled = !S.numInput;
    };
    const pressKey = (k) => {
      if (S.checked) return;
      if (k === "del") {
        S.numInput = S.numInput.slice(0, -1);
      } else {
        if (!S.numInput && (k === "0" || k === "000")) return;
        const next = S.numInput + k;
        if (next.length > 9) return;
        S.numInput = next;
      }
      updateVal();
    };
    const doAction = () => {
      if (!S.checked) {
        if (!S.numInput) return;
        S.checked = true;
        S.correct = (Number(S.numInput) === it.num);
        if (S.correct) S.score++;
        zahlLSScreen(false);
      } else {
        if (S.idx + 1 < list.length) {
          S.idx++; S.numInput = ""; S.checked = false; S.correct = false;
          zahlLSScreen(false);
        } else {
          doneScreen();
        }
      }
    };

    $("#tz-zl-play", screen).addEventListener("click", playPrice);
    $("#tz-zl-pad", screen).addEventListener("click", (e) => {
      const b = e.target.closest("[data-k]");
      if (b) pressKey(b.dataset.k);
    });
    $("#tz-zl-cta", screen).addEventListener("click", doAction);
    attachKey((ev) => {
      if (!isOpen() || S.view !== "zl") return;
      if (ev.key >= "0" && ev.key <= "9") { ev.preventDefault(); pressKey(ev.key); }
      else if (ev.key === "Backspace") { ev.preventDefault(); pressKey("del"); }
      else if (ev.key === "Enter") { ev.preventDefault(); doAction(); }
    });
    if (autoplay) playPrice();
  }

  /* ---------- Abschluss ---------- */
  function doneScreen() {
    stopPlay(); stopRec(true); detachKey();
    S.view = "done";
    showOnly();
    const meta = exMeta(S.ex);
    const total = itemsFor(S.ex).length;
    const isQuiz = (S.ex === "tl" || S.ex === "zl");
    const msg = isQuiz
      ? S.score + " von " + total + " richtig beantwortet."
      : "Alle " + total + (S.ex === "ts" ? " Wörter" : " Preise") + " durchgesprochen.";
    screen.innerHTML = head(meta.full, "Fertig!") +
      '<div class="sp-body"><div class="tz-done"><div class="ico">🎉</div><h3>Geschafft!</h3><p>' + esc(msg) + "</p></div></div>" +
      '<div class="sp-bar"><button type="button" class="sp-btn cta" id="tz-again-all">🔁 Nochmal üben</button>' +
      '<button type="button" class="sp-btn ghost" id="tz-to-menu">Zur Auswahl</button></div>';
    wireHead(menuScreen);
    $("#tz-again-all", screen).addEventListener("click", () => openExercise(S.ex, 0));
    $("#tz-to-menu", screen).addEventListener("click", menuScreen);
  }

  /* ---------- Öffnen ---------- */
  function openExercise(id, startIdx) {
    stopAll();
    const meta = exMeta(id);
    S.ex = meta.id;
    S.idx = Math.max(0, Math.min(itemsFor(meta.id).length - 1, startIdx || 0));
    S.selTone = "";
    S.numInput = "";
    S.checked = false;
    S.correct = false;
    S.score = 0;
    saveLast(meta);
    if (window.HOME && window.HOME.markPracticed) window.HOME.markPracticed();
    if ((meta.id === "ts" || meta.id === "zs") && window.SPRECHEN && window.SPRECHEN.startCustom) {
      const isTone = meta.id === "ts";
      const list = itemsFor(meta.id).map((it) => ({ s: it.de, t: it.vi, audio: it.audio }));
      window.SPRECHEN.startCustom({
        kind: isTone ? "wort" : "szene",
        id: "tz-" + meta.id,
        title: isTone ? "Töne" : "Zahlen beim Bezahlen",
        emoji: isTone ? "🎵" : "💵",
        countLabel: isTone ? "Wort" : "Preis",
        items: list,
        startIdx: S.idx,
        onBack: () => menuScreen(),
        onDone: () => doneScreen(),
      });
      return;
    }
    if (meta.id === "ts" || meta.id === "zs") speakListen(true);
    else if (meta.id === "tl") toneLSScreen(true);
    else if (meta.id === "zl") zahlLSScreen(false);
  }

  function open() {
    if (window.SPRECHEN && window.SPRECHEN.stopAll) window.SPRECHEN.stopAll();
    menuScreen();
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && isOpen() && S.view === "record") { stopRec(true); speakListen(false); }
  });

  window.TOENE_ZAHLEN = {
    open,
    openExercise,
    stopAll,
    lastLabel,
    TONE_ITEMS,
    ZAHL_ITEMS,
    get state() { return S; },
  };
})();
