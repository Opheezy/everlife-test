(() => {
  "use strict";

  const screen = document.getElementById("screen");
  const list = document.getElementById("sList");
  const title = document.getElementById("sTitle");
  const back = document.getElementById("sBack");
  if (!screen || !list || !title || !back) return;

  const formContent = "form, input, select, textarea, [contenteditable='true'], table, .inv-chart";
  const nativeAction = "button, a[href], input, select, textarea, summary";
  const views = new Map();
  const managedKeyboard = new WeakMap();
  let active;
  let scheduled = false;

  function menuLabel(text) {
    return window.FL_I18N?.t?.(text) || text;
  }

  const activitySections = [
    ["Premium Activities", ["actVamp", "Vampire Mode"]],
    ["Relationships & Family", ["love", "adoption", "fertility", "pets"]],
    ["Health & Wellness", ["doctor", "mindbody", "surgery", "rehab", "salon", "therapy"]],
    ["Lifestyle & Identity", ["accessories", "identity", "shopping", "social", "Luxury"]],
    ["Entertainment & Recreation", ["movies", "nightlife", "hunting", "zoo", "flZooTrip", "Zoo Trip", "Outdoor", "Explore Your City"]],
    ["Travel & Immigration", ["vacation", "visitcountry", "emigrate"]],
    ["Money & Finance", ["currency", "loan"]],
    ["Gambling & Betting", ["gamble", "fight", "horse", "lottery", "sweepstakes"]],
    ["Fame & Creativity", ["fame_acts", "writebook", "Movie Director"]],
    ["Legal & Government", ["lawsuit", "Lawyers", "flLicRow", "will"]],
    ["Crime & Underground", ["crime", "Black Market"]],
    ["Weapons & Firearms", ["actArms", "Gun Dealers"]],
    ["Special Activities", ["timemachine", "pray", "Royalty"]],
  ];

  function organizeActivities() {
    if (!list.querySelector(":scope > #actSurrender") || !list.querySelector(":scope > [data-act]")) return;
    const children = [...list.children];
    const groups = activitySections.map(() => []);
    const extras = [];
    let section;
    for (const child of children) {
      if (child.matches(".sec")) {
        section = child;
        continue;
      }
      if (child.id === "actSurrender" || child.dataset.act === "licenses") continue;
      const label = child.querySelector(":scope > .t > b")?.textContent.trim();
      const index = activitySections.findIndex(([, keys]) => keys.some(key =>
        key === child.dataset.act || key === child.id || menuLabel(key) === label
      ));
      if (index >= 0) {
        groups[index].push(child);
      } else {
        // Keep historical, pack-added and community-mod activities accessible.
        if (section && !section.dataset.evlActivitySection && section.textContent.trim() !== menuLabel("All") && !extras.includes(section)) extras.push(section);
        extras.push(child);
      }
    }
    const ordered = [];
    activitySections.forEach(([name, keys], index) => {
      if (!groups[index].length) return;
      let header = children.find(child => child.dataset.evlActivitySection === name);
      if (!header) {
        header = document.createElement("div");
        header.className = "sec";
        header.dataset.evlActivitySection = name;
        header.textContent = menuLabel(name);
      }
      groups[index].sort((a, b) => {
        const rank = element => keys.findIndex(key => key === element.dataset.act ||
          key === element.id || menuLabel(key) === element.querySelector(":scope > .t > b")?.textContent.trim());
        return rank(a) - rank(b);
      });
      ordered.push(header, ...groups[index]);
    });
    ordered.push(...extras);
    const surrender = list.querySelector(":scope > #actSurrender");
    if (surrender) ordered.push(surrender);
    if (ordered.length !== children.length || ordered.some((child, index) => child !== children[index])) {
      // Move the original elements so their handlers and live contents survive.
      list.replaceChildren(...ordered);
    }
  }

  function markElement(element, card, dashboard) {
    element.toggleAttribute("data-evl-card", card);
    const menuAction = card || (dashboard && element.matches(".shopbtn, .act-surrender"));
    const actionable = menuAction && !element.matches(".dis, [disabled], [aria-disabled='true'], " + nativeAction) &&
      !element.querySelector(nativeAction) &&
      (typeof element.onclick === "function" || element.querySelector(".chev, .dots"));
    if (actionable && !managedKeyboard.has(element) && !element.hasAttribute("tabindex")) {
      const role = !element.hasAttribute("role");
      if (role) element.setAttribute("role", "button");
      element.tabIndex = 0;
      element.setAttribute("data-evl-keyboard", "");
      managedKeyboard.set(element, role);
    } else if (!actionable && managedKeyboard.has(element)) {
      if (managedKeyboard.get(element)) element.removeAttribute("role");
      element.removeAttribute("tabindex");
      element.removeAttribute("data-evl-keyboard");
      managedKeyboard.delete(element);
    }
  }

  function rememberPosition() {
    if (!active || scheduled) return;
    views.set(active.key, list.scrollTop);
  }

  function refresh() {
    scheduled = false;
    if (!screen.classList.contains("open")) {
      active = undefined;
      return;
    }
    const backPath = back.querySelector("path")?.getAttribute("d");
    const isClose = backPath && typeof X_ICON !== "undefined" && X_ICON.includes(`d="${backPath}"`);
    back.setAttribute("aria-label", menuLabel(isClose ? "Close" : "Back"));

    organizeActivities();
    const children = [...list.children];
    const separateInterface = screen.matches(".blk, .mkt, .lb, .ft-over") ||
      list.matches(".sl-run, [data-evl-keep-list]") ||
      Boolean(list.querySelector(formContent));
    const cards = separateInterface ? [] : children.filter(child =>
      child.matches(".row") && child.querySelector(":scope > .t") && !child.querySelector(nativeAction)
    );
    const cardSet = new Set(cards);
    for (const child of children) {
      markElement(child, cardSet.has(child), cards.length > 0);
    }

    if (!cards.length) {
      delete screen.dataset.evlLayout;
      active = undefined;
      return;
    }

    // The original Back handler re-renders the parent. Its presentation state
    // is restored when the same view comes back, at any submenu depth.
    const key = JSON.stringify([title.textContent.trim(), back.onclick?.name || ""]);
    const restore = active?.key !== key || active.first !== children[0];
    active = { key, first: children[0] };
    screen.dataset.evlLayout = "cards";
    if (restore) list.scrollTop = views.get(key) || 0;
  }

  function scheduleRefresh() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(refresh);
  }

  screen.addEventListener("keydown", event => {
    if ((event.target === back || event.target.hasAttribute("data-evl-keyboard")) &&
      (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      if (!event.repeat) event.target.click();
    }
  });
  screen.addEventListener("click", rememberPosition, true);
  list.addEventListener("scroll", rememberPosition, { passive: true });

  const observer = new MutationObserver(records => {
    if (records.some(({ target }) => target === screen || target === back || target === title ||
      target === list || target.parentElement === list)) {
      scheduleRefresh();
    }
  });
  observer.observe(screen, { attributes: true, attributeFilter: ["class"] });
  observer.observe(back, { childList: true });
  observer.observe(title, { childList: true, subtree: true, characterData: true });
  observer.observe(list, {
    childList: true, subtree: true, characterData: true, attributes: true,
    attributeFilter: ["hidden", "style", "class", "data-evl-keep-list"],
  });
  scheduleRefresh();
})();
