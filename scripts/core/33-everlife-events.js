/*! Everlife Events — context-aware, consequence-driven life event engine (core) */
/* Data lives in unsorted/everlife-events-*.js as window.EVERLIFE_EVENTS. */
(function () {
  "use strict";

  const VERSION = 1;
  const FALLBACK_ICON = "emoji/1f4a5.png";
  const PROMPT = {
    en: "What will you do?",
    es: "¿Qué vas a hacer?",
    pt: "O que você vai fazer?",
  };
  const TAGS = {
    Life: { en: "Life", es: "Vida", pt: "Vida" },
    Family: { en: "Family", es: "Familia", pt: "Família" },
    School: { en: "School", es: "Escuela", pt: "Escola" },
    Work: { en: "Work", es: "Trabajo", pt: "Trabalho" },
    Money: { en: "Money", es: "Dinero", pt: "Dinheiro" },
    Social: { en: "Social", es: "Social", pt: "Social" },
    Love: { en: "Love", es: "Amor", pt: "Amor" },
  };
  const NPC_KINDS = new Set([
    "none", "parent", "mother", "father", "sibling", "grandparent", "aunt",
    "child", "grandchild", "family", "friend", "bestfriend", "lover",
    "classmate", "teacher", "principal", "boss", "coworker", "anyone",
  ]);

  function currentLang() {
    try {
      const l =
        (window.FL_I18N && window.FL_I18N.lang) ||
        JSON.parse(localStorage.getItem("bitlifepp-settings") || "{}").lang ||
        "en";
      return l === "es" || l === "pt" ? l : "en";
    } catch (e) {
      return "en";
    }
  }
  function loc(x) {
    if (x == null) return "";
    if (typeof x === "string") return x;
    const l = currentLang();
    return x[l] != null ? x[l] : x.en != null ? x.en : "";
  }
  function R(a) {
    return a && a.length ? a[Math.floor(Math.random() * a.length)] : undefined;
  }
  function clamp100(v) {
    return Math.max(0, Math.min(100, v));
  }
  function num(v) {
    return typeof v === "number" && isFinite(v) ? v : 0;
  }
  function chanceLocal(p) {
    return typeof chance === "function" ? chance(p) : Math.random() < p;
  }

  function E() {
    const s = (state.everlife ||= {});
    s.seen ||= {};
    s.flags ||= {};
    s.pending ||= [];
    s.journal ||= [];
    if (s.lastMajor == null) s.lastMajor = -99;
    return s;
  }
  function data() {
    return Array.isArray(window.EVERLIFE_EVENTS) ? window.EVERLIFE_EVENTS : [];
  }

  function clampAge(a) {
    return Math.max(0, Math.min(120, Math.round(a)));
  }
  function ageOf(p) {
    if (!p) return state.age;
    if (Number.isFinite(p.age)) return p.age;
    if (Number.isFinite(p.ageOffset)) return clampAge(state.age + p.ageOffset);
    if (Number.isFinite(p.ageAtBirth)) return clampAge(state.age + p.ageAtBirth);
    if (typeof relAge === "function") {
      try {
        const a = relAge(p);
        if (Number.isFinite(a)) return a;
      } catch (e) {}
    }
    return state.age;
  }
  function genderOf(p) {
    if (!p) return "m";
    if (p.g) return p.g;
    if (p.gender) return p.gender;
    if (p.pron === "him") return "m";
    if (p.pron === "her") return "f";
    return "m";
  }
  function fullOf(p) {
    if (!p) return "";
    return p.last ? `${p.first} ${p.last}` : p.first;
  }
  function cardPerson(p) {
    if (!p || !p.look) return undefined;
    return { name: fullOf(p), look: p.look, g: genderOf(p), age: ageOf(p), mood: "happy" };
  }

  function ctx() {
    return {
      age: state.age,
      money: Number(state.money) || 0,
      stats: state.stats,
      country: state.country,
      city: state.city,
      school: state.school || null,
      job: state.job || null,
      partJob: state.partJob || null,
      homeless: !!state.homeless,
      prison: !!state.prison,
      parents: (state.parents || []).filter((p) => p && !p.dead),
      family: (state.family || []).filter((f) => f && !f.dead),
      friends: (state.friends || []).filter((f) => f && !f.away),
      lovers: (state.lovers || []),
      flags: E().flags,
    };
  }

  function byKind(kind, c) {
    switch (kind) {
      case "parent":
        return R(c.parents) || null;
      case "mother":
        return c.parents.find((p) => p.role === "Mother") || R(c.parents) || null;
      case "father":
        return c.parents.find((p) => p.role === "Father") || R(c.parents) || null;
      case "sibling":
        return R(c.family.filter((f) => f.kind === "sibling")) || null;
      case "grandparent":
        return R(c.family.filter((f) => f.kind === "grandparent")) || null;
      case "aunt":
        return R(c.family.filter((f) => f.kind === "auntuncle")) || null;
      case "child":
        return R(c.family.filter((f) => f.kind === "child")) || null;
      case "grandchild":
        return R(c.family.filter((f) => f.kind === "grandchild")) || null;
      case "family":
        return R(c.family) || null;
      case "friend":
        return R(c.friends) || null;
      case "bestfriend":
        return c.friends.slice().sort((a, b) => (b.rel || 0) - (a.rel || 0))[0] || null;
      case "lover":
        return c.lovers.find((l) => l.main) || R(c.lovers) || null;
      case "classmate":
        return c.school && c.school.classmates && c.school.classmates.length
          ? R(c.school.classmates)
          : null;
      case "teacher":
        if (!c.school) return null;
        return (
          R((c.school.faculty || []).filter((f) => /teacher|professor|instructor/i.test(f.role || ""))) ||
          R(c.school.faculty || []) ||
          null
        );
      case "principal":
        if (!c.school) return null;
        return (
          R((c.school.faculty || []).filter((f) => /principal|head|dean/i.test(f.role || ""))) ||
          R(c.school.faculty || []) ||
          null
        );
      case "boss": {
        const j = c.job;
        if (!j) return null;
        if (!j.boss) {
          j.boss = {
            first: R(["Alex", "Jordan", "Sam", "Casey", "Riley", "Morgan", "Taylor"]),
            g: Math.random() < 0.5 ? "m" : "f",
            rel: 55,
          };
        }
        return j.boss;
      }
      case "coworker": {
        const j = c.job;
        if (!j || !j.coworkers || !j.coworkers.length) return null;
        return R(j.coworkers);
      }
      case "anyone": {
        const pool = [
          ...c.friends,
          ...((c.school && c.school.classmates) || []),
          ...((c.job && c.job.coworkers) || []),
          ...c.parents,
          ...c.family,
        ];
        return pool.length ? R(pool) : null;
      }
      case "none":
      default:
        return null;
    }
  }

  function fill(str, p) {
    if (!str) return "";
    const g = genderOf(p);
    const they = g === "f" ? "she" : "he";
    const them = g === "f" ? "her" : "him";
    const their = g === "f" ? "her" : "his";
    return String(str)
      .replace(/\{full\}/g, fullOf(p))
      .replace(/\{first\}/g, (p && p.first) || "someone")
      .replace(/\{last\}/g, (p && p.last) || "")
      .replace(/\{he\}/g, they)
      .replace(/\{He\}/g, they.charAt(0).toUpperCase() + they.slice(1))
      .replace(/\{him\}/g, them)
      .replace(/\{Him\}/g, them.charAt(0).toUpperCase() + them.slice(1))
      .replace(/\{his\}/g, their)
      .replace(/\{His\}/g, their.charAt(0).toUpperCase() + their.slice(1))
      .replace(/\{role\}/g, p && (p.role || p.kind) ? String(p.role || p.kind) : "relative");
  }
  function locFill(x, p) {
    return fill(loc(x), p);
  }

  function newFriend(rel, age) {
    try {
      const p = person(Math.max(1, age - 2), age + 2);
      addFriend(p, rel || 60);
      say(`I became friends with ${p.first} ${p.last}.`);
    } catch (e) {}
  }
  function newLover(age) {
    try {
      const p = person(Math.max(16, age - 3), age + 3);
      addLover(p);
      say(`I started dating ${p.first} ${p.last}.`);
    } catch (e) {}
  }
  function offerJob(kind) {
    try {
      const groups = window.JOB_DATA || {};
      let pool = (groups[kind] || []).filter((j) => j && (!j.minAge || state.age >= j.minAge));
      if (!state.degree) {
        pool = pool.filter(
          (j) => !j.needUni && j.edu !== "University" && j.edu !== "College" && j.edu !== "Grad School",
        );
      }
      if (!pool.length) return null;
      const j = Object.assign({}, R(pool));
      j.pay = Math.round((j.pay || 30000) * (0.9 + 0.2 * Math.random()));
      setTimeout(() => {
        try {
          hireJob(j, kind);
        } catch (e) {}
      }, 40);
      return j;
    } catch (e) {
      return null;
    }
  }
  function punishAmount(n) {
    try {
      if (state.school && typeof punish === "function") punish(Math.max(1, Math.round(n)));
      else if (state.school) state.school.trouble = (state.school.trouble || 0) + n;
    } catch (e) {}
  }

  function applyEffects(c, npc, eff) {
    const changes = {};
    if (!eff) return changes;
    const life = {};
    ["happiness", "health", "smarts", "looks", "confidence", "stress", "relationship", "perf"].forEach(
      (k) => {
        if (num(eff[k])) life[k] = eff[k];
      },
    );
    if (Object.keys(life).length && window.LifeEvents && typeof LifeEvents.applyEffects === "function") {
      try {
        Object.assign(changes, LifeEvents.applyEffects(state, life, npc));
      } catch (e) {}
    }
    if (num(eff.money)) {
      try {
        fx({ money: eff.money });
      } catch (e) {
        state.money = Math.max(0, (Number(state.money) || 0) + eff.money);
      }
      changes.money = eff.money;
    }
    if (num(eff.grades) && state.school) {
      const b = state.school.grades;
      state.school.grades = clamp100(state.school.grades + eff.grades);
      changes.grades = state.school.grades - b;
    }
    if (num(eff.popularity) && state.school) {
      const b = state.school.popularity == null ? 50 : state.school.popularity;
      state.school.popularity = clamp100(b + eff.popularity);
      changes.popularity = state.school.popularity - b;
    }
    if (num(eff.perf) && state.job && !("perf" in changes)) {
      const b = state.job.perf == null ? 50 : state.job.perf;
      state.job.perf = clamp100(b + eff.perf);
      changes.perf = state.job.perf - b;
    }
    if (num(eff.raise) && state.job) {
      state.job.pay = Math.round(state.job.pay * (1 + eff.raise));
      changes.raise = eff.raise;
    }
    if (eff.trouble && state.school) punishAmount(eff.trouble);
    if (eff.suspend && state.school && !state.school.suspended) {
      state.school.suspended = true;
      state.school.grades = clamp100(state.school.grades - 6);
      try {
        say(`I was suspended from ${state.school.name}.`);
      } catch (e) {}
    }
    if (eff.detention && state.school) {
      try {
        if (typeof gotDetention === "function") gotDetention();
      } catch (e) {}
    }
    if (num(eff.friend)) newFriend(eff.friend, c.age);
    if (eff.newLover) newLover(c.age);
    if (eff.jobOffer) offerJob(eff.jobOffer);
    if (num(eff.fame) && state.art) state.art.fame = clamp100((state.art.fame || 0) + eff.fame);
    if (eff.setFlags) Object.assign(E().flags, eff.setFlags);
    if (eff.clearFlags) [].concat(eff.clearFlags).forEach((k) => delete E().flags[k]);
    if (eff.condition) {
      const cc = eff.condition;
      try {
        LifeEvents.addCondition(state, {
          id: cc.id,
          source: cc.id,
          remainingYears: cc.years || 2,
          annual: Object.assign({}, cc.annual || {}),
          yearText: cc.yearText ? locFill(cc.yearText, npc) : undefined,
          endText: cc.endText ? locFill(cc.endText, npc) : undefined,
        });
      } catch (e) {}
      changes.condition = cc.id;
    }
    try {
      renderStats();
    } catch (e) {}
    return changes;
  }

  function apiFor(c, changes) {
    return {
      c: c,
      state: state,
      changes: changes || {},
      say: (t) => {
        try {
          say(t);
        } catch (e) {}
      },
      flag: (k, v) => {
        E().flags[k] = v == null ? true : v;
      },
      offerJob: offerJob,
      newFriend: (n) => newFriend(n || 60, c.age),
      newLover: () => newLover(c.age),
    };
  }

  function weightOf(ev, c) {
    let w = num(ev.weight) || 3;
    if (typeof ev.boost === "function") {
      try {
        w *= Math.max(0, ev.boost(c));
      } catch (e) {}
    }
    return Math.max(0.0001, w);
  }
  function pickWeighted(list, c) {
    if (!list || !list.length) return null;
    let total = 0;
    const ws = list.map((ev) => {
      const w = weightOf(ev, c);
      total += w;
      return w;
    });
    let r = Math.random() * total;
    for (let i = 0; i < list.length; i++) {
      r -= ws[i];
      if (r < 0) return list[i];
    }
    return list[list.length - 1];
  }

  function eligible(c, opts) {
    opts = opts || {};
    const out = [];
    const seen = E().seen;
    for (const ev of data()) {
      if (!ev || !ev.id || !Array.isArray(ev.choices) || !ev.choices.length) continue;
      if (opts.majorOnly && !ev.major) continue;
      if (opts.noMajor && ev.major) continue;
      const range = ev.age || [0, 120];
      if (c.age < range[0] || c.age > range[1]) continue;
      const last = seen[ev.id];
      if (last != null) {
        if (ev.once) continue;
        if (c.age - last < (ev.cooldown == null ? 4 : ev.cooldown)) continue;
      }
      if (ev.major) {
        if (opts.noMajor) continue;
        if (c.age - (E().lastMajor == null ? -99 : E().lastMajor) < (opts.majorGap || 5)) continue;
      }
      if (ev.npc && ev.npc !== "none" && !NPC_KINDS.has(ev.npc)) continue;
      if (ev.when) {
        try {
          if (!ev.when(c)) continue;
        } catch (e) {
          continue;
        }
      }
      if (ev.npc && ev.npc !== "none" && !byKind(ev.npc, c)) continue;
      out.push(ev);
    }
    return out;
  }

  function render(ev, npc) {
    const c = ctx();
    const title = locFill(ev.title, npc);
    const lead = locFill(ev.text, npc) + "<br><br><i>" + loc(PROMPT) + "</i>";
    const choices = ev.choices.map((ch) => {
      const raw = typeof ch.label === "function" ? ch.label(c, npc) : ch.label;
      const label = fill(loc(raw), npc);
      return [label, () => resolve(ev, ch, npc), ch.style];
    });
    const tag = TAGS[ev.tag] || TAGS.Life;
    try {
      jCard({
        tag: loc(tag),
        person: cardPerson(npc),
        iconSrc: ev.icon || FALLBACK_ICON,
        title: title,
        lead: lead,
        choices: choices,
        surprise: true,
        close: false,
      });
    } catch (e) {
      if (window.console) console.error("everlife render", e);
    }
  }

  function resolve(ev, ch, npc) {
    let outcomes = typeof ch.outcomes === "function" ? ch.outcomes(ctx(), npc) : ch.outcomes;
    outcomes = (outcomes || []).filter((o) => o && (o.weight == null || o.weight > 0));
    if (!outcomes.length) outcomes = [{ weight: 1, text: { en: "Nothing happened." } }];
    let total = 0;
    outcomes.forEach((o) => (total += num(o.weight) || 1));
    let r = Math.random() * total;
    let chosen = outcomes[outcomes.length - 1];
    for (const o of outcomes) {
      r -= num(o.weight) || 1;
      if (r < 0) {
        chosen = o;
        break;
      }
    }
    const c = ctx();
    const changes = applyEffects(c, npc, chosen.effects);
    let text = typeof chosen.text === "function" ? chosen.text(c, npc) : chosen.text;
    text = fill(loc(text), npc);
    if (typeof chosen.run === "function") {
      try {
        chosen.run(npc, apiFor(c, changes));
      } catch (e) {
        if (window.console) console.error("everlife run", e);
      }
    }
    try {
      say(firstPerson(text));
    } catch (e) {}
    try {
      notice(locFill(ev.title, npc), text, null, true);
    } catch (e) {}
    const journal = E().journal;
    journal.push({
      age: state.age,
      event: ev.id,
      choice: loc(typeof ch.label === "function" ? ch.label(c, npc) : ch.label),
      text: text,
      changes: changes || {},
    });
    if (journal.length > 200) journal.shift();
    if (chosen.follow && chosen.follow.id) {
      E().pending.push({
        id: chosen.follow.id,
        dueAge: state.age + (chosen.follow.after == null ? 1 : chosen.follow.after),
      });
    }
    try {
      renderStats();
    } catch (e) {}
    return text;
  }

  function fire(ev, pendingIndex) {
    if (!ev) return false;
    const c = ctx();
    const npc = ev.npc && ev.npc !== "none" ? byKind(ev.npc, c) : null;
    if (ev.npc && ev.npc !== "none" && !npc) return false;
    E().seen[ev.id] = state.age;
    if (pendingIndex != null && pendingIndex >= 0) E().pending.splice(pendingIndex, 1);
    if (ev.major) E().lastMajor = state.age;
    render(ev, npc);
    return true;
  }

  let lastTickAge = null;

  function tick() {
    if (state.dead || state.prison) return;
    if (state.age === 0) {
      lastTickAge = null;
      return;
    }
    if (lastTickAge === state.age) return;
    lastTickAge = state.age;
    const c = ctx();
    let fired = 0;

    const due = E()
      .pending.map((p, i) => ({ p: p, i: i }))
      .filter((x) => x.p && x.p.dueAge <= state.age);
    if (due.length) {
      due.sort((a, b) => a.p.dueAge - b.p.dueAge);
      const target = due[0];
      const ev = data().find((e) => e.id === target.p.id);
      if (ev && fire(ev, target.i)) fired++;
      else E().pending.splice(target.i, 1);
    }

    // 2-4 normal events per year. Follow-ups fired above count toward the quota.
    const normalTarget = 2 + (chanceLocal(0.5) ? 1 : 0) + (chanceLocal(0.5) ? 1 : 0);
    for (let guard = 0; fired < normalTarget && guard < 8; guard++) {
      const ev = pickWeighted(eligible(c, { noMajor: true }), c);
      if (!ev || !fire(ev)) break;
      fired++;
    }

    // Up to 1 major event per year (majorGap 1 lets it happen every year).
    const major = pickWeighted(eligible(c, { majorOnly: true, majorGap: 1 }), c);
    if (major) fire(major);
  }

  function yearTick() {
    try {
      tick();
    } catch (e) {
      if (window.console) console.error("everlife tick", e);
    }
  }

  function ready() {
    try {
      return (
        typeof state !== "undefined" &&
        !!state &&
        typeof jCard === "function" &&
        typeof say === "function" &&
        !!window.LifeEvents &&
        !!document.getElementById("ageBtn")
      );
    } catch (e) {
      return false;
    }
  }

  function boot() {
    if (window.FL_EVERLIFE) return;
    if (!ready()) return setTimeout(boot, 80);
    document.getElementById("ageBtn").addEventListener("click", () => setTimeout(yearTick, 450));
    window.FL_EVERLIFE = {
      version: VERSION,
      events: () => data(),
      fire: (id) => {
        const ev = data().find((e) => e.id === id);
        return ev ? fire(ev) : false;
      },
      state: E,
      ctx: ctx,
      tick: yearTick,
      kinds: NPC_KINDS,
    };
  }

  if (typeof window !== "undefined") boot();
})();
