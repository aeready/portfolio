# Improve Code Quality Plan

## Context
Started 2026-12-06. Project: annaready.kr, an education portfolio site. Repository: https://github.com/aeready/portfolio (public). Local copy: `Documents\annaready-portfolio`, work branch `quality/phase1-safety-net`.

### Intake
| Question | Answer |
|---|---|
| What it does / worst failure | Portfolio shown to employers. Worst failure: the project viewer breaks (projects don't open or slides don't show). |
| Next change / starting module | Projects and viewer (`web/app.js`, plus the add-ons in `web/press.js` and `web/edition.js`). |
| Existing tests | Yes. `scripts/validate.mjs` runs `web/app.js` in a fake page. Also `validate-locales`, `validate-downloads`, `validate-worker`, `lint-source`, `build-css --check`. All pass on 2026-12-06. No CI. |
| Stack | Plain HTML, CSS and JavaScript, built with esbuild (`npm run build`). A small Worker (`worker/index.js`) serves files from the OpenAI Sites host. No framework or database. |
| Production / load | Live and public; traffic unknown, expected low. |
| Outbound dependencies | None at runtime beyond its own files. Build tooling: esbuild, Python scripts for fonts and previews. |
| How much of the journey | All phases, as deep as possible. |

### Project rules to respect (from CLAUDE.md)
- Push to `main` only when the owner says so; use a branch otherwise.
- The owner uploads and publishes the site; we don't publish.
- Run `npm run build` after editing `web/*.js` or CSS, then the checks listed in CLAUDE.md.
- Explain changes in plain language, with before and after screenshots for visual changes.

### Source status (2026-12-06)
- The live site's script (`site--0c6eea567ddc.js`) is the same hash as the one in `web/`, so `main` matches what is live.
- `validate.mjs` failed on Windows (it built `C:\C:\...`). Fixed in its own commit.
- `validate.mjs` loads only `app.js`. It does not load `press.js`, `edition.js` or `downloads.js`.

## Phase Status
| Phase | Skill | Status | Artifact | Date |
|---|---|---|---|---|
| 1 — Build the safety net | working-with-legacy-code | done (viewer: `app.js`, `press.js` full-screen view) | TESTING.md + TECH-DEBT.md (GATE) | 2026-12-06 |
| 2 — Make the code readable | clean-code | done (`app.js`, `press.js`, `edition.js`, `cards.js`) | TECH-DEBT.md | 2026-12-06 |
| 3 — Apply named refactorings | refactoring-patterns | done (`renderSlide`, `openProject`, `buildCabinet`, dead CSS) | TECH-DEBT.md | 2026-12-06 |
| 4 — Reduce complexity | software-design-philosophy | done (shared rules and regrouping; "draw the finished page in app.js" deferred) | TECH-DEBT.md | 2026-12-06 |
| 5 — Draw the architecture boundary | clean-architecture | done (rules extracted, storage and clipboard wrapped) | ARCHITECTURE.md | 2026-12-06 |
| 6 — Lock in the habits | pragmatic-programmer | done (page text single-sourced, stale notes fixed, policy written) | TECH-DEBT.md | 2026-12-06 |
| 7 — Make it survive production | release-it | done (Worker hardened; owner still to add an uptime monitor) | RELIABILITY.md | 2026-12-06 |
| 8 — Size for real load | system-design | done (no scaling needed; triggers recorded) | ARCHITECTURE.md + RELIABILITY.md | 2026-12-06 |
| 9 — Get the data layer right | ddia-systems | done (no database; downloads fingerprinted, verified live and backed up) | ARCHITECTURE.md | 2026-12-06 |
| Optional — Domain language | domain-driven-design | skipped: the code does not tangle around business language; the rules were separated in Phase 5 and the domain is one small aggregate (a project) | ARCHITECTURE.md | 2026-12-06 |
Statuses: pending · in-progress · awaiting-evidence · done · deferred: <reason> · skipped: <reason>

## Key Decisions
| Date | Phase | Decision | Rationale |
|---|---|---|---|
| 2026-12-06 | Intake | Run all phases as deep as possible | Owner's choice |
| 2026-12-06 | Intake | Start Phase 1 with the projects and viewer code | Next planned change and worst failure if broken |
| 2026-12-06 | Intake | Work on branch `quality/phase1-safety-net`, nothing on `main` | Owner's choice; matches CLAUDE.md |
| 2026-12-06 | 1 | Download `esbuild` and `playwright-core` with npm; use the installed Chrome | Owner's choice; no browser download |
| 2026-12-06 | 1 | Pin known bugs as `PINNED BUG` and ledger them; fix each in its own commit | Callers may depend on the quirk; keeps structure and behavior changes apart |
| 2026-12-06 | 1 | `edition.js` stays off-limits until pinned | Gate rule: no phase touches code absent from the Safety Net Map |
| 2026-12-06 | 1 | `edition.js` pinned (decorations and page-level parts); motion details and Korean runs stay in the backlog | Gate rule: later phases may touch only what the Safety Net Map lists as pinned |
| 2026-12-06 | 1 | Full-screen view shows both pages of a spread (option B) | Owner's choice; no text change, so no translation needed |
| 2026-12-06 | 1 | `core.autocrlf false` in this clone | Windows line endings made the build checks report stale files |
| 2026-12-06 | 2 | Apply four cleanups now (named numbers, dead code, shared helpers, stale comments); long-function splits wait for Phase 3 | Owner's choice; big splits are named refactorings with their own tests |
| 2026-12-06 | 2 | Adopt the written readability rules in TECH-DEBT.md; no script enforces them | Owner's choice; keeps checks quiet while code is still being cleaned |
| 2026-12-06 | 3 | Scope: split the three long functions and remove dead CSS; no feature to prepare for | Owner's choice |
| 2026-12-06 | 4 | Do the shared-rules module and the regrouping now; defer "draw the finished page in app.js" | Owner's choice; biggest change, touches several tests, better as its own step |
| 2026-12-06 | 4 | Every script file starts with a header: owns, needs, promises | Owner's choice (design-intent comments) |
| 2026-12-06 | 9 | Download the 9 live downloads to `Documents\annaready-backup` and record their fingerprints | Owner was unsure other copies exist; the site's file store may be the only one |
| 2026-12-06 | 9 | Add `verify-live.mjs` (read-only check of the live site) | Owner's choice |
| 2026-12-06 | 8 | Load assumptions: 20 to 200 visitors a day, no big burst; size for 10 times the upper figure. No scaling moves now | Owner's answers; every move waits for its trigger number |
| 2026-12-06 | 7 | Fix now: faster decoding with memory, friendly R2 failure, health check, size headroom in the checks | Owner's choice (all four) |
| 2026-12-06 | 6 | Fix the duplicated page text and stale CLAUDE.md notes now; leave clutter as owner decisions | Owner's choice |
| 2026-12-06 | 6 | Policy: one nearby ledger fix per round; every hack gets a ledger row the same day | Owner's choice |
| 2026-12-06 | 5 | Extract the viewer rules and wrap storage and clipboard; write ARCHITECTURE.md | Owner's choice; no ports-and-adapters layers for a small static site (see its Decision Log) |
| 2026-12-06 | 3 | Screenshot comparison treats under 0.2% changed pixels as run-to-run noise | Same Chrome gives tiny differences in lazy-loaded images; real layout changes move far more |

## Findings from the 2026-12-06 audit of the live site
Numbers match the audit report in the chat. Each becomes a Debt Ledger row in Phase 1.
1. Full-screen view skips right-hand pages on two-page spreads (`press.js` zoom view). Bug.
2. Ctrl+click on a slide is blocked, and its label says "new tab". Bug.
3. `teacher-development-final.pdf` is 74 MB.
4. No test covers `press.js` or `edition.js`.
5. `edition.js` rebuilds the project window with MutationObservers.
6. CSS: six layers, about 2,100 `!important` (budget file exists in `scripts/css-budget.json`).
7. Timeline progress and menu highlight are each controlled by two scripts.
8. Large-original download feature is switched off for every project.
9. Project filter bar is hidden at all sizes; its code still runs.
10. Arrow keys do nothing in full-screen view.
11. Leftover code (`press-intro`, `withFacts`, `adult-communication`).
12. Cloudflare's injected script is blocked by the security policy (console error).

## Exit Checklist (closed 2026-12-06)
- [x] Business rules have tests that run with no database or framework: `scripts/test-rules.mjs` (14 tests) and the pinned browser behavior (TESTING.md Safety Net Map complete for every changed module).
- [x] Every outbound call has a timeout and a friendly failure; deep health check exists; the owner still has to publish the Worker and add an outside monitor (RELIABILITY.md; TECH-DEBT 36 and 46).
- [x] Dependency Rule holds: data and rules import nothing from the page; one known gap, the DOM contract between `app.js` and `project-page.js` (ARCHITECTURE.md; TECH-DEBT 27).
- [x] Database isolation level: not applicable, there is no database; data decisions are in ARCHITECTURE.md (Data & Storage Decisions).
- [x] No untracked hacks: every open item is a Debt Ledger row with a priority (TECH-DEBT.md, 47 rows).

## Journey summary
Nine phases and one skipped optional phase, all on branch `quality/phase1-safety-net` (see `git log`): 15 checks run by `npm run check` (Node checks, Worker tests, three browser tests, page-weight budgets) plus screenshot comparison; the viewer, the project-page decorations and the Worker are pinned by tests; long functions split; dead code and 116 unused CSS rules removed; shared rules in `site-core.js` and `viewer-rules.js`; English page text generated from `locales.js`; the Worker hardened; load sized (about 1 request a second at 10 times the expected traffic); downloads fingerprinted, verified live and backed up. Nothing was pushed or published. What is left is the owner's: the open Debt Ledger rows, led by row 46 (release it).

## Next Actions
Everything still open is carried into the Debt Ledger (`TECH-DEBT.md`), which is the single queue from now on; the owner items below are the ones that need you.
- [x] Find the GitHub repository (agent, 2026-12-06)
- [x] Get the source on this computer and install Git (agent, 2026-12-06)
- [x] Pin the `press.js` zoom view in `scripts/qa/viewer-characterization.cjs` (agent, 2026-12-06)
- [x] Write docs/TESTING.md and docs/TECH-DEBT.md (agent, 2026-12-06)
- [x] Fix ledger rows 1 and 2: owner chose B (both pages); fixed in commits 2574245 and c87e47a, test updated (agent, 2026-12-06)
- [ ] Owner: decide the slide label wording ("new tab") in English and Korean, and whether to add `.gitattributes` for line endings (ledger rows 2 and 17)
- [x] Pin `edition.js` before any phase touches it: two browser tests, 2026-12-06 (agent)
- [x] Fix bugs 18 and 19 (ledger): video no longer covers "All previews"; loupe release no longer opens full screen (agent, 2026-12-06, commit 4b7c12b)
- [x] Phase 2 (readability): named constants, dead code deleted, shared helpers, comments reworded (agent, 2026-12-06, commits b56b7d7, 0d6b1fc, 9e4cd9c, a2a9ec5)
- [x] Phase 3 (named refactorings): `renderSlide` 123 to 18 lines, `openProject` 50 to 38 with the template in seven pieces, `buildCabinet` 71 to 7, 116 dead CSS rules removed; 12 commits, each green (agent, 2026-12-06)
- [x] Phase 4 (deeper modules): `site-core.js` for shared rules; `press.js` + `edition.js` regrouped into `project-page.js` and `home-motion.js` (agent, 2026-12-06, commits 3968c58, 616f3e9)
- [ ] Add a header comment to `app.js`, `cards.js` and `press-boot.js` (agent, small)
- [x] Phase 5 (architecture boundary): `viewer-rules.js` with 14 unit tests; storage and clipboard wrapped in `site-core.js`; `docs/ARCHITECTURE.md` written (agent, 2026-12-06, commits c0eb335, ea38068)
- [x] Phase 6 (habits): English page text generated from `locales.js`; stale CLAUDE.md facts replaced; debt budget and broken-windows policy written (agent, 2026-12-06, commits 6d77104, b3dc83b)
- [ ] Owner decisions from Phase 6: delete unused assets and old folders? (ledger 28, 29); generate share-card tags from `locales.js`? (ledger 30)
- [x] Phase 7 (survive production): Worker decode 28x faster with bounded memory, 503 on R2 failure, health check, size headroom guard, Worker tests in `npm run check`; `docs/RELIABILITY.md` written (agent, 2026-12-06, commit abd7ee0)
- [ ] Owner: publish the new Worker (`node scripts/build-worker.mjs`), then set up an outside uptime monitor on `/_portfolio-health` (settings in RELIABILITY.md); tag published states in Git (owner)
- [x] Phase 8 (size for real load): measured page weights, estimated 1 request a second at 10 times expected traffic, no scaling moves, triggers recorded; page-weight budgets added to `npm run check` (agent, 2026-12-06)
- [ ] Owner: replace the load guesses with a month of host analytics and check the hosting plan's request limits (ledger 42)
- [x] Phase 9 (data layer): data decisions recorded; `scripts/verify-live.mjs` and `scripts/downloads-manifest.json` added; 9 downloads verified live and backed up to `Documents\annaready-backup`; journey closed (agent, 2026-12-06)
- [ ] Owner: release the work (TECH-DEBT 46), decide the EPIK PDF mismatch (47), confirm backups of the two originals not on the site (44), plus the earlier owner items (label wording in ledger 2, `.gitattributes` 17, repository visibility 15, old folders and unused assets 28 and 29, analytics 42)
- [ ] Capture a screenshot baseline with `visual-regression.cjs` before Phase 3 CSS work (agent)
- [ ] Decide whether the repository should stay public; it holds the CV PDF with contact details (owner; already listed in CLAUDE.md)
