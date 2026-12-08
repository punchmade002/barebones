// Reel 04 (Russian hat), take06n = IMG_0990 with "ninety thousand" (4.78–5.82 s) replaced by "nineteen thousand" from take04 (the real count is 19,000). Meant to read as one breath: the only cut removes the dead air between
// the fall (≈17.0 s) and "Free until a thousand users" (21.07 s). Times inside each shot are SOURCE frames/seconds.
import {Video} from '@remotion/media';
import {TransitionSeries} from '@remotion/transitions';
import {AbsoluteFill, staticFile} from 'remotion';
import {BrandCaptions} from './BrandCaptions';
import {BIG, CAPTIONS_PLACE, FeatureClip, FRAME, QuoteCard, words} from './Features';

export const REEL04_FRAMES = 442 + 38;

export const Reel04 = () => (
	<AbsoluteFill style={{backgroundColor: '#1A1916'}}>
		<TransitionSeries name="Shots">
			<TransitionSeries.Sequence name="One breath" trimBefore={92} durationInFrames={442}>
				<Video name="Breath footage" src={staticFile('take06n.mp4')} style={FRAME} />
				<FeatureClip box={BIG} z={1000 / 1080} at={92} length={43} src="landing" fy={1000} />
				<FeatureClip box={BIG} z={1000 / 1080} at={135} length={63} src="flashcards" from={1.0} fy={1250} />
				<FeatureClip box={BIG} z={1000 / 1080} at={198} length={97} src="exam" from={3} fy={900} />
				<FeatureClip box={BIG} z={1000 / 1080} at={295} length={40} src="subject" from={3} fy={760} />
				<FeatureClip box={BIG} z={1000 / 1080} at={335} length={34} src="home" from={0.8} fy={850} />
				<FeatureClip box={BIG} z={1000 / 1080} at={369} length={64} src="maths" from={2.6} fy={1100} />
				<QuoteCard box={BIG} at={433} length={37} />
				<FeatureClip box={BIG} z={1000 / 1080} at={470} length={36} src="progress" from={2.0} fy={520} />
				<BrandCaptions
					name="Breath captions"
					style={CAPTIONS_PLACE}
					captions={words([
						['I', 3.03, 3.09], ['built', 3.09, 3.29], ['the', 3.29, 3.44, true],
						['Leaving', 3.44, 3.8], ['Cert', 3.8, 4.02, true], ['cheat', 4.02, 4.28], ['code', 4.28, 4.51, true],
						['with', 4.51, 4.7], ['19,000', 4.78, 5.82, true], ['flashcards,', 5.85, 6.61, true],
						['every', 6.61, 6.85], ['past', 6.85, 7.12], ['paper,', 7.12, 7.3, true],
						['every', 7.3, 7.54], ['marking', 7.54, 7.88, true], ['scheme,', 7.88, 8.3, true],
						['perfect', 8.3, 8.6], ['answers', 8.6, 8.91, true], ['for', 8.91, 9.05], ['every', 9.05, 9.28, true],
						['past', 9.28, 9.6], ['paper,', 9.6, 9.84, true],
						['AAC', 9.84, 10.0], ['guides,', 10.0, 10.45, true], ['exam', 10.45, 10.74], ['guides,', 10.74, 11.15, true],
						['every', 11.15, 11.37], ['note', 11.37, 11.53, true], ['on', 11.53, 11.61], ['10', 11.61, 11.86], ['subjects,', 11.86, 12.3, true],
						['every', 12.3, 12.56], ['skill', 12.56, 12.82, true], ['in', 12.82, 12.92], ['Leaving', 12.92, 13.28], ['Cert', 13.28, 13.49, true],
						['maths,', 13.49, 13.85, true], ['step', 13.85, 14.07], ['by', 14.07, 14.11], ['step,', 14.11, 14.42, true],
						['English', 14.42, 14.81, true], ['quote', 14.81, 15.22], ['learner,', 15.22, 15.64, true],
						['progress', 15.64, 16.12, true], ['tracking.', 16.12, 16.9, true],
					])}
				/>
			</TransitionSeries.Sequence>
			<TransitionSeries.Sequence name="Free" trimBefore={629} durationInFrames={38}>
				<Video name="Free footage" src={staticFile('take06n.mp4')} style={FRAME} />
				<BrandCaptions
					name="Free captions"
					style={CAPTIONS_PLACE}
					captions={words([
						['Free', 21.07, 21.09], ['until', 21.09, 21.32, true],
						['a', 21.32, 21.36], ['thousand', 21.36, 21.74, true], ['users.', 21.74, 22.23, true],
					])}
				/>
			</TransitionSeries.Sequence>
		</TransitionSeries>
	</AbsoluteFill>
);
