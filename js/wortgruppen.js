/* easy Talk – Wortgruppen-Trainer (?v=54): Zählwörter, Zeitwörter, Anrede.
   Gleiches Muster wie der Fragewörter-Trainer: Auswahl → Lernkarten → Übung (Lückentext).
   Inhalte kommen aus js/wortgruppen_data.js; der Fragewörter-Trainer bleibt unverändert. */
(function () {
  "use strict";
  const LANGS = ["de", "vi", "th", "es", "en"];
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const D = () => window.WORTGRUPPEN_DATA;
  const src = () => { const s = window.ML && window.ML.src; return LANGS.indexOf(s) >= 0 ? s : "de"; };
  const tgt = () => { const s = window.ML && window.ML.tgt; return LANGS.indexOf(s) >= 0 ? s : "vi"; };
  const ui = () => { const s = window.I18N && window.I18N.ui; return LANGS.indexOf(s) >= 0 ? s : src(); };
  const U = (k) => { const o = D().ui[k]; return o ? (o[ui()] || o.de) : k; };
  const M = (o) => (o ? (o[src()] || o.de || "") : "");
  const api = () => window.__satzbau;
  const VST = (k) => (window.VOKABEL_STUFEN && window.VOKABEL_STUFEN.t ? window.VOKABEL_STUFEN.t(k) : k);
  const gear = () => (api() && api().iconGear ? api().iconGear() : "⚙️");
  const CAT = { cur: null };
  let sel = {};
  let mode = "lernen";
  let S = null;
  let player = null;

  function items(cat) { const c = D().cats[cat]; return (c && c.items[tgt()]) || []; }
  function selKey(cat) { return cat + "|" + tgt(); }
  function getSel(cat) {
    const k = selKey(cat), all = items(cat).map((x) => x.id);
    if (!sel[k]) { try { const raw = localStorage.getItem("easytalk_wg_" + k); if (raw) sel[k] = JSON.parse(raw).filter((id) => all.indexOf(id) >= 0); } catch (e) {} }
    if (!sel[k]) sel[k] = all.slice();
    return sel[k];
  }
  function saveSel(cat) { try { localStorage.setItem("easytalk_wg_" + selKey(cat), JSON.stringify(sel[selKey(cat)])); } catch (e) {} }

  function audioUrl(cat, lang, id, part) { return "audio/wg/" + lang + "/wg-" + cat + "-" + lang + "-" + id + "-" + part + ".mp3"; }
  function play(url) {
    try { if (!player) { player = new Audio(); player.setAttribute("playsinline", "true"); } player.pause(); player.src = url; const p = player.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
  }
  function sayBtn(cat, id, part) {
    return `<button type="button" class="fw-say" data-wg-say="${esc(audioUrl(cat, tgt(), id, part))}" aria-label="${esc(U("listen"))}" title="${esc(U("listen"))}">🔊</button>`;
  }
  function bindSay(root) {
    root.querySelectorAll("[data-wg-say]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); play(b.dataset.wgSay); }));
  }
  function head(kicker, title, backId) {
    return `<div class="topbar hm-subhead">
      <button class="icon-btn" id="${backId}" aria-label="Zurück" title="Zurück">←</button>
      <div class="game-meta"><div class="where" data-noi18n>${esc(kicker)}</div><h2 data-noi18n>${esc(title)}</h2></div>
      <button class="icon-btn btn-settings" id="btn-settings" aria-label="Einstellungen" title="Einstellungen">${gear()}</button>
    </div>`;
  }
  function bindGear(root) { const g = $("#btn-settings", root); if (g) g.addEventListener("click", () => api().renderSettings()); }
  function goMenu() { if (window.HOME) window.HOME.go("wort"); else renderMenu(); }

  /* ---------- Wortgruppen-Untermenü ---------- */
  function renderMenu() {
    const root = $("#screen-start");
    const tile = (attr, ico, title, sub, cls) => `<button type="button" class="hm-tile${cls ? " " + cls : ""}" ${attr} data-noi18n>
      <span class="ico">${ico}</span><h3>${esc(title)}</h3><p class="sub">${esc(sub)}</p></button>`;
    const tiles = [tile('data-wg-open="fragen"', "❓", U("fragen"), U("fragenSub"))]
      .concat(D().order.map((c) => { const k = D().cats[c]; return tile(`data-wg-open="${c}"`, k.emoji, M(k.title), M(k.sub)); }))
      .concat(window.VOKABEL_STUFEN ? [tile('data-wg-open="vstufen"', "🪜", VST("title"), VST("tileSub"), "hm-wide")] : [])
      .concat(window.VOKABEL_UEBUNGEN ? [tile('data-wg-open="kartei"', "🗂️", window.VOKABEL_UEBUNGEN.t("kartei"), window.VOKABEL_UEBUNGEN.t("karteiSub")), tile('data-wg-open="hoervok"', "🎧", window.VOKABEL_UEBUNGEN.t("hoer"), window.VOKABEL_UEBUNGEN.t("hoerSub"))] : [])
      .concat([tile('data-wg-open="vokabeln"', "📚", U("vokabeln"), U("vokabelnSub"), "link hm-wide")]).join("");
    root.innerHTML = `<div class="hm-head"><button class="icon-btn" id="wg-menu-back" aria-label="Zur Startseite" title="Zur Startseite">←</button>
        <div class="game-meta"><div class="where">easy Talk</div><h2 data-noi18n>${esc(U("wortgruppen"))}</h2></div>
        <button class="icon-btn btn-settings" id="btn-settings" aria-label="Einstellungen" title="Einstellungen">${gear()}</button></div>
      <p class="hm-note" data-noi18n>${esc(U("pick"))}</p>
      <div class="hm-grid hm-sz wg-menu-grid" id="wg-menu">${tiles}</div>`;
    root.className = "screen on is-home hm-subview";
    const A = api(); A.clearTimer && A.clearTimer(); A.show("start");
    const g = document.getElementById("screen-game"); if (g) g.classList.remove("is-fw");
    bindGear(root);
    $("#wg-menu-back").addEventListener("click", () => { if (window.HOME) window.HOME.go("home"); });
    $("#wg-menu").addEventListener("click", (e) => {
      const b = e.target.closest("[data-wg-open]"); if (!b) return;
      const k = b.dataset.wgOpen;
      if (k === "fragen") { window.HOME.setWgFrom && window.HOME.setWgFrom(); A.pick.group = "frage"; A.pick.mode = "frage"; window.HOME.go("fragen"); }
      else if (k === "vokabeln") { window.HOME.go("wortvok"); }
      else if (k === "vstufen") { if (window.VOKABEL_STUFEN) window.VOKABEL_STUFEN.open(); }
      else if (k === "kartei" || k === "hoervok") { if (window.VOKABEL_UEBUNGEN) { window.VOKABEL_UEBUNGEN.setLetter("*"); window.VOKABEL_UEBUNGEN.open(); } }
      else { window.HOME.view = "wgcat"; open(k); }
    });
  }

  /* ---------- Auswahl ---------- */
  function open(cat) { CAT.cur = cat; S = null; if (window.HOME) window.HOME.view = "wgcat"; renderSelect(); }
  function renderSelect() {
    const cat = CAT.cur, root = $("#screen-start"), k = D().cats[cat];
    const list = items(cat), s = getSel(cat);
    const chips = list.map((c) => {
      const on = s.indexOf(c.id) >= 0;
      return `<button type="button" class="fw-chip wg-chip${on ? " on" : ""}" data-wg-word="${c.id}" aria-pressed="${on}" data-noi18n><span class="vn" lang="${tgt()}">${esc(c.w)}</span><small>${esc(M(c.m))}</small></button>`;
    }).join("");
    const modes = [["lernen", "📖", U("learn"), U("learnSub")], ["luecke", "✍️", U("practice"), U("practiceSub")]].map((m) =>
      `<button type="button" class="mode${mode === m[0] ? " on" : ""}" data-wg-mode="${m[0]}" data-noi18n><span class="ico">${m[1]}</span><h3>${esc(m[2])}</h3><small>${esc(m[3])}</small></button>`).join("");
    root.innerHTML = head("easy Talk · " + U("wortgruppen"), k.emoji + " " + M(k.title), "wg-sel-back") + `
      <div class="panel" data-noi18n>
        <div class="section-label fw-sel-head"><span>${esc(U("words"))}</span><span class="fw-sel-n">${s.length} ${esc(U("selected"))}</span></div>
        <div class="fw-sel-tools"><button type="button" class="fw-mini" id="wg-all">${esc(U("all"))}</button><button type="button" class="fw-mini" id="wg-none">${esc(U("none"))}</button></div>
        <div class="fw-chips wg-chips">${chips}</div>
      </div>
      <div class="panel" data-noi18n><div class="fw-modes wg-modes">${modes}</div></div>
      <div class="cta-wrap fw-cta"><button class="btn btn-cta" id="wg-start" data-noi18n${s.length ? "" : " disabled"}>${esc(s.length ? (mode === "lernen" ? U("startLearn") : U("startPractice")) + " · " + s.length : U("pickFirst"))}</button></div>`;
    root.className = "screen on wg-screen";
    const A = api(); A.clearTimer && A.clearTimer(); A.show("start");
    const g = document.getElementById("screen-game"); if (g) g.classList.remove("is-fw");
    bindGear(root);
    $("#wg-sel-back").addEventListener("click", goMenu);
    const keep = (fn) => { const y = root.scrollTop; fn(); root.scrollTop = y; };
    root.querySelector(".wg-chips").addEventListener("click", (e) => {
      const b = e.target.closest("[data-wg-word]"); if (!b) return;
      const id = b.dataset.wgWord, i = s.indexOf(id);
      if (i >= 0) s.splice(i, 1); else s.push(id);
      saveSel(cat); keep(renderSelect);
    });
    $("#wg-all").addEventListener("click", () => { sel[selKey(cat)] = list.map((x) => x.id); saveSel(cat); keep(renderSelect); });
    $("#wg-none").addEventListener("click", () => { sel[selKey(cat)] = []; saveSel(cat); keep(renderSelect); });
    root.querySelector(".wg-modes").addEventListener("click", (e) => { const b = e.target.closest("[data-wg-mode]"); if (b) { mode = b.dataset.wgMode; keep(renderSelect); } });
    $("#wg-start").addEventListener("click", () => start(mode));
  }

  function chosen() { const s = getSel(CAT.cur); return items(CAT.cur).filter((c) => s.indexOf(c.id) >= 0); }
  function start(m) {
    const cards = chosen(); if (!cards.length) return;
    S = { mode: m, cards, i: 0, right: 0, total: 0, picked: null, checked: false, queue: null };
    if (m === "luecke") {
      const q = [];
      cards.forEach((c) => c.ex.forEach((e, j) => q.push({ card: c, ex: e, j })));
      for (let n = q.length - 1; n > 0; n--) { const r = Math.floor(Math.random() * (n + 1)); [q[n], q[r]] = [q[r], q[n]]; }
      S.queue = q.slice(0, 10);
    }
    renderSession();
  }
  function gameRoot() { const g = $("#screen-game"); g.className = "screen on is-fw wg-game"; return g; }
  function showGame() { api().show("game"); }
  function renderSession() { if (!S) return renderSelect(); if (S.mode === "lernen") return renderCard(); return renderQuiz(); }

  /* ---------- Lernkarten ---------- */
  function renderCard() {
    const cat = CAT.cur, g = gameRoot(), c = S.cards[S.i], k = D().cats[cat];
    const exs = c.ex.map((e, j) => `<div class="fw-ex" data-noi18n>
        <div class="fw-ex-vi" lang="${tgt()}">${esc(e.t)}</div>${sayBtn(cat, c.id, "e" + j)}
        <div class="fw-ex-de">${esc(M(e.m))}</div></div>`).join("");
    g.innerHTML = head(k.emoji + " " + M(k.title) + " · " + U("learn"), (S.i + 1) + " / " + S.cards.length, "wg-g-back") + `
      <div class="panel wg-card" data-noi18n>
        <div class="wg-word-row"><div class="wg-word" lang="${tgt()}">${esc(c.w)}</div>${sayBtn(cat, c.id, "w")}</div>
        <div class="wg-mean">${esc(M(c.m))}</div>
        <p class="wg-func">${esc(M(c.f))}</p>
        <div class="section-label">${esc(U("examples"))}</div>
        ${exs}
      </div>
      <div class="wg-nav">
        <button type="button" class="btn" id="wg-prev" data-noi18n${S.i === 0 ? " disabled" : ""}>← ${esc(U("prev"))}</button>
        <button type="button" class="btn btn-cta" id="wg-next" data-noi18n>${S.i === S.cards.length - 1 ? esc(U("done")) : esc(U("next")) + " →"}</button>
      </div>`;
    showGame(); bindGear(g); bindSay(g);
    $("#wg-g-back", g).addEventListener("click", () => { S = null; renderSelect(); });
    $("#wg-prev", g).addEventListener("click", () => { if (S.i > 0) { S.i--; renderCard(); } });
    $("#wg-next", g).addEventListener("click", () => { if (S.i < S.cards.length - 1) { S.i++; renderCard(); play(audioUrl(cat, tgt(), S.cards[S.i].id, "w")); } else { S = null; renderSelect(); } });
    play(audioUrl(cat, tgt(), c.id, "w"));
  }

  /* ---------- Übung: Lückentext ---------- */
  function gapFor(card, e) {
    const t = e.t, low = t.toLowerCase();
    const cands = [];
    if (e.gap) cands.push.apply(cands, e.gap);
    if (card.gap) cands.push.apply(cands, card.gap);
    cands.push(card.w);
    if (card.w.indexOf(" / ") >= 0) cands.push.apply(cands, card.w.split(" / "));
    if (card.w.indexOf(" …") >= 0) cands.push(card.w.split(" ")[0]);
    const latin = /[a-zäöüßáéíóúñàâêôç]/i;
    for (const c of cands) {
      const cl = c.toLowerCase().replace(/…/g, "").trim();
      if (!cl) continue;
      let idx = low.indexOf(cl);
      while (idx >= 0) {
        const before = idx === 0 ? " " : low[idx - 1];
        const after = idx + cl.length >= low.length ? " " : low[idx + cl.length];
        const okB = !(latin.test(cl[0]) && latin.test(before));
        const okA = !(latin.test(cl[cl.length - 1]) && latin.test(after));
        if (okB && okA) return { pre: t.slice(0, idx), hit: t.slice(idx, idx + cl.length), post: t.slice(idx + cl.length) };
        idx = low.indexOf(cl, idx + 1);
      }
    }
    return null;
  }
  /* v60: Kontextzeile (z. B. Anrede: mit wem man spricht) über dem Satz – nur in der Übung, nur wenn die Daten ein ctx haben. */
  function ctxHtml(cat, ctx) {
    if (!ctx) return "";
    const t = ctx[ui()] || ctx[src()] || ctx.de || "";
    return t ? `<div class="wg-ctx" data-noi18n>${esc(t)}</div>` : "";
  }
  function renderQuiz() {
    const cat = CAT.cur, g = gameRoot(), k = D().cats[cat];
    if (S.i >= S.queue.length) return renderDone();
    const q = S.queue[S.i], c = q.card;
    const gap = gapFor(c, q.ex);
    const optHtml = items(cat).map((o) => {
      let cls = "";
      if (S.checked) { if (o.id === c.id) cls = " ok"; else if (o.id === S.picked) cls = " bad"; }
      else if (o.id === S.picked) cls = " on";
      return `<button type="button" class="wg-opt${cls}" data-wg-opt="${o.id}" data-noi18n lang="${tgt()}"${S.checked ? " disabled" : ""}>${esc(o.w)}</button>`;
    }).join("");
    let sent;
    if (gap) {
      let fill;
      if (S.checked) fill = `<b class="wg-fill ${S.picked === c.id ? "ok" : "bad"}">${esc(gap.hit)}</b>`;
      else if (S.picked) fill = `<b class="wg-fill">${esc(items(cat).find((x) => x.id === S.picked).w)}</b>`;
      else fill = `<span class="wg-gap" aria-label="Lücke">___</span>`;
      sent = `<span lang="${tgt()}">${esc(gap.pre)}${fill}${esc(gap.post)}</span>`;
    } else {
      sent = `<span class="wg-mean-big">${esc(M(q.ex.m))}</span>`;
    }
    const ok = S.picked === c.id;
    const fb = S.checked ? `<div class="wg-fb ${ok ? "ok" : "bad"}" data-noi18n>${esc(ok ? U("right") : U("wrong"))}
        <div class="fw-ex" data-noi18n><div class="fw-ex-vi" lang="${tgt()}">${esc(q.ex.t)}</div>${sayBtn(cat, c.id, "e" + q.j)}<div class="fw-ex-de">${esc(M(q.ex.m))}</div></div></div>` : "";
    g.innerHTML = head(k.emoji + " " + M(k.title) + " · " + U("practice"), (S.i + 1) + " / " + S.queue.length, "wg-g-back") + `
      <div class="panel wg-quiz" data-noi18n>
        <div class="fw-kicker">${esc(U("which"))}</div>
        ${ctxHtml(cat, q.ex.ctx || c.ctx)}
        <div class="wg-sent">${sent}</div>
        ${gap && src() !== tgt() ? `<div class="wg-trans">${esc(M(q.ex.m))}</div>` : ""}
        <div class="wg-opts">${optHtml}</div>
        ${fb}
      </div>
      <div class="wg-nav">
        ${S.checked ? `<button type="button" class="btn btn-cta" id="wg-next" data-noi18n>${esc(U("next"))} →</button>`
          : `<button type="button" class="btn btn-cta" id="wg-check" data-noi18n${S.picked ? "" : " disabled"}>${esc(U("check"))}</button>`}
      </div>`;
    showGame(); bindGear(g); bindSay(g);
    $("#wg-g-back", g).addEventListener("click", () => { S = null; renderSelect(); });
    g.querySelectorAll("[data-wg-opt]").forEach((b) => b.addEventListener("click", () => { if (!S.checked) { S.picked = b.dataset.wgOpt; renderQuiz(); } }));
    const ck = $("#wg-check", g);
    if (ck) ck.addEventListener("click", () => { if (!S.picked) return; S.checked = true; S.total++; if (S.picked === c.id) S.right++; else if (window.MEINE_FEHLER) { window.MEINE_FEHLER.recordWrong({ id: "wg:" + cat + ":" + tgt() + ":" + c.id + ":" + q.j, game: "📚 Wortgruppen", prompt: M(q.ex.m) || q.ex.t, answer: c.w, meaning: q.ex.t + " (" + M(q.ex.m) + ")", audioUrl: audioUrl(cat, tgt(), c.id, "e" + q.j), options: q.opts.map((o) => o.w) }); } renderQuiz(); play(audioUrl(cat, tgt(), c.id, "e" + q.j)); });
    const nx = $("#wg-next", g);
    if (nx) nx.addEventListener("click", () => { S.i++; S.picked = null; S.checked = false; renderQuiz(); });
  }
  function renderDone() {
    const cat = CAT.cur, g = gameRoot(), k = D().cats[cat];
    g.innerHTML = head(k.emoji + " " + M(k.title), U("done"), "wg-g-back") + `
      <div class="panel wg-card wg-done" data-noi18n><div class="wg-word">${S.right} / ${S.total}</div><div class="wg-mean">${esc(U("correctN"))}</div></div>
      <div class="wg-nav"><button type="button" class="btn" id="wg-again" data-noi18n>${esc(U("again"))}</button>
      <button type="button" class="btn btn-cta" id="wg-tomenu" data-noi18n>${esc(U("toMenu"))}</button></div>`;
    showGame(); bindGear(g);
    $("#wg-g-back", g).addEventListener("click", () => { S = null; renderSelect(); });
    $("#wg-again", g).addEventListener("click", () => start("luecke"));
    $("#wg-tomenu", g).addEventListener("click", () => { S = null; renderSelect(); });
  }

  function refresh() {
    if (!window.HOME) return;
    if (window.HOME.view === "wort") renderMenu();
    else if (window.HOME.view === "wgcat" && CAT.cur && !S) renderSelect();
  }
  if (window.ML && window.ML.onChange) window.ML.onChange(refresh);
  if (window.I18N && window.I18N.onUi) window.I18N.onUi(refresh);

  window.WORTGRUPPEN = { renderMenu, open, start, gapFor, renderSession, get session() { return S; }, get cat() { return CAT.cur; }, audioUrl,
    setPick(id) { if (S) { S.picked = id; renderQuiz(); } } };
})();
