import React from 'react';
import {Composition} from 'remotion';
import {Zapis01} from './Zapis01';
import {NeckTest} from './NeckTest';

export const Root: React.FC = () => (
  <>
  <Composition id="NeckTest" component={NeckTest} durationInFrames={1} fps={30} width={2160} height={1100} />
  <Composition id="Zapis01" component={Zapis01} durationInFrames={750} fps={30} width={1080} height={1920} />
  </>
);
