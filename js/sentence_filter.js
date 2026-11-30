/* Shared sentence-pool filter for easy Talk. Used by the app and tools/validate_pool.js */
(function (root) {
  "use strict";

  function wordKey(t) {
    return String(t || "").normalize("NFC").replace(/[¿¡?!.…,;:«»“”"]+/g, "").replace(/\s+/g, " ").trim().toLocaleLowerCase().normalize("NFC");
  }
  function wordsOf(s) {
    return wordKey(s).split(" ").filter(Boolean);
  }
  function sentenceText(s) {
    if (!s) return "";
    if (s.vi || s.es) return s.vi || s.es;
    if (Array.isArray(s.tokens)) return s.tokens.map((x) => (typeof x === "string" ? x : (x && x.t) || "")).join(" ");
    if (s.t) return String(s.t);
    return "";
  }
  function germanText(s) {
    if (!s) return "";
    return String(s.de || s.d || "").replace(/\s+/g, " ").trim();
  }

  const COMPLETE_PHRASES = new Set([
    "xin chào", "cảm ơn", "tạm biệt", "không sao", "de nada", "buenos días",
    "buenas tardes", "buenas noches", "hasta luego", "hasta pronto", "lo siento", "mucho gusto"
  ]);

  const META_RE = /(?:einfach den (?:körperteil|wort|rest)|einfach die frage zurückgeben|körperteil tauschen|nummer tauschen|merk(?:e)? dir|passt in jede|passt für jedes|passt für alle|tipp:|hinweis:|regel:|so bildet man|wort für wort|im kopf bilden|setze ein|ergänze die lücke|achte auf die endung)/i;

  const SPELLING_DE_RE = /^(?:[a-zäöüáéíóúñ]|ch|ll|rr|qu|cu) wie [a-zäöüáéíóúñ]/i;
  const SPELLING_ES_RE = /^(?:[a-záéíóúñ]|ch|ll|rr|cu) de [a-záéíóúñ]/i;

  function isMetaInstruction(text) {
    const s = String(text || "").trim();
    if (!s) return false;
    if (META_RE.test(s)) return true;
    if (/^passt (?:in|für|zu) (?:jede|jeden|jedes|alle|immer)/i.test(s)) return true;
    if (/tauschen!?\s*$/i.test(s) && !/bitte/i.test(s)) return true;
    return false;
  }

  function isSpellingDrill(de, vi) {
    if (SPELLING_DE_RE.test(de) || SPELLING_ES_RE.test(vi)) return true;
    const d = wordKey(de), v = wordKey(vi);
    // Teaching contrast like "Aber und Hund" / "Pero y perro"
    if (/^(aber und hund|pero y perro)$/.test(d) || /^(aber und hund|pero y perro)$/.test(v)) return true;
    return false;
  }

  function isWordList(de, vi) {
    const pair = /^[^\s,]+,\s*[^\s,]+[.!?]?$/;
    if (!pair.test(de.trim()) || !pair.test(vi.trim())) return false;
    const dw = wordsOf(de), vw = wordsOf(vi);
    if (dw.length !== 2 || vw.length !== 2) return false;
    // number drills ("Vierzehn, fünfzehn") — not a spoken three-item answer
    const num = /^(vierzehn|fünfzehn|sechzehn|siebzehn|achtzehn|neunzehn|zwanzig|dreißig|sechzig|siebzig|achtzig|catorce|quince|dieciséis|sesenta|setenta|ochenta|\d+)$/;
    return num.test(dw[0]) || num.test(dw[1]) || num.test(vw[0]) || num.test(vw[1]);
  }

  const FINITE_VERB = /\b(ist|sind|bin|bist|seid|war|waren|wird|werden|wurde|habe|hast|hat|haben|habt|will|willst|wollte|möchte|möchten|kann|kannst|können|muss|müssen|soll|sollte|nimmt|nehme|macht|machen|geht|gehe|komme|kommt|kommen|schmeckt|schmecken|singen|singt|funktioniert|schien|scheint|spreche|spricht|sage|sagt|essen|isst|trinke|trinkt|zahle|zahlt|gibt|geben|sieht|sehen|liegt|stehen|fährt|fahren|wohnen|wohnt|leben|lebt|lerne|lernen|arbeite|regnet|regnete|dauert|heiße|heißt|verstehe|versteht|tut|tue|braucht|brauchst|kostet|läuft|machte|sagte)\b/i;
  function isBareNounPhrase(de, vi) {
    const d = de.replace(/[¿¡?!.…]+$/g, "").trim();
    const speech = /(?:bitte|danke|hallo|hola|gracias|por favor|tschüss|adiós|ayuda|hilfe)\b/i;
    if (speech.test(de) || /[?¿!]/.test(de + vi)) return false;
    if (COMPLETE_PHRASES.has(wordKey(de)) || COMPLETE_PHRASES.has(wordKey(vi))) return false;
    if (FINITE_VERB.test(d)) return false;
    if (/^(?:die|der|das|la|el|los|las)\s+[a-zäöüßáéíóúñ]+$/i.test(d) && wordsOf(de).length <= 2 && wordsOf(vi).length <= 2) {
      if (/achtund|veint|zwanz|hundert|tausend|veinte|treinta|cuarenta/.test(wordKey(de + " " + vi))) return true;
    }
    if (/^ich hätte gern$/i.test(d)) return true;
    if (/^mit [a-zäöü]/i.test(d) && wordsOf(de).length <= 5) return true;
    if (/^(?:ein|eine|einen|eines|der|die|das|un|una|unos|unas|el|la|los|las)\s+/i.test(d)) {
      if (wordsOf(de).length <= 4 && wordsOf(vi).length <= 4) return true;
    }
    // Number or color + noun, no verb: "Zwei weiße Hemden.", "Braune Schuhe."
    // But keep spoken amounts: "Zehn Euro."
    if (!/[?¿!]/.test(de + vi) && wordsOf(de).length <= 3 && wordsOf(vi).length <= 4 && !/(?:euro|euros|đồng|dong|peso|pesos)\b/i.test(de + " " + vi)) {
      if (/^(?:zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|dos|tres|cuatro|cinco)\s+[a-zäöüßáéíóúñ]/i.test(d)) return true;
      if (/^(?:braune|schwarze|rote|weiße|grüne|blaue|graue)\s+[a-zäöüß]+$/i.test(d)) return true;
    }
    return false;
  }
  function isSpokenUtterance(t, d) {
    const raw = String(t || "").replace(/\s+/g, " ").trim();
    if (!raw) return false;
    if (/…|\.\.\./.test(raw) || /…|\.\.\./.test(String(d || ""))) return false;
    const words = wordsOf(raw);
    if (!words.length) return false;
    if (COMPLETE_PHRASES.has(wordKey(raw))) return true;
    if (/[?¿!¡]/.test(raw) || /[.。]$/.test(raw)) return true;
    if (words.length >= 4) return true;
    const g = String(d || "").trim();
    if (words.length >= 2 && g && (/[?!.]$/.test(g) || wordsOf(g).length >= 3)) return true;
    return false;
  }

  function isMeaningMismatch(de, vi) {
    const d = wordKey(de), v = wordKey(vi);
    if (!d || !v) return true;
    if (/kaution|pfand/.test(d) && /một ngày|mot ngay/.test(v) && !/cọc|coc/.test(v)) return true;
    if (/kaution|pfand/.test(d) && !/cọc|coc|kaution|dep[oó]sito|fianza/.test(v) && /tiền|tien/.test(v)) return true;
    return false;
  }

  function tokensCover(s, vi) {
    const toks = (s && s.tokens) || [];
    if (!toks.length) return true;
    const join = toks.map((x) => (typeof x === "string" ? x : (x && x.t) || "")).join(" ");
    return wordKey(join) === wordKey(vi);
  }

  function rejectReason(s, lang) {
    const de = germanText(s);
    const vi = String(sentenceText(s) || "").replace(/\s+/g, " ").trim();
    if (!wordKey(de)) return "no_de";
    if (!wordKey(vi)) return "no_vi";
    if (/…|\.\.\./.test(de) || /…|\.\.\./.test(vi)) return "frame";
    if (isMetaInstruction(de) || isMetaInstruction(vi)) return "meta";
    if (isSpellingDrill(de, vi)) return "drill";
    if (isWordList(de, vi)) return "word_list";
    if (isBareNounPhrase(de, vi)) return "chunk";
    if (isMeaningMismatch(de, vi)) return "mismatch";
    if (!tokensCover(s, vi)) return "tokens";
    return "";
  }

  function isPlayableSentence(s, lang) {
    return !rejectReason(s, lang);
  }

  const api = {
    wordKey: wordKey,
    wordsOf: wordsOf,
    sentenceText: sentenceText,
    germanText: germanText,
    isMetaInstruction: isMetaInstruction,
    isSpokenUtterance: isSpokenUtterance,
    isPlayableSentence: isPlayableSentence,
    rejectReason: rejectReason,
    COMPLETE_PHRASES: COMPLETE_PHRASES
  };

  if (root) root.SATZBAU_SENTENCE_FILTER = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
