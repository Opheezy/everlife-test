const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = process.argv[2] || path.resolve(__dirname, '../..');
const address = 'http://127.0.0.1:18910';
const browserPath = process.env.EVL_BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'nabloo-brand-test-'));
const options = { windowsHide: true, stdio: 'ignore' };
const server = spawn(process.execPath, [path.join(root, 'nabloo-local-server.cjs')], {
  ...options, env: { ...process.env, NABLOO_NO_OPEN: '1' },
});
let browser, ws;

async function until(probe, message) {
  for (let attempt = 0; attempt < 90; attempt++) {
    const result = await probe().catch(() => null);
    if (result) return result;
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  throw Error(message);
}

async function main() {
  await until(async () => (await fetch(address)).ok, 'Local server did not start');
  browser = spawn(browserPath, [
    '--headless', '--disable-gpu', '--disable-background-networking',
    '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1',
    '--remote-debugging-port=0', '--user-data-dir=' + profile, address + '/game.html',
  ], options);
  const debugPort = await until(async () => fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').trim().split('\n')[0], 'Browser debugger did not start');
  const debug = 'http://127.0.0.1:' + debugPort;
  const page = await until(async () => (await (await fetch(debug + '/json/list')).json())
    .find(tab => tab.type === 'page' && tab.url.startsWith(address)), 'Browser page unavailable');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  const pending = new Map();
  let id = 0;
  ws.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    pending.get(message.id)?.(message.result);
    pending.delete(message.id);
  };
  async function evaluate(expression) {
    const response = await new Promise(resolve => {
      pending.set(++id, resolve);
      ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, returnByValue: true, awaitPromise: true } }));
    });
    if (response?.exceptionDetails) throw Error(response.exceptionDetails.exception?.description || response.exceptionDetails.text);
    return response?.result?.value;
  }
  await until(() => evaluate('document.readyState !== "loading" && document.querySelector("#evlDevicePicker")?.open && !!window.SETTINGS_UI && typeof openThemes === "function"'), 'Startup controls are unavailable');
  const cdp = (method, params = {}) => new Promise(resolve => {
    pending.set(++id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });
  const errors = [];
  const onMessage = ws.onmessage;
  ws.onmessage = event => {
    const message = JSON.parse(event.data);
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
    onMessage(event);
  };
  await cdp('Runtime.enable');
  const size = process.env.EVL_DASHBOARD_SIZE || 'desktop';
  const [width, height, device] = {
    desktop: [1600, 900, 'pc'], tablet: [850, 1050, 'pc'],
    mobile: [390, 844, 'mobile'], compact: [320, 568, 'mobile'], landscape: [844,390,'mobile'],
  }[size];
  await cdp('Emulation.setDeviceMetricsOverride', {width,height,deviceScaleFactor:1,mobile:device === 'mobile'});
  await evaluate(`(() => {
    document.querySelector('[data-device="${device}"]').click();
    lifeLive = true;
    window.blTabInactive = false;
    Object.assign(state, {lifeId:'dashboard-test', age:31, birthYear:1995, era:null, country:'us', city:'Boston', dead:false, prison:null, job:null, school:null});
    document.querySelector('.phone').classList.remove('picking','bl-locked','tut-on');
    document.querySelectorAll('#picker, #splash, .ll-fl, .notice-wrap, #tut').forEach(el => el.remove());
    openThemes();
    sList.querySelector('[data-style="freelife-dark"]').click();
    eraTheme();
    window.menuFrame = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    window.menuClick = async selector => {
      const target = document.querySelector(selector);
      if (!target) throw Error('Missing ' + selector + ' in ' + sTitle.textContent);
      target.click();
      await menuFrame();
    };
    window.menuSnapshot = () => {
      const visible = el => getComputedStyle(el).display !== 'none';
      const rows = [...sList.querySelectorAll(':scope > .row')];
      const layout = screen.dataset.evlLayout || 'original';
      return {title:sTitle.textContent, layout, rows:rows.length, visible:rows.filter(visible).length,
        cards:sList.querySelectorAll(':scope > [data-evl-card]').length,
        scroll:sList.scrollTop, horizontalOverflow:sList.scrollWidth > sList.clientWidth + 2,
        columns:getComputedStyle(sList).gridTemplateColumns,
        theme:getComputedStyle(screen).backgroundColor,
        back:sBack.getAttribute('aria-label')};
    };
  })()`);
  const assets = await evaluate(`(async () => {
    await menuClick('.tab[data-tab="Assets"]');
    const root = menuSnapshot();
    const headers = [...sList.querySelectorAll(':scope > .sec')].map(header => ({
      text: header.textContent, column: getComputedStyle(header).gridColumn,
      background: getComputedStyle(header).backgroundImage,
      display: getComputedStyle(header).display,
    }));
    await menuClick('#assetSocial');
    const social = menuSnapshot();
    const singlePanel = screen.querySelectorAll(':scope > .s-list').length === 1;
    await menuClick('#sBack');
    return {root, headers, social, returnTo:menuSnapshot(),
      singlePanel, noDupes:sList.querySelectorAll('#assetSocial').length === 1};
  })()`);
  assert.equal(assets.root.title, 'ASSETS');
  assert.equal(assets.root.layout, 'cards');
  assert.equal(assets.root.back, 'Close');
  assert.ok(assets.root.cards >= 5 && assets.singlePanel && assets.noDupes);
  assert.notEqual(assets.root.columns, 'none');
  assert.equal(assets.social.title, 'SOCIAL MEDIA');
  assert.equal(assets.returnTo.title, 'ASSETS');
  assert.equal(assets.root.horizontalOverflow, false);
  assert.equal(assets.root.visible, assets.root.rows);
  assert.equal(assets.social.layout, 'cards');
  assert.ok(assets.headers.length >= 2);
  assert.ok(assets.headers.every(header => header.column === '1 / -1' && header.display !== 'none' && header.background === 'none'));
  if (device === 'mobile') assert.equal(assets.root.columns.split(' ').length, size === 'compact' ? 1 : 2);
  if (process.env.EVL_DASHBOARD_SCREENSHOTS && (size === 'desktop' || size === 'mobile')) {
    await new Promise(resolve => setTimeout(resolve, 400));
    const shot = await cdp('Page.captureScreenshot', {format:'png'});
    fs.writeFileSync(path.join(process.env.EVL_DASHBOARD_SCREENSHOTS, 'dashboard-' + size + '.png'), Buffer.from(shot.data, 'base64'));
  }
  if (device === 'mobile') {
    await evaluate('document.getElementById("assetSocial").scrollIntoView({block:"center"})');
    await new Promise(resolve => setTimeout(resolve, 350));
    const {root} = await cdp('DOM.getDocument', {depth:0});
    const {nodeId} = await cdp('DOM.querySelector', {nodeId:root.nodeId, selector:'#assetSocial'});
    const {quads:[quad]} = await cdp('DOM.getContentQuads', {nodeId});
    const point = {x:(quad[0] + quad[4]) / 2, y:(quad[1] + quad[5]) / 2};
    await cdp('Input.dispatchTouchEvent', {type:'touchStart', touchPoints:[point]});
    await cdp('Input.dispatchTouchEvent', {type:'touchEnd', touchPoints:[]});
    await until(() => evaluate('sTitle.textContent === "SOCIAL MEDIA"'), 'The touch card did not activate');
    await evaluate('menuClick("#sBack")');
  }
  const fit = await evaluate(`(async () => {
    const longText = 'LongLocalizedNameWithoutAnySpaces'.repeat(3);
    sTitle.textContent = 'More information about ' + longText;
    const label = document.createElement('div');
    label.className = 'sec';
    label.textContent = 'Category  ·  ' + longText;
    const card = document.createElement('div');
    card.className = 'row jl';
    card.innerHTML = '<img src="emoji/1f4bc.png" alt=""><div class="t"><b>Job <em>' + longText +
      '</em></b><span>Salary and benefits ' + longText + '</span><div class="rel">Progress ' +
      longText + ' <i><u style="width:65%"></u></i></div></div><img class="seal" src="emoji/1f3e6.png" alt="">';
    sList.append(label, card);
    await menuFrame();
    const escaped = (element, bounds) => {
      const box = bounds.getClientRects()[0];
      if (!box) return 'hidden';
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (!node.textContent.trim()) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const rect of range.getClientRects()) {
          if (rect.left < box.left - 3 || rect.right > box.right + 3 ||
              rect.top < box.top - 3 || rect.bottom > box.bottom + 3) return node.textContent;
        }
      }
      return '';
    };
    return {header:escaped(sTitle, sTitle.parentElement), section:escaped(label, label),
      card:escaped(card.querySelector('.t'), card), overflow:menuSnapshot().horizontalOverflow};
  })()`);
  assert.deepEqual(fit, {header:'', section:'', card:'', overflow:false});
  const occupation = await evaluate(`(async () => {
    await menuClick('.tab[data-tab="Occupation"]');
    const root = menuSnapshot();
    const employer = sList.querySelector('[data-go="employers"]');
    employer.focus();
    employer.dispatchEvent(new KeyboardEvent('keydown', {key:'Enter', bubbles:true, cancelable:true}));
    await menuFrame();
    const list = menuSnapshot();
    await menuClick('[data-emp]');
    return {root, list, next:menuSnapshot()};
  })()`);
  assert.equal(occupation.root.title, 'OCCUPATION');
  assert.match(occupation.list.title, /EMPLOYERS/);
  assert.ok(occupation.list.cards > 0);
  assert.notEqual(occupation.next.title, occupation.list.title);
  const back = await evaluate(`(async () => {
    const snapshots = [];
    for (let i = 0; i < 3; i++) {
      sBack.focus();
      sBack.dispatchEvent(new KeyboardEvent('keydown', {key:' ', bubbles:true, cancelable:true}));
      await menuFrame();
      snapshots.push({title:sTitle.textContent, open:screen.classList.contains('open')});
    }
    return snapshots;
  })()`);
  assert.match(back[0].title, /EMPLOYERS/);
  assert.equal(back[1].title, 'OCCUPATION');
  assert.equal(back[2].open, false);
  const extra = await evaluate(`(async () => {
    await menuClick('.tab[data-tab="Activities"]');
    const activities = menuSnapshot();
    const surrender = sList.lastElementChild?.id;
    state.age = 5;
    openActivities();
    await menuFrame();
    const locked = sList.querySelector('[data-act].dis');
    const lockedBefore = sTitle.textContent;
    locked?.click();
    await menuFrame();
    const stayedLocked = Boolean(locked && sTitle.textContent === lockedBefore && !locked.hasAttribute('data-evl-keyboard'));
    openMainMenu();
    await menuFrame();
    await menuClick('[data-mm="settings"]');
    const settings = menuSnapshot();
    const doctor = await (async () => {
      openActivities();
      await menuFrame();
      const card = sList.querySelector('[data-act="doctor"]');
      sList.scrollTop = 120;
      await menuFrame();
      const scrolled = sList.scrollTop;
      card.click();
      await menuFrame();
      const title = menuSnapshot().title;
      await menuClick('#sBack');
      return {title, scrolled, restored:sList.scrollTop};
    })();
    applyTheme('bitlife');
    window.FL_CUSTOM.cities();
    await menuFrame();
    const form = menuSnapshot();
    const input = sList.querySelector('#cu-city');
    const visible = Boolean(input?.getClientRects().length);
    if (input) input.value = 'Dashboard test';
    return {activities,surrender,stayedLocked,settings,doctor,form,visible};
  })()`);
  assert.equal(extra.activities.title, 'ACTIVITIES');
  assert.equal(extra.surrender, 'actSurrender');
  assert.ok(extra.stayedLocked);
  assert.equal(extra.settings.title, 'SETTINGS');
  assert.ok(extra.settings.cards > 0);
  assert.notEqual(extra.doctor.title, 'ACTIVITIES');
  assert.equal(extra.doctor.restored, extra.doctor.scrolled);
  if (device === 'mobile') assert.ok(extra.doctor.scrolled > 0);
  assert.equal(extra.form.title, 'CUSTOM CITIES');
  assert.equal(extra.form.layout, 'original');
  assert.ok(extra.visible);
  const variants = await evaluate(`(async () => {
    applyTheme('freelife-dark');
    state.era = '1800s';
    state.birthYear = 1850;
    eraTheme();
    openAssets();
    await menuFrame();
    const historical = {asset:menuSnapshot(), payment:!!sList.querySelector('#assetPay'),
      banner:getComputedStyle(document.querySelector('.topbar')).backgroundImage};
    state.era = null;
    state.birthYear = 2000;
    eraTheme();
    applyTheme('christmas-dark');
    openAssets();
    await menuFrame();
    const seasonal = {asset:menuSnapshot(), payment:!!sList.querySelector('#assetPay'),
      banner:getComputedStyle(document.querySelector('.topbar')).backgroundImage};
    return {historical,seasonal};
  })()`);
  assert.equal(variants.historical.asset.title, 'ASSETS');
  assert.equal(variants.historical.payment, false);
  assert.match(variants.historical.banner, /banner-1800/);
  assert.ok(variants.seasonal.asset.cards > 0 && variants.seasonal.payment);
  assert.match(variants.seasonal.banner, /christmas/);
  const withDashboard = errors.splice(0);
  await cdp('Network.enable');
  await cdp('Network.setBlockedURLs', {urls:['*everlife-menu-dashboard.js*','*everlife-menu-dashboard.css*']});
  await cdp('Page.reload');
  await until(() => evaluate('document.querySelector("#evlDevicePicker")?.open && !!window.SETTINGS_UI && !document.querySelector("#screen")?.hasAttribute("data-evl-layout")'), 'Baseline page did not load');
  assert.deepEqual(withDashboard.sort(), errors.sort());
  console.log('PASS', size, 'sectioned grids, nested menus, scroll restoration, keyboard, age locks, forms, and runtime baseline');

}

function cleanup() {
  ws?.close();
  browser?.kill();
  server.kill();
}

const deadline = setTimeout(() => { cleanup(); console.error('Browser test timed out'); process.exit(1); }, 45000);
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => { clearTimeout(deadline); cleanup(); });








