(() => {
  "use strict";
  const research = window.EverLifeResearch;
  const projects = {
    heat_meter: { test: "A museum wants to compare how much heat its display cases retain after closing.", issue: "The first reading looked promising, but changed when the case was moved to another room.", use: "A museum supplier" },
    modular_bench: { test: "A furniture maker offers to put your modular bench through a week of everyday use.", issue: "One shop liked it immediately. A second shop rearranged it twice and reported an uneven work surface.", use: "A furniture manufacturer" },
    colorfast_ink: { test: "A printer wants to see whether your ink stays legible on labels left in a sunny window.", issue: "The labels looked good in the shop but faded unevenly when a second batch arrived.", use: "A printing supplier" },
    sewing: { test: "A tailor has offered to try your sewing machine on several types of fabric.", issue: "The machine worked during the demonstration but jammed halfway through a full day's work.", use: "A garment supplier" },
    pen: { test: "A stationery shop is willing to let customers try your pen for a full week.", issue: "The shop loves the design, but several early pens came back with complaints about leaks.", use: "A stationery manufacturer" },
  };
  const issues = {
      Astronomy: "The draft instruments agreed in a demonstration but drifted apart on longer observations.",
      Physics: "Readings were steady during the demonstration. A second tester found they drifted after several hours of use.",
      Engineering: "One tester liked the design. A second found a part that wore more quickly with everyday use.",
      Chemistry: "The first sample held up well. A second changed sooner under a different set of storage conditions.",
      Biology: "The prototype worked in the first field site. Different conditions at a second site made it harder to compare results.",
      Medicine: "Staff liked the first demonstration. Volunteers using it for the first time found one step harder to understand than expected.",
      "Computer Science": "The first group finished easily. New users found the same tasks much harder without the tester's prompts.",
  };
  function details(idea) {
    if (projects[idea.id]) return projects[idea.id];
    if (!idea.catalog) return null;
    return { test: `${idea.pitch}. A tester has offered to try the prototype during ordinary use.`, issue: idea.issue || issues[idea.subject], use: idea.use };
  }
  const subjects = { heat_meter: "Physics", modular_bench: "Engineering", colorfast_ink: "Chemistry", sewing: "Engineering", pen: "Chemistry" };
  const native = () => invSt();
  const test = idea => native().prototypes?.[idea.id];
  const ready = result => result.ready <= research.clock();

  function describe(idea) {
    if (!details(idea)) return "";
    const sample = test(idea);
    if (!sample) return "Prototype trials and a manufacturer pitch";
    return ready(sample) ? "Read the prototype results" : `Prototype trial · ${sample.ready - research.clock()} weeks remaining`;
  }

  function prototype(idea, reopen) {
    if (!details(idea)) return false;
    if (native().done.includes(idea.id) || !research.canResearch()) return true;
    const result = test(idea);
    const story = details(idea);
    const subject = idea.subject || subjects[idea.id];
    const published = research.book()?.papers.some(paper => (paper.field || "Astronomy") === subject && !paper.retractedLater && ["discovery", "published"].includes(paper.outcome));
    const current = record => research.canResearch() && !native().done.includes(idea.id) && native().work[idea.id] >= 100 && test(idea) === record;
    function setTrial(weeks, reliability, mode, cost = 0) {
      if (!current(result) || state.money < cost) {
        if (state.money < cost) notice("Trial is too expensive", "Try a field trial with a volunteer instead.", null, true);
        return;
      }
      const records = native().prototypes ||= {};
      state.money = cents(state.money - cost);
      records[idea.id] = { ready: research.clock() + weeks, reliability: Math.min(99, reliability + (published && !result ? 8 : 0)), mode, revised: Boolean(result), ...(result?.sponsor ? { sponsor: true } : {}),
        ...(mode === "sponsor" ? { sponsor: true } : {}) };
      research.updateResearch(`I arranged a ${mode === "sponsor" ? "manufacturer-backed" : mode} trial for my ${idea.name.toLowerCase()}.`);
      reopen();
    }
    const menu = options => jCard({ tag: "Prototype Testing", title: idea.name, iconSrc: idea.ico, close: true, ...options });
    if (!result) {
      const labCost = localPrice(240);
      menu({ lead: story.test, choices: [
        ["Run a free field trial · 6 weeks", () => setTrial(6, 72, "field")],
        [`Pay for an independent review · ${usd(labCost)} · 4 weeks`, () => setTrial(4, 88, "independent", labCost)],
        ...(state.age >= 18 ? [["Let the manufacturer run the trial · 3 weeks", () => setTrial(3, 64, "sponsor")]] : []),
      ] });
    } else if (!ready(result)) {
      menu({ lead: `The prototype is with the testers. Check back in ${result.ready - research.clock()} weeks, or advance a year.` });
    } else {
      menu({ lead: story.issue, rows: [["Reliability", `${result.reliability}%`]], choices: [
        ...(!result.revised && result.reliability < 90 ? [["Fix the fault and repeat the trial · 5 weeks", () => setTrial(5, Math.min(99, result.reliability + 25), "repeat")]] : []),
        ["Consider patent and sale offers", () => {
          if (current(result)) eureka(idea, reopen);
        }],
      ] });
    }
    return true;
  }

  function commercial(idea, reopen, filePatent, quote) {
    const result = test(idea);
    if (!result || !ready(result)) return [];
    const sponsor = result.sponsor;
    if (result.reliability < 84 && !sponsor) return [];
    const upfront = cents(quote * (sponsor ? 0.36 : 0.25));
    const partner = details(idea).use;
    return [[`License to ${partner.replace(/^A[n]? /, "").toLowerCase()} · ${usd(upfront)} advance`, () => {
      if (test(idea) !== result || !research.canResearch() || state.age < 18) {
        return notice("License unavailable", "You must be 18 to sign a manufacturer license. You can still file a patent or sell the design.", reopen, true);
      }
      filePatent({ upFront: upfront, multiplier: sponsor ? 0.72 : 0.84, partner });
    }, "green"]];
  }

  window.EverLifeWorkshop = { hasProjects: () => INVENTIONS.some(idea => window.EverLifeInventionCatalog.available(idea, research.year())), describe, prototype, commercial,
    result: test,
  };
})();
