// Запис №2 · "Какво точно правя" (~48 s). Three steps, no jargon. VO script: scripts/zapis-02.md
import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame} from 'remotion';
import {ChapterCard, DotPaper, Handle, Label, Me, NamedFloppy, Note, Phone, Popup, PostCard, Prop, Sticker, Toolbar, Wallpaper, Words, C} from './kit';
import {ProfileMock, Shots, Strike, s, useFaceCycle} from './shared';

// 0–4 s: the question everyone asks.
const Shot1: React.FC = () => (
  <AbsoluteFill>
    <DotPaper />
    <Label text="Запис №2" x={80} y={290} at={2} size={64} />
    <Popup variant="square" x={530} y={420} w={430} title="въпрос" text="А какво точно правиш?" button="OK" at={10} textSize={30} rot={3} />
    <Me face={useFaceCycle(['surprised', 'hmm'], 40)} pose="shrug2" x={300} y={1380} size={760} seed="a1" />
    <Words text="какво точно правиш?" at={14} y={1440} size={84} />
    <Handle />
  </AbsoluteFill>
);

// 4–9 s: no jargon. Three buzzwords get crossed out.
const jargon = [['контент стратегия', 80, 330, 6, 560], ['фуния', 160, 570, -5, 260], ['ангажираност', 110, 800, 4, 450]] as const;
const Shot2: React.FC = () => (
  <AbsoluteFill>
    <Wallpaper kind="petals" />
    {jargon.map(([t, x, y, r, w], i) => (
      <React.Fragment key={t}>
        <Sticker text={t} x={x} y={y} rot={r} at={4 + i * 10} bg={C.paper} color={C.ink} />
        <Strike x={x + 10} y={y + 52} w={w} at={40 + i * 8} rot={r - 3} />
      </React.Fragment>
    ))}
    <Me face={useFaceCycle(['hmm', 'wink'], 50)} pose="stand" x={780} y={1400} size={720} seed="a2" />
    <Words text="без жаргон" at={30} y={1450} size={110} />
  </AbsoluteFill>
);

// 9–18 s: step 1, I look at your profile like a stranger who's searching for you.
const Shot3: React.FC = () => {
  const f = useCurrentFrame();
  const cx = interpolate(f, [40, 90, 140, 200], [600, 860, 680, 820], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cy = interpolate(f, [40, 90, 140, 200], [420, 520, 760, 640], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={30}><ChapterCard n="1" title="гледам" /></Sequence>
      <Sequence from={30}>
        <AbsoluteFill>
          <Wallpaper kind="sprig" />
          <Phone x={540} y={290} w={400} at={2} rot={3}><ProfileMock /></Phone>
          <div style={{position: 'absolute', left: cx, top: cy}}><Prop name="cursor_arrow" x={0} y={0} w={90} at={10} /></div>
          <Note text="3 секунди?" x={80} y={330} at={30} size={64} paper />
          <Me face={useFaceCycle(['sideeye', 'hmm'], 45)} pose="point" x={260} y={1400} size={740} seed="a3" />
          <Words text="с чужди очи" at={8} y={1450} size={104} />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

// 18–27 s: step 2, I organise: topics, formats, rhythm. Yes, me with the 47 tabs.
const Shot4: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={30}><ChapterCard n="2" title="подреждам" /></Sequence>
    <Sequence from={30}>
      <AbsoluteFill>
        <Wallpaper kind="scales" />
        <NamedFloppy name="теми" color="floppy_pink" x={70} y={290} w={260} rot={-5} at={6} />
        <NamedFloppy name="формати" color="floppy_mint" x={120} y={590} w={260} rot={4} at={20} />
        <NamedFloppy name="ритъм" color="floppy_terra" x={60} y={890} w={260} rot={-3} at={34} />
        <Prop name="watch" x={780} y={300} w={150} at={48} rot={6} />
        <Note text="пон · ср · пет" x={400} y={330} at={56} size={50} paper />
        <Note text={'(да, аз.\nс 47-те таба)'} x={380} y={760} at={130} size={48} rot={3} paper />
        <Me face={useFaceCycle(['smile', 'smile', 'sideeye'], 40)} pose="crossed" x={820} y={1400} size={680} seed="a4" />
        <Words text="теми · формати · ритъм" at={8} y={1450} size={78} />
      </AbsoluteFill>
    </Sequence>
  </AbsoluteFill>
);

// 27–35 s: step 3, I make the content: texts, photos, Reels.
const Shot5: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={30}><ChapterCard n="3" title="правя" /></Sequence>
    <Sequence from={30}>
      <AbsoluteFill>
        <Wallpaper kind="daisy" />
        <PostCard x={70} y={300} at={6} rot={-6} size={220} />
        <PostCard x={320} y={270} at={16} rot={3} size={220} />
        <PostCard x={570} y={310} at={26} rot={-2} size={220} />
        <Prop name="cds" x={760} y={700} w={200} at={40} rot={5} />
        <Prop name="notes" x={80} y={720} w={170} at={48} rot={-6} />
        <Me face={useFaceCycle(['smile', 'wink'], 45)} pose="wave" x={500} y={1400} size={760} seed="a5" />
        <Words text="текстове · снимки · Reels" at={10} y={1450} size={74} />
      </AbsoluteFill>
    </Sequence>
  </AbsoluteFill>
);

// 35–42 s: why a UX designer? Amadeus, 2 patents. People first, then the screen.
const Shot6: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <DotPaper />
      <Toolbar y={270} at={2} />
      <Popup variant="wide" x={80} y={430} w={470} title="Amadeus" text="2 патента" button="OK" at={20} textSize={34} rot={-3} />
      <Prop name="computer" x={90} y={930} w={260} at={30} rot={-4} />
      <Prop name="key" x={400} y={1000} w={140} at={110} rot={10} />
      <Me face={useFaceCycle(['smile', 'hmm', 'smile'], 40)} pose="stand2" x={720} y={1400} size={740} selected={f > 12} seed="a6" />
      <Words text="първо хората" at={100} y={1450} size={110} />
      <Handle />
    </AbsoluteFill>
  );
};

// 42–48 s: CTA, write "преглед".
const Shot7: React.FC = () => (
  <AbsoluteFill>
    <Wallpaper kind="hearts" />
    <Label text="Запис №2" x={80} y={290} at={2} size={60} />
    <Popup variant="tall" x={560} y={360} w={340} text="Пишете „преглед“ в коментар" button="преглед" at={14} textSize={30} rot={3} />
    <Prop name="puppy" x={640} y={1080} w={190} at={40} rot={-4} />
    <Me face={useFaceCycle(['smile', 'wink', 'smile'], 30)} pose="point" x={300} y={1400} size={740} seed="a7" />
    <Words text="пишете „преглед“" at={20} y={1450} size={96} />
    <Handle />
  </AbsoluteFill>
);

const SHOTS: [React.FC, number, number][] = [
  [Shot1, 0, 4], [Shot2, 4, 9], [Shot3, 9, 18], [Shot4, 18, 27], [Shot5, 27, 35], [Shot6, 35, 42], [Shot7, 42, 48],
];
export const ZAPIS02_FRAMES = s(48);
export const Zapis02: React.FC = () => <Shots shots={SHOTS} />;
