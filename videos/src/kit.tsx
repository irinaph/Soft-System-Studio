// "SSS · дневник" kit: paper, ink, pink, mint/turquoise and a rosy terracotta (no orange).
import React from 'react';
import {AbsoluteFill, Img, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont as loadSerif} from '@remotion/google-fonts/PlayfairDisplay';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {loadFont as loadHand} from '@remotion/google-fonts/Caveat';
import {loadFont as loadPixel} from '@remotion/google-fonts/PressStart2P';

const serif = loadSerif('normal', {weights: ['700'], subsets: ['latin', 'cyrillic']}).fontFamily;
const mono = loadMono('normal', {weights: ['700'], subsets: ['latin', 'cyrillic']}).fontFamily;
export const serif_ = serif;
/** Pixel font for anything inside the retro UI (pop-ups, buttons, titles). Has Cyrillic. */
export const pixel = loadPixel('normal', {weights: ['400'], subsets: ['latin', 'cyrillic', 'cyrillic-ext']}).fontFamily;
export const mono_ = mono;
const hand = loadHand('normal', {weights: ['600'], subsets: ['latin', 'cyrillic']}).fontFamily;

export const C = {
  paper: '#FBF3EE',
  ink: '#2A2024',
  terra: '#B04E45', // rosy clay terracotta, kept away from orange
  terraLight: '#F2B5C4', // = pink: caption outline
  pink: '#F2B5C4',
  pinkDeep: '#E2879D',
  mint: '#BDE5D7',
  petrol: '#2F8C86', // turquoise: notes, selection, arrows
  petrolLight: '#BDE5D7', // = mint
};

/** Pop-in: 0→1 with a small overshoot, starting at `at` frames. */
export const usePop = (at = 0) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - at, fps, config: {damping: 11, stiffness: 180, mass: 0.6}});
};

/** Stop-motion "boil": a tiny jitter that changes every 3 frames. */
export const useBoil = (seed: string, amp = 3) => {
  const step = Math.floor(useCurrentFrame() / 3);
  return {
    x: (random(`${seed}x${step}`) - 0.5) * amp,
    y: (random(`${seed}y${step}`) - 0.5) * amp,
    r: (random(`${seed}r${step}`) - 0.5) * amp * 0.4,
  };
};

// ---------- Backgrounds ----------
export const DotPaper: React.FC = () => (
  <AbsoluteFill style={{background: C.paper, backgroundImage: `radial-gradient(${C.ink}33 2.4px, transparent 2.6px)`, backgroundSize: '34px 34px'}} />
);

export const Notebook: React.FC = () => (
  <AbsoluteFill
    style={{
      background: C.paper,
      backgroundImage: `linear-gradient(${C.petrol}40 2px, transparent 2px), linear-gradient(90deg, ${C.petrol}40 2px, transparent 2px)`,
      backgroundSize: '48px 48px',
    }}
  >
    <div style={{position: 'absolute', left: 120, top: 0, bottom: 0, width: 3, background: C.terra, opacity: 0.6}} />
  </AbsoluteFill>
);

export const TerraPattern: React.FC = () => (
  <AbsoluteFill
    style={{
      background: C.terra,
      backgroundImage: `repeating-linear-gradient(0deg, ${C.terraLight}55 0 36px, transparent 36px 72px), repeating-linear-gradient(90deg, ${C.terraLight}55 0 36px, transparent 36px 72px)`,
    }}
  />
);

export const WavyStripes: React.FC<{bg?: string; line?: string}> = ({bg = C.petrolLight, line = C.paper}) => {
  const paths = [];
  for (let x = -40; x < 1120; x += 46) {
    let d = `M ${x} -20`;
    for (let y = 0; y <= 1960; y += 60) d += ` Q ${x + (y % 120 === 0 ? 7 : -7)} ${y + 30} ${x} ${y + 60}`;
    paths.push(<path key={x} d={d} stroke={line} strokeWidth={5} fill="none" strokeLinecap="round" />);
  }
  return (
    <AbsoluteFill style={{background: bg}}>
      <svg width={1080} height={1920}>{paths}</svg>
    </AbsoluteFill>
  );
};

// ---------- Type ----------
/** Word sticker: ink serif with a light terracotta outline. 1–3 words per shot. */
export const Words: React.FC<{text: string; at?: number; y?: number; size?: number}> = ({text, at = 0, y = 1440, size = 96}) => {
  const p = usePop(at);
  const base: React.CSSProperties = {position: 'absolute', inset: 0, fontFamily: serif, fontSize: size, lineHeight: 1.1, textAlign: 'center'};
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y, transform: `scale(${0.85 + 0.15 * p}) rotate(-1.5deg)`, opacity: Math.min(1, p * 1.5)}}>
      <div style={{...base, position: 'relative', color: 'transparent', WebkitTextStroke: `22px ${C.terraLight}`}}>{text}</div>
      <div style={{...base, color: C.ink}}>{text}</div>
    </div>
  );
};

/** Pixel-font uppercase label with a hard black shadow: "ЗАПИС №1", "ДА / НЕ". */
export const Label: React.FC<{text: string; x: number; y: number; at?: number; size?: number; rot?: number}> = ({text, x, y, at = 0, size = 44, rot = -3}) => {
  const p = usePop(at);
  return (
    <div
      style={{
        position: 'absolute', left: x, top: y, fontFamily: pixel, fontSize: size * 0.68, lineHeight: 1.4, letterSpacing: 1, textTransform: 'uppercase',
        color: C.ink, background: C.paper, border: `4px solid ${C.ink}`, boxShadow: `8px 8px 0 ${C.ink}`, padding: '10px 22px',
        transform: `scale(${p}) rotate(${rot}deg)`, transformOrigin: 'left center',
      }}
    >
      {text}
    </div>
  );
};

export const Note: React.FC<{text: string; x: number; y: number; at?: number; size?: number; rot?: number; paper?: boolean}> = ({text, x, y, at = 0, size = 64, rot = -4, paper}) => {
  const p = usePop(at);
  // paper: a torn paper slip behind the note so it reads on a busy wallpaper
  const slip = paper ? {background: C.paper, padding: `${size * 0.1}px ${size * 0.3}px`, boxShadow: `4px 5px 0 ${C.ink}22`, fontWeight: 700} : {};
  return (
    <div style={{position: 'absolute', left: x, top: y, fontFamily: hand, fontSize: size, color: C.petrol, transform: `rotate(${rot}deg)`, opacity: p, whiteSpace: 'pre', ...slip}}>{text}</div>
  );
};

// ---------- Character ----------
// Pieces cut from the generated face and body sheets (public/private, not committed).
export type Face = 'neutral' | 'smile' | 'sideeye' | 'surprised' | 'hmm' | 'wink';
export type Pose = 'stand' | 'stand2' | 'crossed' | 'shrug' | 'shrug2' | 'point' | 'laptop' | 'wave' | 'outfit';
const FACE = {w: 560, h: 768};
// Hairstyles cut from the hair sheet, laid over each expression (public/private/face_<face>_<hair>.png).
// The files are the 560×768 face box plus padding for buns, ponytails and braids.
export type Hair = 'braids' | 'bun' | 'ponytail' | 'down' | 'none';
/** The default hairstyle: the high messy bun. Pass hair="none" for the original face pieces. */
export const DEFAULT_HAIR: Hair = 'bun';
const HAIR_PAD = {l: 240, r: 240, t: 170, b: 560};
/** The face image as an <Img>, sized to a head box of w×h (with or without a hairstyle). */
const HeadImg: React.FC<{face: Face; hair?: Hair; w: number; h: number}> = ({face, hair, w, h}) => {
  if (!hair || hair === 'none') return <Img src={staticFile(`private/face_${face}.png`)} style={{width: w, height: h, display: 'block'}} />;
  const kx = w / FACE.w, ky = h / FACE.h;
  return (
    <Img src={staticFile(`private/face_${face}_${hair}.png`)} style={{position: 'absolute', left: -HAIR_PAD.l * kx, top: -HAIR_PAD.t * ky,
      width: (FACE.w + HAIR_PAD.l + HAIR_PAD.r) * kx, height: (FACE.h + HAIR_PAD.t + HAIR_PAD.b) * ky, maxWidth: 'none'}} />
  );
};
// Body sheet: black sweater over a striped shirt, wide jeans, white sneakers.
// w/h in px; neckX/neckY = where the head's chin anchors, as a fraction of the body image.
// neckY sits just above the collar top, so the chin rests in the collar and the collar points stay visible.
const POSE: Record<Pose, {w: number; h: number; neckX: number; neckY: number}> = {
  stand: {w: 288, h: 820, neckX: 0.495, neckY: -0.017},
  stand2: {w: 312, h: 813, neckX: 0.479, neckY: -0.019},
  crossed: {w: 347, h: 821, neckX: 0.549, neckY: -0.018},
  shrug: {w: 554, h: 822, neckX: 0.532, neckY: -0.016},
  shrug2: {w: 544, h: 824, neckX: 0.506, neckY: -0.02},
  point: {w: 389, h: 817, neckX: 0.384, neckY: -0.015},
  laptop: {w: 485, h: 525, neckX: 0.448, neckY: -0.028},
  wave: {w: 377, h: 832, neckX: 0.484, neckY: -0.022},
  // Paper-doll fallback: the flat-lay outfit itself (body_outfit.png), scaled to standing height.
  outfit: {w: 294, h: 822, neckX: 0.473, neckY: -0.05},
};

/** Big-head cutout. (x, y) = bottom centre of the body; `size` = height of a standing body in px. */
export const Me: React.FC<{face: Face; pose?: Pose; hair?: Hair; x: number; y: number; size?: number; at?: number; seed?: string; selected?: boolean; headScale?: number}> = ({
  face, hair = DEFAULT_HAIR, pose = 'stand', x, y, size = 900, at = 0, seed = 'me', selected = false, headScale = 1,
}) => {
  const p = usePop(at);
  const b = useBoil(seed);
  const s = size / 822;
  const P = POSE[pose];
  const bw = P.w * s, bh = P.h * s;
  const hw = size * 0.3 * headScale, hh = hw * (FACE.h / FACE.w);
  const left = x - bw / 2, top = y - bh;
  const neckX = left + P.neckX * bw, neckY = top + P.neckY * bh;
  return (
    <div style={{position: 'absolute', inset: 0, transform: `translate(${b.x}px, ${b.y + (1 - p) * 80}px)`, opacity: Math.min(1, p * 2)}}>
      <Img src={staticFile(`private/body_${pose}.png`)} style={{position: 'absolute', left, top, width: bw, height: bh}} />
      <div style={{position: 'absolute', left: neckX - hw / 2, top: neckY - hh + hh * 0.26, width: hw, height: hh, transform: `rotate(${b.r * 1.5}deg)`}}>
        <HeadImg face={face} hair={hair} w={hw} h={hh} />
        {selected && <Selection w={hw} h={hh} />}
      </div>
    </div>
  );
};

export const Selection: React.FC<{w: number; h: number}> = ({w, h}) => {
  const pts = [[0, 0], [w / 2, 0], [w, 0], [0, h / 2], [w, h / 2], [0, h], [w / 2, h], [w, h]];
  return (
    <div style={{position: 'absolute', inset: -10, border: `3px solid ${C.petrol}`}}>
      {pts.map(([px, py], i) => (
        <div key={i} style={{position: 'absolute', left: px + 10 - 9, top: py + 10 - 9, width: 18, height: 18, background: '#fff', border: `3px solid ${C.petrol}`, transform: 'translate(-10px,-10px)'}} />
      ))}
    </div>
  );
};

export const Cursor: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg style={{position: 'absolute', left: x, top: y}} width={56} height={72} viewBox="0 0 28 36">
    <path d="M2 2 L2 28 L9 21 L14 33 L19 31 L14 19 L24 19 Z" fill="#fff" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
  </svg>
);

/** Design-tool toolbar as decoration. */
export const Toolbar: React.FC<{y?: number; at?: number}> = ({y = 110, at = 0}) => {
  const p = usePop(at);
  const icons = ['↖', '▢', 'T', '✎', '◯'];
  return (
    <div style={{position: 'absolute', top: y, left: '50%', transform: `translateX(-50%) scale(${p})`, display: 'flex', gap: 14, padding: '14px 22px',
      background: C.paper, border: `4px solid ${C.ink}`, borderRadius: 22, boxShadow: `6px 6px 0 ${C.ink}`, fontFamily: mono}}>
      {icons.map((ic, i) => (
        <div key={ic} style={{width: 62, height: 62, display: 'grid', placeItems: 'center', fontSize: 34, color: i === 1 ? C.paper : C.ink,
          background: i === 1 ? C.petrol : 'transparent', borderRadius: 12}}>{ic}</div>
      ))}
    </div>
  );
};

/** Empty post card placeholder. */
export const PostCard: React.FC<{x: number; y: number; at?: number; rot?: number; size?: number}> = ({x, y, at = 0, rot = 0, size = 230}) => {
  const p = usePop(at);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: size, height: size * 1.25, background: C.paper, border: `4px solid ${C.ink}`,
      borderRadius: 14, boxShadow: `6px 6px 0 ${C.ink}`, transform: `scale(${p}) rotate(${rot}deg)`, padding: 16, boxSizing: 'border-box'}}>
      <div style={{height: '62%', border: `3px dashed ${C.terra}`, borderRadius: 8}} />
      <div style={{marginTop: 14, height: 14, width: '80%', background: `${C.ink}22`, borderRadius: 7}} />
      <div style={{marginTop: 10, height: 14, width: '55%', background: `${C.ink}22`, borderRadius: 7}} />
    </div>
  );
};

/** Torn black-and-white photo. Pass `src` once the real Носия / #лайвс photos exist. */
export const TornPhoto: React.FC<{x: number; y: number; w: number; h: number; caption: string; src?: string; at?: number; rot?: number; seed: string}> = ({
  x, y, w, h, caption, src, at = 0, rot = 0, seed,
}) => {
  const p = usePop(at);
  const pts: string[] = [];
  const n = 18;
  for (let i = 0; i <= n; i++) pts.push(`${(i / n) * 100}% ${random(seed + 't' + i) * 4}%`);
  for (let i = n; i >= 0; i--) pts.push(`${(i / n) * 100}% ${96 + random(seed + 'b' + i) * 4}%`);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${p}) rotate(${rot}deg)`, filter: `drop-shadow(6px 6px 0 ${C.ink})`}}>
      <div style={{width: '100%', height: '100%', clipPath: `polygon(${pts.join(',')})`, background: '#fbfaf7', padding: 18, boxSizing: 'border-box'}}>
        {src ? (
          <Img src={staticFile(src)} style={{width: '100%', height: '82%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.1)'}} />
        ) : (
          <div style={{width: '100%', height: '82%', background: `repeating-linear-gradient(45deg, #bdbab4 0 14px, #c9c6c0 14px 28px)`, display: 'grid', placeItems: 'center',
            fontFamily: mono, fontSize: 26, color: '#55524d'}}>СНИМКА</div>
        )}
        <div style={{fontFamily: hand, fontSize: 52, color: C.ink, textAlign: 'center', marginTop: 4}}>{caption}</div>
      </div>
    </div>
  );
};

export const Arrow: React.FC<{d: string; at?: number}> = ({d, at = 0}) => {
  const frame = useCurrentFrame();
  const t = Math.max(0, Math.min(1, (frame - at) / 18));
  return (
    <svg style={{position: 'absolute', inset: 0}} width={1080} height={1920}>
      <path d={d} stroke={C.petrol} strokeWidth={7} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - t} markerEnd={t > 0.95 ? 'url(#ah)' : undefined} />
      <defs>
        <marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10" fill="none" stroke={C.petrol} strokeWidth={2} />
        </marker>
      </defs>
    </svg>
  );
};

export const Sticker: React.FC<{text: string; x: number; y: number; at?: number; rot?: number; bg?: string; color?: string}> = ({
  text, x, y, at = 0, rot = 4, bg = C.terra, color = C.paper,
}) => {
  const p = usePop(at);
  return (
    <div style={{position: 'absolute', left: x, top: y, fontFamily: serif, fontSize: 54, color, background: bg, padding: '16px 30px', borderRadius: 40,
      border: `4px solid ${C.ink}`, boxShadow: `6px 6px 0 ${C.ink}`, transform: `scale(${p}) rotate(${rot}deg)`, whiteSpace: 'pre', textAlign: 'center'}}>{text}</div>
  );
};

export const Handle: React.FC = () => (
  <div style={{position: 'absolute', right: 48, top: 64, fontFamily: mono, fontSize: 26, color: C.ink, opacity: 0.55}}>@softsystemsocial</div>
);

/** Big face close-up (no body). */
export const FaceCloseUp: React.FC<{face: Face; w?: number; cy?: number; seed?: string; at?: number}> = ({face, w = 640, cy = 900, seed = 'face', at = 0}) => {
  const p = usePop(at);
  const b = useBoil(seed, 4);
  const h = w * (FACE.h / FACE.w);
  return (
    <Img src={staticFile(`private/face_${face}.png`)} style={{position: 'absolute', width: w, height: h, left: 540 - w / 2 + b.x, top: cy - h / 2 + b.y,
      transform: `rotate(${b.r}deg) scale(${0.8 + 0.2 * p})`}} />
  );
};

// ---------- Pixel props ----------
// Cut from the props sheet into public/props (3× nearest-neighbour). See PROPS.md for what each one means.
export type PropName =
  | 'dog' | 'computer' | 'dialog' | 'floppy' | 'floppy_black' | 'joystick' | 'gamepad' | 'gamepad_nes' | 'cds' | 'handheld'
  | 'cassette' | 'cursor' | 'cursor_small' | 'hourglass' | 'hourglass_flipped' | 'jar' | 'pc_small' | 'trash' | 'modem'
  | 'can' | 'pizza' | 'watch' | 'cartridge'
  | 'puppy' | 'computer_alert' | 'floppy_blue' | 'floppy_red' | 'floppy_grey' | 'floppy_navy' | 'cd' | 'gameboy' | 'gameboy_grey'
  | 'cursor_arrow' | 'hourglass_small' | 'cassette_grey' | 'heart' | 'key'
  | 'mug_red' | 'mug_blue' | 'bottle' | 'truck' | 'cubes' | 'notes' | 'baby' | 'toddler'
  | 'floppy_pink' | 'floppy_terra' | 'floppy_mint' | 'floppy_teal';

/** Pixel-art prop: pops in, then bobs on a stop-motion step. `w` = width in px. */
export const Prop: React.FC<{name: PropName; x: number; y: number; w: number; at?: number; rot?: number; seed?: string}> = ({
  name, x, y, w, at = 0, rot = 0, seed,
}) => {
  const p = usePop(at);
  const step = Math.floor(useCurrentFrame() / 6);
  const bob = (random(`${seed ?? name}${step}`) - 0.5) * 6;
  return (
    <Img src={staticFile(`props/${name}.png`)}
      style={{position: 'absolute', left: x, top: y + bob, width: w, imageRendering: 'pixelated',
        transform: `scale(${p}) rotate(${rot}deg)`, filter: `drop-shadow(5px 5px 0 ${C.ink}33)`}} />
  );
};

// ---------- Pop-up windows (quotes, CTAs) and the phone (mockups) ----------
// Regions are in source pixels of the cut art; everything scales with `w`.
type Rect = {x: number; y: number; w: number; h: number};
const WINDOWS: Record<'wide' | 'square' | 'tall', {file: string; W: number; H: number; title: Rect; body: Rect; btn: Rect}> = {
  wide: {file: 'window_wide_soft', W: 198, H: 201, title: {x: 8, y: 8, w: 160, h: 22}, body: {x: 10, y: 38, w: 178, h: 106}, btn: {x: 53, y: 151, w: 90, h: 27}},
  square: {file: 'window_soft', W: 197, H: 254, title: {x: 8, y: 8, w: 160, h: 22}, body: {x: 10, y: 39, w: 177, h: 158}, btn: {x: 52, y: 203, w: 90, h: 27}},
  tall: {file: 'window_tall_soft', W: 182, H: 349, title: {x: 8, y: 8, w: 144, h: 22}, body: {x: 10, y: 38, w: 162, h: 256}, btn: {x: 45, y: 300, w: 90, h: 27}},
};
const place = (r: Rect, s: number): React.CSSProperties => ({position: 'absolute', left: r.x * s, top: r.y * s, width: r.w * s, height: r.h * s});

/** Retro pop-up for a quote or a CTA: optional title in the blue bar, text in the body, label on the button. */
export const Popup: React.FC<{variant?: 'wide' | 'square' | 'tall'; x: number; y: number; w: number; title?: string; text: React.ReactNode; button?: string;
  at?: number; rot?: number; textSize?: number}> = ({variant = 'wide', x, y, w, title, text, button = 'OK', at = 0, rot = 0, textSize}) => {
  const p = usePop(at);
  const V = WINDOWS[variant];
  const s = w / V.W;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: V.H * s, transform: `scale(${p}) rotate(${rot}deg)`, filter: `drop-shadow(8px 8px 0 ${C.ink}55)`}}>
      <Img src={staticFile(`props/${V.file}.png`)} style={{width: '100%', height: '100%', imageRendering: 'pixelated'}} />
      {title && <div style={{...place(V.title, s), color: '#fff', fontFamily: pixel, fontSize: V.title.h * s * 0.42, lineHeight: `${V.title.h * s}px`, paddingLeft: 4 * s, whiteSpace: 'nowrap', overflow: 'hidden'}}>{title}</div>}
      <div style={{...place(V.body, s), display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 8 * s, boxSizing: 'border-box',
        fontFamily: pixel, fontSize: textSize ?? 8.5 * s, lineHeight: 1.5, color: C.ink}}>{text}</div>
      <div style={{...place(V.btn, s), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: pixel, fontSize: Math.min(V.btn.h * s * 0.36, (V.btn.w * s * 0.86) / button.length), color: C.ink}}>{button}</div>
    </div>
  );
};

/** Phone mockup: put any content (an image, a post, a profile) on the screen. */
export const Phone: React.FC<{x: number; y: number; w: number; at?: number; rot?: number; children?: React.ReactNode}> = ({x, y, w, at = 0, rot = 0, children}) => {
  const p = usePop(at);
  const s = w / 137;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 256 * s, transform: `scale(${p}) rotate(${rot}deg)`, filter: `drop-shadow(8px 8px 0 ${C.ink}55)`}}>
      <Img src={staticFile('props/phone.png')} style={{width: '100%', height: '100%', imageRendering: 'pixelated'}} />
      {children && <div style={{...place({x: 15, y: 23, w: 107, h: 227}, s), overflow: 'hidden', background: '#fff', borderRadius: 3 * s}}>{children}</div>}
    </div>
  );
};

// ---------- Chapter card ----------
/** Full-screen chapter card: big outlined numeral + title, on wavy stripes. */
export const ChapterCard: React.FC<{n: string; title: string}> = ({n, title}) => {
  const p = usePop(0);
  const b = useBoil('ch' + n, 6);
  const big: React.CSSProperties = {fontFamily: serif, fontSize: 360, lineHeight: 1, textAlign: 'center'};
  return (
    <AbsoluteFill>
      <Wallpaper kind="flowers" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, transform: `translate(${b.x}px,${b.y}px) scale(${0.7 + 0.3 * p}) rotate(-4deg)`}}>
        <div style={{...big, color: 'transparent', WebkitTextStroke: `28px ${C.ink}`}}>{n}</div>
        <div style={{...big, position: 'absolute', inset: 0, color: C.paper}}>{n}</div>
      </div>
      <Words text={title} y={1020} size={110} />
    </AbsoluteFill>
  );
};

/** A floppy with a pixel-font file name on its label. */
export const NamedFloppy: React.FC<{name: string; color?: 'floppy_blue' | 'floppy_red' | 'floppy_grey' | 'floppy_navy' | 'floppy_pink' | 'floppy_terra' | 'floppy_mint' | 'floppy_teal'; x: number; y: number; w: number; at?: number; rot?: number}> = ({
  name, color = 'floppy_blue', x, y, w, at = 0, rot = 0,
}) => {
  const p = usePop(at);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${p}) rotate(${rot}deg)`}}>
      <Img src={staticFile(`props/${color}.png`)} style={{width: '100%', imageRendering: 'pixelated', display: 'block'}} />
      <div style={{position: 'absolute', left: '14%', right: '14%', top: '58%', fontFamily: pixel, fontSize: w * 0.05, color: C.ink, textAlign: 'center', lineHeight: 1.3, overflowWrap: 'anywhere'}}>{name}</div>
    </div>
  );
};

// ---------- Flat wallpapers ----------
// Repeating flat-style patterns drawn as SVG: pink, mint/turquoise and rosy terracotta.
export type WallpaperKind = 'daisy' | 'scales' | 'flowers' | 'hearts' | 'sprig' | 'petals';
const daisy = (cx: number, cy: number, r: number, petal: string, mid: string) => (
  <g key={`${cx}-${cy}`}>
    {[0, 72, 144, 216, 288].map((a) => (
      <ellipse key={a} cx={cx} cy={cy - r * 0.62} rx={r * 0.34} ry={r * 0.52} fill={petal} transform={`rotate(${a} ${cx} ${cy})`} />
    ))}
    <circle cx={cx} cy={cy} r={r * 0.3} fill={mid} />
  </g>
);
const heart = (x: number, y: number, s: number, fill: string) => (
  <path key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -6 C -5 -14 -16 -9 -14 0 C -12 7 -4 11 0 15 C 4 11 12 7 14 0 C 16 -9 5 -14 0 -6 Z" fill={fill} />
);
// Pastel wallpaper palette: lighter grounds, softer motifs.
const WP = {pinkBg: '#FCE6EC', mintBg: '#E1F4EC', terraBg: '#F1CFC6', paperBg: '#FDF7F3',
  pink: '#F6C3D0', pinkDeep: '#EFA3B5', mint: '#BFE6D9', petrol: '#8ECFC5', terra: '#DFA394', paper: '#FFFFFF'};
export const Wallpaper: React.FC<{kind: WallpaperKind}> = ({kind}) => {
  const id = 'wp-' + kind;
  const P = WP;
  let bg = P.pink, tile = 180, body: React.ReactNode = null;
  if (kind === 'daisy') {
    bg = P.pinkBg; tile = 180;
    body = <>{daisy(45, 45, 34, '#fff', P.terra)}{daisy(135, 135, 34, P.mint, P.terra)}<circle cx={135} cy={40} r={6} fill={P.terra} /><circle cx={40} cy={140} r={6} fill={P.petrol} /></>;
  } else if (kind === 'scales') {
    bg = P.mintBg; tile = 120;
    body = <>{[[0, 0], [120, 0], [60, 60], [0, 120], [120, 120]].map(([x, y]) => (
      <path key={`${x}${y}`} d={`M ${x - 60} ${y} A 60 60 0 0 0 ${x + 60} ${y}`} fill="none" stroke={P.petrol} strokeWidth={6} />
    ))}<circle cx={60} cy={30} r={7} fill={P.pinkDeep} /><circle cx={0} cy={90} r={7} fill={P.pinkDeep} /><circle cx={120} cy={90} r={7} fill={P.pinkDeep} /></>;
  } else if (kind === 'flowers') {
    bg = P.terraBg; tile = 200;
    body = <>{daisy(50, 50, 30, P.pink, P.paper)}{daisy(150, 150, 30, P.pink, P.mint)}<circle cx={150} cy={50} r={8} fill={P.mint} /><circle cx={50} cy={150} r={8} fill={P.paper} /></>;
  } else if (kind === 'sprig') {
    bg = P.paperBg; tile = 160;
    const leaf = (x: number, y: number, a: number) => (
      <g key={`${x}-${y}`} transform={`rotate(${a} ${x} ${y})`}>
        <path d={`M ${x} ${y + 26} L ${x} ${y - 22}`} stroke={P.petrol} strokeWidth={4} strokeLinecap="round" />
        <ellipse cx={x - 9} cy={y - 6} rx={8} ry={14} fill={P.mint} transform={`rotate(-30 ${x - 9} ${y - 6})`} />
        <ellipse cx={x + 9} cy={y + 6} rx={8} ry={14} fill={P.mint} transform={`rotate(30 ${x + 9} ${y + 6})`} />
      </g>
    );
    body = <>{leaf(40, 40, -20)}{leaf(120, 120, 25)}<circle cx={120} cy={36} r={7} fill={P.pinkDeep} /><circle cx={38} cy={124} r={6} fill={P.terra} /></>;
  } else if (kind === 'petals') {
    bg = P.pinkBg; tile = 140;
    body = <>{daisy(35, 35, 20, '#fff', P.pinkDeep)}{daisy(105, 105, 20, '#fff', P.petrol)}<circle cx={105} cy={32} r={6} fill={P.terra} /><circle cx={32} cy={108} r={6} fill={P.mint} /></>;
  } else {
    bg = P.mintBg; tile = 150;
    body = <>{heart(38, 40, 1.6, P.pinkDeep)}{heart(113, 115, 1.6, P.terra)}<circle cx={113} cy={38} r={5} fill={P.paper} /><circle cx={38} cy={113} r={5} fill={P.paper} /></>;
  }
  return (
    <AbsoluteFill style={{background: bg}}>
      <svg width={1080} height={1920}>
        <defs><pattern id={id} width={tile} height={tile} patternUnits="userSpaceOnUse">{body}</pattern></defs>
        <rect width={1080} height={1920} fill={`url(#${id})`} />
      </svg>
    </AbsoluteFill>
  );
};
