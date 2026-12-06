#!/usr/bin/env node
// Turns raw AI riso art (art-inbox/*.webp, paper-white backgrounds) into transparent
// two-ink pieces. Every pixel is unmixed into "how much aubergine" and "how much lime",
// then rebuilt from the two exact inks (and their overprint) with that coverage as alpha.
// Needs Google Chrome (via playwright-core, as the QA scripts do).
//
//   node scripts/process-riso-art.cjs [outDir]      default outDir: .qa/art-out
//
// Raw files stay local (art-inbox/ is ignored). Output pieces are AI-assisted art,
// supplied by the owner; see docs/overhaul/ART-PROMPTS.md.
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');

const root = path.join(__dirname, '..');
const inbox = path.join(root, 'art-inbox');
const outDir = path.resolve(process.argv[2] || path.join(root, '.qa', 'art-out'));

// name: [source file, longest side in px, crop to content?, alpha floor (kills paper haze), margin (share of each edge ignored: the sheet edge of the paper)]
const PIECES = {
  'tape-lime':        ['01-tape-strip-2000.webp', 720, true, .16, 0],
  'tape-plum':        ['02-tape-strip-purple.webp', 720, true, .16, 0],
  'torn-edge':        ['03-torn-edge.webp', 1024, true, .16, 0],
  'halftone-plum':    ['04-halftone-fade-purple.webp', 560, true, .16, 0],
  'halftone-lime':    ['05-halftone-fade-lime.webp', 560, true, .16, 0],
  'overprint':        ['06-overprint-circles.webp', 480, true, .16, 0],
  'registration':     ['07-registration-marks.webp', 420, true, .22, 0.07],
  'arrow':            ['08-hand-arrow.webp', 420, true, .22, 0.1],
  'underline':        ['09-marker-underline.webp', 720, true, .16, 0],
  'cutouts':          ['10-cutout-blobs.webp', 560, true, .2, 0.08],
  'stamp-ring':       ['11-stamp-ring.webp', 420, true, .22, 0.07],
  'ribbon':           ['12-bookmark-ribbon.webp', 320, true, .22, 0.1],
  'grain-tile':       ['13-grain-tile.webp', 512, false, .1, 0],
  'star-burst':       ['14-star-burst.webp', 420, true, .16, 0]
};

const PAGE_JS = async ({ b64, max, crop, floor, margin }) => {
  const img = new Image();
  img.src = 'data:image/webp;base64,' + b64;
  await img.decode();
  const W = img.naturalWidth, H = img.naturalHeight;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(img, 0, 0);
  const d = g.getImageData(0, 0, W, H), px = d.data;
  // Paper colour: the brightest 2% of pixels, averaged.
  const hist = new Uint32Array(256);
  for (let i = 0; i < px.length; i += 4) hist[(px[i] + px[i + 1] + px[i + 2]) / 3 | 0]++;
  let acc = 0, thr = 255; for (let v = 255; v >= 0; v--) { acc += hist[v]; if (acc > W * H * .02) { thr = v; break; } }
  let pr = 0, pg = 0, pb = 0, n = 0;
  for (let i = 0; i < px.length; i += 4) if ((px[i] + px[i + 1] + px[i + 2]) / 3 >= thr) { pr += px[i]; pg += px[i + 1]; pb += px[i + 2]; n++; }
  pr /= n; pg /= n; pb /= n;
  const P = [73 / 255, 43 / 255, 81 / 255], L = [214 / 255, 223 / 255, 102 / 255];
  // Lookup of every (purple, lime) coverage pair on a 17 x 17 grid.
  const N = 17, table = new Float32Array(N * N * 3);
  for (let a = 0; a < N; a++) for (let l = 0; l < N; l++) for (let k = 0; k < 3; k++)
    table[(a * N + l) * 3 + k] = (1 - a / (N - 1) * (1 - P[k])) * (1 - l / (N - 1) * (1 - L[k]));
  const out = new Uint8ClampedArray(px.length);
  let minX = W, minY = H, maxX = 0, maxY = 0;
  const smooth = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (x < W * margin || x > W * (1 - margin) || y < H * margin || y > H * (1 - margin)) continue;
    const i = (y * W + x) * 4;
    const r = Math.min(1, px[i] / pr), gg = Math.min(1, px[i + 1] / pg), b = Math.min(1, px[i + 2] / pb);
    let best = 1e9, ba = 0, bl = 0;
    for (let a = 0; a < N; a++) for (let l = 0; l < N; l++) {
      const t = (a * N + l) * 3, e = (table[t] - r) ** 2 + (table[t + 1] - gg) ** 2 + (table[t + 2] - b) ** 2;
      if (e < best) { best = e; ba = a; bl = l; }
    }
    const pa = ba / (N - 1), la = bl / (N - 1), m = Math.max(pa, la);
    const alpha = smooth(floor, Math.min(1, floor + .3), m);
    if (alpha <= 0) continue;
    const s = 1 / m, qa = Math.min(1, pa * s), ql = Math.min(1, la * s);
    for (let k = 0; k < 3; k++) out[i + k] = 255 * (L[k] * (1 - qa) + P[k] * qa) * (1 - .22 * qa * ql);
    out[i + 3] = alpha * 255;
    if (alpha > .5) { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
  }
  g.putImageData(new ImageData(out, W, H), 0, 0);
  let sx = 0, sy = 0, sw = W, sh = H;
  if (crop && maxX > minX) { const pad = 6; sx = Math.max(0, minX - pad); sy = Math.max(0, minY - pad); sw = Math.min(W, maxX + pad) - sx; sh = Math.min(H, maxY + pad) - sy; }
  const k = Math.min(1, max / Math.max(sw, sh));
  const o = document.createElement('canvas'); o.width = Math.round(sw * k); o.height = Math.round(sh * k);
  const og = o.getContext('2d'); og.imageSmoothingQuality = 'high'; og.drawImage(c, sx, sy, sw, sh, 0, 0, o.width, o.height);
  return { url: o.toDataURL('image/webp', .9), w: o.width, h: o.height, paper: [pr | 0, pg | 0, pb | 0] };
};

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage();
  await page.goto('about:blank');
  const report = {};
  for (const [name, [file, max, crop, floor, margin]] of Object.entries(PIECES)) {
    const src = path.join(inbox, file);
    if (!fs.existsSync(src)) { console.log('missing', file); continue; }
    const r = await page.evaluate(PAGE_JS, { b64: fs.readFileSync(src).toString('base64'), max, crop, floor, margin });
    const buf = Buffer.from(r.url.split(',')[1], 'base64');
    fs.writeFileSync(path.join(outDir, name + '.webp'), buf);
    report[name] = { w: r.w, h: r.h, kb: +(buf.length / 1024).toFixed(1), paper: r.paper };
    console.log(name.padEnd(14), `${r.w}x${r.h}`.padEnd(10), (buf.length / 1024).toFixed(1) + ' KB', 'paper', r.paper.join(','));
  }
  fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
