/* Relationship Smorgasbord: static sunburst app, no build step needed. */
(function () {
  "use strict";

  const STORAGE_KEY = "relationship-smorgasbord.v1";
  // Every facet is Yes, Maybe or No. "no" is the default and is not stored (absence = No).
  const STATES = ["no", "yes", "maybe"];
  const LANG_KEY = "relationship-smorgasbord.lang";
  const THEME_KEY = "relationship-smorgasbord.theme"; // also read in the <head> of index.html
  const STATE_CODE = { yes: 1, maybe: 2, no: 3 };
  const CODE_STATE = { 1: "yes", 2: "maybe", 3: "no" };

  // Geometry (SVG units)
  const CENTER_R = 82;
  const RING_W = [0, 128, 200, 130]; // ring width per depth (index = depth)
  const SVG_NS = "http://www.w3.org/2000/svg";

  const tree = window.FACETS || [];
  const svg = document.getElementById("chart");
  const titleInput = document.getElementById("title");

  /** @type {Map<string,string>} id -> state */
  let states = new Map();
  let title = "";
  /** Comparison partner: { title, states: Map } or null. */
  let other = null;
  let editOther = false; // in comparison: clicks change the other profile instead of yours
  let splitView = false; // in comparison: show both answers (inner/outer half) instead of agreement colours
  let hover = null; // node highlighted by pointer or keyboard focus during a comparison
  const nodes = []; // flat list of all nodes in tree order

  // ---------- Language ----------
  const I18N = window.I18N || { en: {} };
  const LANGS = Object.keys(I18N);
  function initialLang() {
    try { const l = localStorage.getItem(LANG_KEY); if (I18N[l]) return l; } catch (e) { /* ignore */ }
    for (const l of navigator.languages || [navigator.language || ""]) {
      const base = String(l).toLowerCase().slice(0, 2);
      if (I18N[base]) return base;
    }
    return "en";
  }
  let lang = initialLang();
  /** UI text for key, with {placeholders} filled from vars; falls back to English, then the key. */
  function t(key, vars) {
    let s = (I18N[lang] && I18N[lang][key]) ?? (I18N.en && I18N.en[key]) ?? key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return s;
  }
  const stateLabel = (s) => t(s);
  const stateOf = (map, id) => map.get(id) || "no";
  /** Facet label in the current language (data.js: label, label_de, …). */
  const lbl = (n) => (lang !== "en" && n["label_" + lang]) || n.label;
  const rootLabel = () => (lang !== "en" && window["FACETS_ROOT_LABEL_" + lang.toUpperCase()]) || window.FACETS_ROOT_LABEL || t("rootFallback");

  function applyStatic() {
    document.documentElement.lang = lang;
    document.title = t("pageTitle");
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = t("description");
    for (const e of document.querySelectorAll("[data-i18n]")) e.textContent = t(e.dataset.i18n);
    for (const e of document.querySelectorAll("[data-i18n-html]")) e.innerHTML = t(e.dataset.i18nHtml);
    for (const e of document.querySelectorAll("[data-i18n-aria]")) e.setAttribute("aria-label", t(e.dataset.i18nAria));
    for (const e of document.querySelectorAll("[data-i18n-placeholder]")) e.placeholder = t(e.dataset.i18nPlaceholder);
    for (const b of document.querySelectorAll(".lang button")) b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    updateThemeButton();
  }
  function setLang(l) {
    if (!I18N[l] || l === lang) return;
    lang = l;
    try { localStorage.setItem(LANG_KEY, l); } catch (e) { /* private mode etc. */ }
    applyStatic();
    draw();
    paint();
  }

  // ---------- Theme ----------
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  const systemTheme = () => (systemDark.matches ? "dark" : "light");
  const currentTheme = () => document.documentElement.dataset.theme || systemTheme();
  function updateThemeButton() {
    const btn = document.getElementById("btn-theme");
    const next = currentTheme() === "dark" ? "light" : "dark";
    btn.dataset.next = next;
    btn.title = t(next === "dark" ? "toDark" : "toLight");
    btn.setAttribute("aria-label", btn.title);
  }
  /** Switches light/dark. Choosing the system's own theme clears the choice, so the page follows the system again. */
  function toggleTheme() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    const own = next !== systemTheme();
    if (own) document.documentElement.dataset.theme = next;
    else delete document.documentElement.dataset.theme;
    try {
      if (own) localStorage.setItem(THEME_KEY, next); else localStorage.removeItem(THEME_KEY);
    } catch (e) { /* private mode etc. */ }
    updateThemeButton();
  }
  const byId = new Map();

  // ---------- Prepare tree ----------
  function prepare(list, depth, parent) {
    for (const n of list) {
      n.depth = depth;
      n.parent = parent;
      nodes.push(n);
      if (byId.has(n.id)) console.warn("Duplicate id in data.js:", n.id);
      byId.set(n.id, n);
      if (n.children && n.children.length) {
        prepare(n.children, depth + 1, n);
        n.leaves = n.children.reduce((s, c) => s + c.leaves, 0);
      } else {
        n.leaves = 1;
      }
    }
  }
  prepare(tree, 1, null);
  const maxDepth = nodes.reduce((m, n) => Math.max(m, n.depth), 1);
  const ringStart = [0, CENTER_R];
  for (let d = 1; d <= maxDepth; d++) ringStart[d + 1] = ringStart[d] + (RING_W[d] || 120);
  const OUTER_R = ringStart[maxDepth + 1];

  function layout(list, a0, a1) {
    const total = list.reduce((s, n) => s + n.leaves, 0);
    let a = a0;
    for (const n of list) {
      const span = ((a1 - a0) * n.leaves) / total;
      n.a0 = a;
      n.a1 = a + span;
      n.r0 = ringStart[n.depth];
      n.r1 = n.children && n.children.length ? ringStart[n.depth + 1] : OUTER_R;
      if (n.children && n.children.length) layout(n.children, n.a0, n.a1);
      a += span;
    }
  }
  layout(tree, 0, Math.PI * 2);

  // ---------- Drawing ----------
  const pt = (r, a) => [r * Math.sin(a), -r * Math.cos(a)];
  function arcPath(r0, r1, a0, a1) {
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const [x0, y0] = pt(r1, a0), [x1, y1] = pt(r1, a1);
    const [x2, y2] = pt(r0, a1), [x3, y3] = pt(r0, a0);
    return `M${x0},${y0}A${r1},${r1} 0 ${large} 1 ${x1},${y1}L${x2},${y2}A${r0},${r0} 0 ${large} 0 ${x3},${y3}Z`;
  }
  function el(name, attrs, parent) {
    const e = document.createElementNS(SVG_NS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  /** Group a facet is listed under: its top-level area, and below that its sub-area (a 2nd-level facet with children). */
  const topOf = (n) => { let x = n; while (x.parent) x = x.parent; return x; };
  const subOf = (n) => {
    let x = n;
    while (x.depth > 2) x = x.parent;
    return x.depth === 2 && x.children && x.children.length ? x : null;
  };
  /** List entry inside its groups: the facet, plus any path below the sub-area in brackets;
      an area or sub-area itself reads "whole area". */
  const listLabel = (n) => {
    if (n === topOf(n) || n === subOf(n)) return t("wholeArea");
    const stop = subOf(n) || topOf(n);
    const up = [];
    for (let x = n.parent; x !== stop; x = x.parent) up.unshift(lbl(x));
    return up.length ? `${lbl(n)} (${up.join(" › ")})` : lbl(n);
  };
  /** Fills a list with entries (tree order), nested under area and sub-area headings. */
  function fillGrouped(ul, entries, makeLi) {
    ul.textContent = "";
    const groups = new Map(); // area / sub-area node -> its <ul>
    const group = (node, parentUl, cls) => {
      if (!groups.has(node)) {
        const li = document.createElement("li");
        li.className = cls;
        const h = document.createElement("span");
        h.className = "group-h";
        h.textContent = lbl(node);
        const inner = document.createElement("ul");
        li.append(h, inner);
        parentUl.appendChild(li);
        groups.set(node, inner);
      }
      return groups.get(node);
    };
    for (const e of entries) {
      let target = group(topOf(e.n), ul, "area-g");
      const sub = subOf(e.n);
      if (sub) target = group(sub, target, "sub-g");
      const li = makeLi(e);
      if (e.n === topOf(e.n) || e.n === sub) li.classList.add("whole");
      target.appendChild(li);
    }
  }
  const pathOf = (n) => { const p = []; for (let x = n; x; x = x.parent) p.unshift(lbl(x)); return p.join(" › "); };

  function draw() {
    const pad = 8;
    svg.setAttribute("viewBox", `${-OUTER_R - pad} ${-OUTER_R - pad} ${2 * (OUTER_R + pad)} ${2 * (OUTER_R + pad)}`);
    svg.textContent = "";
    const gSeg = el("g", {}, svg);
    const gHalf = el("g", { "aria-hidden": "true" }, svg);
    const gTxt = el("g", { "aria-hidden": "true" }, svg);

    for (const n of nodes) {
      const seg = el("path", { d: arcPath(n.r0, n.r1, n.a0, n.a1), class: "seg no", tabindex: "0", role: "button" }, gSeg);
      seg.dataset.id = n.id;
      n.titleEl = el("title", {}, seg);
      n.segEl = seg;
      const rmid = (n.r0 + n.r1) / 2;
      n.halfA = el("path", { d: arcPath(n.r0, rmid, n.a0, n.a1), class: "half no" }, gHalf);
      n.halfB = el("path", { d: arcPath(rmid, n.r1, n.a0, n.a1), class: "half no" }, gHalf);

      // Orient label radially
      const am = (n.a0 + n.a1) / 2;
      const rm = (n.r0 + n.r1) / 2;
      let rot = (am * 180) / Math.PI - 90;
      if (rot > 90 && rot < 270) rot += 180;
      const [x, y] = pt(rm, am);
      const arcLen = (n.a1 - n.a0) * rm;
      const maxLen = n.r1 - n.r0 - 14;
      let fs = Math.min(n.depth === 1 ? 17 : 14, arcLen * 0.72);
      const t = el("text", {
        class: "lbl no", "text-anchor": "middle", "dominant-baseline": "central",
        transform: `translate(${x.toFixed(2)},${y.toFixed(2)}) rotate(${rot.toFixed(2)})`,
        "font-size": fs.toFixed(1),
      }, gTxt);
      t.textContent = lbl(n);
      fitText(t, lbl(n), fs, maxLen);
      n.textEl = t;
    }

    el("circle", { r: CENTER_R - 4, class: "center" }, svg);
    const ct = el("text", { class: "center-text", "text-anchor": "middle", "dominant-baseline": "central", "font-size": 18 }, svg);
    svg.centerText = ct;
    updateCenter();
    if (hover) hover = byId.get(hover.id) || null;
  }

  function fitText(t, label, fs, maxLen) {
    let len = t.getComputedTextLength();
    for (let i = 0; i < 4 && len > maxLen && fs > 8; i++) {
      fs = Math.max(8, (fs * maxLen * 0.97) / len);
      t.setAttribute("font-size", fs.toFixed(1));
      len = t.getComputedTextLength();
    }
    if (len > maxLen) {
      let s = label;
      while (s.length > 2 && t.getComputedTextLength() > maxLen) {
        s = s.slice(0, -1);
        t.textContent = s.trimEnd() + "…";
      }
    }
  }

  function updateCenter() {
    const ct = svg.centerText;
    if (!ct) return;
    if (other) { centerCompare(ct); return; }
    const label = title.trim() || rootLabel();
    const maxLen = 2 * CENTER_R - 28;
    ct.textContent = label;
    ct.setAttribute("font-size", 18);
    if (ct.getComputedTextLength() <= maxLen || !label.includes(" ")) {
      fitText(ct, label, 18, maxLen);
      return;
    }
    // Long label: split at the space closest to the middle and use two lines
    let cut = -1;
    for (let i = 0; i < label.length; i++) {
      if (label[i] === " " && (cut < 0 || Math.abs(i - label.length / 2) < Math.abs(cut - label.length / 2))) cut = i;
    }
    const lines = [label.slice(0, cut), label.slice(cut + 1)];
    ct.textContent = "";
    let fs = 18;
    const spans = lines.map((line, i) => {
      const ts = el("tspan", { x: 0, dy: i === 0 ? "-0.6em" : "1.2em" }, ct);
      ts.textContent = line;
      return ts;
    });
    const widest = () => Math.max(...spans.map((s) => s.getComputedTextLength()));
    for (let i = 0; i < 4 && widest() > maxLen && fs > 8; i++) {
      fs = Math.max(8, (fs * maxLen * 0.97) / widest());
      ct.setAttribute("font-size", fs.toFixed(1));
    }
  }

  /** Centre during a comparison: agreement score, or the hovered facet with both answers. */
  function centerCompare(ct) {
    const maxLen = 2 * CENTER_R - 26;
    let lines;
    if (hover) {
      const a = stateOf(states, hover.id), b = stateOf(other.states, hover.id);
      lines = [
        { text: lbl(hover), fs: 15, cls: "" },
        { text: `${nameMine()}: ${stateLabel(a)}`, fs: 11, cls: "center-sub" },
        { text: `${nameOther()}: ${stateLabel(b)}`, fs: 11, cls: "center-sub" },
      ];
    } else {
      lines = [
        { text: pctText(tally(nodes)), fs: 28, cls: "" },
        { text: t("agreeShort"), fs: 12, cls: "center-sub" },
        { text: `${nameMine()} & ${nameOther()}`, fs: 11, cls: "center-sub" },
      ];
    }
    ct.textContent = "";
    ct.setAttribute("font-size", 18);
    const total = lines.reduce((h, l) => h + l.fs * 1.25, 0);
    let y = -total / 2;
    for (const l of lines) {
      const ts = el("tspan", { x: 0, y: (y + l.fs * 0.62).toFixed(1), "font-size": l.fs }, ct);
      if (l.cls) ts.setAttribute("class", l.cls);
      ts.textContent = l.text;
      fitText(ts, l.text, l.fs, maxLen);
      y += l.fs * 1.25;
    }
  }

  function paint() {
    svg.classList.toggle("split", !!other && splitView);
    if (other) { paintCompare(); return; }
    for (const n of nodes) {
      const s = stateOf(states, n.id);
      n.segEl.setAttribute("class", "seg " + s);
      n.textEl.setAttribute("class", "lbl " + s);
      n.segEl.setAttribute("aria-label", `${pathOf(n)}: ${stateLabel(s)}`);
      n.titleEl.textContent = `${pathOf(n)} – ${stateLabel(s)}`;
    }
    for (const s of ["yes", "maybe", "no"]) {
      const entries = nodes.filter((n) => stateOf(states, n.id) === s).map((n) => ({ n }));
      fillGrouped(document.getElementById("list-" + s), entries, ({ n }) => {
        const li = document.createElement("li");
        li.textContent = listLabel(n);
        return li;
      });
      document.getElementById("n-" + s).textContent = entries.length ? `· ${entries.length}` : "";
    }
  }

  // ---------- Comparison ----------
  const nameMine = () => title.trim() || t("you");
  const nameOther = () => (other && other.title.trim()) || t("otherProfile");
  const CMP_KEY = {
    "agree-yes": "cmpAgreeYes", "agree-maybe": "cmpAgreeMaybe", "agree-no": "cmpAgreeNo",
    talk: "cmpTalk", conflict: "cmpConflict",
  };
  function classify(a, b) {
    if (a === b) return "agree-" + a;
    if (a === "maybe" || b === "maybe") return "talk";
    return "conflict";
  }
  function paintCompare() {
    const groups = { agree: [], talk: [], conflict: [] };
    for (const n of nodes) {
      const a = stateOf(states, n.id);
      const b = stateOf(other.states, n.id);
      const c = classify(a, b);
      n.segEl.setAttribute("class", "seg " + c);
      n.textEl.setAttribute("class", "lbl cmp " + (splitView ? "split" : c));
      n.halfA.setAttribute("class", "half " + a);
      n.halfB.setAttribute("class", "half " + b);
      const detail = `${nameMine()}: ${stateLabel(a)}, ${nameOther()}: ${stateLabel(b)}`;
      n.segEl.setAttribute("aria-label", `${pathOf(n)}: ${detail} (${t(CMP_KEY[c])})`);
      n.titleEl.textContent = `${pathOf(n)} – ${detail}`;
      groups[c.startsWith("agree") ? "agree" : c].push({ n, c, detail });
    }
    for (const g in groups) {
      fillGrouped(document.getElementById("list-" + g), groups[g], ({ n, c, detail }) => {
        const li = document.createElement("li");
        const dot = document.createElement("span");
        dot.className = "dot " + c;
        const d = document.createElement("span");
        d.className = "detail";
        d.textContent = ` (${detail})`;
        li.append(dot, " ", listLabel(n), d);
        return li;
      });
      document.getElementById("n-" + g).textContent = groups[g].length ? `· ${groups[g].length}` : "";
    }
    const active = editOther ? nameOther() : nameMine();
    document.getElementById("cmp-name-a").textContent = nameMine();
    document.getElementById("cmp-name-b").textContent = nameOther();
    document.getElementById("cmp-name-a2").textContent = active;
    document.getElementById("btn-swap").textContent = t("editName", { name: editOther ? nameMine() : nameOther() });
    document.getElementById("legend-agree").hidden = splitView;
    document.getElementById("legend-split").hidden = !splitView;
    document.getElementById("split-hint").textContent = t("splitHint", { a: nameMine(), b: nameOther() });
    for (const b of document.querySelectorAll(".view-toggle button")) {
      b.setAttribute("aria-pressed", String((b.dataset.view === "split") === splitView));
    }
    paintStats();
    highlight();
    updateCenter();
  }
  /** Counts comparison classes over a list of nodes. */
  function tally(list) {
    const c = { "agree-yes": 0, "agree-maybe": 0, "agree-no": 0, talk: 0, conflict: 0 };
    for (const n of list) c[classify(stateOf(states, n.id), stateOf(other.states, n.id))]++;
    return { c, agree: c["agree-yes"] + c["agree-maybe"] + c["agree-no"], total: list.length };
  }
  const pctText = (x) => (x.total ? `${Math.round((x.agree / x.total) * 100)} %` : "–");
  function paintStats() {
    const all = tally(nodes);
    document.getElementById("cmp-pct").textContent = pctText(all);
    document.getElementById("cmp-pct-detail").textContent = t("agreeOf", { n: all.agree, m: all.total });
    const areas = tree.map((top) => {
      const list = [];
      (function walk(n) { list.push(n); (n.children || []).forEach(walk); })(top);
      return { top, x: tally(list) };
    });
    const score = (r) => r.x.agree / r.x.total;
    areas.sort((p, q) => score(q) - score(p) || q.x.total - p.x.total);
    const box = document.getElementById("cmp-areas");
    box.textContent = "";
    for (const { top, x } of areas) {
      const row = document.createElement("div");
      row.className = "area";
      const name = document.createElement("span");
      name.className = "name";
      name.textContent = lbl(top);
      name.title = lbl(top);
      const bar = document.createElement("span");
      bar.className = "bar";
      const parts = [];
      for (const k of ["agree-yes", "agree-maybe", "agree-no", "talk", "conflict"]) {
        if (!x.c[k]) continue;
        const i = document.createElement("i");
        i.className = k;
        i.style.width = `${(x.c[k] / x.total) * 100}%`;
        i.title = `${t(CMP_KEY[k])}: ${x.c[k]}`;
        bar.appendChild(i);
        parts.push(`${t(CMP_KEY[k])} ${x.c[k]}`);
      }
      bar.setAttribute("role", "img");
      bar.setAttribute("aria-label", parts.join(", "));
      const val = document.createElement("span");
      val.className = "val";
      val.textContent = pctText(x);
      row.append(name, bar, val);
      box.appendChild(row);
    }
  }
  /** Dims everything except the hovered facet, its parents and its children. */
  function highlight() {
    svg.classList.toggle("dim", !!(other && hover));
    const related = (n) => {
      for (let x = n; x; x = x.parent) if (x === hover) return true;
      for (let x = hover; x; x = x.parent) if (x === n) return true;
      return false;
    };
    for (const n of nodes) {
      const on = !!(other && hover && related(n));
      for (const e of [n.segEl, n.halfA, n.halfB, n.textEl]) e.classList.toggle("hl", on);
    }
  }
  function setHover(n) {
    if (!other || hover === n) return;
    hover = n;
    highlight();
    updateCenter();
  }
  function startCompare(data) {
    const s = new Map();
    for (const [id, st] of Object.entries(data.states || {})) if (byId.has(id) && STATE_CODE[st] && st !== "no") s.set(id, st);
    other = { title: typeof data.title === "string" ? data.title.slice(0, 60) : "", states: s };
    editOther = false;
    document.getElementById("compare-bar").hidden = false;
    document.getElementById("summary").hidden = true;
    document.getElementById("cmp-summary").hidden = false;
    document.getElementById("cmp-stats").hidden = false;
    hover = null;
    updateCenter();
    paint();
    toast(t("comparingWith", { name: nameOther() }));
  }
  function endCompare() {
    other = null;
    editOther = false;
    document.getElementById("compare-bar").hidden = true;
    document.getElementById("summary").hidden = false;
    document.getElementById("cmp-summary").hidden = true;
    document.getElementById("cmp-stats").hidden = true;
    hover = null;
    highlight();
    updateCenter();
    paint();
  }

  // ---------- State ----------
  function cycle(id) {
    const target = other && editOther ? other.states : states;
    const next = STATES[(STATES.indexOf(stateOf(target, id)) + 1) % STATES.length];
    if (next === "no") target.delete(id); else target.set(id, next);
    paint();
    if (target === states) save(); // the other profile only lives in memory
  }

  function snapshot() {
    return { title, states: Object.fromEntries(states) };
  }
  function apply(data) {
    states = new Map();
    if (data && typeof data.states === "object") {
      for (const [id, s] of Object.entries(data.states)) {
        if (byId.has(id) && STATE_CODE[s] && s !== "no") states.set(id, s);
      }
    }
    title = data && typeof data.title === "string" ? data.title.slice(0, 60) : "";
    titleInput.value = title;
    updateCenter();
    paint();
  }
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot())); } catch (e) { /* private mode etc. */ }
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  }
  function load() {
    try { const raw = localStorage.getItem(STORAGE_KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }

  // Sharing via URL hash (stays client-side, never sent to the server)
  const b64url = (str) => btoa(String.fromCharCode(...new TextEncoder().encode(str))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const unb64url = (s) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)));
  function encodeHash() {
    const s = {};
    for (const [id, st] of states) s[id] = STATE_CODE[st];
    return "#s=" + b64url(JSON.stringify({ t: title, s }));
  }
  function decodeHash() { return decodeShared(location.hash, true); }
  /** Reads a "#s=…" state; with strict=false it is searched for anywhere in a pasted link. */
  function decodeShared(text, strict) {
    const m = String(text).trim().match(strict ? /^#s=([A-Za-z0-9_-]+)$/ : /#s=([A-Za-z0-9_-]+)/);
    if (!m) return null;
    try {
      const raw = JSON.parse(unb64url(m[1]));
      const s = {};
      for (const [id, c] of Object.entries(raw.s || {})) if (CODE_STATE[c]) s[id] = CODE_STATE[c];
      return { title: raw.t || "", states: s };
    } catch (e) { return null; }
  }

  // ---------- Actions ----------
  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove("show"), 2200);
  }
  /** YYYY-MM-DD_smorgasbord_name.ext, with the local date; the name part is left out when there is none. */
  function fileName(ext) {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const date = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const name = title.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
    return `${[date, "smorgasbord", name].filter(Boolean).join("_")}.${ext}`;
  }
  function download(blob, name) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // ---------- Markdown export / import ----------
  // Format: "# Title", top-level facets as "## Label (State)", deeper ones as nested "- Label (State)".
  // The closing note about the website is plain text, which the import ignores.
  const SITE_URL = "https://polymory.github.io/smorgasbord/";
  function exportMarkdown() {
    const lines = [`# ${title.trim() || rootLabel()}`];
    for (const n of nodes) {
      const line = `${lbl(n)} (${stateLabel(stateOf(states, n.id))})`;
      if (n.depth === 1) lines.push("", "## " + line);
      else lines.push("  ".repeat(n.depth - 2) + "- " + line);
    }
    lines.push("", "---", "", t("exportNote", { url: `<${SITE_URL}>` }));
    download(new Blob([lines.join("\n") + "\n"], { type: "text/markdown;charset=utf-8" }), fileName("md"));
  }

  const norm = (s) => String(s).trim().replace(/\s+/g, " ").toLowerCase();
  /** State words in every language (Ja, Yes, Sí, Oui, …) plus YES/MAYBE/NO. */
  const STATE_WORDS = new Map();
  for (const s of ["yes", "maybe", "no"]) {
    STATE_WORDS.set(s, s);
    for (const l of LANGS) if (I18N[l][s]) STATE_WORDS.set(norm(I18N[l][s]), s);
  }
  const labelsOf = (n) => ["label", "label_de", "label_es", "label_fr"].map((k) => n[k]).filter(Boolean).map(norm);
  const ROOT_LABELS = new Set([window.FACETS_ROOT_LABEL, window.FACETS_ROOT_LABEL_DE, window.FACETS_ROOT_LABEL_ES,
    window.FACETS_ROOT_LABEL_FR, ...LANGS.map((l) => I18N[l].rootFallback)].filter(Boolean).map(norm));

  /** Reads an exported Markdown file; facets are matched by their path of labels in any language. */
  function parseMarkdown(text) {
    let mdTitle = "";
    const s = {};
    const path = [];
    for (const raw of String(text).split(/\r?\n/)) {
      const h1 = raw.match(/^#\s+(.+?)\s*$/);
      if (h1) { if (!mdTitle) mdTitle = h1[1]; continue; }
      const m = raw.match(/^(\s*)(##|[-*])\s+(.+?)\s*$/);
      if (!m) continue;
      const depth = m[2] === "##" ? 1 : 2 + Math.floor(m[1].replace(/\t/g, "  ").length / 2);
      let name = m[3], state = null;
      const st = name.match(/^(.*\S)\s*\(([^()]+)\)$/);
      if (st && STATE_WORDS.has(norm(st[2]))) { name = st[1]; state = STATE_WORDS.get(norm(st[2])); }
      const siblings = depth === 1 ? tree : (path[depth - 1] && path[depth - 1].children) || [];
      const n = siblings.find((c) => labelsOf(c).includes(norm(name))) || null;
      path[depth] = n;
      path.length = depth + 1;
      if (n && state) s[n.id] = state;
      else if (!n) console.warn("Smorgasbord import: unknown facet", name);
    }
    if (!Object.keys(s).length) return null;
    return { title: ROOT_LABELS.has(norm(mdTitle)) ? "" : mdTitle, states: s };
  }

  /** Reads a Markdown export, or a JSON export from earlier versions. */
  function readProfile(file, onData) {
    const reader = new FileReader();
    reader.onload = () => {
      let data = null;
      try {
        const text = String(reader.result);
        if (text.trim().startsWith("{")) {
          data = JSON.parse(text);
          if (!data || typeof data.states !== "object") data = null;
        } else data = parseMarkdown(text);
      } catch (e) { data = null; }
      if (!data) { toast(t("badFile")); return; }
      onData(data);
    };
    reader.readAsText(file);
  }
  function importFile(file) {
    readProfile(file, (data) => { apply(data); save(); toast(t("imported")); });
  }

  async function copyLink() {
    const url = location.origin + location.pathname + encodeHash();
    try {
      await navigator.clipboard.writeText(url);
      toast(t("linkCopied"));
    } catch (e) {
      window.prompt(t("copyThisLink"), url);
    }
  }

  // Render the SVG to a PNG with resolved colours (CSS variables)
  function exportPng() {
    const size = 1800;
    const clone = svg.cloneNode(true);
    const src = svg.querySelectorAll("*");
    const dst = clone.querySelectorAll("*");
    src.forEach((s, i) => {
      const cs = getComputedStyle(s);
      const d = dst[i];
      if (d.tagName === "title") return;
      if (cs.display === "none") { d.remove(); return; }
      if (cs.opacity !== "1") d.setAttribute("opacity", cs.opacity);
      if (cs.paintOrder && cs.paintOrder !== "normal") d.setAttribute("paint-order", cs.paintOrder);
      if (cs.strokeLinejoin && cs.strokeLinejoin !== "miter") d.setAttribute("stroke-linejoin", cs.strokeLinejoin);
      d.setAttribute("fill", cs.fill);
      d.setAttribute("stroke", cs.stroke);
      d.setAttribute("stroke-width", cs.strokeWidth);
      if (d.tagName === "text") {
        d.setAttribute("font-family", cs.fontFamily);
        d.setAttribute("font-weight", cs.fontWeight);
        if (cs.textDecorationLine && cs.textDecorationLine !== "none") d.setAttribute("text-decoration", cs.textDecorationLine);
      }
      d.removeAttribute("class");
      d.removeAttribute("tabindex");
    });
    const bg = getComputedStyle(document.body).backgroundColor;
    const vb = svg.viewBox.baseVal;
    const rect = el("rect", { x: vb.x, y: vb.y, width: vb.width, height: vb.height, fill: bg });
    clone.insertBefore(rect, clone.firstChild);
    clone.setAttribute("xmlns", SVG_NS);
    clone.setAttribute("width", size);
    clone.setAttribute("height", size);

    const svgText = new XMLSerializer().serializeToString(clone);
    const img = new Image();
    const url = URL.createObjectURL(new Blob([svgText], { type: "image/svg+xml;charset=utf-8" }));
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      canvas.getContext("2d").drawImage(img, 0, 0, size, size);
      URL.revokeObjectURL(url);
      canvas.toBlob((blob) => blob && download(blob, fileName("png")), "image/png");
    };
    img.onerror = () => { URL.revokeObjectURL(url); toast(t("imageFailed")); };
    img.src = url;
  }

  // ---------- Events ----------
  svg.addEventListener("click", (e) => {
    const seg = e.target.closest(".seg");
    if (seg) cycle(seg.dataset.id);
  });
  svg.addEventListener("keydown", (e) => {
    const seg = e.target.closest(".seg");
    if (seg && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); cycle(seg.dataset.id); }
  });
  // Comparison: highlight the facet under the pointer or with keyboard focus
  svg.addEventListener("pointerover", (e) => {
    const seg = e.target.closest(".seg");
    if (seg && e.pointerType !== "touch") setHover(byId.get(seg.dataset.id));
  });
  svg.addEventListener("pointerleave", () => setHover(null));
  svg.addEventListener("focusin", (e) => {
    const seg = e.target.closest(".seg");
    if (seg) setHover(byId.get(seg.dataset.id));
  });
  svg.addEventListener("focusout", (e) => { if (!svg.contains(e.relatedTarget)) setHover(null); });
  for (const b of document.querySelectorAll(".view-toggle button")) {
    b.addEventListener("click", () => { splitView = b.dataset.view === "split"; paint(); });
  }
  titleInput.addEventListener("input", () => { title = titleInput.value; updateCenter(); if (other) paint(); save(); });
  document.getElementById("btn-png").addEventListener("click", exportPng);
  document.getElementById("btn-link").addEventListener("click", copyLink);
  document.getElementById("btn-export").addEventListener("click", exportMarkdown);
  const fileInput = document.getElementById("file");
  document.getElementById("btn-import").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => { if (fileInput.files[0]) importFile(fileInput.files[0]); fileInput.value = ""; });

  const cmpDialog = document.getElementById("compare-dialog");
  const cmpFile = document.getElementById("file-compare");
  const cmpLink = document.getElementById("cmp-link");
  document.getElementById("btn-compare").addEventListener("click", () => {
    cmpLink.value = "";
    if (typeof cmpDialog.showModal === "function") cmpDialog.showModal();
    else { const url = window.prompt(t("pastePrompt")); if (url === null) cmpFile.click(); else compareWithLink(url); }
  });
  document.getElementById("cmp-pick-file").addEventListener("click", () => { cmpDialog.close("file"); cmpFile.click(); });
  cmpFile.addEventListener("change", () => { if (cmpFile.files[0]) readProfile(cmpFile.files[0], startCompare); cmpFile.value = ""; });
  function compareWithLink(text) {
    const data = decodeShared(text, false);
    if (!data) { toast(t("badLink")); return false; }
    startCompare(data);
    return true;
  }
  function submitLink(e) {
    e.preventDefault();
    if (compareWithLink(cmpLink.value)) cmpDialog.close("link"); else cmpLink.focus();
  }
  document.getElementById("cmp-link-go").addEventListener("click", submitLink);
  cmpLink.addEventListener("keydown", (e) => { if (e.key === "Enter") submitLink(e); });
  document.getElementById("btn-swap").addEventListener("click", () => {
    editOther = !editOther;
    paint();
    toast(t("clicksNowChange", { name: editOther ? nameOther() : nameMine() }));
  });
  document.getElementById("btn-compare-close").addEventListener("click", endCompare);
  for (const b of document.querySelectorAll(".lang button")) b.addEventListener("click", () => setLang(b.dataset.lang));
  document.getElementById("btn-theme").addEventListener("click", toggleTheme);
  systemDark.addEventListener("change", updateThemeButton);
  document.getElementById("btn-reset").addEventListener("click", () => {
    if (!states.size && !title) return;
    if (confirm(t("confirmReset"))) { apply(null); save(); toast(t("resetDone")); }
  });

  // ---------- Start ----------
  applyStatic();
  draw();
  const fromHash = decodeHash();
  apply(fromHash || load());
  // A shared state only overwrites your own once you edit it.
  if (fromHash) toast(t("sharedLoaded"));
  /** #help and #about open and show the matching help section. */
  function openHelp() {
    if (!/^#(help|about)$/.test(location.hash)) return;
    const box = document.getElementById(location.hash.slice(1));
    box.open = true;
    box.scrollIntoView();
  }
  openHelp();
  window.addEventListener("hashchange", openHelp);
})();
