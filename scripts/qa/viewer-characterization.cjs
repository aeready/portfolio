'use strict';
// Characterization test for the project viewer's full-screen ("zoom") view, in a real browser.
//
// It pins what the site does TODAY, including known wrong behavior. Lines marked PINNED BUG record
// a bug on purpose (see docs/TECH-DEBT.md). When a bug is fixed, change that line in the same
// commit as the fix, so the test then guards the corrected behavior.
//
// Run:  node scripts/qa/viewer-characterization.cjs
// Needs: npm install (playwright-core) and Google Chrome installed. It serves web/ itself.

const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium, devices } = require('playwright-core');

const root = path.resolve(__dirname, '../../web');
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2',
  '.mp4': 'video/mp4', '.pdf': 'application/pdf', '.json': 'application/json', '.txt': 'text/plain; charset=utf-8',
};

function serve() {
  return new Promise(resolve => {
    const server = http.createServer((req, res) => {
      let p = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      if (p.endsWith('/')) p += 'index.html';
      const file = path.join(root, p);
      if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
      fs.createReadStream(file).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

// "assets/office-guide/page-04--3501fb519409.webp" -> 4
const pageNumber = src => Number((/page-(\d+)--/.exec(src) || [])[1]);
const zoomState = page => page.evaluate(() => ({
  open: !!document.querySelector('.zoom-view')?.open,
  src: document.querySelector('.zoom-view img')?.getAttribute('src') || '',
  srcs: [...document.querySelectorAll('.zoom-view .zv-scroll img')].map(img => img.getAttribute('src') || ''),
  count: document.querySelector('.zv-count')?.textContent || '',
  zoomed: !!document.querySelector('.zoom-view')?.classList.contains('is-zoomed'),
}));
const countNow = page => page.locator('#slide-count .count-now').textContent();

async function openProject(browserContext, base, id, errors) {
  const page = await browserContext.newPage();
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${base}/#project/${id}`);
  // Some projects open on a video, so the slide image can exist but be hidden.
  await page.waitForSelector('#project-dialog[open] #gallery-image', { state: 'attached' });
  return page;
}

(async () => {
  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ channel: 'chrome' });
  const errors = [];
  const results = [];
  try {
    const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });

    // 1. Two-page spread (Korean Office guide, book samples), desktop.
    {
      const page = await openProject(desktop, base, 'korean-office-survival-guide', errors);
      await page.click('[data-gallery="bookSlides"]');
      await page.waitForSelector('#open-image.is-spread');
      assert.equal(await countNow(page), '1', 'book starts on the cover');
      // The cover stands alone: one picture in full screen.
      await page.click('#gallery-image');
      await page.waitForFunction(() => document.querySelector('.zoom-view')?.open);
      let cover = await zoomState(page);
      assert.deepEqual(cover.srcs.map(pageNumber), [1], 'the cover opens alone');
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('.zoom-view')?.open);
      await page.click('#next-slide');
      await page.waitForFunction(() => document.querySelector('#slide-count .count-now')?.textContent === '2–3');
      assert.equal(pageNumber(await page.getAttribute('#gallery-image', 'src')), 2, 'left page is 2');
      assert.equal(pageNumber(await page.getAttribute('#gallery-image-b', 'src')), 3, 'right page is 3');

      // Click the RIGHT page (page 3): full screen shows the whole spread, pages 2 and 3.
      await page.click('#gallery-image-b');
      await page.waitForFunction(() => document.querySelector('.zoom-view')?.open);
      let z = await zoomState(page);
      assert.equal(z.count, '2–3 / 31');
      assert.deepEqual(z.srcs.map(pageNumber), [2, 3], 'full screen shows both pages of the spread');

      // Full-screen "next" moves to the next spread, so page 3 is no longer skipped.
      await page.click('.zv-next');
      await page.waitForFunction(() => document.querySelector('.zv-count')?.textContent.startsWith('4–5'));
      z = await zoomState(page);
      assert.deepEqual(z.srcs.map(pageNumber), [4, 5], 'next shows pages 4 and 5');
      await page.click('.zv-prev');
      await page.waitForFunction(() => document.querySelector('.zv-count')?.textContent.startsWith('2–3'));
      z = await zoomState(page);
      assert.deepEqual(z.srcs.map(pageNumber), [2, 3], 'previous returns to pages 2 and 3');
      await page.click('.zv-next');
      await page.waitForFunction(() => document.querySelector('.zv-count')?.textContent.startsWith('4–5'));

      // Keyboard: arrows do nothing in the full-screen view (TECH-DEBT #10).
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(300);
      z = await zoomState(page);
      assert.deepEqual(z.srcs.map(pageNumber), [4, 5], 'PINNED: the arrow key does not change page in full-screen view');

      // Click the right picture: toggles zoom, both pages stay shown. Escape closes only the full-screen view.
      await page.click('.zoom-view .zv-scroll img:nth-of-type(2)');
      z = await zoomState(page);
      assert.equal(z.zoomed, true, 'clicking a full-screen page zooms in');
      assert.equal(z.srcs.length, 2, 'both pages stay while zoomed');
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('.zoom-view')?.open);
      assert.equal(await page.evaluate(() => document.querySelector('#project-dialog').open), true, 'Escape closes only the full-screen view');
      results.push('spread: right-page click, full-screen next, arrow key, zoom toggle, Escape');
      await page.close();
    }

    // 2. Ctrl+click on a slide (label says "new tab").
    {
      const page = await openProject(desktop, base, 'epik-music', errors);
      // Ctrl+click keeps the browser's own behavior: the image opens in a new tab, no full-screen view.
      const [tab] = await Promise.all([desktop.waitForEvent('page'), page.click('#open-image', { modifiers: ['Control'] })]);
      assert.match(tab.url(), /assets\/.+\.webp/, 'Ctrl+click opens the slide image in a new tab');
      assert.equal(await page.evaluate(() => !!document.querySelector('.zoom-view')?.open), false, 'Ctrl+click does not open the full-screen view');
      await tab.close();
      // A plain click still opens the full-screen view.
      await page.click('#open-image');
      await page.waitForFunction(() => document.querySelector('.zoom-view')?.open);
      // PINNED: the label says "new tab" although a plain click opens the full-screen view (wording is the owner's call, TECH-DEBT #2).
      assert.match(await page.getAttribute('#open-image', 'aria-label'), /new tab/, 'PINNED: the label still says "new tab"');
      results.push('Ctrl+click and label');
      await page.close();
    }

    // 3. Single-page project (not a spread): the working path that must keep working.
    {
      const page = await openProject(desktop, base, 'epik-music', errors);
      assert.equal(await countNow(page), '1');
      const first = await page.getAttribute('#gallery-image', 'src');
      await page.click('#gallery-image');
      await page.waitForFunction(() => document.querySelector('.zoom-view')?.open);
      let z = await zoomState(page);
      assert.equal(z.count.startsWith('1 / 8'), true, 'EPIK has 8 samples');
      assert.equal(z.src.endsWith(first) || first.endsWith(z.src.split('/').slice(-1)[0]), true, 'full-screen shows the clicked slide');
      assert.equal(await page.evaluate(() => document.querySelector('.zv-prev').disabled), true, 'no previous on the first slide');
      await page.click('.zv-next');
      await page.waitForFunction(() => document.querySelector('.zv-count')?.textContent.startsWith('2 / 8'));
      assert.notEqual((await zoomState(page)).src, z.src, 'next moves one slide');
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('.zoom-view')?.open);
      assert.equal(await page.evaluate(() => document.activeElement?.id), 'open-image', 'focus returns to the slide');
      assert.equal(await countNow(page), '2', 'the gallery moved on with the full-screen view');
      results.push('single-page: open, next, Escape, focus return');
      await page.close();
    }

    // 4. Phone tap-to-zoom (Galaxy S9+).
    {
      const phone = await browser.newContext({ ...devices['Galaxy S9+'], deviceScaleFactor: 1 });
      const page = await openProject(phone, base, 'usa-camp-workbook', errors);
      await page.evaluate(() => document.querySelector('#open-image').scrollIntoView({ block: 'center' }));
      await page.tap('#gallery-image');
      await page.waitForFunction(() => document.querySelector('.zoom-view')?.open);
      await page.tap('.zoom-view img', { position: { x: 150, y: 200 } });
      assert.equal((await zoomState(page)).zoomed, true, 'phone: second tap zooms in');
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('.zoom-view')?.open);
      assert.equal(await page.evaluate(() => !!document.getElementById('gallery-image-b')), false, 'phones show one page at a time');
      results.push('phone: tap to zoom');
      await phone.close();
    }

    assert.deepEqual(errors, [], 'no script errors');
    console.log(JSON.stringify({ status: 'passed', checks: results }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch(err => { console.error(err); process.exit(1); });
