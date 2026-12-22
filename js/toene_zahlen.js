/* easy Talk Satzbau-Spiel – Töne & Zahlen beim Bezahlen (lokale Umsetzung nach Entwurf vom 18.12.2026).
   Mehrsprachig (Schritt 1, lokal): Oberfläche in der Menüsprache (de/vi/th/es/en), Inhalte je nach „Ich lerne“:
   - vi: 6 Töne (ma … mạ) + 6 Preise in ₫ (wie bisher)
   - th: 5 Thai-Töne (คา ข่า ค่า ค้า ขา) + 6 Preise in ฿
   - es/de/en: „Kommt im nächsten Update“
   Bedeutungen/Ansagen stehen in der Sprache „Ich spreche“ (ML.src).
   Vier Übungen:
   1. Töne · Sprechen (Hören → Aufnehmen → Vergleichen)  ┐ beide laufen über
   3. Zahlen beim Bezahlen · Sprechen                      ┘ window.SPRECHEN.startCustom (iPhone-Safari-Aufnahme)
   2. Töne · Lesen & Schreiben
   4. Zahlen beim Bezahlen · Lesen & Schreiben
   Keine automatische Aussprache-Bewertung. Aufnahmen bleiben nur als Blob im Gerätespeicher.
   Eigener Speicher-Schlüssel: easytalk_tz_v1. */
(function () {
  "use strict";
  const KEY = "easytalk_tz_v1";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (s, r) => (r || document).querySelector(s);
  const A = () => window.__satzbau || {};

  /* ---------- Sprachen ---------- */
  const LANGS5 = ["de", "vi", "th", "es", "en"];
  const srcLang = () => { const s = window.ML && window.ML.src; return LANGS5.indexOf(s) >= 0 ? s : "de"; };
  const tgtLang = () => { const s = window.ML && window.ML.tgt; return LANGS5.indexOf(s) >= 0 ? s : "vi"; };
  const uiLang = () => { const s = (window.I18N && window.I18N.ui) || srcLang(); return LANGS5.indexOf(s) >= 0 ? s : "de"; };
  const pick = (m, l) => (m && (m[l] || m.de)) || "";
  const langName = (l, inL) => (window.ML && window.ML.langName) ? window.ML.langName(l, inL) : l;

  // Oberflächentexte in der Menüsprache: [de, vi, th, es, en]
  const UI = {
    exercises: ["Übungen", "Bài tập", "แบบฝึกหัด", "Ejercicios", "Exercises"],
    title: ["Töne & Zahlen", "Thanh điệu & số", "วรรณยุกต์และตัวเลข", "Tonos y números", "Tones & numbers"],
    lead: ["Wähle eine Übung zu Tönen oder Zahlen beim Bezahlen.", "Chọn một bài tập về thanh điệu hoặc số khi trả tiền.", "เลือกแบบฝึกหัดเรื่องวรรณยุกต์หรือตัวเลขเวลาจ่ายเงิน", "Elige un ejercicio de tonos o de números al pagar.", "Choose an exercise on tones or numbers when paying."],
    tones: ["Töne", "Thanh điệu", "วรรณยุกต์", "Tonos", "Tones"],
    numbers: ["Zahlen beim Bezahlen", "Số khi trả tiền", "ตัวเลขเวลาจ่ายเงิน", "Números al pagar", "Numbers when paying"],
    speaking: ["Sprechen", "Nói", "พูด", "Hablar", "Speaking"],
    ls: ["Lesen & Schreiben", "Đọc & viết", "อ่านและเขียน", "Leer y escribir", "Reading & writing"],
    subTs: ["Hören, nachsprechen, vergleichen", "Nghe, nói lại, so sánh", "ฟัง พูดตาม เปรียบเทียบ", "Escuchar, repetir, comparar", "Listen, repeat, compare"],
    subZs: ["Preise laut sprechen & vergleichen", "Nói to giá tiền & so sánh", "พูดราคาออกเสียงและเปรียบเทียบ", "Decir los precios en voz alta y comparar", "Say prices aloud & compare"],
    subTlVi: ["Tonzeichen erkennen & antippen", "Nhận biết & chạm dấu thanh", "ดูวรรณยุกต์และแตะ", "Reconocer y tocar el tono", "Recognize & tap the tone mark"],
    subTlTh: ["Schreibweise mit dem richtigen Ton erkennen & antippen", "Nhận biết & chạm cách viết có thanh đúng", "ดูการเขียนที่มีวรรณยุกต์ถูกต้องและแตะ", "Reconocer y tocar la grafía con el tono correcto", "Recognize & tap the spelling with the right tone"],
    subZl: ["Preis lesen oder hören, Zahl tippen", "Đọc hoặc nghe giá, gõ số", "อ่านหรือฟังราคา แล้วพิมพ์ตัวเลข", "Leer o escuchar el precio, escribir el número", "Read or hear the price, type the number"],
    nWords: ["{n} Wörter", "{n} từ", "{n} คำ", "{n} palabras", "{n} words"],
    nPrices: ["{n} Preise", "{n} giá tiền", "{n} ราคา", "{n} precios", "{n} prices"],
    wordOf: ["Wort {i} von {n}", "Từ {i} / {n}", "คำที่ {i} จาก {n}", "Palabra {i} de {n}", "Word {i} of {n}"],
    priceOf: ["Preis {i} von {n}", "Giá {i} / {n}", "ราคาที่ {i} จาก {n}", "Precio {i} de {n}", "Price {i} of {n}"],
    tlTitle: ["Welches Wort hörst du?", "Bạn nghe thấy từ nào?", "คุณได้ยินคำไหน?", "¿Qué palabra oyes?", "Which word do you hear?"],
    listen: ["Anhören", "Nghe", "ฟัง", "Escuchar", "Listen"],
    listenSub: ["Tippe auf den Lautsprecher, so oft du willst.", "Chạm vào loa bao nhiêu lần tùy bạn.", "แตะลำโพงได้บ่อยเท่าที่ต้องการ", "Toca el altavoz tantas veces como quieras.", "Tap the speaker as often as you like."],
    tlQVi: ["Tippe die Schreibweise mit dem richtigen Tonzeichen.", "Chạm vào cách viết có dấu thanh đúng.", "แตะการเขียนที่มีรูปวรรณยุกต์ถูกต้อง", "Toca la grafía con el tono correcto.", "Tap the spelling with the right tone mark."],
    tlQTh: ["Tippe die Schreibweise mit dem richtigen Ton.", "Chạm vào cách viết có thanh đúng.", "แตะการเขียนที่มีวรรณยุกต์ถูกต้อง", "Toca la grafía con el tono correcto.", "Tap the spelling with the right tone."],
    listenAria: ["Anhören", "Nghe", "ฟัง", "Escuchar", "Listen"],
    right: ["Richtig!", "Đúng rồi!", "ถูกต้อง!", "¡Correcto!", "Correct!"],
    wrong: ["Nicht ganz – richtig ist:", "Chưa đúng – đáp án đúng là:", "ยังไม่ถูก – คำตอบที่ถูกคือ:", "No del todo – lo correcto es:", "Not quite – the correct answer is:"],
    check: ["Prüfen", "Kiểm tra", "ตรวจ", "Comprobar", "Check"],
    next: ["Weiter ▶", "Tiếp ▶", "ต่อไป ▶", "Seguir ▶", "Next ▶"],
    finish: ["Fertig", "Xong", "เสร็จ", "Listo", "Done"],
    zlTitle: ["Welche Zahl ist das?", "Đây là số nào?", "นี่คือเลขอะไร?", "¿Qué número es?", "Which number is this?"],
    zlHint: ["Lies den Preis oder hör ihn an.", "Đọc giá hoặc nghe giá.", "อ่านราคาหรือฟังราคา", "Lee el precio o escúchalo.", "Read the price or listen to it."],
    yourNumber: ["Deine Zahl", "Số của bạn", "ตัวเลขของคุณ", "Tu número", "Your number"],
    del: ["Löschen", "Xóa", "ลบ", "Borrar", "Delete"],
    done: ["Fertig!", "Xong!", "เสร็จแล้ว!", "¡Listo!", "Done!"],
    achieved: ["Geschafft!", "Hoàn thành!", "สำเร็จ!", "¡Conseguido!", "Well done!"],
    scoreMsg: ["{s} von {n} richtig beantwortet.", "Trả lời đúng {s} / {n}.", "ตอบถูก {s} จาก {n}", "{s} de {n} respuestas correctas.", "{s} of {n} answered correctly."],
    allWords: ["Alle {n} Wörter durchgesprochen.", "Đã nói hết {n} từ.", "พูดครบทั้ง {n} คำแล้ว", "Has practicado las {n} palabras.", "All {n} words practiced aloud."],
    allPrices: ["Alle {n} Preise durchgesprochen.", "Đã nói hết {n} giá tiền.", "พูดครบทั้ง {n} ราคาแล้ว", "Has practicado los {n} precios.", "All {n} prices practiced aloud."],
    againAll: ["🔁 Nochmal üben", "🔁 Luyện lại", "🔁 ฝึกอีกครั้ง", "🔁 Practicar otra vez", "🔁 Practice again"],
    toMenu: ["Zur Auswahl", "Về danh sách bài", "กลับไปเลือกแบบฝึกหัด", "Volver a la selección", "Back to selection"],
    sounds: ["Laute & Betonung", "Âm & trọng âm", "เสียงและการเน้นเสียง", "Sonidos y acento", "Sounds & stress"],
    lead2: ["Wähle eine Übung zu Lauten & Betonung oder Zahlen beim Bezahlen.", "Chọn một bài tập về âm & trọng âm hoặc số khi trả tiền.", "เลือกแบบฝึกหัดเรื่องเสียงและการเน้นเสียงหรือตัวเลขเวลาจ่ายเงิน", "Elige un ejercicio de sonidos y acento o de números al pagar.", "Choose an exercise on sounds & stress or numbers when paying."],
    subTs2: ["Ähnlich klingende Wörter hören, nachsprechen, vergleichen", "Nghe các từ gần giống nhau, nói lại, so sánh", "ฟังคำที่เสียงคล้ายกัน พูดตาม เปรียบเทียบ", "Escuchar palabras parecidas, repetir, comparar", "Listen to similar-sounding words, repeat, compare"],
    subTl2: ["Ähnlich klingende Wörter unterscheiden & antippen", "Phân biệt & chạm từ gần giống nhau", "แยกคำที่เสียงคล้ายกันและแตะ", "Distinguir y tocar palabras parecidas", "Tell similar-sounding words apart & tap"],
    tlQ2: ["Tippe das Wort, das du hörst.", "Chạm vào từ bạn nghe thấy.", "แตะคำที่คุณได้ยิน", "Toca la palabra que oyes.", "Tap the word you hear."],
    clear: ["Eingabe löschen", "Xóa hết", "ล้างตัวเลข", "Borrar todo", "Clear input"],
    settings: ["Einstellungen", "Cài đặt", "ตั้งค่า", "Ajustes", "Settings"],
    back: ["Zurück", "Quay lại", "ย้อนกลับ", "Atrás", "Back"],
    unitWord: ["Wort", "Từ", "คำที่", "Palabra", "Word"],
    unitPrice: ["Preis", "Giá", "ราคาที่", "Precio", "Price"],
    tileDefault: ["Töne · Bezahlen (Sprechen, Lesen & Schreiben)", "Thanh điệu · Trả tiền (Nói, Đọc & viết)", "วรรณยุกต์ · จ่ายเงิน (พูด, อ่านและเขียน)", "Tonos · Pagar (hablar, leer y escribir)", "Tones · Paying (speaking, reading & writing)"],
    groupLbl: ["Wortgruppe", "Nhóm từ", "กลุ่มคำ", "Grupo de palabras", "Word group"],
    last: ["zuletzt:", "lần trước:", "ล่าสุด:", "último:", "last:"],
  };
  function t(k, vars) {
    const row = UI[k];
    let s = row ? (row[LANGS5.indexOf(uiLang())] || row[0]) : k;
    if (vars) Object.keys(vars).forEach((v) => { s = s.split("{" + v + "}").join(vars[v]); });
    return s;
  }

  /* ---------- Inhalte Vietnamesisch ---------- */
  const TONE_OPTS_VI = ["ma", "má", "mà", "mả", "mã", "mạ"];
  const TONE_ITEMS_VI = [
    { id: "ma",       w: "ma", audio: "audio/tz-ma-ngang.mp3", m: { de: "Geist", vi: "con ma", th: "ผี", es: "fantasma", en: "ghost" } },
    { id: "ma-huyen", w: "mà", audio: "audio/tz-ma-huyen.mp3", m: { de: "aber", vi: "nhưng", th: "แต่", es: "pero", en: "but" } },
    { id: "ma-hoi",   w: "mả", audio: "audio/tz-ma-hoi.mp3",   m: { de: "Grab", vi: "ngôi mộ", th: "หลุมศพ", es: "tumba", en: "grave" } },
    { id: "ma-nga",   w: "mã", audio: "audio/tz-ma-nga.mp3",   m: { de: "Pferd", vi: "ngựa", th: "ม้า", es: "caballo", en: "horse" } },
    { id: "ma-sac",   w: "má", audio: "audio/tz-ma-sac.mp3",   m: { de: "Mama", vi: "má", th: "แม่", es: "mamá", en: "mom" } },
    { id: "ma-nang",  w: "mạ", audio: "audio/tz-ma-nang.mp3",  m: { de: "Reissetzling", vi: "cây mạ", th: "ต้นกล้าข้าว", es: "plantón de arroz", en: "rice seedling" } },
  ];
  const SC_MARKT = { de: "Markt", vi: "Chợ", th: "ตลาด", es: "Mercado", en: "Market" };
  const ZAHL_ITEMS_VI = [
    { id: "mk1", emoji: "🥭", scene: SC_MARKT, w: "Năm mươi nghìn một cân.", num: 50000, audio: "audio/fw-sz-mk1-a_normal.mp3",
      m: { de: "Fünfzigtausend pro Kilo.", vi: "Năm mươi nghìn một cân.", th: "กิโลกรัมละห้าหมื่น", es: "Cincuenta mil el kilo.", en: "Fifty thousand per kilo." } },
    { id: "mk8", emoji: "🥭", scene: SC_MARKT, w: "Một trăm hai mươi nghìn.", num: 120000, audio: "audio/fw-sz-mk8-a_normal.mp3",
      m: { de: "Hundertzwanzigtausend.", vi: "Một trăm hai mươi nghìn.", th: "หนึ่งแสนสองหมื่น", es: "Ciento veinte mil.", en: "One hundred twenty thousand." } },
    { id: "mk4", emoji: "🥭", scene: SC_MARKT, w: "Thôi, bốn mươi lăm nghìn nhé.", num: 45000, audio: "audio/fw-sz-mk4-a_normal.mp3",
      m: { de: "Na gut, fünfundvierzigtausend.", vi: "Thôi, bốn mươi lăm nghìn nhé.", th: "เอาล่ะ สี่หมื่นห้าพันนะ", es: "Bueno, cuarenta y cinco mil.", en: "Okay, forty-five thousand." } },
    { id: "az9", emoji: "💊", scene: { de: "Arzt", vi: "Bác sĩ", th: "หาหมอ", es: "Médico", en: "Doctor" }, w: "Hai trăm nghìn.", num: 200000, audio: "audio/fw-sz-az9-a_normal.mp3",
      m: { de: "Zweihunderttausend.", vi: "Hai trăm nghìn.", th: "สองแสน", es: "Doscientos mil.", en: "Two hundred thousand." } },
    { id: "uk3", emoji: "🛏️", scene: { de: "Unterkunft", vi: "Chỗ ở", th: "ที่พัก", es: "Alojamiento", en: "Accommodation" }, w: "Năm trăm nghìn một đêm.", num: 500000, audio: "audio/fw-sz-uk3-a_normal.mp3",
      m: { de: "Fünfhunderttausend pro Nacht.", vi: "Năm trăm nghìn một đêm.", th: "คืนละห้าแสน", es: "Quinientos mil por noche.", en: "Five hundred thousand per night." } },
    { id: "rs8", emoji: "🍜", scene: { de: "Restaurant", vi: "Nhà hàng", th: "ร้านอาหาร", es: "Restaurante", en: "Restaurant" }, w: "Của anh hết hai trăm nghìn.", num: 200000, audio: "audio/fw-sz-rs8-a_normal.mp3",
      m: { de: "Das macht zweihunderttausend für Sie.", vi: "Của anh hết hai trăm nghìn.", th: "ของคุณทั้งหมดสองแสน", es: "Son doscientos mil para usted.", en: "That’s two hundred thousand for you." } },
  ];

  /* ---------- Vietnamesisch: 10 Ton-Gruppen (v56) ---------- */
  const TG = (gid, label, rows) => ({
    id: gid, label,
    items: rows.map(([tn, w, de, vi, th, es, en]) => ({
      id: gid === "ma" && tn === "ngang" ? "ma" : gid + "-" + tn, w, audio: "audio/tz-" + gid + "-" + tn + ".mp3", m: { de, vi, th, es, en },
    })),
    // Kachel-Reihenfolge wie bisher bei ma: ngang, sắc, huyền, hỏi, (ngã,) nặng
    get opts() { const o = ["ngang", "sac", "huyen", "hoi", "nga", "nang"]; return o.map((tn) => rows.find((r) => r[0] === tn)).filter(Boolean).map((r) => r[1]); },
  });
  const TONE_GROUPS_VI = [
    TG("ma", "ma", [
      ["ngang", "ma", "Geist", "con ma", "ผี", "fantasma", "ghost"],
      ["huyen", "mà", "aber", "nhưng", "แต่", "pero", "but"],
      ["hoi", "mả", "Grab", "ngôi mộ", "หลุมศพ", "tumba", "grave"],
      ["nga", "mã", "Pferd", "ngựa", "ม้า", "caballo", "horse"],
      ["sac", "má", "Mama", "má", "แม่", "mamá", "mom"],
      ["nang", "mạ", "Reissetzling", "cây mạ", "ต้นกล้าข้าว", "plantón de arroz", "rice seedling"],
    ]),
    TG("bo", "bo", [
      ["ngang", "bo", "Trinkgeld", "tiền bo", "ทิป", "propina", "tip"],
      ["huyen", "bò", "Rind", "con bò", "วัว", "vaca, buey", "cow, ox"],
      ["hoi", "bỏ", "wegwerfen", "vứt bỏ", "ทิ้ง", "tirar", "to throw away"],
      ["nga", "bõ", "sich lohnen", "bõ công", "คุ้มค่า", "valer la pena", "to be worth it"],
      ["sac", "bó", "Strauß", "bó hoa", "ช่อ", "ramo", "bunch, bouquet"],
      ["nang", "bọ", "Käfer", "con bọ", "แมลงปีกแข็ง", "escarabajo", "beetle"],
    ]),
    TG("la", "la", [
      ["ngang", "la", "schreien", "la hét", "ตะโกน", "gritar", "to shout"],
      ["huyen", "là", "sein", "là", "เป็น, คือ", "ser", "to be"],
      ["hoi", "lả", "erschöpft", "mệt lả", "อ่อนเพลีย", "agotado", "exhausted"],
      ["nga", "lã", "Leitungswasser / schlicht", "nước lã", "น้ำเปล่า", "agua del grifo", "tap water"],
      ["sac", "lá", "Blatt", "lá cây", "ใบไม้", "hoja", "leaf"],
      ["nang", "lạ", "fremd", "xa lạ", "แปลกหน้า", "extraño, desconocido", "strange, unfamiliar"],
    ]),
    TG("co", "cô", [
      ["ngang", "cô", "Tante / Frau", "cô", "ป้า, คุณ (ผู้หญิง)", "tía, señorita", "aunt, young lady"],
      ["huyen", "cồ", "groß", "to cồ", "ตัวใหญ่", "grandote", "big (animal)"],
      ["hoi", "cổ", "Hals / antik", "cổ", "คอ, โบราณ", "cuello, antiguo", "neck, ancient"],
      ["nga", "cỗ", "Festmahl", "cỗ", "งานเลี้ยง", "banquete", "feast"],
      ["sac", "cố", "sich bemühen", "cố gắng", "พยายาม", "esforzarse", "to try hard"],
      ["nang", "cộ", "Verkehr / Fuhrwerk", "xe cộ", "ยานพาหนะ", "vehículos", "vehicles"],
    ]),
    TG("ga", "ga", [
      ["ngang", "ga", "Bahnhof / Gas", "ga", "สถานีรถไฟ, แก๊ส", "estación, gas", "station, gas"],
      ["huyen", "gà", "Huhn", "con gà", "ไก่", "pollo, gallina", "chicken"],
      ["hoi", "gả", "verheiraten", "gả chồng", "ยกให้แต่งงาน", "casar (a una hija)", "to marry off"],
      ["nga", "gã", "Kerl", "gã", "หมอนั่น", "tipo", "guy, fellow"],
      ["sac", "gá", "anlehnen", "gá vào", "พิง", "apoyar", "to lean, to rest on"],
      ["nang", "gạ", "überreden", "gạ gẫm", "ชักชวน", "insistir, proponer", "to coax, to proposition"],
    ]),
    TG("mo", "mơ", [
      ["ngang", "mơ", "träumen", "mơ", "ฝัน", "soñar", "to dream"],
      ["huyen", "mờ", "verschwommen", "mờ", "พร่ามัว", "borroso", "blurry"],
      ["hoi", "mở", "öffnen", "mở", "เปิด", "abrir", "to open"],
      ["nga", "mỡ", "Fett", "mỡ", "ไขมัน", "grasa", "fat, grease"],
      ["sac", "mớ", "Haufen", "một mớ", "กอง", "montón", "pile, bunch"],
      ["nang", "mợ", "Tante", "mợ", "น้า, ป้า", "tía", "aunt"],
    ]),
    TG("mai", "mai", [
      ["ngang", "mai", "morgen", "ngày mai", "พรุ่งนี้", "mañana", "tomorrow"],
      ["huyen", "mài", "schleifen", "mài", "ลับ, ฝน", "afilar", "to sharpen, to grind"],
      ["hoi", "mải", "vertieft", "mải mê", "มัวแต่", "absorto", "absorbed, engrossed"],
      ["nga", "mãi", "ewig", "mãi mãi", "ตลอดไป", "para siempre", "forever"],
      ["sac", "mái", "Dach", "mái nhà", "หลังคา", "tejado", "roof"],
      ["nang", "mại", "Handel", "thương mại", "การค้า", "comercio", "trade, commerce"],
    ]),
    TG("ban", "ban", [
      ["ngang", "ban", "Abteilung", "ban", "แผนก, คณะ", "departamento, comité", "department, board"],
      ["huyen", "bàn", "Tisch", "cái bàn", "โต๊ะ", "mesa", "table"],
      ["hoi", "bản", "Ausgabe", "bản", "ฉบับ", "edición, versión", "edition, version"],
      ["sac", "bán", "verkaufen", "bán", "ขาย", "vender", "to sell"],
      ["nang", "bạn", "Freund", "bạn", "เพื่อน", "amigo", "friend"],
    ]),
    TG("tien", "tiên", [
      ["ngang", "tiên", "Fee", "nàng tiên", "นางฟ้า", "hada", "fairy"],
      ["huyen", "tiền", "Geld", "tiền", "เงิน", "dinero", "money"],
      ["hoi", "tiễn", "verabschieden", "tiễn", "ไปส่ง", "despedir", "to see off"],
      ["sac", "tiến", "vorwärtsgehen", "tiến lên", "ไปข้างหน้า", "avanzar", "to advance"],
      ["nang", "tiện", "praktisch", "tiện lợi", "สะดวก", "práctico, conveniente", "convenient"],
    ]),
    TG("ca", "ca", [
      ["ngang", "ca", "Becher", "cái ca", "แก้วมีหู", "taza, jarra", "mug, cup"],
      ["huyen", "cà", "Aubergine", "cà tím", "มะเขือ", "berenjena", "eggplant"],
      ["hoi", "cả", "alle", "tất cả", "ทั้งหมด", "todo, todos", "all, whole"],
      ["sac", "cá", "Fisch", "con cá", "ปลา", "pez, pescado", "fish"],
      ["nang", "cạ", "Kumpel / reiben", "bạn cạ, cạ", "เพื่อน, ถู", "colega, frotar", "buddy, to rub"],
    ]),
  ];
  const GKEY = "easytalk_tz_group_v1";
  let activeGroup = "ma";
  try { const g = localStorage.getItem(GKEY); if (g && TONE_GROUPS_VI.some((x) => x.id === g)) activeGroup = g; } catch (e) {}
  const groupOf = () => TONE_GROUPS_VI.find((x) => x.id === activeGroup) || TONE_GROUPS_VI[0];
  const hasGroups = () => tgtLang() === "vi" && !!PACKS.vi.toneGroups;
  function setGroup(id) {
    if (!TONE_GROUPS_VI.some((x) => x.id === id)) return;
    activeGroup = id;
    try { localStorage.setItem(GKEY, id); } catch (e) {}
  }
  function groupsHTML() {
    if (!hasGroups()) return "";
    return '<div class="tz-groups" id="tz-groups"><div class="tz-groups-lab">🎵 ' + esc(t("groupLbl")) + ": <b lang=\"vi\">" + esc(groupOf().label) + "</b></div>" +
      '<div class="tz-pills" role="group" aria-label="' + esc(t("groupLbl")) + '">' + TONE_GROUPS_VI.map((g) =>
        '<button type="button" class="tz-pill' + (g.id === activeGroup ? " on" : "") + '" data-grp="' + g.id + '" lang="vi" aria-pressed="' + (g.id === activeGroup) + '">' + esc(g.label) + "</button>"
      ).join("") + "</div></div>";
  }
  function wireGroups(after) {
    const box = $("#tz-groups", screen);
    if (!box) return;
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-grp]");
      if (!b || b.dataset.grp === activeGroup) return;
      setGroup(b.dataset.grp);
      after();
    });
  }

  /* ---------- Inhalte Thai ---------- */
  const TN = {
    mid:     { de: "mittlerer Ton", vi: "thanh bằng (giữa)", th: "เสียงสามัญ", es: "tono medio", en: "mid tone" },
    low:     { de: "tiefer Ton", vi: "thanh thấp", th: "เสียงเอก", es: "tono bajo", en: "low tone" },
    falling: { de: "fallender Ton", vi: "thanh xuống", th: "เสียงโท", es: "tono descendente", en: "falling tone" },
    high:    { de: "hoher Ton", vi: "thanh cao", th: "เสียงตรี", es: "tono alto", en: "high tone" },
    rising:  { de: "steigender Ton", vi: "thanh lên", th: "เสียงจัตวา", es: "tono ascendente", en: "rising tone" },
  };
  const TONE_ITEMS_TH = [
    { id: "th-mid",     w: "คา",  rom: "khaa",  tone: "mid",     audio: "audio/tz-th-tone-mid.mp3",     m: { de: "stecken bleiben", vi: "mắc kẹt", th: "ติดค้าง", es: "quedarse atascado", en: "to get stuck" } },
    { id: "th-low",     w: "ข่า", rom: "khàa", tone: "low",     audio: "audio/tz-th-tone-low.mp3",     m: { de: "Galgant", vi: "riềng", th: "ข่า (พืช)", es: "galanga", en: "galangal" } },
    { id: "th-falling", w: "ค่า", rom: "khâa", tone: "falling", audio: "audio/tz-th-tone-falling.mp3", m: { de: "Preis, Wert", vi: "giá, giá trị", th: "ราคา, มูลค่า", es: "precio, valor", en: "price, value" } },
    { id: "th-high",    w: "ค้า", rom: "kháa", tone: "high",    audio: "audio/tz-th-tone-high.mp3",    m: { de: "Handel treiben", vi: "buôn bán", th: "ค้าขาย", es: "comerciar", en: "to trade" } },
    { id: "th-rising",  w: "ขา",  rom: "khǎa", tone: "rising",  audio: "audio/tz-th-tone-rising.mp3",  m: { de: "Bein", vi: "chân", th: "ขา (อวัยวะ)", es: "pierna", en: "leg" } },
  ];
  const baht = (de, vi, th, es, en) => ({ de, vi, th, es, en });
  const ZAHL_ITEMS_TH = [
    { id: "th-p45", emoji: "🧊", scene: { de: "Eiskaffee", vi: "Cà phê đá", th: "กาแฟเย็น", es: "Café con hielo", en: "Iced coffee" }, w: "สี่สิบห้าบาท", rom: "sìi-sìp-hâa bàat", num: 45, audio: "audio/tz-th-price-45.mp3",
      m: baht("Fünfundvierzig Baht.", "Bốn mươi lăm baht.", "สี่สิบห้าบาท", "Cuarenta y cinco bahts.", "Forty-five baht.") },
    { id: "th-p60", emoji: "🍜", scene: { de: "Pad Thai", vi: "Pad Thái", th: "ผัดไทย", es: "Pad thai", en: "Pad thai" }, w: "หกสิบบาท", rom: "hòk-sìp bàat", num: 60, audio: "audio/tz-th-price-60.mp3",
      m: baht("Sechzig Baht.", "Sáu mươi baht.", "หกสิบบาท", "Sesenta bahts.", "Sixty baht.") },
    { id: "th-p80", emoji: "🥭", scene: { de: "Mango", vi: "Xoài", th: "มะม่วง", es: "Mango", en: "Mango" }, w: "แปดสิบบาท", rom: "pàet-sìp bàat", num: 80, audio: "audio/tz-th-price-80.mp3",
      m: baht("Achtzig Baht.", "Tám mươi baht.", "แปดสิบบาท", "Ochenta bahts.", "Eighty baht.") },
    { id: "th-p120", emoji: "🛺", scene: { de: "Tuk-Tuk", vi: "Xe tuk-tuk", th: "รถตุ๊กตุ๊ก", es: "Tuk-tuk", en: "Tuk-tuk" }, w: "หนึ่งร้อยยี่สิบบาท", rom: "nùeng-róoi-yîi-sìp bàat", num: 120, audio: "audio/tz-th-price-120.mp3",
      m: baht("Hundertzwanzig Baht.", "Một trăm hai mươi baht.", "หนึ่งร้อยยี่สิบบาท", "Ciento veinte bahts.", "One hundred twenty baht.") },
    { id: "th-p250", emoji: "👕", scene: { de: "T-Shirt", vi: "Áo phông", th: "เสื้อยืด", es: "Camiseta", en: "T-shirt" }, w: "สองร้อยห้าสิบบาท", rom: "sǎwng-róoi-hâa-sìp bàat", num: 250, audio: "audio/tz-th-price-250.mp3",
      m: baht("Zweihundertfünfzig Baht.", "Hai trăm năm mươi baht.", "สองร้อยห้าสิบบาท", "Doscientos cincuenta bahts.", "Two hundred fifty baht.") },
    { id: "th-p350", emoji: "💆", scene: { de: "Massage", vi: "Mát-xa", th: "นวด", es: "Masaje", en: "Massage" }, w: "สามร้อยห้าสิบบาท", rom: "sǎam-róoi-hâa-sìp bàat", num: 350, audio: "audio/tz-th-price-350.mp3",
      m: baht("Dreihundertfünfzig Baht.", "Ba trăm năm mươi baht.", "สามร้อยห้าสิบบาท", "Trescientos cincuenta bahts.", "Three hundred fifty baht.") },
  ];


  /* ---------- Inhalte Spanisch / Deutsch / Englisch (Schritt 2): Verwechsel-Wörter statt Töne ---------- */
  const H = (de, vi, th, es, en) => ({ de, vi, th, es, en });
  const TONE_ITEMS_ES = [
    { id: "es-pero",  w: "pero",  audio: "audio/tz-es-word-pero.mp3",  hint: H("PE-ro · einfaches r", "PE-ro · r đơn", "PE-ro · r เดี่ยว", "PE-ro · r simple", "PE-ro · single r"), m: H("aber", "nhưng", "แต่", "pero", "but") },
    { id: "es-perro", w: "perro", audio: "audio/tz-es-word-perro.mp3", hint: H("PE-rro · gerolltes rr", "PE-rro · rr rung", "PE-rro · rr รัวลิ้น", "PE-rro · rr vibrante", "PE-rro · rolled rr"), m: H("Hund", "con chó", "สุนัข", "perro", "dog") },
    { id: "es-caro",  w: "caro",  audio: "audio/tz-es-word-caro.mp3",  hint: H("CA-ro · einfaches r", "CA-ro · r đơn", "CA-ro · r เดี่ยว", "CA-ro · r simple", "CA-ro · single r"), m: H("teuer", "đắt", "แพง", "caro", "expensive") },
    { id: "es-carro", w: "carro", audio: "audio/tz-es-word-carro.mp3", hint: H("CA-rro · gerolltes rr", "CA-rro · rr rung", "CA-rro · rr รัวลิ้น", "CA-rro · rr vibrante", "CA-rro · rolled rr"), m: H("Auto", "ô tô", "รถยนต์", "carro", "car") },
    { id: "es-papa",  w: "papa",  audio: "audio/tz-es-word-papa.mp3",  hint: H("PA-pa · Betonung vorn", "PA-pa · nhấn âm đầu", "PA-pa · เน้นพยางค์แรก", "PA-pa · acento al principio", "PA-pa · stress on 1st syllable"), m: H("Kartoffel", "khoai tây", "มันฝรั่ง", "papa", "potato") },
    { id: "es-papa2", w: "papá",  audio: "audio/tz-es-word-papa2.mp3", hint: H("pa-PÁ · Betonung hinten", "pa-PÁ · nhấn âm cuối", "pa-PÁ · เน้นพยางค์ท้าย", "pa-PÁ · acento al final", "pa-PÁ · stress on last syllable"), m: H("Papa", "bố", "พ่อ", "papá", "dad") },
  ];
  const TONE_ITEMS_DE = [
    { id: "de-schon",  w: "schon", audio: "audio/tz-de-word-schon.mp3",  hint: H("schohn · o lang", "schohn · o dài", "schohn · สระ o เสียงยาว", "schohn · o larga", "schohn · long o"), m: H("schon", "đã … rồi", "แล้ว", "ya", "already") },
    { id: "de-schoen", w: "schön", audio: "audio/tz-de-word-schoen.mp3", hint: H("schöön · ö lang", "schöön · ö dài", "schöön · สระ ö เสียงยาว", "schöön · ö larga", "schöön · long ö"), m: H("schön", "đẹp", "สวย", "bonito", "beautiful") },
    { id: "de-stadt",  w: "Stadt", audio: "audio/tz-de-word-stadt.mp3",  hint: H("schtatt · a kurz", "schtatt · a ngắn", "schtatt · สระ a เสียงสั้น", "schtatt · a corta", "schtatt · short a"), m: H("Stadt", "thành phố", "เมือง", "ciudad", "city") },
    { id: "de-staat",  w: "Staat", audio: "audio/tz-de-word-staat.mp3",  hint: H("schtaat · a lang", "schtaat · a dài", "schtaat · สระ a เสียงยาว", "schtaat · a larga", "schtaat · long a"), m: H("Staat", "nhà nước", "รัฐ", "estado", "state") },
    { id: "de-mitte",  w: "Mitte", audio: "audio/tz-de-word-mitte.mp3",  hint: H("MIT-te · i kurz", "MIT-te · i ngắn", "MIT-te · สระ i เสียงสั้น", "MIT-te · i corta", "MIT-te · short i"), m: H("Mitte", "ở giữa", "ตรงกลาง", "centro", "middle") },
    { id: "de-miete",  w: "Miete", audio: "audio/tz-de-word-miete.mp3",  hint: H("MIE-te · i lang", "MIE-te · i dài", "MIE-te · สระ i เสียงยาว", "MIE-te · i larga", "MIE-te · long i"), m: H("Miete", "tiền thuê", "ค่าเช่า", "alquiler", "rent") },
  ];
  const TONE_ITEMS_EN = [
    { id: "en-ship",  w: "ship",  audio: "audio/tz-en-word-ship.mp3",  hint: H("schipp · i kurz", "schipp · i ngắn", "schipp · สระ i เสียงสั้น", "schipp · i corta", "schipp · short i"), m: H("Schiff", "con tàu", "เรือ", "barco", "ship") },
    { id: "en-sheep", w: "sheep", audio: "audio/tz-en-word-sheep.mp3", hint: H("schiehp · i lang", "schiehp · i dài", "schiehp · สระ i เสียงยาว", "schiehp · i larga", "schiehp · long i"), m: H("Schaf", "con cừu", "แกะ", "oveja", "sheep") },
    { id: "en-live",  w: "live",  audio: "audio/tz-en-word-live.mp3",  hint: H("liw · i kurz", "liw · i ngắn", "liw · สระ i เสียงสั้น", "liw · i corta", "liw · short i"), m: H("wohnen", "sống, ở", "อาศัยอยู่", "vivir", "to live (reside)") },
    { id: "en-leave", w: "leave", audio: "audio/tz-en-word-leave.mp3", hint: H("liehw · i lang", "liehw · i dài", "liehw · สระ i เสียงยาว", "liehw · i larga", "liehw · long i"), m: H("weggehen, verlassen", "rời đi", "ออกไป, จากไป", "irse, salir", "to leave") },
    { id: "en-think", w: "think", audio: "audio/tz-en-word-think.mp3", hint: H("think · th (Zunge an den Zähnen)", "think · th (lưỡi giữa hai hàm răng)", "think · th (ลิ้นแตะฟัน)", "think · th (lengua entre los dientes)", "think · th (tongue between teeth)"), m: H("denken", "nghĩ", "คิด", "pensar", "to think") },
    { id: "en-sink",  w: "sink",  audio: "audio/tz-en-word-sink.mp3",  hint: H("ssink · s", "ssink · s", "ssink · s", "ssink · s", "ssink · s"), m: H("Waschbecken", "bồn rửa", "อ่างล้างหน้า", "lavabo", "sink (basin)") },
  ];
  const SC = {
    kaffee: H("Kaffee", "Cà phê", "กาแฟ", "Café", "Coffee"),
    tapas: H("Tapas", "Tapas", "ทาปาส", "Tapas", "Tapas"),
    mittag: H("Mittagessen", "Bữa trưa", "อาหารกลางวัน", "Almuerzo", "Lunch"),
    taxi: H("Taxi", "Taxi", "แท็กซี่", "Taxi", "Taxi"),
    tshirt: H("T-Shirt", "Áo phông", "เสื้อยืด", "Camiseta", "T-shirt"),
    abend: H("Abendessen", "Bữa tối", "อาหารเย็น", "Cena", "Dinner"),
    doener: H("Döner", "Bánh mì Döner", "โดเนอร์เคบับ", "Döner", "Döner kebab"),
    zug: H("Zugticket", "Vé tàu", "ตั๋วรถไฟ", "Billete de tren", "Train ticket"),
    pulli: H("Pullover", "Áo len", "เสื้อกันหนาว", "Jersey", "Sweater"),
    hotel: H("Hotelzimmer", "Phòng khách sạn", "ห้องพักโรงแรม", "Habitación de hotel", "Hotel room"),
    burger: H("Burger", "Bánh burger", "เบอร์เกอร์", "Hamburguesa", "Burger"),
    uber: H("Uber", "Xe Uber", "รถ Uber", "Uber", "Uber"),
  };
  const ZAHL_ITEMS_ES = [
    { id: "es-p3",  emoji: "☕", scene: SC.kaffee, w: "tres euros",       num: 3,  audio: "audio/tz-es-price-3.mp3",  m: H("Drei Euro.", "Ba euro.", "สามยูโร", "Tres euros.", "Three euros.") },
    { id: "es-p5",  emoji: "🍤", scene: SC.tapas,  w: "cinco euros",      num: 5,  audio: "audio/tz-es-price-5.mp3",  m: H("Fünf Euro.", "Năm euro.", "ห้ายูโร", "Cinco euros.", "Five euros.") },
    { id: "es-p12", emoji: "🍽️", scene: SC.mittag, w: "doce euros",       num: 12, audio: "audio/tz-es-price-12.mp3", m: H("Zwölf Euro.", "Mười hai euro.", "สิบสองยูโร", "Doce euros.", "Twelve euros.") },
    { id: "es-p18", emoji: "🚕", scene: SC.taxi,   w: "dieciocho euros",  num: 18, audio: "audio/tz-es-price-18.mp3", m: H("Achtzehn Euro.", "Mười tám euro.", "สิบแปดยูโร", "Dieciocho euros.", "Eighteen euros.") },
    { id: "es-p25", emoji: "👕", scene: SC.tshirt, w: "veinticinco euros", num: 25, audio: "audio/tz-es-price-25.mp3", m: H("Fünfundzwanzig Euro.", "Hai mươi lăm euro.", "ยี่สิบห้ายูโร", "Veinticinco euros.", "Twenty-five euros.") },
    { id: "es-p40", emoji: "🍷", scene: SC.abend,  w: "cuarenta euros",   num: 40, audio: "audio/tz-es-price-40.mp3", m: H("Vierzig Euro.", "Bốn mươi euro.", "สี่สิบยูโร", "Cuarenta euros.", "Forty euros.") },
  ];
  const ZAHL_ITEMS_DE = [
    { id: "de-p4",  emoji: "☕", scene: SC.kaffee, w: "vier Euro",            num: 4,  audio: "audio/tz-de-price-4.mp3",  m: H("Vier Euro.", "Bốn euro.", "สี่ยูโร", "Cuatro euros.", "Four euros.") },
    { id: "de-p9",  emoji: "🥙", scene: SC.doener, w: "neun Euro",            num: 9,  audio: "audio/tz-de-price-9.mp3",  m: H("Neun Euro.", "Chín euro.", "เก้ายูโร", "Nueve euros.", "Nine euros.") },
    { id: "de-p15", emoji: "🍽️", scene: SC.mittag, w: "fünfzehn Euro",        num: 15, audio: "audio/tz-de-price-15.mp3", m: H("Fünfzehn Euro.", "Mười lăm euro.", "สิบห้ายูโร", "Quince euros.", "Fifteen euros.") },
    { id: "de-p24", emoji: "🚆", scene: SC.zug,    w: "vierundzwanzig Euro",  num: 24, audio: "audio/tz-de-price-24.mp3", m: H("Vierundzwanzig Euro.", "Hai mươi bốn euro.", "ยี่สิบสี่ยูโร", "Veinticuatro euros.", "Twenty-four euros.") },
    { id: "de-p35", emoji: "🧶", scene: SC.pulli,  w: "fünfunddreißig Euro",  num: 35, audio: "audio/tz-de-price-35.mp3", m: H("Fünfunddreißig Euro.", "Ba mươi lăm euro.", "สามสิบห้ายูโร", "Treinta y cinco euros.", "Thirty-five euros.") },
    { id: "de-p60", emoji: "🛏️", scene: SC.hotel,  w: "sechzig Euro",         num: 60, audio: "audio/tz-de-price-60.mp3", m: H("Sechzig Euro.", "Sáu mươi euro.", "หกสิบยูโร", "Sesenta euros.", "Sixty euros.") },
  ];
  const ZAHL_ITEMS_EN = [
    { id: "en-p5",  emoji: "☕", scene: SC.kaffee, w: "five dollars",        num: 5,  audio: "audio/tz-en-price-5.mp3",  m: H("Fünf Dollar.", "Năm đô la.", "ห้าดอลลาร์", "Cinco dólares.", "Five dollars.") },
    { id: "en-p12", emoji: "🍔", scene: SC.burger, w: "twelve dollars",      num: 12, audio: "audio/tz-en-price-12.mp3", m: H("Zwölf Dollar.", "Mười hai đô la.", "สิบสองดอลลาร์", "Doce dólares.", "Twelve dollars.") },
    { id: "en-p18", emoji: "🍽️", scene: SC.mittag, w: "eighteen dollars",    num: 18, audio: "audio/tz-en-price-18.mp3", m: H("Achtzehn Dollar.", "Mười tám đô la.", "สิบแปดดอลลาร์", "Dieciocho dólares.", "Eighteen dollars.") },
    { id: "en-p25", emoji: "🚗", scene: SC.uber,   w: "twenty-five dollars", num: 25, audio: "audio/tz-en-price-25.mp3", m: H("Fünfundzwanzig Dollar.", "Hai mươi lăm đô la.", "ยี่สิบห้าดอลลาร์", "Veinticinco dólares.", "Twenty-five dollars.") },
    { id: "en-p40", emoji: "👕", scene: SC.tshirt, w: "forty dollars",       num: 40, audio: "audio/tz-en-price-40.mp3", m: H("Vierzig Dollar.", "Bốn mươi đô la.", "สี่สิบดอลลาร์", "Cuarenta dólares.", "Forty dollars.") },
    { id: "en-p75", emoji: "🍷", scene: SC.abend,  w: "seventy-five dollars", num: 75, audio: "audio/tz-en-price-75.mp3", m: H("Fünfundsiebzig Dollar.", "Bảy mươi lăm đô la.", "เจ็ดสิบห้าดอลลาร์", "Setenta y cinco dólares.", "Seventy-five dollars.") },
  ];

  const PACKS = {
    vi: { lang: "vi", cur: "₫", toneGroups: TONE_GROUPS_VI, get tones() { return groupOf().items; }, get opts() { return groupOf().opts; }, prices: ZAHL_ITEMS_VI, tlSub: "subTlVi", tlQ: "tlQVi" },
    th: { lang: "th", cur: "฿", tones: TONE_ITEMS_TH, opts: TONE_ITEMS_TH.map((x) => x.w), prices: ZAHL_ITEMS_TH, tlSub: "subTlTh", tlQ: "tlQTh", tonal: true },
    es: { lang: "es", cur: "€", tones: TONE_ITEMS_ES, opts: TONE_ITEMS_ES.map((x) => x.w), prices: ZAHL_ITEMS_ES, tlSub: "subTl2", tlQ: "tlQ2", tonal: false },
    de: { lang: "de", cur: "€", tones: TONE_ITEMS_DE, opts: TONE_ITEMS_DE.map((x) => x.w), prices: ZAHL_ITEMS_DE, tlSub: "subTl2", tlQ: "tlQ2", tonal: false },
    en: { lang: "en", cur: "$", tones: TONE_ITEMS_EN, opts: TONE_ITEMS_EN.map((x) => x.w), prices: ZAHL_ITEMS_EN, tlSub: "subTl2", tlQ: "tlQ2", tonal: false },
  };
  PACKS.vi.tonal = true;
  const pack = () => PACKS[tgtLang()] || PACKS.vi;
  const grp = () => (pack().tonal ? t("tones") : t("sounds"));
  // Aussprache-/Betonungshinweis eines Wortes (Thai: Umschrift + Tonname; ES/DE/EN: Lautschrift + Hinweis)
  function hintOf(it) {
    if (it.tone) return it.rom + " · " + pick(TN[it.tone], srcLang());
    if (it.hint) return pick(it.hint, srcLang());
    return it.rom || "";
  }

  const DEL_SVG = '<svg width="34" height="24" viewBox="0 0 34 24" fill="none" aria-hidden="true"><path d="M11 3h18a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H11l-8-9 8-9z" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M17 8.5l7 7M24 8.5l-7 7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';

  function fmtNum(n) {
    const P = pack();
    if (P && P.lang !== "vi") return String(n);
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  const meaning = (it) => pick(it.m, srcLang());
  function exList() {
    const P = pack() || PACKS.vi;
    return [
      { id: "ts", title: t("speaking"), full: grp() + " · " + t("speaking"), ico: "🎤", sub: t(P.tonal ? "subTs" : "subTs2"), st: t("nWords", { n: P.tones.length }) },
      { id: "tl", title: t("ls"), full: grp() + " · " + t("ls"), ico: "🎵", sub: t(P.tlSub), st: t("nWords", { n: P.tones.length }) },
      { id: "zs", title: t("speaking"), full: t("numbers") + " · " + t("speaking"), ico: "🎤", sub: t("subZs"), st: t("nPrices", { n: P.prices.length }) },
      { id: "zl", title: t("ls"), full: t("numbers") + " · " + t("ls"), ico: "💵", sub: t("subZl"), st: t("nPrices", { n: P.prices.length }) },
    ];
  }

  function loadLast() {
    try { const v = JSON.parse(localStorage.getItem(KEY) || "null"); if (v && v.id) return v; } catch (e) {}
    return null;
  }
  function saveLast(ex) {
    try { localStorage.setItem(KEY, JSON.stringify({ id: ex.id, label: ex.full })); } catch (e) {}
  }
  function lastLabel() {
    const l = loadLast();
    if (!l) return "";
    const m = exList().find((e) => e.id === l.id);
    return m ? m.full : (l.label || "");
  }
  function homeStatus() {
    const l = lastLabel();
    return l ? t("last") + " " + l : t("tileDefault");
  }

  /* ---------- Bildschirm ---------- */
  let screen = null;
  function ensure() {
    if (screen) return screen;
    screen = document.getElementById("screen-tz");
    if (!screen) {
      screen = document.createElement("section");
      screen.className = "screen";
      screen.id = "screen-tz";
      document.getElementById("app").appendChild(screen);
    }
    return screen;
  }
  function showOnly() {
    ensure();
    document.querySelectorAll("#app .screen").forEach((s) => s.classList.remove("on"));
    screen.classList.add("on");
    screen.scrollTop = 0;
  }
  function gearHTML() {
    const ic = A().iconGear ? A().iconGear() : "⚙";
    return '<button class="icon-btn btn-settings" id="tz-settings" aria-label="' + esc(t("settings")) + '" title="' + esc(t("settings")) + '">' + ic + "</button>";
  }
  function head(where, title) {
    return '<div class="sp-head"><button class="icon-btn" id="tz-back" aria-label="' + esc(t("back")) + '">←</button>' +
      '<div class="game-meta"><div class="where">' + esc(where) + "</div><h2>" + esc(title) + "</h2></div>" + gearHTML() + "</div>";
  }
  function goHome() {
    stopAll();
    if (window.HOME) window.HOME.go("home");
    else if (A().renderStart) A().renderStart();
  }
  function wireHead(backFn) {
    const b = $("#tz-back", screen); if (b) b.addEventListener("click", backFn);
    const g = $("#tz-settings", screen);
    if (g) g.addEventListener("click", () => { stopAll(); screen.classList.remove("on"); if (A().renderSettings) A().renderSettings(); });
  }

  /* ---------- Wiedergabe (ein Audio-Element, iOS-kompatibel) ---------- */
  let playEl = null, playSeq = 0;
  function el() {
    if (!playEl) { playEl = new Audio(); playEl.preload = "auto"; playEl.playsInline = true; playEl.setAttribute("playsinline", "true"); playEl.setAttribute("webkit-playsinline", "true"); }
    return playEl;
  }
  function stopPlay() {
    playSeq++;
    if (playEl) { try { playEl.pause(); } catch (e) {} playEl.onended = null; playEl.onerror = null; }
  }
  function playUrl(url, done) {
    const seq = ++playSeq;
    const a = el();
    try { a.pause(); } catch (e) {}
    if (!url) { if (done) setTimeout(done, 0); return; }
    a.onended = () => { if (seq === playSeq && done) done(); };
    a.onerror = () => { if (seq === playSeq && done) done(); };
    try { if (a.getAttribute("src") !== url) { a.src = url; } else if (a.readyState >= 1) { a.currentTime = 0; } } catch (e) {}
    let p = null;
    try { p = a.play(); } catch (e) { if (done) done(); return; }
    if (p && p.catch) p.catch(() => { if (seq === playSeq && done) done(); });
  }
  function stopAll() { stopPlay(); detachKey(); }

  /* ---------- Sitzungszustand ---------- */
  const S = {
    ex: "",
    idx: 0,
    view: "",
    selTone: "",
    numInput: "",
    checked: false,
    correct: false,
    score: 0,
  };

  function itemsFor(ex) { const P = pack() || PACKS.vi; return (ex === "ts" || ex === "tl") ? P.tones : P.prices; }
  function cur() { return itemsFor(S.ex)[S.idx] || null; }
  function exMeta(id) { const L = exList(); return L.find((e) => e.id === id) || L[0]; }
  function countHTML() {
    const it = cur();
    const list = itemsFor(S.ex);
    if (S.ex === "ts" || S.ex === "tl") {
      return '<div class="sp-count"><span>🎵 <b>' + esc(grp()) + "</b></span><span>" + esc(t("wordOf", { i: S.idx + 1, n: list.length })) + "</span></div>";
    }
    return '<div class="sp-count"><span>' + esc(it.emoji) + " <b>" + esc(pick(it.scene, uiLang())) + "</b></span><span>" + esc(t("priceOf", { i: S.idx + 1, n: list.length })) + "</span></div>";
  }

  /* ---------- Tastatur-Unterstützung für Zahlen ---------- */
  let keyFn = null;
  function detachKey() {
    if (keyFn) { document.removeEventListener("keydown", keyFn); keyFn = null; }
  }
  function attachKey(fn) {
    detachKey();
    keyFn = fn;
    document.addEventListener("keydown", keyFn);
  }

  /* ---------- 0. Auswahl der 4 Übungen ---------- */
  function menuScreen() {
    stopAll();
    S.view = "menu";
    showOnly();
    const L = exList();
    const card = (e) => '<button type="button" class="tz-card" data-ex="' + e.id + '"><span class="ico">' + e.ico + "</span><h3>" + esc(e.title) + "</h3><p>" + esc(e.sub) + '</p><span class="st">' + esc(e.st) + "</span></button>";
    screen.innerHTML = head(t("exercises"), t("title")) +
      '<div class="sp-body">' +
      '<p class="sp-lead">' + esc(t(pack().tonal ? "lead" : "lead2")) + "</p>" +
      '<div class="tz-menu-grid">' +
      '<div class="tz-sec-h">🎵 ' + esc(grp()) + '</div>' + groupsHTML() + '<div class="tz-sec-row">' + L.slice(0, 2).map(card).join("") + "</div>" +
      '<div class="tz-sec-h">💵 ' + esc(t("numbers")) + '</div><div class="tz-sec-row">' + L.slice(2, 4).map(card).join("") + "</div>" +
      "</div></div>";
    wireHead(goHome);
    screen.querySelectorAll("[data-ex]").forEach((b) => {
      b.addEventListener("click", () => openExercise(b.dataset.ex, 0));
    });
    wireGroups(menuScreen);
  }

  /* ---------- 2. Töne · Lesen & Schreiben ---------- */
  function toneHint(it) {
    // Thai: Umschrift + Tonname (in „Ich spreche“); Vietnamesisch: Bedeutung
    if (it.tone) return it.rom + " · " + pick(TN[it.tone], srcLang());
    return meaning(it);
  }
  function toneLSScreen(autoplay) {
    stopPlay(); detachKey();
    S.view = "tl";
    showOnly();
    const P = pack();
    const it = cur();
    const list = itemsFor("tl");
    const isTh = P.lang === "th";
    const grid = P.opts.map((w) => {
      let cls = "tl-opt";
      if (S.checked) {
        if (w === it.w) cls += " ok";
        else if (w === S.selTone) cls += " bad";
      } else if (w === S.selTone) {
        cls += " sel";
      }
      const o = isTh ? P.tones.find((x) => x.w === w) : null;
      return '<button type="button" class="' + cls + '" data-w="' + esc(w) + '" lang="' + P.lang + '"' + (S.checked ? " disabled" : "") + "><span class=\"tw\">" + esc(w) + "</span>" +
        (o ? '<span class="tr">' + esc(o.rom) + "</span>" : (!P.tonal ? '<span class="tr">' + esc(pick(P.tones.find((x) => x.w === w).hint, srcLang())) + "</span>" : "")) + "</button>";
    }).join("");
    const ih = hintOf(it);
    const label = it.w + " (" + (ih ? ih + " · " : "") + meaning(it) + ")";
    const fb = S.checked
      ? '<div class="tz-fb ' + (S.correct ? "ok" : "bad") + '">' +
        (S.correct ? "✓ " + esc(t("right")) + " " + esc(it.w) + " = " + esc((ih ? ih + " · " : "") + meaning(it))
          : "✗ " + esc(t("wrong")) + " " + esc(label)) + "</div>"
      : "";
    const btnLabel = S.checked ? (S.idx + 1 < list.length ? t("next") : t("finish")) : t("check");
    screen.innerHTML = head(grp() + " · " + t("ls") + (hasGroups() ? " · " + groupOf().label : ""), t("tlTitle")) +
      '<div class="sp-body">' + groupsHTML() + countHTML() +
      '<div class="tl-listen"><button type="button" class="tl-play" id="tz-tl-play" aria-label="' + esc(t("listenAria")) + '">🔊</button>' +
      '<div class="tl-txt"><div class="tl-big">' + esc(t("listen")) + '</div><div class="tl-sub">' + esc(t("listenSub")) + "</div></div></div>" +
      '<p class="tl-q">' + esc(t(P.tlQ)) + "</p>" +
      '<div class="tl-grid' + (P.opts.length === 5 ? " th5" : "") + '" id="tz-tl-grid">' + grid + "</div>" +
      "</div>" +
      '<div class="sp-bar">' + fb +
      '<button type="button" class="sp-btn cta" id="tz-tl-cta"' + (!S.checked && !S.selTone ? " disabled" : "") + ">" + esc(btnLabel) + "</button></div>";
    wireHead(menuScreen);
    const playTone = () => {
      const btn = $("#tz-tl-play", screen);
      if (btn) btn.classList.add("playing");
      playUrl(it.audio, () => {
        const b2 = $("#tz-tl-play", screen);
        if (b2) b2.classList.remove("playing");
      });
    };
    $("#tz-tl-play", screen).addEventListener("click", playTone);
    $("#tz-tl-grid", screen).addEventListener("click", (e) => {
      if (S.checked) return;
      const b = e.target.closest("[data-w]");
      if (!b) return;
      S.selTone = b.dataset.w;
      toneLSScreen(false);
    });
    $("#tz-tl-cta", screen).addEventListener("click", () => {
      if (!S.checked) {
        if (!S.selTone) return;
        S.checked = true;
        S.correct = (S.selTone === it.w);
        if (S.correct) S.score++;
        else if (window.MEINE_FEHLER) {
          window.MEINE_FEHLER.recordWrong({ id: "tz:tl:" + tgtLang() + ":" + it.id, game: "🎵 Töne & Zahlen", prompt: meaning(it), answer: it.w, meaning: meaning(it), audioUrl: it.audio });
        }
        toneLSScreen(false);
      } else {
        if (S.idx + 1 < list.length) {
          S.idx++; S.selTone = ""; S.checked = false; S.correct = false;
          toneLSScreen(true);
        } else {
          doneScreen();
        }
      }
    });
    wireGroups(() => { S.idx = 0; S.selTone = ""; S.checked = false; S.correct = false; S.score = 0; toneLSScreen(true); });
    if (autoplay) playTone();
  }

  /* ---------- 4. Zahlen beim Bezahlen · Lesen & Schreiben ---------- */
  function zahlLSScreen(autoplay) {
    stopPlay(); detachKey();
    S.view = "zl";
    showOnly();
    const P = pack();
    const it = cur();
    const list = itemsFor("zl");
    const cur$ = '<span class="cur">' + P.cur + "</span>";
    const valOf = () => (S.numInput ? esc(fmtNum(S.numInput)) : '<span class="ph">0</span>') + cur$;
    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", P.lang === "vi" ? "000" : "C", "0", "del"];
    const fieldCls = "zl-field" + (S.checked ? (S.correct ? " ok" : " bad") : "");
    const answer = fmtNum(it.num) + " " + P.cur + " · " + meaning(it);
    const fb = S.checked
      ? '<div class="tz-fb ' + (S.correct ? "ok" : "bad") + '">' +
        (S.correct ? "✓ " + esc(t("right")) + " " + esc(answer) : "✗ " + esc(t("wrong")) + " " + esc(answer)) + "</div>"
      : "";
    const btnLabel = S.checked ? (S.idx + 1 < list.length ? t("next") : t("finish")) : t("check");
    screen.innerHTML = head(t("numbers") + " · " + t("ls"), t("zlTitle")) +
      '<div class="sp-body">' + countHTML() +
      '<div class="zl-price"><button type="button" class="tl-play small" id="tz-zl-play" aria-label="' + esc(t("listenAria")) + '">🔊</button>' +
      '<div class="zl-vn" lang="' + P.lang + '">' + esc(it.w) + "</div>" +
      (it.rom ? '<div class="zl-rom">' + esc(it.rom) + "</div>" : "") +
      '<div class="zl-hint">' + esc(t("zlHint")) + "</div></div>" +
      '<div class="' + fieldCls + '" id="tz-zl-field"><div class="zl-lab">' + esc(t("yourNumber")) + '</div><div class="zl-val" id="tz-zl-val">' + valOf() + "</div></div>" +
      '<div class="zl-pad" id="tz-zl-pad">' + keys.map((k) =>
        '<button type="button" class="zl-key' + (k === "del" ? " del" : k === "C" ? " clr" : "") + '" data-k="' + k + '"' +
        (k === "del" ? ' aria-label="' + esc(t("del")) + '"' : k === "C" ? ' aria-label="' + esc(t("clear")) + '"' : "") + (S.checked ? " disabled" : "") + ">" +
        (k === "del" ? DEL_SVG : k) + "</button>"
      ).join("") + "</div>" +
      "</div>" +
      '<div class="sp-bar">' + fb +
      '<button type="button" class="sp-btn cta" id="tz-zl-cta"' + (!S.checked && !S.numInput ? " disabled" : "") + ">" + esc(btnLabel) + "</button></div>";
    wireHead(menuScreen);

    const playPrice = () => {
      const btn = $("#tz-zl-play", screen);
      if (btn) btn.classList.add("playing");
      playUrl(it.audio, () => {
        const b2 = $("#tz-zl-play", screen);
        if (b2) b2.classList.remove("playing");
      });
    };
    const updateVal = () => {
      const v = $("#tz-zl-val", screen);
      if (v) v.innerHTML = valOf();
      const cta = $("#tz-zl-cta", screen);
      if (cta && !S.checked) cta.disabled = !S.numInput;
    };
    const pressKey = (k) => {
      if (S.checked) return;
      if (k === "del") {
        S.numInput = S.numInput.slice(0, -1);
      } else if (k === "C") {
        S.numInput = "";
      } else {
        if (!S.numInput && (k === "0" || k === "000")) return;
        const next = S.numInput + k;
        if (next.length > 9) return;
        S.numInput = next;
      }
      updateVal();
    };
    const doAction = () => {
      if (!S.checked) {
        if (!S.numInput) return;
        S.checked = true;
        S.correct = (Number(S.numInput) === it.num);
        if (S.correct) S.score++;
        else if (window.MEINE_FEHLER) {
          window.MEINE_FEHLER.recordWrong({ id: "tz:zl:" + tgtLang() + ":" + it.id, game: "🎵 Töne & Zahlen", prompt: it.w + " (" + meaning(it) + ")", answer: String(it.num), meaning: meaning(it), audioUrl: it.audio });
        }
        zahlLSScreen(false);
      } else {
        if (S.idx + 1 < list.length) {
          S.idx++; S.numInput = ""; S.checked = false; S.correct = false;
          zahlLSScreen(false);
        } else {
          doneScreen();
        }
      }
    };

    $("#tz-zl-play", screen).addEventListener("click", playPrice);
    $("#tz-zl-pad", screen).addEventListener("click", (e) => {
      const b = e.target.closest("[data-k]");
      if (b) pressKey(b.dataset.k);
    });
    $("#tz-zl-cta", screen).addEventListener("click", doAction);
    attachKey((ev) => {
      if (!screen.classList.contains("on") || S.view !== "zl") return;
      if (ev.key >= "0" && ev.key <= "9") { ev.preventDefault(); pressKey(ev.key); }
      else if (ev.key === "Backspace") { ev.preventDefault(); pressKey("del"); }
      else if (ev.key === "Enter") { ev.preventDefault(); doAction(); }
    });
    if (autoplay) playPrice();
  }

  /* ---------- Abschluss ---------- */
  function doneScreen() {
    stopAll();
    S.view = "done";
    showOnly();
    const meta = exMeta(S.ex);
    const total = itemsFor(S.ex).length;
    const isQuiz = (S.ex === "tl" || S.ex === "zl");
    const msg = isQuiz
      ? t("scoreMsg", { s: S.score, n: total })
      : t(S.ex === "ts" ? "allWords" : "allPrices", { n: total });
    screen.innerHTML = head(meta.full, t("done")) +
      '<div class="sp-body"><div class="tz-done"><div class="ico">🎉</div><h3>' + esc(t("achieved")) + "</h3><p>" + esc(msg) + "</p></div></div>" +
      '<div class="sp-bar"><button type="button" class="sp-btn cta" id="tz-again-all">' + esc(t("againAll")) + "</button>" +
      '<button type="button" class="sp-btn ghost" id="tz-to-menu">' + esc(t("toMenu")) + "</button></div>";
    wireHead(menuScreen);
    $("#tz-again-all", screen).addEventListener("click", () => openExercise(S.ex, 0));
    $("#tz-to-menu", screen).addEventListener("click", menuScreen);
  }

  /* ---------- Öffnen ---------- */
  function openExercise(id, startIdx) {
    stopAll();
    const meta = exMeta(id);
    S.ex = meta.id;
    S.idx = Math.max(0, Math.min(itemsFor(meta.id).length - 1, startIdx || 0));
    S.selTone = "";
    S.numInput = "";
    S.checked = false;
    S.correct = false;
    S.score = 0;
    saveLast(meta);
    if (window.HOME && window.HOME.markPracticed) window.HOME.markPracticed();
    if ((meta.id === "ts" || meta.id === "zs") && window.SPRECHEN && window.SPRECHEN.startCustom) {
      const isTone = meta.id === "ts";
      const list = itemsFor(meta.id).map((it) => ({
        s: meaning(it),
        t: it.w,
        rom: hintOf(it),
        audio: it.audio,
      }));
      window.SPRECHEN.startCustom({
        kind: isTone ? "wort" : "szene",
        id: "tz-" + meta.id,
        title: isTone ? grp() + (hasGroups() ? " · " + groupOf().label : "") : t("numbers"),
        emoji: isTone ? "🎵" : "💵",
        countLabel: isTone ? t("unitWord") : t("unitPrice"),
        items: list,
        startIdx: S.idx,
        onBack: () => menuScreen(),
        onDone: () => doneScreen(),
      });
      return;
    }
    if (meta.id === "tl") toneLSScreen(true);
    else if (meta.id === "zl") zahlLSScreen(false);
    else menuScreen();
  }

  /* Umschrift + Tonname unter dem Thai-Wort in der Sprechen-Karte (nur Anzeige, Aufnahme-Logik bleibt in sprechen.js) */
  function decorateSpeak() {
    const sp = document.getElementById("screen-sprechen");
    if (!sp || !sp.classList.contains("on") || !/^tz-/.test(S.ex ? "tz-" + S.ex : "")) return;
    if (!window.SPRECHEN || !window.SPRECHEN.state) return;
    const st = window.SPRECHEN.state;
    if (!st.group || !/^tz-/.test(st.group.id || "")) return;
    const it = st.group.items[st.idx];
    if (!it || !it.rom) return;
    sp.querySelectorAll(".sp-vn, .sp-mini .vn").forEach((el) => {
      if (el.nextElementSibling && el.nextElementSibling.classList.contains("tz-rom")) return;
      const d = document.createElement("div");
      d.className = "tz-rom";
      d.textContent = it.rom;
      el.insertAdjacentElement("afterend", d);
    });
  }
  let decT = null;
  new MutationObserver(() => { if (decT) return; decT = setTimeout(() => { decT = null; try { decorateSpeak(); } catch (e) {} }, 0); })
    .observe(document.getElementById("app"), { childList: true, subtree: true });

  function open() {
    if (window.SPRECHEN && window.SPRECHEN.stopAll) window.SPRECHEN.stopAll();
    menuScreen();
  }

  window.TOENE_ZAHLEN = {
    open,
    openExercise,
    stopAll,
    lastLabel,
    homeStatus,
    TONE_ITEMS: TONE_ITEMS_VI,
    ZAHL_ITEMS: ZAHL_ITEMS_VI,
    PACKS,
    get state() { return S; },
  };
})();
