/* easy Talk v72 – Chat mit Abzweig (im Dialog-Rollenspiel)
   4 Szenen (Grab-Fahrt, Restaurant, Markt, Apotheke) als Chat im Zalo-Stil mit Abzweigungen:
   jede Antwort führt zu einer anderen Reaktion, jede Szene hat mehrere Enden mit 1–3 Sternen.
   Antworten wählen oder tippen; getippte Alternativen: „Auch richtig! Gemeint war: …“.
   Falsch getippte Antworten landen in „Meine Fehler“. Alle Zielsprachen (vi, th, es, de, en),
   Übersetzung in der Ausgangssprache. Partner-Audio: audio/dlg/chat/<zielsprache>/. */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const A = () => window.__satzbau || {};
  const ML = () => window.ML || null;
  const srcLang = () => (ML() && ML().src) || "de";
  const tgtLang = () => (ML() && ML().tgt) || "vi";
  const LANGS5 = ["vi", "th", "es", "de", "en"];
  const tl = () => { const t = tgtLang(); return LANGS5.indexOf(t) >= 0 ? t : "vi"; };
  const langName = (l) => (ML() && ML().langName) ? ML().langName(l, srcLang()) : l;
  const DATA = () => window.CHAT_ABZWEIG || { scenes: [] };

  // Übersetzung in der Ausgangssprache; ist die Ausgangssprache die Zielsprache (kommt nicht vor), bleibt der Text.
  function trOf(line) {
    if (!line) return "";
    const s = srcLang();
    if (s === tl()) return "";
    return (line.tr && (line.tr[s] || line.tr.de)) || "";
  }

  /* ---------- Normalisierung wie im Dialog-Rollenspiel ---------- */
  const PUNCT_RX = /[¿¡?!.…,;:«»„“”"'()—–]/g;
  function normAns(s, tgt) {
    let x = String(s || "").normalize("NFC").replace(PUNCT_RX, " ").toLocaleLowerCase(tgt).replace(/[’]/g, "'");
    x = x.replace(/\s+/g, " ").trim();
    if (tgt === "th") x = x.replace(/\s+/g, "");
    return x;
  }
  const stripVi = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").normalize("NFC");
  // Vergleicht die getippte Antwort mit allen Möglichkeiten dieses Wechsels.
  function judgeTyped(given, choices, tgt) {
    const g = normAns(given, tgt);
    if (!g) return { kind: "empty" };
    for (let i = 0; i < choices.length; i++) if (normAns(choices[i].t, tgt) === g) return { kind: "ok", idx: i };
    for (let i = 0; i < choices.length; i++) if ((choices[i].alts || []).some((x) => normAns(x, tgt) === g)) return { kind: "alt", idx: i };
    if (tgt === "vi") {
      const gs = stripVi(g);
      for (let i = 0; i < choices.length; i++) {
        if (stripVi(normAns(choices[i].t, tgt)) === gs || (choices[i].alts || []).some((x) => stripVi(normAns(x, tgt)) === gs)) return { kind: "bad", tone: true };
      }
    }
    return { kind: "bad" };
  }
  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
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

  /* ---------- Bildschirm: eigener Screen, damit das bestehende Rollenspiel unverändert bleibt ---------- */
  let screen = null;
  function ensure() {
    if (screen) return screen;
    screen = document.getElementById("screen-chat");
    if (!screen) {
      screen = document.createElement("section");
      screen.className = "screen ext-screen";
      screen.id = "screen-chat";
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
      '<div class="ext-title"><h2>' + esc(title) + "</h2>" + (sub ? '<div class="ext-sub">' + esc(sub) + "</div>" : "") + "</div>" +
      '<button type="button" class="icon-btn btn-settings" id="ch-gear" aria-label="Einstellungen">' + gearIco + "</button></div>";
  }
  function wireGear() {
    const g = $("#ch-gear", screen);
    if (g && A().renderSettings) g.addEventListener("click", () => A().renderSettings());
  }
  const backToDialog = () => { stopAudio(); clearTimers(); if (window.DIALOG_ROLLENSPIEL) window.DIALOG_ROLLENSPIEL.open(); else if (window.HOME) window.HOME.go("home"); };

  /* ---------- Bestwerte (Sterne je Szene) ---------- */
  const BEST_KEY = "easytalk_chat_best_v1";
  function bestAll() { try { return JSON.parse(localStorage.getItem(BEST_KEY) || "{}") || {}; } catch (e) { return {}; } }
  function bestOf(tgt, id) { return bestAll()[tgt + ":" + id] || 0; }
  function saveBest(tgt, id, stars) {
    const b = bestAll(); const k = tgt + ":" + id;
    if (!b[k] || stars > b[k]) { b[k] = stars; try { localStorage.setItem(BEST_KEY, JSON.stringify(b)); } catch (e) {} }
  }
  const starsTxt = (n) => "★★★".slice(0, n) + "☆☆☆".slice(0, 3 - n);

  let S = null;
  let timers = [];
  function later(fn, ms) { const id = setTimeout(fn, ms); timers.push(id); return id; }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }

  function labelOf(lb) {
    if (!lb) return "";
    const s = srcLang();
    if (s === S.tgt) return lb.t;
    return (lb.tr && (lb.tr[s] || lb.tr.de)) || lb.t;
  }
  const tr = (x) => (window.I18N && window.I18N.t) ? window.I18N.t(x) : x;
  const sceneTitle = (sc) => sc.title[srcLang()] || sc.title.de;
  const sceneRole = (sc) => sc.role[srcLang()] || sc.role.de;
  const nodesOf = (sc, tgt) => sc.byTgt[tgt] || sc.byTgt.vi;

  /* ---------- Szenenauswahl ---------- */
  function renderMenu() {
    S = null;
    clearTimers();
    showOnly();
    const tgt = tl();
    const scenes = DATA().scenes;
    screen.innerHTML = head("💬 Chat mit Abzweig", scenes.length + " Szenen · " + langName(tgt), "ch-back") +
      '<div class="ext-body ch-menu-body">' +
      '<div class="ext-card ch-intro"><div class="ext-kicker">Chat mit Abzweig</div>' +
      '<div class="ext-prompt">Jede Antwort führt das Gespräch anders weiter.</div>' +
      '<p class="ext-lead">Wähle eine Antwort oder tippe sie selbst. Am Ende siehst du, welches Ende du erreicht hast, und kannst einen anderen Weg probieren.</p></div>' +
      '<div class="ch-scene-grid">' + scenes.map((sc) => {
        const best = bestOf(tgt, sc.id);
        return '<button type="button" class="dlg-card ch-scene" data-ch-scene="' + sc.id + '">' +
          '<span class="ico">' + sc.ico + "</span><h3>" + esc(sceneTitle(sc)) + "</h3>" +
          '<span class="meta">' + esc(sceneRole(sc)) + ' · <b class="new">Neu</b></span>' +
          (best ? '<span class="best" aria-label="' + best + ' Sterne">' + starsTxt(best) + "</span>" : "") +
          "</button>";
      }).join("") + "</div>" +
      "</div>" +
      '<div class="ext-foot"><button type="button" class="btn btn-ghost" id="ch-to-dialog">Alle Dialoge</button></div>';
    wireGear();
    $("#ch-back", screen).addEventListener("click", backToDialog);
    $("#ch-to-dialog", screen).addEventListener("click", backToDialog);
    screen.querySelectorAll("[data-ch-scene]").forEach((b) => b.addEventListener("click", () => startScene(b.dataset.chScene)));
  }

  function startScene(id) {
    const tgt = tl();
    const sc = DATA().scenes.find((x) => x.id === id);
    if (!sc) return;
    clearTimers();
    S = { tgt, sc, nodes: nodesOf(sc, tgt), node: sc.start, log: [], phase: "choose", order: null, typed: "", fb: null,
      turn: 0, wrongTries: 0, path: [], showTr: false, run: 0 };
    const n = S.nodes[S.node];
    S.log.push({ who: "p", line: n.p, id: S.node });
    renderChat();
    playUrl(n.p.aud);
  }

  /* ---------- Chat ---------- */
  function bubbleHtml(m, idx) {
    const sc = S.sc;
    const tr = trOf(m.line);
    const trHtml = tr ? (S.showTr || m.who === "l" || S.phase === "end"
      ? '<div class="de">' + esc(tr) + "</div>"
      : '<button type="button" class="dlg-hint-btn ch-tr-btn" data-ch-tr="' + idx + '">Übersetzung zeigen</button>') : "";
    if (m.who === "p") {
      return '<div class="ch-row p"><div class="ch-avatar" aria-hidden="true">' + sc.ico + '</div><div class="dlg-bubble teacher ch-bubble">' +
        '<div class="who"><span>' + esc(sceneRole(sc)) + '</span><button type="button" class="ch-play" data-ch-play="' + idx + '" aria-label="Anhören">🔊</button></div>' +
        '<div class="txt" lang="' + S.tgt + '">' + esc(m.line.t) + "</div>" + trHtml + "</div></div>";
    }
    return '<div class="ch-row l"><div class="dlg-bubble learner ch-bubble">' +
      '<div class="who"><span>Du</span></div>' +
      '<div class="txt" lang="' + S.tgt + '">' + esc(m.line.t) + "</div>" + (tr ? '<div class="de">' + esc(tr) + "</div>" : "") +
      (m.alt ? '<div class="ch-alt">✓ Auch richtig! Gemeint war: <b lang="' + S.tgt + '">' + esc(m.alt) + "</b></div>" : "") +
      "</div></div>";
  }
  function typingHtml() {
    return '<div class="ch-row p ch-typing-row"><div class="ch-avatar" aria-hidden="true">' + S.sc.ico + '</div>' +
      '<div class="dlg-bubble teacher ch-bubble ch-typing" aria-label="schreibt …"><span></span><span></span><span></span></div></div>';
  }

  function optionsHtml() {
    const n = S.nodes[S.node];
    if (!n.c) return "";
    if (!S.order) S.order = shuffle(n.c.map((c, i) => i));
    return '<div class="ch-opts" role="group" aria-label="Deine Antwort">' + S.order.map((i) => {
      const c = n.c[i];
      return '<button type="button" class="dlg-opt ch-opt" data-ch-opt="' + i + '"><span lang="' + S.tgt + '">' + esc(c.t) + "</span>" +
        (S.showTr && trOf(c) ? '<small class="ch-opt-tr">' + esc(trOf(c)) + "</small>" : "") + "</button>";
    }).join("") + "</div>";
  }

  function fbHtml() {
    if (!S.fb) return "";
    const f = S.fb;
    if (f.kind === "bad") {
      return '<div class="ext-fb bad ch-fb"><div>' + (f.tone ? "✗ Fast – achte auf die Tonzeichen." : "✗ Das passt zu keiner der Antworten.") + "</div>" +
        '<div class="mean">Gespeichert unter „Meine Fehler“.</div></div>';
    }
    return "";
  }

  function endHtml() {
    const n = S.nodes[S.node];
    const best = bestOf(S.tgt, S.sc.id);
    return '<div class="ext-card ch-end" id="ch-end">' +
      '<div class="ext-kicker">Gespräch beendet</div>' +
      '<div class="ch-stars" aria-label="' + n.stars + ' von 3 Sternen">' + [1, 2, 3].map((k) => '<span class="' + (k <= n.stars ? "on" : "") + '">★</span>').join("") + "</div>" +
      '<div class="ch-end-label">' + esc(labelOf(n.label)) + "</div>" +
      '<div class="ch-end-meta">' + S.turn + " Wechsel" + (best ? " · " + tr("Beste:") + " " + starsTxt(best) : "") + "</div>" +
      '<p class="ext-lead">Mit „Nochmal“ kannst du einen anderen Weg probieren.</p></div>';
  }

  function renderChat(keepTyped) {
    if (!S) return renderMenu();
    showOnly();
    const sc = S.sc;
    const typed = keepTyped ? S.typed : (S.phase === "choose" ? S.typed : "");
    const logHtml = S.log.map((m, i) => bubbleHtml(m, i)).join("") + (S.phase === "typing" ? typingHtml() : "");
    let body = '<div class="ch-log" id="ch-log">' + logHtml + "</div>";
    if (S.phase === "choose") body += fbHtml() + optionsHtml();
    if (S.phase === "end") body += endHtml();
    let foot;
    if (S.phase === "end") {
      foot = '<button type="button" class="btn btn-ghost" id="ch-scenes">Alle Szenen</button><button type="button" class="btn btn-cta" id="ch-again">↻ Nochmal</button>';
    } else {
      const dis = S.phase !== "choose";
      foot = '<button type="button" class="btn btn-ghost ch-tr-toggle' + (S.showTr ? " on" : "") + '" id="ch-tr-all" aria-label="Übersetzung" aria-pressed="' + S.showTr + '">🌐</button>' +
        '<input type="text" class="dlg-type ch-input" id="ch-type" lang="' + S.tgt + '" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="send" placeholder="Antwort tippen …" value="' + esc(typed) + '"' + (dis ? " disabled" : "") + ">" +
        '<button type="button" class="btn btn-cta ch-send" id="ch-send" aria-label="Senden"' + (dis ? " disabled" : "") + ">➤</button>";
    }
    screen.innerHTML = head(sc.ico + " " + sceneTitle(sc), esc(sceneRole(sc)) + " · " + langName(S.tgt), "ch-c-back") +
      '<div class="ext-body ch-body" id="ch-body">' + body + "</div>" +
      '<div class="ext-foot ch-foot">' + foot + "</div>";
    wireGear();
    $("#ch-c-back", screen).addEventListener("click", () => { stopAudio(); clearTimers(); renderMenu(); });
    screen.querySelectorAll("[data-ch-play]").forEach((b) => b.addEventListener("click", () => playUrl(S.log[+b.dataset.chPlay].line.aud)));
    screen.querySelectorAll("[data-ch-tr]").forEach((b) => b.addEventListener("click", () => { S.showTr = true; renderChat(true); }));
    const ta = $("#ch-tr-all", screen);
    if (ta) ta.addEventListener("click", () => { S.showTr = !S.showTr; renderChat(true); });
    screen.querySelectorAll("[data-ch-opt]").forEach((b) => b.addEventListener("click", () => {
      if (S.phase !== "choose") return;
      choose(+b.dataset.chOpt, null);
    }));
    const inp = $("#ch-type", screen);
    if (inp) {
      inp.addEventListener("input", () => { S.typed = inp.value; });
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); submitTyped(); } });
    }
    const sb = $("#ch-send", screen);
    if (sb) sb.addEventListener("click", submitTyped);
    const ag = $("#ch-again", screen);
    if (ag) ag.addEventListener("click", () => startScene(S.sc.id));
    const ss = $("#ch-scenes", screen);
    if (ss) ss.addEventListener("click", () => { stopAudio(); renderMenu(); });
    scrollDown();
  }

  function scrollDown() {
    const b = $("#ch-body", screen);
    if (!b) return;
    const go = () => { b.scrollTop = b.scrollHeight; };
    go();
    requestAnimationFrame(go);
  }

  function recordMiss(text) {
    if (!window.MEINE_FEHLER) return;
    const n = S.nodes[S.node];
    const p = S.log.filter((m) => m.who === "p").slice(-1)[0];
    const opts = n.c.map((c) => c.t);
    window.MEINE_FEHLER.recordWrong({
      id: "chat:" + S.tgt + ":" + S.sc.id + ":" + S.node,
      game: "💬 Chat · " + sceneTitle(S.sc),
      prompt: n.p.t + (trOf(n.p) ? " (" + trOf(n.p) + ")" : ""),
      answer: opts.join(" / "),
      meaning: n.c.map((c) => trOf(c)).filter(Boolean).join(" / "),
      audioUrl: n.p.aud,
      options: opts.length >= 2 ? opts : null,
    });
  }

  function submitTyped() {
    if (!S || S.phase !== "choose") return;
    const inp = $("#ch-type", screen);
    const val = inp ? inp.value : S.typed;
    const n = S.nodes[S.node];
    const v = judgeTyped(val, n.c, S.tgt);
    if (v.kind === "empty") return;
    if (v.kind === "bad") {
      S.wrongTries++;
      S.fb = v;
      S.typed = val;
      recordMiss(val);
      renderChat(true);
      return;
    }
    choose(v.idx, v.kind === "alt" ? n.c[v.idx].t : null, v.kind === "alt" ? val : null);
  }

  function choose(idx, altOf, typedText) {
    const n = S.nodes[S.node];
    const c = n.c[idx];
    if (!c) return;
    S.fb = null;
    S.typed = "";
    S.turn++;
    S.path.push(S.node + ":" + idx);
    const msg = { who: "l", line: { t: c.t, tr: c.tr } };
    if (altOf) msg.alt = altOf;
    S.log.push(msg);
    S.phase = "typing";
    const run = ++S.run;
    renderChat();
    later(() => {
      if (!S || run !== S.run) return;
      const nx = S.nodes[c.next];
      S.node = c.next;
      S.order = null;
      S.log.push({ who: "p", line: nx.p, id: c.next });
      if (nx.end) {
        S.phase = "end";
        saveBest(S.tgt, S.sc.id, nx.stars);
      } else {
        S.phase = "choose";
      }
      renderChat();
      playUrl(nx.p.aud);
    }, 900);
  }

  /* ---------- Eintrag im Rollenspiel-Menü (Karte wird nach dem Rendern ergänzt) ---------- */
  function injectCard() {
    const dlg = document.getElementById("screen-dialog");
    if (!dlg || !dlg.classList.contains("on")) return;
    const grid = dlg.querySelector(".dlg-grid");
    if (!grid || grid.querySelector("[data-ch-entry]")) return;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "dlg-card is-new ch-entry";
    b.setAttribute("data-ch-entry", "1");
    b.innerHTML = '<span class="ico">💬</span><h3>Chat mit Abzweig</h3><span class="meta">' + DATA().scenes.length + ' Szenen · <b class="new">Neu</b></span>';
    b.addEventListener("click", renderMenu);
    grid.appendChild(b);
    if (window.I18N && window.I18N.sync) window.I18N.sync();
  }
  function watch() {
    const app = document.getElementById("app");
    if (!app) return;
    injectCard();
    new MutationObserver(() => injectCard()).observe(app, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch); else watch();

  window.CHAT_ABZWEIG_UI = { open: renderMenu, start: startScene, judgeTyped, normAns, state: () => S };
})();
