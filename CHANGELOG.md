# Changelog — art direction and UX overhaul

Base: the colour-band layout (`claude/wizardly-newton-mtmf99`). This branch: `claude/colour-bands-polish`.
Each entry: what changed, the rule it serves, how to undo it. Nothing here is live until the owner uploads and publishes.


## 14 Dec 2026: tidy-up, no design change (owner's request)
- Browser tab title: "Anna Ready — Teacher trainer & ELT content developer" (Korean: "Anna Ready — 교사 연수 강사 · ELT 콘텐츠 개발자"), the same as the hero.
- Beyond Teacher Induction: a second download, "Revised presentation, smaller file" (5.3 MB, made from the 16 gallery slides at 1600 × 900; the text is part of the slide pictures). The full 73.6 MB PDF stays.
- Project filter bar removed: its markup, code, strings and tests. All five projects always show. Old filter CSS selectors remain and do nothing.
- Removed from the repository: `archive/`, `claude-code/`, `design/` (about 107 MB) and 197 unused files in `web/assets`. The 103 not yet retired are added to `worker/retired-assets.json`, so the live site answers 410 for them. They remain in Git history.
- Checks: `npm run check -- --quick` and the Korean font check pass; the browser checks could not run here (no Chrome).
- **Upload:** `web/index.html`, `web/site.css`, `web/site--2c8ceab94d16.js` (delete `site--aa7d8761efc7.js` and, if it was uploaded, `site--4bdd54a465a8.js`), `web/assets/downloads/teacher-development-small.pdf`; publish the Worker (new 410 list). The removed asset files can be deleted from the bucket.
- **Undo:** revert this commit.

## 12 Dec 2026: quick fixes, no design change (owner's request)
- Hero figures (250+, 30+): the count-up no longer dips below 0 on its first frame, and the number holds its final width while counting, so the label beside it stays still. (`home-motion.js`)
- Link previews: `og:title` now says "Teacher trainer & ELT content developer", the same as the hero.
- Filter separators ("/") are decorative and silent for screen readers (the filter bar itself is still hidden).
- Beyond Teacher Induction: the 16 slide labels are short names (Title slide, Research question … References) instead of "Slide 1–16", in English and Korean, taken from the existing slide descriptions.
- Checks: `npm run check` passes except the four browser checks, which could not run here (no Chrome installed).
- **Upload:** `web/index.html`, `web/site.css`, `web/site--aa7d8761efc7.js` (delete `site--4bdd54a465a8.js`); publish the Worker.
- **Undo:** revert this commit.

## 11 Dec 2026: hero on one line, new ClassKind guides, equal career cards (owner's request)
- Hero: "Anna Ready" on one line on desktop, so the whole collage fits the first screen. "Now at Compass Publishing." starts its own line.
- Halftone dots behind the PROJECTS heading removed.
- Project cards, desktop hover: "lift together" (the artwork rises as one piece with a soft shadow); the older slide, tilt and scale rules are removed.
- The English Teacher career card has an aubergine date tab.
- Career cards: equal width and height, descriptions start on one line, date tabs level.
- ClassKind overview PDFs (English, Korean) replaced with the owner's new visual guides, same file names.
- **Upload:** `web/index.html`, `web/site.css`, `web/site--4bdd54a465a8.js` (delete `site--0d93ff26d4d1.js`), `web/assets/downloads/classkind-overview-en.pdf` and `-ko.pdf`; publish the Worker.
- **Undo:** revert this commit.

## 8 Dec 2026 (night): Skills card on every screen, logos centred (owner's request)
- The aubergine languages and strengths card with level bars now shows on phones and narrow windows too, not only at 1001 px and wider.
- Tool logos and names are centred. Phones show one tile per row with the description visible; 761 to 1000 px shows three across.
- **Upload:** `web/site.css` only (on top of the ClassKind upload below). No Worker publish needed for this change.
- **Undo:** revert this commit.

## 8 Dec 2026 (evening): USA Camp replaced by ClassKind (owner's request)
- **ClassKind is the big 01 card** (Reading for Meaning moved to 04): 10 slides (8 screens captured from ClassKind 2.1.0 with its fictional sample class, 2 AI-assisted brand sheets), the four usual cards, and the owner's English and Korean overview PDFs. The Apps filter is now live.
- **Card cover:** the owner's ClassKind logo on green (`classkind-cover--ec191d4f75b8.webp`), picked from three mock-ups.
- **Covers are straight** on every project card, at rest and on hover.
- **Removed:** USA Camp data, 72 images, its styles and the five-page band decoration. Old addresses are retired (410). Korean font subsets rebuilt.
- **Upload:** `web/index.html`, `web/site.css`, `web/site--0d93ff26d4d1.js` (delete `site--634c59dddd2a.js`), `web/assets/classkind-*.webp`, `web/assets/previews/classkind-*`, the three new `NotoSans-Korean-site*.woff2` (delete the old three), `web/assets/downloads/classkind-overview-en.pdf`, `-ko.pdf` and `classkind-2-1-0.zip` (the app, with licences, quick start and privacy notes); publish the Worker. Delete the `usa-camp` files from the bucket.
- **Undo:** revert this commit (upload the USA Camp files again if deleted).

## 8 Dec 2026 (later): audit fixes

- Korean view: the Adobe skill tile shows its name again.
- Larger phone text: the hero name stays whole on one line; project-page tab labels stay inside their tabs.
- Phone held sideways: the whole page of work fits above slimmer tabs; shorter hero collage.
- Phone thumbnails are wider (about 44 px) to tap.
- Screen readers and keyboards: language button name starts with its visible word; the career strip can be reached by keyboard.
- Project card 03 is aubergine, so the phone stacking is easier to see.
- Upload: `web/index.html`, `web/site.css`, the new `web/site--*.js`.
- Undo: revert this commit.

## 8 December 2026 (afternoon): phone card stack, Chapter 1 first, phone fixes

- **Phones:** each project card slides up and over the one before, and grows in as it arrives. Cards fill the screen height.
- **Office guide** opens on "Read Chapter 1" (its tab is first). `opensOnBook` in `projects.js`.
- **Fixed on phones:** focus outlines round a card after going Back; the ghost cover behind the USA Camp pages; tilted small covers (tilt removed at every width); the return stamp stretching the card; the seam under a project's title; the scrollbar under thumbnails.
- **Upload:** `web/index.html`, `web/site.css`, the new `web/site--*.js` (delete `site--6f2b1bf4d9fc.js`).
- **Undo:** revert this commit.

## 8 Dec 2026 — Work-first project pages, new hero, tidy-up (owner approved from mockups)
- **Project pages, desktop.** The title moved into the top bar (number + name). The work is first, then the gallery switch and controls, then thumbnails, then the four tabs. The title strip, its description, the cut-off captions (still read by screen readers), the bookmark ribbon and the corner halftone are gone.
- **Project pages, phones.** Small title, work, controls, thumbnails, then the gallery switch. Four equal tabs with short names (Role, Brief, Design, Includes) replace the sideways-scrolling row and its arrow. "Training presentation" no longer runs into its count.
- **Hero.** Desktop: name stacked beside the whole collage; phones: name on one line as before. Shorter intro (English and Korean), buttons under it (above it on phones), numbers in one row, the "Now" box removed.
- **Tidy-up.** No purple outline or lime offset shadow on project covers; no borders on phone tool tiles; Contact button text centred, LinkedIn mark beside its word; the three small projects line up; USA Camp shows three pages side by side; the halftone behind PROJECTS moved off the letters; air above the Skills card.
- **Under the hood.** The old hero rules in five sheets are deleted; the hero is styled in one place (`sections.css`). About 165 `!important` marks removed net.
- **Files to upload:** `site.css`, `index.html`, `locales.js`, `projects.js`, `originals.js`, `preview-assets.js`, `site--6f2b1bf4d9fc.js` (delete older `site--*.js`), plus `assets/previews/book-and-cards-480--1ae1229180dc.webp` and `-960--dcd2a05ba567.webp` and the new deck PDF from the entry below; publish the Worker.
- **Undo:** revert this commit.

## 8 Dec 2026 — Calmer scrolling, no hero shadow, tool tiles still on phones, Chapter 1 as spreads (owner's request)
- **Scrolling.** Titles and lines of text no longer rise one after another; each block fades in once. The project cards no longer grow as they scroll in, the tool tiles no longer slide, and the timeline dots and map pins no longer overshoot. Hover and tap springs and the hero entrance are unchanged.
- **Hero name.** Both text shadows removed.
- **Tool tiles below 1001 px.** No lift, tint or focus on tap (they had nothing to show). Desktop keeps the hover description.
- **Office guide, Chapter 1.** Opens as two pages (1–2, 3–4 …) on desktop, matching the printed spreads.
- **Files to upload:** `site.css`, `index.html`, `projects.js`, the new `site--*.js` named in `index.html` (delete the older one); publish the Worker.
- **Undo:** revert this commit.

## 8 Dec 2026 — Office guide: new card picture, opens on the cover, new vocabulary deck (owner's request)
- **Card.** The home card shows the book-and-cards picture (the same file as the old second slide) instead of the flat cover. Previous / Next cards use it too.
- **Project page.** "Book & videos" now opens on the flat front cover, then the rotating-book video, book and cards, spread, flashcards (5 slides). Every spot on the card opens at the cover. A gallery with videos is never shown as a two-page booklet (`app.js`).
- **Deck PDF.** `korean-office-vocab-deck.pdf` (10,152,874 bytes, 194 pages) replaces `korean-office-flashcards.pdf`, which is now retired (410). The PDF is not in Git.
- **Files to upload:** `index.html`, the new `site--*.js` named in `index.html`, `projects.js`, `originals.js`, `preview-assets.js`, and `assets/downloads/korean-office-vocab-deck.pdf`; rebuild and publish the Worker. Delete from the bucket: `assets/downloads/korean-office-flashcards.pdf` and `site--162de4f49cd6.js`.
- **Undo:** revert this commit (the old PDF must be uploaded again if it was deleted).

## 7 Dec 2026 — Riso off the cards, Gemini art on the stage, more spring (owner's brief point 3 and "more fun")
- **Riso off the project cards (desktop).** The piece bleeding off each card (moon, tape, target, bullseye, circles, halftone), the colour bars beside the Projects heading and the tape by Background are removed. Only the halftone shading behind the word PROJECTS stays. 10 `!important` marks freed in `edition.css`.
- **Gemini art placed (AI-assisted, supplied by the owner).** A bookmark ribbon hangs from the project title strip (desktop); a halftone fade sits in the stage corner (desktop); a rubber-stamp ring frames the "AR" mark on a booklet's last page; lime tape holds the open tab on phones; a lime hand-drawn arrow nudges the phone dock sideways until it is scrolled. Not used (still processed and waiting in `.qa/art-out/`): star burst, cut-outs, plum tape, registration marks, grain tile, lime halftone, torn edge, marker underline, overprint circles.
- **More spring.** On a mouse the hero buttons, the View buttons, the header and project-page Contact buttons and the Contact rows lean toward the pointer and spring back with an overshoot (`home-motion.js`). The project cards glide in as they scroll into view (a scroll-driven scale), and a card's cover springs up on hover (`sections.css`). The card-to-page move already ran at every width; it now plays for everyone. Not done: sections sliding over each other.
- **Files to upload:** `site.css`, `index.html`, the new `site--*.js` named in `index.html`, and in `assets/riso/lib/`: `ribbon--9bc75b4fb22a.webp`, `stamp-ring--86813261cff8.webp`, `arrow--462367e31b4f.webp`, `halftone-plum--c990707a370d.webp` (plus `tape-lime--4435a0de6558.webp` from the stage entry).
- **Undo:** revert this commit (the card riso comes back with it).

## 7 Dec 2026 — Motion for everyone (owner decision: reduced-motion support removed)
- **What changed.** The site no longer reads the visitor's reduced-motion setting. Every animation that used to be switched off or gated by it now plays for everyone: reveals on scroll, the hero name feeding in, the Skills and tab springs, the menu bar, the language switch, the project card-to-page move. In CSS the 25 `prefers-reduced-motion: reduce` blocks are deleted and the 45 `no-preference` gates are opened; in the scripts (`app.js`, `project-page.js`, `home-motion.js`, `nf.js`) the checks are gone. The `!important` budget fell a little because some of those blocks were `!important`-heavy.
- **Tests.** The screenshot scripts used the setting to freeze the page. They now freeze it explicitly: `window.__PORTFOLIO_STATIC__ = true` (the scripts stop animating) plus a style that turns animations and transitions off. This is for QA only; visitors never get it. A check confirms the hero, the reveals and the Skills tiles animate even with the browser's reduce-motion setting on.
- **Rules updated.** `AGENTS.md`, `OWNER_DECISIONS.md`, `PRESERVE.md`, `STYLE_GUIDE.md` and `DESIGN_DNA.md` now say motion is on for everyone and that springs and bounce are welcome.
- **Undo:** revert this commit (it restores the setting everywhere).

## 7 Dec 2026 — The phone stage, and the "hands holding the book" video is gone
- **Phone stage (1000 px and narrower).** A project opens with the work on screen: a slim title, the gallery chips, the work sized to the screen, controls, thumbnails, and a dock of four folder tabs pinned to the bottom edge (a sideways-scrolling row). A tab opens a paper bottom sheet over the work; tap the open tab again, tap the work, press Escape, or swipe the sheet down to put it away. The four stacked cards, the long title text and the big gallery tiles of the old phone page are gone. Desktop and phones now share one tab mechanism (`project-page.js`); the swipe rule is `sheetDismissed` in `viewer-rules.js`, with a test. Checked on Pixel 7 and Galaxy S9+ profiles, a 768 px tablet, English and Korean.
- **Video removed (owner's request).** The Korean Office Survival Guide no longer has the "hands holding the book" slide or video: the slide and its Korean caption, `videos[0]`, the three files (`hands-holding-book--bd257517e70b.webp`, `hands-holding-book--dde66a4bb925.mp4`, `hands-holding-book-160--4d7153b95846.webp`) and the preview-asset entry. The rotating-book video is now the first slide; the card previews point at the shifted slides. "Book & videos" now has 4 slides. The Worker has about 2.6 MiB more headroom (4.1 MiB). Tests that used that video were updated (the Worker's range test uses the rotating-book video; its memory-limit test uses a PDF as the second file).
- **Files to upload:** `site.css`, `index.html`, `projects.js`, `preview-assets.js`, the new `site--*.js` named in `index.html`; delete the old `site--37eff96942d5.js`; delete the three `hands-holding-book` files from the bucket; rebuild and publish the Worker (`node scripts/build-worker.mjs`), because the Worker carries the videos.
- **`stage.css`** now has 86 `!important` marks (ledger row 48).
- **Undo:** revert the commits "Phone stage…" (restores the video files too).

## 7 Dec 2026 — Skills redone and Contact tightened (desktop; owner's brief points 4 and 5, and less riso)
- **Skills (1001 px and wider).** One aubergine card holds Languages (each with a five-step meter: native = 5 of 5, professional working proficiency = 3 of 5, drawn in as the block scrolls into view) and Strengths (lime pills). Beside it, six equal tool tiles (logos in their original colours, name at the foot). Hover, keyboard focus or a tap lifts a tile, tints it lime and slides its description over the logo. The block is still one screen: 431 px tall at 1440×900 (it was 470) and about 130 px of dead paper above Contact is gone. The halftone and target pieces around Skills are removed. English and Korean both checked.
- **Contact.** The lime band is 294 px tall at 1440×900 (it was 489): less padding above and below, rows a little shorter, same three rows and the same hidden email. The overprint circles on its seam are removed (they started to cover the last tool tile).
- **Phones and windows under 1001 px are unchanged**: Skills and Contact at 390, 768 and 1000 px are 0.000% different from `main`. The six tool tiles gained `tabindex="0"` (a focusable tile is what makes the description appear on touch and keyboard); nothing changes visually below 1001 px.
- **Under the hood.** New `web/sections.css` (loads after `stage.css`); 5 `!important` marks, budget raised from 0 to 5 (ledger row 48). The two riso rules for Skills and the one for the Contact circles are deleted from `edition.css`.
- **Menu highlight fix.** With a shorter Contact band the page ended before Contact reached the thin band the menu watches, so "Contact" would never light up. At the very foot of the page the menu now marks Contact (`app.js`). The browser test for the menu highlight caught this.
- **Page length.** The desktop home page is 309 px shorter at 1440 wide (4,888 to 4,579 px). Checked against the previous commit with 71 screenshots: only the four desktop home shots (1024 and 1440 wide, English and Korean) changed.
- **Files to upload:** `site.css`, `index.html`, and the new `site--2056986ea516.js` named in `index.html`; delete the old `site--37eff96942d5.js`. (The project-page entry below needs the same files plus its tape image.)
- **Undo:** revert the commit, or remove `'sections.css'` from `ORDER` in `scripts/build-css.mjs` and run `npm run build` (the removed riso rules come back only by reverting the commit).

## 7 Dec 2026 — Project pages become a stage: work first, folder tabs for the text (desktop; owner's brief points 1 and 2)
- **What you see (desktop, 1001 px and wider).** A project opens with the work on screen at once. Before, on a 1440×900 window the first image started at y 704 (below the fold), under a 335 px title band, an "At a glance" strip and a gallery-selection box. Now: a slim title strip (about 90 px), one row with the gallery tabs, caption and controls, the work, its thumbnails, and a dock of four folder tabs along the foot (My role, Project brief, Design choices, What it includes). Tap a tab and its aubergine sheet springs up over the lower half of the work, text in two columns; the same tab, Escape, or a click on the work puts it away. Arrow keys move between tabs, Enter opens one. "At a glance" is gone on desktop because the Brief and Role sheets already say the same.
- **Art.** One Gemini-made riso piece so far: a lime washi-tape strip across the open tab. AI-assisted art supplied by the owner. Raw files stay in the git-ignored `art-inbox/`; `scripts/process-riso-art.cjs` turns them into two-ink transparent pieces (output in `.qa/art-out/`, not committed); prompts are in `docs/overhaul/ART-PROMPTS.md`. Thirteen more are processed and waiting.
- **Phones and windows under 1001 px are unchanged.** Checked pixel for pixel against `main` (0.000%) on a Galaxy S9+ profile, English, two projects.
- **Under the hood.** New `web/stage.css` (loads before `fixes.css`; motion tokens `--ease-out` and `--spring`). `project-page.js` turns each file card's heading into a tab button and sizes the work to the screen minus the thumbnails and the dock. `viewer-rules.js` gains `stepTab`, with a test. Seven dead `.ed-file:not(.is-open)` and `.ed-file-plus` rules (the old vertical spines) are deleted from `edition.css`. `stage.css` adds 47 `!important` marks (ledger row 48).
- **Files to upload:** `site.css`, the new `site--*.js` named in `index.html`, `index.html`, and `assets/riso/lib/tape-lime--4435a0de6558.webp`; delete the old `site--37eff96942d5.js`.
- **Undo:** revert the branch `stage-project-page`; or remove `'stage.css'` from `ORDER` in `scripts/build-css.mjs` and run `npm run build` (the tab buttons then stay plain, disabled headings and the old stacked cards return).

## 6 Dec 2026 — Worker hardening (publish the Worker to get it; no visible change)
- `worker/index.js`: embedded files (the PDFs, videos and images packed inside the Worker) are decoded about 28 times faster (the 5.8 MB PDF: 283 ms of CPU down to 10 ms, same bytes) and kept in memory (up to 24 MiB) instead of being decoded again on every request and every video range request. If the file store (R2) errors or hangs for more than 8 seconds, visitors get a short "try again shortly" page (503, not cached) instead of a platform error, and one JSON line is logged. New address `/_portfolio-health` answers `ok` or `degraded` for an uptime monitor.
- `build-worker.mjs` prints the size headroom (now 1.5 MiB of a 63 MiB limit that once broke a release) and `npm run check` fails under 1 MiB; the Worker build and its tests are now part of `npm run check`.
- What to publish: build with `node scripts/build-worker.mjs` and publish `dist/server/index.js` the usual way (the web files are unchanged by this entry). After publishing, open `/_portfolio-health` (expect `{"status":"ok","r2":"ok"}`). Set up an outside uptime monitor on it (settings in `docs/RELIABILITY.md`).
- Undo: revert "Harden the Worker…", rebuild and republish the Worker.

## 6 Dec 2026 — English page text comes from one place (small wording fix before the script loads)
- The English words in `index.html` were a second copy of `locales.js`, and 17 of 75 had drifted: before the script finished loading (and for visitors without scripts or search engines) the menu said "Selected projects", the intro and some career lines read differently, then the script swapped in the `locales.js` wording. `index.html` is now generated from `locales.js`, so first paint, no-script and after-load all show the same words. After load nothing changes. `npm run check` fails if someone edits those words in `index.html` by hand: change them in `locales.js`, then `npm run build`.
- Files to upload (this and the earlier entries today, all together): `site.css`, `site--37eff96942d5.js`, `index.html`; delete the old `site--0c6eea567ddc.js`.
- Undo: revert "Generate the English text in index.html…", then `npm run build`.

## 6 Dec 2026 — Viewer rules separated from the page; storage and clipboard wrapped (no visible change)
- Code only. The rules for moving through slides and spreads, switching projects, filtering, Korean text and swipes are now pure functions in a new `viewer-rules.js`, checked by 14 quick tests that need no browser (`scripts/test-rules.mjs`, part of `npm run check`). `app.js` keeps the state and the drawing and calls them. The browser's storage and clipboard are used only through three small functions in `site-core.js`. New `docs/ARCHITECTURE.md` records the layers and decisions. 71 before-and-after screenshots are the same.
- Files to upload: see the newest entry above.
- Undo: revert "Wrap browser storage…" and "Extract the viewer rules…", then `npm run build`.

## 6 Dec 2026 — Scripts regrouped by what they touch (no visible change)
- Code only. `press.js` and `edition.js` (named for the round they were written in) are now `project-page.js` (everything that decorates a project page) and `home-motion.js` (the home page's motion and controls), and a new small `site-core.js` holds the rules several files shared: which project is open, which language's strings apply, the desktop and phone breakpoints. Code was moved, not rewritten; each file starts with a header saying what it owns. 71 before-and-after screenshots are the same.
- Files to upload: see the newest entry above (the script file name changed again).
- Undo: revert "Regroup press.js and edition.js…" and "Add site-core.js…", then `npm run build`.

## 6 Dec 2026 — Long functions split; 116 unused CSS rules removed (no visible change)
- Code only. The gallery drawing function (123 lines) is now 18 lines calling five named steps; the project page's one huge text template is seven named pieces; the project page's file cabinet builder is three steps. Style rules for features that no longer exist (the old skills tiles and notebook, the section index, the opening sequence) are deleted: `site.css` is 15 KB smaller (355.9 KB to 340.3 KB) and 130 `!important` marks are gone. The live Skills section styles were kept.
- Checked with 71 before-and-after screenshots (home page at five widths in English and Korean, all five project pages, 40 gallery states, the 404 page): all the same, within 0.2% run-to-run noise.
- Files to upload: see the newest entry above (the script file name changed again).
- Undo: revert the "Extract Method…" commits and "Remove 116 CSS rules…", then `npm run build`.

## 6 Dec 2026 — Readability cleanup of the scripts (no visible change)
- Code only: widths and timings got names, about 120 lines of unused code went (an old opening sequence, a section index that was never shown, a caption tidier for a list the page doesn't have), two repeated snippets became helpers, and stale comments were reworded. The site looks and behaves the same; the page's card markup is identical.
- Files to upload: see the newest entry above (the script file name changed again).
- Undo: revert the commits "Name the magic numbers…", "Delete dead code…", "Share two repeated expressions…" and "Fix stale comments…", then `npm run build`.

## 6 Dec 2026 — Video no longer covers "All previews"; letting go of the loupe no longer opens full screen
- **Korean Office project, desktop:** the video was taller than its box and covered the "All previews" button, the caption and part of the thumbnails, so a mouse couldn't reach the button. The video now stays inside its box: on a 1440 px screen it is smaller (about 570 × 320 px instead of 930 × 520) and centred. Phones are unchanged. Layout change at the owner's request ("fix bugs 18 and 19").
- **Press-and-hold magnifier:** letting go of the mouse after magnifying a page also opened the full-screen view. It no longer does; a plain click still opens it.
- Files to upload: see the newest entry above (the script file name changed again).
- Undo: revert the commit "Fix the video covering All previews and the loupe release opening full screen", rebuild with `npm run build`.

## 6 Dec 2026 — Ctrl+click on a slide opens it in a new tab
- Ctrl, Command or Shift plus click on a project slide now does what the browser normally does (opens the image in a new tab or window). Before, the full-screen view opened instead and the browser shortcut was blocked. A plain click still opens the full-screen view. The slide's label still says "new tab"; the wording is left for the owner to decide.
- Files to upload: see the newest entry above (the script file name changed again).
- Undo: revert the commit "Let Ctrl, Command and Shift clicks on a slide open a new tab", rebuild with `npm run build`.

## 6 Dec 2026 — Full-screen view shows both pages of a spread (owner: option B)
- On desktop booklets (Reading for Meaning, Korean Office Survival Guide, USA Camp), clicking a page now opens the whole spread full screen, both pages side by side. Before, clicking the right page opened only the left page, and Next jumped from pages 2–3 to 4–5 without ever showing page 3 on its own. Next and Previous move one spread at a time, as in the page itself. Click either page to zoom; the pair zooms together.
- Covers and single pages (and phones, which show one page at a time) look and work as before. No text changed, so nothing to translate.
- Files to upload: see the Ctrl+click entry above (the script file name changed again).
- Undo: revert the commit "Full-screen view shows both pages of a two-page spread", rebuild with `npm run build`.

## 6 Dec 2026 — Riso layer back on desktop (owner)
- Project cards bleed one riso piece each off a corner (moon overprint, tape X, quarter target, bullseye, plum/cream circles); halftone dots on the lime card; pieces drift slightly on scroll. Desktop only (min-width 1001px).
- Halftone shading + colour bars around the Projects heading; tape X by Background, halftone + target by Skills, overprint circles on Contact.
- Projects intro is now a generic line ("Open any project for more details and downloadable project files."), EN+KO.
- Undo: delete the "Riso layer back on desktop" block at the end of `edition.css`.

## 6 Dec 2026 — Makeover round 2 (owner: "do it all")
- Phones: projects one per row with whole covers (`press.css` phone block); every card numbered; small covers tilt ±1.5°.
- Labels: `displayLabel` in `projects.js` rewritten EN+KO as plain phrases; chip styling removed (`edition.css` item 4).
- Contact: lime band again, 6px rule, Email as purple bar, no counters; LinkedIn mark original colours.
- Skills: sentence-case subheadings, tool tiles (2/3 across), FORMAT/AUDIENCE in sans.
- Hero: faint lime misregistration on the name; phones hide `.hero-proof`.
- Background: phone swipe row for career cards; `edition.js` lights pins for the card in view.
- Cleanup: rules for 17 classes no longer in the markup and 6 unused @keyframes removed (!important 1265→1139 edition, 803→795 press); unused fonts moved to `archive/unused-assets/fonts/`; `404.html` loads `site.css`.
- Undo: revert the round-2 commit.

## 4 December 2026 · Audit round 2: cohesion, function, visual (owner: "apply all")

- **One card system at every width** (`press.css` grid block no longer desktop-only). Tablet: same bento. Phones: big cards stacked; the three small ones are compact rows (thumbnail, label, title, View). No riso ornaments behind cards. Full summaries (line clamps removed).
- **Filter hidden on phones too** (`.work-tools`).
- **Categories:** three, same on card and page: Teacher training / Learning materials / Research (`projects.js` label + displayLabel, EN/KO). Office guide summary says what it proves for ELT work.
- **Project pages:** title band takes the card's colour (`press.js`, from `data-tone`); "Contribution" → "My role" / "담당 역할"; At a glance aligned and hidden on phones (work comes first); section labels in the title face; previous arrow is the same button, dimmed.
- **Headings:** Skills without the lime box; Professional background on one line with a rule (ported from `claude/tender-hypatia-wyildv`).
- **Contact:** cream band under a purple rule, Email row lime only, less bottom padding; moon, footer cross and Background grid decorations hidden.
- **Header:** tablet matches desktop (Résumé visible, Contact button on the right; `refine.css`, `edition.css`). Collage shortened on tablets too.
- **Copy:** hero intro no longer repeats 250+; "Mar–Dec 2026"; Korean semicolons → commas.
- **Function:** scroll-in fade starts a quarter screen early and never blanks on print; the All pages sheet heading has text.
- **Removed:** placeholder and fact-tile code and strings.
- `!important`: 2,254 at the start of the day → 2,229 (correction: the 2,093 → 2,049 figure in round 1 was miscounted). 14 no-op ones dropped, proved by a computed-style fingerprint. press.css budget set to 803.
- Not done (need the owner): Result lines per project (K2), USA Camp brief/design text (K3), Korean native-speaker check (K4), real-phone/live check, single new stylesheet (X1, a project in itself), removing edition.js observers (X3, belongs with X1), choosing between this branch and `claude/tender-hypatia-wyildv` (X2).
- Undo: revert this commit.
Upload: `index.html`, `site.css`, `site--d971a7a267c8.js` (delete other `site--*.js`), plus round 1's three Korean fonts if not yet uploaded.

## 4 December 2026 · Bento: 1 big, 3 small, 1 big (owner)

- Project grid: Reading for Meaning big (aubergine), then Music, Beyond Teacher Induction, USA Camp small (cream), then the Korean Office Survival Guide big (lime). Big cards span the row, cover beside text (`.is-big`, `BIG` in `web/cards.js`).
- Second big card (lime) is mirrored: cover on the right (CSS variables `--big-cols`, `--big-areas` in press.css).
- Order changed to match (`ORDER`, `validate.mjs`). Optional fact tiles exist (`FACTS` in `cards.js`, `fact.*` strings, `.bento-fact` CSS) but none are used.
- Undo: revert this commit.
Upload: `index.html`, `site.css`, `site--df1d0ebc3454.js` (delete the previous `site--*.js`).

## 4 December 2026 · Audit round 1: hierarchy-first bento (owner approved the audit)

- **Project grid (desktop):** rank-based bento. Card 1 = feature (8 of 12 columns, cover beside text, summary + Format/Audience shown); every other card = same 4-column template with cover (fixed 16:9 frame, image fitted, not cropped), summary and View. Grid edges line up with the Projects heading. Colour by rank: first card aubergine, second lime, the rest cream (`TONES` in `web/cards.js`). Replaced the whole final desktop block in `web/press.css`.
- **"Coming soon" placeholder removed** (`app.js`, `build-html.mjs`) and all its CSS deleted.
- **Project order:** Reading for Meaning, Music, USA Camp, Korean Office Survival Guide, Beyond Teacher Induction (`ORDER` in `cards.js`; `validate.mjs` updated).
- **Filters hidden** while there are five projects (one rule at the end of `edition.css`; delete it to bring them back).
- **Project pages:** sub-gallery tabs are now deliverable tiles (thumbnail, name, count; active = filled). The four cabinet cards are all open, as a 2×2 grid (stack on phones), My role in aubergine, rest cream (`edition.js` buildCabinet). Project-files cards stack name/format over the links (fixes names breaking one letter per line).
- **Hero:** new intro copy (names GIGE and Compass), stat "15+ schools visited" → "30+ incoming English teachers trained", new "Now: Compass Publishing" line, "US citizen" chip removed, shorter collage (desktop min(34vh, 320px); phones 4 / 2.4).
- **Background/Skills:** desktop timeline newest first (Compass column 1, slightly wider); date tabs on one line; Strengths chips all lime; tool names plain.
- **Copy:** Projects intro; Reading for Meaning summary and role (EN).
- **Korean font rebuilt** (five syllables were already missing: 긴눈옮응품; now none).
- `!important`: 2,093 → 2,049 overall; press.css budget locked at 784 (was over its 656 cap before this round).
- Undo: revert this commit. Overrides owner decisions on project order, card colour cycle, oldest-first timeline, cabinet accordion and Skills chip colours, at the owner's word (4 Dec).
Upload: `index.html`, `site.css`, `site--6e3ebe3efc77.js` (delete `site--21540ac5115a.js`), and the three new `assets/fonts/NotoSans-Korean-site*--*.woff2` (delete the old three).

## 4 December 2026 · Desktop bento grid

- Desktop project grid is now a bento layout, set by position (so it repeats and survives filtering): 1 big purple card on the left, two small cards stacked on the right (lime, cream); the next row is mirrored (small lime and cream on the left, big purple on the right). Card colours now come from `TONES` in `web/cards.js` (ink, lime, cream, lime, cream, ink). Phones are unchanged.
- Replaced Codex's name-based 2-column placement in the final block of `web/press.css`. Known: `lint-source.mjs` already failed on the press.css `!important` budget before this change (814, now 820).
- Revert the commit to undo.
Upload: `index.html`, `site.css`, `site--21540ac5115a.js` (delete the old `site--6fe9a1f4e9b0.js`).

## 3 December 2026 · Phone layout and gallery

- Phone headers use less height, with Contact in the homepage menu and a visible Back to projects label in the project view.
- Project bands show one large sample on phones. The gallery uses compact tabs, smaller thumbnail requests, and a direct link if a preview fails.
- Career folder tabs have room for the date and status. Education and Strengths use tighter spacing and a two-column Strengths list at typical phone widths.
- Revert this update to restore the earlier phone layouts and gallery behavior.

## 3 December 2026 · Korean Office Survival Guide

- Added the office Korean book as project five, with two videos, a 31-page Chapter 1 preview, both original PDFs, and an importable Anki deck.
- Consolidated the filters into Teacher Training, Curriculum, and Apps. Apps has a coming-soon state.
- The book and its companion files are all rights reserved. The footer now accounts for project-specific terms.
- Revert this update to restore the previous cards and filters.

## 22 Nov 2026 (8) — Accessibility, pre-rendered cards, one script bundle, indexing (main)

- **Project cards** are now `<article>`s with the link on the title and a stretched `::after` (no more `aria-label` override; text readable by screen readers). Focus ring still shows on the whole card (`:has(:focus-visible)`); the title link draws none. `.project-0X` classes are gone: CSS uses `[data-project-card="…"]`.
- **Overlays:** the full-screen zoom view and "All pages" sheet are top-level modal `<dialog>`s (not nested in the project dialog): Escape closes only them, focus returns to the exact button. Their icon buttons have localized `aria-label`s (new `zoomLabel` string). Hidden preview frames no longer carry `title` tooltips.
- **Pre-rendered cards:** `scripts/build-html.mjs` writes the 7 English cards into `index.html` (same renderer as the browser, `web/cards.js`); `app.js` hydrates them. `<noscript>` text updated.
- **One script bundle:** `scripts/build-js.mjs` (esbuild, now in `package.json`) joins and minifies the 9 scripts into `web/site--<hash>.js`; `press-boot.js` stays separate. Old per-file scripts remain as sources only (not uploaded). Worker caches the bundle as immutable.
- **Small fixes:** Adobe logo has width/height; gallery thumbnails lazy-load after the first 6; no empty `.original-material` block when a project has no file; Korean fonts are preloaded when Korean is saved or the language button is approached.
- **Indexing:** `noindex` removed from `index.html`; canonical + `og:url`; `robots.txt`, `sitemap.xml` (Worker now serves .txt/.xml). The résumé PDF keeps `X-Robots-Tag: noindex`; `404.html` keeps `noindex`.
- **Portrait slot:** commented-out frame in `#background` + `.ed-portrait` CSS (inert).
- **Tried and reverted:** a Capital-area inset map (owner did not like it); original map restored.
- **Not done:** Korea-map change, logo duotone treatment (conflicts with the standing "logos keep their colours" decision), and the CSS dead-rule consolidation (needs a byte-identical `visual-regression` run per step).
Upload: `index.html`, `site.css`, `site--<hash>.js`, `press-boot.js`, `robots.txt`, `sitemap.xml`, rebuilt Worker. Undo: revert the commit.

## 22 Nov 2026 (7) — USA Camp band keeps five pages (main)

- Owner likes five pages on desktop: the two extra workbook pages (landmarks, school life) are back, now stacked tidily on the free side of the cover (mirroring the two samples), fully inside the card, no tilt beyond 2.5°. Two decorative `<span>`s from `bandExtras` in `app.js`, pictured in `edition.css` ("USA Camp band (desktop)"). Phones hide them. No new `!important`. Undo: delete that block and `bandExtras`.
Upload: `site.css`, `app.js` (with the 22 Nov (6) files).

## 22 Nov 2026 (6) — Gutter flicker, gallery tabs, map track, back cover (branch)

- **Booklet gutter shadow:** it was measured while the new page was still mid-turn, so it jumped (wrong spot and height) for about half a second on every turn, and it also widened/narrowed. Now measured from layout size (`fitShadow` in `press.js`) and the widen/narrow animation is gone. Undo: restore `getBoundingClientRect` in `fitShadow` and the `ed-spine-turn` block in `edition.css`.
- **Gallery tabs (two sets):** a small "Gallery selection" label, then two separate boxes; the open one is solid ink with a lime count, the other outlined paper. Tablet and desktop; phones unchanged. Block "Gallery tabs (22 Nov" in `edition.css`; tab markup in `app.js`.
- **Map:** the dashed career route draws along its path (teaching → GIGE → Compass) when the map scrolls into view, then keeps marching for a few loops (`edition.js` reveal mask + `edition.css`). Reduced motion: shown as printed.
- **Suwon label:** "SUWON" with "(HOME!)" / "(우리 집!)" on the line below, so it clears Seongnam (`edition.js`, re-split after each language switch).
- **Projects intro:** added "Each project’s galleries also offer extended previews and downloads." (KO: 프로젝트별 갤러리에서 전체 미리보기와 다운로드도 볼 수 있습니다.)
- **Booklet back cover:** big page-count numeral removed; short text "Full PDF download below." / "전체 PDF 다운로드는 아래에."; AR mark sits inside the page.
- Gallery arrows now use the standard 64 px size. `!important` budget 1276 → 1275.
Upload: `site.css`, `app.js`, `edition.js`, `press.js`, `locales.js`.

## 22 Nov 2026 (5) — Gallery arrows, USA band, counter, filter row (branch)

- **Project galleries (desktop, all of them incl. tabs):** Previous / next are lime buttons either side of the work, vertically centred; counter and All pages stay in the bar below. Block "Previous / next sit either side" in `edition.css`. Phones unchanged.
- **USA Camp band:** removed the two extra tilted decoration pages (one ran off the card edge); now cover + two samples like the other bands. Undo: restore the "USA Camp band (desktop)" block in `edition.css` from git.
- **Hero numbers:** two count-up scripts were fighting over the same figures and could freeze on a half-way number (226+ / 14+). The duplicate in `edition.js` is gone; it always lands on 250+ / 15+.
- **Category filter (desktop):** larger type that runs the full width of the rule, one line, EN and KO. Undo: "Category filter on desktop" block in `edition.css`.
Upload: `site.css`, `edition.js` (and rebuilt Worker).

## 22 Nov 2026 (4) — Project page redesign, desktop (main)

Approved by the owner after before/after screenshots. Desktop (1001 px and up) only; phones unchanged.
- **Title strip:** numeral, tag and title in one compact group on the left, summary on the right (about half the old height). Rule "M7" in `edition.css`.
- **Gallery:** the work is centred on paper (`--room: var(--paper)`), with one soft paper shadow; crop marks and the dotted frame are hidden. One control bar under it (arrows, counter, All pages) with the caption on the right; the page strip below. Block "Project gallery on desktop (redesigned 22 Nov)" in `edition.css`.
- **Sizing:** `fitStage` (`press.js`) leaves room for the control bar under the work, so spread and controls fit the first screen at 1280×720 to 1920×1080.
- `!important` budget lowered by 2 (edition.css 1278 → 1276).
- This replaces the saved decision "desktop: controls left, work right" (owner, 22 Nov).
Undo: revert the redesign commit on branch `project-page-redesign`.

## 22 Nov 2026 (3) — Booklet on the first desktop screen; Gyeonggi-do job text (main)

- **Project pages, desktop:** the gallery is sized to the space left below its top edge (`fitStage` in `press.js`, minimum 320 px), and the title band is tighter (smaller numeral, less padding above the gallery). A booklet spread is now fully visible without scrolling at 1024×768, 1280×720, 1366×768, 1440×900, 1536×864 and 1920×1080. Phones unchanged. Undo: restore `innerHeight - 330` in `fitStage`, the `.detail-head` padding / numeral size in `edition.css` (~1750) and the gallery padding in `press.css` (~1045).
- **Teacher Trainer (Gyeonggi-do) card:** description expanded from the résumé to match the other two jobs (EN and KO: training for 250+ educators and 30+ incoming foreign teachers; curriculum units, teacher guides and materials revised from participant feedback). The Cheongsol mention was dropped for length.

## 22 Nov 2026 (2) — Education cards follow the timeline (main)

- Desktop: BA in History on the left, MSc in Education on the right (oldest first, like the timeline above), and the two cards span the full content width so their edges line up with the map and timeline (they were shrink-wrapped to the left). Phones and tablets, whose timeline runs newest first, keep the MSc first via CSS `order`. Undo: swap the two `.degree` blocks back in `index.html`, restore `justify-content: start; width: fit-content` in the U6 rule and delete the "22 Nov: phones list the timeline" block in `edition.css`.

## 22 Nov 2026 — Decor refresh from the owner's image pack (main)

- **Band ornaments (01, 03, 07)** are the new matched set: registration target, overprint circles, quartered target (`assets/riso/lib/orn-*`). Still kept 16 px clear of the work by `press.js`. Undo: three `--orn` lines in `press.css` (~1390).
- **Booklet back cover** uses the new lime back-cover texture (halftone foot, registration mark) behind the page count. Undo: `.gallery-end` background in `edition.css`.
- **Map:** unchanged. A lime halftone fill was tried and reverted the same day at the owner's request (keep the plain paper-filled map).
- **Phone hero:** phones get the new 4:5 recomposed collage (800/1200 px via `<picture>`); the hero box on phones is 4:3.6 (was 4:4.6) so the name, intro and stats rise by about 100 px and there is no empty paper under the book.
- **Skills:** Hancom shows its square product icon (was an unreadable wordmark); AI tools shows the drawn sparkle instead of the letters "AI". Adobe unchanged (the supplied file was identical).
- **UC Santa Cruz seal:** kept the existing, sharper artwork (the supplied seal was upscaled from 195 px); now a 18 KB WebP instead of an 82 KB PNG.
- Tried and removed at the owner's request: a large envelope drawing in the Contact band.
- Not used yet (kept full size in `archive/unused-assets/decor-refresh-2026-11/`): icon set, crop marks, colour bar, graph-paper ornament, both generated maps.

## 21 Nov 2026 (2) — Polish round (main)

- **Project pages:** "02 / 07" sits between Previous and Next (above Next on phones), and a 3 px lime line along the top shows how far down the page you are. Undo: "21 Nov polish" block at the end of `edition.js` and `edition.css`.
- **Hero stats** count up once (0.9 s) the first time they are seen; reduced motion shows them as printed.
- **Downloads** show their size after the page count ("PDF · 89 pages · 20.5 MB"), read from the server when the page opens. Page labels made consistent: "PDF · N pages" / "PDF · N쪽" (was "27-page PDF" / "27쪽 PDF").
- **Spacing:** the paper strip after band 07 is gone at every width (it was already gone on phones); less paper between the hero and "Selected projects" (260 to 197 px at 1440).
- **Hero image:** phones get a 768 or 1080 px version (72 KB / 165 KB instead of 482 KB) via `srcset`; desktop unchanged.
- **Browser colour:** `theme-color` is now paper (#F3EBDD), matching the header, instead of aubergine (a dark Android address bar sat on a paper header).
- **Text selection:** aubergine with lime text (lime with aubergine text on aubergine bands).
- Checked and left as they are: the existing return sweep and numeral ink pass (not duplicated), tab order, zoom view on phone and desktop.

## 21 Nov 2026 — Booklet back cover, page turn and audit fixes (main)

From the 21 Nov audit, approved by the owner ("enact what you can").
- **Booklet end page:** "The end!" (tilted, with a text shadow, against the no-tilt rule) is now the booklet's back cover: lime paper, the page count as an outlined numeral, "pages in this booklet. The full PDF is under Project files." / "쪽 책자. 전체 PDF는 아래 프로젝트 파일에 있어요.", and the AR mark at the foot. Upright, no shadow. Undo: `app.js` end-page block, `edition.css` "Last page alone" block, `theEnd` in `locales.js`.
- **Page turn:** the fade, 10° wobble and blur are replaced by a leaf that swings over the spine and lands flat, with a soft shade lifting off the page underneath (460 ms). Forward turns move the left leaf, backward the right. Reduced motion: no animation. Undo: `press.css` "Page turn (21 Nov)" block and the `data-turn` line in `stepSlide`.
- **Arrow keys** turn pages from anywhere on a project page (before: only with focus inside the gallery), except inside strips, the cabinet and fields.
- **Broken project links** now show the existing "That project isn't here" note (it never appeared: the address was rewritten before it could check). Undo: `missingProject` lines in `app.js` and `edition.js`.
- **Ornaments 16 px clear:** bands 01, 03 and 07 had their riso piece over the work. `press.js` now measures each piece against the images and nudges it up (via `--orn-dx/--orn-dy`, a `translate` on the band `::after`). Measured 17–19 px clear at 1024, 1440 and 1920. Undo: the "Band ornaments" block in `press.js`.
- **Contact:** "Email me" shows a ↓ (the address opens below), so all three rows carry an arrow. The fallback copy note is 12 px (was 10.9).
- **Footer:** the CC BY-NC link is a 44 px tap target on touch screens (was 19 px).
- **Images:** `linkedin-mark` 1024 px to 96 px (10 KB to 0.4 KB), Southampton logo 554 px to 240 px (17 KB to 4.5 KB). New hashed names.
- `!important` count unchanged (2 added, 2 removed in `press.css`).

## 18 Nov 2026 — Audit fixes and code-quality pass (branch `polish/audit-fixes`, not on main)

From the read-only audit of 17 Nov. Two commits: a **pure refactor** (no visual change) and the **fixes**.
- **CSS cleanup (no visual change):** removed 1,635 declarations that can never apply (a later rule with the identical selector, at-rule and property wins) and 66 selectors whose classes appear nowhere in the HTML or JS. `!important` went from about 2,314 to 2,088. Verified: 39 screenshots (home EN/KO at 320/390/768/1024/1440, all 7 project pages EN/KO at 390 and 1440, the 404 page) are byte-identical before and after.
- **One stylesheet:** `index.html` now loads `web/site.css`, built from the six sheets in the same order with comments and whitespace removed (395 KB to 321 KB, 7 requests to 1). The sources stay the files you edit; run `node scripts/build-css.mjs` after any CSS change. `node scripts/build-css.mjs --check` fails if it is stale. `404.html` still loads its own sheets.
- **Labels (12 px rule):** project labels on phones and the gallery thumbnail numbers were 11 px; now 12 px. Your `audit-sizes.cjs` flagged them on main and is now clean.
- **Hero credentials:** two aligned columns from 480 px up; phones keep the old wrapping (two columns do not fit under about 450 px).
- **Education:** the two degree cards are the same width.
- **Footer:** "Back to top" lines up with the column edge from 1280 px up (it keeps 40 px clear of the corner cross below that).
- **Contact:** the three rows now have the same height and the same label start. The email row had a leftover 12 px margin and a smaller font; the LinkedIn mark moved next to the arrow so its label no longer sits further in. Numbered list and no filled button are unchanged.
- **Phones:** the "Explore the teaching brief…" paragraph sits on the left gutter (it was pushed right by 56 px).
- **Broken project links:** `#project/anything-wrong` now returns to the Projects section instead of leaving a dead address.
- **No JavaScript:** the empty loading placeholders no longer show.
- **Worker:** the upload key is compared in constant time (three endpoints). No behaviour change.
- **New checks:** `scripts/lint-source.mjs` (`!important` can only go down, budget in `scripts/css-budget.json`; no inline script/style, no `console.log`, `target=_blank` needs `rel=noopener`, every image has `alt`) and `scripts/qa/visual-regression.cjs` (capture, then compare, 39 screenshots).
- Not changed on purpose: the Korean hero role line (the trailing "·" mirrors the English "&"; needs a native speaker), the Contact list style (your 17 Nov decision), the repo visibility and the CV (your call), committed `.bak` and draft files (not deleted without your say-so).
- Upload: `web/index.html`, `web/site.css`, `web/app.js`, `web/press-boot.js`, and for the 404 page `web/style.css`, `web/overhaul-v2.css`, `web/refine.css`, `web/press.css`, `web/fixes.css`; rebuild and publish the Worker (`worker/index.js`). `web/edition.css` is no longer loaded by any page.
- Undo: `git revert` the two commits on `polish/audit-fixes`, or set `index.html` back to the six `<link>` tags.
- Checked: all validators, the Korean font check, `audit-sizes`, `audit-decoration-overlap`, `phone-links`, `project-close-focus`, 0 text under 12 px and 0 overflow at 9 widths in both languages, bad and good deep links, no-JS.

## 17 Nov 2026 (late afternoon) — Audit phases 1–3: hero, project pages, contact, tablets, favicon, tidy-up

From the read-only audit (`claude/full-audit-2026-11-17.md` in the Project). Owner chose: hero buttons follow the site-wide rule; "Evidence" renamed; straight to main; stylesheet merge last.
- **Hero buttons (M1):** flat lime / cream fills, no outline, no hard shadow; hover swaps to ink. "250+" / "15+" lose the lime shadow. Project covers no longer tilt on hover or keyboard focus.
- **First screen (H7):** desktop poster a little shorter and the buttons now sit straight under the role line, so both buttons are on the first screen of a 900 px-tall laptop (bottom at 841–881 px, was 948–1021 px).
- **Hero intro (M10):** one size that grows with the screen (English 17–19 px, Korean about 6% larger).
- **Project title band (M7):** summary moved into the empty right half; band about 100 px shorter. "My role" set at sub-heading size, not a display headline.
- **Files block (M4):** now after the write-up in the page itself, so Tab and screen-reader order match the screen.
- **Zoom view (M5):** opens fitted to the screen; paper-coloured controls; mouse users read "Click the page…" (Korean: 페이지를 누르면 확대합니다).
- **Contact (M8):** "Email me" / "이메일 보내기", same size as the other two lines; "Copied!" shows once (status line) with a tick on the button for 3 s.
- **"Evidence" card (M13):** renamed "What it includes" / "구성" until there are real outcomes to show.
- **Tablets 761–1000 px (M6):** work beside the text, like desktop; page about 18% shorter at 820 px.
- **Favicon (M9):** AR drawn as outlines from the site's title face (same letters on every device, in the opening sequence and the header); 32 px PNG and 180 px Apple touch icon added.
- **Titles (L1):** Title Case for all project names; "US citizen".
- **Repo (M12):** 78 files no page, script or style refers to (old hero versions, old favicons, duplicate images and PDFs, about 24 MB) moved to `archive/unused-assets/`. Previews and font sources left in place.
- Found: "Zine Condensed" is Open Sans Condensed Bold; "Zine Mono" is Noto Sans Mono (both open-licence fonts).
- Not done: the résumé PDF (H5, needs the source file); real per-project outcomes (M13, needs your facts); PDF metadata (L7, files are in the bucket).
- Korean font: no new syllables; no font re-upload.
- Upload: `web/index.html`, `web/404.html`, `web/edition.css`, `web/edition.js`, `web/app.js`, `web/press.js`, `web/locales.js`, `web/projects.js`, `web/assets/favicon-ar-v3.svg`, `web/assets/favicon-ar-32.png`, `web/assets/apple-touch-icon-ar.png`; publish the Worker.
- Undo: delete the "audit phases 1–3" block and the lines after it at the end of `web/edition.css`; revert the other files from git (`git revert` this commit).
- Checked: no overlap, clipping or sideways scroll at 20 widths (320–1920) in English and Korean; all seven project pages load with no missing files or script errors; phone emulation (Galaxy S9+); all validators and the Korean font check pass.

## 17 Nov 2026 (afternoon) — Audit phase 0: hero credentials, tablet Contact, Compass date, loops, contrast

From the read-only audit (`claude/full-audit-2026-11-17.md` in the Project): H1–H4, M2, M3.
- **Hero credentials (H1/H2):** the four facts (Suwon, F-6 visa, US citizen, English & 한국어) now flow and wrap inside their column. Before: they printed over "Schools visited for lessons" at 1024–1536 px and ran off the screen at 360–412 px (English).
- **Tablet header (H3):** Contact was invisible at 761–1000 px (paper-coloured text, no background — the phone-menu style leaked). It now shows as the lime button; the paper style applies only while the phone menu is open.
- **Compass (H4):** "Starting Dec 2026" with a NEXT badge (was "Dec 2026–Present" with NOW). Korean: 2026년 12월 입사 예정 / 다음 (needs a native check). Switch the date and badge back to "Dec 2026–Present" / "Now" ("2026년 12월–현재" / "현재") on the first day, and update the résumé the same day.
- **Loops (M2):** map route, map rings and the badge pulse play three times, then rest.
- **Contrast (M3):** `--ink-70` raised from 70% to 85% ink (footer line and Korean chip halves were 4.0–4.45:1; now 5.9:1 or better).
- Korean font: no new syllables (all in the current subset); no font files to re-upload.
- Upload: `web/edition.css`, `web/index.html`, `web/locales.js`.
- Undo: delete the "audit phase 0" block at the end of `web/edition.css`, put the `#navigation.open .nav-contact` selector back to `#navigation .nav-contact` (rule "F13/U7/P1"), and restore the `career.4.date` / `career.now` strings in `locales.js` and `index.html`.
- Checked: no overlap, clipping or sideways scroll at 20 widths (320–1920) in English and Korean; a 44 px lime Contact button at every width; no animation running after the loops finish; all validators pass.

## 17 Nov 2026 (night) — Full design audit applied

From the audit doc (B = broken, F = flow, C = consistency, U/P = polish, S = second pass).
- **Project pages:** colour and number now show on shared links too (B1); browser tab names the project (B2); header crosshair removed (B3); shorter header, no title shadow (F1); one way back: Close and "1 of 7" removed, Escape still closes (F2/P7); focus lands on the title (F3); quieter counter, no hold-to-zoom hint (F4/F6); click the image to open the large view on every screen (F5/S4); thumbnails at full strength (F7) and one Tab stop with arrow keys (S10).
- **Write-up:** four cards on every project — My role, Project brief, Design choices, Evidence (F8). Sections were moved, not rewritten; merged ones keep their own sub-heading. "Evidence & implementation" is now "Evidence" / "근거". Cabinet numbers lose their circles (C6).
- **Previous / Next:** both show number, name and cover; Previous hidden on the first project, Next on the last (F11/F12); phones: no sticky bar, full-width cards (B4).
- **Header and menu:** 한국어 then Contact everywhere, title face on Back (C3/C4/P2); "Résumé" spelling (B7); phone menu Contact is a numbered line, list centred (F13/U7).
- **Consistency:** tags in the reading face (C1/S6); gallery tabs text + underline on phones (C5/S5); file format tag under the title, note as small grey text (C7); hero buttons filled, no outline or shadow (B6/C8).
- **Hover:** every link/button reacts — buttons swap colour, text links underline (S1/S2); View reacts when the mouse is anywhere on its section (S3).
- **Polish:** AR mark in the title face (U1); LinkedIn mark in aubergine (U3); small labels at full ink (U5); Education cards hug their text (U6); registration grid straight (P8); file note copy ("PDF copies of the materials.") and shorter USA Camp note (P3/P4); duplicate tool names hidden (B5).
- **Error page:** site rules applied (S8). A link to a missing project shows a short note (S9).
- Not done: P5 (cabinet titles now short enough), P6 (per-project link previews need the host), P9 (page weight; test once live).
- Undo: delete the "Full audit, applied" block at the end of `web/edition.css`, the "Audit round (17 Nov)" block at the end of `web/edition.js`, the cabinet/neighbour changes in `edition.js`, the two `press.js` changes, and the lines at the end of `web/nf.css`.

## 17 Nov 2026 (evening) — Audit round 2

- Project bands size to their content (no forced full-screen height); empty strip before Background gone.
- One space before every arrow (↗ ↓ ↑). Labels hug their words; smaller on phones.
- "Selected projects" no longer runs off the right edge on phones; band riso marks small, top-right, behind text on phones.
- Phone timeline: thin line with dots. Footer cross moved inside the page; Skills ruled lines stop at the content.
- Contact: all three links are the same numbered lines; footer "Email me" removed.
- Only the hero name keeps a text shadow.
- Header (desktop): 한국어 (cream) then CONTACT (lime) together on the right, like phones.
- Typefaces: monospace only for tiny index labels; tags and dates use the reading face in bold caps.
- Kept on purpose (owner likes them): dotted frames, riso decorations, cloudy texture.
- Undo: delete the "Audit round 2" block and everything after it at the end of `web/edition.css`.

## 17 Nov 2026 (later) — Site-wide: no outlines, no hard shadows, no tilt

- Rule applied everywhere (header buttons, project bands, project pages, file cabinet, file cards, Previous/Next, gallery buttons, zoom/sheet buttons): no purple outlines, no hard offset shadows, nothing tilted except NOW / IN PROGRESS. Things are told apart by fill colour; preview images lose the cream frame and get one soft shadow.
- "Tested on Monday morning." ribbon hidden; the running "ANNA READY · PORTFOLIO" bottom bar hidden.
- Phones: cabinet titles smaller so "+" stays inside; file-card links wrap instead of running off the card.
- Undo: delete the "Site-wide rule (owner, 17 Nov)" block and the lines after it at the end of `web/edition.css`.

## 17 Nov 2026 (late) — Crisp pass below the hero

- **Skills:** straight, no outlines, holes, tape, halftone or offset shadows; faint ruled lines kept as a hint of the notebook. Colours kept (lime / aubergine / cream name bars and chips), borderless. Logos on small white rounded tiles, top-aligned; Korean captions one small muted style; all text on one left edge.
- **Experience cards:** colours kept, outlines and tilt removed. Desktop hover: card lifts forward with a soft shadow, date tag nudges right (mouse tilt removed).
- **Timeline line (desktop):** looping lime "comet" removed; the line only draws in on scroll.
- **Education:** no outline or lime offset shadow; seal unoutlined; note tag hugs its text.
- **Map:** pins drop slower and further apart, radar rings and route flow slowed.
- **MSc status:** "In progress / 재학 중" moved into a corner badge like NOW (locales + index.html `degree-badge`); tag now reads "Expected 2028 / 2028년 졸업 예정".
- **Timeline dots (desktop):** small solid ink dots with a paper halo; current job a lime dot ringed in ink; no pulse; thinner stems.
- Undo: delete the two "crisp pass (owner, 17 Nov)" blocks and the lines after them at the end of `web/edition.css`.

## 18 Nov 2026 — Owner's review (4e): live timeline, texture, AI skills, shorter Compass text

- **Timeline (desktop):** the wavy line is fitted to the card centres; a lime light runs along it from the oldest job to the newest, on a loop; the current job's dot pulses; cards tilt slightly toward the mouse.
- **Map:** radar rings pulse out of the pins; the dashed route keeps flowing; lime print dots behind the country.
- **Texture:** riso grain on the notebook, name bars, chips and logo tiles; halftone dots behind the tool list.
- **Skills:** a sixth tool, "AI tools / AI 도구": Claude, ChatGPT, Gemini for images, prompting, vibe coding, research and data visualisation. Phones: logo beside the name bar, text full width under it.
- **Compass Publishing** description shortened to match the others (EN + KO).
- Korean font rebuilt. Reduced motion: no loops, no tilt.
- **Undo:** delete the "live layer", "Texture like the gallery bands" and "AI tools tile" blocks in `web/edition.css`, the "live layer" block in `web/edition.js`, the AI `<li>` in `index.html` and `skills.ai*` strings; restore `career.4.body` from git.

## 18 Nov 2026 — Owner's review (4d): skills notebook, map tweaks

- **Skills:** a notebook page (ruled lines, punched holes, lime margin, tape, slight tilt, hard shadow). Heading mixes the languages ("SKILLS 역량" / "역량 SKILLS"). Each tool: logo tile, name bar (lime / aubergine / cream), its name in the other language, one line on use. "Strengths · 강점" chips, bilingual in both versions (drawn from the site's own copy: teacher training, curriculum design, materials design, speaking assessment, market research).
- **Map:** Seoul and Seongnam pulled a little apart (not to scale) so the pins don't overlap; Suwon is a little house labelled "SUWON (HOME!)" / "수원 (우리 집!)".
- Korean font rebuilt.
- **Undo:** delete the "Skills as a notebook page" and "Notebook fixes" blocks in `web/edition.css`; remove `.skills-notebook`, the `.skill-alt` spans and the strengths list from `index.html` and the `skills.*.alt` / `skills.strengths*` strings.

## 18 Nov 2026 — Owner's review (4c): motion

- **Background (desktop):** the wavy line draws left to right as you scroll; each job card rises and settles as the line reaches it, and its badge pops. Map pins drop in one by one in the order I worked there (Pyeongchang, Gangneung, Seongnam, Seoul), then home and the route appear. Reduced motion: all still and visible.
- **Project bands:** the big cover now moves with the two small samples: on hover it lifts and tips the opposite way (desktop); on phones it rises as the pile fans in.
- **USA Camp band (desktop):** two more workbook pages (landmarks, school life) on the free side of the cover, so the pile is balanced: two pages on each side. Decoration only, in CSS (the gallery already has every page).
- **Undo:** delete the "USA Camp band" lines, the "Background motion" and "Project bands: the cover moves" blocks and the wavy-line clip lines in `web/edition.css`, and the motion block at the end of `web/edition.js`.

## 18 Nov 2026 — Owner's review (4b): map of where I worked, left-to-right timeline, hero tweaks

- **Map:** an outline of South Korea (Natural Earth via `world-atlas`, simplified, inline SVG in `index.html`) with a pin for each place worked, coloured like that job's card: Seoul = Compass Publishing (lime), Seongnam = GIGE (aubergine), Pyeongchang then Gangneung = English teacher (cream). Suwon = home (asterisk, no job colour). A dashed route joins them in order. Pins carry place names only, set in the title face at slight angles; with a mouse the names appear when you hover the map (or a job card: its places only); on touch screens they always show. Hovering or focusing a job card lights its pins. Phones and tablets show the northern part only, above the timeline.
- **Timeline (desktop):** map on the left; the three jobs run left to right, oldest first, along a wavy line that draws in as you scroll, with a badge per job in its colour. Phones keep the vertical timeline.
- **Hero:** "My background" now has the same hard shadow as "Explore work". The facts (Suwon, F-6 visa, US citizen, English & 한국어) are darker and in the title face.
- Korean font rebuilt (남울창).
- **Undo:** delete the "map + winding timeline" block and the lines after it in `web/edition.css`, the matching block at the end of `web/edition.js`, the `.work-map` figure in `index.html` and the `map.*` strings in `locales.js`; delete the "Hero buttons" and "Hero facts" lines in `edition.css`.

## 18 Nov 2026 — Owner's review (4): education, skills, contact ornament

- **Education:** each degree is one card: seal in a circle, degree in the title face, university, status as a lime tag; hard lime shadow. The separate lime label bars are gone (`.degree` wrapper in `index.html`; `degree-note` span in the locale strings).
- **Skills:** languages as two labelled lines (ENGLISH native · KOREAN professional working proficiency). Software tools are short coloured cards: logo tile on top, name in the title face, one line on what it's for (5 across on desktop, 2 columns of rows on tablets, 1 column of rows on phones). Big initials removed. (A sticker version was tried and dropped at the owner's request.)
- **Contact:** the registration grid now sits on the seam where the torn paper circle was; the torn circle is removed.
- **Undo:** delete the "Education + skills, rebuilt" block, the logo-tile lines after it and the contact lines at the end of `web/edition.css`; unwrap `.degree` in `index.html`; restore the plain `education.*Detail` and `skills.languages` strings in `locales.js`.

## 18 Nov 2026 — Tagline

- "Tested on Monday morning." / "월요일 아침에 검증된 자료." (owner's pick). Korean font rebuilt (증).

## 18 Nov 2026 — Owner's review (3)

- **Timeline:** big background years removed. Flipped: Compass Publishing on the right, raised beside the section title; Teacher Trainer left; English Teacher right; the cards interlock so the section is much shorter.
- **Skills:** five tall coloured panels (moodboard): big initial, name, one line on what it's used for (both languages), logo at the foot; lift on hover. Education's two degrees side by side. The skill drift is removed.
- **Project galleries (desktop):** counter, arrows, All pages and caption in a column left of the work; the work and its strip on the right; everything fits one screen.
- **File cabinet:** "My role" is the first card; full width; Korean spines upright (were upside down); long spine titles wrap instead of being cut off.
- **Project bands:** every sample fully visible: desktop shows the cover with the two other samples stacked beside it; phones show the cover, then the two samples side by side.
- **Foot of project pages:** files card full width with its note under it; Previous / Next as two equal cards, Next in ink with the next project's cover.
- **Notes under the files** no longer say "below" (they sit under the files): "These files may not include the complete editable source." etc., both languages.
- **Phones:** less empty paper between the last project, Background and Contact.
- **Registration grid** moved from the USA Camp band to the Contact section (lower left).
- Korean font rebuilt (엑).

## 18 Nov 2026 — Phone project pages: room for the work

- Page bar is one row on phones (← · 5 of 7 · Contact · 한국어 · ×): 115 px → 57 px. "Back to projects" and "Close" keep their names for screen readers. Below 360 px wide, Contact drops out of the bar (it's still in the menu and the page).
- The gallery fits the current page (no empty box under landscape slides); pages up to 48% of the screen height; shorter numbered strip; counter, "All pages" (icon + count) and arrows on one row; caption smaller; Previous / Next project bar 56 → 48 px.
- Result on a 412 × 839 phone: the whole gallery (page, strip, controls, caption) is visible at once above the project bar.

## 18 Nov 2026 — Phone filter bar

- The closed "Filter · All work 7" bar on phones is set in the title face, upper case, matching the options in the list (Korean: reading face). Undo: last block of `edition.css`.

## 18 Nov 2026 — Background as a moving timeline

- **New job:** "Dec 2026–Present · ELT Teacher Training & Market Research Specialist · Compass Publishing / 웅진컴퍼스", described in one sentence from the job description (training teachers, distributors and sales teams at home and abroad; adapting training per market; following ELT and EdTech trends through research, advisory meetings and school visits). Both languages; Korean font rebuilt (듀 웅 퍼).
- **Teacher Trainer** now reads Mar 2026–Dec 2026. **Gangneung English Club removed.**
- **Timeline:** jobs are coloured cards (lime, aubergine, cream) on alternating sides of an ink line that fills with lime as you scroll through it; the current job has a "Now / 현재" sticker that sways; big outlined start years sit in each card and drift slightly (parallax, desktop). Phones: one column, line on the left.
- **Education and Skills** sit side by side under the timeline: degree tags with bordered cards; software as coloured tiles in the title face that drift at slightly different speeds.
- Parallax is driven by scroll position (not a timed animation), so it never stops half-way; reduced motion turns it off and draws the line in full.
- Undo: the "Background: a moving timeline" blocks in `edition.css` / `edition.js`; the timeline markup in `index.html`.

## 18 Nov 2026 — Owner's review round

- **Cursor:** the registration-mark cursor and the lime ring that followed it are removed; ordinary arrow and hand everywhere.
- **Project order and colours:** Reading for Meaning, Music in English Classes, Clearer Global Communication, then the rest in their old order. Bands run lime → aubergine → cream and repeat, counted from whatever is showing, so filtered lists keep the same rhythm. The project page takes its band's colour.
- **One band layout:** every project band now has the same composition (work on one side, number, title, facts, summary and View on the other, alternating sides), fits one screen so View is visible without scrolling, and every cover sits at the same size (landscape covers the same width, portrait covers the same height).
- **Buttons like the phone menu:** button links outside the top bars are set in the title face (Korean: the reading face). Contact is now a numbered list like the phone menu, the email row a solid block. "View" only moves when the pointer is on it, not anywhere on the band.
- **Booklets:** USA Camp pages 10 and 12 swapped (captions renumbered in both languages). The last page no longer appears twice: the facing page is a lime "The end!" / "끝!" in the title face, on all three booklets. (Note: the downloadable PDF is in the Site bucket and wasn't checked here.)
- **Project pages as a file cabinet:** the sections (brief, choices, evidence, details, source; USA Camp's case study parts) are coloured files side by side: the open one wide, the rest as spines with a number and title. Click a spine to open it. On phones they're stacked drawers with a +. The files deal in once when they come into view. Arrow keys move between tabs.
- **Contact me:** the title is smaller and on one line on desktop.
- **Footer:** the fonts-and-inks line is removed.
- **Tagline:** "Good materials get better with use." → "Made in classrooms, for classrooms." / "교실에서, 교실을 위해 만든 자료."
- Undo: the "Owner's review round" blocks at the end of `edition.css`; `projects.js` order; `app.js` (data-tone, projectOrder, The end page).

## 18 Nov 2026 — Editorial edition (owner said yes to the full list)

New work for this round is in `web/edition.css` and `web/edition.js` (loaded after `press.css` / `press.js`). **Undo the whole round:** remove those two tags from `index.html` (and the two names from `scripts/build-worker.mjs`).

### Group 1 · Fixes
- **Project details / Source & scope** looked like empty rows: they were collapsed fold-outs whose open marker had been styled away. They are now ordinary open sections; the Audience / Context / Format facts sit in a ruled three-column row (one column on phones). Undo: restore the two `<details>` in `app.js` `openProject`.
- **Double rule above Project files** (rule, 48 px of nothing, rule) is now one rule. The empty "original download" block is hidden when there is no original to download.
- **Project files card:** title + PDF chip on the left, "View in new tab" and "Download" side by side on the right (on phones: chip beside the title, links on one line under it). The "PD/F" chip break on phones is gone.
- **Hero:** "Teacher trainer & / curriculum designer" now always sets on two lines on desktop (it was leaving "designer" alone on a third line).
- **"My background" button** had no bottom edge (an older rule removed it). It is now a complete outlined box, same height as "Explore work", lime on hover.
- **Korean font gaps closed.** The three Korean subsets (regular, bold, black) were rebuilt from the full Noto Sans KR (same design and metrics) and now include every syllable the site uses; the 11 that fell back to another font (것 난 누 듭 쉬 엇 웠 잘 좋 째 흥) now match. Files are ~30% smaller. New check: `python3 scripts/check-korean-font.py`. Undo: restore the three old font files and their names in `style.css` / `refine.css`.

### Group 2 · Typography
- Kerning and standard ligatures switched on explicitly (the display face already carries a kerning table, so no hand-kerning was needed).
- Headings balance their lines; paragraphs avoid one-word last lines (`text-wrap: balance / pretty`). English paragraphs hang opening punctuation.
- Figures: lining, tabular numerals in stats, counters and dates.
- **Korean:** lines break between words, never inside one (`keep-all`, strict line breaking); body leading raised to 1.75–1.8 for Hangul; no negative tracking on Hangul text.
- **Project reading rail:** every paragraph and list is one size (paragraphs were 14.4 px beside 17 px lists; now 17 px, 16 px on phones). Labels sit on the first baseline of the text beside them, including "My role".
- **Hanging dashes:** bullet lists in the rail use an en dash that hangs in the gutter, so the text keeps the rail's left edge.
- **Gallery counter:** the big misregistered numeral and its "/ N" share a baseline; the total is set in the display face.
- **Case study (USA Camp) width fix:** a paragraph-measure rule was squeezing the whole case study (facts, brief, the day-by-day plan) into a ~600 px column in both languages; the rows are full rail width again.
- Checked: copy already uses curly quotes, real dashes and × throughout — nothing to change.

### Group 3 · Composition
- **One left edge.** The hero's text block started at 80 px at 1440 px wide while the logo, name, sections and footer start at 152 px; at 1024 px it touched both screen edges. It now uses the same page edge as everything else.
- **Lead project as an opening spread** (desktop): the first band gives the work about 60% of the width, sets the numeral and title larger (the title is sized to its column so the longest word always fits), and has more air above and below. Korean title leading adjusted so the lines don't touch. It follows whatever card leads the current filter.
- **Colophon** in the footer, both languages: "Set in Open Sans Condensed, Noto Sans, Noto Sans Mono and Noto Sans KR. Two inks, aubergine and lime, on cream paper." / "서체는 … 크림색 종이 위에 가지색과 라임색, 두 가지 잉크로 인쇄했습니다." On phones the footer links now come last. "CC BY-NC 4.0" no longer breaks across lines.
- New script `scripts/build-korean-font.py` rebuilds the Korean subsets whenever new Korean text is added (it fetched 쇄 and 잉 for the colophon). Fonts renamed again: upload the three current `NotoSans-Korean-site*--*.woff2`.
- Looked at and left alone: rule weights (already two weights: 1.5 px ink for section breaks, 1 px at 15% for rows) and the band ornaments (already pinned to band corners).

### Group 4 · Pages and the gallery
- **All pages (contact sheet):** a new "All pages · N" button beside the gallery counter lays every page out on the dark ground, numbered like a proof sheet (portrait pages in narrower columns). Choose one to open it (spreads open at the right pair). Escape or × closes it and returns focus; arrow keys don't turn pages behind it. Phones get it too.
- **Crop marks:** fine printer's crop marks at the four corners of the page(s), outside the work, never over it.
- **Spine:** in booklet spreads the fold darkens slightly; during a page turn the shadow sweeps in from wide to narrow.
- **Light table:** on desktop, the page catches a faint glow when the pointer is over it.
- **Loupe:** on desktop, press and hold a page to get a round 2.6× magnifier that follows the pointer; let go to put it away. A quick click still opens the full-size image; a hold never does. A one-line hint sits under the counter ("Press and hold the page to magnify it" / "페이지를 길게 누르면 확대됩니다"). Fixed on the way: the varnish sheen covered the empty stage beside spreads; it now covers only the pages.
- **Thumb index:** on wide screens (1100 px+), numbered tabs on the right edge of a project page, like a dictionary's cut tabs: hover or focus to slide out the section name, click to jump; the section you're reading is inked.
- **Folio:** on wide screens, a running foot on project pages: "Anna Ready · Portfolio" left, the project's number and title right.
- **Next project:** at the foot of each project (tablet and desktop), the next band's number and title in the display face, with its cover rising from the bottom edge; it lifts on hover. Phones keep the sticky Previous / Next bar.
- **Band titles print in two plates:** the lime plate lands wide and slides into register, like the outlined numerals (not with reduced motion).
- USA Camp: the role's rule and the case facts' rules no longer sit 4 px apart.
- New strings, both languages: All pages / 전체 페이지, Close all pages / 전체 페이지 닫기, the sheet title, the loupe hint, Sections on this page / 이 페이지의 항목, Portfolio / 포트폴리오, Next / 다음. Korean font rebuilt (됩).

### Group 5 · Motion
- **One curve family:** the near-duplicate "print" curve and the literal curves in older files now use the site's `--ease-press` (things arriving) and `--ease-plate` (plates); small hovers keep a plain ease.
- **Navigation:** one lime bar with an ink edge slides under the main menu to the link you point at, and rests under the section you're reading (desktop). The current section's link is marked for assistive tech too.
- **Hero figures** 250+ and 15+ count up once when they first appear, then the lime plate lands in register. Screen readers hear only the final figure. Not with reduced motion.
- **Print piles** fan only if the pointer stays ~70 ms, so passing the cursor over a band no longer flickers it. Closing is immediate.
- Checked and left as is: primary buttons already press into their offset shadow when clicked; closing a project returns to the card with no scroll jump (measured every frame); reduced motion stays fully static, as you decided earlier (no fade added).

### Group 6 · Images, and the two booklets you asked for
- **Reading for Meaning sample booklet:** already set to show as a booklet (cover alone, then 2–3, 4–5, 6), and confirmed on desktop. Your phone screenshot was correct: phones show one page at a time (spreads are desktop-only, like USA Camp), with tap-to-zoom.
- **Music in English Classes: the course guide is now its own booklet gallery.** The 10-page EPIK course guide you uploaded is byte-identical to the PDF already on the site (`assets/epik-course-guide.pdf`), so no new download was needed. Its 10 pages are now a second gallery tab ("Workshop slides · 8" / "Course guide · 10"; "워크숍 슬라이드" / "강의 원고"), shown as spreads on desktop, with captions in both languages. The two loose course-guide pages that were mixed into the workshop slides moved into the guide.
- **Gallery tabs:** the counts were hard-coded ("· 32", "· 6"); they're now counted from each project. On phones the tabs are a compact two-part switch (the active one lime) in the reading face, instead of two wrapped all-caps headings.
- **Smaller images:** every work image now has a 160 px copy for the gallery strip, and the 32 Reading for Meaning slides got 160 / 480 / 960 px copies (they had none, so phones loaded the full files). Phone first view: 2.15 MB → 1.97 MB; opening USA Camp on desktop: 1.23 MB → 0.60 MB. Script: `python3 scripts/build-previews.py` (originals untouched, colour profiles kept).
- Looked at and left alone: the hero artwork renders wider than its file on every screen (1,541 px at 1440, 2,054 px at 1920), so a smaller copy would blur it.
- Korean font rebuilt again for the new captions (끄 술 애).

## 17 Nov 2026 — Booklet spreads and tap-to-zoom

- **Desktop, portrait galleries (USA Camp workbook):** pages show as an open booklet: the cover alone on the right, then 2–3, 4–5 … side by side, the last page alone. Arrows, swipe and arrow keys turn a whole spread; the counter reads "2–3 / 18"; both pages are highlighted in the strip; the caption names both. Pages turn in from the spine (fade, slight 3-D turn, focus pull). The halftone shadow sits under the whole spread. Landscape decks are unchanged (one slide at a time).
- **Phones:** tap the page to open it full screen on a dark ground; tap again to zoom to 230% at the point you tapped and pan around; previous / next and the page count along the bottom; × or Escape closes and returns focus to the page. New strings in both languages ("Tap the page to zoom in or out" / "페이지를 탭하면 확대합니다"; "Close full-screen view" / "확대 보기 닫기"), checked against the Korean font subset.
- Fixed on the way: the gallery shadow ignored its measured position in some layouts (an `inset: auto !important` override).
- Arrows, swipe and keys now share one stepping function in `app.js`.

## 17 Nov 2026 — Fifth pass

- **Desktop language switch** is lime (aubergine on hover), matching the phone Contact button.
- **USA Camp band piece:** the halftone blot replaced with a registration grid from the owner's riso library (`reg-grid`); `halftone-fade` deleted.
- **Gallery:** the lime "open full size" arrow badge is gone on all screens (tapping the image still opens it full size).
- **Slide change motion:** a soft dissolve (fade, slight lift and focus pull, 460 ms) instead of a wipe from the top.
- Note: the owner's phone screenshots were of the previous upload; the strip-under-the-image layout and deck-sized gallery from the fourth pass are in this branch.

## 17 Nov 2026 — Fourth pass (owner's phone review)

- **Hero proof numbers:** always two side-by-side columns in both languages (English stacked when the phone's text size was larger).
- **Hero buttons:** labels never wrap; below 380 px the two buttons stack full-width.
- **Education → Skills:** one rule and one 32 px gap instead of rule, empty space, rule.
- **Project gallery:** the numbered strip now sits directly under the work, then the counter and caption. The viewing room is sized to the project's own tallest slide (capped at 56% of the screen height on desktop, 52% on phones), so landscape decks no longer float in a tall empty box and the strip is visible without scrolling.
- **404:** "오식." is set in the same face, size and lime offset as "MISPRINT."
- **Korean copy checked against English, line by line:** "Contact me" was "연락 및 이력서" ("Contact & résumé") and is now "연락하기"; the phone filter label was "보기", the same word as the View buttons, and is now "분류". Both checked against the Korean font subset. Every other string matches in meaning and register.
- **Accessibility fix found in the audit:** elements waiting to animate were `visibility: hidden`, which removed off-screen project cards from keyboard Tab order. They are now transparent (still focusable), and focusing one shows it immediately. All seven cards are reachable by Tab.
- Checks: phone emulation at 320–430 px and desktop 1024–1440 px, EN/KO; text ≥ 12 px, controls ≥ 44 px, decoration pixel test 0%, all links land, all validators pass.

## 17 Nov 2026 — Third pass: real-device fixes, motion v2, finer riso, Misprint 404

From the owner's phone screenshots and a full audit (phone and desktop). Body font: the owner chose to keep Noto Sans / Noto Sans KR (option A).

### Broken on real phones (fixed)
- **Sideways "void":** full-bleed band textures made phones lay the page out at ~960 px. Clipped at page level; layout is now exactly the screen width (checked with phone emulation at 320–430 px).
- **"Explore work" / "My background" did nothing:** the hero artwork's box sat invisibly over the buttons on phones.
- **In-page links snapped back** (Explore, Background, footer "Back to top") once any project had been opened: the return-to-list logic ran on every link. It now only runs when leaving a project. Jumps also correct themselves when lazy images shift the page during the scroll.
- **Project pages showed blank cream below the gallery on phones:** the sections waited on a scroll timeline that phone browsers did not run. Content is always visible now.
- **Gallery jitter:** the image box changed height between slides (and on desktop, tall pages overflowed their frame). The viewing room now has one fixed height; slides wipe in without moving the page.

### Phone design
- Hero text has proper side margins; "Explore work" and "My background" are an even pair of buttons (the green tap colour is gone).
- The menu is a full aubergine sheet: numbered links set large in the display face, Contact as a lime block.
- Filters collapse into one control ("Filter · All work 7 ▾") that opens the list; new strings in both languages ("Filter" / "보기").
- "Korea" removed from the hero note (EN and KO).
- The halftone shadow is one shared backing under the whole print pile instead of one per print.

### Motion v2
- Every scroll-scrubbed animation removed (they froze half-done when you stopped scrolling: doubled numbers, tilted drifting pieces, half-covered work). Elements now print **once, completely**, when they arrive: lines of type rise in sequence; the outlined number's second plate slides into register; big headings rise out of a baseline mask; the print pile is dealt (back prints slide out from under the cover, then the cover settles); the band's riso piece fades in and stays still.
- Tilts are a system, not noise: cover straight, the two prints behind at a fixed ±2° on every band; hover fans them by a set amount.
- Without JavaScript or with reduced motion, everything is simply there.

### Riso
- Chunky square pieces (op-art square, spiral, halftone square, letterform, torn layers, wave band) replaced with finer ones from the owner's library: a registration circle, an overprinted moon, a quartered registration target, a halftone dot disc, torn grid paper. Removed files deleted.

### 404 "Misprint"
- Three ink plates of "404" (outline, lime, halftone) slide in and stop slightly out of register; on desktop they drift with the pointer. "Misprint." / "오식." with the original copy in both languages; Home and Email me. Styles and script moved to `nf.css` and `nf.js`; the old inline `<style>` was blocked by the site's own security policy.

### Favicon
- A drawn, misregistered AR favicon was tried and reverted at the owner's request; the original `favicon-ar-v2.svg` stays.

### Checks
- Phone emulation (Galaxy S9+): layout width = screen width; every in-page link lands on its section, including after opening a project. Text ≥ 12 px and controls ≥ 44 px at 320–1440 px EN/KO; decoration pixel test 0% on text and work at 375/768/1024/1280/1440 px. All validators pass. New Korean characters checked against the font subset ("쇄" is missing, so the 404 uses "오식").

### Owner to upload
`index.html`, `404.html`, `nf.css`, `nf.js`, `press.css`, `press.js`, `app.js`, `locales.js`, `assets/riso/lib/` (new: reg-circle, moon-overprint, halftone-disc, grid-torn); delete the removed library files from the bucket; publish the rebuilt Worker.

## 16 Nov 2026 — Second pass: calm, finish, gloss

Second audit (owner's brief: "look like a team of expensive designers made it"; no AI-template tells; nothing in front of words or the gallery). Owner approved: replace the checkerboard with a halftone fade, cut ornaments by about half, retire offset shadows, add gloss, vary the bands.

### Stage A — calm
- **Measured overlaps fixed** (screenshots with and without decorations, pixel comparison, 375/768/1440 px, EN/KO): the circles ornament covered 34% of the Korean "Selected projects" intro on desktop; X-tape covered 2–3% of the gallery cover on phones; band pieces touched project titles, the Professional background heading and a How I work paragraph on tablets; the checkerboard touched "USA Camp" on phones. All now 0%.
- **Checkerboard** replaced by a halftone fade from the owner's riso library.
- **Ornament budget about halved:** riso pieces only on bands 1, 3, 5, 7 (quiet bands between); removed the small cross, circles, graph, bullseye, tape, moon, the contact frame, tape strips on covers and X-tape on the gallery. On phones and tablets the pieces are mostly cropped by the band edge, above the number row.
- **Hard offset shadows retired** everywhere except the primary buttons (the 2024–25 template signature). Covers and the gallery sit on soft, layered paper shadows instead; hover lifts the print 4 px.
- **One voice for controls:** buttons in the reading face, sentence case; the mono face kept for small labels only (nav, filters, chips, dates). Hero details in the reading face.
- **Arrows** only where a link leaves the page (removed from "Explore work", "My background" and "Reveal & copy email address", which never left the page).
- **Project pages:** coloured left-border boxes and day cards set as ruled text.

### Stage B — finish
- **Spot-UV varnish:** a clear sheen on covers, the gallery and the hero art that follows the pointer on desktop and sweeps once as a cover scrolls in on phones. Transparent at rest, so source colours are untouched; off under reduced motion.
- **Sharper covers:** high-density screens were showing 960 px images at about 1,180 device pixels. The full-size originals are now offered in `srcset`, and `sizes` matches the real slot (600 px).
- **One motion family:** shared durations (140 / 260 / 620 ms) and two curves.
- **Designed focus ring:** aubergine outline with a lime halo on every control.

### Stage C — composition
- **How I work removed** (owner agreed it added nothing): its three generic steps and intro repeated the hero. Its two real numbers moved into the hero as proof, in the display face: **250+ educators reached through training · 15+ schools visited for lessons** (existing EN/KO strings, no new claims). Nav link removed; the ribbon "Good materials get better with use." stays. `validate.mjs` updated for the new section order.
- **Poster hero** (new default): the artwork full-bleed, "ANNA READY" set huge across its bottom edge (half on the image, half on the paper), then role, intro, proof and details in three columns. Your role line shows above the fold on a 1280 × 800 laptop and at about 420 px on phones. **Undo / switch back:** remove `hero--poster` from `<section id="home">` in `index.html`; the framed version is untouched.
- **Seven band compositions** on desktop, by position, so the rhythm survives filtering: spread · statement (title across the band) · centre stage · mirrored spread · contact sheet (three proofs in a row) · offset print · title-led spread. Riso pieces follow the work's side so they never sit behind text.
- **The print pile** replaces "one big image, two small below": the cover lies on top of the other two samples like prints on a table, slightly rotated. They fan open on hover (desktop) and as the band scrolls in (phones). Prints cast **halftone shadows** (a riso dot screen, lime on aubergine bands) instead of soft blurs.
- **View buttons** are solid in each band's contrast ink (aubergine on paper and lime, lime on aubergine) so they never blend into the band.
- Checks: decoration pixel test 0% on text and the cover at 375/768/1024/1440 px EN/KO; no text under 12 px, every control ≥ 44 px; all validators pass.
- **Project page gallery** gets the same halftone print shadow (replacing the soft blur and crop marks).
- **Project gallery, redesigned as a viewing room:** the gallery now spans the page on a dark aubergine ground directly under the opener. The work is shown as large as the screen allows (up to 70% of the screen height) as a print with a lime halftone shadow; no box around it. The counter is set as type (a large "6" over "/ 18" and the slide's own label). 64 px arrows. The strip is a numbered contact sheet; the current frame is lit. Each new page is laid down with a quick top-to-bottom wipe.
- **Project page reading order** (owner: "cream, wordy, no eye line"): gallery → role as a large lead statement → every section on a left label rail with its text on one measure to the right → files. Facts as a ruled row. Sections set in as you scroll. Content unchanged.
- **Share card:** a 1200 × 630 poster image (`assets/share-card--8c00ecbff6ae.jpg`) and Open Graph / Twitter tags, so links pasted into KakaoTalk, LinkedIn or Slack show the poster instead of a blank box. The site is still `noindex`, so search engines stay out.

## 15–16 Nov 2026 — "Press run": texture, type, motion, project pages

Approved by Anna on 15 Nov 2026 (game plan, then "go ahead"). Rules R6 and R7 added to the Manifesto. New layer `web/press.css` loads after `refine.css` and before `fixes.css`. Nothing is live until the owner uploads and publishes.

### Phase 0 — fixes
- "My background" link drew two underlines (border plus background line); now one.
- Hero details (Suwon / F-6 / US Citizen / languages): left-aligned two-column list, icon beside its text, instead of centred cells that wrapped away from their icons.
- Project band ornament overlapped the category tag at 375 px; ornaments moved (below).
- USA Camp cover filled only a quarter of its mount on phones and tablets; every cover now fills its mount at its own proportions.

### Phase 1 — texture is the substrate (R7)
- **Change:** riso grain and soft ink mottle printed into the paper, header, footer, every project band (full bleed), the ribbon, How I work, Background and Contact. Aubergine specks on paper and lime; paper specks on aubergine. Backgrounds only: work samples are never textured.
- **Change:** one oversized riso piece per band (moon, target, bullseye, overprint circles, halftone, bars, circles), cropped by the band's top edge and tucked behind the cover mount, replacing the small corner stickers.
- **Change:** each cover mount gets hairline crop marks and a strip of riso tape.
- **Change:** misregistration on display type only: the outlined project numbers and section headings carry a second plate 2–3 px off (lime on paper, paper on lime).
- **New files:** `assets/riso/grain-ink`, `grain-paper`, `mottle-ink`, `mottle-light` (tileable, generated; 12–21 KB each). `press.css` and `fixes.css` added to the Worker package list in `scripts/build-worker.mjs` (fixes.css was missing).
- **Undo:** remove the `press.css` link from `index.html` and `404.html`.

### Phase 2 — type as architecture, the filter index, wall labels
- **Change:** "Selected projects" and "Contact me" set monumentally (up to 168 px) in a Bauhaus staircase: the second line steps in. Korean set at the same weight, kept on whole words. Intro paragraph sits beside the heading on desktop. (R1, R3, R5)
- **Change:** project numbers up to 184 px on desktop, 80–112 px on phones.
- **Change:** filters become a one-line index with counts ("All work 7 / Training & workshops 3 / …"). Still toggle buttons with `aria-pressed`, 44 px tall; the active one has a lime marker bar under aubergine text. The separate "7 projects" line is now screen-reader only (still announced on every filter change). (R4, R9 Hick's law)
- **Change:** a museum wall label on every band: Format and Audience from the existing project records, in both languages. No new facts.
- **Undo:** delete the "Phase 2" block in `press.css`; remove the `wall-label` markup and `data-count` line in `app.js`.

### Phase 3 — the press run: motion, cursor, riso library (R6, R7)
- **Opening sequence** (once per browser session; never under reduced motion; never on a direct project link): a lime plate and an aubergine plate slide into registration, the AR mark and name print, quarter-target registration marks sit at the corners, then the sheet feeds up off the page. About 1.4 s; a tap or any key skips it. The page loads underneath throughout. `press-boot.js` (a 0.5 KB external script, because the site's security policy blocks inline scripts) sets it up before first paint.
- **Hero:** the artwork prints from the top as if through rollers, the image settles, the name drops into place, the copy sets line by line.
- **Scrolling** (browsers with scroll-driven animations; others see the finished page): each cover prints through a halftone screen whose dots grow until solid; each outlined number's lime plate slides into registration; band text sets line by line; riso pieces drift against the scroll; "Selected projects" and "Contact me" slide in from the gutter.
- **Controls:** buttons lift slightly on hover and press into their shadow; placement and behaviour unchanged (R4).
- **Registration-mark cursor** on desktop (fine pointer only) over the hero, filters and project bands; a lime ring follows a beat behind, so the two plates are out of register while moving. Links, buttons and text keep normal cursors. No lime ring under reduced motion.
- **Riso library:** 15 pieces from the owner's 58-piece bank (`claude-code/riso-assets/png/`, untouched) converted to WebP in `assets/riso/lib/`: op-art waves, cream target, spiral, overprint circles, checkerboard, letterform crops, torn layers, halftone square, wave band, torn circle, quarter targets, X-tape, lime corners, hazard stripe. One composed moment per section: halftone square under the hero art; a cropped letterform in the right margin of Professional background (wide screens); a wave band and a torn sheet laid across the seams into How I work and Contact; a new piece for every project band.
- **Fixes found on the way:** "Contact me" no longer clipped at 375 px; the opening plates no longer overprint to brown.
- **Undo:** remove the `press-boot.js` and `press.js` script tags and the `.press-intro-sheet` element from `index.html`; delete the "Phase 3" block in `press.css`.

### Phase 4 — project pages instead of a pop-up
- **Why:** the pop-up floated as a cramped box over a dimmed page, stacked competing frames (dialog border, gallery box, chips, boxed facts that looked like buttons), showed the work small, left a dead hole under the left column, and had a timid title with none of its band's identity.
- **Change:** each project now opens as a full-screen page (same `#project/…` address, same Back/Forward, focus and Escape behaviour; still the accessible `<dialog>` underneath).
  - Sticky page bar: Back to projects · "5 of 7" · **Contact** (new, one tap from every project; lands on Contact with the email button focused) · language · Close.
  - Opener in the colour of the project's own band, with its outlined number (misregistered), monumental title, and that band's riso piece.
  - Gallery first: the work on a mount with crop marks and X-tape, sticky beside the reading column on desktop; 56 px arrows; a swipeable filmstrip of larger thumbnails with a fade showing it scrolls.
  - Reading column: facts set as a ruled list, not boxes.
  - Phones: Previous / Next project is a sticky bar at the bottom, in thumb reach (R8).
- **Motion** (View Transitions where supported; reduced motion gets instant open/close): the card's cover morphs into the page's gallery while the page feeds up like a sheet. On the way back the page feeds off, the cover flies back into its band, and the band you came from is re-printed: a riso registration stamp lands on its number, a lime pass sweeps across the band, and the number takes a full ink pass before settling, so you can see where you are.
- **Undo:** delete the "Phase 4" block in `press.css` and the project-page section of `press.js`; remove the `.dialog-contact` link from `index.html`; restore `withViewTransition` in `app.js` from the previous commit.

### Phase 5 — QA
- Checked in Chromium at 320, 375, 430, 768, 1024, 1280 and 1440 px, English and Korean, home page and project page: no text under 12 px, every control at least 44 × 44 px, nothing cut off.
- Fixed on the way: Close label 11.5 → 12 px; the page bar's Contact 40 → 44 px tall on phones; Korean "이력서" nav link 42 → 44 px wide; "PROJECTS" and "CONTACT" lost their last letter after the slide-in; "Contact me" ran under the email button at 768 px (both languages); the circles ornament covered "PROFESSIONAL" on tablets; the project page could be shifted sideways by focus (overflow fix).
- Flows tested: open a project, Escape / Back / Close return focus to its card; the page bar's Contact lands on Contact with the email button focused and on screen; direct links (`#project/…`) open without the opening sequence; browser Back closes the page; reduced motion shows no sequence, no scroll effects, no lime cursor ring.
- All validators pass: `validate.mjs` (also with direct entry), `validate-locales.mjs`, `validate-downloads.mjs`, `build-worker.mjs`, `validate-worker.mjs`. No new Korean characters were added, so the font subset is unchanged.

### Owner to do before publishing
- Review on your phone and laptop (the opening sequence shows once per session; open a private window to see it again).
- Upload to the site bucket: `press.css`, `press.js`, `press-boot.js`, `fixes.css`, the changed `index.html`, `404.html`, `app.js`, and the new images in `assets/riso/` (`grain-ink`, `grain-paper`, `mottle-ink`, `mottle-light`) and `assets/riso/lib/` (15 files). Then publish the rebuilt Worker.
- Check the live Content-Type headers for the new CSS, JS and WebP files.

## 15 Nov 2026

### Remove the ordering-food game project
- **Change:** project record (EN + KO), 21 gallery and preview images, original-file record and order entry removed.
- **Serves:** rights (third-party brand assets); Rams "honest".
- **Owner to do:** delete `assets/downloads/ordering-game-2025.pptx` and the project's images from the site file bucket.

### Approved project order
- **Change:** 01 Clearer Global Communication · 02 Reading for Meaning · 03 Music in English Classes · 04 Beyond Teacher Induction · 05 USA Camp · 06 How Does It Taste? · 07 Advice & Suggestions. The bands keep alternating automatically by position.
- **Serves:** Decision 15 Nov; R9 serial position (strongest first, classroom work last).

### Accessibility fixes in `web/fixes.css` (loaded last; no colours, bands, numerals or ornaments touched)
- Language and menu buttons 9.9 → 12 px; footer 10 → 12 px; hero caption and desktop nav 11 → 12 px.
- Logo link 40 → 44 px wide (48 px on phones).
- Phone filters wrap from the left edge; before, "Curriculum & units" was cut mid-word in a sideways strip with no hint it scrolled.
- **Undo:** remove `<link rel="stylesheet" href="fixes.css">` from `web/index.html`.

### Documents
- Manifesto, DNA, preserve list, moodboard translation and decisions in `docs/overhaul/`. `AGENTS.md` now protects the colour-band layout.

Checked in Chrome at 360, 375, 430, 768, 1280 and 1440 px in English and Korean: no text under 12 px, every control at least 44 px, no content cut off. The three site validators pass.

### Korean titles
- **Change:** Reading for Meaning → 의미를 찾는 읽기; USA Camp → 미국 문화 캠프 (Korean mode only). Every character checked against the Korean web-font subset.
- **Serves:** R5 both languages at full weight. **Owner to do:** confirm the wording, ideally with a native speaker.

## 15 Nov 2026 — Stage 4, phones and tablets

### Contact one tap away on phones
- **Change:** a lime "Contact" / "문의" button in the phone header (hidden on desktop, where Contact is already in the nav). Tapping it lands with the email button on screen at 360 and 390 px in both languages.
- **Serves:** Decision "Email me" is the primary action; R8 key action in thumb reach; R11 never hide contact.

### Email first in Contact
- **Change:** "Reveal & copy email address" now comes before résumé and LinkedIn. Still hidden until requested.
- **Serves:** primary action first (R9 serial position).

### One artefact per project, up to 900 px wide
- **Change:** on phones and tablets each band shows its cover plate only; the two small slides (unreadable at that width) remain in the project gallery. Desktop keeps the three-image composition. Band padding tightened.
- **Result:** page height at 375 px 11,400 → 9,990 (English) and 10,940 → 9,500 (Korean); at 768 px 11,940 → 10,000.
- **Serves:** Manifesto R2 and R3.
- **Undo:** delete the "Stage 4" block in `web/fixes.css`; move the email button back to third in `index.html`.

## 15 Nov 2026 — Stages 4 and 5: pop-up, footer, 404, motion; style guide

### Project pop-up
- **Change:** "2 of 7" counter now shows on phones (an old rule hid it). Phone header is one row of controls (back, language, close) with the counter beneath; Close no longer wraps alone. Labels to 12 px; the file-scope note set as a sentence instead of tracked capitals; "View in new tab" and "Download" now 44 px targets; gallery arrows larger.
- **Serves:** R8 show where you are; WCAG target size and legibility.

### Footer
- **Change:** adds the licence line (CC BY-NC 4.0, for Anna's original materials), "Email me" and "Back to top", and the year: © 2026 Anna Ready. Both languages. The small cross ornament moves to the top-right, clear of text.
- **Serves:** brief (contact from every page, licence stated, copyright year); R11.

### 404 page
- **Change:** new `web/404.html` in the house style (lime band, outlined 404, English and Korean, Home and Email me). `worker/index.js` now serves it with status 404 for missing pages; missing files (images, PDFs) still return plain "Not found". Three new checks in `scripts/validate-worker.mjs`.
- **Owner to do:** upload `404.html` and publish the rebuilt Worker.

### Motion
- **Change:** outlined numerals fill with their band's ink on hover or focus (220 ms fade; instant under reduced motion). Footer link underlines thicken (150 ms). Header Contact presses like other buttons.
- **Serves:** R6 meaningful transitions; brief "numerals fill".

### Style guide
- **Change:** `docs/overhaul/STYLE_GUIDE.md`, rewritten for the colour-band layout: colours, the band pattern, type, spacing, controls, ornaments, motion, and how to add a project (including the Korean font-subset check).

### Korean wording
- **Change:** three new Korean phrases reworded to avoid syllables missing from the font subset (밝, 맨, 잘): 출처를 표시하면, 위로 가기, 다르게 입력되었을.

Checked at 360–1440 px in both languages: no text under 12 px; every control at least 44 px (the inline licence link is exempt as text in a sentence); nothing cut off. All four validators pass, including the Worker.
