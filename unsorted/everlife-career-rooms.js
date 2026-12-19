/* EverLife career rooms: the drawn scenes used by the Occupation and Job menus.
 *  - office(): the Employment Office counter with its recruiter (everlife-occupation-hub.js).
 *  - ROOMS + roomFor(job): which room a job opens (everlife-workplace.js). Regular jobs (full-time, part-time,
 *    big employers, 1800s jobs) share "office". Special careers get null and keep their own menus.
 *    To give a special career a room later: add it to ROOMS and return its id from roomFor().
 * People are drawn by the game's own npcFace(); only shoulders and furniture are drawn here.
 * Saves one lazy field, state.evlRecruiter, so a life keeps meeting the same recruiter. */
(() => {
  "use strict";

  const T = text => window.FL_I18N?.t?.(text) || text;
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const year = () => (state.birthYear || 2000) + (state.age || 0);

  const LOOKS = {
    modern: { wall: "#3d6384", office: "#86a9c0", floor: "#1b3046", trim: "#1a2c40", wood: "#8a5d3c", dark: "#3b2617", counter: "#b98a5e", sky: "#a8d8ee", lamp: "#ffd98a", suit: "#22304a", accent: "#4fd1d9", paper: "#f2f3f0", drawer: "#5d868a", cork: "#8f6642", coat: "#9a3f53",
      books: ["#d0574a", "#e2a73e", "#4c8fb8", "#5f9e74", "#e8e2d2"], shirts: ["#c9574c", "#e6c35c", "#4f9d84"] },
    mid: { wall: "#8fb0a0", office: "#bccdb9", floor: "#5d4a3a", trim: "#2f3f3a", wood: "#8c5a35", dark: "#47301d", counter: "#c58e57", sky: "#cfe8ee", lamp: "#ffe39c", suit: "#4d4f55", accent: "#f2b632", paper: "#f4f1e4", drawer: "#6f8a7d", cork: "#b98a5e", coat: "#b5493b",
      books: ["#d0574a", "#e2a73e", "#4c8fb8", "#5f9e74", "#e8e2d2"], shirts: ["#c9574c", "#e6c35c", "#4f9d84"] },
    old: { wall: "#77543a", office: "#a07a52", floor: "#3a281b", trim: "#2b1c12", wood: "#6b4126", dark: "#2d1b10", counter: "#8f5c36", sky: "#8e9aa0", lamp: "#ffc765", suit: "#2a2320", accent: "#e0a243", paper: "#efe4c9", drawer: "#9a6b3f", cork: "#4a2f1d", coat: "#2a2320",
      books: ["#7d3b2a", "#5c6140", "#a37c3f", "#4b3a4f"], shirts: ["#4d5a4c", "#54402f", "#5c3f45"] },
  };
  function era() {
    const y = year();
    return y < 1900 ? "old" : y < 1980 ? "mid" : "modern";
  }

  // The same expression rule the Co-Workers list uses.
  const mood = rel => rel < 25 ? "sad" : rel < 40 ? "angry" : "happy";
  // Drawn without the random sunglasses and party hats people may wear elsewhere. npcFace picks accessories
  // synchronously, so the rolls are only held for the call and the person is left as they were.
  function face(person, rel = 70) {
    const look = person.look;
    const { accRoll, hatRoll } = look;
    const held = look !== state.look;
    if (held) { look.accRoll = 0.99; look.hatRoll = 1; }
    try { return npcFace(look, person.g, person.age, mood(rel), "cr-face"); }
    catch { return document.createElement("canvas"); }
    finally {
      if (held) {
        if (accRoll == null) { delete look.accRoll; delete look.hatRoll; }
        else { look.accRoll = accRoll; look.hatRoll = hatRoll; }
      }
    }
  }
  // Country packs give a new person a local name shortly after they first appear. Run redraw() if that happened.
  function whenNamed(people, root, redraw) {
    const names = () => people.map(p => p.first + " " + p.last).join();
    const before = names();
    setTimeout(() => { if (root.isConnected && names() !== before) redraw(); }, 1000);
  }

  /* ---------- room artwork ----------
   * A room is two drawings with the people between them: "back" (wall and furniture behind them) and "front" (the counter
   * or desks). Theme Studio can replace either one for each era (themes/eras.json -> careerRooms: { old: { officeBack,
   * officeFront, workBack, workFront }, mid, modern }) and downloads these same drawings as templates. */
  const ERAS = { old: "1800s (before 1900)", mid: "1900 to 1979", modern: "1980 and later" };
  const wall = (c, w, h, at) => `<path d="M0 0h${w}v${h}H0z" fill="${c.floor}"/><path d="M0 0h${w}v${h * (at + 2) / 100}H0z" fill="${c.trim}"/><path d="M0 0h${w}v${h * at / 100}H0z" fill="${c.wall}"/>`;
  const ART = {
    office: {
      name: "Employment Office", w: 460, h: 280, floorAt: 81, heads: { who: [164, 48, 140] },
      spots: { "Sign": [10, 10, 180, 36], "Speak to the recruiter": [12, 232, 186, 44] },
      back(c, id) {
        const storage = id === "old"
      ? `<rect x="322" y="62" width="120" height="166" fill="${c.trim}"/><path d="M330 70h104v46H330zM330 124h104v46H330zM330 178h104v46H330z" fill="${c.cork}"/><path d="M338 116v-34M348 116v-40M358 116v-30M368 116v-38M378 116v-34M392 116v-40M402 116v-30M412 116v-36M338 170v-38M350 170v-32M362 170v-40M374 170v-30M388 170v-38M400 170v-34M414 170v-40M338 224v-32M352 224v-38M364 224v-30M380 224v-40M396 224v-34M410 224v-38" stroke="${c.drawer}" stroke-width="8"/><path d="M380 0v20" stroke="${c.trim}" stroke-width="4"/><circle cx="380" cy="34" r="32" fill="${c.lamp}" opacity=".2"/><path d="M366 20h28l-5 30h-18z" fill="${c.lamp}"/><path d="M362 20h36" stroke="${c.trim}" stroke-width="5"/>`
      : `<rect x="326" y="34" width="112" height="194" fill="${c.trim}"/><path d="M334 62h96M334 96h96M334 130h96M334 164h96M334 198h96" stroke="${c.drawer}" stroke-width="26"/><path d="M372 62h20M372 96h20M372 130h20M372 164h20M372 198h20" stroke="${c.paper}" stroke-width="7"/>`;
        return `${wall(c, 460, 280, 81)}<rect x="22" y="52" width="126" height="130" fill="${c.wood}"/><rect x="30" y="60" width="110" height="114" fill="${c.cork}"/>
      <rect x="38" y="68" width="44" height="34" fill="${c.paper}"/><rect x="90" y="70" width="40" height="46" fill="${c.lamp}"/><rect x="40" y="112" width="42" height="50" fill="${c.sky}"/><rect x="90" y="126" width="42" height="36" fill="${c.paper}"/>
      <path d="M44 78h32M44 88h22M96 82h28M96 92h28M96 102h16M46 124h30M46 134h30M46 144h18M96 138h30M96 148h20" stroke="#37505e" stroke-width="3"/>${storage}`;
      },
      people: (c, { who }) => `<path d="M144 266q0-96 90-96t90 96z" fill="${c.coat}"/><path d="M212 172l22 42 22-42z" fill="${c.paper}"/>${who.g === "m" ? `<path d="M229 180h10l-2 30-3 8-3-8z" fill="${c.accent}"/>` : ""}`,
      front: c => `<path d="M0 228h460v52H0z" fill="${c.wood}"/><path d="M0 228h460v11H0z" fill="${c.counter}"/>`,
    },
    work: {
      name: "Workplace", w: 460, h: 430, floorAt: 70, heads: { boss: [323, 130, 94] },
      // Hotspots: what each part of the picture does when tapped, as [x, y, w, h].
      spots: { door: [8, 118, 90, 184], clock: [94, 28, 74, 92], time: [172, 28, 82, 92], boss: [292, 66, 156, 236],
        team: [96, 190, 196, 166], career: [14, 366, 120, 60], desk: [300, 316, 130, 110] },
      back(c, id) {
        const shelves = [134, 188, 242].map((y, r) => `<rect x="108" y="${y}" width="166" height="46" fill="${c.dark}"/>` +
      Array.from({ length: 15 }, (_, i) => { const h = 28 + ((i * 7 + r * 5) % 13); return `<rect x="${110 + i * 11}" y="${y + 46 - h}" width="9" height="${h}" fill="${c.books[(i * 3 + r) % c.books.length]}"/>`; }).join("")).join("");
        const wallThings = id === "old"
      ? `<path d="M186 0v40" stroke="${c.trim}" stroke-width="5"/><circle cx="186" cy="62" r="46" fill="${c.lamp}" opacity=".18"/><path d="M168 40h36l-6 40h-24z" fill="${c.lamp}"/><path d="M164 40h44" stroke="${c.trim}" stroke-width="6"/>`
      : `<circle cx="130" cy="62" r="29" fill="${c.trim}"/><circle cx="130" cy="62" r="24" fill="#f4f6f7"/><path d="M130 62V45M130 62l11 7" stroke="#1a232c" stroke-width="3" stroke-linecap="round"/><rect x="183" y="34" width="58" height="58" fill="#f4f6f7"/><rect x="183" y="34" width="58" height="15" fill="${c.accent}"/><path d="M191 59h42M191 69h42M191 79h42" stroke="#8d99a5" stroke-width="5" stroke-dasharray="6 6"/>`;
        return `${wall(c, 460, 430, 70)}<rect x="18" y="118" width="70" height="184" fill="${c.trim}"/><rect x="25" y="126" width="56" height="176" fill="${c.wood}"/><rect x="33" y="136" width="40" height="62" fill="${c.sky}"/><circle cx="73" cy="222" r="4" fill="${c.lamp}"/>
      <rect x="102" y="128" width="178" height="174" fill="${c.wood}"/>${shelves}
      <rect x="292" y="66" width="156" height="236" fill="${c.trim}"/><rect x="300" y="74" width="140" height="220" fill="${c.office}"/><path d="M300 90h140M300 104h140M300 118h140" stroke="${c.trim}" stroke-width="3"/>${wallThings}`;
      },
      people: (c, { boss, team }) => `${boss ? `<g transform="translate(370 198) scale(1.5)"><path d="M-30 46q0-32 30-32t30 32v8h-60z" fill="${c.suit}"/><path d="M-8 15l8 18 8-18z" fill="#f4f4f0"/>${boss.g === "f" ? "" : `<path d="M-3 19h6l-1 12-2 4-2-4z" fill="${c.accent}"/>`}</g>` : ""}${seats(team).map(([x, y], i) => `<path transform="translate(${x} ${y + 40})" d="M-28 52q0-36 28-36t28 36v30h-56z" fill="${c.shirts[i]}"/>`).join("")}`,
      front(c, id, computer = id === "modern") {
        const desk = id === "old"
      ? `<path d="M306 392l12-26h44l4 4 4-4h44l12 26z" fill="#efe4c9"/><path d="M366 370v22M326 374h30M323 382h34M376 374h30M376 382h34" stroke="#8a7455" stroke-width="2"/><path d="M410 378l22-52" stroke="#f3ead6" stroke-width="4" stroke-linecap="round"/>`
      : computer
        ? `<rect x="318" y="316" width="92" height="58" fill="#11181f"/><rect x="324" y="322" width="80" height="44" fill="${c.accent}"/><path d="M332 334h44M332 344h58M332 354h32" stroke="#0c3238" stroke-width="4"/><path d="M356 374h16v12h-16z" fill="#11181f"/><path d="M340 386h48v5h-48z" fill="#11181f"/>`
        : `<rect x="336" y="326" width="56" height="34" fill="#f4f4ee"/><path d="M322 350h84l10 40H312z" fill="#23292b"/><path d="M324 366h80M321 376h86" stroke="#d8dcd9" stroke-width="5" stroke-dasharray="5 5"/>`;
        return `<rect x="300" y="258" width="140" height="36" fill="${c.wood}"/><rect x="96" y="312" width="196" height="46" fill="${c.counter}"/><rect x="90" y="304" width="208" height="10" fill="${c.wood}"/>
      <path d="M0 376h460v54H0z" fill="${c.wood}"/><path d="M0 376h460v7H0z" fill="${c.lamp}" opacity=".35"/><path d="M36 366h72l8 30H28z" fill="${c.accent}"/><path d="M46 366h8l-4 30h-9z" fill="${c.trim}"/><path d="M66 376h32M66 384h34" stroke="${c.paper}" stroke-width="3"/>${desk}`;
      },
    },
  };
  // Where up to three co-workers sit: [center x, top of the head].
  const seats = team => team.length === 3 ? [[130, 196], [194, 190], [258, 196]] : team.length === 2 ? [[160, 196], [228, 196]] : team.length ? [[194, 196]] : [];
  const svg = (room, markup, size = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ART[room].w} ${ART[room].h}" ${size} aria-hidden="true">${markup}</svg>`;

  // The example people and tap areas Theme Studio shows over the artwork.
  const SAMPLE = { who: { g: "m" }, boss: { g: "m" }, team: [1, 2, 3] };
  function samplePeople(room, id) {
    const heads = [...Object.values(ART[room].heads), ...(room === "work" ? seats(SAMPLE.team).map(([x, y]) => [x - 33, y, 66]) : [])];
    return ART[room].people(LOOKS[id], SAMPLE) + heads.map(([x, y, w]) => `<ellipse cx="${x + w / 2}" cy="${y + w * .52}" rx="${w * .33}" ry="${w * .42}" fill="#d9b99b" stroke="#4b3a2e" stroke-width="2"/>`).join("");
  }
  const SPOT_NAMES = { door: "Leave", clock: "Hours", time: "Time off", boss: "Boss", team: "Co-workers", career: "Career", desk: "Your desk" };
  // The 1800s room has no clock or calendar.
  const sampleSpots = (room, id) => Object.entries(ART[room].spots).filter(([key]) => id !== "old" || !["clock", "time"].includes(key)).map(([key, [x, y, w, h]]) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#ff3fa4" fill-opacity=".12" stroke="#ff3fa4" stroke-width="2" stroke-dasharray="6 4"/><text x="${x + w / 2}" y="${y + h - 8}" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#fff" stroke="#000" stroke-width="3" paint-order="stroke">${SPOT_NAMES[key] || key}</text>`).join("");

  // One drawing as a standalone SVG: "back", "front", or "guide" (everything, with example people and tap areas).
  function template(room, id, layer, scale = 4) {
    const art = ART[room], c = LOOKS[id];
    const markup = layer === "guide" ? art.back(c, id) + samplePeople(room, id) + art.front(c, id) + sampleSpots(room, id) : art[layer](c, id);
    return svg(room, markup, `width="${art.w * scale}" height="${art.h * scale}"`);
  }

  // urls: { back, front } replace the drawings. A picture that fails to load falls back to the drawing.
  function scene(room, id, urls = {}, people = "", computer) {
    const art = ART[room], c = LOOKS[id];
    const root = document.createElement("div");
    root.className = `cr-scene cr-${room}`;
    root.style.background = `linear-gradient(${c.wall} 0 ${art.floorAt}%, ${c.trim} ${art.floorAt}% ${art.floorAt + 2}%, ${c.floor} ${art.floorAt + 2}%)`;
    if (urls.back) {
      root.classList.add("cr-custom");
      root.style.setProperty("--cr-bg", `url(${JSON.stringify(urls.back)})`);
    }
    if (!urls.front) {
      // The counter and desk run the full width of wide screens.
      const strip = document.createElement("div");
      strip.className = "cr-strip";
      strip.style.background = room === "office" ? `linear-gradient(${c.counter} 0 21%, ${c.wood} 21%)` : c.wood;
      root.append(strip);
    }
    const stage = document.createElement("div");
    stage.className = "cr-stage";
    stage.style.aspectRatio = `${art.w}/${art.h}`;
    root.append(stage);
    const add = (name, markup, url) => {
      const holder = document.createElement("div");
      holder.className = `cr-layer cr-layer-${name}`;
      const draw = () => { holder.innerHTML = svg(room, markup); };
      if (url) {
        const image = document.createElement("img");
        image.alt = "";
        image.onerror = draw;
        image.src = url;
        holder.append(image);
      } else draw();
      stage.append(holder);
    };
    add("back", art.back(c, id), urls.back);
    add("people", people);
    add("front", art.front(c, id, computer), urls.front);
    const box = (node, x, y, w, h) => {
      node.style.left = x / art.w * 100 + "%";
      node.style.top = y / art.h * 100 + "%";
      node.style.width = w / art.w * 100 + "%";
      if (h) node.style.height = h / art.h * 100 + "%";
      stage.append(node);
      return node;
    };
    return { root, stage, box, add };
  }
  function customArt(room, id) {
    const themes = window.EverlifeEraThemes, art = themes?.careerRooms?.[id] || {};
    return { back: themes?.resolveAsset(art[room + "Back"]), front: themes?.resolveAsset(art[room + "Front"]) };
  }

  /* ---------- Employment Office ---------- */

  function recruiter() {
    let r = state.evlRecruiter;
    if (!r?.look || r.country !== state.country || r.hiredAt + state.age - r.since > 66 || state.age < r.since) {
      const g = Math.random() < 0.5 ? "m" : "f";
      const hiredAt = 34 + Math.floor(Math.random() * 16);
      r = state.evlRecruiter = { first: uname(g), last: ulast(), g, hiredAt, since: state.age, country: state.country, look: randomLook(g, hiredAt) };
    }
    const person = { ...r, age: r.hiredAt + state.age - r.since };
    person.name = era() === "old" ? `${person.g === "f" ? "Miss" : "Mr."} ${person.last}` : person.first;
    return person;
  }
  function greeting() {
    if (state.age < 16) return T("You look a little young. Let's see what I have.");
    if (state.job) return T("Back again? Let's see what else is out there.");
    return T({ old: "Next, please. What is your trade?", mid: "Have a seat. What can we find you?", modern: "Next, please. What are you here for?" }[era()]);
  }

  function office({ onRecruiter } = {}) {
    const id = era(), c = LOOKS[id], who = recruiter();
    const { root, box } = scene("office", id, customArt("office", id), ART.office.people(c, { who }));
    const person = face(who);
    person.setAttribute("role", "img");
    person.setAttribute("aria-label", who.name);
    box(person, ...ART.office.heads.who);
    const sign = document.createElement("div");
    sign.className = "cr-sign";
    sign.textContent = T({ old: "Labor Exchange", mid: "Employment Bureau", modern: "Employment Office" }[id]);
    root.append(sign);
    if (onRecruiter) {
      const talk = document.createElement("button");
      talk.type = "button";
      talk.className = "cr-talk";
      talk.textContent = T("Speak to the recruiter");
      talk.onclick = onRecruiter;
      root.append(talk);
    }
    const says = document.createElement("p");
    says.className = "cr-says";
    says.innerHTML = `<b>${esc(who.name)}:</b> <span>“${esc(greeting())}”</span>`;
    const wrap = document.createElement("div");
    wrap.className = "cr-wrap ah-vars";
    wrap.append(root, says);
    whenNamed([state.evlRecruiter], wrap, () => { says.querySelector("b").textContent = recruiter().name + ":"; });
    return wrap;
  }

  /* ---------- rooms for jobs ---------- */

  // The shared room: boss's office, shelves, co-workers, your desk.
  function regularRoom({ job, old, stress, computer }) {
    const id = era(), c = LOOKS[id];
    const team = (job.coworkers || []).slice(0, 3), boss = job.boss;
    const { root, box, add } = scene("work", id, customArt("work", id), ART.work.people(c, { boss, team }), computer);
    const papers = Array.from({ length: old ? 2 : Math.max(1, Math.round(stress / 8)) }, (_, i) =>
      `<rect x="${160 + (i * 5) % 11}" y="${384 - i * 9}" width="86" height="9" fill="${i % 4 === 3 ? c.lamp : c.paper}" stroke="#7c8288"/>`).join("");
    add("papers", papers);
    if (boss) box(face(boss, boss.rel), ...ART.work.heads.boss);
    seats(team).forEach(([x, y], i) => box(face(team[i], team[i].rel), x - 33, y, 66));
    // Heavy stress dims the room.
    if (!old && stress > 60) root.style.setProperty("--cr-dim", String(1 - (stress - 60) / 130));
    return { root, box, spots: ART.work.spots };
  }

  const ROOMS = { office: regularRoom };
  // career-life.js already knows which jobs are regular: a hired job with a ladder, not military and not a special career.
  const roomFor = job => job && window.FL_CAREER?.manages(job) ? "office" : null;

  window.EverLifeRooms = { ROOMS, roomFor, office, era, year, face, whenNamed,
    art: { ERAS, ART, scene, svg, template, samplePeople, sampleSpots } };
})();
