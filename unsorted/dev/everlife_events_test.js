// node dev/everlife_events_test.js : validates unsorted/everlife-events-*.js
// Checks schema, icons, translations, placeholders, effect keys, NPC kinds and follow-up links.
const fs = require("fs"),
  vm = require("vm"),
  path = require("path");
const root = path.join(__dirname, "..");
const icons = new Set(
  fs
    .readdirSync(path.join(root, "emoji"))
    .filter((f) => f.endsWith(".png"))
    .map((f) => f.replace(/\.png$/, "")),
);
const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
const files = [
  "everlife-events-child.js",
  "everlife-events-teen.js",
  "everlife-events-adult.js",
  "everlife-events-social.js",
  "everlife-events-extra.js",
  "everlife-events-extra2.js",
  "everlife-events-pack1.js",
  "everlife-events-pack2.js",
  "everlife-events-pack3.js",
];
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
const DATA = ctx.EVERLIFE_EVENTS;

const FX = new Set([
  "happiness", "health", "smarts", "looks", "confidence", "stress",
  "relationship", "perf", "money", "grades", "trouble", "suspend",
  "detention", "friend", "newLover", "jobOffer", "raise", "fame",
  "popularity", "setFlags", "clearFlags", "condition",
]);
const NPCS = new Set([
  "none", "parent", "mother", "father", "sibling", "grandparent", "aunt",
  "child", "grandchild", "family", "friend", "bestfriend", "lover",
  "classmate", "teacher", "principal", "boss", "coworker", "anyone",
]);
const TAGS = new Set(["Life", "Family", "School", "Work", "Money", "Social", "Love"]);
const PH = /\{(\w+)\}/g;
const OKPH = new Set(["first", "full", "last", "he", "He", "him", "Him", "his", "His", "role"]);
const STAT_KEYS = new Set(["happiness", "health", "smarts", "looks", "confidence", "stress", "relationship", "perf", "money"]);

let fails = 0;
const bad = (m) => {
  if (fails++ < 50) console.log("FAIL", m);
};
const isL = (x) => x && typeof x === "object" && typeof x.en === "string" && typeof x.es === "string" && typeof x.pt === "string";
const textsOf = (ev) => {
  const out = [];
  const add = (x, where) => {
    if (x == null) return;
    if (typeof x === "string") {
      out.push([x, where]);
      return;
    }
    if (!isL(x)) {
      bad(ev.id + " " + where + " is not localized");
      return;
    }
    for (const l of ["en", "es", "pt"]) {
      if (!x[l] || !x[l].trim()) bad(ev.id + " " + where + " empty " + l);
      out.push([x[l], where + "." + l]);
    }
  };
  add(ev.title, "title");
  add(ev.text, "text");
  for (const ch of ev.choices || []) {
    add(ch.label, "choice");
    for (const o of ch.outcomes || []) add(o.text, "outcome");
  }
  return out;
};

if (!Array.isArray(DATA) || !DATA.length) {
  console.log("FAIL no EVERLIFE_EVENTS loaded");
  process.exit(1);
}

const ids = new Set();
const all = new Set();
for (const ev of DATA) {
  if (!ev || !ev.id) {
    bad("event without id");
    continue;
  }
  if (ids.has(ev.id)) bad("duplicate id " + ev.id);
  ids.add(ev.id);
  all.add(ev.id);
  if (!Array.isArray(ev.age) || ev.age.length !== 2 || !(ev.age[0] <= ev.age[1])) bad(ev.id + " bad age");
  if (!TAGS.has(ev.tag)) bad(ev.id + " bad tag " + ev.tag);
  if (ev.icon) {
    if (!/^emoji\/[0-9a-f-]+\.png$/.test(ev.icon)) bad(ev.id + " icon path " + ev.icon);
    else if (!icons.has(ev.icon.replace(/^emoji\//, "").replace(/\.png$/, ""))) bad(ev.id + " icon missing " + ev.icon);
  }
  if (ev.npc && !NPCS.has(ev.npc)) bad(ev.id + " bad npc " + ev.npc);
  if (ev.when != null && typeof ev.when !== "function") bad(ev.id + " when not function");
  if (ev.boost != null && typeof ev.boost !== "function") bad(ev.id + " boost not function");
  if (!Array.isArray(ev.choices) || ev.choices.length < 2 || ev.choices.length > 4) bad(ev.id + " choices " + (ev.choices ? ev.choices.length : "none"));

  for (const [txt, where] of textsOf(ev)) {
    if (/[<>]/.test(txt)) bad(ev.id + " html in " + where);
    let m;
    PH.lastIndex = 0;
    while ((m = PH.exec(txt))) if (!OKPH.has(m[1])) bad(ev.id + " bad placeholder {" + m[1] + "} in " + where);
  }

  for (const ch of ev.choices || []) {
    if (ch.style && !["gold", "green", "dark", "gray", "tgreen", "tyellow", "tred"].includes(ch.style)) bad(ev.id + " bad choice style " + ch.style);
    const outs = ch.outcomes;
    if (!Array.isArray(outs) || !outs.length) {
      bad(ev.id + " choice without outcomes");
      continue;
    }
    let total = 0;
    for (const o of outs) {
      if (!o || typeof o !== "object") {
        bad(ev.id + " bad outcome");
        continue;
      }
      if (o.weight != null && !(o.weight > 0)) bad(ev.id + " outcome weight " + o.weight);
      total += o.weight == null ? 1 : o.weight;
      if (o.effects) {
        for (const k of Object.keys(o.effects)) {
          if (!FX.has(k)) bad(ev.id + " unknown effect " + k);
        }
        const c = o.effects.condition;
        if (c) {
          if (!c.id) bad(ev.id + " condition without id");
          if (c.annual) for (const k of Object.keys(c.annual)) if (!STAT_KEYS.has(k)) bad(ev.id + " bad condition stat " + k);
          if (c.yearText && !isL(c.yearText)) bad(ev.id + " condition yearText not localized");
          if (c.endText && !isL(c.endText)) bad(ev.id + " condition endText not localized");
        }
        const f = o.effects.follow;
        if (f) bad(ev.id + " follow must sit on the outcome, not inside effects");
      }
      if (o.follow) {
        if (!o.follow.id) bad(ev.id + " follow without id");
        if (o.follow.after != null && !(o.follow.after > 0)) bad(ev.id + " follow.after " + o.follow.after);
      }
    }
    if (!(total > 0)) bad(ev.id + " outcomes have no weight");
  }
}

for (const ev of DATA) {
  for (const ch of ev.choices || []) {
    for (const o of ch.outcomes || []) {
      if (o.follow && o.follow.id && !all.has(o.follow.id)) bad(ev.id + " follow target missing: " + o.follow.id);
    }
  }
}

for (let age = 0; age <= 100; age++) {
  const n = DATA.filter((e) => e.age[0] <= age && e.age[1] >= age).length;
  if (!n) bad("no events for age " + age);
}

const stages = {
  child: [0, 10],
  teen: [11, 17],
  young: [18, 25],
  adult: [26, 45],
  middle: [46, 64],
  senior: [65, 100],
};
const coverage = {};
for (const [k, [lo, hi]] of Object.entries(stages)) coverage[k] = DATA.filter((e) => e.age[0] <= hi && e.age[1] >= lo).length;
for (const [k, n] of Object.entries(coverage)) if (!n) bad("no events for stage " + k);

console.log(
  "events " +
    DATA.length +
    ", ids " +
    ids.size +
    ", icons " +
    icons.size +
    ", stages " +
    JSON.stringify(coverage),
);
console.log(fails ? "FALLAS: " + fails : "TODO OK");
process.exit(fails ? 1 : 0);
