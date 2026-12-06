'use strict';
// Page weight check: how many bytes and requests a visit costs, against budgets from docs/ARCHITECTURE.md.
// Measures the home page (scrolled to the bottom so lazy images load) and one project page (opened, one slide
// forward), on a desktop and a phone. Text files are counted gzipped, as the host sends them; images, fonts and
// video as stored. Starts its own server and uses the installed Chrome.
//
// Run:  node scripts/qa/page-weight.cjs
// Fails if a page is over its budget. The load sizing that these budgets protect is in docs/ARCHITECTURE.md.

const assert = require('node:assert/strict');
const { gzipSync } = require('node:zlib');
const { serve, chromium, devices } = require('./lib/harness.cjs');

// Budgets are about 20% above what was measured on 2026-12-06, so growth is noticed before it matters:
// home page: 1.5 MB and 43 requests on a 1440 px desktop, 0.9 MB and 34 on a phone; opening a project adds about 1.0 MB and 15 requests.
const BUDGET_HOME_KB = 1800, BUDGET_HOME_REQUESTS = 55;
const BUDGET_PROJECT_EXTRA_KB = 1300, BUDGET_PROJECT_EXTRA_REQUESTS = 30;
const TEXT = /\.(html|css|js|svg|json|xml|txt)(\?|$)/i;

function track(page) {
  const seen = [];
  page.on('response', async response => {
    try {
      const body = await response.body();
      const url = response.url();
      seen.push({ url, bytes: TEXT.test(url) || response.url().endsWith('/') ? gzipSync(body).length : body.length });
    } catch { /* aborted requests (for example a video cut short) are not counted */ }
  });
  return seen;
}
const kb = list => Math.round(list.reduce((sum, r) => sum + r.bytes, 0) / 1024);
const byType = list => Object.fromEntries(Object.entries(list.reduce((m, r) => { const ext = (r.url.split('?')[0].match(/\.([a-z0-9]+)$/i) || [, 'html'])[1].toLowerCase(); (m[ext] ||= []).push(r); return m; }, {})).map(([ext, rs]) => [ext, `${rs.length} × ${kb(rs)} KB`]));

(async () => {
  const { server, base } = await serve();
  const browser = await chromium.launch({ channel: 'chrome' });
  const report = [], failures = [];
  try {
    for (const [name, options] of [['desktop 1440', { viewport: { width: 1440, height: 900 } }], ['phone (Galaxy S9+)', { ...devices['Galaxy S9+'], deviceScaleFactor: 1 }]]) {
      const context = await browser.newContext(options);
      const page = await context.newPage();
      const home = track(page);
      await page.goto(`${base}/`, { waitUntil: 'load' });
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < height; y += 400) { await page.evaluate(v => scrollTo(0, v), y); await page.waitForTimeout(60); }
      await page.waitForTimeout(800);
      const homeKb = kb(home), homeRequests = home.length;
      const before = home.length;
      await page.goto(`${base}/#project/reading-for-meaning`);
      await page.waitForSelector('#project-dialog[open] #gallery-image', { state: 'attached' });
      await page.waitForTimeout(1200);
      await page.click('#next-slide');
      await page.waitForTimeout(800);
      const extra = home.slice(before);
      report.push({ name, homeKb, homeRequests, projectKb: kb(extra), projectRequests: extra.length, types: byType(home.slice(0, before)) });
      if (homeKb > BUDGET_HOME_KB) failures.push(`${name}: home page is ${homeKb} KB, budget ${BUDGET_HOME_KB} KB`);
      if (homeRequests > BUDGET_HOME_REQUESTS) failures.push(`${name}: home page makes ${homeRequests} requests, budget ${BUDGET_HOME_REQUESTS}`);
      if (kb(extra) > BUDGET_PROJECT_EXTRA_KB) failures.push(`${name}: opening a project adds ${kb(extra)} KB, budget ${BUDGET_PROJECT_EXTRA_KB} KB`);
      if (extra.length > BUDGET_PROJECT_EXTRA_REQUESTS) failures.push(`${name}: opening a project adds ${extra.length} requests, budget ${BUDGET_PROJECT_EXTRA_REQUESTS}`);
      await context.close();
    }
    console.log(JSON.stringify({ status: failures.length ? 'over budget' : 'passed', budgets: { homeKb: BUDGET_HOME_KB, homeRequests: BUDGET_HOME_REQUESTS, projectExtraKb: BUDGET_PROJECT_EXTRA_KB, projectExtraRequests: BUDGET_PROJECT_EXTRA_REQUESTS }, report, failures }, null, 1));
    assert.deepEqual(failures, []);
  } finally {
    await browser.close();
    server.close();
  }
})().catch(err => { console.error(err); process.exit(1); });
