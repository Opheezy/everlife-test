(() => {
  "use strict";
  const research = window.EverLifeResearch;
  const cap = "edu/grad-cap.png";
  const paperIcon = "emoji/1f4dc.png";
  const fields = window.EverLifeResearchCatalog;
  const studies = fields.flatMap(field => field.studies);
  const ranks = ["Junior Researcher", "Research Scientist", "Senior Research Scientist", "Research Director"];
  const shows = () => research.book()?.fields;
  const existing = study => shows()?.[study.id] || (study.legacy ? shows()?.[study.name] : undefined);
  const isLabJob = () => ranks.includes(state.job?.t) || /research|scientist|professor|astronomer/i.test(state.job?.t || "");
  const majorMatches = field => [state.degree, state.school?.major, ...(state.degrees || []).map(item => item.major)].some(major => field.major.test(major || ""));
  const projectReady = project => research.clock() >= project.ready;
  const paperFor = study => research.book()?.papers.find(paper => paper.projectId === study.id ||
    (study.legacy && !paper.projectId && paper.field === study.name));
  const profile = () => research.book()?.reputation || 0;
  const active = study => Boolean(existing(study) && existing(study).stage !== "complete");
  const hasActive = name => fields.find(field => field.name === name)?.studies.some(active) || false;
  const originalAstronomyActive = () => Boolean(research.book()?.project && research.book().project.stage !== "complete");
  const fieldLocked = name => hasActive(name) || (name === "Astronomy" && originalAstronomyActive());
  const byName = name => fields.find(field => field.name === name);
  const unlocked = study => research.year() >= study.from;
  const prettyWeeks = weeks => `${weeks} week${weeks === 1 ? "" : "s"}`;

  function card(field, title, lead, choices = [], rows = []) {
    jCard({ tag: field.name, title, lead, iconSrc: field.icon, choices, rows, close: true });
  }

  function rows() {
    return [
      ["Research Careers", "Find lab work, build a publication record and earn promotions", cap, openCareers],
      ...fields.map(field => {
        const count = field.studies.filter(unlocked).length + (field.name === "Astronomy" ? 1 : 0);
        const accessible = count > 0 || field.studies.some(study => active(study) || paperFor(study));
        const info = accessible ? fieldLocked(field.name) ? "Project in progress · browse the catalog" : `${count} ${count === 1 ? "study" : "studies"} in the catalog` :
          `Available from ${Math.min(...field.studies.map(study => study.from))}`;
        return [field.name, info, field.icon, () => openField(field.name), !accessible];
      }),
    ];
  }

  function jobRequirement(title) {
    const index = ranks.indexOf(title);
    if (index <= 0) return "";
    const published = (research.book()?.papers || []).filter(paper => !paper.retractedLater && ["discovery", "published", "correction"].includes(paper.outcome)).length;
    const requirements = [[0, 0], [1, 18], [3, 42], [5, 72]];
    const [papers, reputation] = requirements[index];
    return published < papers || profile() < reputation ? `${papers} substantive paper${papers === 1 ? "" : "s"} and ${reputation} scholarly reputation` : "";
  }

  function openCareers() {
    const job = state.job;
    const listings = JOB_DATA.fulltime.filter(entry => ranks.includes(entry.t) && eraJobOk(entry));
    const entry = listings[0];
    const activeRank = job?.ladder?.[0]?.t === ranks[0] ? job.rank : -1;
    research.drawMenu("Research Careers", research.openHub, [
      ["Your Research Career", [
        ["Career Record", `${profile()} scholarly reputation · ${research.book()?.papers.length || 0} papers`, cap, research.openRecord],
        ...(isLabJob() ? [[job.t, `View your job at ${job.emp || "the laboratory"}`, cap, () => {
          openJobScreen();
          sBack.onclick = openCareers;
        }]] : []),
      ]],
      ["Lab Positions", entry ? listings.map(listing => {
        const place = ranks.indexOf(listing.t);
        const requirement = jobRequirement(listing.t);
        const locked = state.age < 18 || place > 0;
        return [listing.t, state.age < 18 ? "Available from age 18" : place === 0 ? "Apply through the normal job interview" :
          activeRank === place ? "Current position" : requirement || "Earn through the normal job promotion process", cap,
        () => openJob(listing, "fulltime"), locked];
      }) : [["Research Assistant", "Look for research roles and temporary placements on the existing job board", cap, () => {
        openJobs("parttime");
        sBack.onclick = openCareers;
      }]]],
    ]);
  }

  function openField(name) {
    const field = byName(name);
    if (!field || !research.canResearch()) return;
    const busy = fieldLocked(name);
    const current = [];
    const topics = [];
    const published = [];
    if (name === "Astronomy") {
      const standard = research.book()?.project;
      const original = ["Mapping Variable Stars", standard?.stage === "complete" ? "Read the findings" : standard ? "Continue the original investigation" :
        hasActive(name) ? "Finish your current astronomy study first" : "Investigate a star's changing brightness",
      field.icon, research.openAstronomyProject, !standard && hasActive(name)];
      (standard?.stage === "complete" ? published : standard ? current : topics).push(original);
    }
    for (const study of field.studies) {
      const paper = paperFor(study);
      const project = existing(study);
      if (paper) published.push([study.topic, `${research.paperStatus(paper)} · ${paper.citations} citations`, paperIcon, () => openStudy(study)]);
      else if (project && project.stage !== "complete") current.push([study.topic,
        projectReady(project) ? "Decision ready" : `${prettyWeeks(project.ready - research.clock())} remaining`, field.icon, () => openStudy(study)]);
      else if (unlocked(study)) topics.push([study.topic, busy ? "Finish the current study first" : study.question, field.icon, () => openStudy(study), busy]);
    }
    const next = field.studies.filter(study => !unlocked(study)).reduce((earliest, study) => Math.min(earliest, study.from), Infinity);
    research.drawMenu(name, research.openHub, [
      ["Current Study", current], ["Available Studies", topics], ["Completed Studies", published],
      ["Future Research", Number.isFinite(next) ? [["More studies unlock over time", `Next addition in ${next}`, field.icon]] : []],
    ]);
  }

  function openStudy(field) {
    if (!research.canResearch()) return;
    const project = existing(field);
    const paper = paperFor(field);
    const actions = [];
    if (paper) {
      actions.push([paper.title, `${research.paperStatus(paper)} · ${paper.citations} citations`, paperIcon, () => research.viewPaper(paper)]);
      if (paper.followUp === "ready") actions.push(["Institute Correspondence", "Respond to a colleague about your paper", paperIcon, () => research.followUp(paper)]);
    } else if (!project && unlocked(field) && !fieldLocked(field.name)) {
      actions.push(["Plan the Investigation", field.question, field.icon, () => setup(field)]);
    } else if (project && project.stage !== "complete") {
      actions.push(["Research Notebook", `${project.evidence}% evidence · ${project.route === "university" ? "Institutional" : "Independent"}`, field.icon, () => card(field, field.topic, field.question, [], [
        ["Evidence", `${project.evidence}%`], ["Funding", project.sponsor ? "Commercial sponsor" : project.labGrant ? "Institutional grant" : "Self-directed"],
        ["Credit", project.shared ? "Shared with a collaborator" : "Sole researcher"],
      ])]);
      const titles = { evidence: "Review a Discrepancy", submission: "Decide How to Publish", review: "Read the Reviewer Report" };
      const event = { evidence: discrepancy, submission, review: publish }[project.stage];
      actions.push(projectReady(project) ? [titles[project.stage], "A decision is ready", paperIcon, () => event(field, project)] :
        ["Research in Progress", `${project.ready - research.clock()} weeks remaining · advance time as usual`, paperIcon]);
    }
    research.drawMenu(field.topic, () => openField(field.name), [[field.name, actions]]);
  }

  function setup(field) {
    const mentor = research.faculty();
    const lab = research.eligibleForLab() || majorMatches(field) || isLabJob();
    function start(route, grant, weeks, boost, funding) {
      if (!research.canResearch() || !unlocked(field) || fieldLocked(field.name) || existing(field) || paperFor(field)) return;
      const prototype = { Physics: "heat_meter", Engineering: "modular_bench", Chemistry: "colorfast_ink" }[field.name];
      const hasPrototype = prototype && state.invent?.done.includes(prototype);
      const initial = research.startingEvidence(field.name, 18 + Math.round(state.stats.Smarts / 8) + (majorMatches(field) ? 7 : 0) + (hasPrototype ? 8 : 0) - field.difficulty);
      const catalog = research.ensureBook().fields ||= {};
      catalog[field.id] = {
        route, sponsor: funding === "sponsor", labGrant: funding === "institution", stage: "evidence",
        ready: research.clock() + weeks, evidence: initial + boost, shared: funding === "institution",
      };
      if (mentor && funding === "institution") mentor.rel = clamp(mentor.rel + 7);
      state.money = cents(state.money + grant);
      research.updateResearch(`I started ${field.topic.toLowerCase()}${grant ? ` and received ${usd(grant)} in project funding` : ""}.`);
      openStudy(field);
    }
    const grant = localPrice(700);
    const sponsorship = localPrice(1100);
    card(field, field.topic, field.question, [
      [`${field.observe} · 5 weeks`, () => start("independent", 0, 5, 18, "self")],
      ...(lab ? [[`Work with a research team · 3 weeks${profile() >= 12 ? ` · ${usd(grant)} grant` : ""}`, () => start("university", profile() >= 12 ? grant : 0, 3, 26, "institution")]] : []),
      ...(state.age >= 18 ? [[`Accept sponsor funding · ${usd(sponsorship)}`, () => start("independent", sponsorship, 2, 15, "sponsor")]] : []),
    ], [["Potential sponsor", field.sponsor]]);
  }

  function action(field, project, stage, next, weeks, evidence, note, options = {}) {
    if (!research.canResearch() || existing(field) !== project || project.stage !== stage || !projectReady(project)) return;
    Object.assign(project, options, { stage: next, ready: research.clock() + weeks, evidence: clamp(project.evidence + evidence), reminded: false });
    research.updateResearch(note);
    openStudy(field);
  }

  function discrepancy(field, project) {
    const helpers = project.route === "university" ? "Invite another lab to verify it" : "Share credit with a local collaborator";
    card(field, "A Problem with the Evidence", field.issue, [
      [`${field.refine} · 6 weeks`, () => action(field, project, "evidence", "submission", 6, 34,
        `I took more time to resolve the conflicting evidence in my ${field.name.toLowerCase()} project.`)],
      [`${helpers} · 3 weeks`, () => action(field, project, "evidence", "submission", 3, 28,
        `I shared credit with a collaborator who independently checked my ${field.name.toLowerCase()} findings.`, { shared: true })],
      ["Record the limitation and move on", () => action(field, project, "evidence", "submission", 0, 5,
        `I kept the result narrowly focused and recorded a gap in my evidence.`)],
    ]);
  }

  function submission(field, project) {
    card(field, "Who Gets to See the Results?", project.sponsor
      ? "Your sponsor would like to review the report before anyone else. The journal will consider it if you disclose that relationship."
      : "You can wait for independent review or release a limited report now. Other researchers may build on either one.", [
      ["Disclose funding and submit for peer review · 8 weeks", () => action(field, project, "submission", "review", 8, 12,
        `I sent my ${field.name.toLowerCase()} paper for full review and disclosed how the study was funded.`, { submission: "reviewed" })],
      ["Release a preliminary report · 2 weeks", () => action(field, project, "submission", "review", 2, 0,
        `I released preliminary findings from my ${field.name.toLowerCase()} study.`, { submission: "early" })],
      ...(project.sponsor ? [["Accept a private publication bonus", () => {
        if (existing(field) !== project || project.stage !== "submission" || !projectReady(project) || !research.canResearch()) return;
        const bonus = localPrice(600);
        state.money = cents(state.money + bonus);
        research.changeReputation(-5);
        action(field, project, "submission", "review", 1, 0, `I accepted ${usd(bonus)} for a sponsor-only report.`, { submission: "private" });
      }]] : []),
    ], [["Evidence", `${project.evidence}%`]]);
  }

  function publish(field, project) {
    if (!research.canResearch() || existing(field) !== project || project.stage !== "review" || !projectReady(project) || paperFor(field)) return;
    const outcome = project.submission === "private" ? "private" : project.submission === "early" ?
      (project.evidence >= 58 ? "preliminary" : "retracted") : project.evidence >= 82 ? "discovery" : project.evidence >= 60 ? "published" : "correction";
    const result = research.outcomes[outcome];
    const paper = { field: field.name, projectId: field.id, title: field.paper, route: project.route, origin: project.route,
      sharedCredit: project.shared, outcome, year: research.year(), citations: 0, evidence: project.evidence,
      followUp: outcome === "private" ? "resolved" : "pending", ...(outcome === "private" ? { followUpResult: "Sponsor's copy only" } : {}),
    };
    research.book().papers.push(paper);
    window.EverLifeResearchLegacy?.recordContinuation(paper);
    project.stage = "complete";
    research.changeReputation(result.reputation);
    if (isLabJob() && result.reputation > 0 && Number.isFinite(state.job.perf)) state.job.perf = clamp(state.job.perf + Math.round(result.reputation / 3));
    research.updateResearch(`My ${field.name.toLowerCase()} project finished with ${result.name.toLowerCase()}.`);
    openStudy(field);
    card(field, result.name, outcome === "private" ? "The sponsor received the findings. A private report earns no public citations and does not count toward promotion."
      : outcome === "retracted" ? "The reviewers could not corroborate your findings. The retraction will stay on your record."
      : "Your work was recorded in Contributions. Other researchers may cite it in later years.", [], [["Scholarly Reputation", `${profile()} / 100`]]);
  }

  function onTimeAdvanced() {
    for (const field of studies) {
      const project = existing(field);
      if (!project) continue;
      if (project.stage === "complete" || project.reminded || !projectReady(project)) continue;
      project.reminded = true;
      research.updateResearch(`${field.topic} is ready for its next decision in Research & Innovation.`);
    }
  }

  research.outcomes.private = { name: "Private sponsor report", reputation: 0, citations: 0 };
  function refresh(paper) {
    const study = studies.find(study => paperFor(study) === paper);
    if (study && sTitle.textContent === study.topic.toUpperCase()) openStudy(study);
  }

  function unfinished() {
    return studies.filter(active).map(study => ({ field: study.name, title: study.topic }));
  }

  window.EverLifeFields = { rows, jobRequirement, onTimeAdvanced, refresh, openField, hasActive, unfinished };
})();
