#!/usr/bin/env node
// Runs every automatic check in one go and prints one line per check.
//
//   node scripts/check-all.mjs           all checks (about 2 minutes)
//   node scripts/check-all.mjs --quick   skip the three browser tests (about 10 seconds)
//
// Run `npm run build` first if you changed any web/*.js or *.css. Needs `npm install` and Google Chrome for the
// browser tests. Exits 1 if anything fails. Visual comparison is separate: scripts/qa/visual-regression.cjs.
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const quick = process.argv.includes('--quick');

const checks = [
  ['web pages and viewer logic (fake page)', ['scripts/validate.mjs'], {}],
  ['same, opening on a project link', ['scripts/validate.mjs'], {PORTFOLIO_TEST_DIRECT_ENTRY: '1'}],
  ['viewer rules (no browser, no fake page)', ['scripts/test-rules.mjs'], {}],
  ['English and Korean strings paired', ['scripts/validate-locales.mjs'], {}],
  ['downloads', ['scripts/validate-downloads.mjs'], {}],
  ['site.css matches its sources', ['scripts/build-css.mjs', '--check'], {}],
  ['script bundle is current', ['scripts/build-js.mjs', '--check'], {}],
  ['index.html is current', ['scripts/build-html.mjs', '--check'], {}],
  ['!important limits', ['scripts/lint-source.mjs'], {}],
  ['Worker bundle builds with at least 1 MiB of size headroom', ['scripts/build-worker.mjs', '--strict'], {}],
  ['Worker routes, health check, failure handling, ranges', ['scripts/validate-worker.mjs'], {}],
];
if (!quick) {
  checks.push(
    ['browser: full-screen viewer', ['scripts/qa/viewer-characterization.cjs'], {}],
    ['browser: project page decorations', ['scripts/qa/edition-characterization.cjs'], {}],
    ['browser: page-level behavior', ['scripts/qa/edition-page-characterization.cjs'], {}],
    ['browser: page weight within budget', ['scripts/qa/page-weight.cjs'], {}],
  );
}

let failed = 0;
for (const [name, args, env] of checks) {
  const started = Date.now();
  const run = spawnSync(process.execPath, args, {cwd: root, env: {...process.env, ...env}, encoding: 'utf8'});
  const seconds = ((Date.now() - started) / 1000).toFixed(1);
  if (run.status === 0) console.log(`PASS  ${name} (${seconds}s)`);
  else {
    failed++;
    console.log(`FAIL  ${name} (${seconds}s)`);
    console.log((run.stderr || run.stdout || '').trim().split('\n').slice(0, 14).map(line => '      ' + line).join('\n'));
  }
}
console.log(failed ? `\n${failed} check(s) failed` : `\nAll ${checks.length} checks passed${quick ? ' (browser tests skipped)' : ''}`);
process.exit(failed ? 1 : 0);
