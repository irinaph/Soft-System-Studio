// Fit check: every hairstyle on a few poses and expressions, to catch a floating head or a hair seam.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DotPaper, Face, Hair, Me, Pose} from './kit';
const hairs: Hair[] = ['braids', 'bun', 'ponytail', 'down'];
const row1: [Pose, Face][] = [['stand', 'smile'], ['crossed', 'hmm'], ['wave', 'wink'], ['point', 'surprised']];
const row2: [Pose, Face][] = [['laptop', 'sideeye'], ['shrug', 'neutral'], ['stand2', 'smile'], ['laptop', 'hmm']];
export const HairTest: React.FC = () => (
  <AbsoluteFill>
    <DotPaper />
    {hairs.map((h, i) => <Me key={'a' + h} hair={h} face={row1[i][1]} pose={row1[i][0]} x={270 + i * 540} y={1060} size={760} seed={h} at={-30} />)}
    {hairs.map((h, i) => <Me key={'b' + h} hair={h} face={row2[i][1]} pose={row2[i][0]} x={270 + i * 540} y={2120} size={760} seed={'b' + h} at={-30} />)}
  </AbsoluteFill>
);
