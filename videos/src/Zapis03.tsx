// Запис №3 · "3 грешки в Instagram на психолога" (~46 s). VO script: scripts/zapis-03.md
import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {C, ChapterCard, DotPaper, Handle, Label, Me, Popup, Prop, Sticker, Wallpaper, Words} from './kit';
import {Half, Hourglass, QuoteCard, Shots, TabStorm, s, useFaceCycle} from './shared';

// 0–4 s: the hook.
const Shot1: React.FC = () => (
  <AbsoluteFill>
    <Wallpaper kind="sprig" />
    <Label text="Запис №3" x={80} y={290} at={2} size={64} />
    <Prop name="computer_alert" x={560} y={420} w={380} at={8} rot={4} />
    <Me face={useFaceCycle(['surprised', 'hmm'], 40)} pose="shrug" x={330} y={1400} size={760} seed="b1" />
    <Words text="3 грешки · психолози" at={12} y={1450} size={84} />
    <Handle />
  </AbsoluteFill>
);

// 4–9 s: the research, and the tab count I won't admit to.
const Shot2: React.FC = () => (
  <AbsoluteFill>
    <DotPaper />
    <TabStorm title="психолог" every={7} />
    <Me face={useFaceCycle(['sideeye', 'hmm'], 35)} pose="laptop" x={560} y={1360} size={980} seed="b2" />
    <Words text="брой табове: тайна" at={60} y={1440} size={88} />
  </AbsoluteFill>
);

// 9–19 s: mistake 1, you talk to colleagues. Split screen: you write / the client searches.
const Shot3: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={30}><ChapterCard n="1" title="колеги" /></Sequence>
    <Sequence from={30}>
      <AbsoluteFill>
        <Half side="left" bg="#E1F4EC" />
        <Half side="right" bg="#FCE6EC" />
        <Label text="вие пишете" x={50} y={280} at={2} size={40} rot={-2} />
        <Label text="клиентът търси" x={570} y={280} at={8} size={38} rot={2} />
        <Sticker text="привързаност" x={40} y={440} at={14} rot={-4} bg={C.paper} color={C.ink} />
        <Sticker text="схема" x={120} y={600} at={22} rot={3} bg={C.paper} color={C.ink} />
        <Sticker text={'нарушение\nна съня'} x={50} y={740} at={30} rot={-3} bg={C.paper} color={C.ink} />
        <Sticker text={'не мога\nда спя'} x={600} y={460} at={70} rot={4} bg={C.pinkDeep} color={C.ink} />
        <Sticker text={'караме се\nза дреболии'} x={580} y={700} at={90} rot={-3} bg={C.pinkDeep} color={C.ink} />
        <Me face={useFaceCycle(['hmm', 'sideeye'], 50)} pose="stand" x={540} y={1420} size={440} seed="b3" />
        <Words text="говорите на колеги" at={10} y={1450} size={88} />
      </AbsoluteFill>
    </Sequence>
  </AbsoluteFill>
);

// 19–28 s: mistake 2, only quotes and sunsets.
const quotes = [[40, 290, -6], [300, 260, 4], [560, 290, -3], [800, 330, 6], [40, 640, 5], [800, 680, -5], [60, 980, -4], [820, 1010, 3]] as const;
const Shot4: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={30}><ChapterCard n="2" title="само цитати" /></Sequence>
    <Sequence from={30}>
      <AbsoluteFill>
        <Wallpaper kind="petals" />
        {quotes.map(([x, y, r], i) => <QuoteCard key={i} x={x} y={y} rot={r} at={4 + i * 6} w={190} />)}
        <Me face={useFaceCycle(['hmm', 'hmm', 'sideeye'], 30)} pose="crossed" x={540} y={1400} size={760} seed="b4" />
        <Words text="само цитати и залези" at={10} y={1450} size={84} />
      </AbsoluteFill>
    </Sequence>
  </AbsoluteFill>
);

// 28–37 s: mistake 3, no clear next step.
const Shot5: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={30}><ChapterCard n="3" title="и сега какво?" /></Sequence>
    <Sequence from={30}>
      <AbsoluteFill>
        <Wallpaper kind="scales" />
        <Sticker text="как се записвам?" x={60} y={300} at={10} rot={-4} bg={C.paper} color={C.ink} />
        <Sticker text="онлайн ли е?" x={110} y={480} at={30} rot={4} bg={C.paper} color={C.ink} />
        <Sticker text="колко струва?" x={50} y={660} at={50} rot={-2} bg={C.paper} color={C.ink} />
        <Hourglass x={150} y={860} w={140} />
        <Me face={useFaceCycle(['surprised', 'hmm'], 45)} pose="shrug2" x={720} y={1400} size={700} seed="b5" />
        <Words text="няма следваща стъпка" at={12} y={1450} size={82} />
      </AbsoluteFill>
    </Sequence>
  </AbsoluteFill>
);

// 37–41 s: what the three have in common.
const Shot6: React.FC = () => (
  <AbsoluteFill>
    <Wallpaper kind="sprig" />
    <Popup variant="square" x={80} y={300} w={560} title="общото" text="Говорите като на непознат." button="OK" at={4} textSize={34} rot={-2} />
    <Prop name="key" x={780} y={330} w={160} at={30} rot={10} />
    <Me face={useFaceCycle(['hmm', 'smile'], 45)} pose="crossed" x={760} y={1400} size={700} seed="b6" />
    <Words text="като на непознат" at={10} y={1450} size={96} />
  </AbsoluteFill>
);

// 41–46 s: CTA, which one is yours?
const Shot7: React.FC = () => (
  <AbsoluteFill>
    <Wallpaper kind="hearts" />
    <Label text="Запис №3" x={80} y={290} at={2} size={60} />
    <Popup variant="tall" x={560} y={360} w={340} text="Пишете „преглед“ в коментар" button="преглед" at={12} textSize={30} rot={3} />
    <Prop name="dog" x={640} y={1080} w={200} at={36} rot={-4} />
    <Me face={useFaceCycle(['smile', 'wink'], 30)} pose="wave" x={300} y={1400} size={760} seed="b7" />
    <Words text="коя важи за вас?" at={16} y={1450} size={96} />
    <Handle />
  </AbsoluteFill>
);

const SHOTS: [React.FC, number, number][] = [
  [Shot1, 0, 4], [Shot2, 4, 9], [Shot3, 9, 19], [Shot4, 19, 28], [Shot5, 28, 37], [Shot6, 37, 41], [Shot7, 41, 46],
];
export const ZAPIS03_FRAMES = s(46);
export const Zapis03: React.FC = () => <Shots shots={SHOTS} />;
