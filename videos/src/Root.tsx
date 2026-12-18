import React from 'react';
import {Composition} from 'remotion';
import {Zapis01} from './Zapis01';
import {NeckTest} from './NeckTest';
import {PropsTest} from './PropsTest';

export const Root: React.FC = () => (
  <>
  <Composition id="PropsTest" component={PropsTest} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="NeckTest" component={NeckTest} durationInFrames={1} fps={30} width={2160} height={2200} />
  <Composition id="Zapis01" component={Zapis01} durationInFrames={1740} fps={30} width={1080} height={1920} />
  </>
);
