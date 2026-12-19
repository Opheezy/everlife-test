"use strict";
/* Theme Studio: Assets Home editor.
 * Renders the same house scene as the game (scripts/tools/everlife-home-scene.js) with the
 * draft artwork, so uploads show immediately. Click a room or an object to edit its artwork
 * beside the preview; turn on "Move and resize rooms" to drag rooms onto your layout art.
 * Room positions are saved per theme in assetsHomeRooms (1000 x 1250 layout units). */
window.createEverlifeHomeEditor = ({ current, asset, picker, report, changed }) => {
  const Scene = window.EverlifeHomeScene;
  const get = id => document.getElementById(id);
  const host = get("home-editor");
  if (!Scene || !host) return { refresh() {}, show() {} };
  const stage = host.querySelector(".ah-stage");
  const scene = host.querySelector(".ah-scene");
  const panel = get("home-selection");
  const tierSelect = get("home-tier");
  const outlines = get("home-outlines");
  const editRooms = get("home-edit");
  const sampleItems = get("home-sample");
  const SLOT_LABELS = {
    parents: "Parents' home layout", home: "Home layout", luxury: "Luxury home layout", homeless: "Homeless scene",
    texture: "Wallpaper tile", desk: "Desk object", safe: "Safe", frame: "Picture frame", window: "Window view",
  };
  const SLOT_HELP = {
    layout: "1000×1250 PNG. Leave the room areas transparent so the wallpaper shows through, or paint them yourself.",
    texture: "Small PNG that repeats behind the transparent parts of the layout.",
    desk: "Transparent PNG, about 320×240. Sits on the floor of the desk or study room.",
    safe: "Transparent PNG, about 256×256. Sits in the safe or vault room.",
    frame: "Transparent PNG with a clear center, about 420×300. Award and medal icons appear inside.",
    window: "About 512×320. Shown inside the window, terrace or street view.",
  };
  const stageUrl = path => new URL(path, new URL("../unsorted/", location.href)).href;
  const SAMPLE = {
    frameIcons: [stageUrl("emoji/1f3c6.png"), stageUrl("emoji/1f396.png"), stageUrl("emoji/1f3ac.png")],
    cars: [stageUrl("emoji/1f697.png"), stageUrl("emoji/1f699.png")],
  };
  let tier = "home";
  let selection = null; // { room } or { slot, room }
  let visible = false;

  const theme = () => current();
  const art = slot => asset(theme().assetsHome?.[slot] || Scene.defaultArt(theme().id, slot));

  function setSlot(slot, path) {
    const t = theme();
    if (path) (t.assetsHome ||= {})[slot] = path;
    else if (t.assetsHome) {
      delete t.assetsHome[slot];
      if (!Object.keys(t.assetsHome).length) delete t.assetsHome;
    }
    changed();
  }

  function setRoomRect(roomId, rect) {
    const t = theme();
    const rooms = ((t.assetsHomeRooms ||= {})[tier] ||= {});
    if (rect) rooms[roomId] = rect.map(Math.round);
    else delete rooms[roomId];
    if (!Object.keys(rooms).length) delete t.assetsHomeRooms[tier];
    if (!Object.keys(t.assetsHomeRooms).length) delete t.assetsHomeRooms;
  }

  function palette() {
    const t = theme();
    for (const [name, key] of [["base", "base"], ["panel", "panel"], ["accent", "accent"], ["edge", "edge"], ["ink", "text"]]) {
      host.style.setProperty("--evl-era-" + name, t[key]);
    }
  }

  function refresh() {
    if (!visible) return;
    palette();
    const width = Math.min(Number(get("device")?.value) || 390, 520);
    stage.style.width = width + "px";
    const rooms = Scene.rooms(tier, theme());
    const counts = sampleItems.checked ? Object.fromEntries(rooms.map((r, i) => [r.id, (i % 3) + 1])) : {};
    Scene.render(scene, { tier, theme: theme(), art, content: sampleItems.checked ? SAMPLE : {}, counts });
    scene.classList.toggle("he-outlines", outlines.checked || editRooms.checked);
    scene.classList.toggle("he-editing", editRooms.checked);
    for (const el of scene.querySelectorAll(".ah-room")) {
      const room = rooms.find(r => r.id === el.dataset.room);
      el.insertAdjacentHTML("beforeend", `<span class="he-coords">${room.rect.join(", ")}</span><i class="he-handle" title="Drag to resize"></i>`);
      el.classList.toggle("he-sel", selection?.room === room.id);
    }
    scene.querySelectorAll("[data-slot]").forEach(el => el.classList.toggle("he-sel-slot", selection?.slot === el.dataset.slot));
    renderPanel(rooms);
  }

  function slotPicker(slot) {
    const section = picker(SLOT_LABELS[slot], theme().assetsHome?.[slot], path => setSlot(slot, path), true);
    if (!theme().assetsHome?.[slot]) {
      const note = document.createElement("small");
      note.className = "filename";
      note.textContent = "Using placeholder: " + Scene.defaultArt(theme().id, slot);
      section.append(note);
    }
    const help = SLOT_HELP[["parents", "home", "luxury", "homeless"].includes(slot) ? "layout" : slot];
    if (help) { const p = document.createElement("p"); p.className = "help"; p.textContent = help; section.append(p); }
    return section;
  }

  function renderPanel(rooms) {
    panel.replaceChildren();
    const head = document.createElement("h3");
    const room = selection && rooms.find(r => r.id === selection.room);
    if (!room) {
      head.textContent = Scene.TIERS[tier].label;
      const p = document.createElement("p");
      p.className = "help";
      p.textContent = "Click a room or an object in the preview to change its artwork. Uploads show here straight away.";
      panel.append(head, p, slotPicker(tier), slotPicker("texture"));
      return;
    }
    head.textContent = room.name;
    panel.append(head);
    const slots = [];
    if (selection.slot) slots.push(selection.slot);
    for (const [flag, slot] of [["desk", "desk"], ["safe", "safe"], ["frame", "frame"], ["window", "window"]]) {
      if (room[flag] && !slots.includes(slot)) slots.push(slot);
    }
    slots.push(tier, "texture");
    for (const slot of slots) panel.append(slotPicker(slot));
    // Exact position, in layout pixels.
    const box = document.createElement("div");
    box.className = "fields he-rect";
    const labels = ["X", "Y", "Width", "Height"];
    room.rect.forEach((value, i) => {
      const label = document.createElement("label");
      label.textContent = labels[i];
      const input = document.createElement("input");
      input.type = "number";
      input.min = i < 2 ? 0 : 40;
      input.max = i % 2 ? Scene.H : Scene.W;
      input.value = value;
      input.onchange = () => {
        const next = room.rect.slice();
        next[i] = Number(input.value);
        if (!Scene.validRect(next)) { report("That room would leave the 1000×1250 layout."); input.value = room.rect[i]; return; }
        setRoomRect(room.id, next);
        refresh();
      };
      label.append(input);
      box.append(label);
    });
    const reset = document.createElement("button");
    reset.type = "button";
    reset.textContent = "Reset this room";
    reset.onclick = () => { setRoomRect(room.id, null); refresh(); };
    panel.append(box, reset);
  }

  // Click to select; in edit mode drag a room to move it or its corner to resize it.
  let drag = null;
  scene.addEventListener("pointerdown", event => {
    const el = event.target.closest(".ah-room");
    if (!el) { selection = null; refresh(); return; }
    event.preventDefault();
    const rooms = Scene.rooms(tier, theme());
    const room = rooms.find(r => r.id === el.dataset.room);
    const slot = event.target.closest("[data-slot]")?.dataset.slot;
    selection = { room: room.id, slot: editRooms.checked ? undefined : slot };
    if (editRooms.checked) {
      drag = { el, room, start: room.rect.slice(), x: event.clientX, y: event.clientY,
        resize: !!event.target.closest(".he-handle"), scale: Scene.W / scene.clientWidth };
      try { scene.setPointerCapture(event.pointerId); } catch {}
    }
    refresh();
    if (drag) drag.el = scene.querySelector(`.ah-room[data-room="${room.id}"]`);
  });
  scene.addEventListener("pointermove", event => {
    if (!drag) return;
    const snap = v => Math.round(v / 5) * 5;
    const dx = (event.clientX - drag.x) * drag.scale, dy = (event.clientY - drag.y) * drag.scale;
    let [x, y, w, h] = drag.start;
    if (drag.resize) { w = snap(Math.max(60, Math.min(Scene.W - x, w + dx))); h = snap(Math.max(60, Math.min(Scene.H - y, h + dy))); }
    else { x = snap(Math.max(0, Math.min(Scene.W - w, x + dx))); y = snap(Math.max(0, Math.min(Scene.H - h, y + dy))); }
    drag.rect = [x, y, w, h];
    const pct = (v, t) => (v / t * 100).toFixed(3) + "%";
    Object.assign(drag.el.style, { left: pct(x, Scene.W), top: pct(y, Scene.H), width: pct(w, Scene.W), height: pct(h, Scene.H) });
    const coords = drag.el.querySelector(".he-coords");
    if (coords) coords.textContent = drag.rect.join(", ");
  });
  const finish = () => {
    if (!drag) return;
    if (drag.rect) { setRoomRect(drag.room.id, drag.rect); report("Moved " + drag.room.name + ". Save draft to keep it."); }
    drag = null;
    refresh();
  };
  scene.addEventListener("pointerup", finish);
  scene.addEventListener("pointercancel", finish);

  tierSelect.onchange = () => { tier = tierSelect.value; selection = null; refresh(); };
  for (const input of [outlines, editRooms, sampleItems]) input.onchange = refresh;
  get("home-reset-rooms").onclick = () => {
    if (theme().assetsHomeRooms?.[tier] && !confirm("Put every room of this layout back where the placeholder has it?")) return;
    if (theme().assetsHomeRooms) {
      delete theme().assetsHomeRooms[tier];
      if (!Object.keys(theme().assetsHomeRooms).length) delete theme().assetsHomeRooms;
    }
    refresh();
  };

  return {
    refresh,
    show(on) { visible = on; host.hidden = !on; if (on) refresh(); },
    get visible() { return visible; },
  };
};
