import {Composition, registerRoot} from 'remotion';
import {V3, V3_FRAMES} from './Reel';

registerRoot(() => <Composition id="V3" component={V3} durationInFrames={V3_FRAMES} fps={30} width={1080} height={1920} />);
