# Pixel props: what to use them for

Pick a prop only when it says something about the line it sits next to. Use 1–3 per shot.
Each sits beside the character or a sticker, never behind the caption.

| Prop | File | Use it when the line is about… |
|---|---|---|
| Old PC set (monitor, tower, keyboard) | `computer` | my UX/software background, "years of designing software", working at the desk |
| Small PC with a tiny PC on screen | `pc_small` | the studio, "I make this for you", a website or app |
| "Prompt…" dialog | `dialog` | asking a question, a CTA ("пишете „преглед“"), Claude/AI, a decision (OK / Cancel) |
| Blue floppy | `floppy` | "save this post", keeping a template, the guide |
| Black floppy | `floppy_black` | the archive, old projects, "before Reels" |
| CD pile | `cds` | lots of content, a backlog, the portfolio, "100 phrases" |
| Cassette | `cassette` | earlier work (Носия, #лайвс), nostalgia, "the old way" |
| Handheld console | `handheld` | small business, something simple and pocket-sized |
| Cartridge | `cartridge` | a plug-in system, a ready-made content plan |
| Joystick | `joystick` | taking control of your profile, "you steer, I do the work" |
| Gamepad / NES pad | `gamepad`, `gamepad_nes` | strategy, "levels", a step-by-step plan, playing with formats |
| Cursor (big / small) | `cursor`, `cursor_small` | click, choose, pointing at a sticker, UX details |
| Hourglass (two frames) | `hourglass`, `hourglass_flipped` | "no time", waiting, starting from zero. Alternate the two every 6 frames for a flip |
| Watch (0:07) | `watch` | posting schedule (Mon/Wed/Fri), deadlines, "takes 7 minutes" |
| Modem | `modem` | getting online, reach, connecting with clients |
| Recycle bin | `trash` | mistakes, "3 грешки", what to delete or stop doing |
| Jar | `jar` | small budget, saving money, tips |
| Soda can, pizza | `can`, `pizza` | late nights, the honest behind-the-scenes, self-irony |
| Dog | `dog` | the friendly sidekick: greetings, sign-offs, comic reactions |
| Sitting puppy | `puppy` | the calmer sidekick: listening, waiting, "aww" moments |
| PC with an alert on screen | `computer_alert` | a problem or warning, "mistakes", a profile that needs fixing |
| Floppies (blue, red, grey, navy) | `floppy_blue`, `floppy_red`, `floppy_grey`, `floppy_navy` | "save this post". Line several up as a set of templates or a series. Red = a warning or a "don't" |
| CD | `cd` | one finished piece, a portfolio case, "on repeat" |
| Game Boy (beige, grey top) | `gameboy`, `gameboy_grey` | small business, a simple, pocket-sized plan |
| Small cursor arrow | `cursor_arrow` | a precise click, pointing at a detail |
| Small hourglass | `hourglass_small` | a quick "wait…", a beat before a reveal |
| Grey cassette | `cassette_grey` | earlier work, the archive |
| Heart | `heart` | likes, a client's love, "what people liked" |
| Key | `key` | the key insight, "the secret", unlocking a result |

Usage: `<Prop name="floppy" x={760} y={420} w={180} at={12} rot={6} />`

## Pop-up windows: quotes and CTAs

All text inside the pop-ups (title, body, button) and the `<Label>` tags ("ЗАПИС №1", "ДА / НЕ") is set in **Press Start 2P**, a pixel font with full
Cyrillic. Captions (`<Words>`) stay in the serif. Pixelify Sans and Tiny5 were tried and rejected: Pixelify has no capital "П" and draws
"в"/"д" like "e"/"a", and Tiny5's "е" is hard to read. The font is wide, so keep pop-up text short.

These are empty pop-ups that hold text. Use `<Popup>`, never `<Prop>`:
- `wide`: a short quote or a one-line question.
- `square`: a quote with a title, or a question.
- `tall`: a CTA or a list of 2–4 short lines.

The optional `title` sits in the blue bar (e.g. "Запис №1"), `text` in the body, `button` on the button
(e.g. "пишете", "преглед", "OK").

```tsx
<Popup variant="wide" x={80} y={500} w={560} title="Запис №1" text="„Още нямам клиент, затова си направих четири.“" button="OK" at={10} />
<Popup variant="tall" x={600} y={900} w={320} text="Пишете „преглед“ в коментар" button="преглед" textSize={40} />
```

## Phone: mockups

`<Phone>` shows any content on its screen (a post, a profile grid, a before/after). The content fills the
screen area exactly:

```tsx
<Phone x={620} y={400} w={380}><Img src={staticFile('mockups/atelier-grid.png')} style={{width: '100%'}} /></Phone>
```

The `PropsTest` composition renders every prop, all three pop-ups and the phone, for a quick visual check.

The second sheet also had a second blue and red floppy, a NES pad and a modem, which repeat existing
props, so they weren't cut again.
