(() => {
  "use strict";
  const research = window.EverLifeResearch;
  const medal = "emoji/1f3c6.png";
  const archiveIcon = "emoji/1f4da.png";
  const paperIcon = "emoji/1f4dc.png";
  const fieldOf = paper => paper.field || "Astronomy";
  const publicPapers = () => (research.book()?.papers || []).filter(paper => !paper.retractedLater && ["discovery", "published", "correction"].includes(paper.outcome));
  const honors = () => research.book()?.honors || [];
  const hasHonor = id => honors().some(honor => honor.id === id);
  const pendingReviews = () => (research.book()?.papers || []).filter(paper => paper.independentReview && paper.independentReview.stage !== "resolved");
  const letters = () => (research.book()?.papers || []).filter(paper => paper.followUp === "ready");
  const safe = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const nobelFields = { Astronomy: "Physics", Physics: "Physics", Chemistry: "Chemistry", Medicine: "Physiology or Medicine" };

  function rows() {
    const reviews = pendingReviews();
    const pending = reviews.length + letters().length;
    const archive = research.book()?.legacy || [];
    return [
      ["Honors & Milestones", `${honors().length} recorded · view awards and career milestones`, medal, openHonors],
      ["Research Correspondence", pending ? `${pending} ${pending === 1 ? "item" : "items"} awaiting a response` : "Read letters and outside reviews about your published work", paperIcon, openReviews],
      ["Family Research Archive", archive.length ? `${archive.length} ${archive.length === 1 ? "relative" : "relatives"} on record` : "See which contributions can follow your family", archiveIcon, () => openArchive()],
    ];
  }

  function card(title, lead, choices = [], rows = [], iconSrc = paperIcon, award) {
    jCard({ tag: "Research & Innovation", title, lead, choices, rows, iconSrc, award, close: true });
  }

  function honorArtwork(honor) {
    return window.EverLifeAwards?.researchAward(honor) || { title: honor.title, art: medal };
  }

  function openHonors() {
    const entries = [...honors()].reverse().map(honor => {
      const visual = honorArtwork(honor);
      return [visual.title, `${honor.year} · ${honor.subject || honor.detail}${honor.response === "pending" ? " · response available" : ""}`,
        visual.art, () => honorCard(honor)];
    });
    const milestones = [
      ["society", "Scientific Society Medal", "Earned for credited work with uptake in your field"],
      ["industry", "Applied Innovation Medal", "Earned when a tested patent gains a record of commercial use"],
      ["computing", "Computing Society Medal", "Earned when independent researchers confirm an influential computing result", 1965],
      ["nobel", "Nobel Prize", "Exceptional discoveries can be recognized after years of independent evidence and influence", 1901],
    ].filter(([id, , , from = 0]) => !hasHonor(id) && research.year() >= from).map(([id, title, description]) => {
      const visual = honorArtwork({ id, title, year: research.year() });
      return [visual.title, description, visual.art];
    });
    research.drawMenu("Honors & Milestones", research.openHub, [
      ["Your Record", entries.length ? entries : [["Your record is open", "Awards and milestones will be recorded here", medal]]],
      ["Scientific Recognition", milestones],
    ]);
  }

  function honorCard(honor, reveal = false) {
    if (!honors().includes(honor) || !research.canResearch()) return;
    const visual = honorArtwork(honor);
    const responses = honor.response === "pending" ? [
      ["Attend and thank my colleagues", () => respond(honor, "Attended", 4, honor.id === "nobel" ? 25 : 7)],
      ["Send a written statement", () => respond(honor, "Sent a statement", 2, honor.id === "nobel" ? 12 : 2)],
      ["Keep a low profile", () => respond(honor, "Declined public appearances", 0, 0), "gray"],
    ] : [];
    if (visual.group && reveal && sTitle.textContent !== "AWARDS") responses.push(["View Awards", () => window.EverLifeAwards.open()]);
    if (visual.major && !reveal) responses.push(["Replay Celebration", () => honorCard(honor, true)]);
    card(visual.title, honor.detail, responses, [
      ["Year", honor.year], ...(honor.subject ? [["Recognized Work", safe(honor.subject)]] : []),
      ...(honor.shared ? [["Credit", "Shared with a collaborator"]] : []),
      ...(honor.prize ? [["Prize", usd(honor.prize)]] : []),
      ...(honor.response && honor.response !== "pending" ? [["Response", honor.response]] : []),
    ], visual.art, visual.group ? { entries: [visual], reveal } : undefined);
  }

  function respond(honor, response, reputation, publicFame) {
    if (!honors().includes(honor) || honor.response !== "pending" || !research.canResearch()) return;
    honor.response = response;
    research.changeReputation(reputation);
    if (publicFame) window.FL_FAME.add(publicFame);
    const text = response === "Attended" ? "I attended the award ceremony and acknowledged the people who helped with my research." :
      response === "Sent a statement" ? "I sent a written statement acknowledging the people behind my work." : "I chose to keep a low profile after the award announcement.";
    research.updateResearch(text);
    if (sTitle.textContent === "HONORS & MILESTONES") openHonors();
  }

  function recordHonor(id, title, detail, { subject, shared, prize = 0, ceremony = false, popup = ceremony } = {}) {
    if (hasHonor(id) || state.dead) return;
    const entry = { id, title, detail, year: research.year(), subject, shared: Boolean(shared), prize };
    if (ceremony) entry.response = "pending";
    (research.ensureBook().honors ||= []).push(entry);
    if (prize) state.money = cents(state.money + prize);
    research.updateResearch(`${ceremony ? "I received" : "I reached"} ${honorArtwork(entry).title}${subject ? ` for ${safe(subject)}` : ""}.`);
    if (popup) queuePopup(() => honorCard(entry, true));
  }

  function openReviews() {
    const archived = (research.book()?.papers || []).filter(paper => paper.independentReview?.stage === "resolved");
    const offers = pendingReviews().map(paper => [paper.title, paper.independentReview.stage === "waiting"
      ? `Verification under way · ${Math.max(0, paper.independentReview.ready - research.clock())} weeks remaining` : "A rival research team has written to you",
    paperIcon, () => reviewCard(paper)]);
    research.drawMenu("Research Correspondence", research.openHub, [
      ["Institute Letters", letters().map(paper => [paper.title, "Respond to an offer about your paper", paperIcon, () => research.followUp(paper)])],
      ["Open Reviews", offers.length ? offers : [["No letters waiting", "Independent teams can revisit published work several years later", paperIcon]]],
      ["Past Reviews", archived.map(paper => [paper.title, paper.independentReview.result, paperIcon, () => research.viewPaper(paper)])],
    ]);
  }

  function reviewCard(paper) {
    const review = paper.independentReview;
    if (!review || !research.canResearch() || !research.book()?.papers.includes(paper)) return;
    if (review.stage === "resolved") return research.viewPaper(paper);
    if (review.stage === "waiting") return card("Independent Review", `The research team still needs ${Math.max(0, review.ready - research.clock())} weeks to finish its work.`);
    function begin(mode, weeks, note) {
      if (!research.canResearch() || !research.book()?.papers.includes(paper) || paper.independentReview !== review || review.stage !== "offered") return;
      Object.assign(review, { mode, stage: "waiting", ready: research.clock() + weeks });
      research.updateResearch(note);
      if (sTitle.textContent === "RESEARCH CORRESPONDENCE") openReviews();
    }
    card("A Rival Team Challenges Your Result", `Another group tried to repeat “${safe(paper.title)}”. Their report found a discrepancy. They'll give you a chance to respond before publication.`, [
      ["Share my notes for an open review · 4 weeks", () => begin("open", 4, "I sent the original notes so a rival team could verify my published research.")],
      ["Offer to collaborate on a follow-up · 8 weeks", () => begin("joint", 8, "I invited a rival team to work with me on an independent replication.")],
      ["Stand by the paper as published · 2 weeks", () => begin("stand", 2, "I stood by my published paper and let the rival team review it on their own.")],
    ]);
  }

  function resolveReview(paper, review) {
    const evidence = paper.evidence ?? (paper.outcome === "discovery" ? 87 : 67);
    const score = evidence + { open: 5, joint: 13, stand: -8 }[review.mode];
    review.stage = "resolved";
    let reputation;
    if (score >= 85 && paper.outcome !== "correction") {
      review.result = review.mode === "joint" ? "Confirmed with the rival team" : "Independently confirmed";
      review.confirmed = true;
      paper.citations += review.mode === "joint" ? 9 : 6;
      reputation = review.mode === "joint" ? 13 : 9;
    } else if (score >= 60 || review.mode !== "stand") {
      review.result = "Revised with a clearer explanation of its limits";
      paper.citations += 2;
      reputation = review.mode === "stand" ? -2 : 4;
    } else {
      review.result = "Withdrawn after independent review";
      paper.retractedLater = true;
      reputation = -12;
    }
    research.changeReputation(reputation);
    research.updateResearch(`The independent review of ${safe(paper.title)} ended with this result. ${review.result}.`);
    if (research.canResearch()) queuePopup(() => {
      if (!research.canResearch() || !research.book()?.papers.includes(paper)) return;
      card("Independent Review Complete", review.result, [], [["Paper", safe(paper.title)], ["Citations", paper.citations]]);
    });
  }

  function evaluateYear(book) {
    const year = research.year();
    if (book.legacyEvaluatedYear === year) return;
    book.legacyEvaluatedYear = year;
    const papers = publicPapers();
    for (const paper of book.papers) {
      if (paper.independentReview || ["private", "retracted"].includes(paper.outcome) || year - paper.year < 4) continue;
      paper.independentReview = { stage: "offered", year };
      research.updateResearch(`A rival team wrote to me about ${safe(paper.title)}. Their letter is in Research Correspondence.`);
    }
    const sustained = [...papers].sort((a, b) => b.citations - a.citations);
    if (papers.length) recordHonor("firstPaper", "First Public Research Publication", "You published your first substantive paper.", { subject: papers[0].title });
    if (state.job?.t === "Research Director") recordHonor("director", "Research Director", "Your publication record and work earned you leadership of a research team.");
    if (window.EverLifeSoftware?.archiveProducts().length) recordHonor("founder", "Software Founder", "You released a product through your own software studio.");
    const society = sustained.find(paper => paper.citations >= 4);
    if (society && book.reputation >= 22) recordHonor("society", "Scientific Society Medal", "A scientific society recognized the influence of your published work.", {
      subject: society.title, shared: society.sharedCredit, prize: localPrice(450), ceremony: true,
    });
    const commercial = state.invent?.patents?.find(patent => patent.reliability >= 88 && (patent.earned || 0) > 0 &&
      (patent.license || state.biz?.some(company => company.inv === patent.id)));
    if (commercial) recordHonor("industry", "Applied Innovation Medal", "A trade society recognized your prototype after it proved useful in production.", {
      subject: INVENTIONS.find(idea => idea.id === commercial.id)?.name, prize: localPrice(900), ceremony: true,
    });
    const computing = year >= 1965 && sustained.find(paper => fieldOf(paper) === "Computer Science" && paper.independentReview?.confirmed && paper.citations >= 18);
    if (computing) recordHonor("computing", "Computing Society Medal", "A computing society recognized an independently confirmed contribution to the field.", {
      subject: computing.title, shared: computing.sharedCredit, prize: localPrice(2200), ceremony: true,
    });
    if (year < 1901 || state.age < 18 || hasHonor("nobel") || book.reputation < 72 || papers.length < 2) return;
    const contender = sustained.find(paper => nobelFields[fieldOf(paper)] && paper.outcome === "discovery" &&
      year - paper.year >= 8 && paper.citations >= 22 && paper.independentReview?.confirmed);
    if (contender && chance(0.22)) {
      const category = nobelFields[fieldOf(contender)];
      recordHonor("nobel", `Nobel Prize in ${category}`, "The prize has been publicly announced following years of independent work that built on your discovery.", {
        subject: contender.title, shared: contender.sharedCredit, prize: localPrice(contender.sharedCredit ? 65000 : 120000), ceremony: true,
      });
    }
  }

  function onTimeAdvanced() {
    if (state.dead) return;
    let book = research.book();
    if (!book && !state.invent?.patents?.some(patent => patent.reliability >= 88)) return;
    book ||= research.ensureBook();
    for (const paper of book.papers) {
      const review = paper.independentReview;
      if (review?.stage === "waiting" && research.clock() >= review.ready) resolveReview(paper, review);
    }
    evaluateYear(book);
  }

  function makeArchive() {
    const book = research.book();
    const papers = (book?.papers || []).filter(paper => paper.outcome !== "private").map(paper => ({
      field: fieldOf(paper), title: paper.title, year: paper.year, citations: paper.citations,
      outcome: paper.retractedLater ? "retracted" : paper.outcome, review: paper.independentReview?.result,
    }));
    const inventions = INVENTIONS.filter(idea => state.invent?.done?.includes(idea.id)).map(idea => idea.name);
    const prizes = honors().map(honor => ({ title: honor.title, year: honor.year }));
    const products = window.EverLifeSoftware?.archiveProducts() || [];
    const projects = window.EverLifeFields?.unfinished() || [];
    if (book?.project && book.project.stage !== "complete") projects.push({ field: "Astronomy", title: "Mapping Variable Stars" });
    const inherited = book?.legacy || [];
    if (!papers.length && !inventions.length && !prizes.length && !products.length && !projects.length) return inherited;
    return [{ author: `${state.first} ${SURNAME}`, year: research.year(), papers, inventions, prizes, products, projects }, ...inherited];
  }

  function openArchive(back = research.openHub) {
    const archives = research.book()?.legacy || [];
    const entries = archives.map(entry => [entry.author, `${entry.year} · ${entry.papers.length} papers · ${entry.prizes.length} honors`, archiveIcon, () => openAncestor(entry, back)]);
    research.drawMenu("Family Research Archive", back, [["Previous Generations", entries.length ? entries : [
      ["How the archive works", "When you continue as an heir, public work, inventions, honors and unfinished notes can follow the family", archiveIcon],
    ]]]);
  }

  function openAncestor(entry, back) {
    research.drawMenu("Family Research Record", () => openArchive(back), [
      [entry.author, entry.papers.map(paper => [paper.title, `${paper.field} · ${paper.year} · ${paper.citations} citations`, paperIcon, () => ancestorPaper(entry, paper)])],
      ["Unfinished Notebooks", entry.projects.map(project => {
        const note = typeof project === "string" ? { field: project, title: project } : project;
        return [note.title, `${note.field} · Use these notes to begin a new investigation`, paperIcon, () => ancestorPaper(entry, note)];
      })],
      ["Honors", entry.prizes.map(prize => [prize.title, String(prize.year), medal])],
      ["Inventions", entry.inventions.map(title => [title, "Completed in the Workshop", paperIcon])],
      ["Software", entry.products.map(product => [product.title, `${product.year} · ${product.users.toLocaleString()} users in the last report`, "emoji/1f4bb.png"])],
    ]);
  }

  function ancestorPaper(entry, paper) {
    const book = research.book();
    const canUse = !book.legacyFocus && paper.outcome !== "retracted" && !book.papers.some(own => fieldOf(own) === paper.field) &&
      !window.EverLifeFields?.hasActive(paper.field) && (paper.field !== "Astronomy" || !book.project || book.project.stage === "complete");
    card(safe(paper.title), `These notes belonged to ${safe(entry.author)}. You can use them as a starting point for a new project in the same field.`, canUse ? [
      ["Study These Notes", () => {
        if (!book.legacy.includes(entry) || research.book() !== book || book.legacyFocus || state.dead || state.prison) return;
        book.legacyFocus = { field: paper.field, author: entry.author, title: paper.title };
        research.updateResearch(`I studied ${safe(entry.author)}'s notes to prepare for my own research in ${safe(paper.field)}.`);
        card("A New Research Generation", `Your first project in ${safe(paper.field)} will begin with a boost to its evidence.`);
      }],
    ] : [], [["Field", safe(paper.field)], ...(paper.outcome ? [["Record", research.outcomes[paper.outcome].name]] : [])], archiveIcon);
  }

  function recordContinuation(paper) {
    const focus = research.book()?.legacyFocus;
    if (focus?.field !== fieldOf(paper) || !["discovery", "published", "correction"].includes(paper.outcome)) return;
    recordHonor("familyStudy", "Second Generation Research", "You completed a public study in a field preserved by your family archive.", { subject: paper.title });
  }

  window.EverLifeResearchLegacy = { rows, showHonor: honorCard, onTimeAdvanced, makeArchive, openArchive, openReviews, recordContinuation, evidenceBonus(field) {
    return research.book()?.legacyFocus?.field === field ? 9 : 0;
  } };
})();
