// Check: all props, pop-ups with text, and the phone with content.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, DotPaper, Phone, Popup, Prop, PropName} from './kit';
const all: PropName[] = ['puppy', 'computer_alert', 'floppy_blue', 'floppy_red', 'floppy_grey', 'floppy_navy', 'cd', 'gameboy', 'gameboy_grey', 'cursor_arrow', 'hourglass_small', 'cassette_grey', 'heart', 'key'];
export const PropsTest: React.FC = () => (
  <AbsoluteFill>
    <DotPaper />
    {all.map((n, i) => <Prop key={n} name={n} x={40 + (i % 7) * 150} y={40 + Math.floor(i / 7) * 230} w={120} at={-30} />)}
    <Popup variant="wide" x={40} y={560} w={560} title="Запис №1" text="„Още нямам клиент, затова си направих четири.“" button="OK" at={-30} />
    <Popup variant="square" x={40} y={1180} w={420} title="въпрос" text="Имате кабинет или клиника?" button="Пишете" at={-30} />
    <Popup variant="tall" x={500} y={1100} w={300} text="Пишете „преглед“ в коментар" button="преглед" at={-30} />
    <Phone x={660} y={520} w={360} at={-30}>
      <div style={{height: '100%', background: C.terra, display: 'grid', placeItems: 'center', color: C.paper, fontSize: 40, fontFamily: 'serif'}}>мокъп</div>
    </Phone>
  </AbsoluteFill>
);
