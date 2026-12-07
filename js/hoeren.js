/* Satzbau-Spiel V2.0 – „Hören unterwegs“: Auswahl → eine durchgehende Spur (WAV im <audio>),
   Media Session (Sperrbildschirm/Kopfhörer), MP3-Download (lame.min.js, LGPL, nur bei Bedarf geladen).
   Reihenfolge je Satz: Ausgangssprache → Ziel langsam → Pause (Nachsprechen) → Ziel normal. */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const A = () => window.__satzbau;
  const ML = () => window.ML;
  const HI = () => window.HOEREN_ITEMS;
  const T = (s) => (window.I18N ? window.I18N.t(s) : s);
  const F = (tpl, vars) => T(tpl).replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] != null ? vars[k] : m));
  const SR = 22050;
  const MAX_ITEMS = 100;
  const MAX_SEC = 40 * 60; // Speicher auf dem iPhone schonen: höchstens ca. 40 min je Spur
  const SET_KEY = "easytalk_hoeren_set_v1";
  const TABS = [["thema", "Themen", "📘"], ["szene", "Szenen", "🎬"], ["frage", "Fragen", "❓"], ["wort", "Wörter", "🔤"], ["schwach", "Schwach", "💪"]];
  const MAX_WORDS = 150;
  const PAUSES = [["auto", "Auto"], ["2", "2 s"], ["4", "4 s"], ["6", "6 s"]];

  /* ---------- Speicher ---------- */
  const load = (k, d) => { try { return Object.assign({}, d, JSON.parse(localStorage.getItem(k) || "{}")); } catch (e) { return Object.assign({}, d); } };
  let set = load(SET_KEY, { pause: "auto", reps: 1, loop: false });
  const selKey = () => (ML() ? ML().storeKey("easytalk_hoeren_v1") : "easytalk_hoeren_v1");
  let sel = { tab: "thema", ids: [] };
  function loadSel() { sel = load(selKey(), { tab: "thema", ids: [] }); }
  function saveSel() { try { localStorage.setItem(selKey(), JSON.stringify(sel)); } catch (e) {} }
  function saveSet() { try { localStorage.setItem(SET_KEY, JSON.stringify(set)); } catch (e) {} }

  /* ---------- Daten ---------- */
  let groups = [], gpair = "";
  function pair() { const m = ML(); return m ? { src: m.src, tgt: m.tgt } : { src: "de", tgt: "vi" }; }
  function ui() { return (window.I18N && window.I18N.ui) || pair().src; }
  function refresh() {
    const p = pair(), k = p.src + "-" + p.tgt + "|" + ui();
    if (k !== gpair) { groups = HI().groupsFor(p, ui()); gpair = k; loadSel(); }
    if (sel.tab === "wort" && !groups.some((g) => g.kind === "wort")) { sel.tab = "thema"; sel.ids = []; }
  }
  function tabsAvail() { return TABS.filter((t) => t[0] !== "wort" || groups.some((g) => g.kind === "wort")); }
  function weakWordGroup() {
    const api = window.W500API; if (!api || !groups.some((g) => g.kind === "wort")) return null;
    const nrs = api.weakNrs(); if (!nrs.length) return null;
    const map = {}; groups.filter((g) => g.kind === "wort").forEach((g) => g.items.forEach((it) => { map[it.w5] = it; }));
    const items = nrs.map((n) => map[n]).filter(Boolean);
    return items.length ? { kind: "wort", id: "w5weak", emoji: "💪", title: T("Wörter (schwach)"), sub: "", items } : null;
  }
  const isWordItems = (items) => items.length > 0 && items.every((it) => it.w5);
  function weakIds() {
    const fw = window.FRAGEWORT; if (!fw || !fw.state) return [];
    const w = fw.state.words || {};
    return Object.keys(w).filter((id) => { const x = w[id] || {}; return (x.box || 0) <= 1 && (x.seen || (x.ok || 0) + (x.bad || 0) > 0); });
  }
  function tabGroups(tab) {
    if (tab === "schwach") {
      const wk = weakIds(); const l = groups.filter((g) => g.kind === "frage" && wk.indexOf(g.id) >= 0);
      const ww = weakWordGroup(); if (ww) l.push(ww);
      return l;
    }
    return groups.filter((g) => g.kind === tab);
  }
  function selectedItems() {
    const gs = tabGroups(sel.tab).filter((g) => sel.ids.indexOf(g.id) >= 0);
    const out = [], seen = {};
    gs.forEach((g) => g.items.forEach((it) => { if (!seen[it.id]) { seen[it.id] = 1; out.push(Object.assign({ g: g.title }, it)); } }));
    return out;
  }
  function capItems(items) {
    const out = [];
    const max = isWordItems(items) ? MAX_WORDS : MAX_ITEMS;
    for (const it of items) { if (out.length >= max || (out.length && estimate(out.concat([it])) > MAX_SEC)) break; out.push(it); }
    return out;
  }
  function selTitle() {
    const gs = tabGroups(sel.tab).filter((g) => sel.ids.indexOf(g.id) >= 0);
    if (!gs.length) return "";
    if (sel.tab === "schwach") return T("Schwache Wörter");
    return gs.length === 1 ? gs[0].title : gs[0].title + " +" + (gs.length - 1);
  }
  // grobe Dauer-Schätzung (Sekunden) vor dem Bau
  function estimate(items) {
    let s = 1.4;
    items.forEach((it) => {
      const sl = 0.6 + it.t.length * 0.11, nl = 0.5 + it.t.length * 0.075, so = 0.6 + it.s.length * 0.065;
      const pause = set.pause === "auto" ? Math.max(2, sl * 1.2) : Number(set.pause);
      if (it.noSlow) { s += so + 0.7 + set.reps * (pause + nl + 0.8) + 0.8; return; }
      s += so + 0.7 + set.reps * (sl + pause + nl + 0.8) + 0.8;
    });
    return s;
  }
  const mmss = (s) => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };

  /* ---------- Bildschirm ---------- */
  let view = "auswahl";
  function root() { return $("#screen-hoeren"); }
  function ensureIndex() {
    if (window.HOEREN_AUDIO) return Promise.resolve();
    return new Promise((res) => { const s = document.createElement("script"); s.src = "js/hoeren_index.js?v=43"; s.onload = res; s.onerror = res; document.head.appendChild(s); });
  }
  function open() { return ensureIndex().then(open2); }
  function open2() {
    refresh(); view = player.track && player.key === trackKey() ? "player" : "auswahl";
    render(); A().show("hoeren");
  }
  function back() {
    stop();
    if (view === "player") { view = "auswahl"; render(); return; }
    if (window.HOME) window.HOME.go("home"); else A().renderStart();
  }
  function head(sub, title) {
    return `<div class="topbar hr-head">
      <button class="icon-btn" id="hr-back" aria-label="Zurück">${A().iconBack ? A().iconBack() : "←"}</button>
      <div class="game-meta"><div class="where">${esc(sub)}</div><h2>${esc(title)}</h2></div>
      <span class="hr-pair" data-noi18n>${A().flagSVGs ? A().flagSVGs() : ""}</span>
    </div>`;
  }
  function render() {
    refresh();
    const r = root(); if (!r) return;
    r.innerHTML = view === "player" ? renderPlayer() : renderPick();
    wire();
    if (window.I18N && window.I18N.sync) window.I18N.sync();
    if (view === "player") paint(true);
    const fitTiles = () => {
      const A = window.__satzbau;
      if (!A || !A.fitNoSplitRoot) return;
      // Player: fit() in paint() hält Text in der Box und verhindert Worttrennung
      if (view !== "player") A.fitNoSplitRoot(r, ".hr-ttl, .hr-tab span:last-child");
    };
    requestAnimationFrame(() => { fitTiles(); requestAnimationFrame(fitTiles); });
  }
  function renderPick() {
    const p = pair();
    const tabs = tabsAvail().map(([id, label, ico]) => `<button type="button" class="hr-tab${sel.tab === id ? " on" : ""}" data-tab="${id}"><span class="ico">${ico}</span><span>${esc(label)}</span></button>`).join("");
    const gs = tabGroups(sel.tab);
    const hasWords = groups.some((g) => g.kind === "wort");
    let cards;
    if (!gs.length) cards = `<div class="hr-empty">${sel.tab === "schwach" ? (hasWords ? "Noch keine schwachen Wörter. Übe zuerst ein paar Fragewörter oder Wörter (Zuordnen, Memory) – falsche Antworten erscheinen dann hier." : "Noch keine schwachen Wörter. Übe zuerst ein paar Fragewörter – Wörter in Box 0–1 erscheinen dann hier.") : "Für dieses Sprachpaar gibt es hier noch nichts."}</div>`;
    else cards = gs.map((g) => {
      const on = sel.ids.indexOf(g.id) >= 0;
      const isWord = g.kind === "frage";
      return `<button type="button" class="hr-card${on ? " on" : ""}" data-g="${esc(g.id)}" aria-pressed="${on}">
        <span class="hr-check">${on ? "✓" : ""}</span>
        <span class="hr-emo">${g.emoji}</span>
        <span class="hr-ttl${!isWord && Math.max.apply(null, String(g.title).split(/\s+/).map((w) => w.length)) > 9 ? " long" : ""}"${isWord ? ` lang="${p.tgt}"` : ""}>${esc(g.title)}</span>
        ${isWord && g.tr ? `<span class="hr-tr" lang="${p.tgt}-Latn" data-noi18n>${esc(g.tr)}</span>` : ""}
        ${g.sub ? `<span class="hr-sub"${isWord ? ` lang="${p.src}"` : g.kind === "szene" ? ` lang="${p.tgt}"` : ""}>${esc(g.sub)}</span>` : ""}
        <span class="hr-n">${g.kind === "wort" ? g.items.length + " Wörter" : g.items.length === 1 ? "1 Satz" : g.items.length + " Sätze"}</span>
      </button>`;
    }).join("");
    const items = selectedItems();
    const capped = capItems(items);
    const n = capped.length;
    const wordsOnly = isWordItems(items);
    const est = estimate(capped);
    const seg = (name, opts, cur) => opts.map(([v, l]) => `<button type="button" class="${String(cur) === String(v) ? "on" : ""}" data-${name}="${v}">${esc(l)}</button>`).join("");
    return `${head("easy Talk", "Unterwegs hören")}
      <div class="hr-body">
        <p class="hr-lead" data-noi18n>${esc(T(sel.tab === "wort" ? (p.tgt === "vi" ? "Je Wort: {S} → {T} langsam → Pause zum Nachsprechen → normal." : "Je Wort: {S} → Pause zum Antworten → {T}.") : "Je Satz: {S} → {T} langsam → Pause zum Nachsprechen → normal.").replace("{S}", ML() ? ML().langName(p.src, ui()) : "Deutsch").replace("{T}", ML() ? ML().langName(p.tgt, ui()) : "Vietnamesisch"))}</p>
        <div class="hr-tabs" role="tablist" style="--n:${tabsAvail().length}">${tabs}</div>
        <div class="hr-tools">
          <button type="button" class="btn btn-ghost hr-all" id="hr-all">${gs.length && gs.every((g) => sel.ids.indexOf(g.id) >= 0) ? "Keine" : "Alle wählen"}</button>
        </div>
        <div class="hr-grid${sel.tab === "frage" || sel.tab === "schwach" ? " words" : ""}">${cards}</div>
        <div class="panel hr-set">
          <div class="hr-set-row"><div class="section-label">Pause zum Nachsprechen</div><div class="seg" id="hr-pause">${seg("pause", PAUSES, set.pause)}</div></div>
          <div class="hr-set-row"><div class="section-label">Wiederholungen</div><div class="seg" id="hr-reps">${seg("reps", [[1, "1×"], [2, "2×"], [3, "3×"]], set.reps)}</div></div>
          <div class="hr-set-row"><div class="section-label">Schleife</div><div class="seg" id="hr-loop">${seg("loop", [["0", "Aus"], ["1", "An"]], set.loop ? "1" : "0")}</div></div>
        </div>
      </div>
      <div class="hr-bar">
        <div class="hr-sum">${n ? F(wordsOnly ? "{n} Wörter · ca. {m} min" : "{n} Sätze · ca. {m} min", { n, m: Math.max(1, Math.round(est / 60)) }) : "Wähle oben, was du hören willst."}${items.length > n ? `<small>${F(wordsOnly ? "Spur auf {n} Wörter begrenzt" : "Spur auf {n} Sätze begrenzt", { n })}</small>` : ""}</div>
        <div class="hr-bar-btns">
          <button type="button" class="btn btn-ghost hr-dl" id="hr-dl"${n ? "" : " disabled"}>⬇ MP3</button>
          <button type="button" class="btn btn-cta hr-play" id="hr-go"${n ? "" : " disabled"}>▶ Abspielen</button>
        </div>
      </div>`;
  }
  function renderPlayer() {
    const p = pair();
    return `${head(player.title || "Hören unterwegs", "Player")}
      <div class="hr-body hr-pbody">
        <div class="hr-steps" id="hr-steps">${(player.items[0] && player.items[0].noSlow)
          ? `<span data-ph="src" data-noi18n>1 · ${esc(ML() ? ML().langName(p.src, ui()) : "Vietnamesisch")}</span><span data-ph="pause">2 · Sprechen</span><span data-ph="normal" data-noi18n>3 · ${esc(ML() ? ML().langName(p.tgt, ui()) : "Deutsch")}</span>`
          : `<span data-ph="src" data-noi18n>1 · ${esc(ML() ? ML().langName(p.src, ui()) : "Deutsch")}</span><span data-ph="slow">2 · Langsam</span><span data-ph="pause">3 · Sprechen</span><span data-ph="normal">4 · Normal</span>`}
        </div>
        <div class="hr-now" id="hr-now">
          <div class="hr-src" id="hr-src" lang="${p.src}"></div>
          <div class="hr-tgt" id="hr-tgt" lang="${p.tgt}"></div>
          <div class="hr-ptr" id="hr-ptr" lang="${p.tgt}-Latn" data-noi18n></div>
          <div class="hr-lit" id="hr-lit"></div>
        </div>
        <div class="hr-prog">
          <div class="hr-count" id="hr-count"></div>
          <input type="range" id="hr-seek" min="0" max="1000" value="0" aria-label="Position">
          <div class="hr-times"><span id="hr-cur">0:00</span><span id="hr-dur">${mmss(player.dur || 0)}</span></div>
        </div>
      </div>
      <div class="hr-bar hr-ctl">
        <button type="button" class="icon-btn hr-c" id="hr-prev" aria-label="Vorheriger Satz">⏮</button>
        <button type="button" class="btn btn-cta hr-pp" id="hr-pp" aria-label="Abspielen/Pause">▶</button>
        <button type="button" class="icon-btn hr-c" id="hr-next" aria-label="Nächster Satz">⏭</button>
        <button type="button" class="icon-btn hr-c${set.loop ? " on" : ""}" id="hr-lp" aria-label="Schleife">🔁</button>
        <button type="button" class="icon-btn hr-c" id="hr-dl2" aria-label="MP3 herunterladen">⬇</button>
      </div>`;
  }
  function wire() {
    const r = root();
    const on = (id, fn) => { const el = $("#" + id, r); if (el) el.addEventListener("click", fn); };
    on("hr-back", back);
    $$(".hr-tab", r).forEach((b) => b.addEventListener("click", () => { sel.tab = b.dataset.tab; sel.ids = []; saveSel(); render(); }));
    $$(".hr-card", r).forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.g, i = sel.ids.indexOf(id);
      if (i >= 0) sel.ids.splice(i, 1); else sel.ids.push(id);
      saveSel(); render();
    }));
    on("hr-all", () => { const gs = tabGroups(sel.tab); sel.ids = gs.every((g) => sel.ids.indexOf(g.id) >= 0) ? [] : gs.map((g) => g.id); saveSel(); render(); });
    $$("[data-pause]", r).forEach((b) => b.addEventListener("click", () => { set.pause = b.dataset.pause; saveSet(); render(); }));
    $$("[data-reps]", r).forEach((b) => b.addEventListener("click", () => { set.reps = Number(b.dataset.reps); saveSet(); render(); }));
    $$("[data-loop]", r).forEach((b) => b.addEventListener("click", () => { set.loop = b.dataset.loop === "1"; saveSet(); if (player.audio) player.audio.loop = set.loop; render(); }));
    on("hr-go", () => startTrack(true));
    on("hr-dl", () => download());
    on("hr-dl2", () => download());
    on("hr-pp", () => { const a = player.audio; if (!a) return; if (a.paused) a.play().catch(() => {}); else a.pause(); });
    on("hr-prev", () => jump(-1));
    on("hr-next", () => jump(1));
    on("hr-lp", () => { set.loop = !set.loop; saveSet(); if (player.audio) player.audio.loop = set.loop; const b = $("#hr-lp"); if (b) b.classList.toggle("on", set.loop); });
    const sk = $("#hr-seek", r);
    if (sk) sk.addEventListener("input", () => { const a = player.audio; if (a && player.dur) a.currentTime = (Number(sk.value) / 1000) * player.dur; });
  }

  /* ---------- Spur bauen ---------- */
  const player = { audio: null, url: "", track: null, segs: [], items: [], dur: 0, key: "", title: "", building: false, lastItem: -1, mp3: null };
  const cache = new Map();
  function trackKey() { return [gpair, sel.tab, sel.ids.join(","), set.pause, set.reps, sel.ids.indexOf("w5weak") >= 0 && window.W500API ? window.W500API.weakNrs().join(".") : ""].join("|"); }
  function ctx() { const C = window.OfflineAudioContext || window.webkitOfflineAudioContext; return new C(1, SR, SR); }
  function decode(url) {
    if (cache.has(url)) return cache.get(url);
    const pr = fetch(url).then((r) => { if (!r.ok) throw new Error("HTTP " + r.status + " " + url); return r.arrayBuffer(); })
      .then((buf) => new Promise((res, rej) => { const c = ctx(); const p = c.decodeAudioData(buf, res, rej); if (p && p.then) p.then(res, rej); }))
      .then((ab) => prep(ab.getChannelData(0)));
    cache.set(url, pr);
    pr.catch(() => cache.delete(url));
    return pr;
  }
  // Pegel angleichen (Ziel −20 dBFS RMS auf Sprachanteil, Spitze ≤ −1,5 dBFS) + 8-ms-Blenden
  function prep(src) {
    const x = new Float32Array(src);
    let sum = 0, cnt = 0, peak = 0;
    const blk = 441;
    for (let i = 0; i < x.length; i += blk) {
      let s = 0, n = 0; for (let j = i; j < Math.min(i + blk, x.length); j++) { s += x[j] * x[j]; n++; }
      const r = Math.sqrt(s / n); if (r > 0.01) { sum += s; cnt += n; }
    }
    for (let i = 0; i < x.length; i++) { const a = Math.abs(x[i]); if (a > peak) peak = a; }
    const rms = cnt ? Math.sqrt(sum / cnt) : 0.1;
    let g = 0.1 / Math.max(rms, 1e-4);
    if (peak * g > 0.84) g = 0.84 / peak;
    const f = Math.min(Math.round(SR * 0.008), Math.floor(x.length / 2));
    for (let i = 0; i < x.length; i++) {
      let v = x[i] * g;
      if (i < f) v *= i / f; else if (i >= x.length - f) v *= (x.length - 1 - i) / f;
      x[i] = v;
    }
    return x;
  }
  async function build(items, onProg) {
    const p = pair();
    const plan = items.map((it) => ({ it, au: HI().audioFor(it, p) }));
    const urls = [];
    plan.forEach((x) => [x.au.sn, x.au.ts, x.au.tn].forEach((u) => { if (u && urls.indexOf(u) < 0) urls.push(u); }));
    let done = 0;
    const clips = {};
    const BATCH = 6;
    for (let i = 0; i < urls.length; i += BATCH) {
      await Promise.all(urls.slice(i, i + BATCH).map((u) => decode(u).then((c) => { clips[u] = c; }, () => { clips[u] = null; }).then(() => { done++; onProg && onProg(done / urls.length); })));
    }
    const S = (sec) => Math.round(sec * SR);
    const parts = []; const segs = [];
    let pos = S(0.5);
    const addClip = (c, i, ph) => { if (!c) return false; parts.push([pos, c]); segs.push({ i, ph, a: pos / SR, b: (pos + c.length) / SR }); pos += c.length; return true; };
    const gap = (sec, i, ph) => { if (ph) segs.push({ i, ph, gap: true, a: pos / SR, b: (pos + S(sec)) / SR }); pos += S(sec); };
    const missing = [];
    plan.forEach((x, i) => {
      const cs = clips[x.au.sn], sl = x.it.noSlow ? null : (clips[x.au.ts] || clips[x.au.tn]), nm = clips[x.au.tn] || clips[x.au.ts];
      if (!cs) missing.push(x.it.id + ":src"); if (!clips[x.au.ts] && !x.it.noSlow) missing.push(x.it.id + ":slow"); if (!clips[x.au.tn]) missing.push(x.it.id + ":normal");
      segs.push({ i, ph: "start", a: pos / SR, b: pos / SR });
      if (addClip(cs, i, "src")) gap(0.7, i, "src");
      for (let r = 0; r < set.reps; r++) {
        if (sl) {
          addClip(sl, i, "slow");
          const ps = set.pause === "auto" ? Math.max(2, (sl.length / SR) * 1.2) : Number(set.pause);
          gap(ps, i, "pause");
        } else if (x.it.noSlow && nm) {
          // kein „langsam“-Clip (z. B. Zielwort Deutsch): Ausgangswort → Pause zum Antworten → Zielwort
          const ps = set.pause === "auto" ? Math.max(2, (nm.length / SR) * 1.2) : Number(set.pause);
          gap(ps, i, "pause");
        }
        if (nm) addClip(nm, i, "normal");
        gap(r < set.reps - 1 ? 0.9 : 0.6, i, r < set.reps - 1 ? "pause" : "normal");
      }
      gap(0.9);
    });
    pos += S(0.8);
    const out = new Float32Array(pos);
    parts.forEach(([at, c]) => out.set(c, at));
    return { pcm: out, segs, dur: pos / SR, missing };
  }
  function wav(pcm) {
    const n = pcm.length, buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); w(8, "WAVE"); w(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, SR, true); v.setUint32(28, SR * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, n * 2, true);
    for (let i = 0, o = 44; i < n; i++, o += 2) { const s = Math.max(-1, Math.min(1, pcm[i])); v.setInt16(o, s < 0 ? s * 0x8000 : s * 0x7fff, true); }
    return new Blob([buf], { type: "audio/wav" });
  }
  function busy(on, txt) {
    let el = $("#hr-busy");
    if (!on) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement("div"); el.id = "hr-busy"; el.className = "hr-busy"; document.body.appendChild(el); }
    el.innerHTML = `<div class="hr-busy-card"><div class="hr-spin"></div><p>${esc(txt)}</p></div>`;
    if (window.I18N && window.I18N.sync) window.I18N.sync();
  }
  async function ensureTrack() {
    const k = trackKey();
    if (player.track && player.key === k) return true;
    if (player.building) return false;
    const items = capItems(selectedItems());
    if (!items.length) return false;
    player.building = true;
    try {
      busy(true, T("Spur wird gebaut …"));
      const t = await build(items, (f) => { const el = $("#hr-busy p"); if (el) el.textContent = T("Spur wird gebaut …") + " " + Math.round(f * 100) + " %"; });
      stop();
      player.track = t; player.segs = t.segs; player.items = items; player.dur = t.dur; player.key = k; player.title = selTitle(); player.mp3 = null; player.lastItem = -1;
      if (player.url) URL.revokeObjectURL(player.url);
      player.url = URL.createObjectURL(wav(t.pcm));
      const a = player.audio || (player.audio = new Audio());
      a.preload = "auto"; a.src = player.url; a.loop = !!set.loop;
      a.ontimeupdate = () => paint(false);
      a.onplay = () => { armWatch(a); paint(true); ms("playing"); };
      a.onpause = () => { clearWatch(); paint(true); ms("paused"); };
      a.onended = () => { clearWatch(); clearKick(); paint(true); };
      a.onerror = () => { clearWatch(); try { if (a.currentTime < (player.dur || 0) - 0.3) a.currentTime = Math.min(player.dur || a.duration || 0, a.currentTime + 0.2); a.play().catch(() => {}); } catch (e) {} paint(true); };
      mediaSession();
      return true;
    } finally { player.building = false; busy(false); }
  }
  function clearWatch() { if (player.watch) { clearInterval(player.watch); player.watch = null; } }
  function clearKick() {
    if (player.kickT) { clearTimeout(player.kickT); player.kickT = null; }
    if (player.retryT) { clearTimeout(player.retryT); player.retryT = null; }
  }
  function armWatch(a) {
    clearWatch();
    player._lastT = -1; player._stuck = 0;
    player.watch = setInterval(() => {
      if (!a || a.paused || a.ended) { clearWatch(); return; }
      const t = a.currentTime || 0;
      if (Math.abs(t - player._lastT) < 0.01) {
        player._stuck += 1;
        if (player._stuck >= 4) {
          const dur = player.dur || a.duration || 0;
          if (t >= dur - 0.25) { try { a.pause(); } catch (e) {} paint(true); clearWatch(); }
          else { try { a.currentTime = t + 0.2; a.play().catch(() => {}); } catch (e) {} }
          player._stuck = 0;
        }
      } else player._stuck = 0;
      player._lastT = t;
    }, 500);
  }
  async function startTrack(play) {
    if (!(await ensureTrack())) return;
    view = "player"; render();
    if (play && player.audio) {
      const a = player.audio;
      clearKick();
      armWatch(a);
      const p = a.play();
      if (p && p.then) p.catch(() => {
        player.retryT = setTimeout(() => { player.retryT = null; if (view === "player" && a.paused && !a.ended) a.play().catch(() => {}); }, 250);
      });
      player.kickT = setTimeout(() => {
        player.kickT = null;
        if (a.paused && view === "player" && !a.ended && (a.currentTime || 0) < 0.08) a.play().catch(() => {});
      }, 1500);
    }
  }
  function stop() { clearWatch(); clearKick(); if (player.audio) { try { player.audio.pause(); } catch (e) {} } }

  /* ---------- Anzeige + Steuerung ---------- */
  function segAt(t) {
    const s = player.segs; let best = null;
    for (let i = 0; i < s.length; i++) { if (s[i].ph === "start") continue; if (t >= s[i].a - 0.001) best = s[i]; else break; }
    return best || s.find((x) => x.ph !== "start") || null;
  }
  function itemStarts() { return player.segs.filter((s) => s.ph === "start").map((s) => s.a); }
  function jump(d) {
    const a = player.audio; if (!a) return;
    const st = itemStarts(), t = a.currentTime;
    let i = 0; for (let k = 0; k < st.length; k++) if (st[k] <= t + 0.05) i = k;
    if (d < 0 && t - st[i] > 2) d = 0;
    const j = Math.max(0, Math.min(st.length - 1, i + d));
    a.currentTime = st[j] + 0.001; paint(true);
  }
  function paint(force) {
    const a = player.audio; if (!a || view !== "player") return;
    const t = a.currentTime || 0, sg = segAt(t);
    const pp = $("#hr-pp"); if (pp) pp.textContent = a.paused ? "▶" : "⏸";
    const cur = $("#hr-cur"); if (cur) cur.textContent = mmss(t);
    const sk = $("#hr-seek"); if (sk && document.activeElement !== sk) sk.value = String(Math.round((t / (player.dur || 1)) * 1000));
    if (!sg) return;
    $$("#hr-steps [data-ph]").forEach((el) => el.classList.toggle("on", el.dataset.ph === sg.ph));
    const it = player.items[sg.i]; if (!it) return;
    // Nur Wörter VN→DE (noSlow): Zielwort (Deutsch) während der Antwort-Pause verbergen.
    // Andere Tabs behalten das bisherige Verhalten (Text von Anfang an sichtbar, Pause = Nachsprechen).
    const hideTgt = !!(it.w5 && it.noSlow && sg.ph !== "normal");
    if (sg.i !== player.lastItem || force || player.lastHide !== hideTgt) {
      player.lastItem = sg.i;
      player.lastHide = hideTgt;
      $("#hr-src").textContent = it.s; $("#hr-tgt").textContent = it.t;
      $("#hr-tgt").style.visibility = hideTgt ? "hidden" : "visible";
      $("#hr-tgt").setAttribute("aria-hidden", hideTgt ? "true" : "false");
      $("#hr-ptr").textContent = (!hideTgt && it.tr) ? it.tr : ""; $("#hr-ptr").hidden = hideTgt || !it.tr;
      const lit = $("#hr-lit"); lit.textContent = (!hideTgt && it.lit) ? T("wörtlich:") + " " + it.lit : ""; lit.hidden = hideTgt || !it.lit;
      $("#hr-count").textContent = F(it.w5 ? "Wort {i} von {n}" : "Satz {i} von {n}", { i: sg.i + 1, n: player.items.length });
      fit();
      mediaMeta(it, hideTgt);
    }
    if ("mediaSession" in navigator && navigator.mediaSession.setPositionState && player.dur) {
      try { navigator.mediaSession.setPositionState({ duration: player.dur, playbackRate: a.playbackRate || 1, position: Math.min(t, player.dur) }); } catch (e) {}
    }
  }
  // Große Schrift, die den Platz nutzt (V1.2-Regel), ohne abzuschneiden
  function fit() {
    const box = $("#hr-now"); if (!box) return;
    const tg = $("#hr-tgt"), sr = $("#hr-src");
    const isW = !!(player.items[Math.max(0, player.lastItem)] || {}).w5;
    let px = isW ? Math.min(box.clientWidth > 560 ? 150 : 104, Math.max(32, Math.round(box.clientWidth / 3.3)))
      : Math.min(box.clientWidth > 560 ? 96 : 66, Math.max(28, Math.round(box.clientWidth / 5.8)));
    const wordOk = (el, size) => {
      if (!el || !window.__satzbau || !window.__satzbau.fitNoSplitSize) return true;
      const t = el.textContent || "";
      const need = window.__satzbau.fitNoSplitSize(t, el.clientWidth, 0, "0", size, 11);
      return need >= size - 0.5;
    };
    const over = () => box.scrollHeight > box.clientHeight + 1 || tg.scrollWidth > tg.clientWidth + 1
      || sr.scrollWidth > sr.clientWidth + 1 || !wordOk(tg, px) || !wordOk(sr, Math.round(px * 0.62));
    tg.style.fontSize = px + "px"; sr.style.fontSize = Math.round(px * 0.62) + "px";
    while (px > 16 && over()) { px -= 2; tg.style.fontSize = px + "px"; sr.style.fontSize = Math.round(px * 0.62) + "px"; }
  }
  window.addEventListener("resize", () => { if (view === "player") fit(); });

  /* ---------- Media Session ---------- */
  function ms(state) { if ("mediaSession" in navigator) try { navigator.mediaSession.playbackState = state; } catch (e) {} }
  function mediaMeta(it, hideTgt) {
    if (!("mediaSession" in navigator) || !window.MediaMetadata) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: hideTgt ? "…" : it.t, artist: it.s, album: "easy Talk · " + T("Hören unterwegs") + (player.title ? " – " + player.title : ""),
        artwork: [96, 256, 512].map((s) => ({ src: new URL("assets/hoeren_art_" + s + ".png", location.href).href, sizes: s + "x" + s, type: "image/png" }))
      });
    } catch (e) {}
  }
  function mediaSession() {
    if (!("mediaSession" in navigator)) return;
    const a = player.audio, m = navigator.mediaSession;
    const h = (n, fn) => { try { m.setActionHandler(n, fn); } catch (e) {} };
    h("play", () => a.play().catch(() => {}));
    h("pause", () => a.pause());
    h("previoustrack", () => jump(-1));
    h("nexttrack", () => jump(1));
    h("seekbackward", (d) => { a.currentTime = Math.max(0, a.currentTime - ((d && d.seekOffset) || 10)); });
    h("seekforward", (d) => { a.currentTime = Math.min(player.dur, a.currentTime + ((d && d.seekOffset) || 10)); });
    h("seekto", (d) => { if (d && d.seekTime != null) a.currentTime = d.seekTime; });
    h("stop", () => { a.pause(); a.currentTime = 0; });
  }

  /* ---------- MP3 ---------- */
  function loadLame() {
    if (window.lamejs) return Promise.resolve();
    return new Promise((res, rej) => { const s = document.createElement("script"); s.src = "js/vendor/lame.min.js"; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  }
  async function mp3Blob(pcm, onProg) {
    await loadLame();
    const enc = new window.lamejs.Mp3Encoder(1, SR, 64);
    const n = pcm.length, CH = 1152 * 40, out = [];
    const i16 = new Int16Array(CH);
    for (let i = 0; i < n; i += CH) {
      const m = Math.min(CH, n - i);
      for (let j = 0; j < m; j++) { const s = Math.max(-1, Math.min(1, pcm[i + j])); i16[j] = s < 0 ? s * 0x8000 : s * 0x7fff; }
      const b = enc.encodeBuffer(m === CH ? i16 : i16.subarray(0, m)); if (b.length) out.push(new Uint8Array(b));
      if ((i / CH) % 20 === 0) { onProg && onProg(i / n); await new Promise((r) => setTimeout(r, 0)); }
    }
    const e = enc.flush(); if (e.length) out.push(new Uint8Array(e));
    return new Blob(out, { type: "audio/mpeg" });
  }
  function fileName() {
    const p = pair();
    const tab = { thema: "Themen", szene: "Szenen", frage: "Fragen", wort: "Woerter", schwach: "Schwach" }[sel.tab] || "Auswahl";
    const t = (tab + "-" + sel.ids.slice(0, 3).map((x) => x.replace(/^wf/, "datei")).join("-") + (sel.ids.length > 3 ? "-plus" + (sel.ids.length - 3) : "")).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "auswahl";
    return "easyTalk_" + p.src.toUpperCase() + "-" + p.tgt.toUpperCase() + "_" + t + ".mp3";
  }
  async function download() {
    if (!(await ensureTrack())) return;
    try {
      if (!player.mp3) {
        busy(true, T("MP3 wird erstellt …"));
        player.mp3 = await mp3Blob(player.track.pcm, (f) => { const el = $("#hr-busy p"); if (el) el.textContent = T("MP3 wird erstellt …") + " " + Math.round(f * 100) + " %"; });
      }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(player.mp3); a.download = fileName(); document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
    } catch (e) { A().toast(T("MP3 konnte nicht erstellt werden.")); }
    finally { busy(false); }
  }

  if (window.ML) window.ML.onChange(() => { gpair = ""; if (root() && root().classList.contains("on")) render(); });
  window.HOEREN = { open, render, back, get player() { return player; }, get sel() { return sel; }, get set() { return set; },
    groups: () => (refresh(), groups), tabGroups, selectedItems, ensureTrack, build, wav, mp3Blob, fileName, jump, weakIds,
    _select(tab, ids) { refresh(); sel = { tab, ids: ids.slice() }; saveSel(); if (root().classList.contains("on")) render(); } };
})();
