(() => {
  "use strict";

  const shelfIcon = "menu/trophy.png";
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const acting = {
    guild: { from: 1995, title: "Screen Actors Guild Award", art: "awards/sag-actor.svg" },
    reel: { from: 1976, title: "BAFTA Film Award", art: "awards/bafta.svg" },
    statue: { from: 1929, title: "Academy Award (Oscar)", art: "acting/award3.png", major: true },
    crystal: { from: 1949, title: "Primetime Emmy Award", art: "awards/primetime-emmy.png", major: true },
    laurel: { from: 1929, title: "Academy Honorary Award", art: "acting/award3.png", major: true },
  };
  const science = {
    nobel: { art: "jobev/nobel-prize.png", major: true },
    society: { from: 1731, title: "Copley Medal", art: "awards/copley.png" },
    industry: { from: 1864, title: "RSA Albert Medal", art: "awards/albert-medal.svg" },
    computing: { from: 1966, title: "ACM A.M. Turing Award", art: "awards/turing-award.svg", major: true },
  };
  const musicNames = {
    grammy: "GRAMMY Award", ama: "American Music Award", billboard: "Billboard Music Award", vma: "MTV Video Music Award",
    brit: "BRIT Award", bet: "BET Award", soultrain: "Soul Train Music Award", cma: "CMA Award", dove: "GMA Dove Award",
    metal: "Metal Hammer Golden Gods Award", mama: "MAMA Award", mercury: "Mercury Prize",
  };
  const grammyCategories = { "Best Song": "Song of the Year", "Best Album": "Album of the Year" };
  const emmyCategories = {
    "Best Actor": "Outstanding Lead Actor", "Best Actress": "Outstanding Lead Actress",
    "Best Supporting Actor": "Outstanding Supporting Actor", "Best Supporting Actress": "Outstanding Supporting Actress",
    "Best Picture": "Outstanding Television Program",
  };
  const inGameYear = record => Number.isInteger(record.year) ? record.year :
    Number.isInteger(record.age) ? state.birthYear + record.age : null;
  const safe = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  let stopCelebration;

  function researchAward(honor) {
    const real = science[honor.id];
    if (!real) return { title: honor.title, art: shelfIcon };
    const reference = !real.from || honor.year >= real.from ? real : {};
    return { group: "Research", title: reference.title || honor.title, art: reference.art || "jobev/medal-first.png",
      year: honor.year, work: honor.subject, major: Boolean(reference.major), detail: honor.detail, record: honor };
  }

  function actingAward(record) {
    const year = inGameYear(record);
    const real = acting[record.k];
    const reference = real && year >= real.from ? real : {};
    const category = record.k === "crystal" && reference.title ? emmyCategories[record.cat] || record.cat : record.cat;
    return { group: record.kind === "TV" ? "Television" : "Film & Acting", title: reference.title || record.name, year,
      art: reference.art || record.img || "acting/award3.png", category, work: record.film === "Career" ? "" : record.film,
      role: record.char, major: Boolean(reference.major), record };
  }

  function musicAward(record, art) {
    const accurateCategory = record.id === "grammy" ? grammyCategories[record.cat] || record.cat : record.cat;
    return { group: "Music", title: musicNames[record.id] || record.name, category: accurateCategory, art,
      year: inGameYear(record), major: ["grammy", "brit", "mercury"].includes(record.id), record };
  }

  function entries() {
    const honors = (state.everlifeResearch?.honors || []).filter(honor => Object.hasOwn(science, honor.id));
    const youth = (state.everlifeResearch?.youth?.entries || []).filter(item => item.result === "First place");
    return [
      ...honors.map(researchAward),
      ...(state.acting?.awards || []).map(actingAward),
      ...(window.MUSICIAN?.awardRecords?.() || []),
      ...(window.BBALL?.awardRecords?.() || []),
      ...(window.FIGHTER?.awardRecords?.() || []),
      ...(state.medals || []).map(record => ({ group: "Military Service", title: record.name, art: `mil/${record.ico}.png`, year: inGameYear(record), work: record.branch, record })),
      ...youth.map(record => ({ group: "School", title: record.year < 1910 ? "School Exhibition" : "Science Fair", art: "jobev/medal-first.png",
        category: record.result, work: record.title, year: record.year, record })),
    ];
  }

  function addAssetEntry() {
    if (sTitle.textContent !== "ASSETS" || sList.querySelector("[data-evl-awards-entry]")) return;
    const awards = entries();
    const small = awards.length === 1 ? "1 award in your collection" : awards.length ? `${awards.length} awards in your collection` : "See the awards you earn across your life";
    const section = document.createElement("div");
    section.className = "sec";
    section.textContent = "Recognition";
    const row = document.createElement("div");
    row.className = "row";
    row.dataset.evlAwardsEntry = "";
    row.innerHTML = `<img src="${shelfIcon}" alt=""><div class="t"><b>Awards</b><span>${small}</span></div>${CHEV}`;
    row.onclick = () => { play("choice"); open(); };
    const shopping = sList.querySelector("#goShop");
    if (shopping) shopping.before(section, row);
    else sList.append(section, row);
  }

  function open() {
    if (state.dead || state.prison) return;
    const groups = new Map();
    const collection = entries().sort((a, b) => (b.year || 0) - (a.year || 0));
    for (const entry of collection) {
      if (!groups.has(entry.group)) groups.set(entry.group, []);
      const description = [entry.category, entry.work, entry.year].filter(Boolean).join(" · ");
      groups.get(entry.group).push([entry.title, description, entry.art, () => detail(entry)]);
    }
    const sections = ["Research", "Film & Acting", "Television", "Music", "Sports", "Military Service", "School"];
    window.EverLifeResearch.drawMenu("Awards", () => window.openAssets(), collection.length
      ? sections.filter(group => groups.has(group)).map(group => [group, groups.get(group)])
      : [["Your Collection", [["No awards yet", "Awards will appear here as you earn them", shelfIcon, null, true]]]]);
    sList.querySelectorAll(".row").forEach(row => row.setAttribute("data-evl-award-tile", ""));
  }

  function detail(entry) {
    if (entry.group === "Research" && window.EverLifeResearchLegacy?.showHonor) return window.EverLifeResearchLegacy.showHonor(entry.record);
    if ((entry.group === "Film & Acting" || entry.group === "Television") && window.ACTING?.showAward) return window.ACTING.showAward(entry.record, open);
    if (entry.group === "Military Service" && typeof medalCard === "function") return medalCard(entry.record);
    const rows = [["Field", entry.group], ...(entry.category ? [["Category", safe(entry.category)]] : []),
      ...(entry.work ? [["Recognized Work", safe(entry.work)]] : []), ...(entry.year ? [["Year", entry.year]] : [])];
    jCard({ tag: "Awards", title: safe(entry.title), iconSrc: entry.art, rows, award: { entries: [entry] }, close: true, ok: () => {} });
  }

  function renderCard(card, { entries, reveal = false, sound = true }) {
    if (!entries?.length || !card?.isConnected) return;
    const major = entries.some(entry => entry.major);
    const stage = document.createElement("div");
    stage.className = "evl-award-stage";
    for (const entry of entries) {
      const display = document.createElement("figure");
      const image = document.createElement("img");
      image.src = entry.art;
      image.alt = `${entry.title} award artwork`;
      display.append(image);
      if (entries.length > 1) {
        const caption = document.createElement("figcaption");
        caption.textContent = entry.category;
        display.append(caption);
      }
      stage.append(display);
    }
    const heading = card.querySelector("h4");
    if (heading) heading.before(stage);
    else card.prepend(stage);
    card.classList.add("evl-award-card");
    card.classList.toggle("evl-award-major", major);
    if (!reveal) return;
    if (sound && typeof play === "function") play("achievement");
    if (!motion.matches) {
      card.classList.add("evl-award-reveal");
      celebrate(card, major);
    }
  }

  function celebrate(card, major) {
    stopCelebration?.();
    const layer = document.createElement("div");
    layer.className = major ? "evl-award-burst evl-award-burst-major" : "evl-award-burst";
    layer.setAttribute("aria-hidden", "true");
    const anchor = card.querySelector(".evl-award-stage").getBoundingClientRect();
    layer.style.setProperty("--award-x", `${anchor.left + anchor.width / 2}px`);
    layer.style.setProperty("--award-y", `${anchor.top + anchor.height * .43}px`);
    const colors = ["#ffbf54", "#ffe7a0", "#e89d38", "#f5ebff", "#ac7de9", "#fccf88"];
    const count = major ? 56 : 24;
    for (let index = 0; index < count; index++) {
      const spark = document.createElement("i");
      const angle = index * 2.39996;
      const distance = 0.42 + ((index * 13) % 29) / 31;
      const distanceX = Math.min(innerWidth * .47, major ? 470 : 210);
      const distanceY = Math.min(innerHeight * .4, major ? 280 : 140);
      spark.style.setProperty("--dx", `${Math.round(Math.cos(angle) * distanceX * distance)}px`);
      spark.style.setProperty("--dy", `${Math.round(Math.sin(angle) * distanceY * distance)}px`);
      spark.style.setProperty("--duration", `${0.92 + (index % 7) * .12 + (major ? .37 : 0)}s`);
      spark.style.setProperty("--delay", `${(index % 12) * .054}s`);
      spark.style.setProperty("--color", colors[index % colors.length]);
      layer.append(spark);
    }
    document.body.append(layer);
    const observer = new MutationObserver(() => {
      if (!card.isConnected || !evWrap.classList.contains("open") || card.classList.contains("jcw-out")) stop();
    });
    observer.observe(evWrap, { attributes: true, attributeFilter: ["class"] });
    observer.observe(card, { attributes: true, attributeFilter: ["class"] });
    observer.observe(card.parentNode, { childList: true });
    const timer = setTimeout(stop, major ? 3100 : 2200);
    function stop() {
      clearTimeout(timer);
      observer.disconnect();
      layer.remove();
      if (stopCelebration === stop) stopCelebration = null;
    }
    stopCelebration = stop;
  }

  window.EverLifeAwards = { addAssetEntry, open, entries, actingAward, musicAward, researchAward, renderCard, safe };
})();
