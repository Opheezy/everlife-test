/* EverLife School screen redesign.
 * The School screen (openSchool / openCollege) gets a student ID header (tap to flip for the
 * full record), a school journey track, a "This year" suggestion and the buttons grouped by
 * purpose: Study, Social & clubs, Future, Health & trouble (Drop Out last, in warning style).
 * Every button is the original row element moved into its group, so its click handler is kept;
 * the old info pop-up still opens from the ID card. Same pattern as everlife-activities-hub.js:
 * the original screen renders, every wrapper adds its rows, then a microtask regroups them. */
(() => {
  "use strict";

  const screenEl = document.getElementById("screen");
  const list = document.getElementById("sList");
  const originalSchool = window.openSchool;
  const originalCollege = window.openCollege;
  if (!screenEl || !list || typeof originalSchool !== "function") return;

  const T = text => window.FL_I18N?.t?.(text) || text;
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const clamp = v => Math.max(0, Math.min(100, Math.round(Number(v) || 0)));

  const GROUPS = [
    { id: "study", name: "Study", hint: "1st period", keys: ["class", "study", "faculty", "science", "schedule", "golden"] },
    { id: "social", name: "Social & Clubs", hint: "Lunch", keys: ["clubs", "myclub", "cliques", "myclique", "paint", "campus"] },
    { id: "future", name: "Future", hint: "After school", keys: ["parttime", "gigs", "myjob", "publicService", "kaRow"] },
    { id: "trouble", name: "Health & Trouble", hint: "Nurse's office", keys: ["nurse", "skip", "change", "drop"] },
  ];
  const BY_LABEL = [
    [/class|study|teacher|faculty|science|schedule|diploma|tutor|exam|homework/i, "study"],
    [/clique|club|activit|campus|paint|art|music|sport|team|greek|friend/i, "social"],
    [/job|gig|work|career|service|intern|business|money/i, "future"],
    [/nurse|skip|drop|change school|detention|bully|fight/i, "trouble"],
  ];
  const STOPS = ["Elementary", "Middle", "High", "College", "Grad School"];

  const keyOf = el => el.dataset.s || el.dataset.cs || el.id || "";
  const label = el => (el.querySelector(".t b")?.childNodes[0]?.textContent || el.querySelector(".t b")?.textContent || "").trim();

  function groupOf(el) {
    const key = keyOf(el);
    const g = GROUPS.find(g => g.keys.includes(key));
    if (g) return g.id;
    const lbl = label(el);
    for (const [re, id] of BY_LABEL) if (re.test(lbl)) return id;
    return "more";
  }

  /* ---------- school facts ---------- */

  function stage(school) {
    if (school.college) return /graduate|law|medical|dental|business|veterinary|pharmacy/i.test(school.level || "") ? 4 : 3;
    const lvl = school.level || "";
    if (/elementary|primary/i.test(lvl)) return 0;
    if (/middle/i.test(lvl)) return 1;
    if (/high|secondary/i.test(lvl)) return 2;
    return state.age < 11 ? 0 : state.age < 14 ? 1 : 2; // historical "School" levels
  }
  // core/29 declares `yearsLeft` as a top-level const, so it is reachable by name from here.
  function yearsFor(school) {
    try {
      if (school.college) return Math.max(1, Math.ceil(school.years - (state.age - school.start)));
      return typeof yearsLeft === "function" ? yearsLeft() : null;
    } catch { return null; }
  }

  // One suggestion for the year, from the student's situation. It only points at a button.
  function suggestion(school, rowOf) {
    const s = state.stats || {};
    const pick = (key, text, tone) => { const row = rowOf(key); return row && !row.classList.contains("dis") ? { row, text, tone } : null; };
    return (school.grades < 40 && (school.studied ? pick("faculty", "Grades are slipping: ask a teacher for help", "bad") : pick("study", "Grades are slipping: study harder this year", "bad"))) ||
      (school.college && school.stress > 60 && pick("nurse", "Stress is high: see the nurse", "bad")) ||
      (school.popularity < 35 && (pick("cliques", "Not many friends yet: join a clique", "mid") || pick("class", "Not many friends yet: get to know your class", "mid"))) ||
      (!state.job && state.age >= 14 && (state.money || 0) < 1000 && (pick("parttime", "Old enough to work: find a part-time job", "mid"))) ||
      ((s.Smarts || 0) >= 65 && pick("science", "Sharp mind: try the Youth Science Club", "good")) ||
      (!school.club && pick("clubs", "Join an extracurricular activity", "good")) ||
      { text: school.grades >= 70 ? "Grades are strong this year" : "A steady year so far", tone: "good" };
  }

  /* ---------- build ---------- */

  let root = null;
  let building = false;
  let flipped = false;

  function wrap(original) {
    return function () {
      teardown();
      const result = original.apply(this, arguments);
      if (!building) { building = true; queueMicrotask(build); }
      return result;
    };
  }

  function build() {
    building = false;
    const info = list.querySelector(':scope > [data-s="info"], :scope > [data-cs="info"]');
    if (!info || !state.school || (root && list.contains(root))) return;
    const school = state.school;
    flipped = false;
    const children = [...list.children];
    root = document.createElement("div");
    root.className = "sc-root ah-vars";
    root.setAttribute("data-hm", "1");
    root.innerHTML = `<div class="sc-id" role="button" tabindex="0"></div><div class="sc-track"></div><div class="sc-tip"></div><div class="sc-groups"></div><div class="sc-bin" hidden></div>`;
    const bin = root.querySelector(".sc-bin");
    const buckets = new Map([...GROUPS.map(g => [g.id, []]), ["more", []]]);
    for (const el of children) {
      if (el === info || el.matches(".sec") || (!el.matches(".row, [data-s], [data-cs], [role='button']") && typeof el.onclick !== "function")) { bin.append(el); continue; }
      buckets.get(groupOf(el)).push(el);
    }
    // Drop Out always last in its group.
    const trouble = buckets.get("trouble");
    trouble.sort((a, b) => (keyOf(a) === "drop") - (keyOf(b) === "drop"));
    trouble.filter(el => keyOf(el) === "drop").forEach(el => el.classList.add("sc-warn"));

    renderGroups(buckets);
    renderId(school, info);
    renderTrack(school);
    const rowOf = key => root.querySelector(`[data-s="${key}"], [data-cs="${key}"]`);
    renderTip(suggestion(school, rowOf));

    list.setAttribute("data-evl-keep-list", "");
    list.setAttribute("data-evl-school-hub", "");
    list.replaceChildren(root);
    root.addEventListener("click", onClick);
    root.querySelector(".sc-id").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
    screenEl.classList.add("open");
  }

  function renderGroups(buckets) {
    let groups = GROUPS.map(g => ({ ...g, rows: buckets.get(g.id) }));
    if (state.school?.college) groups.find(g => g.id === "social").hint = "Campus life";
    const more = buckets.get("more");
    // A group with a single button joins its neighbour instead of standing alone.
    const social = groups.find(g => g.id === "social"), future = groups.find(g => g.id === "future");
    if (social.rows.length + future.rows.length && (social.rows.length <= 1 || future.rows.length <= 1)) {
      social.rows = [...social.rows, ...future.rows];
      social.name = "After School";
      social.hint = "Clubs & work";
      future.rows = [];
    }
    if (more.length) groups.splice(groups.length - 1, 0, { id: "more", name: "More", hint: "", rows: more });
    groups = groups.filter(g => g.rows.length);
    const host = root.querySelector(".sc-groups");
    for (const g of groups) {
      const section = document.createElement("section");
      section.className = "sc-group";
      section.dataset.group = g.id;
      section.innerHTML = `<h4>${esc(T(g.name))}${g.hint ? `<span>${esc(T(g.hint))}</span>` : ""}</h4><div class="sc-grid"></div>`;
      section.querySelector(".sc-grid").append(...g.rows);
      host.append(section);
      widen(section.querySelector(".sc-grid"));
    }
  }

  // Two-column tiles. Odd group: the last tile fills its row, or Drop Out pairs with it.
  // Even group: Drop Out gets its own full-width row.
  function widen(grid) {
    const all = [...grid.children];
    const warn = all.find(el => el.classList.contains("sc-warn"));
    const tiles = all.filter(el => el !== warn);
    all.forEach(el => el.classList.remove("sc-wide", "sc-half"));
    if (tiles.length % 2 === 0) return;
    if (warn) warn.classList.add("sc-half");
    else tiles.at(-1).classList.add("sc-wide");
  }

  function bar(name, value, invert) {
    const v = clamp(value);
    const tone = invert ? (v > 60 ? "bad" : v > 40 ? "mid" : "good") : (v >= 50 ? "good" : v >= 30 ? "mid" : "bad");
    return `<div class="sc-bar" data-tone="${tone}"><span>${esc(T(name))}</span><i><u style="width:${Math.max(3, v)}%"></u></i><b>${v}</b></div>`;
  }

  function renderId(school, info) {
    const id = root.querySelector(".sc-id");
    const years = yearsFor(school);
    const logo = info.querySelector("img")?.getAttribute("src") || "";
    const front = `
      <div class="sc-id-front">
        <div class="sc-id-head">
          ${logo ? `<img src="${esc(logo)}" alt="">` : ""}
          <div><b>${esc(T(school.level || "School"))}</b><span>${esc(school.name || "")}${school.major ? " · " + esc(school.major) : ""}</span></div>
          ${years ? `<em>${years} ${esc(T(years === 1 ? "year left" : "years left"))}</em>` : ""}
        </div>
        ${bar("Grades", school.grades)}
        ${bar("Popularity", school.popularity)}
        ${school.college && school.stress != null ? bar("Stress", school.stress, true) : ""}
        <small class="sc-flip-hint">${esc(T("Tap for your student record"))}</small>
      </div>`;
    const rows = [["School", school.name], ...(school.major ? [["Major", school.major]] : []), ["Type", school.type], ["Level", school.level], ["Years Left", years]]
      .filter(([, v]) => v != null && v !== "");
    const back = `
      <div class="sc-id-back">
        <div class="sc-id-backhead"><b>${esc(T("Student Record"))}</b><small>${esc(T("Tap to flip back"))}</small></div>
        <dl>${rows.map(([k, v]) => `<dt>${esc(T(k))}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
        <button type="button" class="sc-record">${esc(T("Open full record"))}</button>
      </div>`;
    id.innerHTML = front + back;
    id.classList.toggle("flipped", flipped);
    id.setAttribute("aria-label", T("Student ID. Tap to flip."));
    root.querySelector(".sc-bin").append(info); // the original row still opens the pop-up
    id._info = info;
  }

  function renderTrack(school) {
    const now = stage(school);
    root.querySelector(".sc-track").innerHTML = STOPS.map((name, i) =>
      `<span class="sc-stop${i < now ? " done" : i === now ? " now" : ""}"><i></i><small>${esc(T(name))}</small></span>`).join("");
  }

  function renderTip(tip) {
    const el = root.querySelector(".sc-tip");
    el.dataset.tone = tip.tone;
    el.innerHTML = `<b>${esc(T("This year"))}</b><span>${esc(T(tip.text))}</span>${tip.row ? `<i aria-hidden="true">&#8250;</i>` : ""}`;
    el.classList.toggle("go", !!tip.row);
    el._row = tip.row || null;
  }

  function flip() {
    flipped = !flipped;
    root.querySelector(".sc-id").classList.toggle("flipped", flipped);
  }

  function onClick(e) {
    const record = e.target.closest(".sc-record");
    if (record) { e.stopPropagation(); root.querySelector(".sc-id")._info?.click(); return; }
    if (e.target.closest(".sc-id")) { flip(); return; }
    const tip = e.target.closest(".sc-tip.go");
    if (tip?._row) tip._row.click();
  }

  /* ---------- cleanup ---------- */

  function teardown() {
    // Another redesigned screen may already own the list.
    if (!list.querySelector(":scope > [data-hm]:not(.sc-root)")) list.removeAttribute("data-evl-keep-list");
    list.removeAttribute("data-evl-school-hub");
    root = null;
  }

  // Rows other mods add later are placed into their group.
  new MutationObserver(records => {
    if (root && !list.contains(root)) { teardown(); return; }
    if (!root || building) return;
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node === root || node.parentNode !== list) continue;
        if (node.nodeType !== 1 || node.matches(".sec")) { node.remove?.(); continue; }
        const id = groupOf(node);
        let grid = root.querySelector(`.sc-group[data-group="${id}"] .sc-grid`) ||
          (id === "future" || id === "social" ? root.querySelector('.sc-group[data-group="social"] .sc-grid') : null) ||
          root.querySelector(".sc-group:last-child .sc-grid");
        const drop = grid?.querySelector(".sc-warn");
        if (grid) { drop ? grid.insertBefore(node, drop) : grid.append(node); widen(grid); }
      }
    }
  }).observe(list, { childList: true });

  window.openSchool = wrap(originalSchool);
  if (typeof originalCollege === "function") window.openCollege = wrap(originalCollege);
  window.EverLifeSchoolHub = { groupOf, stage, suggestion, widen };
})();
