/* Satzbau-Spiel V1.9 – Wort-für-Wort-Spiegel für neue Sprachpaare (Stufe 3).
   Schlüssel: "sz:<id>:q|a", "q:<cid>", "s:<id>", "p:<id>". Felder: "<lang>" (gilt gegenüber allen
   Partnersprachen) oder "<lang>@<partner>" (nur gegenüber dieser Sprache, z. B. "de@th").
   DE→VN (alte Daten) bleibt unverändert – diese Paare lesen ml_mirror.js nicht. */
window.ML_MIRROR = {
  // Thai hat kein „auf mich“ → Prompt ohne „mich“, wie von Robert vorgeschlagen
  "sz:gr10:q": { "de@th": "Kannst du fünf Minuten warten?", "en@th": "Can you wait five minutes?", "es@th": "¿Puedes esperar cinco minutos?", "vi@th": "Anh đợi năm phút được không?" },
  // ไปส่ง… ohne „mich“
  "sz:gr2:a": { "de@th": "Fahr zu diesem Hotel, ja?", "en@th": "Drive to this hotel, okay?", "es@th": "Ve a este hotel, ¿sí?", "vi@th": "Anh đi đến khách sạn này nhé." },
  // „erst/gerade“ wie mới / เพิ่ง / just / recién
  "sz:mk7:a": { de: "Frisch, erst heute Morgen gepflückt." },
  // „schon“ wie ya / rồi / แล้ว
  "sz:gr1:a": { de: "Ich bin schon da, ich stehe am Tor." },
  // „kann“ wie được / ได้ / can / puede
  "sz:az7:a": { de: "Ja, Doktor Minh kann Englisch sprechen." },
  // „sehr“ wie quá / จัง / really / muy
  "sz:sm5:q": { de: "Du sprichst sehr gut Vietnamesisch!" },
  // kein „mein“ (TH/VI ohne Possessiv)
  "sz:uk8:q": { de: "Kann ich das Gepäck hier lassen?" },
  // Thai หวานน้อย = „wenig süß“, ohne „nur“
  "s:cafe-e4": { "de@th": "Wenig süß.", "en@th": "Less sweet.", "es@th": "Poco dulce.", "vi@th": "Ít ngọt." },
  "s:cafe-h5": { "de@th": "Was kostet dieser Kaffee? Wenig süß.", "en@th": "How much is this coffee? Less sweet.", "es@th": "¿Cuánto cuesta este café? Poco dulce.", "vi@th": "Cà phê này bao nhiêu tiền? Ít ngọt." },
  // „Zum Mitnehmen.“ wie To go / Para llevar / เอากลับบ้าน; gegenüber VN bleibt „Gib mir …“ = „Cho tôi …“
  "s:cafe-e5": { de: "Zum Mitnehmen.", "de@vi": "Gib mir zum Mitnehmen.", vi: "Mang về.", "vi@de": "Cho tôi mang về." }
};
