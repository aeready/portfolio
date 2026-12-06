# Architecture

## System Context
A static portfolio site. Visitors load plain HTML, one CSS file and one script bundle from a Worker on OpenAI Sites (files in an R2 bucket), fronted by Cloudflare. There is no server code, no database and no accounts. All content is data in `web/projects.js`, `web/locales.js`, `web/originals.js` and `web/preview-assets.js`. The owner builds locally (`npm run build`) and uploads; this repository never publishes.

Load reality and sizing are recorded in Phase 8.

## Layer Map & Dependency Rule
Source dependencies point inward. There is no module system: scripts are joined into one file in the order given by `ORDER` in `scripts/build-js.mjs`, and they talk through frozen `window` objects. That order is the composition root (the "Main" that wires everything).

| Layer | Files | May depend on |
|---|---|---|
| 1. Data (entities) | `projects.js`, `locales.js`, `originals.js`, `preview-assets.js` | nothing |
| 2. Rules | `viewer-rules.js` (pure functions: categories, Korean text, spreads, stepping, neighbor project, swipes), `cards.js` (pure card markup) | data shapes, passed in as arguments |
| 3. Adapters | `site-core.js` (open project id, language strings, storage, clipboard, breakpoints), `app.js` (state, drawing, events), `project-page.js`, `home-motion.js`, `downloads.js` | layers 1 and 2, the page |
| 4. Frameworks and drivers | the browser (DOM, history, storage, View Transitions); the build (`scripts/build-*.mjs`, esbuild, Python font tools); hosting (`worker/index.js`, R2, Cloudflare); tests (Playwright, Chrome) | everything above, never the reverse |

Checked 2026-12-06: `viewer-rules.js` and `cards.js` touch no DOM, storage or browser state; the data files touch nothing; `build-html.mjs` and the tests load the inner files, not the reverse. The script load order is acyclic: data, then `site-core` and `viewer-rules`, then `cards`, then `app`, then `project-page` and `home-motion`.

Violations and gaps:

| Violation | Location | Fix | Status |
|---|---|---|---|
| Viewer rules (which slide or spread, stepping, neighbor project, swipes) were tangled with DOM and state in `app.js`, testable only through a browser or a fake page | `web/app.js` | Extract pure rules behind a plain-data interface | done 2026-12-06, commit c0eb335: `viewer-rules.js`, 14 unit tests in `scripts/test-rules.mjs` (no browser) |
| Browser storage and clipboard used directly, with scattered `try/catch` | `web/app.js` | Wrap in owned functions | done, commit ea38068: `savedLanguage`, `saveLanguage`, `copyText` in `site-core.js`. `press-boot.js` still reads the saved language itself because it loads before the bundle (accepted) |
| `project-page.js` depends on the class names and structure of the markup `app.js` draws, with no interface between them (20 MutationObservers) | `web/app.js`, `web/project-page.js` | `app.js` draws the finished page | deferred by owner (TECH-DEBT 27) |
| Production code bent for a test double: 13 `typeof x === 'function'` guards | `web/app.js`, `scripts/validate.mjs` | Shrink `validate.mjs` now that the rules have their own tests, or enrich the fake page | open (TECH-DEBT 25) |
| Scripts talk through `window` globals and load order | all scripts | ES modules | accepted for now (see Decision Log) |
| Hosting vendor (OpenAI Sites, R2) | `worker/index.js`, `.openai/hosting.json` | none needed: only the Worker and the build know about it; no site script mentions R2 | ok |

Score: 6 of 7 diagnostic questions pass (business rules testable without a framework; dependencies point inward; use-case rules independent of the page; framework confined to the edge; component graph has no cycles; one composition root). The seventh, "can you swap the database", does not apply (no database). The remaining gap is the DOM contract in the third row.

## Data & Storage Decisions
Recorded in Phase 9. Today: content is data files in the repository; the only per-visitor storage is the chosen language, in the browser's `localStorage`.

## Decision Log
| Date | Decision | Why |
|---|---|---|
| 2026-12-06 | No use-case classes, ports and adapters, or dependency-injection container | A small static site; extra layers would add files and indirection with nothing to swap. The boundary that pays is "pure rules vs the page" |
| 2026-12-06 | Draw one boundary: `viewer-rules.js` holds the rules as pure functions; `app.js` keeps state and drawing | Rules can be unit-tested in milliseconds against the real data; the page code shrinks to calling them |
| 2026-12-06 | Keep `window` globals and the load order in `build-js.mjs` as the composition root; do not move to ES modules yet | Modules would change how the Worker serves scripts and the CSP review; the header in each file states what it owns, needs and promises |
| 2026-12-06 | Wrap browser storage and clipboard in `site-core.js`; leave `press-boot.js` reading storage directly | The bundle never touches them; `press-boot.js` is a separate render-blocking file that runs first |
| 2026-12-06 | Defer "`app.js` draws the finished project page" | Biggest remaining coupling, but it changes markup and several tests; its own step |
| 2026-12-06 | Hub site (About, Projects, Creative Lab): reuse data, `viewer-rules.js`, `cards.js` and `site-core.js`; give the new pages their own shell and script | Keeps the Dependency Rule: new pages are new adapters over the same inner layers. Not started |
