#!/usr/bin/env node
// Pixel regression for CSS and structure-only work. Captures deterministic screenshots (frozen: window.__PORTFOLIO_STATIC__ and animations off),
// then compares two captures byte for byte. Starts its own server and drives the installed Google Chrome
// (needs `npm install` for playwright-core). Same Chrome and same machine for both captures.
//
//   node scripts/qa/visual-regression.cjs capture .qa/before     (on the old code)
//   node scripts/qa/visual-regression.cjs capture .qa/after      (on the new code)
//   node scripts/qa/visual-regression.cjs compare .qa/before .qa/after
//
// Captures: home page, EN and KO, at 320/390/768/1024/1440; the 5 project pages EN and KO at 390 and 1440;
// gallery states (covers, spreads, last pages, video) at 1440 and 390; the 404 page.
// A "DIFF" line means that screenshot changed: open both and decide if the change was intended.
// .qa/ is git-ignored. Set BASE to use a server you started yourself.
const fs = require('fs');
const crypto = require('crypto');
const { serve, chromium } = require('./lib/harness.cjs');

const [mode, a, b] = process.argv.slice(2);
const WIDTHS = [320, 390, 768, 1024, 1440];
const PROJECTS = ['reading-for-meaning', 'epik-music', 'teacher-development', 'usa-camp-workbook', 'korean-office-survival-guide'];

// Gallery states: [project, gallery tab or null, [steps]] where a step is 'next' or 'last' (the last thumbnail).
const GALLERY_STATES = [
  ['reading-for-meaning', 'bookSlides', ['start', 'next', 'next', 'last']],
  ['reading-for-meaning', null, ['start', 'next', 'last']],
  ['usa-camp-workbook', null, ['start', 'next', 'next', 'last']],
  ['epik-music', null, ['start', 'next', 'last']],
  ['korean-office-survival-guide', null, ['start', 'next']],
  ['korean-office-survival-guide', 'bookSlides', ['start', 'next', 'next', 'last']],
];

// Video frames and small lazy-loaded thumbnails are masked in project-page screenshots (what is painted at the moment of
// the screenshot varies from run to run); their boxes still show, so layout changes are still caught.
const shot = (page, path) => page.screenshot({ path, mask: [page.locator('video, .gallery-thumbnails img, .tab-thumb')], maskColor: '#888888' });

async function galleryShots(ctx, base, out, tag) {
  for (const [id, tab, steps] of GALLERY_STATES) {
    const page = await ctx.newPage(); // a fresh page per state, so the gallery tab starts from its default
    await page.goto(`${base}/#project/${id}`, { waitUntil: 'load' });
    await page.waitForSelector('#project-dialog[open] #gallery-image', { state: 'attached' });
    await page.waitForTimeout(1000);
    if (tab) { await page.click(`[data-gallery="${tab}"]`); await page.waitForTimeout(500); }
    await page.evaluate(() => { const g = document.querySelector('.gallery'), d = document.querySelector('#project-dialog'); d.scrollTop = g.getBoundingClientRect().top + d.scrollTop - 90; });
    let n = 0;
    for (const step of steps) {
      if (step === 'next') await page.click('#next-slide');
      if (step === 'last') await page.click('#gallery-thumbnails button:last-child');
      await page.waitForTimeout(700);
      await shot(page, `${out}/gal-${id}-${tab || 'slides'}-${tag}-${n++}-${step}.png`);
    }
    await page.close();
  }
}

async function capture(out) {
  fs.mkdirSync(out, { recursive: true });
  const external = process.env.BASE;
  const local = external ? null : await serve();
  const base = (external || local.base).replace(/\/$/, '');
  const browser = await chromium.launch({ channel: 'chrome' });
  for (const lang of ['en', 'ko']) {
    for (const w of WIDTHS) {
      const ctx = await browser.newContext({ viewport: { width: w, height: w < 800 ? 800 : 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
      await ctx.addInitScript(() => { window.__PORTFOLIO_STATIC__ = true; document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}'; document.head.append(s); }); });
      await ctx.addInitScript(l => { try { localStorage.setItem('portfolio-language', l); } catch (e) { /* storage blocked */ } }, lang);
      const page = await ctx.newPage();
      await page.goto(`${base}/`, { waitUntil: 'load' });
      await page.waitForTimeout(1200);
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < height; y += 500) { await page.evaluate(v => scrollTo(0, v), y); await page.waitForTimeout(40); }
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(1500);
      await page.screenshot({ path: `${out}/home-${lang}-${w}.png`, fullPage: true, timeout: 60000 });
      if (w === 390 || w === 1440) {
        for (const id of PROJECTS) {
          await page.goto(`${base}/#project/${id}`, { waitUntil: 'load' });
          await page.waitForTimeout(1200);
          await shot(page, `${out}/dlg-${id}-${lang}-${w}.png`);
        }
        if (lang === 'en') await galleryShots(ctx, base, out, String(w));
      }
      await ctx.close();
    }
  }
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
      await ctx.addInitScript(() => { window.__PORTFOLIO_STATIC__ = true; document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}'; document.head.append(s); }); });
  const page = await ctx.newPage();
  await page.goto(`${base}/404.html`);
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${out}/404.png`, fullPage: true });
  await browser.close();
  if (local) local.server.close();
  console.log(`captured ${fs.readdirSync(out).length} screenshots in ${out}`);
}

// A few screenshots are not byte-stable between runs (image decode timing, hover transitions). A file whose bytes
// differ is therefore measured pixel by pixel in Chrome: it counts as changed only if more than TOLERANCE of its pixels
// differ noticeably. A real layout change moves far more pixels than that.
const TOLERANCE = Number(process.env.TOLERANCE || 0.002);
async function pixelDifference(browser, fileA, fileB) {
  const page = await browser.newPage();
  const result = await page.evaluate(async ([a, b]) => {
    const load = s => new Promise((resolve, reject) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = reject; i.src = 'data:image/png;base64,' + s; });
    const [ia, ib] = await Promise.all([load(a), load(b)]);
    if (ia.width !== ib.width || ia.height !== ib.height) return { sizeChanged: true, a: [ia.width, ia.height], b: [ib.width, ib.height] };
    const canvas = document.createElement('canvas'); canvas.width = ia.width; canvas.height = ia.height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(ia, 0, 0); const da = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(ib, 0, 0); const db = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let changed = 0;
    for (let i = 0; i < da.length; i += 4) if (Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]) > 48) changed++;
    return { changed, total: canvas.width * canvas.height };
  }, [fs.readFileSync(fileA).toString('base64'), fs.readFileSync(fileB).toString('base64')]);
  await page.close();
  return result;
}

async function compare(x, y) {
  const hash = f => crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex');
  const names = fs.readdirSync(x);
  let bad = 0, noise = 0, browser = null;
  for (const f of names) {
    if (!fs.existsSync(`${y}/${f}`)) { console.log('MISSING', f); bad++; continue; }
    if (hash(`${x}/${f}`) === hash(`${y}/${f}`)) continue;
    browser = browser || await chromium.launch({ channel: 'chrome' });
    const d = await pixelDifference(browser, `${x}/${f}`, `${y}/${f}`);
    if (d.sizeChanged) { console.log('DIFF (size)', f, JSON.stringify(d)); bad++; continue; }
    const share = d.changed / d.total;
    if (share > TOLERANCE) { console.log(`DIFF ${f}: ${(share * 100).toFixed(3)}% of pixels changed`); bad++; } else { noise++; console.log(`noise ${f}: ${(share * 100).toFixed(4)}%`); }
  }
  if (browser) await browser.close();
  console.log(bad ? `${bad} screenshot(s) differ` : `SAME (${names.length} screenshots; ${noise} with run-to-run noise under ${TOLERANCE * 100}%)`);
  process.exit(bad ? 1 : 0);
}

if (mode === 'capture' && a) capture(a).catch(err => { console.error(err); process.exit(1); }); else if (mode === 'compare' && a && b) compare(a, b).catch(err => { console.error(err); process.exit(1); }); else { console.error('usage: capture <dir> | compare <dirA> <dirB>'); process.exit(2); }
