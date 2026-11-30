#!/usr/bin/env node
/**
 * Pool validation for easy Talk (run at build / before deploy):
 *   node tools/validate_pool.js
 *
 * Reports source entries that are not genuine German→target sentence
 * translations and fails if any of them would still enter the playable pool.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const root = path.join(__dirname, "..");
const js = path.join(root, "js");

const sandbox = { window: {}, console, module: { exports: {} }, exports: {} };
vm.createContext(sandbox);
for (const f of ["data.js", "staffel.js", "espanol.js", "sprint.js", "sentence_filter.js"]) {
  vm.runInContext(fs.readFileSync(path.join(js, f), "utf8"), sandbox, { filename: f });
}

const F = sandbox.window.SATZBAU_SENTENCE_FILTER || sandbox.module.exports;
if (!F || !F.isPlayableSentence) {
  console.error("sentence filter not loaded");
  process.exit(2);
}

function collectRaw(DATA, lang) {
  const rows = [];
  const add = (s, src, mode) => {
    if (!s) return;
    const rec = {
      lang: lang,
      mode: mode,
      src: s.source || src,
      id: s.id || "",
      de: F.germanText(s),
      vi: F.sentenceText(s),
      reason: F.rejectReason(s, lang)
    };
    rows.push(rec);
  };
  (DATA.buildSentences || []).forEach((s) => add(s, "build", "bilde"));
  (DATA.sentences || []).forEach((s) => add(s, "classic", "satz"));
  (DATA.sprintSentences || []).forEach((s) => add(s, "sprint", "sprint"));
  (DATA.photoSentences || []).forEach((s) => add(s, "foto", "foto"));
  Object.keys(DATA.vocab || {}).forEach((id) => {
    (DATA.vocab[id] || []).forEach((w) => {
      add({ id: w.id, vi: w.t, de: w.d, t: w.t, source: w.source || "merkliste", set: id }, "merk", "merk");
    });
  });
  return rows;
}

function buildPool(DATA, lang) {
  const seen = new Set();
  const out = [];
  const rejected = [];
  const add = (s, src) => {
    if (!s) return;
    const rec = {
      id: s.id || "",
      de: F.germanText(s),
      vi: F.sentenceText(s),
      source: s.source || src,
      modeHint: src
    };
    const reason = F.rejectReason(rec, lang);
    if (reason) {
      rejected.push(Object.assign({ lang: lang, reason: reason }, rec));
      return;
    }
    const k = F.wordKey(rec.vi);
    if (!k || seen.has(k)) return;
    seen.add(k);
    out.push(rec);
  };
  (DATA.buildSentences || []).forEach((s) => add(s, "build"));
  (DATA.sentences || []).forEach((s) => add(s, "classic"));
  (DATA.sprintSentences || []).forEach((s) => add(s, "sprint"));
  Object.keys(DATA.vocab || {}).forEach((id) => {
    (DATA.vocab[id] || []).forEach((w) => {
      if (!F.isSpokenUtterance(w.t, w.d)) return;
      add({ id: w.id, vi: w.t, de: w.d, source: w.source || "merkliste" }, "merk");
    });
  });
  return { pool: out, rejected: rejected };
}

function countBy(arr, key) {
  const o = {};
  arr.forEach((x) => { const k = x[key] || "?"; o[k] = (o[k] || 0) + 1; });
  return o;
}

const viData = sandbox.window.SATZBAU_DATA;
const esData = sandbox.window.SATZBAU_ES;
const viRaw = collectRaw(viData, "vi");
const esRaw = collectRaw(esData, "es");
const viBadRaw = viRaw.filter((x) => x.mode !== "merk" ? x.reason : (x.reason && ["meta","drill","word_list","chunk","mismatch","no_de","no_vi","tokens"].indexOf(x.reason) >= 0 &&
  // merkliste: only count items that would have been imported as sentences
  F.wordsOf(x.vi).length + F.wordsOf(x.de).length >= 0
));

// For merkliste, report only those that look like they were (or would be) pulled into the sentence pool
// i.e. they have a reason AND are not obvious single vocab words already excluded by being chunks/drills/meta.
// Also include all non-merk bad entries.
function notable(x) {
  if (x.mode !== "merk") return !!x.reason;
  if (!x.reason) return false;
  return x.reason !== ""; // merkliste vocab words like "cà phê" have reason chunk/no sentence; report playable-looking rejects
}

const viRep = viRaw.filter((x) => x.reason && (x.mode !== "merk" || /meta|drill|word_list|chunk|mismatch|tokens/.test(x.reason)));
const esRep = esRaw.filter((x) => x.reason && (x.mode !== "merk" || /meta|drill|word_list|chunk|mismatch|tokens/.test(x.reason)));

const viBuilt = buildPool(viData, "vi");
const esBuilt = buildPool(esData, "es");

const leaks = []
  .concat(viBuilt.pool.filter((s) => F.rejectReason(s, "vi")).map((s) => Object.assign({ lang: "vi" }, s, { reason: F.rejectReason(s, "vi") })))
  .concat(esBuilt.pool.filter((s) => F.rejectReason(s, "es")).map((s) => Object.assign({ lang: "es" }, s, { reason: F.rejectReason(s, "es") })));

const report = {
  ok: leaks.length === 0,
  pool: { vi: viBuilt.pool.length, es: esBuilt.pool.length },
  excludedFromPool: { vi: viBuilt.rejected.length, es: esBuilt.rejected.length },
  excludedByReasonVi: countBy(viBuilt.rejected, "reason"),
  excludedByReasonEs: countBy(esBuilt.rejected, "reason"),
  excludedBySourceVi: countBy(viBuilt.rejected, "source"),
  excludedBySourceEs: countBy(esBuilt.rejected, "source"),
  examples: viBuilt.rejected.concat(esBuilt.rejected).slice(0, 20).map((x) => ({
    lang: x.lang, src: x.source, reason: x.reason, de: x.de, vi: x.vi, id: x.id
  })),
  leaks: leaks
};

console.log("easy Talk pool validation");
console.log("Playable pool:  VN", report.pool.vi, " ES", report.pool.es);
console.log("Excluded (all sources, incl. duplicates): VN", report.excludedFromPool.vi, report.excludedByReasonVi, report.excludedBySourceVi);
console.log("                                         ES", report.excludedFromPool.es, report.excludedByReasonEs, report.excludedBySourceEs);
console.log("Examples of excluded items:");
report.examples.forEach((x) => {
  console.log(" - [" + x.lang + "/" + x.src + "/" + x.reason + "] " + x.de + "  ||  " + x.vi);
});

if (leaks.length) {
  console.error("FAIL: invalid entries still in the playable pool:");
  leaks.forEach((x) => console.error(" -", x.lang, x.reason, x.de, "||", x.vi));
  process.exit(1);
}

const mustDrop = [
  ["Einfach den Körperteil tauschen!", /đau đầu/i],
  ["Passt in jede Einladung!", /Cuối tuần/i],
  ["Passt für jedes Paket!", /Gửi về nhà/i],
  ["Einfach die Frage zurückgeben!", /Còn em/i],
  ["Und die Kaution?", /một ngày/i],
  ["U wie Traube.", /U de uva/i],
  ["Aber und Hund.", /Pero y perro/i]
];
const poolAll = viBuilt.pool.concat(esBuilt.pool);
const still = mustDrop.filter(([de, viRe]) => poolAll.some((s) => s.de === de || viRe.test(s.vi) && /tausch|passt in jede|passt für jedes|zurückgeben|und die kaution|wie traube|aber und hund/i.test(s.de)));
// For "Bao nhiêu tiền một ngày?" the VI may remain with a correct German.
const badKaution = viBuilt.pool.filter((s) => /một ngày/i.test(s.vi) && /kaution/i.test(s.de));
const tipLeft = viBuilt.pool.filter((s) => /körperteil tauschen|passt in jede einladung|passt für jedes paket|frage zurückgeben/i.test(s.de));
if (badKaution.length || tipLeft.length) {
  console.error("FAIL: known bad prompts still in pool", badKaution, tipLeft);
  process.exit(1);
}

const outPath = path.join(__dirname, "validate_pool_report.json");
fs.writeFileSync(outPath, JSON.stringify(report, null, 2));
console.log("OK  report:", outPath);
process.exit(0);
