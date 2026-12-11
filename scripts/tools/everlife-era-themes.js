(() => {
  "use strict";
  const directory = new URL("../../themes/", document.currentScript.src);
  const slots = ["header", "timeline", "frame", "age"];
  const colors = ["base", "panel", "accent", "edge", "text"];
  const fonts = { serif: "Georgia, serif", system: "system-ui, sans-serif", mono: "ui-monospace, monospace" };
  const imagePath = /^(?:\.\.\/unsorted\/eras\/|art\/)[a-z0-9][a-z0-9._-]*\.(?:png|webp|jpe?g|woff2?|ttf|otf)$/i;
  const imageLoads = new Map();
  let themes = [];
  let year;
  let active;
  const mounted = new Map();
  const targets = {journal:"#log",controls:".dock",stats:"#stats",header:".topbar",profile:".profile",news:"#flTicker",footer:".home"};
  const regionOf = layer => layer.target || "journal";
  let revision = 0;

  function validate(config) {
    if (config?.version !== 1 || !Array.isArray(config.themes) || !config.themes.length) {
      throw Error("A version 1 pack needs at least one theme.");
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
    if (log.parentElement===phone) log.after(container);
    else phone.append(container);

    const position = () => {
      const nested=log.offsetParent!==phone;
      const rect=nested?log.getBoundingClientRect():null, parent=nested?phone.getBoundingClientRect():null;
      const zoom=nested && parent.width ? phone.offsetWidth/parent.width : 1;
      Object.assign(container.style, {
        top: (nested?(rect.top-parent.top)*zoom:log.offsetTop) + "px",
        left: (nested?(rect.left-parent.left)*zoom:log.offsetLeft) + "px",
        width: log.offsetWidth + "px",
        height: log.offsetHeight + "px",
      });
      const reserve = [...foreground.children].reduce((height, image) => {
        if (!image.naturalWidth || !image.getClientRects().length || image.dataset.vertical!=="bottom") return height;
        return Math.max(height, image.offsetHeight - Number(image.dataset.offset));
      }, 0);
      const padding = Math.min(Math.ceil(reserve), Math.floor(log.offsetHeight * 0.45)) + "px";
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
      if (theme) phone.style.setProperty("--theme-" + key, theme[key]);
      else phone.style.removeProperty("--theme-" + key);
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
      image.style.transform="translate("+ (layer.x||0)+"px,"+(layer.vertical==="center"?"-50%":"0")+") rotate("+(layer.rotation||0)+"deg)";
      image.addEventListener("load", artwork.position, { once: true });
      image.addEventListener("error", () => { image.remove(); artwork.position(); }, { once: true });
      image.src = url;
      artwork.foreground.append(image);
    }
    requestAnimationFrame(artwork.position);
    }
  }

  function selectYear(value) {
    if (!Number.isFinite(value)) return;
    year = value;
    const next = themes.findLast(theme => theme.enabled !== false && theme.start <= year);
    if (next === active) return;
    active = next;
    render(next);
  }

  async function loadConfig() {
    const response = await fetch(new URL("eras.json", directory));
    if (!response.ok) throw Error("Era themes could not be loaded.");
    return response.json();
  }

  window.EverlifeEraThemes = { selectYear, validate, loadConfig, render, resolveAsset };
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
    loadConfig().then(config => {
      themes = validate(config);
      selectYear(year);
    }).catch(error => console.warn("[Everlife themes]", error.message));
  }
})();

