/* easy Talk v61 – Hördiktat (Feature 2)
   Nutzt vorhandene Satz-MP3s in allen 5 Zielsprachen (vi, th, es, de, en).
   - Normal & Langsam abspielbar (iOS-sicheres einzelnes Audio-Element)
   - Wort-für-Wort-Vergleich nach dem Prüfen
   - Vietnamesisch: fehlende/falsche Tonzeichen extra markiert („richtig, nur Ton fehlt“)
   - Akzeptierte Alternativen aus ITEM_RULES → „Auch richtig! Gemeint war: …“
   - Zeigt Ausgangssprache (Bedeutung) nach dem Prüfen */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const A = () => window.__satzbau || {};
  const ML = () => window.ML || null;
  const tgtLang = () => (ML() && ML().tgt) || "vi";

  // iOS-sicheres Audio-Element
  let player = null;
  function playUrl(url, rate) {
    if (!url) return;
    try {
      if (!player) { player = new Audio(); player.playsInline = true; player.preload = "auto"; }
      player.pause();
      if (player.getAttribute("src") !== url) player.setAttribute("src", url);
      player.playbackRate = rate || 1.0;
      player.currentTime = 0;
      const p = player.play();
      if (p && p.catch) p.catch(() => {});
    } catch (e) {}
  }

  function stripPunct(s) {
    return String(s || "").normalize("NFC")
      .replace(/[¿¡?!.…,;:«»„“"'`()—–-]/g, " ")
      .replace(/s+/g, " ")
      .trim();
  }
  function normFull(s) {
    return stripPunct(s).toLowerCase();
  }
  // Entfernt nur vietnamesische Ton- und Vokalzeichen für den Ton-Vergleich
  function stripViDiacritics(s) {
    return normFull(s)
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/đ/g, "d")
      .normalize("NFC");
  }
  function splitWords(s, tgt) {
    const clean = stripPunct(s);
    if (!clean) return [];
    if (tgt === "th" && ML() && ML().segmentThai && clean.indexOf(" ") < 0) {
      return ML().segmentThai(clean).filter(Boolean);
    }
    return clean.split(" ").filter(Boolean);
  }

  // LCS-Wortvergleich
  function wordDiff(typedStr, targetStr, tgt) {
    const a = splitWords(typedStr, tgt);
    const b = splitWords(targetStr, tgt);
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    const eq = (x, y) => {
      if (x.toLowerCase() === y.toLowerCase()) return 2;
      if (tgt === "vi" && stripViDiacritics(x) === stripViDiacritics(y)) return 1;
      return 0;
    };
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        const sc = eq(a[i], b[j]);
        if (sc > 0) dp[i][j] = dp[i + 1][j + 1] + sc;
        else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    const tokens = [];
    let i = 0, j = 0;
    while (j < n) {
      if (i < m && eq(a[i], b[j]) > 0 && dp[i][j] === dp[i + 1][j + 1] + eq(a[i], b[j])) {
        const sc = eq(a[i], b[j]);
        tokens.push({ kind: sc === 2 ? "ok" : "tone", exp: b[j], got: a[i] });
        i++; j++;
      } else if (i < m && dp[i + 1][j] >= dp[i][j + 1]) {
        // überschüssiges Wort im Tipp überspringen
        i++;
      } else {
        // fehlendes oder falsches Wort an Position j
        const gotW = (i < m && (j + 1 >= n || dp[i + 1][j + 1] >= dp[i][j + 1])) ? a[i++] : "";
        tokens.push({ kind: "bad", exp: b[j], got: gotW });
        j++;
      }
    }
    return tokens;
  }

  function germanOf(id) {
    const d = window.SATZBAU_DATA;
    if (!d) return "";
    const all = [].concat(d.sentences || [], d.buildSentences || [], d.photoSentences || [], d.sprintSentences || []);
    const hit = all.find((x) => x && x.id === id && x.de);
    return hit ? String(hit.de).trim() : "";
  }
  function sentencePool() {
    const a = A();
    const d = a.data || (ML() && ML().dataFor ? ML().dataFor() : null) || window.SATZBAU_DATA;
    const list = (d && d.sentences) || [];
    const out = [];
    const seen = new Set();
    list.forEach((s) => {
      if (!s || !s.id || seen.has(s.id)) return;
      const text = (s.vi || s.es || "").trim();
      if (!text || text.length > 70) return;
      const normalUrl = a.audioUrl ? a.audioUrl(s.id, "normal") : "";
      if (!normalUrl) return;
      // v66: vorhandener Satzfilter – Hinweise/Merksätze statt Übersetzungen (z. B. „Passt in jede Einladung!“) nie im Hördiktat.
      // Nur „meta“/„mismatch“: „chunk“ würde echte Kurzantworten wie „Einmal im Jahr.“ entfernen.
      const F = window.SATZBAU_SENTENCE_FILTER;
      if (F && F.rejectReason) {
        let why = "";
        try { why = F.rejectReason(s); } catch (e) { why = ""; }
        if (why === "meta" || why === "mismatch") return;
        // Andere Ausgangssprachen: deutscher Text desselben Satzes prüfen (Tipps gibt es nur bei VN-Sätzen).
        const deTxt = germanOf(s.id);
        if (deTxt && ((s.vi || s.es || "").trim() === text)) {
          try { why = F.rejectReason({ vi: text, de: deTxt }); } catch (e) { why = ""; }
          if (why === "meta" || why === "mismatch") return;
        }
      }
      const slowUrl = a.audioUrl ? a.audioUrl(s.id, "slow") : "";
      seen.add(s.id);
      out.push({
        id: s.id,
        text,
        meaning: (s.de || "").trim(),
        normalUrl,
        slowUrl: slowUrl && slowUrl !== normalUrl ? slowUrl : "",
        raw: s,
      });
    });
    // Kurze bis mittlere Sätze bevorzugen
    out.sort((x, y) => x.text.length - y.text.length);
    return out;
  }

  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }

  let screen = null;
  function ensure() {
    if (screen) return screen;
    screen = document.getElementById("screen-diktat");
    if (!screen) {
      screen = document.createElement("section");
      screen.className = "screen ext-screen";
      screen.id = "screen-diktat";
      document.getElementById("app").appendChild(screen);
    }
    return screen;
  }
  function showOnly() {
    ensure();
    document.querySelectorAll("#app .screen").forEach((s) => s.classList.remove("on"));
    screen.classList.add("on");
  }
  const TITLE = () => { const u = (window.I18N && window.I18N.ui) || 'de'; const t = {"de": "✍️ Hördiktat", "vi": "✍️ Nghe viết chính tả", "th": "✍️ เขียนตามคำบอก", "es": "✍️ Dictado", "en": "✍️ Dictation"}; return t[u] || t.de; };
  function stopAudio() { try { if (player) { player.pause(); player.currentTime = 0; } } catch (e) {} }
  function head(title, sub, backId) {
    const backIco = A().iconBack ? A().iconBack() : "←";
    const gearIco = A().iconGear ? A().iconGear() : "⚙";
    return '<div class="ext-head">' +
      '<button type="button" class="icon-btn" id="' + backId + '" aria-label="Zurück">' + backIco + "</button>" +
      '<div class="ext-title"><h2>' + esc(title) + "</h2>" + (sub ? '<div class="ext-sub">' + esc(sub) + "</div>" : "") + "</div>" +
      '<button type="button" class="icon-btn btn-settings" id="hd-gear" aria-label="Einstellungen">' + gearIco + "</button></div>";
  }
  function wireGear() {
    const g = $("#hd-gear", screen);
    if (g && A().renderSettings) g.addEventListener("click", () => A().renderSettings());
  }

  let S = null;

  function open() {
    S = null;
    showOnly();
    const pool = sentencePool();
    const tgt = tgtLang();
    const lName = ML() && ML().langName ? ML().langName(tgt, "de") : tgt;
    if (!pool.length) {
      screen.innerHTML = head(TITLE(), lName, "hd-back") +
        '<div class="ext-body"><div class="ext-card ext-done"><div class="ico">✍️</div><h3>Keine Satz-Audios verfügbar</h3>' +
        '<p class="ext-lead">Für diese Sprache wurden keine Satz-Aufnahmen gefunden.</p></div></div>' +
        '<div class="ext-foot"><button type="button" class="btn btn-cta" id="hd-home">Zur Startseite</button></div>';
      wireGear();
      $("#hd-back", screen).addEventListener("click", () => { stopAudio(); if (window.HOME) window.HOME.go("home"); });
      $("#hd-home", screen).addEventListener("click", () => { stopAudio(); if (window.HOME) window.HOME.go("home"); });
      return;
    }

    screen.innerHTML = head(TITLE(), lName + " · " + pool.length + " Sätze", "hd-back") +
      '<div class="ext-body"><div class="ext-card">' +
      '<div class="ext-kicker">Hören & Schreiben</div>' +
      '<div class="ext-prompt">Höre einen kurzen Satz und schreibe ihn auf.</div>' +
      '<p class="ext-lead">Nach dem Prüfen siehst du Wort für Wort, was passt.' +
      (tgt === "vi" ? " Fehlende Tonzeichen werden extra markiert („richtig, nur Ton fehlt“)." : "") +
      " Satzzeichen sowie Groß- und Kleinschreibung zählen nicht als Fehler.</p>" +
      "</div></div>" +
      '<div class="ext-foot"><button type="button" class="btn btn-cta" id="hd-start">Start · 8 Sätze</button></div>';
    wireGear();
    $("#hd-back", screen).addEventListener("click", () => { stopAudio(); if (window.HOME) window.HOME.go("home"); });
    $("#hd-start", screen).addEventListener("click", () => {
      const shortPool = pool.slice(0, Math.max(16, Math.ceil(pool.length * 0.6)));
      const queue = shuffle(shortPool).slice(0, Math.min(8, shortPool.length));
      S = { tgt, queue, i: 0, ok: 0, typed: "", result: null };
      playUrl(queue[0].normalUrl, 1.0);
      renderQuestion();
    });
  }

  function evaluate(item, typed, tgt) {
    const gotNorm = normFull(typed);
    const expNorm = normFull(item.text);
    const ir = window.ITEM_RULES;
    const alts = ir && ir.acceptedList ? ir.acceptedList(item.raw) : [item.text];

    if (gotNorm && gotNorm === expNorm) {
      return { status: "ok", alt: false, tokens: wordDiff(typed, item.text, tgt) };
    }
    for (let i = 0; i < alts.length; i++) {
      if (gotNorm && normFull(alts[i]) === gotNorm) {
        return { status: "ok", alt: true, altText: alts[i], tokens: wordDiff(typed, alts[i], tgt) };
      }
    }
    const tokens = wordDiff(typed, item.text, tgt);
    const hasBad = tokens.some((t) => t.kind === "bad");
    const hasTone = tokens.some((t) => t.kind === "tone");
    if (!hasBad && hasTone && tokens.length > 0) {
      return { status: "tone", alt: false, tokens };
    }
    return { status: "bad", alt: false, tokens };
  }

  function renderQuestion() {
    if (!S || S.i >= S.queue.length) return renderDone();
    showOnly();
    const it = S.queue[S.i];
    const pct = Math.round((S.i / S.queue.length) * 100);
    const res = S.result;

    let fbHtml = "";
    if (res) {
      const diffHtml = '<div class="hd-diff">' + res.tokens.map((tk) => {
        if (tk.kind === "ok") return '<span class="hd-tok ok" lang="' + S.tgt + '">' + esc(tk.exp) + "</span>";
        if (tk.kind === "tone") return '<span class="hd-tok tone" lang="' + S.tgt + '">' + esc(tk.exp) + '<small>richtig, nur Ton fehlt</small></span>';
        return '<span class="hd-tok bad" lang="' + S.tgt + '">' + esc(tk.exp) + (tk.got ? '<small>getippt: ' + esc(tk.got) + "</small>" : "<small>fehlt</small>") + "</span>";
      }).join("") + "</div>";

      const titleTxt = res.status === "ok"
        ? (res.alt ? "✓ Auch richtig! Gemeint war:" : "✓ Perfekt geschrieben!")
        : (res.status === "tone" ? "⚠️ Fast richtig – nur Tonzeichen fehlen!" : "✗ Noch nicht ganz:");

      fbHtml = '<div class="ext-fb ' + res.status + '">' +
        '<div>' + esc(titleTxt) + "</div>" +
        diffHtml +
        '<div class="big-ans" lang="' + S.tgt + '">' + esc(it.text) + "</div>" +
        (it.meaning ? '<div class="mean">' + esc(it.meaning) + "</div>" : "") +
        "</div>";
    }

    screen.innerHTML = head(TITLE(), (S.i + 1) + " / " + S.queue.length, "hd-q-back") +
      '<div class="ext-body">' +
      '<div class="ext-prog"><div class="bar"><i style="width:' + pct + '%"></i></div><span class="cnt">' + (S.i + 1) + " / " + S.queue.length + "</span></div>" +
      '<div class="ext-card">' +
      '<div class="ext-kicker">Höre zu und tippe den Satz</div>' +
      '<div class="ext-audio-row">' +
      '<button type="button" class="ext-play-big" id="hd-play">🔊 Anhören</button>' +
      '<button type="button" class="ext-play-slow" id="hd-slow">🐢 Langsam</button>' +
      "</div>" +
      '<textarea class="hd-input" id="hd-input" rows="2" placeholder="Hier tippen…" lang="' + S.tgt + '" autocorrect="off" autocapitalize="off" autocomplete="off" spellcheck="false"' + (res ? " readonly" : "") + ">" + esc(S.typed) + "</textarea>" +
      fbHtml + "</div></div>" +
      '<div class="ext-foot">' +
      (res
        ? '<button type="button" class="btn btn-cta" id="hd-next">Weiter →</button>'
        : '<button type="button" class="btn btn-ghost" id="hd-skip">Lösung</button><button type="button" class="btn btn-cta" id="hd-check">Prüfen</button>') +
      "</div>";
    wireGear();
    $("#hd-q-back", screen).addEventListener("click", () => { stopAudio(); (open)(); });
    $("#hd-play", screen).addEventListener("click", () => playUrl(it.normalUrl, 1.0));
    $("#hd-slow", screen).addEventListener("click", () => {
      if (it.slowUrl) playUrl(it.slowUrl, 1.0);
      else playUrl(it.normalUrl, 0.78);
    });
    const inp = $("#hd-input", screen);
    if (inp && !res) {
      inp.addEventListener("input", () => { S.typed = inp.value; });
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); const b = $("#hd-check", screen); if (b) b.click(); }
      });
    }
    const doCheck = (forceEmpty) => {
      const val = forceEmpty ? "" : (inp ? inp.value : S.typed);
      S.typed = val;
      const r = evaluate(it, val, S.tgt);
      S.result = r;
      if (r.status === "ok") {
        S.ok++;
      } else if (window.MEINE_FEHLER) {
        window.MEINE_FEHLER.recordWrong({
          id: "hd:" + S.tgt + ":" + it.id,
          game: "✍️ Hördiktat",
          prompt: it.meaning || "Höre den Satz und bilde ihn",
          answer: it.text,
          meaning: it.meaning,
          audioUrl: it.normalUrl,
        });
      }
      renderQuestion();
    };
    const ck = $("#hd-check", screen);
    if (ck) ck.addEventListener("click", () => doCheck(false));
    const sk = $("#hd-skip", screen);
    if (sk) sk.addEventListener("click", () => doCheck(true));
    const nx = $("#hd-next", screen);
    if (nx) nx.addEventListener("click", () => {
      S.i++;
      S.typed = "";
      S.result = null;
      if (S.i < S.queue.length) playUrl(S.queue[S.i].normalUrl, 1.0);
      renderQuestion();
    });
  }

  function renderDone() {
    showOnly();
    const ok = S ? S.ok : 0;
    const total = S ? S.queue.length : 8;
    screen.innerHTML = head(TITLE(), "Runde fertig", "hd-d-back") +
      '<div class="ext-body"><div class="ext-card ext-done">' +
      '<div class="ico">' + (ok >= total - 1 ? "🎉" : "✍️") + "</div>" +
      '<div class="score">' + ok + " / " + total + "</div>" +
      '<p class="ext-lead">' + (ok === total ? "Alles fehlerfrei geschrieben!" : "Sätze mit Fehlern findest du jetzt unter „Meine Fehler“.") + "</p></div></div>" +
      '<div class="ext-foot"><button type="button" class="btn btn-ghost" id="hd-again">Nochmal</button><button type="button" class="btn btn-cta" id="hd-home">Startseite</button></div>';
    wireGear();
    $("#hd-d-back", screen).addEventListener("click", () => { stopAudio(); (open)(); });
    $("#hd-again", screen).addEventListener("click", open);
    $("#hd-home", screen).addEventListener("click", () => { stopAudio(); if (window.HOME) window.HOME.go("home"); });
  }

  window.HOERDIKTAT = { open };
})();
