/* easy Talk – Sätze bauen V1 */
(function () {
  "use strict";
  let DATA = window.SATZBAU_DATA;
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

  let settings = { theme: "light", accent: "terra", motion: "auto", lang: "vi" };
  let stats = { points: 0, streak: 0, bestStreak: 0, done: {} };
  let game = null;
  let audio = { el: null, pre: null, rate: "slow", html: {}, buffers: {}, loading: {}, unlocked: false, ctx: null, currentNode: null, lastId: null, gen: 0, playWatch: null, canplayWatch: null, canplayFn: null };
  let drag = null;


  function isEs() { return settings.lang === "es"; }
  const ML = window.ML || null;
  function isLegacyPair() { return !ML || ML.isLegacy(); }
  function isLegacyEs() { return isEs() && isLegacyPair(); }
  function isLegacyVi() { return settings.lang === "vi" && isLegacyPair(); }
  function defTopic() { return isLegacyEs() ? "bar" : "cafe"; }
  function sentFilter() { return isLegacyPair() ? window.SATZBAU_SENTENCE_FILTER : null; }
  const LANG_ADJ = { vi: "vietnamesisch", es: "spanisch", th: "thailändisch", en: "englisch", de: "deutsch" };
  // Bei fremder App-Sprache bleibt der deutsche Text kanonisch („Vietnamesisch“) – i18n.js setzt {T}/{S} ein.
  function srcIsDe() { return !ML || ML.src === "de"; }
  function uiIsDe() { return !window.I18N || window.I18N.ui === "de"; }
  function tgtNameDe() { if (!uiIsDe()) return "Vietnamesisch"; return ML ? ML.langName(settings.lang, "de") : (isEs() ? "Spanisch" : "Vietnamesisch"); }
  function applyLang() {
    if (ML) {
      settings.lang = ML.tgt;
      DATA = ML.dataFor();
      return;
    }
    if (settings.lang !== "es") settings.lang = "vi";
    DATA = isEs() ? (window.SATZBAU_ES || window.SATZBAU_DATA) : window.SATZBAU_DATA;
  }
  /* Statistik je Sprachpaar: DE→VN nutzt wie bisher STORE.stats, DE→ES startet mit dem alten Stand */
  let legacyStats = null;
  function pairStatsKey() { return isLegacyVi() || !ML ? null : "easytalk_stats_v1@" + ML.pairId(); }
  function freshStats() { return { points: 0, streak: 0, bestStreak: 0, done: {} }; }
  function loadPairStats() {
    if (!legacyStats) legacyStats = stats;
    const k = pairStatsKey();
    if (!k) { stats = legacyStats; return; }
    try {
      const raw = localStorage.getItem(k);
      if (raw) { stats = Object.assign(freshStats(), JSON.parse(raw)); return; }
    } catch (e) { /* ignore */ }
    stats = ML.pairId() === "de-es" ? JSON.parse(JSON.stringify(legacyStats)) : freshStats();
  }
  function onPairChange() {
    applyLang();
    loadPairStats();
    pick.staffel = "klassiker";
    if (pick.group === "vokabel" || pick.mode === "vokabel") pick.topic = "g-klassiker";
    else if (pick.mode === "sprint") pick.topic = "alle";
    else pick.topic = defTopic();
    save();
  }
  function setLang(lang) {
    if (ML) { ML.setPair(ML.src, lang); return; }
    settings.lang = lang === "es" ? "es" : "vi";
    applyLang();
    pick.staffel = "klassiker";
    pick.group = pick.group || "vokabel";
    if (isEs() && pick.group === "frage") setGroup("vokabel");
    if (pick.group === "vokabel" || pick.mode === "vokabel") pick.topic = "g-klassiker";
    else if (pick.mode === "sprint") pick.topic = pick.staffel || "alle";
    else pick.topic = defTopic();
    save();
    renderStart();
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORE);
      if (raw) {
        const o = JSON.parse(raw);
        if (o.settings) settings = Object.assign(settings, o.settings);
        if (o.stats) stats = Object.assign(stats, o.stats);
        if (!settings.motion) settings.motion = "auto";
      }
    } catch (e) { /* ignore */ }
    legacyStats = stats;
    applyLang();
    loadPairStats();
  }
  function save() {
    try {
      const k = pairStatsKey();
      localStorage.setItem(STORE, JSON.stringify({ settings, stats: k ? legacyStats : stats }));
      if (k) localStorage.setItem(k, JSON.stringify(stats));
    }
    catch (e) { /* ignore */ }
  }
  function motionOff() {
    if (settings.motion === "off") return true;
    if (settings.motion === "on") return false;
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function applyTheme() {
    document.documentElement.dataset.theme = settings.theme;
    document.documentElement.dataset.accent = settings.accent;
    document.documentElement.dataset.motion = motionOff() ? "off" : "on";
  }

  let viewportLock = null;
  function syncVisualViewport() {
    if (viewportLock) return;
    const vv = window.visualViewport;
    const top = vv ? Math.max(0, vv.offsetTop) : 0;
    const height = vv ? vv.height : (window.innerHeight || 0);
    const r = document.documentElement.style;
    r.setProperty("--vv-top", Math.round(top) + "px");
    r.setProperty("--vv-height", Math.max(1, Math.round(height)) + "px");
    schedulePlayFit();
  }
  function isStandalone() {
    if (window.navigator && window.navigator.standalone) return true;
    try { return !!(window.matchMedia && window.matchMedia("(display-mode: standalone)").matches); }
    catch (e) { return false; }
  }
  function applyStandalone() {
    document.documentElement.dataset.standalone = isStandalone() ? "1" : "0";
    if (isStandalone()) syncVisualViewport();
  }
  function bindViewport() {
    applyStandalone();
    syncVisualViewport();
    const vv = window.visualViewport;
    if (vv) {
      vv.addEventListener("resize", syncVisualViewport);
      vv.addEventListener("scroll", syncVisualViewport);
    }
    window.addEventListener("resize", syncVisualViewport);
    window.addEventListener("orientationchange", () => setTimeout(() => { applyStandalone(); syncVisualViewport(); }, 250));
    if (window.matchMedia) {
      try {
        const mq = window.matchMedia("(display-mode: standalone)");
        if (mq.addEventListener) mq.addEventListener("change", applyStandalone);
        else if (mq.addListener) mq.addListener(applyStandalone);
      } catch (e) {}
    }
  }
  function setChromeInsets(top, bottom) {
    const r = document.documentElement.style;
    if (top == null && bottom == null) {
      viewportLock = null;
      r.setProperty("--sim-chrome-top", "0px");
      r.setProperty("--sim-chrome-bottom", "0px");
      syncVisualViewport();
      return;
    }
    const t = Math.max(0, top || 0);
    const b = Math.max(0, bottom || 0);
    viewportLock = { t, b };
    /* Overlay chrome sits outside #app — do not also pad --safe-t/--safe-b. */
    r.setProperty("--sim-chrome-top", "0px");
    r.setProperty("--sim-chrome-bottom", "0px");
    r.setProperty("--vv-top", t + "px");
    r.setProperty("--vv-height", Math.max(1, Math.round((window.innerHeight || 0) - t - b)) + "px");
  }

  // v66: Einstellungen merken sich den Bildschirm, von dem sie geöffnet wurden, und kehren dorthin zurück.
  const APP_VERSION = "v67";
  let settingsReturn = null;
  let settingsPausedAt = 0;
  function settingsAreOpen() { const s = $("#screen-settings"); return !!(s && s.classList.contains("on")); }
  function show(name) {
    if (name === "settings" && !settingsAreOpen()) {
      const cur = $$(".screen").find((s) => s.classList.contains("on") && s.id !== "screen-settings");
      settingsReturn = cur ? cur.id : null;
      settingsPausedAt = Date.now();
    }
    $$(".screen").forEach((s) => s.classList.toggle("on", s.id === "screen-" + name));
    const sc = $("#screen-" + name);
    if (sc) sc.scrollTop = 0;
    if (document.scrollingElement) document.scrollingElement.scrollLeft = 0;
    window.scrollTo(0, 0);
    const gameScreen = $("#screen-game");
    if (gameScreen) gameScreen.classList.toggle("is-sprint", name === "game" && game && game.mode === "sprint");
  }
  function literalLine(sent) {
    if (!sent) return "";
    const own = String(sent.literal || sent.wortlich || sent.wörtlich || "").trim();
    if (own || !ML || isLegacyPair() || !window.ML_LIT || !sent.vi || !sent.de) return own;
    return window.ML_LIT.litFor({ t: sent.vi }, ML.tgt, { t: sent.de }, ML.src, (window.I18N && window.I18N.ui) || ML.src);
  }

  function flagSVGs() {
    if (ML) {
      const S = { de: "DE", vi: "VN", th: "TH", es: "ES", en: "EN" };
      return `<span class="flag">${ML.flag(ML.src)}</span><span>${S[ML.src]}</span><span style="opacity:.5">→</span><span class="flag">${ML.flag(ML.tgt)}</span><span>${S[ML.tgt]}</span>`;
    }
    return `<span class="flag" title="Deutsch"><svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="20" fill="#000"/><rect y="6.66" width="28" height="6.67" fill="#DD0000"/><rect y="13.33" width="28" height="6.67" fill="#FFCE00"/></svg></span>
      <span>DE</span><span style="opacity:.5">·</span>
      <span class="flag" title="Tiếng Việt"><svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="20" fill="#DA251D"/><polygon fill="#FF0" points="14,4.2 15.7,9.4 21.2,9.4 16.7,12.6 18.4,17.8 14,14.6 9.6,17.8 11.3,12.6 6.8,9.4 12.3,9.4"/></svg></span>
      <span>VN</span>`;
  }
  function iconGear() {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`;
  }
  function iconBack() { return "←"; }
  function iconReset() {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M3 4v5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  function listenBtn(label) {
    return `<button class="btn btn-jade" id="a-listen" aria-label="${label}">🔊 <span class="listen-label">${label}</span></button>
          <div class="seg">
            <button type="button" data-rate="slow" class="${audio.rate === "slow" ? "on" : ""}">Langsam</button>
            <button type="button" data-rate="normal" class="${audio.rate === "normal" ? "on" : ""}">Normal</button>
          </div>`;
  }
  function resetBtn(id, label) {
    return `<button class="btn btn-ghost btn-reset" id="${id}" aria-label="${label}" title="${label}">${iconReset()}<span class="reset-label">${label}</span></button>`;
  }

  /* ---------- Start ---------- */
  let pick = { group: "vokabel", mode: "vokabel", topic: "alle", level: "leicht", vocabGame: "zuordnen", staffel: "alle" };

  const MODE_META = {
    satz: {
      title: "Sätze bauen",
      blurb: "Wörter schweben über den Bildschirm. Zieh die richtigen in die Satzzone, prüfe und hör die Lehrerin.",
      levels: [
        { id: "leicht", name: "Leicht", items: ["Alle Sätze des Themas", "Wenige Ablenker (bisherige Basis)", "Deutscher Zielsatz und Bedeutung"] },
        { id: "mittel", name: "Mittel", items: ["Dieselben Sätze", "2 zusätzliche falsche Wörter", "Ohne Übersetzung auf den Karten"] },
        { id: "schwer", name: "Schwer", items: ["Dieselben Sätze", "2 Verwechsel-Karten statt extra Ablenker", "Zeitlimit, schnellere Karten"] },
      ],
    },
    vokabel: {
      title: "Vokabeln zuordnen",
      blurb: "Lies die deutsche Bedeutung und tippe die passende Übersetzung an. Alle Themen sind im Pool. Die Lehrerin spricht die gewählte Antwort vor.",
      levels: [
        { id: "leicht", name: "Leicht", items: ["Wörter und kurze Phrasen aus allen Themen", "10 Aufgaben, 6 sichtbare Antworten", "Optionaler Tipp kostet Punkte"] },
        { id: "mittel", name: "Mittel", items: ["Kurze Sätze aus allen Themen", "10 Aufgaben, 8 sichtbare Antworten", "Ähnliche Ablenker"] },
        { id: "schwer", name: "Schwer", items: ["Längere Sätze, ähnliche Ablenker", "10 Aufgaben, 10 sichtbare Antworten", "Zeitlimit, optionaler Tipp kostet Punkte"] },
      ],
    },
    luecke: {
      title: "Was kommt hier rein?",
      blurb: "Ein Satz hat eine farbig markierte Lücke. Ein Hinweis sagt, wo das Wort steht – die Regel lernst du nebenbei.",
      levels: [
        { id: "leicht", name: "Leicht", items: ["Kurze Sätze, 3 Optionen", "Deutscher Hinweis sichtbar", "Klare Auswahl"] },
        { id: "mittel", name: "Mittel", items: ["4 Optionen", "Kurzer deutscher Hinweis", "Ähnliche Fallen möglich"] },
        { id: "schwer", name: "Schwer", items: ["5 Optionen", "Zeitmarker und Modalverben", "Ähnlich klingende Alternativen"] },
      ],
    },
    bilde: {
      title: "Bilde diesen Satz",
      blurb: "Der deutsche Satz steht fest. Lege die vietnamesischen Bausteine in die richtige Reihenfolge.",
      levels: [
        { id: "leicht", name: "Leicht", items: ["Alle Sätze des Pools", "Wenige Ablenker (bisherige Basis)", "Deutscher Satz immer sichtbar"] },
        { id: "mittel", name: "Mittel", items: ["Dieselben Sätze", "2 zusätzliche falsche Wörter", "Reihenfolge zählt"] },
        { id: "schwer", name: "Schwer", items: ["Dieselben Sätze", "2 Verwechsel-Karten, gleiche Kartenzahl wie Mittel", "Zeitlimit"] },
      ],
    },
    regel: {
      title: "Was kommt hier rein?",
      blurb: "Ein Satz hat eine farbig markierte Lücke vorne, in der Mitte oder hinten. Nach dem Prüfen kommt die Regel auf Deutsch.",
      levels: [
        { id: "leicht", name: "Leicht", items: ["Klare Position (Ende oder vor dem Verb)", "Hinweis sichtbar", "Grundregeln"] },
        { id: "mittel", name: "Mittel", items: ["Zeitwörter, Klassifikatoren, höfliche Fragen", "Ähnliche Fallen", "Kurz die Regel danach"] },
        { id: "schwer", name: "Schwer", items: ["Feinere Unterschiede", "đang / đã / sẽ", "Klassifikator vor dem Nomen"] },
      ],
    },
    foto: {
      title: "Satz zum Foto",
      blurb: "Schau das Foto an und baue den passenden Satz aus Bausteinen. Nach dem Prüfen hörst du die Lehrerin.",
      levels: [
        { id: "leicht", name: "Leicht", items: ["Alle Fotosätze", "Wenige Ablenker (bisherige Basis)", "Genau hinsehen"] },
        { id: "mittel", name: "Mittel", items: ["Dieselben Sätze", "2 zusätzliche falsche Wörter", "Genau hinsehen"] },
        { id: "schwer", name: "Schwer", items: ["Dieselben Sätze", "2 Verwechsel-Karten, gleiche Kartenzahl wie Mittel", "Zeitlimit"] },
      ],
    },
    sprint: {
      title: "Kopf-Sprint",
      blurb: "Der deutsche Satz steht da – bilde ihn in der Denkzeit im Kopf. Danach prüfst du dich oder legst die Bausteine. Die Lehrerin spricht vor, du sprichst laut nach.",
      levels: [
        { id: "leicht", name: "Leicht", items: ["Denkzeit, dann Wusste ich / Wusste ich nicht", "Danach anhören und laut nachsprechen", "Keine Bausteine"] },
        { id: "mittel", name: "Mittel", items: ["Denkzeit ohne Bausteine", "Danach schnell in Reihenfolge legen", "Anhören und nachsprechen"] },
        { id: "schwer", name: "Schwer", items: ["Kürzere Denkzeit", "Bausteine mit 2 Verwechsel-Karten", "Gleiche Kartenzahl wie Mittel"] },
      ],
    },
  };

  const MEMORY_LEVELS = [
    { id: "leicht", name: "Leicht", items: ["4 Paare: Wörter und kurze Phrasen", "Aus allen Themen", "Aussprache beim Aufdecken"] },
    { id: "mittel", name: "Mittel", items: ["6 Paare: kurze Sätze", "Aus allen Themen", "Keine Buchstaben-Hinweise"] },
    { id: "schwer", name: "Schwer", items: ["8 Paare: längere Sätze", "Aus allen Themen, Zeitlimit", "Ohne Hinweise"] },
  ];

  /* V2.1: Wörter-Auswahl (500 Wörter) für Zuordnen/Memory; null = klassische Wortgruppen */
  let VSCOPE = null;
  function w5Conflict(a, b) { return !!(window.W500API && window.W500API.conflict(a, b)); }
  function w5Same(a, b) { return !!(window.W500API && window.W500API.same(a, b)); }
  function w5Rec(id, ok) {
    const m = /^w5-(\d+)$/.exec(String(id || ""));
    if (m && window.W500API) window.W500API.record(parseInt(m[1], 10), ok);
  }
  function startFromPick() {
    VSCOPE = null;
    if (pick.mode === "vokabel" && window.W500API && window.W500API.active()) VSCOPE = window.W500API.scope();
    if (pick.mode === "vokabel" && pick.vocabGame === "memory") return startMemory(pick.topic, pick.level);
    if (pick.mode === "vokabel") return startVocab(pick.topic, pick.level);
    if (pick.mode === "regel" || pick.mode === "luecke") return startRegel(pick.topic, pick.level);
    if (pick.mode === "bilde") return startBilde(pick.topic, pick.level);
    if (pick.mode === "foto") return startFoto(pick.topic, pick.level);
    if (pick.mode === "sprint") return startSprint(pick.topic, pick.level);
    startGame(pick.topic, pick.level);
  }

  function audioDir() {
    return isEs() ? "audio/es/" : "audio/";
  }
  function audioKeyBag() {
    const pack = window.SATZBAU_AUDIO_FILES;
    if (!pack) return null;
    return pack[isEs() ? "es" : "vi"] || pack;
  }
  /* ml:<id> → audio/ml/<sprache>/<id>_normal|_slow.mp3 (eigene Liste je Sprache) */
  function audioLoc(id) {
    if (id && id.indexOf("w5-") === 0) {
      const t = settings.lang;
      return { id: id.slice(3), dir: "audio/w500/" + t + "/", bag: (window.W500_AUDIO || {})[t] || {} };
    }
    if (id && id.indexOf("ml:") === 0) {
      const t = settings.lang;
      const pack = window.SATZBAU_AUDIO_FILES_ML || {};
      return { id: id.slice(3), dir: "audio/ml/" + t + "/", bag: pack[t] || {} };
    }
    return { id, dir: audioDir(), bag: audioKeyBag() };
  }
  function audioHasKey(key, bagIn) {
    const bag = bagIn !== undefined ? bagIn : audioKeyBag();
    if (!bag) return key.slice(-7) === "_normal";
    return !!bag[key];
  }
  function audioKeysFor(id, rate) {
    const prefer = rate || audio.rate || "normal";
    const keys = prefer === "slow" ? [id + "_slow", id + "_normal"] : [id + "_normal", id + "_slow"];
    return keys;
  }
  function audioUrl(id, rate) {
    if (!id) return "";
    const keys = audioKeysFor(id, rate);
    if (window.SATZBAU_AUDIO) {
      for (let i = 0; i < keys.length; i++) {
        if (window.SATZBAU_AUDIO[keys[i]]) return window.SATZBAU_AUDIO[keys[i]];
      }
    }
    const L = audioLoc(id);
    const lk = audioKeysFor(L.id, rate);
    for (let i = 0; i < lk.length; i++) {
      if (audioHasKey(lk[i], L.bag)) return L.dir + lk[i] + ".mp3";
    }
    return L.dir + L.id + "_normal.mp3";
  }
  function audioFileExists(id, rate) {
    if (!id) return false;
    if (window.SATZBAU_AUDIO) {
      const keys = audioKeysFor(id, rate);
      for (let i = 0; i < keys.length; i++) if (window.SATZBAU_AUDIO[keys[i]]) return true;
    }
    const L = audioLoc(id);
    const lk = audioKeysFor(L.id, rate);
    for (let i = 0; i < lk.length; i++) if (audioHasKey(lk[i], L.bag)) return true;
    return false;
  }
  function ensureAudioCtx() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audio.ctx) {
      try { audio.ctx = new Ctx(); } catch (e) { return null; }
    }
    return audio.ctx;
  }
  function unlockAudio() {
    if (audio.unlocked && isAppleTouch()) return true;
    const ctx = isAppleTouch() ? null : ensureAudioCtx();
    if (ctx && ctx.state === "suspended") {
      try { ctx.resume(); } catch (e) {}
    }
    if (ctx && !audio.silentNodePlayed) {
      try {
        const buf = ctx.createBuffer(1, 1, ctx.sampleRate || 22050);
        const node = ctx.createBufferSource();
        node.buffer = buf;
        node.connect(ctx.destination);
        node.start(0);
        audio.silentNodePlayed = true;
      } catch (e) {}
    }
    if (!audio.unlockEl) {
      const el = new Audio();
      el.preload = "auto";
      el.playsInline = true;
      el.setAttribute("playsinline", "true");
      el.setAttribute("webkit-playsinline", "true");
      audio.unlockEl = el;
    }
    if (!audio.el) {
      const el = new Audio();
      el.preload = "auto";
      el.playsInline = true;
      el.setAttribute("playsinline", "true");
      el.setAttribute("webkit-playsinline", "true");
      audio.el = el;
    }
    if (!audio.unlocked) {
      try {
        const silent = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
        audio.unlockEl.src = silent;
        const p = audio.unlockEl.play();
        if (p && p.then) p.then(() => { try { audio.unlockEl.pause(); audio.unlockEl.currentTime = 0; } catch (e) {} }).catch(() => {});
      } catch (e) {}
    }
    if (ctx && ctx.state === "running") audio.unlocked = true;
    else if (!ctx) audio.unlocked = true;
    warmVoices();
    return audio.unlocked;
  }
  function bindAudioUnlock() {
    const kick = () => { unlockAudio(); };
    ["pointerdown", "touchstart", "click", "keydown"].forEach((ev) => {
      document.addEventListener(ev, kick, { capture: true, passive: true });
    });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        const ctx = audio.ctx;
        if (ctx && ctx.state === "suspended") { try { ctx.resume(); } catch (e) {} }
      }
    });
    window.addEventListener("pageshow", () => {
      const ctx = audio.ctx;
      if (ctx && ctx.state === "suspended") { try { ctx.resume(); } catch (e) {} }
    });
    warmVoices();
  }
  function warmVoices() {
    if (!window.speechSynthesis) return;
    try {
      const list = speechSynthesis.getVoices();
      if (list && list.length) audio.voices = list;
      if (!audio.voicesBound) {
        audio.voicesBound = true;
        const grab = () => { try { audio.voices = speechSynthesis.getVoices(); } catch (e) {} };
        if (speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", grab);
        else speechSynthesis.onvoiceschanged = grab;
      }
    } catch (e) {}
  }
  function audioTextFor(id) {
    if (!id) return "";
    const pickText = (x) => {
      if (!x) return "";
      if (x.id === id || x.audioId === id) return x.t || x.vi || x.text || "";
      return "";
    };
    if (game) {
      const buckets = []
        .concat(game.pool || [])
        .concat(game.targets || [])
        .concat(game.cards || [])
        .concat(game.queue || []);
      for (let i = 0; i < buckets.length; i++) {
        const t = pickText(buckets[i]);
        if (t) return t;
      }
      const cur = game.queue && game.queue[game.index];
      if (cur) {
        const t = pickText(cur);
        if (t) return t;
        if ((cur.audioId || cur.id) === id) return cur.vi || cur.t || "";
      }
    }
    const vocab = (DATA && DATA.vocab) || {};
    const ids = Object.keys(vocab);
    for (let i = 0; i < ids.length; i++) {
      const arr = vocab[ids[i]] || [];
      for (let j = 0; j < arr.length; j++) {
        const t = pickText(arr[j]);
        if (t) return t;
      }
    }
    const lists = [DATA && DATA.sentences, DATA && DATA.gaps, DATA && DATA.fotos];
    for (let i = 0; i < lists.length; i++) {
      const arr = lists[i] || [];
      for (let j = 0; j < arr.length; j++) {
        if (arr[j] && (arr[j].id === id || arr[j].audioId === id)) return arr[j].vi || arr[j].t || "";
      }
    }
    return "";
  }
  function speakItem(id) {
    if (!window.speechSynthesis) return false;
    const text = audioTextFor(id);
    if (!text) return false;
    try {
      warmVoices();
      speechSynthesis.cancel();
      try { speechSynthesis.pause(); speechSynthesis.resume(); } catch (e) {}
      const u = new SpeechSynthesisUtterance(text);
      const bcp = ML ? ML.bcp(settings.lang) : (isEs() ? "es-ES" : "vi-VN");
      u.lang = bcp;
      const voices = audio.voices || speechSynthesis.getVoices() || [];
      const prefix = settings.lang;
      let voice = null;
      for (let i = 0; i < voices.length; i++) {
        const lang = String(voices[i].lang || "").toLowerCase();
        if (lang === bcp.toLowerCase() || lang.indexOf(prefix) === 0) { voice = voices[i]; break; }
      }
      if (voice) u.voice = voice;
      u.rate = (audio.rate === "slow") ? 0.8 : 1;
      speechSynthesis.speak(u);
      return true;
    } catch (e) {
      return false;
    }
  }
  function stopAudio() {
    clearAudioWatch();
    try {
      if (audio.currentNode) {
        audio.currentNode.stop(0);
        audio.currentNode.disconnect();
      }
    } catch (e) {}
    audio.currentNode = null;
    const pause = (el) => { if (!el) return; try { el.pause(); } catch (e) {} };
    pause(audio.el);
    pause(audio.pre);
    // Alte per-Wort-Audio-Objekte (v41/v42) freigeben, falls noch vorhanden.
    const html = audio.html || {};
    Object.keys(html).forEach((k) => {
      const el = html[k];
      if (el && el !== audio.el && el !== audio.pre && el !== audio.unlockEl) {
        try { el.pause(); } catch (e) {}
        try { el.removeAttribute("src"); el.load(); } catch (e) {}
        el.onerror = null;
      } else pause(el);
    });
    audio.html = {};
  }
  function srcOn(el, src) {
    if (!el || !src) return false;
    return (el.getAttribute("src") === src) || (el.src && el.src.indexOf(src) >= 0);
  }
  function preloadAudio(id, rate) {
    if (!id || !audioFileExists(id, rate)) return;
    if (isAppleTouch()) return; // iOS: nicht vorab laden, play() bleibt im Tipp auf einem Element.
    const src = audioUrl(id, rate);
    if (!src) return;
    if (srcOn(audio.el, src) || srcOn(audio.pre, src)) return;
    if (!audio.pre) audio.pre = makeAudioEl();
    const el = audio.pre;
    try { el.pause(); } catch (e) {}
    if (!srcOn(el, src)) el.src = src;
  }
  function preloadGameAudio() {
    if (!game) return;
    let id = null;
    if (game.mode === "vokabel") {
      id = game.queue && game.queue[game.index] && game.queue[game.index].id;
    } else if (game.mode === "memory") {
      const c = (game.cards || []).find((x) => x && x.audioId && !(game.matched && game.matched[x.pairId]));
      id = (c && c.audioId) || game.lastAudio;
    } else {
      const cur = game.queue && game.queue[game.index];
      id = cur && (cur.audioId || cur.id);
    }
    if (id) preloadAudio(id, audio.rate);
  }
  function warmBuffer(src) {
    if (!src || (audio.buffers && audio.buffers[src]) || (audio.loading && audio.loading[src])) return;
    if (isAppleTouch()) return;
    const ctx = ensureAudioCtx();
    if (!ctx || !window.fetch) return;
    if (!audio.loading) audio.loading = {};
    if (!audio.buffers) audio.buffers = {};
    audio.loading[src] = true;
    fetch(src).then((r) => {
      if (!r.ok) throw new Error("missing");
      return r.arrayBuffer();
    }).then((arr) => ctx.decodeAudioData(arr)).then((buf) => {
      audio.buffers[src] = buf;
      audio.loading[src] = false;
      const keys = Object.keys(audio.buffers);
      if (keys.length > 24) delete audio.buffers[keys[0]];
    }).catch(() => { audio.loading[src] = false; });
  }
  function isAppleTouch() {
    const ua = String(navigator.userAgent || "");
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }
  function makeAudioEl() {
    const el = new Audio();
    el.preload = "auto";
    el.playsInline = true;
    el.setAttribute("playsinline", "true");
    el.setAttribute("webkit-playsinline", "true");
    return el;
  }
  function clearAudioWatch() {
    if (audio.playWatch) { clearTimeout(audio.playWatch); audio.playWatch = null; }
    if (audio.canplayWatch) { clearTimeout(audio.canplayWatch); audio.canplayWatch = null; }
    if (audio.canplayFn && audio.el) {
      try { audio.el.removeEventListener("canplay", audio.canplayFn); } catch (e) {}
    }
    audio.canplayFn = null;
  }
  function onAudioFail(reason, gen) {
    if (gen != null && audio.gen !== gen) return;
    audio.lastPlayOk = false;
    clearAudioWatch();
    toast("Tippe noch einmal auf Anhören.");
  }
  function playHtmlSrc(src) {
    if (!src) return false;
    if (!audio.el) audio.el = makeAudioEl();
    const el = audio.el;
    const gen = audio.gen;
    // src setzen und sofort play() im selben Tipp — nicht auf canplay/Timer warten (iOS blockt das).
    // Kein removeAttribute/load(): das setzt auf Safari den Entsperr-Status zurück.
    if (!srcOn(el, src)) {
      el.src = src;
    } else {
      try { if (el.readyState >= 1) el.currentTime = 0; } catch (e) {}
    }
    audio.lastSrc = src;
    audio.lastMethod = "html";
    audio.lastPlayOk = false;
    el.onerror = () => {
      if (audio.gen !== gen || audio.lastSrc !== src || audio.lastMethod !== "html") return;
      onAudioFail("error", gen);
    };
    clearAudioWatch();
    let p = null;
    try { p = el.play(); } catch (e) { onAudioFail("threw", gen); return true; }
    if (p && p.then) {
      p.then(() => {
        if (audio.gen !== gen) return;
        audio.lastPlayOk = true;
      }).catch(() => {
        if (audio.gen !== gen) return;
        onAudioFail("rejected", gen);
      });
    }
    return true;
  }
  function playAudio(id, rate) {
    audio.lastId = id;
    if (game) game.lastAudio = id;
    audio.gen = (audio.gen || 0) + 1;
    unlockAudio();
    stopAudio();
    const chosenRate = rate || audio.rate;
    if (audioFileExists(id, chosenRate)) {
      const src = audioUrl(id, rate || audio.rate);
      const buf = audio.buffers && audio.buffers[src];
      const ctx = audio.ctx;
      // Auf iPhone/iPad nur HTML-Audio, und play() muss im Tipp liegen.
      if (buf && ctx && !isAppleTouch()) {
        try {
          if (ctx.state === "suspended") ctx.resume();
          const node = ctx.createBufferSource();
          node.buffer = buf;
          node.connect(ctx.destination);
          node.start(0);
          audio.currentNode = node;
          audio.lastPlayOk = true;
          audio.lastSrc = src;
          audio.lastMethod = "webaudio";
          return;
        } catch (e) {}
      }
      if (playHtmlSrc(src)) return;
    }
    if (speakItem(id)) { audio.lastMethod = "tts"; audio.lastSrc = ""; return; }
    toast("Tippe noch einmal auf Anhören.");
  }


  function setGroup(g) {
    pick.group = g;
    if (window.HOME && window.HOME.onGroup) window.HOME.onGroup(g);
    if (g === "frage") {
      pick.mode = "frage";
      return;
    }
    if (pick.mode === "frage") pick.mode = "satz";
    if (g === "vokabel") {
      pick.mode = "vokabel";
      if (!pick.vocabGame) pick.vocabGame = "zuordnen";
      pick.topic = "alle";
      pick.staffel = "alle";
    } else {
      if (["vokabel"].includes(pick.mode)) pick.mode = "satz";
      if (pick.mode === "satz" && !["cafe", "markt"].includes(pick.topic)) pick.topic = "cafe";
    }
  }
  function staffelMeta() {
    return [{ id: "klassiker", name: "Klassiker" }].concat((DATA.staffeln || []).map((st) => ({
      id: "s" + st.id,
      name: "Staffel " + st.id,
    })));
  }
  function vocabGroupById(id) {
    return (DATA.vocabGroups || []).find((g) => g.id === id) || null;
  }
  function parentVocabGroup(topic) {
    const direct = vocabGroupById(topic);
    if (direct) return direct;
    return (DATA.vocabGroups || []).find((g) => (g.setIds || []).indexOf(topic) >= 0) || null;
  }
  function vocabForTopic(topic) {
    if (topic && DATA.vocab && DATA.vocab[topic] && DATA.vocab[topic].length) return DATA.vocab[topic].slice();
    const g = vocabGroupById(topic);
    if (!g) return [];
    const out = [], seen = {};
    (g.setIds || []).forEach((id) => {
      (DATA.vocab[id] || []).forEach((w) => {
        if (!seen[w.id]) { seen[w.id] = true; out.push(w); }
      });
    });
    return out;
  }
  function groupWordCount(g) {
    return vocabForTopic(g.id).length;
  }
  function vocabTiles() {
    const groups = (DATA.vocabGroups || []).filter((g) => {
      if (pick.staffel === "klassiker") return g.staffel === "klassiker";
      const sid = Number(String(pick.staffel).replace(/^s/, ""));
      return g.staffel === sid;
    }).map((g) => ({
      id: g.id,
      title: g.title,
      emoji: g.emoji || "📚",
      subtitle: (g.subtitle ? g.subtitle + " · " : "") + groupWordCount(g) + " Wörter",
      kind: "group",
    }));
    let lessons = [];
    if (pick.staffel === "klassiker") {
      lessons = (DATA.topics || []).map((t) => ({ id: t.id, title: t.title, emoji: t.emoji, subtitle: t.subtitle, kind: "lesson" }));
    } else {
      const sid = Number(String(pick.staffel).replace(/^s/, ""));
      lessons = (DATA.vocabSets || []).filter((x) => x.staffel === sid).map((x) => ({
        id: x.id,
        title: x.title,
        emoji: x.emoji || "📘",
        subtitle: "Lektion · " + x.n + " Wörter",
        kind: "lesson",
      }));
    }
    return groups.concat(lessons);
  }
  function ensureStaffelTopic() {
    const tiles = vocabTiles();
    if (!tiles.length) return;
    if (!tiles.some((t) => t.id === pick.topic)) pick.topic = tiles[0].id;
  }
  function staffelSetIds(staffelId) {
    const sid = Number(String(staffelId || "").replace(/^s/, ""));
    if (!sid) return [];
    return (DATA.vocabSets || []).filter((x) => x.staffel === sid).map((x) => x.id);
  }
  function isFullStaffelGroup(g, sid) {
    const lessons = staffelSetIds(sid).slice().sort();
    const ids = (g && g.setIds ? g.setIds.slice() : []).slice().sort();
    return lessons.length > 0 && ids.length === lessons.length && ids.every((id, i) => id === lessons[i]);
  }
  function sentenceTopicTiles() {
    if (pick.staffel && pick.staffel !== "alle" && pick.staffel !== "klassiker") {
      const sid = Number(String(pick.staffel).replace(/^s/, ""));
      const whole = { id: pick.staffel, title: "Ganze Staffel", emoji: "📚", subtitle: "Alle passenden Sätze", kind: "all" };
      const groups = (DATA.vocabGroups || []).filter((g) => g.staffel === sid && !isFullStaffelGroup(g, sid)).map((g) => ({
        id: g.id,
        title: g.title,
        emoji: g.emoji || "📚",
        subtitle: (g.subtitle ? g.subtitle + " · " : "") + groupWordCount(g) + " Wörter",
        kind: "group",
      }));
      const list = currentModeSentences();
      const hasItems = (id) => sentencesInScope(list, id, pick.staffel).length > 0;
      const nAll = sentencesInScope(list, pick.staffel, pick.staffel).length;
      if (nAll === 0) whole.subtitle = "Noch keine Sätze in diesem Modus";
      else whole.subtitle = nAll === 1 ? "1 passender Satz" : (nAll + " passende Sätze");
      const lessons = (DATA.vocabSets || []).filter((x) => x.staffel === sid).map((x) => ({
        id: x.id,
        title: x.title,
        emoji: x.emoji || "📘",
        subtitle: "Lektion · " + x.n + " Wörter",
        kind: "lesson",
      }));
      return [whole].concat(groups.filter((g) => hasItems(g.id))).concat(lessons.filter((x) => hasItems(x.id)));
    }
    return [{ id: "alle", title: "Alle Themen", emoji: "📚", subtitle: "Mischung aus den Staffeln", kind: "all" }];
  }
  function renderStart() {
    if (window.HOME) {
      if (!window.__satzbau) { Promise.resolve().then(renderStart); return; }
      return window.HOME.render();
    }
    return renderClassic();
  }
  function renderClassic() {
    $("#screen-start").className = "screen on";
    if (pick.group === "frage") {
      if (window.FRAGEWORT) return window.FRAGEWORT.renderHome();
      setGroup("vokabel");
    }
    const root = $("#screen-start");
    const isMem = pick.mode === "vokabel" && pick.vocabGame === "memory";
    const meta = MODE_META[pick.mode] || MODE_META.satz;
    const heroTitle = isMem ? "Memory" : meta.title;
    let heroBlurb = isMem
      ? "Dreh zwei Karten um und finde die Paare: vietnamesisches Wort und deutsche Bedeutung. Die Lehrerin spricht die vietnamesischen Wörter vor."
      : meta.blurb;
    if (settings.lang !== "vi" && uiIsDe()) {
      const adj = LANG_ADJ[settings.lang] || "spanisch";
      heroBlurb = heroBlurb
        .replace(/vietnamesisch(en|es|e)?/g, (m, e) => adj + (e || ""))
        .replace(/Vietnamesisch/g, tgtNameDe());
    }
    const inVocab = pick.group === "vokabel";
    const isSprint = pick.mode === "sprint";
    const showStaffel = false;
    const showTopics = !inVocab && pick.mode === "satz";
    root.innerHTML = `
      <div class="topbar">
        <img class="logo" src="${window.SATZBAU_LOGO || "assets/logo.png"}" alt="easy Talk">
        <div class="brand-spacer"></div>
        <div class="flags">${flagSVGs()}</div>
        <button class="icon-btn btn-settings" id="btn-settings" aria-label="Einstellungen" title="Einstellungen">${iconGear()}</button>
      </div>
      <div class="hero">
        <h1>${esc(heroTitle)}</h1>
        <p>${esc(heroBlurb)}</p>
        ${isSprint && sprintDayStreak() ? `<p class="sprint-streak">Tagesserie: 🔥 ${sprintDayStreak()} ${sprintDayStreak() === 1 ? "Tag" : "Tage"}</p>` : ""}
      </div>
      <div class="panel">
        <div class="section-label">Sprache</div>
        <div class="group-switch lang-switch" id="lang-switch">
          <button type="button" data-lang="vi" class="${isEs() ? "" : "on"}">🇻🇳 Vietnamesisch</button>
          <button type="button" data-lang="es" class="${isEs() ? "on" : ""}">🇪🇸 Spanisch</button>
        </div>
      </div>
      <div class="panel">
        <div class="section-label">Bereich</div>
        <div class="group-switch group-3" id="group-switch">
          <button type="button" data-group="vokabel" class="${inVocab ? "on" : ""}">Vokabeln</button>
          <button type="button" data-group="satzbau" class="${!inVocab ? "on" : ""}">Satzbau</button>
          <button type="button" data-group="frage">Fragen</button>
        </div>
      </div>
      ${inVocab ? `<div class="panel">
        <div class="section-label">Spielart</div>
        <div class="variants" id="variant-grid"></div>
      </div>` : `<div class="panel">
        <div class="section-label">Spielmodus</div>
        <div class="modes modes-satz" id="mode-grid"></div>
      </div>`}
      ${showStaffel ? `<div class="panel">
        <div class="section-label">${inVocab ? "Staffel oder Thema" : "Staffel"}</div>
        <div class="staffel-row" id="staffel-row"></div>
      </div>` : ""}
      ${showTopics ? `<div class="panel">
        <div class="section-label">${pick.mode === "foto" ? "Fotos" : "Thema wählen"}</div>
        <div class="topics${inVocab && pick.staffel !== "klassiker" ? " lessons" : ""}" id="topic-grid"></div>
      </div>` : pick.mode === "foto" ? `<div class="panel"><p class="foto-caption">12 Alltagsszenen — lizenzfreie Fotos, Nachweis unter Bildnachweis.</p></div>` : ""}
      <div class="panel">
        <div class="section-label">Schwierigkeit</div>
        <div class="levels" id="level-grid"></div>
      </div>
      <div class="cta-wrap"><button class="btn btn-cta" id="btn-start">Spiel starten</button></div>
      <div class="foot-note">easy Talk · ${APP_VERSION} · ${isLegacyEs() ? "Spanisch (Spanien, es-ES)" : isLegacyVi() ? "Vietnamesisch (Hanoi)" : uiIsDe() ? esc(tgtNameDe()) : "Vietnamesisch"} für Deutschsprachige · Stand bleibt auf diesem Gerät · <button type="button" class="linkish" id="btn-credits">Bildnachweis</button></div>`;

    $("#lang-switch").addEventListener("click", (e) => {
      const b = e.target.closest("[data-lang]");
      if (!b || b.dataset.lang === settings.lang) return;
      setLang(b.dataset.lang);
    });
    $("#group-switch").addEventListener("click", (e) => {
      const b = e.target.closest("[data-group]");
      if (!b) return;
      setGroup(b.dataset.group);
      renderStart();
    });

    if (inVocab) {
      const variants = [
        { id: "zuordnen", title: "Zuordnen", ico: "🔗", sub: "Viele Antworten sichtbar" },
        { id: "memory", title: "Memory", ico: "🃏", sub: "Karten umdrehen, Paare finden" },
      ];
      const vg = $("#variant-grid");
      variants.forEach((v) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "variant" + (pick.vocabGame === v.id ? " on" : "");
        b.innerHTML = `<span class="ico">${v.ico}</span><h3>${v.title}</h3><small>${v.sub}</small>`;
        b.addEventListener("click", () => { pick.vocabGame = v.id; renderStart(); });
        vg.appendChild(b);
      });
    } else {
      const modes = [
        { id: "satz", title: "Sätze bauen", ico: "🧩", sub: "Wörter in die Satzzone ziehen" },
        { id: "bilde", title: "Bilde diesen Satz", ico: "↔️", sub: "Deutsche Vorgabe, Bausteine ordnen" },
        { id: "regel", title: "Was kommt hier rein?", ico: "✍️", sub: "Lücke + Regel nach dem Prüfen" },
        { id: "foto", title: "Satz zum Foto", ico: "📷", sub: "Satz zum Bild bauen" },
        { id: "sprint", title: "Kopf-Sprint", ico: "🧠", sub: "Im Kopf bilden, dann prüfen" },
      ];
      const mg = $("#mode-grid");
      modes.forEach((m) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "mode" + (m.id === pick.mode ? " on" : "");
        b.innerHTML = `<span class="ico">${m.ico}</span><h3>${m.title}</h3><small>${m.sub}</small>`;
        b.addEventListener("click", () => {
          pick.mode = m.id;
          if (m.id === "satz") {
            if (!["alle", "cafe", "markt", "bar"].includes(pick.topic)) pick.topic = "alle";
          } else if (m.id === "bilde" || m.id === "regel" || m.id === "sprint" || m.id === "foto") {
            pick.topic = "alle";
          }
          renderStart();
        });
        mg.appendChild(b);
      });
    }

    if (showStaffel) {
      const row = $("#staffel-row");
      let chips;
      if (inVocab) chips = staffelMeta();
      else if (pick.mode === "sprint") {
        chips = [{ id: "alle", name: "Alle" }, { id: "klassiker", name: "Klassiker" }]
          .concat(staffelMeta().filter((x) => x.id !== "klassiker"));
        if (isLegacyVi()) chips.push({ id: "s10", name: "Grammatik" });
      } else {
        chips = [{ id: "alle", name: "Alle" }].concat(staffelMeta().filter((x) => x.id !== "klassiker"));
      }
      if (inVocab && !pick.staffel) pick.staffel = "klassiker";
      if (!inVocab && pick.mode !== "sprint" && (pick.staffel === "klassiker" || !pick.staffel)) pick.staffel = "alle";
      if (pick.mode === "sprint" && !pick.staffel) pick.staffel = "alle";
      chips.forEach((st) => {
        const on = (inVocab ? pick.staffel : (pick.staffel || "alle")) === st.id;
        const b = document.createElement("button");
        b.type = "button";
        b.className = on ? "on" : "";
        b.textContent = st.name;
        b.addEventListener("click", () => {
          pick.staffel = st.id;
          if (pick.mode === "sprint") pick.topic = st.id;
          else if (st.id === "alle") pick.topic = "alle";
          else if (st.id === "klassiker") pick.topic = "g-klassiker";
          else if (pick.mode === "bilde" || pick.mode === "regel") pick.topic = st.id;
          else ensureStaffelTopic();
          renderStart();
        });
        row.appendChild(b);
      });
    }

    const tg = $("#topic-grid");
    if (tg) {
      let tiles = [];
      if (inVocab) {
        ensureStaffelTopic();
        tiles = vocabTiles();
      } else if (pick.mode === "satz") {
        const allN = (DATA.sentences || []).length;
        tiles = [{ id: "alle", title: "Alle Sätze", emoji: "📚", subtitle: allN + " Sätze", kind: "all" }];
        (DATA.topics || []).forEach((t) => {
          const n = (DATA.sentences || []).filter((s) => s.topic === t.id || s.set === t.id).length;
          if (n >= 5) tiles.push({ id: t.id, title: t.title, emoji: t.emoji, subtitle: n + " Sätze" });
        });
        if (!tiles.some((t) => t.id === pick.topic)) pick.topic = "alle";
      }
      tiles.forEach((t) => {
        const b = document.createElement("button");
        b.className = "topic" + (t.kind === "group" ? " group-tile" : "") + (t.id === pick.topic ? " on" : "");
        b.type = "button";
        b.dataset.id = t.id;
        b.innerHTML = `<div class="ico">${t.emoji || "📘"}</div><h3>${t.title}</h3><small>${t.subtitle || ""}</small>`;
        b.addEventListener("click", () => { pick.topic = t.id; renderStart(); });
        tg.appendChild(b);
      });
    }

    const levels = isMem ? MEMORY_LEVELS : (meta.levels || MODE_META.satz.levels);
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
    const cr = $("#btn-credits");
    if (cr) cr.addEventListener("click", renderCredits);
    clearTimer();
    show("start");
  }

  function closeSettings() {
    const id = settingsReturn;
    settingsReturn = null;
    if (settingsPausedAt && game && game.startedAt) game.startedAt += Date.now() - settingsPausedAt;
    settingsPausedAt = 0;
    const el = id && id !== "screen-settings" ? document.getElementById(id) : null;
    if (el && id !== "screen-start" && el.innerHTML.trim()) {
      $$(".screen").forEach((x) => x.classList.toggle("on", x === el));
      return;
    }
    renderStart();
  }

  function renderSettings() {
    const root = $("#screen-settings");
    root.innerHTML = `
      <div class="topbar settings-head">
        <button class="icon-btn" id="set-back" aria-label="Schließen">×</button>
        <div class="game-meta"><div class="where">easy Talk · ${APP_VERSION}</div><h2>Einstellungen</h2></div>
        <button type="button" class="btn btn-ghost btn-close" id="set-close">Schließen</button>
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
      ${window.I18N ? `<div class="panel">
        <div class="section-label">Menüsprache</div>
        <div class="ml-row" id="ui-switch">${window.I18N.LANGS.map((l) => `<button type="button" class="ml-flag${window.I18N.ui === l ? " on" : ""}" data-ui="${l}" aria-pressed="${window.I18N.ui === l}"><span class="flag" aria-hidden="true">${ML ? ML.flag(l) : ""}</span><span class="nm" lang="${l}" data-noi18n>${({ de: "Deutsch", vi: "Tiếng Việt", th: "ภาษาไทย", es: "Español", en: "English" })[l]}</span></button>`).join("")}</div>
      </div>` : ""}
      <div class="panel">
        <div class="section-label">Bewegung der Karten</div>
        <div class="theme-switch" id="motion-switch">
          <button type="button" data-motion="on" class="${settings.motion === "on" || (settings.motion === "auto" && !motionOff()) ? "on" : ""}">An</button>
          <button type="button" data-motion="off" class="${motionOff() ? "on" : ""}">Aus</button>
        </div>
      </div>
      <div class="panel">
        <div class="section-label">Vorschau</div>
        <div class="preview-row">
          ${previewCards()}
        </div>
        <div class="cta-wrap" style="padding-top:8px"><button class="btn btn-cta" id="set-ok">Passt so</button></div>
      </div>
      <div class="foot-note">${APP_VERSION} · Punkte ${stats.points} · beste Serie ${stats.bestStreak} · gespeichert nur auf diesem Gerät · <button type="button" class="linkish" id="set-credits">Bildnachweis</button></div>`;
    $("#swatches").innerHTML = ACCENTS.map((a) =>
      `<button type="button" class="swatch${settings.accent === a.id ? " on" : ""}" data-accent="${a.id}" title="${a.name}" style="background:${a.color}"></button>`
    ).join("");
    const uiSw = $("#ui-switch");
    if (uiSw) uiSw.addEventListener("click", (e) => { const b = e.target.closest("[data-ui]"); if (!b) return; window.I18N.setUi(b.dataset.ui); renderSettings(); });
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
    $("#motion-switch").addEventListener("click", (e) => {
      const b = e.target.closest("[data-motion]");
      if (!b) return;
      settings.motion = b.dataset.motion;
      applyTheme(); save(); renderSettings();
    });
    $("#set-back").addEventListener("click", closeSettings);
    $("#set-close").addEventListener("click", closeSettings);
    $("#set-ok").addEventListener("click", closeSettings);
    const sc = $("#set-credits");
    if (sc) sc.addEventListener("click", renderCredits);
    show("settings");
  }


  function renderCredits() {
    const root = $("#screen-settings");
    const photos = DATA.photoSentences || [];
    const rows = photos.map((ph) => {
      const src = "photos/" + ph.file;
      const who = ph.photographer || "";
      const href = ph.page || "https://www.pexels.com/";
      return `<div class="credit-row">
        <img src="${esc(src)}" alt="${esc(ph.alt || ph.de || "")}">
        <div>
          <h3>${esc(ph.alt || ph.de || ph.file)}</h3>
          <p>Foto: ${esc(who || "siehe Pexels")}${href ? ` · <a href="${esc(href)}" target="_blank" rel="noopener">Pexels</a>` : ""}</p>
        </div>
      </div>`;
    }).join("");
    root.innerHTML = `
      <div class="topbar settings-head">
        <button class="icon-btn" id="cr-back" aria-label="Zurück">${iconBack()}</button>
        <div class="game-meta"><div class="where">easy Talk · ${APP_VERSION}</div><h2>Bildnachweis</h2></div>
        <button type="button" class="btn btn-ghost btn-close" id="cr-close">Schließen</button>
      </div>
      <p style="margin:8px 0 12px;color:var(--muted);font-size:15px">Alle Fotos stammen von Pexels und stehen unter der Pexels License (kostenlos nutzbar). Danke an die Fotografinnen und Fotografen.</p>
      <p style="margin:0 0 12px;color:var(--muted);font-size:15px">MP3-Export in „Unterwegs hören“: LAME über lamejs (LGPL, <a href="https://lame.sourceforge.io" target="_blank" rel="noopener">lame.sourceforge.io</a>), unverändert als eigene Datei eingebunden.</p>
      <div class="credits-list">${rows}</div>
      <div class="foot-note">Pexels License · Namensnennung erbeten</div>`;
    $("#cr-back").addEventListener("click", renderSettings);
    $("#cr-close").addEventListener("click", renderSettings);
    show("settings");
  }

  /* ---------- Game ---------- */
  function playableList(list) {
    const F = sentFilter();
    if (!F) return (list || []).slice();
    return (list || []).filter((s) => F.isPlayableSentence(s));
  }
  function sentencesFor(topic, level) {
    const all = playableList(DATA.sentences || []);
    if (!topic || topic === "alle") return all.slice();
    return all.filter((s) => s.topic === topic || s.set === topic);
  }

  function uniqueKey(t) { return t.replace(/\s+/g, " ").trim(); }

  const UNITS_VI = [
    "cà phê","bao nhiêu","cho tôi","thực đơn","bánh mì","xe máy","hiệu thuốc",
    "xin chào","xin lỗi","cảm ơn","tạm biệt","không sao","làm ơn","ở đâu",
    "thế nào","như thế nào","bao giờ","bao lâu","cái này","được không",
    "năm mới","chúc mừng","nhà vệ sinh","sữa chua","dưa hấu","tính tiền",
    "bây giờ","vừa rồi","người đức","đặt phòng","cửa hàng","siêu thị",
    "bưu điện","sân bay","nhà ga","bến xe","nước mía","nước lọc","nước ngọt",
    "bánh cuốn","bánh xèo","bánh bao","bia hơi","mấy giờ","xin mời","việt nam"
  ];
  const UNITS_ES = [
    "por favor","qué tal","hasta luego","hasta pronto","buenos días",
    "buenas tardes","buenas noches","de nada","lo siento","mucho gusto",
    "año nuevo","patatas bravas","jamón serrano","con leche","un poco",
    "nada más","cien gramos","medio kilo","la cuenta","a cuánto",
    "feliz navidad","con hielo","sin azúcar","la carta"
  ];
  function wordKey(t) {
    return String(t || "").normalize("NFC").replace(/[¿¡?!.…,;:«»“”"]+/g, "").replace(/\s+/g, " ").trim().toLocaleLowerCase().normalize("NFC");
  }
  function itemRules() {
    if (ML && !ML.isLegacy() && ML.rules) return ML.rules(window.SATZBAU_ITEM_RULES);
    return window.SATZBAU_ITEM_RULES || null;
  }
  function matchZoneToItem(zone, item) {
    const R = itemRules();
    const got = (zone || []).map((c) => wordKey((c && c.t) || c));
    if (R && R.matchAccepted) return R.matchAccepted(got, item);
    const sol = ((item && item.tokens) || []).map((t) => wordKey(t.t));
    return { ok: sol.length > 0 && sol.join(" | ") === got.join(" | "), alt: false, text: "", canon: (item && (item.vi || item.es)) || "" };
  }
  function altHintText(item, hit) {
    const canon = (hit && hit.canon) || (item && (item.vi || item.es)) || "";
    return "Auch richtig! Gemeint war: " + canon;
  }

  const PROPER_VI = {
    "huế": "Huế", "hà nội": "Hà Nội", "sài gòn": "Sài Gòn", "đà nẵng": "Đà Nẵng",
    "hội an": "Hội An", "nha trang": "Nha Trang", "việt nam": "Việt Nam", "việt": "Việt",
    "đức": "Đức"
  };
  const PROPER_ES = {
    "alemania": "Alemania", "españa": "España", "madrid": "Madrid", "barcelona": "Barcelona",
    "valencia": "Valencia", "sevilla": "Sevilla", "méxico": "México", "mexico": "México",
    "anna": "Anna", "schmidt": "Schmidt"
  };
  const CATS_VI = [
    ["đắt","rẻ","tiền","giá","bớt"],
    ["quá","lắm","rất","hơi","thật","thôi"],
    ["không","chưa","chẳng"],
    ["cay","mặn","ngọt","chua","ngon","nhạt"],
    ["cà phê","trà","sữa","đá","đường","nước"],
    ["phở","bánh mì","cơm","bát","bánh","bún"],
    ["cho tôi","làm ơn","cảm ơn","xin lỗi","xin chào"],
    ["đi","thẳng","trái","phải","về","lại"],
    ["đây","đó","này","kia","ấy"],
    ["tôi","bạn","anh","chị","em","ông","bà"],
    ["một","hai","ba","bốn","năm"],
    ["cái này","cái đó","bao nhiêu"],
    ["nóng","lạnh","ấm","mát"],
    ["nhanh","chậm","muộn","sớm"],
    ["có","muốn","cần"],
    ["xin","mời","vâng","dạ"],
    ["đẹp","xấu","to","nhỏ"]
  ];
  const CATS_ES = [
    ["caro","barato","precio","cuesta"],
    ["muy","demasiado","poco","bastante"],
    ["no","sí","nunca"],
    ["café","leche","agua","té","hielo","azúcar"],
    ["por favor","gracias","hola","adiós","lo siento"],
    ["izquierda","derecha","recto","allí"],
    ["yo","tú","usted","él","ella"],
    ["uno","una","dos","tres"],
    ["caliente","frío","fresco"],
    ["quiero","quisiera","necesito","hay"]
  ];
  const FALLBACK_GLOSS = {
    "rẻ": "billig", "lắm": "sehr", "hơi": "etwas", "rất": "sehr", "thật": "wirklich",
    "thôi": "nur", "không": "nicht", "chưa": "noch nicht", "tiền": "Geld", "giá": "Preis",
    "bớt": "weniger", "ngon": "lecker", "nhạt": "fade", "mặn": "salzig", "chua": "sauer",
    "ngọt": "süß", "cay": "scharf", "đắt": "teuer", "quá": "zu", "caro": "teuer",
    "barato": "billig", "muy": "sehr", "demasiado": "zu", "poco": "wenig"
  };
  let properCache = { k: "", m: null };
  function properMap() {
    if (isLegacyPair()) return isEs() ? PROPER_ES : PROPER_VI;
    const k = ML.pairId();
    if (properCache.k !== k) properCache = { k, m: Object.assign({}, isEs() ? PROPER_ES : settings.lang === "vi" ? PROPER_VI : {}, ML.properMap(settings.lang)) };
    return properCache.m;
  }
  function catList() { return isLegacyPair() ? (isEs() ? CATS_ES : CATS_VI) : []; }
  function locLang() { return settings.lang; }
  function stripCardPunct(t) {
    return String(t || "").normalize("NFC")
      .replace(/^[¿¡«»“”"'\s]+/, "")
      .replace(/[?!.…,;:«»“”"']+\s*$/, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  function displayWord(w) {
    const k = wordKey(w);
    const canon = properMap()[k];
    if (canon) return canon;
    return String(w || "").normalize("NFC").toLocaleLowerCase(locLang()).normalize("NFC");
  }
  // Thai: Umschrift klein unter der Kachel (Lesehilfe, verrät keine Reihenfolge)
  function ttrHtml(t) {
    if (!ML || ML.tgt !== "th" || !ML.thTr) return "";
    const tr = ML.thTr(displayToken(t));
    return tr ? `<span class="ml-ttr" data-noi18n>${esc(tr)}</span>` : "";
  }
  function displayToken(t) {
    const cleaned = stripCardPunct(String(t || "").normalize("NFC"));
    if (!cleaned) return "";
    const whole = properMap()[wordKey(cleaned)];
    if (whole) return whole;
    return cleaned.split(/(\s+)/).map((part) => /^\s+$/.test(part) ? part : displayWord(part)).join("");
  }
  function sharedCatScore(solKeys, candKey) {
    let s = 0;
    catList().forEach((cat) => {
      const keys = cat.map(wordKey);
      if (keys.indexOf(candKey) >= 0 && keys.some((k) => solKeys.has(k))) s += 10;
    });
    return s;
  }
  function unitSet() {
    const s = new Set();
    (isEs() ? UNITS_ES : settings.lang === "vi" ? UNITS_VI : []).forEach((u) => s.add(wordKey(u)));
    return s;
  }
  function tokenizePhrase(text) {
    const raw = String(text || "").replace(/\s+/g, " ").trim();
    if (!raw) return [];
    if (settings.lang === "th" && ML) return ML.segmentThai(raw);
    const units = unitSet();
    const words = raw.split(" ");
    const out = [];
    let i = 0;
    while (i < words.length) {
      let hit = 0, piece = words[i];
      for (let n = Math.min(4, words.length - i); n >= 2; n--) {
        const slice = words.slice(i, i + n).join(" ");
        if (units.has(wordKey(slice))) { hit = n; piece = slice; break; }
      }
      if (hit) { out.push(piece); i += hit; }
      else { out.push(words[i]); i += 1; }
    }
    return out;
  }
  // deutsche Notfall-Glossen nur, wenn die Ausgangssprache Deutsch ist
  function fbGloss() { return srcIsDe() ? FALLBACK_GLOSS : {}; }
  function glossMap() {
    const map = {};
    const add = (tok, d) => {
      if (!tok || !d) return;
      const k = wordKey(tok);
      if (k && !map[k]) map[k] = d;
    };
    const bag = DATA.vocab || {};
    Object.keys(bag).forEach((id) => { (bag[id] || []).forEach((w) => add(w.t, w.d)); });
    const vd = DATA.vocabDistractors || {};
    Object.keys(vd).forEach((id) => { (vd[id] || []).forEach((w) => add(w.t, w.d)); });
    const dd = DATA.distractors || {};
    Object.keys(dd).forEach((id) => { (dd[id] || []).forEach((w) => add(w.t, w.d)); });
    return map;
  }
  function glossFor(tok, map) {
    return (map || glossMap())[wordKey(tok)] || "";
  }
  function tokenizeToParts(raw, fallbackD, map) {
    map = map || glossMap();
    const text = (raw && typeof raw === "object") ? raw.t : String(raw || "");
    const phraseD = fallbackD || ((raw && typeof raw === "object") ? (raw.d || "") : "");
    const parts = tokenizePhrase(text);
    return parts.map((p) => ({ t: p, d: glossFor(p, map) || (parts.length === 1 ? phraseD : "") }));
  }
  function prepareSentence(sent) {
    if (!sent) return sent;
    const map = glossMap();
    const raw = (sent.tokens && sent.tokens.length) ? sent.tokens : [sent.vi || sent.es || ""];
    const tokens = [];
    raw.forEach((x) => {
      const d = (x && typeof x === "object") ? (x.d || "") : "";
      const text = (x && typeof x === "object") ? x.t : String(x || "");
      tokenizeToParts(text, d, map).forEach((p) => tokens.push(p));
    });
    if (!tokens.length) {
      tokenizeToParts(sent.vi || sent.es || "", "", map).forEach((p) => tokens.push(p));
    }
    return Object.assign({}, sent, { tokens });
  }
  function distQuota(level, solN) {
    const base = Math.max(2, 4 - (solN || 0));
    const extra = (level === "schwer" || level === "mittel") ? 2 : 0;
    return base + extra;
  }
  function distCap(level, need) {
    return need;
  }
  const ES_KNOWN_PAIRS = [
    ["el","la"],["los","las"],["un","una"],["uno","una"],
    ["este","esta"],["estos","estas"],["ese","esa"],["esos","esas"],
    ["es","está"],["son","están"],["soy","eres"],
    ["quiero","quisiera"],["quiero","quiere"],["quieres","quiere"],
    ["tengo","tiene"],["tienes","tiene"],["hay","había"],
    ["voy","va"],["vas","va"],["vamos","van"],
    ["puedo","puede"],["puedes","puede"],["necesito","necesita"],
    ["caro","cara"],["barato","barata"],["bueno","buena"],["malo","mala"],
    ["mucho","mucha"],["muchos","muchas"],["todo","toda"],["todos","todas"]
  ];
  function bareKey(t) {
    const s = wordKey(t);
    if (!s) return "";
    if (settings.lang === "th") return s;
    if (settings.lang !== "vi") return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC");
    return s.normalize("NFD").replace(/[\u0300\u0301\u0303\u0309\u0323]/g, "").normalize("NFC");
  }
  function editDist(a, b, cap) {
    cap = cap == null ? 2 : cap;
    if (Math.abs(a.length - b.length) > cap) return cap + 1;
    const rows = [];
    for (let i = 0; i <= a.length; i++) {
      rows[i] = [i];
      for (let j = 1; j <= b.length; j++) {
        if (i === 0) rows[0][j] = j;
        else {
          const cost = a[i - 1] === b[j - 1] ? 0 : 1;
          rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost);
        }
      }
      if (Math.min.apply(null, rows[i]) > cap) return cap + 1;
    }
    return rows[a.length][b.length];
  }
  let lexCache = { lang: "", lex: null };
  function realLexicon() {
    const lang = ML ? ML.pairId() : (isEs() ? "es" : "vi");
    if (lexCache.lang === lang && lexCache.lex) return lexCache.lex;
    const map = glossMap();
    const byKey = new Map();
    const byBare = new Map();
    const add = (text, d) => {
      tokenizePhrase(text).forEach((p) => {
        const t = stripCardPunct(p);
        const k = wordKey(t);
        if (!k) return;
        if (!byKey.has(k)) {
          byKey.set(k, { t: t, d: glossFor(t, map) || d || fbGloss()[k] || "", key: k, bare: bareKey(t) });
        }
        const item = byKey.get(k);
        const bare = item.bare;
        if (!byBare.has(bare)) byBare.set(bare, []);
        const arr = byBare.get(bare);
        if (!arr.some((x) => x.key === k)) arr.push(item);
      });
    };
    const bags = [DATA.buildSentences, DATA.sentences, DATA.photoSentences, DATA.sprintSentences];
    bags.forEach((list) => (list || []).forEach((s) => {
      add(sentenceText(s), s.de || "");
      (s.tokens || []).forEach((tok) => {
        const t = typeof tok === "string" ? tok : (tok && tok.t) || "";
        const d = typeof tok === "string" ? "" : ((tok && tok.d) || "");
        add(t, d);
      });
    }));
    Object.keys(DATA.vocab || {}).forEach((id) => {
      (DATA.vocab[id] || []).forEach((w) => add(w.t, w.d));
    });
    Object.keys(DATA.distractors || {}).forEach((id) => {
      (DATA.distractors[id] || []).forEach((w) => add(typeof w === "string" ? w : w.t, w.d || ""));
    });
    Object.keys(DATA.vocabDistractors || {}).forEach((id) => {
      (DATA.vocabDistractors[id] || []).forEach((w) => add(w.t, w.d));
    });
    (DATA.soundAlikes || []).forEach((pair) => { add(pair[0], ""); add(pair[1], ""); });
    catList().forEach((cat) => cat.forEach((w) => add(w, "")));
    Object.keys(fbGloss()).forEach((k) => add(k, fbGloss()[k]));
    (DATA.ruleGaps || []).forEach((g) => {
      if (g.answer) add(g.answer, "");
      (g.options || []).forEach((o) => add(typeof o === "string" ? o : (o.t || ""), ""));
      if (g.vi) add(g.vi, "");
    });
    lexCache = { lang: lang, lex: { byKey: byKey, byBare: byBare } };
    return lexCache.lex;
  }
  function esGenderForms(bare) {
    const out = [];
    const add = (x) => { if (x && x !== bare) out.push(x); };
    if (bare.endsWith("os") && bare.length > 3) {
      add(bare.slice(0, -2) + "o"); add(bare.slice(0, -2) + "a"); add(bare.slice(0, -2) + "as");
    } else if (bare.endsWith("as") && bare.length > 3) {
      add(bare.slice(0, -2) + "a"); add(bare.slice(0, -2) + "o"); add(bare.slice(0, -2) + "os");
    } else if (bare.endsWith("es") && bare.length > 3) {
      add(bare.slice(0, -2) + "e"); add(bare.slice(0, -1));
    } else if (bare.endsWith("o") && bare.length > 2) {
      add(bare.slice(0, -1) + "a"); add(bare + "s"); add(bare.slice(0, -1) + "as");
    } else if (bare.endsWith("a") && bare.length > 2) {
      add(bare.slice(0, -1) + "o"); add(bare + "s"); add(bare.slice(0, -1) + "os");
    } else if (bare.endsWith("e") && bare.length > 2) {
      add(bare + "s");
    }
    return out;
  }
  function lexHit(form, lex) {
    const k = wordKey(form);
    if (lex.byKey.has(k)) return lex.byKey.get(k);
    const bare = bareKey(form);
    const arr = lex.byBare.get(bare) || [];
    return arr[0] || null;
  }
  function confusionCandidates(solTok, solKeys, lex) {
    const k = wordKey(solTok.t);
    if (!k) return [];
    const bare = bareKey(solTok.t);
    const scored = new Map();
    const put = (item, score) => {
      if (!item || !item.key || solKeys.has(item.key) || item.key === k) return;
      const prev = scored.get(item.key);
      if (!prev || score > prev.score) scored.set(item.key, { t: item.t, d: item.d || "", key: item.key, score: score });
    };
    (lex.byBare.get(bare) || []).forEach((item) => put(item, isEs() ? 26 : 32));
    (DATA.soundAlikes || []).forEach((pair) => {
      const a = wordKey(pair[0]), b = wordKey(pair[1]);
      if (a === k) put(lex.byKey.get(b), 28);
      if (b === k) put(lex.byKey.get(a), 28);
    });
    if (isEs()) {
      esGenderForms(bare).forEach((form) => put(lexHit(form, lex), 27));
      ES_KNOWN_PAIRS.forEach((pair) => {
        const a = wordKey(pair[0]), b = wordKey(pair[1]);
        if (a === k) put(lexHit(pair[1], lex), 29);
        if (b === k) put(lexHit(pair[0], lex), 29);
      });
      if (bare.length >= 4) {
        const pref = bare.slice(0, 3);
        lex.byKey.forEach((item) => {
          const ob = item.bare || bareKey(item.t);
          if (ob.length < 4 || ob.slice(0, 3) !== pref) return;
          const d = editDist(bare, ob, 1);
          if (d === 1) put(item, 22);
        });
      }
    }
    return [...scored.values()].sort((a, b) => b.score - a.score || a.key.localeCompare(b.key));
  }
  function pickTwoConfusions(sent) {
    sent = prepareSentence(sent);
    const tokens = sent.tokens || [];
    if (tokens.length < 2) return null;
    const lex = realLexicon();
    const solKeys = new Set(tokens.map((t) => wordKey(t.t)));
    const slots = [];
    const seen = new Set();
    tokens.forEach((t, i) => {
      const k = wordKey(t.t);
      if (!k || seen.has(k)) return;
      seen.add(k);
      const cands = confusionCandidates(t, solKeys, lex);
      if (cands.length) slots.push({ i: i, t: t, k: k, cands: cands });
    });
    slots.sort((a, b) => (b.cands[0].score - a.cands[0].score) || (b.k.length - a.k.length) || a.k.localeCompare(b.k));
    const used = new Set();
    const picks = [];
    slots.forEach((slot) => {
      if (picks.length >= 2) return;
      const cand = slot.cands.find((c) => !used.has(c.key) && !solKeys.has(c.key));
      if (!cand) return;
      used.add(cand.key);
      picks.push({ solIndex: slot.i, sol: slot.t, solKey: slot.k, conf: cand });
    });
    return picks.length === 2 ? picks : null;
  }

  function distractorPool(sent, solKeys) {
    const map = glossMap();
    const items = [];
    const seen = new Set(solKeys);
    const add = (text, d, bonus) => {
      tokenizePhrase(text).forEach((p) => {
        const item = { t: p, d: glossFor(p, map) || d || fbGloss()[wordKey(p)] || "" };
        const k = wordKey(item.t);
        if (!k || seen.has(k)) return;
        seen.add(k);
        const score = (bonus || 0) + sharedCatScore(solKeys, k);
        items.push({ t: item.t, d: item.d, score });
      });
    };
    catList().forEach((cat) => {
      if (!cat.some((w) => solKeys.has(wordKey(w)))) return;
      cat.forEach((w) => add(w, glossFor(w, map) || fbGloss()[wordKey(w)] || "", 12));
    });
    (sent.dist || []).forEach((d) => {
      const text = typeof d === "string" ? d : d.t;
      add(text, typeof d === "string" ? "" : (d.d || ""), 6);
    });
    const topic = sent.topic || sent.set;
    (DATA.distractors[topic] || []).forEach((w) => add(w.t, w.d, 4));
    ((DATA.vocabDistractors && DATA.vocabDistractors[topic]) || []).forEach((w) => add(w.t, w.d, 4));
    vocabForTopic(topic).forEach((w) => add(w.t, w.d, 4));
    const parent = parentVocabGroup(topic) || parentVocabGroup(sent.set);
    if (parent) vocabForTopic(parent.id).forEach((w) => add(w.t, w.d, 1));
    (DATA.soundAlikes || []).forEach((pair) => {
      const a = pair[0], b = pair[1];
      const hasA = [...solKeys].some((k) => k === a || wordKey(k) === wordKey(a));
      const hasB = [...solKeys].some((k) => k === b || wordKey(k) === wordKey(b));
      if (hasA && !hasB) add(b, glossFor(b, map), 8);
      if (hasB && !hasA) add(a, glossFor(a, map), 8);
    });
    const neighbors = [].concat(DATA.sentences || [], DATA.buildSentences || [], DATA.photoSentences || [], DATA.sprintSentences || []);
    neighbors.forEach((other) => {
      if (!other || other === sent || other.id === sent.id) return;
      const same = (other.topic && other.topic === topic) || (other.set && other.set === (sent.set || topic));
      (other.tokens || []).forEach((tok) => {
        const text = typeof tok === "string" ? tok : tok.t;
        const d = typeof tok === "string" ? "" : (tok.d || "");
        add(text, d, same ? 3 : 0);
      });
    });
    Object.keys(DATA.vocab || {}).forEach((id) => {
      (DATA.vocab[id] || []).forEach((w) => add(w.t, w.d, 0));
    });
    items.sort((a, b) => b.score - a.score);
    return items;
  }
  function fillDistractors(cards, sent, level, confuses) {
    const solKeys = new Set(cards.filter((c) => c.kind === "sol").map((c) => wordKey(c.t)));
    const R = itemRules();
    const solAll = R && R.expandedKeys ? R.expandedKeys(cards.filter((c) => c.kind === "sol")) : new Set(solKeys);
    solAll.forEach((k) => solKeys.add(k));
    const de = (sent && (sent.de || sent.d)) || "";
    const need = distQuota(level, solKeys.size);
    const cap = distCap(level, need);
    const pairs = (level === "schwer") ? (confuses || pickTwoConfusions(sent) || []) : [];
    const seen = new Set(solKeys);
    const drop = (tok, gloss) => R && R.shouldDropDecoy && R.shouldDropDecoy(de, tok, gloss, solKeys, sent);
    pairs.forEach((p, i) => {
      const k = p.conf.key || wordKey(p.conf.t);
      if (!k || seen.has(k) || drop(p.conf.t, p.conf.d || "")) return;
      seen.add(k);
      cards.push({
        id: "c-" + i,
        t: p.conf.t,
        d: p.conf.d || "",
        kind: "confuse",
        confuseFor: (p.sol && p.sol.t) || "",
        confuseForKey: p.solKey || ""
      });
    });
    const remain = Math.max(0, Math.min(cap, need) - cards.filter((c) => c.kind !== "sol").length);
    const pool = distractorPool(sent, seen).filter((w) => !drop(w.t, w.d));
    pool.slice(0, remain).forEach((w, i) => {
      const k = wordKey(w.t);
      if (!k || seen.has(k)) return;
      seen.add(k);
      cards.push({ id: "d-" + i, t: w.t, d: w.d, kind: "dist" });
    });
    return cards;
  }


  function targetCardCount() {
    const w = window.innerWidth || 1024;
    const h = window.innerHeight || 768;
    if (w < 500) return 12;
    if (w < 900 || h < 800) return 12;
    return 16;
  }
  function rectsOverlap(a, b, pad) {
    pad = pad || 0;
    return a.left < b.right + pad && a.right > b.left - pad && a.top < b.bottom + pad && a.bottom > b.top - pad;
  }

  function buildDeck(sent) {
    sent = prepareSentence(sent);
    const cards = sent.tokens.map((x, i) => ({
      id: "sol-" + i, t: x.t, d: x.d || "", kind: "sol",
    }));
    const level = (game && game.level) || sent.level || "leicht";
    const confuses = level === "schwer" ? pickTwoConfusions(sent) : null;
    fillDistractors(cards, sent, level, confuses);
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

  function asTokens(item) {
    return prepareSentence(item).tokens;
  }
  function currentModeSentences() {
    if (pick.mode === "regel") return DATA.ruleGaps || [];
    return DATA.buildSentences || [];
  }
  function sentencesInScope(list, topic, staffel) {
    const t = topic || "";
    let ids = null;
    if (t && String(t).charAt(0) === "s" && /^\d+$/.test(String(t).slice(1))) {
      ids = staffelSetIds(t);
    } else if (t && t !== "alle") {
      const g = vocabGroupById(t);
      if (g && g.setIds && g.setIds.length) ids = g.setIds.slice();
    } else if ((!t || t === "alle") && staffel && staffel !== "alle" && staffel !== "klassiker") {
      ids = staffelSetIds(staffel);
    }
    const out = (list || []).slice();
    if (ids && ids.length) {
      return out.filter((s) => ids.indexOf(s.set) >= 0 || ids.indexOf(s.topic) >= 0);
    }
    if (t && t !== "alle") {
      return out.filter((s) => s.set === t || s.topic === t);
    }
    return out;
  }
  function queueForLevel(scope, level) {
    const list = (scope || []).slice();
    if (level !== "schwer") return list;
    return list.filter((s) => !!pickTwoConfusions(s));
  }
  function filterByStaffelTopic(list, topic, level) {
    return queueForLevel(sentencesInScope(list, topic || "alle", "alle"), level);
  }
  function normalizeBuild(s) {
    const tokens = asTokens(s);
    return Object.assign({}, s, {
      tokens,
      tip: s.tip || "Lege die Bausteine in die richtige Reihenfolge.",
      hint: s.hint || "Satz auf Deutsch",
      icon: s.icon || "🧩",
    });
  }
  function buildPhraseDeck(sent) {
    return buildDeck(sent);
  }
  const COMPLETE_PHRASES = new Set([
    "xin chào","cảm ơn","tạm biệt","không sao","de nada","buenos días",
    "buenas tardes","buenas noches","hasta luego","hasta pronto","lo siento","mucho gusto"
  ]);
  function glossLooksLikeSentence(d) {
    const g = String(d || "").trim();
    if (!g) return false;
    if (/[?!.]$/.test(g)) return true;
    const w = g.replace(/[?!.,]/g, "").split(/\s+/).filter(Boolean);
    return w.length >= 3;
  }
  function isUtterance(t, d) {
    const raw = String(t || "").replace(/\s+/g, " ").trim();
    if (!raw) return false;
    if (/…|\.\.\./.test(raw)) return false;
    const words = raw.replace(/[¿¡?!.…,;:«»“”"]+/g, "").split(/\s+/).filter(Boolean);
    if (!words.length) return false;
    if (COMPLETE_PHRASES.has(wordKey(raw))) return true;
    if (/[?¿!¡]/.test(raw) || /[.。]$/.test(raw)) return true;
    if (words.length >= 4) return true;
    if (words.length >= 2 && glossLooksLikeSentence(d)) return true;
    return false;
  }
  function sentenceText(s) {
    if (!s) return "";
    if (s.vi || s.es) return s.vi || s.es;
    if (Array.isArray(s.tokens)) return s.tokens.map((x) => (typeof x === "string" ? x : (x.t || ""))).join(" ");
    return String(s.t || "");
  }
  function sentenceKey(s) {
    return wordKey(sentenceText(s));
  }
  function buildPool() {
    const seen = new Set();
    const out = [];
    const add = (s, src) => {
      if (!s) return;
      const vi = sentenceText(s);
      const de = s.de || s.d || "";
      const F = sentFilter();
      if (F && !F.isPlayableSentence({ vi: vi, de: de, tokens: s.tokens, id: s.id })) return;
      const k = wordKey(vi);
      if (!k || seen.has(k)) return;
      seen.add(k);
      out.push({
        id: s.id || (src + "-" + k),
        set: s.set || s.topic || "",
        topic: s.topic || s.set || "",
        vi: vi,
        de: s.de || s.d || "",
        tokens: s.tokens,
        source: s.source || src,
        audioId: s.audioId || s.id,
        staffel: s.staffel,
        tip: s.tip,
        hint: s.hint,
        icon: s.icon,
        accept: s.accept || s.alt || s.accepted,
        alt: s.alt || s.accept,
        banDist: s.banDist || s.noDist || s.ban
      });
    };
    (DATA.buildSentences || []).forEach((s) => add(s, "build"));
    (DATA.sentences || []).forEach((s) => add(s, "classic"));
    (DATA.sprintSentences || []).forEach((s) => add(s, "sprint"));
    Object.keys(DATA.vocab || {}).forEach((id) => {
      (DATA.vocab[id] || []).forEach((w) => {
        const F = sentFilter();
        if (F && !F.isSpokenUtterance(w.t, w.d)) return;
        add({ id: w.id, set: id, topic: id, vi: w.t, de: w.d, source: w.source || "merkliste" }, "merk");
      });
    });
    return out;
  }
  function startBilde(topic, level) {
    const list = queueForLevel(buildPool().map(normalizeBuild), level);
    if (!list.length) { game = null; return toast("Keine Sätze für diese Auswahl."); }
    shuffle(list);
    game = { topic: "alle", level, kind: "bilde", mode: "bilde", queue: list, index: 0, zone: [], pond: [], result: null, remaining: 0, timerId: null, timedOut: false };
    loadSentence();
  }
  function startFoto(topic, level) {
    let list = queueForLevel(playableList(DATA.photoSentences || []).map((s) => normalizeBuild(Object.assign({ tip: "Schau genau hin und baue den Satz zum Foto.", hint: "Zum Foto", icon: "📷", level: level }, s))), level);
    if (!list.length) return toast("Keine Fotosätze vorhanden.");
    shuffle(list);
    game = { topic: "foto", level, kind: "foto", mode: "foto", queue: list, index: 0, zone: [], pond: [], result: null, remaining: 0, timerId: null, timedOut: false };
    loadSentence();
  }
  function startRegel(topic, level) {
    let list = (DATA.ruleGaps || []).slice();
    if (!list.length) {
      return startGap(defTopic(), level);
    }
    list = list.map((g) => Object.assign({ tip: g.rule, cue: g.cue || g.de, topic: g.set }, g));
    shuffle(list);
    game = { mode: "regel", topic, level, queue: list, index: 0, placed: null, selected: null, result: null };
    renderGap();
  }
  function startGame(topic, level) {
    const list = queueForLevel(sentencesFor(topic, level), level);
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
    if (game && game.advanceTimer) { clearTimeout(game.advanceTimer); game.advanceTimer = null; }
  }

  function loadSentence() {
    clearTimer();
    const sent = game.queue[game.index] = prepareSentence(game.queue[game.index]);
    game.zone = [];
    game.pond = buildDeck(sent);
    game.result = null;
    game.timedOut = false;
    if (game.level === "schwer") {
      game.remaining = timeFor(sent);
      game.timerId = setInterval(() => {
        if (settingsAreOpen()) return; // v66: Zeit pausiert, solange die Einstellungen offen sind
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
    preloadGameAudio();
  }

  function topicTitle() {
    if (!game) return "";
    if (game.kind === "foto" || game.mode === "foto") return "Satz zum Foto";
    if (game.kind === "bilde" || game.mode === "bilde") return "Bilde diesen Satz";
    if (game.mode === "sprint") return sprintTopicTitle(game.topic);
    if (game.mode === "regel") return "Was kommt hier rein?";
    if (game.mode === "vokabel" || game.mode === "memory") return VSCOPE && VSCOPE.label ? "Vokabeln · " + VSCOPE.label : "Vokabeln";
    const grp = (DATA.vocabGroups || []).find((x) => x.id === game.topic);
    if (grp) return (grp.emoji ? grp.emoji + " " : "") + grp.title;
    const t = (DATA.topics || []).find((x) => x.id === game.topic);
    if (t) return t.title;
    const s = (DATA.vocabSets || []).find((x) => x.id === game.topic);
    if (s) return ((s.emoji ? s.emoji + " " : "") + s.title);
    if (game.topic === "alle") return "Alle Themen";
    return game.topic || "";
  }
  function levelLabel() {
    return game.level === "leicht" ? "Leicht" : game.level === "mittel" ? "Mittel" : "Schwer";
  }

  function cleanupDragNodes() {
    $$("body > .card, body > .placed, body > .drag-ghost, body > .vn-card, body > .opt-card").forEach((n) => n.remove());
    document.documentElement.classList.remove("is-dragging");
  }

  function renderGame() {
    cleanupDragNodes();
    const sent = game.queue[game.index];
    const easy = game.level === "leicht";
    const n = game.queue.length;
    const i = game.index + 1;
    const root = $("#screen-game");
    const showResult = !!game.result;

    const kind = game.kind || "satz";
    const fotoHtml = sent.file ? `<div class="foto-frame"><img src="photos/${esc(sent.file)}" alt="${esc(sent.alt || sent.de || "")}"></div>` : "";
    let promptHtml;
    if (kind === "foto") {
      promptHtml = `<div class="foto-prompt">${fotoHtml}` + (showResult
        ? `<div class="prompt"><span class="tag">Zielsatz auf Deutsch</span><p class="de" lang="de">${esc(sent.de)}</p></div>`
        : `<div class="prompt"><span class="tag">Satz zum Foto</span><p class="de">Bilde den passenden Satz aus den Bausteinen.</p></div>`) + `</div>`;
    } else if (kind === "bilde") {
      promptHtml = `<div class="prompt"><span class="tag">Zielsatz auf Deutsch</span><p class="de" lang="de">${esc(sent.de)}</p></div>`;
    } else {
      promptHtml = easy
        ? `<div class="prompt"><span class="tag">Zielsatz auf Deutsch</span><p class="de" lang="de">${esc(sent.de)}</p></div>`
        : `<div class="hintbox"><div class="hint-ico">${sent.icon || "💡"}</div>
             <div class="hint-text"><h3>${esc(topicTitle())} · ${esc(sent.hint)}</h3>
             <p>Kein deutscher Satz auf dieser Stufe — nur der Themenhinweis.</p></div></div>`;
    }

    const resultHtml = showResult ? renderResultBlock(sent) : "";
    const zoneCards = showResult ? game.result.zoneView : game.zone;

    root.innerHTML = `
      <div class="game-top">
        <button class="icon-btn" id="g-back" aria-label="Zurück">${iconBack()}</button>
        <div class="game-meta"><div class="where">${esc(topicTitle())} · ${levelLabel()}${showResult ? " · Nach dem Prüfen" : ""}</div>
          <h2>${showResult ? (game.result.perfect ? "Geschafft!" : "Fast geschafft!") : (kind === "foto" ? "Satz zum Foto" : kind === "bilde" ? "Bilde diesen Satz" : "Sätze bauen")}</h2></div>
        <div class="stats">
          <div class="stat"><small>Punkte</small><b id="stat-points">${stats.points}</b></div>
          <div class="stat streak"><small>Serie</small><b>🔥 ${stats.streak}</b></div>
          ${game.level === "schwer" && !showResult ? `<div class="stat timer${game.remaining <= 8 ? " low" : ""}" id="stat-timer"><small>Zeit</small><b>${fmtTime(game.remaining)}</b></div>` : ""}
          <div class="progress-wrap"><small>Fortschritt</small><b>${i} / ${n}</b>
            <div class="bar"><i style="width:${((i - (showResult ? 0 : 1)) / n) * 100}%"></i></div>
          </div>
        </div>
        <div class="flags">${flagSVGs()}</div>
        <button class="icon-btn btn-settings" id="g-settings" aria-label="Einstellungen" title="Einstellungen">${iconGear()}</button>
      </div>
      <div class="play-scroll${showResult ? " has-result" : ""}" id="game-play">
      ${promptHtml}
      <div class="pond${isCardRail() && !showResult ? " pond-rail" : ""}" id="pond" style="${showResult ? "display:none" : ""}">
        <div class="pond-label">${isCardRail()
          ? ((kind === "foto" || kind === "bilde") ? "Bausteine · nach links oder rechts wischen" : (easy ? "Wortkarten · nach links oder rechts wischen" : "Karten · nach links oder rechts wischen"))
          : (kind === "foto" || kind === "bilde" ? "Bausteine in die richtige Reihenfolge legen" : (easy ? "Wortkarten schweben · Richtige + Ablenker" : "Karten ohne Bedeutung · " + (game.level === "schwer" ? "schnellere Bewegung" : "ähnliche Ablenker")))}</div>
      </div>
      <div class="zone-wrap">
        <div class="zone-label"><span>${showResult ? "Dein Satz" : "Satzzone"}</span>
          ${showResult ? `<ul class="legend"><li><i class="dot ok"></i><b>Grün</b> richtige Stelle</li><li><i class="dot warn"></i><b>Gelb</b> falsche Stelle</li><li><i class="dot bad"></i><b>Rot</b> gehört nicht rein${(game.result.zoneView||[]).some((c)=>c.kind==="confuse"&&c.mark==="bad") ? " · Verwechslung" : ""}</li></ul>`
            : `<em>Karten hier ablegen und sortieren</em>`}
        </div>
        <div class="zone" id="zone"></div>
      </div>
      ${resultHtml}
      </div>
      <div class="actions" id="actions"></div>`;

    $("#g-back").addEventListener("click", () => { clearTimer(); renderStart(); });
    const gset = $("#g-settings");
    if (gset) gset.addEventListener("click", renderSettings);

    renderZone(zoneCards, showResult, easy);
    renderActions(showResult);
    show("game");
    preloadGameAudio();
    if (!showResult) {
      layoutPond(easy);
      bindPondDrag();
    } else {
      const sc = $("#game-play");
      const tip = sc && sc.querySelector(".confuse-tip, .result-row");
      if (sc && tip) {
        requestAnimationFrame(() => {
          const a = sc.getBoundingClientRect();
          const t = tip.getBoundingClientRect();
          if (t.bottom > a.bottom - 8 || t.top < a.top) {
            sc.scrollTop += t.top - a.top - 8;
          }
        });
      }
    }
  }

  function renderResultBlock(sent) {
    const r = game.result;
    if (r && r.altAccepted) {
      const tip = sent.tip ? `<p>${esc(sent.tip)}</p>` : "";
      return `<div class="result-row">
      <div class="tip tip-alt"><div class="lbl">Auch richtig</div>
        <p class="alt-ok">${esc(r.altHint || altHintText(sent))}</p>
        <p class="de-sol" lang="de">${esc(sent.de)}</p>
        ${tip}
      </div>
      <div class="solution"><div class="lbl">Gemeint war</div>
        <p class="vn-sol">${esc(sent.vi)}</p>${sent.tr ? `<p class="ml-tr">${esc(sent.tr)}</p>` : ""}
        ${literalLine(sent) ? `<p class="literal-de">wörtlich: ${esc(literalLine(sent))}</p>` : ""}
        <p class="de-sol">${esc(sent.de)}</p>
      </div>
    </div>`;
    }
    const extra = [];
    const confused = (r.zoneView || []).filter((c) => c.kind === "confuse" && c.mark === "bad");
    if (confused.length) {
      extra.push("Verwechselt: " + confused.map((c) => "„" + displayToken(c.t) + "“ statt „" + displayToken(c.confuseFor) + "“").join(", ") + ".");
    }
    if (r.missing.length) extra.push("Es fehlt: " + r.missing.map((t) => "„" + t + "“").join(", ") + ".");
    const otherExtras = (r.extras || []).filter((t) => !confused.some((c) => displayToken(c.t) === t));
    if (otherExtras.length) extra.push("Gehört nicht in den Satz: " + otherExtras.map((t) => "„" + t + "“").join(", ") + ".");
    if (game.timedOut) extra.unshift("Die Zeit war um.");
    const tipBody = (extra.length ? `<p class="confuse-tip">${esc(extra.join(" "))}</p>` : "") + (sent.tip ? `<p>${esc(sent.tip)}</p>` : "");
    return `<div class="result-row">
      <div class="tip"><div class="lbl">💡 Tipp</div>${tipBody}
      <div class="solution"><div class="lbl">Richtige Lösung</div>
        <p class="vn-sol">${esc(sent.vi)}</p>${sent.tr ? `<p class="ml-tr">${esc(sent.tr)}</p>` : ""}
        ${literalLine(sent) ? `<p class="literal-de">wörtlich: ${esc(literalLine(sent))}</p>` : ""}
        <p class="de-sol">${esc(sent.de)}</p>
      </div>
    </div>`;
  }

  function renderZone(cards, locked, easy) {
    const zone = $("#zone");
    zone.innerHTML = "";
    zone.classList.toggle("zone-result", !!locked);
    zone.classList.toggle("zone-empty", !cards.length && !locked);
    cards.forEach((c, idx) => {
      const el = document.createElement("div");
      const confuseWrong = !!(locked && c.kind === "confuse" && c.mark === "bad");
      el.className = "placed" + (c.mark ? " " + c.mark : "") + (confuseWrong ? " confuse" : "");
      el.dataset.id = c.id;
      el.innerHTML = `<span class="vn">${esc(displayToken(c.t))}</span>${ttrHtml(c.t)}${easy ? `<span class="de-mini">${esc(c.d || "")}</span>` : ""}${confuseWrong ? `<span class="confuse-note">ähnlich „${esc(displayToken(c.confuseFor))}“</span>` : ""}`;
      if (!locked) bindZoneCard(el, idx);
      zone.appendChild(el);
    });
    if (!cards.length && !locked) {
      const hint = document.createElement("em");
      hint.className = "zone-placeholder";
      hint.textContent = "Tippe die Wörter in der richtigen Reihenfolge";
      zone.appendChild(hint);
    }
    if (!locked) bindZoneDrop(zone);
  }

  function renderActions(showResult) {
    const box = $("#actions");
    if (showResult) {
      const last = game.index >= game.queue.length - 1;
      box.innerHTML = `
        <button class="btn btn-primary" id="a-next">${last ? "Fertig" : "Weiter"}</button>
        <div class="listen-group">
          ${listenBtn("Lösung anhören")}
        </div>
        ${resetBtn("a-retry", "Nochmal versuchen")}`;
      $("#a-next").addEventListener("click", nextSentence);
      $("#a-retry").addEventListener("click", () => { game.result = null; game.timedOut = false; if (game.level === "schwer") { game.remaining = timeFor(game.queue[game.index]); } loadSentence(); });
    } else {
      box.innerHTML = `
        <button class="btn btn-primary" id="a-check">Prüfen</button>
        <div class="listen-group">
          ${listenBtn("Anhören")}
        </div>
        ${resetBtn("a-reset", "Zurücksetzen")}`;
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
    if (isCardRail()) {
      layoutPondRail(easy);
      return;
    }
    const pond = $("#pond");
    const cards = game.pond;
    const els = [];
    cards.forEach((c, i) => {
      const el = document.createElement("div");
      const rot = (i % 5) * 2 - 4;
      const cls = "float" + "ABC"[i % 3];
      const spd = game.level === "schwer" ? 10 + (i % 4) : game.level === "mittel" ? 13 + (i % 5) : 16 + (i % 6);
      el.className = "card " + cls + (displayToken(c.t).length > 6 ? " wide" : "");
      el.dataset.id = c.id;
      el.style.setProperty("--rot", rot + "deg");
      el.style.setProperty("--spd", spd + "s");
      el.style.visibility = "hidden";
      el.innerHTML = `<span class="vn">${esc(displayToken(c.t))}</span>${ttrHtml(c.t)}${easy ? `<span class="de-mini">${esc(c.d || "")}</span>` : ""}`;
      pond.appendChild(el);
      els.push(el);
    });
    const W = pond.clientWidth, H = pond.clientHeight;
    const labelH = 28;
    const pad = 8;
    const amp = 6; // float amplitude stays inside the cell
    const maxW = Math.max.apply(null, els.map((e) => e.offsetWidth).concat([100]));
    const maxH = Math.max.apply(null, els.map((e) => e.offsetHeight).concat([52]));
    const n = els.length;
    const cellMinW = maxW + amp * 2 + 10;
    const cellMinH = maxH + amp * 2 + 10;
    let cols = Math.max(1, Math.floor((W - pad * 2) / cellMinW));
    let rows = Math.ceil(n / cols);
    // If it would overflow the pond, add a column only when there is width; otherwise keep and don't overflow cells
    if (rows * cellMinH + labelH + pad > H && cols < n) {
      const extra = Math.max(1, Math.floor((W - pad * 2) / cellMinW));
      cols = Math.min(n, extra);
      rows = Math.ceil(n / cols);
    }
    const cellW = (W - pad * 2) / cols;
    const cellH = cellMinH;
    const blockH = labelH + rows * cellH + pad;
    let spacer = pond.querySelector(".pond-spacer");
    if (!spacer) {
      spacer = document.createElement("div");
      spacer.className = "pond-spacer";
      pond.appendChild(spacer);
    }
    spacer.style.height = blockH + "px";
    pond.style.overflowY = (blockH > H + 1) ? "auto" : "hidden";
    pond.style.overflowX = "hidden";
    els.forEach((el, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      const jx = ((i * 37) % 7) - 3;
      const jy = ((i * 19) % 7) - 3;
      let x = pad + col * cellW + (cellW - el.offsetWidth) / 2 + jx;
      let y = labelH + row * cellH + (cellH - el.offsetHeight) / 2 + jy;
      const minX = pad + amp;
      const maxX = Math.max(minX, W - el.offsetWidth - pad - amp);
      x = Math.max(minX, Math.min(maxX, x));
      // Keep each card inside its cell (and inside the scrollable field), never stacked
      const cellTop = labelH + row * cellH + amp;
      const cellBot = labelH + (row + 1) * cellH - el.offsetHeight - amp;
      y = Math.max(cellTop, Math.min(Math.max(cellTop, cellBot), y));
      el.style.setProperty("--x", x + "px");
      el.style.setProperty("--y", y + "px");
      el.style.setProperty("--dx", amp + "px");
      el.style.setProperty("--dy", amp + "px");
      el.style.transform = "translate3d(" + x + "px," + y + "px,0) rotate(" + ((i % 5) * 2 - 4) + "deg)";
      el.style.visibility = "visible";
    });
  }

  function pondRailLabel(easy) {
    const kind = (game && game.kind) || "satz";
    if (kind === "foto" || kind === "bilde") return "Bausteine · nach links oder rechts wischen";
    if (easy) return "Wortkarten · nach links oder rechts wischen";
    return "Karten · nach links oder rechts wischen";
  }
  function layoutPondRail(easy) {
    const pond = $("#pond");
    if (!pond) return;
    pond.classList.add("pond-rail");
    const cards = game.pond || [];
    if (!pond.dataset.relayout) {
      pond.dataset.availH = String(pond.clientHeight || 0);
      delete pond.dataset.maxRows;
    }
    pond.innerHTML = "";
    const head = document.createElement("div");
    head.className = "pond-rail-head";
    const cap = document.createElement("span");
    cap.className = "pond-rail-cap";
    cap.textContent = pondRailLabel(easy);
    const prev = document.createElement("button");
    prev.type = "button";
    prev.className = "pond-arrow pond-prev";
    prev.setAttribute("aria-label", "Vorherige Karten");
    prev.textContent = "‹";
    const dots = document.createElement("div");
    dots.className = "pond-dots";
    const next = document.createElement("button");
    next.type = "button";
    next.className = "pond-arrow pond-next";
    next.setAttribute("aria-label", "Nächste Karten");
    next.textContent = "›";
    head.appendChild(cap);
    head.appendChild(dots);
    pond.appendChild(head);
    const track = document.createElement("div");
    track.className = "pond-track";
    track.id = "pond-track";
    pond.appendChild(track);
    pond.appendChild(prev);
    pond.appendChild(next);
    if (!cards.length) {
      const empty = document.createElement("div");
      empty.className = "pond-empty";
      empty.textContent = "Alle Karten liegen in der Satzzone";
      track.appendChild(empty);
      prev.disabled = true;
      next.disabled = true;
      return;
    }
    const els = cards.map((c) => {
      const el = document.createElement("div");
      el.className = "card" + (displayToken(c.t).length > 6 ? " wide" : "");
      el.dataset.id = c.id;
      el.innerHTML = `<span class="vn">${esc(displayToken(c.t))}</span>${ttrHtml(c.t)}${easy ? `<span class="de-mini">${esc(c.d || "")}</span>` : ""}`;
      return el;
    });
    const probe = document.createElement("div");
    probe.style.cssText = "position:absolute;left:-9999px;visibility:hidden;display:flex;gap:8px;";
    els.forEach((el) => probe.appendChild(el));
    pond.appendChild(probe);
    const maxW = Math.max.apply(null, els.map((e) => e.offsetWidth).concat([72]));
    probe.remove();
    const plan = railPlan(els.length, pond, maxW);
    if (plan.dense) pond.classList.add("pond-dense");
    else pond.classList.remove("pond-dense");
    const cols = plan.cols;
    const pages = splitRailPages(els, cols);
    pages.forEach((pageEls) => {
      const page = document.createElement("div");
      page.className = "pond-page";
      const rows = Math.max(plan.rows, Math.ceil(pageEls.length / cols) || 1);
      page.style.gridTemplateColumns = "repeat(" + cols + ", minmax(" + plan.minW + "px, 1fr))";
      page.style.gridTemplateRows = "repeat(" + rows + ", auto)";
      pageEls.forEach((el) => page.appendChild(el));
      track.appendChild(page);
    });
    function pageWidth() { return track.clientWidth || pond.clientWidth; }
    function currentPage() {
      const w = pageWidth();
      return w ? Math.round(track.scrollLeft / w) : 0;
    }
    function updateChrome() {
      const n = pages.length;
      const i = currentPage();
      prev.disabled = i <= 0;
      next.disabled = i >= n - 1;
      $$(".pond-dot", dots).forEach((d, k) => d.classList.toggle("on", k === i));
    }
    if (pages.length > 1) {
      pages.forEach((_, k) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "pond-dot" + (k === 0 ? " on" : "");
        b.setAttribute("aria-label", "Kartenfeld " + (k + 1));
        b.addEventListener("click", () => {
          track.scrollTo({ left: k * pageWidth(), behavior: wheelMotionInstant() ? "auto" : "smooth" });
        });
        dots.appendChild(b);
      });
    } else {
      prev.style.visibility = "hidden";
      next.style.visibility = "hidden";
    }
    prev.addEventListener("click", () => {
      track.scrollTo({ left: Math.max(0, (currentPage() - 1) * pageWidth()), behavior: wheelMotionInstant() ? "auto" : "smooth" });
    });
    next.addEventListener("click", () => {
      track.scrollTo({ left: Math.min((pages.length - 1) * pageWidth(), (currentPage() + 1) * pageWidth()), behavior: wheelMotionInstant() ? "auto" : "smooth" });
    });
    track.addEventListener("scroll", updateChrome, { passive: true });
    updateChrome();
    const pass = Number(pond.dataset.relayout || 0);
    const pageEl = track.querySelector(".pond-page");
    const headEl = pond.querySelector(".pond-rail-head");
    requestAnimationFrame(() => {
      if (!pond.isConnected || pond.querySelector("#pond-track") !== track) return;
      const pr = pond.getBoundingClientRect();
      const overflowing = pageEl && [...pageEl.querySelectorAll(".card")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.bottom > pr.bottom + 2 || r.top < pr.top - 2;
      });
      if (pass < 2) {
        if (overflowing && plan.rows > 1) {
          pond.dataset.relayout = String(pass + 1);
          pond.dataset.maxRows = String(plan.rows - 1);
          pond.dataset.availH = String(pond.clientHeight || pond.dataset.availH || 0);
          layoutPondRail(easy);
          return;
        }
        if (pages.length > 1 && plan.rows === 1) {
          const used = (headEl ? headEl.offsetHeight : 0) + (pageEl ? pageEl.offsetHeight : 0);
          if (pageEl && pond.clientHeight - used >= pageEl.offsetHeight * 0.9) {
            pond.dataset.relayout = String(pass + 1);
            delete pond.dataset.maxRows;
            pond.dataset.availH = String(pond.clientHeight);
            layoutPondRail(easy);
            return;
          }
        }
      }
      delete pond.dataset.relayout;
      delete pond.dataset.maxRows;
    });
  }

  function bindPondDrag() {
    if (isCardRail()) {
      bindPondRailPointers();
      return;
    }
    $$("#pond .card").forEach((el) => {
      el.addEventListener("pointerdown", (e) => beginDrag(e, el, "pond"), { passive: false });
    });
  }
  function bindPondRailPointers() {
    $$("#pond .card").forEach((el) => {
      el.addEventListener("pointerdown", (e) => beginRailCard(e, el), { passive: true });
    });
  }
  function beginRailCard(e, el, from, fromIdx) {
    if (game.result) return;
    if (e.button != null && e.button !== 0) return;
    from = from || "pond";
    const pointerId = e.pointerId;
    const startX = e.clientX, startY = e.clientY;
    let mode = null;
    const move = (ev) => {
      if (ev.pointerId !== pointerId) return;
      const dx = ev.clientX - startX, dy = ev.clientY - startY;
      if (!mode && (Math.abs(dx) + Math.abs(dy) > TAP_PX)) {
        if (Math.abs(dx) >= Math.abs(dy)) {
          mode = "scroll";
        } else {
          mode = "drag";
          window.removeEventListener("pointermove", move, true);
          window.removeEventListener("pointerup", up, true);
          window.removeEventListener("pointercancel", up, true);
          beginDrag(ev, el, from, fromIdx);
        }
      }
    };
    const up = (ev) => {
      if (ev.pointerId !== pointerId) return;
      window.removeEventListener("pointermove", move, true);
      window.removeEventListener("pointerup", up, true);
      window.removeEventListener("pointercancel", up, true);
      if (!mode) {
        const card = takeCard(el.dataset.id);
        if (card) {
          if (from === "pond") game.zone.push(card);
          else game.pond.push(card);
          renderGame();
        }
      }
    };
    window.addEventListener("pointermove", move, { capture: true, passive: true });
    window.addEventListener("pointerup", up, { capture: true, passive: true });
    window.addEventListener("pointercancel", up, { capture: true, passive: true });
  }
  function bindZoneCard(el, idx) {
    if (isCardRail()) {
      el.addEventListener("pointerdown", (e) => beginRailCard(e, el, "zone", idx), { passive: true });
      return;
    }
    el.addEventListener("pointerdown", (e) => beginDrag(e, el, "zone", idx), { passive: false });
  }
  function bindZoneDrop(zone) {
    zone.addEventListener("pointerup", () => {});
  }

  const TAP_PX = 12;

  function beginDrag(e, el, from, fromIdx) {
    if (game.result) return;
    if (e.button != null && e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    const pointerId = e.pointerId;
    try { el.setPointerCapture(pointerId); } catch (err) {}
    const rect = el.getBoundingClientRect();
    const ghost = el.cloneNode(true);
    ghost.classList.add("dragging", "drag-ghost");
    ghost.style.position = "fixed";
    ghost.style.left = "0";
    ghost.style.top = "0";
    ghost.style.width = rect.width + "px";
    ghost.style.height = rect.height + "px";
    ghost.style.margin = "0";
    ghost.style.zIndex = "70";
    ghost.style.pointerEvents = "none";
    ghost.style.animation = "none";
    ghost.style.willChange = "transform";
    ghost.style.transform = "translate3d(" + rect.left + "px," + rect.top + "px,0)";
    document.body.appendChild(ghost);
    el.style.opacity = "0";
    document.documentElement.classList.add("is-dragging");
    drag = {
      el, ghost, from, fromIdx, id: el.dataset.id, pointerId,
      ox: e.clientX - rect.left, oy: e.clientY - rect.top,
      startX: e.clientX, startY: e.clientY,
      lastX: e.clientX, lastY: e.clientY,
      w: rect.width, h: rect.height, moved: false,
    };
    const move = (ev) => {
      if (!drag || ev.pointerId !== pointerId) return;
      ev.preventDefault();
      drag.lastX = ev.clientX;
      drag.lastY = ev.clientY;
      if (Math.abs(ev.clientX - drag.startX) + Math.abs(ev.clientY - drag.startY) > TAP_PX) drag.moved = true;
      const x = ev.clientX - drag.ox;
      const y = ev.clientY - drag.oy;
      ghost.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      const z = $("#zone");
      if (z) {
        const gr = { left: x, top: y, right: x + drag.w, bottom: y + drag.h };
        z.classList.toggle("over", rectsOverlap(gr, z.getBoundingClientRect(), 16));
      }
    };
    const up = (ev) => {
      if (drag && ev.pointerId !== pointerId) return;
      ev.preventDefault();
      try { el.releasePointerCapture(pointerId); } catch (err) {}
      window.removeEventListener("pointermove", move, true);
      window.removeEventListener("pointerup", up, true);
      window.removeEventListener("pointercancel", up, true);
      finishDrag(ev);
    };
    window.addEventListener("pointermove", move, { capture: true, passive: false });
    window.addEventListener("pointerup", up, { capture: true, passive: false });
    window.addEventListener("pointercancel", up, { capture: true, passive: false });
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
    document.documentElement.classList.remove("is-dragging");
    const zone = $("#zone");
    if (zone) zone.classList.remove("over");
    if (!d) return;
    const x = (ev && ev.clientX != null) ? ev.clientX : d.lastX;
    const y = (ev && ev.clientY != null) ? ev.clientY : d.lastY;
    if (d.ghost && d.ghost.parentNode) d.ghost.remove();
    if (d.el) d.el.style.opacity = "";
    const cardRect = { left: x - d.ox, top: y - d.oy, right: x - d.ox + d.w, bottom: y - d.oy + d.h };
    const card = takeCard(d.id);
    if (!card) { renderGame(); return; }
    if (!d.moved) {
      if (d.from === "pond") game.zone.push(card);
      else game.pond.push(card);
      renderGame();
      return;
    }
    if (zone && rectsOverlap(cardRect, zone.getBoundingClientRect(), 16)) {
      const idx = insertIndex(zone, x, null);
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
    const sol = sent.tokens.map((t) => wordKey(t.t));
    const used = new Array(sol.length).fill(false);
    const zoneView = game.zone.map((c, i) => {
      const key = wordKey(c.t);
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
    const missing = sent.tokens.filter((t, k) => !used[k]).map((t) => displayToken(t.t));
    const extras = zoneView.filter((c) => c.mark === "bad").map((c) => displayToken(c.t));
    let perfect = zoneView.length === sol.length && zoneView.every((c) => c.mark === "ok") && !missing.length;
    let almost = !extras.length && missing.length === 0 && zoneView.every((c) => c.mark === "ok" || c.mark === "warn");
    const altHit = (!perfect) ? matchZoneToItem(game.zone, sent) : { ok: false, alt: false };
    let altAccepted = false;
    if (!perfect && altHit.ok && altHit.alt) {
      perfect = true;
      almost = false;
      altAccepted = true;
      zoneView.forEach((c) => { c.mark = "ok"; });
      missing.length = 0;
      extras.length = 0;
    }

    let gained = 0;
    if (perfect) {
      gained = 20;
      stats.streak += 1;
      if (stats.streak > stats.bestStreak) stats.bestStreak = stats.streak;
    } else {
      stats.streak = 0;
      if (almost) gained = 8;
      else gained = 2 * zoneView.filter((c) => c.mark === "ok").length;
      if (window.MEINE_FEHLER && sent) {
        window.MEINE_FEHLER.recordWrong({
          id: "satz:" + (sent.id || sent.vi),
          game: "🧩 Satzbau",
          prompt: sent.de || "Bilde den Satz",
          answer: sent.vi || sent.es || "",
          meaning: sent.de || "",
          audioId: sent.id || "",
        });
      }
    }
    if (fromTimer && !game.zone.length) gained = 0;
    stats.points += gained;
    const key = game.topic + "-" + game.level;
    stats.done[key] = stats.done[key] || [];
    if (perfect && stats.done[key].indexOf(sent.id) < 0) stats.done[key].push(sent.id);
    save();
    clearTimer();
    game.result = { zoneView, missing, extras, perfect, gained, almost, altAccepted, altHint: altAccepted ? altHintText(sent, altHit) : "" };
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

  // Vorschau-Kärtchen in den Einstellungen: Wörter des aktuellen Sprachpaars
  function previewCards() {
    const V = (DATA && DATA.vocab) || {};
    const cafe = V.cafe || [], markt = V.markt || [];
    const mango = markt.find((w) => /mango|xoài|มะม่วง/i.test((w.t || "") + " " + (w.d || "")));
    const list = [cafe[0], cafe[1], mango || markt[0]].filter(Boolean);
    if (!list.length) return "";
    const tl = ML ? ML.tgt : (isEs() ? "es" : "vi"), sl = ML ? ML.src : "de";
    return list.map((w) => `<div class="pcard"><span class="vn" lang="${tl}">${esc(w.t)}</span><span class="de" lang="${sl}">${esc(w.d)}</span></div>`).join("");
  }
  function toast(msg) {
    let t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg;
    const head = document.querySelector(".screen.on .game-top, .screen.on .topbar, .screen.on .hm-top, .screen.on .hm-head, .screen.on .hr-head");
    const slot = (game && game.mode === "memory" && head) ? (head.querySelector(".stats") || head) : null;
    const inHead = !!slot;
    t.classList.toggle("toast-head", inHead);
    t.style.transform = "";
    if (inHead) {
      // In der Statistik-Zeile der Kopfzeile, nie über den Memory-Karten und nicht über dem Titel
      t.style.top = "0px";
      t.classList.add("on");
      const r = slot.getBoundingClientRect();
      const th = t.offsetHeight || 28;
      let cy = r.top + r.height / 2;
      if (cy + th / 2 > r.bottom - 1) cy = r.bottom - th / 2 - 1;
      if (cy - th / 2 < r.top + 1) cy = r.top + th / 2 + 1;
      t.style.top = Math.round(cy) + "px";
      t.style.transform = "translate3d(-50%,-50%,0)";
    } else {
      let top = 12;
      document.querySelectorAll(".screen.on .topbar, .screen.on .game-top, .screen.on .hm-top, .screen.on .hm-head, .screen.on .hr-head").forEach((h) => {
        const r = h.getBoundingClientRect();
        if (r.height > 0 && r.bottom > 0 && r.top < window.innerHeight / 2) top = Math.max(top, Math.round(r.bottom + 8));
      });
      t.style.top = top + "px";
      t.classList.add("on");
    }
    clearTimeout(t._tm);
    t._tm = setTimeout(() => t.classList.remove("on"), 2200);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }


  /* ---------- Vokabeln zuordnen ---------- */
  const VOCAB_ROUND = 10;
  const VOCAB_TIP_COST = 2;
  function chunkSize(level) {
    return VOCAB_ROUND;
  }
  function vocabOptionCount(level) {
    return level === "leicht" ? 6 : level === "mittel" ? 8 : 10;
  }
  function firstLetter(text) {
    const s = String(text || "").replace(/^[¡¿«»"'\s]+/, "");
    return s ? s.charAt(0).toUpperCase() : "";
  }
  function letterHintFor(w) {
    const ch = firstLetter(w && w.t);
    return ch ? ("Beginnt mit " + ch) : "";
  }
  function showVocabHelps() {
    return false;
  }
  function vocabMeaningKey(w) {
    return wordKey((w && w.t) || "") + "|" + uniqueKey(String((w && w.d) || "").toLowerCase());
  }
  function allVocabItems() {
    if (VSCOPE) return VSCOPE.items.slice();
    const vocab = (DATA && DATA.vocab) || {};
    const seen = {};
    const out = [];
    Object.keys(vocab).forEach((id) => {
      (vocab[id] || []).forEach((w) => {
        if (!w || !w.t || !w.d) return;
        const k = vocabMeaningKey(w);
        if (seen[k]) return;
        seen[k] = true;
        out.push(w);
      });
    });
    return out;
  }
  function vocabItemStats(w) {
    const t = String((w && w.t) || "").trim();
    const bare = t.replace(/[¡¿«»„“”"'.,!?;:…]/g, " ").replace(/\s+/g, " ").trim();
    const words = bare ? bare.split(" ").length : 0;
    const chars = bare.replace(/\s+/g, "").length;
    return { t, words, chars };
  }
  function vocabItemBand(w) {
    const s = vocabItemStats(w);
    if (s.words <= 2 && s.chars <= 20) return "leicht";
    if (s.words <= 3 && s.chars <= 16) return "leicht";
    if (s.words >= 6 || s.chars >= 26) return "schwer";
    return "mittel";
  }
  function vocabComplexity(w) {
    const st = vocabItemStats(w);
    const punct = /[?¿!¡.]/.test(String((w && w.t) || ""));
    return st.chars * 4 + st.words + (punct && st.chars >= 12 ? 2 : 0);
  }
  function vocabPoolBands() {
    const all = allVocabItems();
    const bands = { leicht: [], mittel: [], schwer: [] };
    all.forEach((w) => bands[vocabItemBand(w)].push(w));
    const MIN = 16;
    if (bands.leicht.length >= MIN && bands.mittel.length >= MIN && bands.schwer.length >= MIN) return bands;
    // Short-phrase languages (e.g. Spanish) cannot use the Vietnamese length cuts.
    // Fall back to a relative mix: shortest third / middle / longest third.
    const scored = all.slice().sort((a, b) => vocabComplexity(a) - vocabComplexity(b) || String(a.t).localeCompare(String(b.t)));
    const n = scored.length;
    const i1 = Math.max(MIN, Math.floor(n / 3));
    const i2 = Math.max(i1 + MIN, Math.floor((2 * n) / 3));
    return {
      leicht: scored.slice(0, Math.min(i1, n)),
      mittel: scored.slice(Math.min(i1, n), Math.min(i2, n)),
      schwer: scored.slice(Math.min(i2, n)),
    };
  }
  function vocabPoolForLevel(level) {
    if (VSCOPE) return VSCOPE.items.slice();
    const bands = vocabPoolBands();
    if (level === "leicht") return bands.leicht.length ? bands.leicht : allVocabItems();
    if (level === "schwer") return bands.schwer.length ? bands.schwer : allVocabItems();
    return bands.mittel.length ? bands.mittel : allVocabItems();
  }
  function vocabTimeFor(n) {
    return Math.min(100, Math.max(40, 15 + n * 8));
  }
  function similarDistractors(pairs, n) {
    return vocabOptionsFor((pairs && pairs[0]) || {}, (game && game.level) || "mittel", n + 1).filter((w) => {
      return !(pairs || []).some((p) => p && (p.id === w.id || vocabMeaningKey(p) === vocabMeaningKey(w)));
    }).slice(0, n);
  }
  function vocabEndPunct(t) {
    const s = String(t || "").trim();
    if (/[?？]\s*$/.test(s)) return "?";
    if (/!\s*$/.test(s)) return "!";
    if (/\.\s*$/.test(s)) return ".";
    return "";
  }
  function vocabShape(t) {
    if (VSCOPE && /\(/.test(String(t || ""))) return "paren";
    const p = vocabEndPunct(t);
    if (p === "?") return "question";
    if (p === "!") return "exclaim";
    if (p === ".") return "statement";
    return "phrase";
  }
  function capVocabText(t) {
    const s = String(t == null ? "" : t).trim();
    if (!s) return s;
    const m = s.match(/^([¡¿«»„“”"']+)([\s\S]*)$/);
    const prefix = m ? m[1] : "";
    const rest = m ? m[2] : s;
    const i = rest.search(/\S/);
    if (i < 0) return s;
    return prefix + rest.slice(0, i) + rest.charAt(i).toLocaleUpperCase() + rest.slice(i + 1);
  }
  function stripVocabEndPunct(t) {
    return String(t || "").replace(/[\s.?!…？！]+$/u, "").trim();
  }
  function vocabDisplayMode(options) {
    const texts = (options || []).map((o) => (typeof o === "string" ? o : (o && o.t) || ""));
    const marks = texts.map(vocabEndPunct);
    const counts = {};
    marks.forEach((m) => { counts[m] = (counts[m] || 0) + 1; });
    const strip = marks.some((m) => m && counts[m] === 1);
    return { strip: strip };
  }
  function displayVocabOption(t, optionsOrMode) {
    let s = String(t == null ? "" : t).trim();
    const mode = optionsOrMode && typeof optionsOrMode.strip === "boolean"
      ? optionsOrMode
      : vocabDisplayMode(optionsOrMode || []);
    if (mode.strip) s = stripVocabEndPunct(s);
    return capVocabText(s);
  }
  function vocabOptionsFor(target, level, wantCount) {
    const nOpt = wantCount || vocabOptionCount(level);
    const nDist = Math.max(0, nOpt - 1);
    const wantLetter = firstLetter(target && target.t);
    const wantShape = vocabShape(target && target.t);
    const tStats = vocabItemStats(target);
    const have = {};
    if (target) {
      if (target.id) have["id:" + target.id] = true;
      have[vocabMeaningKey(target)] = true;
    }
    const pool = [];
    allVocabItems().forEach((w) => {
      if (!w || have["id:" + w.id] || have[vocabMeaningKey(w)]) return;
      if (VSCOPE && w5Conflict(target, w)) return;
      have["id:" + w.id] = true;
      have[vocabMeaningKey(w)] = true;
      pool.push(w);
    });
    const closeEnough = (w) => {
      const st = vocabItemStats(w);
      const wordSlack = tStats.words <= 2 ? 1 : 2;
      const charSlack = tStats.words <= 2 ? 8 : 12;
      return Math.abs(st.words - tStats.words) <= wordSlack && Math.abs(st.chars - tStats.chars) <= charSlack;
    };
    const sameLetter = pool.filter((w) => wantLetter && firstLetter(w.t) === wantLetter);
    const similarLen = pool.filter((w) => Math.abs(vocabItemStats(w).chars - tStats.chars) <= 5);
    const sameBand = pool.filter((w) => vocabItemBand(w) === vocabItemBand(target));
    const sameShape = pool.filter((w) => vocabShape(w.t) === wantShape);
    shuffle(sameLetter);
    shuffle(similarLen);
    shuffle(sameBand);
    shuffle(sameShape);
    shuffle(pool);
    const out = [];
    const R = itemRules();
    const de = (target && (target.d || target.de)) || "";
    const solKeys = R && R.expandedKeys ? R.expandedKeys([{ t: (target && target.t) || "" }]) : new Set();
    const add = (src, cap) => {
      src.forEach((w) => {
        if (out.length >= nDist) return;
        if (cap && out.length >= cap) return;
        if (R && R.shouldDropDecoy && R.shouldDropDecoy(de, w.t, w.d, solKeys, target)) return;
        if (VSCOPE && (w5Conflict(target, w) || out.some((x) => w5Same(x, w)))) return;
        if (!out.some((x) => x.id === w.id || vocabMeaningKey(x) === vocabMeaningKey(w))) out.push(w);
      });
    };
    const shapeCount = () => out.filter((w) => vocabShape(w.t) === wantShape).length;
    const wantShapeN = Math.min(3, sameShape.length);
    // Prefer matching sentence type (question/statement/phrase) so punctuation cannot uniquely reveal the answer.
    add(sameShape.filter((w) => closeEnough(w) && firstLetter(w.t) === wantLetter), 2);
    add(sameShape.filter(closeEnough));
    add(sameShape.filter((w) => similarLen.indexOf(w) >= 0 || sameBand.indexOf(w) >= 0));
    if (shapeCount() < wantShapeN) add(sameShape, wantShapeN);
    add(sameLetter.filter(closeEnough), 2);
    add(similarLen.filter((w) => vocabItemBand(w) === vocabItemBand(target)));
    add(similarLen);
    add(sameBand.filter(closeEnough));
    add(pool.filter(closeEnough));
    if (out.filter((w) => firstLetter(w.t) === wantLetter).length < 2) add(sameLetter.filter(closeEnough), nDist);
    if (out.filter((w) => firstLetter(w.t) === wantLetter).length < 2) add(sameLetter);
    add(pool);
    if (VSCOPE && out.length < nDist) {
      // kleine Themen: restliche Optionen aus den übrigen Wörtern auffüllen (gleiche Konflikt-Regeln)
      const more = VSCOPE.fill.filter((w) => !w5Conflict(target, w));
      shuffle(more);
      add(more.filter(closeEnough));
      add(more);
    }
    const opts = [Object.assign({}, target)].concat(out.map((w) => Object.assign({}, w)));
    shuffle(opts);
    return opts;
  }
  const WORD_RE = /[^\s\-\u2010-\u2015\u2212]+/g;
  function wordTokens(t) { return String(t || "").match(WORD_RE) || []; }
  function midWordBreaks(el) {
    const bad = [];
    if (!el) return bad;
    const walk = (node) => {
      if (node.nodeType === 3) {
        const text = node.nodeValue || "";
        WORD_RE.lastIndex = 0;
        let m;
        while ((m = WORD_RE.exec(text))) {
          const range = document.createRange();
          try { range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length); } catch (e) { continue; }
          const rects = Array.from(range.getClientRects()).filter((r) => r.width > 0 && r.height > 0);
          if (rects.length > 1) {
            const tops = rects.map((r) => r.top);
            if (Math.max.apply(null, tops) - Math.min.apply(null, tops) > 1.5) bad.push(m[0]);
          }
        }
      } else if (node.nodeType === 1 && !/^(SCRIPT|STYLE|BR)$/.test(node.tagName)) {
        node.childNodes.forEach(walk);
      }
    };
    walk(el);
    return bad;
  }
  function tileOverflows(el) {
    return !!(el && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1));
  }
  function fitNoSplitSize(text, width, height, padding, maxPx, minPx, fontFamily, border) {
    const w = Math.max(8, Math.floor(width));
    const h = height ? Math.max(0, Math.floor(height)) : 0;
    const min = minPx == null ? 7 : minPx;
    const max = maxPx == null ? 32 : maxPx;
    if (!String(text || "").trim() || w < 8) return min;
    const words = wordTokens(text);
    const probe = document.createElement("div");
    probe.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none;display:block;overflow:hidden;overflow-wrap:normal;word-break:keep-all;hyphens:none;-webkit-hyphens:none;box-sizing:border-box;font-weight:800;line-height:1.15;text-align:center;font-family:inherit;";
    if (fontFamily) probe.style.fontFamily = fontFamily;
    probe.style.padding = padding || "0";
    if (border) probe.style.border = border;
    document.body.appendChild(probe);
    const fits = (px) => {
      probe.style.fontSize = px + "px";
      probe.style.width = w + "px";
      probe.style.whiteSpace = "nowrap";
      probe.style.height = "auto";
      for (let i = 0; i < words.length; i++) {
        probe.textContent = words[i];
        if (probe.scrollWidth > probe.clientWidth + 0.5) return false;
      }
      if (!h) return true;
      probe.style.whiteSpace = "normal";
      probe.style.height = h + "px";
      probe.textContent = text;
      return probe.scrollHeight <= probe.clientHeight + 1 && probe.scrollWidth <= probe.clientWidth + 1;
    };
    const floor = Math.min(min, 7);
    let lo = floor, hi = max, best = floor;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (fits(mid)) { best = mid; lo = mid + 1; }
      else hi = mid - 1;
    }
    // notfalls unter die Soll-Untergrenze, bis das längste Wort in eine Zeile passt
    while (best > 5 && !fits(best)) best -= 1;
    probe.remove();
    return best;
  }
  function fitNoSplitEl(el, opts) {
    opts = opts || {};
    if (!el) return 0;
    const text = opts.text != null ? String(opts.text) : String(el.textContent || "");
    const cs = window.getComputedStyle(el);
    const maxPx = opts.max || Math.max(11, Math.round(parseFloat(cs.fontSize) || 32));
    const minPx = opts.min || 7;
    const boxW = opts.width != null ? opts.width : el.clientWidth;
    const boxH = opts.height != null ? opts.height : (opts.fixed === false ? 0 : el.clientHeight);
    const pad = opts.pad != null ? opts.pad : (cs.paddingTop + " " + cs.paddingRight + " " + cs.paddingBottom + " " + cs.paddingLeft);
    const border = opts.border != null ? opts.border : ((cs.borderTopWidth || "0") + " solid transparent");
    if (boxW < 8) return 0;
    const px = fitNoSplitSize(text, boxW, boxH, pad, maxPx, minPx, cs.fontFamily, border);
    el.style.fontSize = px + "px";
    return px;
  }
  function fitNoSplitRoot(root, sel, opts) {
    if (!root) return;
    const list = Array.prototype.slice.call(root.querySelectorAll(sel));
    list.forEach((el) => fitNoSplitEl(el, Object.assign({ fixed: false }, opts || {})));
  }
  function fitSharedFont(texts, width, height, padding, maxPx, minPx) {
    let best = maxPx || 32;
    (texts || []).forEach((t) => {
      const px = fitNoSplitSize(t, width, height, padding || "0", maxPx, minPx);
      if (px < best) best = px;
    });
    return best;
  }
  function applySharedFont(els, px) {
    els.forEach((el) => { el.style.fontSize = px + "px"; });
  }
  function shrinkToFit(els, px, minPx) {
    applySharedFont(els, px);
    const overflows = () => els.some((el) => el.scrollHeight > el.clientHeight + 0.5 || el.scrollWidth > el.clientWidth + 0.5);
    while (px > minPx && overflows()) {
      px -= 1;
      applySharedFont(els, px);
    }
    return px;
  }
  function fitVocabChoiceType() {
    const box = document.getElementById("vocab-choice");
    if (!box) return 0;
    if (game && game._tilePtr) return parseFloat(box.dataset.optFs) || 0;
    const els = Array.prototype.slice.call(box.querySelectorAll(".opt-choice"));
    if (!els.length) return 0;
    const h = box.clientHeight;
    if (box.dataset.optFitLock === "1" && Math.abs(h - (parseFloat(box.dataset.optFitH) || 0)) < 24) {
      return parseFloat(box.dataset.optFs) || 0;
    }
    let minUsed = 32;
    els.forEach((el) => { minUsed = Math.min(minUsed, fitNoSplitEl(el, { max: 32, min: 7 }) || 11); });
    const de = document.getElementById("wheel-de");
    if (de) fitNoSplitEl(de, { max: 32, min: 14, fixed: false });
    box.style.setProperty("--opt-fs", minUsed + "px");
    box.dataset.optFs = String(minUsed);
    box.dataset.optFitH = String(h);
    box.dataset.optFitLock = "1";
    return minUsed;
  }
  function fitMemoryType() {
    const board = document.getElementById("mem-board");
    if (!board || !game || !game.cards) return 0;
    const cards = board.querySelectorAll(".mem-card");
    if (!cards.length) return 0;
    let used = VSCOPE ? 40 : 28;
    cards.forEach((card) => {
      const front = card.querySelector(".mem-front");
      if (!front) return;
      const cs = window.getComputedStyle(front);
      const pad = cs.paddingTop + " " + cs.paddingRight + " " + cs.paddingBottom + " " + cs.paddingLeft;
      // Vorderseite ist verdeckt oft auf scaleX(0) – Maße von der Karte nehmen
      const px = fitNoSplitEl(front, {
        text: front.textContent || "",
        width: card.clientWidth,
        height: card.clientHeight,
        pad,
        max: VSCOPE ? 40 : 28,
        min: 7,
      });
      if (px && px < used) used = px;
    });
    board.dataset.memFs = String(used);
    return used;
  }
  let playFitTimer = null;
  function schedulePlayFit() {
    if (playFitTimer) clearTimeout(playFitTimer);
    playFitTimer = setTimeout(() => {
      playFitTimer = null;
      if (!game) return;
      if (game.mode === "vokabel") fitVocabChoiceType();
      if (game.mode === "memory") fitMemoryType();
    }, 40);
  }
  function vocabChoiceLong(options) {
    const list = options || [];
    if (!list.length) return false;
    const longN = list.filter((w) => {
      const s = vocabItemStats(w);
      return s.words >= 5 || s.chars >= 22;
    }).length;
    return longN >= Math.ceil(list.length / 2);
  }
  function startVocabTimer(n) {
    clearTimer();
    game.timedOut = false;
    if (game.level !== "schwer") return;
    game.remaining = vocabTimeFor(n);
    game.timerId = setInterval(() => {
      if (!game || game.mode !== "vokabel" || game.result) { clearTimer(); return; }
      if (settingsAreOpen()) return; // v66: Zeit pausiert, solange die Einstellungen offen sind
      game.remaining -= 0.1;
      updateTimer();
      if (game.remaining <= 0) {
        game.remaining = 0;
        game.timedOut = true;
        clearTimer();
        onVocabTimeout();
      }
    }, 100);
  }
  function onVocabTimeout() {
    if (!game || game.result) return;
    const ok = (game.solved || []).length;
    const n = (game.queue || game.targets || []).length;
    game.result = { perfect: false, gained: game.roundPoints || (5 * ok), tip: "Die Zeit war um. Du hattest " + ok + " von " + n + " Wörtern." };
    stats.streak = 0;
    save();
    renderVocab();
  }
  function startVocab(topic, level) {
    clearTimer();
    const all = vocabPoolForLevel(level);
    shuffle(all);
    if (!all.length) return toast("Keine Vokabeln für diese Stufe.");
    const size = Math.min(VOCAB_ROUND, all.length);
    const queue = all.slice(0, size);
    game = {
      mode: "vokabel",
      topic: "alle",
      level,
      queue,
      index: 0,
      assigned: {},
      selected: null,
      result: null,
      remaining: 0,
      timedOut: false,
      solved: [],
      roundPoints: 0,
      tipUsed: false,
      letterHint: "",
      wheelId: null,
      feedback: null,
      pool: [],
      targets: queue,
    };
    startVocabTimer(queue.length);
    loadVocabRound();
  }
  function loadVocabRound() {
    const target = game.queue[game.index];
    if (!target) return;
    game.pool = vocabOptionsFor(target, game.level);
    game.targets = game.queue.slice();
    game.assigned = {};
    game.selected = null;
    game.wheelId = null;
    game.feedback = null;
    game.tipUsed = false;
    game.letterHint = "";
    renderVocab();
  }
    function isVocabWheel() {
    return !!(window.matchMedia && window.matchMedia("(max-width: 600px)").matches);
  }
  function isCardRail() {
    return isVocabWheel();
  }
  function railPageCols(container, minW) {
    const el = container || document.getElementById("game-play");
    const w = (el && el.clientWidth) || Math.max(280, (window.innerWidth || 360) - 32);
    const pad = 16, gap = 8;
    const dense = !!(game && game.level === "schwer");
    minW = minW || (dense ? 80 : 108);
    if (dense) return Math.max(3, Math.min(4, Math.floor((w - pad + gap) / (minW + gap))));
    return Math.max(2, Math.min(3, Math.floor((w - pad + gap) / (minW + gap))));
  }
  function pondRowsAvailable(container) {
    const play = document.getElementById("game-play");
    const pond = (container && container.id === "pond") ? container
      : (document.getElementById("pond") || document.getElementById("sprint-pond") || container);
    let h = 0;
    if (pond && pond.dataset && pond.dataset.availH) h = parseFloat(pond.dataset.availH) || 0;
    if (!h && pond && pond.clientHeight >= 40) h = pond.clientHeight;
    if (!h && play) {
      const prompt = play.querySelector(":scope > .prompt, :scope > .hintbox, :scope > .foto-prompt, :scope > .sprint-prompt");
      const zone = play.querySelector(".zone-wrap");
      h = play.clientHeight - (prompt ? prompt.offsetHeight : 0) - (zone ? zone.offsetHeight : 0) - 8;
    }
    const easy = !!(game && game.level === "leicht");
    const rowH = easy ? 64 : 52;
    const head = 20;
    let rowsFit = 1;
    if (h >= head + rowH * 3 + 16) rowsFit = 3;
    else if (h >= head + rowH * 2 + 10) rowsFit = 2;
    const cap = pond && pond.dataset && pond.dataset.maxRows ? parseInt(pond.dataset.maxRows, 10) : 0;
    if (cap > 0) rowsFit = Math.min(rowsFit, cap);
    return Math.max(1, rowsFit);
  }
  function railPlan(n, container, cardW) {
    const el = container || document.getElementById("game-play") || document.getElementById("pond");
    const w = (el && el.clientWidth) || Math.max(280, (window.innerWidth || 360) - 32);
    const count = n || 0;
    const hard = !!(game && game.level === "schwer");
    const easy = !!(game && game.level === "leicht");
    const pad = 16, gap = 6;
    const rowsFit = pondRowsAvailable(el);
    const minNeed = easy ? 96 : 88;
    const fits3 = (w - pad + gap) / 3 >= minNeed;
    // Pack onto as few pages as the available height allows, never clipping a row.
    // 4–6 Easy cards stay on one page when two rows fit; Hard prefers one page up to 9.
    const wantDense = count <= 9 || hard || fits3;
    if (wantDense) {
      const cols = fits3 ? 3 : 2;
      const minW = fits3 ? minNeed : 108;
      const rows = Math.max(1, Math.min(rowsFit, Math.max(1, Math.ceil((count || 1) / cols))));
      const per = Math.max(1, cols * rows);
      const pages = Math.max(1, Math.ceil((count || 1) / per));
      return { cols: cols, rows: rows, minW: minW, pages: pages, dense: true };
    }
    const cols = railPageCols(container, Math.max(108, cardW || 108));
    const rows = Math.max(1, Math.min(2, rowsFit));
    const per = cols * rows;
    return { cols: cols, rows: rows, minW: 108, pages: Math.max(1, Math.ceil(count / Math.max(1, per))), dense: false };
  }
  function splitRailPages(items, cols) {
    const n = (items || []).length;
    const plan = railPlan(n, null, 0);
    const per = Math.max(1, (plan.cols || cols || 2) * (plan.rows || 1));
    const pages = [];
    for (let i = 0; i < n; i += per) pages.push(items.slice(i, i + per));
    if (!pages.length) pages.push([]);
    return pages;
  }
  function currentVocabTarget() {
    if (!game || !game.queue) return null;
    return game.queue[game.index] || null;
  }
  function wheelMotionInstant() {
    return motionOff() || document.documentElement.dataset.noanim === "1";
  }
  function remainingWheelWords() {
    return (game && game.pool) ? game.pool.slice() : [];
  }

  function renderVocabWheel() {
    return renderVocabChoice();
  }
  function renderVocabChoice() {
    cleanupDragNodes();
    const root = $("#screen-game");
    const n = (game.queue || game.targets || []).length;
    const done = (game.solved || []).length;
    const showRes = !!game.result;
    const target = currentVocabTarget();
    const title = showRes ? (game.result.perfect ? "Geschafft!" : "Schau nochmal hin") : "Vokabeln zuordnen";
    const wordLabel = showRes ? (n + " / " + n) : (Math.min((showRes ? n : game.index + 1), n) + " / " + n);
    const fb = game.feedback;
    const options = game.pool || [];
    const longCls = (vocabChoiceLong(options) ? " long" : "") + (options.length >= 8 ? " dense" : "");
    const dispMode = vocabDisplayMode(options);
    const items = options.map((w) => {
      const on = game.wheelId === w.id ? " on" : "";
      const mark = (fb && fb.type === "ok" && w.id === (target && target.id)) ? " ok" : "";
      return `<button type="button" class="opt-choice${on}${mark}" data-id="${esc(w.id)}">${esc(displayVocabOption(w.t, dispMode))}</button>`;
    }).join("");
    const hint = game.letterHint || "";
    const tipBtn = (!showRes && !game.tipUsed && letterHintFor(target))
      ? `<button type="button" class="btn-tip" id="btn-tip">Tipp (−${VOCAB_TIP_COST} Punkte)</button>`
      : "";
    const listenBtn = !showRes
      ? `<button type="button" class="btn-listen-mini" id="wheel-listen" aria-label="Anhören" title="Anhören">🔊 Anhören</button>`
      : "";
    root.innerHTML = `
      <div class="game-top">
        <button class="icon-btn" id="g-back" aria-label="Zurück">${iconBack()}</button>
        <div class="game-meta"><div class="where">${esc(topicTitle())} · ${levelLabel()}</div><h2>${title}</h2></div>
        <div class="stats">
          <div class="stat"><small>Punkte</small><b id="wheel-points">${stats.points}</b></div>
          <div class="stat streak"><small>Serie</small><b>🔥 ${stats.streak}</b></div>
          ${game.level === "schwer" && !showRes ? `<div class="stat timer${game.remaining <= 8 ? " low" : ""}" id="stat-timer"><small>Zeit</small><b>${fmtTime(game.remaining)}</b></div>` : ""}
          <div class="progress-wrap"><small>Wort</small><b id="wheel-progress">${wordLabel}</b>
            <div class="bar"><i id="wheel-bar" style="width:${(showRes ? 1 : (n ? done / n : 0)) * 100}%"></i></div>
          </div>
        </div>
        <div class="flags">${flagSVGs()}</div>
        <button class="icon-btn btn-settings" id="g-settings" aria-label="Einstellungen" title="Einstellungen">${iconGear()}</button>
      </div>
      ${showRes ? `
        <div class="result-strip ok" id="result-strip">${game.timedOut ? esc(game.result.tip) : ("Alle " + n + " Wörter richtig")} · +${esc(game.result.gained)} Punkte</div>
      ` : `
        <div class="wheel-stage${fb && fb.type === "ok" ? " ok" : ""}${fb && fb.type === "bad" ? " bad" : ""}" id="wheel-stage">
          <div class="wheel-prompt">
            <p class="wheel-kicker">Deutsche Bedeutung</p>
            <p class="wheel-de${fb && fb.type === "ok" ? " ok" : ""}" id="wheel-de">${target ? esc(target.d) : ""}</p>
            <p class="letter-hint paid" id="letter-hint"${hint ? "" : " hidden"}>${hint ? esc(hint) : ""}</p>
            <div class="wheel-tools">${tipBtn}${listenBtn}</div>
          </div>
          <div class="vocab-choice${longCls}" id="vocab-choice" role="listbox" aria-label="Antworten">${items}</div>
          <div class="result-strip${fb ? " " + fb.type : ""}" id="result-strip"${fb ? "" : " hidden"}>${fb ? esc(fb.text) : ""}</div>
        </div>
      `}
      <div class="actions" id="actions"></div>`;
    $("#g-back").addEventListener("click", () => { clearTimer(); renderStart(); });
    { const gset = $("#g-settings"); if (gset) gset.addEventListener("click", () => { renderSettings(); }); }
    const box = $("#actions");
    if (showRes) {
      box.innerHTML = `<button class="btn btn-primary" id="a-next">Fertig</button>
        ${resetBtn("a-retry", "Noch einmal")}`;
      $("#a-next").addEventListener("click", nextVocab);
      $("#a-retry").addEventListener("click", () => startVocab(game.topic, game.level));
    } else {
      box.innerHTML = `<button class="btn btn-primary" id="a-check">Passt</button>`;
      $("#a-check").addEventListener("click", confirmVocabWheel);
      bindVocabChoice();
    }
    show("game");
    preloadGameAudio();
    schedulePlayFit();
    requestAnimationFrame(() => { fitVocabChoiceType(); requestAnimationFrame(fitVocabChoiceType); });
  }
  function bindVocabChoice() {
    const box = $("#vocab-choice");
    if (!box) return;
    // Select the tile that was under the finger at pointerdown. A delayed iOS
    // click must not retarget a different tile after a font-fit or audio-unlock layout shift.
    const down = (e) => {
      if (e.pointerType === "mouse" && e.button != null && e.button !== 0) return;
      const el = e.target.closest(".opt-choice");
      if (!el || !box.contains(el) || (game && game.result)) return;
      if (game) game._tilePtr = { id: el.dataset.id, x: e.clientX, y: e.clientY, pointerId: e.pointerId };
    };
    const up = (e) => {
      if (!game || !game._tilePtr || e.pointerId !== game._tilePtr.pointerId) return;
      const start = game._tilePtr;
      game._tilePtr = null;
      const dx = e.clientX - start.x, dy = e.clientY - start.y;
      if ((dx * dx + dy * dy) > 625) return;
      if (start.id) selectWheel(start.id);
    };
    const cancel = (e) => {
      if (game && game._tilePtr && e.pointerId === game._tilePtr.pointerId) game._tilePtr = null;
    };
    box.addEventListener("pointerdown", down);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", cancel);
    box.addEventListener("click", (e) => {
      if (!e.target.closest(".opt-choice")) return;
      e.preventDefault();
      e.stopPropagation();
    });
    const tip = $("#btn-tip");
    if (tip) tip.addEventListener("click", useVocabTip);
    const listen = $("#wheel-listen");
    if (listen) listen.addEventListener("click", () => {
      const w = (game.pool || []).find((x) => x.id === game.wheelId) || currentVocabTarget();
      if (w && w.id) playAudio(w.id);
      else toast("Wähl zuerst eine Antwort.");
    });
  }
  function bindVocabWheel() {
    bindVocabChoice();
  }
  function useVocabTip() {
    if (!game || game.result || game.tipUsed) return;
    const t = currentVocabTarget();
    const hint = letterHintFor(t);
    if (!hint) return;
    game.tipUsed = true;
    game.letterHint = hint;
    const el = $("#letter-hint");
    if (el) {
      el.hidden = false;
      el.textContent = hint;
      el.classList.add("paid");
    }
    const btn = $("#btn-tip");
    if (btn) btn.hidden = true;
  }
  function selectWheel(id) {
    game.wheelId = id;
    $$(".opt-choice, #vocab-wheel .wheel-item").forEach((n) => n.classList.toggle("on", n.dataset.id === id));
  }
  function nudgeWheel(dir) {
    const items = $$(".opt-choice, #vocab-wheel .wheel-item");
    if (!items.length) return;
    let i = 0;
    for (let k = 0; k < items.length; k++) if (items[k].dataset.id === game.wheelId) i = k;
    const next = items[Math.max(0, Math.min(items.length - 1, i + dir))];
    if (next) selectWheel(next.dataset.id);
  }
  function confirmVocabWheel() {
    if (!game || game.result) return;
    const t = currentVocabTarget();
    if (!t) return;
    const onEl = document.querySelector("#vocab-choice .opt-choice.on");
    if (onEl && onEl.dataset.id) game.wheelId = onEl.dataset.id;
    const w = (game.pool || []).find((x) => x.id === game.wheelId);
    if (!w) return toast("Wähl zuerst eine Antwort.");
    const stage = $("#wheel-stage");
    const strip = $("#result-strip");
    const R = itemRules();
    const alts = R && R.acceptedList ? R.acceptedList(t) : [t.t];
    const altHit = alts.some((a) => wordKey(a) === wordKey(w.t)) && w.id !== t.id;
    if (w.id === t.id || altHit) {
      if (!game.solved) game.solved = [];
      if (game.solved.indexOf(t.id) < 0) game.solved.push(t.id);
      if (!(game.missed && game.missed[t.id])) w5Rec(t.id, true);
      const gained = Math.max(1, 5 - (game.tipUsed ? VOCAB_TIP_COST : 0));
      game.roundPoints = (game.roundPoints || 0) + gained;
      stats.points += gained;
      stats.streak += 1;
      if (stats.streak > stats.bestStreak) stats.bestStreak = stats.streak;
      save();
      game.feedback = { type: "ok", gained, text: (altHit ? ("Auch richtig! Gemeint war: " + (t.t || "") + ". +") : "Richtig! +") + gained };
      const de = $("#wheel-de");
      if (de) de.classList.add("ok");
      $$(".opt-choice").forEach((el) => {
        if (el.dataset.id === t.id) el.classList.add("ok");
      });
      if (stage) { stage.classList.remove("bad", "shake"); stage.classList.add("ok"); }
      if (strip) { strip.hidden = false; strip.className = "result-strip ok"; strip.textContent = game.feedback.text; }
      const pts = $("#wheel-points");
      if (pts) pts.textContent = String(stats.points);
      const streakEl = document.querySelector(".stat.streak b");
      if (streakEl) streakEl.textContent = "🔥 " + stats.streak;
      const prog = $("#wheel-progress");
      const bar = $("#wheel-bar");
      const n = game.queue.length;
      const done = game.solved.length;
      if (prog) prog.textContent = done + " / " + n;
      if (bar) bar.style.width = ((done / n) * 100) + "%";
      const last = game.index >= n - 1;
      if (last) {
        game.result = { perfect: done === n && !game.timedOut, gained: game.roundPoints, tip: "Alle Zuordnungen stimmen." };
        clearTimer();
      }
      const delay = wheelMotionInstant() ? 140 : 550;
      if (game.advanceTimer) clearTimeout(game.advanceTimer);
      game.advanceTimer = setTimeout(() => {
        if (!game || game.mode !== "vokabel") return;
        game.advanceTimer = null;
        if (game.result) {
          renderVocab();
          return;
        }
        game.index += 1;
        game.feedback = null;
        loadVocabRound();
      }, delay);
    } else {
      stats.streak = 0;
      save();
      if (!game.missed) game.missed = {};
      if (!game.missed[t.id]) { game.missed[t.id] = 1; w5Rec(t.id, false); }
      game.feedback = { type: "bad", text: "Noch nicht — nochmal versuchen" };
      if (strip) { strip.hidden = false; strip.className = "result-strip bad"; strip.textContent = game.feedback.text; }
      if (stage) {
        stage.classList.remove("ok");
        stage.classList.add("bad");
        if (!wheelMotionInstant()) {
          stage.classList.remove("shake");
          void stage.offsetWidth;
          stage.classList.add("shake");
        }
      }
    }
  }

  function renderVocab() {
    return renderVocabChoice();
    if (false && isVocabWheel()) return renderVocabWheel();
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
          ${game.level === "schwer" && !showRes ? `<div class="stat timer${game.remaining <= 8 ? " low" : ""}" id="stat-timer"><small>Zeit</small><b>${fmtTime(game.remaining)}</b></div>` : ""}
          <div class="progress-wrap"><small>Runde</small><b>${i} / ${n}</b>
            <div class="bar"><i style="width:${(i / n) * 100}%"></i></div>
          </div>
        </div>
        <div class="flags">${flagSVGs()}</div>
        <button class="icon-btn btn-settings" id="g-settings" aria-label="Einstellungen" title="Einstellungen">${iconGear()}</button>
      </div>
      <div class="vocab-board">
        <div class="vocab-col">
          <h3>${esc(tgtNameDe())} · ziehen oder antippen</h3>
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
    $("#g-back").addEventListener("click", () => { clearTimer(); renderStart(); });
    { const gset = $("#g-settings"); if (gset) gset.addEventListener("click", () => { renderSettings(); }); }
    drawVocabPool(showRes);
    drawVocabTargets(showRes);
    const box = $("#actions");
    if (showRes) {
      const last = game.index >= game.queue.length - 1;
      box.innerHTML = `<button class="btn btn-primary" id="a-next">${last ? "Fertig" : "Weiter"}</button>
        ${resetBtn("a-retry", "Nochmal versuchen")}`;
      $("#a-next").addEventListener("click", nextVocab);
      $("#a-retry").addEventListener("click", () => { game.result = null; game.assigned = {}; loadVocabRound(); });
    } else {
      box.innerHTML = `<button class="btn btn-primary" id="a-check">Prüfen</button>
        ${resetBtn("a-reset", "Zurücksetzen")}`;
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
      const canListen = showVocabHelps() || locked;
      el.innerHTML = `<span>${esc(w.t)}</span>${canListen ? `<button type="button" class="listen" data-listen="${w.id}" title="Anhören">🔊</button>` : ""}`;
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
      const canListen = showVocabHelps() || locked;
      const fill = got ? `<div class="filled"><span>${esc(got.t)}</span>${canListen ? `<button type="button" class="listen" data-listen="${got.id}" title="Anhören">🔊</button>` : ""}</div>` : "";
      const hint = (!got && showVocabHelps() && letterHintFor(t)) ? `<div class="letter-hint">${esc(letterHintFor(t))}</div>` : "";
      slot.innerHTML = `<div class="de-lab">${esc(t.d)}</div>${hint}${fill}`;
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
      e.stopPropagation();
      const pointerId = e.pointerId;
      try { el.setPointerCapture(pointerId); } catch (err) {}
      const rect = el.getBoundingClientRect();
      const start = { x: e.clientX, y: e.clientY };
      let moved = false;
      const ghost = el.cloneNode(true);
      const listenBtn = ghost.querySelector(".listen");
      if (listenBtn) listenBtn.remove();
      ghost.classList.add("drag-ghost");
      ghost.style.position = "fixed";
      ghost.style.left = "0";
      ghost.style.top = "0";
      ghost.style.width = rect.width + "px";
      ghost.style.zIndex = "70";
      ghost.style.opacity = "0";
      ghost.style.pointerEvents = "none";
      ghost.style.willChange = "transform";
      ghost.style.transform = "translate3d(" + rect.left + "px," + rect.top + "px,0)";
      document.body.appendChild(ghost);
      const ox = e.clientX - rect.left, oy = e.clientY - rect.top;
      const move = (ev) => {
        if (ev.pointerId !== pointerId) return;
        ev.preventDefault();
        const dx = ev.clientX - start.x, dy = ev.clientY - start.y;
        if (!moved && Math.abs(dx) + Math.abs(dy) < TAP_PX) return;
        moved = true;
        ghost.style.opacity = "1";
        const x = ev.clientX - ox, y = ev.clientY - oy;
        ghost.style.transform = "translate3d(" + x + "px," + y + "px,0)";
        const gr = { left: x, top: y, right: x + rect.width, bottom: y + rect.height };
        $$(".de-slot").forEach((s) => s.classList.toggle("over", rectsOverlap(gr, s.getBoundingClientRect(), 12)));
      };
      const up = (ev) => {
        if (ev.pointerId !== pointerId) return;
        ev.preventDefault();
        try { el.releasePointerCapture(pointerId); } catch (err) {}
        window.removeEventListener("pointermove", move, true);
        window.removeEventListener("pointerup", up, true);
        window.removeEventListener("pointercancel", up, true);
        const x = ev.clientX, y = ev.clientY;
        ghost.remove();
        $$(".de-slot").forEach((s) => s.classList.remove("over"));
        if (!moved) return;
        const gr = { left: x - ox, top: y - oy, right: x - ox + rect.width, bottom: y - oy + rect.height };
        let hit = null;
        $$(".de-slot").forEach((s) => {
          if (rectsOverlap(gr, s.getBoundingClientRect(), 12)) hit = s;
        });
        if (hit) {
          game.assigned[hit.dataset.tid] = word;
          game.selected = null;
          renderVocab();
        }
      };
      window.addEventListener("pointermove", move, { capture: true, passive: false });
      window.addEventListener("pointerup", up, { capture: true, passive: false });
      window.addEventListener("pointercancel", up, { capture: true, passive: false });
    }, { passive: false });
  }
  function checkVocab(fromTimer) {
    if (!fromTimer && !Object.keys(game.assigned).length) return toast("Ordne zuerst die Wörter zu.");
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
    const tip = game.timedOut
      ? ("Die Zeit war um. " + (missing.length ? ("Noch offen oder falsch: " + missing.join(", ") + ".") : ""))
      : (perfect
        ? "Alle Zuordnungen stimmen. Hör die Wörter noch einmal, dann bleiben sie besser haften."
        : ("Noch offen oder falsch: " + missing.join(", ") + "."));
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
    const title = showRes ? (game.result.perfect ? "Richtig!" : "Leider nicht") : (game.mode === "regel" ? "Was kommt hier rein?" : "Lücke füllen");
    const pos = g.position || "mid";
    const slotCls = "gap-slot pos-" + pos + (showRes ? (game.result.perfect ? " ok" : " bad") : "");
    const hintHtml = g.hint ? `<div class="hint-chip">${esc(g.hint)}</div>` : "";
    const ruleText = g.rule || g.tip || "";
    const fill = game.placed ? `<span class="fill">${esc(displayToken(game.placed))}</span>` : "";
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
        <button class="icon-btn btn-settings" id="g-settings" aria-label="Einstellungen" title="Einstellungen">${iconGear()}</button>
      </div>
      <div class="play-scroll" id="gap-play">
      <div class="gap-wrap">
        <p class="gap-cue de" lang="de">${easy ? esc(g.de) : esc(g.cue || g.de)}</p>
        ${hintHtml}
        <div class="gap-line">
          ${g.left ? `<span>${esc(g.left)}</span>` : ""}
          <span class="${slotCls}" id="gap-slot">${fill || "&nbsp;"}</span>
          ${g.right ? `<span>${esc(g.right)}</span>` : ""}
        </div>
      </div>
      <div class="gap-options" id="gap-opts"></div>
      ${showRes ? `<div class="result-row">${game.result.altAccepted ? `<div class="tip tip-alt"><div class="lbl">Auch richtig</div><p class="alt-ok">${esc(game.result.altHint)}</p><p class="de-sol" lang="de">${esc(g.de)}</p></div>` : (game.mode === "regel" ? (ruleText ? `<div class="rule-strip"><div class="lbl">Regel</div><p>${esc(ruleText)}</p></div>` : "") : `<div class="tip"><div class="lbl">💡 Erklärung</div><p>${esc(g.tip || "")}</p></div>`)}${game.result.perfect ? "" : `<div class="tip"><p>Richtig ist „${esc(g.answer)}“.</p></div>`}
        <div class="solution"><div class="lbl">${game.result.altAccepted ? "Gemeint war" : "Richtige Lösung"}</div><p class="vn-sol">${esc(g.vi)}</p><p class="de-sol">${esc(g.de)}</p></div></div>` : ""}
      </div>
      <div class="actions" id="actions"></div>`;
    $("#g-back").addEventListener("click", () => renderStart());
    { const gset = $("#g-settings"); if (gset) gset.addEventListener("click", renderSettings); }
    const opts = $("#gap-opts");
    const R = itemRules();
    const gapAlts = R && R.acceptedList ? R.acceptedList(g) : [g.answer];
    const gapSol = R && R.expandedKeys ? R.expandedKeys([{ t: g.answer || "" }]) : new Set();
    const gapOpts = (g.options || []).filter((opt) => {
      if (gapAlts.some((a) => wordKey(a) === wordKey(opt))) return true;
      return !(R && R.shouldDropDecoy && R.shouldDropDecoy(g.de || g.cue || "", opt, "", gapSol, g));
    });
    gapOpts.forEach((opt) => {
      const used = game.placed === opt;
      const b = document.createElement("div");
      b.className = "opt-card" + (game.selected === opt ? " selected" : "") + (used ? " used" : "");
      b.textContent = displayToken(opt);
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
      box.innerHTML = `<button class="btn btn-primary" id="a-next">${last ? "Fertig" : "Weiter"}</button>
        <div class="listen-group">
          ${listenBtn("Lösung anhören")}
        </div>
        ${resetBtn("a-retry", "Nochmal versuchen")}`;
      $("#a-next").addEventListener("click", nextGap);
      $("#a-listen").addEventListener("click", () => playAudio(g.id, audio.rate));
      box.querySelectorAll("[data-rate]").forEach((b) => b.addEventListener("click", () => { audio.rate = b.dataset.rate; renderGap(); }));
      $("#a-retry").addEventListener("click", () => { game.placed = null; game.result = null; renderGap(); });
    } else {
      box.innerHTML = `<button class="btn btn-primary" id="a-check">Prüfen</button>
        ${resetBtn("a-reset", "Zurücksetzen")}`;
      $("#a-check").addEventListener("click", checkGap);
      $("#a-reset").addEventListener("click", () => { game.placed = null; game.selected = null; renderGap(); });
    }
    show("game");
    preloadGameAudio();
  }
  function bindGapDrag(el, opt) {
    el.addEventListener("pointerdown", (e) => {
      if (e.button != null && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      const pointerId = e.pointerId;
      try { el.setPointerCapture(pointerId); } catch (err) {}
      const rect = el.getBoundingClientRect();
      const start = { x: e.clientX, y: e.clientY };
      let moved = false;
      const ghost = el.cloneNode(true);
      ghost.classList.add("drag-ghost");
      ghost.style.position = "fixed";
      ghost.style.left = "0";
      ghost.style.top = "0";
      ghost.style.zIndex = "70";
      ghost.style.opacity = "0";
      ghost.style.pointerEvents = "none";
      ghost.style.willChange = "transform";
      ghost.style.transform = "translate3d(" + rect.left + "px," + rect.top + "px,0)";
      document.body.appendChild(ghost);
      const ox = e.clientX - rect.left, oy = e.clientY - rect.top;
      const move = (ev) => {
        if (ev.pointerId !== pointerId) return;
        ev.preventDefault();
        const dx = ev.clientX - start.x, dy = ev.clientY - start.y;
        if (!moved && Math.abs(dx) + Math.abs(dy) < TAP_PX) return;
        moved = true;
        ghost.style.opacity = "1";
        const x = ev.clientX - ox, y = ev.clientY - oy;
        ghost.style.transform = "translate3d(" + x + "px," + y + "px,0)";
        const slot = $("#gap-slot");
        if (slot) {
          const gr = { left: x, top: y, right: x + rect.width, bottom: y + rect.height };
          slot.classList.toggle("over", rectsOverlap(gr, slot.getBoundingClientRect(), 16));
        }
      };
      const up = (ev) => {
        if (ev.pointerId !== pointerId) return;
        ev.preventDefault();
        try { el.releasePointerCapture(pointerId); } catch (err) {}
        window.removeEventListener("pointermove", move, true);
        window.removeEventListener("pointerup", up, true);
        window.removeEventListener("pointercancel", up, true);
        ghost.remove();
        const slot = $("#gap-slot");
        if (slot) slot.classList.remove("over");
        if (!moved) return;
        if (slot) {
          const gr = { left: ev.clientX - ox, top: ev.clientY - oy, right: ev.clientX - ox + rect.width, bottom: ev.clientY - oy + rect.height };
          if (rectsOverlap(gr, slot.getBoundingClientRect(), 16)) {
            game.placed = opt;
            renderGap();
          }
        }
      };
      window.addEventListener("pointermove", move, { capture: true, passive: false });
      window.addEventListener("pointerup", up, { capture: true, passive: false });
      window.addEventListener("pointercancel", up, { capture: true, passive: false });
    }, { passive: false });
  }
  function checkGap() {
    if (!game.placed) return toast("Zieh oder tippe zuerst ein Wort in die Lücke.");
    const g = currentGap();
    const R = itemRules();
    const alts = R && R.acceptedList ? R.acceptedList(g) : [g.answer];
    const perfect = alts.some((a) => wordKey(a) === wordKey(game.placed));
    const altAccepted = perfect && wordKey(game.placed) !== wordKey(g.answer);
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
    game.result = { perfect, gained, altAccepted, altHint: altAccepted ? ("Auch richtig! Gemeint war: " + (g.answer || g.vi || "")) : "" };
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

  /* ---------- Lightbox ---------- */
  let lightbox = null;
  function isZoomableImg(el) {
    if (!el || el.tagName !== "IMG") return false;
    if (el.classList.contains("logo") || el.classList.contains("lightbox-img") || el.closest("#lightbox")) return false;
    return true;
  }
  function isLightboxOpen() { return !!(lightbox && lightbox.open); }
  function ensureLightbox() {
    let box = $("#lightbox");
    if (box) return box;
    box = document.createElement("div");
    box.id = "lightbox";
    box.className = "lightbox";
    box.hidden = true;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Vergrößertes Bild");
    box.innerHTML = `<button type="button" class="lightbox-close" id="lightbox-close" aria-label="Schließen">×</button>
      <div class="lightbox-stage" id="lightbox-stage">
        <img class="lightbox-img" id="lightbox-img" alt="">
      </div>`;
    const app = $("#app");
    if (app) app.appendChild(box);
    else document.body.appendChild(box);
    const stage = $("#lightbox-stage");
    const closeBtn = $("#lightbox-close");
    closeBtn.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); closeLightbox(); });
    stage.addEventListener("pointerdown", onLightboxPointerDown);
    stage.addEventListener("pointermove", onLightboxPointerMove);
    stage.addEventListener("pointerup", onLightboxPointerUp);
    stage.addEventListener("pointercancel", onLightboxPointerUp);
    box.addEventListener("click", (e) => {
      if (e.target === box || e.target === stage) { e.preventDefault(); closeLightbox(); }
    });
    return box;
  }
  function resetLightboxView() {
    if (!lightbox) return;
    lightbox.scale = 1;
    lightbox.x = 0;
    lightbox.y = 0;
    lightbox.pointers = new Map();
    lightbox.pinch0 = null;
    lightbox.moved = false;
    lightbox.pan0 = null;
    const img = $("#lightbox-img");
    if (img) img.style.transform = "";
  }
  function applyLightboxView() {
    const img = $("#lightbox-img");
    if (!img || !lightbox) return;
    img.style.transform = "translate(" + lightbox.x + "px," + lightbox.y + "px) scale(" + lightbox.scale + ")";
  }
  function onLightboxPointerDown(e) {
    if (!lightbox || !lightbox.open) return;
    e.preventDefault();
    e.stopPropagation();
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
    lightbox.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    lightbox.moved = false;
    lightbox.pinch0 = null;
    lightbox.pan0 = { x: e.clientX, y: e.clientY, ox: lightbox.x, oy: lightbox.y };
  }
  function onLightboxPointerMove(e) {
    if (!lightbox || !lightbox.open || !lightbox.pointers.has(e.pointerId)) return;
    e.preventDefault();
    lightbox.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pts = Array.from(lightbox.pointers.values());
    if (pts.length >= 2) {
      const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (!lightbox.pinch0) lightbox.pinch0 = { d: d || 1, scale: lightbox.scale };
      const next = Math.max(1, Math.min(4, lightbox.pinch0.scale * (d / (lightbox.pinch0.d || 1))));
      if (Math.abs(next - lightbox.scale) > 0.01) lightbox.moved = true;
      lightbox.scale = next;
      if (lightbox.scale === 1) { lightbox.x = 0; lightbox.y = 0; }
      applyLightboxView();
      return;
    }
    if (pts.length === 1 && lightbox.scale > 1.02 && lightbox.pan0) {
      const dx = e.clientX - lightbox.pan0.x;
      const dy = e.clientY - lightbox.pan0.y;
      if (Math.abs(dx) + Math.abs(dy) > 8) lightbox.moved = true;
      lightbox.x = lightbox.pan0.ox + dx;
      lightbox.y = lightbox.pan0.oy + dy;
      applyLightboxView();
    } else if (pts.length === 1 && lightbox.pan0) {
      if (Math.abs(e.clientX - lightbox.pan0.x) + Math.abs(e.clientY - lightbox.pan0.y) > 12) lightbox.moved = true;
    }
  }
  function onLightboxPointerUp(e) {
    if (!lightbox || !lightbox.open) return;
    e.preventDefault();
    e.stopPropagation();
    lightbox.pointers.delete(e.pointerId);
    if (lightbox.pointers.size < 2) lightbox.pinch0 = null;
    if (lightbox.pointers.size === 0) {
      const wasMove = lightbox.moved;
      lightbox.pan0 = null;
      if (!wasMove) closeLightbox();
    }
  }
  function openLightbox(src, alt) {
    if (src && src.tagName === "IMG") {
      alt = src.getAttribute("alt") || alt || "";
      src = src.currentSrc || src.src;
    }
    if (!src) return;
    ensureLightbox();
    const box = $("#lightbox");
    const img = $("#lightbox-img");
    lightbox = { open: true, scale: 1, x: 0, y: 0, pointers: new Map(), pinch0: null, moved: false, pan0: null };
    img.src = src;
    img.alt = alt || "";
    img.style.transform = "";
    box.hidden = false;
    box.setAttribute("data-open", "1");
  }
  function closeLightbox() {
    const box = $("#lightbox");
    if (box) {
      box.hidden = true;
      box.removeAttribute("data-open");
    }
    const img = $("#lightbox-img");
    if (img) { img.removeAttribute("src"); img.style.transform = ""; img.alt = ""; }
    lightbox = { open: false, scale: 1, x: 0, y: 0, pointers: new Map(), pinch0: null, moved: false, pan0: null };
  }
  function bindLightbox() {
    ensureLightbox();
    const app = $("#app") || document;
    app.addEventListener("pointerdown", (e) => {
      if (isLightboxOpen()) return;
      const img = e.target.closest && e.target.closest("img");
      if (!isZoomableImg(img)) return;
      e.stopPropagation();
    }, true);
    app.addEventListener("click", (e) => {
      if (isLightboxOpen()) return;
      const img = e.target.closest && e.target.closest("img");
      if (!isZoomableImg(img)) return;
      e.preventDefault();
      e.stopPropagation();
      openLightbox(img);
    }, true);
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isLightboxOpen()) {
        e.preventDefault();
        closeLightbox();
      }
    });
  }

  load();
  applyTheme();
  bindViewport();
  bindAudioUnlock();
  bindLightbox();
  renderStart();
  if (ML) ML.onChange(() => { onPairChange(); });
  let resizeT;
  window.addEventListener("resize", () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => {
      if (!game || game.result) return;
      if ($("#pond") && game.mode !== "sprint") {
        $$("#pond .card").forEach((c) => c.remove());
        layoutPond(game.level === "leicht");
        bindPondDrag();
      }
      if (game.mode === "sprint" && game.phase === "answer" && game.level !== "leicht") renderSprint();
      if (game.mode === "vokabel") renderVocab();
    }, 200);
  });



  /* ---------- Memory ---------- */
  function memoryPairCount(level) {
    return level === "leicht" ? 4 : level === "mittel" ? 6 : 8;
  }
  function fmtMemTime(sec) {
    const s = Math.max(0, Math.floor(sec + 0.0001));
    const m = Math.floor(s / 60);
    return m + ":" + String(s % 60).padStart(2, "0");
  }
  function memoryFlipDelay() {
    if (motionOff() || document.documentElement.dataset.noanim === "1") return 280;
    return 850;
  }
  function memoryTimeFor(n) {
    return Math.min(75, Math.max(28, 10 + n * 7));
  }
  function startMemClock() {
    if (!game || game.timerId || game.result) return;
    if (!game.startedAt) game.startedAt = Date.now() - (game.elapsed * 1000 || 0);
    game.timerId = setInterval(() => {
      if (!game || game.mode !== "memory" || game.result) return;
      if (settingsAreOpen()) return; // v66: Memory-Zeit pausiert in den Einstellungen
      game.elapsed = (Date.now() - game.startedAt) / 1000;
      if (game.level === "schwer") {
        game.remaining -= 0.25;
        const el = $("#mem-time");
        if (el) {
          el.textContent = fmtMemTime(Math.max(0, game.remaining));
          el.parentElement && el.parentElement.classList.toggle("low", game.remaining <= 8);
        }
        if (game.remaining <= 0) {
          game.remaining = 0;
          game.timedOut = true;
          clearTimer();
          finishMemory(true);
        }
        return;
      }
      const el = $("#mem-time");
      if (el) el.textContent = fmtMemTime(game.elapsed);
    }, 250);
  }
  function startMemory(topic, level) {
    clearTimer();
    let all = vocabPoolForLevel(level);
    if (!all.length) return toast("Keine Vokabeln für diese Stufe.");
    shuffle(all);
    const n = Math.min(memoryPairCount(level), all.length);
    // mittel: prefer a mix that includes similar first letters when possible
    let picked = all.slice();
    if (level === "mittel" && picked.length > n) {
      const used = [];
      const rest = picked.slice();
      while (used.length < n && rest.length) {
        const next = rest.shift();
        used.push(next);
      }
      picked = used;
    }
    if (VSCOPE) {
      // 500 Wörter: keine zwei Paare mit gleicher Schreibweise/Bedeutung (Homonyme wie năm = fünf/Jahr)
      const more = VSCOPE.fill.slice();
      shuffle(more);
      const sel = [];
      all.concat(more).forEach((w) => { if (sel.length < memoryPairCount(level) && !sel.some((x) => w5Conflict(x, w))) sel.push(w); });
      picked = sel;
    }
    const pairs = picked.slice(0, VSCOPE ? memoryPairCount(level) : n);
    const cards = [];
    pairs.forEach((w) => {
      cards.push({ key: w.id + "-vn", pairId: w.id, lang: "vn", text: w.t, audioId: w.id });
      cards.push({ key: w.id + "-de", pairId: w.id, lang: "de", text: w.d, audioId: null, hint: "" });
    });
    shuffle(cards);
    game = {
      mode: "memory",
      topic, level,
      cards,
      open: [],
      matched: {},
      moves: 0,
      startedAt: null,
      elapsed: 0,
      remaining: level === "schwer" ? memoryTimeFor(n) : 0,
      timedOut: false,
      timerId: null,
      busy: false,
      result: null,
      lastAudio: null,
      lastMatch: null,
    };
    if (level === "schwer") {
      game.startedAt = Date.now();
      startMemClock();
    }
    renderMemory();
  }
  function renderMemory() {
    cleanupDragNodes();
    const root = $("#screen-game");
    const n = game.cards.length / 2;
    const found = Object.keys(game.matched).length;
    const showRes = !!game.result;
    const title = showRes ? "Geschafft!" : "Memory";
    root.innerHTML = `
      <div class="game-top">
        <button class="icon-btn" id="g-back" aria-label="Zurück">${iconBack()}</button>
        <div class="game-meta"><div class="where">${esc(topicTitle())} · ${levelLabel()}</div><h2>${title}</h2></div>
        <div class="stats">
          <div class="stat"><small>Züge</small><b id="mem-moves">${game.moves}</b></div>
          <div class="stat${game.level === "schwer" && !showRes ? " timer" + (game.remaining <= 8 ? " low" : "") : ""}"><small>${game.level === "schwer" && !showRes ? "Zeit" : "Zeit"}</small><b id="mem-time">${game.level === "schwer" && !showRes ? fmtMemTime(Math.max(0, game.remaining || 0)) : fmtMemTime(game.elapsed)}</b></div>
          <div class="progress-wrap"><small>Paare</small><b id="mem-pairs">${found} / ${n}</b>
            <div class="bar"><i id="mem-bar" style="width:${(found / n) * 100}%"></i></div>
          </div>
        </div>
        <div class="flags">${flagSVGs()}</div>
        <button class="icon-btn btn-settings" id="g-settings" aria-label="Einstellungen" title="Einstellungen">${iconGear()}</button>
      </div>
      <div class="mem-board pairs-${n}${VSCOPE ? " fill" : ""}" id="mem-board"></div>
      ${showRes ? `<div class="result-row" style="margin-top:10px">
        <div class="solution"><div class="lbl">Ergebnis</div>
          <p class="vn-sol">${game.timedOut ? "Die Zeit war um · " + found + " von " + n + " Paaren" : "Alle " + n + " Paare gefunden"}</p>
          <p class="de-sol">${game.moves} Züge · ${fmtMemTime(game.elapsed)} · +${game.result.gained} Punkte</p>
        </div></div>` : ""}
      <div class="actions" id="actions"></div>`;
    $("#g-back").addEventListener("click", () => { clearTimer(); renderStart(); });
    { const gset = $("#g-settings"); if (gset) gset.addEventListener("click", () => { renderSettings(); }); }
    drawMemoryBoard();
    const box = $("#actions");
    if (showRes) {
      box.innerHTML = `<button class="btn btn-primary" id="a-next">Fertig</button>
        ${resetBtn("a-retry", "Noch einmal")}`;
      $("#a-next").addEventListener("click", () => { clearTimer(); renderStart(); });
      $("#a-retry").addEventListener("click", () => startMemory(game.topic, game.level));
    } else {
      box.innerHTML = `${resetBtn("a-reset", "Neu mischen")}`;
      $("#a-reset").addEventListener("click", () => startMemory(game.topic, game.level));
    }
    show("game");
    preloadGameAudio();
    schedulePlayFit();
    requestAnimationFrame(() => { fitMemoryType(); requestAnimationFrame(fitMemoryType); });
  }
  function drawMemoryBoard() {
    const board = $("#mem-board");
    board.innerHTML = "";
    game.cards.forEach((c, i) => {
      const matched = !!game.matched[c.pairId];
      const open = matched || game.open.indexOf(i) >= 0;
      const el = document.createElement("button");
      el.type = "button";
      el.className = "mem-card" + (open ? " open" : "") + (matched ? " matched" : "") + (game.lastMatch === c.pairId ? " just-matched" : "");
      el.dataset.idx = String(i);
      el.dataset.pair = c.pairId;
      el.dataset.lang = c.lang;
      el.setAttribute("aria-label", open ? c.text : "Verdeckte Karte");
      el.innerHTML = `<span class="mem-inner"><span class="mem-face mem-back" aria-hidden="true"></span><span class="mem-face mem-front ${c.lang}">${esc(capVocabText(c.text))}</span></span>`;
      if (!matched && !game.result) {
        el.addEventListener("pointerdown", (e) => {
          if (e.pointerType === "mouse" && e.button != null && e.button !== 0) return;
          if (game) game._tilePtr = { id: el.dataset.idx, x: e.clientX, y: e.clientY, pointerId: e.pointerId };
        });
        el.addEventListener("pointerup", (e) => {
          if (!game || !game._tilePtr || e.pointerId !== game._tilePtr.pointerId) return;
          const start = game._tilePtr;
          game._tilePtr = null;
          const dx = e.clientX - start.x, dy = e.clientY - start.y;
          if ((dx * dx + dy * dy) > 625) return;
          const idx = parseInt(start.id, 10);
          if (!isNaN(idx)) memoryFlip(idx);
        });
        el.addEventListener("pointercancel", (e) => {
          if (game && game._tilePtr && e.pointerId === game._tilePtr.pointerId) game._tilePtr = null;
        });
        el.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); });
      }
      board.appendChild(el);
    });
  }
  function memoryFlip(i) {
    if (!game || game.mode !== "memory" || game.busy || game.result) return;
    const c = game.cards[i];
    if (!c || game.matched[c.pairId]) return;
    if (game.open.indexOf(i) >= 0) return;
    if (game.open.length >= 2) return;
    startMemClock();
    game.open.push(i);
    const el = document.querySelector('.mem-card[data-idx="' + i + '"]');
    if (el) {
      el.classList.add("open");
      el.setAttribute("aria-label", c.text);
    } else {
      renderMemory();
    }
    if (c.lang === "vn" && c.audioId && game.level === "leicht") {
      game.lastAudio = c.audioId;
      playAudio(c.audioId, "normal");
    }
    if (game.open.length < 2) return;
    game.moves += 1;
    const mb = $("#mem-moves");
    if (mb) mb.textContent = String(game.moves);
    const a = game.cards[game.open[0]];
    const b = game.cards[game.open[1]];
    if (a.pairId === b.pairId && a.lang !== b.lang) {
      game.matched[a.pairId] = true;
      if (!(game.missed && game.missed[a.pairId])) w5Rec(a.pairId, true);
      game.lastMatch = a.pairId;
      game.open = [];
      toast("Paar gefunden!");
      const spoken = a.audioId || b.audioId;
      if (spoken && game.level !== "leicht") {
        game.lastAudio = spoken;
        playAudio(spoken, "normal");
      }
      $$(".mem-card").forEach((node) => {
        const card = game.cards[+node.dataset.idx];
        if (card.pairId === a.pairId) {
          node.classList.add("open", "matched", "just-matched");
        } else {
          node.classList.remove("just-matched");
        }
      });
      const found = Object.keys(game.matched).length;
      const n = game.cards.length / 2;
      const pw = $("#mem-pairs");
      if (pw) pw.textContent = found + " / " + n;
      const bar = $("#mem-bar");
      if (bar) bar.style.width = ((found / n) * 100) + "%";
      if (found >= n) finishMemory();
    } else {
      game.busy = true;
      if (!game.missed) game.missed = {};
      [a.pairId, b.pairId].forEach((pid) => { if (!game.missed[pid]) { game.missed[pid] = 1; w5Rec(pid, false); } });
      const idxs = game.open.slice();
      setTimeout(() => {
        if (!game || game.mode !== "memory") return;
        game.open = [];
        game.busy = false;
        idxs.forEach((idx) => {
          const node = document.querySelector('.mem-card[data-idx="' + idx + '"]');
          if (node && !game.matched[game.cards[idx].pairId]) {
            node.classList.remove("open");
            node.setAttribute("aria-label", "Verdeckte Karte");
          }
        });
      }, memoryFlipDelay());
    }
  }
  function finishMemory(fromTimer) {
    if (game.result) return;
    clearTimer();
    if (game.startedAt) game.elapsed = (Date.now() - game.startedAt) / 1000;
    const n = game.cards.length / 2;
    const found = Object.keys(game.matched).length;
    const par = n + 2;
    const perfect = !fromTimer && found >= n;
    let gained = found * 8;
    if (perfect && game.moves <= par) gained += 16;
    else if (perfect && game.moves <= par + n) gained += 8;
    if (fromTimer) game.timedOut = true;
    stats.points += gained;
    if (perfect) {
      stats.streak += 1;
      if (stats.streak > stats.bestStreak) stats.bestStreak = stats.streak;
    } else {
      stats.streak = 0;
    }
    save();
    game.result = { gained, perfect };
    const delay = (motionOff() || document.documentElement.dataset.noanim === "1") ? 180 : 650;
    setTimeout(() => { if (game && game.mode === "memory") renderMemory(); }, delay);
  }


  function sprintEnsureStats() {
    if (!stats.sprint) stats.sprint = { cards: { vi: {}, es: {} }, lastDay: "", dayStreak: 0, todaySeries: 0 };
    if (!stats.sprint.cards) stats.sprint.cards = { vi: {}, es: {} };
    if (!stats.sprint.cards.vi) stats.sprint.cards.vi = {};
    if (!stats.sprint.cards.es) stats.sprint.cards.es = {};
    return stats.sprint;
  }
  function sprintToday() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }
  function sprintDayStreak() {
    const sp = sprintEnsureStats();
    if (sp.lastDay === sprintToday() || sp.lastDay === sprintYesterday()) return sp.dayStreak || 0;
    return 0;
  }
  function sprintYesterday() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }
  function markSprintSeriesDone() {
    const sp = sprintEnsureStats();
    const today = sprintToday();
    if (sp.lastDay === today) {
      sp.todaySeries = (sp.todaySeries || 0) + 1;
    } else if (sp.lastDay === sprintYesterday()) {
      sp.dayStreak = (sp.dayStreak || 0) + 1;
      sp.lastDay = today;
      sp.todaySeries = 1;
    } else {
      sp.dayStreak = 1;
      sp.lastDay = today;
      sp.todaySeries = 1;
    }
    save();
  }
  function sprintCard(id) {
    const sp = sprintEnsureStats();
    const bk = isLegacyPair() ? (isEs() ? "es" : "vi") : ML.pairId();
    if (!sp.cards[bk]) sp.cards[bk] = {};
    const bag = sp.cards[bk];
    if (!bag[id]) bag[id] = { ok: 0, miss: 0, last: 0 };
    return bag[id];
  }
  function sprintThinkTime(sent) {
    const rec = sprintCard(sent.id);
    const base = game.level === "schwer" ? 6 : 8;
    return Math.max(3, base - Math.min(5, rec.ok || 0));
  }
  function sprintBuildTime(sent) {
    const n = (sent.tokens || []).length;
    return Math.min(22, Math.max(10, 6 + n * 3));
  }
  function sprintStaffelId(topic) {
    if (!topic || topic === "alle") return "alle";
    if (topic === "klassiker" || topic === "g-klassiker") return "klassiker";
    const m = String(topic).match(/^s(\d+)$/);
    if (m) return "s" + m[1];
    return topic;
  }
  function sprintPool(topic) {
    return buildPool();
  }
  function sprintTopicTitle(topic) {
    const sid = sprintStaffelId(topic);
    if (sid === "alle") return "Alle Alltagssätze";
    if (sid === "klassiker") return isLegacyEs() ? "Bar und Markt" : "Café und Markt";
    const num = Number(String(sid).replace(/^s/, ""));
    if (num === 10) return "Grammatik";
    const st = (DATA.staffeln || []).find((x) => x.id === num);
    if (st) return "Staffel " + st.id + " · " + st.name;
    return "Kopf-Sprint";
  }
  function sprintTiles() {
    const all = DATA.sprintSentences || [];
    const count = (sid) => {
      if (sid === "alle") return all.length;
      if (sid === "klassiker") return all.filter((s) => s.staffel === 0).length;
      const n = Number(String(sid).replace(/^s/, ""));
      return all.filter((s) => s.staffel === n).length;
    };
    const tile = (id, title, emoji, sub, n) => ({
      id, title, emoji, subtitle: (sub ? sub + " · " : "") + n + " Sätze", kind: "group",
    });
    if (pick.staffel && pick.staffel !== "alle") {
      const sid = pick.staffel;
      return [tile(sid, sprintTopicTitle(sid), sid === "klassiker" ? "☕" : (sid === "s10" ? "📘" : "📚"), "", count(sid))];
    }
    const out = [tile("alle", "Alle Alltagssätze", "🧠", "Gemischt aus den Gruppen", count("alle"))];
    out.push(tile("klassiker", isLegacyEs() ? "Bar und Markt" : "Café und Markt", "☕", "Klassiker", count("klassiker")));
    (DATA.staffeln || []).forEach((st) => {
      const id = "s" + st.id;
      out.push(tile(id, "Staffel " + st.id + " · " + st.name, "📚", "", count(id)));
    });
    if (isLegacyVi()) out.push(tile("s10", "Grammatik", "📘", "Alltagssätze aus den Themen-Videos", count("s10")));
    return out.filter((t) => !t.subtitle.startsWith("0 ") && !t.subtitle.includes("· 0 Sätze") && !/ 0 Sätze$/.test(t.subtitle));
  }
  function pickSprintQueue(pool, n) {
    const list = pool.slice();
    if (!list.length) return [];
    const score = (s) => {
      const rec = sprintCard(s.id);
      const age = rec.last ? (Date.now() - rec.last) / 86400000 : 99;
      if (rec.miss > rec.ok) return 300 + age + rec.miss;
      if (!rec.ok && !rec.miss) return 200 + Math.random();
      return 100 - rec.ok + age * 2;
    };
    list.sort((a, b) => score(b) - score(a));
    const out = [];
    const used = {};
    list.forEach((s) => {
      if (out.length >= n) return;
      if (used[s.id]) return;
      used[s.id] = true;
      out.push(s);
    });
    // pad from shuffled full pool if a staffel is thin
    if (out.length < n) {
      const extra = shuffle((DATA.sprintSentences || []).filter((s) => !used[s.id]));
      extra.forEach((s) => {
        if (out.length >= n) return;
        used[s.id] = true;
        out.push(s);
      });
    }
    // still short: allow reuse
    while (out.length < n && list.length) {
      out.push(list[out.length % list.length]);
    }
    return out.slice(0, n);
  }
  function startSprint(topic, level) {
    clearTimer();
    sprintEnsureStats();
    const pool = queueForLevel((sprintPool(topic) || []).map(normalizeBuild), level);
    if (!pool.length) return toast("Keine Sätze für den Kopf-Sprint.");
    const queue = pickSprintQueue(pool, 10);
    if (!queue.length) return toast("Keine Sätze für diese Auswahl.");
    game = {
      mode: "sprint",
      topic: topic || "alle",
      level,
      queue,
      index: 0,
      phase: "think",
      zone: [],
      pond: [],
      result: null,
      remaining: 0,
      thinkFor: 0,
      timerId: null,
      timedOut: false,
      requeued: {},
      answers: [],
      gainedTotal: 0,
    };
    startSprintItem();
  }
  function startSprintItem() {
    clearTimer();
    const sent = game.queue[game.index] = prepareSentence(game.queue[game.index]);
    game.phase = "think";
    game.zone = [];
    game.pond = buildDeck(sent);
    game.result = null;
    game.timedOut = false;
    game.thinkFor = sprintThinkTime(sent);
    game.remaining = game.thinkFor;
    game.timerId = setInterval(() => {
      if (!game || game.mode !== "sprint" || game.phase !== "think") return;
      if (settingsAreOpen()) return; // v66: Zeit pausiert, solange die Einstellungen offen sind
      game.remaining -= 0.1;
      const big = $("#sprint-count");
      const stat = $("#stat-timer b") || $("#stat-timer");
      if (big) {
        big.textContent = String(Math.max(0, Math.ceil(game.remaining)));
        big.classList.toggle("low", game.remaining <= 3);
      }
      updateTimer();
      if (game.remaining <= 0) {
        game.remaining = 0;
        clearTimer();
        enterSprintAnswer();
      }
    }, 100);
    renderSprint();
  }
  function enterSprintAnswer() {
    clearTimer();
    if (!game || game.phase !== "think") return;
    game.phase = "answer";
    game.timedOut = false;
    if (game.level !== "leicht") {
      game.remaining = sprintBuildTime(game.queue[game.index]);
      if (game.level === "schwer") {
        game.timerId = setInterval(() => {
          if (!game || game.phase !== "answer") return;
          if (settingsAreOpen()) return; // v66: Zeit pausiert, solange die Einstellungen offen sind
          game.remaining -= 0.1;
          updateTimer();
          if (game.remaining <= 0) {
            game.remaining = 0;
            game.timedOut = true;
            clearTimer();
            finishSprintItem(false, true);
          }
        }, 100);
      }
    }
    renderSprint();
  }
  function sprintTokKey(t) {
    return wordKey(t);
  }
  function sprintBuildOk() {
    const sent = game.queue[game.index];
    const hit = matchZoneToItem(game.zone, sent);
    if (game) game._altAccepted = !!(hit && hit.ok && hit.alt);
    return !!(hit && hit.ok);
  }
  function finishSprintItem(knew, fromTimer) {
    if (!game || game.result) return;
    clearTimer();
    const sent = game.queue[game.index];
    const rec = sprintCard(sent.id);
    let perfect = !!knew;
    if (game.level !== "leicht") {
      perfect = !fromTimer && sprintBuildOk();
    }
    rec.last = Date.now();
    if (perfect) rec.ok += 1;
    else rec.miss += 1;
    let gained = 0;
    if (perfect) {
      const leftover = Math.max(0, Math.floor(game.remaining || 0));
      gained = (game.level === "leicht" ? 10 : 12) + leftover;
      stats.points += gained;
      stats.streak += 1;
      if (stats.streak > stats.bestStreak) stats.bestStreak = stats.streak;
    } else {
      stats.streak = 0;
      if (window.MEINE_FEHLER && sent) {
        window.MEINE_FEHLER.recordWrong({
          id: "sprint:" + (sent.id || sent.vi),
          game: "🧠 Kopf-Sprint",
          prompt: sent.de || "Im Kopf bilden",
          answer: sent.vi || sent.es || "",
          meaning: sent.de || "",
          audioId: sent.audioId || sent.id || "",
        });
      }
      if (!game.requeued[sent.id]) {
        game.requeued[sent.id] = true;
        const at = Math.min(game.queue.length, game.index + 3);
        game.queue.splice(at, 0, sent);
      }
    }
    game.gainedTotal += gained;
    game.answers.push({ id: sent.id, perfect, gained });
    game.result = { perfect, gained, timedOut: !!fromTimer, altAccepted: !!(perfect && game._altAccepted), altHint: (perfect && game._altAccepted) ? altHintText(sent) : "" };
    game.phase = "speak";
    save();
    renderSprint();
    playAudio(sent.audioId || sent.id, "normal");
  }
  function nextSprint() {
    if (!game) return;
    if (game.index >= game.queue.length - 1) {
      markSprintSeriesDone();
      game.phase = "done";
      game.result = { done: true, gained: game.gainedTotal, perfect: game.answers.every((a) => a.perfect) };
      renderSprint();
      return;
    }
    game.index += 1;
    startSprintItem();
  }
  function renderSprint() {
    cleanupDragNodes();
    const root = $("#screen-game");
    const sent = game.queue[game.index];
    const n = game.queue.length;
    const i = game.index + 1;
    const phase = game.phase;
    const showSpeak = phase === "speak";
    const showDone = phase === "done";
    const showTimer = (phase === "think") || (phase === "answer" && game.level === "schwer");
    const title = showDone ? "Serie geschafft!" : "Kopf-Sprint";
    let body = "";
    if (showDone) {
      const ok = game.answers.filter((a) => a.perfect).length;
      body = `<div class="play-scroll" id="game-play">
        <div class="sprint-done">
          <p class="sprint-done-kicker">Kopf-Sprint</p>
          <h3>${ok} von ${game.answers.length} gewusst</h3>
          <p>+${game.gainedTotal} Punkte · Tagesserie 🔥 ${sprintDayStreak()} ${sprintDayStreak() === 1 ? "Tag" : "Tage"}</p>
        </div>
      </div>`;
    } else if (phase === "think") {
      body = `<div class="play-scroll" id="game-play">
        <div class="prompt sprint-prompt">
          <span class="tag">Denkzeit</span>
          <p class="de" id="sprint-de">${esc(sent.de)}</p>
        </div>
        <p class="sprint-hint">${game.level === "leicht" ? "Bilde den Satz im Kopf. Danach sagst du, ob du ihn wusstest." : "Bilde den Satz im Kopf. Die Bausteine kommen danach."}</p>
        <div class="sprint-count${game.remaining <= 3 ? " low" : ""}" id="sprint-count">${Math.max(0, Math.ceil(game.remaining))}</div>
      </div>`;
    } else if (phase === "answer" && game.level === "leicht") {
      body = `<div class="play-scroll" id="game-play">
        <div class="prompt sprint-prompt">
          <span class="tag">Gewusst?</span>
          <p class="de" id="sprint-de">${esc(sent.de)}</p>
        </div>
        <p class="sprint-hint">Hattest du den Satz im Kopf?</p>
        <div class="sprint-choice">
          <button type="button" class="btn btn-primary" id="sp-yes">Wusste ich</button>
          <button type="button" class="btn btn-ghost" id="sp-no">Wusste ich nicht</button>
        </div>
      </div>`;
    } else if (phase === "answer") {
      const zone = game.zone.map((c) => `<button type="button" class="sprint-chip on" data-zone="${c.id}"><span>${esc(displayToken(c.t))}</span>${ttrHtml(c.t)}</button>`).join("")
        || `<em class="sprint-placeholder">Tippe die Bausteine in der richtigen Reihenfolge an</em>`;
      body = `<div class="play-scroll" id="game-play">
        <div class="prompt sprint-prompt">
          <span class="tag">Jetzt bauen</span>
          <p class="de" id="sprint-de">${esc(sent.de)}</p>
        </div>
        <div class="zone-wrap">
          <div class="zone-label"><span>Dein Satz</span><em>Antippen nimmt den Baustein zurück</em></div>
          <div class="sprint-zone" id="sprint-zone">${zone}</div>
        </div>
        ${sprintPondHtml()}
      </div>`;
    } else {
      const fb = game.result || {};
      body = `<div class="play-scroll" id="game-play">
        <div class="prompt sprint-prompt">
          <span class="tag">${fb.perfect ? "Gewusst" : "Nochmal merken"}</span>
          <p class="de" id="sprint-de">${esc(sent.de)}</p>
        </div>
        <div class="sprint-speak">
          ${fb.altAccepted ? `<p class="alt-ok">${esc(fb.altHint || altHintText(sent))}</p>` : ""}
          <p class="vn-sol" id="sprint-vi">${esc(sent.vi)}</p>${sent.tr ? `<p class="ml-tr">${esc(sent.tr)}</p>` : ""}
          ${literalLine(sent) ? `<p class="literal-de">wörtlich: ${esc(literalLine(sent))}</p>` : ""}
          <p class="sprint-hint">Die Lehrerin spricht. Sprich den Satz laut nach.</p>
          <p class="de-sol">${fb.perfect ? "+" + fb.gained + " Punkte" : (fb.timedOut ? "Die Zeit war um." : "Kommt gleich noch einmal in der Serie.")}</p>
        </div>
      </div>`;
    }
    root.innerHTML = `
      <div class="game-top">
        <button class="icon-btn" id="g-back" aria-label="Zurück">${iconBack()}</button>
        <div class="game-meta"><div class="where">${esc(topicTitle())} · ${levelLabel()}</div>
          <h2>${title}</h2></div>
        <div class="stats">
          <div class="stat"><small>Punkte</small><b>${stats.points}</b></div>
          <div class="stat streak"><small>Serie</small><b>🔥 ${stats.streak}</b></div>
          ${showTimer ? `<div class="stat timer${game.remaining <= 3 ? " low" : ""}" id="stat-timer"><small>Zeit</small><b>${phase === "think" ? Math.max(0, Math.ceil(game.remaining)) : fmtTime(game.remaining)}</b></div>` : ""}
          <div class="progress-wrap"><small>Satz</small><b>${showDone ? n + " / " + n : i + " / " + n}</b>
            <div class="bar"><i style="width:${(showDone ? 1 : ((i - 1) / n)) * 100}%"></i></div>
          </div>
        </div>
        <div class="flags">${flagSVGs()}</div>
        <button class="icon-btn btn-settings" id="g-settings" aria-label="Einstellungen" title="Einstellungen">${iconGear()}</button>
      </div>
      ${body}
      <div class="actions" id="actions"></div>`;
    $("#g-back").addEventListener("click", () => { clearTimer(); renderStart(); });
    const gset = $("#g-settings");
    if (gset) gset.addEventListener("click", () => { renderSettings(); });
    const box = $("#actions");
    if (showDone) {
      box.innerHTML = `<button class="btn btn-primary" id="a-next">Fertig</button>${resetBtn("a-retry", "Noch einmal")}`;
      $("#a-next").addEventListener("click", () => { clearTimer(); renderStart(); });
      $("#a-retry").addEventListener("click", () => startSprint(game.topic, game.level));
    } else if (phase === "think") {
      box.innerHTML = `<button class="btn btn-primary" id="sp-ready">Ich hab's</button>`;
      $("#sp-ready").addEventListener("click", () => enterSprintAnswer());
    } else if (phase === "answer" && game.level === "leicht") {
      box.innerHTML = "";
      const yes = $("#sp-yes"); const no = $("#sp-no");
      if (yes) yes.addEventListener("click", () => finishSprintItem(true, false));
      if (no) no.addEventListener("click", () => finishSprintItem(false, false));
    } else if (phase === "answer") {
      box.innerHTML = `<button class="btn btn-primary" id="a-check">Prüfen</button>`;
      $("#a-check").addEventListener("click", () => finishSprintItem(sprintBuildOk(), false));
      $$("#sprint-pond [data-pond]").forEach((el) => {
        el.addEventListener("click", () => {
          const id = el.getAttribute("data-pond");
          const ix = game.pond.findIndex((c) => c.id === id);
          if (ix < 0) return;
          game.zone.push(game.pond[ix]);
          game.pond.splice(ix, 1);
          renderSprint();
        });
      });
      $$("#sprint-zone [data-zone]").forEach((el) => {
        el.addEventListener("click", () => {
          const id = el.getAttribute("data-zone");
          const ix = game.zone.findIndex((c) => c.id === id);
          if (ix < 0) return;
          game.pond.push(game.zone[ix]);
          game.zone.splice(ix, 1);
          renderSprint();
        });
      });
      bindSprintRail();
    } else if (showSpeak) {
      box.innerHTML = `<button class="btn btn-ghost" id="a-listen">Anhören</button><button class="btn btn-primary" id="a-next">Weiter</button>`;
      $("#a-listen").addEventListener("click", () => playAudio(sent.audioId || sent.id, "normal"));
      $("#a-next").addEventListener("click", () => nextSprint());
    }
    show("game");
    preloadGameAudio();
  }

  function sprintPondHtml() {
    const chips = game.pond || [];
    if (!isCardRail()) {
      const pond = chips.map((c) => `<button type="button" class="sprint-chip" data-pond="${c.id}"><span>${esc(displayToken(c.t))}</span>${ttrHtml(c.t)}</button>`).join("");
      return `<div class="sprint-pond" id="sprint-pond">${pond}</div>`;
    }
    const plan = railPlan(chips.length, null, 96);
    const cols = plan.cols;
    const pages = splitRailPages(chips, cols);
    const pagesHtml = pages.map((pg) => {
      const inner = pg.map((c) => `<button type="button" class="sprint-chip" data-pond="${c.id}"><span>${esc(displayToken(c.t))}</span>${ttrHtml(c.t)}</button>`).join("");
      const rows = Math.max(plan.rows, Math.ceil((pg.length || 1) / cols));
      return `<div class="pond-page" style="grid-template-columns:repeat(${cols},minmax(${plan.minW}px,1fr));grid-template-rows:repeat(${rows},auto)">${inner}</div>`;
    }).join("");
    const multi = pages.length > 1;
    const head = multi ? `<div class="pond-rail-head">
      <button type="button" class="pond-arrow pond-prev" id="sp-prev" aria-label="Vorherige Bausteine">‹</button>
      <div class="pond-dots" id="sp-dots">${pages.map((_, k) => `<button type="button" class="pond-dot${k === 0 ? " on" : ""}" data-page="${k}" aria-label="Bausteine ${k + 1}"></button>`).join("")}</div>
      <button type="button" class="pond-arrow pond-next" id="sp-next" aria-label="Nächste Bausteine">›</button>
    </div>` : "";
    return `<div class="sprint-pond pond-rail${plan.dense ? " pond-dense" : ""}" id="sprint-pond">${head}<div class="pond-track" id="sprint-track">${pagesHtml}</div></div>`;
  }
  function bindSprintRail() {
    const track = $("#sprint-track");
    if (!track) return;
    function pageWidth() { return track.clientWidth; }
    function currentPage() {
      const w = pageWidth();
      return w ? Math.round(track.scrollLeft / w) : 0;
    }
    function nPages() { return $$("#sprint-track .pond-page").length; }
    function updateChrome() {
      const i = currentPage();
      const n = nPages();
      const prev = $("#sp-prev");
      const next = $("#sp-next");
      if (prev) prev.disabled = i <= 0;
      if (next) next.disabled = i >= n - 1;
      $$("#sp-dots .pond-dot").forEach((d, k) => d.classList.toggle("on", k === i));
    }
    const prev = $("#sp-prev");
    const next = $("#sp-next");
    if (prev) prev.addEventListener("click", () => {
      track.scrollTo({ left: Math.max(0, (currentPage() - 1) * pageWidth()), behavior: wheelMotionInstant() ? "auto" : "smooth" });
    });
    if (next) next.addEventListener("click", () => {
      track.scrollTo({ left: Math.min((nPages() - 1) * pageWidth(), (currentPage() + 1) * pageWidth()), behavior: wheelMotionInstant() ? "auto" : "smooth" });
    });
    $$("#sp-dots .pond-dot").forEach((d) => {
      d.addEventListener("click", () => {
        track.scrollTo({ left: Number(d.dataset.page) * pageWidth(), behavior: wheelMotionInstant() ? "auto" : "smooth" });
      });
    });
    track.addEventListener("scroll", updateChrome, { passive: true });
    updateChrome();
  }

  // Expose a tiny test hook for Playwright (no gameplay shortcuts besides this)
  window.__satzbau = {
    startGame, startVocab, startGap, startMemory, startFromPick, startBilde, startFoto, startRegel, startSprint, startSprintItem, enterSprintAnswer, finishSprintItem, nextSprint, renderSprint, memoryFlip,
    isVocabWheel, isCardRail, selectWheel, nudgeWheel, confirmVocabWheel, useVocabTip, loadVocabRound, nextVocab, renderVocab,
    allVocabItems, vocabPoolForLevel, vocabItemBand, vocabItemStats, vocabOptionCount, vocabOptionsFor,
    vocabShape, vocabEndPunct, vocabDisplayMode, displayVocabOption, capVocabText, fitVocabChoiceType, fitMemoryType, fitNoSplitEl, fitNoSplitRoot, fitNoSplitSize, midWordBreaks, tileOverflows, wordTokens,
    prepareSentence, tokenizePhrase, distQuota, wordKey, bareKey, displayToken, stripCardPunct, loadSentence, buildDeck, filterByStaffelTopic, sentenceTopicTiles, sentencesInScope, queueForLevel, buildPool, isUtterance, sentenceKey, pickTwoConfusions, realLexicon, railPlan, playableList,
    pick, get settings() { return settings; }, get stats() { return stats; },
    get game() { return game; }, doCheck, nextSentence, applyTheme,
    setTheme(t, a) { settings.theme = t || settings.theme; if (a) settings.accent = a; applyTheme(); save(); },
    setMotion(m) { settings.motion = m; applyTheme(); save(); },
    setNoAnim(on) { if (on) document.documentElement.dataset.noanim = "1"; else delete document.documentElement.dataset.noanim; },
    setChromeInsets, setLang, isEs, setGroup, show, toast, clearTimer, iconGear, iconBack, flagSVGs, saveStats: save, isStandalone, applyStandalone, vocabForTopic, parentVocabGroup, letterHintFor, showVocabHelps,
    sprintPool, sprintThinkTime, sprintTiles, sprintDayStreak,
    openLightbox, closeLightbox, isLightboxOpen,
    playAudio, audioUrl, audioFileExists, unlockAudio, preloadAudio, preloadGameAudio, audioTextFor,
    get audio() { return audio; },
    itemRules, matchZoneToItem, altHintText,
    get item_rules() { return itemRules(); },
    version: APP_VERSION, onPairChange, isLegacyPair, get data() { return DATA; },
    renderSettings, renderStart, renderClassic, renderGame, renderVocab, renderGap, renderMemory, renderCredits,
  };
})();
