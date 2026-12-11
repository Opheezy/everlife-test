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
  const paletteNames = { base: "Background", panel: "Panel", accent: "Accent", edge: "Frame", text: "Text" };
  const blobs = new Map();
  const urls = new Map();
  let published;
  let config;
  let selected;
  let liveView = false;
  const surfaces = window.EverlifeArtSurfaces;
  const paths = () => [...new Set([...blobs.keys(), ...config.themes.flatMap(surfaces.paths)])];
  const inspector = window.createEverlifeInspector({
    current: () => current(), asset, picker: artworkPicker, refresh: refreshPreview,
    paths, upload: storeArtwork, report: status, libraryFiles: blobs
  });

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

  function preview() {
    const themes = engine.validate(config);
    const doc = frame.contentDocument;
    const previewEngine = frame.contentWindow?.EverlifeEraThemes;
    if (!previewEngine) return;
    const date = Number(year.value) || current().start;
    const theme = get("by-year").checked ? themes.findLast(item => item.enabled !== false && item.start <= date) : current();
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
    const heading = doc.querySelector("#log h3");
    if (heading && !liveView) {
      for (const [i,node] of [...doc.querySelectorAll("#log .year h3")].entries()) node.textContent="Age "+(20+i)+" · "+(date-17+i);
    }
    const ageStrip = doc.getElementById("evlLifeAge");
    if (ageStrip && !liveView) ageStrip.textContent = "Age 37 · " + date;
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

  function artworkPicker(label, value, change) {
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
    const candidates = paths();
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
      try { change(await storeArtwork(file)); } catch (error) { reportError(error); }
    };
    return section;
  }

  function renderArtwork() {
    const theme = current();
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
        ["width", "Width (%)", [5, 100]], ["offset", "Vertical inset (px)", [-160, 160]], ["x","Horizontal shift (px)",[-250,250]],
        ["rotation","Rotation (°)",[-180,180]], ["opacity", "Opacity (%)", [0, 100]],
      ]) {
        const wrapper = create("label", label);
        const numeric = typeof values[0] === "number";
        const input = create(numeric ? "input" : "select");
        if (numeric) {
          input.type = "number";
          [input.min, input.max] = values;
        } else for (const value of values) input.add(new Option(value, value));
        input.value = layer[key] ?? (key==="vertical"?"bottom":key==="target"?"journal":0);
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
      section.append(fields, button("Move earlier", () => move(-1)), button("Move later", () => move(1)),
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
    for (const selector of [".topbar", ".profile", "#log", ".dock"]) {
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
    const css = ["game.css", "everlife-dark.css", "everlife-hud.css", "everlife-era-themes.css"];
    frame.onload = () => { refreshPreview(); inspector.bindPreview(frame.contentDocument); };
    frame.srcdoc = '<!doctype html><html class="everlife-modern" data-theme-preview><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1"><base href="' + base.href + '">' +
      (snapshot ? snapshot.styles : css.map(file => '<link rel="stylesheet" href="../style/' + file + (file==="everlife-era-themes.css"?"?v=3":"") + '">').join("")) +
      '<script src="../scripts/tools/everlife-art-surfaces.js?v=3"><' + '/script>' +
      '<script src="../scripts/tools/everlife-era-themes.js"><' + '/script></head><body>' + previewPhone.outerHTML + extras.innerHTML + '</body></html>';
  }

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
    return new Blob([JSON.stringify({ version: 1, themes }, null, 2) + "\n"], { type: "application/json" });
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
    const paths = new Set(config.themes.flatMap(surfaces.paths));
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
    const paths = new Set(imported.themes.flatMap(surfaces.paths));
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
  for (const id of ["device", "year", "by-year","custom-width","custom-height"]) get(id).oninput = refreshPreview;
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

