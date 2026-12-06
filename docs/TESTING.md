# Testing

## Test Strategy
Three layers, fastest first.
1. **Fake-page checks (Node, seconds).** `scripts/validate.mjs` runs `web/app.js` in a fake page. `validate-locales.mjs`, `validate-downloads.mjs`, `validate-worker.mjs`, `lint-source.mjs` and `build-css.mjs --check` cover strings, downloads, the Worker and CSS limits. Run after every change.
2. **Real-browser checks (Playwright driving Chrome, about a minute).** `scripts/qa/*.cjs`. The newest, `viewer-characterization.cjs`, starts its own server and needs no setup beyond `npm install`. Run before the owner reviews.
3. **Screenshot comparison (CSS refactors only).** `scripts/qa/visual-regression.cjs` captures before and after; a pure refactor must be byte-identical.

"Green" means every command in the CI Gates list passes. A test that pins a known bug is marked `PINNED BUG`; fix the bug and change that line in the same commit.

## Safety Net Map
| Module | Pinned behaviors | Test files | Gaps |
|---|---|---|---|
| `web/app.js` (projects, gallery, language, history) | Project order and count; every slide in both languages; filters; language switch keeps position; deep link, Back and Forward; mobile menu; email reveal and copy | `scripts/validate.mjs`, `scripts/validate-locales.mjs` | Swipe, video errors, spread layout by screen width, view transitions |
| `web/press.js` full-screen view | Spread: cover alone, both pages shown, next and previous by spread, arrow key (pinned: does nothing), zoom toggle, Escape. Single page: open, next, Escape, focus return. Ctrl+click opens a new tab. Phone tap-to-zoom | `scripts/qa/viewer-characterization.cjs` | Zoom pan position, Korean labels, hint text |
| `web/edition.js` (project page layout, "All pages" sheet, magnifier, neighbor labels, section index) | Nothing | none | All of it |
| `web/downloads.js` | The switched-off original-file download code | `scripts/validate-downloads.mjs` | None while the feature stays off |
| `web/projects.js`, `web/locales.js` | English and Korean strings paired; originals records | `scripts/validate-locales.mjs` | Wording itself |
| `worker/index.js` | File routing and content types | `scripts/validate-worker.mjs` | Not run on 2026-12-06 (needs `build-worker.mjs`) |
| CSS | `!important` limits; `site.css` matches its sources | `scripts/lint-source.mjs`, `scripts/build-css.mjs --check` | Visual comparison not yet captured |

## Characterization Backlog
- [ ] `edition.js` project page layout: sections, sheet, section index (risk: high, it rebuilds the project window; priority: P2)
- [ ] Korean mode inside the full-screen view (risk: medium; priority: P2)
- [ ] Timeline progress and menu highlight (two scripts each) (risk: low; priority: P3)
- [ ] Capture a screenshot baseline with `visual-regression.cjs` before any CSS cleanup (risk: high for Phase 3; priority: P2)
- [ ] Run `validate-worker.mjs` once and record the result (risk: low; priority: P3)

## CI Gates
On Windows, run `git config core.autocrlf false` once in the clone, then re-checkout files, or the build `--check` steps report stale files (TECH-DEBT #17). Since 2026-12-06 the build scripts really run on Windows; before that their `--check` modes silently did nothing.

No CI exists. Run by hand, in this order, before handing changes to the owner:
```
npm run build
node scripts/validate.mjs && PORTFOLIO_TEST_DIRECT_ENTRY=1 node scripts/validate.mjs
node scripts/validate-locales.mjs && node scripts/validate-downloads.mjs
node scripts/build-css.mjs --check && node scripts/build-js.mjs --check && node scripts/build-html.mjs --check
node scripts/lint-source.mjs
node scripts/qa/viewer-characterization.cjs
```
Also from CLAUDE.md when relevant: `scripts/build-worker.mjs` then `validate-worker.mjs`, `check-korean-font.py` (needs Python), `scripts/qa/audit-sizes.cjs`.
