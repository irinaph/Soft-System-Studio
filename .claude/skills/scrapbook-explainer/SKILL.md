---
name: scrapbook-explainer
description: Make short vertical explainer videos (Reels/TikTok/Shorts, 9:16) in a cozy "scrapbook stop-motion" style - cut-out character with a big head, patterned-paper backgrounds, retro app-window cards, pixel-art props, and word-by-word serif captions on yellow highlighter. Use when the user asks for a reel, short, tutorial video, how-to clip, or "stop-motion me" video in this style, or wants storyboards, Remotion code, or assets for one.
---

# Scrapbook explainer (vertical video style)

A 45–75 s vertical how-to video that feels hand-assembled: everything looks like paper, stickers and
little desktop windows laid on a desk, while a cut-out version of the creator pops in and talks.
Reference frames: `references/reference-frames-1.jpg`, `references/reference-frames-2.jpg`
(open them before designing anything). Exact tokens and component specs: `references/style-tokens.md`.

**For Soft System Studio (@softsystemsocial) videos, read `videos/BRAND.md` first.** It is the agreed brand book and
overrides the palette, fonts, backgrounds, windows and tone described below, which come from the reference video.

## The look in one paragraph

Flat, warm, slightly retro. Backgrounds are paper textures (graph paper, lavender with starbursts,
olive pinstripes, kraft-brown with dots, plaid tablecloth). On top sit cream "app windows" with a
dark plum outline and a hard offset shadow, pixel-art props joined by dotted lines, and photo
cut-outs of the creator's head. A big-headed "stop-motion me" (real face cutout on a full-body
outfit) is the host. Nothing is glossy, gradient-y or 3D, and nothing uses glassmorphism.

## Video structure (keep this rhythm)

1. **Hook, 0–5 s.** Show the finished result first: the character on a desktop scene (a macOS-like
   wallpaper and dock), with an editor selection box and a small pill label naming the pose
   ("stand & wave", "go for a walk", "sit & work"). Arrow buttons either side cycle through poses
   on each caption beat.
2. **Numbered chapters.** Each chapter opens on a **title card**: a lavender background with
   scattered darker starbursts, a huge yellow numeral with a dark outline, and the chapter name in
   the caption serif ("1 the setup", "2 the character", ...). Hold it for about 1 s.
3. **Steps inside a chapter**, one idea per shot, about 1.5–3 s each:
   - Tool and concept diagrams: pixel-art icons (a mascot, a printer, an app icon) joined by
     **dotted connector lines**, with sparkle stars around whatever is "magic". The dashed-box
     numeral "2" marks a slot for something to come.
   - **App windows**: an install checklist with progress bars and "✓ done", a chat window whose
     prompt types in, a browser of reference images, a Finder-like folder of generated assets.
     The creator's head cutout peeks over the window's top edge.
   - **Asset reveals**: a grid sheet of generated pieces on a mint panel, then a cut line with
     scissors that separates them.
   - **Assembly**: the head and body appear separately on graph paper, then snap together.
4. **Payoff.** The character performs on a lavender wall over a plaid floor, with a few quick
   pose/expression swaps (wink, kiss, wave) and a selection box resizing the head ("I like making
   the head a little bigger").
5. **CTA end card.** Kraft-brown dotted paper with a lavender illustrated typewriter. A cream page
   comes out of it, titled "HOW-TO GUIDE" in mono with "WHAT YOU NEED" bullets, and the creator's
   head peeks from a corner. The caption invites a comment for the one-page guide. It then fades to
   a dark overlay with the IG logo and handle.

Cut hard between shots. The pace comes from many short, flat scenes, not from camera moves.

## Captions (the signature element)

- One line, centred, at about 75% of the frame height (the lower third, clear of the UI chrome).
- Words **accumulate** in time with the voiceover ("so" → "so a bunch" → "so a bunch of"). Clear the
  line at a phrase boundary, usually every 2–4 words.
- Set in a condensed, high-contrast serif in dark brown, on a soft **yellow highlighter** behind the
  text with a thin dark outline. See the tokens file.
- Lowercase is fine and so is natural punctuation. Never all caps. No emoji in captions.

## Motion language

- **Stop-motion feel.** Animate the character at 8–12 fps (hold each drawing for 2–3 frames at
  30 fps) and swap whole poses or expressions rather than tweening limbs.
- UI elements **pop in**: scale 0.9→1 with a small overshoot in about 6 frames, or slide up 20 px.
  Typing appears character by character. Progress bars fill one after another.
- Dotted connectors draw on from start to end. Sparkles twinkle (scale and opacity), a few per shot.
- Cursor arrows (macOS style) move, click and drag things. They make the video feel like a real
  screen recording even when it isn't one.
- No zooms, whip pans or 3D transitions.

## Building it

Default to **Remotion** (React to MP4) at 1080×1920, 30 fps. Make one `<Sequence>` per shot and
shared components: `PaperBg`, `ChapterCard`, `RetroWindow`, `Caption`, `Cutout`, `Sparkles`,
`DottedPath`. Drive captions from a word-timing array (`{word, startFrame}`), taken from the
voiceover transcript or estimated at about 2.5 words/s.

For the "stop-motion me" assets, follow the reel's workflow and use the user's own photos only:
1. Face sheet: ask an image model for one sheet of 6 cutout heads of the same person (neutral,
   shocked, big smile, smirk, confused, half-lidded), on a plain light-green background with crisp
   edges. Cut it into individual transparent PNGs.
2. Body sheet: from an outfit reference, generate a sheet of headless bodies in several poses, then
   cut those out the same way.
3. Composite the head about 1.3–1.5× real scale onto the body. The oversized head is the charm.
4. **Seat the head low.** The chin must land on the collarbone and hide the neck stump completely.
   A head that floats above the neck, with a gap or a visible neck edge, is the most common defect.
   In `videos/src/kit.tsx`, the chin overlaps the neck by about 26% of the head's height. Before any
   full render, render the `NeckTest` composition (every pose at once) and check there's no gap.

Only ever make a character from the user's own face, or from a person who has consented. Never
make one of someone else.

## Doing the work

1. Ask for anything missing: the topic, the voiceover script (or write one for them in a casual,
   first-person, "no gatekeeping" tone), the handle, and their photos and outfit.
2. Write a **shot list** first: a table with shot #, duration, background, elements, caption words
   and motion. Get approval, then build.
3. Keep to the palette and backgrounds in `references/style-tokens.md`. Each chapter gets its own
   background so the chapters read as distinct.
4. Render a few stills (Remotion `still`, or Playwright on a preview) and compare them with the
   reference frames before rendering the full video.

## Don'ts

- Don't copy the original creator's own character, mascot art, handle or end card wording. Recreate
  the *style* with the user's own assets.
- No gradients, drop-shadow blur, neon, stock-UI kits or sans-serif captions.
- Keep the background from being busy behind captions; the highlighter has to sit on calm paper.
