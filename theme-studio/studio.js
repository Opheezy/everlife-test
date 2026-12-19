(() => {
  "use strict";
  const get = id => document.getElementById(id);
  const engine = window.EverlifeEraThemes;
  const status = message => { get("status").textContent = message; };
  if (!["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) {
    status("Theme Studio is available from the local Everlife server.");
    return;
  }

  const editor = get("editor");
  const select = get("themes");
  const frame = get("preview");
  const year = get("year");
  const slotNames = { header: "Header banner", timeline: "Timeline background", frame: "Timeline frame", age: "Age button skin" };
  const introSlots = {
    backdrop: "Backdrop behind the map",
    map: "World map (2:1)",
    announcement: "Birth announcement paper",
    stamp: "Stamp or seal",
  };
  const homeSlots = {
    parents: "Parents' home layout (1000×1250)",
    home: "Home layout (1000×1250)",
    luxury: "Luxury home layout (1000×1250)",
    homeless: "Homeless scene (1000×1250)",
    texture: "Wallpaper tile (repeats)",
    desk: "Desk object (320×240)",
    safe: "Safe (256×256)",
    frame: "Picture frame, clear center (420×300)",
    window: "Window view (512×320)",
  };
  const paletteNames = { base: "Background", panel: "Panel", accent: "Accent", edge: "Frame", text: "Text" };
  const blobs = new Map();
  const urls = new Map();
  let published;
  let config;
  let selected;
  let liveView = false;
  const surfaces = window.EverlifeArtSurfaces;
  const occupationPreview = get("occupation-preview");
  for (const [key,{label}] of Object.entries(surfaces.occupationArtwork))
    occupationPreview.add(new Option(label,key));
  let dockSnapshot;
  // Every picture a configuration uses: the themes' own, plus the job rooms.
  const usedPaths = source => [...source.themes.flatMap(surfaces.paths),
    ...Object.values(source.careerRooms || {}).flatMap(art => Object.values(art)).filter(Boolean)];
  const paths = () => [...new Set([...blobs.keys(), ...usedPaths(config)])];
  let homeEditor, roomEditor;
  const inspector = window.createEverlifeInspector({
    current: () => current(), asset, picker: artworkPicker, refresh: refreshPreview,
    paths, upload: storeArtwork, report: status, libraryFiles: blobs
  });

  homeEditor = window.createEverlifeHomeEditor({
    current: () => current(), asset, picker: artworkPicker, report: status,
    changed: () => renderArtwork(),
  });
  roomEditor = window.createEverlifeRoomEditor({
    config: () => config, asset, picker: artworkPicker, report: status, download, writeFile,
    changed: () => renderArtwork(),
  });
  function setPreviewMode(mode) {
    const game = mode === "game";
    get("preview-mode").value = mode;
    frame.hidden = !game;
    homeEditor.show(mode === "home");
    roomEditor.show(mode === "rooms");
    document.querySelectorAll(".game-only").forEach(el => { el.hidden = !game; });
    if (game) refreshPreview();
  }
  get("preview-mode").onchange = event => setPreviewMode(event.target.value);
  get("open-home-preview").onclick = () => {
    setPreviewMode("home");
    get("home-editor").scrollIntoView({ block: "nearest" });
  };
  get("open-room-preview").onclick = () => {
    setPreviewMode("rooms");
    get("room-editor").scrollIntoView({ block: "nearest" });
  };

  const database = new Promise((resolve, reject) => {
    const open = indexedDB.open("everlife-theme-studio", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("drafts");
    open.onsuccess = () => resolve(open.result);
    open.onerror = () => reject(open.error);
  });

  async function draft(mode, action) {
    const db = await database;
    return new Promise((resolve, reject) => {
      const transaction = db.transaction("drafts", mode);
      const request = action(transaction.objectStore("drafts"));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onabort = transaction.onerror = () => reject(transaction.error);
    });
  }

  const current = () => config.themes.find(theme => theme.id === selected);
  function asset(path) {
    if (!path) return "";
    if (!blobs.has(path)) return engine.resolveAsset(path);
    if (!urls.has(path)) urls.set(path, URL.createObjectURL(blobs.get(path)));
    return urls.get(path);
  }

  function previewOccupation(doc, historical) {
    const tab = doc.querySelector('.nav .tab[data-tab="Occupation"]');
    if (!tab) return;
    const phone = tab.closest(".phone");
    const icon = tab.querySelector(".ic");
    const label = tab.querySelector("span");
    if (dockSnapshot?.tab !== tab) {
      dockSnapshot = {
        tab, mode:tab.getAttribute("data-mode"), label:label.textContent,
        icon:icon.cloneNode(true), jailed:phone.classList.contains("jailed")
      };
    }
    const key = occupationPreview.value;
    const previewKey = key && key + historical;
    if (dockSnapshot.previewKey === previewKey) return;
    dockSnapshot.previewKey = previewKey;
    const variant = surfaces.occupationArtwork[key];
    if (variant) {
      tab.dataset.mode = variant.modes[0];
      label.textContent = variant.previewLabel || variant.label;
      const img = doc.createElement("img");
      img.alt = "";
      img.src = variant.icon + (historical ? "-west" : "") + ".png";
      icon.replaceChildren(img);
      icon.classList.add("img");
      phone.classList.toggle("jailed", variant.modes[0] === "prison");
    } else {
      if (dockSnapshot.mode == null) tab.removeAttribute("data-mode");
      else tab.dataset.mode = dockSnapshot.mode;
      label.textContent = dockSnapshot.label;
      icon.replaceWith(dockSnapshot.icon.cloneNode(true));
      phone.classList.toggle("jailed",dockSnapshot.jailed);
    }
  }

  function previewDate() {
    return Number(year.value) || current().start;
  }

  function previewTheme(date) {
    const themes = engine.validate(config);
    return get("by-year").checked ? themes.findLast(item => item.enabled !== false && item.start <= date) : current();
  }

  function preview() {
    const doc = frame.contentDocument;
    const previewEngine = frame.contentWindow?.EverlifeEraThemes;
    if (!previewEngine) return;
    const date = previewDate();
    const theme = previewTheme(date);
    const root = doc.documentElement;
    const preset=Number(get("device").value);
    const width = get("custom-width").checkValidity() && Number(get("custom-width").value) || preset;
    const height = get("custom-height").checkValidity() && Number(get("custom-height").value) || (preset<768?810:760);
    frame.style.width = width + "px";
    frame.style.height = height + "px";
    root.classList.toggle("pc", preset >= 768);
    root.classList.toggle("everlife-modern", date >= 1980);
    root.classList.toggle("era1800", date < 1980);
    root.classList.toggle("era1900", date >= 1900 && date < 1980);
    root.classList.toggle("era-midcentury", date >= 1950 && date < 1980);
    const monochrome = date >= 1900 && date < 1950;
    root.style.setProperty("--e1900", monochrome ? "1" : "0");
    root.style.setProperty("--egray", monochrome ? "0.85" : "0");
    root.style.setProperty("--egp", monochrome ? "85%" : "0%");
    const heading = doc.querySelector("#log h3");
    if (heading && !liveView) {
      for (const [i,node] of [...doc.querySelectorAll("#log .year h3")].entries()) node.textContent="Age "+(20+i)+" · "+(date-17+i);
    }
    const ageStrip = doc.getElementById("evlLifeAge");
    if (ageStrip && !liveView) ageStrip.textContent = "Age 37 · " + date;
    previewOccupation(doc,date < 1900);
    previewEngine.render(theme, asset);
  }

  const reportError = error => status(error.message || String(error));
  function refreshPreview() {
    try { preview(); }
    catch (error) { reportError(error); }
  }

  function create(tag, text) {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function button(label, click) {
    const element = create("button", label);
    element.type = "button";
    element.onclick = click;
    return element;
  }

  async function storeArtwork(file) {
    if (!/\.(png|webp|woff2?|ttf|otf)$/i.test(file.name) || file.size > 12 * 1024 * 1024) {
      throw Error("Choose a PNG or WebP under 12 MB.");
    }
    const isFont=/\.(woff2?|ttf|otf)$/i.test(file.name);
    const bitmap = isFont ? {width:0,height:0,close(){}} : await createImageBitmap(file);
    const valid = bitmap.width <= 4096 && bitmap.height <= 4096;
    bitmap.close();
    if (!valid) throw Error("Artwork can be up to 4096 pixels per side.");
    // Identical pack files retain a single stable path across imports and assignments.
    const bytes=new Uint8Array(await file.arrayBuffer());
    for(const [key,other] of blobs){
      if(other.size!==file.size)continue;
      const candidate=new Uint8Array(await other.arrayBuffer());
      if(bytes.every((b,i)=>b===candidate[i]))return key;
    }
    const extension = file.name.split(".").pop().toLowerCase();
    const stem = file.name.slice(0, -(extension.length + 1)).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const path = "art/" + (stem || "artwork") + "-" + crypto.randomUUID().slice(0, 8) + "." + extension;
    blobs.set(path, file);
    return path;
  }

  function artworkPicker(label, value, change, imageOnly = false) {
    const section = create("div");
    section.className = "slot";
    const heading = create("label", label);
    const input = create("input");
    input.type = "file";
    input.accept = /font/i.test(label) ? ".woff,.woff2,.ttf,.otf" : ".png,.webp";
    heading.append(input);
    section.append(heading);
    if (value) {
      const image = create("img");
      image.alt = "";
      if(!/\.(woff2?|ttf|otf)$/i.test(value)) image.src = asset(value);
      section.append(image, create("small", value), button("Clear", () => change("")));
      section.querySelector("small").className = "filename";
    }
    const candidates = imageOnly ? paths().filter(path => /\.(png|webp|jpe?g)$/i.test(path)) : paths();
    if (candidates.length) {
      const reuse = create("select");
      reuse.setAttribute("aria-label", "Reuse artwork for " + label);
      reuse.add(new Option("Reuse existing artwork…", ""));
      for (const path of candidates) reuse.add(new Option(path.split("/").pop(), path));
      reuse.onchange = () => { if (reuse.value) change(reuse.value); };
      section.append(reuse);
    }
    input.onchange = async () => {
      const file = input.files[0];
      if (!file) return;
      try {
        if (imageOnly && !/\.(png|webp)$/i.test(file.name)) throw Error("Choose a PNG or WebP picture.");
        change(await storeArtwork(file));
      } catch (error) { reportError(error); }
    };
    return section;
  }

  function renderBirthArtwork(theme) {
    get("birth-intro-slots").replaceChildren(...Object.entries(introSlots).map(([key, label]) =>
      artworkPicker(label, theme.birthIntro?.[key], path => {
        if (path) (theme.birthIntro ||= {})[key] = path;
        else if (theme.birthIntro) {
          delete theme.birthIntro[key];
          if (!Object.keys(theme.birthIntro).length) delete theme.birthIntro;
        }
        if (current() === theme) renderArtwork();
      }, true)));
  }

  function renderHomeArtwork(theme) {
    const host = get("assets-home-slots");
    if (!host) return;
    host.replaceChildren(...Object.entries(homeSlots).map(([key, label]) =>
      artworkPicker(label, theme.assetsHome?.[key], path => {
        if (path) (theme.assetsHome ||= {})[key] = path;
        else if (theme.assetsHome) {
          delete theme.assetsHome[key];
          if (!Object.keys(theme.assetsHome).length) delete theme.assetsHome;
        }
        // Show the house so the new artwork is visible right away.
        if (path && !homeEditor.visible) setPreviewMode("home");
        if (current() === theme) renderArtwork();
      }, true)));
    homeEditor?.refresh();
    roomEditor?.refresh();
  }

  function renderArtwork() {
    const theme = current();
    renderBirthArtwork(theme);
    renderHomeArtwork(theme);
    get("slots").replaceChildren(...Object.entries(slotNames).map(([key, label]) =>
      artworkPicker(label, theme[key], path => {
        theme[key] = path;
        const id=key==="age"?"age":key==="timeline"?"journal":"";
        // Editing the original quick slots must also update a newer component assignment.
        if(id && theme.surfaces?.[id]){
          const component=theme.surfaces[id];
          if(path){component.asset=path;if(!component.mode || component.mode==="original" || component.mode==="transparent")component.mode="skin";}
          else delete component.asset;
        }
        renderArtwork();refreshPreview();
      })));
    get("layers").replaceChildren(...(theme.layers || []).map((layer, index) => {
      const section = create("div");
      section.className = "layer";
      const layerName = create("input");layerName.maxLength=60;layerName.value=layer.name || "";
      layerName.placeholder="Overlay "+(index+1);layerName.setAttribute("aria-label","Layer name");
      layerName.onchange=()=>{layer.name=layerName.value;renderArtwork();};
      section.append(layerName);
      section.append(artworkPicker(layer.name || "Overlay " + (index + 1), layer.asset,
        path => { layer.asset = path; renderArtwork(); refreshPreview(); }));
      const fields = create("div");
      fields.className = "fields";
      for (const [key, label, values] of [
        ["anchor", "Anchor", ["left", "center", "right"]], ["mode", "Show on", ["all", "mobile", "desktop"]],
        ["target","Target region",["journal","controls","stats","header","profile","news","footer"]],
        ["vertical", "Vertical anchor", ["bottom","center","top"]],
        ["width", "Base width (% of region)", [5, 100]],
        ["scale", "Scale (%)", [10, 300]],
        ["stretchX", "Stretch width (%)", [10, 300]],
        ["stretchY", "Stretch height (%)", [10, 300]],
        ["offset", "Vertical inset (px)", [-160, 160]], ["x","Horizontal shift (px)",[-250,250]],
        ["rotation","Rotation (°)",[-180,180]], ["opacity", "Opacity (%)", [0, 100]],
      ]) {
        const wrapper = create("label", label);
        const numeric = typeof values[0] === "number";
        const input = create(numeric ? "input" : "select");
        if (numeric) {
          input.type = "number";
          [input.min, input.max] = values;
        } else for (const value of values) input.add(new Option(value, value));
        const sizes=["scale","stretchX","stretchY"];
        input.dataset.overlaySetting=key;
        input.value = layer[key] ?? (sizes.includes(key)?100:key==="vertical"?"bottom":key==="target"?"journal":0);
        input.onchange = () => {
          if (!input.checkValidity() || !input.value) return;
          layer[key] = numeric ? Number(input.value) : input.value;
          refreshPreview();
        };
        wrapper.append(input);
        fields.append(wrapper);
      }
      const move = (delta) => {
        const other = index + delta;
        if (other < 0 || other >= theme.layers.length) return;
        [theme.layers[index], theme.layers[other]] = [theme.layers[other], theme.layers[index]];
        renderArtwork();
        refreshPreview();
      };
      section.append(fields, button("Reset scale and stretch", () => {
        for (const key of ["scale","stretchX","stretchY"]) {
          delete layer[key];
          fields.querySelector('[data-overlay-setting="'+key+'"]').value=100;
        }
        refreshPreview();
      }), button("Move earlier", () => move(-1)), button("Move later", () => move(1)),
        button(layer.hidden?"Show layer":"Hide layer",()=>{layer.hidden=!layer.hidden;renderArtwork();refreshPreview();}),
        button("Duplicate layer",()=>{if(theme.layers.length>=12){status("Each era supports twelve overlays.");return;}theme.layers.splice(index+1,0,structuredClone(layer));renderArtwork();refreshPreview();}),
        button("Remove overlay", () => { theme.layers.splice(index, 1); renderArtwork(); refreshPreview(); }));
      return section;
    }));
    get("add-layer").disabled = (theme.layers?.length || 0) >= 12;
    inspector.draw();
    inspector.library();
  }

  function showTheme() {
    const theme = current();
    select.replaceChildren(...[...config.themes].sort((a, b) => a.start - b.start)
      .map(item => new Option(item.start + " · " + item.name, item.id)));
    select.value = theme.id;
    for (const name of ["name", "start", "font"]) editor.elements[name].value = theme[name];
    editor.elements.enabled.checked = theme.enabled !== false;
    editor.elements.frameSlice.value = (theme.frameSlice || [32, 32, 32, 32]).join(" ");
    year.value = theme.start;
    get("palette").replaceChildren(...Object.entries(paletteNames).map(([key, label]) => {
      const wrapper = create("label", label);
      const input = create("input");
      input.name = key;
      input.type = "color";
      input.value = theme[key];
      wrapper.append(input);
      return wrapper;
    }));
    renderArtwork();
    refreshPreview();
  }

  async function setupPreview(snapshot) {
    liveView = Boolean(snapshot);
    const game = new URL("../game.html", location.href);
    const response = await fetch(game);
    if (!response.ok) throw Error("Could not open the game layout for preview.");
    const source = new DOMParser().parseFromString(await response.text(), "text/html");
    const phone = source.querySelector(".phone");
    if (!phone) throw Error("The game layout could not be found.");
    let previewPhone = create("div");
    previewPhone.className = "phone flui dark";
    for (const selector of [".topbar", ".profile", ".evl-journal-panel", ".dock"]) {
      const element = phone.querySelector(":scope > " + selector)?.cloneNode(true);
      if (element) previewPhone.append(element);
    }
    const previewLog = previewPhone.querySelector("#log");
    previewLog.replaceChildren(...Array.from({length:18},(_,i)=>20+i).map(age => {
      const block = create("div");
      block.className = "year";
      block.append(create("h3", "Age " + age), create("p", "I visited family and took a long walk through the city."),
        create("p", "We talked about work, old friends, and where we might travel next year."));
      return block;
    }));
    const time = previewPhone.querySelector(".evl-time-controls");
    previewPhone.querySelector('.nav .tab[data-tab="Occupation"]').dataset.mode = "job";
    const week = create("div");week.id="weekBtn";week.className="week-btn";
    week.innerHTML='<img src="emoji/1f4c5.png" alt=""><small>1 Week</small>';time.append(week);
    const stats=previewPhone.querySelector("#stats");
    for(const [name,value,icon] of [["Happiness",78,"face-smile"],["Health",86,"heart-red"],["Smarts",59,"brain"],["Looks",68,"sun"],["Fame",24,"star"]]){
      const label=create("div",name);label.className="stat-l";if(name==="Fame")label.id="flFameL";
      const badge=create("span");badge.className="e";const img=create("img");img.alt="";img.src="stat-emoji/"+icon+".png";
      badge.append(img);label.append(badge);stats.append(label);
      stats.insertAdjacentHTML("beforeend",window.EverlifeStatBar(value,name==="Fame"?"fame":""));
    }
    window.EverlifeIdentifyStatBars(stats);
    const ticker=create("div");ticker.id="flTicker";
    ticker.innerHTML='<span class="tk-tag">NEWS</span> <span class="tk-win">Community news</span>';
    previewPhone.querySelector(".profile").before(ticker);
    const extras=create("div");
    if(snapshot){
      const parsed=new DOMParser().parseFromString(snapshot.html,"text/html");
      for(const n of parsed.querySelectorAll("body > #modMenuFab,body > #cheatFab"))extras.append(n);
      previewPhone=parsed.querySelector(".phone");
      if(!previewPhone)throw Error("Could not read the open game screen.");
    }
    // Copy presentation only. The preview never loads gameplay handlers or a save.
    previewPhone.querySelectorAll("script,iframe,object,embed,link,base,meta,form").forEach(node => node.remove());
    for (const element of [previewPhone,...previewPhone.querySelectorAll("*"),...extras.querySelectorAll("*")]) {
      for (const attribute of [...element.attributes]) if (/^on/i.test(attribute.name)) element.removeAttribute(attribute.name);
      if (element.matches("a")) element.removeAttribute("href");
    }
    const base = new URL("../unsorted/", location.href);
    const css = ["game.css?v=13", "everlife-dark.css", "everlife-hud.css?v=11", "everlife-era-themes.css?v=5"];
    frame.onload = () => { refreshPreview(); inspector.bindPreview(frame.contentDocument); };
    frame.srcdoc = '<!doctype html><html class="everlife-modern" data-theme-preview><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1"><base href="' + base.href + '">' +
      (snapshot ? snapshot.styles : css.map(file => '<link rel="stylesheet" href="../style/' + file + '">').join("")) +
      '<script src="../scripts/tools/everlife-art-surfaces.js?v=8"><' + '/script>' +
      '<script src="../scripts/tools/everlife-era-themes.js?v=7"><' + '/script>' +
      '<script src="birth-atlas/arrival.js?v=3"><' + '/script></head><body>' + previewPhone.outerHTML + extras.innerHTML + '</body></html>';
  }

  get("play-birth-intro").onclick = () => {
    try {
      const intro = frame.contentWindow?.EverlifeBirthArrival;
      if (!intro) throw Error("The animation preview is still loading.");
      const date = previewDate();
      const theme = previewTheme(date);
      preview();
      const early = date < 1850;
      const place = early ? {name: "Kingdom of Prussia", city: "Berlin"} :
        {name: "United States", region: "Illinois", city: "Chicago"};
      intro.play({
        year: date, place, country: early ? "de" : "us",
        prepare: () => ({
          name: early ? "Clara Weber" : "Jordan Taylor",
          artwork: Object.fromEntries(intro.artSlots.map(slot => [slot, asset(theme?.birthIntro?.[slot])])),
        }),
      });
      frame.scrollIntoView({block: "nearest", inline: "nearest"});
      status("Playing the birth intro for " + (theme?.name || date) + " with a sample character.");
    } catch (error) { reportError(error); }
  };

  get("sample").onclick = () => setupPreview().catch(reportError);
  get("capture").onclick = () => {
    const channel=new BroadcastChannel("everlife-studio-preview-v1"),id=crypto.randomUUID();
    const timer=setTimeout(()=>{channel.close();status("Open a character in another tab on this same local server, then choose Preview open game.");},3000);
    channel.onmessage=({data})=>{
      if(data?.type!=="view" || data.id!==id)return;
      clearTimeout(timer);channel.close();
      setupPreview(data).then(()=>status("Showing a read-only snapshot of your open game. Capture again after making a gameplay change.")).catch(reportError);
    };
    channel.postMessage({type:"snapshot",id});
  };

  function download(name, bytes) {
    const link = create("a");
    link.href = URL.createObjectURL(bytes);
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  }

  function configurationFile() {
    const themes = engine.validate(config);
    return new Blob([JSON.stringify({ version: 1, themes, careerRooms: config.careerRooms }, null, 2) + "\n"], { type: "application/json" });
  }

  async function writeFile(directory, name, blob) {
    const file = await directory.getFileHandle(name, { create: true });
    const stream = await file.createWritable();
    await stream.write(blob);
    await stream.close();
  }

  async function exportFolder() {
    if (!window.showDirectoryPicker) throw Error("Folder export is available in desktop Chrome or Edge. JSON can be downloaded separately.");
    const json = configurationFile();
    const directory = await showDirectoryPicker({ mode: "readwrite" });
    const art = await directory.getDirectoryHandle("art", { create: true });
    const paths = new Set(usedPaths(config));
    for (const path of paths) {
      if (!path?.startsWith("art/")) continue;
      let blob = blobs.get(path);
      if (!blob) {
        const response = await fetch(asset(path));
        if (!response.ok) throw Error("Missing artwork " + path);
        blob = await response.blob();
      }
      await writeFile(art, path.slice(4), blob);
    }
    await writeFile(directory, "eras.json", json);
    status("Exported eras.json and its artwork. Use this as the game's themes folder.");
  }

  async function importFolder(files) {
    const json = files.find(file => file.name === "eras.json");
    if (!json) throw Error("Select a theme folder containing eras.json.");
    const imported = JSON.parse(await json.text());
    engine.validate(imported);
    const paths = new Set(usedPaths(imported));
    for (const file of files) {
      const relative = file.webkitRelativePath?.split("/").slice(-2).join("/");
      if (paths.has(relative) && relative?.startsWith("art/") && file.size <= 12 * 1024 * 1024) {
        if (urls.has(relative)) URL.revokeObjectURL(urls.get(relative));
        urls.delete(relative);
        blobs.set(relative, file);
      }
    }
    config = imported;
    selected = engine.validate(config)[0].id;
    showTheme();
    status("Imported into the editor. Save draft to keep it.");
  }

  editor.addEventListener("submit", event => event.preventDefault());
  editor.addEventListener("input", event => {
    const input = event.target;
    if (!["name", "start", "font", "enabled", "frameSlice", ...Object.keys(paletteNames)].includes(input.name)) return;
    const theme = current();
    if (!input.checkValidity()) return;
    if (input.name === "frameSlice") theme.frameSlice = input.value.trim() ? input.value.trim().split(/[ ,]+/).map(Number) : [32, 32, 32, 32];
    else theme[input.name] = input.type === "checkbox" ? input.checked : input.type === "number" ? Number(input.value) : input.value;
    if (input.name === "name" || input.name === "start") select.selectedOptions[0].textContent = theme.start + " · " + theme.name;
    refreshPreview();
  });
  select.onchange = () => { selected = select.value; showTheme(); };
  get("starter").onclick = () => {
    const preset=published.themes.find(t=>t.id==="mid-century")?.surfaces;
    if(!preset){status("The published Mid-Century pack has no component artwork to copy.");return;}
    if(!confirm("Use the published Mid-Century component artwork for this draft?"))return;
    Object.assign(current().surfaces ||= {},structuredClone(preset));
    renderArtwork();refreshPreview();status("Applied Mid-Century component artwork to this draft.");
  };
  get("duplicate").onclick = () => {
    const theme = structuredClone(current());
    theme.id += "-" + crypto.randomUUID().slice(0, 8);
    theme.name += " Copy";
    const occupied = new Set(config.themes.map(item => item.start));
    while (occupied.has(theme.start) && theme.start < 9999) theme.start++;
    while (occupied.has(theme.start) && theme.start > 1) theme.start--;
    config.themes.push(theme);
    selected = theme.id;
    showTheme();
  };
  get("add-layer").onclick = () => {
    (current().layers ||= []).push({ asset: "", anchor: "center", mode: "all", width: 80, offset: -6, opacity: 100 });
    renderArtwork();
  };
  for (const id of ["device", "year", "by-year","custom-width","custom-height","occupation-preview"]) get(id).oninput = () => { refreshPreview(); homeEditor.refresh(); roomEditor.refresh(); };
  const wide=matchMedia("(min-width: 1450px)"),panel=get("component-panel"),marker=document.createComment("component inspector");
  panel.before(marker);
  function positionInspector(){if(wide.matches)get("wide-inspector").append(panel);else marker.after(panel);}
  wide.addEventListener("change",positionInspector);positionInspector();
  get("export").onclick = () => exportFolder().catch(error => { if (error.name !== "AbortError") reportError(error); });
  get("export-json").onclick = () => {
    try { download("eras.json", configurationFile()); } catch (error) { reportError(error); }
  };
  get("import").onchange = event => importFolder([...event.target.files]).catch(reportError);
  get("save").onclick = async () => {
    try {
      engine.validate(config);
      await draft("readwrite", store => store.put({ config, artwork: [...blobs] }, "active"));
      status("Draft saved in this browser.");
    } catch (error) { reportError(error); }
  };
  get("reset").onclick = () => {
    if (!confirm("Replace the draft with the published settings?")) return;
    config = structuredClone(published);
    selected = config.themes[0].id;
    showTheme();
    status("Published settings restored in the editor. Save draft to keep them.");
  };

  (async () => {
    published = await engine.loadConfig();
    engine.validate(published);
    const saved = await draft("readonly", store => store.get("active")).catch(() => null);
    config = saved?.config || structuredClone(published);
    try { engine.validate(config); } catch { config = structuredClone(published); }
    for (const [path, blob] of saved?.artwork || []) blobs.set(path, blob);
    selected = config.themes[0].id;
    await setupPreview();
    get("studio").hidden = false;
    showTheme();
    status("Customize artwork and preview your era changes.");
  })().catch(reportError);
})();

