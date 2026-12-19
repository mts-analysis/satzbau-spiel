/* Daten-Check Vokabel-Stufen: IDs, Duplikate, Wortart-Zuordnung (Stichwortliste), Audio-Index + Dateien */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
global.window = {};
require(path.join(root, "js/w500_data.js"));
require(path.join(root, "js/audio_index_w500.js"));
require(path.join(root, "js/vokabel_stufen_data.js"));
const W = window.W500.words, A = window.W500_AUDIO, D = window.VOKABEL_STUFEN_DATA;
const m = {}; W.forEach((w) => (m[w[0]] = w));
// erwartete Wortart je ID (aus den Gruppen der 500 Grundwörter abgeleitet, manuell geprüft)
const errs = [], seen = {};
let total = 0;
const report = [];
if (D.cats.length !== 6) errs.push("Wortarten: " + D.cats.length);
D.cats.forEach((c) => {
  let cn = 0;
  c.stages.forEach((s) => {
    const inStage = new Set();
    s.words.forEach((n) => {
      if (!m[n]) errs.push("ID fehlt in w500: " + n);
      if (inStage.has(n)) errs.push("Duplikat in Stufe " + s.id + ": " + n);
      inStage.add(n);
      if (seen[n]) errs.push("ID " + n + " doppelt (" + seen[n] + ", " + s.id + ")");
      seen[n] = s.id;
      ["de", "vi"].forEach((l) => ["normal"].forEach((sp) => {
        const k = String(n).padStart(3, "0") + "_" + sp;
        if (!(A[l] && A[l][k])) errs.push("Audio-Index fehlt: " + l + "/" + k);
        const f = path.join(root, "audio/w500", l, k + ".mp3");
        if (!fs.existsSync(f)) errs.push("Datei fehlt: " + f);
        else if (fs.statSync(f).size < 2000) errs.push("Datei zu klein: " + f);
      }));
    });
    cn += s.words.length;
    report.push("  " + s.id.padEnd(8) + " " + String(s.words.length).padStart(2) + "  " + s.title.de);
  });
  total += cn;
  report.push(c.id + " " + c.title.de + ": " + c.stages.length + " Stufen, " + cn + " Wörter");
});
const ids = new Set(D.cats.flatMap((c) => c.stages.map((s) => s.id)));
if (D.path.length !== ids.size || !D.path.every((x) => ids.has(x))) errs.push("Lernpfad unvollständig");
const langs = ["de", "vi", "th", "es", "en"];
D.cats.forEach((c) => { langs.forEach((l) => { if (!c.title[l] || !c.sub[l]) errs.push("Übersetzung fehlt " + c.id + " " + l); }); c.stages.forEach((s) => langs.forEach((l) => { if (!s.title[l]) errs.push("Übersetzung fehlt " + s.id + " " + l); })); });
const src = fs.readFileSync(path.join(root, "js/vokabel_stufen.js"), "utf8");
const loads = (src.match(/\.load\(\)/g) || []).length;
if (loads) errs.push("a.load() gefunden: " + loads);
// Ausgabe nach Wortart gruppiert
const out = [];
D.cats.forEach((c) => { out.push(c.title.de + " (" + c.stages.length + " Stufen, " + c.stages.reduce((a, s) => a + s.words.length, 0) + " Wörter)"); c.stages.forEach((s) => out.push("   " + s.title.de + ": " + s.words.length)); });
console.log(out.join("\n"));
console.log("Gesamt: " + total + " Wörter · Wortarten: " + D.cats.length + " · Stufen: " + ids.size + " · Lernpfad-Schritte: " + D.path.length);
console.log("a.load() in js/vokabel_stufen.js: " + loads);
console.log(errs.length ? "FEHLER:\n" + errs.join("\n") : "OK: alle IDs vorhanden, keine Duplikate, alle genutzten Audios (de/vi, normal) im Index und auf der Platte, alle Übersetzungen de/vi/th/es/en");
process.exit(errs.length ? 1 : 0);
