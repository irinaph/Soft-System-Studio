// Fit check: every pose with a face, to catch a floating head.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DotPaper, Me, Pose} from './kit';
const poses: Pose[] = ['stand', 'crossed', 'shrug', 'point', 'laptop', 'wave'];
export const NeckTest: React.FC = () => (
  <AbsoluteFill>
    <DotPaper />
    {poses.map((p, i) => <Me key={p} face="neutral" pose={p} x={180 + i * 360} y={1050} size={700} seed={p} at={-30} />)}
  </AbsoluteFill>
);
