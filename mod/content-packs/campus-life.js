/* [mod] Campus Life (campus-life.js)
 * University life additions: study abroad, Greek life, campus clubs, varsity sports and internships.
 * Adds a Campus Life row to School > Activities. State lives in state.campus. */
(() => {
  "use strict";
  if (window.FL_CAMPUS) return;

  const cl = (v, a = 0, b = 100) => Math.max(a, Math.min(b, Number(v) || 0));
  const ch = (p) => Math.random() < p;
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const money = (n) => (typeof usd === "function" ? usd(Math.round(n)) : "$" + Math.round(n).toLocaleString("en-US"));
  const chev = () => (typeof CHEV !== "undefined" ? CHEV : "›");
  const enabled = () => (typeof packOn === "function" ? packOn("campus-life") : true);
  const isOld = () => typeof isOldEra === "function" && isOldEra();
  const isStudent = () => !!(state.uni || (state.school && state.school.college));
  const campus = () => (state.campus ||= {});

  function effects(e, msg) {
    if (typeof fx === "function") return fx(e, msg || "");
    for (const k in e) {
      if (k === "money") state.money = Math.max(0, (state.money || 0) + e[k]);
      else state.stats[k] = cl((state.stats[k] || 0) + e[k]);
    }
    if (typeof renderStats === "function") renderStats();
    if (msg && typeof say === "function") say(msg);
  }

  function openScreen(title, back, html) {
    if (typeof sTitle === "undefined" || typeof sList === "undefined" || typeof screen === "undefined") return;
    typeof play === "function" && play("choice");
    sTitle.textContent = title;
    if (typeof sSub !== "undefined") sSub.style.display = "none";
    if (typeof sBack !== "undefined") {
      sBack.innerHTML = typeof BACK_ICON !== "undefined" ? BACK_ICON : "←";
      sBack.onclick = back;
    }
    sList.innerHTML = html;
    sList.scrollTop = 0;
    screen.classList.add("open");
  }

  function row(id, icon, title, sub) {
    return `<div class="row" data-cp-campus="${id}"><img src="${icon}" alt=""><div class="t"><b>${title}</b><span>${sub}</span></div>${chev()}</div>`;
  }

  function openCampus(back) {
    if (state.dead) return;
    const c = campus();
    const abroad = c.abroad ? `Studied in ${c.abroad.place}` : "Spend a semester overseas";
    const greek = c.greek ? `${c.greek.type} at ${c.greek.name}` : "Rush a fraternity or sorority";
    const club = c.club ? c.club.name : "Join a club or try out for a team";
    const intern = c.internship && c.internship.year === state.age ? `Interning in ${c.internship.field}` : "Land a summer internship";
    openScreen(
      "CAMPUS LIFE",
      back,
      '<div class="mm-foot" style="padding:8px 14px;text-align:left">University is more than lectures. Build a life around it.</div>' +
        row("abroad", "act/passport.png", "Study Abroad", abroad) +
        row("greek", "emoji/1f3db-fe0f.png", "Greek Life", greek) +
        row("clubs", "emoji/1f3c6.png", "Clubs & Varsity", club) +
        row("intern", "emoji/1f4bc.png", "Internships", intern),
    );
    sList.querySelectorAll("[data-cp-campus]").forEach((el) => {
      el.onclick = () => {
        typeof play === "function" && play("choice");
        const id = el.dataset.cpCampus;
        if (id === "abroad") studyAbroad(back);
        else if (id === "greek") greekLife(back);
        else if (id === "clubs") clubsAndVarsity(back);
        else if (id === "intern") internships(back);
      };
    });
  }

  function needStudent() {
    if (!isStudent()) {
      if (typeof notice === "function") notice("Campus Life", "You need to be enrolled in college or university first.", null, true);
      return true;
    }
    return false;
  }

  function studyAbroad(back) {
    if (state.dead || needStudent()) return;
    const c = campus();
    if (c.abroad) return typeof notice === "function" && notice("Already back home", `You already spent a semester in ${c.abroad.place}. One exchange is enough for now.`, null, true);
    const places = [
      ["London", "United Kingdom", 9000, "emoji/1f1ec-1f1e7.png"],
      ["Tokyo", "Japan", 8000, "emoji/1f1ef-1f1f5.png"],
      ["Sydney", "Australia", 9500, "emoji/1f1e6-1f1fa.png"],
      ["Madrid", "Spain", 6000, "emoji/1f1ea-1f1f8.png"],
      ["Seoul", "South Korea", 7000, "emoji/1f1f0-1f1f7.png"],
    ];
    if (typeof jCard !== "function") return;
    jCard({
      tag: "Study Abroad",
      iconSrc: "act/passport.png",
      title: "Pick a semester abroad",
      lead: "Your university has exchange places open. Tuition is already covered; you pay travel and living costs.",
      close: true,
      rows: [["Your money", money(state.money)]],
      choices: places.map(([city, country, cost]) => [
        `${city}, ${country} · ${money(cost)}`,
        () => {
          if (state.money < cost) {
            if (typeof notice === "function") notice("Can't afford it", `You need ${money(cost)} for ${city}. You have ${money(state.money)}.`, null, true);
            return;
          }
          c.abroad = { place: city, country, year: state.age };
          effects({ money: -cost, Smarts: 7, Happiness: 10, Looks: 2 }, `I spent a semester abroad in ${city}, ${country}.`);
          if (typeof notice === "function") notice("Semester abroad", `You come back from ${city} with new friends, a bad accent and a much wider view of the world.`, back, true);
        },
      ]),
    });
  }

  function greekLife(back) {
    if (state.dead || needStudent()) return;
    const c = campus();
    if (c.greek) {
      if (typeof jCard !== "function") return;
      jCard({
        tag: "Greek Life",
        iconSrc: "emoji/1f3db-fe0f.png",
        title: `${c.greek.type} at ${c.greek.name}`,
        lead: "Dues are collected every year. The chapter expects you to show up.",
        close: true,
        rows: [
          ["Chapter", c.greek.name],
          ["Dues", `${money(c.greek.dues)}/yr`],
          ["Member since", `${c.greek.year}`],
        ],
        choices: [
          ["Attend a mixer", () => {
            if (state.money < 75) return typeof notice === "function" && notice("No cash", "You cannot cover the mixer ticket this week.", null, true);
            effects({ money: -75, Happiness: 6, Looks: 1 }, `I went to a ${c.greek.type.toLowerCase()} mixer and actually enjoyed it.`);
          }],
          ["Run for chapter office", () => {
            const odds = 0.25 + (state.stats.Smarts || 0) / 300 + (state.stats.Looks || 0) / 500;
            if (ch(odds)) {
              c.greek.officer = true;
              c.greek.dues = Math.max(200, c.greek.dues - 200);
              effects({ Happiness: 9, Smarts: 2 }, `I was elected to a chapter office. Dues are a little easier now.`);
            } else {
              effects({ Happiness: -3, Smarts: 1 }, "I ran for chapter office and lost. At least I know how the vote works now.");
            }
          }],
        ],
      });
      return;
    }
    const choices = [
      ["Fraternity", () => rush("Fraternity", "Sigma Delta Nu", back)],
      ["Sorority", () => rush("Sorority", "Kappa Theta Pi", back)],
    ];
    if (typeof jCard !== "function") return;
    jCard({
      tag: "Greek Life",
      iconSrc: "emoji/1f3db-fe0f.png",
      title: "Rush week",
      lead: "Formal recruitment is open. Dues are $1,200 for the first year, then $600 a year.",
      close: true,
      rows: [["Your money", money(state.money)]],
      choices,
    });
  }

  function rush(type, name, back) {
    if (state.money < 1200) return typeof notice === "function" && notice("Can't afford dues", "Rush week needs $1,200 for the first year's dues.", null, true);
    const odds = cl(0.35 + (state.stats.Looks || 0) / 350 + (state.stats.Smarts || 0) / 700, 0.2, 0.92);
    if (ch(odds)) {
      campus().greek = { type, name, year: state.age, dues: 600, officer: false };
      effects({ money: -1200, Happiness: 10, Looks: 2, Smarts: 1 }, `I joined ${name}, a ${type.toLowerCase()}.`);
      if (typeof notice === "function") notice("Bid accepted", `You are now a member of ${name}. The chapter house has a lot of stairs and a lot of opinions.`, back, true);
    } else {
      effects({ Happiness: -4, Smarts: 1 }, `I rushed ${name} and did not get a bid.`);
      if (typeof notice === "function") notice("No bid", `The ${type.toLowerCase()} did not offer you a place this year. You can try again next year.`, null, true);
    }
  }

  function clubsAndVarsity(back) {
    if (state.dead || needStudent()) return;
    const c = campus();
    const current = c.club ? `Current club: ${c.club.name}` : "No club yet";
    const varsity = c.varsity ? `Varsity: ${c.varsity.sport}` : "No varsity team";
    if (typeof jCard !== "function") return;
    jCard({
      tag: "Campus Life",
      iconSrc: "emoji/1f3c6.png",
      title: "Clubs & Varsity",
      lead: `${current}<br>${varsity}`,
      close: true,
      choices: [
        ["Debate Society", () => joinClub({ id: "debate", name: "Debate Society", f: { Smarts: 5, Happiness: 3 } })],
        ["Robotics Club", () => joinClub({ id: "robotics", name: "Robotics Club", f: { Smarts: 5, Happiness: 2 } })],
        ["Film Society", () => joinClub({ id: "film", name: "Film Society", f: { Happiness: 4, Looks: 1 } })],
        ["Student Newspaper", () => joinClub({ id: "paper", name: "Student Newspaper", f: { Smarts: 3, Happiness: 3 } })],
        ["Varsity Track", () => tryVarsity("Track", "Health")],
        ["Varsity Soccer", () => tryVarsity("Soccer", "Health")],
      ],
    });
  }

  function joinClub(club) {
    const c = campus();
    if (c.club && c.club.year === state.age) return typeof notice === "function" && notice("Already joined", `You already joined ${c.club.name} this year.`, null, true);
    c.club = { ...club, year: state.age };
    effects(club.f, `I joined the ${club.name}.`);
    if (typeof notice === "function") notice("Club joined", `You are now part of the ${club.name}. Meetings are every Thursday, and the coffee is free.`, null, true);
  }

  function tryVarsity(sport, stat) {
    const c = campus();
    if(window.EVL_Athletics){const id=sport==="Track"?"track":"soccer";if(EVL_Athletics.replaces(id)){delete c.varsity;return EVL_Athletics.enterClub(id);}}
    if (c.varsity && c.varsity.year === state.age) return typeof notice === "function" && notice("Already on a team", `You already tried out for a varsity team this year.`, null, true);
    const odds = cl(0.25 + ((state.stats[stat] || 0) / 200), 0.15, 0.9);
    if (ch(odds)) {
      c.varsity = { sport, year: state.age };
      effects({ Health: 4, Happiness: 8, Looks: 2 }, `I made the varsity ${sport.toLowerCase()} team.`);
      if (typeof notice === "function") notice("Roster spot", `You made the varsity ${sport.toLowerCase()} team. Practices start at six in the morning.`, null, true);
    } else {
      effects({ Health: 1, Happiness: -3 }, `I tried out for varsity ${sport.toLowerCase()} and was cut.`);
      if (typeof notice === "function") notice("Cut", `The coach says you can try again next year. Your legs disagree.`, null, true);
    }
  }

  function internships(back) {
    if (state.dead) return;
    if (!isStudent() && !state.degree) return typeof notice === "function" && notice("Not eligible", "Internships are for college students and recent graduates.", null, true);
    const c = campus();
    if (c.internship && c.internship.year === state.age) return typeof notice === "function" && notice("Already interning", `You are already interning in ${c.internship.field} this year.`, null, true);
    if (typeof jCard !== "function") return;
    jCard({
      tag: "Internships",
      iconSrc: "emoji/1f4bc.png",
      title: "Summer internship",
      lead: "A short placement can pay, teach you something and look good on a résumé.",
      close: true,
      rows: [["Your Smarts", state.stats.Smarts || 0], ["Your money", money(state.money)]],
      choices: [
        ["Finance", () => intern("Finance", 4500, { Smarts: 3, Happiness: 2 })],
        ["Tech", () => intern("Tech", 6000, { Smarts: 5, Happiness: 2 })],
        ["Media", () => intern("Media", 3000, { Looks: 2, Happiness: 4 })],
        ["Medicine", () => intern("Medicine", 3500, { Smarts: 4, Health: -1 })],
        ["Politics", () => intern("Politics", 2500, { Smarts: 2, Happiness: 3 })],
      ],
    });
  }

  function intern(field, pay, bonus) {
    const odds = cl(0.2 + (state.stats.Smarts || 0) / 250, 0.15, 0.9);
    if (ch(odds)) {
      campus().internship = { field, year: state.age, pay };
      effects({ money: pay, ...bonus }, `I got a ${field.toLowerCase()} internship and was paid ${money(pay)}.`);
      if (typeof notice === "function") notice("Internship", `You spent the summer in ${field.toLowerCase()}. The pay was ${money(pay)}, and the experience was worth more.`, null, true);
    } else {
      effects({ Happiness: -2, Smarts: 1 }, `I applied for a ${field.toLowerCase()} internship and did not get it.`);
      if (typeof notice === "function") notice("Rejected", `The ${field.toLowerCase()} team went with someone else. You can apply again next year.`, null, true);
    }
  }

  function tick() {
    if (state.dead || isOld()) return;
    const c = state.campus;
    if (!c) return;
    if (c.greek) {
      const dues = c.greek.dues || 600;
      if (state.money >= dues) {
        effects({ money: -dues, Happiness: 1 }, `I paid my ${c.greek.type.toLowerCase()} dues.`);
      } else {
        const name = c.greek.name;
        c.greek = null;
        effects({ Happiness: -4 }, `I could not pay dues at ${name} and dropped out of Greek life.`);
      }
    }
    if (c.club) effects({ Happiness: 1 }, `I kept going to ${c.club.name}.`);
    if (c.varsity && !window.EVL_Athletics?.replaces(c.varsity.sport==="Track"?"track":"soccer")) effects({ Health: 1, Happiness: 1 }, `I stayed on the varsity ${c.varsity.sport.toLowerCase()} team.`);
  }

  function hookSchool() {
    if (typeof openCollege !== "function" || typeof sList === "undefined") return;
    const orig = window.openCollege;
    window.openCollege = function () {
      const r = orig.apply(this, arguments);
      try {
        if (!enabled() || isOld() || state.dead || document.getElementById("flCampusSchool")) return r;
        if (!state.school || !state.school.college || (typeof sTitle !== "undefined" && sTitle.textContent !== "SCHOOL")) return r;
        const clubs = sList.querySelector('[data-cs="clubs"]');
        const html = `<div class="row" id="flCampusSchool" data-cs="campus"><img src="edu/university.png" alt=""><div class="t"><b>Campus Life</b><span>Study abroad, Greek life, clubs, varsity and internships</span></div>${chev()}</div>`;
        if (clubs) clubs.insertAdjacentHTML("afterend", html);
        else sList.insertAdjacentHTML("beforeend", html);
        document.getElementById("flCampusSchool").onclick = () => openCampus(() => (typeof openCollege === "function" ? openCollege() : screen.classList.remove("open")));
      } catch (e) {}
      return r;
    };
  }

  function boot() {
    if (typeof state === "undefined" || typeof openCollege !== "function" || !document.getElementById("ageBtn")) return setTimeout(boot, 150);
    hookSchool();
    let lastAge = state.age;
    document.getElementById("ageBtn").addEventListener("click", () =>
      setTimeout(() => {
        if (state.age === lastAge) return;
        lastAge = state.age;
        try {
          tick();
        } catch (e) {}
      }, 1200),
    );
    window.FL_CAMPUS = { open: openCampus, state: campus, tick };
    console.log("[campus-life] loaded");
  }

  boot();
})();
