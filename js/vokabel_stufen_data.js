/* easy Talk – Vokabel-Stufen (?v=57): Einteilung der 500 Grundwörter (js/w500_data.js) nach 6 Wortarten × Stufen.
   Alle IDs sind Nummern aus window.W500.words ([nr, de, vi]); Audio: audio/w500/{de,vi}/NNN_{normal,slow}.mp3.
   "dir": Lernrichtung – "dv" = Deutschsprachige lernen Vietnamesisch, "vd" = Vietnamesischsprachige lernen Deutsch, "both" = beide.
   (z. B. „anh/chị/em“ sind im Vietnamesischen verschiedene Wörter, im Deutschen alle „du“ – daher nur für dv.) */
(function () {
  "use strict";
  const L = (de, vi, th, es, en) => ({ de, vi, th, es, en });
  const S = (id, title, words) => ({ id, title, words });
  const data = {
    cats: [
      { id: "verb", ico: "🏃", title: L("Tätigkeitswörter", "Động từ", "คำกริยา", "Verbos", "Verbs"),
        sub: L("Verben", "Từ chỉ hành động", "คำกริยา", "Verbos", "Verbs"),
        stages: [
          S("verb1", L("Stufe 1 · Kern-Alltag", "Cấp 1 · Hằng ngày cơ bản", "ระดับ 1 · พื้นฐานประจำวัน", "Nivel 1 · Día a día básico", "Level 1 · Core everyday"),
            [159, 160, 179, 180, 186, 188, 146, 147, 148, 149, 154, 203, 196, 182]),
          S("verb2", L("Stufe 2 · Unterwegs & Service", "Cấp 2 · Đi lại & dịch vụ", "ระดับ 2 · เดินทาง & บริการ", "Nivel 2 · Desplazamientos y servicios", "Level 2 · Getting around & service"),
            [189, 175, 192, 190, 157, 170, 171, 172, 161, 194, 205, 158, 187, 366]),
          S("verb3", L("Stufe 3 · Gespräche", "Cấp 3 · Trò chuyện", "ระดับ 3 · การสนทนา", "Nivel 3 · Conversación", "Level 3 · Conversation"),
            [195, 201, 202, 197, 215, 216, 193, 176, 206, 198, 199, 200, 207, 208, 212]),
        ] },
      { id: "frage", ico: "❓", title: L("W-Wörter", "Từ để hỏi", "คำถาม", "Palabras interrogativas", "Question words"),
        sub: L("Fragewörter", "Từ để hỏi", "คำถาม", "Palabras interrogativas", "Question words"),
        stages: [
          S("frage1", L("Stufe 1 · Basis", "Cấp 1 · Cơ bản", "ระดับ 1 · พื้นฐาน", "Nivel 1 · Básico", "Level 1 · Basics"),
            [130, 131, 132, 138, 141, 133, 134]),
          S("frage2", L("Stufe 2 · Zeit & Grund", "Cấp 2 · Thời gian & lý do", "ระดับ 2 · เวลา & เหตุผล", "Nivel 2 · Tiempo y motivo", "Level 2 · Time & reason"),
            [135, 142, 136, 137, 139, 140, 143, 144]),
        ] },
      { id: "nomen", ico: "🍜", title: L("Hauptwörter", "Danh từ", "คำนาม", "Sustantivos", "Nouns"),
        sub: L("Dinge & Orte", "Đồ vật & địa điểm", "สิ่งของ & สถานที่", "Cosas y lugares", "Things & places"),
        stages: [
          S("nomen1", L("Stufe 1 · Essen, Trinken & Markt", "Cấp 1 · Ăn uống & chợ", "ระดับ 1 · อาหาร เครื่องดื่ม & ตลาด", "Nivel 1 · Comida, bebida y mercado", "Level 1 · Food, drink & market"),
            [338, 341, 344, 292, 295, 301, 305, 309, 321, 288, 359, 360, 362, 350, 346]),
          S("nomen2", L("Stufe 2 · Unterwegs & Orte", "Cấp 2 · Đi lại & địa điểm", "ระดับ 2 · เดินทาง & สถานที่", "Nivel 2 · Desplazamientos y lugares", "Level 2 · Getting around & places"),
            [394, 416, 427, 428, 422, 391, 390, 381, 382, 384, 385, 393, 283, 363, 374]),
          S("nomen3", L("Stufe 3 · Menschen & Alltag", "Cấp 3 · Con người & đời sống", "ระดับ 3 · ผู้คน & ชีวิตประจำวัน", "Nivel 3 · Personas y vida diaria", "Level 3 · People & everyday life"),
            [47, 48, 49, 68, 441, 260, 470, 430, 434, 440, 451, 467, 468, 67, 64]),
        ] },
      { id: "adj", ico: "🌡️", title: L("Eigenschaftswörter", "Tính từ", "คำคุณศัพท์", "Adjetivos", "Adjectives"),
        sub: L("Adjektive", "Tính từ", "คำคุณศัพท์", "Adjetivos", "Adjectives"),
        stages: [
          S("adj1", L("Stufe 1 · Wichtige Gegensätze", "Cấp 1 · Cặp trái nghĩa quan trọng", "ระดับ 1 · คำตรงข้ามที่สำคัญ", "Nivel 1 · Contrarios importantes", "Level 1 · Key opposites"),
            [217, 218, 232, 233, 242, 243, 228, 229, 224, 225, 223, 222]),
          S("adj2", L("Stufe 2 · Geschmack & Zustand", "Cấp 2 · Vị & trạng thái", "ระดับ 2 · รสชาติ & สภาพ", "Nivel 2 · Sabor y estado", "Level 2 · Taste & state"),
            [231, 353, 354, 247, 238, 239, 236, 237, 230, 252, 250, 251]),
        ] },
      { id: "alltag", ico: "👋", title: L("Alltag & Höflichkeit", "Giao tiếp & lịch sự", "ชีวิตประจำวัน & มารยาท", "Día a día y cortesía", "Everyday & politeness"),
        sub: L("Höflichkeit & Satz-Verbinder", "Lịch sự & từ nối", "มารยาท & คำเชื่อม", "Cortesía y conectores", "Politeness & connectors"),
        stages: [
          S("alltag1", L("Stufe 1 · Sofort-Wörter", "Cấp 1 · Từ dùng ngay", "ระดับ 1 · คำใช้ได้ทันที", "Nivel 1 · Palabras inmediatas", "Level 1 · Instant words"),
            [1, 2, 9, 10, 11, 7, 8, 12, 13, 16, 21, 22, 24, 20]),
          S("alltag2", L("Stufe 2 · Verbinder & Verstärker", "Cấp 2 · Từ nối & nhấn mạnh", "ระดับ 2 · คำเชื่อม & คำเน้น", "Nivel 2 · Conectores e intensificadores", "Level 2 · Connectors & intensifiers"),
            [480, 481, 482, 483, 256, 258, 259, 493, 492, 491, 495, 496, 484, 487]),
        ] },
      { id: "zeit", ico: "🧭", title: L("Zeit & Richtung", "Thời gian & phương hướng", "เวลา & ทิศทาง", "Tiempo y dirección", "Time & direction"),
        sub: L("Zeit, Richtung & Orientierung", "Thời gian & định hướng", "เวลา ทิศทาง & การบอกทาง", "Tiempo, dirección y orientación", "Time, direction & orientation"),
        stages: [
          S("zeit1", L("Stufe 1 · Basis", "Cấp 1 · Cơ bản", "ระดับ 1 · พื้นฐาน", "Nivel 1 · Básico", "Level 1 · Basics"),
            [101, 102, 103, 99, 405, 398, 399, 400, 121, 124, 401, 402]),
          S("zeit2", L("Stufe 2 · Ausbau", "Cấp 2 · Mở rộng", "ระดับ 2 · เพิ่มเติม", "Nivel 2 · Ampliación", "Level 2 · Going further"),
            [100, 104, 105, 113, 126, 127, 128, 129, 403, 404, 122, 123, 125]),
        ] },
    ],
    // Empfohlener Einsteiger-Lernpfad
    path: ["alltag1", "frage1", "verb1", "nomen1", "adj1", "zeit1", "alltag2", "frage2", "verb2", "nomen2", "adj2", "zeit2", "verb3", "nomen3"],
    // Nur in einer Lernrichtung eindeutig (wörtliche Übersetzung gleich wie bei einem anderen Wort)
    dir: { 8: "dv", 14: "dv", 15: "dv", 31: "dv", 32: "dv", 33: "dv", 34: "dv", 35: "dv", 36: "dv", 37: "dv", 40: "dv" },
  };
  window.VOKABEL_STUFEN_DATA = data;
})();
