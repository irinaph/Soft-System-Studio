// Fit check: every pose with a face, to catch a floating head.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DotPaper, Me, Pose} from './kit';
const poses: Pose[] = ['stand', 'stand2', 'crossed', 'shrug', 'shrug2', 'point', 'laptop', 'wave'];
const outfitFaces = ['neutral', 'smile', 'wink'] as const;
export const NeckTest: React.FC = () => (
  <AbsoluteFill>
    <DotPaper />
    {poses.map((p, i) => <Me key={p} face="neutral" pose={p} x={140 + i * 270} y={1050} size={700} seed={p} at={-30} />)}
    {outfitFaces.map((f, i) => <Me key={f} face={f} pose="outfit" x={360 + i * 720} y={2100} size={850} seed={f} at={-30} />)}
  </AbsoluteFill>
);
