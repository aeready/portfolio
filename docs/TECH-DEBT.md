# Technical Debt

## Debt Ledger
File names: since 2026-12-06 (commit 616f3e9) `press.js` and `edition.js` are `project-page.js` and `home-motion.js`. Rows keep the names used when they were written.
Found in the 2026-12-06 audit of the live site; the live script matches `main`. Priority: P1 fix next, P2 soon, P3 when nearby.

| # | Item | Location | Type | Risk | Effort | Priority | Status |
|---|---|---|---|---|---|---|---|
| 1 | On two-page spreads, clicking the right page opens the left page full screen, and full-screen next jumps from page 2 to 4 | `web/press.js` zoom view (`sync`, click handler) | bug | High: visitors can't enlarge right-hand pages | S | P1 | done 2026-12-06, commit 2574245 (owner chose B: full screen shows both pages); test updated |
| 2 | Ctrl, Command and Shift clicks on a slide are intercepted, and its label says "new tab" | `web/press.js` zoom click handler, label in `web/locales.js` | bug | Medium | S | P1 | Ctrl, Command and Shift clicks fixed 2026-12-06, commit c87e47a. Still open: the label says "new tab" but a plain click opens full screen; wording is the owner's call (both languages) |
| 3 | `teacher-development-final.pdf` is 74 MB; other PDFs 13 to 21 MB | `web/assets/downloads/` (stored in R2) | speed | Medium on phone data. Originals must not be replaced under the same label (AGENTS.md) | M | P2 | open; needs owner decision |
| 4 | No test for the project page layout built by `edition.js` | `web/edition.js` | test gap | Medium | M | P2 | open; in Characterization Backlog |
| 5 | `edition.js` rearranges the project window after `app.js` draws it, using MutationObservers | `web/edition.js`, `web/app.js` | structure | Medium: renaming a style name silently breaks layout | L | P3 | open; Phase 4 |
| 6 | Six stacked CSS layers, about 2,100 `!important` (limits in `scripts/css-budget.json`) | `web/*.css` | structure | Medium | L | P3 | open; Phase 3 needs a screenshot baseline first |
| 7 | Timeline progress and menu highlight are each set by two scripts with different rules | `web/press.js`, `web/edition.js`, `web/app.js` | duplication | Low | S | P3 | open |
| 8 | Large-original download is switched off for all five projects, but its code and records remain | `web/downloads.js`, `web/originals.js`, `web/app.js` | dead code | Low | S | P3 | open; confirm the owner won't turn it back on |
| 9 | Project filter bar is hidden at every size; its buttons and code still run | `web/index.html`, `web/app.js`, `web/press.js`, CSS | dead code | Low | M | P3 | done 2026-12-14 (owner: "remove filter"); markup, JS and strings removed, inert CSS selectors remain |
| 10 | Arrow keys don't change pages in the full-screen view | `web/press.js` | accessibility | Low | S | P3 | open |
| 11 | Leftovers: `press-intro` code, `withFacts`, `adult-communication` in `FEATURED` | `web/press.js`, `web/cards.js` | dead code | Low | S | P3 | done 2026-12-06, commit 0d6b1fc (JS only; leftover CSS is row 24) |
| 12 | Cloudflare's injected script is blocked by the security policy (console error on every visit) | Cloudflare settings, not the repo | config | Low | S | P3 | open; owner action |
| 13 | No CI; checks run by hand | repo | process | Medium | M | P3 | open |
| 14 | `validate.mjs` failed on Windows (path built wrongly) | `scripts/validate.mjs` | tooling | Medium | S | P1 | done 2026-12-06, commit b9c0cc9 |
| 15 | Public repository holds the CV PDF with contact details | GitHub settings | privacy | Medium | S | P2 | open; already an owner decision in CLAUDE.md |
| 16 | `npm run build` and the `--check` modes of the three build scripts did nothing on Windows and exited 0 (a URL compared with a path). An earlier "build-css --check passes" in this journey was a false pass | `scripts/build-css.mjs`, `build-js.mjs`, `build-html.mjs` | tooling | High: stale site files could ship unnoticed | S | P1 | done 2026-12-06, commit 2216627 |
| 17 | On Windows, Git converts files to CRLF, so the build checks report `site.css` and `index.html` as stale. Worked around in this clone with `git config core.autocrlf false`; a repo-wide fix would be a `.gitattributes` with `* text=auto eol=lf` | repo settings | tooling | Medium | S | P2 | open; owner decision |
| 18 | On desktop, the video on the Korean Office project covers the "All previews" button (the video is 522 px tall in a 320 px box), so a mouse can't reach it; keyboard works. Phones are fine | `web/press.css`, `web/edition.css` (`#video-stage`, `.gallery-controls`) | bug | Medium: a visible control that can't be clicked | S | P2 | done 2026-12-06, commit 4b7c12b (owner asked for the fix; video is now about 570 × 320 px at 1440 wide); test updated |
| 19 | Releasing a press-and-hold (loupe) on a slide also opens the full-screen view. `edition.js` tries to swallow that click, but `press.js` runs first | `web/press.js`, `web/edition.js` | bug | Medium | S | P2 | done 2026-12-06, commit 4b7c12b; test updated |
| 20 | The section index (`buildIndex`, `.ed-index`) is never called, so it never appears. About 40 lines of script plus CSS | `web/edition.js`, `web/edition.css` | dead code | Low | S | P3 | script done 2026-12-06, commit 0d6b1fc; CSS is row 24 |
| 21 | Choosing a page in "All pages" tries to focus the slide, but the sheet's close handler then puts focus back on the button | `web/edition.js` (`sheet` click handler) | bug | Low | S | P3 | open; pinned |
| 22 | `tidySkills` hides duplicate tool captions, but the page has no `.software-skills` list | `web/edition.js` | dead code | Low | S | P3 | done 2026-12-06, commit 0d6b1fc |
| 24 | CSS rules for removed features that can never match: `.ed-index`, `.press-intro*`, `.skill-alt` / `.software-skills` | `web/edition.css`, `web/press.css`, `web/style.css` | dead code | Low | M | P3 | done 2026-12-06, commit b6a11cc: 116 rules and 130 `!important` removed, `site.css` 15 KB smaller; 71 screenshots SAME. Note: `.skills-directory` and `.skills-heading` are live and were kept |
| 25 | Fake-page guards: 13 `typeof x === 'function'` checks in `app.js` exist only so `validate.mjs`'s fake DOM can run the file | `web/app.js`, `scripts/validate.mjs` | test-induced noise | Low | M | P3 | open; Phase 3 or 4 |
| 26 | `press.js` keeps a fourth copy of the "open project id" lookup (`projectId`) and `edition.js` defines `openProjectId` twice, one per scope. A shared place needs a new file | `web/press.js`, `web/edition.js` | duplication | Low | S | P3 | done 2026-12-06, commit 3968c58: `site-core.js` owns the rule; every copy replaced |
| 27 | `project-page.js` rearranges what `app.js` draws, through 20 MutationObservers, so class names in `app.js`'s markup are a hidden contract between two files (same root as row 5) | `web/app.js`, `web/project-page.js` | design | Medium | L | P3 | open; deferred by owner decision in Phase 4. Fix: `app.js` draws the finished page (cabinet, sheet button) directly; needs `validate.mjs` expectations and the browser tests updated together |
| 28 | 93 unused files in `web/assets` (4.8 MB, mostly old preview images and `learning-collage.svg`) belong to removed projects. Deleting them also means listing them in `worker/retired-assets.json` so the live site answers 410 | `web/assets/`, `worker/retired-assets.json` | dead assets | Low | S | P3 | done 2026-12-14 (owner: "lets cut it"); 197 unused files removed, all listed in `worker/retired-assets.json`; `NOTO-LICENSE.txt` kept |
| 29 | Old material committed to a public repository: `archive/` (35 MB), `claude-code/` (22 MB), `design/` (50 MB, screenshots and drafts) | repo root | clutter | Low | S | P3 | done 2026-12-14 (owner: "lets cut it"); folders removed, still in Git history |
| 30 | The share-card text in `index.html` (`og:description`, "250+ educators reached") repeats claims that also live in `locales.js`; social previews need static tags, so the copy stays, but it can drift | `web/index.html` head, `web/locales.js` | duplication (imposed) | Low | S | P3 | open; fix: generate the tags from `locales.js` in `build-html.mjs`, like the page text |
| 31 | Breakpoints and spacing numbers are repeated across about 6 CSS files and `site-core.js` (a stylesheet cannot read JS) | `web/*.css`, `web/site-core.js` | duplication (imposed) | Low | M | P3 | accepted; `site-core.js` says to change both together |
| 32 | English page text was held in both `index.html` and `locales.js`; 17 of 75 had drifted (menu said "Selected projects", then "Projects" after load) | `web/index.html`, `web/locales.js`, `scripts/build-html.mjs` | duplication (inadvertent) | Medium: wording differed for no-script visitors and first paint | S | P2 | done 2026-12-06, commit 6d77104: generated from `locales.js`; `build-html --check` fails on a hand edit |
| 33 | `CLAUDE.md` recorded the last push and what was not yet uploaded (facts Git and the changelog already hold) and a `.bak` file that does not exist | `CLAUDE.md` | stale documentation | Low | S | P3 | done 2026-12-06, commit b3dc83b |
| 34 | The Worker decoded every embedded file from base64 on each request (283 ms CPU for the 5.8 MB PDF, 86 ms for a video, again for every range request) | `worker/index.js` | speed / CPU | High if the host limits CPU time | S | P1 | done 2026-12-06, commit abd7ee0: 10 ms with identical bytes, decoded copies kept (24 MiB cap) |
| 35 | An R2 error or hang gave visitors an unhandled platform error | `worker/index.js` | resilience | Medium | S | P1 | done, commit abd7ee0: 8 s limit, 503 + `Retry-After` + `no-store`, one JSON log line |
| 36 | No health check and no alert on the site being down | `worker/index.js`, owner's monitoring | observability | Medium | S | P2 | endpoint done, commit abd7ee0 (`/_portfolio-health`); owner still to add an outside uptime monitor (see RELIABILITY.md) |
| 37 | Worker bundle is 61.5 MiB of a 63 MiB limit that once rejected a release (1.5 MiB headroom) | `scripts/build-worker.mjs`, bundle contents | capacity | High at the next big addition | M | P2 | watched: headroom printed and `npm run check` fails under 1 MiB; fix is moving assets to R2 (owner/hosting decision) |
| 38 | Files served from R2 (74 MB teacher-development PDF, 20.5 MB EPIK PDF) have no Range support, so an interrupted download restarts | `worker/index.js` | resilience | Medium on phones | M | P3 | open; with row 3 (compress the PDF) |
| 39 | A failed multipart assemble leaves its temporary parts in R2 (`site/upload-parts/`) | `worker/index.js` | steady state | Low | S | P3 | open |
| 40 | The Worker has not been load-tested | Worker | capacity | Low (static, tiny load) | M | P3 | open; test against a staging copy, never production |
| 41 | HTML, `site.css` and PDFs are `private, no-cache`, so every visit reaches the Worker and a CDN cannot absorb a burst for them | `worker/index.js` | capacity | Low | S | P3 | open; owner decision (the site is meant to be private) |
| 42 | The load estimates (20 to 200 visitors a day, no big burst) are the owner's guesses, and the hosting plan's request limits are unknown | `docs/ARCHITECTURE.md` | assumption | Low | S | P3 | open; owner: read a month of analytics and the plan's limits, then update the sizing table |
| 43 | The big downloads had no copy outside R2 that the owner could confirm | R2, owner's files | durability | High if R2 were lost | S | P2 | done 2026-12-06: verified backup of the 9 downloads (140.6 MiB) in `Documents\annaready-backup`, outside the repository; refresh it after each upload with `node scripts/verify-live.mjs --hash --save <folder>` |
| 44 | Two originals (EPIK PowerPoint 71 MB, USA Camp original PDF 34 MB) are not on the site and not in Git, so they exist only in the owner's own files | owner's files | durability | Medium | S | P2 | open; owner: confirm these have a backup; `originals.js` has their fingerprints |
| 45 | Restoring from the backup has never been rehearsed | process | durability | Low | S | P3 | open; rehearse once against a staging copy (`verify-live.mjs --base`) |
| 46 | Everything in this journey is unreleased: the commits on branch `quality/phase1-safety-net` (see `git log main..`) are not merged or pushed; the live site still serves the old script, and the hardened Worker (with `/_portfolio-health`) is not published | owner actions | release | Medium | S | P1 | open; owner: review the branch, merge when ready, upload `site.css`, `site--37eff96942d5.js`, `index.html`, publish the Worker, run `node scripts/verify-live.mjs`, tag the release |
| 47 | `epik-workshop-full.pdf` in Git (21,458,711 bytes) differs from the live copy (21,511,125 bytes) | `web/assets/epik-workshop-full.pdf`, R2 | data drift | Medium | S | P2 | open; owner: say which is right; `downloads-manifest.json` records the live one |
| 48 | The desktop project-page stage (`web/stage.css`) adds 86 `!important` marks (about 50 desktop, 36 phone) to beat older rules; 7 dead spine rules were deleted in the same change; the Skills and Contact sheet (`web/sections.css`) adds 5 more. The old desktop head, glance, gallery-tab and 2×2 cabinet rules in `edition.css` and `press.css` still serve phones and narrow windows | `web/stage.css`, `web/edition.css`, `web/press.css` | structure | Medium: more layers to fight | M | P2 | open; pay down when phones get the same stage layout, then the old rules can go |
| 23 | `edition.js` is about 725 lines holding nine unrelated jobs (project decorations, counters, menu bar, timeline, map, tab titles, focus, sizes, progress) | `web/edition.js` | structure | Medium | L | P3 | done 2026-12-06, commit 616f3e9: regrouped by what it touches (see Smell Inventory) |

## Smell Inventory
| Smell | Location | Refactoring | Status |
|---|---|---|---|
| Long function: `renderSlide`, 123 lines (video, image loading, spread partner, end page, counter, thumbnails state) | `web/app.js` | Extract Method, one step per job | done 2026-12-06 (commits a9fb32c, 1d0e13b, 76ca9e1, 7787f4e): now 18 lines, calling `syncVideoStage` (34), `loadSlideImage` (46), `renderFacingPage`, `renderEndPage`, `renderSlideControls`. `loadSlideImage` is still long; its slow-load and error handling could be split further (P3) |
| Long function: `openProject`, 50 lines, mostly one template literal with lines up to 1,500 characters | `web/app.js` | Extract Method per section (gallery, materials, story) | done 2026-12-06, commits 9a63434 and 64a4718: the template is `projectHeadHtml`, `projectGlanceHtml`, `galleryHtml`, `materialsHtml`, `roleHtml`, `storyHtml`, `projectFooterHtml`; `projectCard` and `recordProjectInHistory` extracted. `openProject` is now 38 lines of setup and orchestration |
| Long function: `buildCabinet`, 71 lines | `web/edition.js` | Extract Method (sort sections into files, build cards) | done 2026-12-06, commit 2618b53: `buildCabinet` is 7 lines calling `sortSectionsIntoFiles` (31), `buildFileCards`, `placeCabinet` |
| Fake-page guards (ledger 25) | `web/app.js` | Remove guards after enriching the fake page or retiring it | ticketed, Phase 3 |
| Magic numbers (widths, timings, sizes) | `web/app.js`, `web/press.js`, `web/edition.js` | Replace Magic Number with Symbolic Constant | done, commit b56b7d7. Tuning numbers for motion (map ring delays, mask size) left as they are |
| Dead code: section index, caption tidier, opening sequence, `withFacts`, unused variables | `web/edition.js`, `web/press.js`, `web/cards.js` | Remove Dead Code | done, commit 0d6b1fc |
| Duplicated expressions (animation replay ×3, open project id ×3) | `web/app.js`, `web/edition.js` | Extract Method | done, commit 9e4cd9c. A fourth copy remains (ledger 26) |
| Dated and audit-tagged comments, one comment wrong about phones | all four scripts | Delete journal comments; reword | done, commit a2a9ec5 |
| Dead CSS selectors (ledger 24) | CSS | Remove Dead Code, with screenshot proof | done 2026-12-06, commit b6a11cc |
| One-letter names `t`, `p`, `c`, `i` in short callbacks | all | none | accepted: `t` is the translation function (see conventions); the others are short-scope callbacks |

Phase 4 (design) findings, 2026-12-06. Score for the scripts: about 4/10 before, about 6.5/10 after.

| Smell | Location | Refactoring | Status |
|---|---|---|---|
| Information leakage: "which project is open" in 4 copies, "which language's strings" in 4, breakpoints and the portrait ratio in 3 files plus CSS | `app.js`, `press.js`, `edition.js` | Move to one module that owns the knowledge | done, commit 3968c58: `site-core.js`. CSS media queries still repeat the breakpoints (a CSS file cannot read JS) |
| Temporal decomposition: files named for the round they were written in (`press`, `edition`), each mixing project-page and home-page jobs | `press.js`, `edition.js` | Reorganize by knowledge: what the code touches | done, commit 616f3e9: `project-page.js` (decorates a project page) and `home-motion.js` (home page motion and controls); code moved, not rewritten |
| Hidden contract: `project-page.js` re-parses and rearranges the DOM that `app.js` draws, through 20 MutationObservers; class names are the interface | `app.js` markup, `project-page.js` | Draw the finished page in one place | deferred by owner decision (ledger 27) |
| No design-intent comments on scripts | all | Header comment per file: owns, needs, promises | done for the two new files and `site-core.js`; `app.js`, `cards.js`, `press-boot.js` still to get one |

Phase 5 (architecture) findings, 2026-12-06. Details in `docs/ARCHITECTURE.md`.

| Smell | Location | Refactoring | Status |
|---|---|---|---|
| Business rules mixed with DOM and state (Divergent Change: a rule change meant touching drawing code) | `web/app.js` | Extract Class / Move Method into a pure module | done, commit c0eb335: `viewer-rules.js` + `scripts/test-rules.mjs` |
| Direct use of browser storage and clipboard with repeated try/catch | `web/app.js` | Wrap the vendor API behind owned functions | done, commit ea38068 (`press-boot.js` excepted) |

## Sprout / Wrap Register
Code added beside legacy (to fold back in later). Empty so far.

## Debt Budget & Broken-Windows Policy
Adopted 2026-12-06 (Phase 6; owner chose "one nearby fix per round").

- **Budget:** every round of changes also fixes one open ledger item near the code it touches (the cheapest one in the same file or area). Note it in the changelog entry.
- **Broken windows:** any hack, workaround or unfinished piece gets a ledger row the same day (item, location, type, risk, effort, priority). A `TODO`, `FIXME` or `HACK` comment is allowed only if it names its row, for example `// debt #31`. A scan on 2026-12-06 found none in `web`, `scripts` or `worker`; recheck at the start of a round with `Select-String -Path web\*.js,scripts\*.mjs,worker\*.js -Pattern 'TODO|FIXME|HACK'`.
- **Board up what you cannot fix now:** hide or disable it, or stub it with a comment that names the ledger row; never leave it silently broken.
- **One source for each fact.** If the same words, numbers or rules appear in two files, one must be generated from the other, with a check that fails when they drift. Precedent: the English page text is generated from `locales.js` by `build-html.mjs`. Duplication the tools force on us (CSS breakpoints, share-card tags) is ledgered as "imposed".
- **Keep vendors behind one owned place:** hosting details in `worker/` and the build, browser storage and clipboard in `site-core.js`.
- **Undo notes:** every changelog entry says how to undo it and which files to upload, so a bad release can be rolled back by re-uploading the previous files.

## Adopted Conventions
Project rules that already apply are in `CLAUDE.md` and `AGENTS.md`: both languages for every visible change, no publishing, branch unless the owner says push, every new `!important` paid for by removing one.

Readability rules adopted 2026-12-06 (Phase 2; owner approved; written rules only, no script enforces them). They apply to new and touched code:
- **Comments say why, not when or who.** No date, audit number or round name in a code comment; the CHANGELOG holds that history.
- **Numbers that affect logic get a named constant** with a one-line meaning. Breakpoints match the CSS. Constants live inside each file's own function wrapper, because the scripts are joined into one file and top-level names would clash.
- **An expression repeated three times gets a helper.**
- **An empty `catch` needs a one-line reason** (for example, storage can be blocked in private windows).
- **No new fake-page guards** (`typeof x === 'function'`) in site code; if a test needs them, fix the test.
- **Names:** `t` means the translation function everywhere. Other short names only in short callbacks.
- **Dead code is deleted, not commented out**; Git remembers it.
- **One source for each fact; touch a file, fix one thing nearby** (Phase 6; details under Debt Budget & Broken-Windows Policy).
- **Every script file starts with a header** saying what knowledge it owns, what it needs, and what it promises to the rest of the site (design intent). Rules shared by more than one file live in `site-core.js`, not copied. Adopted in Phase 4, 2026-12-06.
- Phase 2 score for `app.js`, `press.js`, `edition.js`: about 5/10 before, about 6.5/10 after. The remaining gaps are the three long functions and the template string, each in the Smell Inventory with a fix.
