/* Satzbau-Spiel V1.9 – „wörtlich“-Zeile für neue Sprachpaare.
   Nennt Strukturwörter ohne eigene Entsprechung im anderen Satz (Höflichkeits-
   partikeln, Frage-Partikeln, Anrede, Hilfsverb „do“) und weggelassene Pronomen.
   Bedeutungen in allen 5 Menüsprachen: [de, vi, th, es, en]. */
(function () {
  "use strict";
  const UI = { de: 0, vi: 1, th: 2, es: 3, en: 4 };
  // Strukturwörter je Sprache. th/vi: Wort-Token, en/de/es: ganze Wörter (klein).
  const STRUCT = {
    th: {
      "คะ": ["höfliche Endung (Frau, Frage)", "tiểu từ lịch sự (nữ, câu hỏi)", "คำลงท้ายสุภาพ (ผู้หญิง, คำถาม)", "partícula de cortesía (mujer, pregunta)", "polite ending (female, question)"],
      "ค่ะ": ["höfliche Endung (Frau)", "tiểu từ lịch sự (nữ)", "คำลงท้ายสุภาพ (ผู้หญิง)", "partícula de cortesía (mujer)", "polite ending (female)"],
      "ไหม": ["Frage-Partikel (ja/nein)", "tiểu từ hỏi (có/không)", "คำถามแบบใช่/ไม่ใช่", "partícula de pregunta (sí/no)", "question particle (yes/no)"],
      "หรือยัง": ["„… oder noch nicht?“ (Frage)", "„… chưa?“ (câu hỏi)", "คำถาม „…หรือยัง“", "«¿… o todavía no?» (pregunta)", "“… or not yet?” (question)"],
      "นะ": ["weiche Endung („…, ja?“)", "tiểu từ làm mềm („… nhé/nhỉ“)", "คำลงท้ายให้นุ่มนวล", "partícula suavizante («…, ¿sí?»)", "softening particle (“…, okay?”)"],
      "สิ": ["auffordernde Endung („mal/doch“)", "tiểu từ thúc giục („… đi“)", "คำลงท้ายชักชวน", "partícula de invitación («anda, …»)", "urging particle (“go on, …”)"],
      "หน่อย": ["macht Bitten weicher („mal kurz“)", "làm lời nhờ nhẹ hơn („một chút“)", "ทำให้คำขอนุ่มนวล", "suaviza el pedido («un poquito»)", "softens a request (“a bit”)"],
      "พี่": ["Anrede für Ältere („große Schwester/großer Bruder“)", "cách gọi người lớn hơn („anh/chị“)", "คำเรียกคนที่อายุมากกว่า", "trato para alguien mayor («hermano/a mayor»)", "address for someone older (“big sister/brother”)"],
      "แล้ว": ["„schon / dann“ (abgeschlossen)", "„rồi“ (đã xong / rồi thì)", "แล้ว (เสร็จแล้ว / แล้วก็)", "«ya / luego» (terminado)", "“already / then” (completed)"],
      "ให้": ["„für jemanden / lassen“", "„cho“ (cho ai / để ai)", "ให้ (เพื่อใคร / ให้ใครทำ)", "«para alguien / dejar»", "“for someone / let”"],
      "ขอ": ["„ich bitte um …“ (Bitte)", "„cho tôi …“ (xin)", "ขอ (คำขอ)", "«quisiera… / deme…» (pedido)", "“may I have …” (request)"]
    },
    vi: {
      "ạ": ["höfliche Endung (Respekt)", "tiểu từ lễ phép", "คำลงท้ายแสดงความเคารพ", "partícula de respeto", "polite ending (respect)"],
      "nhé": ["weiche Endung („…, okay?“)", "tiểu từ làm mềm", "คำลงท้าย „นะ“", "partícula suavizante («…, ¿vale?»)", "softening particle (“…, okay?”)"],
      "nha": ["weiche Endung („…, okay?“)", "tiểu từ làm mềm", "คำลงท้าย „นะ“", "partícula suavizante («…, ¿vale?»)", "softening particle (“…, okay?”)"],
      "nhỉ": ["„…, oder?“ (sucht Zustimmung)", "tiểu từ tìm sự đồng tình", "คำลงท้าย „…นะ ว่าไหม“", "«…, ¿no?» (busca acuerdo)", "“…, right?” (seeks agreement)"],
      "ơi": ["Ruf-Anrede („Hallo / Entschuldigung“)", "từ gọi („ơi“)", "คำเรียก (เช่น „พี่คะ“)", "llamada de atención («oiga / disculpe»)", "calling word (“hey / excuse me”)"],
      "không": ["Frage-Wort am Ende (ja/nein)", "từ hỏi cuối câu (có/không)", "คำถามท้ายประโยค (ใช่/ไม่ใช่)", "palabra de pregunta al final (sí/no)", "question word at the end (yes/no)"],
      "chưa": ["„… schon?“ (oder noch nicht) am Ende", "„… chưa?“ cuối câu", "„…หรือยัง“ ท้ายประโยค", "«¿… ya?» (o todavía no) al final", "“… yet?” at the end"],
      "anh": ["„du“ zu einem Mann (wörtl. „älterer Bruder“)", "„anh“ (ngôi thứ hai, nam)", "„คุณ“ (ผู้ชาย, แปลตรงตัวว่า „พี่ชาย“)", "«tú» a un hombre (lit. «hermano mayor»)", "“you” to a man (lit. “older brother”)"],
      "chị": ["„du/Sie“ zu einer Frau (wörtl. „ältere Schwester“)", "„chị“ (ngôi thứ hai, nữ)", "„คุณ“ (ผู้หญิง, แปลตรงตัวว่า „พี่สาว“)", "«tú/usted» a una mujer (lit. «hermana mayor»)", "“you” to a woman (lit. “older sister”)"],
      "em": ["„ich/du“ unter Jüngeren (wörtl. „jüngeres Geschwister“)", "„em“ (người nhỏ tuổi hơn)", "„ฉัน/เธอ“ (คนอายุน้อยกว่า, แปลตรงตัวว่า „น้อง“)", "«yo/tú» entre jóvenes (lit. «hermano menor»)", "“I/you” for the younger person (lit. “younger sibling”)"],
      "rồi": ["„schon / dann“ (abgeschlossen)", "„rồi“ (đã xong / sau đó)", "„แล้ว“ (เสร็จแล้ว / แล้วก็)", "«ya / luego» (terminado)", "“already / then” (completed)"],
      "còn": ["„noch (da)“ – als Antwort: ja, gibt es noch", "„còn“ (vẫn còn)", "„ยังมี“", "«todavía hay» – como respuesta: sí, queda", "“still (there)” – as an answer: yes, there is"],
      "quá": ["„sehr / so“ (hinter dem Adjektiv) – auch „zu“", "„quá“ (rất / quá mức)", "„มาก / เกินไป“", "«muy / demasiado» (tras el adjetivo)", "“very / so” (after the adjective) – also “too”"],
      "cho": ["„geben / für“ („cho tôi“ = „gib mir“)", "„cho“ (cho tôi = xin)", "„ให้“ („cho tôi“ = „ขอ“)", "«dar / para» («cho tôi» = «deme»)", "“give / for” (“cho tôi” = “give me”)"]
    },
    en: {
      "do": ["Hilfsverb für Fragen/Verneinung (ohne eigene Bedeutung)", "trợ động từ cho câu hỏi/phủ định", "กริยาช่วยในคำถาม/ปฏิเสธ", "verbo auxiliar para preguntas/negación", "auxiliary for questions/negation"],
      "does": ["Hilfsverb für Fragen/Verneinung (ohne eigene Bedeutung)", "trợ động từ cho câu hỏi/phủ định", "กริยาช่วยในคำถาม/ปฏิเสธ", "verbo auxiliar para preguntas/negación", "auxiliary for questions/negation"],
      "did": ["Hilfsverb für Fragen/Verneinung (Vergangenheit)", "trợ động từ (quá khứ)", "กริยาช่วย (อดีต)", "verbo auxiliar (pasado)", "auxiliary (past)"],
      "don't": ["„do not“ – Verneinung mit Hilfsverb", "„do not“ – phủ định", "„do not“ – ปฏิเสธ", "«do not» – negación", "“do not” – negation"]
    },
    de: {
      "mal": ["Füllwort, macht Aufforderungen weicher", "từ đệm, làm lời đề nghị nhẹ hơn", "คำเสริมให้คำขอนุ่มนวล", "muletilla que suaviza el pedido", "filler word that softens a request"],
      "doch": ["Füllwort (Nachdruck)", "từ đệm (nhấn mạnh)", "คำเสริม (เน้น)", "muletilla (énfasis)", "filler word (emphasis)"],
      "denn": ["Füllwort in Fragen", "từ đệm trong câu hỏi", "คำเสริมในคำถาม", "muletilla en preguntas", "filler word in questions"]
    },
    es: {}
  };
  // Pronomen (für „nur in einem Satz“-Hinweis). th/vi: Token, sonst Wörter (klein).
  const PRON = {
    de: ["ich", "du", "sie", "wir", "er", "mich", "mir", "dich", "dir", "ihnen", "uns"],
    en: ["i", "you", "we", "he", "she", "me", "us", "i'm", "i've", "you're", "we're"],
    es: ["yo", "tú", "usted", "nosotros", "él", "ella"],
    vi: ["tôi", "anh", "chị", "em", "bạn", "mình", "cháu", "chúng"],
    th: ["ฉัน", "หนู", "ผม", "ดิฉัน", "คุณ", "เรา", "เขา", "พี่", "น้อง", "เธอ"]
  };
  const ONLY = ["„{w}“ – nur auf {L}", "„{w}“ – chỉ có trong {L}", "„{w}“ – มีเฉพาะใน{L}", "«{w}» – solo en {L}", "“{w}” – only in {L}"];
  const NAMES = {
    de: ["Deutsch", "tiếng Đức", "ภาษาเยอรมัน", "alemán", "German"],
    vi: ["Vietnamesisch", "tiếng Việt", "ภาษาเวียดนาม", "vietnamita", "Vietnamese"],
    th: ["Thai", "tiếng Thái", "ภาษาไทย", "tailandés", "Thai"],
    es: ["Spanisch", "tiếng Tây Ban Nha", "ภาษาสเปน", "español", "Spanish"],
    en: ["Englisch", "tiếng Anh", "ภาษาอังกฤษ", "inglés", "English"]
  };
  function words(lang, e) {
    if (!e) return [];
    if (lang === "th") {
      if (e.tok && e.tok.length) return e.tok.slice();
      return (window.ML && window.ML.segmentThai) ? window.ML.segmentThai(String(e.t || "")) : [String(e.t || "")];
    }
    return String(e.t || "").toLocaleLowerCase().normalize("NFC").replace(/[¿¡?!.…,;:«»“”"()]/g, " ").replace(/’/g, "'").split(/\s+/).filter(Boolean);
  }
  function structIn(lang, ws, raw) {
    const S = STRUCT[lang] || {};
    const out = [];
    ws.forEach((w, i) => {
      if (!S[w] || out.indexOf(w) >= 0) return;
      if (lang === "vi") {
        // không/chưa nur als Frage-Wort am Satzende, anh/chị/em/cho nur als erstes Wort/Anrede
        if ((w === "không" || w === "chưa") && !(i === ws.length - 1 && /\?\s*$/.test(raw))) return;
      }
      if (lang === "en" && (w === "do" || w === "does" || w === "did")) {
        // nur als Hilfsverb: am Satzanfang oder nach Fragewort
        if (!(i === 0 || /^(what|where|when|how|why|who|which)$/.test(ws[i - 1] || ""))) return;
        if (i === 0 && !/\?\s*$/.test(raw)) return;
      }
      out.push(w);
    });
    return out;
  }
  function pronouns(lang, ws, raw) {
    const P = PRON[lang] || [];
    return ws.filter((w, i) => {
      if (P.indexOf(w) < 0) return false;
      if (lang === "de" && w === "sie") return /\bSie\b/.test(raw); // nur Höflichkeitsform
      return true;
    });
  }
  // a = Zielsatz {t,tok}, b = Ausgangssatz – beide in ihrer Sprache.
  function litFor(a, tgt, b, src, ui) {
    if (!a || !b) return "";
    const k = UI[ui] != null ? UI[ui] : 0;
    const wa = words(tgt, a), wb = words(src, b);
    const parts = [];
    const add = (lang, w) => { const m = STRUCT[lang][w]; if (m) parts.push(w + " = " + m[k]); };
    structIn(tgt, wa, a.t).forEach((w) => add(tgt, w));
    structIn(src, wb, b.t).forEach((w) => add(src, w));
    // Pronomen, die nur in einem der beiden Sätze stehen
    const pa = pronouns(tgt, wa, a.t), pb = pronouns(src, wb, b.t);
    const only = (lang, list) => {
      const w = list.find((x) => !(STRUCT[lang] || {})[x] || parts.every((p) => p.indexOf(x + " = ") !== 0));
      if (w) parts.push(ONLY[k].replace("{w}", lang === "de" && w === "sie" ? "Sie" : w).replace("{L}", NAMES[lang][k]));
    };
    if (pa.length && !pb.length) only(tgt, pa);
    if (pb.length && !pa.length) only(src, pb);
    return parts.join(" · ");
  }
  window.ML_LIT = { litFor, STRUCT, PRON, words };
})();
