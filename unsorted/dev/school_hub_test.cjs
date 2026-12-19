// Headless check of the School screen redesign against a stubbed game (needs Playwright).
// Run from the repo root: node unsorted/dev/school_hub_test.cjs   (starts its own static server)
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
const out = n => path.join(os.tmpdir(), "school-hub-" + n + ".png");
let fails = 0;
const check = (name, ok, extra = "") => { if (!ok) fails++; console.log((ok ? "ok   " : "FAIL ") + name + (extra ? " · " + extra : "")); };
const groups = p => p.evaluate(() => Object.fromEntries([...document.querySelectorAll(".sc-group")].map(g => [g.dataset.group, [...g.querySelectorAll(".sc-grid > *")].map(r => r.querySelector("b").textContent)])));
server.listen(0, async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 412, height: 900 } });
  const errs = [];
  p.on("pageerror", e => errs.push(e.message));
  await p.goto(`http://localhost:${server.address().port}/unsorted/dev/school-hub-harness.html`);
  const open = async i => { await p.evaluate(i => { screen.classList.remove("open"); setStage(i); window.openSchool(); }, i); await p.waitForTimeout(150); };

  // Stage 0: elementary
  await open(0);
  await p.screenshot({ path: out("0-elementary"), fullPage: true });
  check("root built", await p.locator(".sc-root").count() === 1);
  check("no stray rows", await p.evaluate(() => [...sList.children].every(c => c.classList.contains("sc-root"))));
  check("id shows level + school", (await p.textContent(".sc-id-front")).includes("Elementary School") && (await p.textContent(".sc-id-front")).includes("Maple Elementary"));
  check("years left from core yearsLeft()", (await p.textContent(".sc-id-head em")) === "3 years left");
  check("track: Elementary is now", await p.$eval(".sc-stop.now small", e => e.textContent) === "Elementary");
  let g = await groups(p);
  console.log("     elementary:", JSON.stringify(g));
  check("single-item future merged into after school", !g.future && g.social?.includes("Special Careers"));
  check("drop out last in trouble", g.trouble?.at(-1) === "Drop Out");
  check("drop out warning style", await p.locator('.sc-warn[data-s="drop"]').count() === 1);
  check("groups are 2-column grids", await p.$eval('.sc-group[data-group="study"] .sc-grid', g => getComputedStyle(g).gridTemplateColumns.split(" ").length === 2));
  check("odd trouble group: drop out pairs with skip", await p.evaluate(() => { const d = document.querySelector('[data-s="drop"]'), k = document.querySelector('[data-s="skip"]'); return d.classList.contains("sc-half") && Math.abs(d.getBoundingClientRect().top - k.getBoundingClientRect().top) < 2; }));
  check("info row hidden but kept", await p.locator('.sc-bin [data-s="info"]').count() === 1);

  // Stage 1: middle, low grades -> study tip
  await open(1);
  g = await groups(p);
  console.log("     middle:", JSON.stringify(g));
  check("tip suggests study (grades 31)", (await p.textContent(".sc-tip")).includes("study harder"));
  check("cliques in social", g.social?.includes("Cliques"));
  await p.click(".sc-tip");
  check("tip clicks the Study row", await p.evaluate(() => log.at(-1)) === "S:study");

  // Stage 2: high school
  await open(2);
  await p.screenshot({ path: out("2-high"), fullPage: true });
  g = await groups(p);
  console.log("     high:", JSON.stringify(g));
  check("future group has jobs + special careers", g.future?.includes("Part-Time Jobs") && g.future?.includes("Special Careers") && g.future?.includes("Freelance Gigs"));
  check("myclub in social", g.social?.includes("Chess"));
  check("tip suggests cliques (popularity 22)", (await p.textContent(".sc-tip")).toLowerCase().includes("clique"));
  check("track: High is now, 2 done", await p.$eval(".sc-stop.now small", e => e.textContent) === "High" && await p.locator(".sc-stop.done").count() === 2);
  await p.click(".sc-id");
  await p.waitForTimeout(500);
  check("id flips", await p.locator(".sc-id.flipped").count() === 1);
  await p.screenshot({ path: out("2-high-flipped") });
  check("record lists type", (await p.textContent(".sc-id-back")).includes("Private"));
  await p.click(".sc-record");
  check("full record opens original pop-up", await p.evaluate(() => log.at(-1)) === "CARD");
  await open(2);
  check("rebuild resets the flip", await p.locator(".sc-id.flipped").count() === 0);
  await p.click('[data-s="drop"]');
  check("drop out keeps its handler", await p.evaluate(() => log.at(-1)) === "S:drop");
  await open(2);
  await p.click("#kaRow");
  check("special careers keeps its handler", await p.evaluate(() => log.at(-1)) === "SPECIAL CAREERS");

  // Stage 3: university via openSchool -> openCollege
  await open(3);
  await p.screenshot({ path: out("3-university"), fullPage: true });
  g = await groups(p);
  console.log("     university:", JSON.stringify(g));
  check("one root after redirect", await p.locator(".sc-root").count() === 1);
  check("stress bar shown", (await p.textContent(".sc-id-front")).includes("Stress"));
  check("major shown", (await p.textContent(".sc-id-front")).includes("Biology"));
  check("college years left", (await p.textContent(".sc-id-head em")) === "3 years left");
  check("campus life (content pack) in social", g.social?.includes("Campus Life"));
  check("schedule + golden in study", g.study?.includes("Schedule") && g.study?.includes("Golden Diploma"));
  check("tip suggests nurse (stress 74)", (await p.textContent(".sc-tip")).toLowerCase().includes("nurse"));
  check("track: College is now", await p.$eval(".sc-stop.now small", e => e.textContent) === "College");
  await p.click('[data-cs="study"]');
  check("college row keeps handler", await p.evaluate(() => log.at(-1)) === "C:study");
  check("leaving tears down", await p.evaluate(() => !sList.hasAttribute("data-evl-school-hub") && !sList.hasAttribute("data-evl-keep-list")));

  // late row from another mod
  await open(2);
  await p.evaluate(() => sList.insertAdjacentHTML("beforeend", '<div class="row" id="lateRow"><div class="t"><b>Bully Report</b><span>x</span></div></div>'));
  await p.waitForTimeout(50);
  check("even trouble group: drop out full width", await p.evaluate(() => { const d = document.querySelector('[data-s="drop"]'); return !d.classList.contains("sc-half") && d.getBoundingClientRect().width > document.querySelector(".sc-grid").getBoundingClientRect().width - 4; }));
  check("late row sorted into trouble, before drop out", await p.evaluate(() => { const r = document.getElementById("lateRow"); return r?.closest('.sc-group')?.dataset.group === "trouble" && r.nextElementSibling?.dataset.s === "drop"; }));

  // narrow phone
  await p.setViewportSize({ width: 340, height: 760 });
  await open(3);
  check("no horizontal overflow at 340px", await p.evaluate(() => document.querySelector(".sc-root").scrollWidth <= sList.clientWidth + 1));
  await p.screenshot({ path: out("4-narrow"), fullPage: true });

  check("no page errors", errs.length === 0, errs.join(" | "));
  console.log(fails ? `FALLAS: ${fails}` : "TODO OK", "· screenshots in", os.tmpdir());
  await b.close(); server.close();
});
