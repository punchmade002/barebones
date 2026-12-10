// Reel 05: IMG_1021 (beanie, take08) hard-cuts into IMG_1020 (suit, take07) right after "get serious".
// take07v/take08v = the prepared takes with the voice processed (EQ, de-ess, compression, -14 LUFS; see NOTES.md).
// Shots and captions come from timing.json (source frames, cut on the first/last sound; no pause over 0.1 s is kept).
import {Video} from '@remotion/media';
import {AbsoluteFill, interpolate, Sequence, Series, staticFile, useCurrentFrame} from 'remotion';
import {BrandCaptions} from '../BrandCaptions';
import {TAN} from '../Features';
import {clamp, out} from '../Graphics';
import {Countdown, CrunchNotes, Highlighter, Important, Sfx, UsersCounter} from './Graphics';
import timing from './timing.json';

export const REEL05_FRAMES = timing.total;
const PUNCH = [false, true, false, true, false, true, false]; // alternate 1.08 punch-ins hide the jump cuts
const SUIT = 139; // global frame of the cut into the suit

const Footage: React.FC<{readonly take: string; readonly trimBefore: number; readonly punch: boolean; readonly slam: boolean}> = ({take, trimBefore, punch, slam}) => {
	const f = useCurrentFrame();
	// the suit reveal lands with a zoom that settles in 8 frames
	const s = (punch ? 1.08 : 1) * (slam ? interpolate(f, [0, 8], [1.14, 1], {...clamp, easing: out}) : 1);
	return <Video src={staticFile(`${take}v.mp4`)} trimBefore={trimBefore} style={{filter: TAN, scale: String(s), transformOrigin: '50% 30%'}} />;
};

export const Reel05 = () => (
	<AbsoluteFill style={{backgroundColor: '#1A1916'}}>
		<Series>
			{timing.shots.map((s, i) => (
				<Series.Sequence key={s.name} name={`Shot ${s.name}`} durationInFrames={s.durationInFrames}>
					<Footage take={s.take} trimBefore={s.trimBefore} punch={PUNCH[i]} slam={s.from === SUIT} />
				</Series.Sequence>
			))}
		</Series>
		<Sequence name="Countdown" from={0} durationInFrames={77}><Countdown /></Sequence>
		<Sequence name="Highlighter" from={77} durationInFrames={62}><Highlighter /></Sequence>
		<Sequence name="Important" from={181} durationInFrames={100}><Important /></Sequence>
		<Sequence name="Crunch notes" from={281} durationInFrames={165}><CrunchNotes /></Sequence>
		<Sequence name="Users" from={446}><UsersCounter /></Sequence>
		{/* into the suit: whoosh peaks on the cut, impact on it */}
		<Sfx at={SUIT - 12} src="sfx-reel05/whoosh" volume={0.35} />
		<Sfx at={SUIT} src="sfx-reel05/impact" volume={0.5} />
		<BrandCaptions name="Captions" style={{position: 'absolute', left: 0, right: 0, top: 1000}} captions={timing.captions.map((c, i) => (i ? c : {...c, startMs: 0}))} />
	</AbsoluteFill>
);
