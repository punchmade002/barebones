// Reel 03 (goggles). take03 = IMG_0981, take04 = IMG_0985. Inside each shot, times are SOURCE frames/seconds
// (trimBefore), so graphic `at` values and caption times read straight off the take.
import {Video} from '@remotion/media';
import {TransitionSeries} from '@remotion/transitions';
import {AbsoluteFill, staticFile} from 'remotion';
import {BrandCaptions} from './BrandCaptions';
import {BIG, CAPTIONS_PLACE, FeatureClip, FRAME, FULL, StudyclixNuke, words, ZeroOverFace} from './Features';

const NUKE = 36;
export const REEL03_FRAMES = 88 + NUKE + 69 + 274;

export const Reel03 = () => (
	<AbsoluteFill style={{backgroundColor: '#1A1916'}}>
		<TransitionSeries name="Shots">
			<TransitionSeries.Sequence name="Mission" trimBefore={213} durationInFrames={88}>
				<Video name="Mission footage" src={staticFile('take03.mp4')} style={FRAME} />
				<BrandCaptions
					name="Mission captions"
					style={CAPTIONS_PLACE}
					captions={words([
						['I’m', 7.09, 7.34], ['on', 7.34, 7.57], ['a', 7.57, 7.79], ['mission', 7.79, 8.52, true],
						['to', 8.52, 8.82], ['kill', 8.82, 9.14, true],
						['Studyclix.', 9.14, 10.03, true],
					])}
				/>
			</TransitionSeries.Sequence>
			<TransitionSeries.Sequence name="Nuke" durationInFrames={NUKE}>
				<StudyclixNuke length={NUKE} />
			</TransitionSeries.Sequence>
			<TransitionSeries.Sequence name="Built" trimBefore={315} durationInFrames={69}>
				<Video name="Built footage" src={staticFile('take03.mp4')} style={FRAME} />
				<FeatureClip box={FULL} at={316} length={68} src="act-start" />
				<BrandCaptions
					name="Built captions"
					style={CAPTIONS_PLACE}
					captions={words([
						['So', 10.5, 10.61], ['I', 10.61, 10.65], ['built', 10.65, 10.92, true],
						['their', 10.92, 11.23], ['whole', 11.23, 11.58], ['site', 11.58, 11.81, true],
						['and', 11.81, 12.04], ['made', 12.04, 12.45], ['it', 12.45, 12.54], ['free.', 12.54, 12.8, true],
					])}
				/>
			</TransitionSeries.Sequence>
			<TransitionSeries.Sequence name="Features" trimBefore={123} durationInFrames={274}>
				<Video name="Features footage" src={staticFile('take04.mp4')} style={FRAME} />
				<FeatureClip box={BIG} z={1000 / 1080} at={124} length={64} src="act-learned" fy={1480} />
				<FeatureClip box={FULL} at={188} length={48} src="act-subject" />
				<FeatureClip box={BIG} z={1000 / 1080} at={236} length={67} src="act-answer" from={0.6} fy={1050} />
				<FeatureClip box={FULL} at={303} length={45} src="act-grade" from={0.2} />
				<ZeroOverFace at={349} length={48} />
				<BrandCaptions
					name="Features captions"
					style={CAPTIONS_PLACE}
					captions={words([
						['19,000', 4.12, 5.25, true], ['flashcards,', 5.25, 6.25, true],
						['every', 6.25, 6.47], ['note', 6.47, 6.74, true], ['on', 6.74, 6.87], ['10', 6.87, 7.28], ['subjects,', 7.28, 7.85, true],
						['every', 7.85, 8.2], ['past', 8.2, 8.48], ['paper', 8.48, 8.83, true],
						['and', 8.83, 9.04], ['marking', 9.04, 9.52, true], ['scheme,', 9.52, 10.09, true],
						['and', 10.09, 10.28], ['so', 10.28, 10.48], ['much', 10.48, 10.89], ['more.', 10.89, 11.5, true],
						['Free', 11.64, 11.8], ['until', 11.8, 12.25, true],
						['a', 12.25, 12.34], ['thousand', 12.34, 13.04, true], ['users.', 13.04, 13.23, true],
					])}
				/>
			</TransitionSeries.Sequence>
		</TransitionSeries>
	</AbsoluteFill>
);
