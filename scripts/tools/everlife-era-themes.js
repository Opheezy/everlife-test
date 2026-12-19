(() => {
  "use strict";
  const directory = new URL("../../themes/", document.currentScript.src);
  const slots = ["header", "timeline", "frame", "age"];
  const birthArt = ["backdrop", "map", "announcement", "stamp"];
  // Assets Home artwork (unsorted/everlife-assets-home.js); blank slots use the placeholder art.
  const homeArt = ["parents", "home", "luxury", "homeless", "texture", "desk", "safe", "frame", "window"];
  // Room positions per housing layout, in 1000 x 1250 layout units (Theme Studio's house editor).
  const homeRooms = { parents: ["room", "desk", "garage", "window"], home: ["desk", "safe", "wall", "window", "garage"],
    luxury: ["gallery", "study", "vault", "terrace", "lounge", "garage"], homeless: ["street", "bag"] };
  const roomRect = r => Array.isArray(r) && r.length === 4 && r.every(Number.isFinite) &&
    r[0] >= 0 && r[1] >= 0 && r[2] >= 40 && r[3] >= 40 && r[0] + r[2] <= 1000 && r[1] + r[3] <= 1250;
  // Job room pictures (unsorted/everlife-career-rooms.js). They follow three eras of their own, not the themes.
  const roomEras = ["old", "mid", "modern"];
  const roomArt = ["officeBack", "officeFront", "workBack", "workFront"];
  const colors = ["base", "panel", "accent", "edge", "text"];
  const fonts = { serif: "Georgia, serif", system: "system-ui, sans-serif", mono: "ui-monospace, monospace" };
  const imagePath = /^(?:\.\.\/unsorted\/eras\/|art\/)[a-z0-9][a-z0-9._-]*\.(?:png|webp|jpe?g|woff2?|ttf|otf)$/i;
  const imageLoads = new Map();
  let themes = [];
  let careerRooms = {};
  let year;
  let active;
  const mounted = new Map();
  const targets = {journal:"#log",controls:".dock",stats:"#stats",header:".topbar",profile:".profile",news:"#flTicker",footer:".home"};
  const regionOf = layer => layer.target || "journal";
  const overlaySizeKeys = ["scale", "stretchX", "stretchY"];
  let revision = 0;

  function validate(config) {
    if (config?.version !== 1 || !Array.isArray(config.themes) || !config.themes.length) {
      throw Error("A version 1 pack needs at least one theme.");
    }
    const rooms = config.careerRooms;
    if (rooms != null && (typeof rooms !== "object" || Array.isArray(rooms) || Object.entries(rooms).some(([era, art]) =>
      !roomEras.includes(era) || !art || typeof art !== "object" || Object.entries(art).some(([key, value]) => !roomArt.includes(key) ||
        typeof value !== "string" || (value && (!imagePath.test(value) || !/\.(png|webp|jpe?g)$/i.test(value))))))) {
      throw Error("Check the job room artwork. Use an image from the theme artwork folder.");
    }
    const ids = new Set();
    const starts = new Set();
    for (const theme of config.themes) {
      if (!theme || !/^[a-z0-9-]+$/.test(theme.id || "") || ids.has(theme.id) || typeof theme.name !== "string" || !theme.name.trim()) {
        throw Error("Each theme needs a name and unique ID.");
      }
      if (!Number.isInteger(theme.start) || theme.start < 1 || theme.start > 9999 || starts.has(theme.start)) {
        throw Error("Each theme needs a different start year from 1 to 9999.");
      }
      if (colors.some(key => !/^#[a-f0-9]{6}$/i.test(theme[key])) || !Object.hasOwn(fonts, theme.font)) {
        throw Error("Check the theme colors and font.");
      }
      if (slots.some(key => theme[key] && !imagePath.test(theme[key]))) throw Error("Invalid artwork path.");
      if (theme.birthIntro != null && (typeof theme.birthIntro !== "object" || Array.isArray(theme.birthIntro) ||
        Object.entries(theme.birthIntro).some(([key, value]) => !birthArt.includes(key) ||
          typeof value !== "string" || (value && (!imagePath.test(value) || !/\.(png|webp|jpe?g)$/i.test(value)))))) {
        throw Error("Check Birth Intro artwork. Use an image from the theme artwork folder.");
      }
      if (theme.assetsHome != null && (typeof theme.assetsHome !== "object" || Array.isArray(theme.assetsHome) ||
        Object.entries(theme.assetsHome).some(([key, value]) => !homeArt.includes(key) ||
          typeof value !== "string" || (value && (!imagePath.test(value) || !/\.(png|webp|jpe?g)$/i.test(value)))))) {
        throw Error("Check Assets Home artwork. Use an image from the theme artwork folder.");
      }
      if (theme.assetsHomeRooms != null && (typeof theme.assetsHomeRooms !== "object" || Array.isArray(theme.assetsHomeRooms) ||
        Object.entries(theme.assetsHomeRooms).some(([tier, rooms]) => !homeRooms[tier] || !rooms || typeof rooms !== "object" ||
          Object.entries(rooms).some(([id, rect]) => !homeRooms[tier].includes(id) || !roomRect(rect))))) {
        throw Error("Check the Assets Home room positions.");
      }
      if (theme.frameSlice && (!Array.isArray(theme.frameSlice) || theme.frameSlice.length !== 4 ||
        theme.frameSlice.some(value => !Number.isInteger(value) || value < 1 || value > 600))) {
        throw Error("Enter four whole frame slices from 1 to 600.");
      }
      if (theme.layers && (!Array.isArray(theme.layers) || theme.layers.length > 12 || theme.layers.some(layer =>
        !layer || (layer.asset && !imagePath.test(layer.asset)) || !["left", "center", "right"].includes(layer.anchor) ||
        !["all", "mobile", "desktop"].includes(layer.mode) || !Number.isFinite(layer.width) || layer.width < 5 ||
        layer.width > 100 || !Number.isFinite(layer.offset) || Math.abs(layer.offset) > 160 ||
        (layer.target!=null && !Object.hasOwn(targets,layer.target)) ||
        (layer.vertical!=null && !["top","center","bottom"].includes(layer.vertical)) ||
        (layer.x!=null && (!Number.isFinite(layer.x)||Math.abs(layer.x)>250)) ||
        (layer.rotation!=null && (!Number.isFinite(layer.rotation)||Math.abs(layer.rotation)>180)) ||
        overlaySizeKeys.some(key => layer[key]!=null && (!Number.isFinite(layer[key]) || layer[key]<10 || layer[key]>300)) ||
        !Number.isFinite(layer.opacity) || layer.opacity < 0 || layer.opacity > 100))) {
        throw Error("Check the timeline overlays. Each theme can have up to 12.");
      }
      window.EverlifeArtSurfaces.validate(theme, path => imagePath.test(path));
      ids.add(theme.id);
      starts.add(theme.start);
    }
    return [...config.themes].sort((a, b) => a.start - b.start);
  }

  function resolveAsset(value) {
    return value && imagePath.test(value) ? new URL(value, directory).href : "";
  }

  function setImage(element, key, url) {
    if (url) element.style.setProperty(key, "url(" + JSON.stringify(url) + ")");
    else element.style.removeProperty(key);
  }

  function confirmImage(url) {
    if (!imageLoads.has(url)) {
      const image = new Image();
      image.src = url;
      const load = image.decode().then(() => true, () => {
        imageLoads.delete(url);
        return false;
      });
      imageLoads.set(url, load);
    }
    return imageLoads.get(url);
  }

  function mountArtwork(phone, log) {
    const container = document.createElement("div");
    container.className = "evl-era-art";
    container.setAttribute("aria-hidden", "true");
    const frame = document.createElement("div");
    frame.className = "evl-era-frame";
    const foreground = document.createElement("div");
    foreground.className = "evl-era-foreground";
    container.append(frame, foreground);
    const panel=log.id==="log"?log.closest(".evl-journal-panel"):null;
    const anchor=panel||log;
    if (anchor.parentElement===phone) anchor.after(container);
    else phone.append(container);

    const position = () => {
      // In inset mode the frame belongs to the full artwork panel.
      const surface=panel?.getClientRects().length?panel:log;
      const nested=surface.offsetParent!==phone;
      const rect=nested?surface.getBoundingClientRect():null, parent=nested?phone.getBoundingClientRect():null;
      const zoom=nested && parent.width ? phone.offsetWidth/parent.width : 1;
      Object.assign(container.style, {
        top: (nested?(rect.top-parent.top)*zoom:surface.offsetTop) + "px",
        left: (nested?(rect.left-parent.left)*zoom:surface.offsetLeft) + "px",
        width: surface.offsetWidth + "px",
        height: surface.offsetHeight + "px",
      });
      const reserve = [...foreground.children].reduce((height, image) => {
        if (!image.naturalWidth || !image.getClientRects().length || image.dataset.vertical!=="bottom") return height;
        if (image.hasAttribute("data-scaled")) {
          const frameRect=container.getBoundingClientRect();
          if (frameRect.height) {
            const inset=(frameRect.bottom-image.getBoundingClientRect().top)*surface.offsetHeight/frameRect.height;
            return Math.max(height,inset);
          }
        }
        return Math.max(height, image.offsetHeight - Number(image.dataset.offset));
      }, 0);
      const padding = Math.min(Math.ceil(reserve), Math.floor(surface.offsetHeight * 0.45)) + "px";
      if (log.style.getPropertyValue("--era-art-safe") !== padding) log.style.setProperty("--era-art-safe", padding);
    };
    const resize = new ResizeObserver(position);
    resize.observe(log);
    resize.observe(phone);
    if(log.parentElement!==phone) resize.observe(log.parentElement);
    new MutationObserver(position).observe(phone, { attributes: true, attributeFilter: ["class"] });
    new MutationObserver(position).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return { container, frame, foreground, position };
  }

  function render(theme, asset = resolveAsset) {
    const phone = document.querySelector(".phone");
    const log = document.getElementById("log");
    if (!phone || !log) return;
    const root = document.documentElement;
    const renderVersion = ++revision;
    window.EverlifeArtSurfaces.render(theme, asset, confirmImage);
    if (theme) root.dataset.eraSkin = theme.id;
    else delete root.dataset.eraSkin;
    for (const key of colors) {
      for (const element of [root, phone]) {
        if (theme) element.style.setProperty("--theme-" + key, theme[key]);
        else element.style.removeProperty("--theme-" + key);
      }
    }
    phone.style.setProperty("--theme-font", theme ? fonts[theme.font] : "");
    for (const slot of ["header", "timeline", "age"]) {
      const url = theme?.[slot] ? asset(theme[slot]) : "";
      const apply = shown => {
        if (renderVersion !== revision) return;
        setImage(phone, "--theme-" + slot, shown ? url : "");
        phone.toggleAttribute("data-theme-" + slot, shown);
      };
      if (url) confirmImage(url).then(apply);
      else apply(false);
    }
    phone.toggleAttribute("data-studio-banner", Boolean(theme?.header?.startsWith("art/")));
    const frameUrl = theme?.frame ? asset(theme.frame) : "";
    const groups = new Map();
    for(const layer of theme?.layers || []){
      const key=regionOf(layer);
      if(!groups.has(key))groups.set(key,[]);
      groups.get(key).push(layer);
    }
    if(frameUrl && !groups.has("journal"))groups.set("journal",[]);
    for(const [id,art] of mounted)if(!groups.has(id)){
      art.container.hidden=true;art.foreground.replaceChildren();art.position();
    }
    for(const [id,layers] of groups) {
      const target=phone.querySelector(targets[id]);
      if(!target)continue;
      if(!mounted.has(id))mounted.set(id,mountArtwork(phone,target));
      const artwork=mounted.get(id);
      artwork.container.dataset.region=id;
      artwork.container.hidden=false;
      artwork.frame.hidden=id!=="journal" || !frameUrl;
      setImage(artwork.frame, "--theme-frame", id==="journal"?frameUrl:"");
    artwork.frame.style.setProperty("--theme-slices", (theme?.frameSlice || [32, 32, 32, 32]).join(" "));
    artwork.foreground.replaceChildren();
    for (const layer of layers) {
      if (layer.hidden) continue;
      const url = layer.asset && asset(layer.asset);
      if (!url) continue;
      const image = document.createElement("img");
      image.alt = "";
      image.dataset.anchor = layer.anchor;
      image.dataset.mode = layer.mode;
      image.dataset.offset = layer.offset;
      image.style.width = layer.width + "%";
      image.style.opacity = layer.opacity / 100;
      image.dataset.vertical = layer.vertical || "bottom";
      if (layer.vertical==="top") image.style.top=layer.offset+"px";
      else if(layer.vertical==="center") image.style.top="calc(50% + "+layer.offset+"px)";
      else image.style.bottom=layer.offset+"px";
      const scale=(layer.scale??100)/100;
      const scaleX=scale*(layer.stretchX??100)/100;
      const scaleY=scale*(layer.stretchY??100)/100;
      image.toggleAttribute("data-scaled",scaleX!==1 || scaleY!==1);
      image.style.transform="translate("+ (layer.x||0)+"px,"+(layer.vertical==="center"?"-50%":"0")+") rotate("+(layer.rotation||0)+"deg) scale("+scaleX+","+scaleY+")";
      image.addEventListener("load", artwork.position, { once: true });
      image.addEventListener("error", () => { image.remove(); artwork.position(); }, { once: true });
      image.src = url;
      artwork.foreground.append(image);
    }
    requestAnimationFrame(artwork.position);
    }
  }

  const themeAt = value => themes.findLast(theme => theme.enabled !== false && theme.start <= value);

  function selectYear(value) {
    if (!Number.isFinite(value)) return;
    year = value;
    const next = themeAt(year);
    if (next === active) return;
    active = next;
    render(next);
  }

  async function loadConfig() {
    const response = await fetch(new URL("eras.json", directory));
    if (!response.ok) throw Error("Era themes could not be loaded.");
    return response.json();
  }

  window.EverlifeEraThemes = { selectYear, themeAt, validate, loadConfig, render, resolveAsset, get careerRooms() { return careerRooms; }, positionArtwork() { for (const layer of mounted.values()) layer.position(); } };
  if (!document.documentElement.hasAttribute("data-theme-preview")) {
    // The local Studio may request a read-only view of the current game screen.
    if (["localhost","127.0.0.1","[::1]"].includes(location.hostname) && "BroadcastChannel" in window) {
      const channel = new BroadcastChannel("everlife-studio-preview-v1");
      channel.onmessage = ({data}) => {
        if (data?.type !== "snapshot" || typeof data.id !== "string") return;
        const phone = document.querySelector(".phone");
        if (!phone || phone.classList.contains("picking")) return;
        const clone = phone.cloneNode(true);
        clone.querySelectorAll("script,iframe,object,embed,.evl-era-art,form input,textarea").forEach(n=>n.remove());
        const styles = [...document.head.querySelectorAll('style,link[rel="stylesheet"]')]
          .filter(n=>n.id!=="evl-surface-rules" && (!n.href || new URL(n.href).origin===location.origin))
          .map(n=>{
            const copy=document.createElement(n.tagName);
            if(n.tagName==="LINK"){copy.rel="stylesheet";copy.href=n.href;copy.media=n.media;}
            else copy.textContent=n.textContent;
            return copy.outerHTML;
          }).join("");
        const utility=["modMenuFab","cheatFab"].map(id=>document.getElementById(id)).filter(n=>n&&!phone.contains(n)).map(n=>n.outerHTML).join("");
        channel.postMessage({type:"view", id:data.id, html:clone.outerHTML+utility, styles});
      };
    }
    window.EverlifeEraThemes.ready = loadConfig().then(config => {
      themes = validate(config);
      careerRooms = config.careerRooms || {};
      selectYear(year);
    }).catch(error => console.warn("[Everlife themes]", error.message));
  }
})();

