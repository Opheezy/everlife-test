// Headless check of the Assets Home + Estate Map against a stubbed game (needs Playwright).
// Run from the repo root: node unsorted/dev/assets_home_test.cjs   (starts its own static server)
// Screenshots go to the OS temp folder (assets-home-*.png). Missing-image console errors are expected.
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path"), os = require("os");
const ROOT = path.resolve(__dirname, "../..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
const out = n => path.join(os.tmpdir(), "assets-home-" + n + ".png");
let fails = 0;
const check = (name, ok, extra = "") => { if (!ok) fails++; console.log((ok ? "ok   " : "FAIL ") + name + (extra ? " · " + extra : "")); };

server.listen(0, async () => {
  const url = `http://localhost:${server.address().port}/unsorted/dev/assets-home-harness.html`;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 412, height: 860 } });
  const errs = [];
  p.on("pageerror", e => errs.push(e.message));
  await p.goto(url);
  await p.waitForTimeout(400);
  await p.click("#tab"); await p.waitForTimeout(700);
  await p.screenshot({ path: out("01-luxury") });
  check("home view built", await p.locator(".ah-root").count() === 1);
  check("tier luxury for a mansion you live in", await p.getAttribute(".ah-root", "data-tier") === "luxury");
  const stray = await p.evaluate(() => [...sList.children].filter(c => !c.classList.contains("ah-root")).length);
  check("no stray rows beside the scene", stray === 0);
  const rooms = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll(".ah-drawer")].map(d => [d.dataset.room, [...d.children].map(c => c.querySelector("b")?.textContent)])));
  console.log("     rooms:", JSON.stringify(rooms));
  check("bank in study", rooms.study?.includes("Bank"));
  check("zoo (content pack, inserted after #assetPay) on the terrace", rooms.terrace?.includes("Zoo"));
  check("metals in vault", rooms.vault?.includes("Metals & Minerals"));
  check("filmography in gallery", rooms.gallery?.includes("Filmography"));
  check("garage row in garage", rooms.garage?.includes("Garage"));
  check("late async row sorted (island on terrace)", rooms.terrace?.includes("Private Island"));
  check("go shopping kept", await p.locator(".ah-cta #goShop").count() === 1);
  check("theme art applied", (await p.evaluate(() => getComputedStyle(document.querySelector(".ah-scene")).backgroundImage)).includes("placeholder-home-luxury"));
  // open a room and a row
  await p.click('.ah-room[data-room="study"]'); await p.waitForTimeout(250);
  await p.screenshot({ path: out("02-study-drawer") });
  await p.click('.ah-sheet .row:has-text("Bank")'); await p.waitForTimeout(150);
  check("row opens its screen", (await p.textContent("#sTitle")) === "OPEN Bank");
  await p.click("#sBack"); await p.waitForTimeout(500);
  check("back returns to home view", await p.locator(".ah-root").count() === 1);
  // map
  await p.click('.ah-tabs [data-view="map"]'); await p.waitForTimeout(2200);
  await p.screenshot({ path: out("03-map-city") });
  const pins = await p.locator(".ah-pin").count();
  check("map pins (3 properties + 4 estate rows)", pins === 7, pins + " pins");
  check("new roads animate the first time", await p.locator(".ah-road.own.fresh").count() === 6);
  await p.click('.ah-pin:has-text("Downtown Condo")'); await p.waitForTimeout(200);
  check("property card shows rent", (await p.textContent(".ah-card")).includes("3,100"));
  await p.click(".ah-card-go"); await p.waitForTimeout(150);
  check("manage opens property screen", (await p.textContent("#sTitle")) === "PROPERTY Downtown Condo");
  await p.click("#sBack"); await p.waitForTimeout(500);
  await p.click('.ah-tabs [data-view="map"]'); await p.waitForTimeout(400);
  check("roads seen before do not animate again", await p.locator(".ah-road.own.fresh").count() === 0);
  await p.click('[data-zoom="out"]'); await p.click('[data-zoom="out"]'); await p.waitForTimeout(200);
  await p.screenshot({ path: out("04-map-zoomed-out") });
  await p.click('[data-zoom="fit"]');
  const roads = await p.locator(".ah-road.own").count();
  check("a road to every owned place (2 other properties + 4 estate rows)", roads === 6, roads + " roads");
  check("city drawn in code (no map artwork)", await p.locator("svg.ah-city .ah-bld").count() > 10);
  // list mode
  await p.click('.ah-tabs [data-view="home"]'); await p.waitForTimeout(200);
  await p.click('.ah-tabs [data-view="list"]'); await p.waitForTimeout(300);
  check("list mode shows original rows incl. content pack", await p.locator("#sList > .row[data-soon='Zoo']").count() === 1);
  check("list has toggle back", await p.locator(".evl-assets-toggle").count() === 1);
  await p.click(".evl-assets-toggle"); await p.waitForTimeout(500);
  check("toggle back to home", await p.locator(".ah-root").count() === 1);
  // tiers
  const tier = async (fn) => { await p.evaluate(fn); await p.evaluate(() => window.openAssets()); await p.waitForTimeout(400); return p.getAttribute(".ah-root", "data-tier"); };
  check("rented-out only, no live home → parents", await tier(() => { state.props.forEach(x => x.ll.mode = "rent"); }) === "parents");
  await p.screenshot({ path: out("05-parents") });
  check("ordinary home → home", await tier(() => { state.props = [{ sprite: "home-03", name: "Starter House", price: 200000, cond: 80, ll: { mode: "live" } }]; }) === "home");
  await p.screenshot({ path: out("06-home") });
  check("teen → parents", await tier(() => { state.age = 15; }) === "parents");
  check("homeless → homeless", await tier(() => { state.age = 30; state.homeless = true; }) === "homeless");
  await p.screenshot({ path: out("07-homeless") });
  // era switch
  await p.evaluate(() => { state.homeless = false; state.birthYear = 1840; state.age = 30; window.EverlifeEraThemes.selectYear(1870); window.openAssets(); });
  await p.waitForTimeout(500);
  check("1800s desk art", (await p.getAttribute(".ah-desk", "src") || "").includes("desk-1800s"));
  await p.screenshot({ path: out("08-victorian-home") });
  await p.setViewportSize({ width: 1280, height: 800 }); await p.evaluate(() => document.getElementById("ph").classList.add("wide"));
  await p.waitForTimeout(300); await p.screenshot({ path: out("09-desktop") });
  check("no page errors", !errs.length, errs.join(" | "));
  await b.close(); server.close();
  console.log(fails ? `${fails} FAIL` : "TODO OK");
  process.exit(fails ? 1 : 0);
});
