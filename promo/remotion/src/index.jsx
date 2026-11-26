import { Composition, registerRoot } from 'remotion';
import { Reel01, REEL01_FRAMES } from './Reel01';

const Root = () => (
  <Composition id="Reel01" component={Reel01} durationInFrames={REEL01_FRAMES} fps={30} width={1080} height={1920} />
);

registerRoot(Root);
