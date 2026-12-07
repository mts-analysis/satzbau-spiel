/* Satzbau-Spiel V2.0 – „Hören unterwegs“: Satz-Listen je Sprachpaar + Audio-Auflösung.
   Gleiche Texte wie im Spiel (inkl. Wort-für-Wort-Spiegel), läuft im Browser und im Node-Prüfwerkzeug. */
(function (W) {
  "use strict";
  const norm = (s) => String(s || "").normalize("NFC").replace(/\s+/g, " ").trim();
  const keyOf = (lang, text, rate) => lang + "|" + (rate || "normal") + "|" + norm(text);
  const STAFFEL_TITLES = { 10: "Themen-Sätze" };

  function legacyPair(p) { return p.src === "de" && p.tgt === "vi"; }

  // Vorhandene Datei für eine Audio-ID (wie im Spiel), sonst null
  function urlForId(id, rate, tgt) {
    if (!id) return null;
    if (id.indexOf("ml:") === 0) {
      const bag = ((W.SATZBAU_AUDIO_FILES_ML || {})[tgt]) || {};
      const k = id.slice(3) + "_" + rate;
      return bag[k] ? "audio/ml/" + tgt + "/" + k + ".mp3" : null;
    }
    const pack = W.SATZBAU_AUDIO_FILES || {};
    const es = tgt === "es";
    if (tgt !== "vi" && !es) return null;
    const bag = pack[es ? "es" : "vi"] || {};
    const k = id + "_" + rate;
    return bag[k] ? (es ? "audio/es/" : "audio/") + k + ".mp3" : null;
  }
  // Zusätzliche Hören-Dateien (Ausgangssprache, fehlendes „langsam“)
  function urlForText(lang, text, rate) {
    const idx = W.HOEREN_AUDIO || {};
    return idx[keyOf(lang, text, rate)] || null; // relativer Pfad (vorhandene Datei oder audio/hoeren/…)
  }

  function litOf(x, p, ui) {
    if (x.lit && !legacyPair(p)) return x.lit;
    if (legacyPair(p)) return "";
    if (!W.ML_LIT || !x.t || !x.s) return "";
    try { return W.ML_LIT.litFor({ t: x.t }, p.tgt, { t: x.s }, p.src, ui || p.src) || ""; } catch (e) { return ""; }
  }

  function mk(p, id, tgtText, srcText, tr, audioId, lit, ui) {
    const it = { id, s: norm(srcText), t: norm(tgtText), tr: tr || "", aid: audioId || "" };
    it.lit = litOf({ t: it.t, s: it.s, lit }, p, ui);
    return it;
  }

  /* Gruppen je Paar: [{kind, id, title, emoji, items}] */
  function groupsFor(p, ui) {
    const ML = W.ML;
    const out = [];
    // 1) Themen (Satz-Listen außer Szenen)
    const data = ML ? ML.dataFor(p) : W.SATZBAU_DATA;
    const seen = {};
    const th = {};
    const staffeln = {};
    ((data && data.staffeln) || []).forEach((s) => { staffeln[s.id] = s.name; });
    const topicTitle = {};
    ((data && data.topics) || []).forEach((t) => { topicTitle[t.id] = { title: t.title, emoji: t.emoji }; });
    const list = [].concat((data && data.sentences) || [], (data && data.sprintSentences) || []);
    list.forEach((x) => {
      if (!x || !x.vi || !x.de || x.set === "szenen" || seen[x.id]) return;
      seen[x.id] = 1;
      const st = Number(x.staffel || 0);
      const gid = st > 0 ? "st" + st : (x.topic || x.set || "mix");
      if (!th[gid]) {
        const tt = topicTitle[gid];
        th[gid] = { kind: "thema", id: gid, emoji: tt ? tt.emoji : "📘",
          title: tt ? tt.title : (st > 0 ? (staffeln[st] || STAFFEL_TITLES[st] || ("Staffel " + st)) : gid),
          sub: st > 0 ? "Staffel " + st : "", items: [] };
      }
      th[gid].items.push(mk(p, "s:" + x.id, x.vi, x.de, x.tr, x.audioId || x.id, x.lit, ui));
    });
    Object.keys(th).sort((a, b) => {
      const na = a.indexOf("st") === 0 ? Number(a.slice(2)) : 0, nb = b.indexOf("st") === 0 ? Number(b.slice(2)) : 0;
      return na - nb;
    }).forEach((k) => out.push(th[k]));
    // 2) Szenen
    const sz = legacyPair(p) ? W.SZENEN_DATA : (ML && ML.buildScenes(p));
    ((sz && sz.packs) || []).forEach((pk) => {
      const items = [];
      pk.pairs.forEach((x) => {
        ["q", "a"].forEach((part) => {
          const y = x[part]; if (!y || !y.vi) return;
          const aid = y.audio || ((sz.audioPrefix ? sz.audioPrefix + "sz-" : "fw-sz-") + x.id + "-" + part);
          items.push(mk(p, "z:" + x.id + ":" + part, y.vi, y.de, y.tr, aid, y.lit, ui));
        });
      });
      const pt = legacyPair(p) && ML && ML.PACK_TITLES && ML.PACK_TITLES[pk.id];
      out.push({ kind: "szene", id: pk.id, emoji: pk.emoji || "🎬", title: (pt && pt[ui || p.src]) || pk.title, sub: pk.vi || "", items });
    });
    // 3) Fragewörter (Beispielsätze je Karte)
    const fw = legacyPair(p) ? W.FRAGEWORT_DATA : (ML && ML.buildFW(p));
    ((fw && fw.cards) || []).forEach((c) => {
      const items = (c.ex || []).map((e, i) => {
        const k = "e-" + c.id + "-" + i;
        const aid = e.audio || (fw.audioMap && fw.audioMap[k]) || ("fw-" + k);
        return mk(p, "f:" + c.id + ":" + i, e.vi, e.de, e.tr, aid, e.lit, ui);
      });
      if (items.length) out.push({ kind: "frage", id: c.id, emoji: "❓", title: c.w, sub: c.de || "", tr: c.tr || "", items });
    });
    // 4) 500 Wörter (nur DE↔VN): 7 Dateien als Spuren
    if (W.W500API) W.W500API.hoerenGroups(p, ui).forEach((g) => out.push(g));
    return out;
  }

  /* Audio-Plan für einen Satz: Ausgangssprache normal, Ziel langsam + normal */
  function audioFor(it, p) {
    if (it.w5 && W.W500API) return W.W500API.audioUrls(it.aid, p);
    const tn = urlForId(it.aid, "normal", p.tgt) || urlForText(p.tgt, it.t, "normal");
    const ts = urlForId(it.aid, "slow", p.tgt) || urlForText(p.tgt, it.t, "slow");
    const sn = urlForText(p.src, it.s, "normal");
    return { sn, ts, tn };
  }

  W.HOEREN_ITEMS = { groupsFor, audioFor, urlForId, urlForText, keyOf, norm };
})(typeof window !== "undefined" ? window : globalThis);
