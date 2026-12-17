// Запис №1 · Reel · Започвам от нулата (~25 s). Shots follow the post's script table.
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate} from 'remotion';
import {Arrow, C, Cursor, DotPaper, Handle, Label, Me, Note, Notebook, PostCard, Sticker, TerraPattern, Toolbar, TornPhoto, Face, WavyStripes, Words, Head} from './kit';

const s = (sec: number) => Math.round(sec * 30);

/** Swap expressions on a beat, like stop motion. */
const useHeadCycle = (heads: Head[], every = 24): Head => heads[Math.floor(useCurrentFrame() / every) % heads.length];

// 0–3 s: dot paper, me with a selection frame on the head, cursor, toolbar.
const Shot1: React.FC = () => {
  const f = useCurrentFrame();
  const cx = interpolate(f, [0, 40, 70], [900, 700, 690], {extrapolateRight: 'clamp'});
  const cy = interpolate(f, [0, 40, 70], [1300, 760, 770], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <DotPaper />
      <Toolbar at={4} />
      <Me head="smirk" x={540} y={1400} h={800} selected={f > 30} seed="s1" />
      <Cursor x={cx} y={cy} />
      <Words text="UX дизайнер" at={8} />
    </AbsoluteFill>
  );
};

// 3–7 s: torn B&W photos from Носия and #лайвс.
const Shot2: React.FC = () => (
  <AbsoluteFill>
    <Notebook />
    <TornPhoto seed="a" x={90} y={330} w={520} h={600} caption="Носия" rot={-6} at={2} />
    <TornPhoto seed="b" x={470} y={700} w={520} h={600} caption="#лайвс" rot={5} at={14} />
    <Note text="още преди Reels ↓" x={140} y={1330} at={30} />
    <Words text="преди Reels" at={6} y={1500} />
  </AbsoluteFill>
);

// 7–11 s: terracotta pattern, me (crossed arms in the real shoot).
const Shot3: React.FC = () => {
  const head = useHeadCycle(['neutral', 'smirk'], 30);
  return (
    <AbsoluteFill>
      <TerraPattern />
      <Me head={head} x={540} y={1380} h={900} seed="s3" />
      <Sticker text="UX" x={110} y={420} rot={-8} at={20} bg={C.paper} color={C.ink} />
      <Sticker text="Instagram" x={640} y={520} rot={7} at={34} bg={C.petrol} />
      <Words text="сега · двете неща" at={4} y={1450} size={88} />
    </AbsoluteFill>
  );
};

// 11–16 s: me in the middle, empty post cards around, 0 followers.
const Shot4: React.FC = () => (
  <AbsoluteFill>
    <WavyStripes />
    <PostCard x={60} y={260} rot={-6} at={6} />
    <PostCard x={790} y={300} rot={5} at={12} />
    <PostCard x={40} y={860} rot={4} at={18} />
    <PostCard x={810} y={900} rot={-5} at={24} />
    <Me head="neutral" x={540} y={1360} h={860} at={0} seed="s4" />
    <Label text="0 последователи" x={250} y={150} at={30} size={38} rot={-2} />
    <Words text="от нулата" at={8} y={1460} />
    <Handle />
  </AbsoluteFill>
);

// 16–21 s: notebook, "първи последовател +1" → "първи клиент".
const Shot5: React.FC = () => (
  <AbsoluteFill>
    <Notebook />
    <Sticker text={'първи\nпоследовател +1'} x={170} y={330} rot={-5} at={4} />
    <Arrow d="M 560 640 C 700 760, 720 900, 600 1020" at={26} />
    <Sticker text="първи клиент" x={330} y={1060} rot={4} at={46} bg={C.petrol} />
    <Note text="дневник · от 0" x={600} y={190} at={10} size={58} rot={5} />
    <Words text="документирам всичко" at={6} y={1450} size={78} />
  </AbsoluteFill>
);

// 21–25 s: my face, "ЗАПИС №1", CTA.
const Shot6: React.FC = () => {
  const head = useHeadCycle(['smile', 'smirk', 'smile'], 40);
  return (
    <AbsoluteFill>
      <DotPaper />
      
      <Face head={head} w={head === 'smile' ? 820 : 600} cy={880} seed="s6" />
      <Label text="Запис №1" x={330} y={330} at={4} size={56} />
      <Words text="пишете „преглед“" at={10} y={1440} size={92} />
      <Note text="в коментар ↓" x={380} y={1600} at={30} />
      <Handle />
    </AbsoluteFill>
  );
};

export const Zapis01: React.FC = () => (
  <AbsoluteFill style={{background: C.paper}}>
    <Sequence durationInFrames={s(3)}><Shot1 /></Sequence>
    <Sequence from={s(3)} durationInFrames={s(4)}><Shot2 /></Sequence>
    <Sequence from={s(7)} durationInFrames={s(4)}><Shot3 /></Sequence>
    <Sequence from={s(11)} durationInFrames={s(5)}><Shot4 /></Sequence>
    <Sequence from={s(16)} durationInFrames={s(5)}><Shot5 /></Sequence>
    <Sequence from={s(21)} durationInFrames={s(4)}><Shot6 /></Sequence>
  </AbsoluteFill>
);
