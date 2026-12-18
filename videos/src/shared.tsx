// Helpers shared by the Запис reels.
import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame} from 'remotion';
import {C, Face, Popup, Prop, pixel, serif_, usePop} from './kit';

export const s = (sec: number) => Math.round(sec * 30);
export const useFaceCycle = (faces: Face[], every = 24): Face => faces[Math.floor(useCurrentFrame() / every) % faces.length];

export const Hourglass: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => {
  const flip = Math.floor(useCurrentFrame() / 6) % 2 === 0;
  return <Prop name={flip ? 'hourglass' : 'hourglass_flipped'} x={x} y={y} w={w} seed="hg" />;
};

/** Plays shots back to back: [component, start s, end s]. */
export const Shots: React.FC<{shots: [React.FC, number, number][]}> = ({shots}) => (
  <AbsoluteFill style={{background: C.paper}}>
    {shots.map(([Shot, a, b], i) => (
      <Sequence key={i} from={s(a)} durationInFrames={s(b - a)}><Shot /></Sequence>
    ))}
  </AbsoluteFill>
);

/** A pop-up "tab" storm: windows multiplying one after another. */
const TABS = [
  [60, 300, 'wide', 300], [700, 280, 'square', 260], [380, 260, 'tall', 220], [40, 600, 'square', 280], [740, 600, 'wide', 280],
  [250, 420, 'wide', 260], [640, 430, 'tall', 200], [120, 820, 'wide', 240],
] as const;
export const TabStorm: React.FC<{title: string; every?: number}> = ({title, every = 9}) => (
  <>{TABS.map(([x, y, v, w], i) => <Popup key={i} variant={v} x={x} y={y} w={w} title={`${title} ${i + 1}`} text="" button="OK" at={i * every} rot={(i % 3) - 1} />)}</>
);

/** Hand-drawn strike-through that draws itself across a sticker. */
export const Strike: React.FC<{x: number; y: number; w: number; at: number; rot?: number}> = ({x, y, w, at, rot = -4}) => {
  const t = interpolate(useCurrentFrame(), [at, at + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <div style={{position: 'absolute', left: x, top: y, width: w * t, height: 12, background: C.terra, borderRadius: 6, transform: `rotate(${rot}deg)`, transformOrigin: 'left center'}} />;
};

/** A phone screen showing a tiny Instagram profile: avatar, name, a 3×3 grid of pastel posts. */
export const ProfileMock: React.FC = () => {
  const tiles = [C.pink, C.mint, '#F1CFC6', C.mint, '#F1CFC6', C.pink, '#F1CFC6', C.pink, C.mint];
  return (
    <div style={{height: '100%', background: '#fff', padding: 14, boxSizing: 'border-box'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{width: 64, height: 64, borderRadius: 32, background: C.pinkDeep, border: `3px solid ${C.ink}`}} />
        <div>
          <div style={{fontFamily: pixel, fontSize: 13, color: C.ink}}>кабинет</div>
          <div style={{marginTop: 8, height: 8, width: 120, background: `${C.ink}33`, borderRadius: 4}} />
          <div style={{marginTop: 6, height: 8, width: 80, background: `${C.ink}33`, borderRadius: 4}} />
        </div>
      </div>
      <div style={{marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4}}>
        {tiles.map((c, i) => <div key={i} style={{aspectRatio: '1', background: c}} />)}
      </div>
    </div>
  );
};

/** A generic "quote on a sunset" post card. */
export const QuoteCard: React.FC<{x: number; y: number; at?: number; rot?: number; w?: number}> = ({x, y, at = 0, rot = 0, w = 190}) => {
  const p = usePop(at);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: w * 1.25, background: C.paper, border: `4px solid ${C.ink}`, borderRadius: 10,
      boxShadow: `5px 5px 0 ${C.ink}`, overflow: 'hidden', transform: `scale(${p}) rotate(${rot}deg)`}}>
      <div style={{height: '62%', background: `linear-gradient(${C.pink}, #F1CFC6)`, position: 'relative'}}>
        <div style={{position: 'absolute', left: '50%', bottom: -w * 0.12, width: w * 0.36, height: w * 0.36, marginLeft: -w * 0.18, borderRadius: '50%', background: C.paper}} />
      </div>
      <div style={{fontFamily: serif_, fontSize: w * 0.3, color: C.ink, textAlign: 'center', lineHeight: 1}}>„…“</div>
    </div>
  );
};

/** One half of a split screen, with its own colour. */
export const Half: React.FC<{side: 'left' | 'right'; bg: string}> = ({side, bg}) => (
  <div style={{position: 'absolute', top: 0, bottom: 0, width: 540, [side]: 0, background: bg, borderLeft: side === 'right' ? `6px solid ${C.ink}` : undefined}} />
);
