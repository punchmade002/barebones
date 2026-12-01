import {Composition, registerRoot} from 'remotion';
import {V4, V4_FRAMES} from './Reel';

registerRoot(() => <Composition id="V4" component={V4} durationInFrames={V4_FRAMES} fps={30} width={1080} height={1920} />);
