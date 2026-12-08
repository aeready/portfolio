'use strict';
// Characterization test for the project page decorations in web/project-page.js (formerly edition.js), in a real browser.
//
// It pins what the site does TODAY: the four-card "file cabinet", the "All pages" sheet, the loupe,
// the running foot (folio), the Previous / Next buttons, and English/Korean switching while a
// project is open. Lines marked PINNED BUG record a bug on purpose (see docs/TECH-DEBT.md); when a
// bug is fixed, change that line in the same commit as the fix.
//
// Run:  node scripts/qa/edition-characterization.cjs
// Needs: npm install (playwright-core) and Google Chrome installed. It serves web/ itself.

const assert = require('node:assert/strict');
const { serve, openProject, chromium, devices } = require('./lib/harness.cjs');

const EN_FILES = ['My role', 'Project brief', 'Design choices', 'What it includes'];
const KO_FILES = ['담당 역할', '프로젝트 목표', '설계 의도', '구성'];
const PROJECTS = ['reading-for-meaning', 'epik-music', 'teacher-development', 'usa-camp-workbook', 'korean-office-survival-guide'];

const cabinet = page => page.evaluate(() => {
  const d = document.querySelector('#project-detail');
  return {
    cabinets: d.querySelectorAll('.ed-cabinet').length,
    sheetButtons: d.querySelectorAll('.ed-sheet-open').length,
    titles: [...d.querySelectorAll('.ed-file .ed-file-title')].map(n => n.textContent),
    numbers: [...d.querySelectorAll('.ed-file .ed-file-num')].map(n => n.textContent),
    tones: [...d.querySelectorAll('.ed-file')].map(n => n.dataset.tone),
    open: [...d.querySelectorAll('.ed-file')].every(n => n.classList.contains('is-open')),
    storyChildren: [...d.querySelectorAll('.detail-story > *')].map(n => n.className.split(' ')[0]),
    sheetLabel: d.querySelector('.ed-sheet-open .ed-sheet-label')?.textContent,
  };
});
const neighbors = page => page.evaluate(() => Object.fromEntries([...document.querySelectorAll('#project-detail [data-neighbor]')].map(n => [n.dataset.neighbor, {
  hidden: n.hidden, kicker: n.querySelector('.ed-next-kicker')?.textContent || null, title: n.querySelector('.ed-next-title')?.textContent || null,
}])));
const footerSingle = page => page.evaluate(() => document.querySelector('#project-detail .detail-footer')?.classList.contains('is-single'));
const folio = page => page.evaluate(() => ({ hidden: document.querySelector('.ed-folio').hidden, parts: [...document.querySelectorAll('.ed-folio span')].map(n => n.textContent) }));
const sheet = page => page.evaluate(() => {
  const s = document.querySelector('.ed-sheet');
  return {
    open: s.open, portrait: s.classList.contains('is-portrait'), title: s.querySelector('.ed-sheet-title').textContent,
    items: s.querySelectorAll('.ed-sheet-grid li').length,
    current: [...s.querySelectorAll('.ed-sheet-grid button')].findIndex(b => b.hasAttribute('aria-current')),
  };
});
const countNow = page => page.locator('#slide-count .count-now').textContent();
const focusClass = page => page.evaluate(() => document.activeElement?.id || document.activeElement?.className || '');

(async () => {
  const { server, base } = await serve();
  const browser = await chromium.launch({ channel: 'chrome' });
  const errors = [];
  const results = [];
  const desktop = () => browser.newContext({ viewport: { width: 1440, height: 900 } }); // fresh storage each time: English
  try {
    // 1. The four-card cabinet on every project, English.
    for (const id of PROJECTS) {
      const ctx = await desktop();
      const page = await openProject(ctx, base, id, errors);
      await page.waitForSelector('.ed-cabinet');
      const c = await cabinet(page);
      assert.equal(c.cabinets, 1, `${id}: one cabinet`);
      assert.deepEqual(c.titles, EN_FILES, `${id}: four cards`);
      assert.deepEqual(c.numbers, ['1', '2', '3', '4']);
      assert.deepEqual(c.tones, ['ink', 'cream', 'cream', 'cream']);
      assert.equal(c.open, true, `${id}: every card is open`);
      assert.deepEqual(c.storyChildren, ['ed-cabinet'], `${id}: the cabinet holds all the story sections`);
      assert.equal(c.sheetButtons, 1, `${id}: one "All pages" button`);
      await ctx.close();
    }
    results.push('cabinet: four cards, tones, nothing left outside, on all five projects');

    // 2. Previous / Next, running foot.
    {
      const ctx = await desktop();
      let page = await openProject(ctx, base, 'reading-for-meaning', errors);
      await page.waitForSelector('.ed-next-button');
      let n = await neighbors(page);
      assert.equal(n.previous.hidden, true, 'first project: no Previous');
      assert.deepEqual(n.next, { hidden: false, kicker: 'Next · 02', title: 'Music in English Classes' });
      assert.equal(await footerSingle(page), true);
      await page.close();

      page = await openProject(ctx, base, 'epik-music', errors);
      await page.waitForSelector('.ed-next-button');
      n = await neighbors(page);
      assert.deepEqual(n.previous, { hidden: false, kicker: '← Previous · 01', title: 'Reading for Meaning' });
      assert.deepEqual(n.next, { hidden: false, kicker: 'Next · 03', title: 'Beyond Teacher Induction' });
      assert.equal(await footerSingle(page), false);
      assert.deepEqual(await folio(page), { hidden: false, parts: ['Anna Ready · Portfolio', '02 · Music in English Classes'] });
      await page.close();

      page = await openProject(ctx, base, 'korean-office-survival-guide', errors);
      await page.waitForSelector('.ed-next-button');
      n = await neighbors(page);
      assert.equal(n.next.hidden, true, 'last project: no Next');
      assert.deepEqual(n.previous, { hidden: false, kicker: '← Previous · 04', title: 'USA Camp' });
      assert.equal(await footerSingle(page), true);
      await ctx.close();

      // The running foot only shows on wide screens (1100 px and up).
      const narrow = await browser.newContext({ viewport: { width: 1024, height: 768 } });
      page = await openProject(narrow, base, 'epik-music', errors);
      await page.waitForSelector('.ed-cabinet');
      assert.equal((await folio(page)).hidden, true, 'folio hidden at 1024 px');
      await narrow.close();
      results.push('Previous/Next at the first, a middle and the last project; running foot wide vs narrow');
    }

    // 3. Switching language with a project open rebuilds everything once, in both directions.
    {
      const ctx = await desktop();
      const page = await openProject(ctx, base, 'epik-music', errors);
      await page.waitForSelector('.ed-cabinet');
      await page.click('#dialog-language-toggle');
      await page.waitForFunction(() => document.querySelector('.ed-file-title')?.textContent === '담당 역할');
      let c = await cabinet(page);
      assert.equal(c.cabinets, 1, 'Korean: still one cabinet');
      assert.deepEqual(c.titles, KO_FILES);
      assert.equal(c.sheetButtons, 1);
      assert.equal(c.sheetLabel, '전체 페이지');
      assert.equal((await neighbors(page)).previous.kicker, '← 이전 · 01');
      assert.equal((await folio(page)).parts[0], 'Anna Ready · 포트폴리오');
      await page.click('#dialog-language-toggle');
      await page.waitForFunction(() => document.querySelector('.ed-file-title')?.textContent === 'My role');
      c = await cabinet(page);
      assert.equal(c.cabinets, 1, 'English again: still one cabinet');
      assert.deepEqual(c.titles, EN_FILES);
      assert.equal(c.sheetLabel, 'All pages');
      await ctx.close();
      results.push('language switch while open: Korean and back, no duplicates');
    }

    // 4. The "All pages" sheet, on a project with slides.
    {
      const ctx = await desktop();
      const page = await openProject(ctx, base, 'reading-for-meaning', errors);
      await page.waitForSelector('.ed-sheet-open');
      await page.click('.ed-sheet-open');
      let s = await sheet(page);
      assert.deepEqual(s, { open: true, portrait: false, title: 'All pages: choose one to open it', items: 32, current: 0 });
      await page.click('.ed-sheet-grid li:nth-child(6) button');
      assert.equal((await sheet(page)).open, false, 'choosing a page closes the sheet');
      assert.equal(await countNow(page), '6', 'the gallery moves to the chosen page');
      // PINNED: the code tries to focus the slide, but the sheet's own close handler then moves focus back to the button.
      await page.waitForFunction(() => document.activeElement?.className === 'ed-sheet-open');
      await page.click('.ed-sheet-open');
      assert.equal((await sheet(page)).current, 5, 'the current page is marked when reopened');
      await page.keyboard.press('Escape');
      assert.equal((await sheet(page)).open, false, 'Escape closes only the sheet');
      assert.equal(await page.evaluate(() => document.querySelector('#project-dialog').open), true);
      await page.waitForFunction(() => document.activeElement?.className === 'ed-sheet-open');
      // The book gallery is made of portrait pages.
      await page.click('[data-gallery="bookSlides"]');
      await page.waitForFunction(() => document.querySelectorAll('.gallery-thumbnails button').length === 6);
      await page.click('.ed-sheet-open');
      s = await sheet(page);
      assert.equal(s.items, 6);
      assert.equal(s.portrait, true, 'book pages are laid out as portrait');
      assert.equal(await page.evaluate(() => document.querySelectorAll('.ed-sheet-open').length), 1, 'still one button after switching gallery');
      await ctx.close();
      results.push('sheet: open, pick, reopen marks current, Escape, portrait for books');
    }

    // 5. The same sheet on the video project.
    {
      const ctx = await desktop();
      const page = await openProject(ctx, base, 'korean-office-survival-guide', errors);
      await page.waitForSelector('.ed-sheet-open');
      await page.click('[data-gallery="slides"]'); // the project opens on Chapter 1 (8 Dec); this part is about the video tab
      await page.waitForFunction(() => document.querySelector('.ed-sheet-open .ed-sheet-label')?.textContent === 'All previews');
      assert.equal(await page.textContent('.ed-sheet-open .ed-sheet-label'), 'All previews', 'video tab uses "All previews"');
      await page.waitForFunction(() => !document.documentElement.classList.contains('vt-open')); // the open animation is over
      // The video stays inside its stage and never covers the controls (TECH-DEBT #18, fixed). The controls sit under the
      // work on phones and above it on the desktop stage (7 Dec), so the check is "the two boxes do not overlap".
      const fit = await page.evaluate(() => {
        const v = document.querySelector('#gallery-video').getBoundingClientRect(), s = document.querySelector('#video-stage').getBoundingClientRect(), b = document.querySelector('.ed-sheet-open').getBoundingClientRect();
        return { insideStage: v.bottom <= s.bottom + 1 && v.top >= s.top - 1, clearOfButton: v.bottom <= b.top || v.top >= b.bottom || v.right <= b.left || v.left >= b.right };
      });
      assert.deepEqual(fit, { insideStage: true, clearOfButton: true }, 'the video does not cover the "All previews" button');
      await page.click('.ed-sheet-open'); // a real mouse click: Playwright refuses if anything covers the button
      const s = await sheet(page);
      assert.deepEqual({ title: s.title, items: s.items, portrait: s.portrait }, { title: 'All previews', items: 5, portrait: true });
      await page.click('.ed-sheet-grid li:nth-child(3) button');
      // 8 Dec 2026: front cover, rotating-book video, then three pictures.
      assert.equal(await page.evaluate(() => document.querySelector('#video-stage').hidden), true, 'choosing the third preview shows a picture, not a video');
      assert.equal(await countNow(page), '3');
      await page.click('[data-gallery="bookSlides"]');
      await page.waitForFunction(() => document.querySelector('.ed-sheet-label')?.textContent === 'All pages');
      assert.equal(await page.evaluate(() => document.querySelectorAll('.ed-sheet-open').length), 1);
      await ctx.close();
      results.push('sheet on the video project: label, keyboard open, pick, label after switching tab');
    }

    // 6. Loupe: press and hold a page to magnify.
    {
      const ctx = await desktop();
      const page = await openProject(ctx, base, 'epik-music', errors);
      await page.waitForSelector('.ed-loupe-hint', { state: 'attached' }); // present, shown by CSS only on hover
      assert.equal(await page.textContent('.ed-loupe-hint'), 'Press and hold the page to magnify it');
      await page.waitForFunction(() => !document.documentElement.classList.contains('vt-open')); // the open animation is over
      await page.waitForTimeout(300); // and the page has stopped moving
      const box = await page.locator('#gallery-image').boundingBox();
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
      await page.waitForFunction(() => !document.querySelector('.ed-loupe').hidden);
      const during = await page.evaluate(() => ({ louping: document.querySelector('#project-dialog').classList.contains('is-louping'), size: document.querySelector('.ed-loupe').style.backgroundSize, at: document.querySelector('.ed-loupe').style.translate }));
      assert.equal(during.louping, true);
      assert.notEqual(during.size, '', 'the loupe shows a magnified copy');
      await page.mouse.move(box.x + 50, box.y + 50);
      assert.notEqual(await page.evaluate(() => document.querySelector('.ed-loupe').style.translate), during.at, 'the loupe follows the pointer');
      await page.mouse.up();
      assert.equal(await page.evaluate(() => document.querySelector('.ed-loupe').hidden), true, 'releasing hides the loupe');
      assert.equal(await page.evaluate(() => document.querySelector('#project-dialog').classList.contains('is-louping')), false);
      // The click that ends a hold is swallowed: no full-screen view (TECH-DEBT #19, fixed).
      assert.equal(await page.evaluate(() => !!document.querySelector('.zoom-view')?.open), false, 'releasing a hold does not open the full-screen view');
      // A plain click afterwards still does.
      await page.click('#gallery-image');
      await page.waitForFunction(() => document.querySelector('.zoom-view')?.open);
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('.zoom-view')?.open);
      // Closing the project hides the foot and the loupe.
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('#project-dialog').open);
      assert.equal(await page.evaluate(() => document.querySelector('.ed-folio').hidden && document.querySelector('.ed-loupe').hidden), true, 'closing hides the foot and the loupe');
      await ctx.close();
      results.push('loupe: hold, follow, release, and closing the project');
    }

    // 7. The section index was never built; its code and empty element are gone (TECH-DEBT #20, removed).
    {
      const ctx = await desktop();
      const page = await openProject(ctx, base, 'epik-music', errors);
      await page.waitForSelector('.ed-cabinet');
      assert.equal(await page.evaluate(() => document.querySelector('.ed-index')), null, 'no section index element');
      await ctx.close();
      results.push('no leftover section index element');
    }

    // 8. Phone (Galaxy S9+): cabinet and sheet yes; foot and loupe hint no.
    {
      const ctx = await browser.newContext({ ...devices['Galaxy S9+'], deviceScaleFactor: 1 });
      const page = await openProject(ctx, base, 'epik-music', errors);
      await page.waitForSelector('.ed-cabinet');
      const c = await cabinet(page);
      assert.deepEqual(c.titles, EN_FILES);
      assert.equal((await folio(page)).hidden, true, 'no foot on phones');
      assert.equal(await page.evaluate(() => document.querySelectorAll('.ed-loupe-hint').length), 0, 'no loupe hint without a mouse');
      await page.evaluate(() => document.querySelector('.ed-sheet-open').scrollIntoView({ block: 'center' }));
      await page.tap('.ed-sheet-open');
      assert.equal((await sheet(page)).items, 8, 'tapping "All pages" shows all eight');
      await page.keyboard.press('Escape');
      await ctx.close();
      results.push('phone: cabinet, sheet; no foot, no loupe hint');
    }

    assert.deepEqual(errors, [], 'no script errors');
    console.log(JSON.stringify({ status: 'passed', checks: results }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch(err => { console.error(err); process.exit(1); });
