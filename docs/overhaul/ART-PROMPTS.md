# Art prompt pack for the Gemini app (6 Dec 2026)

For the 2027 project-page stage and the quieter riso layer. You paste these into the Gemini app (Pro, image generation), save the results in `art-inbox/` (ignored by Git), and tell Claude. Claude then snaps each piece to the two inks, makes the paper transparent, shrinks it and wires it in.

## How to use
1. Start a new chat per piece, or keep one chat and say "same style, new piece".
2. Paste the **Shared style** block, then one **piece** prompt below. Generate 3–4 variants and keep the best.
3. Save as PNG, one piece per file, named exactly as the piece's file name (for example `01-tape-strip.png`).
4. If the model adds text, shadows, a background scene or a third colour, regenerate: the processing step fixes colour and background, not drawing.
5. Privacy: these prompts contain only art directions. Don't add your name, contact details or project content.

## Shared style (paste first, every time)
```
Riso-print (risograph) ornament for a website. Flat two-ink print on plain
white paper: ink 1 is deep aubergine purple (#492B51), ink 2 is acid lime
(#D6DF66). Overprint areas where the two inks overlap look darker (multiply).
Slightly grainy ink, imperfect registration, hand-cut paper edges, fine
details only. NO text, NO letters, NO numbers, NO gradients, NO drop shadows,
NO 3D, NO tilted perspective, NO extra colours, NO background scene. The piece
is centred on a pure white background with generous empty margin. Square
image, 2048 x 2048.
```

## Pieces
Placement notes tell Claude where each goes; you can ignore them.

| File | Where | Prompt (paste after the shared style) |
|---|---|---|
| `01-tape-strip.png` | Folder tab ends, sheet corners | A single strip of semi-transparent lime washi tape, horizontal, torn zig-zag ends, faint paper fibres, no pattern. |
| `02-tape-strip-purple.png` | Same, alt colour | The same strip of washi tape in aubergine purple with a fine dotted halftone texture. |
| `03-torn-edge.png` | Top edge of the opening folder sheet | A long horizontal strip of torn paper edge, ragged on the top side and straight on the bottom, filled solid aubergine purple with grain. Wide and thin (about 2048 x 400 inside the square). |
| `04-halftone-fade-purple.png` | Section seams, stage backdrop corner | A square block of aubergine halftone dots fading from large dots at the bottom-left to nothing at the top-right, even dot grid at 45 degrees. |
| `05-halftone-fade-lime.png` | Lime band seams | The same halftone fade but in lime dots. |
| `06-overprint-circles.png` | Contact seam, one per page at most | Two overlapping circles, one purple, one lime, ink overlap darker, edges slightly rough, one circle has a fine hatched texture. Small, simple. |
| `07-registration-marks.png` | Contact seam, stage corners | A set of four small crosshair registration marks in aubergine (circle with cross), laid out in a loose 2 x 2 grid with wide gaps. |
| `08-hand-arrow.png` | Next / previous, "swipe" hints | One hand-drawn arrow pointing right, thick marker stroke in aubergine, slightly wobbly, with a small lime dot at the tail. |
| `09-marker-underline.png` | Under headings and active tabs | One thick lime highlighter swipe, horizontal, rough ends, streaky ink. Wide and thin (about 2048 x 300). |
| `10-cutout-blobs.png` | Stage corners, empty states | Five simple hand-cut paper shapes (a circle, a leaf, a half-moon, a pill, a star), alternating lime and aubergine, no outlines, loosely spaced. |
| `11-stamp-ring.png` | "The end" state in galleries | A circular rubber-stamp ring in aubergine: a thick ring with a ring of short dashes inside and a lime filled circle in the middle. No letters. |
| `12-bookmark-ribbon.png` | Tab ribbon markers | A vertical ribbon bookmark with a notched swallow-tail bottom, lime with a thin aubergine stitched line along both sides. |
| `13-grain-tile.png` | Stage backdrop texture | A seamless tile of fine aubergine halftone speckle on white, even density, no focal point, must tile without visible seams. |
| `14-star-burst.png` | Small accent on active tab | A small eight-point star burst in lime with a purple offset overprint copy behind it, rough edges. |

## What Claude does with the files (so you don't have to)
- Snaps every pixel to paper / `#492B51` / `#D6DF66` (or their overprint), removes the white paper, trims, saves a transparent WebP (small pieces as SVG where the shape allows).
- Output goes to `web/assets/riso/` with a hashed name, like the existing pieces; each piece is recorded as "AI-assisted, supplied by the owner" in the assets notes.
- Keeps each piece under about 30 KB so the Worker size headroom (1.5 MiB) is safe.
- Placement follows the audit: stage, tabs, section seams and Contact; none on the project cards.

## If a piece keeps coming out wrong
- Too busy: add "minimal, 3 to 5 elements only".
- Wrong colours: say "exactly two flat spot colours, nothing else".
- Text appears: say "absolutely no letters or numbers anywhere".
- Not seamless (13): regenerate, or ask Claude to blend the edges.
