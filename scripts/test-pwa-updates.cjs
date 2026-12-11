// Run with Node.js and Playwright installed: node scripts/test-pwa-updates.cjs
// Uses a temporary local HTTP server with real service workers in Chromium.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..');
const day = 86400000;
let release = 1;
const hits = new Map();
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const pathname = url.pathname;
  let file = path.join(root, pathname);
  if (pathname.endsWith('/')) file = path.join(file, 'index.html');
  let type = {'html':'text/html','js':'text/javascript','svg':'image/svg+xml','webmanifest':'application/manifest+json'}[file.split('.').pop()];
  if (pathname.endsWith('/sw.js')) hits.set(pathname, (hits.get(pathname) || 0) + 1);
  try {
    let body = fs.readFileSync(file);
    if (pathname.endsWith('/sw.js')) body = Buffer.concat([body, Buffer.from('\n// Test release ' + release)]);
    res.writeHead(200, {'Content-Type':type || 'application/octet-stream','Cache-Control':'no-store'}).end(body);
  } catch {
    res.writeHead(404).end();
  }
});

async function checkHit(page, route, trigger) {
  const count = hits.get(route) || 0;
  await trigger();
  for (let elapsed = 0; elapsed < 100; elapsed++) {
    if ((hits.get(route) || 0) > count) return;
    await page.waitForTimeout(100);
  }
  assert.fail('No update request for ' + route);
}

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const executablePath = process.env.CHROMIUM_PATH;
  let browser;
  try {
    browser = await chromium.launch(executablePath ? {executablePath} : {});
    for (const scope of ['/', '/dev/']) {
      const route = scope + 'sw.js';
      const historyKey = scope === '/' ? 'mysteryHistory' : 'mysteryHistory-dev';
      const url = 'http://127.0.0.1:' + server.address().port + scope;
      const context = await browser.newContext({viewport:{width:390,height:844},isMobile:true,deviceScaleFactor:2,hasTouch:true});
      await context.addInitScript(({day, scope}) => {
        localStorage.setItem(scope === '/' ? 'mystery-update-prod' : 'mystery-update-dev', String(Date.now()));
        let hidden = false;
        Object.defineProperty(document, 'hidden', {configurable:true,get:() => hidden});
        window.setTestHidden = value => { hidden = value; document.dispatchEvent(new Event('visibilitychange')); };
        const interval = window.setInterval;
        window.setInterval = (callback, delay, ...args) => {
          if (delay === day) window.runDailyFallback = callback;
          return interval(callback, delay, ...args);
        };
      }, {day,scope});
      const page = await context.newPage();
      await page.goto(url);
      await page.waitForFunction(async expected => (await navigator.serviceWorker.ready).scope.endsWith(expected) && !!navigator.serviceWorker.controller, scope);
      await checkHit(page, route, () => page.reload());
      await page.getByRole('button',{name:'Settings'}).click();
      const manual = page.getByRole('button',{name:'Check for updates'});
      await manual.waitFor({state:'visible'});
      await checkHit(page, route, () => manual.click());
      await page.getByRole('status').filter({hasText:'No update found.'}).waitFor();
      await checkHit(page, route, () => page.evaluate(() => {setTestHidden(true); setTestHidden(false);}));
      await page.waitForTimeout(350);
      await checkHit(page, route, () => page.evaluate(() => runDailyFallback()));
      await page.getByRole('button',{name:'Play',exact:false}).filter({hasText:'Play'}).click();
      await page.getByRole('button',{name:'Generate games'}).click();
      const answer = page.getByRole('textbox',{name:'Answer 1',exact:true}).first();
      await answer.fill('draft');
      const saved = await page.evaluate(key => localStorage.getItem(key), historyKey);
      assert.ok(saved?.includes('draft'), 'active answer saved before update');
      const before = await page.evaluate(() => performance.timeOrigin);
      release++;
      await checkHit(page, route, () => page.evaluate(() => {setTestHidden(true); setTestHidden(false);}));
      await page.waitForFunction(() => document.getElementById('checkAppUpdate').textContent === 'Apply update');
      assert.equal(await page.evaluate(() => performance.timeOrigin), before);
      assert.equal(await answer.inputValue(), 'draft');
      assert.equal(await page.evaluate(key => localStorage.getItem(key), historyKey), saved);
      await page.getByRole('button',{name:'Back to setup'}).click();
      release++;
      await checkHit(page, route, () => page.evaluate(() => {setTestHidden(true); setTestHidden(false);}));
      await page.waitForFunction(timestamp => performance.timeOrigin !== timestamp, before);
      assert.equal(await page.evaluate(key => localStorage.getItem(key), historyKey), saved);
      await page.getByRole('button',{name:'Play',exact:false}).filter({hasText:'Play'}).click();
      await page.selectOption('#mode','custom');
      await page.locator('#words').fill('custom draft');
      await page.getByRole('button',{name:'Home'}).click();
      const draftPage = await page.evaluate(() => performance.timeOrigin);
      release++;
      await checkHit(page, route, () => page.evaluate(() => {setTestHidden(true);setTestHidden(false);}));
      await page.getByRole('button',{name:'Settings'}).click();
      const apply = page.getByRole('button',{name:'Apply update'});
      await apply.click();
      await page.getByRole('status').filter({hasText:'Reopen the app after you finish.'}).waitFor();
      await page.getByRole('button',{name:'Play',exact:false}).filter({hasText:'Play'}).click();
      assert.equal(await page.locator('#words').inputValue(),'custom draft');
      assert.equal(await page.evaluate(() => performance.timeOrigin),draftPage);
      await context.close();
      console.log('Passed: ' + scope + ' launch, Settings, foreground, daily, real worker handoff, active-game and draft safety');
    }
  } finally {
    await browser?.close();
    server.close();
  }
})().catch(error => {console.error(error);process.exitCode=1;});
