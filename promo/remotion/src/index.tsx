import {Composition, Folder, registerRoot} from 'remotion';
import {CrunchCourse, FreeOffer, WastedTime} from './Graphics';
import {CutLine, FreeUntilFriday, GrindsBill, NotesVanish, Ranking, TargetSlider} from './Graphics02';
import {Reel01} from './Reel01';
import {Reel02} from './Reel02';
import {Reel02b} from './Reel02b';
import {FullFree, FullNotes, FullRanking} from './GraphicsFull';

const Root = () => (
  <>
    <Composition id="Reel01" component={Reel01} durationInFrames={538} fps={30} width={1080} height={1920} />
    <Composition id="Reel02" component={Reel02} durationInFrames={482} fps={30} width={1080} height={1920} />
    <Composition id="Reel02b" component={Reel02b} durationInFrames={482} fps={30} width={1080} height={1920} />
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
    <Folder name="Graphics">
      <Composition id="WastedTime" component={WastedTime} durationInFrames={88} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#3a3631'}}} />
      <Composition id="CrunchCourse" component={CrunchCourse} durationInFrames={125} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#3a3631'}}} />
      <Composition id="FreeOffer" component={FreeOffer} durationInFrames={106} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#3a3631'}}} />
    </Folder>
  </>
);

registerRoot(Root);
