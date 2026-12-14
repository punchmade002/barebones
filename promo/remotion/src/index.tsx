import {BROLL, BROLL_BOX} from './Features';
import {Composition, Folder, registerRoot} from 'remotion';
import {CrunchCourse, FreeOffer, WastedTime} from './Graphics';
import {CutLine, FreeUntilFriday, GrindsBill, NotesVanish, Ranking, TargetSlider} from './Graphics02';
import {Reel01} from './Reel01';
import {Reel02} from './Reel02';
import {Reel02b} from './Reel02b';
import {Reel03, REEL03_FRAMES} from './Reel03';
import {Reel04, REEL04_FRAMES} from './Reel04';
import {Reel05, REEL05_FRAMES} from './reel05/Reel';
import {Reel06, REEL06_FRAMES} from './reel06/Reel';
import {Reel07, REEL07_FRAMES} from './reel07/Reel';
import {Reel08, REEL08_FRAMES} from './reel08/Reel';
import o06B from './reel06/opt-06B.json';
import o07A from './reel07/opt-07A.json';
import o07B from './reel07/opt-07B.json';
import o08A from './reel08/opt-08A.json';
import o08B from './reel08/opt-08B.json';
import o08C from './reel08/opt-08C.json';

import {V1, V1_FRAMES} from './v1/Reel';
import {V2, V2_FRAMES} from './v2/Reel';
import {V3, V3_FRAMES} from './v3/Reel';
import {V4, V4_FRAMES} from './v4/Reel';
import {V5, V5_FRAMES} from './v5/Reel';
import {FullFree, FullNotes, FullRanking} from './GraphicsFull';

const Root = () => (
  <>
    <Composition id="Reel01" component={Reel01} durationInFrames={538} fps={30} width={1080} height={1920} />
    <Composition id="Reel02" component={Reel02} durationInFrames={482} fps={30} width={1080} height={1920} />
    <Composition id="Reel03" component={Reel03} durationInFrames={REEL03_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Reel04" component={Reel04} durationInFrames={REEL04_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Reel05" component={Reel05} durationInFrames={REEL05_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Reel06" component={Reel06} durationInFrames={REEL06_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Reel07" component={Reel07} durationInFrames={REEL07_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Reel08" component={Reel08} durationInFrames={REEL08_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Reel02b" component={Reel02b} durationInFrames={482} fps={30} width={1080} height={1920} />
    <Folder name="Energised-options">
      {([['O06B', Reel06, o06B], ['O07A', Reel07, o07A], ['O07B', Reel07, o07B], ['O08A', Reel08, o08A], ['O08B', Reel08, o08B], ['O08C', Reel08, o08C]] as const).map(([id, C, t]) => (
        <Composition key={id} id={id} component={() => <C t={t as never} />} durationInFrames={t.total} fps={30} width={1080} height={1920} />
      ))}
    </Folder>
    <Folder name="Reel02-variants">
      <Composition id="V1" component={V1} durationInFrames={V1_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="V2" component={V2} durationInFrames={V2_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="V3" component={V3} durationInFrames={V3_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="V4" component={V4} durationInFrames={V4_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="V5" component={V5} durationInFrames={V5_FRAMES} fps={30} width={1080} height={1920} />
    </Folder>
    <Folder name="GraphicsFull">
      {([['FullRanking', FullRanking, 123], ['FullNotes', FullNotes, 82], ['FullFree', FullFree, 81]] as const).map(([id, C, d]) => (
        <Composition key={id} id={id} component={C} durationInFrames={d} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#3a3631'}}} />
      ))}
    </Folder>
    <Folder name="Graphics02">
      {([['GrindsBill', GrindsBill, 80], ['Ranking', Ranking, 123], ['CutLine', CutLine, 50], ['TargetSlider', TargetSlider, 66], ['NotesVanish', NotesVanish, 82], ['FreeUntilFriday', FreeUntilFriday, 81]] as const).map(([id, C, d]) => (
        <Composition key={id} id={id} component={C} durationInFrames={d} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#3a3631'}}} />
      ))}
    </Folder>
    <Folder name="Broll">
      {BROLL.map(([id, C, d]) => (
        <Composition key={id} id={`Broll-${id}`} component={() => <C at={0} length={d} box={BROLL_BOX} />} durationInFrames={d} fps={30} width={1080} height={700} />
      ))}
    </Folder>
    <Folder name="Graphics">
      <Composition id="WastedTime" component={WastedTime} durationInFrames={88} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#3a3631'}}} />
      <Composition id="CrunchCourse" component={CrunchCourse} durationInFrames={125} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#3a3631'}}} />
      <Composition id="FreeOffer" component={FreeOffer} durationInFrames={106} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#3a3631'}}} />
    </Folder>
  </>
);

registerRoot(Root);
