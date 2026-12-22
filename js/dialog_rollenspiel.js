/* easy Talk v61 – Dialog-Rollenspiel (Feature 3)
   3 kurze Alltagsgespräche für Vietnamesisch (Café, Taxi, Bezahlen) mit je 5 Wechseln.
   - Lehrerin spricht (30 neue Google-TTS-MP3s in audio/dlg/), mit optionaler deutscher Übersetzung.
   - Lernender wählt aus 3 Antworten ODER spricht seine Antwort selbst (über window.SPRECHEN.startCustom).
   - Falsche Antworten landen automatisch in „Meine Fehler“. */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const A = () => window.__satzbau || {};
  const ML = () => window.ML || null;
  const srcLang = () => (ML() && ML().src) || "de";
  const tgtLang = () => (ML() && ML().tgt) || "vi";

  /* v62: alle Zielsprachen (vi, th, es, de, en). Übersetzung in der Ausgangssprache (ML.src), Wort für Wort. */
  const LANGS5 = ["vi", "th", "es", "de", "en"];
  const tl = () => { const t = tgtLang(); return LANGS5.indexOf(t) >= 0 ? t : "vi"; };
  const langName = (l) => (ML() && ML().langName) ? ML().langName(l, srcLang()) : l;
  const trOf = (tr, fallbackDe) => { const s = srcLang(); return (tr && (tr[s] || tr.de)) || fallbackDe || ""; };
  function dialogsFor(tgt) {
    if (tgt === "vi") {
      const V = window.DIALOG_TR_VI || {};
      return DIALOGS.map((d) => Object.assign({}, d, { turns: d.turns.map((t, i) => {
        const x = V[d.id] && V[d.id][i];
        return Object.assign({}, t, {
          wrong: t.wrong.map((w) => ({ vi: w })),
          qTr: Object.assign({ de: t.qDe }, x ? x.q : {}),
          aTr: Object.assign({ de: t.aDe }, x ? x.a : {}),
        });
      }) }));
    }
    return ((window.DIALOG_DATA_ML || {})[tgt] || []).map((d) => Object.assign({}, d, {
      title: (DIALOGS.find((x) => x.id === d.id) || {}).title || d.id,
      role: (DIALOGS.find((x) => x.id === d.id) || {}).role || "",
    }));
  }
  const qText = (t) => trOf(t.qTr, t.qDe);
  const aText = (t) => trOf(t.aTr, t.aDe);

  const DIALOGS = [
    {
      id: "cafe",
      ico: "☕",
      title: "Im Café",
      sub: "Eiskaffee bestellen, wenig Zucker, bezahlen (5 Wechsel)",
      role: "Kellnerin",
      turns: [
        {
          q: "Chào anh! Anh uống gì ạ?",
          qDe: "Hallo! Was trinken Sie?",
          qAud: "audio/dlg/dlg-cafe-t1-q.mp3",
          a: "Cho tôi một cốc cà phê sữa đá.",
          aDe: "Geben Sie mir ein Glas Eiskaffee mit Milch.",
          aAud: "audio/dlg/dlg-cafe-t1-a.mp3",
          wrong: ["Nhà vệ sinh ở đâu?", "Tôi không có tiền mặt."],
        },
        {
          q: "Anh có muốn ít đường không?",
          qDe: "Möchten Sie wenig Zucker?",
          qAud: "audio/dlg/dlg-cafe-t2-q.mp3",
          a: "Có, cho tôi ít đường nhé.",
          aDe: "Ja, geben Sie mir bitte wenig Zucker.",
          aAud: "audio/dlg/dlg-cafe-t2-a.mp3",
          wrong: ["Tôi đi sân bay.", "Bây giờ là hai giờ."],
        },
        {
          q: "Cà phê sữa đá của anh đây ạ.",
          qDe: "Hier ist Ihr Eiskaffee mit Milch.",
          qAud: "audio/dlg/dlg-cafe-t3-q.mp3",
          a: "Cảm ơn em! Hết bao nhiêu tiền?",
          aDe: "Danke! Wie viel kostet es insgesamt?",
          aAud: "audio/dlg/dlg-cafe-t3-a.mp3",
          wrong: ["Tôi đến từ Đức.", "Hôm nay trời rất nóng."],
        },
        {
          q: "Của anh hết ba mươi nghìn đồng.",
          qDe: "Für Sie macht es dreißigtausend Dong.",
          qAud: "audio/dlg/dlg-cafe-t4-q.mp3",
          a: "Đây là năm mươi nghìn đồng.",
          aDe: "Hier sind fünfzigtausend Dong.",
          aAud: "audio/dlg/dlg-cafe-t4-a.mp3",
          wrong: ["Tôi muốn một phòng đôi.", "Quán này đóng cửa rồi."],
        },
        {
          q: "Em gửi lại anh hai mươi nghìn. Cảm ơn anh!",
          qDe: "Ich gebe Ihnen zwanzigtausend zurück. Danke!",
          qAud: "audio/dlg/dlg-cafe-t5-q.mp3",
          a: "Cảm ơn em, tạm biệt!",
          aDe: "Danke, auf Wiedersehen!",
          aAud: "audio/dlg/dlg-cafe-t5-a.mp3",
          wrong: ["Cho tôi xem thực đơn.", "Món này cay quá."],
        },
      ],
    },
    {
      id: "taxi",
      ico: "🚕",
      title: "Im Taxi",
      sub: "Ziel nennen, Fahrzeit fragen, anhalten & zahlen (5 Wechsel)",
      role: "Taxifahrerin",
      turns: [
        {
          q: "Chào anh! Anh muốn đi đâu?",
          qDe: "Hallo! Wohin möchten Sie fahren?",
          qAud: "audio/dlg/dlg-taxi-t1-q.mp3",
          a: "Tôi muốn đi đến khách sạn này.",
          aDe: "Ich möchte zu diesem Hotel fahren.",
          aAud: "audio/dlg/dlg-taxi-t1-a.mp3",
          wrong: ["Tôi muốn uống nước lọc.", "Áo này màu xanh."],
        },
        {
          q: "Vâng, tôi biết chỗ đó rồi.",
          qDe: "Ja, ich kenne diesen Ort schon.",
          qAud: "audio/dlg/dlg-taxi-t2-q.mp3",
          a: "Đi mất bao lâu vậy anh?",
          aDe: "Wie lange dauert die Fahrt?",
          aAud: "audio/dlg/dlg-taxi-t2-a.mp3",
          wrong: ["Cái này ăn thế nào?", "Anh có bán trái cây không?"],
        },
        {
          q: "Khoảng mười lăm phút thôi.",
          qDe: "Nur ungefähr fünfzehn Minuten.",
          qAud: "audio/dlg/dlg-taxi-t3-q.mp3",
          a: "Tốt quá! Đến ngã tư thì rẽ phải nhé.",
          aDe: "Sehr gut! An der Kreuzung biegen Sie bitte rechts ab.",
          aAud: "audio/dlg/dlg-taxi-t3-a.mp3",
          wrong: ["Cho tôi thêm một cái thìa.", "Hôm qua tôi đi biển."],
        },
        {
          q: "Đến khách sạn rồi anh ạ.",
          qDe: "Wir sind schon am Hotel angekommen.",
          qAud: "audio/dlg/dlg-taxi-t4-q.mp3",
          a: "Dừng ở đây được rồi. Hết bao nhiêu tiền?",
          aDe: "Hier anhalten ist gut. Wie viel kostet es insgesamt?",
          aAud: "audio/dlg/dlg-taxi-t4-a.mp3",
          wrong: ["Tôi cần mua vé tàu.", "Khách sạn có bể bơi không?"],
        },
        {
          q: "Hết một trăm hai mươi nghìn đồng.",
          qDe: "Es macht einhundertzwanzigtausend Dong.",
          qAud: "audio/dlg/dlg-taxi-t5-q.mp3",
          a: "Đây tiền của anh. Cảm ơn anh nhiều!",
          aDe: "Hier ist Ihr Geld. Vielen Dank!",
          aAud: "audio/dlg/dlg-taxi-t5-a.mp3",
          wrong: ["Tôi chưa đói lắm.", "Cho tôi một ly trà đá."],
        },
      ],
    },
    {
      id: "bezahlen",
      ico: "💵",
      title: "Beim Bezahlen",
      sub: "Preis auf dem Markt fragen, bar zahlen & Wechselgeld (5 Wechsel)",
      role: "Verkäuferin",
      turns: [
        {
          q: "Chào anh! Anh muốn mua gì?",
          qDe: "Hallo! Was möchten Sie kaufen?",
          qAud: "audio/dlg/dlg-bezahlen-t1-q.mp3",
          a: "Chị ơi, một cân xoài bao nhiêu tiền?",
          aDe: "Entschuldigung, wie viel kostet ein Kilo Mango?",
          aAud: "audio/dlg/dlg-bezahlen-t1-a.mp3",
          wrong: ["Bệnh viện ở đường nào?", "Tôi bị đau đầu."],
        },
        {
          q: "Một cân xoài bốn mươi nghìn đồng.",
          qDe: "Ein Kilo Mango kostet vierzigtausend Dong.",
          qAud: "audio/dlg/dlg-bezahlen-t2-q.mp3",
          a: "Cho tôi hai cân xoài nhé.",
          aDe: "Geben Sie mir bitte zwei Kilo Mango.",
          aAud: "audio/dlg/dlg-bezahlen-t2-a.mp3",
          wrong: ["Tôi không biết bơi.", "Bây giờ trời đang mưa."],
        },
        {
          q: "Hai cân của anh hết tám mươi nghìn.",
          qDe: "Ihre zwei Kilo kosten achtzigtausend.",
          qAud: "audio/dlg/dlg-bezahlen-t3-q.mp3",
          a: "Tôi trả bằng tiền mặt được không?",
          aDe: "Kann ich bar bezahlen?",
          aAud: "audio/dlg/dlg-bezahlen-t3-a.mp3",
          wrong: ["Phòng này có điều hòa không?", "Ngày mai tôi về nước."],
        },
        {
          q: "Được ạ! Anh gửi tôi tám mươi nghìn.",
          qDe: "Ja! Geben Sie mir achtzigtausend.",
          qAud: "audio/dlg/dlg-bezahlen-t4-q.mp3",
          a: "Tôi chỉ có tờ một trăm nghìn.",
          aDe: "Ich habe nur einen Hunderttausender-Schein.",
          aAud: "audio/dlg/dlg-bezahlen-t4-a.mp3",
          wrong: ["Món phở này rất ngon.", "Tôi muốn thuê xe máy."],
        },
        {
          q: "Không sao, tôi trả lại hai mươi nghìn. Cảm ơn anh!",
          qDe: "Kein Problem, ich gebe zwanzigtausend zurück. Danke!",
          qAud: "audio/dlg/dlg-bezahlen-t5-q.mp3",
          a: "Cảm ơn chị nhiều, chào chị!",
          aDe: "Vielen Dank, auf Wiedersehen!",
          aAud: "audio/dlg/dlg-bezahlen-t5-a.mp3",
          wrong: ["Ở đây có wi-fi không?", "Tôi muốn đặt bàn tối nay."],
        },
      ],
    },
  ];

  // iOS-sicheres einzelnes Audio-Element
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

  let screen = null;
  function ensure() {
    if (screen) return screen;
    screen = document.getElementById("screen-dialog");
    if (!screen) {
      screen = document.createElement("section");
      screen.className = "screen ext-screen";
      screen.id = "screen-dialog";
      document.getElementById("app").appendChild(screen);
    }
    return screen;
  }
  function showOnly() {
    ensure();
    document.querySelectorAll("#app .screen").forEach((s) => s.classList.remove("on"));
    screen.classList.add("on");
  }
  const TITLE = () => { const u = (window.I18N && window.I18N.ui) || 'de'; const t = {"de": "💬 Dialog-Rollenspiel", "vi": "💬 Đóng vai hội thoại", "th": "💬 บทสนทนาสวมบทบาท", "es": "💬 Diálogos", "en": "💬 Dialogues"}; return t[u] || t.de; };
  function stopAudio() { try { if (player) { player.pause(); player.currentTime = 0; } } catch (e) {} }
  function head(title, sub, backId) {
    const backIco = A().iconBack ? A().iconBack() : "←";
    const gearIco = A().iconGear ? A().iconGear() : "⚙";
    return '<div class="ext-head">' +
      '<button type="button" class="icon-btn" id="' + backId + '" aria-label="Zurück">' + backIco + "</button>" +
      '<div class="ext-title"><h2>' + esc(title) + "</h2>" + (sub ? '<div class="ext-sub">' + esc(sub) + "</div>" : "") + "</div>" +
      '<button type="button" class="icon-btn btn-settings" id="dlg-gear" aria-label="Einstellungen">' + gearIco + "</button></div>";
  }
  function wireGear() {
    const g = $("#dlg-gear", screen);
    if (g && A().renderSettings) g.addEventListener("click", () => A().renderSettings());
  }
  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }

  let S = null;

  function renderMenu() {
    S = null;
    showOnly();
    const tgt = tl();
    const list = dialogsFor(tgt);
    const listHtml = '<div class="ext-menu-list">' + list.map((d) =>
      '<button type="button" class="ext-menu-item" data-dlg="' + d.id + '">' +
      '<span class="ico">' + d.ico + "</span>" +
      '<div><h3>' + esc(d.title) + "</h3><p>" + esc((d.sub || "5 Wechsel · Antwort wählen oder selbst sprechen")) + "</p></div></button>"
    ).join("") + "</div>";

    screen.innerHTML = head(TITLE(), "3 Alltagsgespräche · " + langName(tgt), "dlg-back") +
      '<div class="ext-body">' +
      '<div class="ext-card"><div class="ext-kicker">Rollenspiel</div>' +
      '<div class="ext-prompt">Die Lehrerin spricht – du antwortest.</div>' +
      '<p class="ext-lead">Wähle in jedem Wechsel die passende Antwort oder sprich sie über „Selbst sprechen“ laut nach und vergleiche.</p></div>' +
      listHtml + "</div>";
    wireGear();
    $("#dlg-back", screen).addEventListener("click", () => { stopAudio(); if (window.HOME) window.HOME.go("home"); });
    screen.querySelectorAll("[data-dlg]").forEach((b) => b.addEventListener("click", () => {
      const dlg = list.find((x) => x.id === b.dataset.dlg);
      if (!dlg) return;
      S = { tgt, dlg, i: 0, ok: 0, picked: null, checked: false, showHint: false, opts: null, history: [] };
      playUrl(dlg.turns[0].qAud);
      renderTurn();
    }));
  }

  function renderTurn() {
    if (!S || S.i >= S.dlg.turns.length) return renderDone();
    showOnly();
    const dlg = S.dlg;
    const t = dlg.turns[S.i];
    const pct = Math.round((S.i / dlg.turns.length) * 100);
    if (!S.opts) S.opts = shuffle([t.a].concat(t.wrong.map((w) => w[S.tgt] || w.vi)));

    let histHtml = "";
    if (S.history.length) {
      histHtml = S.history.slice(-1).map((h) =>
        '<div class="dlg-bubble learner" style="opacity:.78"><div class="who"><span>Du (vorher)</span></div><div class="txt" lang="' + S.tgt + '">' + esc(h.a) + "</div></div>"
      ).join("");
    }

    const teacherBubble = '<div class="dlg-bubble teacher">' +
      '<div class="who"><span>👩 ' + esc(dlg.role) + '</span><button type="button" class="dlg-hint-btn" id="dlg-play-q">🔊 Anhören</button></div>' +
      '<div class="txt" lang="' + S.tgt + '">' + esc(t.q) + "</div>" +
      (S.showHint || S.checked
        ? '<div class="de">' + esc(qText(t)) + "</div>"
        : '<button type="button" class="dlg-hint-btn" id="dlg-hint">Übersetzung zeigen</button>') +
      "</div>";

    const optsHtml = '<div class="dlg-opts">' + S.opts.map((opt, idx) => {
      let cls = "";
      if (S.checked) {
        if (opt === t.a) cls = " ok";
        else if (S.picked === idx) cls = " bad";
      } else if (S.picked === idx) cls = " sel";
      return '<button type="button" class="dlg-opt' + cls + '" data-dlg-opt="' + idx + '" lang="' + S.tgt + '">' + esc(opt) + "</button>";
    }).join("") + "</div>";

    let fbHtml = "";
    if (S.checked) {
      const right = S.opts[S.picked] === t.a;
      fbHtml = '<div class="ext-fb ' + (right ? "ok" : "bad") + '">' +
        '<div>' + (right ? "✓ Passende Antwort!" : "✗ Im Gespräch passt besser:") + "</div>" +
        '<div class="big-ans" lang="' + S.tgt + '">' + esc(t.a) + "</div>" +
        '<div class="mean">' + esc(aText(t)) + "</div>" +
        '<div class="ext-audio-row" style="justify-content:flex-start;margin-top:4px">' +
        '<button type="button" class="ext-play-slow" id="dlg-play-a" style="min-height:44px;padding:6px 14px">🔊 Antwort hören</button>' +
        (window.SPRECHEN && window.SPRECHEN.startCustom
          ? '<button type="button" class="ext-play-slow" id="dlg-speak-a" style="min-height:44px;padding:6px 14px">🎤 Selbst sprechen</button>'
          : "") +
        "</div></div>";
    }

    screen.innerHTML = head(dlg.ico + " " + dlg.title, "Wechsel " + (S.i + 1) + " / " + dlg.turns.length, "dlg-t-back") +
      '<div class="ext-body">' +
      '<div class="ext-prog"><div class="bar"><i style="width:' + pct + '%"></i></div><span class="cnt">' + (S.i + 1) + " / " + dlg.turns.length + "</span></div>" +
      '<div class="dlg-chat">' + histHtml + teacherBubble + "</div>" +
      '<div class="ext-card"><div class="ext-kicker">Deine Antwort</div>' + optsHtml + fbHtml + "</div></div>" +
      '<div class="ext-foot">' +
      (S.checked
        ? '<button type="button" class="btn btn-cta" id="dlg-next">Weiter →</button>'
        : '<button type="button" class="btn btn-cta" id="dlg-check"' + (S.picked == null ? " disabled" : "") + ">Antworten</button>") +
      "</div>";
    wireGear();
    $("#dlg-t-back", screen).addEventListener("click", () => { stopAudio(); (renderMenu)(); });
    $("#dlg-play-q", screen).addEventListener("click", () => playUrl(t.qAud));
    const hb = $("#dlg-hint", screen);
    if (hb) hb.addEventListener("click", () => { S.showHint = true; renderTurn(); });
    screen.querySelectorAll("[data-dlg-opt]").forEach((b) => b.addEventListener("click", () => {
      if (S.checked) return;
      S.picked = parseInt(b.dataset.dlgOpt, 10);
      renderTurn();
    }));
    const ck = $("#dlg-check", screen);
    if (ck) ck.addEventListener("click", () => {
      if (S.picked == null) return;
      S.checked = true;
      const right = S.opts[S.picked] === t.a;
      if (right) {
        S.ok++;
      } else if (window.MEINE_FEHLER) {
        window.MEINE_FEHLER.recordWrong({
          id: "dlg:" + S.tgt + ":" + dlg.id + ":" + S.i,
          game: "💬 Dialog · " + dlg.title,
          prompt: t.q + " (" + qText(t) + ")",
          answer: t.a,
          meaning: aText(t),
          audioUrl: t.qAud,
          options: [t.a].concat(t.wrong.map((w) => w[S.tgt] || w.vi)),
        });
      }
      playUrl(t.aAud);
      renderTurn();
    });
    const pa = $("#dlg-play-a", screen);
    if (pa) pa.addEventListener("click", () => playUrl(t.aAud));
    const sa = $("#dlg-speak-a", screen);
    if (sa && window.SPRECHEN && window.SPRECHEN.startCustom) {
      sa.addEventListener("click", () => {
        window.SPRECHEN.startCustom({
          kind: "szene",
          id: "dlg-" + dlg.id + "-" + S.i,
          title: dlg.title + " · Antwort",
          emoji: dlg.ico,
          countLabel: "Satz",
          items: [{ s: aText(t), t: t.a, audio: t.aAud }],
          startIdx: 0,
          onBack: () => renderTurn(),
          onDone: () => renderTurn(),
        });
      });
    }
    const nx = $("#dlg-next", screen);
    if (nx) nx.addEventListener("click", () => {
      S.history.push(t);
      S.i++;
      S.picked = null;
      S.checked = false;
      S.showHint = false;
      S.opts = null;
      if (S.i < dlg.turns.length) playUrl(dlg.turns[S.i].qAud);
      renderTurn();
    });
  }

  function renderDone() {
    showOnly();
    const dlg = S.dlg;
    const total = dlg.turns.length;
    const ok = S.ok;
    const canSpeak = !!(window.SPRECHEN && window.SPRECHEN.startCustom);
    screen.innerHTML = head(dlg.ico + " " + dlg.title, "Gespräch beendet", "dlg-d-back") +
      '<div class="ext-body"><div class="ext-card ext-done">' +
      '<div class="ico">' + (ok === total ? "🎉" : "💬") + "</div>" +
      '<div class="score">' + ok + " / " + total + "</div>" +
      '<p class="ext-lead">' + (ok === total ? "Das Gespräch lief wie am Schnürchen!" : "Unsichere Antworten wurden unter „Meine Fehler“ gespeichert.") + "</p>" +
      (canSpeak ? '<button type="button" class="ext-play-big" id="dlg-speak-all" style="margin-top:6px">🎤 Alle 5 Antworten sprechen</button>' : "") +
      "</div></div>" +
      '<div class="ext-foot"><button type="button" class="btn btn-ghost" id="dlg-to-menu">Alle Dialoge</button><button type="button" class="btn btn-cta" id="dlg-home">Startseite</button></div>';
    wireGear();
    $("#dlg-d-back", screen).addEventListener("click", () => { stopAudio(); (renderMenu)(); });
    $("#dlg-to-menu", screen).addEventListener("click", renderMenu);
    $("#dlg-home", screen).addEventListener("click", () => { stopAudio(); if (window.HOME) window.HOME.go("home"); });
    const sa = $("#dlg-speak-all", screen);
    if (sa) sa.addEventListener("click", () => {
      window.SPRECHEN.startCustom({
        kind: "szene",
        id: "dlg-all-" + dlg.id,
        title: dlg.title + " · Sprechen",
        emoji: dlg.ico,
        countLabel: "Antwort",
        items: dlg.turns.map((x) => ({ s: aText(x), t: x.a, audio: x.aAud })),
        startIdx: 0,
        onBack: () => renderDone(),
        onDone: () => renderDone(),
      });
    });
  }

  window.DIALOG_ROLLENSPIEL = { open: renderMenu, DIALOGS };
})();
