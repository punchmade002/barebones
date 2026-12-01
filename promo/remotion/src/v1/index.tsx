import {Composition, registerRoot} from 'remotion';
import {V1, V1_FRAMES} from './Reel';

registerRoot(() => <Composition id="V1" component={V1} durationInFrames={V1_FRAMES} fps={30} width={1080} height={1920} />);
