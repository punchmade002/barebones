import {Composition, registerRoot} from 'remotion';
import {V2, V2_FRAMES} from './Reel';

registerRoot(() => <Composition id="V2" component={V2} durationInFrames={V2_FRAMES} fps={30} width={1080} height={1920} />);
