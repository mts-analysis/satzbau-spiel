/* easy Talk v70 – 📰 Lesen & Verstehen
   Kurze Alltagstexte in der Zielsprache (ML.tgt) mit Fragen in der App-Sprache. Alle 20 Sprachpaare.
   Ablauf: Übersicht (3 Stufen mit Fortschritt und Bestwert) → Text (groß, scrollbar, Wort-Tipps, Vorlesen normal/langsam)
   → Fragen (eine pro Bildschirm, sofortige Rückmeldung) → Auswertung. Falsche Antworten → „Meine Fehler“.
   Daten: js/lesen_data.js (wird erst beim Öffnen geladen, wie die Grammatik).
   Thai hat keine Leerzeichen: Wort-Tipps werden an den Wortgrenzen von ML.segmentThai ausgerichtet.
   Keine Hinweise auf die Lösung: Antworten gemischt (Richtig/Falsch in fester Reihenfolge), auf dem Fragen-Bildschirm Text ohne Tipps. */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const A = () => window.__satzbau || {};
  const ML = () => window.ML || null;
  const LD = () => window.LESEN || null;
  const LANGS5 = ["vi", "th", "es", "de", "en"];
  const srcLang = () => { const s = (ML() && ML().src) || "de"; return LANGS5.indexOf(s) >= 0 ? s : "de"; };
  const tgtLang = () => { const t = (ML() && ML().tgt) || "vi"; return LANGS5.indexOf(t) >= 0 ? t : "vi"; };
  const uiLang = () => { const u = window.I18N && window.I18N.ui; return LANGS5.indexOf(u) >= 0 ? u : srcLang(); };
  const langName = (l) => (ML() && ML().langName) ? ML().langName(l, uiLang()) : l;
  const T = (s) => (window.I18N ? window.I18N.t(s) : s);
  const DATA_URL = "js/lesen_data.js?v=70";
  const LEVELS = ["leicht", "mittel", "schwer"];
  const LV_ICO = { leicht: "🌱", mittel: "🌿", schwer: "🌳" };
  const GENRE_ICO = { speisekarte: "🍜", preisschild: "🏷️", oeffnungszeiten: "🕘", tuerschild: "🚪", busfahrplan: "🚌", sms: "💬",
    einkaufszettel: "🛒", chat: "📱", kleinanzeige: "📌", wegbeschreibung: "🧭", wetter: "🌦️", hotel: "🏨", rezept: "🥣",
    veranstaltung: "🎵", geschichte: "📖", erfahrung: "✍️", email: "✉️", aushang: "📋", termine: "🗓️", dialog: "🗣️" };
  const TITLE = "📰 Lesen & Verstehen";

  /* ---------- Daten laden ---------- */
  let loading = null;
  function loadData() {
    if (LD()) return Promise.resolve(LD());
    if (loading) return loading;
    loading = new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = DATA_URL; s.async = true;
      s.onload = () => (LD() ? res(LD()) : rej(new Error("LESEN fehlt")));
      s.onerror = () => { loading = null; rej(new Error("Laden fehlgeschlagen")); };
      document.head.appendChild(s);
    });
    return loading;
  }
  const textsFor = (lv) => (LD() ? LD().texts.filter((t) => t.target_lang === tgtLang() && (!lv || t.level === lv)) : []);
  const uiTxt = (o) => (o && typeof o === "object") ? (o[uiLang()] || o.de || o.en || "") : String(o == null ? "" : o);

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
  const BEST_KEY = "easytalk_lesen_best_v1";
  function bestAll() { try { return JSON.parse(localStorage.getItem(BEST_KEY) || "{}") || {}; } catch (e) { return {}; } }
  const bestKey = (id) => tgtLang() + ":" + id;
  const bestOf = (id) => bestAll()[bestKey(id)] || null;
  function saveBest(id, ok, total) {
    const b = bestAll(); const k = bestKey(id); const prev = b[k];
    b[k] = { ok: prev ? Math.max(prev.ok, ok) : ok, total, n: ((prev && prev.n) || 0) + 1 };
    try { localStorage.setItem(BEST_KEY, JSON.stringify(b)); } catch (e) {}
    return b[k];
  }
  const doneIn = (lv) => textsFor(lv).filter((t) => bestOf(t.id)).length;

  /* ---------- Wort-Tipps im Text ---------- */
  const reEsc = (s) => s.replace(/[.*+?^$\x7b}()|[\]\\]/g, "\\$&");
  function thaiBounds(line) {
    const B = new Set([0, line.length]);
    if (!(ML() && ML().segmentThai)) return B;
    let pos = 0;
    ML().segmentThai(line).forEach((seg) => {
      const i = line.indexOf(seg, pos);
      if (i < 0) return;
      B.add(i); B.add(i + seg.length); pos = i + seg.length;
    });
    line.replace(/\s+/g, (m, i) => { B.add(i); B.add(i + m.length); return m; });
    return B;
  }
  // → [{s, e, tip}] ohne Überlappung; längere Tipp-Wörter zuerst
  function tipRanges(line, tips, tgt) {
    const taken = new Array(line.length).fill(false);
    const out = [];
    const free = (s, e) => { for (let i = s; i < e; i++) if (taken[i]) return false; return true; };
    const take = (s, e, tip) => { for (let i = s; i < e; i++) taken[i] = true; out.push({ s, e, tip }); };
    const sorted = tips.slice().sort((a, b) => b.word.length - a.word.length);
    if (tgt === "th") {
      const B = thaiBounds(line);
      sorted.forEach((tip) => {
        const occ = []; let i = line.indexOf(tip.word);
        while (i >= 0) { occ.push(i); i = line.indexOf(tip.word, i + 1); }
        const aligned = occ.filter((s) => B.has(s) && B.has(s + tip.word.length));
        (aligned.length ? aligned : occ.slice(0, 1)).forEach((s) => { const e = s + tip.word.length; if (free(s, e)) take(s, e, tip); });
      });
    } else {
      sorted.forEach((tip) => {
        let rx;
        try { rx = new RegExp("(?<![\\p{L}\\p{N}])" + reEsc(tip.word) + "(?![\\p{L}\\p{N}])", "giu"); } catch (e) { return; }
        let m;
        while ((m = rx.exec(line))) { const s = m.index, e = s + m[0].length; if (free(s, e)) take(s, e, tip); if (!m[0].length) rx.lastIndex++; }
      });
    }
    return out.sort((a, b) => a.s - b.s);
  }
  function textHtml(t, withTips) {
    const tgt = t.target_lang;
    return t.text.split("\n").map((line) => {
      if (!line.trim()) return '<div class="ls-line ls-gap"></div>';
      let h = "";
      if (withTips) {
        let p = 0;
        tipRanges(line, t.word_tips || [], tgt).forEach((r) => {
          h += esc(line.slice(p, r.s)) + '<button type="button" class="ls-tip" data-tip="' + esc(r.tip.id) + '">' + esc(line.slice(r.s, r.e)) + "</button>";
          p = r.e;
        });
        h += esc(line.slice(p));
      } else h = esc(line);
      return '<div class="ls-line">' + h + "</div>";
    }).join("");
  }

  /* ---------- Bildschirm ---------- */
  let screen = null;
  function ensure() {
    if (screen) return screen;
    screen = document.getElementById("screen-lesen");
    if (!screen) {
      screen = document.createElement("section");
      screen.className = "screen ext-screen";
      screen.id = "screen-lesen";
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
      '<div class="ext-title"><h2>' + title + "</h2>" + (sub ? '<div class="ext-sub">' + sub + "</div>" : "") + "</div>" +
      '<button type="button" class="icon-btn btn-settings" id="ls-gear" aria-label="Einstellungen">' + gearIco + "</button></div>";
  }
  function wireGear() {
    const g = $("#ls-gear", screen);
    if (g && A().renderSettings) g.addEventListener("click", () => { stopAudio(); A().renderSettings(); });
  }
  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }
  const lvName = (lv) => (LD() ? uiTxt(LD().ui.levels[lv]) : lv);
  const pairSub = () => '<span data-noi18n>' + esc(langName(srcLang()) + " → " + langName(tgtLang())) + "</span>";

  let lvl = "leicht";
  let S = null;

  /* ---------- Übersicht ---------- */
  function open() {
    S = null; stopAudio();
    if (!LD()) {
      showOnly();
      screen.innerHTML = head(esc(TITLE), pairSub(), "ls-back") + '<div class="ext-body"><div class="ext-card"><p class="ext-lead">Lädt …</p></div></div>';
      wireGear();
      $("#ls-back", screen).addEventListener("click", goHome);
      loadData().then(() => renderMenu()).catch(() => {
        screen.innerHTML = head(esc(TITLE), "", "ls-back") + '<div class="ext-body"><div class="ext-card"><p class="ext-lead">Die Texte konnten nicht geladen werden. Bitte prüfe die Internetverbindung.</p></div></div>';
        wireGear();
        $("#ls-back", screen).addEventListener("click", goHome);
      });
      return;
    }
    renderMenu();
  }
  function goHome() { stopAudio(); S = null; if (window.HOME) window.HOME.go("home"); }
  function firstLine(t) { const l = t.text.split("\n").find((x) => x.trim()) || ""; return l.length > 70 ? l.slice(0, 68).trim() + " …" : l; }
  function renderMenu() {
    S = null; stopAudio(); showOnly();
    const tgt = tgtLang();
    const tabs = LEVELS.map((lv) => {
      const n = textsFor(lv).length, d = doneIn(lv);
      return '<button type="button" class="ls-tab' + (lv === lvl ? " on" : "") + '" data-lv="' + lv + '">' +
        '<span class="ico">' + LV_ICO[lv] + '</span><span class="nm" data-noi18n>' + esc(lvName(lv)) + "</span>" +
        '<span class="pg">' + esc(d + " von " + n) + '</span><span class="bar"><i style="width:' + (n ? Math.round(d / n * 100) : 0) + '%"></i></span></button>';
    }).join("");
    const cards = textsFor(lvl).map((t) => {
      const b = bestOf(t.id);
      return '<button type="button" class="ls-card' + (b ? " done" : "") + '" data-id="' + esc(t.id) + '">' +
        '<span class="ls-card-top"><span class="ico">' + (GENRE_ICO[t.genre] || "📄") + '</span><span class="gn" data-noi18n>' + esc(uiTxt(t.genre_name)) + "</span></span>" +
        '<span class="sn" lang="' + tgt + '">' + esc(firstLine(t)) + "</span>" +
        '<span class="bs' + (b ? (b.ok === b.total ? " full" : "") : " new") + '">' + esc(b ? "Bestwert " + b.ok + " / " + b.total : "Neu") + "</span></button>";
    }).join("");
    const next = textsFor(lvl).find((t) => !bestOf(t.id)) || textsFor(lvl)[0];
    screen.innerHTML = head(esc(TITLE), pairSub(), "ls-back") +
      '<div class="ext-body ls-menu-body">' +
      '<p class="ls-intro">' + esc("Lies einen kurzen Alltagstext und beantworte die Fragen dazu.") + "</p>" +
      '<div class="ls-tabs">' + tabs + "</div>" +
      '<div class="ls-cards">' + cards + "</div></div>" +
      '<div class="ext-foot"><button type="button" class="btn btn-cta" id="ls-go"' + (next ? "" : " disabled") + ">" + esc(next && bestOf(next.id) ? "↻ Nochmal lesen" : "▶ Weiterlesen") + "</button></div>";
    wireGear();
    $("#ls-back", screen).addEventListener("click", goHome);
    screen.querySelectorAll("[data-lv]").forEach((b) => b.addEventListener("click", () => { lvl = b.dataset.lv; renderMenu(); }));
    screen.querySelectorAll(".ls-card").forEach((b) => b.addEventListener("click", () => openText(b.dataset.id)));
    const go = $("#ls-go", screen); if (go && next) go.addEventListener("click", () => openText(next.id));
  }

  /* ---------- Text ---------- */
  function openText(id) {
    const t = LD() && LD().texts.find((x) => x.id === id);
    if (!t) return renderMenu();
    lvl = t.level;
    const qs = t.questions.map((q) => ({ q, opts: q.type === "richtig_falsch" ? q.options.slice() : shuffle(q.options) }));
    S = { t, qs, i: 0, ok: 0, wrong: [], picked: null, tipId: null, peek: false };
    renderText();
  }
  function lvlSub(t) {
    const list = textsFor(t.level); const k = list.findIndex((x) => x.id === t.id) + 1;
    return '<span data-noi18n>' + esc(lvName(t.level)) + "</span> · <span>" + esc(k + " von " + list.length) + "</span>";
  }
  function tipBarHtml(t, tip) {
    return tip ? '<span class="w" lang="' + t.target_lang + '" data-noi18n>' + esc(tip.word) + '</span><span class="ar">→</span><span class="m" lang="' + uiLang() + '" data-noi18n>' + esc(uiTxt(tip.meaning)) + "</span>"
      : '<span class="hint">' + esc("Tippe auf ein unterstrichenes Wort, um die Bedeutung zu sehen.") + "</span>";
  }
  function renderText() {
    stopAudio(); showOnly();
    const t = S.t, tgt = t.target_lang;
    const tip = S.tipId && t.word_tips.find((w) => w.id === S.tipId);
    screen.innerHTML = head((GENRE_ICO[t.genre] || "📄") + ' <span data-noi18n>' + esc(uiTxt(t.genre_name)) + "</span>", lvlSub(t), "ls-t-back") +
      '<div class="ext-body ls-text-body">' +
      '<div class="ls-audio"><button type="button" class="ext-play-slow" id="ls-play">🔊 Normal</button><button type="button" class="ext-play-slow" id="ls-slow">🐢 Langsam</button></div>' +
      '<div class="ext-card ls-text" lang="' + tgt + '" data-noi18n>' + textHtml(t, true) + "</div>" +
      '<div class="ls-tipbar' + (tip ? " on" : "") + '" aria-live="polite">' + tipBarHtml(t, tip) + "</div></div>" +
      '<div class="ext-foot"><button type="button" class="btn btn-cta" id="ls-toq">' + esc("Zu den Fragen →") + "</button></div>";
    wireGear();
    $("#ls-t-back", screen).addEventListener("click", renderMenu);
    $("#ls-play", screen).addEventListener("click", () => playUrl(t.audio.normal));
    $("#ls-slow", screen).addEventListener("click", () => playUrl(t.audio.slow));
    $("#ls-toq", screen).addEventListener("click", () => { S.i = 0; S.ok = 0; S.wrong = []; S.picked = null; renderQ(); });
    screen.querySelectorAll(".ls-tip").forEach((b) => b.addEventListener("click", () => showTip(b.dataset.tip)));
    if (tip) screen.querySelectorAll('.ls-tip[data-tip="' + tip.id + '"]').forEach((b) => b.classList.add("on"));
  }
  function showTip(id) {
    const t = S.t, tip = t.word_tips.find((w) => w.id === id);
    if (!tip) return;
    S.tipId = id;
    screen.querySelectorAll(".ls-tip").forEach((b) => b.classList.toggle("on", b.dataset.tip === id));
    const bar = $(".ls-tipbar", screen);
    bar.classList.add("on");
    bar.innerHTML = tipBarHtml(t, tip);
  }

  /* ---------- Fragen ---------- */
  function optText(q, o) { return q.type === "wort" ? String(o.text) : uiTxt(o.text); }
  function correctText(q) { const o = q.options.find((x) => x.id === q.correct); return o ? optText(q, o) : ""; }
  function renderQ() {
    showOnly();
    const t = S.t, tgt = t.target_lang, ui = uiLang();
    const cur = S.qs[S.i], q = cur.q, n = S.qs.length;
    const checked = S.picked != null;
    const kicker = q.type === "richtig_falsch" ? "Richtig oder falsch?" : (q.type === "wort" ? "Wortschatz" : "Frage zum Text");
    const prompt = q.type === "richtig_falsch" ? uiTxt(q.statement) : uiTxt(q.question);
    const isWord = q.type === "wort";
    const opts = '<div class="ls-opts' + (isWord ? " words" : (q.type === "richtig_falsch" ? " rf" : "")) + '" lang="' + (isWord ? tgt : ui) + '" data-noi18n>' +
      cur.opts.map((o, idx) => {
        let c = "";
        if (checked) { if (o.id === q.correct) c = " ok"; else if (S.picked === idx) c = " bad"; }
        return '<button type="button" class="ls-opt' + c + '" data-opt="' + idx + '"' + (checked ? " disabled" : "") + ">" + esc(optText(q, o)) + "</button>";
      }).join("") + "</div>";
    let fb = "";
    if (checked) {
      const right = cur.opts[S.picked].id === q.correct;
      fb = '<div class="ext-fb ' + (right ? "ok" : "bad") + ' ls-fb"><div>' + (right ? "✓ " + esc(T("Richtig!")) : "✗ " + esc(T("Leider falsch."))) + "</div>" +
        (right ? "" : '<div class="ls-fb-ans"><span class="k">' + esc(T("Richtige Antwort:")) + '</span> <b lang="' + (isWord ? tgt : ui) + '" data-noi18n>' + esc(correctText(q)) + "</b></div>") + "</div>";
    }
    screen.innerHTML = head((GENRE_ICO[t.genre] || "📄") + ' <span data-noi18n>' + esc(uiTxt(t.genre_name)) + "</span>", esc("Frage " + (S.i + 1) + " von " + n), "ls-q-back") +
      '<div class="ext-body ls-q-body">' +
      '<div class="ext-prog"><i style="width:' + Math.round((S.i / n) * 100) + '%"></i></div>' +
      '<details class="ls-peek"' + (S.peek ? " open" : "") + '><summary>' + esc("📄 Text") + '</summary><div class="ls-text ls-plain" lang="' + tgt + '" data-noi18n>' + textHtml(t, false) + "</div></details>" +
      '<div class="ext-card ls-qcard"><div class="ext-kicker">' + esc(kicker) + "</div>" +
      '<div class="ls-prompt" lang="' + ui + '" data-noi18n>' + esc(prompt) + "</div>" + opts + fb + "</div></div>" +
      '<div class="ext-foot"><button type="button" class="btn btn-cta" id="ls-next"' + (checked ? "" : " disabled") + ">" +
      esc(S.i + 1 < n ? "Weiter →" : "Auswertung") + "</button></div>";
    wireGear();
    $("#ls-q-back", screen).addEventListener("click", renderText);
    const pk = $(".ls-peek", screen); pk.addEventListener("toggle", () => { S.peek = pk.open; });
    screen.querySelectorAll("[data-opt]").forEach((b) => b.addEventListener("click", () => pick(parseInt(b.dataset.opt, 10))));
    $("#ls-next", screen).addEventListener("click", () => {
      if (S.picked == null) return;
      S.picked = null; S.i++;
      if (S.i >= S.qs.length) renderDone(); else renderQ();
    });
  }
  function pick(idx) {
    if (!S || S.picked != null) return;
    const cur = S.qs[S.i], q = cur.q;
    S.picked = idx;
    if (cur.opts[idx].id === q.correct) S.ok++;
    else recordMiss(cur);
    renderQ();
    const fb = $(".ls-fb", screen); if (fb && fb.scrollIntoView) try { fb.scrollIntoView({ block: "nearest" }); } catch (e) {}
  }
  function recordMiss(cur) {
    const q = cur.q, t = S.t;
    S.wrong.push(q);
    if (!window.MEINE_FEHLER) return;
    const prompt = uiTxt(t.genre_name) + ": " + (q.type === "richtig_falsch" ? uiTxt(q.statement) + " – " + T("Richtig oder falsch?") : uiTxt(q.question));
    window.MEINE_FEHLER.recordWrong({
      id: "lesen:" + srcLang() + ">" + tgtLang() + ":" + q.id,
      game: "📰 " + T("Lesen & Verstehen"),
      prompt, answer: correctText(q),
      meaning: q.type === "wort" ? uiTxt(q.meaning) : "",
      options: q.options.map((o) => optText(q, o)),
      audioUrl: t.audio.normal,
    });
  }

  /* ---------- Auswertung ---------- */
  function renderDone() {
    stopAudio(); showOnly();
    const t = S.t, n = S.qs.length, ok = S.ok, tgt = t.target_lang, ui = uiLang();
    const best = saveBest(t.id, ok, n);
    const wrongHtml = S.wrong.length
      ? '<div class="ext-card gram-wrong-list"><div class="ext-kicker">Deine Fehler</div>' + S.wrong.map((q) =>
        '<div class="gram-wrong-row"><div class="m" lang="' + ui + '" data-noi18n>' + esc(q.type === "richtig_falsch" ? uiTxt(q.statement) : uiTxt(q.question)) + "</div>" +
        '<div class="s" lang="' + (q.type === "wort" ? tgt : ui) + '" data-noi18n>✓ ' + esc(correctText(q)) + "</div></div>").join("") + "</div>"
      : "";
    const list = textsFor(t.level);
    const k = list.findIndex((x) => x.id === t.id);
    const next = list.slice(k + 1).find((x) => !bestOf(x.id)) || list.slice(0, k).find((x) => !bestOf(x.id)) || list[(k + 1) % list.length];
    screen.innerHTML = head(esc(TITLE), '<span data-noi18n>' + esc(uiTxt(t.genre_name)) + "</span> · <span>" + esc("Auswertung") + "</span>", "ls-d-back") +
      '<div class="ext-body ls-done-body"><div class="ext-card ext-done">' +
      '<div class="ico">' + (ok === n ? "🎉" : "📰") + "</div>" +
      '<div class="score">' + ok + " / " + n + "</div>" +
      '<div class="gram-done-best">' + esc("Bestwert " + best.ok + " / " + best.total) + "</div>" +
      '<p class="ext-lead">' + esc(ok === n ? "Super – alles richtig!" : "Fehler wurden unter „Meine Fehler“ gespeichert.") + "</p>" +
      "</div>" + wrongHtml + "</div>" +
      '<div class="ext-foot"><button type="button" class="btn btn-ghost" id="ls-d-list">' + esc("Alle Texte") + '</button>' +
      '<button type="button" class="btn btn-cta" id="ls-d-next">' + esc("Nächster Text →") + "</button></div>";
    wireGear();
    $("#ls-d-back", screen).addEventListener("click", renderMenu);
    $("#ls-d-list", screen).addEventListener("click", renderMenu);
    $("#ls-d-next", screen).addEventListener("click", () => openText(next.id));
  }

  window.LESEN_UI = {
    open, loadData, renderMenu, openText, renderText, renderQ, renderDone, pick, showTip, tipRanges, textHtml,
    state: () => S, textsFor,
    homeStatus() {
      if (!LD()) return "20 Texte · 3 Stufen";
      const d = LEVELS.reduce((s, lv) => s + doneIn(lv), 0);
      return d ? d + " von " + textsFor().length + " gelesen" : textsFor().length + " Texte · 3 Stufen";
    },
  };
})();
