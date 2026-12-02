#!/usr/bin/env node
/**
 * Content check for easy Talk. Run before every sentence / vocab update:
 *
 *   node tools/check_items.js
 *
 * Flags:
 *  - items missing id, German prompt, or target text
 *  - static decoys (item.dist / gap options) whose meaning appears in the German prompt
 *  - German prompts that clearly fail to match the solution (unless justified below)
 *
 * Category- and topic-pool decoys that would leak are not errors: the game
 * drops them at runtime via SATZBAU_ITEM_RULES.shouldDropDecoy.
 *
 * Exit 0 only when there are no unjustified flags.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const js = path.join(root, "js");
const sandbox = { window: {}, console, module: { exports: {} }, exports: {}, globalThis: {} };
sandbox.globalThis = sandbox;
sandbox.window = sandbox.window;
vm.createContext(sandbox);
for (const f of ["item_rules.js", "data.js", "staffel.js", "espanol.js", "sprint.js", "sentence_filter.js"]) {
  const p = path.join(js, f);
  vm.runInContext(fs.readFileSync(p, "utf8"), sandbox, { filename: f });
}
const R = sandbox.window.SATZBAU_ITEM_RULES || sandbox.SATZBAU_ITEM_RULES;
if (!R || !R.shouldDropDecoy) {
  console.error("SATZBAU_ITEM_RULES not loaded");
  process.exit(2);
}

const CATS_VI = [
  ["đắt","rẻ","tiền","giá","bớt"],
  ["quá","lắm","rất","hơi","thật","thôi"],
  ["không","chưa","chẳng"],
  ["cay","mặn","ngọt","chua","ngon","nhạt"],
  ["cà phê","trà","sữa","đá","đường","nước"],
  ["phở","bánh mì","cơm","bát","bánh","bún"],
  ["cho tôi","làm ơn","cảm ơn","xin lỗi","xin chào"],
  ["đi","thẳng","trái","phải","về","lại"],
  ["đây","đó","này","kia","ấy"],
  ["tôi","bạn","anh","chị","em","ông","bà"],
  ["một","hai","ba","bốn","năm"],
  ["cái này","cái đó","bao nhiêu"],
  ["nóng","lạnh","ấm","mát"],
  ["nhanh","chậm","muộn","sớm"],
  ["có","muốn","cần"],
  ["xin","mời","vâng","dạ"],
  ["đẹp","xấu","to","nhỏ"]
];
const CATS_ES = [
  ["caro","barato","precio","cuesta"],
  ["muy","demasiado","poco","bastante"],
  ["no","sí","nunca"],
  ["café","leche","agua","té","hielo","azúcar"],
  ["por favor","gracias","hola","adiós","lo siento"],
  ["izquierda","derecha","recto","allí"],
  ["yo","tú","usted","él","ella"],
  ["uno","una","dos","tres"],
  ["caliente","frío","fresco"],
  ["quiero","quisiera","necesito","hay"]
];

/**
 * Justified German/solution pairs that the heuristic would otherwise flag.
 * Keep this list short and specific. "Cho tôi X" + "X, bitte." is handled
 * as a general Northern-Vietnamese request-frame pattern, not listed here.
 */
const JUSTIFY = {
  // Gloss "xin" = "bitte" is a general cafe/markt distractor; runtime filter drops it
  // when the prompt contains "bitte". Not a per-item data error.
};

function collect(DATA, lang) {
  const rows = [];
  const add = (s, mode, src) => {
    if (!s) return;
    rows.push({
      lang, mode, src: s.source || src,
      item: s,
      id: s.id || "",
      de: R.germanText(s),
      vi: R.sentenceText(s),
      tokens: s.tokens || null,
      dist: s.dist || [],
      topic: s.topic || s.set || "",
      accept: s.accept || s.alt || null,
      options: s.options || s.choices || s.distractors || null,
      answer: s.answer || ""
    });
  };
  (DATA.sentences || []).forEach((s) => add(s, "satz", "classic"));
  (DATA.buildSentences || []).forEach((s) => add(s, "bilde", "build"));
  (DATA.sprintSentences || []).forEach((s) => add(s, "sprint", "sprint"));
  (DATA.photoSentences || []).forEach((s) => add(s, "foto", "foto"));
  (DATA.ruleGaps || []).forEach((s) => add(s, "regel", "regel"));
  (DATA.gaps || []).forEach((s) => add(s, "gap", "gap"));
  Object.keys(DATA.vocab || {}).forEach((id) => {
    (DATA.vocab[id] || []).forEach((w) => add(w, "merk", w.source || id));
  });
  return rows;
}

function solKeysOf(row) {
  const toks = row.tokens && row.tokens.length
    ? row.tokens
    : R.tokenizePhrase(row.vi);
  const keys = R.expandedKeys(toks);
  if (row.answer) R.tokenParts(row.answer).forEach((p) => keys.add(p));
  return keys;
}

function staticDecoys(row, DATA) {
  const out = [];
  const push = (t, d, src) => {
    if (!t) return;
    R.tokenizePhrase(t).forEach((p) => out.push({ t: p, d: d || "", src }));
  };
  (row.dist || []).forEach((d) => {
    if (typeof d === "string") push(d, "", "dist");
    else push(d.t, d.d, "dist");
  });
  const opts = row.options;
  if (Array.isArray(opts)) {
    opts.forEach((o) => {
      const t = typeof o === "string" ? o : (o && (o.t || o.text || o.vi));
      const d = typeof o === "string" ? "" : (o && (o.d || o.de)) || "";
      if (t && R.wordKey(t) !== R.wordKey(row.answer || "")) push(t, d, "option");
    });
  }
  return out;
}

function requestFrameOk(row) {
  const vi = R.wordKey(row.vi);
  const de = " " + R.deTokens(row.de).join(" ") + " ";
  const hasChoToi = /(^| )cho tôi( |$)/.test(vi) || /(^| )cho toi( |$)/.test(vi);
  const hasQuisiera = /quisiera|quiero|me pone|me das|me da/.test(R.wordKey(row.vi));
  const hasBitte = / bitte[ .!?]*$/.test(" " + R.wordKey(row.de) + " ") || de.indexOf(" bitte ") >= 0;
  const hasPorFavor = de.indexOf(" por favor ") >= 0 || /por favor/.test(R.wordKey(row.de));
  if ((hasChoToi && hasBitte) || (hasQuisiera && (hasPorFavor || hasBitte))) return true;
  return false;
}

function germanMismatch(row) {
  if (row.mode === "merk") return "";
  if (!row.de || !row.vi) return "";
  const de = R.deTokens(row.de);
  const deSet = new Set(de);
  const vi = R.wordKey(row.vi);
  const hasChoToi = /(^| )cho tôi( |$)/.test(vi);
  const hasIch = ["ich","mir","mich","mein","meine","meinen"].some((w) => deSet.has(w));
  const hasBitte = deSet.has("bitte") || deSet.has("bitteschon") || deSet.has("bitteschön");
  // "Cho tôi X" without any 1st-person or bitte in German (e.g. old "Zum Mitnehmen, bitte" is ok if bitte present;
  // flag only when the request frame has no German counterpart at all).
  if (hasChoToi && !hasIch && !hasBitte && !/hätte|hatte|gern|möchte|mochte/.test(de.join(" "))) {
    return "cho_toi_without_ich_or_bitte";
  }
  return "";
}

const flags = [];
const notes = [];
function flag(row, kind, msg) {
  const key = (row.id || "?") + ":" + kind;
  if (JUSTIFY[key] || JUSTIFY[row.id + ":" + kind]) {
    notes.push({ id: row.id, mode: row.mode, kind, msg, justified: JUSTIFY[key] || JUSTIFY[row.id + ":" + kind] });
    return;
  }
  flags.push({ id: row.id, mode: row.mode, lang: row.lang, kind, msg, de: row.de, vi: row.vi });
}

function runLang(DATA, lang) {
  const rows = collect(DATA, lang);
  rows.forEach((row) => {
    if (!row.id) flag(row, "missing_id", "Item ohne id");
    if (!row.de) flag(row, "missing_de", "Item ohne deutsche Angabe");
    if (!row.vi && !row.answer) flag(row, "missing_vi", "Item ohne Zieltext");
    const sol = solKeysOf(row);
    staticDecoys(row, DATA).forEach((d) => {
      if (R.shouldDropDecoy(row.de, d.t, d.d, sol, row.item)) {
        const leaks = R.meaningLeaks(row.de, d.t, d.d);
        const why = leaks.length
          ? leaks.map((x) => (x.cue + "→" + (x.token || d.t))).join(", ")
          : "ban/filter";
        flag(row, "decoy_leak", "Statischer Ablenker „" + d.t + "“ (" + d.src + ") trägt Bedeutung aus dem deutschen Prompt (" + why + ")");
      }
    });
    const mm = germanMismatch(row);
    if (mm && !requestFrameOk(row)) flag(row, "de_mismatch", mm);
  });
  return rows;
}

const viData = sandbox.window.SATZBAU_DATA;
const esData = sandbox.window.SATZBAU_ES;
const viRows = runLang(viData, "vi");
const esRows = runLang(esData, "es");

// Auto-dropped pool leaks (informational only)
function poolLeaks(DATA, lang, rows) {
  const cats = lang === "es" ? CATS_ES : CATS_VI;
  const out = [];
  rows.forEach((row) => {
    if (row.mode === "merk" || row.mode === "gap" || row.mode === "regel") return;
    const sol = solKeysOf(row);
    cats.forEach((cat) => {
      if (!cat.some((w) => sol.has(R.wordKey(w)))) return;
      cat.forEach((w) => {
        if (sol.has(R.wordKey(w))) return;
        if (R.shouldDropDecoy(row.de, w, "", sol, row.item)) {
          out.push({ id: row.id, mode: row.mode, token: w, de: row.de });
        }
      });
    });
  });
  return out;
}
const dropped = poolLeaks(viData, "vi", viRows).concat(poolLeaks(esData, "es", esRows));

const report = {
  ok: flags.length === 0,
  flags,
  justified: notes,
  autoDropped: dropped.length,
  counts: {
    vi: viRows.length,
    es: esRows.length,
    flags: flags.length,
    justified: notes.length
  }
};
const outPath = path.join(__dirname, "check_items_report.json");
fs.writeFileSync(outPath, JSON.stringify(report, null, 2));

console.log("check_items: VI", viRows.length, "ES", esRows.length);
if (flags.length) {
  console.log("FLAGS", flags.length);
  flags.forEach((f) => {
    console.log(" - [" + f.lang + "/" + f.mode + "] " + (f.id || "?") + "  " + f.kind + ": " + f.msg);
    if (f.de) console.log("    DE: " + f.de);
    if (f.vi) console.log("    VI: " + f.vi);
  });
} else {
  console.log("FLAGS 0");
}
if (notes.length) {
  console.log("JUSTIFIED", notes.length);
  notes.forEach((n) => console.log(" - " + n.id + " " + n.kind + ": " + n.justified));
}
console.log("auto-dropped category decoys (runtime filter):", dropped.length);
console.log("report:", outPath);
process.exit(flags.length ? 1 : 0);
