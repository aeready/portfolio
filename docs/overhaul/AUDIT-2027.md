# annaready.kr: 2027 audit and redesign plan (6 Dec 2026)

Method: desktop (1440×900) and phone (390×844) screenshots of the current `main` served locally, plus a read of the code that draws each part. Lenses: web-typography, refactoring-ui, ux-heuristics, hooked-ux, top-design. Screenshots are in `.qa/audit/` (not committed).
Not measured: the live site (it may lag `main`), real-phone frame rate, Korean mode, tablet widths. Scores are my estimates, not tool output.

## 1. Scores

| Lens | Now | Main reason |
|---|---|---|
| top-design (Awwwards rubric) | **6.2 / 10** | Typography 7, composition 6, motion 4.5, colour 7.5, details 6 |
| refactoring-ui (8 checks) | **~7.5** | Hierarchy and colour are strong; spacing is not on one scale (2,088 `!important` stack), section gaps swing from cramped to empty |
| ux-heuristics | **~7** | Project page hides its main content below the fold; duplicated info; hover-only cues |
| web-typography (10 checks) | **~8** | Good faces, measure and sizes; labels at 12 px mono are the weak spot; payload fine |

What is already good and must survive: the two inks plus lime, the textured hero, the condensed caps headings, outlined numerals, tone cycling lime / aubergine / cream, the career timeline with map, the card-to-page morph on phones, reduced-motion support.

## 2. What is wrong (ranked)

**A. Project page buries the work (severity 3, every project, every visit).**
Desktop 1440×900: title band 335 px + "At a glance" about 200 px + "Gallery selection" tabs push the first image to y = 704. The visual is cut in half on the first screen. Below it, the four file-cabinet cards are a 2×2 text bento with unequal heights: "My role" is a 370 px aubergine block holding three lines. "At a glance" repeats facts the cabinet repeats again (Audience, Format, Role appear twice). On phones the order is better (cover first) but the page is still a long scroll to reach the text.

**B. Riso decoration competes with content (severity 2).**
Each project card has a bled-off piece (moon overprint, tape X, target, bullseye, halftone). On card 01 the moon sits across the title ("MEANING" is clipped by it). Heading halftones and crosshairs repeat on Projects, Background and Skills. 24 riso rules in `edition.css`. They now read as noise, not texture.

**C. Skills is a form, not a showpiece (severity 2).**
Three zones (languages, strengths list, 6 outlined tiles) with different visual languages; tile heights uneven (AI tools tile is taller, Adobe tile has empty space); about 100 px of dead space under it; strengths are a bullet list with highlighter marks. It fits one screen, which is good, but nothing in it moves or ranks.

**D. Contact has about 190 px of empty lime above and about 130 px below the content (severity 2).** Heading, tagline and three actions sit on a section roughly 480 px tall. LinkedIn row has its logo floating mid-row.

**E. Motion is thin and flat (severity 2).**
About 20 distinct easing curves, mostly `ease-out`-style, one overshoot curve. Reveals exist (IntersectionObserver, 19 uses) but are plain fades and slides. Scroll-driven CSS and View Transitions are only used for the phone morph. No springs, no shared-element feel on desktop, no state memory ("continue where you left off").

**F. Smaller findings**
- 12 px monospace labels (FORMAT, AUDIENCE, GALLERY SELECTION) are the smallest text on the page; fine for the rule, weak for tired eyes on a phone.
- "Gallery selection" tabs show a thumbnail plus count; good idea, but they are styled as two separate boxes with different fills, so it is unclear which is active at a glance.
- Hover-only lift on career cards: phones get nothing equivalent.
- CSS is 340 KB generated from six stacked sheets; every new effect fights an older override. This is the real cost limiter on "dramatic".
- Hero is strong, but the page after it is static: no sense of arrival between sections (all cuts, no transitions).

## 3. Your five directions: how to do each

### 1. Sub-galleries: visuals first, text on demand
Concept: **stage + dock**.
- Stage: gallery fills the screen under a 56 px bar (back, title, count, language, contact). Title shrinks to one line in the bar; the big colour band becomes a slim 6 px strip in the project's tone. First image visible at y < 100 on every screen.
- Selection ("Book & videos" / "Read chapter 1") becomes one segmented control with a sliding lime indicator, overlaid at the stage's top edge. Active state obvious.
- Description, Audience, Format, Role collapse into a single caption line under the stage and the tabs below. No scroll needed to see the work, the controls and the title together.
- Phone: stage is 100svh minus the bar; swipe between slides; dock sits at the bottom thumb zone.

### 2. Folder tabs, animated and tucked away
Concept: the four cabinet cards (My role, Project brief, Design choices, What it includes) become **four tabs docked on the stage's bottom edge**, like the career cards' tab corners.
- Closed: only four tab labels show (about 44 px tall). Work stays visible.
- Open (tap or key 1–4): the chosen folder springs up as a sheet over the lower 55% of the stage, tab stays attached, other tabs slide aside; the stage image scales down slightly behind it. Esc, swipe down, or tap the stage closes it; the sheet slides back with a short overshoot.
- One panel open at a time; panel text uses the existing copy (EN and KO) at 17–18 px, measure under 65ch; Role and Brief merge their duplicate Audience/Format rows.
- Tab colours reuse the band colours (lime / aubergine / cream / lime); keyboard: arrow keys between tabs, focus visible.
- Desktop optional: tabs on the right edge, vertical, so the bottom control bar stays clear.

### 3. Riso: reduce hard
Proposal:
- **Remove** all pieces from the project cards (moon, tape, target, bullseye, circles) and the heading crosshairs. Keep one halftone patch on the Projects heading and the registration marks on the Contact seam (already a decision).
- Keep the hero artwork and the paper grain. The grain stays the texture; the objects go.
- If something should bleed, let the project cover or a cut-out of the real work do it, not abstract shapes.
- Effect: card 01's title is no longer clipped; about 24 rules and several assets can be deleted from `edition.css`.

### 4. Skills: one screen, much stronger
Concept: **three bands, one screen, about 420 px tall** (down from about 560).
- Left tall card (aubergine): Languages as two proportional bars that fill on scroll: English "native" full, Korean "professional working" about 85%, each with a one-word label. Below it, Strengths as four stacked lime pills that slide in with a stagger.
- Right: the six tools as a **dock**: 3×2 tiles, logos at 72 px in original colours (kept, per your decision), name under each. Description appears on hover, keyboard focus or tap (a card flip or slide-up caption), so tile heights are equal and the grid is calmer.
- Optional cute detail: hovering a tool lights the strengths it supports (Canva → materials design, Hancom → Korean schools).
- Keeps everything on one 1440×900 and one phone screen (phone: languages row, strengths chips row, tools 3×2 with tap captions).

### 5. Contact: tighten
- Section height about 480 px to about 300 px: padding top and bottom to 56 px, heading and tagline left, the three actions as one row of three equal buttons on desktop (stack on phone).
- Email stays hidden until requested; it reveals inline with a spring, copy button gives a tick.
- LinkedIn logo moves to sit next to the label, not mid-row.
- Add a small "Back to top" arrow that rides with scroll instead of a separate footer row.

## 4. The motion system (the part that makes it feel expensive)

One small set of tokens, used everywhere:

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(.16, 1, .3, 1)` | reveals, sheets |
| `--ease-inout` | `cubic-bezier(.87, 0, .13, 1)` | page-level moves |
| `--spring` | CSS `linear(...)` spring, one overshoot | tabs, buttons, toggles, bounce |
| `--dur-1/2/3` | 160 / 320 / 640 ms | micro / panel / scene |
| `--stagger` | 60 ms per item | cards, chips, tiles |

Moves, in order of impact:
1. **Card to page on desktop (View Transitions API)**: the project card's cover grows into the stage; the title slides to the bar. Phones already do a version; desktop gets it too.
2. **Scroll-driven reveals** with `animation-timeline: view()` (no JS, no CSP trouble); keep the existing IntersectionObserver path as a fallback for Safari/Firefox.
3. **Bento cards**: staggered rise on enter, springy lift on hover (desktop) and a press-scale on tap (phones), cover tilts only as far as your ±1.5° rule.
4. **Section transitions**: the lime / aubergine bands slide over each other as you scroll (position sticky with a clip), so the page feels like a deck of sheets rather than a long page.
5. **Magnetic buttons** (desktop only, 6 px pull), designed focus rings in lime on aubergine.
6. **Tab sheets** (direction 2): spring up, content staggers in.
7. **Count-up and bar-fill** in Skills.
8. **Memory** (hooked-ux, light touch): remember the last project and slide in the pane where visitors left; "Next project" card shows a live cover peek. No notifications, no streaks, nothing manipulative: a recruiter's loop is *curious → see proof fast → contact*, so every change shortens that path.

Smooth-scroll libraries (Lenis etc.): **not recommended**. They hijack scroll, add JS weight (the Worker has only 1.5 MiB headroom), and fight Galaxy Chrome's native scrolling. CSS scroll-driven animation gives the same "gliding" feel without taking scroll away.

All of it respects your standing rules: reduced motion stays fully static, no special cursor, nothing tilted beyond ±1.5° on covers, logos stay in their original colours, no loader, EN and KO strings in parallel.

## 5. Typography

Keep: Open Sans Condensed Bold for display, Noto Sans body, 17–18 px body, 62–65 ch measure.
Change: raise the smallest labels from 12 px mono to 13–14 px (sentence-case sans, as you already moved FORMAT/AUDIENCE); use `text-wrap: balance` on all card titles (fixes odd breaks like "MEANING" under decor); fluid `clamp()` for stage title so it never needs two lines in the bar; check the Korean subset after any new string (`scripts/check-korean-font.py`).

## 6. Engineering plan (how, without stacking more overrides)

`CLAUDE.md` already plans a shared token-based stylesheet. Do this as that first step:
1. New `web/motion.css` (tokens plus the motion utilities above) and `web/stage.css` (project-page stage, tabs, dock). Loaded after `site.css`, nothing in them uses `!important`.
2. For each old rule the new layout makes dead, delete it in the source sheet and run `node scripts/lint-source.mjs --update-budget` (the `!important` count must go down, not up).
3. JS: new `web/stage.js` for tabs and the sheet; `project-page.js` loses the cabinet builder it replaces. Rules (which tab, keyboard, swipe) go in `viewer-rules.js` as pure functions with tests in `scripts/test-rules.mjs`.
4. Check each phase with `npm run build && npm run check`, `visual-regression.cjs` for areas that must not change, `audit-sizes.cjs` for tap targets, and real Galaxy and Pixel emulation.
5. Phase output includes the list of files to upload, per `CLAUDE.md`.

## 7. Phases (each shippable alone, order by payoff)

| # | Phase | Payoff | Risk |
|---|---|---|---|
| 1 | Project page: stage + dock + folder tabs (directions 1 and 2) | Highest; fixes the worst problem | Medium: touches the viewer; keep zoom, loupe, spreads, Previous/Next |
| 2 | Remove riso from the bento (direction 3) | High, small | Low |
| 3 | Skills redo (direction 4) | High | Low |
| 4 | Contact tighten (direction 5) | Medium, small | Low |
| 5 | Motion system: tokens, scroll reveals, springs, magnetic buttons | High feel | Low-medium |
| 6 | Desktop card-to-stage View Transition and sheet-over-sheet bands | Signature moment | Medium |

Suggested start: phases 2 and 4 are an afternoon each and visibly change the home page; phase 1 is the big one.

## 8. Decisions I need from you

1. **Riso**: remove everything from the project cards, or keep one tiny piece per section heading?
2. **Tabs**: along the bottom of the stage (my pick) or vertical on the right?
3. **Standing decisions this touches**: riso objects, bento layout (desktop keeps it?), and project-page layout were all "owner approved". Please confirm this reverses them, so `OWNER_DECISIONS.md` gets updated.
4. **Desktop View Transition** (card grows into the stage): yes or skip?
5. **Start with** phase 1, or the quick wins (2 and 4) first?
