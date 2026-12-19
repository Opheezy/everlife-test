/* EverLife relationship web.
 * The Relationships tab opens a movable, zoomable map of the people in this life.
 * Everything a person can do still runs through the original screens and actions
 * (openParent, openRelative, openFriend, openLover, openPet, openExes, parentAction,
 * spendTimeWithAll, ftPerson). The original list stays one tap away ("List").
 * Reads state only; the one field it relies on for drift, person.seenAt, is written
 * by the existing parentAction ("time", "movie", "talk", "gift"). */
(() => {
  "use strict";

  const screenEl = document.getElementById("screen");
  const list = document.getElementById("sList");
  const title = document.getElementById("sTitle");
  const sub = document.getElementById("sSub");
  const back = document.getElementById("sBack");
  const listView = window.openRelationships;
  if (!screenEl || !list || !title || !back || typeof listView !== "function") return;

  const MODE_KEY = "evl-relweb-mode";
  const HINT_KEY = "evl-relweb-hint";
  const FAR = 0.42;
  const NEAR = 1.35;
  const MIN_S = 0.3;
  const MAX_S = 2.6;
  const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const T = text => window.FL_I18N?.t?.(text) || text;
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch {} },
  };

  // Base-game helpers are global lexical bindings, so they are read with typeof guards.
  const surname = () => (typeof SURNAME !== "undefined" ? SURNAME : "");
  const famAge = p => (typeof relAge === "function" ? relAge(p) : state.age + (p.ageOffset || 0));
  const famTitle = p => {
    try { return typeof relTitle === "function" ? relTitle(p) : p.kind; } catch { return p.kind; }
  };
  const famShown = p => typeof famOn !== "function" || famOn(p);
  const offsetAge = p => Math.max(0, state.age + (p.ageOffset || 0));
  const loverRole = p => (typeof loverTitle === "function" ? loverTitle(p) : "Partner");
  const abroad = p => !!p && !!p.livesIn && p.livesIn !== state.country;
  const celeb = p => !!p?.celeb && (typeof ftOn !== "function" || ftOn());
  const mood = rel => (rel < 25 ? "sad" : rel < 40 ? "angry" : "happy");
  const health = rel => (rel >= 60 ? "good" : rel >= 40 ? "mid" : "bad");
  const neglectYears = p => (p && Number.isFinite(p.seenAt) ? Math.max(0, state.age - p.seenAt) : null);
  const deg = a => (a * Math.PI) / 180;

  let model = null;
  let cam = { x: 0, y: 0, s: 1 };
  let camLife = null;
  let lens = "health";
  let selected = null;
  let focusId = null;
  let root = null;
  let els = {};
  let tween = 0;
  let pending = null;

  /* ---------- model ---------- */

  function face(look, g, age, rel) {
    try {
      if (typeof npcFace === "function" && look) return npcFace(look, g, age, mood(rel ?? 70), "rw-canvas");
    } catch {}
    return null;
  }

  function build() {
    const nodes = [];
    const edges = [];
    const byPerson = new Map();
    const add = node => {
      nodes.push(node);
      if (node.person) byPerson.set(node.person, node);
      return node;
    };
    const link = (a, b, type) => a && b && edges.push({ a, b, type });

    try { if (typeof ftCtx === "function") ftCtx(); } catch {}

    const you = add({
      id: "you", type: "you", cluster: "you", name: state.first || T("You"), title: T("You"),
      age: state.age, rel: 100, look: state.look, g: state.gender,
    });

    const parents = (state.parents || []).map((p, i) => {
      if (!p) return null;
      return add({
        id: "p" + i, type: "parent", idx: i, person: p, cluster: "family",
        name: `${p.first} ${surname()}`.trim(), title: T(p.role || "Parent"),
        age: (p.ageAtBirth || 25) + state.age, g: p.gender, look: p.look, rel: p.rel ?? 50,
        dead: !!p.dead, side: p.role === "Father" ? "P" : "M",
      });
    });
    const dad = parents.find(n => n && n.side === "P");
    const mom = parents.find(n => n && n.side === "M");
    const living = n => n && !n.dead;
    if (dad && mom) link(dad, mom, "tree");
    parents.forEach(n => n && link(you, n, n.dead ? "tree" : "bond"));

    const fam = (state.family || []).map((p, i) => ({ p, i })).filter(({ p }) => p && famAge(p) >= 0 && famShown(p));
    const grand = fam.filter(({ p }) => p.kind === "grandparent");
    fam.forEach(({ p, i }) => {
      const node = add({
        id: "f" + i, type: "family", idx: i, person: p, kind: p.kind, cluster: "family",
        name: `${p.first} ${p.last || ""}`.trim(), title: T(famTitle(p)), role: famTitle(p), age: famAge(p), g: p.g, look: p.look,
        rel: p.rel ?? 50, dead: !!p.dead,
      });
      if (p.kind === "grandparent") node.gpIndex = grand.findIndex(x => x.p === p);
    });

    // Anchor every relative to the person they belong to (same links the family tree uses).
    nodes.filter(n => n.type === "family").forEach(n => {
      const p = n.person;
      const parentBySide = side => (side === "M" ? mom : dad) || dad || mom;
      let anchor = null;
      let type = "tree";
      switch (p.kind) {
        case "grandparent": anchor = parentBySide(n.gpIndex < 2 ? "P" : "M"); break;
        case "auntuncle": anchor = parentBySide(p.ftSide === "M" ? "M" : "P"); break;
        case "cousin": case "cousinkid": case "nibling": anchor = byPerson.get(p.ftPar) || null; break;
        default: anchor = you; type = n.dead ? "tree" : "bond";
      }
      n.anchor = anchor || you;
      link(n.anchor, n, anchor ? type : "tree");
    });

    (state.lovers || []).forEach((p, i) => {
      if (!p || p.dead) return;
      link(you, add({
        id: "l" + i, type: "lover", idx: i, person: p, cluster: "love", main: !!p.main,
        name: `${p.first} ${p.last || ""}`.trim(), title: T(loverRole(p)), age: offsetAge(p), g: p.g, look: p.look, rel: p.rel ?? 50,
      }), "bond");
    });
    if ((state.exes || []).length) {
      link(you, add({ id: "exes", type: "exes", cluster: "love", name: T("Exes"), title: `${state.exes.length}`, rel: 30, img: "love/exes.png" }), "tree");
    }
    (state.friends || []).forEach((p, i) => {
      if (!p) return;
      link(you, add({
        id: "fr" + i, type: "friend", idx: i, person: p, cluster: "friends", best: !!p.best, away: !!p.away,
        name: `${p.first} ${p.last || ""}`.trim(), title: T(p.best ? "Best Friend" : "Friend"), role: "Friend", age: offsetAge(p), g: p.g, look: p.look, rel: p.rel ?? 50,
      }), "bond");
    });
    (state.pets || []).forEach((p, i) => {
      if (!p) return;
      link(you, add({
        id: "pet" + i, type: "pet", idx: i, person: p, cluster: "pets", name: p.name,
        title: `${p.owner === "family" ? T("Family") + " " : ""}${p.breed || ""}`.trim(), rel: p.rel ?? 50, img: `pets/${p.sprite}.png`,
      }), "bond");
    });

    // Legacy: the dead from the lists above plus the late ancestors of the family tree.
    nodes.forEach(n => {
      if (n.dead) { n.ghost = true; n.cluster = "legacy"; n.diedAgo = Number.isFinite(n.person?.diedAt) ? state.age - n.person.diedAt : null; }
    });
    try {
      if (typeof ftLateAncestors === "function" && window.mods?.familyTree && window.mods?.lateAncestors) {
        const now = typeof ftNow === "function" ? ftNow() : null;
        ftLateAncestors().slice(0, 24).forEach((a, i) => add({
          id: "a" + i, type: "ancestor", person: a, cluster: "legacy", ghost: true, dead: true,
          name: `${a.first || ""} ${a.last || ""}`.trim(), title: String(a.title || "").split(" · ")[0],
          diedAgo: now != null && Number.isFinite(a.died) ? now - a.died : null, rel: 0,
        }));
      }
    } catch {}
    const ghosts = nodes.filter(n => n.ghost).length;
    if (ghosts) add({ id: "legacy", type: "legacyHub", cluster: "hub", name: T("Legacy"), title: `${ghosts}`, rel: 0 });

    layout(nodes, you);
    return { nodes, edges, you, byId: new Map(nodes.map(n => [n.id, n])) };
  }

  /* ---------- layout: sectors by circle, closeness and neglect push people outward ---------- */

  function place(n, angle, radius) {
    n.ang = angle;
    n.x = n.sx = Math.cos(deg(angle)) * radius;
    n.y = n.sy = Math.sin(deg(angle)) * radius;
  }
  const spread = (items, center, step) => items.map((n, i) => [n, center + (i - (items.length - 1) / 2) * step]);
  const distance = n => {
    const drift = Math.min(8, neglectYears(n.person) ?? 0) * 9;
    return (100 - Math.max(0, Math.min(100, n.rel))) * 0.75 + drift;
  };

  function layout(nodes, you) {
    place(you, 0, 0);
    const of = (fn) => nodes.filter(n => !n.ghost && fn(n));
    const parents = of(n => n.type === "parent");
    const single = parents.length === 1;
    parents.forEach(n => place(n, single ? 180 : n.side === "P" ? 202 : 158, 150 + distance(n) * 0.6));
    of(n => n.type === "family" && /step|ex/.test(n.kind) && /parent/.test(n.kind))
      .forEach((n, i) => place(n, 180 + (i % 2 ? 1 : -1) * (6 + i * 4), 245 + distance(n) * 0.4));
    spread(of(n => n.type === "family" && /sibling$/.test(n.kind)), 180, 11)
      .forEach(([n, a]) => place(n, a, 105 + distance(n) * 0.5));
    spread(of(n => n.kind === "child"), 118, 12).forEach(([n, a]) => place(n, a, 140 + distance(n) * 0.4));

    const anchored = (kind, radius, step, side) => {
      const groups = new Map();
      of(n => n.kind === kind).forEach(n => {
        const key = n.anchor || you;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(n);
      });
      groups.forEach((members, anchor) => {
        const base = anchor.ghost ? anchor.anchor?.ang ?? 180 : anchor.ang ?? 180;
        const lean = side ? side(anchor) : 0;
        spread(members, base + lean, step).forEach(([n, a]) => place(n, a, radius + distance(n) * 0.3));
      });
    };
    anchored("grandparent", 285, 9, a => (a.side === "P" ? 4 : a.side === "M" ? -4 : 0));
    anchored("auntuncle", 228, 9, a => (a.side === "P" ? 16 : a.side === "M" ? -16 : 0));
    anchored("nibling", 190, 9, () => 0);
    anchored("cousin", 330, 8, () => 0);
    anchored("cousinkid", 415, 7, () => 0);

    spread(of(n => n.type === "lover").sort((a, b) => b.main - a.main), -90, 16)
      .forEach(([n, a]) => place(n, a, (n.main ? 140 : 205) + distance(n) * 0.5));
    of(n => n.type === "exes").forEach(n => place(n, -62, 250));
    spread(of(n => n.type === "friend").sort((a, b) => b.best - a.best || b.rel - a.rel), -5, 15)
      .forEach(([n, a]) => place(n, a, (n.best ? 150 : 190) + distance(n) * 0.8));
    spread(of(n => n.type === "pet"), 52, 12).forEach(([n, a]) => place(n, a, 165 + distance(n) * 0.4));
    of(n => n.type === "legacyHub").forEach(n => place(n, 114, 300));

    // Legacy: two arcs below everything else, newest losses closest.
    const ghosts = nodes.filter(n => n.ghost);
    ghosts.forEach((n, i) => {
      const row = Math.floor(i / 9);
      const inRow = Math.min(9, ghosts.length - row * 9);
      place(n, 90 + ((i % 9) - (inRow - 1) / 2) * 10, 470 + row * 105);
    });

    relax(nodes.filter(n => !n.ghost), you);
    relax(ghosts, null);
  }

  function relax(nodes, fixed) {
    const size = n => (n.type === "you" ? 58 : n.type === "legacyHub" ? 44 : 46);
    for (let step = 0; step < 160; step++) {
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          let dx = b.x - a.x, dy = b.y - a.y;
          let d = Math.hypot(dx, dy);
          const min = size(a) + size(b) + 8;
          if (d >= min) continue;
          if (d < 0.01) { dx = (i % 2 ? 1 : -1) * 0.5; dy = 0.5; d = 0.7; }
          const push = (min - d) / 2;
          const ux = dx / d, uy = dy / d;
          if (a !== fixed) { a.x -= ux * push; a.y -= uy * push; }
          if (b !== fixed) { b.x += ux * push; b.y += uy * push; }
        }
      }
      for (const n of nodes) {
        if (n === fixed) continue;
        n.x += (n.sx - n.x) * 0.04;
        n.y += (n.sy - n.y) * 0.04;
      }
    }
  }

  /* ---------- rendering ---------- */

  const ICONS = {
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
    center: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',
    list: '<svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    web: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.5"/><circle cx="4.5" cy="6" r="1.8"/><circle cx="19.5" cy="6" r="1.8"/><circle cx="6" cy="19" r="1.8"/><circle cx="18" cy="18.5" r="1.8"/><path d="M10 11 6 7M14 11l4-4M10.5 14 7 17.5M13.8 13.8 16.8 17"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  };
  const LENSES = [
    ["health", "Bonds"],
    ["tree", "Family Tree"],
    ["neglect", "Neglect"],
    ["legacy", "Legacy"],
  ];
  const CLUSTERS = { family: "Family", love: "Love", friends: "Friends", pets: "Pets", legacy: "Legacy" };

  function openWeb(opts = {}) {
    store.set(MODE_KEY, "web");
    if (state.lifeId !== camLife) {
      camLife = state.lifeId;
      cam = null;
      lens = "health";
      focusId = null;
    }
    if (!opts.keepSelection) selected = null;
    try { if (typeof syncProfile === "function") syncProfile(); } catch {}
    title.textContent = T("RELATIONSHIPS");
    if (sub) sub.style.display = "none";
    back.innerHTML = typeof X_ICON !== "undefined" ? X_ICON : ICONS.close;
    back.onclick = () => screenEl.classList.remove("open");

    model = build();

    list.setAttribute("data-evl-keep-list", "");
    list.setAttribute("data-evl-relweb", "");
    screenEl.classList.add("evl-relweb-open");
    list.innerHTML = shell();
    root = list.querySelector(".rw-root");
    els = {
      view: root.querySelector(".rw-view"),
      world: root.querySelector(".rw-world"),
      svg: root.querySelector(".rw-edges"),
      ring: root.querySelector(".rw-ring"),
      sheet: root.querySelector(".rw-sheet"),
      chip: root.querySelector(".rw-focus"),
      zoom: root.querySelector(".rw-zoomval"),
      extras: root.querySelector(".rw-extras"),
    };
    renderWorld();
    bindUi();
    screenEl.classList.add("open");
    requestAnimationFrame(() => {
      if (!cam) cam = fitCamera();
      applyCamera();
      if (selected && model.byId.has(selected)) select(selected, { keepCamera: true });
      if (pending) settlePending();
    });
    if (!store.get(HINT_KEY)) {
      const hint = root.querySelector(".rw-hint");
      hint.hidden = false;
      setTimeout(() => hint.classList.add("gone"), 4200);
      store.set(HINT_KEY, "1");
    }
  }

  function shell() {
    const spendAll = state.age >= 13 && typeof spendTimeWithAll === "function";
    // data-hm keeps Lux's heritage scanner from appending "Ethnicity" lines to faces;
    // the hidden [data-exes] tells Lux's Exes mod the entry already exists (the web has its own Exes node).
    return `<div class="rw-root" data-lens="${lens}" data-hm="1"><i data-exes hidden></i>
      <div class="rw-view" tabindex="-1" aria-label="${esc(T("Relationship web"))}">
        <div class="rw-world"><svg class="rw-edges" aria-hidden="true"></svg></div>
        <div class="rw-ring rw-ui" hidden></div>
      </div>
      <div class="rw-top rw-ui">
        <div class="rw-lenses" role="tablist">${LENSES.map(([id, label]) =>
          `<button class="rw-lens${id === lens ? " on" : ""}" data-lens="${id}" role="tab" aria-selected="${id === lens}">${esc(T(label))}</button>`).join("")}</div>
        <button class="rw-focus" hidden></button>
        <div class="rw-extras" hidden></div>
      </div>
      <div class="rw-tools rw-ui">
        <button data-tool="in" aria-label="${esc(T("Zoom in"))}">${ICONS.plus}</button>
        <span class="rw-zoomval">100%</span>
        <button data-tool="out" aria-label="${esc(T("Zoom out"))}">${ICONS.minus}</button>
        <button data-tool="center" aria-label="${esc(T("Center"))}">${ICONS.center}</button>
        <button data-tool="list" aria-label="${esc(T("List view"))}">${ICONS.list}</button>
      </div>
      <div class="rw-sheet rw-ui" hidden></div>
      ${spendAll ? `<button class="rw-spendall rw-ui">${esc(T("Spend Time With All..."))}</button>` : ""}
      <div class="rw-hint" hidden>${esc(T("Drag to explore · pinch or scroll to zoom · tap someone"))}</div>
    </div>`;
  }

  function nodeHtml(n, i) {
    const h = n.type === "you" || n.ghost || n.type === "exes" || n.type === "legacyHub" ? "none" : health(n.rel);
    const years = neglectYears(n.person);
    const neglect = years == null ? "none" : years <= 1 ? "good" : years <= 4 ? "mid" : "bad";
    const badges = [
      celeb(n.person) ? '<i class="rw-badge star" title="Famous">★</i>' : "",
      n.best ? '<i class="rw-badge heart">♥</i>' : "",
      abroad(n.person) || n.away ? '<i class="rw-badge away">✈</i>' : "",
    ].join("");
    const meta = n.ghost
      ? (n.diedAgo != null ? `† ${n.diedAgo.toLocaleString("en-US")} ${T(n.diedAgo === 1 ? "year ago" : "years ago")}` : T("Deceased"))
      : n.type === "you" ? `${T("Age")} ${n.age}` : n.age != null ? `${T("Age")} ${n.age} · ${Math.round(n.rel)}%` : `${Math.round(n.rel)}%`;
    return `<button class="rw-node t-${n.type}${n.ghost ? " ghost" : ""}" data-id="${n.id}" data-h="${h}" data-n="${neglect}" data-c="${n.cluster}"
      style="left:${n.x.toFixed(1)}px;top:${n.y.toFixed(1)}px;--d:${(i % 7) * -0.6}s" aria-label="${esc(n.name)}, ${esc(n.title)}">
      <span class="rw-bob"><span class="rw-face">${n.ghost ? '<img src="ui/skull-and-bones.png" alt="">' : n.img ? `<img src="${esc(n.img)}" alt="">` : ""}</span>${badges}</span>
      <span class="rw-name">${esc(n.type === "you" ? T("You") : n.name)}</span>
      <span class="rw-role">${esc(n.type === "legacyHub" ? `${n.title} ${T("ancestors")}` : n.type === "exes" ? `${n.title} ${T("past loves")}` : n.title)}</span>
      <span class="rw-meta">${esc(meta)}</span>
    </button>`;
  }

  function renderWorld() {
    const { world, svg } = els;
    world.querySelectorAll(".rw-node, .rw-bubble, .rw-bubble-label").forEach(e => e.remove());
    const html = model.nodes.map(nodeHtml).join("") + bubbles();
    world.insertAdjacentHTML("beforeend", html);
    model.nodes.forEach(n => {
      if (n.ghost || n.img || n.type === "legacyHub") return;
      const canvas = face(n.look, n.g, n.age, n.rel);
      if (canvas) world.querySelector(`.rw-node[data-id="${n.id}"] .rw-face`)?.append(canvas);
    });
    svg.innerHTML = model.edges.map(e => {
      const target = e.b;
      const w = e.type === "bond" ? 1.4 + Math.max(0, target.rel) / 36 : 1.2;
      return `<line data-a="${e.a.id}" data-b="${e.b.id}" class="rw-edge ${e.type}${target.ghost || e.a.ghost ? " ghost" : ""}" data-h="${health(target.rel)}"
        data-n="${(() => { const y = neglectYears(target.person); return y == null ? "none" : y <= 1 ? "good" : y <= 4 ? "mid" : "bad"; })()}"
        x1="${e.a.x.toFixed(1)}" y1="${e.a.y.toFixed(1)}" x2="${e.b.x.toFixed(1)}" y2="${e.b.y.toFixed(1)}" stroke-width="${w.toFixed(2)}" vector-effect="non-scaling-stroke"/>`;
    }).join("");
    applyLens();
  }

  function bubbles() {
    const groups = {};
    model.nodes.forEach(n => {
      if (!CLUSTERS[n.cluster]) return;
      (groups[n.cluster] ||= []).push(n);
    });
    return Object.entries(groups).map(([key, members]) => {
      const cx = members.reduce((s, n) => s + n.x, 0) / members.length;
      const cy = members.reduce((s, n) => s + n.y, 0) / members.length;
      const r = Math.max(90, ...members.map(n => Math.hypot(n.x - cx, n.y - cy) + 60));
      // Labels sit outward from the center so neighbouring circles never stack their text.
      const dist = Math.hypot(cx, cy) || 1;
      const push = key === "family" || key === "legacy" ? 1 : Math.max(1, 250 / dist);
      const lx = cx * push, ly = cy * push;
      const alive = members.filter(n => !n.ghost && n.type !== "exes");
      const avg = alive.length ? alive.reduce((s, n) => s + n.rel, 0) / alive.length : 0;
      const fading = alive.filter(n => n.rel < 40).length;
      const line = key === "legacy" ? `${members.length} ${T("remembered")}`
        : `${members.length} · ${fading ? `${fading} ${T("fading")}` : T("steady")}`;
      return `<span class="rw-bubble" data-cluster="${key}" data-h="${key === "legacy" ? "none" : health(avg)}"
        style="left:${cx.toFixed(1)}px;top:${cy.toFixed(1)}px;width:${(r * 2).toFixed(0)}px;height:${(r * 2).toFixed(0)}px"></span>
        <button class="rw-bubble-label" data-cluster="${key}" style="left:${lx.toFixed(1)}px;top:${ly.toFixed(1)}px">
        <b>${esc(T(CLUSTERS[key]))}</b><span>${esc(line)}</span></button>`;
    }).join("");
  }

  function applyLens() {
    if (!root) return;
    root.dataset.lens = lens;
    root.querySelectorAll(".rw-lens").forEach(b => {
      const on = b.dataset.lens === lens;
      b.classList.toggle("on", on);
      b.setAttribute("aria-selected", on);
    });
    applyFocus();
  }

  function applyFocus() {
    const { world, chip } = els;
    const near = new Set();
    if (focusId) {
      near.add(focusId);
      model.edges.forEach(e => {
        if (e.a.id === focusId) near.add(e.b.id);
        if (e.b.id === focusId) near.add(e.a.id);
      });
    }
    world.querySelectorAll(".rw-node").forEach(el => el.classList.toggle("dim", !!focusId && !near.has(el.dataset.id)));
    world.querySelectorAll(".rw-edge").forEach(el => {
      const touches = el.dataset.a === focusId || el.dataset.b === focusId;
      el.classList.toggle("dim", !!focusId && !touches);
    });
    const node = focusId && model.byId.get(focusId);
    chip.hidden = !node;
    if (node) chip.innerHTML = `${esc(T("Focus"))}: ${esc(node.type === "you" ? T("You") : node.name)} ${ICONS.close}`;
  }

  /* ---------- camera ---------- */

  function viewSize() {
    const r = els.view.getBoundingClientRect();
    return { w: r.width || 360, h: r.height || 560 };
  }

  function fitCamera() {
    const { w, h } = viewSize();
    const inner = model.nodes.filter(n => !n.ghost && n.type !== "legacyHub" &&
      !["grandparent", "auntuncle", "cousin", "cousinkid"].includes(n.kind));
    const needX = Math.max(150, ...inner.map(n => Math.abs(n.x) + 60));
    const needY = Math.max(150, ...inner.map(n => Math.abs(n.y) + 75));
    const s = Math.max(0.5, Math.min(1.15, (w / 2) / needX, (h * 0.4) / needY));
    return { x: 0, y: 0, s };
  }

  function clampCam() {
    const { w, h } = viewSize();
    const ext = Math.max(...model.nodes.map(n => Math.hypot(n.x, n.y))) + 120;
    const limX = ext * cam.s + w * 0.35;
    const limY = ext * cam.s + h * 0.35;
    cam.x = Math.max(-limX, Math.min(limX, cam.x));
    cam.y = Math.max(-limY, Math.min(limY, cam.y));
  }

  function applyCamera() {
    if (!root || !cam) return;
    clampCam();
    const { w, h } = viewSize();
    const tx = w / 2 + cam.x, ty = h / 2 + cam.y;
    els.world.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${cam.s.toFixed(4)})`;
    els.world.style.setProperty("--rw-s", cam.s.toFixed(4));
    root.classList.toggle("far", cam.s < FAR);
    root.classList.toggle("near", cam.s > NEAR);
    root.style.setProperty("--rw-bx", `${(tx * 0.35).toFixed(1)}px`);
    root.style.setProperty("--rw-by", `${(ty * 0.35).toFixed(1)}px`);
    root.style.setProperty("--rw-bx2", `${(tx * 0.7).toFixed(1)}px`);
    root.style.setProperty("--rw-by2", `${(ty * 0.7).toFixed(1)}px`);
    els.zoom.textContent = Math.round(cam.s * 100) + "%";
    placeRing();
  }

  function zoomAt(px, py, factor) {
    const { w, h } = viewSize();
    const s = Math.max(MIN_S, Math.min(MAX_S, cam.s * factor));
    const k = s / cam.s;
    cam.x = px - w / 2 - (px - w / 2 - cam.x) * k;
    cam.y = py - h / 2 - (py - h / 2 - cam.y) * k;
    cam.s = s;
    applyCamera();
  }

  function flyTo(target, ms = 420) {
    cancelAnimationFrame(tween);
    if (reduceMotion()) { cam = { ...target }; applyCamera(); return; }
    const from = { ...cam };
    const t0 = performance.now();
    const step = now => {
      const t = Math.min(1, (now - t0) / ms);
      const e = 1 - Math.pow(1 - t, 3);
      cam = { x: from.x + (target.x - from.x) * e, y: from.y + (target.y - from.y) * e, s: from.s + (target.s - from.s) * e };
      applyCamera();
      if (t < 1) tween = requestAnimationFrame(step);
    };
    tween = requestAnimationFrame(step);
  }

  const camOn = (n, s) => ({ x: -n.x * s, y: -n.y * s - viewSize().h * 0.08, s });

  /* ---------- selection, ring and sheet ---------- */

  function actionsFor(n) {
    const quick = typeof parentAction === "function" && !n.dead &&
      (n.type === "parent" || n.type === "friend" || (n.type === "family" && n.kind !== "child"));
    const open = {
      parent: () => typeof openParent === "function" && openParent(n.idx),
      family: () => typeof openRelative === "function" && openRelative(n.idx),
      friend: () => typeof openFriend === "function" && openFriend(n.idx),
      lover: () => typeof openLover === "function" && openLover(n.idx),
      pet: () => typeof openPet === "function" && openPet(n.idx),
      exes: () => typeof openExes === "function" && openExes(),
      ancestor: () => typeof ftPerson === "function" && ftPerson(n.person, () => { screenEl.classList.remove("ft-over"); window.openRelationships(); }),
    }[n.type];
    const acts = [];
    if (quick) acts.push(["talk", "Talk"], ["time", "Time"], ["compliment", "Praise"]);
    if (n.type === "you") {
      if (typeof openFamilyTree === "function") acts.push(["tree", "Tree"]);
    } else if (n.type === "legacyHub") {
      acts.push(["legacy", "Show"]);
    } else if (open && !(n.dead && n.type !== "ancestor")) {
      acts.push(["open", n.type === "exes" ? "View" : "More"]);
    }
    if (n.type !== "legacyHub" && n.type !== "exes") acts.push(["focus", focusId === n.id ? "Unfocus" : "Focus"]);
    return { acts, open };
  }

  function select(id, opts = {}) {
    const n = model.byId.get(id);
    selected = n ? id : null;
    els.world.querySelectorAll(".rw-node.sel").forEach(e => e.classList.remove("sel"));
    els.svg.querySelectorAll(".rw-edge.hot").forEach(e => e.classList.remove("hot"));
    if (!n) { els.ring.hidden = true; els.sheet.hidden = true; root.classList.remove("has-sheet"); return; }
    els.world.querySelector(`.rw-node[data-id="${id}"]`)?.classList.add("sel");
    els.svg.querySelectorAll(`.rw-edge[data-a="${id}"], .rw-edge[data-b="${id}"]`).forEach(e => e.classList.add("hot"));
    const { acts } = actionsFor(n);
    els.ring.innerHTML = acts.map(([a, label], i) => {
      const ang = -90 + (i - (acts.length - 1) / 2) * (acts.length > 4 ? 40 : 46);
      return `<button data-act="${a}" style="--x:${(Math.cos(deg(ang)) * 74).toFixed(1)}px;--y:${(Math.sin(deg(ang)) * 74).toFixed(1)}px">${esc(T(label))}</button>`;
    }).join("");
    els.ring.hidden = !acts.length;
    els.sheet.innerHTML = sheetHtml(n);
    els.sheet.hidden = false;
    root.classList.add("has-sheet");
    if (!opts.keepCamera && cam) {
      const { w, h } = viewSize();
      const sx = w / 2 + cam.x + n.x * cam.s, sy = h / 2 + cam.y + n.y * cam.s;
      const s = cam.s < 0.75 ? 0.95 : cam.s;
      if (cam.s < 0.75 || sx < 70 || sx > w - 70 || sy < 110 || sy > h - 190) flyTo(camOn(n, s));
    }
    placeRing();
  }

  function sheetHtml(n) {
    const years = neglectYears(n.person);
    let lines = [];
    if (n.ghost) {
      lines.push(n.diedAgo != null ? `${T("Died")} ${n.diedAgo.toLocaleString("en-US")} ${T("years ago")}` : T("Deceased"));
    } else if (n.type === "you") {
      lines.push(`${model.nodes.filter(x => !x.ghost && x.person).length} ${T("people in your life")}`);
    } else if (n.type === "legacyHub") {
      lines.push(T("Everyone you have lost, and the ancestors before them."));
    } else if (n.type === "exes") {
      lines.push(T("Relationships that ended."));
    } else {
      if (abroad(n.person)) lines.push(`${T("Lives in")} ${esc((window.COUNTRIES?.[n.person.livesIn] || [n.person.livesIn])[0])}`);
      if (n.away) lines.push(T("Moved away"));
      if (n.person && "seenAt" in n.person) lines.push(years === 0 ? T("Spent time together this year") : `${T("Last time together")}: ${years} ${T(years === 1 ? "year ago" : "years ago")}`);
      else if (n.type !== "pet") lines.push(T("No time spent together yet"));
    }
    const bar = !n.ghost && n.person && n.type !== "you"
      ? `<div class="rw-bar" data-h="${health(n.rel)}"><i style="width:${Math.max(2, Math.round(n.rel))}%"></i></div>` : "";
    return `<div class="rw-sheet-head"><b>${esc(n.type === "you" ? `${state.first || ""} ${surname()}`.trim() : n.name)}</b>
      <span>${esc(n.type === "legacyHub" ? `${n.title} ${T("ancestors")}` : n.title)}${n.age != null && !n.ghost ? ` · ${T("Age")} ${n.age}` : ""}</span></div>
      ${bar}<div class="rw-sheet-lines">${lines.map(l => `<span>${l}</span>`).join("")}</div>`;
  }

  function placeRing() {
    if (!root || els.ring.hidden || !selected) return;
    const n = model.byId.get(selected);
    if (!n) return;
    const { w, h } = viewSize();
    els.ring.style.left = `${(w / 2 + cam.x + n.x * cam.s).toFixed(1)}px`;
    els.ring.style.top = `${(h / 2 + cam.y + n.y * cam.s - 6).toFixed(1)}px`;
    els.ring.classList.toggle("flip", h / 2 + cam.y + n.y * cam.s < 150);
  }

  function runAction(act) {
    const n = model.byId.get(selected);
    if (!n) return;
    try { if (typeof play === "function") play("choice"); } catch {}
    const { open } = actionsFor(n);
    if (act === "focus") {
      focusId = focusId === n.id ? null : n.id;
      applyFocus();
      if (focusId) flyTo(camOn(n, Math.max(cam.s, 0.9)));
      select(n.id, { keepCamera: true });
      return;
    }
    if (act === "legacy") { setLens("legacy"); return; }
    if (act === "tree") { typeof openFamilyTree === "function" && openFamilyTree(); return; }
    if (act === "open") { open && open(); return; }
    if (["talk", "time", "compliment"].includes(act)) {
      const p = n.person;
      // Same info object the original screens pass (openRelative, openFriend); parents use parentAction's default.
      const info = n.type === "parent" ? undefined : { role: n.role, name: n.name, g: p.g, age: n.age };
      pending = { id: n.id, rel: p.rel, life: state.lifeId, until: Date.now() + 120000 };
      try { parentAction(p, act, () => window.openRelationships(), info); } catch (err) { pending = null; console.error(err); return; }
      watchReturn();
    }
  }

  // Quick actions end in the base game's notice card. When it closes, come back to the web.
  function busy() {
    return !!document.querySelector(".notice-wrap, .ios-wrap") ||
      (typeof evWrap !== "undefined" && evWrap.classList.contains("open")) ||
      (typeof jmWrap !== "undefined" && jmWrap.classList.contains("open"));
  }
  function watchReturn() {
    const tick = () => {
      if (!pending) return;
      if (Date.now() > pending.until || pending.life !== state.lifeId) { pending = null; return; }
      if (busy()) { setTimeout(tick, 220); return; }
      const ours = root && list.contains(root);
      if (screenEl.classList.contains("open") && !ours) { pending = null; return; }
      openWeb({ keepSelection: true });
    };
    setTimeout(tick, 260);
  }
  function settlePending() {
    const p = pending;
    pending = null;
    const n = p && model.byId.get(p.id);
    if (!n || !n.person) return;
    const delta = Math.round((n.person.rel ?? 0) - (p.rel ?? 0));
    const el = els.world.querySelector(`.rw-node[data-id="${n.id}"]`);
    if (!el) return;
    el.classList.add("pulse");
    if (delta) {
      el.insertAdjacentHTML("beforeend", `<span class="rw-delta ${delta > 0 ? "up" : "down"}">${delta > 0 ? "+" : ""}${delta}</span>`);
    }
    setTimeout(() => { el.classList.remove("pulse"); el.querySelector(".rw-delta")?.remove(); }, 1800);
  }

  function setLens(next) {
    lens = next;
    if (!focusId) select(null);
    applyLens();
    if (lens === "legacy") {
      const ghosts = model.nodes.filter(n => n.ghost);
      if (ghosts.length) {
        const cy = ghosts.reduce((s, n) => s + n.y, 0) / ghosts.length;
        flyTo({ x: 0, y: -cy * 0.55, s: 0.55 });
      }
    }
    if (selected) select(selected, { keepCamera: true });
  }

  /* ---------- input ---------- */

  function bindUi() {
    const view = els.view;
    const pointers = new Map();
    let gesture = null;

    view.addEventListener("pointerdown", e => {
      if (e.target.closest(".rw-ui")) return;
      cancelAnimationFrame(tween);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { view.setPointerCapture(e.pointerId); } catch {}
      const rect = view.getBoundingClientRect();
      if (pointers.size === 1) {
        gesture = { type: "pan", sx: e.clientX, sy: e.clientY, cx: cam.x, cy: cam.y, moved: 0, target: e.target, rect };
      } else if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        gesture = { type: "pinch", d: Math.hypot(a.x - b.x, a.y - b.y), s: cam.s, rect, moved: 99 };
      }
    });
    view.addEventListener("pointermove", e => {
      if (!pointers.has(e.pointerId) || !gesture) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (gesture.type === "pan" && pointers.size === 1) {
        const dx = e.clientX - gesture.sx, dy = e.clientY - gesture.sy;
        gesture.moved = Math.max(gesture.moved, Math.hypot(dx, dy));
        if (gesture.moved > 5) {
          root.classList.add("dragging");
          cam.x = gesture.cx + dx;
          cam.y = gesture.cy + dy;
          applyCamera();
        }
      } else if (gesture.type === "pinch" && pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        const mx = (a.x + b.x) / 2 - gesture.rect.left, my = (a.y + b.y) / 2 - gesture.rect.top;
        zoomAt(mx, my, (gesture.s * (d / gesture.d)) / cam.s);
      }
    });
    const end = e => {
      if (!pointers.has(e.pointerId)) return;
      pointers.delete(e.pointerId);
      root.classList.remove("dragging");
      if (gesture?.type === "pan" && gesture.moved <= 5 && e.type === "pointerup") {
        const node = gesture.target.closest?.(".rw-node");
        const bubble = gesture.target.closest?.(".rw-bubble-label");
        if (bubble && root.classList.contains("far")) {
          const members = model.nodes.filter(n => n.cluster === bubble.dataset.cluster);
          const cx = members.reduce((s, n) => s + n.x, 0) / members.length;
          const cy = members.reduce((s, n) => s + n.y, 0) / members.length;
          if (bubble.dataset.cluster === "legacy" && lens !== "legacy") { lens = "legacy"; applyLens(); }
          flyTo({ x: -cx * 0.8, y: -cy * 0.8, s: 0.8 });
        } else if (node) {
          try { if (typeof play === "function") play("choice"); } catch {}
          select(node.dataset.id === selected ? null : node.dataset.id);
        } else {
          select(null);
        }
      }
      if (pointers.size === 1 && gesture?.type === "pinch") {
        const [p] = [...pointers.values()];
        gesture = { type: "pan", sx: p.x, sy: p.y, cx: cam.x, cy: cam.y, moved: 99, target: view, rect: gesture.rect };
      } else if (!pointers.size) gesture = null;
    };
    view.addEventListener("pointerup", end);
    view.addEventListener("pointercancel", end);
    view.addEventListener("wheel", e => {
      e.preventDefault();
      const rect = view.getBoundingClientRect();
      zoomAt(e.clientX - rect.left, e.clientY - rect.top, Math.exp(-e.deltaY * 0.0016));
    }, { passive: false });
    // Keyboard: Enter or Space on a face (click with detail 0).
    view.addEventListener("click", e => {
      const node = e.target.closest(".rw-node");
      if (node && e.detail === 0) select(node.dataset.id === selected ? null : node.dataset.id);
    });

    els.ring.addEventListener("click", e => {
      const btn = e.target.closest("[data-act]");
      if (btn) runAction(btn.dataset.act);
    });
    root.querySelector(".rw-lenses").addEventListener("click", e => {
      const btn = e.target.closest("[data-lens]");
      if (btn) setLens(btn.dataset.lens);
    });
    els.chip.addEventListener("click", () => { focusId = null; applyFocus(); });
    root.querySelector(".rw-tools").addEventListener("click", e => {
      const tool = e.target.closest("[data-tool]")?.dataset.tool;
      const { w, h } = viewSize();
      if (tool === "in") zoomAt(w / 2, h / 2, 1.3);
      else if (tool === "out") zoomAt(w / 2, h / 2, 1 / 1.3);
      else if (tool === "center") { focusId = null; applyFocus(); flyTo(fitCamera()); }
      else if (tool === "list") openList();
    });
    root.querySelector(".rw-spendall")?.addEventListener("click", () => {
      try { if (typeof play === "function") play("choice"); } catch {}
      pending = { id: "you", rel: 100, life: state.lifeId, until: Date.now() + 120000 };
      spendTimeWithAll();
      watchReturn();
    });
  }

  /* ---------- list mode and cleanup ---------- */

  function openList() {
    store.set(MODE_KEY, "list");
    teardown();
    listView();
    const btn = document.createElement("div");
    btn.className = "shopbtn evl-relweb-toggle";
    btn.setAttribute("role", "button");
    btn.tabIndex = 0;
    btn.innerHTML = `${ICONS.web}<span>${esc(T("Open Relationship Web"))}</span>`;
    btn.onclick = () => openWeb();
    list.prepend(btn);
  }

  function teardown() {
    cancelAnimationFrame(tween);
    list.removeAttribute("data-evl-keep-list");
    list.removeAttribute("data-evl-relweb");
    screenEl.classList.remove("evl-relweb-open");
    root = null;
  }

  // Rows other mods append to the Relationships list (Lux pregnancies, etc.) are moved into a
  // small dock on the web, keeping their own click handlers. Any menu that re-renders the
  // list removes the web, which releases its list settings.
  new MutationObserver(records => {
    if (root && !list.contains(root)) { teardown(); return; }
    if (!root) return;
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node === root || node.parentNode !== list) continue;
        if (node.nodeType !== 1) { node.remove(); continue; }
        els.extras.append(node);
        els.extras.hidden = false;
      }
    }
  }).observe(list, { childList: true });
  addEventListener("resize", () => { if (root) applyCamera(); });

  window.openRelationships = function openRelationships() {
    if (store.get(MODE_KEY) === "list") return openList();
    // A refresh while the web is on screen (mods call openRelationships after saves) keeps the selection.
    return openWeb({ keepSelection: !!root && list.contains(root) && screenEl.classList.contains("open") });
  };
  window.EverLifeRelationshipWeb = { open: openWeb, openList, build: () => build() };
})();
