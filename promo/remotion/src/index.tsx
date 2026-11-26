import {Composition, Folder, registerRoot} from 'remotion';
import {CrunchCourse, FreeOffer, WastedTime} from './Graphics';
import {Reel01} from './Reel01';

const Root = () => (
  <>
    <Composition id="Reel01" component={Reel01} durationInFrames={518} fps={30} width={1080} height={1920} />
    <Folder name="Graphics">
      <Composition id="WastedTime" component={WastedTime} durationInFrames={88} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#EDEBE6'}}} />
      <Composition id="CrunchCourse" component={CrunchCourse} durationInFrames={125} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#EDEBE6'}}} />
      <Composition id="FreeOffer" component={FreeOffer} durationInFrames={106} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#EDEBE6'}}} />
    </Folder>
  </>
);

registerRoot(Root);
