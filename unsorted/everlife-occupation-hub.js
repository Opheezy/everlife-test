(() => {
  "use strict";

  const screen = document.getElementById("screen");
  const list = document.getElementById("sList");
  const title = document.getElementById("sTitle");
  const back = document.getElementById("sBack");
  const subtitle = document.getElementById("sSub");
  const openOriginal = window.openOccupation;
  if (!screen || !list || !title || !back || !subtitle || typeof openOriginal !== "function") return;

  const groups = [
    { id: "work", label: "Find Work", keys: ["fulltime", "old", "parttime", "freelance", "recruiter", "restaurants", "employers", "jobs", "1800s Jobs", "Job Recruiter", "Big Employers"] },
    { id: "education", label: "Education & Training", keys: ["education", "tradejobs", "Trade Jobs", "Trade School"] },
    { id: "arts", label: "Arts & Media", keys: ["actor", "dir", "director", "Movie Director", "musician", "producer", "Music Producer", "Artist", "spArtist", "painting", "model"] },
    { id: "sports", label: "Sports & Competition", keys: ["athlete", "Pro Athlete", "fighter", "spFootball", "footballer", "spChess", "Chess Career", "spDrift", "Drift Boy"] },
    { id: "business", label: "Business & Management", keys: ["business", "Business"] },
    { id: "public", label: "Public Service", keys: ["military", "politician", "research", "judge", "spJudge", "Law Career", "Road to Power", "spDictator", "astronaut", "pope", "occRel", "occPope"] },
    { id: "outdoors", label: "Animals & Outdoors", keys: ["Horse Trainer", "hfTrainerRow", "Zookeeper", "spZoo"] },
    { id: "underworld", label: "Underworld", icon: "special/gangbang.png", keys: ["Illegal Street Racer", "Street Racer", "spRacer", "Gang Bang", "spGang", "mafia", "cartel", "dealer", "hustler", "Street Hustler"] },
    { id: "more", label: "More Careers", keys: [] },
  ];
  const activeKeys = new Set(["myjob", "partjob", "college", "schedule", "makefriends", "coworker_friends", "coworkers", "bbsched"]);
  const activeHeaders = new Set(["you", "your job", "part-time job", "your career", "current career", "special career", "your school"]);
  const aliases = {
    athlete: "sports basketball nba football nfl soccer fifa baseball mlb",
    politician: "elections run for office mayor governor president",
    research: "science astronomy inventing patents researcher technology software studio",
    education: "school college university trade school training",
    tradejobs: "technical training apprenticeship skilled trades union",
    musician: "music singer rapper band record label",
    model: "modeling supermodel fashion",
    actor: "acting movies television",
  };
  const normalize = text => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
  const translate = text => window.FL_I18N?.t?.(text) || text;
  const placement = new Map(groups.flatMap(group => group.keys.map((key, rank) => [normalize(key), {group: group.id, rank}])));
  // The Employment Office's three drawers. A drawer holds its groups' careers, or one button per group.
  const drawers = [
    { id: "work", label: "Find paid work", groups: ["work"] },
    { id: "learn", label: "Get qualified", groups: ["education"] },
    { id: "explore", label: "Explore careers", byGroup: true, groups: ["arts", "sports", "business", "public", "outdoors", "underworld", "more"] },
  ];
  let activeHub;
  let returnView;
  let opening = 0;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function readRows(nodes) {
    const rows = [];
    let section = "";
    for (const node of nodes) {
      if (node.matches(".sec")) {
        section = normalize(node.textContent);
        continue;
      }
      if (node.hidden || node.style.display === "none") continue;
      const name = node.querySelector(".t > b")?.textContent.trim() || node.textContent.trim();
      const keys = [node.dataset.go, node.dataset.pack, node.id, name].filter(Boolean).map(normalize);
      const match = keys.map(key => placement.get(key)).find(Boolean);
      const pinned = activeKeys.has(node.dataset.go) || node.id.startsWith("fldock_") ||
        (activeHeaders.has(section) && !node.matches(".sp-pack,[data-spc]") && !match);
      const criminal = node.hasAttribute("data-spc") || (!match && section === "criminal careers");
      const group = criminal ? "underworld" : match?.group || "more";
      const tags = keys.map(key => aliases[key]).filter(Boolean).join(" ");
      const groupName = groups.find(entry => entry.id === group).label;
      rows.push({ node, pinned, group, criminal, rank: match?.rank ?? Infinity,
        haystack: normalize([name, node.textContent, tags, groupName, translate(name)].join(" ")) });
    }
    return rows;
  }

  function option(label, icon, activate) {
    const button = element("button");
    button.type = "button";
    const image = element("img");
    image.alt = "";
    image.src = icon || "occ/jobs.png";
    button.append(image, element("span", "", label));
    button.onclick = activate;
    return button;
  }
  const iconOf = row => row.node.querySelector("img")?.getAttribute("src");
  const nameOf = row => row.node.querySelector(".t > b")?.textContent.trim() || row.node.textContent.trim();

  function buildHub(savedView) {
    const originals = [...list.children];
    const rows = readRows(originals).filter(row => !savedView?.exitTo || row.node.dataset.go === "research");
    if (!rows.length) return;
    const closeIcon = back.innerHTML;
    const close = back.onclick;
    const toolbar = element("div", "evl-occ-toolbar");
    const search = element("input");
    const searchIcon = element("img");
    searchIcon.src = "freelife/apple/1f50d.png";
    searchIcon.alt = "";
    search.type = "search";
    search.placeholder = translate("Search careers");
    search.setAttribute("aria-label", search.placeholder);
    toolbar.append(searchIcon, search);
    const empty = element("p", "evl-occ-empty", translate("No careers match your search."));
    empty.setAttribute("role", "status");
    const operations = element("div", "sec", translate("Operations"));
    const pinned = rows.filter(row => row.pinned);
    const recruiter = rows.find(({ node }) => node.dataset.go === "recruiter");
    const exitTo = savedView?.exitTo;
    const snapshot = () => ({ category, query: search.value, scroll: list.scrollTop, exitTo, drawer });
    let category = groups.some(group => group.id === savedView?.category &&
      rows.some(row => !row.pinned && row.group === group.id)) ? savedView.category : "";
    search.value = savedView?.query || "";

    let drawer = savedView && "drawer" in savedView ? savedView.drawer : state.job ? "explore" : "work";
    let returnScroll = 0;
    const office = window.EverLifeRooms.office({ onRecruiter: recruiter && (() => recruiter.node.click()) });
    const job = rows.find(({ node }) => node.dataset.go === "myjob");
    let file;
    if (job) {
      file = element("button", "evl-occ-file");
      file.type = "button";
      const copy = element("span");
      copy.append(element("small", "", translate("On file")), element("b", "", nameOf(job)));
      file.append(window.EverLifeRooms.face({ look: state.look, g: state.gender, age: state.age }), copy, element("strong", "", translate("Go to work")));
      file.onclick = () => job.node.click();
    }
    const cabinet = element("div", "evl-occ-drawers ah-vars");
    const drawerViews = drawers.flatMap(entry => {
      const options = entry.groups.flatMap(id => {
        const entries = rows.filter(row => row.group === id && !row.pinned).sort((a, b) => a.rank - b.rank);
        if (!entries.length) return [];
        if (!entry.byGroup) return entries.map(row => {
          const button = option(nameOf(row), iconOf(row), () => row.node.click());
          button.classList.toggle("dis", row.node.classList.contains("dis"));
          return button;
        });
        const group = groups.find(item => item.id === id);
        return [option(translate(group.label), group.icon || entries.map(iconOf).find(Boolean), () => {
          returnScroll = list.scrollTop;
          category = id;
          display();
          back.focus({ preventScroll: true });
        })];
      });
      if (!options.length) return [];
      const box = element("div", "evl-occ-drawer");
      const toggle = element("button", "", translate(entry.label));
      toggle.type = "button";
      toggle.append(element("span", "", `${options.length} ${translate(options.length === 1 ? "option" : "options")}`));
      const contents = element("div", "evl-occ-options");
      contents.append(...options);
      box.append(toggle, contents);
      cabinet.append(box);
      toggle.onclick = () => { drawer = drawer === entry.id ? null : entry.id; showDrawers(); };
      return [{ id: entry.id, toggle, contents }];
    });
    function showDrawers() {
      for (const view of drawerViews) {
        view.contents.hidden = view.id !== drawer;
        view.toggle.setAttribute("aria-expanded", String(view.id === drawer));
      }
    }
    showDrawers();

    function display(scroll = 0) {
      const terms = normalize(search.value).split(/\s+/).filter(Boolean);
      const searching = !category && terms.length > 0;
      const home = !category && !searching;
      const matches = rows.filter(row => home ? row.pinned && row !== job :
        searching ? terms.every(term => row.haystack.includes(term)) : !row.pinned && row.group === category);
      for (const node of originals) node.setAttribute("data-evl-occ-hidden", "");
      for (const {node} of matches) node.removeAttribute("data-evl-occ-hidden");
      toolbar.hidden = Boolean(category);
      empty.hidden = !searching || matches.length > 0;
      office.hidden = cabinet.hidden = !home;
      if (file) file.hidden = !home;
      operations.hidden = category !== "underworld" || !matches.some(row => row.criminal) || !matches.some(row => !row.criminal);
      const current = groups.find(group => group.id === category);
      title.textContent = current ? translate(current.label).toUpperCase() : "OCCUPATION";
      subtitle.style.display = "none";
      back.innerHTML = home ? closeIcon : BACK_ICON;
      back.onclick = home ? close : () => {
        if (exitTo) return exitTo();
        category = "";
        search.value = "";
        display(returnScroll);
        back.focus({ preventScroll: true });
      };
      list.scrollTop = scroll;
    }

    for (const {node} of pinned) node.classList.add("evl-occ-pinned");
    // Reuse the actual career elements. Their existing handlers, eligibility and mod data stay attached.
    const ordered = [office, toolbar, empty, ...(file ? [file] : []), ...pinned.map(row => row.node), cabinet];
    const browse = rows.filter(row => !row.pinned).sort((a, b) =>
      groups.findIndex(group => group.id === a.group) - groups.findIndex(group => group.id === b.group) || a.rank - b.rank);
    ordered.push(...browse.filter(row => !row.criminal).map(row => row.node), operations,
      ...browse.filter(row => row.criminal).map(row => row.node));
    const placed = new Set(ordered);
    ordered.push(...originals.filter(node => !placed.has(node)));
    list.replaceChildren(...ordered);
    activeHub = { toolbar, snapshot, nodes: new Set(rows.map(row => row.node)) };
    search.addEventListener("input", () => display());
    display(savedView?.scroll);
  }

  list.addEventListener("click", event => {
    const hub = activeHub;
    if (!hub?.toolbar.isConnected || !hub.nodes.has(event.target.closest(".row"))) return;
    returnView = hub.snapshot();
    queueMicrotask(() => {
      if (hub === activeHub && hub.toolbar.isConnected) returnView = undefined;
    });
  }, true);

  // Direct dock navigation starts at the hub. Returning from a career restores its group or query.
  document.addEventListener("click", event => {
    if (event.target.closest(".nav .tab[data-tab]")) returnView = undefined;
  }, true);
  new MutationObserver(() => {
    if (!screen.classList.contains("open")) returnView = undefined;
  }).observe(screen, { attributes: true, attributeFilter: ["class"] });

  function renderHub(savedView, receiver, args) {
    const version = ++opening;
    const result = openOriginal.apply(receiver, args);
    queueMicrotask(() => {
      if (version === opening && screen.classList.contains("open") && title.textContent.trim() === "OCCUPATION") {
        buildHub(savedView);
      }
    });
    return result;
  }

  window.openOccupation = function () {
    const savedView = returnView;
    returnView = undefined;
    return renderHub(savedView, this, arguments);
  };
  window.EverLifeOccupation = {
    openPublicService(backToSchool) {
      returnView = undefined;
      renderHub({ category: "public", query: "", scroll: 0, exitTo: backToSchool }, window, []);
    },
  };
})();
