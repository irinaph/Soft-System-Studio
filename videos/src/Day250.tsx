// "250 дни" · intro to the personal-diary concept (64 s). VO script: scripts/day-250.md
import React from 'react';
import {AbsoluteFill, Freeze, Sequence, interpolate, useCurrentFrame} from 'remotion';
import {Arrow, C, DotPaper, Hair, Me, NamedFloppy, Note, Phone, Popup, Pose, Prop, PropName, Wallpaper, Words, pixel} from './kit';
import {Hourglass, Shots, s, useFaceCycle} from './shared';

const Counter: React.FC<{n: number; x: number; y: number; w: number; at?: number}> = ({n, x, y, w, at = 0}) => (
  <Popup variant="wide" x={x} y={y} w={w} title="остават" text={n} button="дни" at={at} textSize={w * 0.2} rot={-2} />
);

// The clones, back row first. `at` = when each one pops in.
const CLONES: {x: number; y: number; size: number; hair: Hair; pose: Pose; at: number}[] = [
  {x: 330, y: 1250, size: 560, hair: 'none', pose: 'crossed', at: 84},
  {x: 740, y: 1250, size: 560, hair: 'down', pose: 'stand', at: 92},
  {x: 190, y: 1400, size: 620, hair: 'braids', pose: 'stand2', at: 52},
  {x: 850, y: 1400, size: 620, hair: 'ponytail', pose: 'stand2', at: 60},
];

// 0–5 s: "250 days before I have to clone myself."
const Shot1: React.FC = () => {
  const face = useFaceCycle(['hmm', 'surprised', 'smile'], 45);
  const side = useFaceCycle(['sideeye', 'smile', 'wink'], 30);
  return (
    <AbsoluteFill>
      <Wallpaper kind="sprig" />
      {CLONES.map((c) => <Me key={c.hair} {...c} face={side} seed={c.hair} />)}
      <Me face={face} pose="shrug" x={540} y={1400} size={620} seed="d1" at={-30} />
      <Counter n={250} x={400} y={255} w={270} at={-30} />
      <Sequence durationInFrames={60}><Words text="имам 250 дни" at={-30} y={1440} size={104} /></Sequence>
      <Sequence from={60}><Words text="да се клонирам" y={1440} size={100} /></Sequence>
    </AbsoluteFill>
  );
};

// 5–13 s: hi, I'm Irina. The clones leave one by one.
const Shot2: React.FC = () => (
  <AbsoluteFill>
    <Wallpaper kind="hearts" />
    {CLONES.map((c, i) => (
      <Sequence key={c.hair} durationInFrames={14 + i * 9}><Me {...c} at={-30} face="surprised" seed={c.hair} /></Sequence>
    ))}
    <Me face={useFaceCycle(['smile', 'wink', 'smile'], 40)} pose="wave" x={540} y={1400} size={700} seed="d2" at={-30} />
    <Prop name="computer" x={70} y={330} w={290} at={78} rot={-5} />
    <Prop name="floppy_pink" x={730} y={330} w={180} at={135} rot={7} />
    <Prop name="cassette" x={90} y={780} w={230} at={155} rot={-6} />
    <Prop name="heart" x={790} y={680} w={130} at={170} rot={6} />
    <Sequence durationInFrames={72}><Words text="аз съм Ирина" at={6} y={1440} size={104} /></Sequence>
    <Sequence from={72} durationInFrames={78}><Words text="дигитални продукти" y={1440} size={88} /></Sequence>
    <Sequence from={150}><Words text="графичен дизайн · SMM" y={1440} size={78} /></Sequence>
  </AbsoluteFill>
);

// 13–19 s: two small boys who want mum, right now.
const CALLS: [PropName, number, number, number, number][] = [
  ['baby', 80, 330, 220, 40], ['toddler', 730, 300, 190, 58], ['bottle', 390, 270, 120, 76], ['baby', 720, 640, 200, 92],
  ['toddler', 70, 640, 180, 104], ['truck', 700, 1210, 210, 114], ['cubes', 70, 1200, 160, 122],
];
const Kids: React.FC = () => (
  <AbsoluteFill>
    <Wallpaper kind="daisy" />
    {CALLS.map(([n, x, y, w, at], i) => <Prop key={i} name={n} x={x} y={y} w={w} at={at} rot={(i % 3) * 4 - 4} seed={'k' + i} />)}
    <Note text="мамо!" x={300} y={440} at={62} size={64} paper />
    <Note text="мамо!!" x={560} y={520} at={96} size={72} rot={5} paper />
  </AbsoluteFill>
);
const Shot3: React.FC = () => (
  <AbsoluteFill>
    <Kids />
    <Me face={useFaceCycle(['smile', 'sideeye', 'surprised'], 45)} pose="laptop" x={500} y={1390} size={760} seed="d3" />
    <Sequence durationInFrames={115}><Words text="две малки момчета" at={8} y={1440} size={92} /></Sequence>
    <Sequence from={115}><Words text="и то веднага" y={1440} size={104} /></Sequence>
  </AbsoluteFill>
);

// 19–25.5 s: everything freezes and goes grey, except me.
const Shot4: React.FC = () => {
  const awake = useCurrentFrame() >= 145;
  const face = useFaceCycle(['wink', 'smile'], 25);
  const me = <Me face={awake ? face : 'hmm'} pose="laptop" x={500} y={1390} size={760} seed="d3" at={-30} />;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: 'grayscale(1)'}}><Freeze frame={170}><Kids /></Freeze></AbsoluteFill>
      {awake ? me : <AbsoluteFill style={{filter: 'grayscale(1)'}}><Freeze frame={0}>{me}</Freeze></AbsoluteFill>}
      <Sequence from={50} durationInFrames={95}>
        <Popup variant="wide" x={325} y={262} w={350} title="система" text="Всичко е на пауза" button="пусни" at={0} textSize={30} rot={-2} />
      </Sequence>
      <Sequence from={50} durationInFrames={95}><Words text="на пауза" y={1440} size={110} /></Sequence>
      <Sequence from={145}><Words text="включително аз" y={1440} size={104} /></Sequence>
    </AbsoluteFill>
  );
};

// 25.5–29.5 s: the dream that's been waiting.
const Shot5: React.FC = () => (
  <AbsoluteFill>
    <Wallpaper kind="petals" />
    <NamedFloppy name="студио_final_ НАИСТИНА" color="floppy_mint" x={440} y={300} w={480} rot={5} at={6} />
    <Prop name="heart" x={640} y={930} w={170} at={50} rot={-8} />
    <Me face={useFaceCycle(['sideeye', 'smile'], 45)} pose="point" x={270} y={1400} size={700} seed="d5" />
    <Words text="собствено студио" at={45} y={1440} size={96} />
  </AbsoluteFill>
);

// 29.5–37.5 s: things that happen by themselves.
const Shot6: React.FC = () => {
  const f = useCurrentFrame();
  const tasks: [string, number, number, number][] = [['меню', 270, 100, 2], ['бележки', 610, 135, -2], ['постове', 950, 170, 1]];
  return (
    <AbsoluteFill>
      <Wallpaper kind="scales" />
      <Hourglass x={400} y={290} w={140} />
      {tasks.map(([t, y, done, r], i) => (
        <Popup key={t} variant="wide" x={580} y={y} w={330} title={t} text={f >= done ? 'Готово!' : '...'} button={f >= done ? 'ура' : 'чака'} at={60 + i * 10} textSize={28} rot={r} />
      ))}
      <Me face={f > 170 ? 'wink' : f > 100 ? 'surprised' : 'hmm'} pose="crossed" x={290} y={1400} size={680} seed="d6" />
      <Sequence durationInFrames={78}><Words text="до края на лятото" at={8} y={1440} size={94} /></Sequence>
      <Sequence from={78} durationInFrames={92}><Words text="да се случва само" y={1440} size={94} /></Sequence>
      <Sequence from={170}><Words text="с помощта на AI" y={1440} size={98} /></Sequence>
    </AbsoluteFill>
  );
};

// 37.5–45.5 s: the promise of the series, need → solution.
const Shot7: React.FC = () => (
  <AbsoluteFill>
    <DotPaper />
    <Popup variant="wide" x={60} y={280} w={390} title="нужда" text="Имам нужда от..." button="търси" at={40} textSize={28} rot={-3} />
    <Popup variant="wide" x={530} y={420} w={390} title="решение" text="Направих си!" button="виж" at={130} textSize={28} rot={3} />
    <Arrow d="M 465 330 C 540 270, 650 290, 700 390" at={105} />
    <Me face={useFaceCycle(['hmm', 'hmm', 'surprised', 'smile'], 45)} pose="shrug2" x={330} y={1400} size={490} seed="d7" />
    <Prop name="key" x={720} y={950} w={130} at={150} rot={10} />
    <Sequence durationInFrames={120}><Words text="истинска нужда" at={30} y={1440} size={100} /></Sequence>
    <Sequence from={120}><Words text="истинско решение" y={1440} size={94} /></Sequence>
  </AbsoluteFill>
);

// Pixel glass of water. `fill` 0–1 rises in whole pixel steps.
const Glass: React.FC<{w: number; fill: number}> = ({w, fill}) => {
  const rows = Math.round(fill * 8);
  return (
    <svg width={w} height={w * 1.2} viewBox="0 0 10 12" shapeRendering="crispEdges" style={{display: 'block'}}>
      <path d="M0 0H1V8H2V11H8V8H9V0H10V9H9V12H1V9H0Z" fill={C.ink} />
      <path d="M1 0H9V8H8V11H2V8H1Z" fill="#fff" />
      {Array.from({length: rows}, (_, i) => {
        const y = 10 - i, wide = y < 8;
        return <rect key={i} x={wide ? 1 : 2} y={y} width={wide ? 8 : 6} height={1} fill={i === rows - 1 ? C.mint : '#8ECFC5'} />;
      })}
    </svg>
  );
};

// First sketch of the water tracker: six glasses fill one after another.
const WaterSketch: React.FC = () => {
  const f = useCurrentFrame();
  const total = interpolate(f, [60, 190], [0, 6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{height: '100%', background: '#FCE6EC', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 70, boxSizing: 'border-box', fontFamily: pixel, color: C.ink}}>
      <div style={{fontSize: 26}}>вода</div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '26px 40px', marginTop: 40}}>
        {Array.from({length: 6}, (_, i) => <Glass key={i} w={84} fill={Math.max(0, Math.min(1, total - i))} />)}
      </div>
      <div style={{marginTop: 40, fontSize: 30}}>{Math.floor(total)}/6</div>
    </div>
  );
};

// 45.5–53 s: the first need. A glass of water before evening.
const Shot8: React.FC = () => (
  <AbsoluteFill>
    <Wallpaper kind="hearts" />
    <Phone x={510} y={290} w={420} at={6} rot={3}><WaterSketch /></Phone>
    <Note text="първа скица →" x={100} y={275} at={70} size={58} paper />
    <Me face={useFaceCycle(['sideeye', 'hmm', 'smile'], 60)} pose="point" x={270} y={1400} size={680} seed="d8" />
    <Sequence durationInFrames={125}><Words text="да си изпия водата" at={14} y={1440} size={92} /></Sequence>
    <Sequence from={125}><Words text="грижа за мен" y={1440} size={104} /></Sequence>
  </AbsoluteFill>
);

// 53–61 s: follow along, between two naps.
const Shot9: React.FC = () => (
  <AbsoluteFill>
    <Wallpaper kind="sprig" />
    <Prop name="baby" x={90} y={300} w={190} at={30} rot={-5} />
    <Note text="z z z" x={290} y={280} at={40} size={76} rot={-10} />
    <Popup variant="square" x={520} y={320} w={400} title="покана" text="Да го измислим заедно?" button="последвай" at={85} textSize={30} rot={3} />
    <Prop name="puppy" x={640} y={1080} w={200} at={130} rot={-4} />
    <Me face={useFaceCycle(['smile', 'wink', 'smile'], 40)} pose="wave" x={300} y={1400} size={560} seed="d9" />
    <Sequence durationInFrames={90}><Words text="между две дремки" at={24} y={1440} size={94} /></Sequence>
    <Sequence from={90} durationInFrames={75}><Words text="последвайте ме" y={1440} size={100} /></Sequence>
    <Sequence from={165}><Words text="измисляме го заедно" y={1440} size={86} /></Sequence>
  </AbsoluteFill>
);

// 61–64 s: the countdown starts.
const Shot10: React.FC = () => {
  const started = useCurrentFrame() >= 50;
  return (
    <AbsoluteFill>
      <Wallpaper kind="flowers" />
      <Counter n={started ? 249 : 250} x={310} y={255} w={430} />
      <Me face={started ? 'surprised' : 'smile'} pose="laptop" x={530} y={1400} size={640} seed="d10" at={-30} />
      <Words text="времето тече" at={50} y={1440} size={104} />
    </AbsoluteFill>
  );
};

const SHOTS: [React.FC, number, number][] = [
  [Shot1, 0, 5], [Shot2, 5, 13], [Shot3, 13, 19], [Shot4, 19, 25.5], [Shot5, 25.5, 29.5],
  [Shot6, 29.5, 37.5], [Shot7, 37.5, 45.5], [Shot8, 45.5, 53], [Shot9, 53, 61], [Shot10, 61, 64],
];
export const DAY250_FRAMES = s(64);
export const Day250: React.FC = () => <Shots shots={SHOTS} />;
