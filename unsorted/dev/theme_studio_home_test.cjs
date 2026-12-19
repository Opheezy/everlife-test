// Headless check of Theme Studio's Assets Home editor (needs Playwright). Run from the repo root:
// node unsorted/dev/theme_studio_home_test.cjs   (serves the repo on localhost, as START GAME.cmd does)
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path"), os = require("os");
const ROOT = path.resolve(__dirname, "../..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".jpg": "image/jpeg" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
let fails = 0;
const check = (name, ok, extra = "") => { if (!ok) fails++; console.log((ok ? "ok   " : "FAIL ") + name + (extra ? " · " + extra : "")); };
const shot = n => path.join(os.tmpdir(), "studio-home-" + n + ".png");
server.listen(0, async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1500, height: 1100 } });
  const errs = [];
  p.on("pageerror", e => errs.push(e.message));
  await p.goto(`http://localhost:${server.address().port}/theme-studio/index.html`);
  await p.waitForSelector("#studio:not([hidden])", { timeout: 15000 });
  await p.click("#open-home-preview"); await p.waitForTimeout(400);
  check("house preview shown, game iframe hidden", await p.isVisible("#home-editor") && !(await p.isVisible("#preview")));
  check("scene rendered with rooms", await p.locator("#home-editor .ah-room").count() === 5);
  check("placeholder layout art used", (await p.evaluate(() => getComputedStyle(document.querySelector("#home-editor .ah-scene")).backgroundImage)).includes("placeholder-home-home"));
  await p.screenshot({ path: shot("01-open") });
  // click the desk object -> its slot opens next to the preview
  await p.click("#home-editor .ah-desk"); await p.waitForTimeout(200);
  check("desk click selects the Desk room", (await p.textContent("#home-selection h3")) === "Desk");
  check("desk artwork slot offered first", (await p.locator("#home-selection .slot label").first().textContent()).startsWith("Desk object"));
  // upload new desk art in the panel -> preview updates at once
  await p.locator("#home-selection .slot input[type=file]").first().setInputFiles("/tmp/test-desk.png"); await p.waitForTimeout(600);
  const deskSrc = await p.getAttribute("#home-editor .ah-desk", "src");
  check("uploaded art shows in the preview immediately", deskSrc.startsWith("blob:"), deskSrc.slice(0, 40));
  check("uploaded art saved on the theme", await p.evaluate(() => !!document.querySelector("#assets-home-slots").textContent.includes("test-desk")));
  // move a room in edit mode
  await p.check("#home-edit"); await p.waitForTimeout(150);
  const room = p.locator('#home-editor .ah-room[data-room="safe"]');
  const bb = await room.boundingBox();
  await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down();
  await p.mouse.move(bb.x + bb.width / 2 - 40, bb.y + bb.height / 2 + 60, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(200);
  const rect = await p.evaluate(() => [...document.querySelectorAll("#home-selection .he-rect input")].map(i => +i.value));
  check("dragging moves the room (rect changed)", rect.length === 4 && (rect[0] !== 510 || rect[1] !== 180), JSON.stringify(rect));
  // resize with handle
  const h = await p.locator('#home-editor .ah-room[data-room="safe"] .he-handle').boundingBox();
  await p.mouse.move(h.x + 5, h.y + 5); await p.mouse.down(); await p.mouse.move(h.x - 30, h.y - 30, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(200);
  const rect2 = await p.evaluate(() => [...document.querySelectorAll("#home-selection .he-rect input")].map(i => +i.value));
  check("corner handle resizes the room", rect2[2] < rect[2] && rect2[3] < rect[3], JSON.stringify(rect2));
  await p.screenshot({ path: shot("02-edit") });
  // tiers
  await p.selectOption("#home-tier", "luxury"); await p.waitForTimeout(250);
  check("luxury layout has 6 rooms", await p.locator("#home-editor .ah-room").count() === 6);
  await p.selectOption("#home-tier", "parents"); await p.waitForTimeout(250);
  await p.screenshot({ path: shot("03-parents") });
  // saving validates the new room data
  await p.click("#save"); await p.waitForTimeout(400);
  check("draft with moved rooms passes validation", (await p.textContent("#status")).includes("Draft saved"), await p.textContent("#status"));
  // back to the game preview
  await p.selectOption("#preview-mode", "game"); await p.waitForTimeout(300);
  check("game preview back", await p.isVisible("#preview") && !(await p.isVisible("#home-editor")));
  check("no page errors", !errs.length, errs.join(" | "));
  await b.close(); server.close();
  console.log(fails ? `${fails} FAIL` : "TODO OK");
  process.exit(fails ? 1 : 0);
});
