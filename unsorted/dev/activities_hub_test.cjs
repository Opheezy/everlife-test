// Headless check of the Activities Hub + City against a stubbed game (needs Playwright).
// Run from the repo root: node unsorted/dev/activities_hub_test.cjs   (starts its own static server)
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path"), os = require("os");
const ROOT = path.resolve(__dirname, "../..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
const out = n => path.join(os.tmpdir(), "acts-hub-" + n + ".png");
let fails = 0;
const check = (name, ok, extra = "") => { if (!ok) fails++; console.log((ok ? "ok   " : "FAIL ") + name + (extra ? " · " + extra : "")); };
server.listen(0, async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 412, height: 860 } });
  const errs = [];
  p.on("pageerror", e => errs.push(e.message));
  await p.goto(`http://localhost:${server.address().port}/unsorted/dev/activities-hub-harness.html`);
  await p.evaluate(() => localStorage.clear());
  await p.click("#tab"); await p.waitForTimeout(500);
  await p.screenshot({ path: out("01-hub") });
  check("hub built", await p.locator(".ac-root").count() === 1);
  check("no stray rows", await p.evaluate(() => [...sList.children].filter(c => !c.classList.contains("ac-root")).length) === 0);
  const cats = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll(".ac-drawer")].filter(d => d.children.length).map(d => [d.dataset.cat, [...d.children].map(c => c.querySelector("b").textContent)])));
  console.log("     categories:", JSON.stringify(cats));
  check("doctor in health", cats.health?.includes("Doctor"));
  check("vampire + luxury in premium", cats.premium?.includes("Vampire Mode") && cats.premium?.includes("Luxury"));
  check("content-pack Black Market in crime", cats.crime?.includes("Black Market"));
  check("1800s row keeps its own section", cats["extra:1800s Activities"]?.includes("Quilting Bee"));
  const now = await p.$$eval(".ac-card b", els => els.map(e => e.textContent));
  check("right now suggests Doctor (health 28%)", now.includes("Doctor"), JSON.stringify(now));
  check("locked adult activities not suggested", !now.includes("Vacation"));
  check("surrender kept", await p.locator(".ac-cta #actSurrender").count() === 1);
  check("category tiles use the hub icons (act/hub/)", await p.$$eval(".ac-tile img", els => els.length > 0 && els.every(e => /act\/hub\/[a-z]+\.png$/.test(e.getAttribute("src")))));
  check("1800s section uses the history icon", await p.$eval('.ac-tile[data-cat="extra:1800s Activities"] img', e => e.getAttribute("src")) === "act/hub/history.png");
  await p.waitForTimeout(700);
  check("late mod row sorted into More Activities", await p.evaluate(() => !!document.querySelector('.ac-drawer[data-cat="extra:More Activities"] #modRow')));
  // search
  await p.fill(".ac-search input", "cas"); await p.waitForTimeout(150);
  check("search finds Gamble by its subtitle", (await p.textContent(".ac-results")).includes("Gamble"));
  check("locked result shows reason", (await p.textContent(".ac-results")).includes("Unlocks at 18"));
  await p.screenshot({ path: out("02-search") });
  await p.fill(".ac-search input", "doc"); await p.waitForTimeout(100);
  await p.click('.ac-results [data-go="doctor"]'); await p.waitForTimeout(150);
  check("search result opens the activity", (await p.textContent("#sTitle")) === "OPEN Doctor");
  await p.click("#sBack"); await p.waitForTimeout(400);
  check("back returns to hub", await p.locator(".ac-root").count() === 1);
  check("recent remembers Doctor", (await p.textContent(".ac-recent")).includes("Doctor"));
  for (const k of ["mindbody", "rehab", "salon", "love", "pets", "movies", "hunting", "crime", "timemachine"]) await p.evaluate(key => { const r = JSON.parse(localStorage.getItem("evl-acts-recent") || "[]"); r.unshift(key); localStorage.setItem("evl-acts-recent", JSON.stringify(r)); }, k);
  await p.evaluate(() => window.openActivities()); await p.waitForTimeout(400);
  const rec = await p.$eval(".ac-recent", e => ({ h: e.clientHeight, sw: e.scrollWidth, cw: e.clientWidth, wrap: getComputedStyle(e).flexWrap }));
  check("recent is one sideways-scrolling row", rec.wrap === "nowrap" && rec.h < 50 && rec.sw > rec.cw, JSON.stringify(rec));
  await p.hover(".ac-recent"); await p.mouse.wheel(0, 200); await p.waitForTimeout(150);
  check("mouse wheel scrolls recent sideways", await p.$eval(".ac-recent", e => e.scrollLeft > 0));
  await p.screenshot({ path: out("02b-recent-row") });
  check("long recent row does not widen the page", await p.$eval(".ac-root", e => e.scrollWidth <= e.clientWidth + 1 && e.getBoundingClientRect().width <= 412));
  // category drawer + favorite
  await p.click('.ac-tile[data-cat="health"]'); await p.waitForTimeout(250);
  await p.screenshot({ path: out("03-drawer") });
  await p.click('.ac-sheet [data-act="mindbody"] .ac-star'); await p.waitForTimeout(100);
  check("star does not open the activity", (await p.textContent("#sTitle")) === "ACTIVITIES");
  await p.click(".ac-sheet-close");
  check("favorite pinned", (await p.textContent(".ac-favs")).includes("Mind & Body"));
  await p.click('.ac-favs [data-go="mindbody"]'); await p.waitForTimeout(150);
  check("favorite opens the activity", (await p.textContent("#sTitle")) === "OPEN Mind & Body");
  await p.click("#sBack"); await p.waitForTimeout(400);
  // city
  await p.click('.ac-tabs [data-view="city"]'); await p.waitForTimeout(200);
  await p.screenshot({ path: out("04-city") });
  const districts = await p.locator(".ac-district").count();
  check("city has a district per non-empty category", districts === 11, districts + " districts");
  await p.click('.ac-district[data-cat="gambling"]'); await p.waitForTimeout(250);
  check("district opens its drawer", (await p.textContent(".ac-sheet-title")).includes("Casino Strip"));
  await p.screenshot({ path: out("05-city-drawer") });
  check("locked rows show the reason in the drawer", (await p.textContent(".ac-sheet")).includes("Unlocks at 18"));
  await p.click('.ac-sheet .row[data-act="gamble"]'); await p.waitForTimeout(150);
  check("locked row does nothing", (await p.textContent("#sTitle")) === "ACTIVITIES");
  await p.click(".ac-sheet-close");
  await p.evaluate(() => window.openActivities()); await p.waitForTimeout(400);
  check("city view remembered", await p.getAttribute(".ac-root", "data-view") === "city");
  // list mode
  await p.click('.ac-tabs [data-view="list"]'); await p.waitForTimeout(300);
  check("list mode shows original rows incl. pack row", await p.locator("#sList > #bmRow").count() === 1);
  await p.click(".evl-acts-toggle"); await p.waitForTimeout(400);
  check("toggle back to hub", await p.locator(".ac-root").count() === 1);
  // adult: love suggestion, luxury
  await p.evaluate(() => { state.age = 30; state.stats = { Happiness: 80, Health: 90, Smarts: 70, Looks: 80 }; window.openActivities(); }); await p.waitForTimeout(400);
  const now2 = await p.$$eval(".ac-card b", els => els.map(e => e.textContent));
  check("single adult → Love, rich → Luxury", now2.includes("Love") && now2.includes("Luxury"), JSON.stringify(now2));
  await p.setViewportSize({ width: 1280, height: 800 }); await p.evaluate(() => document.getElementById("ph").classList.add("wide"));
  await p.click('.ac-tabs [data-view="hub"]'); await p.waitForTimeout(200); await p.screenshot({ path: out("06-desktop") });
  check("hub stays at two columns on desktop", await p.$eval(".ac-tiles", e => getComputedStyle(e).gridTemplateColumns.split(" ").length) === 2);
  check("no page errors", !errs.length, errs.join(" | "));
  await b.close(); server.close();
  console.log(fails ? `${fails} FAIL` : "TODO OK");
  process.exit(fails ? 1 : 0);
});
