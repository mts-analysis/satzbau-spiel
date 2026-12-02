/* Shared item rules: accepted alternatives + decoy/prompt meaning checks. */
(function (root) {
  "use strict";

  const UNITS = [
    "cà phê","bao nhiêu","cho tôi","thực đơn","bánh mì","xe máy","hiệu thuốc",
    "xin chào","xin lỗi","cảm ơn","tạm biệt","không sao","làm ơn","ở đâu",
    "thế nào","như thế nào","bao giờ","bao lâu","cái này","được không",
    "năm mới","chúc mừng","nhà vệ sinh","sữa chua","dưa hấu","tính tiền",
    "bây giờ","vừa rồi","người đức","đặt phòng","cửa hàng","siêu thị",
    "bưu điện","sân bay","nhà ga","bến xe","nước mía","nước lọc","nước ngọt",
    "bánh cuốn","bánh xèo","bánh bao","bia hơi","mấy giờ","xin mời","việt nam",
    "por favor","qué tal","hasta luego","hasta pronto","buenos días",
    "buenas tardes","buenas noches","de nada","lo siento","mucho gusto",
    "año nuevo","patatas bravas","jamón serrano","con leche","un poco",
    "nada más","cien gramos","medio kilo","la cuenta","a cuánto",
    "feliz navidad","con hielo","sin azúcar","la carta"
  ];

  // German (and a few Spanish cue) cue words → target-language tokens that express them.
  // Used to catch decoys whose meaning is already in the German prompt.
  const DE_TO_TARGET = {
    "bitte": ["làm ơn", "por favor"],
    "bitteschon": ["làm ơn", "por favor"],
    "bitteschön": ["làm ơn", "por favor"],
    "ich": ["tôi", "yo"],
    "mir": ["tôi", "yo", "me", "mí"],
    "mich": ["tôi", "yo", "me"],
    "mein": ["tôi", "mi", "mío", "mía"],
    "meine": ["tôi", "mi", "mío", "mía"],
    "meinen": ["tôi", "mi"],
    "meinem": ["tôi", "mi"],
    "meiner": ["tôi", "mi"],
    "meines": ["tôi", "mi"],
    "du": ["bạn", "tú"],
    "dir": ["bạn", "tú", "te", "ti"],
    "dich": ["bạn", "tú", "te"],
    "dein": ["bạn", "tu"],
    "deine": ["bạn", "tu"],
    "deinen": ["bạn", "tu"],
    "deinem": ["bạn", "tu"],
    "deiner": ["bạn", "tu"],
    "nicht": ["không", "no"],
    "nichts": ["không", "nada"],
    "kein": ["không", "no"],
    "keine": ["không", "no"],
    "keinen": ["không", "no"],
    "keinem": ["không", "no"],
    "keiner": ["không", "no"],
    "keines": ["không", "no"],
    "nein": ["không", "no"],
    "nie": ["không", "chưa", "nunca"],
    "und": ["và", "y"],
    "oder": ["hoặc", "o"],
    "hier": ["đây", "aquí"],
    "dort": ["đó", "kia", "allí"],
    "danke": ["cảm ơn", "gracias"],
    "dankeschon": ["cảm ơn", "gracias"],
    "dankeschön": ["cảm ơn", "gracias"],
    "hallo": ["xin chào", "hola"],
    "tschuss": ["tạm biệt", "adiós"],
    "tschüss": ["tạm biệt", "adiós"],
    "entschuldigung": ["xin lỗi", "lo siento"],
    "sorry": ["xin lỗi", "lo siento"],
    "ja": ["vâng", "dạ", "sí"],
    "wo": ["đâu", "ở đâu", "dónde"],
    "was": ["gì", "qué"],
    "wer": ["ai", "quién"],
    "auch": ["cũng", "también"],
    "noch": ["nữa", "todavía"],
    "schon": ["rồi", "ya"],
    "mehr": ["thêm", "más"],
    "wenig": ["ít", "poco"],
    "weniger": ["ít", "menos"]
  };

  const DE_PHRASES = [
    ["wie viel", ["bao nhiêu", "cuánto", "cuánta", "cuántos", "cuántas"]],
    ["wie viele", ["bao nhiêu", "cuánto", "cuánta", "cuántos", "cuántas"]],
    ["wieviel", ["bao nhiêu", "cuánto", "cuánta"]],
    ["vielen dank", ["cảm ơn", "gracias"]],
    ["guten tag", ["xin chào", "hola"]],
    ["guten morgen", ["xin chào", "buenos días"]],
    ["auf wiedersehen", ["tạm biệt", "adiós"]],
    ["tut mir leid", ["xin lỗi", "lo siento"]],
    ["por favor", ["por favor", "làm ơn"]]
  ];

  const GLOSS_STOP = new Set([
    "der","die","das","den","dem","des","ein","eine","einen","einem","einer","eines",
    "und","oder","von","zu","zum","zur","im","in","am","an","auf","aus","bei","als",
    "the","a","an","el","la","los","las","un","una","unos","unas","de","del","al",
    "mal","so","nur","auch","sehr","los","reicht","man","sich","ist","sind","war",
    "sein","hat","haben","wird","werden","für","mit","ohne","nach","um","über",
    "under","y","o","e","que","en","por","para","con","sin"
  ]);
  const SHORT_SIGNIFICANT = new Set([
    "ich","du","er","ja","wo","was","wer","nie","kein","nein",
    "yo","tu","tú","me","te","mi","sí","no","él"
  ]);

  function wordKey(t) {
    return String(t || "").normalize("NFC")
      .replace(/[¿¡?!.…,;:«»“”"']/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLocaleLowerCase()
      .normalize("NFC");
  }

  function deTokens(text) {
    return wordKey(String(text || "").replace(/ß/g, "ss"))
      .split(/[^a-zäöüáéíóúñàèìòùç]+/)
      .filter(Boolean);
  }

  function unitSet() {
    const s = new Set();
    UNITS.forEach((u) => s.add(wordKey(u)));
    return s;
  }

  function tokenizePhrase(text) {
    const raw = String(text || "").replace(/\s+/g, " ").trim();
    if (!raw) return [];
    const units = unitSet();
    const words = raw.split(" ");
    const out = [];
    let i = 0;
    while (i < words.length) {
      let hit = 0, piece = words[i];
      for (let n = Math.min(4, words.length - i); n >= 2; n--) {
        const slice = words.slice(i, i + n).join(" ");
        if (units.has(wordKey(slice))) { hit = n; piece = slice; break; }
      }
      if (hit) { out.push(piece); i += hit; }
      else { out.push(words[i]); i += 1; }
    }
    return out;
  }

  function tokenParts(tok) {
    const k = wordKey(tok);
    if (!k) return [];
    const parts = k.split(" ").filter(Boolean);
    if (parts.indexOf(k) < 0) parts.push(k);
    return parts;
  }

  function expandedKeys(tokens) {
    const keys = new Set();
    (tokens || []).forEach((t) => {
      const text = (t && typeof t === "object") ? t.t : t;
      tokenParts(text).forEach((p) => keys.add(p));
    });
    return keys;
  }

  function sentenceText(item) {
    if (!item) return "";
    if (item.vi || item.es) return item.vi || item.es;
    if (Array.isArray(item.tokens)) {
      return item.tokens.map((x) => (typeof x === "string" ? x : (x.t || ""))).join(" ");
    }
    return String(item.t || item.answer || "");
  }

  function germanText(item) {
    if (!item) return "";
    return String(item.de || item.d || item.cue || item.prompt || "");
  }

  function acceptedList(item) {
    if (!item) return [];
    const raw = item.accept || item.alt || item.accepted || [];
    const list = Array.isArray(raw) ? raw : [raw];
    const out = [];
    const seen = new Set();
    const add = (text) => {
      const t = String(text || "").replace(/\s+/g, " ").trim();
      const k = wordKey(t);
      if (!k || seen.has(k)) return;
      seen.add(k);
      out.push(t);
    };
    add(sentenceText(item));
    if (item.answer) add(item.answer);
    list.forEach(add);
    return out;
  }

  function keysOfAnswer(text) {
    return tokenizePhrase(text).map((p) => wordKey(stripPunct(p))).filter(Boolean);
  }

  function stripPunct(t) {
    return String(t || "").normalize("NFC")
      .replace(/^[¿¡«»“”"'\s]+/, "")
      .replace(/[?!.…,;:«»“”"']+\s*$/, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function matchAccepted(gotKeys, item) {
    const got = (gotKeys || []).map((k) => wordKey(k)).filter(Boolean);
    const gotJoin = got.join(" | ");
    const canon = sentenceText(item);
    const canonKey = wordKey(canon);
    for (const ans of acceptedList(item)) {
      const keys = keysOfAnswer(ans);
      if (keys.length && keys.join(" | ") === gotJoin) {
        return {
          ok: true,
          alt: wordKey(ans) !== canonKey,
          text: ans,
          canon: canon
        };
      }
    }
    return { ok: false, alt: false, text: "", canon: canon };
  }

  function banSet(item) {
    const raw = (item && (item.banDist || item.noDist || item.ban)) || [];
    const list = Array.isArray(raw) ? raw : [raw];
    const s = new Set();
    list.forEach((x) => {
      const text = (x && typeof x === "object") ? x.t : x;
      tokenParts(text).forEach((p) => s.add(p));
      const k = wordKey(text);
      if (k) s.add(k);
    });
    return s;
  }

  function significantGlossTokens(gloss) {
    return deTokens(String(gloss || "").replace(/\//g, " ")).filter((w) => {
      if (!w) return false;
      if (SHORT_SIGNIFICANT.has(w)) return true;
      if (GLOSS_STOP.has(w)) return false;
      return w.length >= 3;
    });
  }

  function mapHits(de, targetToken) {
    const deWords = deTokens(de);
    const deSet = new Set(deWords);
    const hay = " " + deWords.join(" ") + " ";
    const parts = tokenParts(targetToken);
    const hits = [];
    Object.keys(DE_TO_TARGET).forEach((g) => {
      if (!deSet.has(g)) return;
      const targets = DE_TO_TARGET[g];
      targets.forEach((tg) => {
        const tk = wordKey(tg);
        if (parts.indexOf(tk) >= 0 || parts.join(" ") === tk) {
          hits.push({ cue: g, token: tk });
        }
      });
    });
    DE_PHRASES.forEach((pair) => {
      const phrase = pair[0];
      const targets = pair[1];
      const ptoks = phrase.split(" ");
      let found = false;
      if (ptoks.length === 1) found = deSet.has(ptoks[0]);
      else found = hay.indexOf(" " + ptoks.join(" ") + " ") >= 0;
      if (!found) return;
      targets.forEach((tg) => {
        const tk = wordKey(tg);
        if (parts.indexOf(tk) >= 0 || parts.join(" ") === tk) {
          hits.push({ cue: phrase, token: tk });
        }
      });
    });
    return hits;
  }

  function glossLeaks(de, gloss) {
    if (!gloss || !de) return [];
    const deSet = new Set(deTokens(de));
    const hits = [];
    significantGlossTokens(gloss).forEach((w) => {
      if (deSet.has(w)) hits.push({ cue: w, token: wordKey(gloss), via: "gloss" });
    });
    return hits;
  }

  function meaningLeaks(de, targetToken, gloss) {
    const a = mapHits(de, targetToken);
    const b = glossLeaks(de, gloss);
    return a.concat(b);
  }

  function decoyAllowed(de, token, gloss, solKeys, item) {
    const parts = tokenParts(token);
    const k = wordKey(token);
    if (!k) return false;
    const sol = solKeys || new Set();
    if (sol.has(k) || parts.every((p) => sol.has(p))) return false;
    // If this token is part of the solution, it is not a decoy.
    if (sol.has(k) || parts.some((p) => sol.has(p) && parts.length === 1)) return false;
    const ban = banSet(item);
    if (ban.has(k) || parts.some((p) => ban.has(p))) return false;
    if (meaningLeaks(de, token, gloss).length) return false;
    return true;
  }

  function isSolutionToken(token, solKeys) {
    const k = wordKey(token);
    if (!k) return true;
    if (solKeys.has(k)) return true;
    const parts = tokenParts(token);
    return parts.length > 0 && parts.every((p) => solKeys.has(p));
  }

  function shouldDropDecoy(de, token, gloss, solKeys, item) {
    const k = wordKey(token);
    if (!k) return true;
    if (isSolutionToken(token, solKeys || new Set())) return false;
    const ban = banSet(item);
    if (ban.has(k) || tokenParts(token).some((p) => ban.has(p))) return true;
    return meaningLeaks(de, token, gloss).length > 0;
  }

  const api = {
    wordKey, deTokens, tokenizePhrase, tokenParts, expandedKeys,
    sentenceText, germanText, acceptedList, keysOfAnswer, matchAccepted,
    banSet, meaningLeaks, glossLeaks, mapHits, shouldDropDecoy, decoyAllowed,
    isSolutionToken, significantGlossTokens, DE_TO_TARGET, DE_PHRASES
  };

  if (typeof window !== "undefined") window.SATZBAU_ITEM_RULES = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.SATZBAU_ITEM_RULES = api;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
