# Reliability

Audited 2026-12-06 (Phase 7). Load assumed: a personal portfolio, a few visitors a day with occasional bursts (a shared link). The site is static; the only server code is the Worker in `worker/index.js`, whose one outbound dependency is R2.

## Integration-Point Audit
| Dependency | Timeout | Circuit breaker | Bulkhead | Retry policy | Status |
|---|---|---|---|---|---|
| R2 reads by the Worker (`BUCKET.get`, `BUCKET.head`) | 8 s (`R2_TIMEOUT_MS`); then a 503 with `Retry-After: 30`, `no-store`, one JSON log line | Not needed: no automatic retries, so nothing to stop; every request is independent | Not needed: Workers handle each request in isolation, no shared connection pool | None on purpose (no retry storm); visitors or the monitor retry after 30 s | done 2026-12-06 |
| R2 write by the owner's upload route | None (owner-only, size and checksum checked); a failure is a 503 | n/a | n/a | Owner re-runs the upload | accepted |
| R2 multipart assemble routes (owner-only) | None; part count and size are capped, and a failure aborts the upload | n/a | n/a | Owner re-runs | accepted; a failed assemble leaves its temporary parts in R2 (ledger 39) |
| Cloudflare in front of the Worker | Platform-managed | Platform-managed | Platform-managed | n/a | note: it injects a script that the site's security policy blocks (ledger 12) |
| Browser: the site's own files (images, video, fonts, PDFs) | Browser defaults | n/a | n/a | n/a | ok: a failed image shows "unavailable"; a failed video falls back to its poster and a link |
| Browser: `HEAD` request for download sizes | None; the size is simply left out on failure | n/a | n/a | None | accepted (not essential) |
| Browser: `localStorage`, clipboard | Synchronous | n/a | n/a | n/a | ok: wrapped in `site-core.js`; a blocked storage or clipboard falls back silently or shows the address |
| Third-party runtime calls | none exist (security policy is `default-src 'self'`) | n/a | n/a | n/a | ok: the best possible result |

## Query & Resource Findings
- **CPU per request (fixed).** Embedded files were decoded from text on every request: 283 ms of CPU for the 5.8 MB PDF, 86 ms for a video, 21 ms for an image, and again for every video range request. A plain loop does it in 10, 3 and 1 ms with identical bytes, and decoded copies are kept in memory (bounded at 24 MiB, oldest dropped first). Tests prove reuse and eviction.
- **Bundle size.** The Worker is 61.5 MiB against a 63 MiB limit that once rejected a release (97.6% used, 1.5 MiB headroom). `build-worker.mjs` prints the headroom and `npm run check` fails under 1 MiB. Fix when it bites: move assets out of the bundle into R2 (ledger 37).
- **Large downloads without resume.** Files served from R2 (the 74 MB teacher-development PDF, the 20.5 MB EPIK PDF) have no Range support, so an interrupted phone download starts over (ledger 38, tied to debt item 3).
- **Caching.** HTML, `site.css` and PDFs are `private, no-cache`, so every visit reaches the Worker (hashed assets are cached for a year). Fine at this load; a CDN cannot absorb a burst for those files (ledger 41, owner decision).
- **Unbounded result sets:** none; there is no query or list endpoint.
- **Sizing (Phase 8).** About 47 requests and 2.6 MB per first-time visit; even at 10 times the expected traffic (2,000 visitors a day) that is about 1 request a second on average and about 5 at peak. The bottlenecks, in the order they would appear: the Worker bundle's size limit (1.5 MiB left), the hosting plan's request cap if it has one (about 2,100 visitors a day at 100,000 requests a day), then nothing else. Numbers, assumptions and the table of "do it when" triggers are in `docs/ARCHITECTURE.md`.
- **Page-weight budgets** guard those numbers: home page at most 1.8 MB and 55 requests, an opened project at most +1.3 MB and +30 requests (`scripts/qa/page-weight.cjs`, part of `npm run check`).

## Health Checks & Metrics
- **Deep health check:** `GET` or `HEAD /_portfolio-health` answers `200 {"status":"ok","r2":"ok"}` when the Worker runs and R2 answers within 8 s; otherwise `503 {"status":"degraded","r2":"error|timeout|missing-index"}`. Never cached, never indexed, no secrets. Tested in `scripts/validate-worker.mjs`.
- **Set up by the owner (not done by this repository):** an outside uptime monitor (for example the Cloudflare or a free uptime service) checking `https://annaready.kr/_portfolio-health` every 5 minutes, alerting after 2 failures in a row, plus a second check that the home page returns 200.
- **Metrics (RED):** the Worker logs only failures (one JSON line each: `event`, `where`, `message`). Request rate, error rate and latency come from the host's or Cloudflare's own analytics; read them there rather than adding code.
- **Alert on symptoms, not causes:** health check failing twice; 5xx rate above 1% for 10 minutes; p95 latency above 2 seconds. Do not alert on CPU or memory.
- **Steady state:** temporary upload parts in R2 (`site/upload-parts/`) are deleted after a successful assemble, not after a failed one (ledger 39); `worker/retired-assets.json` only grows (111 entries) and is cheap.

## Deploy vs Release
- **Deploy** (put files where the site can use them) and **release** (visitors see them) are separate steps, and the owner controls both: build, upload changed R2 files, then publish the Worker. The whole site except the large originals is embedded in the Worker, so publishing it is one atomic switch: visitors get the old version or the new one, never a mix.
- **Old and new coexist:** script and image file names contain a content hash, so the new page never refers to a file the old page needs. Keep the previous version's R2 files until the new release is verified, then delete them (the "expand, then contract" pattern).
- **Before publishing:** `npm run build`, `npm run check` (includes the Worker build, its size headroom and its tests), `node scripts/build-worker.mjs`.
- **After publishing:** run `node scripts/verify-live.mjs`. It checks that the live home page names the current script, that `/_portfolio-health` answers `ok`, and that every download is there with the right type, size and fingerprint (add `--hash` for a full fingerprint check, and `--save <folder>` to refresh your backup after uploading new files). Read-only; one request per file.
- **Rollback (target: under 5 minutes):** every changelog entry says how to undo it. Mark each published state in Git with a tag (for example `git tag published-2026-12-06`); to roll back, `git checkout <previous tag>`, `npm run build`, `node scripts/build-worker.mjs`, republish that Worker. Hashed R2 files make the old Worker work as soon as its files are still in R2, which is why they are deleted only after verification.
- **Feature flags:** not needed; the publish step is the switch.

## Score
Release It! diagnostic, 8 questions: timeouts present (yes); circuit breakers (not applicable: no retries, no shared pool); bulkheads (not applicable); zero-downtime deploy (yes, atomic publish); deep health check (yes, added); correlated telemetry (partial: failures are logged as JSON, traffic metrics come from the platform); load-tested beyond peak (no, ledger 40); failure injection (yes, simulated in tests). Five pass, two do not apply, one open.
