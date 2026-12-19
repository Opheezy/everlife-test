(() => {
  "use strict";
  const research = window.EverLifeResearch;
  const icon = "emoji/1f4bb.png";
  const paperwork = "emoji/1f4ca.png";
  const types = {
    desktop: { name: "Desktop Utility", title: "LedgerDesk", from: 1990, cost: 150, price: 29, upkeep: 90, audience: 3100,
      hook: "Small offices want a faster way to organize invoices and inventory.", snag: "Your test copy imports basic records but has trouble reading older files.", trial: "Test on older computers", store: "Distribute trial copies" },
    web: { name: "Community Website", title: "TownSquare Forums", from: 1995, cost: 550, price: 8, upkeep: 450, audience: 9400,
      hook: "Local clubs want a place to organize events and keep in touch on the web.", snag: "A crowded test group says new visitors keep losing track of conversations.", trial: "Invite clubs to a closed beta", store: "Launch the public site" },
    mobile: { name: "Mobile App", title: "PocketDay", from: 2008, cost: 1200, price: 5, upkeep: 900, audience: 26000,
      hook: "Commuters want a daily planner that is fast to open and works without a connection.", snag: "The beta runs smoothly on your phone, but users with older phones report crashes.", trial: "Test on more phones", store: "Release on the app store" },
  };
  const models = { free: "Free", paid: "One-time purchase", subscription: "Subscription" };
  const products = () => research.book()?.products || {};
  const companyOf = product => state.empire?.cos?.find(company => company.id === product.companyId && company.cat === "software");
  const available = (key, product) => research.year() >= Math.max(types[key].from, product?.launchedYear || 0);
  const ready = product => research.clock() >= product.ready;

  function card(title, lead, choices = [], rows = []) {
    jCard({ tag: "Software Studio", title, lead, iconSrc: icon, close: true, choices, rows });
  }

  function open() {
    research.drawMenu("Software Studio", research.openHub, [["Products", Object.entries(types).map(([key, type]) => {
      const product = products()[key];
      const unlocked = available(key, product);
      return [type.name, !unlocked ? `Available from ${Math.max(type.from, product?.launchedYear || 0)}` : product ? `${type.title} · ${status(product)}` : type.hook,
        icon, () => openProduct(key), !unlocked];
    })]]);
  }

  function status(product) {
    if (product.stage !== "live") return ready(product) ? "Decision ready" : `${product.ready - research.clock()} weeks remaining`;
    return companyOf(product) ? `${product.users.toLocaleString()} ${product.model === "subscription" ? "active users" : "users"}` : "Former product";
  }

  function openProduct(key) {
    const type = types[key];
    const product = products()[key];
    if (!research.canResearch() || !available(key, product)) return;
    const company = product && companyOf(product);
    const rows = [];
    if (!product) rows.push(["Develop a Prototype", type.hook, icon, () => setup(key)]);
    else if (product.stage !== "live") {
      if (ready(product)) rows.push([product.stage === "beta" ? "Review the Prototype" : "Plan the Launch", "A decision is ready", icon, () => product.stage === "beta" ? beta(key, product) : launch(key, product)]);
      else rows.push(["Work in Progress", `${product.ready - research.clock()} weeks remaining · advance time as usual`, icon]);
    } else {
      rows.push(["Product Report", `${status(product)} · ${models[product.model]} · Quality ${product.quality}%`, paperwork, () => report(type, product)]);
      if (company) {
        if (product.event) rows.push(["Respond to Customer Feedback", product.event === "outage" ? "Users are reporting failures" : "A reviewer asked for a demo", icon, () => response(key, product)]);
        rows.push(["Pricing & Distribution", `Current model · ${models[product.model]}`, icon, () => priceCard(key, product)]);
        rows.push([product.updateAt && !ready({ ready: product.updateAt }) ? "Update in Development" : "Develop an Update",
          product.updateAt ? `${Math.max(0, product.updateAt - research.clock())} weeks remaining` : "Improve reliability and win back customers", icon,
          () => updateCard(key, product), Boolean(product.updateAt)]);
        rows.push(["Manage the Company", "Open your Business Empire company for staff, finances and sale offers", paperwork,
          () => FL_EMP.openSoftwareCompany(company, () => openProduct(key))]);
      }
    }
    research.drawMenu(type.title, open, [[type.name, rows]]);
  }

  function setup(key) {
    const type = types[key];
    const price = localPrice(type.cost);
    function begin(amount, weeks, quality) {
      if (!research.canResearch() || research.year() < type.from || products()[key]) return;
      if (state.money < amount) return notice("Not enough funds", "Build the prototype with the free option, or save up for the tools.", null, true);
      state.money = cents(state.money - amount);
      const book = research.ensureBook();
      const fieldPaper = book.papers.some(paper => paper.field === "Computer Science" && ["discovery", "published"].includes(paper.outcome));
      const workBonus = /programmer|software|developer/i.test(state.job?.t || "") || /computer|information/i.test(state.school?.major || state.degree || "");
      (book.products ||= {})[key] = { key, stage: "beta", ready: research.clock() + weeks,
        quality: clamp(quality + Math.round(state.stats.Smarts / 10) + (fieldPaper ? 8 : 0) + (workBonus ? 6 : 0)), users: 0, lifetimeRevenue: 0 };
      research.updateResearch(`I began developing ${type.title}.`);
      openProduct(key);
    }
    card(type.title, type.hook, [
      ["Build it after hours · 8 weeks", () => begin(0, 8, 30)],
      [`Buy development tools · ${usd(price)} · 5 weeks`, () => begin(price, 5, 43)],
    ]);
  }

  function beta(key, product) {
    const type = types[key];
    const advance = (weeks, quality, message) => {
      if (products()[key] !== product || product.stage !== "beta" || !ready(product) || !research.canResearch()) return;
      Object.assign(product, { stage: "launch", ready: research.clock() + weeks, quality: clamp(product.quality + quality), reminded: false });
      research.updateResearch(message);
      openProduct(key);
    };
    card("Beta Feedback", type.snag, [
      [`${type.trial} · 6 weeks`, () => advance(6, 29, `I tested ${type.title} with users and fixed the problems they reported.`)],
      ["Ship a smaller first release · 2 weeks", () => advance(2, 14, `I reduced the scope of ${type.title} to ship sooner.`)],
      ["Keep the full feature list", () => advance(0, 3, `I kept the full feature list for ${type.title} despite the beta complaints.`)],
    ]);
  }

  function modelChoices(type, action) {
    return [
      ["Free · attract more users", () => action("free")],
      [`One-time purchase · ${usd(localPrice(type.price))}`, () => action("paid")],
      ...(type !== types.desktop ? [[`Subscription · ${usd(localPrice(type.price * 6))} per year`, () => action("subscription")]] : []),
    ];
  }

  function launch(key, product) {
    const type = types[key];
    if (state.age < 18) return card("Ready for Release", "Your product can launch once you turn 18 and can open a company.");
    const startup = localPrice(600);
    card(type.store, "Choose how customers will pay. Free products bring in more users and cost money to support. A paid launch tends to grow more slowly.",
      modelChoices(type, model => {
        if (products()[key] !== product || product.stage !== "launch" || !ready(product) || !research.canResearch()) return;
        const company = FL_EMP.startSoftwareCompany(startup);
        if (!company) return notice("Studio unavailable", `A new studio requires ${usd(startup)} and an open slot in Business Empire. An existing studio can take another product.`, null, true);
        Object.assign(product, { stage: "live", model, companyId: company.id, users: Math.round(product.quality * 6 * (model === "free" ? 1.7 : 1)),
          launchedYear: research.year(), last: null });
        research.updateResearch(`I launched ${type.title} as a ${models[model].toLowerCase()} product.`);
        openProduct(key);
        card("Product Launched", `${type.title} is available under ${company.name}.`, [], [["Initial Users", product.users.toLocaleString()], ["Pricing", models[model]]]);
      }), [["Starting a studio", usd(startup)], ["Quality", `${product.quality}%`]]);
  }

  function report(type, product) {
    const last = product.last;
    card(type.title, companyOf(product) ? "The latest customer and operating figures for your product." : "Your studio no longer owns this product. The final figures remain in your record.", [], [
      ["Users", product.users.toLocaleString()], ["Quality", `${product.quality}%`], ["Pricing", models[product.model]],
      ["Lifetime Revenue", usd(product.lifetimeRevenue)],
      ...(last ? [["Annual Product Revenue", usd(last.revenue)], ["Annual Operating Cost", usd(last.cost)], ["Annual New Users", last.newUsers.toLocaleString()]] : []),
    ]);
  }

  function priceCard(key, product) {
    const type = types[key];
    card("Pricing & Distribution", "Choose a pricing model for the next year. A change can lose some existing customers.", modelChoices(type, model => {
      if (products()[key] !== product || !companyOf(product) || !research.canResearch()) return;
      if (model !== product.model) {
        if (product.pricedYear === research.year()) return notice("Pricing already set", "You can change your pricing again next year.", null, true);
        product.pricedYear = research.year();
        product.users = Math.round(product.users * (product.model === "free" ? 0.72 : 0.88));
        product.model = model;
        research.updateResearch(`I switched ${type.title} to ${models[model].toLowerCase()} pricing.`);
      }
      openProduct(key);
    }));
  }

  function updateCard(key, product) {
    const type = types[key];
    const company = companyOf(product);
    const cost = localPrice(type.cost * 1.4);
    function start(weeks, quality, amount) {
      if (!research.canResearch() || companyOf(product) !== company || !company || product.updateAt) return;
      if (product.lastUpdateYear === research.year()) return notice("Update already shipped", "You can schedule another major update next year.", null, true);
      if (!FL_EMP.fundSoftwareUpdate(company, amount)) return notice("Update is too expensive", "You can work on a smaller free update instead.", null, true);
      product.updateAt = research.clock() + weeks;
      product.updateGain = quality;
      research.updateResearch(`I scheduled a new version of ${type.title}.`);
      openProduct(key);
    }
    card("Develop an Update", "An update can improve quality and help restore customer confidence.", [
      ["Work on fixes in-house · 8 weeks", () => start(8, 13, 0)],
      [`Hire outside testers · ${usd(cost)} · 4 weeks`, () => start(4, 21, cost)],
    ]);
  }

  function response(key, product) {
    const company = companyOf(product);
    const event = product.event;
    const complete = (quality, users, rep, note) => {
      if (!research.canResearch() || !company || companyOf(product) !== company || !event || product.event !== event) return;
      product.event = null;
      product.quality = clamp(product.quality + quality);
      product.users = Math.max(0, Math.round(product.users * users));
      company.rep = clamp(company.rep + rep);
      research.updateResearch(note);
      openProduct(key);
    };
    if (event === "outage") card("Customers Report a Bad Release", "Users want an explanation. A rollback gives up some growth but restores a working copy for existing customers.", [
      ["Roll back and explain what happened", () => complete(7, 0.94, 5, "I rolled back a bad software release and told users how we would test the replacement.")],
      ["Keep the release and offer support", () => complete(-2, 0.87, -3, "I kept the release available and lost customers while handling complaints.")],
    ]);
    else card("A Reviewer Asks for a Demo", "A reviewer is willing to test your product publicly. Their readers will see how it holds up.", [
      ["Give an honest demonstration", () => complete(0, product.quality >= 65 ? 1.22 : 0.93, product.quality >= 65 ? 6 : -4, "I demonstrated my software to a reviewer and watched how customers responded.")],
      ["Pass on the interview", () => complete(0, 1, 0, "I declined a software review and kept serving existing users.")],
    ]);
  }

  function onTimeAdvanced() {
    for (const [key, product] of Object.entries(products())) {
      if (!available(key, product)) continue;
      if (product.stage !== "live" && !product.reminded && ready(product)) {
        product.reminded = true;
        research.updateResearch(`${types[key].title} is ready for its next decision in Software Studio.`);
      } else if (product.stage === "live" && companyOf(product) && product.updateAt && research.clock() >= product.updateAt) {
        product.quality = clamp(product.quality + product.updateGain);
        delete product.updateAt;
        delete product.updateGain;
        product.lastUpdateYear = research.year();
        research.updateResearch(`I shipped the planned update for ${types[key].title}.`);
      }
    }
  }

  // Called by the existing Business Empire annual accounts, which owns tax, payouts, and valuation.
  function finances(company) {
    let revenue = 0;
    let cost = 0;
    for (const [key, product] of Object.entries(products())) {
      if (product.stage !== "live" || product.companyId !== company.id || !available(key, product)) continue;
      const type = types[key];
      if (product.last?.year !== research.year()) {
        const support = (0.7 + company.rep / 170) * (0.86 + company.mkt * 0.15) * (1 + company.mgr.ops * 0.03);
        const newUsers = Math.round(type.audience * (0.3 + product.quality / 100) * support * (product.model === "free" ? 1.3 : 0.48));
        const retained = Math.round(product.users * (0.5 + product.quality / 310));
        product.users = Math.min(5e6, retained + newUsers);
        const income = product.model === "free" ? 0 : product.model === "paid" ? newUsers * localPrice(type.price) :
          Math.round(product.users * 0.26 * localPrice(type.price * 6));
        const expenses = Math.round(localPrice(type.upkeep) + product.users * localPrice(5) * (key === "desktop" ? 0.08 : 0.35));
        product.last = { year: research.year(), revenue: income, cost: expenses, newUsers };
        product.lifetimeRevenue += income;
        if (!product.event && product.users >= 600) product.event = product.quality < 60 ? "outage" : "review";
      }
      revenue += product.last.revenue;
      cost += product.last.cost;
    }
    return { revenue, cost };
  }

  function archiveProducts() {
    return Object.entries(products()).filter(([, product]) => product.stage === "live").map(([key, product]) => ({
      title: types[key].title, year: product.launchedYear, users: product.users,
    }));
  }

  window.EverLifeSoftware = { open, finances, onTimeAdvanced, archiveProducts };
})();
