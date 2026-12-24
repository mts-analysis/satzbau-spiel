/* easy Talk v65 – Bereich „🔢 Zahlen“ (6 Übungen für alle 5 Ziel- & 5 Oberflächensprachen)
   1. Zahlen hören (Stufen 0–10, 11–100, 101–1.000, Große Zahlen)
   2. Zahl ↔ Wort (inkl. Sonderformen wie mốt, tư, lăm, linh/lẻ, nghìn/ngàn, เอ็ด, ยี่สิบ, veintiuno, quinientos)
   3. Preise & Geld (Markt, Café, Taxi, Laden + Kurzformen wie 50k, năm chục, hai trăm rưỡi)
   4. Uhrzeit & Datum (Uhrzeit, Wochentage, Monate, Datum)
   5. Alltagszahlen (Telefon, Hausnummer, Alter, Mengen, Stockwerk)
   6. Zahlen-Sprint (60 Sek. + lokaler Highscore) */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const A = () => window.__satzbau || {};
  const ML = () => window.ML || null;
  const DATA = () => window.ZAHLEN_DATA || null;
  const uiLang = () => (window.I18N && window.I18N.ui) || (ML() && ML().src) || "de";
  const srcLang = () => (ML() && ML().src) || "de";
  const tgtLang = () => (ML() && ML().tgt) || "vi";

  // 5-Sprachen-UI-Wörterbuch: [de, vi, th, es, en]
  const UI_IDX = { de: 0, vi: 1, th: 2, es: 3, en: 4 };
  const TR = {
    title_main: ["🔢 Zahlen", "🔢 Số đếm", "🔢 ตัวเลข", "🔢 Números", "🔢 Numbers"],
    sub_6ex: ["6 Übungen", "6 bài tập", "6 แบบฝึกหัด", "6 ejercicios", "6 exercises"],
    st_audios: ["Audios", "âm thanh", "เสียง", "audios", "audios"],
    st_tasks: ["Aufgaben", "câu", "ข้อ", "ejercicios", "items"],
    ex1_t: ["Zahlen hören", "Nghe số", "ฟังตัวเลข", "Escuchar números", "Listen to numbers"],
    ex1_s: ["Zahl hören & eintippen", "Nghe số và nhập vào", "ฟังแล้วพิมพ์ตัวเลข", "Escucha y escribe", "Hear & type digits"],
    ex1_h: ["🎧 Zahlen hören", "🎧 Nghe số", "🎧 ฟังตัวเลข", "🎧 Escuchar números", "🎧 Listen to numbers"],
    ex2_t: ["Zahl ↔ Wort", "Số ↔ Chữ", "เลข ↔ คำ", "Número ↔ Palabra", "Number ↔ Word"],
    ex2_s: ["Ziffer, Wort & Sonderformen", "Chữ số, cách đọc & dạng đặc biệt", "ตัวเลข คำอ่าน และรูปพิเศษ", "Cifra, palabra y formas especiales", "Digits, words & special forms"],
    ex2_h: ["🔀 Zahl ↔ Wort", "🔀 Số ↔ Chữ", "🔀 เลข ↔ คำ", "🔀 Número ↔ Palabra", "🔀 Number ↔ Word"],
    ex3_t: ["Preise & Geld", "Giá cả & Tiền", "ราคาและเงิน", "Precios y dinero", "Prices & Money"],
    ex3_s: ["Markt, Café, Taxi & Kurzformen", "Chợ, quán, taxi & cách nói tắt", "ตลาด คาเฟ่ แท็กซี่", "Mercado, café, taxi", "Market, café & taxi"],
    ex3_h: ["💰 Preise & Geld", "💰 Giá cả & Tiền", "💰 ราคาและเงิน", "💰 Precios y dinero", "💰 Prices & Money"],
    ex4_t: ["Uhrzeit & Datum", "Giờ & Ngày tháng", "เวลาและวันที่", "Hora y fecha", "Time & Date"],
    ex4_s: ["Uhrzeit, Tage, Monate & Datum", "Giờ, thứ, tháng & ngày", "เวลา วัน เดือน วันที่", "Hora, días, meses y fecha", "Time, days, months & dates"],
    ex4_h: ["🕒 Uhrzeit & Datum", "🕒 Giờ & Ngày tháng", "🕒 เวลาและวันที่", "🕒 Hora y fecha", "🕒 Time & Date"],
    ex5_t: ["Alltagszahlen", "Số đời sống", "เลขในชีวิตประจำวัน", "Números cotidianos", "Everyday numbers"],
    ex5_s: ["Telefon, Haus, Alter, Menge, Stock", "Điện thoại, số nhà, tuổi, tầng", "โทร บ้าน อายุ ปริมาณ ชั้น", "Teléfono, casa, edad, planta", "Phone, house, age, qty, floor"],
    ex5_h: ["🏠 Alltagszahlen", "🏠 Số đời sống", "🏠 เลขชีวิตประจำวัน", "🏠 Números cotidianos", "🏠 Everyday numbers"],
    ex6_t: ["Zahlen-Sprint", "Chạy nước rút số", "สปรินต์ตัวเลข", "Esprint numérico", "Number Sprint"],
    ex6_s: ["60 Sek. hören & eintippen", "60 giây nghe & gõ nhanh", "60 วิ ฟังและพิมพ์ให้ไว", "60 s escuchar y escribir", "60s hear & type fast"],
    ex6_h: ["⚡ Zahlen-Sprint", "⚡ Chạy nước rút số", "⚡ สปรินต์ตัวเลข", "⚡ Esprint numérico", "⚡ Number Sprint"],
    lvl_pick: ["Stufe wählen", "Chọn cấp độ", "เลือกระดับ", "Elegir nivel", "Choose level"],
    lvl1: ["0 – 10", "0 – 10", "0 – 10", "0 – 10", "0 – 10"],
    lvl1_s: ["Grundzahlen", "Số cơ bản", "เลขพื้นฐาน", "Básicos", "Basics"],
    lvl2: ["11 – 100", "11 – 100", "11 – 100", "11 – 100", "11 – 100"],
    lvl2_s: ["Zehner & Sonderformen", "Hàng chục", "หลักสิบ", "Decenas", "Tens & forms"],
    lvl3: ["101 – 1.000", "101 – 1.000", "101 – 1,000", "101 – 1.000", "101 – 1,000"],
    lvl3_s: ["Hunderter", "Hàng trăm", "หลักร้อย", "Centenas", "Hundreds"],
    lvl4: ["Große Zahlen", "Số lớn", "ตัวเลขมาก", "Números grandes", "Big numbers"],
    lvl4_s: ["Tausender & Millionen", "Nghìn & triệu", "พัน หมื่น แสน ล้าน", "Miles y millones", "Thousands & millions"],
    start_10: ["Start · 10 Aufgaben", "Bắt đầu · 10 câu", "เริ่ม · 10 ข้อ", "Empezar · 10 ejercicios", "Start · 10 items"],
    start_60: ["Start · 60 Sekunden", "Bắt đầu · 60 giây", "เริ่ม · 60 วินาที", "Empezar · 60 segundos", "Start · 60 seconds"],
    listen: ["Anhören", "Nghe", "ฟัง", "Escuchar", "Listen"],
    slow: ["Langsam", "Chậm", "ช้าลง", "Despacio", "Slow"],
    type_num: ["Zahl eintippen …", "Nhập số …", "พิมพ์ตัวเลข …", "Escribe el número …", "Type the number …"],
    type_price: ["Betrag eintippen …", "Nhập giá tiền …", "พิมพ์ราคา …", "Escribe el precio …", "Type the price …"],
    show_text: ["Text zeigen", "Hiện chữ", "แสดงข้อความ", "Ver texto", "Show text"],
    check: ["Prüfen", "Kiểm tra", "ตรวจคำตอบ", "Comprobar", "Check"],
    skip: ["Auflösen", "Xem đáp án", "เฉลย", "Mostrar", "Reveal"],
    next: ["Weiter →", "Tiếp theo →", "ข้อต่อไป →", "Siguiente →", "Next →"],
    done_btn: ["Ergebnis", "Kết quả", "ดูผล", "Resultado", "Results"],
    again: ["Nochmal", "Chơi lại", "เล่นอีกครั้ง", "Otra vez", "Play again"],
    menu_btn: ["Alle Zahlen-Übungen", "Tất cả bài số", "แบบฝึกหัดตัวเลขทั้งหมด", "Todos los ejercicios", "All number exercises"],
    ok_msg: ["✓ Richtig!", "✓ Chính xác!", "✓ ถูกต้อง!", "✓ ¡Correcto!", "✓ Correct!"],
    alt_msg: ["✓ Auch richtig! Gemeint war:", "✓ Cũng đúng! Đáp án chuẩn:", "✓ ก็ถูกต้อง! คำตอบที่ตั้งใจคือ:", "✓ ¡También vale! Se buscaba:", "✓ Also correct! Intended:"],
    bad_msg: ["✗ Nicht ganz. Richtig ist:", "✗ Chưa đúng. Đáp án đúng:", "✗ ยังไม่ถูก คำตอบที่ถูกคือ:", "✗ No del todo. Correcto:", "✗ Not quite. Correct:"],
    dir_mix: ["Gemischt", "Trộn lẫn", "ผสม", "Mezclado", "Mixed"],
    dir_nw: ["Ziffer → Wort", "Số → Chữ", "เลข → คำ", "Cifra → Palabra", "Digit → Word"],
    dir_wn: ["Wort → Ziffer", "Chữ → Số", "คำ → เลข", "Palabra → Cifra", "Word → Digit"],
    pick_word: ["Welches Wort passt zur Zahl?", "Cách đọc nào đúng với số này?", "คำอ่านใดตรงกับตัวเลขนี้?", "¿Qué palabra corresponde?", "Which word matches?"],
    pick_num: ["Welche Zahl passt zum Wort?", "Số nào đúng với cách đọc này?", "ตัวเลขใดตรงกับคำนี้?", "¿Qué número corresponde?", "Which number matches?"],
    pick_mean: ["Was bedeutet das?", "Câu này có nghĩa là gì?", "คำนี้หมายความว่าอะไร?", "¿Qué significa?", "What does this mean?"],
    pick_tgt: ["Wie sagt man das?", "Nói thế nào?", "พูดว่าอย่างไร?", "¿Cómo se dice?", "How do you say this?"],
    round_done: ["Runde fertig", "Hoàn thành", "จบรอบแล้ว", "Ronda terminada", "Round complete"],
    perfect: ["Stark! Alles richtig gelöst.", "Xuất sắc! Đúng hết rồi.", "ยอดเยี่ยม! ถูกทุกข้อ", "¡Genial! Todo correcto.", "Great! All correct."],
    errors_saved: ["Falsche Antworten findest du jetzt unter „Meine Fehler“.", "Các câu sai đã lưu vào mục „Lỗi của tôi“.", "ข้อที่ผิดถูกบันทึกใน „ข้อผิดพลาดของฉัน“ แล้ว", "Los errores están ahora en „Mis errores“.", "Mistakes are saved in “My mistakes”."],
    hs_label: ["Rekord", "Kỷ lục", "สถิติสูงสุด", "Récord", "Best"],
    hs_new: ["🏆 Neuer Rekord!", "🏆 Kỷ lục mới!", "🏆 สถิติใหม่!", "🏆 ¡Nuevo récord!", "🏆 New highscore!"],
    sprint_lead: ["Höre die Zahl, tippe die Ziffern ein und bestätige. So viele wie möglich in 60 Sekunden!", "Nghe số, nhập nhanh và xác nhận. Càng nhiều càng tốt trong 60 giây!", "ฟังตัวเลข พิมพ์แล้วกดตรวจ ให้ได้มากที่สุดใน 60 วินาที!", "Escucha el número, escríbelo y confirma. ¡Tantos como puedas en 60 s!", "Hear the number, type digits and submit. As many as you can in 60s!"],
    sprint_diff_1: ["Leicht (0–100)", "Dễ (0–100)", "ง่าย (0–100)", "Fácil (0–100)", "Easy (0–100)"],
    sprint_diff_2: ["Mittel (0–1.000)", "Trung bình (0–1.000)", "ปานกลาง (0–1,000)", "Medio (0–1.000)", "Medium (0–1,000)"],
    sprint_diff_3: ["Alle Zahlen", "Tất cả số", "ทุกตัวเลข", "Todos", "All numbers"],
    ctx_cafe: ["☕ Café", "☕ Quán cà phê", "☕ คาเฟ่", "☕ Café", "☕ Café"],
    ctx_markt: ["🥬 Markt", "🥬 Chợ", "🥬 ตลาด", "🥬 Mercado", "🥬 Market"],
    ctx_taxi: ["🚕 Taxi", "🚕 Taxi", "🚕 แท็กซี่", "🚕 Taxi", "🚕 Taxi"],
    ctx_laden: ["🛍️ Laden", "🛍️ Cửa hàng", "🛍️ ร้านค้า", "🛍️ Tienda", "🛍️ Shop"],
    ctx_restaurant: ["🍽️ Restaurant", "🍽️ Nhà hàng", "🍽️ ร้านอาหาร", "🍽️ Restaurante", "🍽️ Restaurant"],
    cat_time: ["🕒 Uhrzeit", "🕒 Giờ giấc", "🕒 เวลา", "🕒 Hora", "🕒 Time"],
    cat_day: ["📅 Wochentag", "📅 Thứ trong tuần", "📅 วันในสัปดาห์", "📅 Día", "📅 Weekday"],
    cat_month: ["🗓️ Monat", "🗓️ Tháng", "🗓️ เดือน", "🗓️ Mes", "🗓️ Month"],
    cat_date: ["📆 Datum", "📆 Ngày tháng", "📆 วันที่", "📆 Fecha", "📆 Date"],
    cat_phone: ["📞 Telefon", "📞 Điện thoại", "📞 โทรศัพท์", "📞 Teléfono", "📞 Phone"],
    cat_house: ["🏠 Hausnummer", "🏠 Số nhà", "🏠 บ้านเลขที่", "🏠 Número", "🏠 House no."],
    cat_age: ["🎂 Alter", "🎂 Tuổi", "🎂 อายุ", "🎂 Edad", "🎂 Age"],
    cat_qty: ["⚖️ Menge", "⚖️ Số lượng", "⚖️ ปริมาณ", "⚖️ Cantidad", "⚖️ Quantity"],
    cat_floor: ["🏢 Stockwerk", "🏢 Tầng", "🏢 ชั้น", "🏢 Planta", "🏢 Floor"],
    back_aria: ["Zurück", "Quay lại", "ย้อนกลับ", "Atrás", "Back"],
    settings_aria: ["Einstellungen", "Cài đặt", "ตั้งค่า", "Ajustes", "Settings"],
  };
  function L(k) {
    const arr = TR[k];
    if (!arr) return k;
    const i = UI_IDX[uiLang()];
    return arr[i != null ? i : 0] || arr[0];
  }

  // iOS-sicheres einzelnes Audio-Element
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
  function stopAudio() {
    try { if (player) { player.pause(); player.currentTime = 0; } } catch (e) {}
  }

  function settingsOpen() { const s = document.getElementById("screen-settings"); return !!(s && s.classList.contains("on")); }
  let sprintTimer = null;
  function clearSprintTimer() {
    if (sprintTimer) { clearInterval(sprintTimer); sprintTimer = null; }
  }
  function cleanup() {
    stopAudio();
    clearSprintTimer();
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Ziffern-Formatierung (Tausenderpunkt in DE/VI/ES, Komma in EN/TH)
  function fmtNum(n) {
    const s = String(n);
    const sep = (uiLang() === "en" || uiLang() === "th") ? "," : ".";
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  }

  // Thai-Ziffern ๐-๙ → 0-9
  const TH_DIGITS = { "๐":"0","๑":"1","๒":"2","๓":"3","๔":"4","๕":"5","๖":"6","๗":"7","๘":"8","๙":"9" };
  function thaiToArabic(s) {
    return String(s || "").replace(/[๐-๙]/g, (c) => TH_DIGITS[c] || c);
  }
  function hasThaiDigits(s) {
    return /[๐-๙]/.test(String(s || ""));
  }

  // Eingabeprüfung für ganze Zahlen (Übung 1 & 6)
  function checkIntInput(raw, expected) {
    const trimmed = String(raw || "").trim();
    if (!trimmed) return { ok: false, alt: false };
    const usedThai = hasThaiDigits(trimmed);
    const arab = thaiToArabic(trimmed).toLowerCase().replace(/[\s._]/g, "");
    // Kurzformen wie 50k oder 1,5m / 1.5m akzeptieren
    let parsed = null;
    let usedShort = false;
    const km = arab.match(/^(\d+(?:[,.]\d+)?)([km])$/);
    if (km) {
      const base = parseFloat(km[1].replace(",", "."));
      parsed = Math.round(base * (km[2] === "k" ? 1000 : 1000000));
      usedShort = true;
    } else if (/^\d+(?:,\d{3})+$/.test(arab)) {
      parsed = parseInt(arab.replace(/,/g, ""), 10);
    } else if (/^\d+$/.test(arab)) {
      parsed = parseInt(arab, 10);
    }
    if (parsed === expected) {
      return { ok: true, alt: usedThai || usedShort };
    }
    return { ok: false, alt: false };
  }

  // Eingabeprüfung für Preise (Übung 3): akzeptiert 50k, 50.000, 50000, 2,50, 2.50, 2.5, Thai-Ziffern, Währungssymbol
  function checkPriceInput(raw, item) {
    const trimmed = String(raw || "").trim();
    if (!trimmed) return { ok: false, alt: false };
    const usedThai = hasThaiDigits(trimmed);
    const cleaned = thaiToArabic(trimmed).toLowerCase().replace(/[₫฿€$\s]/g, "");
    const exp = Number(item.num);
    const isInt = Math.abs(exp - Math.round(exp)) < 1e-6;

    // Kurzformen k / m
    const km = cleaned.match(/^(\d+(?:[,.]\d+)?)([km])$/);
    if (km) {
      const val = parseFloat(km[1].replace(",", ".")) * (km[2] === "k" ? 1000 : 1000000);
      if (Math.abs(val - exp) < 0.01) return { ok: true, alt: true };
    }

    // Exakte Alternativenliste
    const normAlts = (item.alts || []).map((x) => String(x).toLowerCase().replace(/\s/g, ""));
    if (normAlts.includes(cleaned)) {
      const isCanonical = cleaned === String(exp) || cleaned === item.disp.replace(/[₫฿€$\s]/g, "").toLowerCase();
      return { ok: true, alt: usedThai || !isCanonical };
    }

    // Numerischer Vergleich
    if (isInt) {
      // Tausenderpunkte / -kommas entfernen, z.B. 50.000 oder 50,000 oder 10,00
      const noSep = cleaned.replace(/[.,](?=\d{3}(?:\D|$))/g, "");
      const asNum = parseFloat(noSep.replace(",", "."));
      if (!isNaN(asNum) && Math.abs(asNum - exp) < 0.005) {
        return { ok: true, alt: usedThai };
      }
    } else {
      const asNum = parseFloat(cleaned.replace(",", "."));
      if (!isNaN(asNum) && Math.abs(asNum - exp) < 0.005) {
        return { ok: true, alt: usedThai };
      }
    }
    return { ok: false, alt: false };
  }

  // Highscore-Speicher für Zahlen-Sprint (pro Sprachpaar & Stufe)
  function hsKey(diff) {
    const base = "easytalk_zahlen_sprint_v1_" + diff;
    return ML() && ML().storeKey ? ML().storeKey(base) : base;
  }
  function getHs(diff) {
    try { return parseInt(localStorage.getItem(hsKey(diff)) || "0", 10) || 0; } catch (e) { return 0; }
  }
  function setHs(diff, val) {
    try { localStorage.setItem(hsKey(diff), String(val)); } catch (e) {}
  }
  function bestAnyHs() {
    return Math.max(getHs(1), getHs(2), getHs(3));
  }

  // Screen-Element erstellen & anzeigen
  let screen = null;
  function ensure() {
    if (screen) return screen;
    screen = document.createElement("section");
    screen.className = "screen ext-screen";
    screen.id = "screen-zahlen";
    const app = document.getElementById("app");
    if (app) app.appendChild(screen);
    return screen;
  }
  function showOnly() {
    ensure();
    document.querySelectorAll("#app .screen").forEach((s) => s.classList.remove("on"));
    screen.classList.add("on");
  }

  // Standard-Kopfzeile (v64-Safe-Area-Fix via .ext-head, auf JEDEM Bildschirm!)
  function head(title, sub, backId) {
    const backIco = A().iconBack ? A().iconBack() : "←";
    const gearIco = A().iconGear ? A().iconGear() : "⚙";
    return '<div class="ext-head">' +
      '<button type="button" class="icon-btn" id="' + backId + '" aria-label="' + esc(L("back_aria")) + '">' + backIco + "</button>" +
      '<div class="ext-title"><h2>' + esc(title) + "</h2>" + (sub ? '<div class="ext-sub">' + esc(sub) + "</div>" : "") + "</div>" +
      '<button type="button" class="icon-btn btn-settings" id="zn-gear" aria-label="' + esc(L("settings_aria")) + '">' + gearIco + "</button></div>";
  }
  function wireHead(backId, onBack) {
    const b = $("#" + backId, screen);
    if (b) b.addEventListener("click", () => { cleanup(); onBack(); });
    const g = $("#zn-gear", screen);
    if (g && A().renderSettings) g.addEventListener("click", () => { stopAudio(); A().renderSettings(); });
  }

  function langData() {
    const d = DATA();
    const tgt = tgtLang();
    return (d && d.langs && (d.langs[tgt] || d.langs.vi)) || null;
  }
  function tgtName() {
    const tgt = tgtLang();
    return ML() && ML().langName ? ML().langName(tgt, uiLang()) : tgt.toUpperCase();
  }
  function currInfo() {
    const d = DATA();
    const tgt = tgtLang();
    return (d && d.meta && d.meta.curr && d.meta.curr[tgt]) || { sym: "₫", name: "Dong" };
  }

  function recordError(id, game, prompt, answer, meaning, audioUrl) {
    if (window.MEINE_FEHLER && window.MEINE_FEHLER.recordWrong) {
      window.MEINE_FEHLER.recordWrong({
        id: "zn:" + tgtLang() + ":" + id,
        game: game,
        prompt: prompt,
        answer: answer,
        meaning: meaning,
        audioUrl: audioUrl || "",
      });
    }
  }

  // ==================== MENÜ ====================
  function open() {
    cleanup();
    showOnly();
    const ld = langData();
    const best = bestAnyHs();
    const tiles = [
      { id: "ex1", ico: "🎧", t: L("ex1_t"), s: L("ex1_s"), st: (ld ? ld.pool.length : 165) + " " + L("st_audios") },
      { id: "ex2", ico: "🔀", t: L("ex2_t"), s: L("ex2_s"), st: (ld ? ld.zw.length : 45) + " " + L("st_tasks") },
      { id: "ex3", ico: "💰", t: L("ex3_t"), s: L("ex3_s"), st: currInfo().sym + " · " + (ld ? ld.prices.length : 40) },
      { id: "ex4", ico: "🕒", t: L("ex4_t"), s: L("ex4_s"), st: (ld ? ld.time.length : 40) + "" },
      { id: "ex5", ico: "🏠", t: L("ex5_t"), s: L("ex5_s"), st: (ld ? ld.everyday.length : 40) + "" },
      { id: "ex6", ico: "⚡", t: L("ex6_t"), s: L("ex6_s"), st: best ? ("🏆 " + L("hs_label") + ": " + best) : "60s" },
    ];
    screen.innerHTML =
      head(L("title_main"), tgtName() + " · " + L("sub_6ex"), "zn-back-home") +
      '<div class="ext-body"><div class="zn-menu-grid">' +
      tiles.map((x) =>
        '<button type="button" class="zn-tile" data-zn="' + x.id + '">' +
        '<span class="ico">' + x.ico + "</span>" +
        "<h3>" + esc(x.t) + "</h3>" +
        '<p class="sub">' + esc(x.s) + "</p>" +
        '<span class="st">' + esc(x.st) + "</span></button>"
      ).join("") +
      "</div></div>";
    wireHead("zn-back-home", () => { if (window.HOME) window.HOME.go("home"); });
    screen.querySelectorAll("[data-zn]").forEach((btn) => btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-zn");
      if (id === "ex1") openEx1Picker();
      else if (id === "ex2") openEx2Picker();
      else if (id === "ex3") startEx3();
      else if (id === "ex4") startEx4();
      else if (id === "ex5") startEx5();
      else if (id === "ex6") openEx6Picker();
    }));
  }

  // ==================== ÜBUNG 1: ZAHLEN HÖREN ====================
  let S1 = null;
  function openEx1Picker(selLvl) {
    cleanup();
    showOnly();
    const lvl = selLvl || 1;
    const lvls = [
      { id: 1, big: L("lvl1"), sm: L("lvl1_s") },
      { id: 2, big: L("lvl2"), sm: L("lvl2_s") },
      { id: 3, big: L("lvl3"), sm: L("lvl3_s") },
      { id: 4, big: L("lvl4"), sm: L("lvl4_s") },
    ];
    screen.innerHTML =
      head(L("ex1_h"), L("lvl_pick"), "zn-ex1-back") +
      '<div class="ext-body"><div class="ext-card">' +
      '<div class="ext-kicker">' + esc(tgtName()) + "</div>" +
      '<div class="zn-lvl-grid">' +
      lvls.map((x) =>
        '<button type="button" class="zn-lvl-btn' + (x.id === lvl ? " sel" : "") + '" data-lvl="' + x.id + '">' +
        '<span class="big">' + esc(x.big) + '</span><span class="sm">' + esc(x.sm) + "</span></button>"
      ).join("") +
      "</div></div></div>" +
      '<div class="ext-foot"><button type="button" class="btn btn-cta" id="zn-ex1-go">' + esc(L("start_10")) + "</button></div>";
    wireHead("zn-ex1-back", open);
    let picked = lvl;
    screen.querySelectorAll("[data-lvl]").forEach((b) => b.addEventListener("click", () => {
      picked = parseInt(b.getAttribute("data-lvl"), 10);
      screen.querySelectorAll("[data-lvl]").forEach((x) => x.classList.toggle("sel", x === b));
    }));
    $("#zn-ex1-go", screen).addEventListener("click", () => startEx1(picked));
  }

  function startEx1(lvl) {
    const ld = langData();
    const pool = (ld && ld.pool || []).filter((x) => x.l === lvl);
    const queue = shuffle(pool).slice(0, Math.min(10, pool.length));
    S1 = { lvl, queue, i: 0, ok: 0, typed: "", res: null };
    playUrl(queue[0].aud, 1.0);
    renderEx1();
  }

  function renderEx1() {
    if (!S1 || S1.i >= S1.queue.length) return renderDone(L("ex1_h"), S1.ok, S1.queue.length, () => openEx1Picker(S1.lvl));
    showOnly();
    const it = S1.queue[S1.i];
    const pct = Math.round((S1.i / S1.queue.length) * 100);
    let fb = "";
    if (S1.res) {
      const cls = S1.res.ok ? "ok" : "bad";
      const msg = S1.res.ok ? (S1.res.alt ? L("alt_msg") : L("ok_msg")) : L("bad_msg");
      fb = '<div class="ext-fb ' + cls + '">' +
        "<div>" + esc(msg) + "</div>" +
        '<div class="big-ans">' + esc(fmtNum(it.n)) + "</div>" +
        '<div class="sub-ans" lang="' + tgtLang() + '">' + esc(it.w) + (it.a && it.a.length ? " (" + esc(it.a.join(" / ")) + ")" : "") + "</div>" +
        "</div>";
    }
    screen.innerHTML =
      head(L("ex1_h"), (S1.i + 1) + " / " + S1.queue.length, "zn-ex1-qback") +
      '<div class="ext-body">' +
      '<div class="ext-prog"><div class="bar"><i style="width:' + pct + '%"></i></div><span class="cnt">' + (S1.i + 1) + " / " + S1.queue.length + "</span></div>" +
      '<div class="ext-card">' +
      '<div class="ext-audio-row">' +
      '<button type="button" class="ext-play-big" id="zn-play">🔊 ' + esc(L("listen")) + "</button>" +
      '<button type="button" class="ext-play-slow" id="zn-slow">🐢 ' + esc(L("slow")) + "</button>" +
      "</div>" +
      '<div class="zn-input-row">' +
      '<input type="text" inputmode="numeric" autocomplete="off" autocorrect="off" class="zn-num-input" id="zn-in" placeholder="' + esc(L("type_num")) + '" value="' + esc(S1.typed) + '"' + (S1.res ? " disabled" : "") + ">" +
      "</div>" +
      "</div>" + fb + "</div>" +
      '<div class="ext-foot">' +
      (S1.res
        ? '<button type="button" class="btn btn-cta" id="zn-next">' + esc(S1.i + 1 < S1.queue.length ? L("next") : L("done_btn")) + "</button>"
        : '<button type="button" class="btn btn-ghost" id="zn-skip">' + esc(L("skip")) + '</button><button type="button" class="btn btn-cta" id="zn-check">' + esc(L("check")) + "</button>") +
      "</div>";
    wireHead("zn-ex1-qback", () => openEx1Picker(S1.lvl));
    $("#zn-play", screen).addEventListener("click", () => playUrl(it.aud, 1.0));
    $("#zn-slow", screen).addEventListener("click", () => playUrl(it.aud, 0.75));
    const inp = $("#zn-in", screen);
    const doCheck = (skip) => {
      if (S1.res) return;
      const val = skip ? "" : (inp ? inp.value : S1.typed);
      S1.typed = val;
      const r = skip ? { ok: false, alt: false } : checkIntInput(val, it.n);
      S1.res = r;
      if (r.ok) S1.ok++;
      else recordError("n_" + it.n, L("ex1_h"), fmtNum(it.n), it.w, fmtNum(it.n), it.aud);
      renderEx1();
    };
    if (inp && !S1.res) {
      inp.addEventListener("input", () => { S1.typed = inp.value; });
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); doCheck(false); } });
      setTimeout(() => { try { inp.focus(); } catch (e) {} }, 40);
    }
    const ck = $("#zn-check", screen); if (ck) ck.addEventListener("click", () => doCheck(false));
    const sk = $("#zn-skip", screen); if (sk) sk.addEventListener("click", () => doCheck(true));
    const nx = $("#zn-next", screen);
    if (nx) nx.addEventListener("click", () => {
      S1.i++; S1.typed = ""; S1.res = null;
      if (S1.i < S1.queue.length) playUrl(S1.queue[S1.i].aud, 1.0);
      renderEx1();
    });
  }

  // ==================== ÜBUNG 2: ZAHL <-> WORT ====================
  let S2 = null;
  function openEx2Picker(dir) {
    cleanup();
    showOnly();
    let mode = dir || "mix";
    screen.innerHTML =
      head(L("ex2_h"), tgtName(), "zn-ex2-back") +
      '<div class="ext-body"><div class="ext-card">' +
      '<div class="ext-prompt">' + esc(L("ex2_t")) + "</div>" +
      '<p class="ext-lead">' + esc(L("ex2_s")) + "</p>" +
      '<div class="zn-seg" role="group">' +
      ["mix", "nw", "wn"].map((m) =>
        '<button type="button" data-dir="' + m + '" class="' + (m === mode ? "on" : "") + '">' + esc(L("dir_" + m)) + "</button>"
      ).join("") +
      "</div></div></div>" +
      '<div class="ext-foot"><button type="button" class="btn btn-cta" id="zn-ex2-go">' + esc(L("start_10")) + "</button></div>";
    wireHead("zn-ex2-back", open);
    screen.querySelectorAll("[data-dir]").forEach((b) => b.addEventListener("click", () => {
      mode = b.getAttribute("data-dir");
      screen.querySelectorAll("[data-dir]").forEach((x) => x.classList.toggle("on", x === b));
    }));
    $("#zn-ex2-go", screen).addEventListener("click", () => startEx2(mode));
  }

  function startEx2(dir) {
    const ld = langData();
    const byNum = {};
    (ld.pool || []).forEach((p) => { byNum[p.n] = p; });
    const items = (ld.zw || []).map((z) => {
      const p = byNum[z.n];
      return p ? Object.assign({ tip: z.tip || "" }, p) : null;
    }).filter(Boolean);
    const queue = shuffle(items).slice(0, Math.min(10, items.length)).map((it, idx) => {
      const d = dir === "mix" ? (idx % 2 === 0 ? "nw" : "wn") : dir;
      // 3 sichere Ablenker aus derselben Größenordnung, niemals eine akzeptierte Alternative
      const forbidden = new Set([it.w].concat(it.a || []).map((s) => s.toLowerCase()));
      const sameLvl = (ld.pool || []).filter((p) => p.n !== it.n && p.l === it.l && !forbidden.has(p.w.toLowerCase()));
      const fallback = (ld.pool || []).filter((p) => p.n !== it.n && !forbidden.has(p.w.toLowerCase()));
      const cand = sameLvl.length >= 3 ? sameLvl : fallback;
      const distractors = shuffle(cand).slice(0, 3);
      const opts = shuffle([it].concat(distractors));
      return { it, dir: d, opts };
    });
    S2 = { dir, queue, i: 0, ok: 0, picked: -1, checked: false };
    renderEx2();
  }

  function renderEx2() {
    if (!S2 || S2.i >= S2.queue.length) return renderDone(L("ex2_h"), S2.ok, S2.queue.length, () => openEx2Picker(S2.dir));
    showOnly();
    const q = S2.queue[S2.i];
    const it = q.it;
    const isNW = q.dir === "nw";
    const pct = Math.round((S2.i / S2.queue.length) * 100);
    const optsHtml = '<div class="zn-opts">' + q.opts.map((o, idx) => {
      let cls = "";
      if (S2.checked) {
        if (o.n === it.n) cls = " ok";
        else if (S2.picked === idx) cls = " bad";
      } else if (S2.picked === idx) cls = " sel";
      const label = isNW ? o.w : fmtNum(o.n);
      return '<button type="button" class="zn-opt' + cls + '" data-opt="' + idx + '"' + (isNW ? ' lang="' + tgtLang() + '"' : "") + ">" + esc(label) + "</button>";
    }).join("") + "</div>";

    let fb = "";
    if (S2.checked) {
      const right = S2.picked >= 0 && q.opts[S2.picked].n === it.n;
      fb = '<div class="ext-fb ' + (right ? "ok" : "bad") + '">' +
        "<div>" + esc(right ? L("ok_msg") : L("bad_msg")) + "</div>" +
        '<div class="big-ans" lang="' + tgtLang() + '">' + esc(fmtNum(it.n) + " = " + it.w) + "</div>" +
        (it.a && it.a.length ? '<div class="sub-ans">' + esc(it.a.join(" / ")) + "</div>" : "") +
        (it.tip ? '<div class="zn-tip">💡 ' + esc(it.tip) + "</div>" : "") +
        "</div>";
    }

    screen.innerHTML =
      head(L("ex2_h"), (S2.i + 1) + " / " + S2.queue.length, "zn-ex2-qback") +
      '<div class="ext-body">' +
      '<div class="ext-prog"><div class="bar"><i style="width:' + pct + '%"></i></div><span class="cnt">' + (S2.i + 1) + " / " + S2.queue.length + "</span></div>" +
      '<div class="ext-card">' +
      '<div class="ext-kicker">' + esc(isNW ? L("pick_word") : L("pick_num")) + "</div>" +
      '<div class="zn-big-display' + (isNW ? "" : " is-word") + '"' + (isNW ? "" : ' lang="' + tgtLang() + '"') + ">" + esc(isNW ? fmtNum(it.n) : it.w) + "</div>" +
      (S2.checked ? '<div class="ext-audio-row"><button type="button" class="ext-play-slow" id="zn-play">🔊 ' + esc(L("listen")) + "</button></div>" : "") +
      "</div>" + optsHtml + fb + "</div>" +
      '<div class="ext-foot">' +
      (S2.checked
        ? '<button type="button" class="btn btn-cta" id="zn-next">' + esc(S2.i + 1 < S2.queue.length ? L("next") : L("done_btn")) + "</button>"
        : '<button type="button" class="btn btn-cta" id="zn-check"' + (S2.picked < 0 ? " disabled" : "") + ">" + esc(L("check")) + "</button>") +
      "</div>";

    wireHead("zn-ex2-qback", () => openEx2Picker(S2.dir));
    const pl = $("#zn-play", screen);
    if (pl) pl.addEventListener("click", () => playUrl(it.aud, 1.0));
    if (!S2.checked) {
      screen.querySelectorAll("[data-opt]").forEach((b) => b.addEventListener("click", () => {
        S2.picked = parseInt(b.getAttribute("data-opt"), 10);
        renderEx2();
      }));
      const ck = $("#zn-check", screen);
      if (ck) ck.addEventListener("click", () => {
        if (S2.picked < 0) return;
        S2.checked = true;
        const right = q.opts[S2.picked].n === it.n;
        if (right) S2.ok++;
        else recordError("zw_" + it.n, L("ex2_h"), fmtNum(it.n), it.w, fmtNum(it.n), it.aud);
        playUrl(it.aud, 1.0);
        renderEx2();
      });
    } else {
      $("#zn-next", screen).addEventListener("click", () => {
        S2.i++; S2.picked = -1; S2.checked = false;
        renderEx2();
      });
    }
  }

  // ==================== ÜBUNG 3: PREISE & GELD ====================
  let S3 = null;
  function startEx3() {
    cleanup();
    const ld = langData();
    const queue = shuffle(ld.prices || []).slice(0, Math.min(10, (ld.prices || []).length));
    S3 = { queue, i: 0, ok: 0, typed: "", showHint: false, res: null };
    if (queue.length) playUrl(queue[0].aud, 1.0);
    renderEx3();
  }

  function renderEx3() {
    if (!S3 || S3.i >= S3.queue.length) return renderDone(L("ex3_h"), S3.ok, S3.queue.length, startEx3);
    showOnly();
    const it = S3.queue[S3.i];
    const ci = currInfo();
    const pct = Math.round((S3.i / S3.queue.length) * 100);
    const mean = (it.tr && (it.tr[srcLang()] || it.tr.de)) || it.disp;

    let fb = "";
    if (S3.res) {
      const cls = S3.res.ok ? "ok" : "bad";
      const msg = S3.res.ok ? (S3.res.alt ? L("alt_msg") : L("ok_msg")) : L("bad_msg");
      fb = '<div class="ext-fb ' + cls + '">' +
        "<div>" + esc(msg) + "</div>" +
        '<div class="big-ans">' + esc(it.disp) + "</div>" +
        '<div class="sub-ans" lang="' + tgtLang() + '">' + esc(it.t) + " · " + esc(mean) + "</div>" +
        (it.lit ? '<div class="zn-lit">' + esc(it.lit) + "</div>" : "") +
        "</div>";
    }

    screen.innerHTML =
      head(L("ex3_h"), (S3.i + 1) + " / " + S3.queue.length, "zn-ex3-back") +
      '<div class="ext-body">' +
      '<div class="ext-prog"><div class="bar"><i style="width:' + pct + '%"></i></div><span class="cnt">' + (S3.i + 1) + " / " + S3.queue.length + "</span></div>" +
      '<div class="ext-card">' +
      '<div class="zn-ctx-row">' +
      '<span class="zn-badge">' + esc(L("ctx_" + it.ctx)) + "</span>" +
      (!S3.showHint && !S3.res ? '<button type="button" class="zn-hint-btn" id="zn-hint">' + esc(L("show_text")) + "</button>" : "") +
      "</div>" +
      '<div class="ext-audio-row">' +
      '<button type="button" class="ext-play-big" id="zn-play">🔊 ' + esc(L("listen")) + "</button>" +
      '<button type="button" class="ext-play-slow" id="zn-slow">🐢 ' + esc(L("slow")) + "</button>" +
      "</div>" +
      (S3.showHint || S3.res ? '<div class="zn-spoken-hint" lang="' + tgtLang() + '">' + esc(it.t) + "</div>" : "") +
      '<div class="zn-input-row">' +
      '<input type="text" inputmode="decimal" autocomplete="off" autocorrect="off" class="zn-num-input" id="zn-in" placeholder="' + esc(L("type_price")) + '" value="' + esc(S3.typed) + '"' + (S3.res ? " disabled" : "") + ">" +
      '<span class="zn-curr-tag">' + esc(ci.sym) + "</span>" +
      "</div>" +
      "</div>" + fb + "</div>" +
      '<div class="ext-foot">' +
      (S3.res
        ? '<button type="button" class="btn btn-cta" id="zn-next">' + esc(S3.i + 1 < S3.queue.length ? L("next") : L("done_btn")) + "</button>"
        : '<button type="button" class="btn btn-ghost" id="zn-skip">' + esc(L("skip")) + '</button><button type="button" class="btn btn-cta" id="zn-check">' + esc(L("check")) + "</button>") +
      "</div>";

    wireHead("zn-ex3-back", open);
    $("#zn-play", screen).addEventListener("click", () => playUrl(it.aud, 1.0));
    $("#zn-slow", screen).addEventListener("click", () => playUrl(it.aud, 0.75));
    const hb = $("#zn-hint", screen);
    if (hb) hb.addEventListener("click", () => { S3.showHint = true; renderEx3(); });
    const inp = $("#zn-in", screen);
    const doCheck = (skip) => {
      if (S3.res) return;
      const val = skip ? "" : (inp ? inp.value : S3.typed);
      S3.typed = val;
      const r = skip ? { ok: false, alt: false } : checkPriceInput(val, it);
      S3.res = r;
      if (r.ok) S3.ok++;
      else recordError(it.id, L("ex3_h"), it.disp, it.t, mean, it.aud);
      renderEx3();
    };
    if (inp && !S3.res) {
      inp.addEventListener("input", () => { S3.typed = inp.value; });
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); doCheck(false); } });
      setTimeout(() => { try { inp.focus(); } catch (e) {} }, 40);
    }
    const ck = $("#zn-check", screen); if (ck) ck.addEventListener("click", () => doCheck(false));
    const sk = $("#zn-skip", screen); if (sk) sk.addEventListener("click", () => doCheck(true));
    const nx = $("#zn-next", screen);
    if (nx) nx.addEventListener("click", () => {
      S3.i++; S3.typed = ""; S3.showHint = false; S3.res = null;
      if (S3.i < S3.queue.length) playUrl(S3.queue[S3.i].aud, 1.0);
      renderEx3();
    });
  }

  // ==================== ÜBUNG 4 (UHRZEIT & DATUM) & ÜBUNG 5 (ALLTAGSZAHLEN) ====================
  let SMC = null;
  function startEx4() { startMultiChoice("ex4", L("ex4_h"), (langData().time || [])); }
  function startEx5() { startMultiChoice("ex5", L("ex5_h"), (langData().everyday || [])); }

  function startMultiChoice(kind, title, list) {
    cleanup();
    const queue = shuffle(list).slice(0, Math.min(10, list.length)).map((it, idx) => {
      // Abwechselnd: Zielsprache hören/sehen → Ausgangssprache wählen, und Ausgangssprache → Zielsprache wählen
      const mode = idx % 2 === 0 ? "toSrc" : "toTgt";
      const sameCat = list.filter((x) => x.id !== it.id && x.cat === it.cat);
      const others = list.filter((x) => x.id !== it.id);
      const pool = sameCat.length >= 3 ? sameCat : others;
      const opts = shuffle([it].concat(shuffle(pool).slice(0, 3)));
      return { it, mode, opts };
    });
    SMC = { kind, title, list, queue, i: 0, ok: 0, picked: -1, checked: false };
    if (queue.length && queue[0].mode === "toSrc") playUrl(queue[0].it.aud, 1.0);
    renderMC();
  }

  function renderMC() {
    if (!SMC || SMC.i >= SMC.queue.length) {
      return renderDone(SMC.title, SMC.ok, SMC.queue.length, () => startMultiChoice(SMC.kind, SMC.title, SMC.list));
    }
    showOnly();
    const q = SMC.queue[SMC.i];
    const it = q.it;
    const toSrc = q.mode === "toSrc";
    const pct = Math.round((SMC.i / SMC.queue.length) * 100);
    const srcTxt = (it.tr && (it.tr[srcLang()] || it.tr.de)) || it.t;

    const optsHtml = '<div class="zn-opts">' + q.opts.map((o, idx) => {
      let cls = "";
      if (SMC.checked) {
        if (o.id === it.id) cls = " ok";
        else if (SMC.picked === idx) cls = " bad";
      } else if (SMC.picked === idx) cls = " sel";
      const label = toSrc ? ((o.tr && (o.tr[srcLang()] || o.tr.de)) || o.t) : o.t;
      return '<button type="button" class="zn-opt' + cls + '" data-opt="' + idx + '"' + (!toSrc ? ' lang="' + tgtLang() + '"' : "") + ">" + esc(label) + "</button>";
    }).join("") + "</div>";

    let fb = "";
    if (SMC.checked) {
      const right = SMC.picked >= 0 && q.opts[SMC.picked].id === it.id;
      fb = '<div class="ext-fb ' + (right ? "ok" : "bad") + '">' +
        "<div>" + esc(right ? L("ok_msg") : L("bad_msg")) + "</div>" +
        '<div class="big-ans" lang="' + tgtLang() + '">' + esc(it.t) + "</div>" +
        '<div class="sub-ans">' + esc(srcTxt) + "</div>" +
        (it.lit ? '<div class="zn-lit">' + esc(it.lit) + "</div>" : "") +
        "</div>";
    }

    screen.innerHTML =
      head(SMC.title, (SMC.i + 1) + " / " + SMC.queue.length, "zn-mc-back") +
      '<div class="ext-body">' +
      '<div class="ext-prog"><div class="bar"><i style="width:' + pct + '%"></i></div><span class="cnt">' + (SMC.i + 1) + " / " + SMC.queue.length + "</span></div>" +
      '<div class="ext-card">' +
      '<div class="zn-ctx-row"><span class="zn-badge">' + esc(L("cat_" + it.cat)) + "</span>" +
      '<span class="ext-kicker">' + esc(toSrc ? L("pick_mean") : L("pick_tgt")) + "</span></div>" +
      '<div class="zn-big-display is-word"' + (toSrc ? ' lang="' + tgtLang() + '"' : "") + ">" + esc(toSrc ? it.t : srcTxt) + "</div>" +
      (toSrc || SMC.checked
        ? '<div class="ext-audio-row"><button type="button" class="ext-play-big" id="zn-play">🔊 ' + esc(L("listen")) + '</button><button type="button" class="ext-play-slow" id="zn-slow">🐢 ' + esc(L("slow")) + "</button></div>"
        : "") +
      "</div>" + optsHtml + fb + "</div>" +
      '<div class="ext-foot">' +
      (SMC.checked
        ? '<button type="button" class="btn btn-cta" id="zn-next">' + esc(SMC.i + 1 < SMC.queue.length ? L("next") : L("done_btn")) + "</button>"
        : '<button type="button" class="btn btn-cta" id="zn-check"' + (SMC.picked < 0 ? " disabled" : "") + ">" + esc(L("check")) + "</button>") +
      "</div>";

    wireHead("zn-mc-back", open);
    const pl = $("#zn-play", screen); if (pl) pl.addEventListener("click", () => playUrl(it.aud, 1.0));
    const sl = $("#zn-slow", screen); if (sl) sl.addEventListener("click", () => playUrl(it.aud, 0.75));
    if (!SMC.checked) {
      screen.querySelectorAll("[data-opt]").forEach((b) => b.addEventListener("click", () => {
        SMC.picked = parseInt(b.getAttribute("data-opt"), 10);
        renderMC();
      }));
      const ck = $("#zn-check", screen);
      if (ck) ck.addEventListener("click", () => {
        if (SMC.picked < 0) return;
        SMC.checked = true;
        const right = q.opts[SMC.picked].id === it.id;
        if (right) SMC.ok++;
        else recordError(it.id, SMC.title, srcTxt, it.t, srcTxt, it.aud);
        playUrl(it.aud, 1.0);
        renderMC();
      });
    } else {
      $("#zn-next", screen).addEventListener("click", () => {
        SMC.i++; SMC.picked = -1; SMC.checked = false;
        if (SMC.i < SMC.queue.length && SMC.queue[SMC.i].mode === "toSrc") playUrl(SMC.queue[SMC.i].it.aud, 1.0);
        renderMC();
      });
    }
  }

  // ==================== ÜBUNG 6: ZAHLEN-SPRINT (60s + HIGHSCORE) ====================
  let S6 = null;
  function openEx6Picker(selDiff) {
    cleanup();
    showOnly();
    let diff = selDiff || 1;
    const diffs = [
      { id: 1, lbl: L("sprint_diff_1"), hs: getHs(1) },
      { id: 2, lbl: L("sprint_diff_2"), hs: getHs(2) },
      { id: 3, lbl: L("sprint_diff_3"), hs: getHs(3) },
    ];
    screen.innerHTML =
      head(L("ex6_h"), tgtName(), "zn-ex6-back") +
      '<div class="ext-body"><div class="ext-card">' +
      '<div class="ext-prompt">⚡ ' + esc(L("ex6_t")) + "</div>" +
      '<p class="ext-lead">' + esc(L("sprint_lead")) + "</p>" +
      '<div class="zn-opts">' +
      diffs.map((d) =>
        '<button type="button" class="zn-opt' + (d.id === diff ? " sel" : "") + '" data-sdiff="' + d.id + '">' +
        esc(d.lbl) + (d.hs ? " · 🏆 " + d.hs : "") + "</button>"
      ).join("") +
      "</div></div></div>" +
      '<div class="ext-foot"><button type="button" class="btn btn-cta" id="zn-ex6-go">' + esc(L("start_60")) + "</button></div>";
    wireHead("zn-ex6-back", open);
    screen.querySelectorAll("[data-sdiff]").forEach((b) => b.addEventListener("click", () => {
      diff = parseInt(b.getAttribute("data-sdiff"), 10);
      screen.querySelectorAll("[data-sdiff]").forEach((x) => x.classList.toggle("sel", x === b));
    }));
    $("#zn-ex6-go", screen).addEventListener("click", () => startEx6(diff));
  }

  function startEx6(diff) {
    cleanup();
    const ld = langData();
    const maxLvl = diff === 1 ? 2 : (diff === 2 ? 3 : 4);
    const pool = (ld.pool || []).filter((x) => x.l <= maxLvl);
    const nextItem = () => pool[Math.floor(Math.random() * pool.length)];
    S6 = { diff, pool, cur: nextItem(), score: 0, tries: 0, left: 60, flash: "", flashCls: "" };
    renderEx6();
    playUrl(S6.cur.aud, 1.0);
    sprintTimer = setInterval(() => {
      if (!S6) return clearSprintTimer();
      if (settingsOpen()) return; // v66: Sprint-Zeit pausiert, solange die Einstellungen offen sind
      S6.left--;
      const tEl = $("#zn-sprint-t", screen);
      if (tEl) {
        tEl.textContent = "⏱ " + S6.left + "s";
        tEl.classList.toggle("low", S6.left <= 10);
      }
      const subEl = $(".ext-sub", screen);
      if (subEl) subEl.textContent = "⏱ " + S6.left + "s · ✓ " + S6.score;
      if (S6.left <= 0) {
        clearSprintTimer();
        finishEx6();
      }
    }, 1000);
  }

  function renderEx6() {
    if (!S6) return;
    showOnly();
    const it = S6.cur;
    screen.innerHTML =
      head(L("ex6_h"), "⏱ " + S6.left + "s · ✓ " + S6.score, "zn-ex6-qback") +
      '<div class="ext-body">' +
      '<div class="zn-sprint-bar">' +
      '<span class="zn-timer' + (S6.left <= 10 ? " low" : "") + '" id="zn-sprint-t">⏱ ' + S6.left + "s</span>" +
      '<span class="zn-score-pill">✓ ' + S6.score + "</span>" +
      "</div>" +
      '<div class="ext-card">' +
      '<div class="ext-audio-row">' +
      '<button type="button" class="ext-play-big" id="zn-play">🔊 ' + esc(L("listen")) + "</button>" +
      '<button type="button" class="ext-play-slow" id="zn-slow">🐢 ' + esc(L("slow")) + "</button>" +
      "</div>" +
      '<div class="zn-input-row">' +
      '<input type="text" inputmode="numeric" autocomplete="off" autocorrect="off" class="zn-num-input" id="zn-in" placeholder="' + esc(L("type_num")) + '">' +
      "</div>" +
      '<div class="zn-sprint-flash ' + esc(S6.flashCls) + '">' + esc(S6.flash) + "</div>" +
      "</div></div>" +
      '<div class="ext-foot">' +
      '<button type="button" class="btn btn-ghost" id="zn-skip">' + esc(L("skip")) + "</button>" +
      '<button type="button" class="btn btn-cta" id="zn-check">' + esc(L("check")) + "</button>" +
      "</div>";
    wireHead("zn-ex6-qback", () => openEx6Picker(S6.diff));
    $("#zn-play", screen).addEventListener("click", () => playUrl(it.aud, 1.0));
    $("#zn-slow", screen).addEventListener("click", () => playUrl(it.aud, 0.75));
    const inp = $("#zn-in", screen);
    const submit = (skip) => {
      if (!S6 || S6.left <= 0) return;
      const val = skip ? "" : (inp ? inp.value : "");
      S6.tries++;
      const r = skip ? { ok: false, alt: false } : checkIntInput(val, it.n);
      if (r.ok) {
        S6.score++;
        S6.flash = "✓ " + fmtNum(it.n) + " (" + it.w + ")";
        S6.flashCls = "ok";
      } else {
        S6.flash = "✗ " + fmtNum(it.n) + " (" + it.w + ")";
        S6.flashCls = "bad";
        recordError("sp_" + it.n, L("ex6_h"), fmtNum(it.n), it.w, fmtNum(it.n), it.aud);
      }
      S6.cur = S6.pool[Math.floor(Math.random() * S6.pool.length)];
      renderEx6();
      playUrl(S6.cur.aud, 1.0);
    };
    if (inp) {
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); submit(false); } });
      setTimeout(() => { try { inp.focus(); } catch (e) {} }, 25);
    }
    $("#zn-check", screen).addEventListener("click", () => submit(false));
    $("#zn-skip", screen).addEventListener("click", () => submit(true));
  }

  function finishEx6() {
    stopAudio();
    const score = S6 ? S6.score : 0;
    const tries = S6 ? S6.tries : 0;
    const diff = S6 ? S6.diff : 1;
    const prevHs = getHs(diff);
    const isNew = score > prevHs && score > 0;
    if (isNew) setHs(diff, score);
    const best = Math.max(prevHs, score);
    showOnly();
    screen.innerHTML =
      head(L("ex6_h"), L("round_done"), "zn-done-back") +
      '<div class="ext-body"><div class="ext-card ext-done">' +
      '<div class="ico">' + (isNew ? "🏆" : "⚡") + "</div>" +
      '<div class="score">' + score + " / " + Math.max(tries, score) + "</div>" +
      '<p class="ext-lead">' + esc(isNew ? L("hs_new") : (L("hs_label") + ": " + best)) + "</p>" +
      "</div></div>" +
      '<div class="ext-foot">' +
      '<button type="button" class="btn btn-ghost" id="zn-again">' + esc(L("again")) + "</button>" +
      '<button type="button" class="btn btn-cta" id="zn-menu">' + esc(L("menu_btn")) + "</button>" +
      "</div>";
    wireHead("zn-done-back", open);
    $("#zn-again", screen).addEventListener("click", () => openEx6Picker(diff));
    $("#zn-menu", screen).addEventListener("click", open);
  }

  // ==================== ERGEBNIS-SCREEN (Übungen 1–5) ====================
  function renderDone(title, ok, total, onAgain) {
    cleanup();
    showOnly();
    screen.innerHTML =
      head(title, L("round_done"), "zn-done-back") +
      '<div class="ext-body"><div class="ext-card ext-done">' +
      '<div class="ico">' + (ok >= total - 1 ? "🎉" : "🔢") + "</div>" +
      '<div class="score">' + ok + " / " + total + "</div>" +
      '<p class="ext-lead">' + esc(ok === total ? L("perfect") : L("errors_saved")) + "</p>" +
      "</div></div>" +
      '<div class="ext-foot">' +
      '<button type="button" class="btn btn-ghost" id="zn-again">' + esc(L("again")) + "</button>" +
      '<button type="button" class="btn btn-cta" id="zn-menu">' + esc(L("menu_btn")) + "</button>" +
      "</div>";
    wireHead("zn-done-back", open);
    $("#zn-again", screen).addEventListener("click", onAgain);
    $("#zn-menu", screen).addEventListener("click", open);
  }

  window.ZAHLEN = { open, stopAudio: cleanup };
})();
