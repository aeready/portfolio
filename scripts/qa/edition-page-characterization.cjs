'use strict';
// Characterization test for the page-level parts of web/edition.js, in a real browser:
// the browser tab title, focus on the project title, "02 / 05" position and progress line, arrow keys
// on the thumbnail strip, file sizes on downloads, the "project not found" note, hero counters,
// the main-menu ink bar, and the career timeline and map. Companion to edition-characterization.cjs
// (project page decorations). It pins what the site does TODAY.
//
// Run:  node scripts/qa/edition-page-characterization.cjs
// Needs: npm install (playwright-core) and Google Chrome installed. It serves web/ itself.

const assert = require('node:assert/strict');
const { serve, openProject, chromium } = require('./lib/harness.cjs');

const SITE_TITLE = 'Anna Ready — Education Portfolio';
const current = page => page.evaluate(() => [...document.querySelectorAll('#navigation a')].filter(a => a.getAttribute('aria-current')).map(a => a.getAttribute('href')));
const goTo = async (page, selector, expected) => {
  await page.evaluate(sel => document.querySelector(sel).scrollIntoView(), selector);
  await page.waitForFunction(exp => JSON.stringify([...document.querySelectorAll('#navigation a')].filter(a => a.getAttribute('aria-current')).map(a => a.getAttribute('href'))) === JSON.stringify(exp), expected);
};

(async () => {
  const { server, base } = await serve();
  const browser = await chromium.launch({ channel: 'chrome' });
  const errors = [];
  const results = [];
  try {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });

    // 1. Home page: counters, menu bar, timeline, map, card covers.
    {
      const page = await ctx.newPage();
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(`${base}/`);
      // Hero figures count up once, then show the printed value.
      await page.waitForFunction(() => [...document.querySelectorAll('.hero-proof strong')].slice(0, 2).every(s => s.classList.contains('ed-counted')), null, { timeout: 15000 });
      assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll('.hero-proof strong')].slice(0, 2).map(s => s.textContent)), ['250+', '30+']);

      const home = await page.evaluate(() => ({
        navBar: !!document.querySelector('.ed-navbar') && document.querySelector('.site-header nav').classList.contains('has-bar'),
        jobs: [...document.querySelectorAll('#background .timeline > article')].map(a => a.dataset.job),
        wave: [...document.querySelectorAll('.tl-wave path')].map(x => x.getAttribute('class')),
        pins: document.querySelectorAll('.work-map .map-pin').length,
        rings: document.querySelectorAll('.map-ring').length,
        routeMask: !!document.querySelector('#map-route-mask'),
        homeLabelLines: document.querySelector('.map-label--home')?.children.length,
        cover: (() => { const i = document.querySelector('.project-collection .artifact-main-frame img[width][height]'); return { ar: i.style.getPropertyValue('--ar'), arn: Number(i.closest('.artifact-main-frame').style.getPropertyValue('--arn')), w: +i.getAttribute('width'), h: +i.getAttribute('height') }; })(),
        skillsList: document.querySelectorAll('.software-skills li').length,
      }));
      assert.equal(home.navBar, true, 'ink bar under the main menu on desktop');
      assert.deepEqual(home.jobs, ['compass', 'gige', 'teacher']);
      assert.deepEqual(home.wave, ['tl-wave-base', 'tl-wave-ink', 'tl-wave-comet-ink', 'tl-wave-comet']);
      assert.equal(home.pins, 4);
      assert.equal(home.rings, 8, 'two radar rings per map pin');
      assert.equal(home.routeMask, true);
      assert.equal(home.homeLabelLines, 2, 'the Suwon label is split in two lines');
      assert.equal(home.cover.ar, `${home.cover.w} / ${home.cover.h}`, 'card covers keep their proportions before loading');
      assert.ok(Math.abs(home.cover.arn - home.cover.w / home.cover.h) < 1e-9);
      assert.equal(home.skillsList, 0, 'PINNED: no ".software-skills" list exists, so the caption-tidying code (tidySkills) never has work to do (TECH-DEBT #22)');

      // Reading position: menu highlight and timeline progress follow the scroll.
      await goTo(page, '#work', ['#work']);
      assert.equal(await page.evaluate(() => document.querySelector('.timeline').style.getPropertyValue('--tl-p')), '0.000');
      await goTo(page, '#background', ['#background']);
      await page.waitForFunction(() => document.querySelector('.timeline').style.getPropertyValue('--tl-p') === '1.000');
      assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll('.timeline > article')].map(a => a.classList.contains('tl-on'))), [true, true, true], 'all three jobs have risen in');
      assert.equal(await page.evaluate(() => document.querySelector('.work-map').classList.contains('map-on')), true);
      await goTo(page, '#contact', ['#contact']);
      await goTo(page, '#home', []);
      await page.close();
      results.push('home: counters, menu bar, timeline, map, covers, menu highlight while scrolling');
    }

    // 2. A link to a project that doesn't exist.
    {
      const page = await ctx.newPage();
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(`${base}/#project/nope`);
      await page.waitForSelector('.ed-missing');
      assert.equal(await page.textContent('.ed-missing'), 'That project isn’t here. Here is the full list.');
      assert.equal(await page.getAttribute('.ed-missing', 'role'), 'status');
      assert.equal(await page.evaluate(() => location.hash), '#work');
      assert.equal(await page.evaluate(() => document.querySelector('#project-dialog').open), false);
      await page.close();
      results.push('unknown project link: note, back to the list');
    }

    // 3. Project page: tab title, focus, position, progress line, file sizes, arrow keys.
    {
      const page = await openProject(ctx, base, 'epik-music', errors);
      await page.waitForFunction(() => document.activeElement?.id === 'project-title');
      assert.equal(await page.title(), 'Music in English Classes — Anna Ready', 'the tab names the project');
      await page.waitForSelector('.ed-pos');
      assert.equal(await page.textContent('.ed-pos'), '02 / 05');
      assert.equal(await page.evaluate(() => document.querySelector('.ed-progress').style.transform), 'scaleX(0)');
      await page.evaluate(() => { const d = document.querySelector('#project-dialog'); d.scrollTop = d.scrollHeight; });
      await page.waitForFunction(() => document.querySelector('.ed-progress').style.transform === 'scaleX(1)');

      // Download cards show their size, read from the server.
      await page.waitForFunction(() => [...document.querySelectorAll('.document-card .document-format')].every(n => / · \d+(\.\d)? (MB|KB)$/.test(n.textContent)));
      const formats = await page.evaluate(() => [...document.querySelectorAll('.document-format')].map(n => n.textContent));
      assert.match(formats[0], /^PDF · 88 pages · \d+(\.\d)? MB$/);
      assert.match(formats[1], /^PDF · 10 pages · \d+(\.\d)? MB$/);

      // The thumbnail strip is one Tab stop; arrow keys move along it.
      assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll('#gallery-thumbnails button')].slice(0, 3).map(b => b.getAttribute('tabindex'))), ['0', '-1', '-1']);
      await page.focus('#gallery-thumbnails button[tabindex="0"]');
      await page.keyboard.press('ArrowRight');
      await page.waitForFunction(() => document.querySelector('#slide-count .count-now')?.textContent === '2');
      await page.waitForFunction(() => [...document.querySelectorAll('#gallery-thumbnails button')].indexOf(document.activeElement) === 1);
      assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll('#gallery-thumbnails button')].slice(0, 3).map(b => b.getAttribute('tabindex'))), ['-1', '0', '-1']);

      // Closing restores the site title.
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('#project-dialog').open);
      await page.waitForFunction(t => document.title === t, SITE_TITLE);
      await page.close();
      results.push('project page: tab title, focus, 02 / 05, progress line, sizes, arrow keys, title restored');
    }

    assert.deepEqual(errors, [], 'no script errors');
    console.log(JSON.stringify({ status: 'passed', checks: results }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch(err => { console.error(err); process.exit(1); });
