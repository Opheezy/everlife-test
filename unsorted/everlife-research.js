(() => {
  "use strict";

  const hub = "Research & Innovation";
  const astronomy = "Mapping Variable Stars";
  const icons = {
    science: "emoji/1f52c.png",
    star: "emoji/1f31f.png",
    university: "edu/university.png",
    workshop: "freelife/apple/1f9ea.png",
    paper: "emoji/1f4dc.png",
    press: "emoji/1f4f0.png",
  };
  const routeName = { independent: "Independent", university: "University" };
  const outcomes = {
    discovery: { name: "Peer-confirmed discovery", reputation: 24, citations: 4 },
    published: { name: "Published observations", reputation: 14, citations: 2 },
    preliminary: { name: "Preliminary report", reputation: 7, citations: 1 },
    correction: { name: "Instrument correction", reputation: 10, citations: 1 },
    retracted: { name: "Retracted report", reputation: -8, citations: 0 },
  };

  const year = () => state.birthYear + state.age;
  const clock = () => year() * 52 + (state.weekNo?.age === state.age ? Math.min(52, state.weekNo.n) : 0);
  const book = () => state.everlifeResearch;
  const ensureBook = () => (state.everlifeResearch ||= { reputation: 0, papers: [] });
  const astronomyPaper = () => book()?.papers.find(paper => !paper.field);
  const paperStatus = paper => paper.retractedLater ? "Withdrawn after independent review" : outcomes[paper.outcome].name;
  const canResearch = () => state.age >= 12 && !state.dead && !state.prison;
  const hasWorkshop = () => Boolean(isOldEra() || state.invent?.shop || window.EverLifeWorkshop?.hasProjects());
  const faculty = () => state.school?.college && state.school.faculty?.find(person => person.role === "Professor");
  const eligibleForLab = () => Boolean(
    state.school?.college || state.degree ||
    [state.job, state.partJob].some(job => /research|scientist|professor|astronomer/i.test(job?.t || "")) ||
    (state.age >= 18 && book()?.labInvitation),
  );

  function updateResearch(note) {
    if (note) say(note);
    renderStats();
    saveLife();
  }

  function changeReputation(amount) {
    book().reputation = clamp(book().reputation + amount);
  }

  function card(title, lead, options = {}) {
    jCard({ tag: "Astronomy", title, lead, iconSrc: icons.star, close: true, ...options });
  }

  function drawMenu(title, back, groups) {
    const scroll = sTitle.textContent === title.toUpperCase() ? sList.scrollTop : 0;
    sTitle.textContent = title.toUpperCase();
    sSub.style.display = "none";
    sBack.innerHTML = BACK_ICON;
    sBack.onclick = back;
    sList.replaceChildren();
    for (const [label, rows] of groups) {
      if (!rows.length) continue;
      const section = document.createElement("div");
      section.className = "sec";
      section.textContent = label;
      sList.append(section);
      for (const [title, description, icon, action, locked] of rows) {
        const row = document.createElement("div");
        row.className = `row${locked ? " dis" : ""}`;
        row.innerHTML = `<img src="${icon}" alt=""><div class="t"><b></b><span></span></div>${action && !locked ? CHEV : ""}`;
        row.querySelector("b").textContent = title;
        row.querySelector("span").textContent = description;
        if (action && !locked) row.onclick = () => {
          play("choice");
          action();
        };
        sList.append(row);
      }
    }
    syncProfile();
    screen.classList.add("open");
    sList.scrollTop = scroll;
  }

  function openHub() {
    if (!canResearch()) return;
    const research = book();
    drawMenu(hub, openOccupation, [
      ["Research Projects", window.EverLifeFields?.rows() || [["Astronomy", research?.project ? stageLabel(research.project) : "Investigate a star with a mysterious cycle", icons.star, openProject]]],
      ["Workshop", hasWorkshop() ? [["Inventing", "Build inventions and manage your patents", icons.workshop, () => openInventing(openHub)]] : []],
      ["Technology", window.EverLifeSoftware ? [["Software Studio", "Build products, find customers and run a software company", "emoji/1f4bb.png", window.EverLifeSoftware.open]] : []],
      ["Research Record", [["Contributions", "Review your papers, citations and completed inventions", icons.paper, openRecord],
        ["Scholarly Reputation", `${research?.reputation || 0} / 100`, icons.university, showReputation]]],
      ["Honors & Legacy", [
        ...(window.EverLifeResearchLegacy?.rows() || []),
        ...(window.EverLifeYouthScience?.rows() || []),
      ]],
    ]);
  }

  function showReputation() {
    const reputation = book()?.reputation || 0;
    card("Scholarly Reputation", "Other researchers judge your work by its evidence, citations and how you handle corrections.", {
      bars: [["Reputation", reputation, "#4cae54", `${reputation}%`]],
    });
  }

  function openRecord() {
    const papers = (book()?.papers || []).map(paper => [paper.title,
      `${paper.year} · ${paperStatus(paper)} · ${paper.citations} citations`, icons.paper, () => viewPaper(paper)]);
    const done = state.invent?.done || [];
    const inventions = INVENTIONS.filter(invention => done.includes(invention.id)).map(invention => [
      invention.name, "Completed in the Workshop", invention.ico,
    ]);
    drawMenu("Contributions", openHub, [
      ["Research Papers", papers.length ? papers : [["No papers yet", "Complete an investigation to add a paper to your record", icons.paper]]],
      ["Completed Inventions", inventions],
    ]);
  }

  function startProject(route) {
    if (!canResearch() || book()?.project || window.EverLifeFields?.hasActive("Astronomy") || (route === "university" && !eligibleForLab())) return;
    const research = ensureBook();
    research.project = {
      route, origin: route, stage: "access", availableAt: clock(),
      evidence: startingEvidence("Astronomy", 17 + Math.round(state.stats.Smarts / 8)),
    };
    updateResearch(`I began mapping variable stars as ${route === "university" ? "a university researcher" : "an independent observer"}.`);
    openProject();
  }

  function startingEvidence(field, amount) {
    return clamp(amount + (window.EverLifeYouthScience?.evidenceBonus(field) || 0) +
      (window.EverLifeResearchLegacy?.evidenceBonus(field) || 0));
  }

  function remaining(project) {
    const weeks = Math.max(0, project.availableAt - clock());
    return `${weeks} week${weeks === 1 ? "" : "s"} remaining`;
  }

  function stageLabel(project) {
    if (project.stage === "complete") return "View your findings and follow-up opportunities";
    if (clock() < project.availableAt) return `Work in progress · ${remaining(project)}`;
    return "A research decision is ready";
  }

  function openProject() {
    const back = () => window.EverLifeFields ? window.EverLifeFields.openField("Astronomy") : openHub();
    const project = book()?.project;
    if (!project) {
      const lab = eligibleForLab();
      return drawMenu(astronomy, back, [["Research Routes", [
        ["Independent Research", "Start with your own equipment, a loaner or an existing workshop", icons.star, () => startProject("independent")],
        ["University Research", lab ? "Work with a mentor and request observatory time" : "Requires college, a degree, research work or a visiting invitation",
          icons.university, () => startProject("university"), !lab],
      ]]]);
    }

    const rows = [["Research Notebook", `${routeName[project.route]} route · Evidence ${project.evidence}%`, icons.science, () => viewNotebook(project)]];
    const paper = astronomyPaper();
    if (project.stage === "complete") {
      rows.push([paper.title, `${paperStatus(paper)} · ${paper.citations} citations`, icons.paper, () => viewPaper(paper)]);
      if (paper.followUp === "ready") rows.push(["Letter from the Observatory", "A colleague has contacted you about your paper", icons.university, () => followUp(paper)]);
      if (!paper.press && paper.outcome === "discovery") rows.push(["Interview Request", "Explain the discovery to the public", icons.press, () => pressOffer(paper)]);
    } else if (clock() < project.availableAt) {
      rows.push([project.stage === "review" ? "Awaiting Editorial Decision" : "Work in Progress", `${remaining(project)} · Advance a week or a year`, icons.paper]);
    } else {
      const titles = { access: "Arrange Equipment", observations: "Compare Observations", publication: "Decide What to Publish", review: "Read the Editorial Decision" };
      rows.push([titles[project.stage], "Open the next research decision", icons.star, () => handleStage(project)]);
    }
    drawMenu(astronomy, back, [["Research Notebook", rows]]);
  }

  function viewNotebook(project) {
    card(astronomy, "A star keeps changing brightness, but your observations disagree with the published catalog.", {
      rows: [["Started As", routeName[project.origin]], ["Current Route", routeName[project.route]],
        ...(project.credit ? [["Credit", "Shared with your collaborator"]] : [])],
      bars: [["Evidence", project.evidence, "#4cae54", `${project.evidence}%`]],
    });
  }

  function stillCurrent(project, stage) {
    return canResearch() && book()?.project === project && project.stage === stage && clock() >= project.availableAt;
  }

  function stageChoices(project, choices) {
    const stage = project.stage;
    return choices.map(([label, action]) => [label, () => {
      if (stillCurrent(project, stage)) action();
    }]);
  }

  function advance(project, stage, weeks, evidence, note, reputation = 0) {
    project.stage = stage;
    project.availableAt = clock() + weeks;
    project.reminded = false;
    project.evidence = clamp(project.evidence + evidence);
    changeReputation(reputation);
    updateResearch(note);
    openProject();
  }

  function handleStage(project) {
    if (!stillCurrent(project, project.stage)) return;
    if (project.stage === "access") return equipmentCard(project);
    if (project.stage === "observations") return observationsCard(project);
    if (project.stage === "publication") return publicationCard(project);
    if (project.stage === "review") publish(project);
  }

  function equipmentCard(project) {
    if (project.route === "university") {
      const mentor = faculty();
      if (!eligibleForLab()) {
        return card("Observatory Access", "Your university or research placement has ended. You can continue the project with independent equipment.", {
          choices: stageChoices(project, [["Continue independently", () => {
            project.route = "independent";
            advance(project, "access", 0, 0, "I took my astronomy research independent after losing observatory access.");
          }]]),
        });
      }
      return card("Observatory Time", "The observatory has a short opening now. A mentor can secure a longer booking if you help with their project first.", {
        iconSrc: icons.university,
        choices: stageChoices(project, [
          ["Help a mentor · 6 weeks", () => {
            if (mentor) mentor.rel = clamp(mentor.rel + 9);
            project.mentorSupport = true;
            advance(project, "observations", 6, 31, "I helped a mentor in exchange for a full run of nights at the observatory.", 3);
          }],
          ["Book the short opening · 2 weeks", () => advance(project, "observations", 2, 22, "I used a short observatory booking to study the star without owing anyone research time.")],
        ]),
      });
    }
    const price = localPrice(180);
    const workshop = hasWorkshop();
    return card("A Telescope of Your Own", "You need enough clear nights to measure a full cycle. You can buy a used telescope or take turns using a borrowed one.", {
      choices: stageChoices(project, [
        [`Buy a used telescope · ${usd(price)} · 2 weeks`, () => {
          if (state.money < price) return card("Telescope for Sale", "You can return to the equipment decision and borrow a telescope for free.");
          state.money = cents(state.money - price);
          advance(project, "observations", 2, 24, `I paid ${usd(price)} for a used telescope and began observing the star.`);
        }],
        ["Borrow a telescope · 5 weeks", () => advance(project, "observations", 5, 16, "I borrowed a telescope from a local astronomy society and worked around its schedule.")],
        ...(workshop ? [[state.invent?.shop ? "Improve the mount in my workshop · 3 weeks" : "Set up my workshop", () => {
          if (!state.invent?.shop) return openInventing(openProject);
          advance(project, "observations", 3, 29, "I built a steadier telescope mount in my workshop and used it to repeat my observations.");
        }]] : []),
      ]),
    });
  }

  function observationsCard(project) {
    const independent = project.route === "independent";
    const choices = independent ? [
      ["Pool our notes and share credit · 2 weeks", () => {
        project.credit = true;
        advance(project, "publication", 2, 23, "I compared measurements with another observer and offered them joint credit.", 3);
      }],
      ["Repeat the observations myself · 6 weeks", () => advance(project, "publication", 6, 21, "I spent another cycle checking the star on my own before claiming a result.")],
      ["Keep my original measurements", () => advance(project, "publication", 0, 5, "I kept my original measurements and prepared a report without waiting for another cycle.")],
    ] : [
      ["Recalibrate with my lab colleague · 5 weeks", () => {
        project.credit = true;
        advance(project, "publication", 5, project.mentorSupport ? 28 : 24, "I repeated the observatory readings with a colleague and promised to credit their work.", 3);
      }],
      ["Request an outside check · 3 weeks", () => advance(project, "publication", 3, 20, "I asked another observatory to check the disputed readings before I submitted them.")],
      ["Use only the reliable readings", () => advance(project, "publication", 0, 8, "I threw out the disputed readings and prepared a narrower report.")],
    ];
    if (!project.switched && (!independent || state.age >= 18)) choices.push([
      independent ? "Accept visiting lab access · 3 weeks" : "Take the project independent · 4 weeks", () => {
        project.switched = true;
        project.route = independent ? "university" : "independent";
        if (independent) book().labInvitation = true;
        advance(project, "publication", independent ? 3 : 4, independent ? 22 : 18, independent
          ? "I accepted a visiting place at an observatory and checked my independent notes there."
          : "I left the observatory project and verified my measurements independently.");
      },
    ]);
    card(independent ? "A Rival Observer" : "A Calibration Dispute", independent
      ? "Another observer recorded a slightly different cycle. They offer to compare notebooks if you share credit."
      : "A lab colleague has found a calibration error. The original readings may exaggerate the star's change in brightness.", {
      choices: stageChoices(project, choices),
    });
  }

  function publicationCard(project) {
    const independent = project.route === "independent";
    const choices = [
      [independent ? "Submit to a journal · 8 weeks" : "Wait for full peer review · 8 weeks", () => {
        project.submission = "reviewed";
        advance(project, "review", 8, 9, "I submitted the astronomy paper and agreed to have the observations checked before announcing it.");
      }],
      [independent ? "Present the preliminary result · 2 weeks" : "Let the university announce it · 2 weeks", () => {
        project.submission = "early";
        if (!independent) project.earlyPress = true;
        advance(project, "review", 2, 0, independent
          ? "I shared my preliminary result at the astronomy society before it could be verified."
          : "I let the university announce my findings before the evidence had been fully checked.");
      }],
      ["Publish an instrument correction · 4 weeks", () => {
        project.submission = "correction";
        advance(project, "review", 4, 0, "I withdrew my claim about the star and wrote a report on how the instrument could distort the readings.");
      }],
    ];
    if (!project.extraObservation && project.evidence < 82) choices.splice(1, 0, [
      "Verify one more observing cycle · 6 weeks", () => {
        project.extraObservation = true;
        advance(project, "publication", 6, 13, "I held back my report and used another observing cycle to verify the result.");
      },
    ]);
    card(independent ? "A Society Invitation" : "An Early Announcement", independent
      ? "The local astronomy society can present your result soon. A journal will take longer, but it will ask someone to verify the readings."
      : "The university wants to announce the result. Your editor is still deciding whether the evidence supports a discovery.", {
      bars: [["Evidence", project.evidence, "#4cae54", `${project.evidence}%`]], choices: stageChoices(project, choices),
    });
  }

  function publish(project) {
    if (!stillCurrent(project, "review")) return;
    let outcome;
    if (project.submission === "correction") outcome = "correction";
    else if (project.submission === "early") outcome = project.evidence >= 62 ? "preliminary" : "retracted";
    else outcome = project.evidence >= 82 ? "discovery" : project.evidence >= 62 ? "published" : "correction";
    const paper = {
      title: outcome === "correction" ? "How Instruments Distort Starlight" : "A Record of the Star's Changing Light",
      outcome, year: year(), route: project.route, origin: project.origin, sharedCredit: Boolean(project.credit),
      evidence: project.evidence, citations: 0, followUp: "pending",
    };
    book().papers.push(paper);
    project.stage = "complete";
    window.EverLifeResearchLegacy?.recordContinuation(paper);
    changeReputation(outcomes[outcome].reputation);
    if (project.earlyPress && outcome === "preliminary") window.FL_FAME.add(4);
    const lead = {
      discovery: "Other observers reproduced your result. The journal credited you with a discovery.",
      published: "The journal accepted your observations. It asked readers to collect more data before treating the result as settled.",
      preliminary: "Your result is on the record as a preliminary report. Other observers will decide if it holds up.",
      correction: "Your measurements helped identify an instrument error. The correction can help other observers avoid the same mistake.",
      retracted: "Reviewers could not repeat the result. You withdrew the public claim and recorded the retraction.",
    }[outcome];
    updateResearch(`My astronomy project ended with ${outcomes[outcome].name.toLowerCase()} in ${paper.year}. ${lead}`);
    openProject();
    card(outcomes[outcome].name, lead, { iconSrc: icons.paper, rows: [["Scholarly Reputation", `${book().reputation} / 100`]] });
  }

  function viewPaper(paper) {
    card(paper.title, paperStatus(paper), { iconSrc: icons.paper, rows: [
      ...(paper.field ? [["Field", paper.field]] : []),
      ["Year", paper.year], ["Route", paper.origin === paper.route ? routeName[paper.route] : `${routeName[paper.origin]} → ${routeName[paper.route]}`],
      ["Credit", paper.sharedCredit ? "Shared" : "Sole author"], ["Citations", paper.citations],
      ...(paper.followUpResult ? [["Follow-up", paper.followUpResult]] : []),
      ...(paper.independentReview?.result ? [["Independent review", paper.independentReview.result]] : []),
    ] });
  }

  function followUp(paper) {
    if (!canResearch() || !book()?.papers.includes(paper) || paper.followUp !== "ready") return;
    const withdrawn = paper.retractedLater || paper.outcome === "retracted";
    const grant = !withdrawn && paper.citations >= 4 && book().reputation >= 16;
    const award = localPrice(950);
    const observatory = !paper.field || paper.field === "Astronomy";
    const organization = observatory ? "observatory" : "research institute";
    const resolve = (result, reputation, money, note, invited = false) => {
      if (!canResearch() || !book()?.papers.includes(paper) || paper.followUp !== "ready") return;
      paper.followUp = "resolved";
      paper.followUpResult = result;
      if (invited) book().labInvitation = true;
      changeReputation(reputation);
      state.money = cents(state.money + money);
      updateResearch(note);
      if (paper === astronomyPaper() && sTitle.textContent === astronomy.toUpperCase()) openProject();
      if (paper.field) window.EverLifeFields?.refresh(paper);
      if (sTitle.textContent === "RESEARCH CORRESPONDENCE") window.EverLifeResearchLegacy?.openReviews();
      card(result, note, { rows: [["Scholarly Reputation", `${book().reputation} / 100`], ...(money ? [["Grant Received", usd(money)]] : [])] });
    };
    card(observatory ? "Letter from the Observatory" : "Letter from a Research Institute", grant
      ? `Other researchers cited your work. A ${organization === "observatory" ? "nearby observatory" : organization} is offering a grant if you share your notes and let them use the data.`
      : withdrawn
        ? "A researcher read your retraction and offered to include a statement from you in a training guide on checking evidence."
        : "A researcher asked to use your paper in a training guide and invited you to share what you learned.", {
      iconSrc: icons.university,
      choices: [
        ...(grant ? [[`Share my notes and accept ${usd(award)}`, () => resolve("Research Grant Awarded", 8, award,
          `I received ${usd(award)} in research funding and shared my notes with the ${organization}.`, true)]] : []),
        ["Share what I learned without funding", () => resolve("Invited Collaborator", 6, 0,
          `I shared what I learned and earned an invitation to collaborate with the ${organization}.`, true)],
        ["Decline the request", () => resolve("Correspondence Closed", 0, 0, `I declined the ${organization}'s follow-up request.`), "gray"],
      ],
    });
  }

  function pressOffer(paper) {
    const outlet = year() < 1920 ? "A newspaper" : year() < 1995 ? "A science magazine" : "A science news outlet";
    card("Interview Request", `${outlet} wants you to talk about the star and the people who helped confirm it.`, {
      iconSrc: icons.press,
      choices: [["Give the interview", () => {
        if (!canResearch() || astronomyPaper() !== paper || paper.press) return;
        paper.press = "accepted";
        window.FL_FAME.add(12);
        updateResearch("I spoke publicly about my astronomy discovery and credited the people who helped verify it.");
        openProject();
      }], ["Decline the interview", () => {
        if (!canResearch() || astronomyPaper() !== paper || paper.press) return;
        paper.press = "declined";
        updateResearch("I turned down an interview about my astronomy paper.");
        openProject();
      }, "gray"]],
    });
  }

  function onTimeAdvanced() {
    const research = book();
    const project = research?.project;
    if (state.dead) return;
    window.EverLifeYouthScience?.onTimeAdvanced();
    window.EverLifeFields?.onTimeAdvanced();
    window.EverLifeSoftware?.onTimeAdvanced();
    if (!research) return window.EverLifeResearchLegacy?.onTimeAdvanced();
    if (project && project.stage !== "complete" && !project.reminded && clock() >= project.availableAt) {
      project.reminded = true;
      updateResearch("My astronomy project is ready for its next decision in Research & Innovation.");
    }

    const citations = [];
    const letters = [];
    let changed = false;
    for (const paper of research.papers) {
      const years = Math.min(5, Math.max(0, year() - paper.year));
      const citedYears = paper.citedYears || 0;
      if (years <= citedYears) continue;
      const perYear = paper.retractedLater ? 0 : outcomes[paper.outcome].citations;
      const gained = (years - citedYears) * (perYear + (perYear && paper.sharedCredit ? 1 : 0));
      paper.citedYears = years;
      paper.citations += gained;
      changed = true;
      if (gained) changeReputation(Math.min(6, gained));
      if (gained) citations.push([paper, gained]);
      if (years >= 2 && paper.followUp === "pending") {
        paper.followUp = "ready";
        letters.push(paper);
      }
    }
    if (citations.length === 1) {
      const [[paper, gained]] = citations;
      say(`My ${paper.field || "astronomy"} paper received ${gained} new citation${gained === 1 ? "" : "s"}.`);
    } else if (citations.length > 1) {
      const count = citations.reduce((sum, [, gained]) => sum + gained, 0);
      say(`${citations.length} of my papers received ${count} new citations altogether.`);
    }
    if (letters.length) {
      say(letters.length === 1 ? "I received a new letter about one of my papers. It's in Research Correspondence." :
        `I received ${letters.length} letters about my papers. They're in Research Correspondence.`);
      if (canResearch()) queuePopup(() => followUp(letters[0]));
    }
    if (changed) updateResearch();
    window.EverLifeResearchLegacy?.onTimeAdvanced();
  }

  window.EverLifeResearch = { openHub, onTimeAdvanced, openRecord, viewPaper, followUp, drawMenu, book, ensureBook, year, clock,
    canResearch, eligibleForLab, faculty, updateResearch, changeReputation, startingEvidence, paperStatus, openAstronomyProject: openProject, outcomes };
  document.getElementById("ageBtn").addEventListener("click", onTimeAdvanced);
})();
