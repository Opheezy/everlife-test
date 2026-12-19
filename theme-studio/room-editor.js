"use strict";
/* Theme Studio: Job rooms editor (Employment Office and Workplace).
 * Shows the game's own scene (unsorted/everlife-career-rooms.js) with the draft artwork, takes an upload for the background
 * and the front of each room in each of its three eras, and downloads the built-in drawings as templates.
 * Saved in themes/eras.json under careerRooms: { old|mid|modern: { officeBack, officeFront, workBack, workFront } }. */
window.createEverlifeRoomEditor = ({ config, asset, picker, report, changed, download, writeFile }) => {
  const Art = window.EverLifeRooms?.art;
  const get = id => document.getElementById(id);
  const host = get("room-editor");
  if (!Art || !host) return { refresh() {}, show() {} };
  const roomSelect = get("room-name"), eraSelect = get("room-era"), people = get("room-people"), spots = get("room-spots");
  for (const [id, { name }] of Object.entries(Art.ART)) roomSelect.add(new Option(name, id));
  for (const [id, name] of Object.entries(Art.ERAS)) eraSelect.add(new Option(name, id));
  eraSelect.value = "modern";
  const ERA_FILES = { old: "1800s", mid: "1900-1979", modern: "1980-now" };
  const LAYERS = {
    back: ["Background", "The wall and everything behind the people."],
    front: ["Front", "The counter or desks in front of the people. Use a PNG and keep the rest transparent."],
  };
  let visible = false;

  const key = (room, layer) => room + (layer === "back" ? "Back" : "Front");
  const assigned = (room, era, layer) => config().careerRooms?.[era]?.[key(room, layer)];
  function assign(room, era, layer, path) {
    const c = config();
    if (path) ((c.careerRooms ||= {})[era] ||= {})[key(room, layer)] = path;
    else if (c.careerRooms?.[era]) {
      delete c.careerRooms[era][key(room, layer)];
      if (!Object.keys(c.careerRooms[era]).length) delete c.careerRooms[era];
      if (!Object.keys(c.careerRooms).length) delete c.careerRooms;
    }
    changed();
  }

  const fileName = (room, era, layer, type) => `${room === "office" ? "employment-office" : "workplace"}-${ERA_FILES[era]}-${layer === "back" ? "background" : layer}.${type}`;
  const svgFile = (room, era, layer) => new Blob([Art.template(room, era, layer)], { type: "image/svg+xml" });
  async function pngFile(room, era, layer) {
    const url = URL.createObjectURL(svgFile(room, era, layer));
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      canvas.getContext("2d").drawImage(image, 0, 0);
      return await new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(Error("The template could not be drawn.")), "image/png"));
    } finally { URL.revokeObjectURL(url); }
  }
  async function save(room, era, layer, type) {
    const name = fileName(room, era, layer, type);
    download(name, type === "svg" ? svgFile(room, era, layer) : await pngFile(room, era, layer));
    report("Downloaded " + name + ".");
  }
  async function saveAll() {
    if (!window.showDirectoryPicker) throw Error("Saving every template needs desktop Chrome or Edge. You can still download them one at a time.");
    const folder = await showDirectoryPicker({ mode: "readwrite" });
    let count = 0;
    for (const room of Object.keys(Art.ART)) for (const era of Object.keys(Art.ERAS)) for (const layer of ["back", "front", "guide"]) {
      await writeFile(folder, fileName(room, era, layer, "png"), await pngFile(room, era, layer));
      if (layer !== "guide") await writeFile(folder, fileName(room, era, layer, "svg"), svgFile(room, era, layer));
      count++;
      report(`Saving templates… ${count} of 18`);
    }
    report("Saved every template, with SVG copies and guides, in " + folder.name + ".");
  }
  function button(label, click) {
    const element = document.createElement("button");
    element.type = "button";
    element.textContent = label;
    element.onclick = async () => {
      try { await click(); } catch (error) { if (error.name !== "AbortError") report(error.message || String(error)); }
    };
    return element;
  }
  function text(tag, content, className = "") {
    const element = document.createElement(tag);
    element.textContent = content;
    element.className = className;
    return element;
  }

  function refresh() {
    if (!visible) return;
    const room = roomSelect.value, era = eraSelect.value, art = Art.ART[room];
    const urls = Object.fromEntries(Object.keys(LAYERS).map(layer => [layer, asset(assigned(room, era, layer))]));
    const { root, add } = Art.scene(room, era, urls, people.checked ? Art.samplePeople(room, era) : "");
    if (spots.checked) add("spots", Art.sampleSpots(room, era));
    const stage = get("room-stage");
    stage.style.width = Math.min(Number(get("device").value) || 390, 520) + "px";
    stage.replaceChildren(root);

    const size = `${art.w * 4}×${art.h * 4}`;
    get("room-panel").replaceChildren(
      text("h3", `${art.name}, ${Art.ERAS[era]}`),
      text("p", `Size: ${size} pixels, or the same shape. Other shapes are cropped to fit.`, "help"),
      ...Object.entries(LAYERS).map(([layer, [label, help]]) => {
        const value = assigned(room, era, layer);
        const section = picker(label, value, path => assign(room, era, layer, path), true);
        section.append(text("p", help, "help"));
        if (!value) section.append(text("small", "Using the built-in drawing", "filename"));
        const actions = text("div", "", "actions");
        actions.append(button("Download PNG template", () => save(room, era, layer, "png")), button("SVG", () => save(room, era, layer, "svg")));
        section.append(actions);
        return section;
      }),
      button("Download guide", () => save(room, era, "guide", "png")),
      text("p", "The guide shows where people sit and where players tap. Keep things like the door and clock in those spots. It is for reference, so don't upload it.", "help"),
    );
  }

  for (const input of [roomSelect, eraSelect, people, spots]) input.onchange = refresh;
  get("room-all").replaceWith(Object.assign(button("Save all templates to a folder", saveAll), { id: "room-all" }));
  return {
    refresh,
    show(on) { visible = on; host.hidden = !on; if (on) refresh(); },
    get visible() { return visible; },
  };
};
