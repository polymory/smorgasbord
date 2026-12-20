/* Relationship Smorgasbord: static sunburst app, no build step needed. */
(function () {
  "use strict";

  const STORAGE_KEY = "relationship-smorgasbord.v1";
  const STATES = ["none", "yes", "maybe", "no"];
  const LANG_KEY = "relationship-smorgasbord.lang";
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
  const stateLabel = (s) => t(s === "none" ? "open" : s);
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
  }
  function setLang(l) {
    if (!I18N[l] || l === lang) return;
    lang = l;
    try { localStorage.setItem(LANG_KEY, l); } catch (e) { /* private mode etc. */ }
    applyStatic();
    draw();
    paint();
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
  const pathOf = (n) => { const p = []; for (let x = n; x; x = x.parent) p.unshift(lbl(x)); return p.join(" › "); };

  function draw() {
    const pad = 8;
    svg.setAttribute("viewBox", `${-OUTER_R - pad} ${-OUTER_R - pad} ${2 * (OUTER_R + pad)} ${2 * (OUTER_R + pad)}`);
    svg.textContent = "";
    const gSeg = el("g", {}, svg);
    const gTxt = el("g", { "aria-hidden": "true" }, svg);

    for (const n of nodes) {
      const seg = el("path", { d: arcPath(n.r0, n.r1, n.a0, n.a1), class: "seg none", tabindex: "0", role: "button" }, gSeg);
      seg.dataset.id = n.id;
      n.titleEl = el("title", {}, seg);
      n.segEl = seg;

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
        class: "lbl none", "text-anchor": "middle", "dominant-baseline": "central",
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
    const label = other ? `${nameMine()} & ${nameOther()}` : title.trim() || rootLabel();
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

  function paint() {
    if (other) { paintCompare(); return; }
    for (const n of nodes) {
      const s = states.get(n.id) || "none";
      n.segEl.setAttribute("class", "seg " + s);
      n.textEl.setAttribute("class", "lbl " + s);
      n.segEl.setAttribute("aria-label", `${pathOf(n)}: ${stateLabel(s)}`);
      n.titleEl.textContent = `${pathOf(n)} – ${stateLabel(s)}`;
    }
    for (const s of ["yes", "maybe", "no"]) {
      const ul = document.getElementById("list-" + s);
      ul.textContent = "";
      let count = 0;
      for (const n of nodes) {
        if ((states.get(n.id) || "none") !== s) continue;
        count++;
        const li = document.createElement("li");
        li.textContent = n.parent ? `${lbl(n)} (${lbl(n.parent)})` : lbl(n);
        ul.appendChild(li);
      }
      document.getElementById("n-" + s).textContent = count ? `· ${count}` : "";
    }
  }

  // ---------- Comparison ----------
  const nameMine = () => title.trim() || t("you");
  const nameOther = () => (other && other.title.trim()) || t("otherProfile");
  const CMP_KEY = {
    "agree-yes": "cmpAgreeYes", "agree-maybe": "cmpAgreeMaybe", "agree-no": "cmpAgreeNo",
    talk: "cmpTalk", conflict: "cmpConflict", partial: "cmpPartial", none: "cmpNone",
  };
  function classify(a, b) {
    if (a === "none" && b === "none") return "none";
    if (a === "none" || b === "none") return "partial";
    if (a === b) return "agree-" + a;
    if (a === "maybe" || b === "maybe") return "talk";
    return "conflict";
  }
  function paintCompare() {
    const groups = { agree: [], talk: [], conflict: [], partial: [] };
    for (const n of nodes) {
      const a = states.get(n.id) || "none";
      const b = other.states.get(n.id) || "none";
      const c = classify(a, b);
      n.segEl.setAttribute("class", "seg " + c);
      n.textEl.setAttribute("class", "lbl cmp " + c);
      const detail = `${nameMine()}: ${stateLabel(a)}, ${nameOther()}: ${stateLabel(b)}`;
      n.segEl.setAttribute("aria-label", `${pathOf(n)}: ${detail} (${t(CMP_KEY[c])})`);
      n.titleEl.textContent = `${pathOf(n)} – ${detail}`;
      if (c !== "none") groups[c.startsWith("agree") ? "agree" : c].push({ n, c, detail });
    }
    for (const g in groups) {
      const ul = document.getElementById("list-" + g);
      ul.textContent = "";
      for (const { n, c, detail } of groups[g]) {
        const li = document.createElement("li");
        const dot = document.createElement("span");
        dot.className = "dot " + c;
        const d = document.createElement("span");
        d.className = "detail";
        d.textContent = ` (${detail})`;
        li.append(dot, " ", n.parent ? `${lbl(n)} (${lbl(n.parent)})` : lbl(n), d);
        ul.appendChild(li);
      }
      document.getElementById("n-" + g).textContent = groups[g].length ? `· ${groups[g].length}` : "";
    }
    const active = editOther ? nameOther() : nameMine();
    document.getElementById("cmp-name-a").textContent = nameMine();
    document.getElementById("cmp-name-b").textContent = nameOther();
    document.getElementById("cmp-name-a2").textContent = active;
    document.getElementById("btn-swap").textContent = t("editName", { name: editOther ? nameMine() : nameOther() });
  }
  function startCompare(data) {
    const s = new Map();
    for (const [id, st] of Object.entries(data.states || {})) if (byId.has(id) && STATE_CODE[st]) s.set(id, st);
    other = { title: typeof data.title === "string" ? data.title.slice(0, 60) : "", states: s };
    editOther = false;
    document.getElementById("compare-bar").hidden = false;
    document.getElementById("summary").hidden = true;
    document.getElementById("cmp-summary").hidden = false;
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
    updateCenter();
    paint();
  }

  // ---------- State ----------
  function cycle(id) {
    const target = other && editOther ? other.states : states;
    const cur = target.get(id) || "none";
    const next = STATES[(STATES.indexOf(cur) + 1) % STATES.length];
    if (next === "none") target.delete(id); else target.set(id, next);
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
        if (byId.has(id) && STATE_CODE[s]) states.set(id, s);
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
  function fileName(ext) {
    const base = (title.trim() || "smorgasbord").toLowerCase().replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
    return `${base || "smorgasbord"}.${ext}`;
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

  function exportJson() {
    const data = { app: "relationship-smorgasbord", version: 1, exportedAt: new Date().toISOString(), ...snapshot() };
    download(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }), fileName("json"));
  }

  function readJson(file, onData) {
    const reader = new FileReader();
    reader.onload = () => {
      let data;
      try {
        data = JSON.parse(reader.result);
        if (!data || typeof data.states !== "object") throw new Error("Format");
      } catch (e) {
        toast(t("badFile"));
        return;
      }
      onData(data);
    };
    reader.readAsText(file);
  }
  function importJson(file) {
    readJson(file, (data) => { apply(data); save(); toast(t("imported")); });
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
  titleInput.addEventListener("input", () => { title = titleInput.value; updateCenter(); if (other) paint(); save(); });
  document.getElementById("btn-png").addEventListener("click", exportPng);
  document.getElementById("btn-link").addEventListener("click", copyLink);
  document.getElementById("btn-export").addEventListener("click", exportJson);
  const fileInput = document.getElementById("file");
  document.getElementById("btn-import").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => { if (fileInput.files[0]) importJson(fileInput.files[0]); fileInput.value = ""; });

  const cmpDialog = document.getElementById("compare-dialog");
  const cmpFile = document.getElementById("file-compare");
  const cmpLink = document.getElementById("cmp-link");
  document.getElementById("btn-compare").addEventListener("click", () => {
    cmpLink.value = "";
    if (typeof cmpDialog.showModal === "function") cmpDialog.showModal();
    else { const url = window.prompt(t("pastePrompt")); if (url === null) cmpFile.click(); else compareWithLink(url); }
  });
  document.getElementById("cmp-pick-file").addEventListener("click", () => { cmpDialog.close("file"); cmpFile.click(); });
  cmpFile.addEventListener("change", () => { if (cmpFile.files[0]) readJson(cmpFile.files[0], startCompare); cmpFile.value = ""; });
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
})();
