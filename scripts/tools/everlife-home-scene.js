/* Shared Assets Home scene: room geometry and rendering, used by the game
 * (unsorted/everlife-assets-home.js) and by Theme Studio's house preview.
 * A theme can move or resize rooms with assetsHomeRooms: { tier: { roomId: [x, y, w, h] } }
 * in 1000 x 1250 layout units (the size of the layout artwork). */
(() => {
  "use strict";
  const W = 1000, H = 1250;
  const TIERS = {
    parents: {
      label: "Parents' Home",
      rooms: [
        { id: "room", name: "Your Room", rect: [80, 360, 410, 360], frame: [0.5, 0.3] },
        { id: "desk", name: "Family Desk", rect: [510, 360, 410, 360], desk: true },
        { id: "garage", name: "Family Garage", rect: [80, 740, 620, 420], cars: true },
        { id: "window", name: "Window", rect: [720, 740, 200, 200], window: true, estate: true },
      ],
      map: { study: "desk", safe: "room", wall: "room", storage: "room", garage: "garage", estate: "window" },
    },
    home: {
      label: "Home",
      rooms: [
        { id: "desk", name: "Desk", rect: [80, 180, 410, 380], desk: true },
        { id: "safe", name: "Closet & Safe", rect: [510, 180, 410, 380], safe: true },
        { id: "wall", name: "Living Room", rect: [80, 580, 540, 320], frame: [0.5, 0.42] },
        { id: "window", name: "Window", rect: [640, 580, 280, 320], window: true, estate: true },
        { id: "garage", name: "Parking", rect: [80, 920, 840, 260], cars: true },
      ],
      map: { study: "desk", safe: "safe", storage: "safe", wall: "wall", garage: "garage", estate: "window" },
    },
    luxury: {
      label: "Luxury Home",
      rooms: [
        { id: "gallery", name: "Gallery", rect: [60, 280, 340, 320], frame: [0.5, 0.4] },
        { id: "study", name: "Study", rect: [420, 280, 280, 320], desk: true },
        { id: "vault", name: "Vault", rect: [720, 280, 220, 320], safe: true },
        { id: "terrace", name: "Terrace", rect: [60, 620, 440, 280], window: true, estate: true },
        { id: "lounge", name: "Lounge", rect: [520, 620, 420, 280] },
        { id: "garage", name: "Garage", rect: [60, 920, 880, 260], cars: true },
      ],
      map: { study: "study", safe: "vault", storage: "lounge", wall: "gallery", garage: "garage", estate: "terrace" },
    },
    homeless: {
      label: "No Fixed Address",
      rooms: [
        { id: "street", name: "The City", rect: [60, 120, 880, 420], window: true, estate: true },
        { id: "bag", name: "Your Bag", rect: [300, 700, 400, 360] },
      ],
      map: { study: "bag", safe: "bag", storage: "bag", wall: "bag", garage: "bag", estate: "street" },
    },
  };
  // Which artwork slot each part of the scene shows (Theme Studio uses this to jump to the slot).
  const SLOT_OF = { desk: "desk", safe: "safe", frame: "frame", window: "window" };
  const SLOTS = ["parents", "home", "luxury", "homeless", "texture", "desk", "safe", "frame", "window"];
  // Placeholder art (themes/art) for slots a theme leaves blank. Texture and desk follow the era.
  const ERA_ART = { victorian: "1800s", industrial: "1900s", "mid-century": "1950s", digital: "1980s", contemporary: "2000s" };
  function defaultArt(themeId, slot) {
    const era = ERA_ART[themeId] || "2000s";
    if (slot === "texture" || slot === "desk") return `art/placeholder-home-${slot}-${era}.png`;
    return SLOTS.includes(slot) ? `art/placeholder-home-${slot}.png` : "";
  }

  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const url = u => (u ? `url(${JSON.stringify(u)})` : "none");
  const validRect = r => Array.isArray(r) && r.length === 4 && r.every(Number.isFinite) &&
    r[0] >= 0 && r[1] >= 0 && r[2] >= 40 && r[3] >= 40 && r[0] + r[2] <= W && r[1] + r[3] <= H;

  // Rooms for a tier with the theme's overrides applied.
  function rooms(tier, theme) {
    const custom = theme?.assetsHomeRooms?.[tier] || {};
    return TIERS[tier].rooms.map(room => ({ ...room, rect: validRect(custom[room.id]) ? custom[room.id].map(Math.round) : room.rect.slice() }));
  }

  /* render(scene, options)
   *  scene: the .ah-scene element. options: { tier, theme, art(slot) -> url, label(text) -> text,
   *  content: { frameIcons: [src], cars: [src] }, counts: { roomId: n } } */
  function render(scene, { tier, theme, art, label = t => t, content = {}, counts = {} }) {
    scene.style.setProperty("--ah-texture", url(art("texture")));
    scene.style.setProperty("--ah-layout", url(art(tier)));
    scene.dataset.tier = tier;
    let host = scene.querySelector(".ah-rooms");
    if (!host) { host = document.createElement("div"); host.className = "ah-rooms"; scene.append(host); }
    const pct = (v, total) => (v / total * 100).toFixed(3) + "%";
    host.innerHTML = rooms(tier, theme).map(room => {
      const [x, y, w, h] = room.rect;
      const parts = [];
      if (room.window) parts.push(`<span class="ah-window" data-slot="window" style="background-image:${esc(url(art("window")))}"></span>`);
      if (room.desk) parts.push(`<img class="ah-prop ah-desk" data-slot="desk" src="${esc(art("desk"))}" alt="">`);
      if (room.safe) parts.push(`<img class="ah-prop ah-safe" data-slot="safe" src="${esc(art("safe"))}" alt="">`);
      if (room.frame) {
        const pics = (content.frameIcons || []).slice(0, 3).map(src => `<img src="${esc(src)}" alt="">`).join("");
        parts.push(`<span class="ah-frame" data-slot="frame" style="left:${room.frame[0] * 100}%;top:${room.frame[1] * 100}%;background-image:${esc(url(art("frame")))}"><span class="ah-frame-pics">${pics}</span></span>`);
      }
      if (room.cars && (content.cars || []).length) {
        parts.push(`<span class="ah-cars">${content.cars.slice(0, 3).map(src => `<img src="${esc(src)}" alt="">`).join("")}</span>`);
      }
      const n = counts[room.id] || 0;
      return `<button class="ah-room${n ? "" : " empty"}" data-room="${room.id}" style="left:${pct(x, W)};top:${pct(y, H)};width:${pct(w, W)};height:${pct(h, H)}" aria-label="${esc(label(room.name))}">
        ${parts.join("")}
        <span class="ah-plaque"><b>${esc(label(room.name))}</b><i class="ah-count">${n || ""}</i></span>
      </button>`;
    }).join("");
  }

  window.EverlifeHomeScene = { W, H, TIERS, SLOTS, SLOT_OF, rooms, render, validRect, defaultArt };
})();
