/* Satzbau-Spiel V2.1 – 500 Wörter (DE↔VN): Themen für Wortgruppen (Zuordnen/Memory) und Spuren für „Unterwegs hören“.
   Nur für die Paare DE→VN und VN→DE. Eigener Speicher-Schlüssel (bestehende Schlüssel bleiben unberührt). */
(function (W) {
  "use strict";
  const D = W.W500;
  const KEY = "easytalk_w500_v1";
  const pad = (n) => String(n).padStart(3, "0");
  const lower = (s) => String(s || "").normalize("NFC").toLocaleLowerCase();
  const byNr = {};
  if (D) D.words.forEach((w) => { byNr[w[0]] = { nr: w[0], de: w[1], vi: w[2] }; });

  function pair() { const m = W.ML; return m ? { src: m.src, tgt: m.tgt } : { src: "de", tgt: "vi" }; }
  function available() { const p = pair(); return !!D && ((p.src === "de" && p.tgt === "vi") || (p.src === "vi" && p.tgt === "de")); }
  function ui() { return (W.I18N && W.I18N.ui) || "de"; }
  const tt = (o, u) => (o && (o[u || ui()] || o.de)) || "";

  /* ---------- Auswahl (nur dieser Schlüssel) ---------- */
  let st = { mode: "klassik", ids: ["g01"], st: {} };
  function load() {
    try { const o = JSON.parse(localStorage.getItem(KEY) || "null"); if (o) st = Object.assign({ mode: "klassik", ids: ["g01"], st: {} }, o); } catch (e) {}
    if (!Array.isArray(st.ids)) st.ids = ["g01"];
    if (!st.st || typeof st.st !== "object") st.st = {};
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  load();

  /* ---------- Wörter je Richtung ---------- */
  function item(nr, p) {
    const w = byNr[nr]; if (!w) return null;
    p = p || pair();
    const de2vi = p.src === "de";
    return { id: "w5-" + pad(nr), w5: nr, t: de2vi ? w.vi : w.de, d: de2vi ? w.de : w.vi };
  }
  function weakNrs() {
    return Object.keys(st.st).map(Number).filter((n) => { const x = st.st[n] || [0, 0]; return byNr[n] && x[1] > 0 && x[1] - (x[0] || 0) * 0.5 > 0; }).sort((a, b) => a - b);
  }
  function record(nr, ok) {
    if (!byNr[nr]) return;
    const x = st.st[nr] || (st.st[nr] = [0, 0]);
    x[ok ? 0 : 1] += 1;
    save();
  }
  function groups() {
    const u = ui();
    return D ? D.groups.map((g) => ({ id: g.id, file: g.file, ico: g.ico, title: tt(g.t, u), n: g.n.length })) : [];
  }
  function files() { return D ? D.files.map((f) => ({ id: f.id, ico: f.ico, title: tt(f.t), a: f.a, b: f.b })) : []; }
  function nrsOf(ids) {
    const out = [], seen = {};
    (ids || []).forEach((id) => {
      let list = [];
      if (id === "weak") list = weakNrs();
      else { const g = D.groups.find((x) => x.id === id); if (g) list = g.n; }
      list.forEach((n) => { if (!seen[n]) { seen[n] = 1; out.push(n); } });
    });
    return out;
  }
  function validIds() { return st.ids.filter((id) => id === "weak" || (D && D.groups.some((g) => g.id === id))); }
  function selectedNrs() { return nrsOf(validIds()); }
  function count() { return selectedNrs().length; }
  function label() {
    const ids = validIds();
    if (!ids.length) return "";
    const nm = (id) => id === "weak" ? "💪" : tt(D.groups.find((g) => g.id === id).t);
    return ids.length === 1 ? nm(ids[0]) : nm(ids[0]) + " +" + (ids.length - 1);
  }

  /* ---------- Zweideutigkeiten: gleiche Schreibweise / gleiche Bedeutung ---------- */
  const tok = (s) => lower(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const head = (s) => lower(s).replace(/\(.*?\)/g, " ").replace(/\s+/g, " ").trim();
  const subset = (a, b) => a.length && a.every((x) => b.indexOf(x) >= 0);
  // Wörter in Klammern (Zusatz wie „älterer Herr“/„ältere Dame“): gleicher Wortstamm = gleiche Bedeutungsrichtung
  const parenStems = (s) => { const m = lower(s).match(/\(([^)]*)\)/g) || []; return m.join(" ").split(/[^\p{L}]+/u).filter((w) => w.length >= 5).map((w) => w.slice(0, 5)); };
  function sideConflict(x, y) {
    if (lower(x).trim() === lower(y).trim()) return true;
    if (head(x) === head(y)) return true;
    const px = parenStems(x), py = parenStems(y);
    if (px.length && py.length && px.some((w) => py.indexOf(w) >= 0)) return true;
    const a = tok(x), b = tok(y);
    return subset(a, b) || subset(b, a);
  }
  // true: a und b dürfen nicht zusammen als Frage/Antwort-Optionen oder Memory-Paare vorkommen
  function conflict(a, b) {
    if (!a || !b) return false;
    if (a.id && a.id === b.id) return true;
    return sideConflict(a.t, b.t) || sideConflict(a.d, b.d);
  }
  // nur identische Anzeige (für Optionen untereinander)
  function same(a, b) { return lower(a.t).trim() === lower(b.t).trim() || lower(a.d).trim() === lower(b.d).trim(); }

  /* ---------- Scope für die Spiele ---------- */
  function scope() {
    if (!available()) return null;
    const p = pair();
    const sel = selectedNrs();
    const inSel = {}; sel.forEach((n) => { inSel[n] = 1; });
    const items = sel.map((n) => item(n, p));
    const fill = [];
    for (let n = 1; n <= 500; n++) if (!inSel[n]) fill.push(item(n, p));
    return { items, fill, label: label() };
  }
  function active() { return available() && st.mode === "w500" && selectedNrs().length > 0; }

  /* ---------- Hören ---------- */
  function hoerenGroups(p, u) {
    if (!D || !((p.src === "de" && p.tgt === "vi") || (p.src === "vi" && p.tgt === "de"))) return [];
    const mk = (nr) => {
      const it = item(nr, p);
      return { id: "w:" + pad(nr), s: it.d, t: it.t, tr: "", aid: it.id, lit: "", w5: nr, noSlow: p.tgt !== "vi" };
    };
    const out = D.files.map((f) => {
      const nrs = D.groups.filter((g) => g.file === f.id).reduce((a, g) => a.concat(g.n), []).sort((a, b) => a - b);
      return { kind: "wort", id: "wf" + f.id, emoji: f.ico, title: tt(f.t, u), sub: "", items: nrs.map(mk) };
    });
    return out;
  }
  function hoerenWeak(p) {
    const nrs = weakNrs();
    const mkAll = hoerenGroups(p, ui());
    const map = {}; mkAll.forEach((g) => g.items.forEach((it) => { map[it.w5] = it; }));
    return nrs.map((n) => map[n]).filter(Boolean);
  }
  // Audio-Dateien einer Wort-ID (relativ) für Paar p
  function audioUrls(aid, p) {
    const nr = pad(parseInt(String(aid).slice(3), 10));
    const A = W.W500_AUDIO || {};
    const has = (lang, k) => !!(A[lang] && A[lang][k]);
    const url = (lang, k) => (has(lang, k) ? "audio/w500/" + lang + "/" + k + ".mp3" : null);
    const srcLang = p.src, tgtLang = p.tgt;
    return { sn: url(srcLang, nr + "_normal"), ts: url(tgtLang, nr + "_slow"), tn: url(tgtLang, nr + "_normal") };
  }

  W.W500API = {
    available, active, scope, conflict, same, item, record, weakNrs, groups, files, label, count,
    get state() { return st; },
    setMode(m) { st.mode = m === "w500" ? "w500" : "klassik"; save(); },
    toggle(id) { const i = st.ids.indexOf(id); if (i >= 0) st.ids.splice(i, 1); else st.ids.push(id); save(); },
    setIds(ids) { st.ids = ids.slice(); save(); },
    has(id) { return st.ids.indexOf(id) >= 0; },
    hoerenGroups, hoerenWeak, audioUrls, nrsOf, byNr,
  };
})(typeof window !== "undefined" ? window : globalThis);
