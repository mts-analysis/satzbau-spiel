/* easy Talk – Mehrsprachig (Entwurf ML1): Sprachpaar „Ich spreche / Ich lerne“ + Daten-Adapter.
   - DE→VI und DE→ES nutzen die bisherigen Daten unverändert (SATZBAU_DATA / SATZBAU_ES, FRAGEWORT_DATA, SZENEN_DATA).
   - Alle anderen Paare werden aus Konzepten gebaut (ml_core.js, ml_scenes.js, ml_fragen.js),
     im gleichen Format wie die alten Daten: Feld „vi“ = Zielsprache, Feld „de“ = Ausgangssprache.
   - Fortschritt getrennt pro Paar; DE→VI behält die alten Speicher-Schlüssel, DE→ES startet mit dem alten Stand. */
(function () {
  "use strict";
  const ORDER = ["de", "vi", "th", "es", "en"];
  const FLAGS = {
    de: '<svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="6.67" fill="#000"/><rect y="6.67" width="28" height="6.67" fill="#DD0000"/><rect y="13.33" width="28" height="6.67" fill="#FFCE00"/></svg>',
    vi: '<svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="20" fill="#DA251D"/><polygon fill="#FF0" points="14,4.2 15.7,9.4 21.2,9.4 16.7,12.6 18.4,17.8 14,14.6 9.6,17.8 11.3,12.6 6.8,9.4 12.3,9.4"/></svg>',
    th: '<svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="20" fill="#A51931"/><rect y="3.33" width="28" height="13.34" fill="#F4F5F8"/><rect y="6.67" width="28" height="6.66" fill="#2D2A4A"/></svg>',
    es: '<svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="20" fill="#AA151B"/><rect y="5" width="28" height="10" fill="#F1BF00"/></svg>',
    en: '<svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="20" fill="#012169"/><path d="M0,0 28,20 M28,0 0,20" stroke="#FFF" stroke-width="4"/><path d="M0,0 28,20 M28,0 0,20" stroke="#C8102E" stroke-width="1.6"/><path d="M14,0 V20 M0,10 H28" stroke="#FFF" stroke-width="6"/><path d="M14,0 V20 M0,10 H28" stroke="#C8102E" stroke-width="3.4"/></svg>'
  };
  const LANGS = {
    de: { code: "DE", bcp: "de-DE", name: { de: "Deutsch", vi: "Tiếng Đức", th: "ภาษาเยอรมัน", es: "Alemán", en: "German" } },
    vi: { code: "VN", bcp: "vi-VN", name: { de: "Vietnamesisch", vi: "Tiếng Việt", th: "ภาษาเวียดนาม", es: "Vietnamita", en: "Vietnamese" } },
    th: { code: "TH", bcp: "th-TH", name: { de: "Thai", vi: "Tiếng Thái", th: "ภาษาไทย", es: "Tailandés", en: "Thai" } },
    es: { code: "ES", bcp: "es-ES", name: { de: "Spanisch", vi: "Tiếng Tây Ban Nha", th: "ภาษาสเปน", es: "Español", en: "Spanish" } },
    en: { code: "EN", bcp: "en-US", name: { de: "Englisch", vi: "Tiếng Anh", th: "ภาษาอังกฤษ", es: "Inglés", en: "English" } }
  };
  const PACK_TITLES = {
    markt: { de: "Markt", vi: "Ở chợ", th: "ตลาด", es: "Mercado", en: "Market" },
    grab: { de: "Grab-Fahrer", vi: "Đi Grab", th: "เรียกแกร็บ", es: "Moto Grab", en: "Grab ride" },
    arzt: { de: "Arzt", vi: "Đi khám", th: "หาหมอ", es: "Médico", en: "Doctor" },
    smalltalk: { de: "Smalltalk", vi: "Trò chuyện", th: "คุยเล่น", es: "Charla", en: "Small talk" },
    restaurant: { de: "Restaurant", vi: "Ở quán ăn", th: "ร้านอาหาร", es: "Restaurante", en: "Restaurant" },
    unterkunft: { de: "Unterkunft", vi: "Chỗ ở", th: "ที่พัก", es: "Alojamiento", en: "Accommodation" },
    einladung: { de: "Einladung", vi: "Lời mời", th: "คำเชิญ", es: "Invitación", en: "Invitation" },
    geschenke: { de: "Geschenke", vi: "Quà tặng", th: "ของขวัญ", es: "Regalos", en: "Gifts" },
    feiertage: { de: "Feiertage", vi: "Ngày lễ", th: "วันหยุดเทศกาล", es: "Festivos", en: "Holidays" }
  };
  const TOPIC_TITLES = {
    cafe: { de: "Café", vi: "Quán cà phê", th: "ร้านกาแฟ", es: "Café", en: "Café" },
    markt: { de: "Markt", vi: "Ở chợ", th: "ตลาด", es: "Mercado", en: "Market" },
    klassiker: { de: "Café und Markt", vi: "Cà phê và chợ", th: "ร้านกาแฟและตลาด", es: "Café y mercado", en: "Café and market" },
    szenen: { de: "Szenen", vi: "Tình huống", th: "สถานการณ์", es: "Escenas", en: "Scenes" }
  };
  const PAIR_KEY = "easytalk_pair_v1";
  const LEGACY_STORE = "easytalk_satzbau_v1";

  function loadPair() {
    try {
      const o = JSON.parse(localStorage.getItem(PAIR_KEY) || "null");
      if (o && LANGS[o.src] && LANGS[o.tgt] && o.src !== o.tgt) return o;
    } catch (e) {}
    let tgt = "vi";
    try { const s = JSON.parse(localStorage.getItem(LEGACY_STORE) || "null"); if (s && s.settings && s.settings.lang === "es") tgt = "es"; } catch (e) {}
    return { src: "de", tgt };
  }
  let pair = loadPair();
  function savePair() { try { localStorage.setItem(PAIR_KEY, JSON.stringify(pair)); } catch (e) {} }
  function isLegacy(p) { p = p || pair; return p.src === "de" && (p.tgt === "vi" || p.tgt === "es"); }
  function pairId(p) { p = p || pair; return p.src + "-" + p.tgt; }
  function storeKey(base, opt) {
    // DE→VI behält die alten Schlüssel (alter Fortschritt bleibt sichtbar)
    if (pair.src === "de" && pair.tgt === "vi") return base;
    if (opt && opt.legacyEs && pair.src === "de" && pair.tgt === "es") return base;
    return base + "@" + pairId();
  }

  /* ---------- Text-Helfer ---------- */
  function parseTh(s) {
    const str = String(s || "");
    const i = str.indexOf("~");
    const raw = (i >= 0 ? str.slice(0, i) : str).trim();
    const tr = i >= 0 ? str.slice(i + 1).trim() : "";
    return { t: raw.replace(/\|/g, ""), tr, tok: raw.split(/[|\s]+/).filter(Boolean) };
  }
  function entry(v, lang) {
    if (v == null) return null;
    if (lang === "th") return parseTh(v);
    return { t: String(v), tr: "", tok: null };
  }
  const PUNCT_EDGE = /^[¿¡«»“”"'(]+|[?!.…,;:«»“”"')]+$/g;
  let properCache = {};
  function corpusFor(lang) {
    const out = [];
    const add = (s) => { if (s) out.push(String(s)); };
    const SD = window.SATZBAU_DATA || {};
    const SZ = window.SZENEN_DATA || { packs: [] };
    if (lang === "de" || lang === "vi") {
      SZ.packs.forEach((p) => p.pairs.forEach((x) => { add(x.q[lang]); add(x.a[lang]); }));
      (SD.sentences || []).forEach((s) => add(s[lang]));
      (SD.photoSentences || []).forEach((s) => add(s[lang]));
    } else {
      Object.values(window.ML_SCENES || {}).forEach((x) => { add(x.q[lang]); add(x.a[lang]); });
      const C = window.ML_CORE || {};
      Object.values(C.sentences || {}).forEach((x) => add(x[lang]));
      Object.values(C.photos || {}).forEach((x) => add(x[lang]));
    }
    Object.values((window.ML_FRAGEN || {}).QPOOL || {}).forEach((q) => add(q[lang]));
    return out;
  }
  function properMap(lang) {
    if (properCache[lang]) return properCache[lang];
    const m = {};
    if (lang === "th") return (properCache[lang] = m);
    const lower = new Set();
    corpusFor(lang).forEach((s) => {
      const words = s.replace(/[¿¡]/g, "").split(/\s+/);
      words.forEach((w, i) => {
        const c = w.replace(PUNCT_EDGE, "");
        if (!c) return;
        const prev = words[i - 1] || "";
        const initial = i === 0 || /[.!?]$/.test(prev);
        const k = c.toLocaleLowerCase(lang);
        if (c === k) { lower.add(k); return; }
        if (!initial) m[k] = c;
      });
    });
    // Wörter, die auch klein vorkommen (z. B. „long“ in „how long“), sind keine Eigennamen
    Object.keys(m).forEach((k) => { if (lower.has(k)) delete m[k]; });
    if (lang === "de") {
      // deutsche Einzelwort-Vokabeln mit Großbuchstaben sind Nomen
      const SD = window.SATZBAU_DATA || {};
      ["cafe", "markt"].forEach((k) => ((SD.vocab || {})[k] || []).forEach((w) => String(w.d || "").split(/[\s/]+/).forEach((x) => {
        const c = x.replace(PUNCT_EDGE, "");
        if (c && c.charAt(0) !== c.charAt(0).toLowerCase()) m[c.toLowerCase()] = c;
      })));
    }
    if (lang === "en") m["i"] = "I";
    return (properCache[lang] = m);
  }
  // Kacheln: Satzzeichen weg, ¿¡ weg, erstes Wort klein (außer Eigennamen / deutsche Nomen) → kein Hinweis auf den Satzanfang
  function tilesOf(text, lang, thTok) {
    if (lang === "th") return (thTok || []).slice();
    const pm = properMap(lang);
    const words = String(text || "").replace(/[¿¡]/g, "").split(/\s+/).filter(Boolean);
    const out = [];
    let prevCap = false;
    words.forEach((raw, i) => {
      const w = raw.replace(PUNCT_EDGE, "");
      if (!w) return;
      const k = w.toLocaleLowerCase(lang);
      const initial = i === 0 || /[.!?]$/.test(words[i - 1] || "");
      const cap = w !== k;
      // mehrteilige Namen (Hà Nội, Hạ Long, Doctor Minh) bleiben eine Kachel
      if (cap && !initial && prevCap && out.length) { out[out.length - 1] += " " + w; return; }
      let tile;
      if (pm[k]) tile = pm[k];
      else tile = initial ? k : w;
      out.push(tile);
      prevCap = cap && (!initial || !!pm[k]) && lang !== "de";
    });
    return out;
  }
  // Thai: Wörter aus dem Korpus für die Segmentierung (längste Übereinstimmung zuerst)
  let thDict = null;
  function thaiDict() {
    if (thDict) return thDict;
    const set = new Set();
    const addTok = (s) => { if (s) parseTh(s).tok.forEach((t) => set.add(t)); };
    Object.values(window.ML_SCENES || {}).forEach((x) => { addTok(x.q.th); addTok(x.a.th); });
    const C = window.ML_CORE || {};
    ["sentences", "photos", "vocab"].forEach((k) => Object.values(C[k] || {}).forEach((x) => addTok(x.th)));
    Object.values((window.ML_FRAGEN || {}).QPOOL || {}).forEach((q) => addTok(q.th));
    thDict = Array.from(set).sort((a, b) => b.length - a.length);
    return thDict;
  }
  function segmentThai(text) {
    const out = [];
    String(text || "").split(/\s+/).filter(Boolean).forEach((chunk) => {
      let i = 0, buf = "";
      const dict = thaiDict();
      while (i < chunk.length) {
        const hit = dict.find((w) => chunk.startsWith(w, i));
        if (hit) { if (buf) { out.push(buf); buf = ""; } out.push(hit); i += hit.length; }
        else { buf += chunk[i]; i += 1; }
      }
      if (buf) out.push(buf);
    });
    return out;
  }
  // Zwei Fragewörter, die in diesem Satz beide richtig wären → nie gegeneinander als Ablenker
  const EN_NOUNISH_STOP = new Set(["is", "are", "was", "do", "does", "did", "can", "should", "one", "seems", "speaks", "time"]);
  const ES_VERBISH = new Set(["es", "son", "te", "le", "se", "me", "lo", "la", "sirve", "pasa", "estás", "quieres", "hay", "piensas", "hablan", "eres", "tomo", "vas"]);
  function nextWordAfterGap(g) {
    const i = g.indexOf("___");
    return (g.slice(i + 3).trim().split(/\s+/)[0] || "").replace(/[?!.,;:]/g, "").toLowerCase();
  }
  function bothValid(lang, a, b, gapSentence) {
    const A = a.toLowerCase(), B = b.toLowerCase();
    const inSet = (set) => set.indexOf(A) >= 0 && set.indexOf(B) >= 0;
    const nxt = nextWordAfterGap(gapSentence || "");
    if (lang === "en") {
      if (inSet(["what", "which", "what kind of"])) return !EN_NOUNISH_STOP.has(nxt);
      if (inSet(["who", "whom"])) return !/^(speaks|is|lives|works)$/.test(nxt);
    }
    if (lang === "es" && inSet(["qué", "cuál"])) return !ES_VERBISH.has(nxt) && nxt !== "";
    return false;
  }
  const CONFLICT = { person: "sache", sache: "person" };
  function decoyPool(SET, cardId, words) {
    const g = SET.groups.find((x) => x.cards.indexOf(cardId) >= 0);
    const gid = g ? g.id : "";
    const bad = CONFLICT[gid];
    const partners = [];
    (SET.duels || []).forEach((d) => { if (d[0] === cardId) partners.push(d[1]); else if (d[1] === cardId) partners.push(d[0]); });
    const others = SET.groups.filter((x) => x.id !== gid && x.id !== bad).reduce((a, x) => a.concat(x.cards), []);
    const W = (id) => (SET.cards.find((c) => c.id === id) || {}).w;
    return partners.map(W).concat(others.map(W)).filter(Boolean);
  }
  // Erklärung/Falle einer Karte in allen 5 Menüsprachen (de/en aus ml_fragen.js, vi/th/es aus ml_expl.js)
  function explMap(tgt, c, f) {
    const x = (((window.ML_EXPL || {}).set || {})[tgt + ":" + c.id] || {})[f];
    const m = Object.assign({}, c[f] || {});
    if (x) { m.vi = m.vi || x[0]; m.th = m.th || x[1]; m.es = m.es || x[2]; }
    return m;
  }
  function litFor(a, tgt, ui, b, src) { return (window.ML_LIT && b) ? window.ML_LIT.litFor(a, tgt, b, src, ui) : ""; }
  function t(map, lang) { return (map && (map[lang] || map.en || map.de)) || ""; }

  /* ---------- Thai-Umschrift je Kachel ---------- */
  let thTrMap = null;
  function thTr(tok) {
    if (!thTrMap) {
      thTrMap = {};
      const put = (k, v) => { if (k && v && !thTrMap[k]) thTrMap[k] = v; };
      const sent = (v) => {
        if (!v || String(v).indexOf("~") < 0) return;
        const e = parseTh(v);
        const w = e.tr.replace(/[.?!…]/g, "").split(/[\s,]+/).filter(Boolean);
        if (w.length === e.tok.length) e.tok.forEach((t, i) => put(t, w[i]));
      };
      const SC = window.ML_SCENES || {};
      Object.keys(SC).forEach((id) => ["q", "a"].forEach((p) => SC[id][p] && sent(SC[id][p].th)));
      const C = window.ML_CORE || {};
      ["sentences", "photos", "vocab"].forEach((k) => Object.keys(C[k] || {}).forEach((id) => {
        const v = C[k][id].th; if (!v) return;
        if (k === "vocab") { const e = parseTh(v); put(e.t, e.tr); } else sent(v);
      }));
      const Q = ((window.ML_FRAGEN || {}).QPOOL) || {};
      Object.keys(Q).forEach((id) => sent(Q[id].th));
      const SET = ((window.ML_FRAGEN || {}).SETS || {}).th;
      if (SET) SET.cards.forEach((cd) => put(cd.w, cd.tr));
    }
    return thTrMap[String(tok || "").trim()] || "";
  }

  /* ---------- Konzept-Zugriff ---------- */
  // Wort-für-Wort-Spiegel (ml_mirror.js): pro Konzept eigene Fassung je Sprache,
  // optional nur gegenüber einer Partnersprache ("de@th"). Gilt nur für neue Paare.
  function mirrorOf(key, lang, partner) {
    const m = (window.ML_MIRROR || {})[key];
    if (!m) return null;
    if (partner && m[lang + "@" + partner] != null) return { v: m[lang + "@" + partner], tag: partner };
    if (m[lang] != null) return { v: m[lang], tag: "" };
    return null;
  }
  function withMirror(key, lang, partner, base) {
    const mm = mirrorOf(key, lang, partner);
    if (!mm) return base;
    const e = entry(mm.v, lang);
    if (e) { e.vtag = mm.tag; e.mirrored = true; }
    return e;
  }
  function sceneText(pid, part, lang, partner) {
    return withMirror("sz:" + pid + ":" + part, lang, partner, sceneTextBase(pid, part, lang));
  }
  function sceneTextBase(pid, part, lang) {
    if (lang === "de" || lang === "vi") {
      const SZ = window.SZENEN_DATA || { packs: [] };
      for (const p of SZ.packs) for (const x of p.pairs) if (x.id === pid) return entry(x[part][lang], lang);
      return null;
    }
    const m = (window.ML_SCENES || {})[pid];
    return m && m[part] && m[part][lang] ? entry(m[part][lang], lang) : null;
  }
  function sceneAlts(pid, lang) {
    if (lang === "vi") {
      const SZ = window.SZENEN_DATA || { packs: [] };
      for (const p of SZ.packs) for (const x of p.pairs) if (x.id === pid) return (x.q.alts || []).slice();
      return [];
    }
    const m = (window.ML_SCENES || {})[pid];
    return (m && m.q.alts && m.q.alts[lang]) ? m.q.alts[lang].slice() : [];
  }
  function coreText(kind, id, lang, partner) {
    const pre = kind === "sentences" ? "s:" : kind === "photos" ? "p:" : "v:";
    return withMirror(pre + id, lang, partner, coreTextBase(kind, id, lang));
  }
  function coreTextBase(kind, id, lang) {
    const SD = window.SATZBAU_DATA || {};
    if (lang === "de" || lang === "vi") {
      let it = null;
      if (kind === "sentences") it = (SD.sentences || []).find((s) => s.id === id);
      else if (kind === "photos") it = (SD.photoSentences || []).find((s) => s.id === id);
      else if (kind === "vocab") ["cafe", "markt"].forEach((k) => { const w = ((SD.vocab || {})[k] || []).find((x) => x.id === id); if (w) it = { vi: w.t, de: w.d }; });
      return it ? entry(it[lang], lang) : null;
    }
    const C = (window.ML_CORE || {})[kind] || {};
    return C[id] && C[id][lang] ? entry(C[id][lang], lang) : null;
  }
  function qText(cid, lang, partner) {
    const q = ((window.ML_FRAGEN || {}).QPOOL || {})[cid];
    return withMirror("q:" + cid, lang, partner, q && q[lang] ? entry(q[lang], lang) : null);
  }
  function qAlts(cid, lang) {
    const q = ((window.ML_FRAGEN || {}).QPOOL || {})[cid];
    return (q && q.alts && q.alts[lang]) ? q.alts[lang].slice() : [];
  }

  /* ---------- Audio-IDs ---------- */
  // vi-Ziel: vorhandene Dateien in audio/ (alte IDs). Andere Ziele: "ml:<id>" → audio/ml/<ziel>/<id>_normal|_slow.mp3
  function aid(id, legacyVi, e) {
    if (e && e.vtag) return "ml:" + id + "@" + e.vtag;
    if (pair.tgt === "vi" && legacyVi && !(e && e.mirrored)) return legacyVi;
    return "ml:" + id;
  }

  /* ---------- Klassische Daten (Sätze, Fotos, Vokabeln, Sprint) ---------- */
  const dataCache = {};
  function buildData(p) {
    const k = pairId(p);
    if (dataCache[k]) return dataCache[k];
    const { src, tgt } = p;
    const SD = window.SATZBAU_DATA || {};
    const mkTokens = (e) => tilesOf(e.t, tgt, e.tok).map((x) => ({ t: x, d: "" }));
    const sentences = [];
    (SD.sentences || []).forEach((s) => {
      const a = coreText("sentences", s.id, tgt, src), b = coreText("sentences", s.id, src, tgt);
      if (!a || !b) return;
      sentences.push({ id: s.id, topic: s.topic, level: s.level, vi: a.t, de: b.t, tr: a.tr, tokens: (tgt === "vi" ? (src === "de" ? s.tokens : (s.tokens || []).map((x) => Object.assign({}, x, { d: "" }))) : mkTokens(a)), icon: s.icon, audioId: aid("s-" + s.id, s.id, a), source: "ml" });
    });
    const photoSentences = [];
    (SD.photoSentences || []).forEach((s) => {
      const a = coreText("photos", s.id, tgt, src), b = coreText("photos", s.id, src, tgt);
      if (!a || !b) return;
      photoSentences.push(Object.assign({}, s, { vi: a.t, de: b.t, tr: a.tr, tokens: tgt === "vi" ? (src === "de" ? s.tokens : (s.tokens || []).map((x) => (x && typeof x === "object" ? Object.assign({}, x, { d: "" }) : x))) : tilesOf(a.t, tgt, a.tok), alt: b.t, audioId: aid("p-" + s.id, s.id, a) }));
    });
    const vocab = { cafe: [], markt: [] };
    ["cafe", "markt"].forEach((topic) => ((SD.vocab || {})[topic] || []).forEach((w) => {
      const a = coreText("vocab", w.id, tgt, src), b = coreText("vocab", w.id, src, tgt);
      if (!a || !b) return;
      vocab[topic].push({ id: tgt === "vi" ? w.id : "ml:v-" + w.id, t: a.t, d: b.t, tr: a.tr, source: "ml" });
    }));
    const distractors = {
      cafe: vocab.cafe.concat(vocab.markt.slice(0, 6)).map((w) => ({ t: w.t, d: w.d })),
      markt: vocab.markt.concat(vocab.cafe.slice(0, 6)).map((w) => ({ t: w.t, d: w.d }))
    };
    const sprintSentences = sentences.filter((s, i, arr) => arr.findIndex((x) => x.vi === s.vi) === i)
      .map((s) => Object.assign({}, s, { set: s.topic, staffel: 0 }));
    const SZ = window.SZENEN_DATA || { packs: [] };
    SZ.packs.forEach((pk) => pk.pairs.forEach((x) => ["q", "a"].forEach((part) => {
      const a = sceneText(x.id, part, tgt, src), b = sceneText(x.id, part, src, tgt);
      if (!a || !b) return;
      sprintSentences.push({ id: "sz-" + x.id + "-" + part, vi: a.t, de: b.t, tr: a.tr, tokens: mkTokens(a), set: "szenen", staffel: 0,
        audioId: aid("sz-" + x.id + "-" + part, "fw-sz-" + x.id + "-" + part, a), source: "ml:szene" });
    })));
    const D = {
      lang: tgt, ml: true, src,
      topics: [{ id: "cafe", title: t(TOPIC_TITLES.cafe, src), emoji: "☕", subtitle: "" }, { id: "markt", title: t(TOPIC_TITLES.markt, src), emoji: "🛒", subtitle: "" }],
      sentences, photoSentences, vocab, distractors,
      vocabDistractors: {}, gaps: [], ruleGaps: [], buildSentences: [], sprintSentences, soundAlikes: [],
      staffeln: [], vocabSets: [],
      vocabGroups: [{ id: "g-klassiker", title: t(TOPIC_TITLES.klassiker, src), emoji: "☕", staffel: "klassiker", setIds: ["cafe", "markt"], subtitle: "" }]
    };
    dataCache[k] = D;
    return D;
  }
  function dataFor(p) {
    p = p || pair;
    if (p.src === "de" && p.tgt === "vi") return window.SATZBAU_DATA;
    if (p.src === "de" && p.tgt === "es") return window.SATZBAU_ES || window.SATZBAU_DATA;
    return buildData(p);
  }

  /* ---------- Fragewörter ---------- */
  function findTokSeq(tok, w) {
    // tok: Kacheln; w: Wort (evtl. mehrteilig) → Index im Token-Array oder -1
    const parts = w.split(/\s+/);
    for (let i = 0; i + parts.length <= tok.length; i++) {
      let ok = true;
      for (let j = 0; j < parts.length; j++) if (tok[i + j].toLowerCase() !== parts[j].toLowerCase()) { ok = false; break; }
      if (ok) return i;
    }
    return -1;
  }
  function gapText(e, lang, w) {
    // Satz mit „___“ an der Stelle des Fragewortes (Thai: über Kacheln, sonst über Wortgrenzen)
    if (lang === "th") {
      const i = e.tok.indexOf(w);
      if (i < 0) return null;
      const raw = String(e.t);
      const pre = e.tok.slice(0, i).join("");
      // Leerzeichen der Originalschreibung beibehalten
      let pos = 0, cnt = 0;
      while (cnt < pre.length && pos < raw.length) { if (raw[pos] !== " ") cnt++; pos++; }
      while (raw[pos] === " ") pos++;
      return raw.slice(0, pos) + "___" + raw.slice(pos + w.length);
    }
    const esc = w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp("(^|[\\s¿¡(])(" + esc + ")(?=[\\s?!.,;:]|$)", "i");
    const m = re.exec(e.t);
    if (!m) return null;
    const at = m.index + m[1].length;
    return e.t.slice(0, at) + "___" + e.t.slice(at + m[2].length);
  }
  // Erklärungen, Gruppen- und Paket-Titel folgen der Menüsprache (falls vorhanden, sonst Englisch/Deutsch)
  function uiLang(p) { return (window.I18N && window.I18N.ui) || (p || pair).src; }
  const fwCache = {};
  function buildFW(p) {
    p = p || pair;
    if (p.src === "de" && p.tgt === "vi") return null; // alte, ausführliche Daten
    const ui = uiLang(p);
    const k = pairId(p) + "|" + ui;
    if (fwCache[k]) return fwCache[k];
    const { src, tgt } = p;
    const SET = ((window.ML_FRAGEN || {}).SETS || {})[tgt];
    if (!SET) return null;
    const audioMap = {};
    const CARDS = {};
    SET.cards.forEach((c) => { CARDS[c.id] = c; });
    const cards = SET.cards.map((c) => {
      const ex = [];
      c.ex.forEach((ref) => {
        const [cid, form] = ref.split(":");
        const a = qText(cid, tgt, src), b = qText(cid, src, tgt);
        if (!a || !b) return;
        const i = ex.length;
        const au = aid("q-" + cid, null, a);
        audioMap["e-" + c.id + "-" + i] = au;
        ex.push({ vi: a.t, de: b.t, tr: a.tr, cid, form: form || c.w, tok: a.tok, q: true, audio: au, lit: litFor(a, tgt, ui, b, src) });
      });
      const partners = [];
      (SET.duels || []).forEach((d) => { if (d[0] === c.id) partners.push(d[1]); else if (d[1] === c.id) partners.push(d[0]); });
      audioMap["w-" + c.id] = "ml:w-" + c.id;
      return {
        id: c.id, w: c.w, tr: c.tr || "", de: t(c.m, src), func: t(explMap(tgt, c, "fn"), ui), trap: t(explMap(tgt, c, "trap"), ui),
        contrast: partners.filter((x, i, a) => a.indexOf(x) === i).map((pid) => ({ w: CARDS[pid].w, de: t(CARDS[pid].m, src) })),
        ex
      };
    });
    const CARD = {};
    cards.forEach((c) => { CARD[c.id] = c; });
    // Ablenker sind pro Karte / Beispiel von Hand gewählt (dec / exDec) – nur Wörter, die in diesem Satz sicher falsch sind
    const decFor = (c, cid) => { const raw = SET.cards.find((x) => x.id === c.id) || {}; return ((raw.exDec || {})[cid] || raw.dec || []).slice(); };
    const cloze = [];
    cards.forEach((c) => c.ex.forEach((e, i) => {
      const ent = tgt === "th" ? { t: e.vi, tok: e.tok } : { t: e.vi };
      const g = gapText(ent, tgt, e.form);
      if (!g) return;
      const opts = [e.form];
      decFor(c, e.cid).forEach((w) => {
        if (opts.indexOf(w) >= 0 || g.toLowerCase().indexOf(w.toLowerCase()) >= 0 || bothValid(tgt, w, e.form, g)) return;
        opts.push(w);
      });
      if (opts.length < 2) return;
      const id = "c-" + c.id + "-" + i;
      audioMap["s-" + id] = e.audio;
      cloze.push({ id, card: c.id, vi: g, de: e.de, answer: e.form, opts: opts.slice(0, 3), tr: e.tr, full: e.vi, lit: e.lit });
    }));
    const duels = [];
    (SET.duels || []).forEach((pr) => {
      const A = CARD[pr[0]], B = CARD[pr[1]];
      if (!A || !B) return;
      [A, B].forEach((c, side) => {
        const other = side === 0 ? B : A;
        let n = 0;
        c.ex.forEach((e, i) => {
          if (n >= 2) return;
          // Duell nur, wenn das andere Wort hier sicher falsch ist (steht in der Ablenker-Liste)
          const dec = decFor(c, e.cid);
          const wrong = dec.find((w) => w.toLowerCase() === other.w.toLowerCase() || (other.w.toLowerCase().indexOf(w.toLowerCase()) === 0 && w.length > 2));
          if (!wrong) return;
          const ent = tgt === "th" ? { t: e.vi, tok: e.tok } : { t: e.vi };
          const g = gapText(ent, tgt, e.form);
          if (!g || wrong === e.form || g.toLowerCase().indexOf(wrong.toLowerCase()) >= 0) return;
          const id = "d-" + pr.join("-") + "-" + side + i;
          audioMap["s-" + id] = e.audio;
          duels.push({ id, pair: [pr[0], pr[1]], vi: g, de: e.de, opts: [e.form, wrong], answer: e.form, why: c.trap, tr: e.tr, full: e.vi, lit: e.lit, label: c.w + " ⚔️ " + wrong });
          n += 1;
        });
      });
    });
    const groups = SET.groups.map((g) => ({ id: g.id, emoji: g.emoji, title: t(g.title, ui), cards: g.cards.filter((id) => CARD[id]) }));
    // Antwort → Frage aus den Szenen: Antwort steht da, gesucht ist das Fragewort der Frage.
    // Ablenker nur aus ANDEREN Gruppen (Ort/Zeit/Menge …), damit keins auch passen könnte (z. B. nie „wann“ gegen „um wie viel Uhr“).
    const groupOf = {};
    groups.forEach((g) => g.cards.forEach((id) => { groupOf[id] = g.id; }));
    const answers = [];
    const scn = buildScenes(p);
    // ausgelassen: az7 (Ja/Nein-Frage, „who“ ist dort Relativpronomen), uk5 (Antwort nennt einen Ort → „wo“ passt auch), sm7 (offen)
    const ANS_SKIP = { az7: 1, uk5: 1, sm7: 1 };
    if (scn) scn.packs.forEach((pk) => pk.pairs.forEach((x) => {
      if (!x.gap || ANS_SKIP[x.id]) return;
      const card = cards.find((c) => c.w === x.gap.word);
      if (!card) return;
      const other = (w) => { const cc = cards.find((c) => c.w === w); return cc && groupOf[cc.id] !== groupOf[card.id]; };
      const raw = SET.cards.find((c) => c.id === card.id) || {};
      const pool = (raw.dec || []).filter(other).concat(cards.filter((c) => groupOf[c.id] !== groupOf[card.id]).map((c) => c.w));
      const opts = [card.w];
      // keine Ablenker, die Teile des richtigen Worts teilen (กี่ ↔ กี่โมง, wie viele ↔ um wie viel Uhr)
      const wds = (w) => w.toLowerCase().split(/\s+/).filter((z) => z.length >= 2);
      const clash = (w) => { const A = card.w.toLowerCase(), B = w.toLowerCase(); if (A.indexOf(B) >= 0 || B.indexOf(A) >= 0) return true; const aw = wds(A); return wds(B).some((z) => aw.indexOf(z) >= 0); };
      // Paare, die bei einer Antwort beide passen können („Wie lautet …?“ / „Was ist …?“, „Aus welchem Land?“ / „Woher?“)
      const EQ = { de: [["wie", "was", "welche", "was für ein"], ["welche", "woher", "wo"]], en: [["how", "what", "which", "what kind of"], ["which", "where"]],
        es: [["cómo", "qué", "cuál"], ["qué", "cuál", "dónde", "de dónde", "adónde"]], vi: [["thế nào", "gì", "nào"], ["nào", "ở đâu", "từ đâu", "đi đâu"]],
        th: [["ยังไง", "อะไร", "ไหน"], ["ไหน", "ที่ไหน", "มาจากไหน", "ไปไหน"]] }[tgt] || [];
      const eq = (w) => EQ.some((set) => set.indexOf(card.w) >= 0 && set.indexOf(w) >= 0);
      pool.forEach((w) => { if (opts.length < 4 && opts.indexOf(w) < 0 && !clash(w) && !eq(w) && !opts.slice(1).some((o) => o.indexOf(w) >= 0 || w.indexOf(o) >= 0)) opts.push(w); });
      if (opts.length < 3) return;
      const id = "a-" + x.id;
      audioMap["q-" + id] = x.q.audio;
      answers.push({ id, card: card.id, vi: x.a.vi, de: x.a.de, tr: x.a.tr, qvi: x.q.vi, qde: x.q.de, qtr: x.q.tr, qlit: x.q.lit, answer: card.w, opts });
    }));
    const word2card = {};
    cards.forEach((c) => { word2card[c.w] = c.id; });
    cards.forEach((c) => (c.ex || []).forEach((e) => { if (e.form && !word2card[e.form]) word2card[e.form] = c.id; }));
    const D = {
      lang: tgt, src, ml: true, groups, cards, cloze, answers, duels, audioMap, word2card,
      say: {}, noWordAudio: {}, hearSkip: {},
      defaultSel: (groups.find((g) => g.id === "ort") || groups[0]).cards.slice(),
      key: storeKey("easytalk_fragewort_v1"),
      footName: t(SET.title, src) || (LANGS[tgt].name[src])
    };
    fwCache[k] = D;
    return D;
  }

  /* ---------- Szenen ---------- */
  const szCache = {};
  function buildScenes(p) {
    p = p || pair;
    if (p.src === "de" && p.tgt === "vi") return null; // alte Daten
    const ui = uiLang(p);
    const k = pairId(p) + "|" + ui;
    if (szCache[k]) return szCache[k];
    const { src, tgt } = p;
    const SZ = window.SZENEN_DATA || { packs: [] };
    const SET = ((window.ML_FRAGEN || {}).SETS || {})[tgt];
    const words = SET ? SET.cards.map((c) => c.w) : [];
    const packs = SZ.packs.map((pk) => {
      const pairs = [];
      pk.pairs.forEach((x) => {
        const qa = sceneText(x.id, "q", tgt, src), qs = sceneText(x.id, "q", src, tgt);
        const aa = sceneText(x.id, "a", tgt, src), as = sceneText(x.id, "a", src, tgt);
        if (!qa || !qs || !aa || !as) return;
        const qTok = tilesOf(qa.t, tgt, qa.tok);
        const item = {
          id: x.id,
          q: { vi: qa.t, de: qs.t, tr: qa.tr, tok: qTok, alts: sceneAlts(x.id, tgt), lit: litFor(qa, tgt, ui, qs, src), audio: aid("sz-" + x.id + "-q", "fw-sz-" + x.id + "-q", qa) },
          a: { vi: aa.t, de: as.t, tr: aa.tr, lit: litFor(aa, tgt, ui, as, src), audio: aid("sz-" + x.id + "-a", "fw-sz-" + x.id + "-a", aa) }
        };
        // Lücke: längstes Fragewort der Zielsprache, das als ganze Kachel(n) im Satz steht
        const cand = words.slice().sort((a, b) => b.length - a.length).find((w) => findTokSeq(qTok, w) >= 0 || (tgt === "th" && qTok.indexOf(w) >= 0));
        if (cand) {
          const card = SET.cards.find((c) => c.w === cand);
          const pool = ((card.exDec || {})["sz"] || card.dec || []).slice();
          const gapOf = gapText(tgt === "th" ? { t: qa.t, tok: qa.tok } : { t: qa.t }, tgt, cand) || qa.t;
          const opts = [cand];
          pool.forEach((w) => {
            if (opts.length >= 3 || opts.indexOf(w) >= 0) return;
            if (gapOf.toLowerCase().indexOf(w.toLowerCase()) >= 0) return;
            if (bothValid(tgt, w, cand, gapOf)) return;
            opts.push(w);
          });
          if (opts.length >= 2 && gapOf !== qa.t) item.gap = { word: cand, opts, viGap: gapOf };
        }
        pairs.push(item);
      });
      return { id: pk.id, emoji: pk.emoji, title: t(PACK_TITLES[pk.id], ui), vi: t(PACK_TITLES[pk.id], tgt), pairs };
    });
    const D = { packs, lang: tgt, src, audioPrefix: tgt === "vi" ? "" : "ml:" };
    szCache[k] = D;
    return D;
  }

  /* ---------- Ablenker-Regeln für neue Paare ---------- */
  // Zusätzlich zu den alten Regeln: Ein Ablenker fliegt raus, wenn seine Bedeutung
  // (in der Ausgangssprache) schon im Prompt steht – z. B. kein „please“-Kärtchen,
  // wenn „please“ im Satz steht, aber keine Entsprechung in der Lösung hat.
  let rulesCache = { base: null, api: null };
  function rules(base) {
    if (!base) return null;
    if (rulesCache.base === base && rulesCache.api) return rulesCache.api;
    const words = (t) => String(t || "").toLocaleLowerCase().normalize("NFC").replace(/[¿¡?!.…,;:«»“”"()]/g, " ").split(/\s+/).filter(Boolean);
    function glossInPrompt(prompt, gloss) {
      const g = String(gloss || "").trim();
      if (!g) return false;
      if (pair.src === "th") return String(prompt || "").indexOf(g.split(/\s*[\/,;]\s*/)[0]) >= 0;
      const pw = new Set(words(prompt));
      return g.split(/\s*[\/,;]\s*/).some((alt) => { const gw = words(alt).filter((w) => w.length > 1); return gw.length > 0 && gw.every((w) => pw.has(w)); });
    }
    const api = Object.assign({}, base, {
      shouldDropDecoy(de, token, gloss, solKeys, item) {
        if (base.shouldDropDecoy(de, token, gloss, solKeys, item)) return true;
        if (base.isSolutionToken(token, solKeys || new Set())) return false;
        return glossInPrompt(de, gloss);
      }
    });
    rulesCache = { base, api };
    return api;
  }

  /* ---------- Paar wechseln ---------- */
  const listeners = [];
  function setPair(src, tgt) {
    if (!LANGS[src] || !LANGS[tgt]) return;
    if (src === tgt) {
      // gleiche Sprache: die andere Seite automatisch umstellen
      tgt = ORDER.find((l) => l !== src && l !== pair.src) || ORDER.find((l) => l !== src);
    }
    pair = { src, tgt };
    savePair();
    document.documentElement.lang = src;
    listeners.forEach((fn) => { try { fn(pair); } catch (e) { console.error(e); } });
  }

  window.ML = {
    ORDER, LANGS, FLAGS, PACK_TITLES,
    get pair() { return pair; }, get src() { return pair.src; }, get tgt() { return pair.tgt; },
    isLegacy, pairId, storeKey, setPair, onChange(fn) { listeners.push(fn); },
    dataFor, buildFW, buildScenes, properMap, rules, tilesOf, segmentThai, parseTh, thTr,
    langName(l, inLang) { return (LANGS[l] && LANGS[l].name[inLang || pair.src]) || l; },
    bcp(l) { return (LANGS[l || pair.tgt] || LANGS.vi).bcp; },
    flag(l) { return FLAGS[l] || ""; },
    // für die TTS-Werkzeuge
    _qText: qText, _sceneText: sceneText, _coreText: coreText, _mirrorOf: mirrorOf, _qAlts: qAlts
  };
  document.documentElement.lang = pair.src;
})();
