(() => {
  "use strict";
  if (window.FL_FAME) return;
  const MAX = 100;
  const num = (value) => {
    const n = Number(value);
    return Number.isFinite(n) ? Math.max(0, Math.min(MAX, n)) : 0;
  };
  const isObj = (value) => !!value && typeof value === "object" && !Array.isArray(value);
  const fameOf = (value) => (isObj(value) ? num(value.fame) : 0);
  const stateOf = () => (typeof state === "undefined" ? null : state);
  const sources = () => {
    const st = stateOf();
    const out = [];
    if (!st) return out;
    for (const key of Object.keys(st)) {
      const value = fameOf(st[key]);
      if (value > 0) out.push({ key, value });
    }
    const analyst = fameOf(st.nba && st.nba.after && st.nba.after.analyst);
    if (analyst > 0) out.push({ key: "nba.after.analyst", value: analyst });
    return out;
  };
  const value = () => {
    const st = stateOf();
    if (!st) return 0;
    let best = 0;
    for (const source of sources()) best = Math.max(best, source.value);
    const famousOn = st.famousStart || (typeof mods !== "undefined" && mods && mods.famousLife);
    if (famousOn && Number.isFinite(Number(st.fameFloor))) best = Math.max(best, num(st.fameFloor));
    return Math.round(Math.min(MAX, best));
  };
  const ensureArt = () => {
    const st = stateOf();
    if (!st) return null;
    if (Array.isArray(st.art)) {
      if (!Array.isArray(st.artCollection)) st.artCollection = st.art;
      st.art = {};
    }
    if (!isObj(st.art)) st.art = {};
    if (!Number.isFinite(Number(st.art.fame))) st.art.fame = 0;
    return st.art;
  };
  const sync = () => {
    const art = ensureArt();
    if (!art) return 0;
    const current = value();
    if (current > 0) {
      art.fame = Math.max(num(art.fame), current);
      art.fameOn = true;
    } else {
      art.fame = 0;
      art.fameOn = false;
    }
    return current;
  };
  const set = (next) => {
    const art = ensureArt();
    if (!art) return 0;
    art.fame = num(next);
    art.fameOn = art.fame > 0;
    return art.fame;
  };
  const add = (delta) => {
    const d = Number(delta);
    return set(value() + (Number.isFinite(d) ? d : 0));
  };
  window.FL_FAME = { value, sources, sync, set, add };
})();
