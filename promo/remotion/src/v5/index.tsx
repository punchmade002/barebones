import {Composition, registerRoot} from 'remotion';
import {V5, V5_FRAMES} from './Reel';

registerRoot(() => <Composition id="V5" component={V5} durationInFrames={V5_FRAMES} fps={30} width={1080} height={1920} />);
