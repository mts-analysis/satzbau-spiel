/* easy Talk v61 – Ton-Hörtest (Feature 1)
   Nutzt ausschließlich vorhandene MP3s:
   - Vietnamesisch: 10 Ton-Gruppen (ma, bo, la, cô, ga, mơ, mai mit 6 Tönen; ban, tiên, ca mit 5 Alltagstönen; 57 MP3s aus v56)
   - Thai: 5 Thai-Töne (คา ข่า ค่า ค้า ขา; 5 MP3s aus v54)
   - Andere Zielsprachen: Hinweis auf Tonsprachen mit Schnellwechsel.
   iOS-sicheres Audio: ein Audio-Element, play() direkt im Tipp, kein a.load(). */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const A = () => window.__satzbau || {};
  const ML = () => window.ML || null;
  const srcLang = () => (ML() && ML().src) || "de";
  const tgtLang = () => (ML() && ML().tgt) || "vi";

  // 6 Vietnamesische Töne (generischer Vokal „a“ verrät nie das gesuchte Wort)
  const VI_TONES = [
    { id: "ngang", name: "ngang", sym: "a",  arrow: "—",  desc: { de: "eben", vi: "ngang", en: "flat", es: "plano", th: "ระดับกลาง" } },
    { id: "huyen", name: "huyền", sym: "à",  arrow: "↘",  desc: { de: "fallend", vi: "huyền", en: "falling", es: "descendente", th: "ต่ำลง" } },
    { id: "hoi",   name: "hỏi",   sym: "ả",  arrow: "⤵",  desc: { de: "fragend", vi: "hỏi", en: "dipping", es: "descendente-asc.", th: "ลงแล้วขึ้น" } },
    { id: "nga",   name: "ngã",   sym: "ã",  arrow: "↝",  desc: { de: "gebrochen", vi: "ngã", en: "broken", es: "quebrado", th: "สะดุดสูง" } },
    { id: "sac",   name: "sắc",   sym: "á",  arrow: "↗",  desc: { de: "steigend", vi: "sắc", en: "rising", es: "ascendente", th: "สูงขึ้น" } },
    { id: "nang",  name: "nặng",  sym: "ạ",  arrow: "↓.", desc: { de: "tief-kurz", vi: "nặng", en: "heavy-short", es: "grave corto", th: "ต่ำสั้น" } },
  ];

  // 5 Thai-Töne (ohne das Thai-Wort auf den Kacheln zu verraten)
  const TH_TONES = [
    { id: "mid",     name: "Mittel",   sym: "—",  arrow: "สามัญ",  desc: { de: "mittlerer Ton", vi: "thanh giữa", en: "mid tone", es: "tono medio", th: "เสียงสามัญ" } },
    { id: "low",     name: "Tief",     sym: "↘",  arrow: "เอก",    desc: { de: "tiefer Ton", vi: "thanh thấp", en: "low tone", es: "tono bajo", th: "เสียงเอก" } },
    { id: "falling", name: "Fallend",  sym: "↷",  arrow: "โท",     desc: { de: "fallender Ton", vi: "thanh xuống", en: "falling tone", es: "tono desc.", th: "เสียงโท" } },
    { id: "high",    name: "Hoch",     sym: "↗",  arrow: "ตรี",    desc: { de: "hoher Ton", vi: "thanh cao", en: "high tone", es: "tono alto", th: "เสียงตรี" } },
    { id: "rising",  name: "Steigend", sym: "⤴",  arrow: "จัตวา",  desc: { de: "steigender Ton", vi: "thanh lên", en: "rising tone", es: "tono asc.", th: "เสียงจัตวา" } },
  ];

  const G = (gid, label, rows) => ({
    id: gid,
    label,
    tones: rows.map((r) => r[0]),
    items: rows.map(([tone, w, de, en, es, vi, th]) => ({
      id: gid + "-" + tone,
      gid,
      tone,
      w,
      audio: "audio/tz-" + gid + "-" + tone + ".mp3",
      m: { de, en: en || de, es: es || de, vi: vi || w, th: th || de },
    })),
  });

  const VI_GROUPS = [
    G("ma", "ma", [
      ["ngang", "ma", "Geist", "ghost", "fantasma", "con ma", "ผี"],
      ["huyen", "mà", "aber", "but", "pero", "nhưng", "แต่"],
      ["hoi", "mả", "Grab", "grave", "tumba", "ngôi mộ", "หลุมศพ"],
      ["nga", "mã", "Pferd", "horse", "caballo", "ngựa", "ม้า"],
      ["sac", "má", "Mama", "mom", "mamá", "má", "แม่"],
      ["nang", "mạ", "Reissetzling", "rice seedling", "plantón de arroz", "cây mạ", "ต้นกล้าข้าว"],
    ]),
    G("bo", "bo", [
      ["ngang", "bo", "Trinkgeld", "tip", "propina", "tiền bo", "ทิป"],
      ["huyen", "bò", "Rind", "cow, ox", "vaca, buey", "con bò", "วัว"],
      ["hoi", "bỏ", "wegwerfen", "to throw away", "tirar", "vứt bỏ", "ทิ้ง"],
      ["nga", "bõ", "sich lohnen", "to be worth it", "valer la pena", "bõ công", "คุ้มค่า"],
      ["sac", "bó", "Strauß", "bunch, bouquet", "ramo", "bó hoa", "ช่อ"],
      ["nang", "bọ", "Käfer", "beetle", "escarabajo", "con bọ", "แมลงปีกแข็ง"],
    ]),
    G("la", "la", [
      ["ngang", "la", "schreien", "to shout", "gritar", "la hét", "ตะโกน"],
      ["huyen", "là", "sein", "to be", "ser", "là", "เป็น, คือ"],
      ["hoi", "lả", "erschöpft", "exhausted", "agotado", "mệt lả", "อ่อนเพลีย"],
      ["nga", "lã", "Leitungswasser", "tap water", "agua del grifo", "nước lã", "น้ำเปล่า"],
      ["sac", "lá", "Blatt", "leaf", "hoja", "lá cây", "ใบไม้"],
      ["nang", "lạ", "fremd", "strange", "extraño", "xa lạ", "แปลกหน้า"],
    ]),
    G("co", "cô", [
      ["ngang", "cô", "Tante / Frau", "aunt, young lady", "tía, señorita", "cô", "ป้า, คุณ"],
      ["huyen", "cồ", "groß", "big (animal)", "grandote", "to cồ", "ตัวใหญ่"],
      ["hoi", "cổ", "Hals / antik", "neck, ancient", "cuello, antiguo", "cổ", "คอ, โบราณ"],
      ["nga", "cỗ", "Festmahl", "feast", "banquete", "cỗ", "งานเลี้ยง"],
      ["sac", "cố", "sich bemühen", "to try hard", "esforzarse", "cố gắng", "พยายาม"],
      ["nang", "cộ", "Verkehr / Fuhrwerk", "vehicles", "vehículos", "xe cộ", "ยานพาหนะ"],
    ]),
    G("ga", "ga", [
      ["ngang", "ga", "Bahnhof / Gas", "station, gas", "estación, gas", "ga", "สถานีรถไฟ"],
      ["huyen", "gà", "Huhn", "chicken", "pollo", "con gà", "ไก่"],
      ["hoi", "gả", "verheiraten", "to marry off", "casar", "gả chồng", "ยกให้แต่งงาน"],
      ["nga", "gã", "Kerl", "guy, fellow", "tipo", "gã", "หมอนั่น"],
      ["sac", "gá", "anlehnen", "to lean on", "apoyar", "gá vào", "พิง"],
      ["nang", "gạ", "überreden", "to coax", "insistir", "gạ gẫm", "ชักชวน"],
    ]),
    G("mo", "mơ", [
      ["ngang", "mơ", "träumen", "to dream", "soñar", "mơ", "ฝัน"],
      ["huyen", "mờ", "verschwommen", "blurry", "borroso", "mờ", "พร่ามัว"],
      ["hoi", "mở", "öffnen", "to open", "abrir", "mở", "เปิด"],
      ["nga", "mỡ", "Fett", "fat, grease", "grasa", "mỡ", "ไขมัน"],
      ["sac", "mớ", "Haufen", "pile, bunch", "montón", "một mớ", "กอง"],
      ["nang", "mợ", "Tante", "aunt", "tía", "mợ", "น้า, ป้า"],
    ]),
    G("mai", "mai", [
      ["ngang", "mai", "morgen", "tomorrow", "mañana", "ngày mai", "พรุ่งนี้"],
      ["huyen", "mài", "schleifen", "to sharpen", "afilar", "mài", "ลับ"],
      ["hoi", "mải", "vertieft", "absorbed", "absorto", "mải mê", "มัวแต่"],
      ["nga", "mãi", "ewig", "forever", "para siempre", "mãi mãi", "ตลอดไป"],
      ["sac", "mái", "Dach", "roof", "tejado", "mái nhà", "หลังคา"],
      ["nang", "mại", "Handel", "trade", "comercio", "thương mại", "การค้า"],
    ]),
    G("ban", "ban", [
      ["ngang", "ban", "Abteilung", "department", "departamento", "ban", "แผนก"],
      ["huyen", "bàn", "Tisch", "table", "mesa", "cái bàn", "โต๊ะ"],
      ["hoi", "bản", "Ausgabe", "edition", "edición", "bản", "ฉบับ"],
      ["sac", "bán", "verkaufen", "to sell", "vender", "bán", "ขาย"],
      ["nang", "bạn", "Freund", "friend", "amigo", "bạn", "เพื่อน"],
    ]),
    G("tien", "tiên", [
      ["ngang", "tiên", "Fee", "fairy", "hada", "nàng tiên", "นางฟ้า"],
      ["huyen", "tiền", "Geld", "money", "dinero", "tiền", "เงิน"],
      ["hoi", "tiễn", "verabschieden", "to see off", "despedir", "tiễn", "ไปส่ง"],
      ["sac", "tiến", "vorwärtsgehen", "to advance", "avanzar", "tiến lên", "ไปข้างหน้า"],
      ["nang", "tiện", "praktisch", "convenient", "práctico", "tiện lợi", "สะดวก"],
    ]),
    G("ca", "ca", [
      ["ngang", "ca", "Becher", "mug, cup", "taza", "cái ca", "แก้วมีหู"],
      ["huyen", "cà", "Aubergine", "eggplant", "berenjena", "cà tím", "มะเขือ"],
      ["hoi", "cả", "alle", "all, whole", "todo", "tất cả", "ทั้งหมด"],
      ["sac", "cá", "Fisch", "fish", "pez, pescado", "con cá", "ปลา"],
      ["nang", "cạ", "Kumpel / reiben", "buddy", "colega", "bạn cạ", "เพื่อน"],
    ]),
  ];

  const TH_ITEMS = [
    { id: "th-mid",     gid: "th", tone: "mid",     w: "คา",  rom: "khaa",  audio: "audio/tz-th-tone-mid.mp3",     m: { de: "stecken bleiben", en: "to get stuck", es: "quedarse atascado", vi: "mắc kẹt", th: "ติดค้าง" } },
    { id: "th-low",     gid: "th", tone: "low",     w: "ข่า", rom: "khàa", audio: "audio/tz-th-tone-low.mp3",     m: { de: "Galgant", en: "galangal", es: "galanga", vi: "riềng", th: "ข่า" } },
    { id: "th-falling", gid: "th", tone: "falling", w: "ค่า", rom: "khâa", audio: "audio/tz-th-tone-falling.mp3", m: { de: "Preis, Wert", en: "price, value", es: "precio, valor", vi: "giá, giá trị", th: "ราคา" } },
    { id: "th-high",    gid: "th", tone: "high",    w: "ค้า", rom: "kháa", audio: "audio/tz-th-tone-high.mp3",    m: { de: "Handel treiben", en: "to trade", es: "comerciar", vi: "buôn bán", th: "ค้าขาย" } },
    { id: "th-rising",  gid: "th", tone: "rising",  w: "ขา",  rom: "khǎa", audio: "audio/tz-th-tone-rising.mp3",  m: { de: "Bein", en: "leg", es: "pierna", vi: "chân", th: "ขา" } },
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
    screen = document.getElementById("screen-tonhoer");
    if (!screen) {
      screen = document.createElement("section");
      screen.className = "screen ext-screen";
      screen.id = "screen-tonhoer";
      document.getElementById("app").appendChild(screen);
    }
    return screen;
  }
  function showOnly() {
    ensure();
    document.querySelectorAll("#app .screen").forEach((s) => s.classList.remove("on"));
    screen.classList.add("on");
  }
  const TITLE = () => { const u = (window.I18N && window.I18N.ui) || 'de'; const t = {"de": "🎶 Ton-Hörtest", "vi": "🎶 Nghe thanh điệu", "th": "🎶 ฟังเสียงวรรณยุกต์", "es": "🎶 Test de tonos", "en": "🎶 Tone quiz"}; return t[u] || t.de; };
  function stopAudio() { try { if (player) { player.pause(); player.currentTime = 0; } } catch (e) {} }
  function head(title, sub, backId) {
    const backIco = A().iconBack ? A().iconBack() : "←";
    const gearIco = A().iconGear ? A().iconGear() : "⚙";
    return '<div class="ext-head">' +
      '<button type="button" class="icon-btn" id="' + backId + '" aria-label="Zurück">' + backIco + "</button>" +
      '<div class="ext-title"><h2>' + esc(title) + "</h2>" + (sub ? '<div class="ext-sub">' + esc(sub) + "</div>" : "") + "</div>" +
      '<button type="button" class="icon-btn btn-settings" id="th-gear" aria-label="Einstellungen">' + gearIco + "</button></div>";
  }
  function wireGear() {
    const g = $("#th-gear", screen);
    if (g && A().renderSettings) g.addEventListener("click", () => A().renderSettings());
  }
  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }
  function pickMean(m) {
    const s = srcLang();
    return (m && (m[s] || m.de)) || "";
  }

  let selectedGroup = "alle";
  let S = null;

  function buildQueue(tgt, grp) {
    const out = [];
    if (tgt === "th") {
      // 10 Fragen: jeder der 5 Thai-Töne 2x, ohne direkte Wiederholung
      const a = shuffle(TH_ITEMS);
      let b = shuffle(TH_ITEMS);
      if (b[0].id === a[a.length - 1].id) { const t = b[0]; b[0] = b[1]; b[1] = t; }
      return a.concat(b);
    }
    const pool = grp === "alle"
      ? VI_GROUPS.reduce((acc, g) => acc.concat(g.items), [])
      : (VI_GROUPS.find((g) => g.id === grp) || VI_GROUPS[0]).items;
    while (out.length < 10) {
      const sh = shuffle(pool);
      for (let i = 0; i < sh.length && out.length < 10; i++) {
        if (out.length && out[out.length - 1].id === sh[i].id && sh.length > 1) continue;
        out.push(sh[i]);
      }
    }
    return out;
  }

  function renderMenu() {
    S = null;
    showOnly();
    const tgt = tgtLang();
    if (tgt !== "vi" && tgt !== "th") {
      screen.innerHTML = head(TITLE(), "Nur für Tonsprachen", "th-back") +
        '<div class="ext-body"><div class="ext-card ext-done">' +
        '<div class="ico">🎧</div><h3>Für Vietnamesisch & Thai</h3>' +
        '<p class="ext-lead">Der Ton-Hörtest trainiert die 6 vietnamesischen und 5 thailändischen Töne. Wechsle auf Vietnamesisch oder Thai, um zu starten.</p>' +
        '</div></div>' +
        '<div class="ext-foot">' +
        '<button type="button" class="btn btn-ghost" id="th-go-th">🇹🇭 Thai</button>' +
        '<button type="button" class="btn btn-cta" id="th-go-vi">🇻🇳 Vietnamesisch</button></div>';
      wireGear();
      $("#th-back", screen).addEventListener("click", () => { stopAudio(); if (window.HOME) window.HOME.go("home"); });
      $("#th-go-vi", screen).addEventListener("click", () => { if (ML()) { ML().setPair(srcLang(), "vi"); renderMenu(); } });
      $("#th-go-th", screen).addEventListener("click", () => { if (ML()) { ML().setPair(srcLang(), "th"); renderMenu(); } });
      return;
    }

    const isVi = tgt === "vi";
    const pills = isVi
      ? '<div class="ext-card"><div class="ext-kicker">Ton-Gruppe wählen</div><div class="ext-pills" id="th-pills">' +
        '<button type="button" class="ext-pill' + (selectedGroup === "alle" ? " on" : "") + '" data-grp="alle">Alle 10 Gruppen</button>' +
        VI_GROUPS.map((g) => '<button type="button" class="ext-pill' + (selectedGroup === g.id ? " on" : "") + '" data-grp="' + g.id + '" lang="vi">' + esc(g.label) + " (" + g.items.length + ")</button>").join("") +
        "</div></div>"
      : "";

    screen.innerHTML = head(TITLE(), isVi ? "Vietnamesisch · 6 Töne" : "Thai · 5 Töne", "th-back") +
      '<div class="ext-body">' +
      '<div class="ext-card">' +
      '<div class="ext-kicker">So funktioniert’s</div>' +
      '<div class="ext-prompt">Höre ein Wort und tippe den richtigen Ton an.</div>' +
      '<p class="ext-lead">' + (isVi
        ? "10 Wörter pro Runde aus den 10 Ton-Gruppen (57 Original-Aufnahmen). Bei einem Fehler kannst du beide Töne direkt vergleichen."
        : "10 Wörter pro Runde mit den 5 Thai-Tönen (คา ข่า ค่า ค้า ขา). Bei einem Fehler kannst du beide Töne direkt vergleichen.") +
      "</p></div>" + pills + "</div>" +
      '<div class="ext-foot"><button type="button" class="btn btn-cta" id="th-start">Start · 10 Wörter</button></div>';
    wireGear();
    $("#th-back", screen).addEventListener("click", () => { stopAudio(); if (window.HOME) window.HOME.go("home"); });
    const pb = $("#th-pills", screen);
    if (pb) pb.addEventListener("click", (e) => {
      const b = e.target.closest("[data-grp]");
      if (!b) return;
      selectedGroup = b.dataset.grp;
      renderMenu();
    });
    $("#th-start", screen).addEventListener("click", () => {
      const queue = buildQueue(tgt, selectedGroup);
      S = { tgt, queue, i: 0, ok: 0, picked: null, checked: false };
      playUrl(queue[0].audio);
      renderQuestion();
    });
  }

  function findSiblingItem(it, toneId) {
    if (S.tgt === "th") return TH_ITEMS.find((x) => x.tone === toneId) || null;
    const grp = VI_GROUPS.find((g) => g.id === it.gid);
    return grp ? (grp.items.find((x) => x.tone === toneId) || null) : null;
  }

  function renderQuestion() {
    if (!S || S.i >= S.queue.length) return renderDone();
    showOnly();
    const it = S.queue[S.i];
    const pct = Math.round((S.i / S.queue.length) * 100);
    const isVi = S.tgt === "vi";
    const grp = isVi ? VI_GROUPS.find((g) => g.id === it.gid) : null;
    const tones = isVi
      ? VI_TONES.filter((tn) => !grp || grp.tones.indexOf(tn.id) >= 0)
      : TH_TONES;
    const src = srcLang();

    const tilesHtml = '<div class="th-grid">' + tones.map((tn) => {
      let cls = "";
      if (S.checked) {
        if (tn.id === it.tone) cls = " ok";
        else if (S.picked === tn.id) cls = " bad";
      } else if (S.picked === tn.id) cls = " sel";
      return '<button type="button" class="th-tile' + cls + '" data-tone="' + tn.id + '">' +
        '<span class="th-sym">' + esc(tn.sym) + "</span>" +
        '<span class="th-name">' + esc(tn.name) + "</span>" +
        '<span class="th-desc">' + esc(tn.arrow + " " + (tn.desc[src] || tn.desc.de)) + "</span></button>";
    }).join("") + "</div>";

    let fbHtml = "";
    if (S.checked) {
      const right = S.picked === it.tone;
      const rightTone = tones.find((x) => x.id === it.tone);
      const pickedTone = tones.find((x) => x.id === S.picked);
      const pickedSib = !right ? findSiblingItem(it, S.picked) : null;
      fbHtml = '<div class="ext-fb ' + (right ? "ok" : "bad") + '">' +
        '<div>' + (right ? "✓ Richtig erkannt!" : "✗ Das war der Ton „" + esc(rightTone ? rightTone.name : it.tone) + "“.") + "</div>" +
        '<div class="big-ans" lang="' + S.tgt + '">' + esc(it.w) + (it.rom ? " (" + esc(it.rom) + ")" : "") + "</div>" +
        '<div class="mean">' + esc(pickMean(it.m)) + "</div>" +
        (!right && pickedSib
          ? '<div class="th-compare">' +
            '<button type="button" class="th-cmp-btn is-right" id="th-cmp-right"><span>🔊 Gespielt</span><span class="w" lang="' + S.tgt + '">' + esc(it.w) + '</span><small>' + esc(rightTone ? rightTone.name : it.tone) + "</small></button>" +
            '<button type="button" class="th-cmp-btn is-wrong" id="th-cmp-wrong"><span>🔊 Gewählt</span><span class="w" lang="' + S.tgt + '">' + esc(pickedSib.w) + '</span><small>' + esc(pickedTone ? pickedTone.name : S.picked) + "</small></button></div>"
          : "") +
        "</div>";
    }

    screen.innerHTML = head(TITLE(), (S.i + 1) + " / " + S.queue.length, "th-q-back") +
      '<div class="ext-body">' +
      '<div class="ext-prog"><div class="bar"><i style="width:' + pct + '%"></i></div><span class="cnt">' + (S.i + 1) + " / " + S.queue.length + "</span></div>" +
      '<div class="ext-card">' +
      '<div class="ext-kicker">Welcher Ton ist das?</div>' +
      '<div class="ext-audio-row"><button type="button" class="ext-play-big" id="th-play">🔊 Wort anhören</button></div>' +
      tilesHtml + fbHtml + "</div></div>" +
      '<div class="ext-foot">' +
      (S.checked
        ? '<button type="button" class="btn btn-cta" id="th-next">Weiter →</button>'
        : '<button type="button" class="btn btn-cta" id="th-check"' + (S.picked ? "" : " disabled") + ">Prüfen</button>") +
      "</div>";
    wireGear();
    $("#th-q-back", screen).addEventListener("click", () => { stopAudio(); (renderMenu)(); });
    $("#th-play", screen).addEventListener("click", () => playUrl(it.audio));
    screen.querySelectorAll("[data-tone]").forEach((b) => b.addEventListener("click", () => {
      if (S.checked) return;
      S.picked = b.dataset.tone;
      renderQuestion();
    }));
    const ck = $("#th-check", screen);
    if (ck) ck.addEventListener("click", () => {
      if (!S.picked) return;
      S.checked = true;
      const right = S.picked === it.tone;
      if (right) {
        S.ok++;
      } else if (window.MEINE_FEHLER) {
        const rightTone = tones.find((x) => x.id === it.tone);
        window.MEINE_FEHLER.recordWrong({
          id: "th:" + S.tgt + ":" + it.id,
          game: "🎵 Ton-Hörtest",
          prompt: "Welcher Ton ist das? (Anhören)",
          answer: rightTone ? rightTone.name : it.tone,
          meaning: it.w + " = " + pickMean(it.m),
          audioUrl: it.audio,
          options: tones.map((x) => x.name),
        });
      }
      renderQuestion();
    });
    const cr = $("#th-cmp-right", screen);
    if (cr) cr.addEventListener("click", () => playUrl(it.audio));
    const cw = $("#th-cmp-wrong", screen);
    if (cw) {
      const sib = findSiblingItem(it, S.picked);
      if (sib) cw.addEventListener("click", () => playUrl(sib.audio));
    }
    const nx = $("#th-next", screen);
    if (nx) nx.addEventListener("click", () => {
      S.i++;
      S.picked = null;
      S.checked = false;
      if (S.i < S.queue.length) playUrl(S.queue[S.i].audio);
      renderQuestion();
    });
  }

  function renderDone() {
    showOnly();
    const ok = S ? S.ok : 0;
    const total = S ? S.queue.length : 10;
    screen.innerHTML = head(TITLE(), "Runde fertig", "th-d-back") +
      '<div class="ext-body"><div class="ext-card ext-done">' +
      '<div class="ico">' + (ok >= 8 ? "🎉" : "🎧") + "</div>" +
      '<div class="score">' + ok + " / " + total + "</div>" +
      '<p class="ext-lead">' + (ok === total ? "Alle Töne sicher herausgehört!" : "Falsche Töne wurden automatisch unter „Meine Fehler“ gespeichert.") + "</p></div></div>" +
      '<div class="ext-foot"><button type="button" class="btn btn-ghost" id="th-again">Nochmal</button><button type="button" class="btn btn-cta" id="th-home">Startseite</button></div>';
    wireGear();
    $("#th-d-back", screen).addEventListener("click", () => { stopAudio(); (renderMenu)(); });
    $("#th-again", screen).addEventListener("click", () => {
      const queue = buildQueue(S.tgt, selectedGroup);
      S = { tgt: S.tgt, queue, i: 0, ok: 0, picked: null, checked: false };
      playUrl(queue[0].audio);
      renderQuestion();
    });
    $("#th-home", screen).addEventListener("click", () => { stopAudio(); if (window.HOME) window.HOME.go("home"); });
  }

  window.TON_HOERTEST = { open: renderMenu };
})();
