/* Yearly dilemmas for the existing special careers. Data is loaded by Content Packs. */
(() => {
  "use strict";
  if (window.FL_PRO) return;

  const pack = "career-events-pro";
  const stage = { hs: 0, college: 1, undrafted: 1, pro: 2 };
  const career = {
    law: { name: "Law", pack: "law-career", key: "lawCareer", stat: "rep", level: c => c.rank || 0,
      active: c => c.active && c.rank > 0 && !c.judge },
    lawBench: { name: "Court", pack: "law-career", key: "lawCareer", data: "judge", stat: "rep", level: () => 4,
      active: c => c.active && c.judge },
    director: { name: "Film", pack: "movie-director", key: "dir", stat: "rep", level: c => c.rep || 0 },
    drift: { name: "Drift", pack: "drift-boy", key: "drift", job: "drift", stat: "rep", level: c => c.stage || 0 },
    racing: { name: "Racing", pack: "special-life", key: "racing", job: "racing", stat: "rep", maxStat: 999, level: c => c.rank || 0 },
    judge: { name: "Court", pack: "special-life", key: "judge", job: "judge", stat: "approval", level: c => c.rank || 0 },
    art: { name: "Art", pack: "special-life", key: "artCareer", job: "artist", stat: "fame", level: c => c.fame || 0 },
    politics: { name: "Politics", pack: "political-career", key: "politics", job: "politician", stat: "approval", level: c => c.rank || 0 },
    zoo: { name: "Zoo", pack: "zookeeper", key: "zoo", job: "zoo", stat: "perf", level: c => c.rank || 0,
      active: c => c.on },
    nba: { name: "Basketball", pack: "nba-career", key: "nba", stat: "fame", level: c => stage[c.stage] ?? 0 },
    nfl: { name: "Football", pack: "nfl-career", key: "nfl", stat: "fame", level: c => stage[c.stage] ?? 0 },
    futbol: { name: "Soccer", pack: "football-career", key: "futbol", stat: "fame", level: c => Math.floor((c.skill || 0) / 20) },
    track: { name: "Track", pack: "track-career", key: "track", stat: "fame", level: c => stage[c.stage] ?? 0 },
    chess: { name: "Chess", pack: "chess-career", key: "chess", level: c => Math.floor((c.fide || 1000) / 500),
      active: c => c.fide != null || (c.rgames || 0) > 0 },
  };
  const eventKey = (id, event) => id + ":" + event.t;

  function activeCareer(info) {
    const record = state[info.key];
    if (!record || record.retired || !packOn(info.pack) || (info.job && !state.job?.[info.job])) return null;
    return (info.active ? info.active(record) : record.active) ? record : null;
  }

  function pool(id, record) {
    const level = career[id].level(record);
    const events = window.FL_PRO_EVENTS?.[career[id].data || id] || [];
    return events.filter(event => {
      const seen = state.proSeen?.[eventKey(id, event)];
      return (seen == null || state.age - seen >= 6) &&
        (event.min == null || level >= event.min) &&
        (event.max == null || level <= event.max) &&
        !isModernText([event.t, event.d, ...event.c.map(([label]) => label)].join(" "));
    });
  }

  function show(id, info, record, event, age) {
    const current = () => state.age === age && !state.dead && !state.prison && packOn(pack) && activeCareer(info) === record;
    if (!current()) return;
    (state.proSeen ||= {})[eventKey(id, event)] = age;
    jCard({
      tag: info.name,
      iconSrc: "emoji/" + event.i + ".png",
      title: event.t,
      lead: event.d,
      choices: event.c.map(([label, effect, line, odds, failureEffect, failureLine]) => [label, () => {
        if (!current()) return;
        const success = odds == null || chance(odds);
        const outcome = (success ? effect : failureEffect) || {};
        const journal = success ? line : failureLine;
        const entry = afford(outcome, () => {
          if (outcome.rep && info.stat) {
            record[info.stat] = Math.max(0, Math.min(info.maxStat || 100, (Number(record[info.stat]) || 0) + outcome.rep));
            if (info.job && (info.stat === "approval" || info.stat === "perf")) state.job.perf = record[info.stat];
          }
          if (outcome.fame && state.art?.fameOn) state.art.fame = clamp((state.art.fame || 0) + outcome.fame);
          return runFx(outcome, journal);
        });
        if (entry) say(entry);
      }]),
    });
  }

  function roll() {
    if (state.dead || state.prison || !packOn(pack) || state.proEventYear === state.age || !flEventOk("work")) return false;
    const age = state.age;
    const available = Object.entries(career).flatMap(([id, info]) => {
      const record = activeCareer(info);
      if (!record) return [];
      const events = pool(id, record);
      return events.length ? [{ id, info, record, events }] : [];
    });
    if (!available.length) return false;
    state.proEventYear = age;
    if (!chance(0.4)) return false;
    const { id, info, record, events } = pickR(available);
    const event = pickR(events);
    flEventTake("work");
    queuePopup(() => show(id, info, record, event, age));
    return true;
  }

  window.FL_PRO = { roll };
})();
