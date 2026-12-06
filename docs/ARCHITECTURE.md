# Architecture

## System Context
A static portfolio site. Visitors load plain HTML, one CSS file and one script bundle from a Worker on OpenAI Sites (files in an R2 bucket), fronted by Cloudflare. There is no server code, no database and no accounts. All content is data in `web/projects.js`, `web/locales.js`, `web/originals.js` and `web/preview-assets.js`. The owner builds locally (`npm run build`) and uploads; this repository never publishes.

### Load reality and sizing (Phase 8, 2026-12-06)
**Requirements.** A personal portfolio. Availability target 99.5% a month (about 3.6 hours of downtime; the host gives no SLA). Pages should load in a few seconds from Korea. No accounts, no forms, no writes by visitors.

**Assumptions (the owner's estimates, not measurements).** A normal day brings 20 to 200 visitors; no large burst is expected. Sizing target: 10 times the upper figure, 2,000 visitors a day.

**Cost of one visit (measured, text gzipped).** Home page: 1.5 MB and 43 requests on a desktop, 0.9 MB and 34 on a phone. Opening a project adds about 1.0 MB and 15 requests. On average a visitor opens 1.5 projects (40% of visitors open any) and 1 in 10 downloads a PDF of about 8 MB. That is about 2.6 MB and 47 requests for a first-time visit. `scripts/qa/page-weight.cjs` keeps these within budgets (home 1.8 MB, project +1.3 MB).

| | Normal day (200 visitors) | Sizing target (2,000 visitors) |
|---|---|---|
| Requests a day | about 9,400 | about 94,000 |
| Average rate | 0.11 per second | 1.1 per second |
| Peak (5 times average) | 0.5 per second | about 5 per second |
| One visit's own burst | 47 requests in about 3 s (about 16 per second) | 20 visits in the same 3 s: about 310 per second, for seconds |
| Bandwidth | about 16 GB a month | about 160 GB a month |

A Worker serves thousands of requests a second, so none of this is load in the usual sense.

**Storage.** The repository's `web/` is 86 MB. The large originals in R2 (PPTX, PDFs) are roughly 260 MB. Growth is about 0.2 GB a year (a few projects at 30 to 80 MB each), under 1 GB in three years, against a 10 GB free tier.

**What fails first, in order.**
1. **The Worker bundle's size limit**, not traffic: 97.6% used, 1.5 MiB left; one or two more projects would break the release. Guarded in `npm run check` (RELIABILITY.md, ledger 37).
2. **A request cap on the hosting plan**, if it has one (a Worker free plan allows 100,000 requests a day, which is about 2,100 visitors a day at 47 requests each). The plan's limits are unknown; check them.
3. CPU per request is now 1 to 10 ms (was up to 283 ms before Phase 7). Bandwidth and R2 storage are not close to any limit.

**Scaling moves: none now.** Every block below is deferred until its number is reached.

| Move | Do it when | Today |
|---|---|---|
| Move big files out of the Worker bundle into R2 | Worker headroom under 1 MiB (the check fails) | 1.5 MiB left |
| Let a CDN cache HTML, `site.css` and PDFs (ledger 41) | Sustained traffic above about 1,000 visitors a day, or requests near the plan's daily cap | not needed |
| A queue for slow work | Never for this site: there is no background work (the only slow thing is a large download) | none |
| Replicas, sharding, a second datastore | Not applicable: there is no database | none |

**Re-measure.** Replace the owner's estimates with the host's real request counts (a month of analytics) and revisit if it exceeds 1,000 visitors a day (ledger 42).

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
| 2026-12-06 | No scaling machinery (cache layer, queue, replicas, extra servers): the sizing shows about 1 request a second even at 10 times the expected traffic | Add a block only when its trigger number is reached (see the table in System Context); keep the page-weight and Worker-size budgets in `npm run check` as early warning |
| 2026-12-06 | Hub site (About, Projects, Creative Lab): reuse data, `viewer-rules.js`, `cards.js` and `site-core.js`; give the new pages their own shell and script | Keeps the Dependency Rule: new pages are new adapters over the same inner layers. Not started |
