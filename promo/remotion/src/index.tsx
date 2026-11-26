import {Composition, registerRoot} from 'remotion';
import {Reel01} from './Reel01';

const Root = () => (
  <Composition id="Reel01" component={Reel01} durationInFrames={518} fps={30} width={1080} height={1920} />
);

registerRoot(Root);
