/* easy Talk v71 – 🗂️ Karteikasten (Leitner-Wiederholung, Fächer 1–5) und 🎧 Hör-Vokabel (Wort hören, Bedeutung aus 4 wählen).
   Beide mit A–Z-Leiste nach dem Alphabet der Zielsprache. Wortschatz nur aus vorhandenen Quellen:
   500 Grundwörter (nur DE↔VN), Wortgruppen (Zählwörter, Zeitwörter, Anrede), Café/Markt-Vokabeln (ml_core). Keine neuen Wortlisten. */
(function () {
  "use strict";
  const LANGS = ["de", "vi", "th", "es", "en"];
  const KEY = "easytalk_kartei_v1";
  const BOX_DAYS = { 1: 0, 2: 1, 3: 3, 4: 7, 5: 14 };
  const NEW_PER_DAY = 5;
  const ROUND = 10;
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const A = () => window.__satzbau || {};
  const srcLang = () => { const s = window.ML && window.ML.src; return LANGS.indexOf(s) >= 0 ? s : "de"; };
  const tgtLang = () => { const s = window.ML && window.ML.tgt; return LANGS.indexOf(s) >= 0 ? s : "vi"; };
  const uiLang = () => { const s = (window.I18N && window.I18N.ui) || srcLang(); return LANGS.indexOf(s) >= 0 ? s : "de"; };
  const langName = (l) => (window.ML && window.ML.langName) ? window.ML.langName(l, uiLang()) : l;
  const storeKey = () => (window.ML && window.ML.storeKey) ? window.ML.storeKey(KEY) : KEY;
  const norm = (s) => String(s || "").toLowerCase().replace(/\s+/g, " ").trim();

  /* ---------- Texte (Menüsprache) ---------- */
  const T = {
    kartei: { de: "Karteikasten", vi: "Hộp thẻ ghi nhớ", th: "กล่องบัตรคำ", es: "Caja de tarjetas", en: "Flashcard box" },
    karteiSub: { de: "Wiederholen, wenn es fällig ist", vi: "Ôn lại khi đến hạn", th: "ทบทวนเมื่อถึงกำหนด", es: "Repasa cuando toca", en: "Review when it's due" },
    hoer: { de: "Hör-Vokabel", vi: "Nghe từ vựng", th: "ฟังคำศัพท์", es: "Vocabulario escuchando", en: "Listening vocabulary" },
    hoerSub: { de: "Wort hören, Bedeutung aus 4 wählen", vi: "Nghe từ, chọn nghĩa trong 4 đáp án", th: "ฟังคำ เลือกความหมายจาก 4 ตัวเลือก", es: "Escucha la palabra y elige el significado entre 4", en: "Hear the word, pick the meaning out of 4" },
    intro: { de: "Wähle oben einen Buchstaben oder „Alle“ und dann eine Übung.", vi: "Chọn một chữ cái ở trên hoặc „Tất cả“, rồi chọn bài tập.", th: "เลือกตัวอักษรด้านบนหรือ „ทั้งหมด“ แล้วเลือกแบบฝึก", es: "Elige arriba una letra o «Todas» y luego un ejercicio.", en: "Pick a letter above or “All”, then choose an exercise." },
    alle: { de: "Alle", vi: "Tất cả", th: "ทั้งหมด", es: "Todas", en: "All" },
    sortAz: { de: "A–Z sortieren", vi: "Sắp xếp A–Z", th: "เรียงตามตัวอักษร", es: "Ordenar A–Z", en: "Sort A–Z" },
    words: { de: "Wörter", vi: "từ", th: "คำ", es: "palabras", en: "words" },
    dueToday: { de: "heute fällig", vi: "đến hạn hôm nay", th: "ถึงกำหนดวันนี้", es: "pendientes hoy", en: "due today" },
    newWords: { de: "neue Wörter", vi: "từ mới", th: "คำใหม่", es: "palabras nuevas", en: "new words" },
    newToday: { de: "heute neu", vi: "mới hôm nay", th: "ใหม่วันนี้", es: "nuevas hoy", en: "new today" },
    box: { de: "Fach", vi: "Ngăn", th: "ช่อง", es: "Cajón", en: "Box" },
    boxes: { de: "Fächer", vi: "Các ngăn", th: "ช่องต่าง ๆ", es: "Cajones", en: "Boxes" },
    start: { de: "Start", vi: "Bắt đầu", th: "เริ่ม", es: "Empezar", en: "Start" },
    moreNew: { de: "Noch 5 neue Wörter", vi: "Thêm 5 từ mới", th: "เพิ่มอีก 5 คำใหม่", es: "5 palabras nuevas más", en: "5 more new words" },
    doneToday: { de: "Für heute geschafft! 🎉", vi: "Hôm nay xong rồi! 🎉", th: "วันนี้เสร็จแล้ว! 🎉", es: "¡Listo por hoy! 🎉", en: "Done for today! 🎉" },
    nothingDue: { de: "Gerade ist nichts fällig.", vi: "Hiện không có gì đến hạn.", th: "ตอนนี้ไม่มีอะไรถึงกำหนด", es: "Ahora mismo no hay nada pendiente.", en: "Nothing is due right now." },
    tapReveal: { de: "Tippen zum Aufdecken", vi: "Chạm để xem đáp án", th: "แตะเพื่อดูคำตอบ", es: "Toca para ver la respuesta", en: "Tap to reveal" },
    know: { de: "Gewusst", vi: "Biết rồi", th: "รู้แล้ว", es: "Lo sabía", en: "Knew it" },
    again: { de: "Nochmal", vi: "Học lại", th: "อีกครั้ง", es: "Otra vez", en: "Again" },
    listen: { de: "Anhören", vi: "Nghe", th: "ฟัง", es: "Escuchar", en: "Listen" },
    slow: { de: "Langsam", vi: "Chậm", th: "ช้า", es: "Lento", en: "Slow" },
    replay: { de: "Nochmal hören", vi: "Nghe lại", th: "ฟังอีกครั้ง", es: "Escuchar otra vez", en: "Listen again" },
    whichMeaning: { de: "Was bedeutet das Wort?", vi: "Từ này nghĩa là gì?", th: "คำนี้แปลว่าอะไร", es: "¿Qué significa la palabra?", en: "What does the word mean?" },
    correct: { de: "Richtig!", vi: "Đúng rồi!", th: "ถูกต้อง!", es: "¡Correcto!", en: "Correct!" },
    wrong: { de: "Leider falsch", vi: "Chưa đúng", th: "ยังไม่ถูก", es: "Incorrecto", en: "Not quite" },
    next: { de: "Weiter", vi: "Tiếp", th: "ต่อไป", es: "Siguiente", en: "Next" },
    card: { de: "Karte", vi: "Thẻ", th: "บัตร", es: "Tarjeta", en: "Card" },
    question: { de: "Frage", vi: "Câu", th: "ข้อ", es: "Pregunta", en: "Question" },
    of: { de: "von", vi: "trên", th: "จาก", es: "de", en: "of" },
    roundDone: { de: "Runde geschafft!", vi: "Hoàn thành vòng!", th: "จบรอบแล้ว!", es: "¡Ronda terminada!", en: "Round complete!" },
    result: { de: "Ergebnis", vi: "Kết quả", th: "ผลลัพธ์", es: "Resultado", en: "Result" },
    rightN: { de: "richtig", vi: "đúng", th: "ถูก", es: "correctas", en: "correct" },
    knewN: { de: "gewusst", vi: "biết", th: "รู้", es: "sabidas", en: "known" },
    againN: { de: "nochmal", vi: "học lại", th: "อีกครั้ง", es: "otra vez", en: "again" },
    savedErr: { de: "Fehler wurden unter „Meine Fehler“ gespeichert.", vi: "Các lỗi đã được lưu trong „Lỗi của tôi“.", th: "ข้อที่ผิดถูกบันทึกไว้ใน „ข้อผิดพลาดของฉัน“", es: "Los errores se han guardado en «Mis errores».", en: "Mistakes were saved under “My mistakes”." },
    retry: { de: "Nochmal üben", vi: "Luyện lại", th: "ฝึกอีกครั้ง", es: "Practicar otra vez", en: "Practise again" },
    toOverview: { de: "Zur Übersicht", vi: "Về tổng quan", th: "กลับไปหน้าหลัก", es: "A la vista general", en: "Back to overview" },
    back: { de: "Zurück", vi: "Quay lại", th: "กลับ", es: "Atrás", en: "Back" },
    tooFew: { de: "Für diese Auswahl gibt es zu wenige Wörter.", vi: "Lựa chọn này có quá ít từ.", th: "ตัวเลือกนี้มีคำน้อยเกินไป", es: "Hay muy pocas palabras para esta selección.", en: "Too few words for this selection." },
    noAudio: { de: "Kein Ton verfügbar", vi: "Không có âm thanh", th: "ไม่มีเสียง", es: "Sin audio disponible", en: "No audio available" },
    inBox: { de: "kommt in Fach", vi: "chuyển sang ngăn", th: "ไปที่ช่อง", es: "pasa al cajón", en: "goes to box" },
    backToBox1: { de: "zurück in Fach 1", vi: "về lại ngăn 1", th: "กลับไปช่อง 1", es: "vuelve al cajón 1", en: "back to box 1" },
    lastRound: { de: "Letzte Runde", vi: "Vòng gần nhất", th: "รอบล่าสุด", es: "Última ronda", en: "Last round" },
    bestScore: { de: "Bestwert", vi: "Kỷ lục", th: "คะแนนสูงสุด", es: "Mejor resultado", en: "Best score" },
    heardN: { de: "gehörte Wörter", vi: "từ đã nghe", th: "คำที่ฟังแล้ว", es: "palabras escuchadas", en: "words heard" },
    mistakesN: { de: "Fehler", vi: "lỗi", th: "ข้อผิดพลาด", es: "errores", en: "mistakes" },
    noRound: { de: "noch keine Runde", vi: "chưa có vòng nào", th: "ยังไม่มีรอบ", es: "aún sin ronda", en: "no round yet" },
    howTo: { de: "So geht’s", vi: "Cách chơi", th: "วิธีเล่น", es: "Así funciona", en: "How it works" },
    how1: { de: "Wort anhören – beliebig oft", vi: "Nghe từ – bao nhiêu lần cũng được", th: "ฟังคำ – กี่ครั้งก็ได้", es: "Escucha la palabra, las veces que quieras", en: "Listen to the word as often as you like" },
    how2: { de: "Bedeutung aus 4 wählen", vi: "Chọn nghĩa trong 4 đáp án", th: "เลือกความหมายจาก 4 ตัวเลือก", es: "Elige el significado entre 4", en: "Pick the meaning out of 4" },
    how3: { de: "Auflösung ansehen und weiter", vi: "Xem đáp án rồi tiếp tục", th: "ดูเฉลยแล้วไปต่อ", es: "Mira la solución y sigue", en: "See the answer and continue" },
    kHow1: { de: "Bedeutung lesen und Zielwort überlegen", vi: "Đọc nghĩa và nghĩ ra từ cần học", th: "อ่านความหมายแล้วนึกถึงคำศัพท์", es: "Lee el significado y piensa la palabra", en: "Read the meaning and think of the word" },
    kHow2: { de: "Aufdecken und anhören", vi: "Lật thẻ và nghe", th: "เปิดบัตรแล้วฟัง", es: "Descubre y escucha", en: "Reveal and listen" },
    kHow3: { de: "Gewusst → nächstes Fach, Nochmal → Fach 1", vi: "Biết rồi → ngăn tiếp theo, Học lại → ngăn 1", th: "รู้แล้ว → ช่องถัดไป, อีกครั้ง → ช่อง 1", es: "Lo sabía → siguiente cajón, Otra vez → cajón 1", en: "Knew it → next box, Again → box 1" },
    letters: { de: "Buchstabe", vi: "Chữ cái", th: "ตัวอักษร", es: "Letra", en: "Letter" },
  };
  const t = (k) => { const o = T[k]; return o ? (o[uiLang()] || o.de) : k; };

  /* ---------- Alphabet ---------- */
  const ABC = {
    vi: ["A", "Ă", "Â", "B", "C", "D", "Đ", "E", "Ê", "G", "H", "I", "K", "L", "M", "N", "O", "Ô", "Ơ", "P", "Q", "R", "S", "T", "U", "Ư", "V", "X", "Y"],
    es: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "Ñ", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"],
    th: ["ก", "ข", "ฃ", "ค", "ฅ", "ฆ", "ง", "จ", "ฉ", "ช", "ซ", "ฌ", "ญ", "ฎ", "ฏ", "ฐ", "ฑ", "ฒ", "ณ", "ด", "ต", "ถ", "ท", "ธ", "น", "บ", "ป", "ผ", "ฝ", "พ", "ฟ", "ภ", "ม", "ย", "ร", "ล", "ว", "ศ", "ษ", "ส", "ห", "ฬ", "อ", "ฮ"],
    de: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
    en: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
  };
  const TH_LEAD = "เแโใไ";
  const VN_KEEP = { "\u0306": 1, "\u0302": 1, "\u031B": 1 }; // Breve, Zirkumflex, Horn bleiben; Tonzeichen fallen weg
  function firstLetter(s) { const m = String(s || "").normalize("NFC").match(/\p{L}/u); return m ? m[0] : ""; }
  function letterOf(word, lang) {
    const w = String(word || "").normalize("NFC");
    if (lang === "th") {
      const chars = Array.from(w);
      let i = 0;
      while (i < chars.length && !/[\u0E01-\u0E2E]/.test(chars[i])) i++;
      if (i < chars.length && TH_LEAD.indexOf(chars[i]) >= 0) { i++; while (i < chars.length && !/[\u0E01-\u0E2E]/.test(chars[i])) i++; }
      return i < chars.length ? chars[i] : "";
    }
    const c = firstLetter(w);
    if (!c) return "";
    if (lang === "vi") {
      if (c === "đ" || c === "Đ") return "Đ";
      const kept = Array.from(c.normalize("NFD")).filter((ch) => !/\p{M}/u.test(ch) || VN_KEEP[ch]).join("").normalize("NFC").toUpperCase();
      return kept;
    }
    if (lang === "es") {
      if (c === "ñ" || c === "Ñ") return "Ñ";
      return c.normalize("NFD").replace(/\p{M}/gu, "").toUpperCase();
    }
    if (lang === "de") {
      const u = c.toUpperCase();
      if (u === "Ä") return "A"; if (u === "Ö") return "O"; if (u === "Ü") return "U"; if (c === "ß") return "S";
      return u.normalize("NFD").replace(/\p{M}/gu, "");
    }
    return c.normalize("NFD").replace(/\p{M}/gu, "").toUpperCase();
  }
  function sortKey(word, lang) {
    let w = String(word || "").normalize("NFC").toLowerCase();
    if (lang === "th") {
      const chars = Array.from(w);
      let i = 0;
      while (i < chars.length && !/[\u0E01-\u0E2E]/.test(chars[i])) i++;
      if (i < chars.length && TH_LEAD.indexOf(chars[i]) >= 0) { const lead = chars.splice(i, 1)[0]; chars.push(lead); }
      w = chars.join("");
    }
    return w;
  }
  function compareWords(a, b, lang) {
    const loc = lang === "vi" ? "vi" : lang === "th" ? "th" : lang === "es" ? "es" : lang === "de" ? "de" : "en";
    const ka = sortKey(a, lang), kb = sortKey(b, lang);
    if (lang === "vi" || lang === "th") { const la = letterOf(a, lang), lb = letterOf(b, lang); const ia = ABC[lang].indexOf(la), ib = ABC[lang].indexOf(lb); if (ia !== ib) return ia - ib; }
    return ka.localeCompare(kb, loc) || String(a).localeCompare(String(b), loc);
  }
  const alphabet = (lang) => (ABC[lang] || ABC.en).slice();

  /* ---------- Wortschatz ---------- */
  function mlText(id, lang, base) {
    if (lang === "vi") return base.t;
    if (lang === "de") return base.d;
    const e = ((window.ML_CORE || {}).vocab || {})[id];
    return e && e[lang] ? String(e[lang]).split(" ~ ")[0].trim() : "";
  }
  function mlAudio(id, lang) {
    const p = lang === "vi" ? "audio/" + id : "audio/ml/" + lang + "/v-" + id;
    return { n: p + "_normal.mp3", s: lang === "vi" ? null : p + "_slow.mp3" };
  }
  function pool(src, tgt) {
    src = src || srcLang(); tgt = tgt || tgtLang();
    const out = [], seen = new Set();
    const add = (id, w, m, au) => {
      w = String(w || "").trim(); m = String(m || "").trim();
      if (!w || !m) return;
      const k = norm(w);
      if (seen.has(k)) return;
      seen.add(k);
      out.push({ id, w, m, audio: au.n, slow: au.s || null, letter: letterOf(w, tgt) });
    };
    if ((src === "de" && tgt === "vi") || (src === "vi" && tgt === "de")) {
      (((window.W500 || {}).words) || []).forEach((x) => {
        const nr = String(x[0]).padStart(3, "0");
        add("w500:" + x[0], tgt === "vi" ? x[2] : x[1], tgt === "vi" ? x[1] : x[2], { n: "audio/w500/" + tgt + "/" + nr + "_normal.mp3", s: tgt === "vi" ? "audio/w500/vi/" + nr + "_slow.mp3" : null });
      });
    }
    const WG = (window.WORTGRUPPEN_DATA || {}).cats || {};
    Object.keys(WG).forEach((c) => ((WG[c].items || {})[tgt] || []).forEach((x) => {
      add("wg:" + c + ":" + x.id, x.w, (x.m || {})[src], { n: "audio/wg/" + tgt + "/wg-" + c + "-" + tgt + "-" + x.id + "-w.mp3", s: null });
    }));
    const V = (window.SATZBAU_DATA || {}).vocab || {};
    ["cafe", "markt"].forEach((k) => (V[k] || []).forEach((x) => add("ml:" + x.id, mlText(x.id, tgt, x), mlText(x.id, src, x), mlAudio(x.id, tgt))));
    return out;
  }
  function filtered(letter) {
    const p = pool();
    return !letter || letter === "*" ? p : p.filter((x) => x.letter === letter);
  }
  function letterCounts() {
    const c = {};
    pool().forEach((x) => { c[x.letter] = (c[x.letter] || 0) + 1; });
    return c;
  }

  /* ---------- Karteikasten-Speicher (Leitner) ---------- */
  function dayStr(d) { const x = d || new Date(); const m = x.getMonth() + 1, dd = x.getDate(); return x.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (dd < 10 ? "0" : "") + dd; }
  function addDays(n) { const d = new Date(); d.setDate(d.getDate() + (n || 0)); return dayStr(d); }
  function load() {
    try { const raw = localStorage.getItem(storeKey()); const p = raw ? JSON.parse(raw) : null; if (p && typeof p === "object" && p.cards) { p.newDays = p.newDays || {}; return p; } } catch (e) {}
    return { cards: {}, newDays: {} };
  }
  function save(db) { try { localStorage.setItem(storeKey(), JSON.stringify(db)); } catch (e) {} }
  function newAllowance(db) { return Math.max(0, NEW_PER_DAY - (db.newDays[dayStr()] || 0)); }
  function isDue(c) { return !!c && c.due <= dayStr(); }
  // Warteschlange: fällige Karten (älteste zuerst) + neue Wörter in kleinen Portionen
  function queue(letter, alpha) {
    const db = load();
    const list = filtered(letter);
    const due = list.filter((x) => isDue(db.cards[x.id]));
    due.sort((a, b) => (db.cards[a.id].due < db.cards[b.id].due ? -1 : db.cards[a.id].due > db.cards[b.id].due ? 1 : db.cards[a.id].box - db.cards[b.id].box));
    const fresh = list.filter((x) => !db.cards[x.id]).slice(0, newAllowance(db));
    let q = due.concat(fresh);
    if (alpha) q = q.slice().sort((a, b) => compareWords(a.w, b.w, tgtLang()));
    return { q, due: due.length, fresh: fresh.length, newLeft: list.filter((x) => !db.cards[x.id]).length };
  }
  function boxCounts(letter) {
    const db = load();
    const c = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, neu: 0 };
    filtered(letter).forEach((x) => { const k = db.cards[x.id]; if (!k) c.neu++; else c[Math.min(5, Math.max(1, k.box || 1))]++; });
    return c;
  }
  function introduce(db, id) {
    if (db.cards[id]) return;
    db.cards[id] = { box: 1, due: dayStr(), intro: dayStr() };
    db.newDays[dayStr()] = (db.newDays[dayStr()] || 0) + 1;
  }
  function grade(id, ok) {
    const db = load();
    introduce(db, id);
    const c = db.cards[id];
    if (ok) { c.box = Math.min(5, (c.box || 1) + 1); c.due = addDays(BOX_DAYS[c.box]); }
    else { c.box = 1; c.due = dayStr(); }
    c.last = dayStr();
    save(db);
    return c.box;
  }
  function addNewBatch() { const db = load(); db.newDays[dayStr()] = (db.newDays[dayStr()] || 0) - NEW_PER_DAY; save(db); }
  function recordError(x, game) {
    if (!window.MEINE_FEHLER) return;
    window.MEINE_FEHLER.recordWrong({ id: "vk:" + tgtLang() + ":" + x.id, game, prompt: x.m, answer: x.w, meaning: x.m, audioUrl: x.audio || "" });
  }

  /* ---------- Hör-Vokabel-Statistik (je Sprachpaar, im Karteikasten-Speicher) ---------- */
  function hoerStats() { const db = load(); const h = db.hoer || {}; return { last: h.last || null, best: h.best || null, heard: h.heard || 0, mistakes: h.mistakes || 0, rounds: h.rounds || 0 }; }
  function recordHoerRound(ok, total, bad) {
    const db = load();
    const h = db.hoer || { heard: 0, mistakes: 0, rounds: 0 };
    h.last = { ok: ok, total: total };
    if (!h.best || ok / total > h.best.ok / h.best.total) h.best = { ok: ok, total: total };
    h.heard = (h.heard || 0) + total;
    h.mistakes = (h.mistakes || 0) + bad;
    h.rounds = (h.rounds || 0) + 1;
    db.hoer = h;
    save(db);
  }

  /* ---------- Audio ---------- */
  let playEl = null;
  function play(url) {
    if (!url) return;
    try {
      if (!playEl) { playEl = new Audio(); playEl.preload = "auto"; playEl.playsInline = true; playEl.setAttribute("playsinline", "true"); }
      playEl.pause();
      if (playEl.getAttribute("src") !== url) playEl.setAttribute("src", url);
      playEl.currentTime = 0;
      const p = playEl.play(); if (p && p.catch) p.catch(() => {});
    } catch (e) {}
  }
  function stopAudio() { if (playEl) { try { playEl.pause(); } catch (e) {} } }
  function shuffle(a) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const x = r[i]; r[i] = r[j]; r[j] = x; } return r; }

  /* ---------- Bildschirm ---------- */
  let screen = null;
  function ensure() {
    if (screen) return screen;
    screen = document.getElementById("screen-vokueb");
    if (!screen) { screen = document.createElement("section"); screen.className = "screen ext-screen"; screen.id = "screen-vokueb"; document.getElementById("app").appendChild(screen); }
    return screen;
  }
  function showOnly() { ensure(); document.querySelectorAll("#app .screen").forEach((s) => s.classList.remove("on")); screen.classList.add("on"); }
  function head(title, sub, backId) {
    const backIco = A().iconBack ? A().iconBack() : "←";
    const gearIco = A().iconGear ? A().iconGear() : "⚙";
    return '<div class="ext-head"><button type="button" class="icon-btn" id="' + backId + '" aria-label="' + esc(t("back")) + '">' + backIco + "</button>" +
      '<div class="ext-title"><h2>' + esc(title) + "</h2>" + (sub ? '<div class="ext-sub">' + sub + "</div>" : "") + "</div>" +
      '<button type="button" class="icon-btn btn-settings" id="vk-gear" aria-label="Einstellungen">' + gearIco + "</button></div>";
  }
  const pairSub = () => '<span data-noi18n>' + esc(langName(srcLang()) + " → " + langName(tgtLang())) + "</span>";
  function wireGear() { const g = $("#vk-gear", screen); if (g && A().renderSettings) g.addEventListener("click", () => { stopAudio(); A().renderSettings(); }); }
  function goWortMenu() { stopAudio(); S = null; if (window.HOME) window.HOME.go("wort"); }

  let letter = "*";
  let alpha = false;
  let S = null;

  function letterBar() {
    const counts = letterCounts();
    const total = pool().length;
    const btn = (l, label, n) => '<button type="button" class="vk-letter' + (letter === l ? " on" : "") + (n ? "" : " empty") + '" data-vk-letter="' + esc(l) + '"' + (n ? "" : " disabled") + ' lang="' + (l === "*" ? uiLang() : tgtLang()) + '" data-noi18n aria-pressed="' + (letter === l) + '">' + esc(label) + '<small>' + n + "</small></button>";
    return '<div class="vk-letters" role="group" aria-label="' + esc(t("letters")) + '">' + btn("*", t("alle"), total) + alphabet(tgtLang()).map((l) => btn(l, l, counts[l] || 0)).join("") + "</div>" +
      '<div class="vk-tools"><label class="vk-sort"><input type="checkbox" id="vk-alpha"' + (alpha ? " checked" : "") + '> <span>' + esc(t("sortAz")) + '</span></label><span class="vk-count">' + filtered(letter).length + " " + esc(plural(filtered(letter).length, "words")) + "</span></div>";
  }
  function wireLetterBar(rerender) {
    screen.querySelectorAll("[data-vk-letter]").forEach((b) => b.addEventListener("click", () => { if (b.disabled) return; letter = b.dataset.vkLetter; rerender(); }));
    const a = $("#vk-alpha", screen); if (a) a.addEventListener("change", () => { alpha = a.checked; rerender(); });
    const on = $(".vk-letter.on", screen); if (on && on.scrollIntoView) { try { on.scrollIntoView({ inline: "center", block: "nearest" }); } catch (e) {} }
  }

  /* ---------- Übersicht ---------- */
  function open() { S = null; stopAudio(); renderOverview(); }
  function renderOverview() {
    showOnly(); S = null;
    if (letter !== "*" && !letterCounts()[letter]) letter = "*";
    const Q = queue(letter, alpha);
    const bc = boxCounts(letter);
    const n = filtered(letter).length;
    const boxes = [1, 2, 3, 4, 5].map((b) => '<div class="vk-box b' + b + '"><span class="bn">' + esc(t("box")) + " " + b + '</span><span class="bc">' + bc[b] + '</span><span class="bd">' + BOX_DAYS[b] + " " + esc(dayWord(BOX_DAYS[b])) + "</span></div>").join("") +
      '<div class="vk-box bnew"><span class="bn">' + esc(t("newWords")) + '</span><span class="bc">' + bc.neu + '</span><span class="bd">&nbsp;</span></div>';
    const canStart = Q.q.length > 0;
    const moreNew = !canStart && Q.newLeft > 0;
    screen.innerHTML = head(esc("🗂️ " + t("kartei") + " · 🎧 " + t("hoer")), pairSub(), "vk-back") +
      '<div class="ext-body vk-body">' + letterBar() +
      '<p class="vk-intro">' + esc(t("intro")) + "</p>" +
      '<div class="vk-modes">' +
        '<div class="ext-card vk-mode"><div class="vk-mode-h"><span class="ico">🗂️</span><b>' + esc(t("kartei")) + '</b></div><p class="vk-mode-s">' + esc(t("karteiSub")) + "</p>" +
          '<div class="vk-stats"><span><b>' + Q.due + "</b> " + esc(t("dueToday")) + "</span><span><b>" + Q.fresh + "</b> " + esc(t("newToday")) + "</span></div>" +
          '<div class="vk-boxes" aria-label="' + esc(t("boxes")) + '">' + boxes + "</div>" +
          '<div class="vk-ipad vk-khow"><div class="vk-how-h">' + esc(t("howTo")) + "</div>" + howList([["💭", "kHow1"], ["👀", "kHow2"], ["🗂️", "kHow3"]]) + "</div>" +
          (canStart ? '<button type="button" class="btn btn-cta vk-start" data-vk-start="kartei">' + esc(t("start")) + " · " + Q.q.length + " " + esc(plural(Q.q.length, "card")) + "</button>"
            : moreNew ? '<button type="button" class="btn btn-cta vk-start" data-vk-more="1">' + esc(t("moreNew")) + "</button>"
            : '<div class="vk-done">' + esc(Q.newLeft ? t("doneToday") : t("nothingDue")) + "</div>") +
        "</div>" +
        '<div class="ext-card vk-mode"><div class="vk-mode-h"><span class="ico">🎧</span><b>' + esc(t("hoer")) + '</b></div><p class="vk-mode-s">' + esc(t("hoerSub")) + "</p>" +
          hoerExtra() +
          (n >= 1 && pool().length >= 4 ? '<button type="button" class="btn btn-cta vk-start" data-vk-start="hoer">' + esc(t("start")) + " · " + Math.min(ROUND, n) + " " + esc(plural(Math.min(ROUND, n), "question")) + "</button>"
            : '<div class="vk-done">' + esc(t("tooFew")) + "</div>") +
        "</div>" +
      "</div></div>";
    $("#vk-back", screen).addEventListener("click", goWortMenu);
    wireGear();
    wireLetterBar(renderOverview);
    screen.querySelectorAll("[data-vk-start]").forEach((b) => b.addEventListener("click", () => { if (b.dataset.vkStart === "kartei") startKartei(); else startHoer(); }));
    const mn = $("[data-vk-more]", screen); if (mn) mn.addEventListener("click", () => { addNewBatch(); startKartei(); });
  }
  function plural(n, k) {
    const one = t(k), u = uiLang();
    if (n === 1) return k === "words" ? ({ de: "Wort", en: "word", es: "palabra" }[u] || one) : one;
    if (k === "card") return { de: "Karten", en: "cards", es: "tarjetas" }[u] || one;
    if (k === "words") return { de: "Wörter", en: "words", es: "palabras" }[u] || one;
    return { de: "Fragen", en: "questions", es: "preguntas" }[u] || one;
  }
  function howList(items) {
    return '<ul class="vk-how">' + items.map((it) => '<li><span class="hi" aria-hidden="true">' + it[0] + '</span><span>' + esc(t(it[1])) + "</span></li>").join("") + "</ul>";
  }
  // Nur auf dem iPad sichtbar (CSS): Statistik + „So geht's“ füllen die Hör-Vokabel-Karte
  function hoerExtra() {
    const h = hoerStats();
    const fmt = (x) => (x ? x.ok + " / " + x.total : "–");
    const tile = (ico, val, lbl, cls) => '<div class="vk-stat ' + (cls || "") + '"><span class="si" aria-hidden="true">' + ico + '</span><span class="sv">' + esc(val) + '</span><span class="sl">' + esc(lbl) + "</span></div>";
    return '<div class="vk-ipad vk-hextra"><div class="vk-hstats">' +
      tile("🕘", fmt(h.last), h.last ? t("lastRound") : t("noRound")) +
      tile("🏆", fmt(h.best), t("bestScore"), "best") +
      tile("🎧", String(h.heard), t("heardN")) +
      tile("❌", String(h.mistakes), t("mistakesN"), "bad") +
      '</div><div class="vk-how-h">' + esc(t("howTo")) + "</div>" + howList([["🔊", "how1"], ["👆", "how2"], ["✅", "how3"]]) + "</div>";
  }
  function dayWord(n) {
    const u = uiLang();
    if (u === "de") return n === 1 ? "Tag" : "Tage";
    if (u === "en") return n === 1 ? "day" : "days";
    if (u === "es") return n === 1 ? "día" : "días";
    if (u === "vi") return "ngày";
    return "วัน";
  }

  /* ---------- Karteikasten ---------- */
  function startKartei() {
    const Q = queue(letter, alpha);
    if (!Q.q.length) return renderOverview();
    S = { mode: "kartei", q: Q.q, i: 0, revealed: false, ok: 0, bad: 0, hadErr: false };
    renderKartei();
  }
  function renderKartei() {
    showOnly();
    if (S.i >= S.q.length) return renderDone();
    const x = S.q[S.i];
    const db = load();
    const c = db.cards[x.id];
    const boxLbl = c ? t("box") + " " + c.box : t("newWords");
    screen.innerHTML = head(esc("🗂️ " + t("kartei")), esc(t("card")) + " " + (S.i + 1) + " " + esc(t("of")) + " " + S.q.length + " · " + esc(boxLbl), "vk-s-back") +
      '<div class="ext-body vk-body"><div class="ext-card vk-card" id="vk-card" role="button" tabindex="0">' +
        '<div class="vk-kicker" lang="' + srcLang() + '">' + esc(langName(srcLang())) + "</div>" +
        '<div class="vk-prompt" lang="' + srcLang() + '" data-noi18n>' + esc(x.m) + "</div>" +
        (S.revealed
          ? '<div class="vk-divider"></div><div class="vk-answer" lang="' + tgtLang() + '" data-noi18n>' + esc(x.w) + "</div>" + audioRow(x)
          : '<div class="vk-hint">👆 ' + esc(t("tapReveal")) + "</div>") +
      "</div></div>" +
      '<div class="ext-foot vk-foot">' + (S.revealed
        ? '<button type="button" class="btn vk-again" id="vk-again">✗ ' + esc(t("again")) + '</button><button type="button" class="btn btn-cta vk-know" id="vk-know">✓ ' + esc(t("know")) + "</button>"
        : '<button type="button" class="btn btn-cta" id="vk-reveal">👆 ' + esc(t("tapReveal")) + "</button>") + "</div>";
    $("#vk-s-back", screen).addEventListener("click", () => { stopAudio(); renderOverview(); });
    wireGear();
    const reveal = () => { if (!S.revealed) { S.revealed = true; renderKartei(); play(x.audio); } };
    const card = $("#vk-card", screen); card.addEventListener("click", (e) => { if (e.target.closest("[data-vk-audio]")) return; reveal(); });
    const rb = $("#vk-reveal", screen); if (rb) rb.addEventListener("click", reveal);
    wireAudio(x);
    const ag = $("#vk-again", screen), kn = $("#vk-know", screen);
    if (ag) ag.addEventListener("click", () => { grade(x.id, false); recordError(x, "🗂️ " + t("kartei")); S.bad++; S.hadErr = true; S.i++; S.revealed = false; renderKartei(); });
    if (kn) kn.addEventListener("click", () => { grade(x.id, true); S.ok++; S.i++; S.revealed = false; renderKartei(); });
  }
  function audioRow(x) {
    if (!x.audio) return "";
    return '<div class="vk-audio"><button type="button" class="ext-play-slow vk-play" data-vk-audio="' + esc(x.audio) + '">🔊 ' + esc(t("listen")) + "</button>" +
      (x.slow ? '<button type="button" class="ext-play-slow vk-play" data-vk-audio="' + esc(x.slow) + '">🐢 ' + esc(t("slow")) + "</button>" : "") + "</div>";
  }
  function wireAudio() {
    screen.querySelectorAll("[data-vk-audio]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); play(b.dataset.vkAudio); }));
  }

  /* ---------- Hör-Vokabel ---------- */
  function startHoer() {
    const list = filtered(letter).filter((x) => x.audio);
    if (!list.length || pool().length < 4) return renderOverview();
    let items = alpha ? list.slice().sort((a, b) => compareWords(a.w, b.w, tgtLang())) : shuffle(list);
    items = items.slice(0, ROUND);
    S = { mode: "hoer", q: items.map((x) => ({ x, opts: options(x) })), i: 0, picked: null, ok: 0, bad: 0, hadErr: false };
    renderHoer();
    if (S.q.length) play(S.q[0].x.audio);
  }
  function options(x) {
    const all = pool();
    const used = new Set([norm(x.m)]);
    const same = all.filter((y) => y.letter === x.letter && y.id !== x.id);
    const rest = all.filter((y) => y.letter !== x.letter && y.id !== x.id);
    const out = [x];
    shuffle(same).concat(shuffle(rest)).forEach((y) => { if (out.length < 4 && !used.has(norm(y.m))) { used.add(norm(y.m)); out.push(y); } });
    return shuffle(out);
  }
  function renderHoer() {
    showOnly();
    if (S.i >= S.q.length) return renderDone();
    const cur = S.q[S.i], x = cur.x;
    const answered = S.picked != null;
    // Vor der Antwort steht das Zielwort nirgends im DOM (auch nicht in aria-label/title/data-Attributen).
    const opts = cur.opts.map((o, k) => {
      let cls = "";
      if (answered) { if (o.id === x.id) cls = " ok"; else if (o.id === S.picked) cls = " bad"; }
      return '<button type="button" class="vk-opt' + cls + '" data-vk-opt="' + k + '" lang="' + srcLang() + '" data-noi18n' + (answered ? " disabled" : "") + ">" + esc(o.m) + "</button>";
    }).join("");
    const right = answered && S.picked === x.id;
    screen.innerHTML = head(esc("🎧 " + t("hoer")), esc(t("question")) + " " + (S.i + 1) + " " + esc(t("of")) + " " + S.q.length, "vk-s-back") +
      '<div class="ext-body vk-body"><div class="ext-card vk-hear">' +
        '<div class="vk-hear-ico" aria-hidden="true">🎧</div>' +
        '<div class="vk-audio big"><button type="button" class="ext-play-slow vk-play" data-vk-audio="' + esc(x.audio) + '">🔊 ' + esc(t("replay")) + "</button>" +
          (x.slow ? '<button type="button" class="ext-play-slow vk-play" data-vk-audio="' + esc(x.slow) + '">🐢 ' + esc(t("slow")) + "</button>" : "") + "</div>" +
        '<div class="vk-q">' + esc(t("whichMeaning")) + "</div>" +
        '<div class="vk-opts">' + opts + "</div>" +
        (answered ? '<div class="vk-fb ' + (right ? "ok" : "bad") + '">' + esc(right ? t("correct") : t("wrong")) +
          '<div class="vk-fb-ans"><span lang="' + tgtLang() + '" data-noi18n>' + esc(x.w) + '</span> = <span lang="' + srcLang() + '" data-noi18n>' + esc(x.m) + "</span></div></div>" : "") +
      "</div></div>" +
      '<div class="ext-foot vk-foot">' + (answered ? '<button type="button" class="btn btn-cta" id="vk-next">' + esc(t("next")) + " →</button>" : "") + "</div>";
    $("#vk-s-back", screen).addEventListener("click", () => { stopAudio(); renderOverview(); });
    wireGear();
    wireAudio();
    screen.querySelectorAll("[data-vk-opt]").forEach((b) => b.addEventListener("click", () => {
      if (S.picked != null) return;
      const o = cur.opts[+b.dataset.vkOpt];
      S.picked = o.id;
      if (o.id === x.id) S.ok++; else { S.bad++; S.hadErr = true; recordError(x, "🎧 " + t("hoer")); }
      renderHoer();
      play(x.audio);
    }));
    const nb = $("#vk-next", screen);
    if (nb) nb.addEventListener("click", () => { S.i++; S.picked = null; renderHoer(); if (S.i < S.q.length) play(S.q[S.i].x.audio); });
  }

  /* ---------- Ergebnis ---------- */
  function renderDone() {
    showOnly(); stopAudio();
    const kartei = S.mode === "kartei";
    const total = S.q.length;
    if (!kartei && !S.saved && total) { recordHoerRound(S.ok, total, S.bad); S.saved = true; }
    screen.innerHTML = head(esc(kartei ? "🗂️ " + t("kartei") : "🎧 " + t("hoer")), esc(t("result")), "vk-s-back") +
      '<div class="ext-body vk-body"><div class="ext-card vk-result"><div class="vk-res-ico">🎉</div><div class="vk-res-h">' + esc(t("roundDone")) + "</div>" +
        '<div class="vk-res-n">' + S.ok + " / " + total + "</div>" +
        '<div class="vk-res-l">' + S.ok + " " + esc(kartei ? t("knewN") : t("rightN")) + " · " + S.bad + " " + esc(kartei ? t("againN") : t("wrong")) + "</div>" +
        (S.hadErr ? '<p class="vk-saved">' + esc(t("savedErr")) + "</p>" : "") +
      "</div></div>" +
      '<div class="ext-foot vk-foot"><button type="button" class="btn btn-ghost" id="vk-again-r">' + esc(t("retry")) + '</button><button type="button" class="btn btn-cta" id="vk-over">' + esc(t("toOverview")) + "</button></div>";
    $("#vk-s-back", screen).addEventListener("click", renderOverview);
    wireGear();
    $("#vk-over", screen).addEventListener("click", renderOverview);
    $("#vk-again-r", screen).addEventListener("click", () => { if (kartei) { renderOverview(); } else startHoer(); });
  }

  window.VOKABEL_UEBUNGEN = {
    open, renderOverview, startKartei, startHoer, pool, filtered, letterOf, alphabet, compareWords, letterCounts,
    queue, boxCounts, grade, load, save, storeKey, hoerStats, recordHoerRound, BOX_DAYS, NEW_PER_DAY, t, T,
    setLetter(l) { letter = l; }, get letter() { return letter; }, setAlpha(v) { alpha = !!v; },
    get session() { return S; }, dayStr, addDays,
  };
})();
