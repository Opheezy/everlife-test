(() => {
  "use strict";
  const research = window.EverLifeResearch;
  const icon = "emoji/1f52c.png";
  const medal = "emoji/1f3c6.png";
  const track = [
    { name: "Astronomy", title: "A Week of Changing Shadows", minAge: 6, lead: "Chart how a shadow changes through the day. Several cloudy days leave gaps in your notes." },
    { name: "Biology", title: "A Garden Visitor Survey", minAge: 8, lead: "Count the visitors to two garden plots. One is much busier when school lets out." },
    { name: "Engineering", title: "The Paper Bridge Challenge", minAge: 10, lead: "Compare model bridges. The strongest-looking design performed differently for two classmates." },
    { name: "Computer Science", title: "A Better Library Search", minAge: 12, from: 1985, lead: "Your school library wants students to find books more easily. New students search differently from the library volunteers." },
  ];
  const data = () => research.book()?.youth;
  const enrolled = () => state.age >= 6 && state.age < 18 && !!state.school && !state.school.college && !state.dead && !state.prison;
  const teacher = () => state.school?.faculty?.find(person => /Teacher|Professor/.test(person.role)) || state.school?.faculty?.[0];
  const fair = () => research.year() < 1910 ? "School Exhibition" : "Science Fair";
  const ready = project => research.clock() >= project.ready;

  function rows() {
    if (!enrolled() && !data()) return [];
    return [[enrolled() ? "Youth Science Club" : "Youth Science Record", enrolled() ? "Prepare a project, find a mentor and enter school exhibitions" : "Revisit your early projects and awards",
      icon, () => open(research.openHub)]];
  }

  function open(back = openSchool) {
    if (!enrolled() && !data()) return;
    const youth = data();
    const project = youth?.project;
    const actions = [];
    if (enrolled()) {
      if (!youth?.mentor && teacher()) actions.push(["Ask a Teacher to Mentor Me", "Get help planning a fair project", "edu/study.png", () => mentor(back)]);
      if (youth?.mentor) actions.push(["Science Mentor", "Review your teacher's advice", "edu/study.png", () => card("A Teacher's Advice", "Compare more than one observation. Explain limits clearly and give credit to anyone who helped.")]);
      if (project) {
        const topic = track.find(item => item.name === project.field);
        actions.push(ready(project) ? [project.stage === "fair" ? `Enter the ${fair()}` : "Review My Results", topic.title,
          icon, () => review(project, topic, back)] : ["Working on a Project", `${topic.title} · ${project.ready - research.clock()} weeks remaining`, icon]);
      } else if (youth?.enteredAge !== state.age) {
        for (const topic of track) {
          if (state.age < topic.minAge || research.year() < (topic.from || 1800) || youth?.entries.some(entry => entry.field === topic.name)) continue;
          actions.push([topic.title, topic.name, icon, () => start(topic, back)]);
        }
      } else {
        actions.push(["Exhibition Complete", "Your next school exhibition opens after your birthday", icon]);
      }
    }
    if (youth?.invitation === "available" && enrolled()) actions.push(["Junior Research Invitation", "A scientific society wants to show you how its researchers work", medal, () => invitation(back)]);
    const achievements = (youth?.entries || []).map(entry => [entry.title, `${entry.year} · ${entry.result}`, medal]);
    if (youth?.invitation === "accepted") achievements.push(["Junior Research Workshop", "Completed a mentorship with a scientific society", medal]);
    if (research.book()?.legacy?.length) achievements.push(["Family Research Archive", "Read the previous generation's work", "emoji/1f4da.png", () => window.EverLifeResearchLegacy?.openArchive(() => open(back))]);
    research.drawMenu("Youth Science", back, [["School Projects", actions], ["Youth Science Record", achievements]]);
  }

  function card(title, lead, choices = [], rows = []) {
    jCard({ tag: "Youth Science", close: true, iconSrc: icon, title, lead, choices, rows });
  }

  function ensureYouth() {
    return research.ensureBook().youth ||= { entries: [] };
  }

  function mentor(back) {
    const guide = teacher();
    if (!guide || data()?.mentor || !enrolled()) return;
    card("A Teacher's Offer", "Your teacher can make time after class if you come prepared with observations of your own.", [["Meet after class", () => {
      if (!enrolled() || teacher() !== guide || data()?.mentor) return;
      ensureYouth().mentor = true;
      guide.rel = clamp((guide.rel || 50) + 9);
      state.school.grades = clamp(state.school.grades + 3);
      research.updateResearch("A teacher agreed to mentor me through my first science exhibition.");
      open(back);
    }], ["Work on my own", () => open(back), "gray"]]);
  }

  function start(topic, back) {
    card(topic.title, "A good fair project shows how you tested an idea. A teacher or classmate can help plan what to look for.", [
      ["Start the investigation · 3 weeks", () => {
        if (!enrolled() || data()?.project || data()?.enteredAge === state.age || state.age < topic.minAge || research.year() < (topic.from || 1800)) return;
        const youth = ensureYouth();
        if (youth.entries.some(entry => entry.field === topic.name)) return;
        youth.project = { field: topic.name, stage: "observations", ready: research.clock() + 3,
          score: 39 + Math.round(state.stats.Smarts / 5) + (youth.mentor ? 12 : 0) };
        research.updateResearch(`I started a school science project called ${topic.title}.`);
        open(back);
      }],
    ]);
  }

  function review(project, topic, back) {
    const valid = () => enrolled() && data()?.project === project && ready(project);
    if (!valid()) return;
    if (project.stage === "observations") {
      const refine = (weeks, score, shared, note) => {
        if (!valid() || project.stage !== "observations") return;
        Object.assign(project, { stage: "fair", ready: research.clock() + weeks, score: project.score + score, shared, reminded: false });
        research.updateResearch(note);
        open(back);
      };
      return card("A Gap in the Results", topic.lead, [
        ["Repeat the observations · 4 weeks", () => refine(4, 22, false, "I repeated the observations and cleaned up my results for the exhibition.")],
        ["Ask a classmate to verify and share credit · 2 weeks", () => refine(2, 17, true, "A classmate checked my results. I added their name to our display.")],
        ["Enter with what I have", () => refine(0, 3, false, "I entered my project with the first set of results and explained the missing observations.")],
      ]);
    }
    function judge(bonus, note) {
      if (!valid() || project.stage !== "fair") return;
      const youth = data();
      const score = project.score + bonus;
      const result = score >= 83 ? "First place" : score >= 68 ? "Honorable mention" : "Exhibited";
      youth.entries.push({ title: topic.title, field: topic.name, year: research.year(), result, shared: Boolean(project.shared) });
      youth.enteredAge = state.age;
      delete youth.project;
      if (result === "First place" && !youth.invitation) youth.invitation = "pending";
      state.school.grades = clamp(state.school.grades + (result === "First place" ? 6 : 3));
      state.stats.Smarts = clamp(state.stats.Smarts + (result === "First place" ? 4 : 2));
      research.updateResearch(`I earned ${result.toLowerCase()} for ${topic.title} at the ${fair().toLowerCase()}. ${note}`);
      open(back);
      card(result, `Your project joined the school science record. ${note}`, [], [["Project", topic.title]]);
    }
    card(fair(), "The judges ask what a classmate would need to do to check your result.", [
      ["Explain the evidence and give credit", () => judge(project.shared ? 9 : 5, "I explained what the project could show and credited everyone who helped.")],
      ["Lead with a live demonstration", () => judge(state.stats.Smarts >= 65 ? 7 : -4, "I demonstrated the result for the judges.")],
    ]);
  }

  function invitation(back) {
    card("Junior Research Invitation", "A local scientific society has offered a place in its next youth workshop after seeing your project.", [
      ["Accept the workshop place", () => {
        if (!enrolled() || data()?.invitation !== "available") return;
        data().invitation = "accepted";
        research.changeReputation(4);
        state.stats.Smarts = clamp(state.stats.Smarts + 3);
        research.updateResearch("I attended a junior research workshop and met scientists who welcomed my questions.");
        open(back);
      }],
      ["Decline", () => {
        if (!enrolled() || data()?.invitation !== "available") return;
        data().invitation = "declined";
        research.updateResearch("I declined an invitation to a junior research workshop.");
        open(back);
      }, "gray"],
    ]);
  }

  function onTimeAdvanced() {
    const youth = data();
    if (!youth || !enrolled()) return;
    if (youth.project && !youth.project.reminded && ready(youth.project)) {
      youth.project.reminded = true;
      research.updateResearch("My science project is ready for its next decision in the Youth Science Club.");
    }
    if (youth.invitation === "pending" && state.age > youth.enteredAge) {
      youth.invitation = "available";
      research.updateResearch("A scientific society invited me to its junior research workshop. The invitation is in the Youth Science Club.");
    }
  }

  window.EverLifeYouthScience = { rows, open, onTimeAdvanced, evidenceBonus(field) {
    return (data()?.entries.some(entry => entry.field === field && entry.result !== "Exhibited") ? 6 : 0) + (data()?.invitation === "accepted" ? 3 : 0);
  } };
})();
