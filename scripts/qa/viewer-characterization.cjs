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
const { serve, openProject, chromium, devices } = require('./lib/harness.cjs');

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

(async () => {
  const { server, base } = await serve();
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
      assert.equal(await countNow(page), '1–2', 'the book opens as a spread (8 Dec 2026)');
      // Cover and page 2 open together in full screen.
      await page.click('#gallery-image');
      await page.waitForFunction(() => document.querySelector('.zoom-view')?.open);
      let cover = await zoomState(page);
      assert.deepEqual(cover.srcs.map(pageNumber), [1, 2], 'the first spread opens whole');
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('.zoom-view')?.open);
      await page.click('#next-slide');
      await page.waitForFunction(() => document.querySelector('#slide-count .count-now')?.textContent === '3–4');
      assert.equal(pageNumber(await page.getAttribute('#gallery-image', 'src')), 3, 'left page is 3');
      assert.equal(pageNumber(await page.getAttribute('#gallery-image-b', 'src')), 4, 'right page is 4');

      // Click the RIGHT page (page 4): full screen shows the whole spread, pages 3 and 4.
      await page.click('#gallery-image-b');
      await page.waitForFunction(() => document.querySelector('.zoom-view')?.open);
      let z = await zoomState(page);
      assert.equal(z.count, '3–4 / 31');
      assert.deepEqual(z.srcs.map(pageNumber), [3, 4], 'full screen shows both pages of the spread');

      // Full-screen "next" moves to the next spread, so page 4 is no longer skipped.
      await page.click('.zv-next');
      await page.waitForFunction(() => document.querySelector('.zv-count')?.textContent.startsWith('5–6'));
      z = await zoomState(page);
      assert.deepEqual(z.srcs.map(pageNumber), [5, 6], 'next shows pages 5 and 6');
      await page.click('.zv-prev');
      await page.waitForFunction(() => document.querySelector('.zv-count')?.textContent.startsWith('3–4'));
      z = await zoomState(page);
      assert.deepEqual(z.srcs.map(pageNumber), [3, 4], 'previous returns to pages 3 and 4');
      await page.click('.zv-next');
      await page.waitForFunction(() => document.querySelector('.zv-count')?.textContent.startsWith('5–6'));

      // Keyboard: arrows do nothing in the full-screen view (TECH-DEBT #10).
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(300);
      z = await zoomState(page);
      assert.deepEqual(z.srcs.map(pageNumber), [5, 6], 'PINNED: the arrow key does not change page in full-screen view');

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
