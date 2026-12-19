/* EverLife Assets: Home + Estate Map.
 * The Assets tab opens a cutaway of where the character lives (Parents' home, Home, Luxury,
 * or Homeless). Each room holds the original Assets rows, so every row keeps its own click
 * handler and opens the same screen as before. The Estate Map pins owned property and the
 * estate rows (farms, zoo, businesses...) on a city map drawn in code, with a road to each one.
 *
 * How it stays compatible: openAssets() still renders the original list first (so every
 * wrapper that inserts rows next to #assetPay, "Misc." etc. keeps working). A microtask then
 * moves those rows into room drawers inside the same #sList, where later querySelector calls
 * still find them. Rows added later are sorted into rooms by a MutationObserver.
 *
 * Artwork comes from the active era theme (themes/eras.json -> assetsHome, editable in
 * Theme Studio). Missing slots use the placeholder art in themes/art/placeholder-home-*.png. */
(() => {
  "use strict";

  const screenEl = document.getElementById("screen");
  const list = document.getElementById("sList");
  const title = document.getElementById("sTitle");
  const listView = window.openAssets;
  const Scene = window.EverlifeHomeScene;
  if (!screenEl || !list || !title || !Scene || typeof listView !== "function") return;

  const MODE_KEY = "evl-assets-mode";
  const T = text => window.FL_I18N?.t?.(text) || text;
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch {} },
  };
  const money = n => { try { return usd(n); } catch { return "$" + Math.round(n || 0).toLocaleString("en-US"); } };
  const year = () => Number(state.birthYear) + Number(state.age);
  const clickSound = () => { try { if (typeof play === "function") play("choice"); } catch {} };

  /* ---------- artwork ---------- */

  const ART_DIR = new URL("../themes/", document.baseURI);
  function themeNow() {
    try { return window.EverlifeEraThemes?.themeAt?.(year()) || null; } catch { return null; }
  }
  function artFor(slot) {
    const theme = themeNow();
    const path = theme?.assetsHome?.[slot] || Scene.defaultArt(theme?.id, slot);
    if (!path) return "";
    try {
      const resolved = window.EverlifeEraThemes?.resolveAsset?.(path);
      if (resolved) return resolved;
    } catch {}
    return /^art\//.test(path) ? new URL(path, ART_DIR).href : path;
  }
  const cssUrl = url => (url ? `url(${JSON.stringify(url)})` : "none");

  /* ---------- where the character lives ---------- */

  function ownedHome() {
    const props = state.props || [];
    // Landlord's "Live here" setting; the first home without a setting counts as lived in, like landlord.js does.
    return props.find(p => p?.ll?.mode === "live") ||
      (!props.some(p => p?.ll?.mode === "live") ? props.find(p => !p?.ll || p.ll.mode == null) : null) || null;
  }
  const LUXURY = /mansion|castle|palace|manor|estate|penthouse|villa|chateau|château/i;
  function isLuxury(p) {
    if (!p) return false;
    if (p.royal || LUXURY.test(p.sprite || "") || LUXURY.test(p.name || "")) return true;
    try { if (typeof isPenthouse === "function" && isPenthouse(p)) return true; } catch {}
    return false;
  }
  function housing() {
    if (state.homeless) return { tier: "homeless", home: null };
    const home = state.age >= 18 ? ownedHome() : null;
    if (!home) return { tier: "parents", home: null };
    return { tier: isLuxury(home) ? "luxury" : "home", home };
  }

  /* ---------- rooms: geometry and rendering live in scripts/tools/everlife-home-scene.js ---------- */

  const TIERS = Scene.TIERS;
  const EMPTY = {
    garage: "No vehicles yet. Go Shopping to buy one.",
    estate: "You don't own any other property yet.",
    wall: "Your art, awards and medals will hang here.",
    safe: "Nothing valuable stored yet.",
    study: "No accounts here yet.",
    storage: "Nothing here yet.",
  };

  /* ---------- sorting the original rows into categories ---------- */

  const BY_ID = {
    assetBank: "study", assetPay: "study", invRow: "study", assetEmail: "study", assetSocial: "study",
    assetGaming: "study", assetSubs: "study", jewelRow: "safe", cmdRow: "safe", acFilmo: "wall", ftRow: "wall",
    flGarageRow: "garage", propsRow: "estate", hfFarmRow: "estate", hfTrainerRow: "estate",
  };
  const BY_ATTR = [
    ["data-car", "garage"], ["data-art", "wall"], ["data-medal", "wall"], ["data-heir", "safe"],
    ["data-bizrow", "estate"], ["data-own", "estate"],
  ];
  const BY_LABEL = [
    [/^(bank|payment apps|investments?|e-?mail|social media|gaming|subscription|crypto|stocks|workshop|invent)/i, "study"],
    [/garage|^car\b|motorcycle|boat|aircraft|jet|yacht|race car/i, "garage"],
    [/propert|landlord|zoo|farm|horse|ranch|stable|business|compan|empire|mine|mining|logging|timber|island|restaurant|factory|hotel|club/i, "estate"],
    [/award|filmograph|medal|family tree|trophy|discograph|book|art\b|painting|record/i, "wall"],
    [/jewel|heirloom|metal|gold|silver|belonging|collect|pantry|safe|vault|watch/i, "safe"],
  ];
  function rowLabel(el) {
    return (el.querySelector(".t b")?.childNodes[0]?.textContent || el.querySelector(".t b")?.textContent || el.textContent || "").trim();
  }
  function categorize(el) {
    if (BY_ID[el.id]) return BY_ID[el.id];
    for (const [attr, cat] of BY_ATTR) if (el.hasAttribute(attr)) return cat;
    const soon = el.dataset.soon;
    if (soon === "Landlord" || soon === "Zoo") return "estate";
    if (soon === "Race Car Garage") return "garage";
    if (soon === "Belongings") return "safe";
    const label = rowLabel(el);
    for (const [re, cat] of BY_LABEL) if (re.test(label)) return cat;
    return "storage";
  }

  /* ---------- state ---------- */

  let root = null;
  let els = {};
  let view = "home";
  let current = null;      // { tier, home, rooms: Map(roomId -> {drawer, count}) }
  let openRoom = null;
  let mapCam = null;
  let building = false;

  /* ---------- entry point ---------- */

  function isY2018() { return !!document.querySelector(".phone")?.classList.contains("y2018"); }

  function openHomeView() {
    store.set(MODE_KEY, "home");
    teardown();
    const result = listView.apply(this, arguments);
    if (isY2018()) return result;
    // Wrappers around openAssets run right after this function returns. The microtask
    // waits for them so their rows land in the list before it is sorted into rooms.
    building = true;
    queueMicrotask(build);
    return result;
  }

  function build() {
    building = false;
    // Only sort a list that is still the Assets list (a wrapper may have navigated elsewhere).
    if (!list.querySelector(":scope > #assetBank, :scope > #goShop")) return;
    if (root && list.contains(root)) return;
    const children = [...list.children];
    const shop = list.querySelector("#goShop");
    const { tier, home } = housing();
    const layout = TIERS[tier];
    current = { tier, home, rooms: new Map() };

    root = document.createElement("div");
    root.className = "ah-root";
    root.dataset.tier = tier;
    root.dataset.view = view;
    root.setAttribute("data-hm", "1");
    root.innerHTML = shellHtml(layout, home);
    els = {
      scene: root.querySelector(".ah-scene"),
      rooms: root.querySelector(".ah-rooms"),
      drawers: root.querySelector(".ah-drawers"),
      sheet: root.querySelector(".ah-sheet"),
      sheetTitle: root.querySelector(".ah-sheet-title"),
      sheetBody: root.querySelector(".ah-sheet-body"),
      bin: root.querySelector(".ah-bin"),
      city: root.querySelector(".ah-cityworld"),
      mapview: root.querySelector(".ah-mapview"),
      card: root.querySelector(".ah-card"),
      cta: root.querySelector(".ah-cta"),
    };
    for (const room of layout.rooms) {
      const drawer = document.createElement("div");
      drawer.className = "ah-drawer";
      drawer.dataset.room = room.id;
      els.drawers.append(drawer);
      current.rooms.set(room.id, { drawer, room });
    }
    for (const el of children) place(el);
    if (shop) els.cta.append(shop);

    list.setAttribute("data-evl-keep-list", "");
    list.setAttribute("data-evl-assets-home", "");
    screenEl.classList.add("evl-assets-home-open");
    list.replaceChildren(root);
    renderScene();
    bind();
    setView(view);
    screenEl.classList.add("open");
  }

  function place(el) {
    if (!el || el.nodeType !== 1 || el === root) return;
    if (el.id === "goShop" && els.cta) { els.cta.append(el); return; }
    const actionable = el.matches(".row, .shopbtn, [data-soon], [role='button']") || typeof el.onclick === "function";
    // Section headers and empty spacers are kept (hidden) so other scripts can still find them.
    if (el.matches(".sec") || (!actionable && !el.textContent.trim())) { els.bin.append(el); return; }
    const cat = actionable ? categorize(el) : "storage";
    const map = TIERS[current.tier].map;
    const slot = current.rooms.get(map[cat]) || [...current.rooms.values()][0];
    el.dataset.ahCat = cat;
    slot.drawer.append(el);
    updateBadges();
  }

  function shellHtml(layout, home) {
    const worth = (() => { try { return typeof netWorth === "function" ? netWorth() : state.money; } catch { return state.money; } })();
    const where = home ? `${home.name || T("Home")}${home.addr ? " · " + home.addr : ""}` :
      current.tier === "parents" ? T("Living with your parents") : current.tier === "homeless" ? T("Sleeping rough") : "";
    return `
      <div class="ah-top">
        <div class="ah-tabs" role="tablist">
          <button data-view="home" role="tab">${esc(T("Home"))}</button>
          <button data-view="map" role="tab">${esc(T("Estate Map"))}</button>
          <button data-view="list" role="tab">${esc(T("List"))}</button>
        </div>
        <div class="ah-worth"><span>${esc(T("Net worth"))}</span><b>${esc(money(worth))}</b></div>
      </div>
      <div class="ah-where">
        ${home && home.sprite ? `<img src="houses/${esc(home.sprite)}.png" alt="">` : ""}
        <div><b>${esc(T(layout.label))}</b><span>${esc(where)}</span></div>
      </div>
      <div class="ah-stage">
        <div class="ah-scene" role="group" aria-label="${esc(T(layout.label))}">
          <div class="ah-rooms"></div>
        </div>
        <div class="ah-mapwrap" hidden>
          <div class="ah-mapview">
            <div class="ah-cityworld"></div>
            <div class="ah-maptools">
              <button data-zoom="in" aria-label="${esc(T("Zoom in"))}">+</button>
              <button data-zoom="out" aria-label="${esc(T("Zoom out"))}">&minus;</button>
              <button data-zoom="fit" aria-label="${esc(T("Center"))}">&#9678;</button>
            </div>
          </div>
          <div class="ah-card" hidden></div>
        </div>
      </div>
      <div class="ah-sheet" hidden>
        <div class="ah-sheet-head"><b class="ah-sheet-title"></b><button class="ah-sheet-close" aria-label="${esc(T("Close"))}">✕</button></div>
        <div class="ah-sheet-body"></div>
      </div>
      <div class="ah-cta"></div>
      <div class="ah-drawers" hidden></div>
      <div class="ah-bin" hidden></div>`;
  }

  /* ---------- home scene ---------- */

  function sceneContent() {
    const frameIcons = [];
    (state.medals || []).slice(0, 2).forEach(m => m?.ico && frameIcons.push(`mil/${m.ico}.png`));
    try { (state.paintings || []).slice(0, 2).forEach(p => typeof artImg === "function" && frameIcons.push(artImg(p))); } catch {}
    if (state.acting?.films?.length) frameIcons.push("emoji/1f37f.png");
    const cars = [];
    try { (state.cars || []).slice(0, 3).forEach(c => typeof carImg === "function" && cars.push(carImg(c))); } catch {}
    return { frameIcons, cars };
  }

  function renderScene() {
    Scene.render(els.scene, { tier: current.tier, theme: themeNow(), art: artFor, label: T, content: sceneContent() });
    els.rooms = els.scene.querySelector(".ah-rooms");
    updateBadges();
  }

  function updateBadges() {
    if (!current || !els.rooms) return;
    for (const [id, { drawer }] of current.rooms) {
      const n = drawer.querySelectorAll(":scope > .row, :scope > .shopbtn, :scope > [data-soon]").length;
      const el = els.rooms.querySelector(`.ah-room[data-room="${id}"] .ah-count`);
      if (el) el.textContent = n ? String(n) : "";
      els.rooms.querySelector(`.ah-room[data-room="${id}"]`)?.classList.toggle("empty", !n);
    }
  }

  function showRoom(id) {
    const slot = current?.rooms.get(id);
    if (!slot) return;
    clickSound();
    if (openRoom) closeRoom();
    openRoom = id;
    els.sheetTitle.textContent = T(slot.room.name);
    els.sheetBody.replaceChildren(slot.drawer);
    slot.drawer.hidden = false;
    const count = slot.drawer.children.length;
    els.sheetBody.querySelector(".ah-empty")?.remove();
    if (!count) {
      const cats = Object.entries(TIERS[current.tier].map).filter(([, room]) => room === id).map(([cat]) => cat);
      const hint = document.createElement("p");
      hint.className = "ah-empty";
      hint.textContent = T(EMPTY[cats[0]] || EMPTY.storage);
      els.sheetBody.append(hint);
    }
    if (slot.room.estate) {
      const btn = document.createElement("button");
      btn.className = "ah-tomap";
      btn.textContent = T("Open Estate Map");
      btn.onclick = () => { closeRoom(); setView("map"); };
      els.sheetBody.append(btn);
    }
    els.sheet.hidden = false;
    root.classList.add("sheet-open");
    els.rooms.querySelectorAll(".ah-room").forEach(r => r.classList.toggle("sel", r.dataset.room === id));
  }

  function closeRoom() {
    if (!openRoom) return;
    const slot = current.rooms.get(openRoom);
    if (slot) els.drawers.append(slot.drawer);
    els.sheetBody.replaceChildren();
    els.sheet.hidden = true;
    root.classList.remove("sheet-open");
    els.rooms.querySelectorAll(".ah-room.sel").forEach(r => r.classList.remove("sel"));
    openRoom = null;
  }

  /* ---------- estate map: a city drawn in code, with a road to every place you own ---------- */

  // Seeded random numbers so the same life always gets the same city.
  const hash = s => [...String(s)].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  function rng(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const BUSINESS = /business|compan|restaurant|club|hotel|factory|empire|shop|store|studio|bar\b/i;

  function mapPlaces() {
    const places = [];
    const { tier, home } = current;
    if (tier === "parents") places.push({ key: "parents", kind: "parents", ring: "home", name: T("Parents' house"), sub: T("Where you live for now"), icon: "emoji/1f3e0.png", live: true });
    (state.props || []).forEach((p, i) => {
      const value = (() => { try { return typeof homeValue === "function" ? homeValue(p) : p.price; } catch { return p.price; } })();
      const ll = p.ll || {};
      let status = "ok", sub = money(value || 0);
      if (p === home) { status = "live"; sub = T("You live here") + " · " + sub; }
      else if (ll.mode === "rent" && ll.tenant) { status = "earning"; sub = `${T("Rented")}${ll.rent ? " · " + money(ll.rent) + "/" + T("mo") : ""}`; }
      else if (ll.mode === "rent") { status = "vacant"; sub = T("Looking for tenants"); }
      else if (ll.mode === "off") { status = "vacant"; sub = T("Empty") + " · " + sub; }
      if ((ll.issues || []).length || (p.cond ?? 100) < 35) { status = "repair"; sub += " · " + T("needs repairs"); }
      places.push({
        key: "p:" + (p.addr || "") + (p.sprite || "") + (p.name || "") + (p.price || ""), kind: "prop", prop: p, live: p === home,
        ring: p === home ? "home" : isLuxury(p) ? "hills" : "suburb", name: p.name || T("Property"), sub, status, forSale: !!p.forSale,
        icon: p.sprite ? `houses/${p.sprite}.png` : "emoji/1f3e0.png",
      });
    });
    for (const [, { drawer }] of current.rooms) {
      for (const row of drawer.children) {
        if (row.dataset.ahCat !== "estate" || row.id === "propsRow" || row.dataset.soon === "Landlord" || row.hasAttribute("data-own")) continue;
        const label = rowLabel(row);
        places.push({ key: "r:" + label, kind: "row", row, ring: BUSINESS.test(label) ? "town" : "country", name: label,
          sub: row.querySelector(".t span")?.textContent || "", icon: row.querySelector("img")?.getAttribute("src") || "emoji/1f4cd.png" });
      }
    }
    return places;
  }

  // Lay out downtown, then put every place on its ring and run a road to it from the avenue around downtown.
  function planCity(places) {
    const r = rng(hash(state.lifeId || state.first || "city"));
    const blocks = Math.max(3, Math.min(6, 3 + Math.ceil(places.length / 3)));
    const cell = 118, street = 24;
    const half = (blocks * cell) / 2;
    const ring = half + 70;
    const RADIUS = { home: [0, 0], town: [ring + 40, ring + 130], suburb: [ring + 150, ring + 280], hills: [ring + 260, ring + 360], country: [ring + 320, ring + 480] };
    const placed = [];
    const homeBlock = [Math.floor(blocks / 2) - (blocks % 2 ? 0 : 1), Math.floor(blocks / 2) - 1];
    for (const pl of places) {
      if (pl.ring === "home") {
        const bx = -half + homeBlock[0] * cell + cell / 2, by = -half + homeBlock[1] * cell + cell / 2;
        Object.assign(pl, { x: bx, y: by });
        placed.push(pl);
        continue;
      }
      const pr = rng(hash(pl.key));
      const [r0, r1] = RADIUS[pl.ring];
      let ang = pr() * Math.PI * 2;
      let rad = r0 + pr() * (r1 - r0);
      for (let tries = 0; tries < 24; tries++) {
        const x = Math.cos(ang) * rad, y = Math.sin(ang) * rad;
        if (placed.every(o => Math.hypot(o.x - x, o.y - y) > 160)) break;
        ang += 0.42;
        if (tries % 6 === 5) rad += 70;
      }
      Object.assign(pl, { x: Math.cos(ang) * rad, y: Math.sin(ang) * rad, ang });
      placed.push(pl);
    }
    // Road: from where the place's direction meets the avenue, curving out to the place.
    for (const pl of places) {
      if (pl.ring === "home") continue;
      const dx = Math.cos(pl.ang), dy = Math.sin(pl.ang);
      const k = ring / Math.max(Math.abs(dx), Math.abs(dy));
      const sx = dx * k, sy = dy * k;
      const mx = (sx + pl.x) / 2, my = (sy + pl.y) / 2;
      const bend = (rng(hash(pl.key + "bend"))() - 0.5) * 160;
      const len = Math.hypot(pl.x - sx, pl.y - sy) || 1;
      const cx = mx + (-(pl.y - sy) / len) * bend, cy = my + ((pl.x - sx) / len) * bend;
      pl.road = `M${sx.toFixed(1)} ${sy.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${pl.x.toFixed(1)} ${pl.y.toFixed(1)}`;
      pl.roadLen = len * 1.15;
    }
    const extent = Math.max(ring + 200, ...places.map(p => Math.hypot(p.x, p.y) + 160));
    // River across the map, away from the middle of downtown.
    const side = r() < 0.5 ? -1 : 1;
    const ry = side * (half * 0.55 + r() * half * 0.5);
    const river = `M${-extent - 200} ${(ry + (r() - 0.5) * 300).toFixed(0)} C${(-extent * 0.4).toFixed(0)} ${(ry - side * 260).toFixed(0)} ${(extent * 0.3).toFixed(0)} ${(ry + side * 220).toFixed(0)} ${extent + 200} ${(ry + (r() - 0.5) * 300).toFixed(0)}`;
    // Buildings, parks and trees for texture.
    const buildings = [], parks = [];
    const parkAt = Math.floor(r() * blocks * blocks);
    for (let gx = 0; gx < blocks; gx++) for (let gy = 0; gy < blocks; gy++) {
      const x0 = -half + gx * cell + street / 2, y0 = -half + gy * cell + street / 2, size = cell - street;
      if (gx * blocks + gy === parkAt && !(gx === homeBlock[0] && gy === homeBlock[1])) { parks.push([x0, y0, size, size]); continue; }
      const n = 2 + Math.floor(r() * 3);
      for (let i = 0; i < n; i++) {
        const w = size * (0.3 + r() * 0.35), h = size * (0.3 + r() * 0.35);
        buildings.push([x0 + r() * (size - w), y0 + r() * (size - h), w, h, r()]);
      }
    }
    const trees = [];
    for (let i = 0; i < 170; i++) {
      const a = r() * Math.PI * 2, d = ring + 30 + r() * (extent - ring);
      const x = Math.cos(a) * d, y = Math.sin(a) * d;
      if (places.some(p => Math.hypot(p.x - x, p.y - y) < 70)) continue;
      trees.push([x, y, 7 + r() * 9]);
    }
    const fields = places.filter(p => p.ring === "country").map(p => [p.x - 90, p.y - 70, 180, 140, rng(hash(p.key + "f"))()]);
    const hills = places.filter(p => p.ring === "hills").map(p => [p.x, p.y, 120 + rng(hash(p.key + "h"))() * 60]);
    return { blocks, cell, street, half, ring, extent, river, buildings, parks, trees, fields, hills };
  }

  const seenKey = () => "evl-estate-seen-" + (state.lifeId || "life");
  function renderMap() {
    const places = mapPlaces();
    const city = planCity(places);
    els.mapPlaces = places;
    els.mapPlan = city;
    let seen = [];
    try { seen = JSON.parse(store.get(seenKey()) || "[]"); } catch {}
    const fresh = new Set(places.filter(p => !seen.includes(p.key)).map(p => p.key));
    const { half, ring, extent, cell, blocks } = city;
    const E = extent + 260;
    const grid = [];
    for (let i = 0; i <= blocks; i++) {
      const v = -half + i * cell;
      grid.push(`M${-half} ${v}H${half}`, `M${v} ${-half}V${half}`);
    }
    const highways = [0, 1, 2, 3].map(q => {
      const a = q * Math.PI / 2 + (rng(hash((state.lifeId || "") + q))() - 0.5) * 0.5;
      const dx = Math.cos(a), dy = Math.sin(a), k = ring / Math.max(Math.abs(dx), Math.abs(dy));
      return `M${(dx * k).toFixed(0)} ${(dy * k).toFixed(0)} L${(dx * E).toFixed(0)} ${(dy * E).toFixed(0)}`;
    });
    const ownRoads = places.filter(p => p.road).map(p =>
      `<path class="ah-road own${fresh.has(p.key) ? " fresh" : ""}${p.live ? " live" : ""}" d="${p.road}" style="--len:${p.roadLen.toFixed(0)}"/>`).join("");
    const svg = `<svg class="ah-city" viewBox="${-E} ${-E} ${2 * E} ${2 * E}" width="${2 * E}" height="${2 * E}" style="left:${-E}px;top:${-E}px" aria-hidden="true">
      <rect class="ah-land" x="${-E}" y="${-E}" width="${2 * E}" height="${2 * E}"/>
      ${city.hills.map(([x, y, rr]) => `<circle class="ah-hill" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rr.toFixed(0)}"/><circle class="ah-hill2" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(rr * 0.62).toFixed(0)}"/>`).join("")}
      ${city.fields.map(([x, y, w, h, t]) => `<rect class="ah-field" x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w}" height="${h}" rx="10" transform="rotate(${((t - 0.5) * 30).toFixed(0)} ${(x + w / 2).toFixed(0)} ${(y + h / 2).toFixed(0)})"/>`).join("")}
      <path class="ah-river" d="${city.river}"/>
      ${city.trees.map(([x, y, rr]) => `<circle class="ah-tree" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rr.toFixed(1)}"/>`).join("")}
      <rect class="ah-downtown" x="${-half - 30}" y="${-half - 30}" width="${2 * half + 60}" height="${2 * half + 60}" rx="40"/>
      ${city.parks.map(([x, y, w, h]) => `<rect class="ah-park" x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w}" height="${h}" rx="12"/>`).join("")}
      ${city.buildings.map(([x, y, w, h, t]) => `<rect class="ah-bld${t > 0.7 ? " tall" : ""}" x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" rx="3"/>`).join("")}
      <g class="ah-roads">
        ${highways.map(d => `<path class="ah-road hw" d="${d}"/>`).join("")}
        <rect class="ah-road avenue" x="${-ring}" y="${-ring}" width="${2 * ring}" height="${2 * ring}" rx="60" fill="none"/>
        <path class="ah-road street" d="${grid.join("")}"/>
        ${ownRoads}
      </g>
    </svg>`;
    const pins = places.map((it, i) => `
      <button class="ah-pin s-${it.status || "ok"}${it.live ? " live" : ""}${fresh.has(it.key) ? " fresh" : ""}" data-pin="${i}" style="left:${it.x.toFixed(1)}px;top:${it.y.toFixed(1)}px">
        <img src="${esc(it.icon)}" alt=""><span>${esc(it.name)}</span>${it.forSale ? `<i>${esc(T("For sale"))}</i>` : ""}
      </button>`).join("");
    els.city.innerHTML = svg + pins + (places.length ? "" : `<p class="ah-mapempty">${esc(T("Nothing on the map yet."))}</p>`);
    store.set(seenKey(), JSON.stringify([...new Set([...seen, ...places.map(p => p.key)])].slice(-300)));
    mapCam = null;
    requestAnimationFrame(() => { mapCam = fitMap(); applyMapCam(); });
  }

  function fitMap() {
    const v = els.mapview, w = v.clientWidth || 360, h = v.clientHeight || 500;
    const xs = els.mapPlaces.map(p => p.x), ys = els.mapPlaces.map(p => p.y);
    const half = els.mapPlan.ring;
    const minX = Math.min(-half, ...xs), maxX = Math.max(half, ...xs);
    const minY = Math.min(-half, ...ys), maxY = Math.max(half, ...ys);
    // Pins keep their screen size, so leave room for them (and their labels) in screen pixels.
    const s = Math.max(0.15, Math.min(1.2, (w - 140) / (maxX - minX), (h - 150) / (maxY - minY)));
    return { x: -((minX + maxX) / 2) * s, y: -((minY + maxY) / 2) * s + 24, s };
  }

  function applyMapCam() {
    if (!mapCam || !els.city) return;
    const v = els.mapview, w = v.clientWidth, h = v.clientHeight;
    const lim = (els.mapPlan.extent + 100) * mapCam.s;
    mapCam.x = Math.max(-lim, Math.min(lim, mapCam.x));
    mapCam.y = Math.max(-lim, Math.min(lim, mapCam.y));
    els.city.style.transform = `translate(${(w / 2 + mapCam.x).toFixed(1)}px, ${(h / 2 + mapCam.y).toFixed(1)}px) scale(${mapCam.s.toFixed(4)})`;
    els.city.style.setProperty("--ah-s", mapCam.s.toFixed(4));
    els.mapview.classList.toggle("far", mapCam.s < 0.2);
  }

  function zoomMap(px, py, factor) {
    const v = els.mapview, w = v.clientWidth, h = v.clientHeight;
    const s = Math.max(0.15, Math.min(2.5, mapCam.s * factor)), k = s / mapCam.s;
    mapCam.x = px - w / 2 - (px - w / 2 - mapCam.x) * k;
    mapCam.y = py - h / 2 - (py - h / 2 - mapCam.y) * k;
    mapCam.s = s;
    applyMapCam();
  }

  function showCard(it) {
    if (!it) { els.card.hidden = true; return; }
    const action = it.kind === "prop" ? T("Manage") : it.kind === "row" ? T("Open") : "";
    els.card.innerHTML = `<div class="ah-card-head">${it.icon ? `<img src="${esc(it.icon)}" alt="">` : ""}<div><b>${esc(it.name)}</b><span>${esc(it.sub || "")}</span></div></div>
      ${action ? `<button class="ah-card-go">${esc(action)}</button>` : ""}`;
    els.card.hidden = false;
    const go = els.card.querySelector(".ah-card-go");
    if (go) go.onclick = () => {
      clickSound();
      if (it.kind === "prop") {
        if (typeof openPropertyScreen === "function") openPropertyScreen(it.prop);
        else if (typeof openProperties === "function") openProperties();
      } else if (it.kind === "row") it.row.click();
    };
  }

  function bindMap() {
    const viewport = els.mapview;
    const pointers = new Map();
    let g = null;
    viewport.querySelector(".ah-maptools").addEventListener("click", e => {
      const z = e.target.closest("[data-zoom]")?.dataset.zoom;
      if (!z || !mapCam) return;
      const w = viewport.clientWidth, h = viewport.clientHeight;
      if (z === "in") zoomMap(w / 2, h / 2, 1.35);
      else if (z === "out") zoomMap(w / 2, h / 2, 1 / 1.35);
      else { mapCam = fitMap(); applyMapCam(); }
    });
    viewport.addEventListener("pointerdown", e => {
      if (e.target.closest(".ah-maptools") || !mapCam) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { viewport.setPointerCapture(e.pointerId); } catch {}
      const rect = viewport.getBoundingClientRect();
      if (pointers.size === 1) g = { t: "pan", sx: e.clientX, sy: e.clientY, cx: mapCam.x, cy: mapCam.y, moved: 0, target: e.target, rect };
      else if (pointers.size === 2) { const [a, b] = [...pointers.values()]; g = { t: "pinch", d: Math.hypot(a.x - b.x, a.y - b.y), s: mapCam.s, moved: 99, rect }; }
    });
    viewport.addEventListener("pointermove", e => {
      if (!pointers.has(e.pointerId) || !g) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (g.t === "pan" && pointers.size === 1) {
        const dx = e.clientX - g.sx, dy = e.clientY - g.sy;
        g.moved = Math.max(g.moved, Math.hypot(dx, dy));
        if (g.moved > 5) { viewport.classList.add("dragging"); mapCam.x = g.cx + dx; mapCam.y = g.cy + dy; applyMapCam(); }
      } else if (g.t === "pinch" && pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        zoomMap((a.x + b.x) / 2 - g.rect.left, (a.y + b.y) / 2 - g.rect.top, (g.s * Math.hypot(a.x - b.x, a.y - b.y) / g.d) / mapCam.s);
      }
    });
    const end = e => {
      if (!pointers.has(e.pointerId)) return;
      pointers.delete(e.pointerId);
      viewport.classList.remove("dragging");
      if (g?.t === "pan" && g.moved <= 5 && e.type === "pointerup") {
        const pin = g.target.closest?.("[data-pin]");
        viewport.querySelectorAll(".ah-pin.sel").forEach(x => x.classList.remove("sel"));
        if (pin) { clickSound(); pin.classList.add("sel"); showCard(els.mapPlaces[+pin.dataset.pin]); }
        else showCard(null);
      }
      if (!pointers.size) g = null;
    };
    viewport.addEventListener("pointerup", end);
    viewport.addEventListener("pointercancel", end);
    viewport.addEventListener("wheel", e => {
      e.preventDefault();
      if (!mapCam) return;
      const rect = viewport.getBoundingClientRect();
      zoomMap(e.clientX - rect.left, e.clientY - rect.top, Math.exp(-e.deltaY * 0.0016));
    }, { passive: false });
    viewport.addEventListener("click", e => {
      if (e.detail !== 0) return;
      const pin = e.target.closest("[data-pin]");
      if (pin) showCard(els.mapPlaces[+pin.dataset.pin]);
    });
  }

  /* ---------- views and input ---------- */

  function setView(next) {
    // Switching goes through window.openAssets so wrappers added by content packs run too.
    if (next === "list") { store.set(MODE_KEY, "list"); window.openAssets(); return; }
    view = next;
    root.dataset.view = view;
    root.querySelectorAll("[data-view]").forEach(b => {
      b.classList.toggle("on", b.dataset.view === view);
      b.setAttribute("aria-selected", b.dataset.view === view);
    });
    closeRoom();
    els.scene.hidden = view !== "home";
    root.querySelector(".ah-mapwrap").hidden = view !== "map";
    root.querySelector(".ah-where").hidden = view !== "home";
    if (view === "map") renderMap();
  }

  function bind() {
    root.querySelector(".ah-tabs").addEventListener("click", e => {
      const b = e.target.closest("[data-view]");
      if (b) { clickSound(); setView(b.dataset.view); }
    });
    els.rooms.addEventListener("click", e => {
      const r = e.target.closest(".ah-room");
      if (r) showRoom(r.dataset.room);
    });
    root.querySelector(".ah-sheet-close").addEventListener("click", closeRoom);
    bindMap();
  }

  /* ---------- list mode, cleanup ---------- */

  function openList() {
    store.set(MODE_KEY, "list");
    teardown();
    const result = listView.apply(this, arguments);
    if (isY2018()) return result;
    queueMicrotask(() => {
      if (!list.querySelector(":scope > #assetBank, :scope > #goShop") || list.querySelector(".evl-assets-toggle")) return;
      const btn = document.createElement("div");
      btn.className = "shopbtn evl-assets-toggle";
      btn.setAttribute("role", "button");
      btn.tabIndex = 0;
      btn.innerHTML = `<span>${esc(T("Open Home View"))}</span>`;
      btn.onclick = () => { view = "home"; store.set(MODE_KEY, "home"); window.openAssets(); };
      list.prepend(btn);
    });
    return result;
  }

  function teardown() {
    list.removeAttribute("data-evl-keep-list");
    list.removeAttribute("data-evl-assets-home");
    screenEl.classList.remove("evl-assets-home-open");
    root = null;
    openRoom = null;
  }

  new MutationObserver(records => {
    if (root && !list.contains(root)) { teardown(); return; }
    if (!root || building) return;
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node === root || node.parentNode !== list) continue;
        if (node.nodeType !== 1) { node.remove(); continue; }
        place(node);
      }
    }
  }).observe(list, { childList: true });

  window.openAssets = function openAssets() {
    return store.get(MODE_KEY) === "list" ? openList.apply(this, arguments) : openHomeView.apply(this, arguments);
  };
  window.EverLifeAssetsHome = { open: openHomeView, openList, housing, categorize, artFor };
})();
