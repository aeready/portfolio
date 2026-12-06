# Technical Debt

## Debt Ledger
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
| 9 | Project filter bar is hidden at every size; its buttons and code still run | `web/index.html`, `web/app.js`, `web/press.js`, CSS | dead code | Low | M | P3 | open; confirm with owner ("Apps coming soon") |
| 10 | Arrow keys don't change pages in the full-screen view | `web/press.js` | accessibility | Low | S | P3 | open |
| 11 | Leftovers: `press-intro` code, `withFacts`, `adult-communication` in `FEATURED` | `web/press.js`, `web/cards.js` | dead code | Low | S | P3 | open |
| 12 | Cloudflare's injected script is blocked by the security policy (console error on every visit) | Cloudflare settings, not the repo | config | Low | S | P3 | open; owner action |
| 13 | No CI; checks run by hand | repo | process | Medium | M | P3 | open |
| 14 | `validate.mjs` failed on Windows (path built wrongly) | `scripts/validate.mjs` | tooling | Medium | S | P1 | done 2026-12-06, commit b9c0cc9 |
| 15 | Public repository holds the CV PDF with contact details | GitHub settings | privacy | Medium | S | P2 | open; already an owner decision in CLAUDE.md |
| 16 | `npm run build` and the `--check` modes of the three build scripts did nothing on Windows and exited 0 (a URL compared with a path). An earlier "build-css --check passes" in this journey was a false pass | `scripts/build-css.mjs`, `build-js.mjs`, `build-html.mjs` | tooling | High: stale site files could ship unnoticed | S | P1 | done 2026-12-06, commit 2216627 |
| 17 | On Windows, Git converts files to CRLF, so the build checks report `site.css` and `index.html` as stale. Worked around in this clone with `git config core.autocrlf false`; a repo-wide fix would be a `.gitattributes` with `* text=auto eol=lf` | repo settings | tooling | Medium | S | P2 | open; owner decision |
| 18 | On desktop, the video on the Korean Office project covers the "All previews" button (the video is 522 px tall in a 320 px box), so a mouse can't reach it; keyboard works. Phones are fine | `web/press.css`, `web/edition.css` (`#video-stage`, `.gallery-controls`) | bug | Medium: a visible control that can't be clicked | S | P2 | done 2026-12-06, commit 4b7c12b (owner asked for the fix; video is now about 570 × 320 px at 1440 wide); test updated |
| 19 | Releasing a press-and-hold (loupe) on a slide also opens the full-screen view. `edition.js` tries to swallow that click, but `press.js` runs first | `web/press.js`, `web/edition.js` | bug | Medium | S | P2 | done 2026-12-06, commit 4b7c12b; test updated |
| 20 | The section index (`buildIndex`, `.ed-index`) is never called, so it never appears. About 40 lines of script plus CSS | `web/edition.js`, `web/edition.css` | dead code | Low | S | P3 | open; pinned as empty |
| 21 | Choosing a page in "All pages" tries to focus the slide, but the sheet's close handler then puts focus back on the button | `web/edition.js` (`sheet` click handler) | bug | Low | S | P3 | open; pinned |
| 22 | `tidySkills` hides duplicate tool captions, but the page has no `.software-skills` list | `web/edition.js` | dead code | Low | S | P3 | open; pinned |
| 23 | `edition.js` is about 725 lines holding nine unrelated jobs (project decorations, counters, menu bar, timeline, map, tab titles, focus, sizes, progress) | `web/edition.js` | structure | Medium | L | P3 | open; Phase 4, now covered by tests |

## Smell Inventory
| Smell | Location | Refactoring | Status |
|---|---|---|---|
| | | | Filled from Phase 2 on |

## Sprout / Wrap Register
Code added beside legacy (to fold back in later). Empty so far.

## Debt Budget & Broken-Windows Policy
Set in Phase 6.

## Adopted Conventions
Set in Phase 2. Project rules that already apply are in `CLAUDE.md` and `AGENTS.md`: both languages for every visible change, no publishing, branch unless the owner says push, every new `!important` paid for by removing one.
