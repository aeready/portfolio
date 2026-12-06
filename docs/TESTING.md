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
| `web/viewer-rules.js` (category filter, Korean text, spreads, stepping, neighbor project, swipes) | 14 unit tests against the real project data, no browser: step sequences through a cover-first booklet, a spread-first book and single pages; what each spread shows; wrap-around; swipe limits | `scripts/test-rules.mjs` | Floating-point edge of the portrait ratio is not specified |
| `web/site-core.js` (open project id, strings, storage, clipboard) | Covered indirectly: language persistence and email copy in `validate.mjs`; project id in the browser tests | `scripts/validate.mjs`, browser tests | Blocked storage (private window) |
| `web/project-page.js`: full-screen view | Spread: cover alone, both pages shown, next and previous by spread, arrow key (pinned: does nothing), zoom toggle, Escape. Single page: open, next, Escape, focus return. Ctrl+click opens a new tab. Phone tap-to-zoom | `scripts/qa/viewer-characterization.cjs` | Zoom pan position, Korean labels, hint text |
| `web/project-page.js`: project page decorations | Four-card cabinet on all five projects; Previous/Next at first, middle and last; running foot (wide vs narrow); English-Korean-English while open, no duplicates; "All pages" sheet (open, pick, current page, Escape, portrait books, video project); loupe hold and release (no full screen afterwards); video stays clear of the "All previews" button; phone run | `scripts/qa/edition-characterization.cjs` | Sheet and loupe in Korean; loupe on the second page of a spread; Korean text of the folio on narrow screens |
| `web/project-page.js` and `web/home-motion.js`: page-level parts | Tab title and its reset; focus on the project title; "02 / 05"; progress line; download sizes; thumbnail strip arrow keys; missing-project note; hero counters; menu ink bar and highlight; timeline progress; map pins, rings and route; card cover proportions | `scripts/qa/edition-page-characterization.cjs` | Scroll parallax offsets, card tilt on hover, the travelling light on the timeline line, map lighting on hover and on the phone swipe row, reduced-motion paths, phone and Korean runs of these |
| `web/downloads.js` | The switched-off original-file download code | `scripts/validate-downloads.mjs` | None while the feature stays off |
| `web/projects.js`, `web/locales.js` | English and Korean strings paired; originals records | `scripts/validate-locales.mjs` | Wording itself |
| `worker/index.js` | Upload authorization and checksums, routing, content types, HEAD, caching, embedded home page, video ranges, the Anki deck; R2 failure and hang give a 503 with Retry-After; upload failure; health check ok and degraded three ways; decoded files reused and bounded (fails when the cache is switched off) | `scripts/validate-worker.mjs` (run by `npm run check` after `build-worker.mjs --strict`, which also guards the size headroom) | Real R2, the host's CPU limit, range requests for R2 files |
| Page weight | Bytes and requests per visit: home page (scrolled) and an opened project, desktop and phone, against budgets (home 1.8 MB / 55 requests, project +1.3 MB / +30) | `scripts/qa/page-weight.cjs` | Real network speed, second visits (cache) |
| CSS and overall look | `!important` limits; `site.css` matches its sources; 71 screenshots (home page at five widths in both languages, the five project pages at phone and desktop width, 40 gallery states, the 404 page) | `scripts/lint-source.mjs`, `scripts/build-css.mjs --check`, `scripts/qa/visual-regression.cjs` | Hover and focus states; real phones; Safari and Firefox |

## Characterization Backlog
- [x] Project page layout (was `edition.js`), sheet, loupe, folio, Previous/Next, tab title, counters, timeline, map (done 2026-12-06; `edition.js` is now open to later phases for what the map lists as pinned)
- [ ] Home-page motion in `home-motion.js`: parallax offsets, card tilt, timeline light, map lighting, reduced motion (risk: low; priority: P3)
- [ ] Korean runs of the sheet, loupe and page-level checks (risk: medium; priority: P2)
- [ ] Korean mode inside the full-screen view (risk: medium; priority: P2)
- [x] Screenshot baseline with `visual-regression.cjs` (done 2026-12-06, used for all of Phase 3)
- [x] Run `validate-worker.mjs`: passes (2026-12-06; now part of `npm run check`)

## CI Gates
On Windows, run `git config core.autocrlf false` once in the clone, then re-checkout files, or the build `--check` steps report stale files (TECH-DEBT #17). Since 2026-12-06 the build scripts really run on Windows; before that their `--check` modes silently did nothing.

No CI exists. One command runs everything below: `npm run check` (add `-- --quick` to skip the browser tests). It does not rebuild: run `npm run build` first after editing scripts or CSS. For structure-only changes also compare screenshots: `node scripts/qa/visual-regression.cjs capture .qa/before` on the old code, `capture .qa/after` on the new, then `compare .qa/before .qa/after` (71 screenshots; SAME means no visible change).

The individual commands, in order, before handing changes to the owner:
```
npm run build
node scripts/validate.mjs && PORTFOLIO_TEST_DIRECT_ENTRY=1 node scripts/validate.mjs
node scripts/test-rules.mjs
node scripts/validate-locales.mjs && node scripts/validate-downloads.mjs
node scripts/build-css.mjs --check && node scripts/build-js.mjs --check && node scripts/build-html.mjs --check
node scripts/lint-source.mjs
node scripts/build-worker.mjs --strict && node scripts/validate-worker.mjs
node scripts/qa/viewer-characterization.cjs
node scripts/qa/edition-characterization.cjs
node scripts/qa/edition-page-characterization.cjs
node scripts/qa/page-weight.cjs
```
Also from CLAUDE.md when relevant: `scripts/build-worker.mjs` then `validate-worker.mjs`, `check-korean-font.py` (needs Python), `scripts/qa/audit-sizes.cjs`.
