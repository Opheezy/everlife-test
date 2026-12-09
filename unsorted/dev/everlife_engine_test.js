// node dev/everlife_engine_test.js : exercises 33-everlife-events.js with stubbed globals.
const fs = require("fs"),
  vm = require("vm"),
  path = require("path");
const root = path.join(__dirname, "..");

let fails = 0;
const bad = (m) => {
  if (fails++ < 50) console.log("FAIL", m);
};

const ctx = { console };
ctx.window = ctx;
ctx.Math = Object.create(Math);
ctx.Math.random = Math.random;
ctx.localStorage = { getItem: () => null };
ctx.window.FL_I18N = { lang: "en" };
const cards = [];
const hired = [];
const says = [];
let ageHandler = null;
ctx.document = {
  getElementById: (id) => (id === "ageBtn" ? { addEventListener: (ev, fn) => (ageHandler = fn) } : null),
};
ctx.setTimeout = (fn) => {
  try {
    fn();
  } catch (e) {}
  return 0;
};
ctx.fx = (obj) => {
  for (const k of Object.keys(obj || {})) {
    if (k === "money") ctx.state.money = Math.max(0, (ctx.state.money || 0) + obj[k]);
    else ctx.state.stats[k] = Math.max(0, Math.min(100, (ctx.state.stats[k] || 0) + obj[k]));
  }
};
ctx.renderStats = () => {};
ctx.say = (t) => says.push(t);
ctx.firstPerson = (t) => t;
ctx.notice = () => {};
ctx.jCard = (card) => cards.push(card);
ctx.person = (a, b) => ({
  first: "New",
  last: "Friend",
  g: "m",
  look: {},
  age: Math.round((a + b) / 2),
  him: "him",
  he: "he",
});
ctx.addFriend = (p, rel) => {
  ctx.state.friends.push({
    first: p.first,
    last: p.last,
    g: p.g,
    look: p.look,
    ageOffset: (p.age || ctx.state.age) - ctx.state.age,
    rel: rel,
  });
};
ctx.addLover = (p) => ctx.state.lovers.push(Object.assign({}, p, { main: true }));
ctx.punish = (n) => {
  if (!ctx.state.school) return;
  ctx.state.school.trouble = (ctx.state.school.trouble || 0) + n;
  if (ctx.state.school.trouble >= 6) {
    ctx.state.expelled = { from: ctx.state.school.name };
    ctx.state.school = null;
  }
};
ctx.hireJob = (j, kind) => {
  hired.push({ title: j.t, kind: kind });
  ctx.state.job = { t: j.t, pay: j.pay, perf: 50, boss: { first: "Boss", g: "m", rel: 50 }, coworkers: [] };
};
ctx.chance = (p) => ctx.Math.random() < p;
ctx.JOB_DATA = {
  parttime: [{ t: "Cashier", pay: 20000, minAge: 14, edu: "None" }],
  fulltime: [{ t: "Clerk", pay: 40000, minAge: 18, edu: "High School" }],
  freelance: [{ t: "Blogger", pay: 15000, minAge: 12, edu: "None" }],
};

vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "life-events.js"), "utf8"), ctx, { filename: "life-events.js" });
for (const f of ["everlife-events-child.js", "everlife-events-teen.js", "everlife-events-adult.js", "everlife-events-social.js", "everlife-events-extra.js", "everlife-events-extra2.js", "everlife-events-pack1.js", "everlife-events-pack2.js", "everlife-events-pack3.js"])
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
ctx.state = {};
vm.runInContext(fs.readFileSync(path.join(root, "..", "scripts", "core", "33-everlife-events.js"), "utf8"), ctx, { filename: "33-everlife-events.js" });

const FL = ctx.FL_EVERLIFE;
if (!FL) {
  console.log("FAIL engine did not boot");
  process.exit(1);
}

function setRand(v) {
  ctx.Math.random = () => v;
}

function makeState() {
  return {
    age: 30,
    birthYear: 2000,
    money: 10000,
    country: "us",
    city: "New York",
    dead: false,
    prison: false,
    homeless: false,
    stats: { Happiness: 50, Health: 50, Smarts: 50, Looks: 50 },
    parents: [
      { first: "Ann", last: "Smith", role: "Mother", gender: "f", pron: "her", look: {}, rel: 80, ageAtBirth: 28 },
      { first: "Bob", last: "Smith", role: "Father", gender: "m", pron: "him", look: {}, rel: 80, ageAtBirth: 30 },
    ],
    family: [
      { kind: "sibling", first: "Sis", last: "Smith", g: "f", look: {}, rel: 60 },
      { kind: "grandparent", first: "Gran", last: "Smith", g: "f", look: {}, rel: 70 },
      { kind: "auntuncle", first: "Aunt", last: "Smith", g: "f", look: {}, rel: 60 },
      { kind: "child", first: "Kid", last: "Smith", g: "m", look: {}, rel: 70 },
      { kind: "grandchild", first: "Grand", last: "Smith", g: "f", look: {}, rel: 70 },
    ],
    friends: [{ first: "Fri", last: "End", g: "m", look: {}, ageOffset: 0, rel: 70 }],
    lovers: [{ first: "Love", last: "Interest", g: "f", look: {}, main: true, rel: 80 }],
    school: {
      name: "Central High",
      type: "Public",
      level: "High School",
      grades: 60,
      popularity: 50,
      trouble: 0,
      suspended: false,
      faculty: [
        { role: "Teacher", first: "Teach", last: "Er", g: "f", look: {}, rel: 60 },
        { role: "Principal", first: "Prin", last: "Cipal", g: "m", look: {}, rel: 60 },
      ],
      classmates: [{ first: "Class", last: "Mate", g: "m", look: {}, rel: 55 }],
    },
    job: {
      t: "Clerk",
      pay: 40000,
      perf: 60,
      boss: { first: "Boss", g: "m", rel: 60 },
      coworkers: [{ first: "Co", last: "Worker", g: "f", look: {}, rel: 55 }],
    },
    partJob: null,
    conditions: [],
    everlife: {},
  };
}

const DATA = FL.events();
if (DATA.length < 70) bad("expected 70+ events, got " + DATA.length);

// Boot / API
if (typeof ageHandler !== "function") bad("age button listener not attached");
if (FL.state().seen == null) bad("state container not initialized");

// Fire every event once and click every choice with both extreme outcomes.
let fired = 0,
  choiceRuns = 0;
for (const ev of DATA) {
  setRand(0.5);
  ctx.state = makeState();
  ctx.state.age = ev.age[0];
  cards.length = 0;
  const ok = FL.fire(ev.id);
  if (!ok) {
    bad("fire returned false for " + ev.id);
    continue;
  }
  fired++;
  const card = cards[cards.length - 1];
  if (!card) {
    bad("no card for " + ev.id);
    continue;
  }
  if (!card.choices || !card.choices.length) {
    bad("no choices for " + ev.id);
    continue;
  }
  for (let ci = 0; ci < card.choices.length; ci++) {
    for (const r of [0, 0.999]) {
      setRand(r);
      ctx.state = makeState();
      ctx.state.age = ev.age[0];
      cards.length = 0;
      if (!FL.fire(ev.id)) continue;
      const c = cards[cards.length - 1];
      try {
        c.choices[ci][1]();
        choiceRuns++;
      } catch (e) {
        bad("choice threw for " + ev.id + " #" + ci + ": " + e.message);
      }
    }
  }
}
if (fired !== DATA.length) bad("only fired " + fired + "/" + DATA.length + " events");
if (choiceRuns < DATA.length * 2) bad("too few choice runs " + choiceRuns);

// School discipline: teen_caught_cheating "Make excuses" should raise trouble and schedule probation.
setRand(0.5);
ctx.state = makeState();
ctx.state.age = 15;
cards.length = 0;
if (FL.fire("teen_caught_cheating")) {
  const c = cards[cards.length - 1];
  c.choices[1][1]();
  if (!(ctx.state.school && ctx.state.school.trouble > 0)) bad("cheating did not raise school trouble");
  if (!FL.state().pending.some((p) => p.id === "teen_probation_followup")) bad("cheating did not schedule probation follow-up");
}

// Job offer: teen_first_job "Apply" should call hireJob.
setRand(0);
ctx.state = makeState();
ctx.state.age = 15;
ctx.state.job = null;
ctx.state.partJob = null;
hired.length = 0;
cards.length = 0;
if (FL.fire("teen_first_job")) {
  const c = cards[cards.length - 1];
  c.choices[0][1]();
  if (!hired.length) bad("teen_first_job did not offer a job");
}

// Condition + follow-up: mid_health_scare first choice.
setRand(0);
ctx.state = makeState();
ctx.state.age = 50;
cards.length = 0;
if (FL.fire("mid_health_scare")) {
  const c = cards[cards.length - 1];
  c.choices[0][1]();
  if (!ctx.state.conditions.some((x) => x.id === "fragile_health")) bad("mid_health_scare did not add condition");
  if (!FL.state().pending.some((p) => p.id === "mid_health_followup")) bad("mid_health_scare did not schedule follow-up");
}

// Money effect: social_charity donation reduces money.
setRand(0);
ctx.state = makeState();
ctx.state.age = 30;
const before = ctx.state.money;
cards.length = 0;
if (FL.fire("social_charity")) {
  cards[cards.length - 1].choices[0][1]();
  if (!(ctx.state.money < before)) bad("charity donation did not reduce money");
}

// Yearly tick: ages 6..90, 2-4 normal + at most 1 major per age.
setRand(0);
ctx.state = makeState();
let tickCards = 0,
  maxPerAge = 0;
for (let age = 6; age <= 90; age++) {
  ctx.state.age = age;
  cards.length = 0;
  try {
    FL.tick();
  } catch (e) {
    bad("tick threw at age " + age + ": " + e.message);
  }
  tickCards += cards.length;
  if (cards.length > maxPerAge) maxPerAge = cards.length;
}
if (!tickCards) bad("tick fired nothing across 85 years");
if (maxPerAge > 5) bad("tick fired more than 4 normal + 1 major in one year: " + maxPerAge);
if (maxPerAge < 2) bad("tick fired fewer than 2 events in its busiest year: " + maxPerAge);

// Cooldown: firing an event twice in a row must not be selectable via eligible() indirectly.
// Use the API fire twice and confirm the engine records the seen age.
ctx.state = makeState();
ctx.state.age = 20;
cards.length = 0;
FL.fire("young_gym_phase");
if (FL.state().seen["young_gym_phase"] !== 20) bad("seen age not recorded");

// Persistence shape: everything under state.everlife is JSON-safe.
ctx.state = makeState();
ctx.state.age = 30;
cards.length = 0;
FL.fire("adult_burnout");
try {
  JSON.parse(JSON.stringify(FL.state()));
} catch (e) {
  bad("everlife state is not JSON-safe: " + e.message);
}

console.log("events " + DATA.length + ", fired " + fired + ", choice runs " + choiceRuns + ", tick cards " + tickCards + ", max/year " + maxPerAge);
console.log(fails ? "FALLAS: " + fails : "TODO OK");
process.exit(fails ? 1 : 0);
