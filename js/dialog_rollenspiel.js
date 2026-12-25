/* easy Talk v61 – Dialog-Rollenspiel (Feature 3) · v67: + 9 Dialog-Welten, Übersichtsraster mit 12 Karten, Stufe „Selbst bauen“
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
  function dialogsOld(tgt) {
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
      sub: (DIALOGS.find((x) => x.id === d.id) || {}).sub || "",
      role: (DIALOGS.find((x) => x.id === d.id) || {}).role || "",
    }));
  }
  /* v67: Dialog-Welten – 9 neue Gespräche (js/dialog_welten_data.js) für alle Zielsprachen; Übersetzung in der Ausgangssprache. */
  function dialogsNew(tgt) {
    const W = window.DIALOG_WELTEN;
    if (!W || !W.byTgt || !W.byTgt[tgt]) return [];
    return W.byTgt[tgt].map((d) => Object.assign({}, d, {
      isNew: true,
      turns: d.turns.map((t) => Object.assign({}, t, { wrong: t.wrong.map((w) => ({ [tgt]: w })) })),
    }));
  }
  function dialogsFor(tgt) { return dialogsOld(tgt).concat(dialogsNew(tgt)); }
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

  /* ---------- v67: Stufe & Bestwerte ---------- */
  const LVL_KEY = "easytalk_dlg_level_v1";
  const BEST_KEY = "easytalk_dlg_best_v1";
  function getLevel() { try { return localStorage.getItem(LVL_KEY) === "bauen" ? "bauen" : "waehlen"; } catch (e) { return "waehlen"; } }
  function setLevel(l) { try { localStorage.setItem(LVL_KEY, l); } catch (e) {} }
  function bestAll() { try { return JSON.parse(localStorage.getItem(BEST_KEY) || "{}") || {}; } catch (e) { return {}; } }
  function bestOf(tgt, id, lvl) { const b = bestAll(); return b[tgt + ":" + id + ":" + lvl]; }
  function saveBest(tgt, id, lvl, ok, total) {
    const b = bestAll(); const k = tgt + ":" + id + ":" + lvl;
    if (!b[k] || ok > b[k].ok) { b[k] = { ok, total }; try { localStorage.setItem(BEST_KEY, JSON.stringify(b)); } catch (e) {} }
  }

  /* ---------- v67: Wortkacheln für „Selbst bauen“ ---------- */
  const PUNCT_RX = /[¿¡?!.…,;:«»„“”"'()—–]/g;
  function rawWords(s) { return String(s || "").normalize("NFC").replace(PUNCT_RX, " ").split(/\s+/).filter(Boolean); }
  // Groß-/Kleinschreibung: Kachel klein, außer das Wort steht im Korpus auch mitten im Satz groß (Namen, deutsche Nomen, „Sie“, „I“).
  // So verrät kein großer Anfangsbuchstabe den Satzanfang.
  const capCache = {};
  function capSet(tgt) {
    if (capCache[tgt]) return capCache[tgt];
    const set = new Set();
    const addS = (s) => {
      String(s || "").normalize("NFC").split(/(?<=[.!?])\s+/).forEach((sent) => {
        rawWords(sent).forEach((w, i) => { if (i > 0 && w !== w.toLocaleLowerCase(tgt)) set.add(w); });
      });
    };
    dialogsFor(tgt).forEach((d) => d.turns.forEach((t) => {
      addS(t.q); addS(t.a); (t.alts || []).forEach(addS); (t.wrong || []).forEach((w) => addS(w[tgt] || w.vi));
    }));
    capCache[tgt] = set;
    return set;
  }
  function tilesFor(text, tgt) {
    if (tgt === "th") {
      const seg = (ML() && ML().segmentThai) ? ML().segmentThai(String(text || "").replace(PUNCT_RX, " ")) : rawWords(text);
      return seg.map((x) => x.trim()).filter(Boolean);
    }
    const caps = capSet(tgt);
    return rawWords(text).map((w) => (caps.has(w) ? w : w.toLocaleLowerCase(tgt)));
  }
  const keyOf = (w, tgt) => String(w || "").normalize("NFC").toLocaleLowerCase(tgt);
  function normAns(s, tgt) {
    let x = String(s || "").normalize("NFC").replace(PUNCT_RX, " ").toLocaleLowerCase(tgt).replace(/[’]/g, "'");
    x = x.replace(/\s+/g, " ").trim();
    if (tgt === "th") x = x.replace(/\s+/g, "");
    return x;
  }
  const stripVi = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").normalize("NFC");
  // Ablenker aus den falschen Antworten desselben Wechsels. Nie: Wort der Lösung, Wort einer erlaubten Alternative
  // (gleiche Bedeutung → wäre auch richtig) oder ein Wort, dessen Bedeutung schon im Hinweis steht (ITEM_RULES).
  function decoysFor(t, tgt) {
    const sol = tilesFor(t.a, tgt);
    const solK = new Set(sol.map((w) => keyOf(w, tgt)));
    const altK = new Set();
    (t.alts || []).forEach((x) => tilesFor(x, tgt).forEach((w) => altK.add(keyOf(w, tgt))));
    const R = window.SATZBAU_ITEM_RULES;
    const deGloss = (t.aTr && t.aTr.de) || "";
    const cand = [];
    (t.wrong || []).forEach((w) => tilesFor(w[tgt] || w.vi, tgt).forEach((x) => cand.push(x)));
    const out = []; const seen = new Set();
    cand.forEach((x) => {
      const k = keyOf(x, tgt);
      if (!k || solK.has(k) || altK.has(k) || seen.has(k)) return;
      if (R && deGloss && tgt !== "de") {
        try { if (R.shouldDropDecoy(deGloss, x, "", solK, { de: deGloss })) return; } catch (e) {}
      }
      seen.add(k); out.push(x);
    });
    const n = sol.length <= 3 ? 2 : 3;
    return shuffle(out).slice(0, n);
  }
  function judge(given, t, tgt) {
    const g = normAns(given, tgt);
    if (!g) return { kind: "bad" };
    if (g === normAns(t.a, tgt)) return { kind: "ok" };
    if ((t.alts || []).some((x) => normAns(x, tgt) === g)) return { kind: "alt" };
    if (tgt === "vi") {
      const gs = stripVi(g);
      if (gs === stripVi(normAns(t.a, tgt)) || (t.alts || []).some((x) => stripVi(normAns(x, tgt)) === gs)) return { kind: "bad", tone: true };
    }
    return { kind: "bad" };
  }

  function renderMenu() {
    S = null;
    showOnly();
    const tgt = tl();
    const list = dialogsFor(tgt);
    const lvl = getLevel();
    const card = (d) => {
      const best = bestOf(tgt, d.id, lvl);
      return '<button type="button" class="dlg-card' + (d.isNew ? " is-new" : "") + '" data-dlg="' + d.id + '">' +
        '<span class="ico">' + d.ico + "</span>" +
        "<h3>" + esc(d.title) + "</h3>" +
        '<span class="meta">' + d.turns.length + " Wechsel" + (d.isNew ? ' · <b class="new">Neu</b>' : "") + "</span>" +
        (best ? '<span class="best">★ ' + best.ok + " / " + best.total + "</span>" : "") +
        "</button>";
    };
    screen.innerHTML = head(TITLE(), (list.length + 1) + " Alltagsgespräche · " + langName(tgt), "dlg-back") +
      '<div class="ext-body dlg-menu-body">' +
      '<div class="ext-card dlg-intro"><div class="ext-kicker">Rollenspiel</div>' +
      '<div class="ext-prompt">Die Lehrerin spricht – du antwortest.</div>' +
      '<div class="dlg-level" role="radiogroup" aria-label="Stufe">' +
      '<button type="button" class="ext-pill' + (lvl === "waehlen" ? " on" : "") + '" data-lvl="waehlen" role="radio" aria-checked="' + (lvl === "waehlen") + '">☝️ Antwort wählen</button>' +
      '<button type="button" class="ext-pill' + (lvl === "bauen" ? " on" : "") + '" data-lvl="bauen" role="radio" aria-checked="' + (lvl === "bauen") + '">🧩 Selbst bauen</button>' +
      "</div>" +
      '<p class="ext-lead">' + (lvl === "bauen"
        ? "Baue deine Antwort aus Wortkacheln oder tippe sie selbst."
        : "Wähle in jedem Wechsel die passende Antwort aus 3 Möglichkeiten.") + "</p></div>" +
      '<div class="dlg-grid">' + list.map(card).join("") + "</div></div>";
    wireGear();
    $("#dlg-back", screen).addEventListener("click", () => { stopAudio(); if (window.HOME) window.HOME.go("home"); });
    screen.querySelectorAll("[data-lvl]").forEach((b) => b.addEventListener("click", () => { setLevel(b.dataset.lvl); renderMenu(); }));
    screen.querySelectorAll("[data-dlg]").forEach((b) => b.addEventListener("click", () => startDialog(list.find((x) => x.id === b.dataset.dlg), tgt)));
  }

  function startDialog(dlg, tgt) {
    if (!dlg) return;
    S = { tgt, dlg, level: getLevel(), i: 0, ok: 0, picked: null, checked: false, showHint: false, opts: null, history: [],
      built: null, pool: null, typing: false, typed: "", verdict: null };
    playUrl(dlg.turns[0].qAud);
    renderTurn();
  }

  function teacherHtml(t, dlg) {
    let histHtml = "";
    if (S.history.length) {
      histHtml = S.history.slice(-1).map((h) =>
        '<div class="dlg-bubble learner" style="opacity:.78"><div class="who"><span>Du (vorher)</span></div><div class="txt" lang="' + S.tgt + '">' + esc(h.a) + "</div></div>"
      ).join("");
    }
    return histHtml + '<div class="dlg-bubble teacher">' +
      '<div class="who"><span>👩 ' + esc(dlg.role) + '</span><button type="button" class="dlg-hint-btn" id="dlg-play-q">🔊 Anhören</button></div>' +
      '<div class="txt" lang="' + S.tgt + '">' + esc(t.q) + "</div>" +
      (S.showHint || S.checked
        ? '<div class="de">' + esc(qText(t)) + "</div>"
        : '<button type="button" class="dlg-hint-btn" id="dlg-hint">Übersetzung zeigen</button>') +
      "</div>";
  }

  function recordMiss(t, dlg, options) {
    if (!window.MEINE_FEHLER) return;
    window.MEINE_FEHLER.recordWrong({
      id: "dlg:" + S.tgt + ":" + dlg.id + ":" + S.i,
      game: "💬 Dialog · " + dlg.title,
      prompt: t.q + " (" + qText(t) + ")",
      answer: t.a,
      meaning: aText(t),
      audioUrl: t.qAud,
      options: options,
    });
  }

  function wireCommon(t, dlg) {
    wireGear();
    $("#dlg-t-back", screen).addEventListener("click", () => { stopAudio(); renderMenu(); });
    $("#dlg-play-q", screen).addEventListener("click", () => playUrl(t.qAud));
    const hb = $("#dlg-hint", screen);
    if (hb) hb.addEventListener("click", () => { S.showHint = true; renderTurn(); });
    const pa = $("#dlg-play-a", screen);
    if (pa) pa.addEventListener("click", () => playUrl(t.aAud));
    const sa = $("#dlg-speak-a", screen);
    if (sa && window.SPRECHEN && window.SPRECHEN.startCustom) {
      sa.addEventListener("click", () => {
        window.SPRECHEN.startCustom({
          kind: "szene", id: "dlg-" + dlg.id + "-" + S.i, title: dlg.title + " · Antwort", emoji: dlg.ico, countLabel: "Satz",
          items: [{ s: aText(t), t: t.a, audio: t.aAud }], startIdx: 0,
          onBack: () => renderTurn(), onDone: () => renderTurn(),
        });
      });
    }
    const nx = $("#dlg-next", screen);
    if (nx) nx.addEventListener("click", () => {
      S.history.push(t);
      S.i++;
      Object.assign(S, { picked: null, checked: false, showHint: false, opts: null, built: null, pool: null, typed: "", verdict: null });
      if (S.i < dlg.turns.length) playUrl(dlg.turns[S.i].qAud);
      renderTurn();
    });
  }

  function answerAudioRow() {
    return '<div class="ext-audio-row" style="justify-content:flex-start;margin-top:4px">' +
      '<button type="button" class="ext-play-slow" id="dlg-play-a" style="min-height:44px;padding:6px 14px">🔊 Antwort hören</button>' +
      (window.SPRECHEN && window.SPRECHEN.startCustom
        ? '<button type="button" class="ext-play-slow" id="dlg-speak-a" style="min-height:44px;padding:6px 14px">🎤 Selbst sprechen</button>'
        : "") + "</div>";
  }

  function renderTurn() {
    if (!S || S.i >= S.dlg.turns.length) return renderDone();
    if (S.level === "bauen") return renderBuild();
    showOnly();
    const dlg = S.dlg;
    const t = dlg.turns[S.i];
    const pct = Math.round((S.i / dlg.turns.length) * 100);
    if (!S.opts) S.opts = shuffle([t.a].concat(t.wrong.map((w) => w[S.tgt] || w.vi)));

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
        '<div class="mean">' + esc(aText(t)) + "</div>" + answerAudioRow() + "</div>";
    }

    screen.innerHTML = head(dlg.ico + " " + dlg.title, "Wechsel " + (S.i + 1) + " / " + dlg.turns.length, "dlg-t-back") +
      '<div class="ext-body">' +
      '<div class="ext-prog"><div class="bar"><i style="width:' + pct + '%"></i></div><span class="cnt">' + (S.i + 1) + " / " + dlg.turns.length + "</span></div>" +
      '<div class="dlg-chat">' + teacherHtml(t, dlg) + "</div>" +
      '<div class="ext-card"><div class="ext-kicker">Deine Antwort</div>' + optsHtml + fbHtml + "</div></div>" +
      '<div class="ext-foot">' +
      (S.checked
        ? '<button type="button" class="btn btn-cta" id="dlg-next">Weiter →</button>'
        : '<button type="button" class="btn btn-cta" id="dlg-check"' + (S.picked == null ? " disabled" : "") + ">Antworten</button>") +
      "</div>";
    wireCommon(t, dlg);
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
      if (right) S.ok++;
      else recordMiss(t, dlg, [t.a].concat(t.wrong.map((w) => w[S.tgt] || w.vi)));
      playUrl(t.aAud);
      renderTurn();
    });
  }

  /* ---------- v67: Stufe „Selbst bauen“ ---------- */
  function renderBuild() {
    showOnly();
    const dlg = S.dlg;
    const t = dlg.turns[S.i];
    const tgt = S.tgt;
    const pct = Math.round((S.i / dlg.turns.length) * 100);
    if (!S.pool) {
      const tiles = tilesFor(t.a, tgt).concat(decoysFor(t, tgt));
      S.pool = shuffle(tiles.map((w, idx) => ({ w, idx })));
      S.built = [];
    }
    const sep = tgt === "th" ? "" : " ";
    const builtStr = S.built.map((id) => S.pool.find((p) => p.idx === id).w).join(sep);

    const lineHtml = S.typing
      ? '<input type="text" class="dlg-type" id="dlg-type" lang="' + tgt + '" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Antwort tippen …" value="' + esc(S.typed) + '"' + (S.checked ? " disabled" : "") + ">"
      : '<div class="dlg-build-line' + (S.built.length ? "" : " empty") + '" id="dlg-line" lang="' + tgt + '">' +
        (S.built.length
          ? S.built.map((id) => { const p = S.pool.find((x) => x.idx === id); return '<button type="button" class="dlg-tile in" data-out="' + id + '"' + (S.checked ? " disabled" : "") + ">" + esc(p.w) + "</button>"; }).join("")
          : '<span class="ph">Tippe die Wörter in der richtigen Reihenfolge an.</span>') + "</div>";
    const poolHtml = S.typing ? "" : '<div class="dlg-pool" lang="' + tgt + '">' + S.pool.map((p) => {
      const used = S.built.indexOf(p.idx) >= 0;
      return '<button type="button" class="dlg-tile' + (used ? " used" : "") + '" data-in="' + p.idx + '"' + (used || S.checked ? " disabled" : "") + ">" + esc(p.w) + "</button>";
    }).join("") + "</div>";

    let fbHtml = "";
    if (S.checked) {
      const v = S.verdict;
      const cls = v.kind === "bad" ? "bad" : "ok";
      const msg = v.kind === "ok" ? "✓ Richtig!" : v.kind === "alt" ? "✓ Auch richtig! Gemeint war:" : (v.tone ? "✗ Fast – achte auf die Tonzeichen. Richtig ist:" : "✗ So ist es richtig:");
      fbHtml = '<div class="ext-fb ' + cls + (v.kind === "alt" ? " alt" : "") + '">' +
        "<div>" + msg + "</div>" +
        '<div class="big-ans" lang="' + tgt + '">' + esc(t.a) + "</div>" +
        '<div class="mean">' + esc(aText(t)) + "</div>" + answerAudioRow() + "</div>";
    }

    screen.innerHTML = head(dlg.ico + " " + dlg.title, "Wechsel " + (S.i + 1) + " / " + dlg.turns.length + " · Selbst bauen", "dlg-t-back") +
      '<div class="ext-body">' +
      '<div class="ext-prog"><div class="bar"><i style="width:' + pct + '%"></i></div><span class="cnt">' + (S.i + 1) + " / " + dlg.turns.length + "</span></div>" +
      '<div class="dlg-chat">' + teacherHtml(t, dlg) + "</div>" +
      '<div class="ext-card dlg-build-card"><div class="dlg-build-top"><div class="ext-kicker">Deine Antwort · ' + esc(langName(tgt)) + "</div>" +
      (S.checked ? "" : '<button type="button" class="dlg-hint-btn" id="dlg-mode">' + (S.typing ? "🧩 Kacheln" : "⌨️ Tippen") + "</button>") + "</div>" +
      '<div class="dlg-say">Sag: <b>' + esc(aText(t)) + "</b></div>" +
      lineHtml + poolHtml + fbHtml + "</div></div>" +
      '<div class="ext-foot">' +
      (S.checked
        ? '<button type="button" class="btn btn-cta" id="dlg-next">Weiter →</button>'
        : (S.typing ? "" : '<button type="button" class="btn btn-ghost" id="dlg-reset"' + (S.built.length ? "" : " disabled") + ">↺ Leeren</button>") +
          '<button type="button" class="btn btn-cta" id="dlg-check"' + ((S.typing ? S.typed.trim() : S.built.length) ? "" : " disabled") + ">Prüfen</button>") +
      "</div>";
    wireCommon(t, dlg);
    const md = $("#dlg-mode", screen);
    if (md) md.addEventListener("click", () => { S.typing = !S.typing; renderBuild(); if (S.typing) { const i = $("#dlg-type", screen); if (i) i.focus(); } });
    screen.querySelectorAll("[data-in]").forEach((b) => b.addEventListener("click", () => {
      if (S.checked) return; const id = parseInt(b.dataset.in, 10);
      if (S.built.indexOf(id) < 0) S.built.push(id); renderBuild();
    }));
    screen.querySelectorAll("[data-out]").forEach((b) => b.addEventListener("click", () => {
      if (S.checked) return; const id = parseInt(b.dataset.out, 10);
      S.built = S.built.filter((x) => x !== id); renderBuild();
    }));
    const rs = $("#dlg-reset", screen);
    if (rs) rs.addEventListener("click", () => { S.built = []; renderBuild(); });
    const inp = $("#dlg-type", screen);
    if (inp) {
      inp.addEventListener("input", () => { S.typed = inp.value; const ck = $("#dlg-check", screen); if (ck) ck.disabled = !inp.value.trim(); });
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { const ck = $("#dlg-check", screen); if (ck && !ck.disabled) ck.click(); } });
    }
    const ck = $("#dlg-check", screen);
    if (ck) ck.addEventListener("click", () => {
      const given = S.typing ? S.typed : builtStr;
      if (!String(given).trim()) return;
      S.verdict = judge(given, t, tgt);
      S.checked = true;
      if (S.verdict.kind !== "bad") S.ok++;
      else recordMiss(t, dlg, [t.a].concat(t.wrong.map((w) => w[tgt] || w.vi)));
      playUrl(t.aAud);
      renderBuild();
    });
  }

  function renderDone() {
    showOnly();
    const dlg = S.dlg;
    const total = dlg.turns.length;
    const ok = S.ok;
    saveBest(S.tgt, dlg.id, S.level, ok, total);
    const best = bestOf(S.tgt, dlg.id, S.level);
    const canSpeak = !!(window.SPRECHEN && window.SPRECHEN.startCustom);
    screen.innerHTML = head(dlg.ico + " " + dlg.title, "Gespräch beendet", "dlg-d-back") +
      '<div class="ext-body"><div class="ext-card ext-done">' +
      '<div class="ico">' + (ok === total ? "🎉" : "💬") + "</div>" +
      '<div class="score">' + ok + " / " + total + "</div>" +
      '<div class="dlg-done-lvl">' + (S.level === "bauen" ? "🧩 Selbst bauen" : "☝️ Antwort wählen") + (best ? " · Bestwert " + best.ok + " / " + best.total : "") + "</div>" +
      '<p class="ext-lead">' + (ok === total ? "Das Gespräch lief wie am Schnürchen!" : "Unsichere Antworten wurden unter „Meine Fehler“ gespeichert.") + "</p>" +
      '<div class="dlg-done-btns">' +
      '<button type="button" class="ext-play-big" id="dlg-again">↻ Nochmal</button>' +
      (S.level === "waehlen" ? '<button type="button" class="ext-play-big" id="dlg-lvl-up">🧩 Jetzt selbst bauen</button>' : "") +
      (canSpeak ? '<button type="button" class="ext-play-big" id="dlg-speak-all">🎤 Alle ' + total + " Antworten sprechen</button>" : "") +
      "</div></div></div>" +
      '<div class="ext-foot"><button type="button" class="btn btn-ghost" id="dlg-to-menu">Alle Dialoge</button><button type="button" class="btn btn-cta" id="dlg-home">Startseite</button></div>';
    wireGear();
    $("#dlg-d-back", screen).addEventListener("click", () => { stopAudio(); renderMenu(); });
    $("#dlg-to-menu", screen).addEventListener("click", renderMenu);
    $("#dlg-home", screen).addEventListener("click", () => { stopAudio(); if (window.HOME) window.HOME.go("home"); });
    $("#dlg-again", screen).addEventListener("click", () => startDialog(dlg, S.tgt));
    const up = $("#dlg-lvl-up", screen);
    if (up) up.addEventListener("click", () => { setLevel("bauen"); startDialog(dlg, S.tgt); });
    const sa = $("#dlg-speak-all", screen);
    if (sa) sa.addEventListener("click", () => {
      window.SPRECHEN.startCustom({
        kind: "szene", id: "dlg-all-" + dlg.id, title: dlg.title + " · Sprechen", emoji: dlg.ico, countLabel: "Antwort",
        items: dlg.turns.map((x) => ({ s: aText(x), t: x.a, audio: x.aAud })), startIdx: 0,
        onBack: () => renderDone(), onDone: () => renderDone(),
      });
    });
  }

  window.DIALOG_ROLLENSPIEL = { open: renderMenu, DIALOGS, dialogsFor, tilesFor, decoysFor, judge, normAns, state: () => S };
})();
