import React from 'react';
import {Composition} from 'remotion';
import {Zapis01} from './Zapis01';
import {Zapis02, ZAPIS02_FRAMES} from './Zapis02';
import {Zapis03, ZAPIS03_FRAMES} from './Zapis03';
import {Day250, DAY250_FRAMES} from './Day250';
import {NeckTest} from './NeckTest';
import {HairTest} from './HairTest';
import {PropsTest} from './PropsTest';

export const Root: React.FC = () => (
  <>
  <Composition id="PropsTest" component={PropsTest} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="NeckTest" component={NeckTest} durationInFrames={1} fps={30} width={2160} height={2200} />
  <Composition id="HairTest" component={HairTest} durationInFrames={1} fps={30} width={2160} height={2200} />
  <Composition id="Zapis01" component={Zapis01} durationInFrames={1740} fps={30} width={1080} height={1920} />
  <Composition id="Zapis02" component={Zapis02} durationInFrames={ZAPIS02_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Zapis03" component={Zapis03} durationInFrames={ZAPIS03_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Day250" component={Day250} durationInFrames={DAY250_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
