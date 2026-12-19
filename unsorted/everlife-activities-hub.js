/* EverLife Activities: Hub + City.
 * The Activities tab opens a hub (search, "Right now" suggestions, favorites, recent, and
 * category tiles) with a City view where each category is a district. Every activity is the
 * original row element, moved into a category drawer, so its click handler and lock state
 * are untouched. The original list stays one tap away ("List").
 *
 * Same pattern as everlife-assets-home.js: openActivities() renders the original list, every
 * wrapper adds its rows, and a microtask sorts them. Rows added later are sorted by a
 * MutationObserver. Favorites and recents are stored per browser in localStorage, not in the save. */
(() => {
  "use strict";

  const screenEl = document.getElementById("screen");
  const list = document.getElementById("sList");
  const listView = window.openActivities;
  if (!screenEl || !list || typeof listView !== "function") return;

  const MODE_KEY = "evl-acts-mode";
  const FAV_KEY = "evl-acts-favorites";
  const RECENT_KEY = "evl-acts-recent";
  const T = text => window.FL_I18N?.t?.(text) || text;
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const store = {
    get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} },
  };
  const clickSound = () => { try { if (typeof play === "function") play("choice"); } catch {} };

  // Same grouping as everlife-menu-dashboard.js, plus a district for the City view.
  const CATEGORIES = [
    { id: "premium", name: "Premium Activities", district: "The Hills", color: "#8a5cf6", keys: ["actVamp", "Vampire Mode", "actLuxury", "Luxury"] },
    { id: "family", name: "Relationships & Family", district: "Neighborhood", color: "#e2557b", keys: ["love", "adoption", "fertility", "pets"] },
    { id: "health", name: "Health & Wellness", district: "Medical Center", color: "#e0603e", keys: ["doctor", "mindbody", "surgery", "rehab", "salon", "therapy"] },
    { id: "lifestyle", name: "Lifestyle & Identity", district: "Shopping District", color: "#d98b2b", keys: ["accessories", "identity", "shopping", "social"] },
    { id: "fun", name: "Entertainment & Recreation", district: "Entertainment Row", color: "#c94fd0", keys: ["movies", "nightlife", "hunting", "zoo", "flZooTrip", "Zoo Trip", "Outdoor", "Explore Your City"] },
    { id: "travel", name: "Travel & Immigration", district: "Airport", color: "#2f9fd4", keys: ["vacation", "visitcountry", "emigrate", "[data-ecs-move]"] },
    { id: "money", name: "Money & Finance", district: "Financial District", color: "#2fae73", keys: ["currency", "loan"] },
    { id: "gambling", name: "Gambling & Betting", district: "Casino Strip", color: "#d4a72c", keys: ["gamble", "fight", "horse", "lottery", "sweepstakes"] },
    { id: "fame", name: "Fame & Creativity", district: "Studio Lot", color: "#ef8a3c", keys: ["fame_acts", "writebook", "Movie Director"] },
    { id: "legal", name: "Legal & Government", district: "Civic Center", color: "#5d7fd6", keys: ["lawsuit", "Lawyers", "flLicRow", "will", "licenses"] },
    { id: "crime", name: "Crime & Underground", district: "Back Alleys", color: "#6b6f7d", keys: ["crime", "Black Market", "actArms", "Gun Dealers"] },
    { id: "special", name: "Special Activities", district: "Old Quarter", color: "#3fb6a8", keys: ["timemachine", "pray", "Royalty", "actRoyal"] },
  ];
  // Minimum ages from openActivities (core/18), to explain why a row is locked.
  const MIN_AGE = { hunting: 6, writebook: 10, visitcountry: 18, doctor: 4, identity: 4, mindbody: 6, movies: 6, pets: 6, crime: 8, social: 13,
    love: 14, salon: 14, adoption: 21, emigrate: 18, fertility: 18, fight: 18, gamble: 18, horse: 18, loan: 18, lawsuit: 18, lottery: 18,
    nightlife: 18, pray: 18, rehab: 18, shopping: 18, sweepstakes: 18, vacation: 18, will: 18, surgery: 18, therapy: 6 };

  const label = el => (el.querySelector(".t b")?.childNodes[0]?.textContent || el.querySelector(".t b")?.textContent || el.textContent || "").trim();
  const subtitle = el => (el.querySelector(".t span")?.textContent || "").trim();
  const icon = el => el.querySelector("img")?.getAttribute("src") || "";
  const keyOf = el => el.dataset.act || el.dataset.era || el.id || "label:" + label(el);
  const locked = el => el.classList.contains("dis");
  function lockReason(el) {
    const age = MIN_AGE[el.dataset.act];
    if (age && state.age < age) return `${T("Unlocks at")} ${age}`;
    if (el.dataset.act === "licenses" && typeof driveAge === "function" && state.age < driveAge()) return `${T("Unlocks at")} ${driveAge()}`;
    return T("Not available right now");
  }

  function categorize(el, sectionName) {
    const lbl = label(el);
    for (const cat of CATEGORIES) {
      if (cat.keys.some(k => k === el.dataset.act || k === el.id || (k.startsWith("[") ? el.matches(k) : T(k) === lbl || k === lbl))) return cat.id;
    }
    // Rows from history, packs and community mods: keep their own section as a category.
    const name = sectionName && sectionName !== T("All") && sectionName !== "All" ? sectionName : "More Activities";
    return "extra:" + name;
  }

  /* ---------- state ---------- */

  let root = null;
  let els = {};
  let view = store.get(MODE_KEY, "hub") === "city" ? "city" : "hub";
  let cats = new Map();    // id -> { id, name, district, color, drawer }
  let openCat = null;
  let building = false;

  function ensureCat(id) {
    if (cats.has(id)) return cats.get(id);
    const base = CATEGORIES.find(c => c.id === id);
    const name = base ? base.name : id.slice(6);
    // Category icons live in unsorted/act/hub/<icon>.png; replace a file to change its icon.
    const iconId = base ? base.id : /18\d\d|19\d\d|era|histor|old/i.test(name) ? "history" : "more";
    const cat = { id, name, icon: `act/hub/${iconId}.png`, district: base ? base.district : name, color: base ? base.color : "#7d8597", drawer: document.createElement("div") };
    cat.drawer.className = "ac-drawer";
    cat.drawer.dataset.cat = id;
    cats.set(id, cat);
    els.drawers?.append(cat.drawer);
    return cat;
  }

  /* ---------- entry ---------- */

  function openHub() {
    store.set(MODE_KEY, view);
    teardown();
    const result = listView.apply(this, arguments);
    building = true;
    queueMicrotask(build);
    return result;
  }

  function build() {
    building = false;
    if (!list.querySelector(":scope > #actSurrender, :scope > [data-act]")) return;
    if (root && list.contains(root)) return;
    const children = [...list.children];
    root = document.createElement("div");
    root.className = "ac-root ah-vars";
    root.setAttribute("data-hm", "1");
    root.innerHTML = shellHtml();
    els = {
      search: root.querySelector(".ac-search input"),
      results: root.querySelector(".ac-results"),
      home: root.querySelector(".ac-home"),
      now: root.querySelector(".ac-now"),
      favs: root.querySelector(".ac-favs"),
      recent: root.querySelector(".ac-recent"),
      tiles: root.querySelector(".ac-tiles"),
      city: root.querySelector(".ac-city"),
      hub: root.querySelector(".ac-hub"),
      sheet: root.querySelector(".ac-sheet"),
      sheetTitle: root.querySelector(".ac-sheet-title"),
      sheetBody: root.querySelector(".ac-sheet-body"),
      drawers: root.querySelector(".ac-drawers"),
      bin: root.querySelector(".ac-bin"),
      cta: root.querySelector(".ac-cta"),
    };
    cats = new Map();
    CATEGORIES.forEach(c => ensureCat(c.id));
    let section = "";
    for (const el of children) {
      if (el.matches(".sec")) { section = el.textContent.trim(); els.bin.append(el); continue; }
      place(el, section);
    }
    list.setAttribute("data-evl-keep-list", "");
    list.setAttribute("data-evl-acts-hub", "");
    list.replaceChildren(root);
    bind();
    renderAll();
    setView(view);
    screenEl.classList.add("open");
  }

  function place(el, section) {
    if (!el || el.nodeType !== 1 || el === root) return;
    if (el.id === "actSurrender") { els.cta.append(el); return; }
    if (el.matches(".sec")) { els.bin.append(el); return; }
    if (!el.matches(".row, [data-act], [role='button']") && typeof el.onclick !== "function") {
      if (!el.textContent.trim()) { els.bin.append(el); return; }
    }
    const cat = ensureCat(categorize(el, section));
    el.dataset.acKey = keyOf(el);
    if (!el.querySelector(".ac-star")) {
      const star = document.createElement("button");
      star.type = "button";
      star.className = "ac-star";
      star.setAttribute("aria-label", T("Pin to favorites"));
      el.append(star);
    }
    cat.drawer.append(el);
  }

  /* ---------- markup ---------- */

  function shellHtml() {
    return `
      <div class="ac-top">
        <div class="ac-tabs" role="tablist">
          <button data-view="hub" role="tab">${esc(T("Hub"))}</button>
          <button data-view="city" role="tab">${esc(T("City"))}</button>
          <button data-view="list" role="tab">${esc(T("List"))}</button>
        </div>
      </div>
      <div class="ac-hub">
        <label class="ac-search"><span aria-hidden="true">&#9906;</span><input type="search" placeholder="${esc(T("Search activities"))}" aria-label="${esc(T("Search activities"))}"></label>
        <div class="ac-results" hidden></div>
        <div class="ac-home">
          <h4>${esc(T("Right now"))}</h4><div class="ac-now"></div>
          <h4>${esc(T("Favorites"))}</h4><div class="ac-favs ac-chips ac-scroll"></div>
          <div class="ac-recent-wrap"><h4>${esc(T("Recent"))}</h4><div class="ac-recent ac-chips ac-scroll"></div></div>
          <h4>${esc(T("Categories"))}</h4><div class="ac-tiles"></div>
        </div>
      </div>
      <div class="ac-city" hidden></div>
      <div class="ac-sheet" hidden>
        <div class="ac-sheet-head"><b class="ac-sheet-title"></b><button class="ac-sheet-close" aria-label="${esc(T("Close"))}">&#10005;</button></div>
        <div class="ac-sheet-body"></div>
      </div>
      <div class="ac-cta"></div>
      <div class="ac-drawers" hidden></div>
      <div class="ac-bin" hidden></div>`;
  }

  const allRows = () => [...cats.values()].flatMap(c => [...c.drawer.children].filter(r => r.dataset.acKey));
  const rowByKey = key => allRows().find(r => r.dataset.acKey === key) ||
    (openCat && [...els.sheetBody.querySelectorAll("[data-ac-key]")].find(r => r.dataset.acKey === key));
  const catOfRow = row => cats.get(row.closest(".ac-drawer")?.dataset.cat);

  const iconOrCat = row => icon(row) || catOfRow(row)?.icon || "";
  function proxy(row, extra = "") {
    const off = locked(row);
    return `<button class="ac-chip${off ? " off" : ""}" data-go="${esc(row.dataset.acKey)}">
      <img src="${esc(iconOrCat(row))}" alt=""><span>${esc(label(row))}</span>${extra}${off ? `<em>${esc(lockReason(row))}</em>` : ""}</button>`;
  }
  // Two rows with the same name (a base row and a pack row) show once.
  const uniqueByName = rows => rows.filter((r, i) => rows.findIndex(o => label(o) === label(r)) === i);

  function renderAll() {
    renderTiles();
    renderNow();
    renderPins();
    renderCity();
    syncStars();
  }

  function visibleCats() {
    return [...cats.values()].filter(c => c.drawer.children.length);
  }

  function renderTiles() {
    els.tiles.innerHTML = visibleCats().map(c => {
      const rows = [...c.drawer.children];
      const open = rows.filter(r => !locked(r)).length;
      return `<button class="ac-tile" data-cat="${esc(c.id)}" style="--c:${c.color}">
        <img src="${esc(c.icon)}" alt=""><span><b>${esc(T(c.name))}</b><i>${open === rows.length ? rows.length + " " + esc(T(rows.length === 1 ? "activity" : "activities")) : open + "/" + rows.length + " " + esc(T("available"))}</i></span></button>`;
    }).join("");
  }

  // Suggestions from the character's situation. They only point at activities; nothing is changed.
  function suggestions() {
    const s = state.stats || {};
    const out = [];
    const add = (key, reason, tone) => {
      const row = rowByKey(key);
      if (row && !locked(row) && !out.some(o => o.row === row)) out.push({ row, reason, tone });
    };
    if ((s.Health ?? 100) < 40) add("doctor", `${T("Health")} ${Math.round(s.Health)}%`, "bad");
    if ((state.addictions || []).length) add("rehab", T("Fighting an addiction"), "bad");
    if ((s.Happiness ?? 100) < 40) { add("vacation", `${T("Happiness")} ${Math.round(s.Happiness)}%`, "mid"); add("movies", `${T("Happiness")} ${Math.round(s.Happiness)}%`, "mid"); }
    if ((s.Looks ?? 100) < 35) add("salon", `${T("Looks")} ${Math.round(s.Looks)}%`, "mid");
    if ((s.Smarts ?? 100) < 35) add("mindbody", `${T("Smarts")} ${Math.round(s.Smarts)}%`, "mid");
    if (state.age >= 18 && !(state.lovers || []).length && !state.spouse) add("love", T("Single"), "mid");
    if ((state.money || 0) >= 1e7) add("actLuxury", T("Plenty of money"), "good");
    // Fill up with something not tried recently, chosen per age so it changes each year.
    const recent = store.get(RECENT_KEY, []);
    const fresh = allRows().filter(r => !locked(r) && !recent.includes(r.dataset.acKey) && r.dataset.act);
    let i = 0;
    while (out.length < 3 && fresh.length && i < 6) {
      const r = fresh[(Number(state.age) * 7 + i * 13) % fresh.length];
      if (!out.some(o => o.row === r)) out.push({ row: r, reason: T("Try something new"), tone: "new" });
      i++;
    }
    return out.slice(0, 3);
  }

  function renderNow() {
    els.now.innerHTML = suggestions().map(({ row, reason, tone }) => `
      <button class="ac-card t-${tone}" data-go="${esc(row.dataset.acKey)}">
        <img src="${esc(iconOrCat(row))}" alt=""><b>${esc(label(row))}</b><small>${esc(reason)}</small></button>`).join("");
  }

  function renderPins() {
    const favs = uniqueByName(store.get(FAV_KEY, []).map(rowByKey).filter(Boolean));
    els.favs.innerHTML = favs.length ? favs.map(r => proxy(r)).join("") : `<p class="ac-hint">${esc(T("Tap the star on any activity to pin it here."))}</p>`;
    const recent = uniqueByName(store.get(RECENT_KEY, []).map(rowByKey).filter(Boolean)).slice(0, 12);
    els.recent.innerHTML = recent.map(r => proxy(r)).join("");
    root.querySelector(".ac-recent-wrap").hidden = !recent.length;
  }

  function syncStars() {
    const favs = store.get(FAV_KEY, []);
    root.querySelectorAll(".ac-star").forEach(star => {
      const on = favs.includes(star.closest("[data-ac-key]")?.dataset.acKey);
      star.classList.toggle("on", on);
      star.textContent = on ? "\u2605" : "\u2606";
    });
  }

  /* ---------- city ---------- */

  function renderCity() {
    const districts = visibleCats();
    els.city.innerHTML = `<div class="ac-map">` + districts.map((c, i) => {
      const rows = [...c.drawer.children];
      const pic = rows.map(icon).find(Boolean);
      // Small buildings: a fixed pattern per district so the city looks the same every visit.
      const blocks = Array.from({ length: 5 }, (_, k) => {
        const h = 18 + ((i * 7 + k * 11) % 26);
        return `<i style="height:${h}px"></i>`;
      }).join("");
      return `<button class="ac-district" data-cat="${esc(c.id)}" style="--c:${c.color}">
        <span class="ac-skyline">${blocks}</span>
        ${pic ? `<img src="${esc(pic)}" alt="">` : ""}
        <b>${esc(T(c.district))}</b><small>${rows.length} ${esc(T(rows.length === 1 ? "activity" : "activities"))}</small>
      </button>`;
    }).join("") + `</div>`;
  }

  /* ---------- drawers, search, views ---------- */

  function showCat(id) {
    const cat = cats.get(id);
    if (!cat) return;
    clickSound();
    closeCat();
    openCat = id;
    els.sheetTitle.textContent = view === "city" ? `${T(cat.district)} · ${T(cat.name)}` : T(cat.name);
    els.sheetBody.replaceChildren(cat.drawer);
    for (const row of cat.drawer.children) {
      row.querySelector(".ac-lock")?.remove();
      if (locked(row)) row.insertAdjacentHTML("beforeend", `<em class="ac-lock">${esc(lockReason(row))}</em>`);
    }
    els.sheet.hidden = false;
    root.classList.add("sheet-open");
  }

  function closeCat() {
    if (!openCat) return;
    const cat = cats.get(openCat);
    if (cat) els.drawers.append(cat.drawer);
    els.sheet.hidden = true;
    root.classList.remove("sheet-open");
    openCat = null;
  }

  function search(text) {
    const q = text.trim().toLowerCase();
    els.results.hidden = !q;
    els.home.hidden = !!q;
    if (!q) return;
    const hits = allRows().filter(r => (label(r) + " " + subtitle(r)).toLowerCase().includes(q));
    els.results.innerHTML = hits.length
      ? hits.map(r => proxy(r, `<small>${esc(T(catOfRow(r)?.name || ""))}</small>`)).join("")
      : `<p class="ac-hint">${esc(T("No activity matches"))} "${esc(text.trim())}".</p>`;
  }

  function remember(key) {
    const recent = store.get(RECENT_KEY, []).filter(k => k !== key);
    recent.unshift(key);
    store.set(RECENT_KEY, recent.slice(0, 12));
  }

  function setView(next) {
    if (next === "list") { store.set(MODE_KEY, "list"); window.openActivities(); return; }
    view = next;
    store.set(MODE_KEY, view);
    closeCat();
    root.dataset.view = view;
    root.querySelectorAll("[data-view]").forEach(b => { b.classList.toggle("on", b.dataset.view === view); b.setAttribute("aria-selected", b.dataset.view === view); });
    els.hub.hidden = view !== "hub";
    els.city.hidden = view !== "city";
  }

  function bind() {
    root.querySelector(".ac-tabs").addEventListener("click", e => {
      const b = e.target.closest("[data-view]");
      if (b) { clickSound(); setView(b.dataset.view); }
    });
    els.search.addEventListener("input", () => search(els.search.value));
    // Sideways rows: a mouse wheel scrolls them sideways; touch and trackpads scroll natively.
    root.querySelectorAll(".ac-scroll").forEach(row => row.addEventListener("wheel", e => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || row.scrollWidth <= row.clientWidth) return;
      const before = row.scrollLeft;
      row.scrollLeft += e.deltaY;
      if (row.scrollLeft !== before) e.preventDefault();
    }, { passive: false }));
    root.querySelector(".ac-sheet-close").addEventListener("click", closeCat);
    root.addEventListener("click", e => {
      // Star: pin or unpin without opening the activity.
      const star = e.target.closest(".ac-star");
      if (star) {
        e.stopPropagation();
        e.preventDefault();
        const key = star.closest("[data-ac-key]").dataset.acKey;
        const favs = store.get(FAV_KEY, []);
        store.set(FAV_KEY, favs.includes(key) ? favs.filter(k => k !== key) : [key, ...favs].slice(0, 12));
        syncStars();
        renderPins();
        return;
      }
      const tile = e.target.closest("[data-cat]");
      if (tile && !tile.closest(".ac-drawer")) { showCat(tile.dataset.cat); return; }
      const go = e.target.closest("[data-go]");
      if (go) {
        const row = rowByKey(go.dataset.go);
        if (!row) return;
        if (locked(row)) { const cat = catOfRow(row); if (cat) showCat(cat.id); return; }
        remember(row.dataset.acKey);
        row.click();
        return;
      }
      const row = e.target.closest("[data-ac-key]");
      if (row && !locked(row)) remember(row.dataset.acKey);
    }, true);
  }

  /* ---------- list mode, cleanup ---------- */

  function openList() {
    store.set(MODE_KEY, "list");
    teardown();
    const result = listView.apply(this, arguments);
    queueMicrotask(() => {
      if (!list.querySelector(":scope > #actSurrender, :scope > [data-act]") || list.querySelector(".evl-acts-toggle")) return;
      const btn = document.createElement("div");
      btn.className = "shopbtn evl-acts-toggle";
      btn.setAttribute("role", "button");
      btn.tabIndex = 0;
      btn.innerHTML = `<span>${esc(T("Open Activity Hub"))}</span>`;
      btn.onclick = () => { store.set(MODE_KEY, "hub"); view = "hub"; window.openActivities(); };
      list.prepend(btn);
    });
    return result;
  }

  function teardown() {
    list.removeAttribute("data-evl-keep-list");
    list.removeAttribute("data-evl-acts-hub");
    root = null;
    openCat = null;
  }

  new MutationObserver(records => {
    if (root && !list.contains(root)) { teardown(); return; }
    if (!root || building) return;
    let added = false;
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node === root || node.parentNode !== list) continue;
        if (node.nodeType !== 1) { node.remove(); continue; }
        place(node, "");
        added = true;
      }
    }
    if (added) renderAll();
  }).observe(list, { childList: true });

  window.openActivities = function openActivities() {
    return store.get(MODE_KEY, "hub") === "list" ? openList.apply(this, arguments) : openHub.apply(this, arguments);
  };
  window.EverLifeActivitiesHub = { open: openHub, openList, categorize, suggestions: () => suggestions() };
})();
