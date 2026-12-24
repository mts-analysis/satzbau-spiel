/* easy Talk v69 – gemeinsamer Satzvergleich (aus dem Hördiktat ausgelagert, genutzt von ✍️ Hördiktat und ⌨️ Satz-Schmiede)
   - Satzzeichen sowie Groß- und Kleinschreibung zählen nicht
   - Wort-für-Wort-Vergleich (LCS) mit Markierung ok / tone / bad
   - Vietnamesisch: Wörter, die nur in Ton- oder Vokalzeichen abweichen, werden als „tone“ markiert (nicht als richtig)
   - Thai: Leerzeichen zählen nicht, Wörter werden mit ML.segmentThai getrennt
   v69-Fix: die alte Leerzeichen-Regel /s+/ ersetzte den Buchstaben „s“ durch ein Leerzeichen (jetzt /\s+/). */
(function () {
  "use strict";
  const ML = () => window.ML || null;
  const PUNCT = /[¿¡?!.…,;:«»„“”"'’`()—–-]/g;
  function stripPunct(s) {
    return String(s || "").normalize("NFC").replace(PUNCT, " ").replace(/\s+/g, " ").trim();
  }
  function normFull(s, tgt) {
    let x = stripPunct(s).toLowerCase();
    if (tgt === "th") x = x.replace(/\s+/g, "");
    return x;
  }
  // entfernt nur vietnamesische Ton- und Vokalzeichen (für den Ton-Vergleich)
  function stripVi(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").normalize("NFC");
  }
  function splitWords(s, tgt) {
    const clean = stripPunct(s);
    if (!clean) return [];
    if (tgt === "th" && ML() && ML().segmentThai) return ML().segmentThai(clean.replace(/\s+/g, "")).map((w) => String(w).trim()).filter(Boolean);
    return clean.split(" ").filter(Boolean);
  }
  function wordDiff(typedStr, targetStr, tgt) {
    const a = splitWords(typedStr, tgt), b = splitWords(targetStr, tgt);
    const m = a.length, n = b.length;
    const eq = (x, y) => {
      if (x.toLowerCase() === y.toLowerCase()) return 2;
      if (tgt === "vi" && stripVi(x) === stripVi(y)) return 1;
      return 0;
    };
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) {
      const sc = eq(a[i], b[j]);
      dp[i][j] = Math.max(sc > 0 ? dp[i + 1][j + 1] + sc : 0, dp[i + 1][j], dp[i][j + 1]);
    }
    const tokens = [];
    let i = 0, j = 0;
    while (j < n) {
      const sc = i < m ? eq(a[i], b[j]) : 0;
      if (i < m && sc > 0 && dp[i][j] === dp[i + 1][j + 1] + sc) { tokens.push({ kind: sc === 2 ? "ok" : "tone", exp: b[j], got: a[i] }); i++; j++; }
      else if (i < m && dp[i + 1][j] >= dp[i][j + 1]) i++;
      else {
        const gotW = (i < m && (j + 1 >= n || dp[i + 1][j + 1] >= dp[i][j + 1])) ? a[i++] : "";
        tokens.push({ kind: "bad", exp: b[j], got: gotW }); j++;
      }
    }
    return tokens;
  }
  // Thai: Höflichkeitswort – „ครับ“ (männlich) und „ค่ะ/คะ“ (weiblich) sind gleichwertig.
  function thPoliteVariants(s) {
    const t = String(s || "");
    const out = new Set();
    const rx = /(ครับ|ค่ะ|คะ)(?=[\s?!.]|$)/g;
    if (!rx.test(t)) return [];
    out.add(t.replace(/(ครับ|ค่ะ|คะ)(?=[\s?!.]|$)/g, "ครับ"));
    out.add(t.replace(/(ครับ|ค่ะ|คะ)(?=[\s?!.]|$)/g, (m) => (m === "ครับ" ? "ค่ะ" : m)));
    out.add(t.replace(/(ครับ|ค่ะ|คะ)(?=[\s?!.]|$)/g, (m) => (m === "ครับ" ? "คะ" : m)));
    out.delete(t);
    return [...out];
  }
  // status: ok | tone | bad · alt=true, wenn eine erlaubte Alternative getroffen wurde
  function evaluate(typed, target, alts, tgt) {
    const got = normFull(typed, tgt);
    if (!got) return { status: "bad", alt: false, tokens: wordDiff("", target, tgt), empty: true };
    if (got === normFull(target, tgt)) return { status: "ok", alt: false, tokens: wordDiff(typed, target, tgt) };
    let list = (alts || []).filter((x) => x && normFull(x, tgt) !== normFull(target, tgt));
    if (tgt === "th") { const extra = []; [target].concat(list).forEach((x) => thPoliteVariants(x).forEach((v) => extra.push(v))); list = list.concat(extra); }
    for (const x of list) if (normFull(x, tgt) === got) return { status: "ok", alt: true, altText: x, tokens: wordDiff(typed, x, tgt) };
    // nächstliegende Vorlage für den Wortvergleich (Ziel oder Alternative mit den meisten Treffern)
    let best = target, bestTok = wordDiff(typed, target, tgt), bestSc = bestTok.filter((t) => t.kind !== "bad").length;
    list.forEach((x) => { const tk = wordDiff(typed, x, tgt); const sc = tk.filter((t) => t.kind !== "bad").length; if (sc > bestSc) { best = x; bestTok = tk; bestSc = sc; } });
    if (tgt === "vi") {
      const gs = stripVi(got);
      if ([target].concat(list).some((x) => stripVi(normFull(x, tgt)) === gs)) return { status: "tone", alt: false, tokens: bestTok, ref: best };
    }
    return { status: "bad", alt: false, tokens: bestTok, ref: best };
  }
  window.SATZ_VERGLEICH = { stripPunct, normFull, stripVi, splitWords, wordDiff, evaluate, thPoliteVariants };
})();
