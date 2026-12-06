# Mobile audit, 6 Dec 2026 (phones, Galaxy / Chrome)

Sources: the owner's 15 phone screenshots of annaready.kr, Pixel 7 and Galaxy S9+ renders of `main`, and the unslop checklist (polish mode).
Owner answers (6 Dec): do **everything, including the motion round**; project cards **cycle lime → aubergine → cream as written**; unslop direction **yes, but keep the lime chips and badges**.

Status: `[ ]` open · `[x]` done · `[~]` partly done or needs the owner's eye. Scope is phones (≤1000 px) unless noted.

## A. Bugs

- [x] A1. Strengths highlighter stops before the word ends ("Materials desi|gn", "Market resea|rch"). Seen after 3 s on a Pixel 7 too. Lime must cover the whole word.
- [x] A2. "Expected 2028" chip has no left padding; "Honors in the Major · 2018" does. Match them.
- [x] A3. The lime arrow on the project dock covers the third tab's name ("3 DESIG…"). Move it off the label.
- [x] A4. Bottom-sheet text runs under the dock ("FORMAT" cut off). Add bottom padding as tall as the dock.
- [x] A5. (Not a bug: the page was scrolled a little.) Project title strip is clipped at the top by the header rule ("OFFICE SURVIVAL GUIDE", "KOREAN" lost). Show the whole title.
- [x] A6. Contact has two stacked purple rules at its top (header rule + a thick bar). Keep one.
- [x] A7. Career swipe row shows sliced letters of the next card ("TI", "Gy", "GI", "경"). Peek the colour edge only and add dots / "1 of 4".
- [x] A8. Background map labels collide: SEOUL on the coast, the route through PYEONGCHANG, SUWON (HOME!) on the islands, GANGNEUNG off the edge; south coast faded.

## B. Inconsistencies

- [x] B9. Project cards use two layouts (ink/lime: title above image; cream: image first). One order for all: image, number, label, title, blurb, facts, View.
- [x] B10. Card colours are ink, cream, cream, cream, lime in the code; the decision says lime → aubergine → cream by position. **Owner: cycle as written.**
- [x] B11. Three View button styles (cream with lime outline, solid purple, lime on purple). One style per card colour.
- [x] B12. Number and label sit side by side on dark cards, stacked on cream ones. Same everywhere.
- [x] B13. Sheet labels (PROJECT DETAILS, AUDIENCE, CONTEXT, FORMAT) are tracked mono caps; the 6 Dec decision moved Format/Audience to sans sentence case.
- [x] B14. (Kept: rounded tabs and sheets are already used on desktop since 7 Dec.) Bottom sheet has rounded top corners; the design rules say square corners.
- [x] B15. Tool logos vary in size (Canva/Adobe small, Google G / AI sparkle big). One logo box height.
- [x] B16. LinkedIn logo floats mid-row, away from its label and arrow. Put it right after "LINKEDIN".
- [x] B17. "한국어 가능" sits tight under the Contact paragraph. Give it room.

## C. Pacing (home is about 11 phone screens)

- [x] C18. No button on the first screen; the bio is six lines. Shorten the phone bio so Explore work / My background show sooner. (Copy is not edited: the bio is clamped on phones, full text kept.)
- [x] C19. Dead gaps: about 250 px before PROJECTS, about 180 px under LinkedIn. Halve both; put section gaps on one scale.
- [x] C20. Portrait covers (USA Camp, Korean Office) sit in a wide cream frame with empty bands. Fit the frame to the cover.
- [x] C21. Body line height about 1.7 at 18 px stretches every paragraph. About 1.55 on phones (Korean stays 1.6 or more).

## D. Motion and "high end" (owner: do it)

- [x] D22. Stacking project cards: each card sticks under the header and the next slides over it; the one underneath shrinks slightly and dims.
- [ ] D23. Hero reacts to scroll (collage slower than the page). *Unslop says no parallax; the owner's 7 Dec "motion and fun" decision wins.*
- [x] D24. Scroll progress: a thin lime bar under the header that fills as you scroll.
- [x] D25. Career carousel: snap per card, dots, pin bounce when its card arrives.
- [ ] D26. Skills tools as a compact grid; tap shows the description (as on desktop).
- [x] D27. Whole project card tappable, with a press-down spring.
- [ ] D28. Project page: swipeable gallery with a peek, counter tween, sheet snaps half/full, 44 px close target.
- [x] D29. A short vibration (Android) when a sheet or tab opens. Optional, easy to remove.

## E. Tactile, bouncy, print-shop motion (owner, 6 Dec: "bouncy and tactile and unique, not just unfade")

Theme: things behave like paper, ink and stamps on a teacher's desk. At rest nothing is tilted (decision); tilts only happen mid-motion and settle to 0.

- [x] E1. Rubber-stamp press: every button, chip and card squashes on touch (scale about .95, a hair wider than tall) and springs back with one overshoot.
- [x] E2. Cards dealt onto the desk: project cards arrive from below with a small turn that springs flat, instead of fading up.
- [x] E3. Stamped badges: NOW and IN PROGRESS thump down (big and faint → normal with a squash) when they scroll in.
- [x] E4. Headings pressed in letter by letter: section titles (PROJECTS, PROFESSIONAL BACKGROUND, EDUCATION, SKILLS, CONTACT ME) rise one letter at a time with a spring.
- [ ] E5. Odometer numbers: the 01–05 card numbers roll up to their value as the card arrives.
- [x] E6. Pins drop with a bounce when the map comes in; the pin of the card in view hops (D25).
- [x] E7. Tool tiles flip like a flashcard on tap to show the description, then flip back.
- [x] E8. A tiny vibration (Android) on the primary taps: View, a dock tab, Email me.
- [x] E9. Tap the ANNA READY bar: it jiggles out of register (lime and ink ghosts wobble and settle).
- [ ] E10. Long-press a project cover: it lifts and grows a little (peek), release to drop it back.
- [ ] E11. The menu drops down like a pulled blind with a bounce, items following one after another.

## G. Sub-galleries on the project page (owner, 6 Dec: "still kind of a mess")

- [x] G1. Gallery chips repeated a thumbnail, wrapped to two lines, and the count ran into the name ("PRESENTATION32"). Phones: no thumbnail, name and count side by side with space.
- [ ] G2. Dead space under landscape slides on taller phones (stage height fixed for portrait pages).
- [x] G3. Control row had three box sizes ("All pages" 52 px, arrows 44 px, offset). All 52 px on one centre line.
- [ ] G4. Swipe the work left/right with the next page peeking (D28); counter rolls (E5).
- [x] G5. (Kept: mono stays for small index labels per the decision; the sheet labels were fixed in B13.) "PROJECT FILES" and the "PDF · 32 SLIDES · 5.8 MB" chip are spaced-out mono caps: same fix as B13 (sentence case).

## F. Editorial, riso-print chic, not flat (owner, 6 Dec: "how do we make it more cohesive and editorial riso chic")

**Needs the owner's yes:** on 7 Dec the owner called the riso pieces "too much" and removed them from the cards, Skills and Contact. These ideas get the print feel from **layout and type** (how a zine is set), not from more stickers.

- [ ] F1. Issue furniture: every section opens like a magazine spread with a small running head ("No. 02 · Projects", "No. 03 · Background"), a folio number and a hairline. One system, used everywhere, so the site reads as one publication.
- [ ] F2. Two-ink misregistration on big headings: the condensed caps get a faint lime ghost 2–3 px off (as the hero name already has), which settles into register as the heading arrives.
- [ ] F3. Overprint where the inks meet: where lime sits on aubergine (chips, View on dark cards, NOW) use a multiply-style darker overlap edge, like real riso layers.
- [ ] F4. Halftone only on photographs (the hero collage already), never on UI.
- [ ] F5. Pull quotes: one line per project ("Good materials get better with use." on Home) set big in the condensed face between sections, with a lime highlighter swipe.
- [ ] F6. Captions like a magazine: each project cover gets a tiny caption line ("Fig. 1 — Training deck, 32 slides").
- [ ] F7. A grid you can feel: text starts on the same left line everywhere; numbers, labels and rules hang in a narrow margin column on phones.
- [ ] F8. Paper you can feel: one consistent paper stock (the cream grain) with sections that look like separate sheets (slight shadow at the bottom edge when the next one slides over, see D22).

## H. "Vogue editorial, modern chic: something is missing" (owner, 6 Dec)

What fashion magazines do that this site doesn't yet, in order of impact:

- [ ] H1. **A third voice (needs the owner's yes: new font).** Vogue's look is the clash of a high-contrast serif (Didone: thin hairlines, fat stems, a real italic) against a heavy sans. The site has two sans faces, which is why it reads "nice poster" rather than "magazine". Proposal: one free Didone-style serif (for example Playfair Display or Bodoni Moda, Google Fonts, OFL) used **only** for one or two words per section, in italic: cover lines ("Reading for *Meaning*"), the tagline, pull quotes, the "No. 02" issue marks. Korean keeps Noto Sans KR (a Korean serif such as Noto Serif KR could come later).
- [ ] H2. Extreme scale contrast: one word per screen set huge (PROJECTS at full width, about 30vw), everything else small and quiet. Right now most text sits in the same middle sizes.
- [ ] H3. Cover lines: the hero reads like a magazine cover (masthead ANNA READY, issue line "Issue 01 · December 2026 · Suwon", two or three cover lines pointing into the page).
- [ ] H4. Air: fewer things per screen, bigger margins around the big moments, small type set in narrow columns (40–46ch).
- [ ] H5. Captions and credits: tiny italic captions under the work ("Fig. 3 — USA Camp workbook, 12 periods"), like photo credits.
- [ ] H6. Full-bleed moments: one cover per project runs edge to edge on phones (no card padding), with the text card overlapping it.

## I. "Make it look like a $100,000 site" + 2027 trends (owner, 6 Dec)

Finding: the built `site.css` has 183 font sizes, 41 letter-spacings, 19 radii, 9 easing curves, 25 durations and 33 hex colours. A studio system uses about a tenth of that. That spread, not a missing effect, is what reads as "not expensive".

Order of work (S = small, M = medium, L = large):
- [ ] I1. One type scale (~8 steps) as tokens (L; best done in the planned hub token sheet).
- [ ] I2. One giant word per screen (hero name, section openers, project title), everything else quiet (M; = H2).
- [ ] I3. Tracking by size: big caps about -0.02em, small mono labels about +0.08em; 41 values down to 4 (S).
- [ ] I4. One radius, two easings (a strong ease-out plus the spring), three durations (M).
- [ ] I5. Spring only on tap feedback and transforms, never on opacity (S).
- [ ] I6. The cover grows into the project page on tap: shared-element view transition, no JS (M).
- [ ] I7. Opening sequence: paper and type first, then meta, then image; nothing shifts (M).
- [ ] I8. Image crops art-directed: a focal point per project and a fixed set of ratios (M).
- [ ] I9. Project page alternates full-bleed and framed spreads with a pull quote (M; = H6, F5).
- [ ] I10. Lime is scarce: about 70 cream / 25 aubergine / 5 lime, one lime thing per screen (S; reopens U1, so ask first).
- [ ] I11. A visible grid: fixed outer margins, everything hangs from the same column lines (M; = F7).
- [ ] I12. Micro-typography: curly quotes, real dashes, no widows, plus a validator rule (S).
- [ ] I13. Korean set on its own rules: leading about 1.75, no tracking (S).
- [ ] I14. One branded focus ring instead of 70+ rules (S).
- [ ] I15. A share card per project, an on-brand 404 and favicon (M).
- [ ] I16. Phone basics: `dvh`, safe areas, 44 px targets, thumb-reachable nav (S).
- [ ] I17. Editor's voice: numbered sections, a one-line standfirst per project (M; owner copy).

2027 trends that fit: oversized and kinetic type as the hero, "human-made" texture against AI-smooth sites, controlled maximalism (one bold element per calm page), and native view transitions and scroll-driven CSS. Trends that don't fit: 3D/WebGL heroes, custom cursors, voice and AR.

## Unslop additions (polish mode)

- [x] U1. Lime is on many small things. **Owner: keep the chips and badges.** No change beyond A1/A2.
- [x] U2. Signature: the lime highlighter swipe. Fix it (A1, A2) and keep it.
- [x] U3. Credentials row ("SUWON, SOUTH KOREA / F-6 VISA / ENGLISH & 한국어") is heading-sized condensed caps. Bring it down to label size.
- [x] U4. Spaced-out caps in the sheet = B13.
- [x] U5. Images that don't blend = C20.
- [x] U6. Korean: confirm `word-break: keep-all` and line height about 1.6 in Korean mode.

Not applied, on purpose (owner decisions win over unslop): lowercase headings and buttons, medium weights, rounded corners, removing springs/parallax/grain, removing "SUWON (HOME!)" and "The end!".

## Open questions for the owner

- A small "Email" pill in the header after scrolling past the hero ("Email me is the one primary action on every screen" vs "no sticky bar on phones")?
- Not checked yet: Korean version, landscape, other project pages, real Galaxy after upload.

## Done in this round, not listed above
- Research picks R1–R10 (springs, press, sticky pile, landing cards, stamped numbers, misregistration, stamped badges, ink roller, career focus, flashcard tiles): see `phone.css` "Motion, phones".

## Still open
D23 (hero parallax), D26 (tools as a compact grid), D28 (gallery swipe peek, sheet snap), E5 (odometer numbers), E10 (long-press peek), E11 (menu blind), G2, F1–F8 and H1–H6 (need the owner's yes for the serif), Korean and real-phone checks.
