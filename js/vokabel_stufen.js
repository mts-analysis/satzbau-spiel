/* easy Talk – Vokabel-Stufen (?v=57): Vokabeltraining nach 6 Wortarten × Stufen.
   Übersicht (Einsteiger-Lernpfad, Fehler wiederholen, 6 Wortarten) → Wortart → Stufe → 3 Modi:
   Blitz-Karten · Hör- & Tipp-Check (4er-Auswahl) · Stufen-Test (bis 10 Wörter, ab 80 % gemeistert).
   Daten: js/vokabel_stufen_data.js (IDs aus den 500 Grundwörtern). Fortschritt lokal im Browser. */
(function () {
  "use strict";
  const LANGS = ["de", "vi", "th", "es", "en"];
  const KEY = "easytalk_vstufen_v1";
  const PASS = 80;
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Weiche Trennstellen (nur Anzeige) für lange Wörter, damit Umbrüche sauber an Silben liegen
  const SHY = {"Tätigkeitswörter": "Tätigkeits­wörter", "Eigenschaftswörter": "Eigen­schafts­wörter", "Wiedersehen": "Wieder­sehen", "Entschuldigung": "Ent­schuldi­gung", "Hauptwörter": "Haupt­wörter"};
  const escH = (x) => esc(x).split(" ").map((w) => SHY[w] || w).join(" ");
  const A = () => window.__satzbau || {};
  const D = () => window.VOKABEL_STUFEN_DATA;
  const srcLang = () => { const s = window.ML && window.ML.src; return LANGS.indexOf(s) >= 0 ? s : "de"; };
  const tgtLang = () => { const s = window.ML && window.ML.tgt; return LANGS.indexOf(s) >= 0 ? s : "vi"; };
  const uiLang = () => { const s = (window.I18N && window.I18N.ui) || srcLang(); return LANGS.indexOf(s) >= 0 ? s : "de"; };
  // Die 500 Grundwörter gibt es nur Deutsch ↔ Vietnamesisch
  const available = () => { const a = srcLang(), b = tgtLang(); return (a === "de" && b === "vi") || (a === "vi" && b === "de"); };
  const dirKey = () => (srcLang() === "vi" ? "vd" : "dv");
  const tl = () => (available() ? tgtLang() : "vi");   // Zielsprache (Wort groß)
  const ml = () => (available() ? srcLang() : "de");   // Muttersprache (Bedeutung)
  const langName = (l) => (window.ML && window.ML.langName) ? window.ML.langName(l, uiLang()) : l;

  /* ---------- Texte (Menüsprache) ---------- */
  const T = {
    title: { de: "Vokabel-Stufen", vi: "Từ vựng theo cấp", th: "คำศัพท์เป็นระดับ", es: "Vocabulario por niveles", en: "Vocabulary levels" },
    tileSub: { de: "6 Wortarten · Schritt für Schritt", vi: "6 loại từ · từng bước", th: "6 ชนิดคำ · ทีละขั้น", es: "6 tipos de palabras · paso a paso", en: "6 word types · step by step" },
    wortgruppen: { de: "Wortgruppen", vi: "Nhóm từ", th: "กลุ่มคำ", es: "Grupos de palabras", en: "Word groups" },
    pathTitle: { de: "Empfohlener Einsteiger-Lernpfad", vi: "Lộ trình gợi ý cho người mới", th: "เส้นทางแนะนำสำหรับผู้เริ่มต้น", es: "Ruta recomendada para principiantes", en: "Recommended beginner path" },
    startNext: { de: "Weiter im Lernpfad", vi: "Tiếp tục lộ trình", th: "เรียนต่อตามเส้นทาง", es: "Seguir la ruta", en: "Continue the path" },
    startFirst: { de: "Lernpfad starten", vi: "Bắt đầu lộ trình", th: "เริ่มเส้นทาง", es: "Empezar la ruta", en: "Start the path" },
    pathDone: { de: "Alle Stufen gemeistert! 🎉", vi: "Đã thành thạo tất cả các cấp! 🎉", th: "ผ่านทุกระดับแล้ว! 🎉", es: "¡Todos los niveles superados! 🎉", en: "All levels mastered! 🎉" },
    nextLbl: { de: "Als Nächstes", vi: "Tiếp theo", th: "ต่อไป", es: "Siguiente", en: "Next" },
    repeatErr: { de: "Fehler wiederholen", vi: "Ôn lại từ sai", th: "ทบทวนคำที่ผิด", es: "Repetir errores", en: "Repeat mistakes" },
    catsTitle: { de: "Wortarten", vi: "Loại từ", th: "ชนิดคำ", es: "Tipos de palabras", en: "Word types" },
    stages: { de: "Stufen", vi: "cấp", th: "ระดับ", es: "niveles", en: "levels" },
    words: { de: "Wörter", vi: "từ", th: "คำ", es: "palabras", en: "words" },
    mastered: { de: "gemeistert", vi: "đã thành thạo", th: "ผ่านแล้ว", es: "superado", en: "mastered" },
    pickStage: { de: "Wähle eine Stufe – alle Stufen sind frei wählbar.", vi: "Chọn một cấp – bạn có thể chọn cấp bất kỳ.", th: "เลือกระดับ – ทุกระดับเลือกได้เสมอ", es: "Elige un nivel: todos están disponibles.", en: "Pick a level – every level is always open." },
    pickMode: { de: "Wähle eine Übung", vi: "Chọn bài tập", th: "เลือกแบบฝึก", es: "Elige un ejercicio", en: "Choose an exercise" },
    blitz: { de: "Blitz-Karten", vi: "Thẻ nhanh", th: "บัตรคำด่วน", es: "Tarjetas rápidas", en: "Flash cards" },
    blitzSub: { de: "Wort hören, Bedeutung aufdecken, selbst einschätzen", vi: "Nghe từ, lật nghĩa, tự đánh giá", th: "ฟังคำ เปิดความหมาย ประเมินตัวเอง", es: "Escucha, descubre el significado y evalúate", en: "Hear the word, reveal the meaning, rate yourself" },
    hoer: { de: "Hör- & Tipp-Check", vi: "Nghe & chọn nghĩa", th: "ฟัง & เลือกความหมาย", es: "Escuchar y elegir", en: "Listen & pick" },
    hoerSub: { de: "Wort hören und die richtige Bedeutung aus 4 wählen", vi: "Nghe từ và chọn nghĩa đúng trong 4 đáp án", th: "ฟังคำแล้วเลือกความหมายที่ถูกจาก 4 ตัวเลือก", es: "Escucha la palabra y elige el significado correcto entre 4", en: "Hear the word and pick the right meaning out of 4" },
    test: { de: "Stufen-Test", vi: "Kiểm tra cấp", th: "ทดสอบระดับ", es: "Test del nivel", en: "Level test" },
    testSub: { de: "Bis zu 10 gemischte Fragen · ab 80 % gemeistert", vi: "Tối đa 10 câu hỏi trộn · từ 80 % là thành thạo", th: "สูงสุด 10 ข้อแบบผสม · ตั้งแต่ 80 % ถือว่าผ่าน", es: "Hasta 10 preguntas mixtas · desde 80 % superado", en: "Up to 10 mixed questions · 80 % or more = mastered" },
    tapReveal: { de: "Tippen zum Aufdecken", vi: "Chạm để xem nghĩa", th: "แตะเพื่อดูความหมาย", es: "Toca para ver el significado", en: "Tap to reveal" },
    know: { de: "Kann ich", vi: "Tôi biết rồi", th: "รู้แล้ว", es: "Lo sé", en: "I know it" },
    again: { de: "Nochmal", vi: "Học lại", th: "อีกครั้ง", es: "Otra vez", en: "Again" },
    listen: { de: "Anhören", vi: "Nghe", th: "ฟัง", es: "Escuchar", en: "Listen" },
    repeat: { de: "Wiederholung", vi: "Ôn lại", th: "ทบทวน", es: "Repetición", en: "Review" },
    whichMeaning: { de: "Was bedeutet das Wort?", vi: "Từ này nghĩa là gì?", th: "คำนี้แปลว่าอะไร", es: "¿Qué significa la palabra?", en: "What does the word mean?" },
    whichWord: { de: "Welches Wort passt?", vi: "Từ nào đúng?", th: "คำไหนถูกต้อง", es: "¿Qué palabra corresponde?", en: "Which word matches?" },
    correct: { de: "Richtig!", vi: "Đúng rồi!", th: "ถูกต้อง!", es: "¡Correcto!", en: "Correct!" },
    wrong: { de: "Leider falsch", vi: "Chưa đúng", th: "ยังไม่ถูก", es: "Incorrecto", en: "Not quite" },
    next: { de: "Weiter", vi: "Tiếp", th: "ต่อไป", es: "Siguiente", en: "Next" },
    result: { de: "Ergebnis", vi: "Kết quả", th: "ผลลัพธ์", es: "Resultado", en: "Result" },
    passed: { de: "Stufe gemeistert! ✓", vi: "Đã thành thạo cấp này! ✓", th: "ผ่านระดับนี้แล้ว! ✓", es: "¡Nivel superado! ✓", en: "Level mastered! ✓" },
    notPassed: { de: "Noch nicht gemeistert – ab 80 % gibt es den Haken.", vi: "Chưa thành thạo – từ 80 % sẽ có dấu tích.", th: "ยังไม่ผ่าน – ตั้งแต่ 80 % จะได้เครื่องหมายถูก", es: "Aún no superado: desde 80 % obtienes la marca.", en: "Not mastered yet – 80 % or more earns the check." },
    roundDone: { de: "Runde geschafft!", vi: "Hoàn thành vòng!", th: "จบรอบแล้ว!", es: "¡Ronda terminada!", en: "Round complete!" },
    knewN: { de: "gleich gewusst", vi: "biết ngay", th: "รู้ทันที", es: "sabidas a la primera", en: "known right away" },
    againN: { de: "nochmal geübt", vi: "đã học lại", th: "ฝึกซ้ำ", es: "repasadas", en: "practised again" },
    retry: { de: "Nochmal üben", vi: "Luyện lại", th: "ฝึกอีกครั้ง", es: "Practicar otra vez", en: "Practise again" },
    toStage: { de: "Zur Stufe", vi: "Về cấp này", th: "กลับไประดับ", es: "Al nivel", en: "Back to level" },
    toOverview: { de: "Zur Übersicht", vi: "Về tổng quan", th: "กลับไปหน้าภาพรวม", es: "A la vista general", en: "Back to overview" },
    nextStage: { de: "Nächste Stufe im Lernpfad", vi: "Cấp tiếp theo trong lộ trình", th: "ระดับถัดไปในเส้นทาง", es: "Siguiente nivel de la ruta", en: "Next level on the path" },
    bestLbl: { de: "Bester Test", vi: "Bài kiểm tra tốt nhất", th: "ผลทดสอบดีที่สุด", es: "Mejor test", en: "Best test" },
    onlyDeVi: { de: "Die Vokabel-Stufen nutzen die 500 Grundwörter und gibt es deshalb für Deutsch ↔ Vietnamesisch.", vi: "Từ vựng theo cấp dùng 500 từ cơ bản nên hiện có cho tiếng Đức ↔ tiếng Việt.", th: "คำศัพท์เป็นระดับใช้ 500 คำพื้นฐาน จึงมีสำหรับภาษาเยอรมัน ↔ เวียดนาม", es: "Los niveles de vocabulario usan las 500 palabras básicas y existen para alemán ↔ vietnamita.", en: "Vocabulary levels use the 500 basic words and are available for German ↔ Vietnamese." },
    ofN: { de: "von", vi: "/", th: "จาก", es: "de", en: "of" },
    card: { de: "Karte", vi: "Thẻ", th: "บัตร", es: "Tarjeta", en: "Card" },
    question: { de: "Frage", vi: "Câu", th: "ข้อ", es: "Pregunta", en: "Question" },
  };
  const t = (k) => { const o = T[k]; return o ? (o[uiLang()] || o.de) : k; };
  const L = (o) => (o ? (o[uiLang()] || o.de) : "");

  /* ---------- Wörter ---------- */
  let WMAP = null;
  function wmap() {
    if (WMAP) return WMAP;
    WMAP = {};
    ((window.W500 && window.W500.words) || []).forEach((w) => { WMAP[w[0]] = { nr: w[0], de: w[1], vi: w[2] }; });
    return WMAP;
  }
  const pad = (n) => String(n).padStart(3, "0");
  function word(nr) { return wmap()[nr]; }
  const tgtText = (nr) => { const w = word(nr); return w ? w[tl()] : ""; };
  const meanText = (nr) => { const w = word(nr); return w ? w[ml()] : ""; };
  function audioUrl(nr) {
    const k = pad(nr) + "_normal";
    const idx = window.W500_AUDIO || {};
    return idx[tl()] && idx[tl()][k] ? "audio/w500/" + tl() + "/" + k + ".mp3" : null;
  }
  function okDir(nr) { const d = D().dir[nr]; return !d || d === "both" || d === dirKey(); }
  const cats = () => D().cats;
  function catById(id) { return cats().find((c) => c.id === id) || null; }
  function stageById(id) { for (const c of cats()) { const s = c.stages.find((x) => x.id === id); if (s) return { cat: c, stage: s }; } return null; }
  function stageWords(st) { return st.words.filter((n) => word(n) && okDir(n)); }
  function allWords() { const out = []; cats().forEach((c) => c.stages.forEach((s) => stageWords(s).forEach((n) => out.push(n)))); return out; }
  function stageLabel(st) { const f = stageById(st.id); return (f ? L(f.cat.title) + " · " : "") + L(st.title); }

  /* ---------- Speicher ---------- */
  let P = { pass: {}, best: {}, err: [] };
  function loadP() {
    P = { pass: {}, best: {}, err: [] };
    try { const o = JSON.parse(localStorage.getItem(KEY + "_" + dirKey()) || "null"); if (o) P = Object.assign(P, o); } catch (e) {}
    if (!P.pass || typeof P.pass !== "object") P.pass = {};
    if (!P.best || typeof P.best !== "object") P.best = {};
    if (!Array.isArray(P.err)) P.err = [];
    P.err = P.err.filter((n) => word(n) && okDir(n));
  }
  function saveP() { try { localStorage.setItem(KEY + "_" + dirKey(), JSON.stringify(P)); } catch (e) {} }
  function addErr(nr) { if (P.err.indexOf(nr) < 0) { P.err.push(nr); saveP(); } }
  function clearErr(nr) { const i = P.err.indexOf(nr); if (i >= 0) { P.err.splice(i, 1); saveP(); } }
  const isPassed = (id) => !!P.pass[id];

  /* ---------- Audio (ein Element, iOS-Safari-tauglich, ohne load()) ---------- */
  let playEl = null, playSeq = 0;
  function el() {
    if (!playEl) { playEl = new Audio(); playEl.preload = "auto"; playEl.playsInline = true; playEl.setAttribute("playsinline", "true"); playEl.setAttribute("webkit-playsinline", "true"); }
    return playEl;
  }
  function stopPlay() { playSeq++; if (playEl) { try { playEl.pause(); } catch (e) {} } }
  function playUrl(url) {
    ++playSeq;
    const a = el();
    try { a.pause(); } catch (e) {}
    if (!url) return;
    try { if (a.getAttribute("src") !== url) { a.src = url; } else if (a.readyState >= 1) { a.currentTime = 0; } } catch (e) {}
    let p = null;
    try { p = a.play(); } catch (e) { return; }
    if (p && p.catch) p.catch(() => {});
  }
  const say = (nr) => playUrl(audioUrl(nr));

  /* ---------- Bildschirm ---------- */
  let screen = null;
  function ensure() {
    if (screen) return screen;
    screen = document.getElementById("screen-vs");
    if (!screen) { screen = document.createElement("section"); screen.className = "screen"; screen.id = "screen-vs"; document.getElementById("app").appendChild(screen); }
    return screen;
  }
  function showOnly() { ensure(); document.querySelectorAll("#app .screen").forEach((s) => s.classList.remove("on")); screen.classList.add("on"); screen.scrollTop = 0; }
  const gear = () => (A().iconGear ? A().iconGear() : "⚙");
  function head(where, title) {
    return '<div class="vs-head"><button class="icon-btn" id="vs-back" aria-label="Zurück" title="Zurück">←</button>' +
      '<div class="game-meta"><div class="where" data-noi18n>' + esc(where) + '</div><h2 data-noi18n>' + esc(title) + '</h2></div>' +
      '<button class="icon-btn btn-settings" id="vs-settings" aria-label="Einstellungen" title="Einstellungen">' + gear() + '</button></div>';
  }
  function bindHead(backFn) {
    const b = $("#vs-back", screen); if (b) b.addEventListener("click", () => { stopPlay(); backFn(); });
    const g = $("#vs-settings", screen);
    if (g) g.addEventListener("click", () => { stopPlay(); screen.classList.remove("on"); if (A().renderSettings) A().renderSettings(); });
  }
  function goWortMenu() { if (window.HOME) window.HOME.go("wort"); }

  const V = { view: "overview", cat: null, stage: null, mode: null, S: null };

  /* ---------- Übersicht ---------- */
  function pathStages() { return D().path.map(stageById).filter(Boolean); }
  function nextPath() { return pathStages().find((x) => !isPassed(x.stage.id)) || null; }
  function renderOverview() {
    V.view = "overview"; V.S = null; loadP();
    showOnly();
    if (!available()) {
      screen.innerHTML = head("easy Talk", t("title")) + '<p class="vs-note">' + esc(t("onlyDeVi")) + "</p>";
      bindHead(goWortMenu); return;
    }
    const ps = pathStages();
    const nx = nextPath();
    const doneN = ps.filter((x) => isPassed(x.stage.id)).length;
    const steps = ps.slice(0, 6).map((x, i) => {
      const ok = isPassed(x.stage.id), cur = nx && nx.stage.id === x.stage.id;
      return '<button type="button" class="vs-step' + (ok ? " ok" : "") + (cur ? " cur" : "") + '" data-stage="' + x.stage.id + '">' +
        '<span class="n">' + (ok ? "✓" : i + 1) + '</span><span class="lb" lang="' + uiLang() + '" data-noi18n>' + escH(L(x.cat.title)) + '</span><span class="st" data-noi18n>' + esc(L(x.stage.title).split(" · ")[0]) + "</span></button>";
    }).join("");
    const errN = P.err.length;
    const cards = cats().map((c) => {
      const dn = c.stages.filter((s) => isPassed(s.id)).length;
      const wn = c.stages.reduce((a, s) => a + stageWords(s).length, 0);
      const pct = Math.round((dn / c.stages.length) * 100);
      return '<button type="button" class="vs-cat' + (dn === c.stages.length ? " done" : "") + '" data-cat="' + c.id + '">' +
        '<span class="ico">' + c.ico + '</span><span class="tx"><b lang="' + uiLang() + '" data-noi18n>' + escH(L(c.title)) + '</b><small data-noi18n>' + esc(L(c.sub)) + " · " + wn + " " + esc(t("words")) + '</small>' +
        '<span class="bar"><i style="width:' + pct + '%"></i></span></span>' +
        '<span class="pr" data-noi18n>' + (dn === c.stages.length ? "✓ " : "") + dn + "/" + c.stages.length + "<small>" + esc(t("stages")) + "</small></span></button>";
    }).join("");
    screen.innerHTML = head(t("wortgruppen"), t("title")) +
      '<div class="vs-body">' +
      '<section class="vs-path"><div class="vs-h" data-noi18n>🧭 ' + esc(t("pathTitle")) + '</div>' +
      '<div class="vs-steps" id="vs-steps">' + steps + "</div>" +
      (nx ? '<div class="vs-next" data-noi18n>' + esc(t("nextLbl")) + ": <b>" + esc(stageLabel(nx.stage)) + "</b></div>" +
        '<button type="button" class="btn btn-cta vs-cta" id="vs-path-start" data-noi18n>' + esc(doneN ? t("startNext") : t("startFirst")) + " ▶</button>"
        : '<div class="vs-next ok" data-noi18n>' + esc(t("pathDone")) + "</div>") +
      "</section>" +
      (errN ? '<button type="button" class="vs-errbtn" id="vs-err" data-noi18n>💪 ' + esc(t("repeatErr")) + " (" + errN + ")</button>" : "") +
      '<div class="vs-h" data-noi18n>' + esc(t("catsTitle")) + '</div><div class="vs-cats" id="vs-cats">' + cards + "</div></div>";
    const curStep = $(".vs-step.cur", screen);
    const stepsBox = $("#vs-steps", screen);
    if (curStep && stepsBox) stepsBox.scrollLeft = Math.max(0, curStep.offsetLeft - stepsBox.offsetLeft - 8);
    bindHead(goWortMenu);
    $("#vs-steps", screen).addEventListener("click", (e) => { const b = e.target.closest("[data-stage]"); if (b) renderStage(b.dataset.stage); });
    const psb = $("#vs-path-start", screen); if (psb) psb.addEventListener("click", () => renderStage(nx.stage.id));
    const eb = $("#vs-err", screen); if (eb) eb.addEventListener("click", startErrors);
    $("#vs-cats", screen).addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) renderCat(b.dataset.cat); });
  }

  /* ---------- Wortart: Stufen ---------- */
  function renderCat(catId) {
    const c = catById(catId); if (!c) return renderOverview();
    V.view = "cat"; V.cat = catId; loadP(); showOnly();
    const rows = c.stages.map((s) => {
      const ok = isPassed(s.id);
      const best = P.best[s.id];
      return '<button type="button" class="vs-stage' + (ok ? " ok" : "") + '" data-stage="' + s.id + '">' +
        '<span class="tick">' + (ok ? "✓" : "") + '</span><span class="tx"><b data-noi18n>' + esc(L(s.title)) + '</b><small data-noi18n>' + stageWords(s).length + " " + esc(t("words")) +
        (best != null ? " · " + esc(t("bestLbl")) + ": " + best + " %" : "") + "</small></span><span class='arr'>›</span></button>";
    }).join("");
    screen.innerHTML = head(t("title"), c.ico + " " + L(c.title)) +
      '<div class="vs-body"><p class="vs-note" data-noi18n>' + esc(t("pickStage")) + '</p><div class="vs-stages" id="vs-stages">' + rows + "</div></div>";
    bindHead(renderOverview);
    $("#vs-stages", screen).addEventListener("click", (e) => { const b = e.target.closest("[data-stage]"); if (b) renderStage(b.dataset.stage); });
  }

  /* ---------- Stufe: Moduswahl ---------- */
  function renderStage(stageId) {
    const f = stageById(stageId); if (!f) return renderOverview();
    V.view = "stage"; V.stage = stageId; V.cat = f.cat.id; loadP(); showOnly();
    const ok = isPassed(stageId);
    const mode = (id, ico, ti, su) => '<button type="button" class="vs-mode" data-mode="' + id + '"><span class="ico">' + ico + '</span><span class="tx"><b data-noi18n>' + esc(t(ti)) + '</b><small data-noi18n>' + esc(t(su)) + "</small></span><span class='arr'>›</span></button>";
    screen.innerHTML = head(L(f.cat.title), L(f.stage.title)) +
      '<div class="vs-body"><div class="vs-stageinfo' + (ok ? " ok" : "") + '" data-noi18n>' + (ok ? "✓ " + esc(t("mastered")) + " · " : "") + stageWords(f.stage).length + " " + esc(t("words")) +
      (P.best[stageId] != null ? " · " + esc(t("bestLbl")) + ": " + P.best[stageId] + " %" : "") + "</div>" +
      '<div class="vs-h" data-noi18n>' + esc(t("pickMode")) + '</div><div class="vs-modes" id="vs-modes">' +
      mode("blitz", "⚡", "blitz", "blitzSub") + mode("hoer", "🔊", "hoer", "hoerSub") + mode("test", "📝", "test", "testSub") + "</div>" +
      '<div class="vs-switch" id="vs-switch"></div></div>';
    bindHead(() => renderCat(f.cat.id));
    $("#vs-modes", screen).addEventListener("click", (e) => { const b = e.target.closest("[data-mode]"); if (b) startMode(b.dataset.mode, stageId); });
  }

  /* ---------- Hilfen ---------- */
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const norm = (s) => String(s || "").toLowerCase().replace(/\(.*?\)/g, "").replace(/[.,!?]/g, "").trim();
  // 4 Antworten: richtig + 3 Ablenker mit anderer Bedeutung (bevorzugt aus derselben Stufe/Wortart)
  function choices(nr, pool, kind) {
    const key = (n) => norm(kind === "mean" ? meanText(n) : tgtText(n));
    const right = key(nr);
    const seen = new Set([right]);
    const cands = shuffle(pool).concat(shuffle(allWords()));
    const out = [];
    for (const n of cands) { if (out.length >= 3) break; if (n === nr) continue; const k = key(n); if (!k || seen.has(k)) continue; seen.add(k); out.push(n); }
    return shuffle([nr].concat(out));
  }
  function progress(i, n, label) { return '<div class="vs-prog"><span data-noi18n>' + esc(label) + " " + (i + 1) + " / " + n + '</span><span class="bar"><i style="width:' + Math.round((i / n) * 100) + '%"></i></span></div>'; }

  function startMode(mode, stageId) {
    const f = stageById(stageId); if (!f) return;
    V.stage = stageId; V.mode = mode;
    const ws = shuffle(stageWords(f.stage));
    if (mode === "blitz") { V.S = { kind: "blitz", stage: stageId, queue: ws.map((n) => ({ nr: n, rep: false })), total: ws.length, done: 0, knew: 0, again: 0, revealed: false, pool: ws }; return renderBlitz(); }
    if (mode === "hoer") { V.S = { kind: "hoer", stage: stageId, list: ws, i: 0, right: 0, answered: null, opts: null, pool: ws }; return renderChoice(); }
    const list = ws.slice(0, 10).map((n, k) => ({ nr: n, type: k % 2 ? "word" : "mean" }));
    V.S = { kind: "test", stage: stageId, list: shuffle(list), i: 0, right: 0, answered: null, opts: null, pool: ws };
    renderChoice();
  }
  function startErrors() {
    loadP();
    const ws = shuffle(P.err.slice());
    if (!ws.length) return renderOverview();
    V.S = { kind: "blitz", stage: null, errors: true, queue: ws.map((n) => ({ nr: n, rep: false })), total: ws.length, done: 0, knew: 0, again: 0, revealed: false, pool: allWords() };
    renderBlitz();
  }
  function backFromSession() { const S = V.S; if (S && S.stage) renderStage(S.stage); else renderOverview(); }

  /* ---------- Blitz-Karten ---------- */
  function renderBlitz() {
    const S = V.S; V.view = "blitz"; showOnly();
    if (!S.queue.length) return renderBlitzDone();
    const cur = S.queue[0];
    const f = S.stage ? stageById(S.stage) : null;
    const title = S.errors ? "💪 " + t("repeatErr") : t("blitz");
    screen.innerHTML = head(f ? stageLabel(f.stage) : t("title"), title) +
      '<div class="vs-body vs-ex">' + progress(S.done, S.done + S.queue.length, t("card")) +
      (cur.rep ? '<div class="vs-rep" data-noi18n>🔁 ' + esc(t("repeat")) + "</div>" : "") +
      '<button type="button" class="vs-flash' + (S.revealed ? " open" : "") + '" id="vs-flash" aria-label="' + esc(t("tapReveal")) + '">' +
      '<span class="vs-word" lang="' + tl() + '" data-noi18n>' + escH(tgtText(cur.nr)) + "</span>" +
      '<span class="vs-speak" id="vs-speak" role="button" aria-label="' + esc(t("listen")) + '">🔊</span>' +
      (S.revealed ? '<span class="vs-mean" lang="' + ml() + '" data-noi18n>' + escH(meanText(cur.nr)) + "</span>" : '<span class="vs-hint" data-noi18n>👆 ' + esc(t("tapReveal")) + "</span>") +
      "</button></div>" +
      '<div class="vs-foot" id="vs-foot">' +
      (S.revealed ? '<button type="button" class="btn vs-again" id="vs-again" data-noi18n>🔁 ' + esc(t("again")) + '</button><button type="button" class="btn vs-know" id="vs-know" data-noi18n>✓ ' + esc(t("know")) + "</button>"
        : '<button type="button" class="btn btn-cta vs-cta" id="vs-reveal" data-noi18n>' + esc(t("tapReveal")) + "</button>") + "</div>";
    bindHead(backFromSession);
    if (!S.revealed && !S.spoken) { S.spoken = true; say(cur.nr); }
    $("#vs-speak", screen).addEventListener("click", (e) => { e.stopPropagation(); say(cur.nr); });
    const reveal = () => { if (!S.revealed) { S.revealed = true; renderBlitz(); } };
    $("#vs-flash", screen).addEventListener("click", reveal);
    const rb = $("#vs-reveal", screen); if (rb) rb.addEventListener("click", reveal);
    const ag = $("#vs-again", screen);
    if (ag) ag.addEventListener("click", () => { const c = S.queue.shift(); addErr(c.nr); if (!c.rep) S.again++; S.queue.push({ nr: c.nr, rep: true }); S.revealed = false; S.spoken = false; renderBlitz(); });
    const kn = $("#vs-know", screen);
    if (kn) kn.addEventListener("click", () => { const c = S.queue.shift(); if (S.errors || c.rep) clearErr(c.nr); if (!c.rep) S.knew++; S.done++; S.revealed = false; S.spoken = false; renderBlitz(); });
  }
  function renderBlitzDone() {
    const S = V.S; V.view = "done"; showOnly();
    const f = S.stage ? stageById(S.stage) : null;
    screen.innerHTML = head(f ? stageLabel(f.stage) : t("title"), t("blitz")) +
      '<div class="vs-body vs-result"><div class="vs-big">🎉</div><h3 data-noi18n>' + esc(t("roundDone")) + "</h3>" +
      '<div class="vs-stats"><div><b>' + S.knew + "</b><span data-noi18n>" + esc(t("knewN")) + "</span></div><div><b>" + S.again + "</b><span data-noi18n>" + esc(t("againN")) + "</span></div></div></div>" +
      '<div class="vs-foot"><button type="button" class="btn vs-sec" id="vs-retry" data-noi18n>' + esc(t("retry")) + '</button><button type="button" class="btn btn-cta" id="vs-backstage" data-noi18n>' + esc(S.stage ? t("toStage") : t("toOverview")) + "</button></div>";
    bindHead(backFromSession);
    $("#vs-retry", screen).addEventListener("click", () => { if (S.errors) startErrors(); else startMode("blitz", S.stage); });
    $("#vs-backstage", screen).addEventListener("click", backFromSession);
  }

  /* ---------- Hör-Check & Stufen-Test ---------- */
  function renderChoice() {
    const S = V.S; V.view = "choice"; showOnly();
    if (S.i >= S.list.length) return S.kind === "test" ? renderTestDone() : renderHoerDone();
    const it = S.list[S.i];
    const nr = S.kind === "test" ? it.nr : it;
    const kind = S.kind === "test" ? it.type : "mean"; // "mean": Bedeutung wählen (Muttersprache) · "word": Zielwort wählen
    if (!S.opts) { S.opts = choices(nr, S.pool, kind); if (kind === "mean" && S.answered == null) say(nr); }
    const f = stageById(S.stage);
    const ans = S.answered;
    const opts = S.opts.map((n) => {
      let cls = "";
      if (ans != null) { if (n === nr) cls = " ok"; else if (n === ans) cls = " bad"; }
      const txt = kind === "mean" ? meanText(n) : tgtText(n);
      return '<button type="button" class="vs-opt' + cls + '" data-n="' + n + '" lang="' + (kind === "mean" ? ml() : tl()) + '" data-noi18n' + (ans != null ? " disabled" : "") + ">" + escH(txt) + "</button>";
    }).join("");
    const prompt = kind === "mean"
      ? '<div class="vs-listen"><button type="button" class="vs-play" id="vs-play" aria-label="' + esc(t("listen")) + '">🔊</button>' +
        (ans != null ? '<div class="vs-word sm" lang="' + tl() + '" data-noi18n>' + esc(tgtText(nr)) + "</div>" : "") +
        '<div class="vs-q" data-noi18n>' + esc(t("whichMeaning")) + "</div></div>"
      : '<div class="vs-listen"><div class="vs-prompt" lang="' + ml() + '" data-noi18n>' + escH(meanText(nr)) + '</div><div class="vs-q" data-noi18n>' + esc(t("whichWord")) + "</div></div>";
    const fb = ans == null ? "" : '<div class="vs-fb' + (ans === nr ? " ok" : " bad") + '" data-noi18n>' + esc(ans === nr ? t("correct") : t("wrong")) +
      ' <span lang="' + tl() + '">' + esc(tgtText(nr)) + '</span> = <span lang="' + ml() + '">' + esc(meanText(nr)) + "</span></div>";
    screen.innerHTML = head(f ? stageLabel(f.stage) : t("title"), S.kind === "test" ? t("test") : t("hoer")) +
      '<div class="vs-body vs-ex">' + progress(S.i, S.list.length, t("question")) + prompt +
      '<div class="vs-opts" id="vs-opts">' + opts + "</div>" + fb + "</div>" +
      '<div class="vs-foot">' + (ans != null ? '<button type="button" class="btn btn-cta vs-cta" id="vs-next" data-noi18n>' + esc(t("next")) + " ▶</button>" : "") + "</div>";
    bindHead(backFromSession);
    const pb = $("#vs-play", screen); if (pb) pb.addEventListener("click", () => say(nr));
    $("#vs-opts", screen).addEventListener("click", (e) => {
      const b = e.target.closest("[data-n]"); if (!b || S.answered != null) return;
      const n = parseInt(b.dataset.n, 10);
      S.answered = n;
      if (n === nr) { S.right++; clearErr(nr); } else { addErr(nr); if (window.MEINE_FEHLER) { window.MEINE_FEHLER.recordWrong({ id: "vs:" + tl() + ":" + nr, game: "🎓 Vokabel-Stufen", prompt: meanText(nr), answer: tgtText(nr), meaning: meanText(nr), audioId: "w500-" + nr }); } }
      say(nr);
      renderChoice();
    });
    const nb = $("#vs-next", screen);
    if (nb) nb.addEventListener("click", () => { S.i++; S.answered = null; S.opts = null; renderChoice(); });
  }
  function renderHoerDone() {
    const S = V.S; V.view = "done"; showOnly();
    const pct = Math.round((S.right / S.list.length) * 100);
    const f = stageById(S.stage);
    screen.innerHTML = head(f ? stageLabel(f.stage) : t("title"), t("hoer")) +
      '<div class="vs-body vs-result"><div class="vs-big">' + (pct >= PASS ? "🎉" : "💪") + '</div><h3 data-noi18n>' + esc(t("result")) + '</h3><div class="vs-pct">' + pct + ' %</div>' +
      '<p class="vs-note" data-noi18n>' + S.right + " / " + S.list.length + "</p></div>" +
      '<div class="vs-foot"><button type="button" class="btn vs-sec" id="vs-retry" data-noi18n>' + esc(t("retry")) + '</button><button type="button" class="btn btn-cta" id="vs-backstage" data-noi18n>' + esc(t("toStage")) + "</button></div>";
    bindHead(backFromSession);
    $("#vs-retry", screen).addEventListener("click", () => startMode("hoer", S.stage));
    $("#vs-backstage", screen).addEventListener("click", backFromSession);
  }
  function renderTestDone() {
    const S = V.S; V.view = "done"; showOnly();
    const pct = Math.round((S.right / S.list.length) * 100);
    const f = stageById(S.stage);
    loadP();
    P.best[S.stage] = Math.max(P.best[S.stage] || 0, pct);
    if (pct >= PASS) P.pass[S.stage] = true;
    saveP();
    const passed = !!P.pass[S.stage];
    const nx = nextPath();
    screen.innerHTML = head(f ? stageLabel(f.stage) : t("title"), t("test")) +
      '<div class="vs-body vs-result"><div class="vs-big">' + (pct >= PASS ? "🎉" : "💪") + '</div><h3 data-noi18n>' + esc(t("result")) + '</h3><div class="vs-pct' + (pct >= PASS ? " ok" : "") + '">' + pct + ' %</div>' +
      '<p class="vs-note" data-noi18n>' + S.right + " / " + S.list.length + " · " + esc(pct >= PASS ? t("passed") : (passed ? "✓ " + t("mastered") : t("notPassed"))) + "</p></div>" +
      '<div class="vs-foot col">' + (pct >= PASS && nx && nx.stage.id !== S.stage ? '<button type="button" class="btn btn-cta vs-cta" id="vs-nextstage" data-noi18n>' + esc(t("nextStage")) + ": " + esc(stageLabel(nx.stage)) + " ▶</button>" : "") +
      '<div class="vs-footrow"><button type="button" class="btn vs-sec" id="vs-retry" data-noi18n>' + esc(t("retry")) + '</button><button type="button" class="btn ' + (pct >= PASS && nx && nx.stage.id !== S.stage ? "vs-sec" : "btn-cta") + '" id="vs-backstage" data-noi18n>' + esc(t("toStage")) + "</button></div></div>";
    bindHead(backFromSession);
    const ns = $("#vs-nextstage", screen); if (ns) ns.addEventListener("click", () => renderStage(nx.stage.id));
    $("#vs-retry", screen).addEventListener("click", () => startMode("test", S.stage));
    $("#vs-backstage", screen).addEventListener("click", backFromSession);
  }

  function open() { loadP(); renderOverview(); }

  window.VOKABEL_STUFEN = { open, t, renderOverview, renderCat, renderStage, available, get view() { return V.view; }, _state: () => V };
})();
