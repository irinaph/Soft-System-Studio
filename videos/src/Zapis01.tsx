// Запис №1 · Reel · Започвам от нулата (~25 s). Shots follow the post's script table.
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate} from 'remotion';
import {Arrow, C, Cursor, DotPaper, Face, FaceCloseUp, Handle, Label, Me, Note, Notebook, PostCard, Sticker, TerraPattern, Toolbar, TornPhoto, WavyStripes, Words} from './kit';

const s = (sec: number) => Math.round(sec * 30);

/** Swap expressions on a beat, like stop motion. */
const useFaceCycle = (faces: Face[], every = 24): Face => faces[Math.floor(useCurrentFrame() / every) % faces.length];

// 0–3 s: dot paper, me with the laptop, selection frame on the head, cursor, toolbar.
const Shot1: React.FC = () => {
  const f = useCurrentFrame();
  const cx = interpolate(f, [0, 40, 70], [920, 720, 710], {extrapolateRight: 'clamp'});
  const cy = interpolate(f, [0, 40, 70], [1250, 640, 650], {extrapolateRight: 'clamp'});
  const face = useFaceCycle(['smile', 'wink', 'smile'], 30);
  return (
    <AbsoluteFill>
      <DotPaper />
      <Toolbar at={4} />
      <Me face={face} pose="laptop" x={560} y={1340} size={1050} selected={f > 30} seed="s1" />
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

// 7–11 s: terracotta pattern, me with crossed arms.
const Shot3: React.FC = () => {
  const face = useFaceCycle(['sideeye', 'neutral', 'smile'], 30);
  return (
    <AbsoluteFill>
      <TerraPattern />
      <Me face={face} pose="crossed" x={540} y={1390} size={900} seed="s3" />
      <Sticker text="UX" x={110} y={420} rot={-8} at={20} bg={C.paper} color={C.ink} />
      <Sticker text="Instagram" x={660} y={820} rot={7} at={34} bg={C.petrol} />
      <Words text="сега · двете неща" at={4} y={1450} size={88} />
    </AbsoluteFill>
  );
};

// 11–16 s: me in the middle, empty post cards around, 0 followers.
const Shot4: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <WavyStripes />
      <PostCard x={50} y={300} rot={-6} at={6} />
      <PostCard x={800} y={340} rot={5} at={12} />
      <PostCard x={40} y={900} rot={4} at={18} />
      <PostCard x={810} y={940} rot={-5} at={24} />
      <Me face={f < 60 ? 'surprised' : 'hmm'} pose={f < 60 ? 'shrug' : 'stand'} x={540} y={1380} size={880} seed="s4" />
      <Label text="0 последователи" x={250} y={150} at={30} size={38} rot={-2} />
      <Words text="от нулата" at={8} y={1460} />
      <Handle />
    </AbsoluteFill>
  );
};

// 16–21 s: notebook, "първи последовател +1" → "първи клиент", me pointing.
const Shot5: React.FC = () => (
  <AbsoluteFill>
    <Notebook />
    <Sticker text={'първи\nпоследовател +1'} x={330} y={300} rot={-5} at={4} />
    <Arrow d="M 620 600 C 760 720, 780 860, 660 980" at={26} />
    <Sticker text="първи клиент" x={430} y={1020} rot={4} at={46} bg={C.petrol} />
    <Me face="smile" pose="point" x={240} y={1400} size={700} at={2} seed="s5" />
    <Note text="дневник · от 0" x={640} y={170} at={10} size={58} rot={5} />
    <Words text="документирам всичко" at={6} y={1450} size={78} />
  </AbsoluteFill>
);

// 21–25 s: my face, "ЗАПИС №1", CTA, then a wave.
const Shot6: React.FC = () => {
  const face = useFaceCycle(['smile', 'wink', 'smile', 'surprised'], 20);
  return (
    <AbsoluteFill>
      <DotPaper />
      <FaceCloseUp face={face} w={640} cy={860} seed="s6" />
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
