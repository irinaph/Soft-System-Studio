// Запис №1 · v2 · "Започвам, преди да съм готова" (~58 s). Script built from the survey answers.
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate} from 'remotion';
import {
  C, ChapterCard, DotPaper, Face, FaceCloseUp, Handle, Label, Me, NamedFloppy, Note, Phone, Popup, Prop, Toolbar,
  Wallpaper, Words, pixel, serif_,
} from './kit';

const s = (sec: number) => Math.round(sec * 30);
const useFaceCycle = (faces: Face[], every = 24): Face => faces[Math.floor(useCurrentFrame() / every) % faces.length];

// 0–4 s: 47 tabs. Pop-ups multiply around me at the laptop.
const tabs = [
  [60, 180, 'wide', 300], [700, 140, 'square', 300], [380, 90, 'tall', 220], [40, 520, 'square', 280], [760, 520, 'wide', 300],
  [250, 300, 'wide', 260], [640, 330, 'tall', 200], [120, 760, 'wide', 240],
] as const;
const Shot1: React.FC = () => (
  <AbsoluteFill>
    <DotPaper />
    {tabs.map(([x, y, v, w], i) => <Popup key={i} variant={v} x={x} y={y} w={w} title={`таб ${40 + i}`} text="" button="OK" at={i * 9} rot={(i % 3) - 1} />)}
    <Me face={useFaceCycle(['hmm', 'sideeye'], 30)} pose="laptop" x={560} y={1360} size={1000} seed="s1" />
    <Words text="47 таба" at={40} y={1440} size={110} />
  </AbsoluteFill>
);

// 4–8 s: a new pop-up: "new project?"
const Shot2: React.FC = () => (
  <AbsoluteFill>
    <Wallpaper kind="sprig" />
    <Popup variant="square" x={50} y={120} w={400} title="нов проект?" text="Започни нещо ново?" button="OK" at={2} textSize={30} rot={-3} />
    <Me face={useFaceCycle(['surprised', 'wink'], 40)} pose="shrug" x={660} y={1380} size={780} seed="s2" />
    <Words text="нов проект на 2 седмици" at={6} y={1440} size={72} />
  </AbsoluteFill>
);

// 8–13 s: chapter 1, hi, I'm Irina.
const Shot3: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={30}><ChapterCard n="1" title="аз" /></Sequence>
    <Sequence from={30}>
      <AbsoluteFill>
        <Wallpaper kind="hearts" />
        <Prop name="floppy_pink" x={70} y={300} w={190} rot={-8} at={4} />
        <Prop name="floppy_terra" x={820} y={420} w={180} rot={7} at={10} />
        <Prop name="floppy_teal" x={110} y={880} w={150} rot={5} at={16} />
        <Me face="smile" pose="wave" x={540} y={1380} size={800} seed="s3" />
        <Words text="UX дизайнер" at={6} y={1440} size={100} />
        <Handle />
      </AbsoluteFill>
    </Sequence>
  </AbsoluteFill>
);

// 13–19 s: before: Успелите, good news to a million people.
const HeartCounter: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [20, 140], [0, 1000000], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) ** 1);
  return (
    <div style={{height: '100%', background: C.paper, display: 'grid', placeItems: 'center', alignContent: 'center', gap: 16, textAlign: 'center'}}>
      <div style={{fontFamily: serif_, fontSize: 40, color: C.ink}}>Успелите</div>
      <div style={{fontSize: 90, color: '#e0303a', lineHeight: 1}}>♥</div>
      <div style={{fontFamily: pixel, fontSize: 26, color: C.ink}}>{n.toLocaleString('bg-BG')}</div>
      <div style={{fontFamily: pixel, fontSize: 14, color: C.ink, opacity: 0.6}}>добри новини</div>
    </div>
  );
};
const Shot4: React.FC = () => (
  <AbsoluteFill>
    <Wallpaper kind="petals" />
    <Prop name="cassette" x={80} y={170} w={330} rot={-6} at={2} />
    <Note text="← преди Reels" x={430} y={200} at={12} size={58} paper />
    <Phone x={560} y={300} w={400} at={6} rot={4}><HeartCounter /></Phone>
    <Me face={useFaceCycle(['smile', 'surprised'], 45)} pose="point" x={260} y={1380} size={720} seed="s4" />
    <Words text="до 1 000 000 души" at={10} y={1440} size={96} />
  </AbsoluteFill>
);

// 19–26 s: the brand that never got its first post.
const Hourglass: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => {
  const flip = Math.floor(useCurrentFrame() / 6) % 2 === 0;
  return <Prop name={flip ? 'hourglass' : 'hourglass_flipped'} x={x} y={y} w={w} seed="hg" />;
};
const Shot5: React.FC = () => (
  <AbsoluteFill>
    <DotPaper />
    <NamedFloppy name="бранд_final" color="floppy_pink" x={70} y={180} w={300} rot={-6} at={6} />
    <NamedFloppy name="бранд_final_2" color="floppy_mint" x={150} y={500} w={300} rot={4} at={40} />
    <NamedFloppy name="бранд_НАИСТИНА_final" color="floppy_terra" x={60} y={830} w={300} rot={-3} at={80} />
    <Hourglass x={830} y={200} w={150} />
    <Me face={useFaceCycle(['sideeye', 'hmm', 'sideeye'], 50)} pose="stand2" x={700} y={1380} size={780} seed="s5" />
    <Words text="преди първия пост" at={110} y={1450} size={96} />
  </AbsoluteFill>
);

// 26–33 s: chapter 2, now. The desk, nap time.
const Shot6: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={30}><ChapterCard n="2" title="сега" /></Sequence>
    <Sequence from={30}>
      <AbsoluteFill>
        <Wallpaper kind="daisy" />
        <div style={{position: 'absolute', left: 0, right: 0, top: 1180, height: 760, background: C.paper, borderTop: `6px solid ${C.ink}`}} />
        <Prop name="mug_red" x={60} y={960} w={150} at={4} />
        <Prop name="mug_blue" x={220} y={1010} w={140} at={10} />
        <Prop name="bottle" x={850} y={950} w={130} at={16} />
        <Prop name="truck" x={790} y={1150} w={220} at={22} rot={-4} />
        <Prop name="cubes" x={60} y={1160} w={170} at={28} />
        <Me face={useFaceCycle(['smile', 'hmm'], 40)} pose="laptop" x={540} y={1300} size={900} seed="s6" />
        <Prop name="baby" x={90} y={330} w={210} at={36} rot={-5} />
        <Note text="z z z" x={300} y={300} at={44} size={80} rot={-10} />
        <Prop name="toddler" x={820} y={300} w={180} at={42} rot={5} />
        <Words text="по време на дрямката" at={8} y={1500} size={88} />
      </AbsoluteFill>
    </Sequence>
  </AbsoluteFill>
);

// 33–41 s: chapter 3, superpower: research.
const Shot7: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={30}><ChapterCard n="3" title="суперсилата" /></Sequence>
    <Sequence from={30}>
      <AbsoluteFill>
        <Wallpaper kind="scales" />
        <Popup variant="wide" x={470} y={130} w={480} title="проучване 1" text="Кой е клиентът?" button="Провери" at={6} textSize={30} rot={2} />
        <Popup variant="wide" x={440} y={480} w={480} title="проучване 2" text="Какво го тревожи?" button="Провери" at={36} textSize={30} rot={-2} />
        <Popup variant="wide" x={480} y={830} w={480} title="проучване 3" text="Как да помогнем щедро?" button="Провери" at={66} textSize={30} rot={1} />
        <Me face={useFaceCycle(['hmm', 'smile'], 60)} pose="point" x={220} y={1400} size={760} seed="s7" />
        <Words text="проучване × 3" at={10} y={1460} size={96} />
      </AbsoluteFill>
    </Sequence>
  </AbsoluteFill>
);

// 41–47 s: the quote.
const Shot8: React.FC = () => (
  <AbsoluteFill>
    <Wallpaper kind="sprig" />
    <Popup variant="square" x={90} y={160} w={640} title="истина" text="Ако говориш на аудиторията си като на непознат, получаваш отношение на непознат." button="OK" at={2} textSize={32} rot={-2} />
    <Prop name="heart" x={800} y={240} w={170} at={20} rot={8} />
    <Prop name="heart" x={860} y={520} w={110} at={30} rot={-6} seed="h2" />
    <Me face={useFaceCycle(['hmm', 'hmm', 'smile'], 30)} pose="crossed" x={780} y={1400} size={700} seed="s8" />
    <Words text="като на непознат" at={12} y={1460} size={96} />
  </AbsoluteFill>
);

// 47–52 s: Claude Code, not AI slop. The mini-me.
const Shot9: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <DotPaper />
      <Toolbar at={2} />
      <Me face={useFaceCycle(['wink', 'smile'], 40)} pose="wave" x={540} y={1360} size={820} selected={f > 20} seed="s9" />
      <Note text={'Claude Code ✓\nAI slop ✗'} x={60} y={420} at={30} size={60} rot={-5} />
      <Words text="мини-аз" at={8} y={1440} size={110} />
      <Handle />
    </AbsoluteFill>
  );
};

// 52–58 s: not ready, Запис №1. Follow the diary.
const Shot10: React.FC = () => (
  <AbsoluteFill>
    <DotPaper />
    <Popup variant="square" x={560} y={360} w={440} title="последвай" text="Ще стигне ли до запис №2?" button="OK" at={30} textSize={30} rot={3} />
    <Prop name="puppy" x={640} y={1120} w={200} at={50} rot={-4} />
    <Me face={useFaceCycle(['smile', 'wink', 'smile'], 30)} pose="stand" x={330} y={1380} size={760} seed="s10" />
    <Label text="Запис №1" x={300} y={150} at={2} size={64} />
    <Words text="запис №2?" at={20} y={1450} size={110} />
    <Handle />
  </AbsoluteFill>
);

const SHOTS: [React.FC, number, number][] = [
  [Shot1, 0, 4], [Shot2, 4, 8], [Shot3, 8, 13], [Shot4, 13, 19], [Shot5, 19, 26],
  [Shot6, 26, 33], [Shot7, 33, 41], [Shot8, 41, 47], [Shot9, 47, 52], [Shot10, 52, 58],
];
export const ZAPIS01_FRAMES = s(58);

export const Zapis01: React.FC = () => (
  <AbsoluteFill style={{background: C.paper}}>
    {SHOTS.map(([Shot, a, b], i) => (
      <Sequence key={i} from={s(a)} durationInFrames={s(b - a)}><Shot /></Sequence>
    ))}
  </AbsoluteFill>
);
