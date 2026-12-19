// Headless check of the relationship web against a stubbed game (needs Playwright). Run: node dev/relationship_web_test.cjs
// Screenshots go to the OS temp folder (relweb-*.png). Missing-image console errors are expected (no game assets).
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 412, height: 860 } });
  const errs = [];
  p.on('pageerror', e => errs.push('pageerror ' + e.message));
  p.on('console', m => m.type() === 'error' && errs.push('console ' + m.text()));
  await p.goto('file://' + require('path').resolve(__dirname, 'relationship-web-harness.html'));
  const S = n => p.screenshot({ path: require('path').join(require('os').tmpdir(), 'relweb-' + n + '.png') });
  await p.click('#tab'); await p.waitForTimeout(600); await S('01-open');
  await p.waitForTimeout(900);
  console.log('lux sim: stray rows in list:', await p.evaluate(() => [...sList.children].filter(c => !c.classList.contains('rw-root')).length),
    'docked:', await p.locator('.rw-extras > *').count(), 'lux exes dup:', await p.locator('[data-exes-v3-entry]').count(),
    'ethnicity labels on faces:', await p.locator('.rw-root [data-hm-eth]').count());
  await p.click('.rw-extras [data-preg]'); console.log('docked row clickable:', await p.evaluate(() => log.includes('preg')));
  await S('01b-docked');
  const box = async id => (await p.locator(`.rw-node[data-id="${id}"] .rw-face`).boundingBox());
  let bb = await box('p0'); await p.mouse.click(bb.x + bb.width/2, bb.y + bb.height/2); await p.waitForTimeout(600); await S('02-select-dad');
  await p.click('.rw-ring [data-act="talk"]'); await p.waitForTimeout(400);
  console.log('screen open after talk:', await p.evaluate(() => screen.classList.contains('open')), 'notice:', await p.locator('.notice-wrap').count());
  await p.click('#nok'); await p.waitForTimeout(700); await S('03-after-talk');
  console.log('reopened web:', await p.locator('.rw-root').count(), 'log:', await p.evaluate(() => log.join(',')));
  // zoom far
  for (let i = 0; i < 8; i++) { await p.mouse.move(206, 430); await p.mouse.wheel(0, 300); await p.waitForTimeout(40); }
  await p.waitForTimeout(300); await S('04-far');
  console.log('far class:', await p.evaluate(() => document.querySelector('.rw-root').className));
  await p.click('[data-tool="center"]'); await p.waitForTimeout(600);
  await p.click('.rw-lens[data-lens="legacy"]'); await p.waitForTimeout(700); await S('05-legacy');
  await p.click('.rw-lens[data-lens="tree"]'); await p.click('[data-tool="center"]'); await p.waitForTimeout(700); await S('06-tree');
  await p.click('.rw-lens[data-lens="neglect"]'); await p.waitForTimeout(300); await S('07-neglect');
  await p.click('.rw-lens[data-lens="health"]');
  // drag pan
  await p.mouse.move(200, 500); await p.mouse.down(); await p.mouse.move(380, 520, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(200); await S('08-panned');
  // friend more -> back
  await p.click('[data-tool="center"]'); await p.waitForTimeout(600);
  bb = await box('fr0'); await p.mouse.click(bb.x + bb.width/2, bb.y + bb.height/2); await p.waitForTimeout(500);
  await p.click('.rw-ring [data-act="open"]'); await p.waitForTimeout(200);
  console.log('nav title:', await p.textContent('#sTitle'), 'keep-list attr after nav:', await p.evaluate(() => sList.hasAttribute('data-evl-keep-list')));
  await p.click('#sBack'); await p.waitForTimeout(500); console.log('back -> web:', await p.locator('.rw-root').count());
  // focus
  await p.click("[data-tool=center]"); await p.waitForTimeout(600); bb = await box("p1"); await p.mouse.click(bb.x + bb.width/2, bb.y + bb.height/2); await p.waitForTimeout(500);
  await p.click('.rw-ring [data-act="focus"]'); await p.waitForTimeout(600); await S('09-focus-mom');
  // list mode
  await p.click('[data-tool="list"]'); await p.waitForTimeout(200); await S('10-list');
  console.log('list toggle present:', await p.locator('.evl-relweb-toggle').count());
  await p.click('#sBack'); await p.click('#tab'); await p.waitForTimeout(200);
  console.log('tab opens list when list mode:', await p.locator('.rw-root').count() === 0);
  await p.click('.evl-relweb-toggle'); await p.waitForTimeout(500); console.log('toggle -> web:', await p.locator('.rw-root').count());
  // spend all
  await p.click('.rw-spendall'); await p.waitForTimeout(300); await p.click('#nok'); await p.waitForTimeout(600);
  console.log('after spend all web:', await p.locator('.rw-root').count());
  // touch pinch emulation skipped; desktop
  await p.setViewportSize({ width: 1280, height: 800 }); await p.evaluate(() => document.getElementById('ph').classList.add('wide'));
  await p.click('[data-tool="center"]'); await p.waitForTimeout(600); await S('11-desktop');
  // era tint
  await p.evaluate(() => { const r = document.querySelector('.rw-root'); r.style.setProperty('--evl-era-base','#211711'); r.style.setProperty('--evl-era-panel','#3d2720'); r.style.setProperty('--evl-era-accent','#883d42'); r.style.setProperty('--evl-era-edge','#b68a52'); r.style.setProperty('--evl-era-ink','#f0e2c4'); });
  await p.waitForTimeout(200); await S('12-victorian-tint');
  console.log('errors:', JSON.stringify(errs), await p.evaluate(() => window.__err || []));
  await b.close();
})();
