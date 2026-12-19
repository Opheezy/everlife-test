/* EverLife Workplace: the Job screen of a regular job is a room. Boss, co-workers, clock, calendar, door and desk are
 * buttons that show their actions below. Special careers (NBA, NFL, music, gang, acting, military...) never get here:
 * EverLifeRooms.roomFor() returns null for them and their own menu shows as always.
 * Same pattern as everlife-school-hub.js: the original screen renders, every wrapper adds its rows, then a microtask moves
 * the original row elements (handlers intact) into the panel. The List button shows every action without the room. */
(() => {
  "use strict";

  const screenEl = document.getElementById("screen");
  const list = document.getElementById("sList");
  const title = document.getElementById("sTitle");
  const popup = document.getElementById("evWrap");
  const original = window.openJobScreen;
  const Rooms = window.EverLifeRooms;
  if (!screenEl || !list || !title || !Rooms || typeof original !== "function") return;

  const T = text => window.FL_I18N?.t?.(text) || text;
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const pct = v => Math.max(0, Math.min(100, Math.round(Number(v) || 0)));
  const MODE = "evl-job-room-mode";

  // Which spot each original row belongs to (data-cl from career-life.js, data-j from core/05). Anything else goes to the desk.
  const SPOT_OF = { boss: "boss", raise: "boss", hours: "clock", time: "time", cw: "team", hr: "team", train: "career", rep: "career", hunt: "door", resign: "door", retire: "door" };
  const ORDER = ["boss", "team", "clock", "time", "career", "desk", "door"];
  const keyOf = row => row.dataset.cl || row.dataset.j || "";

  let root = null;
  let selected = "boss";
  let lastJob = null;
  let pending = false;

  function quote(job, stress) {
    const rel = job.boss.rel, perf = job.perf ?? 50;
    if (rel < 25) return "I have nothing to say to you.";
    if (rel < 40) return "My office. Close the door.";
    if (job.cl?.pip) return "Your work has to improve. This is a warning.";
    if (stress > 70) return "You look worn out. Take some time off.";
    if (perf < 40) return "I need more from you this year.";
    if (perf >= 75) return "Good work lately. I noticed.";
    if (!job.tenure) return "Settling in? My door is open.";
    return "Got a minute? Let's talk about your year.";
  }

  function details(job, old, stress) {
    const coworkers = job.coworkers || [];
    const popularity = coworkers.length ? coworkers.reduce((sum, p) => sum + p.rel, 0) / coworkers.length : 50;
    const hours = job.hours ?? 40;
    return {
      boss: { tag: job.boss.first, title: `${job.boss.first} ${job.boss.last || ""}`.trim(), note: T("Your boss"), meter: ["Relationship", job.boss.rel] },
      team: { tag: T("Co-workers"), title: T("Co-workers"), note: `${coworkers.length} ${T(coworkers.length === 1 ? "person" : "people")}`, meter: coworkers.length ? ["Popularity", popularity] : null },
      clock: { tag: T("Hours"), title: T("Hours"), note: `${hours} ${T("hours a week")}` },
      time: { tag: T("Time off"), title: T("Time off"), note: "", meter: ["Stress", stress, true] },
      career: { tag: T("Career"), title: T("Your career"), note: T("In this field"), meter: ["Reputation", window.FL_CAREER.rep(job)] },
      desk: { tag: T("Your desk"), title: T("Your desk"), note: T(job.t), meter: ["Performance", job.perf ?? 50] },
      door: { tag: T("Leave"), title: T("The door"), note: T("Think it through") },
    };
  }

  function meter([name, value, inverted]) {
    const v = pct(value), good = inverted ? 100 - v : v;
    return `<div class="cr-meter" data-tone="${good >= 60 ? "good" : good >= 35 ? "mid" : "bad"}"><span>${esc(T(name))}</span><i><u style="width:${v}%"></u></i><b>${v}%</b></div>`;
  }

  function panel(id, info, rows, job) {
    const section = document.createElement("section");
    section.className = "cr-panel";
    section.dataset.spot = id;
    section.innerHTML = `<header><h3>${esc(info.title)}</h3><span>${esc(info.note)}</span></header>${info.meter ? meter(info.meter) : ""}`;
    if (id === "team" && job.coworkers?.length) {
      const people = document.createElement("div");
      people.className = "cr-people";
      job.coworkers.forEach((person, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.append(Rooms.face(person, person.rel), Object.assign(document.createElement("span"), { textContent: person.first }));
        button.onclick = () => openCoworkerPerson(String(index));
        people.append(button);
      });
      section.append(people);
    }
    const grid = document.createElement("div");
    grid.className = "cr-acts";
    grid.append(...rows);
    section.append(grid);
    return section;
  }

  function build() {
    pending = false;
    const job = state.job;
    const room = Rooms.ROOMS[Rooms.roomFor(job)];
    const rows = [...list.querySelectorAll(":scope > .row")];
    const row = key => rows.find(el => keyOf(el) === key);
    // Only the plain Job screen is redrawn. If another menu took over, leave it alone.
    if (!room || !job.boss || !screenEl.classList.contains("open") || title.textContent.trim() !== "JOB" ||
      !row("info") || !row("boss") || !row("work")) return;
    if (job !== lastJob) { selected = "boss"; lastJob = job; }

    const old = !row("time");
    const stress = job.cl?.stress ?? 20;
    const work = row("work");
    const buckets = Object.fromEntries(ORDER.map(id => [id, []]));
    for (const el of rows) if (el !== work) buckets[SPOT_OF[keyOf(el)] || "desk"].push(el);
    const ids = ORDER.filter(id => buckets[id].length);
    if (!ids.includes(selected)) selected = "boss";

    root = document.createElement("div");
    root.className = "cr-root ah-vars";
    root.setAttribute("data-hm", "1");
    root.innerHTML = `<div class="cr-head"><div><b>${esc(T(job.t))}</b><span>${esc(job.emp)} · ${Rooms.year()}</span></div><button type="button" class="cr-mode"></button></div><div class="cr-scroll"></div><div class="cr-foot"></div><div class="cr-bin" hidden></div>`;
    const scroll = root.querySelector(".cr-scroll");
    // Drawn first: drawing someone for the first time can localize their name.
    const drawn = room({ job, old, stress, computer: Rooms.year() >= 1985 });
    const info = details(job, old, stress);
    const spotButtons = ids.filter(id => drawn.spots[id]).map(id => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "cr-spot";
      button.dataset.spot = id;
      button.innerHTML = `<span>${esc(info[id].tag)}</span>`;
      button.onclick = () => { selected = id; show(); };
      return drawn.box(button, ...drawn.spots[id]);
    });
    const says = document.createElement("p");
    says.className = "cr-says";
    says.innerHTML = `<b>${esc(job.boss.first)}:</b> <span>“${esc(T(quote(job, old ? 0 : stress)))}”</span>`;
    const panels = document.createElement("div");
    panels.className = "cr-panels";
    panels.append(...ids.map(id => panel(id, info[id], buckets[id], job)));
    scroll.append(drawn.root, says, panels);
    work.classList.add("cr-work-harder");
    root.querySelector(".cr-foot").append(work);
    root.querySelector(".cr-bin").append(...[...list.children].filter(el => !root.contains(el)));

    const modeButton = root.querySelector(".cr-mode");
    function show() {
      const asList = localStorage.getItem(MODE) === "list";
      drawn.root.hidden = says.hidden = asList;
      modeButton.textContent = T(asList ? "Room" : "List");
      for (const button of spotButtons) button.setAttribute("aria-pressed", String(button.dataset.spot === selected));
      for (const section of panels.children) section.hidden = !asList && section.dataset.spot !== selected;
    }
    modeButton.onclick = () => {
      localStorage.setItem(MODE, localStorage.getItem(MODE) === "list" ? "room" : "list");
      show();
      scroll.scrollTop = 0;
    };
    show();

    list.setAttribute("data-evl-keep-list", "");
    list.setAttribute("data-evl-workplace", "");
    list.replaceChildren(root);
    Rooms.whenNamed([job.boss, ...(job.coworkers || [])], root, refresh);
  }

  function refresh() {
    if (!root || !list.contains(root) || popup?.classList.contains("open") || !screenEl.classList.contains("open") || state.dead) return;
    const top = root.querySelector(".cr-scroll").scrollTop;
    window.openJobScreen();
    queueMicrotask(() => { if (root) root.querySelector(".cr-scroll").scrollTop = top; });
  }

  function teardown() {
    if (!list.hasAttribute("data-evl-workplace")) return;
    list.removeAttribute("data-evl-workplace");
    // Another redesigned screen may already own the list.
    if (!list.querySelector(":scope > [data-hm]:not(.cr-root)")) list.removeAttribute("data-evl-keep-list");
    root = null;
  }

  new MutationObserver(records => {
    if (!root) return;
    if (!list.contains(root)) return teardown();
    // Rows another mod adds late go to the desk.
    for (const record of records) for (const node of record.addedNodes) {
      if (node === root || node.parentNode !== list) continue;
      const id = SPOT_OF[node.dataset ? keyOf(node) : ""] || "desk";
      if (node.nodeType === 1 && node.matches(".row")) (root.querySelector(`.cr-panel[data-spot="${id}"] .cr-acts`) || root.querySelector(".cr-acts")).append(node);
      else root.querySelector(".cr-bin").append(node);
    }
  }).observe(list, { childList: true });

  // Talking to the boss, taking time off... happen in a pop-up over the room: redraw when it closes so the numbers are right.
  let wasOpen = false;
  if (popup) new MutationObserver(() => {
    const open = popup.classList.contains("open");
    if (wasOpen && !open && root) setTimeout(refresh, 0);
    wasOpen = open;
  }).observe(popup, { attributes: true, attributeFilter: ["class"] });

  window.openJobScreen = function () {
    teardown();
    const result = original.apply(this, arguments);
    if (!pending && Rooms.roomFor(state.job)) {
      pending = true;
      queueMicrotask(build);
    }
    return result;
  };
})();
