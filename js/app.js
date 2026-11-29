/* easy Talk – Sätze bauen V1 */
(function () {
  "use strict";
  const DATA = window.SATZBAU_DATA;
  const STORE = "easytalk_satzbau_v1";
  const ACCENTS = [
    { id: "terra", name: "Terracotta", color: "#E86A58" },
    { id: "amber", name: "Amber", color: "#E3B56A" },
    { id: "jade", name: "Jade", color: "#2AA89A" },
    { id: "coral", name: "Koralle", color: "#FF7A6A" },
    { id: "ocean", name: "Ozean", color: "#4E9BB5" },
    { id: "violet", name: "Violett", color: "#8B7ACB" },
  ];

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  let settings = { theme: "light", accent: "terra" };
  let stats = { points: 0, streak: 0, bestStreak: 0, done: {} };
  let game = null;
  let audio = { el: null, rate: "slow" };
  let drag = null;

  function load() {
    try {
      const raw = localStorage.getItem(STORE);
      if (!raw) return;
      const o = JSON.parse(raw);
      if (o.settings) settings = Object.assign(settings, o.settings);
      if (o.stats) stats = Object.assign(stats, o.stats);
    } catch (e) { /* ignore */ }
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify({ settings, stats })); }
    catch (e) { /* ignore */ }
  }
  function applyTheme() {
    document.documentElement.dataset.theme = settings.theme;
    document.documentElement.dataset.accent = settings.accent;
  }

  function show(name) {
    $$(".screen").forEach((s) => s.classList.toggle("on", s.id === "screen-" + name));
  }

  function flagSVGs() {
    return `<span class="flag" title="Deutsch"><svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="20" fill="#000"/><rect y="6.66" width="28" height="6.67" fill="#DD0000"/><rect y="13.33" width="28" height="6.67" fill="#FFCE00"/></svg></span>
      <span>DE</span><span style="opacity:.5">·</span>
      <span class="flag" title="Tiếng Việt"><svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="20" fill="#DA251D"/><polygon fill="#FF0" points="14,4.2 15.7,9.4 21.2,9.4 16.7,12.6 18.4,17.8 14,14.6 9.6,17.8 11.3,12.6 6.8,9.4 12.3,9.4"/></svg></span>
      <span>VN</span>`;
  }
  function iconGear() {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`;
  }
  function iconBack() { return "←"; }

  /* ---------- Start ---------- */
  let pick = { mode: "satz", topic: "cafe", level: "leicht" };

  const MODE_META = {
    satz: {
      title: "Sätze bauen",
      blurb: "Wörter schweben über den Bildschirm. Zieh die richtigen in die Satzzone, prüfe und hör die Lehrerin.",
      levels: [
        { id: "leicht", name: "Leicht", items: ["3–5 Wörter, langsames Schweben", "Deutscher Zielsatz oben", "Kleine Bedeutung unter jeder Karte"] },
        { id: "mittel", name: "Mittel", items: ["Ohne deutschen Zielsatz", "Ohne Übersetzung auf den Karten", "Ablenker mit ähnlichem Klang"] },
        { id: "schwer", name: "Schwer", items: ["Längere Sätze, Zeitlimit", "Nur Themenhinweis", "Karten bewegen sich schneller"] },
      ],
    },
    vokabel: {
      title: "Vokabeln zuordnen",
      blurb: "Zieh das vietnamesische Wort auf die deutsche Bedeutung. Antippen geht auch. Die Lehrerin spricht jedes Wort vor.",
      levels: [
        { id: "leicht", name: "Leicht", items: ["Wenige Wortpaare (je 4)", "Alle Bedeutungen sichtbar", "Ohne Ablenker"] },
        { id: "mittel", name: "Mittel", items: ["Mehr Paare (je 6)", "Zuordnen ohne Extra-Hilfe", "Ohne Ablenker"] },
        { id: "schwer", name: "Schwer", items: ["Noch mehr Paare (je 7–8)", "Ähnlich klingende Ablenker", "Genau hinhören"] },
      ],
    },
    luecke: {
      title: "Lücke füllen",
      blurb: "Was passt in die Lücke? Zieh oder tippe das passende Wort – zum Beispiel muốn, đang, sẽ oder ein Verb zum Objekt.",
      levels: [
        { id: "leicht", name: "Leicht", items: ["Kurze Sätze, 3 Optionen", "Deutscher Hinweis sichtbar", "Klare Auswahl"] },
        { id: "mittel", name: "Mittel", items: ["4 Optionen", "Kurzer deutscher Hinweis", "Ähnliche Fallen möglich"] },
        { id: "schwer", name: "Schwer", items: ["5 Optionen", "Zeitmarker und Modalverben", "Ähnlich klingende Alternativen"] },
      ],
    },
  };

  function startFromPick() {
    if (pick.mode === "vokabel") return startVocab(pick.topic, pick.level);
    if (pick.mode === "luecke") return startGap(pick.topic, pick.level);
    startGame(pick.topic, pick.level);
  }

  function audioUrl(id, rate) {
    const keys = [];
    if (rate) keys.push(id + "_" + rate);
    keys.push(id + "_normal", id + "_slow");
    if (window.SATZBAU_AUDIO) {
      for (let i = 0; i < keys.length; i++) {
        if (window.SATZBAU_AUDIO[keys[i]]) return window.SATZBAU_AUDIO[keys[i]];
      }
    }
    return "audio/" + keys[0] + ".mp3";
  }
  function playAudio(id, rate) {
    const src = audioUrl(id, rate || audio.rate);
    if (audio.el) { try { audio.el.pause(); } catch (e) {} }
    audio.el = new Audio(src);
    audio.el.play().catch(() => toast("Tippe noch einmal auf Anhören."));
  }

  function renderStart() {
    const root = $("#screen-start");
    const topics = DATA.topics.concat(DATA.lockedTopics);
    root.innerHTML = `
      <div class="topbar">
        <img class="logo" src="${window.SATZBAU_LOGO || "assets/logo.png"}" alt="easy Talk">
        <div class="brand-spacer"></div>
        <div class="flags">${flagSVGs()}</div>
        <button class="icon-btn" id="btn-settings" aria-label="Einstellungen">${iconGear()}</button>
      </div>
      <div class="hero">
        <h1>${esc(MODE_META[pick.mode].title)}</h1>
        <p>${esc(MODE_META[pick.mode].blurb)}</p>
      </div>
      <div class="panel">
        <div class="section-label">Spielmodus</div>
        <div class="modes" id="mode-grid"></div>
      </div>
      <div class="panel">
        <div class="section-label">Thema wählen</div>
        <div class="topics" id="topic-grid"></div>
      </div>
      <div class="panel">
        <div class="section-label">Schwierigkeit</div>
        <div class="levels" id="level-grid"></div>
      </div>
      <div class="cta-wrap"><button class="btn btn-cta" id="btn-start">Spiel starten</button></div>
      <div class="foot-note">easy Talk · Vietnamesisch (Hanoi) für Deutschsprachige · Stand bleibt auf diesem Gerät</div>`;

    const tg = $("#topic-grid");
    topics.forEach((t) => {
      const locked = !!t.subtitle && t.subtitle.indexOf("demnächst") >= 0;
      const b = document.createElement("button");
      b.className = "topic" + (t.id === pick.topic ? " on" : "") + (locked ? " locked" : "");
      b.type = "button";
      b.dataset.id = t.id;
      b.disabled = locked;
      b.innerHTML = `<div class="ico">${t.emoji}</div><h3>${t.title}</h3><small>${t.subtitle}</small>`;
      if (!locked) b.addEventListener("click", () => { pick.topic = t.id; renderStart(); });
      tg.appendChild(b);
    });

    const modes = [
      { id: "satz", title: "Sätze bauen", ico: "🧩", sub: "Wörter in die Satzzone ziehen" },
      { id: "vokabel", title: "Vokabeln zuordnen", ico: "🔗", sub: "Wort und Bedeutung verbinden" },
      { id: "luecke", title: "Lücke füllen", ico: "✍️", sub: "Das passende Wort einsetzen" },
    ];
    const mg = $("#mode-grid");
    modes.forEach((m) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mode" + (m.id === pick.mode ? " on" : "");
      b.innerHTML = `<span class="ico">${m.ico}</span><h3>${m.title}</h3><small>${m.sub}</small>`;
      b.addEventListener("click", () => { pick.mode = m.id; renderStart(); });
      mg.appendChild(b);
    });

    const levels = MODE_META[pick.mode].levels;
    const lg = $("#level-grid");
    levels.forEach((lv) => {
      const b = document.createElement("button");
      b.className = "level" + (lv.id === pick.level ? " on" : "");
      b.type = "button";
      b.innerHTML = `<div class="lvl-name">${lv.name}</div><ul>${lv.items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
      b.addEventListener("click", () => { pick.level = lv.id; renderStart(); });
      lg.appendChild(b);
    });

    $("#btn-settings").addEventListener("click", renderSettings);
    $("#btn-start").addEventListener("click", () => startFromPick());
    show("start");
  }

  function renderSettings() {
    const root = $("#screen-settings");
    root.innerHTML = `
      <div class="topbar">
        <button class="icon-btn" id="set-back" aria-label="Zurück">${iconBack()}</button>
        <div class="game-meta"><div class="where">easy Talk</div><h2>Einstellungen</h2></div>
        <div class="flags">${flagSVGs()}</div>
      </div>
      <div class="settings-grid">
        <div class="panel" style="margin:0">
          <div class="section-label">Darstellung</div>
          <div class="theme-switch" id="theme-switch">
            <button type="button" data-theme="light" class="${settings.theme === "light" ? "on" : ""}">☀ Hell</button>
            <button type="button" data-theme="dark" class="${settings.theme === "dark" ? "on" : ""}">🌙 Dunkel</button>
          </div>
        </div>
        <div class="panel" style="margin:0">
          <div class="section-label">Akzentfarbe</div>
          <div class="swatches" id="swatches"></div>
        </div>
      </div>
      <div class="panel">
        <div class="section-label">Vorschau</div>
        <div class="preview-row">
          <div class="pcard"><span class="vn">cà phê</span><span class="de">Kaffee</span></div>
          <div class="pcard"><span class="vn">sữa</span><span class="de">Milch</span></div>
          <div class="pcard"><span class="vn">xoài</span><span class="de">Mango</span></div>
        </div>
        <div class="cta-wrap" style="padding-top:8px"><button class="btn btn-cta" id="set-ok">Passt so</button></div>
      </div>
      <div class="foot-note">Punkte ${stats.points} · beste Serie ${stats.bestStreak} · gespeichert nur auf diesem Gerät</div>`;
    $("#swatches").innerHTML = ACCENTS.map((a) =>
      `<button type="button" class="swatch${settings.accent === a.id ? " on" : ""}" data-accent="${a.id}" title="${a.name}" style="background:${a.color}"></button>`
    ).join("");
    $("#theme-switch").addEventListener("click", (e) => {
      const b = e.target.closest("[data-theme]");
      if (!b) return;
      settings.theme = b.dataset.theme;
      applyTheme(); save(); renderSettings();
    });
    $("#swatches").addEventListener("click", (e) => {
      const b = e.target.closest("[data-accent]");
      if (!b) return;
      settings.accent = b.dataset.accent;
      applyTheme(); save(); renderSettings();
    });
    $("#set-back").addEventListener("click", renderStart);
    $("#set-ok").addEventListener("click", renderStart);
    show("settings");
  }

  /* ---------- Game ---------- */
  function sentencesFor(topic, level) {
    return DATA.sentences.filter((s) => s.topic === topic && s.level === level);
  }

  function uniqueKey(t) { return t.replace(/\s+/g, " ").trim(); }

  function buildDeck(sent) {
    const solKeys = new Set(sent.tokens.map((x) => uniqueKey(x.t)));
    const cards = sent.tokens.map((x, i) => ({
      id: "sol-" + i, t: x.t, d: x.d, kind: "sol",
    }));
    const pool = (DATA.distractors[sent.topic] || []).filter((w) => !solKeys.has(uniqueKey(w.t)));
    // Prefer sound-alikes on mittel/schwer
    const prefer = [];
    if (sent.level !== "leicht") {
      DATA.soundAlikes.forEach(([a, b]) => {
        const hasA = solKeys.has(a) || [...solKeys].some((k) => k.replace(/[?,.!]/g, "") === a);
        const hasB = solKeys.has(b);
        if (hasA && !hasB) {
          const hit = pool.find((p) => p.t === b);
          if (hit) prefer.push(hit);
        }
        if ((solKeys.has(b) || [...solKeys].some((k) => k.replace(/[?,.!]/g, "") === b)) && !solKeys.has(a)) {
          const hit = pool.find((p) => p.t === a);
          if (hit) prefer.push(hit);
        }
      });
    }
    const rest = pool.filter((p) => !prefer.some((x) => x.t === p.t));
    shuffle(rest);
    const need = Math.max(0, 20 - cards.length);
    const chosen = prefer.concat(rest).slice(0, need);
    chosen.forEach((w, i) => cards.push({ id: "d-" + i, t: w.t, d: w.d, kind: "dist" }));
    shuffle(cards);
    return cards;
  }

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startGame(topic, level) {
    const list = sentencesFor(topic, level);
    if (!list.length) return toast("Keine Sätze für diese Auswahl.");
    game = {
      topic, level,
      queue: list.slice(),
      index: 0,
      zone: [],
      pond: [],
      result: null,
      remaining: 0,
      timerId: null,
      timedOut: false,
    };
    loadSentence();
  }

  function timeFor(sent) {
    return Math.min(45, Math.max(28, 8 + sent.tokens.length * 4));
  }

  function clearTimer() {
    if (game && game.timerId) { clearInterval(game.timerId); game.timerId = null; }
  }

  function loadSentence() {
    clearTimer();
    const sent = game.queue[game.index];
    game.zone = [];
    game.pond = buildDeck(sent);
    game.result = null;
    game.timedOut = false;
    if (game.level === "schwer") {
      game.remaining = timeFor(sent);
      game.timerId = setInterval(() => {
        game.remaining -= 0.1;
        updateTimer();
        if (game.remaining <= 0) {
          game.remaining = 0;
          game.timedOut = true;
          clearTimer();
          doCheck(true);
        }
      }, 100);
    }
    renderGame();
  }

  function topicTitle() {
    const t = DATA.topics.find((x) => x.id === game.topic);
    return t ? t.title : game.topic;
  }
  function levelLabel() {
    return game.level === "leicht" ? "Leicht" : game.level === "mittel" ? "Mittel" : "Schwer";
  }

  function cleanupDragNodes() {
    $$("body > .card, body > .placed").forEach((n) => n.remove());
  }

  function renderGame() {
    cleanupDragNodes();
    const sent = game.queue[game.index];
    const easy = game.level === "leicht";
    const n = game.queue.length;
    const i = game.index + 1;
    const root = $("#screen-game");
    const showResult = !!game.result;

    const promptHtml = easy
      ? `<div class="prompt"><span class="tag">Zielsatz auf Deutsch</span><p class="de">${esc(sent.de)}</p></div>`
      : `<div class="hintbox"><div class="hint-ico">${sent.icon || "💡"}</div>
           <div class="hint-text"><h3>${esc(topicTitle())} · ${esc(sent.hint)}</h3>
           <p>Kein deutscher Satz auf dieser Stufe — nur der Themenhinweis.</p></div></div>`;

    const resultHtml = showResult ? renderResultBlock(sent) : "";
    const zoneCards = showResult ? game.result.zoneView : game.zone;

    root.innerHTML = `
      <div class="game-top">
        <button class="icon-btn" id="g-back" aria-label="Zurück">${iconBack()}</button>
        <div class="game-meta"><div class="where">${esc(topicTitle())} · ${levelLabel()}${showResult ? " · Nach dem Prüfen" : ""}</div>
          <h2>${showResult ? (game.result.perfect ? "Geschafft!" : "Fast geschafft!") : "Sätze bauen"}</h2></div>
        <div class="stats">
          <div class="stat"><small>Punkte</small><b id="stat-points">${stats.points}</b></div>
          <div class="stat streak"><small>Serie</small><b>🔥 ${stats.streak}</b></div>
          ${game.level === "schwer" && !showResult ? `<div class="stat timer${game.remaining <= 8 ? " low" : ""}" id="stat-timer"><small>Zeit</small><b>${fmtTime(game.remaining)}</b></div>` : ""}
          <div class="progress-wrap"><small>Fortschritt</small><b>${i} / ${n}</b>
            <div class="bar"><i style="width:${((i - (showResult ? 0 : 1)) / n) * 100}%"></i></div>
          </div>
        </div>
        <div class="flags">${flagSVGs()}</div>
      </div>
      ${promptHtml}
      <div class="pond" id="pond" style="${showResult ? "display:none" : ""}">
        <div class="pond-label">${easy ? "Wortkarten schweben · Richtige + Ablenker" : "Karten ohne Bedeutung · " + (game.level === "schwer" ? "schnellere Bewegung" : "ähnliche Ablenker")}</div>
      </div>
      <div class="zone-wrap">
        <div class="zone-label"><span>${showResult ? "Dein Satz" : "Satzzone"}</span>
          ${showResult ? `<ul class="legend"><li><i class="dot ok"></i><b>Grün</b> richtige Stelle</li><li><i class="dot warn"></i><b>Gelb</b> falsche Stelle</li><li><i class="dot bad"></i><b>Rot</b> gehört nicht rein</li></ul>`
            : `<em>Karten hier ablegen und sortieren</em>`}
        </div>
        <div class="zone" id="zone"></div>
      </div>
      ${resultHtml}
      <div class="actions" id="actions"></div>`;

    $("#g-back").addEventListener("click", () => { clearTimer(); renderStart(); });

    renderZone(zoneCards, showResult, easy);
    renderActions(showResult);
    show("game");
    if (!showResult) {
      layoutPond(easy);
      bindPondDrag();
    }
  }

  function renderResultBlock(sent) {
    const r = game.result;
    const extra = [];
    if (r.missing.length) extra.push("Es fehlt: " + r.missing.map((t) => "„" + t + "“").join(", ") + ".");
    if (r.extras.length) extra.push("Gehört nicht in den Satz: " + r.extras.map((t) => "„" + t + "“").join(", ") + ".");
    if (game.timedOut) extra.unshift("Die Zeit war um.");
    return `<div class="result-row">
      <div class="tip"><div class="lbl">💡 Tipp</div><p>${esc(sent.tip)}</p>${extra.length ? `<p>${esc(extra.join(" "))}</p>` : ""}</div>
      <div class="solution"><div class="lbl">Richtige Lösung</div>
        <p class="vn-sol">${esc(sent.vi)}</p>
        <p class="de-sol">${esc(sent.de)}</p>
      </div>
    </div>`;
  }

  function renderZone(cards, locked, easy) {
    const zone = $("#zone");
    zone.innerHTML = "";
    const expected = game.queue[game.index].tokens.length;
    const nSlots = Math.max(expected, cards.length, 1);
    cards.forEach((c, idx) => {
      const el = document.createElement("div");
      el.className = "placed" + (c.mark ? " " + c.mark : "");
      el.dataset.id = c.id;
      el.innerHTML = `<span class="vn">${esc(c.t)}</span>${easy ? `<span class="de-mini">${esc(c.d || "")}</span>` : ""}`;
      if (!locked) bindZoneCard(el, idx);
      zone.appendChild(el);
    });
    for (let i = cards.length; i < expected; i++) {
      const sl = document.createElement("div");
      sl.className = "slot";
      zone.appendChild(sl);
    }
    if (!locked) bindZoneDrop(zone);
  }

  function renderActions(showResult) {
    const box = $("#actions");
    if (showResult) {
      const last = game.index >= game.queue.length - 1;
      box.innerHTML = `
        <button class="btn btn-primary" id="a-next">${last ? "Fertig" : "Nächster Satz"}</button>
        <div class="listen-group">
          <button class="btn btn-jade" id="a-listen">🔊 Lösung anhören</button>
          <div class="seg">
            <button type="button" data-rate="slow" class="${audio.rate === "slow" ? "on" : ""}">Langsam</button>
            <button type="button" data-rate="normal" class="${audio.rate === "normal" ? "on" : ""}">Normal</button>
          </div>
        </div>
        <button class="btn btn-ghost" id="a-retry">Nochmal versuchen</button>`;
      $("#a-next").addEventListener("click", nextSentence);
      $("#a-retry").addEventListener("click", () => { game.result = null; game.timedOut = false; if (game.level === "schwer") { game.remaining = timeFor(game.queue[game.index]); } loadSentence(); });
    } else {
      box.innerHTML = `
        <button class="btn btn-primary" id="a-check">Prüfen</button>
        <div class="listen-group">
          <button class="btn btn-jade" id="a-listen">🔊 Anhören</button>
          <div class="seg">
            <button type="button" data-rate="slow" class="${audio.rate === "slow" ? "on" : ""}">Langsam</button>
            <button type="button" data-rate="normal" class="${audio.rate === "normal" ? "on" : ""}">Normal</button>
          </div>
        </div>
        <button class="btn btn-ghost" id="a-reset">Zurücksetzen</button>`;
      $("#a-check").addEventListener("click", () => doCheck(false));
      $("#a-reset").addEventListener("click", resetZone);
    }
    box.querySelectorAll("[data-rate]").forEach((b) => {
      b.addEventListener("click", () => { audio.rate = b.dataset.rate; renderGame(); });
    });
    $("#a-listen").addEventListener("click", playListen);
  }

  function fmtTime(s) {
    s = Math.max(0, Math.ceil(s));
    return "0:" + String(s).padStart(2, "0");
  }
  function updateTimer() {
    const el = $("#stat-timer");
    if (!el) return;
    el.classList.toggle("low", game.remaining <= 8);
    $("b", el).textContent = fmtTime(game.remaining);
  }

  /* ---------- Pond layout + drag ---------- */
  function layoutPond(easy) {
    const pond = $("#pond");
    const cards = game.pond;
    const els = [];
    cards.forEach((c, i) => {
      const el = document.createElement("div");
      const rot = (i % 7) * 3 - 9;
      const cls = "float" + "ABC"[i % 3];
      const spd = game.level === "schwer" ? 6 + (i % 4) : game.level === "mittel" ? 10 + (i % 5) : 13 + (i % 6);
      el.className = "card " + cls + (c.t.length > 6 ? " wide" : "");
      el.dataset.id = c.id;
      el.style.setProperty("--rot", rot + "deg");
      el.style.setProperty("--spd", spd + "s");
      el.style.visibility = "hidden";
      el.innerHTML = `<span class="vn">${esc(c.t)}</span>${easy ? `<span class="de-mini">${esc(c.d || "")}</span>` : ""}`;
      pond.appendChild(el);
      els.push(el);
    });
    const W = pond.clientWidth, H = pond.clientHeight;
    const labelH = 26;
    const maxW = Math.max.apply(null, els.map((e) => e.offsetWidth).concat([80]));
    const maxH = Math.max.apply(null, els.map((e) => e.offsetHeight).concat([44]));
    const n = els.length;
    const maxCols = Math.max(2, Math.floor((W - 16) / (maxW + 8)));
    let cols = Math.min(n, maxCols);
    if (H >= 280) {
      const wantCols = Math.max(2, Math.ceil(n / Math.min(4, n)));
      cols = Math.min(maxCols, wantCols);
    }
    const rows = Math.ceil(n / cols);
    const cellW = (W - 16) / cols;
    const cellH = maxH + 10;
    const blockH = rows * cellH;
    const innerH = Math.max(H - labelH - 8, blockH);
    const top0 = labelH + Math.max(0, (innerH - blockH) / 2);
    let spacer = pond.querySelector(".pond-spacer");
    if (!spacer) {
      spacer = document.createElement("div");
      spacer.className = "pond-spacer";
      spacer.style.pointerEvents = "none";
      pond.appendChild(spacer);
    }
    spacer.style.height = (top0 + blockH + 8) + "px";
    pond.style.overflowY = (top0 + blockH + 8 > H) ? "auto" : "hidden";
    els.forEach((el, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      const jx = ((i * 37) % 11) - 5;
      const jy = ((i * 19) % 9) - 4;
      let left = 8 + col * cellW + (cellW - el.offsetWidth) / 2 + jx;
      let top = top0 + row * cellH + Math.max(0, (cellH - el.offsetHeight) / 2) + jy;
      left = Math.max(6, Math.min(W - el.offsetWidth - 6, left));
      el.style.left = left + "px";
      el.style.top = top + "px";
      el.style.visibility = "visible";
    });
  }

  function bindPondDrag() {
    $$("#pond .card").forEach((el) => {
      el.addEventListener("pointerdown", (e) => beginDrag(e, el, "pond"));
    });
  }
  function bindZoneCard(el, idx) {
    el.addEventListener("pointerdown", (e) => beginDrag(e, el, "zone", idx));
  }
  function bindZoneDrop(zone) {
    zone.addEventListener("pointerup", () => {});
  }

  function beginDrag(e, el, from, fromIdx) {
    if (game.result) return;
    if (e.button != null && e.button !== 0) return;
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    const rect = el.getBoundingClientRect();
    drag = {
      el, from, fromIdx,
      id: el.dataset.id,
      ox: e.clientX - rect.left,
      oy: e.clientY - rect.top,
      w: rect.width, h: rect.height,
    };
    el.classList.add("dragging");
    el.style.position = "fixed";
    el.style.left = rect.left + "px";
    el.style.top = rect.top + "px";
    el.style.width = rect.width + "px";
    el.style.margin = "0";
    el.style.zIndex = "60";
    el.style.animation = "none";
    document.body.appendChild(el);
    const move = (ev) => {
      if (!drag) return;
      ev.preventDefault();
      el.style.left = ev.clientX - drag.ox + "px";
      el.style.top = ev.clientY - drag.oy + "px";
      const z = $("#zone");
      if (z) z.classList.toggle("over", hit(ev, z));
    };
    const up = (ev) => {
      el.releasePointerCapture(ev.pointerId);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      finishDrag(ev);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  }

  function hit(ev, node) {
    const r = node.getBoundingClientRect();
    return ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
  }

  function takeCard(id) {
    let i = game.pond.findIndex((c) => c.id === id);
    if (i >= 0) return game.pond.splice(i, 1)[0];
    i = game.zone.findIndex((c) => c.id === id);
    if (i >= 0) return game.zone.splice(i, 1)[0];
    return null;
  }

  function finishDrag(ev) {
    const d = drag; drag = null;
    const zone = $("#zone");
    const pond = $("#pond");
    if (zone) zone.classList.remove("over");
    if (d && d.el && d.el.parentNode) d.el.remove();
    if (!d) return;
    const card = takeCard(d.id);
    if (!card) { renderGame(); return; }
    if (zone && hit(ev, zone)) {
      const idx = insertIndex(zone, ev.clientX, d.el);
      game.zone.splice(Math.min(idx, game.zone.length), 0, card);
    } else {
      game.pond.push(card);
    }
    renderGame();
  }

  function insertIndex(zone, x, ignore) {
    const kids = $$(".placed", zone).filter((k) => k !== ignore);
    if (!kids.length) return 0;
    for (let i = 0; i < kids.length; i++) {
      const r = kids[i].getBoundingClientRect();
      if (x < r.left + r.width / 2) return i;
    }
    return kids.length;
  }

  function resetZone() {
    game.pond = game.pond.concat(game.zone);
    game.zone = [];
    renderGame();
  }

  /* ---------- Check / audio / next ---------- */
  function doCheck(fromTimer) {
    const sent = game.queue[game.index];
    const sol = sent.tokens.map((t) => uniqueKey(t.t));
    const used = new Array(sol.length).fill(false);
    const zoneView = game.zone.map((c, i) => {
      const key = uniqueKey(c.t);
      let mark = "bad";
      if (sol[i] && sol[i] === key) { mark = "ok"; used[i] = true; }
      return Object.assign({}, c, { mark, key });
    });
    // second pass: yellow if token exists unused in solution
    zoneView.forEach((c) => {
      if (c.mark === "ok") return;
      const j = sol.findIndex((s, k) => !used[k] && s === c.key);
      if (j >= 0) { c.mark = "warn"; used[j] = true; }
    });
    const missing = sol.filter((s, k) => !used[k]);
    const extras = zoneView.filter((c) => c.mark === "bad").map((c) => c.t);
    const perfect = zoneView.length === sol.length && zoneView.every((c) => c.mark === "ok") && !missing.length;
    const almost = !extras.length && missing.length === 0 && zoneView.every((c) => c.mark === "ok" || c.mark === "warn");

    let gained = 0;
    if (perfect) {
      gained = 20;
      stats.streak += 1;
      if (stats.streak > stats.bestStreak) stats.bestStreak = stats.streak;
    } else {
      stats.streak = 0;
      if (almost) gained = 8;
      else gained = 2 * zoneView.filter((c) => c.mark === "ok").length;
    }
    if (fromTimer && !game.zone.length) gained = 0;
    stats.points += gained;
    const key = game.topic + "-" + game.level;
    stats.done[key] = stats.done[key] || [];
    if (perfect && stats.done[key].indexOf(sent.id) < 0) stats.done[key].push(sent.id);
    save();
    clearTimer();
    game.result = { zoneView, missing, extras, perfect, gained, almost };
    renderGame();
  }

  function playListen() {
    const sent = game.queue[game.index];
    playAudio(sent.id, audio.rate);
  }

  function nextSentence() {
    if (game.index >= game.queue.length - 1) {
      toast("Runde vorbei. " + stats.points + " Punkte, Serie " + stats.streak + ".");
      clearTimer();
      renderStart();
      return;
    }
    game.index += 1;
    loadSentence();
  }

  function toast(msg) {
    let t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add("on");
    setTimeout(() => t.classList.remove("on"), 2200);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }


  /* ---------- Vokabeln zuordnen ---------- */
  function chunkSize(level) {
    return level === "leicht" ? 4 : level === "mittel" ? 6 : 8;
  }
  function startVocab(topic, level) {
    const all = (DATA.vocab[topic] || []).slice();
    shuffle(all);
    const size = chunkSize(level);
    const queue = [];
    for (let i = 0; i < all.length; i += size) queue.push(all.slice(i, i + size));
    if (!queue.length) return toast("Keine Vokabeln für dieses Thema.");
    game = { mode: "vokabel", topic, level, queue, index: 0, assigned: {}, selected: null, result: null };
    loadVocabRound();
  }
  function loadVocabRound() {
    const pairs = game.queue[game.index].slice();
    let extras = [];
    if (game.level === "schwer") {
      extras = (DATA.vocabDistractors[game.topic] || []).slice();
      shuffle(extras);
      extras = extras.slice(0, 3);
    }
    const pool = pairs.concat(extras).map((w) => Object.assign({}, w));
    shuffle(pool);
    const targets = pairs.slice();
    shuffle(targets);
    game.pool = pool;
    game.targets = targets;
    game.assigned = {}; // targetId -> word
    game.selected = null;
    game.result = null;
    renderVocab();
  }
  function renderVocab() {
    cleanupDragNodes();
    const root = $("#screen-game");
    const n = game.queue.length, i = game.index + 1;
    const showRes = !!game.result;
    const title = showRes ? (game.result.perfect ? "Geschafft!" : "Schau nochmal hin") : "Vokabeln zuordnen";
    root.innerHTML = `
      <div class="game-top">
        <button class="icon-btn" id="g-back" aria-label="Zurück">${iconBack()}</button>
        <div class="game-meta"><div class="where">${esc(topicTitle())} · ${levelLabel()}</div><h2>${title}</h2></div>
        <div class="stats">
          <div class="stat"><small>Punkte</small><b>${stats.points}</b></div>
          <div class="stat streak"><small>Serie</small><b>🔥 ${stats.streak}</b></div>
          <div class="progress-wrap"><small>Runde</small><b>${i} / ${n}</b>
            <div class="bar"><i style="width:${(i / n) * 100}%"></i></div>
          </div>
        </div>
        <div class="flags">${flagSVGs()}</div>
      </div>
      <div class="vocab-board">
        <div class="vocab-col">
          <h3>Vietnamesisch · ziehen oder antippen</h3>
          <div class="vn-pool" id="vn-pool"></div>
        </div>
        <div class="vocab-col">
          <h3>Deutsche Bedeutung</h3>
          <div class="de-targets" id="de-targets"></div>
        </div>
      </div>
      ${showRes ? `<div class="result-row" style="margin-top:10px"><div class="tip"><div class="lbl">💡 Hinweis</div><p>${esc(game.result.tip)}</p></div>
        <div class="solution"><div class="lbl">Punkte</div><p class="vn-sol">${game.result.perfect ? "Alle Paare richtig" : "Nicht alle Paare stimmen"}</p>
        <p class="de-sol">+${game.result.gained} Punkte</p></div></div>` : ""}
      <div class="actions" id="actions"></div>`;
    $("#g-back").addEventListener("click", () => { renderStart(); });
    drawVocabPool(showRes);
    drawVocabTargets(showRes);
    const box = $("#actions");
    if (showRes) {
      const last = game.index >= game.queue.length - 1;
      box.innerHTML = `<button class="btn btn-primary" id="a-next">${last ? "Fertig" : "Nächste Runde"}</button>
        <button class="btn btn-ghost" id="a-retry">Nochmal versuchen</button>`;
      $("#a-next").addEventListener("click", nextVocab);
      $("#a-retry").addEventListener("click", () => { game.result = null; game.assigned = {}; loadVocabRound(); });
    } else {
      box.innerHTML = `<button class="btn btn-primary" id="a-check">Prüfen</button>
        <button class="btn btn-ghost" id="a-reset">Zurücksetzen</button>`;
      $("#a-check").addEventListener("click", checkVocab);
      $("#a-reset").addEventListener("click", () => { game.assigned = {}; game.selected = null; renderVocab(); });
    }
    show("game");
  }
  function assignedWordIds() {
    return Object.keys(game.assigned).map((k) => game.assigned[k].id);
  }
  function drawVocabPool(locked) {
    const box = $("#vn-pool");
    box.innerHTML = "";
    game.pool.forEach((w) => {
      const used = assignedWordIds().indexOf(w.id) >= 0;
      const el = document.createElement("div");
      el.className = "vn-card" + (w.id && String(w.id).indexOf("wd-") === 0 ? " dist" : "") + (game.selected === w.id ? " selected" : "") + (used ? " used" : "");
      el.dataset.id = w.id;
      el.innerHTML = `<span>${esc(w.t)}</span><button type="button" class="listen" data-listen="${w.id}" title="Anhören">🔊</button>`;
      if (!used && !locked) {
        el.addEventListener("click", (e) => {
          if (e.target.closest("[data-listen]")) return;
          game.selected = (game.selected === w.id) ? null : w.id;
          renderVocab();
        });
        bindVocabDrag(el, w);
      }
      box.appendChild(el);
    });
    box.querySelectorAll("[data-listen]").forEach((b) => {
      b.addEventListener("click", (e) => { e.stopPropagation(); e.preventDefault(); playAudio(b.getAttribute("data-listen"), "normal"); });
      b.addEventListener("pointerdown", (e) => e.stopPropagation());
    });
  }
  function drawVocabTargets(locked) {
    const box = $("#de-targets");
    box.innerHTML = "";
    game.targets.forEach((t) => {
      const slot = document.createElement("div");
      const got = game.assigned[t.id];
      let mark = "";
      if (locked && game.result) {
        mark = (got && got.id === t.id) ? " ok" : " bad";
      }
      slot.className = "de-slot" + mark;
      slot.dataset.tid = t.id;
      const fill = got ? `<div class="filled"><span>${esc(got.t)}</span><button type="button" class="listen" data-listen="${got.id}" title="Anhören">🔊</button></div>` : "";
      slot.innerHTML = `<div class="de-lab">${esc(t.d)}</div>${fill}`;
      if (!locked) {
        slot.addEventListener("click", () => {
          if (got) { delete game.assigned[t.id]; game.selected = got.id; renderVocab(); return; }
          if (game.selected) {
            const w = game.pool.find((x) => x.id === game.selected);
            if (w) { game.assigned[t.id] = w; game.selected = null; renderVocab(); }
          }
        });
        slot.addEventListener("pointerup", (e) => {
          if (!window.__dragWord) return;
          const w = window.__dragWord;
          window.__dragWord = null;
          game.assigned[t.id] = w;
          game.selected = null;
          cleanupDragNodes();
          renderVocab();
        });
      }
      box.appendChild(slot);
    });
    box.querySelectorAll("[data-listen]").forEach((b) => {
      b.addEventListener("click", (e) => { e.stopPropagation(); e.preventDefault(); playAudio(b.getAttribute("data-listen"), "normal"); });
      b.addEventListener("pointerdown", (e) => e.stopPropagation());
    });
  }
  function bindVocabDrag(el, word) {
    el.addEventListener("pointerdown", (e) => {
      if (e.target.closest("[data-listen]")) return;
      if (e.button != null && e.button !== 0) return;
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      const rect = el.getBoundingClientRect();
      const start = { x: e.clientX, y: e.clientY };
      let moved = false;
      const ghost = el.cloneNode(true);
      const listenBtn = ghost.querySelector(".listen");
      if (listenBtn) listenBtn.remove();
      ghost.style.position = "fixed";
      ghost.style.left = rect.left + "px";
      ghost.style.top = rect.top + "px";
      ghost.style.width = rect.width + "px";
      ghost.style.zIndex = "70";
      ghost.style.opacity = "0";
      ghost.classList.add("dragging");
      document.body.appendChild(ghost);
      window.__dragWord = null;
      const move = (ev) => {
        ev.preventDefault();
        const dx = ev.clientX - start.x, dy = ev.clientY - start.y;
        if (!moved && Math.abs(dx) + Math.abs(dy) < 8) return;
        moved = true;
        ghost.style.opacity = "1";
        ghost.style.left = ev.clientX - 30 + "px";
        ghost.style.top = ev.clientY - 20 + "px";
        $$(".de-slot").forEach((s) => {
          const r = s.getBoundingClientRect();
          const hit = ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
          s.classList.toggle("over", hit);
        });
      };
      const up = (ev) => {
        el.releasePointerCapture(ev.pointerId);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", up);
        ghost.remove();
        $$(".de-slot").forEach((s) => s.classList.remove("over"));
        if (!moved) return; // click handler will select
        let hit = null;
        $$(".de-slot").forEach((s) => {
          const r = s.getBoundingClientRect();
          if (ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom) hit = s;
        });
        if (hit) {
          game.assigned[hit.dataset.tid] = word;
          game.selected = null;
          renderVocab();
        }
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
    });
  }
  function checkVocab() {
    if (!Object.keys(game.assigned).length) return toast("Ordne zuerst die Wörter zu.");
    let ok = 0;
    const missing = [];
    game.targets.forEach((t) => {
      const got = game.assigned[t.id];
      if (got && got.id === t.id) ok += 1;
      else missing.push(t.t + " = " + t.d);
    });
    const misplaced = Object.keys(game.assigned).length > ok;
    const perfect = ok === game.targets.length && !misplaced && Object.keys(game.assigned).length === game.targets.length;
    let gained = 0;
    if (perfect) {
      gained = 5 * ok;
      stats.streak += 1;
      if (stats.streak > stats.bestStreak) stats.bestStreak = stats.streak;
    } else {
      stats.streak = 0;
      gained = 2 * ok;
    }
    stats.points += gained;
    save();
    const tip = perfect
      ? "Alle Zuordnungen stimmen. Hör die Wörter noch einmal, dann bleiben sie besser haften."
      : ("Noch offen oder falsch: " + missing.join(", ") + ".");
    game.result = { perfect, gained, tip };
    renderVocab();
  }
  function nextVocab() {
    if (game.index >= game.queue.length - 1) {
      toast("Vokabelrunde vorbei. " + stats.points + " Punkte.");
      renderStart();
      return;
    }
    game.index += 1;
    loadVocabRound();
  }

  /* ---------- Lücke füllen ---------- */
  function startGap(topic, level) {
    const list = (DATA.gaps || []).filter((g) => g.topic === topic && g.level === level);
    if (!list.length) return toast("Keine Lückensätze für diese Auswahl.");
    game = { mode: "luecke", topic, level, queue: list.slice(), index: 0, placed: null, selected: null, result: null };
    renderGap();
  }
  function currentGap() { return game.queue[game.index]; }
  function renderGap() {
    cleanupDragNodes();
    const g = currentGap();
    const root = $("#screen-game");
    const n = game.queue.length, i = game.index + 1;
    const showRes = !!game.result;
    const easy = game.level === "leicht";
    const title = showRes ? (game.result.perfect ? "Richtig!" : "Leider nicht") : "Lücke füllen";
    const slotCls = "gap-slot" + (showRes ? (game.result.perfect ? " ok" : " bad") : "");
    const fill = game.placed ? `<span class="fill">${esc(game.placed)}</span>` : "";
    root.innerHTML = `
      <div class="game-top">
        <button class="icon-btn" id="g-back" aria-label="Zurück">${iconBack()}</button>
        <div class="game-meta"><div class="where">${esc(topicTitle())} · ${levelLabel()}</div><h2>${title}</h2></div>
        <div class="stats">
          <div class="stat"><small>Punkte</small><b>${stats.points}</b></div>
          <div class="stat streak"><small>Serie</small><b>🔥 ${stats.streak}</b></div>
          <div class="progress-wrap"><small>Satz</small><b>${i} / ${n}</b>
            <div class="bar"><i style="width:${(i / n) * 100}%"></i></div>
          </div>
        </div>
        <div class="flags">${flagSVGs()}</div>
      </div>
      <div class="gap-wrap">
        <p class="gap-cue">${easy ? esc(g.de) : esc(g.cue)}</p>
        <div class="gap-line">
          <span>${esc(g.left)}</span>
          <span class="${slotCls}" id="gap-slot">${fill || "&nbsp;"}</span>
          <span>${esc(g.right)}</span>
        </div>
      </div>
      <div class="gap-options" id="gap-opts"></div>
      ${showRes ? `<div class="result-row"><div class="tip"><div class="lbl">💡 Erklärung</div><p>${esc(g.tip)}</p>${game.result.perfect ? "" : `<p>Richtig ist „${esc(g.answer)}“.</p>`}</div>
        <div class="solution"><div class="lbl">Richtige Lösung</div><p class="vn-sol">${esc(g.vi)}</p><p class="de-sol">${esc(g.de)}</p></div></div>` : ""}
      <div class="actions" id="actions"></div>`;
    $("#g-back").addEventListener("click", () => renderStart());
    const opts = $("#gap-opts");
    g.options.forEach((opt) => {
      const used = game.placed === opt;
      const b = document.createElement("div");
      b.className = "opt-card" + (game.selected === opt ? " selected" : "") + (used ? " used" : "");
      b.textContent = opt;
      b.dataset.opt = opt;
      if (!showRes && !used) {
        b.addEventListener("click", () => {
          game.placed = opt;
          game.selected = null;
          renderGap();
        });
        bindGapDrag(b, opt);
      }
      opts.appendChild(b);
    });
    const slot = $("#gap-slot");
    if (!showRes) {
      slot.addEventListener("click", () => {
        if (game.placed) { game.placed = null; renderGap(); }
      });
    }
    const box = $("#actions");
    if (showRes) {
      const last = game.index >= game.queue.length - 1;
      box.innerHTML = `<button class="btn btn-primary" id="a-next">${last ? "Fertig" : "Nächster Satz"}</button>
        <div class="listen-group">
          <button class="btn btn-jade" id="a-listen">🔊 Lösung anhören</button>
          <div class="seg">
            <button type="button" data-rate="slow" class="${audio.rate === "slow" ? "on" : ""}">Langsam</button>
            <button type="button" data-rate="normal" class="${audio.rate === "normal" ? "on" : ""}">Normal</button>
          </div>
        </div>
        <button class="btn btn-ghost" id="a-retry">Nochmal versuchen</button>`;
      $("#a-next").addEventListener("click", nextGap);
      $("#a-listen").addEventListener("click", () => playAudio(g.id, audio.rate));
      box.querySelectorAll("[data-rate]").forEach((b) => b.addEventListener("click", () => { audio.rate = b.dataset.rate; renderGap(); }));
      $("#a-retry").addEventListener("click", () => { game.placed = null; game.result = null; renderGap(); });
    } else {
      box.innerHTML = `<button class="btn btn-primary" id="a-check">Prüfen</button>
        <button class="btn btn-ghost" id="a-reset">Zurücksetzen</button>`;
      $("#a-check").addEventListener("click", checkGap);
      $("#a-reset").addEventListener("click", () => { game.placed = null; game.selected = null; renderGap(); });
    }
    show("game");
  }
  function bindGapDrag(el, opt) {
    el.addEventListener("pointerdown", (e) => {
      if (e.button != null && e.button !== 0) return;
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      const rect = el.getBoundingClientRect();
      const start = { x: e.clientX, y: e.clientY };
      let moved = false;
      const ghost = el.cloneNode(true);
      ghost.style.position = "fixed";
      ghost.style.left = rect.left + "px";
      ghost.style.top = rect.top + "px";
      ghost.style.zIndex = "70";
      ghost.style.opacity = "0";
      document.body.appendChild(ghost);
      const move = (ev) => {
        ev.preventDefault();
        const dx = ev.clientX - start.x, dy = ev.clientY - start.y;
        if (!moved && Math.abs(dx) + Math.abs(dy) < 8) return;
        moved = true;
        ghost.style.opacity = "1";
        ghost.style.left = ev.clientX - 20 + "px";
        ghost.style.top = ev.clientY - 16 + "px";
        const slot = $("#gap-slot");
        if (slot) {
          const r = slot.getBoundingClientRect();
          const hit = ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
          slot.classList.toggle("over", hit);
        }
      };
      const up = (ev) => {
        el.releasePointerCapture(ev.pointerId);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", up);
        ghost.remove();
        const slot = $("#gap-slot");
        if (slot) slot.classList.remove("over");
        if (!moved) return;
        if (slot) {
          const r = slot.getBoundingClientRect();
          if (ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom) {
            game.placed = opt;
            renderGap();
          }
        }
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
    });
  }
  function checkGap() {
    if (!game.placed) return toast("Zieh oder tippe zuerst ein Wort in die Lücke.");
    const g = currentGap();
    const perfect = game.placed === g.answer;
    let gained = 0;
    if (perfect) {
      gained = 15;
      stats.streak += 1;
      if (stats.streak > stats.bestStreak) stats.bestStreak = stats.streak;
    } else {
      stats.streak = 0;
    }
    stats.points += gained;
    save();
    game.result = { perfect, gained };
    renderGap();
  }
  function nextGap() {
    if (game.index >= game.queue.length - 1) {
      toast("Lückenrunde vorbei. " + stats.points + " Punkte.");
      renderStart();
      return;
    }
    game.index += 1;
    game.placed = null;
    game.selected = null;
    game.result = null;
    renderGap();
  }

  /* ---------- boot ---------- */
  load();
  applyTheme();
  renderStart();

  // Expose a tiny test hook for Playwright (no gameplay shortcuts besides this)
  window.__satzbau = {
    startGame, startVocab, startGap, startFromPick,
    pick, get settings() { return settings; }, get stats() { return stats; },
    get game() { return game; }, doCheck, nextSentence, applyTheme,
    setTheme(t, a) { settings.theme = t || settings.theme; if (a) settings.accent = a; applyTheme(); save(); },
    setNoAnim(on) { document.documentElement.dataset.noanim = on ? "1" : ""; },
    renderSettings, renderStart, renderGame, renderVocab, renderGap,
  };
})();
