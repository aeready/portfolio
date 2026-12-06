# Browser QA scripts

Playwright checks used during the Nov 2026 "press run" overhaul. They need the
site served locally on port 8765:

    cd web && python3 -m http.server 8765    # leave running
    node scripts/qa/audit-sizes.cjs                 # text < 12 px, targets < 44 px, horizontal overflow (320–1440 px, EN/KO, home + project page)
    WS=375,1024,1440 PAGES=home,usa-camp-workbook node scripts/qa/audit-decoration-overlap.cjs
                                                    # pixel test: does any riso ornament/shadow cover text or work images? (silent = 0%)
    node scripts/qa/phone-links.cjs                 # phone emulation: Explore / Background / Back to top / return-to-card land correctly
    node scripts/qa/project-close-focus.cjs         # Escape closes projects and returns focus; page-bar Contact lands on the email button
    OUT=/tmp node scripts/qa/gallery-spread-zoom.cjs # desktop booklet spreads + phone tap-to-zoom

    node scripts/qa/viewer-characterization.cjs     # full-screen view: spreads, Ctrl+click, single pages, phone tap-to-zoom (starts its own server)
    node scripts/qa/edition-characterization.cjs    # edition.js: file cabinet, "All pages" sheet, loupe, folio, Previous/Next, EN/KO switch (own server)
    node scripts/qa/edition-page-characterization.cjs  # edition.js: tab title, focus, 02 / 05, sizes, thumbnail arrows, missing-project note, counters, menu bar, timeline, map
                                                    # both need `npm install` and Google Chrome; PINNED BUG lines record known bugs (docs/TECH-DEBT.md)

    node scripts/qa/page-weight.cjs                 # bytes and requests per visit (home page scrolled; a project opened) against budgets, desktop and phone (own server)

    node scripts/qa/visual-regression.cjs capture .qa/before   # then change code, capture .qa/after, then:
    node scripts/qa/visual-regression.cjs compare .qa/before .qa/after   # 71 screenshots (starts its own server, uses Chrome); SAME for a pure refactor
                                                    # a changed file is measured pixel by pixel; under 0.2% of pixels counts as run-to-run noise
    npm run check                                   # every automatic check in one go (add -- --quick to skip the browser tests)

Expected output for the first two is just "audit done" / nothing (the only allowed
"over" entries are the big H2 headings whose slide-in starts off-screen, and a
0-px phone Close label that is intentionally icon-only).
