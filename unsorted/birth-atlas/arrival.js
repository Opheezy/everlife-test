/* Theme Studio and New Life play the same birth arrival. */
(() => {
  "use strict";
  const directory = new URL("./", document.currentScript.src);
  const key = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const artSlots = ["backdrop", "map", "announcement", "stamp"];
  let active;

  async function atlasPoint(country, city, region) {
    const response = await fetch(new URL("places.json", directory), {signal: AbortSignal.timeout(1200)});
    if (!response.ok) return {};
    const atlas = await response.json();
    const candidates = atlas.cities[country]?.[key(city)] || [];
    const local = key(region);
    const exact = candidates.find(point => point[2] && point[2] === local) ||
      (candidates.length === 1 && !(country === "us" && local && candidates[0][2] !== local) ? candidates[0] : null);
    return {point: exact || atlas.countries[country], exact: Boolean(exact)};
  }

  async function applyArtwork(dialog, artwork = {}) {
    await Promise.all(artSlots.map(async slot => {
      if (!artwork[slot]) return;
      const image = new Image();
      image.src = artwork[slot];
      try { await image.decode(); } catch { return; }
      dialog.style.setProperty("--ba-" + slot, "url(" + JSON.stringify(image.src) + ")");
      dialog.classList.add("ba-custom-" + slot);
    }));
  }

  function play({year, place, country, city = place.city, prepare = () => ({}), onFinish}) {
    active?.();
    const host = document.createElement("div");
    host.id = "evlBirthArrival";
    host.style.display = "contents";
    const shadow = host.attachShadow({mode: "open"});
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = new URL("../../style/birth-arrival.css?v=3", directory);
    const styled = new Promise(resolve => {
      css.onload = () => resolve(true);
      css.onerror = () => resolve(false);
    });
    const dialog = document.createElement("dialog");
    dialog.id = "evlBirthArrival";
    dialog.className = year < 1900 ? "ba-atlas" : year < 1980 ? "ba-post" : "ba-night";
    dialog.setAttribute("aria-labelledby", "ba-name");
    dialog.innerHTML = '<div class="ba-scene"><div class="ba-map" aria-hidden="true"><i></i></div><div class="ba-compass" aria-hidden="true"><b>N</b><i></i></div><i class="ba-pin" aria-hidden="true"></i></div><header><span class="ba-rule"></span><b></b><span class="ba-rule"></span></header><div class="ba-destination"><img alt=""><strong></strong><small></small></div><article><i class="ba-stamp" aria-hidden="true">✦</i><div class="ba-caption">Birth announcement</div><h2 id="ba-name"></h2><p></p><time></time></article><button type="button" autofocus>Skip</button>';
    const get = selector => dialog.querySelector(selector);
    const region = [place.city, place.name].includes(place.region) ? null : place.region;
    get("header b").textContent = year;
    get(".ba-destination strong").textContent = place.name;
    get(".ba-destination small").textContent = [region, place.city].filter(Boolean).join(" · ");
    const flag = get(".ba-destination img");
    flag.hidden = !place.flag;
    if (place.flag) flag.src = place.flag;
    get("article p").textContent = [...new Set([place.city, region, place.name].filter(Boolean))].join(", ");
    get("time").textContent = year;
    shadow.append(css, dialog);
    document.body.append(host);

    let timer;
    function finish() {
      if (active !== finish) return;
      active = null;
      clearTimeout(timer);
      if (dialog.open) dialog.close();
      host.remove();
      onFinish?.();
    }
    active = finish;
    dialog.addEventListener("cancel", event => { event.preventDefault(); finish(); });
    get("button").onclick = finish;

    async function start() {
      const ready = await prepare();
      clearTimeout(timer);
      if (!host.isConnected) return;
      timer = setTimeout(finish, 8500);
      const hasStyle = await styled;
      if (!host.isConnected) return;
      if (!hasStyle) { finish(); return; }

      get("h2").textContent = ready.name || "";
      dialog.showModal();
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let artTimeout;
      const assets = Promise.race([
        applyArtwork(dialog, ready.artwork),
        new Promise(resolve => { artTimeout = setTimeout(resolve, 1200); }),
      ]).finally(() => clearTimeout(artTimeout));
      const [coords] = await Promise.all([
        reduced ? {} : atlasPoint(country, city, region).catch(() => ({})),
        assets,
      ]);
      if (!host.isConnected) return;
      if (coords.point) {
        dialog.style.setProperty("--long", (-coords.point[0] / 360 * 100) + "%");
        dialog.style.setProperty("--lat", (coords.point[1] / 180 * 100) + "%");
        get(".ba-compass").style.setProperty("--bearing", (coords.point[0] / 4) + "deg");
        dialog.classList.toggle("ba-exact", coords.exact);
      }
      dialog.classList.add(reduced ? "ba-still" : "ba-flying");
      clearTimeout(timer);
      timer = setTimeout(finish, reduced ? 1700 : 5500);
    }
    start().catch(finish);
    return finish;
  }

  window.EverlifeBirthArrival = {play, artSlots};
  if (typeof PICK === "undefined" || !PICK?.birthArrival || PICK.heir || state.age !== 0 || !state.worldBirth) return;

  play({
    year: state.birthYear,
    place: state.worldBirth,
    country: state.country,
    city: state.city,
    async prepare() {
      if (document.readyState === "loading") {
        await new Promise(resolve => document.addEventListener("DOMContentLoaded", resolve, {once: true}));
      }
      const device = document.querySelector("#evlDevicePicker[open]");
      if (device) await new Promise(resolve => device.addEventListener("close", resolve, {once: true}));
      const splash = document.getElementById("splash");
      if (splash?.isConnected && !splash.classList.contains("out") && getComputedStyle(splash).display !== "none") {
        await new Promise(resolve => {
          const observer = new MutationObserver(() => {
            if (!splash.isConnected || splash.classList.contains("out")) done();
          });
          const timeout = setTimeout(done, 9500);
          function done() { clearTimeout(timeout); observer.disconnect(); resolve(); }
          observer.observe(splash.parentElement, {childList: true});
          observer.observe(splash, {attributes: true});
        });
      }
      const engine = window.EverlifeEraThemes;
      let configTimeout;
      await Promise.race([
        engine?.ready,
        new Promise(resolve => { configTimeout = setTimeout(resolve, 850); }),
      ]).finally(() => clearTimeout(configTimeout));
      const intro = engine?.themeAt(state.birthYear)?.birthIntro || {};
      return {
        name: [state.first, SURNAME].filter(Boolean).join(" "),
        artwork: Object.fromEntries(artSlots.map(slot => [slot, engine?.resolveAsset(intro[slot])])),
      };
    },
    onFinish() {
      requestAnimationFrame(() => window.EverlifeEraThemes?.positionArtwork?.());
    },
  });
})();
