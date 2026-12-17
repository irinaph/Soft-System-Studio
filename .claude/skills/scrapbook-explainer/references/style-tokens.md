# Style tokens: scrapbook explainer

Hex values were sampled from the reference video frames and then rounded. The fonts are
the closest free matches; the original typeface was not identified.

## Palette

| Token | Hex | Use |
|---|---|---|
| `paper` | `#F8F2E2` | graph-paper base, window bodies |
| `grid` | `#9DB4D6` (≈35% opacity) | graph-paper lines, about 40 px cells |
| `lavender` | `#B2A4C5` | chapter cards, payoff wall |
| `lavender-deep` | `#7E6C9E` | starbursts on lavender |
| `lavender-light` | `#D4C7DF` | stripes on the olive background, progress-bar fill |
| `olive` | `#A89A1E` | pinstripe background |
| `kraft` | `#B89584` | end card background (with darker dots) |
| `plum-ink` | `#3A2432` | window outlines, hard shadows, caption outline |
| `caption-ink` | `#3B2A1A` | caption text |
| `highlight` | `#FCE178` | caption highlighter, chapter numerals |
| `mint` | `#BFE3B0` | asset sheet panels |
| `tomato` | `#E0674A` | pixel mascot and accents (sparingly) |
| `sparkle` | `#F5C542` | sparkle stars |

Plaid floor: cream base with crossed bands of mustard, rust, lavender and sage, each about 12 px.

## Backgrounds (one per chapter)

- **Graph paper**: `paper` plus a 1 px `grid` line every 40 px. This is the workhorse.
- **Lavender stars**: `lavender` with 6–10 eight-point starbursts in `lavender-deep`, 60–160 px,
  randomly rotated.
- **Olive pinstripe**: `olive` with slightly wavy vertical `lavender-light` lines, 3 px wide, every
  about 36 px. Draw them as an SVG path with ±2 px wobble so they look hand-drawn.
- **Lavender pinstripe**: the same, with the colours swapped (lavender base, cream lines).
- **Kraft dots**: `kraft` with a 3 px darker dot grid every 24 px.
- **Desktop**: a soft sky-and-green-hill wallpaper, a macOS-like dock, and a couple of file icons.
  Use this for the hook only.

## Typography

- **Captions**: a condensed display serif such as *Instrument Serif* or *DM Serif Display*, about
  64 px at 1080w, colour `caption-ink`. Behind it, a highlighter in `highlight` (padding 2px 10px,
  radius 6px, slightly uneven, rotated about 0.5°) with a 2 px `plum-ink` text stroke or outline.
- **Chapter numerals**: the same serif at about 260 px, `highlight` fill, 6 px `plum-ink` stroke.
- **UI / window text**: a monospace such as *JetBrains Mono* or *IBM Plex Mono*, 22–28 px,
  `plum-ink`.
- **Guide page**: mono, uppercase headings ("HOW-TO GUIDE", "WHAT YOU NEED") and lowercase body.

## Components

**RetroWindow**
- Fill `paper`, 3 px `plum-ink` border, radius 10, and a **hard** shadow `6px 6px 0 plum-ink` (no
  blur).
- Title bar 44 px, with a 2 px bottom border in `plum-ink`. On the left, three traffic-light circles
  drawn as outlined rings, then a mono title ("install", "Face sheet for stop motion").
- Progress row: a label, then a bar (2 px outline, `lavender-light` fill), then "✓ done".

**Cutout**
- A transparent PNG of a head or body with a 4–6 px white sticker edge.
- When selected: a thin 1.5 px dark rectangle with small square handles at the corners and edge
  midpoints, like an editor selection.

**Pose pill**
- A small mono label ("stand & wave") in a white rounded rect with a 2 px `plum-ink` border,
  placed over the character's waist.

**Pixel props**
- 16–32 px pixel art scaled up with `image-rendering: pixelated`.
- Connect them with dotted lines (4 px dots, 10 px gap). One segment can be multicolour to show
  data flowing.

**Sparkles**
- Four-point stars in `sparkle`. Run 3–6 per shot on a staggered loop of scale 0.6→1→0.6 over
  about 20 frames.

**Typewriter end card**
- An outline-style illustrated typewriter with a lavender body and cream keys, and a cream page that
  scrolls up out of it with guide text.

## Timing defaults (30 fps)

- Pop-in: 6 frames, easing `cubic-bezier(.34,1.56,.64,1)`.
- Character pose hold: 3 frames per drawing. Expression swap on each caption beat.
- Chapter card: 30–36 frames.
- Typing: about 2 characters per frame.
- Caption word appears at its voiceover onset; the line clears after 2–4 words or a comma.
