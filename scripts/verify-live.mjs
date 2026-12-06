#!/usr/bin/env node
// Checks the LIVE site against what this repository says should be there. Run it after every publish.
// It only reads; it changes nothing on the site.
//
//   node scripts/verify-live.mjs                      quick: home page, health check, and a HEAD request per download
//   node scripts/verify-live.mjs --hash               also downloads each download and compares its SHA-256
//   node scripts/verify-live.mjs --hash --save DIR    also keeps a verified copy of each file in DIR (a backup)
//   node scripts/verify-live.mjs --hash --write-manifest   also record what is live now in scripts/downloads-manifest.json
//   node scripts/verify-live.mjs --base https://example.test   check another address (a staging copy)
//
// What "should be there" is: the home page names the same script file as web/site--<hash>.js; every download
// linked from a project (web/projects.js) answers 200 with the right type and, where web/originals.js or the local
// file knows it, the right size and fingerprint. The big files live in R2, not in Git, so this is the check that
// they are really there and intact. One request per file, a 15 second limit each, no retries.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const option = name => { const i = args.indexOf(name); return i < 0 ? null : args[i + 1]; };
const base = (option('--base') || 'https://annaready.kr').replace(/\/$/, '');
const wantHash = args.includes('--hash') || args.includes('--save') || args.includes('--write-manifest');
const saveDir = option('--save');
const QUICK_LIMIT_MS = 15000, DOWNLOAD_LIMIT_MS = 10 * 60 * 1000;
const TYPES = {pdf: 'application/pdf', apkg: 'application/zip', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation'};

const window = {};
const context = vm.createContext({window, console});
for (const file of ['projects.js', 'originals.js']) vm.runInContext(fs.readFileSync(path.join(root, 'web', file), 'utf8'), context, {filename: file});

// What we know about each file linked from a project: expected size and fingerprint from originals.js, else from the local copy.
const known = new Map();
for (const record of Object.values(window.PORTFOLIO_ORIGINALS)) {
  for (const file of [record.url && {url: record.url, bytes: record.bytes, sha256: record.sha256}, ...(record.relatedFiles || [])].filter(Boolean)) if (file.bytes) known.set(file.url, {bytes: file.bytes, sha256: file.sha256, source: 'originals.js'});
}
// Fingerprints of the other downloads, recorded from the live site by --write-manifest (these files live in R2, not in Git).
const manifestPath = path.join(root, 'scripts', 'downloads-manifest.json');
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
for (const [url, file] of Object.entries(manifest)) if (!known.has(url)) known.set(url, {bytes: file.bytes, sha256: file.sha256, source: 'downloads-manifest.json'});
const recorded = {};
const downloads = [...new Set(window.PORTFOLIO_PROJECTS.flatMap(p => p.documents.map(d => d[0])).filter(url => !url.startsWith('https://')))];
for (const url of downloads) {
  const local = path.join(root, 'web', url);
  if (!known.has(url) && fs.existsSync(local)) known.set(url, {bytes: fs.statSync(local).size, sha256: crypto.createHash('sha256').update(fs.readFileSync(local)).digest('hex'), source: 'the copy in Git'});
}

const rows = [];
const report = (level, name, detail = '') => { rows.push(level); console.log(`${level.padEnd(5)} ${name}${detail ? '  ' + detail : ''}`); };
const request = (url, method, ms) => fetch(url, {method, headers: {'accept-encoding': 'identity'}, signal: AbortSignal.timeout(ms)});

// 1. Home page and the script it names.
try {
  const home = await request(base + '/', 'GET', QUICK_LIMIT_MS);
  const html = await home.text();
  const live = /site--([a-f0-9]{12})\.js/.exec(html)?.[0];
  const local = fs.readdirSync(path.join(root, 'web')).find(name => /^site--[a-f0-9]{12}\.js$/.test(name));
  if (home.status !== 200) report('FAIL', 'home page', `status ${home.status}`);
  else if (!/<title>[^<]+<\/title>/.test(html)) report('FAIL', 'home page', 'no <title>');
  else if (live === local) report('PASS', 'home page', `names the current script ${live}`);
  else report('WARN', 'home page', `names ${live || 'no script'}, this repository builds ${local}: the live site is not this version`);
} catch (error) { report('FAIL', 'home page', String(error.message || error)); }

// 2. Health check (exists once the hardened Worker is published).
try {
  const health = await request(base + '/_portfolio-health', 'GET', QUICK_LIMIT_MS);
  if (health.status === 200) report('PASS', 'health check', JSON.stringify(await health.json()));
  else if (health.status === 404) report('WARN', 'health check', 'not found: the Worker with the health check is not published yet');
  else report('FAIL', 'health check', `status ${health.status}`);
} catch (error) { report('FAIL', 'health check', String(error.message || error)); }

// 3. Downloads.
if (saveDir) fs.mkdirSync(saveDir, {recursive: true});
for (const url of downloads) {
  const expected = known.get(url);
  const extension = url.split('.').pop().toLowerCase();
  const name = url;
  try {
    const head = await request(`${base}/${url}`, 'HEAD', QUICK_LIMIT_MS);
    if (head.status !== 200) { report('FAIL', name, `status ${head.status}`); continue; }
    const length = Number(head.headers.get('content-length'));
    const type = (head.headers.get('content-type') || '').split(';')[0];
    if (TYPES[extension] && type !== TYPES[extension]) { report('FAIL', name, `type ${type}, expected ${TYPES[extension]}`); continue; }
    // The recorded fingerprint in originals.js is the standard: a mismatch is a failure. A mismatch with the copy
    // in Git only means the two copies differ, which the owner must reconcile: a warning, and the live file is still checked and saved.
    let comparable = expected;
    if (expected?.bytes && length !== expected.bytes) {
      if (expected.source !== 'the copy in Git') { report('FAIL', name, `${length} bytes, but ${expected.source} records ${expected.bytes}`); continue; }
      report('WARN', name, `live is ${length} bytes, the copy in Git is ${expected.bytes}: the two differ, decide which is right`);
      comparable = null;
      if (!wantHash) continue;
    }
    if (!wantHash) { report('PASS', name, `${(length / 1048576).toFixed(1)} MiB${expected ? '' : ' (no recorded size to compare)'}`); continue; }
    // Full download: fingerprint, and optionally keep a verified copy.
    const response = await request(`${base}/${url}`, 'GET', DOWNLOAD_LIMIT_MS);
    const hash = crypto.createHash('sha256');
    const chunks = [];
    for await (const chunk of response.body) { hash.update(chunk); if (saveDir) chunks.push(chunk); }
    const sha256 = hash.digest('hex');
    if (comparable?.sha256 && sha256 !== comparable.sha256) {
      if (comparable.source !== 'the copy in Git') { report('FAIL', name, `fingerprint ${sha256.slice(0, 12)}… differs from the one ${comparable.source} records (${comparable.sha256.slice(0, 12)}…)`); continue; }
      report('WARN', name, `fingerprint ${sha256.slice(0, 12)}… differs from the copy in Git (${comparable.sha256.slice(0, 12)}…)`);
    }
    if (saveDir) fs.writeFileSync(path.join(saveDir, path.basename(url)), Buffer.concat(chunks));
    recorded[url] = {bytes: length, sha256};
    report(comparable ? 'PASS' : 'INFO', name, `${(length / 1048576).toFixed(1)} MiB, sha256 ${sha256.slice(0, 12)}…${comparable?.sha256 ? ` matches ${comparable.source}` : ' (nothing recorded to compare)'}${saveDir ? ', saved' : ''}`);
  } catch (error) { report('FAIL', name, String(error.message || error)); }
}

if (args.includes('--write-manifest')) {
  // Records what is live now as the standard for next time (merging with what is already recorded).
  fs.writeFileSync(manifestPath, JSON.stringify({...manifest, ...recorded}, null, 2) + '\n');
  console.log(`Recorded ${Object.keys(recorded).length} fingerprints in scripts/downloads-manifest.json`);
}
const failed = rows.filter(level => level === 'FAIL').length, warned = rows.filter(level => level === 'WARN').length;
console.log(`\n${failed ? failed + ' check(s) FAILED' : 'All checks passed'}${warned ? `, ${warned} warning(s)` : ''} (${base})`);
process.exit(failed ? 1 : 0);
